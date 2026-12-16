// Labels and tags (SPEC §9b): print QR labels for humidors, shelves and boxes, and link
// Home Assistant's own NFC tags to them. A label holds only a link: no token, no secret.

import { define } from "./define";
import { LitElement, html, css, nothing } from "lit";
import { unsafeHTML } from "lit/directives/unsafe-html.js";
import { api, type Hass, type Index, type TagLink } from "./api";
import { cigarName, errorText } from "./format";
import { linkFor, targetDetail, targetKey, targetName, targetPath, webAddresses, type LinkStyle, type Target } from "./links";
import { encodeQr, qrSvg, type QrCode } from "./qr";
import { segmented } from "./segmented";
import { shared } from "./styles";

type Size = "small" | "medium" | "large";
const SIZES: Size[] = ["small", "medium", "large"];
/** Label width x height in mm. */
const SIZE_MM: Record<Size, [number, number]> = { small: [40, 25], medium: [60, 35], large: [90, 50] };
const SIZE_LABELS: Record<Size, string> = { small: "Small 40×25 mm", medium: "Medium 60×35 mm", large: "Large 90×50 mm" };
const STYLES: LinkStyle[] = ["app", "web"];
const STYLE_LABELS: Record<LinkStyle, string> = { app: "Home Assistant app", web: "Web address" };
const PREFS_KEY = "vitola-labels";

interface Prefs {
  style: LinkStyle;
  base: string;
  size: Size;
}

interface HaTag {
  id: string;
  name?: string | null;
  last_scanned?: string | null;
}

interface Label {
  key: string;
  target: Target;
  name: string;
  detail: string;
  link: string;
  code: QrCode;
}

function loadPrefs(): Prefs {
  try {
    return { style: "app", base: "", size: "medium", ...JSON.parse(localStorage.getItem(PREFS_KEY) ?? "{}") };
  } catch {
    return { style: "app", base: "", size: "medium" };
  }
}

function esc(s: string): string {
  return s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}

/** One label's markup; the same on screen and on paper. */
function labelHtml(l: Label): string {
  return (
    `<div class="label"><div class="qr">${qrSvg(l.code, { title: l.name })}</div>` +
    `<div class="text"><div class="name">${esc(l.name)}</div>` +
    (l.detail ? `<div class="detail">${esc(l.detail)}</div>` : "") +
    `<div class="mark">Vitola</div></div></div>`
  );
}

/** Label CSS in mm, black on white whatever the theme; shared by the preview, the large view and print. */
function sheetCss(size: Size, scope = ".sheet"): string {
  const [w, h] = SIZE_MM[size];
  const pad = size === "small" ? 2 : 2.5;
  const qr = h - pad * 2;
  const font = size === "small" ? 2.6 : size === "medium" ? 3.4 : 4.6;
  return `
    ${scope} { display: grid; grid-template-columns: repeat(auto-fill, ${w}mm); gap: 0; background: #fff; color: #000; }
    ${scope} .label { box-sizing: border-box; width: ${w}mm; height: ${h}mm; padding: ${pad}mm; display: flex; gap: ${pad}mm;
      align-items: stretch; border: 0.25mm dashed #000; margin: -0.125mm; background: #fff; color: #000;
      break-inside: avoid; page-break-inside: avoid; overflow: hidden; font-family: Helvetica, Arial, sans-serif; }
    ${scope} .qr { flex: none; width: ${qr}mm; height: ${qr}mm; }
    ${scope} .qr svg { display: block; width: 100%; height: 100%; }
    ${scope} .text { flex: 1; min-width: 0; display: flex; flex-direction: column; }
    ${scope} .name { font-size: ${font}mm; line-height: 1.15; font-weight: 700; overflow: hidden; overflow-wrap: anywhere;
      display: -webkit-box; -webkit-line-clamp: 4; -webkit-box-orient: vertical; }
    ${scope} .detail { font-size: ${font * 0.75}mm; margin-top: 0.8mm; overflow-wrap: anywhere; }
    ${scope} .mark { margin-top: auto; font-size: ${Math.max(2, font * 0.6)}mm; letter-spacing: 0.08em; text-transform: uppercase; }
  `;
}

