// The guest page's frame (SPEC §13.6): asking for the data, the two layouts, the QR code, a TV's short
// code and the end. Shared, like guest.py: the same file in every integration that has a guest page. What an
// entry looks like and what the picker asks come from the product.
//
// It runs in whatever browser a guest's phone or an old TV has: plain elements, no newer browser features
// than the build can translate. The policy the page is served with (guest.py) allows no inline `style`
// attribute and nothing from another address.

import { html, nothing, render, type TemplateResult } from "lit/html.js";
import { repeat } from "lit/directives/repeat.js";
import { unsafeHTML } from "lit/directives/unsafe-html.js";
import { language, setLanguageCode, t } from "../i18n/index.ts";
import { encodeQr, qrSvg } from "../qr.ts";
import { FRAME_CSS } from "./style.ts";

/** All the frame knows of an entry. The product's own fields are its own business. */
export interface GuestEntry {
  id: string;
  name: string;
  photo_id: string | null;
  /** Still listed, but it has just run out. */
  unavailable?: boolean;
}

export interface GuestData<E extends GuestEntry = GuestEntry> {
  title: string;
  entries: E[];
  link: string;
}

export interface Choice {
  id: string;
  label: string;
}

/** One of the picker's questions; choices without a heading, or in groups with one. */
export interface Question {
  id: string;
  label: string;
  groups: { label?: string; choices: Choice[] }[];
}

/** What was tapped, by question. A question that was skipped isn't in it. */
export type Answers = Record<string, string>;

export interface Pick<E> {
  entry: E;
  why: string;
}

export interface GuestProduct<E extends GuestEntry, D extends GuestData<E>> {
  /** Added to the frame's own. */
  css: string;
  /** One entry's text and drawing; the frame puts its picture beside it. */
  entry(entry: E, data: D): TemplateResult;
  questions(data: D): Question[];
  /** Up to three entries; `near` when nothing fits every answer and these come closest. */
  choose(data: D, answers: Answers): { picks: Pick<E>[]; near: boolean };
  /** One entry by chance, among those that fit the answers so far; not `last` again if it can be helped. */
  surprise(data: D, answers: Answers, last?: string): Pick<E> | null;
}

const ASK_MS = 15000;
const TV_ASK_MS = 3000;
/** After an answer that never comes. */
const PATIENCE_MS = 10000;
/** Failed tries before the page says it may be out of date. */
const STALE_AFTER = 3;
/** After the page has ended it asks on for a while: Home Assistant may only be restarting. */
const ASK_ON_MS = 10 * 60000;
/** With nobody touching it, the large view turns to the next screenful this often. */
const TURN_MS = 15000;
const IDLE_MS = 60000;
const LARGE_FROM_PX = 600;

/** The answer as JSON, null for a 404, undefined when there was none worth having. */
async function ask<T>(path: string, method = "GET"): Promise<T | null | undefined> {
  try {
    const late = new Promise<undefined>((done) => setTimeout(done, PATIENCE_MS));
    const response = await Promise.race([fetch(path, { method, credentials: "omit", cache: "no-store" }), late]);
    if (!response) return undefined;
    if (response.status === 404) return null;
    return response.ok ? ((await response.json()) as T) : undefined;
  } catch {
    return undefined;
  }
}

/** The large layout: asked for in the link, or a screen that is no phone's either way up. */
export function isLarge(search: string, width: number, height: number): boolean {
  return /[?&]view=large\b/.test(search) || Math.min(width, height) >= LARGE_FROM_PX;
}

/** What the QR code holds. Without an address of its own the server sends a path. */
export const fullLink = (link: string, origin: string): string => (link.startsWith("/") ? origin + link : link);

/** "482913" -> "482 913": easier to read across a room. */
export const spaced = (short: string): string => short.replace(/^(\d{3})(\d+)$/, "$1 $2");

