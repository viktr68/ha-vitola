// "Print list": what is in stock as a location list, a brand list or a menu (SPEC §8b).
// The list is its own HTML document in an iframe: the preview is the page that
// prints, its print stylesheet stays inside that iframe, and HA's sidebar and
// header are not part of it. Printing uses the browser's own print dialog.

import { define } from "./define";
import { LitElement, html, css, nothing } from "lit";
import type { Hass, Index } from "./api";
import { errorText } from "./format";
import { photoUrl } from "./photos";
import {
  COLUMNS,
  COLUMN_LABELS,
  DEFAULT_OPTIONS,
  DEFAULT_TITLES,
  MENU_COLUMNS,
  buildPrintList,
  printDocument,
  type Column,
  type Grouping,
  type PrintList,
  type PrintOptions,
} from "./print-list";
import { segmented } from "./segmented";
import { shared } from "./styles";

const GROUPINGS: Grouping[] = ["location", "brand", "menu"];
const GROUPING_LABELS: Record<Grouping, string> = { location: "Where it is", brand: "By brand", menu: "Menu" };
const GROUPING_HELP: Record<Grouping, string> = {
  location: "By humidor, shelf and compartment: a list for the humidor door.",
  brand: "Every cigar by brand, wherever it sits: a collector's master list.",
  menu: "Brand, cigar, size, strength and your score, to hand to a guest. No prices, counts or places.",
};
/** Width the preview lays the page out at (A4/Letter at 96 dpi, less margins), then scales to fit. */
const PAGE_PX = 720;

/**
 * "ios" or "android" inside the Home Assistant app, else null. Neither app hooks up
 * window.print(): WKWebView and Android WebView ignore it unless the app adds code (SPEC §8b).
 */
export function companionApp(): "ios" | "android" | null {
  const w = window as any;
  if (w.externalApp) return "android";
  if (w.webkit?.messageHandlers?.getExternalAuth) return "ios";
  return null;
}

export class VitolaPrintView extends LitElement {
  static properties = {
    hass: { attribute: false },
    index: { attribute: false },
    _o: { state: true },
    _doc: { state: true },
    _busy: { state: true },
    _error: { state: true },
    _scale: { state: true },
    _height: { state: true },
  };
  hass!: Hass;
  index!: Index;
  _o: PrintOptions = { ...DEFAULT_OPTIONS };
  _doc = "";
  _busy = false;
  _error = "";
  _scale = 1;
  _height = 400;
  private _built = "";
  private _token = 0;
  private _resize?: ResizeObserver;

  private get prefsKey() {
    return `vitola.print.${this.hass?.user?.id ?? "anyone"}`;
  }

  connectedCallback() {
    super.connectedCallback();
    try {
      const saved = JSON.parse(localStorage.getItem(this.prefsKey) ?? "null");
      if (saved && typeof saved === "object") {
        this._o = {
          ...DEFAULT_OPTIONS,
          ...saved,
          grouping: GROUPINGS.includes(saved.grouping) ? saved.grouping : DEFAULT_OPTIONS.grouping,
          columns: Array.isArray(saved.columns) ? saved.columns.filter((c: Column) => COLUMNS.includes(c)) : DEFAULT_OPTIONS.columns,
          prices: saved.prices === true,
        };
      }
    } catch {
      /* nothing saved */
    }
    this._resize = new ResizeObserver(() => this.fit());
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this._resize?.disconnect();
  }

  firstUpdated() {
    const box = this.renderRoot.querySelector(".paper");
    if (box) this._resize?.observe(box);
  }

  private set(change: Partial<PrintOptions>) {
    this._o = { ...this._o, ...change };
    localStorage.setItem(this.prefsKey, JSON.stringify(this._o));
  }

  private list(): PrintList {
    return buildPrintList(this.hass, this.index, this._o);
  }

  protected updated() {
    const key = JSON.stringify([this._o, this.index.data.holdings.length, this.index.data.purchases.map((p) => p.updated_at).join()]);
    if (key !== this._built) {
      this._built = key;
      this.rebuild();
    }
  }

