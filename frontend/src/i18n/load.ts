// Fetches a language's texts when a user needs them (SPEC §6c). English is in the bundle; the others are
// languages/<bundle>-<code>.js next to it, built by build.mjs.

import { register, store, type Texts } from "./store.ts";

/** How long the first drawing waits for the file. After that it starts in English. */
const PATIENCE_MS = 4000;
/** After a failed fetch, how long until the next try; each further try waits twice as long, up to MAX_RETRY_MS. */
const RETRY_MS = 15000;
const MAX_RETRY_MS = 600000;

export type Fetch = (lang: string, attempt: number) => Promise<Texts>;

export class Loader {
  private loaded = new Set<string>();
  /** Languages being fetched, or waiting for their next try. */
  private busy = new Set<string>();
  private attempts = new Map<string, number>();
  private waits = new Map<string, Promise<void>>();
  private wanted = "en";

  private fetch: Fetch;
  private patience: number;
  private retry: number;
  private changed: () => void;

  /** `changed` runs when texts arrive after drawing has started without them. */
  constructor(fetch: Fetch, patience = PATIENCE_MS, retry = RETRY_MS, changed: () => void = redraw) {
    this.fetch = fetch;
    this.patience = patience;
    this.retry = retry;
    this.changed = changed;
  }

  /**
   * Make `lang` the current language. Returns a promise only while its file is on the way for the first
   * time: draw after it. It never rejects; without the file the texts are English until it does arrive.
   */
  use(lang: string): Promise<void> | undefined {
    this.wanted = lang;
    if (lang === "en" || this.loaded.has(lang)) {
      this.apply(lang);
      return undefined;
    }
    const wait = this.waits.get(lang);
    if (wait) return wait;
    if (this.attempts.has(lang)) {
      this.apply(lang);
      if (!this.busy.has(lang)) void this.start(lang);
      return undefined;
    }
    let timer: ReturnType<typeof setTimeout>;
    const first = Promise.race([this.start(lang), new Promise<void>((done) => (timer = setTimeout(done, this.patience)))]).then(() => {
      clearTimeout(timer);
      this.waits.delete(lang);
      if (this.wanted === lang) this.apply(lang);
    });
    this.waits.set(lang, first);
    return first;
  }

  private async start(lang: string): Promise<void> {
    const attempt = (this.attempts.get(lang) ?? 0) + 1;
    this.attempts.set(lang, attempt);
    this.busy.add(lang);
    try {
      register(lang, await this.fetch(lang, attempt));
    } catch (err) {
      console.warn(`Vitola: couldn't load the "${lang}" texts, showing English`, err);
      setTimeout(() => {
        // Someone who has switched language since starts it again by switching back.
        if (this.wanted === lang) void this.start(lang);
        else this.busy.delete(lang);
      }, Math.min(this.retry * 2 ** (attempt - 1), MAX_RETRY_MS));
      return;
    }
    this.busy.delete(lang);
    this.loaded.add(lang);
    if (!this.waits.has(lang) && this.wanted === lang) {
      this.apply(lang);
      this.changed();
    }
  }

  /** The other bundle may have this language's texts already; a key they lack shows in English. */
  private apply(lang: string): void {
    store.language = store.texts[lang] ? lang : "en";
  }
}

/** Draw every Vitola element on the page again, keeping what is typed in them. */
function redraw(): void {
  const walk = (root: ParentNode) => {
    for (const el of root.querySelectorAll("*")) {
      if (el.localName.startsWith("vitola-")) (el as { requestUpdate?: () => void }).requestUpdate?.();
      if (el.shadowRoot) walk(el.shadowRoot);
    }
  };
  walk(document);
}

/** File hashes by name ("panel-sv"), filled in by build.mjs. */
declare const __LANGUAGE_FILES__: Record<string, string>;

/** The files of one bundle. The hash in the address changes with the texts, so a browser never keeps old ones. */
export const filesOf =
  (bundle: "panel" | "card"): Fetch =>
  async (lang, attempt) => {
    const name = `${bundle}-${lang}`;
    // Some browsers remember a failed import for its address, so a new try gets a new one.
    const again = attempt > 1 ? `&try=${attempt}` : "";
    const url = new URL(`./languages/${name}.js?v=${__LANGUAGE_FILES__[name]}${again}`, import.meta.url);
    return ((await import(url.href)) as { default: Texts }).default;
  };