export function startGuestPage<E extends GuestEntry, D extends GuestData<E>>(product: GuestProduct<E, D>): void {
  const root = document.documentElement;
  const base = location.pathname.replace(/\/$/, "");
  const app = document.title;
  setLanguageCode(navigator.language);
  root.lang = language();

  const style = document.createElement("style");
  // The page's own nonce; without it the policy would refuse this too.
  const script = document.currentScript as HTMLScriptElement | null;
  style.setAttribute("nonce", script?.nonce || script?.getAttribute("nonce") || "");
  style.textContent = FRAME_CSS + product.css;
  document.head.appendChild(style);
  const main = document.createElement("main");
  document.body.appendChild(main);

  let data: D | undefined;
  let short = "";
  let ended = false;
  let failed = 0;
  let choosing = false;
  let answers: Answers = {};
  let surprise: Pick<E> | null = null;
  let touched = 0;

  const large = () => isLarge(location.search, innerWidth, innerHeight);

  // ----- drawing --------------------------------------------------------------------------------

  const draw = () => {
    const big = large();
    root.className = `${big ? "large" : "phone"}${choosing ? " choosing" : ""}`;
    render(ended ? endedText() : short ? tvCode() : data ? menu(data, big) : html`<p class="alone">${t("guest.loading")}</p>`, main);
  };

  const endedText = () => html`<div class="alone">
    <h1>${t("guest.ended")}</h1>
    <p>${t("guest.endedText")}</p>
  </div>`;

  const tvCode = () => html`<div class="alone">
    <h1>${t("guest.tvTitle")}</h1>
    <p class="short">${spaced(short)}</p>
    <p>${t("guest.tvText", { app })}</p>
  </div>`;

  const picture = (entry: E) =>
    entry.photo_id
      ? html`<img class="picture" src=${`${base}/photo/${encodeURIComponent(entry.photo_id)}`} alt="" loading="lazy" />`
      : html`<span class="picture none"></span>`;

  const row = (entry: E, d: D, why?: string) => html`<li class=${entry.unavailable ? "entry gone" : "entry"}>
    ${picture(entry)}
    <div class="text">
      ${why ? html`<p class="why">${why}</p>` : nothing}
      ${product.entry(entry, d)}
      ${entry.unavailable ? html`<p class="out">${t("guest.unavailable")}</p>` : nothing}
    </div>
  </li>`;

  const menu = (d: D, big: boolean) => html`<div class="menu" aria-hidden=${choosing ? "true" : "false"}>
      <header>
        <h1>${d.title}</h1>
        ${failed >= STALE_AFTER ? html`<p class="stale" role="status">${t("guest.stale")}</p>` : nothing}
      </header>
      ${d.entries.length
        ? html`<ul class="entries">
            ${repeat(d.entries, (e) => e.id, (e) => row(e, d))}
          </ul>`
        : html`<p class="alone">${t("guest.nothing")}</p>`}
      ${d.entries.length ? html`<button class="help" @click=${open}>${t("guest.help")}</button>` : nothing}
    </div>
    ${big ? code(d) : nothing} ${choosing ? picker(d) : nothing}`;

  let drawn = { link: "", svg: "" };
  const code = (d: D) => {
    const link = fullLink(d.link, location.origin);
    if (drawn.link !== link) drawn = { link, svg: qrSvg(encodeQr(link), { title: t("guest.scan") }) };
    return html`<aside class="scan">
      <div class="qr">${unsafeHTML(drawn.svg)}</div>
      <p>${t("guest.scan")}</p>
    </aside>`;
  };

  // ----- the picker -------------------------------------------------------------------------------

  const open = () => {
    choosing = true;
    draw();
    (main.querySelector(".picker h2") as HTMLElement | null)?.focus();
  };
  const close = () => {
    choosing = false;
    surprise = null;
    answers = {};
    draw();
    (main.querySelector(".help") as HTMLElement | null)?.focus();
  };
  const answer = (question: string, choice: string) => {
    const { [question]: before, ...others } = answers;
    answers = choice && choice !== before ? { ...others, [question]: choice } : others;
    surprise = null;
    draw();
  };
  const byChance = (d: D) => {
    surprise = product.surprise(d, answers, surprise?.entry.id);
    draw();
    main.querySelector(".results")?.scrollIntoView({ block: "nearest" });
  };

  const picker = (d: D) => {
    // The menu may have changed since the surprise was drawn.
    const still = surprise && d.entries.find((e) => e.id === surprise!.entry.id);
    const { picks, near } = still
      ? { picks: [{ entry: still, why: surprise!.why }], near: false }
      : Object.keys(answers).length
        ? product.choose(d, answers)
        : { picks: [], near: false };
    return html`<div class="shade" @click=${close}></div>
      <section class="picker" role="dialog" aria-modal="true" aria-labelledby="pick">
        <div class="top">
          <h2 id="pick" tabindex="-1">${t("guest.help")}</h2>
          <button class="close" @click=${close}>${t("guest.close")}</button>
        </div>
        <p class="hint">${t("guest.skip")}</p>
        ${product.questions(d).map(question)}
        <button class="surprise" @click=${() => byChance(d)}>${t(still ? "guest.another" : "guest.surprise")}</button>
        <div class="results" aria-live="polite">
          ${near && picks.length ? html`<p class="hint">${t("guest.near")}</p>` : nothing}
          <ul class="entries">
            ${repeat(picks, (p) => p.entry.id, (p) => row(p.entry, d, p.why))}
          </ul>
        </div>
      </section>`;
  };

  const question = (q: Question) => {
    const all = q.groups.reduce<Choice[]>((list, g) => list.concat(g.choices), []);
    // A long list is the phone's own to show; a short one is quicker to tap.
    const list = html`<select aria-labelledby=${`q-${q.id}`} @change=${(e: Event) => answer(q.id, (e.target as HTMLSelectElement).value)}>
      <option value="" ?selected=${!answers[q.id]}>–</option>
      ${q.groups.map((g) => {
        const options = g.choices.map((c) => html`<option value=${c.id} ?selected=${answers[q.id] === c.id}>${c.label}</option>`);
        return g.label ? html`<optgroup label=${g.label}>${options}</optgroup>` : options;
      })}
    </select>`;
    const chips = html`<div class="chips">
      ${all.map(
        (c) => html`<button class="chip" aria-pressed=${answers[q.id] === c.id ? "true" : "false"} @click=${() => answer(q.id, c.id)}>
          ${c.label}
        </button>`,
      )}
    </div>`;
    return html`<div class="question" role="group" aria-labelledby=${`q-${q.id}`}>
      <h3 id=${`q-${q.id}`}>${q.label}</h3>
      ${all.length > 8 ? list : chips}
    </div>`;
  };

  // ----- asking ------------------------------------------------------------------------------------

  let timer: ReturnType<typeof setTimeout> | undefined;
  let endedAt = 0;
  let asking = false;
  const again = (ms: number, next: () => Promise<void>) => {
    clearTimeout(timer);
    timer = setTimeout(() => void next(), ms);
  };
  const over = (next: () => Promise<void>) => {
    if (!ended) endedAt = Date.now();
    ended = true;
    data = undefined;
    short = "";
    choosing = false;
    draw();
    if (Date.now() - endedAt < ASK_ON_MS) again(ASK_MS, next);
  };

  const askMenu = async () => {
    // Coming back to the page asks at once; never two at a time.
    if (asking) return;
    asking = true;
    const answer = await ask<D>(`${base}/data?language=${encodeURIComponent(navigator.language)}`);
    asking = false;
    if (answer === null) return over(askMenu);
    failed = answer ? 0 : failed + 1;
    if (answer) {
      ended = false;
      data = answer;
      document.title = answer.title;
    }
    draw();
    again(ASK_MS, askMenu);
  };

  const newCode = async () => {
    const answer = await ask<{ short: string; secret: string }>(`${base}/code`, "POST");
    if (answer === null) return over(newCode);
    if (!answer) return again(ASK_MS, newCode);
    ended = false;
    short = answer.short;
    draw();
    const waiting = async () => {
      const reply = await ask<{ waiting: boolean; address?: string }>(`${base}/code/${answer.secret}`);
      // Run out, or the page ended: a new code says which.
      if (reply === null) return newCode();
      if (reply?.address) return location.replace(reply.address);
      again(TV_ASK_MS, waiting);
    };
    again(TV_ASK_MS, waiting);
  };

  // ----- the screen --------------------------------------------------------------------------------

  addEventListener("resize", draw);
  addEventListener("keydown", (e) => e.key === "Escape" && choosing && close());
  const first = root.dataset.page === "tv" ? newCode : askMenu;
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && first === askMenu) void askMenu();
  });
  // A menu longer than the screen turns by itself on a TV nobody holds a remote to.
  ["pointerdown", "touchstart", "wheel", "keydown", "mousemove"].forEach((e) => addEventListener(e, () => (touched = Date.now()), { passive: true }));
  setInterval(() => {
    if (!large() || choosing || Date.now() - touched < IDLE_MS) return;
    const page = document.scrollingElement ?? root;
    const end = page.scrollTop + innerHeight >= page.scrollHeight - 4;
    if (page.scrollHeight > innerHeight + 4) scrollTo({ top: end ? 0 : page.scrollTop + innerHeight * 0.85, behavior: "smooth" });
  }, TURN_MS);

  draw();
  void first();
}