  /** Signed thumbnail paths for the rows, as absolute URLs the iframe can load. */
  private async signedThumbs(list: PrintList): Promise<Map<string, string>> {
    const ids = [...new Set(list.groups.flatMap((g) => g.rows.map((r) => r.photoId)).filter((x): x is string => !!x))];
    const out = new Map<string, string>();
    await Promise.all(
      ids.map(async (id) => {
        try {
          const url = new URL(await photoUrl(this.hass, id, "thumb"), location.origin).href;
          // Only pictures that load: a missing one prints as no picture, not a broken box.
          const img = new Image();
          img.src = url;
          await img.decode();
          out.set(id, url);
        } catch {
          /* printed without that picture */
        }
      }),
    );
    return out;
  }

  private async rebuild() {
    const token = ++this._token;
    this._busy = true;
    try {
      const list = this.list();
      const photos = this._o.photos ? await this.signedThumbs(list) : null;
      if (token !== this._token) return;
      this._doc = printDocument(this.hass, list, photos, this.hass.language);
      this._error = "";
    } catch (err) {
      this._error = errorText(err);
    } finally {
      if (token === this._token) this._busy = false;
    }
  }

  private get frame(): HTMLIFrameElement | null {
    return this.renderRoot.querySelector("iframe");
  }

  /** Scale the page to the preview's width and size the frame to its content. */
  private fit = () => {
    const box = this.renderRoot.querySelector(".paper") as HTMLElement | null;
    const doc = this.frame?.contentDocument;
    if (!box || !doc?.documentElement) return;
    this._scale = Math.min(1, box.clientWidth / PAGE_PX);
    this._height = doc.documentElement.scrollHeight;
  };

  /** Wait (a little) for thumbnails, so they are on the paper. */
  private async imagesReady(doc: Document) {
    const pending = [...doc.images].filter((i) => !i.complete);
    if (!pending.length) return;
    await Promise.race([
      Promise.all(pending.map((i) => new Promise((ok) => ((i.onload = ok), (i.onerror = ok))))),
      new Promise((ok) => setTimeout(ok, 8000)),
    ]);
  }

  private async print() {
    const win = this.frame?.contentWindow;
    if (!win) return;
    await this.imagesReady(win.document);
    win.focus();
    win.print();
  }

  /** The list as one .html file, thumbnails inside it, to open and print in a browser. */
  private async file(): Promise<File> {
    const list = this.list();
    let photos: Map<string, string> | null = null;
    if (this._o.photos) {
      photos = new Map();
      for (const [id, url] of await this.signedThumbs(list)) {
        try {
          photos.set(id, await smallDataUrl(url));
        } catch {
          /* left out */
        }
      }
    }
    const doc = printDocument(this.hass, list, photos, this.hass.language);
    const name = `${list.title.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "") || "vitola"}.html`;
    return new File([doc], name, { type: "text/html" });
  }