export class VitolaLabelsView extends LitElement {
  static properties = {
    hass: { attribute: false },
    index: { attribute: false },
    humidorId: { attribute: false },
    _prefs: { state: true },
    _picked: { state: true },
    _big: { state: true },
    _tags: { state: true },
    _error: { state: true },
    _copied: { state: true },
  };
  hass!: Hass;
  index!: Index;
  /** Opened from a humidor's card: start with that humidor and its shelves. */
  humidorId?: string;
  _prefs: Prefs = loadPrefs();
  _picked = new Set<string>();
  _big: Label | null = null;
  _tags: HaTag[] | null = null;
  _error = "";
  _copied = false;

  private get tagLoaded(): boolean {
    return !!this.hass.config.components?.includes("tag");
  }

  connectedCallback() {
    super.connectedCallback();
    if (this.humidorId) {
      this.targetsOf(this.humidorId).forEach((t) => t.target !== "box" && this._picked.add(targetKey(t)));
    }
    if (this.tagLoaded) this.loadTags();
  }

  private async loadTags() {
    try {
      this._tags = await this.hass.callWS<HaTag[]>({ type: "tag/list" });
    } catch (err) {
      this._error = `Couldn't read Home Assistant's tags: ${errorText(err)}`;
      this._tags = [];
    }
  }

  // ----- what can be labelled -------------------------------------------------

  /** A humidor, its shelves, and the boxes in stock whose first sticks sit in it. */
  private targetsOf(humidorId: string): Target[] {
    const h = this.index.humidors.get(humidorId);
    if (!h) return [];
    const boxes = this.index.data.purchases
      .filter((p) => {
        const held = this.index.data.holdings.filter((x) => x.purchase_id === p.id && x.quantity > 0);
        return held.length && held[0].humidor_id === h.id;
      })
      .sort((a, b) => cigarName(this.index.cigars.get(a.cigar_id)).localeCompare(cigarName(this.index.cigars.get(b.cigar_id))));
    return [
      { target: "humidor", humidor_id: h.id },
      ...h.shelves.map((shelf): Target => ({ target: "shelf", humidor_id: h.id, shelf })),
      ...boxes.map((p): Target => ({ target: "box", purchase_id: p.id })),
    ];
  }

  private get humidors() {
    return this.index.data.humidors.filter((h) => !h.archived || h.id === this.humidorId);
  }

  private base(): string {
    const addresses = webAddresses(this.hass);
    return addresses.find((a) => a.url === this._prefs.base)?.url ?? addresses[0]?.url ?? window.location.origin;
  }

  private makeLabel(t: Target): Label | null {
    const name = targetName(this.index, t);
    if (name == null) return null;
    const link = linkFor(targetPath(t), this._prefs.style, this.base());
    return { key: targetKey(t), target: t, name, detail: targetDetail(this.index, t), link, code: encodeQr(link) };
  }

  private get labels(): Label[] {
    return this.humidors
      .flatMap((h) => this.targetsOf(h.id))
      .filter((t) => this._picked.has(targetKey(t)))
      .map((t) => this.makeLabel(t))
      .filter((l): l is Label => l != null);
  }

  private setPrefs(p: Partial<Prefs>) {
    this._prefs = { ...this._prefs, ...p };
    localStorage.setItem(PREFS_KEY, JSON.stringify(this._prefs));
  }

  private toggle(keys: string[], on: boolean) {
    const next = new Set(this._picked);
    keys.forEach((k) => (on ? next.add(k) : next.delete(k)));
    this._picked = next;
  }

  // ----- print and save -------------------------------------------------------

  /** Print through a hidden frame holding only the sheet, so HA's own page isn't printed. */
  private print(labels: Label[]) {
    const frame = document.createElement("iframe");
    frame.setAttribute("aria-hidden", "true");
    frame.style.cssText = "position:fixed;right:0;bottom:0;width:0;height:0;border:0;";
    frame.srcdoc =
      `<!DOCTYPE html><html><head><meta charset="utf-8"><title>Vitola labels</title><style>` +
      `@page { margin: 10mm; } html, body { margin: 0; background: #fff; color: #000; }` +
      `* { -webkit-print-color-adjust: exact; print-color-adjust: exact; }` +
      sheetCss(this._prefs.size) +
      `</style></head><body><div class="sheet">${labels.map(labelHtml).join("")}</div></body></html>`;
    frame.onload = () => {
      frame.contentWindow?.focus();
      frame.contentWindow?.print();
      window.setTimeout(() => frame.remove(), 60_000);
    };
    document.body.appendChild(frame);
  }