  private async save() {
    this._error = "";
    try {
      const file = await this.file();
      const url = URL.createObjectURL(file);
      const a = document.createElement("a");
      a.href = url;
      a.download = file.name;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 60_000);
    } catch (err) {
      this._error = errorText(err);
    }
  }

  private async share() {
    this._error = "";
    try {
      const file = await this.file();
      await navigator.share({ files: [file] });
    } catch (err) {
      if ((err as DOMException)?.name !== "AbortError") this._error = errorText(err);
    }
  }

  private get canShareFiles(): boolean {
    try {
      return typeof navigator.share === "function" && !!navigator.canShare?.({ files: [new File([""], "x.html", { type: "text/html" })] });
    } catch {
      return false;
    }
  }

  render() {
    const o = this._o;
    const humidors = this.index.data.humidors.filter((h) => !h.archived);
    const picked = (id: string) => o.humidors == null || o.humidors.includes(id);
    const toggleHumidor = (id: string, on: boolean) => {
      const now = humidors.map((h) => h.id).filter((x) => (x === id ? on : picked(x)));
      this.set({ humidors: now.length === humidors.length ? null : now });
    };
    const columns = o.grouping === "menu" ? MENU_COLUMNS : COLUMNS.filter((c) => c !== "price" && !(c === "location" && o.grouping === "location"));
    const toggleColumn = (c: Column, on: boolean) =>
      this.set({ columns: on ? [...o.columns.filter((x) => x !== c), c] : o.columns.filter((x) => x !== c) });
    const app = companionApp();
    const check = (on: boolean, change: (v: boolean) => void, text: string, disabled = false) =>
      html`<label class="check"><input type="checkbox" .checked=${on} ?disabled=${disabled} @change=${(e: Event) => change((e.target as HTMLInputElement).checked)} />${text}</label>`;

    return html`
      ${this._error ? html`<div class="error-box">${this._error}</div>` : nothing}
      <div class="card">
        <h3>Style</h3>
        ${segmented(GROUPINGS, o.grouping, (x) => x && this.set({ grouping: x }), { clearable: false, label: (x) => GROUPING_LABELS[x] })}
        <p class="muted">${GROUPING_HELP[o.grouping]}</p>

        ${humidors.length > 1
          ? html`<h3>Humidors</h3>
              <div class="checks">${humidors.map((h) => check(picked(h.id), (v) => toggleHumidor(h.id, v), h.name, picked(h.id) && o.humidors?.length === 1))}</div>`
          : nothing}

        <h3>Columns</h3>
        <div class="checks">${columns.map((c) => check(o.columns.includes(c), (v) => toggleColumn(c, v), COLUMN_LABELS[c]))}</div>
        <div class="checks">
          ${check(o.photos, (v) => this.set({ photos: v }), "Thumbnails")}
          ${o.grouping === "menu" ? nothing : check(o.prices, (v) => this.set({ prices: v }), "Prices (per stick, and the value in the totals)")}
        </div>

        <h3>Heading</h3>
        <div class="fields">
          <label class="field wide">Title
            <input .value=${o.title} placeholder=${DEFAULT_TITLES[o.grouping]} @change=${(e: Event) => this.set({ title: (e.target as HTMLInputElement).value })} />
          </label>
        </div>
        ${check(o.dateLine, (v) => this.set({ dateLine: v }), "Today's date under the title")}
      </div>

      <div class="card">
        <div class="actions first">
          ${app
            ? nothing
            : html`<button class="primary" ?disabled=${this._busy || !this._doc} @click=${this.print}>Print</button>`}
          ${this.canShareFiles
            ? html`<button class=${app ? "primary" : ""} ?disabled=${this._busy} @click=${this.share}>Share file…</button>`
            : nothing}
          <button class=${app && !this.canShareFiles ? "primary" : ""} ?disabled=${this._busy} @click=${this.save}>Save as file</button>
        </div>
        <p class="muted">
          ${app
            ? html`The Home Assistant app can't print. ${app === "ios" ? "Share or save" : "Save"} the file and open it in
                ${app === "ios" ? "Safari (or Files)" : "Chrome"} to print it or save it as a PDF; or open Vitola in your
                phone's browser and print from there.`
            : "Your browser's print dialog can also save it as a PDF; pick A4 or Letter there."}
          Made on this device; Vitola sends it nowhere.
        </p>
      </div>

      <div class="paper" style=${`height:${Math.ceil(this._height * this._scale)}px`}>
        <iframe
          title="Print preview"
          sandbox="allow-same-origin allow-modals"
          .srcdoc=${this._doc}
          style=${`width:${PAGE_PX}px;height:${this._height}px;transform:scale(${this._scale})`}
          @load=${this.fit}
        ></iframe>
      </div>
    `;
  }

  static styles = [
    shared,
    css`
      .card h3:first-child {
        margin-top: 0;
      }
      .checks {
        display: flex;
        flex-wrap: wrap;
        gap: 4px 16px;
      }
      .check {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 4px 0;
      }
      .check input {
        width: 20px;
        height: 20px;
        flex: none;
      }
      .actions.first {
        margin-top: 0;
        justify-content: flex-start;
      }
      .paper {
        position: relative;
        overflow: hidden;
        background: #fff;
        border-radius: 4px;
        box-shadow: 0 1px 6px rgba(0, 0, 0, 0.25);
      }
      iframe {
        border: none;
        display: block;
        transform-origin: 0 0;
        background: #fff;
      }
    `,
  ];
}
define("vitola-print-view", VitolaPrintView);

/** A thumbnail as a small JPEG data: URL (96 px), so a saved file stays light. */
async function smallDataUrl(url: string): Promise<string> {
  const resp = await fetch(url, { credentials: "same-origin" });
  if (!resp.ok) throw new Error(resp.statusText);
  const bitmap = await createImageBitmap(await resp.blob());
  const side = 96;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = side;
  const s = Math.min(bitmap.width, bitmap.height);
  canvas.getContext("2d")!.drawImage(bitmap, (bitmap.width - s) / 2, (bitmap.height - s) / 2, s, s, 0, 0, side, side);
  return canvas.toDataURL("image/jpeg", 0.8);
}