  /** A PNG of one label at 300 dpi-ish, drawn in the browser. */
  private async saveImage(l: Label) {
    const [wmm, hmm] = SIZE_MM.large;
    const px = 12; // pixels per mm
    const canvas = document.createElement("canvas");
    canvas.width = wmm * px;
    canvas.height = hmm * px;
    const ctx = canvas.getContext("2d")!;
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    const pad = 3 * px;
    // Whole pixels per module, so no hairlines appear between them.
    const m = Math.floor((canvas.height - pad * 2) / (l.code.size + 8));
    const qr = m * (l.code.size + 8);
    const top = Math.round((canvas.height - qr) / 2);
    ctx.fillStyle = "#000";
    l.code.modules.forEach((row, y) =>
      row.forEach((dark, x) => dark && ctx.fillRect(pad + (x + 4) * m, top + (y + 4) * m, m, m)),
    );
    const left = pad * 2 + qr;
    const width = canvas.width - left - pad;
    let y = pad + 5 * px;
    ctx.font = `bold ${5 * px}px Helvetica, Arial, sans-serif`;
    for (const line of wrap(ctx, l.name, width).slice(0, 4)) {
      ctx.fillText(line, left, y);
      y += 6 * px;
    }
    if (l.detail) {
      ctx.font = `${3.6 * px}px Helvetica, Arial, sans-serif`;
      ctx.fillText(l.detail, left, y, width);
    }
    ctx.font = `${3 * px}px Helvetica, Arial, sans-serif`;
    ctx.fillText("VITOLA", left, canvas.height - pad);
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/png"));
    if (!blob) return;
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `vitola-${l.name.replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "").toLowerCase() || "label"}.png`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(a.href), 10_000);
  }

  private async copy(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      this._copied = true;
      window.setTimeout(() => (this._copied = false), 2000);
    } catch {
      this._error = "Couldn't copy; select the link and copy it by hand.";
    }
  }

  // ----- render ---------------------------------------------------------------

  render() {
    const labels = this.labels;
    return html`
      ${this._error ? html`<div class="error-box">${this._error}</div>` : nothing}
      <div class="card">
        <h2>QR labels</h2>
        <p class="muted">
          Stick a label on a humidor, a shelf or a box. Scanning it with a phone opens that place in Vitola; it never
          changes your stock. A label holds only a link (no password, no token), and opening it still needs your Home
          Assistant login.
        </p>
        <h3>The code opens</h3>
        ${segmented(STYLES, this._prefs.style, (x) => x && this.setPrefs({ style: x }), {
          clearable: false,
          label: (x) => STYLE_LABELS[x],
        })}
        ${this._prefs.style === "app"
          ? html`<p class="muted">
              The Home Assistant app on the phone, at home or away. Works on iPhone and Android wherever the app is
              set up (with several servers, the app asks which). A phone without the app can't open it.
            </p>`
          : html`<div class="fields">
                <label class="field wide">
                  Address
                  <select @change=${(e: Event) => this.setPrefs({ base: (e.target as HTMLSelectElement).value })}>
                    ${webAddresses(this.hass).map(
                      (a) => html`<option value=${a.url} ?selected=${a.url === this.base()}>${a.label}: ${a.url}</option>`,
                    )}
                  </select>
                </label>
              </div>
              <p class="muted">
                Opens in any browser or camera app, but only where that address works: an address inside your home
                only at home. Use the external URL (or the app) for labels you scan away from home.
              </p>`}
        <h3>Size</h3>
        ${segmented(SIZES, this._prefs.size, (x) => x && this.setPrefs({ size: x }), {
          clearable: false,
          label: (x) => SIZE_LABELS[x],
        })}
      </div>

      <div class="card">
        <div class="row">
          <h2 class="grow">What to label</h2>
          <button class="link" @click=${() => (this._picked = new Set())}>None</button>
        </div>
        ${this.humidors.length ? this.humidors.map((h) => this.renderPicker(h.id)) : html`<p class="muted">Add a humidor first.</p>`}
      </div>

      <div class="card">
        <div class="row">
          <h2 class="grow">${labels.length} ${labels.length === 1 ? "label" : "labels"}</h2>
          <button class="primary" ?disabled=${!labels.length} @click=${() => this.print(labels)}>Print</button>
        </div>
        <p class="muted">Tap a label to see it large, save it as an image or copy its link. Print uses the browser's print dialog; cut along the dashed lines.</p>
        <div class="preview">
          ${unsafeHTML(`<style>${sheetCss(this._prefs.size)}</style>`)}
          <div class="sheet">
            ${labels.map(
              (l) => html`<div class="pick" role="button" tabindex="0" @click=${() => (this._big = l)} @keydown=${(e: KeyboardEvent) => e.key === "Enter" && (this._big = l)}>
                ${unsafeHTML(labelHtml(l))}
              </div>`,
            )}
          </div>
        </div>
      </div>

      ${this.renderTags()} ${this._big ? this.renderBig(this._big) : nothing}
    `;
  }

  private renderPicker(humidorId: string) {
    const targets = this.targetsOf(humidorId);
    const keys = targets.map(targetKey);
    const all = keys.every((k) => this._picked.has(k));
    const h = this.index.humidors.get(humidorId)!;
    return html`<div class="group">
      <div class="row">
        <h3 class="grow">${h.name}</h3>
        <button class="link" @click=${() => this.toggle(keys, !all)}>${all ? "None" : "All"}</button>
      </div>
      ${targets.map((t) => {
        const key = targetKey(t);
        const text =
          t.target === "humidor"
            ? "The humidor"
            : t.target === "shelf"
              ? `Shelf: ${t.shelf}`
              : `Box: ${targetName(this.index, t)}${targetDetail(this.index, t) ? ` · ${targetDetail(this.index, t)}` : ""}`;
        return html`<label class="check">
          <input type="checkbox" .checked=${this._picked.has(key)} @change=${(e: Event) => this.toggle([key], (e.target as HTMLInputElement).checked)} />
          ${text}
        </label>`;
      })}
    </div>`;
  }

  private renderBig(l: Label) {
    return html`<div class="overlay" @click=${(e: Event) => e.target === e.currentTarget && (this._big = null)}>
      <div class="big card">
        <div class="big-label">
          ${unsafeHTML(`<style>${sheetCss("large", ".big-label")}</style>`)}
          ${unsafeHTML(labelHtml(l))}
        </div>
        <p class="muted">This code opens:</p>
        <code class="link-text">${l.link}</code>
        <div class="row wrap">
          <button class="primary" @click=${() => this.saveImage(l)}>Save image</button>
          <button @click=${() => this.copy(l.link)}>${this._copied ? "Copied" : "Copy link"}</button>
          <span class="grow"></span>
          <button @click=${() => (this._big = null)}>Close</button>
        </div>
        <p class="muted">The link can also be written onto an NFC tag with any NFC writer app.</p>
      </div>
    </div>`;
  }

  // ----- NFC tags --------------------------------------------------------------

  /** Every target a tag can be linked to: humidors, shelves, boxes in stock (or already linked), cigars. */
  private get tagTargets(): { key: string; target: Target; text: string }[] {
    const linked = Object.values(this.index.settings.tag_links ?? {});
    const out: { key: string; target: Target; text: string }[] = [];
    for (const h of this.humidors) {
      for (const t of this.targetsOf(h.id)) {
        const name = targetName(this.index, t) ?? "";
        const detail = targetDetail(this.index, t);
        out.push({ key: targetKey(t), target: t, text: t.target === "box" ? `Box: ${name}${detail ? ` · ${detail}` : ""}` : name });
      }
    }
    for (const l of linked) {
      const t: Target = { ...l };
      delete (t as TagLink).open_on_phone;
      if (t.target === "box" && !out.some((o) => o.key === targetKey(t))) {
        out.push({ key: targetKey(t), target: t, text: `Box: ${targetName(this.index, t) ?? "deleted"}` });
      }
    }
    [...this.index.data.cigars]
      .sort((a, b) => cigarName(a).localeCompare(cigarName(b)))
      .forEach((c) => {
        const t: Target = { target: "cigar", cigar_id: c.id };
        out.push({ key: targetKey(t), target: t, text: `Cigar: ${cigarName(c)}` });
      });
    return out;
  }

  private async link(tagId: string, key: string, openOnPhone: boolean) {
    this._error = "";
    try {
      const target = key ? this.tagTargets.find((t) => t.key === key)?.target ?? null : null;
      await api.tagLink(this.hass, tagId, target, openOnPhone);
    } catch (err) {
      this._error = errorText(err);
    }
  }

  private renderTags() {
    if (!this.tagLoaded) {
      return html`<div class="card">
        <h2>NFC tags</h2>
        <p class="muted">Home Assistant's Tags integration isn't loaded here, so NFC tags can't be linked. It comes with Home Assistant's default setup.</p>
      </div>`;
    }
    const links = this.index.settings.tag_links ?? {};
    const tags = this._tags ?? [];
    const targets = this.tagTargets;
    return html`<div class="card">
      <h2>NFC tags</h2>
      <p class="muted">
        Write a tag with the Home Assistant app (Settings → Tags → Add tag → Write), then link it here. When it is
        scanned, Vitola fires “Tag scanned” on its Activity event (for automations) and, if you leave it on, sends the
        phone that scanned it a notification that opens the page. A scan alone never opens a page: that's up to the
        phone, see the README.
      </p>
      ${this._tags == null ? html`<p class="muted">Loading tags…</p>` : nothing}
      ${this._tags != null && !tags.length ? html`<p class="muted">No tags yet.</p>` : nothing}
      ${tags.map((tag) => {
        const link = links[tag.id];
        const current = link ? targetKey(link) : "";
        const gone = link && targetName(this.index, link) == null;
        return html`<div class="tag">
          <div class="field">
            ${tag.name || tag.id}
            <select @change=${(e: Event) => this.link(tag.id, (e.target as HTMLSelectElement).value, link?.open_on_phone ?? true)}>
              <option value="" ?selected=${!link}>Not linked</option>
              ${gone && !targets.some((t) => t.key === current) ? html`<option value=${current} selected>(deleted)</option>` : nothing}
              ${targets.map((t) => html`<option value=${t.key} ?selected=${t.key === current}>${t.text}</option>`)}
            </select>
          </div>
          ${link
            ? html`<label class="check">
                <input
                  type="checkbox"
                  .checked=${link.open_on_phone ?? true}
                  @change=${(e: Event) => this.link(tag.id, current, (e.target as HTMLInputElement).checked)}
                />
                Send the phone that scans it a notification that opens the page
              </label>`
            : nothing}
        </div>`;
      })}
    </div>`;
  }

  static styles = [
    shared,
    css`
      .group {
        margin-bottom: 8px;
      }
      .group h3 {
        margin: 12px 0 4px;
      }
      label.check {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 6px 0;
        font-size: 15px;
      }
      label.check input {
        width: 20px;
        height: 20px;
        flex: none;
      }
      .preview {
        overflow-x: auto;
        background: #fff;
        border-radius: 8px;
        padding: 8px;
      }
      .pick {
        cursor: pointer;
      }
      .tag {
        padding: 8px 0;
        border-bottom: 1px solid var(--divider-color);
      }
      .tag:last-child {
        border-bottom: none;
      }
      .overlay {
        position: fixed;
        inset: 0;
        z-index: 10;
        background: rgba(0, 0, 0, 0.6);
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 12px;
      }
      .big {
        max-width: 560px;
        width: 100%;
        max-height: 100%;
        overflow: auto;
      }
      .big-label {
        background: #fff;
        padding: 8px;
        border-radius: 8px;
        display: flex;
        justify-content: center;
        overflow: hidden;
        zoom: 1.5;
      }
      @media (max-width: 500px) {
        .big-label {
          zoom: 0.85;
        }
      }
      .link-text {
        display: block;
        font-size: 13px;
        overflow-wrap: anywhere;
        margin: 4px 0 12px;
        user-select: all;
      }
    `,
  ];
}
define("vitola-labels-view", VitolaLabelsView);

function wrap(ctx: CanvasRenderingContext2D, text: string, width: number): string[] {
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(/\s+/)) {
    const next = line ? `${line} ${word}` : word;
    if (ctx.measureText(next).width > width && line) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }
  if (line) lines.push(line);
  return lines;
}
