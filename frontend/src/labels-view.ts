// Labels and tags (SPEC §9f): print QR labels for humidors, shelves and boxes, and link
// Home Assistant's own NFC tags to them. A label holds only a link: no token, no secret.

import { define } from "./define";
import { LitElement, html, css, nothing } from "lit";
import { unsafeHTML } from "lit/directives/unsafe-html.js";
import { api, type Hass, type Index, type TagLink } from "./api";
import { cigarName, errorText, t } from "./format";
import { linkFor, targetDetail, targetKey, targetName, targetPath, webAddresses, type LinkStyle, type Target } from "./links";
import { encodeQr, qrSvg, type QrCode } from "./qr";
import { segmented } from "./segmented";
import { shared } from "./styles";

type Size = "small" | "medium" | "large";
const SIZES: Size[] = ["small", "medium", "large"];
/** Label width x height in mm. */
const SIZE_MM: Record<Size, [number, number]> = { small: [40, 25], medium: [60, 35], large: [90, 50] };
const SIZE_KEYS = { small: "labels.sizeSmall", medium: "labels.sizeMedium", large: "labels.sizeLarge" } as const;
const STYLES: LinkStyle[] = ["app", "web"];
const STYLE_KEYS = { app: "labels.styleApp", web: "labels.styleWeb" } as const;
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
      this.targetsOf(this.humidorId).forEach((x) => x.target !== "box" && this._picked.add(targetKey(x)));
    }
    if (this.tagLoaded) this.loadTags();
  }

  private async loadTags() {
    try {
      this._tags = await this.hass.callWS<HaTag[]>({ type: "tag/list" });
    } catch (err) {
      this._error = t("labels.tagsError", { error: errorText(err) });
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

  private makeLabel(target: Target): Label | null {
    const name = targetName(this.index, target);
    if (name == null) return null;
    const link = linkFor(targetPath(target), this._prefs.style, this.base());
    return { key: targetKey(target), target, name, detail: targetDetail(this.index, target), link, code: encodeQr(link) };
  }

  private get labels(): Label[] {
    return this.humidors
      .flatMap((h) => this.targetsOf(h.id))
      .filter((x) => this._picked.has(targetKey(x)))
      .map((x) => this.makeLabel(x))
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
      `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${esc(t("labels.printTitle"))}</title><style>` +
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
      this._error = t("labels.copyFailed");
    }
  }

  // ----- render ---------------------------------------------------------------

  render() {
    const labels = this.labels;
    return html`
      ${this._error ? html`<div class="error-box">${this._error}</div>` : nothing}
      <div class="card">
        <h2>${t("labels.qrTitle")}</h2>
        <p class="muted">${t("labels.qrText")}</p>
        <h3>${t("labels.codeOpens")}</h3>
        ${segmented(STYLES, this._prefs.style, (x) => x && this.setPrefs({ style: x }), {
          clearable: false,
          label: (x) => t(STYLE_KEYS[x]),
        })}
        ${this._prefs.style === "app"
          ? html`<p class="muted">${t("labels.appText")}</p>`
          : html`<div class="fields">
                <label class="field wide">
                  ${t("labels.address")}
                  <select @change=${(e: Event) => this.setPrefs({ base: (e.target as HTMLSelectElement).value })}>
                    ${webAddresses(this.hass).map(
                      (a) => html`<option value=${a.url} ?selected=${a.url === this.base()}>${a.label}: ${a.url}</option>`,
                    )}
                  </select>
                </label>
              </div>
              <p class="muted">${t("labels.webText")}</p>`}
        <h3>${t("labels.size")}</h3>
        ${segmented(SIZES, this._prefs.size, (x) => x && this.setPrefs({ size: x }), {
          clearable: false,
          label: (x) => t(SIZE_KEYS[x]),
        })}
      </div>

      <div class="card">
        <div class="row">
          <h2 class="grow">${t("labels.whatToLabel")}</h2>
          <button class="link" @click=${() => (this._picked = new Set())}>${t("labels.none")}</button>
        </div>
        ${this.humidors.length ? this.humidors.map((h) => this.renderPicker(h.id)) : html`<p class="muted">${t("labels.addHumidorFirst")}</p>`}
      </div>

      <div class="card">
        <div class="row">
          <h2 class="grow">${t("labels.count", { count: labels.length })}</h2>
          <button class="primary" ?disabled=${!labels.length} @click=${() => this.print(labels)}>${t("labels.print")}</button>
        </div>
        <p class="muted">${t("labels.previewText")}</p>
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

      ${this.index.readOnly ? nothing : this.renderTags()} ${this._big ? this.renderBig(this._big) : nothing}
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
        <button class="link" @click=${() => this.toggle(keys, !all)}>${all ? t("labels.none") : t("labels.all")}</button>
      </div>
      ${targets.map((x) => {
        const key = targetKey(x);
        const text =
          x.target === "humidor"
            ? t("labels.theHumidor")
            : x.target === "shelf"
              ? t("labels.shelf", { shelf: x.shelf })
              : t("labels.box", {
                  name: `${targetName(this.index, x)}${targetDetail(this.index, x) ? ` · ${targetDetail(this.index, x)}` : ""}`,
                });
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
        <p class="muted">${t("labels.thisCodeOpens")}</p>
        <code class="link-text">${l.link}</code>
        <div class="row wrap">
          <button class="primary" @click=${() => this.saveImage(l)}>${t("labels.saveImage")}</button>
          <button @click=${() => this.copy(l.link)}>${this._copied ? t("labels.copied") : t("labels.copyLink")}</button>
          <span class="grow"></span>
          <button @click=${() => (this._big = null)}>${t("common.close")}</button>
        </div>
        <p class="muted">${t("labels.nfcWrite")}</p>
      </div>
    </div>`;
  }

  // ----- NFC tags --------------------------------------------------------------

  /** Every target a tag can be linked to: humidors, shelves, boxes in stock (or already linked), cigars. */
  private get tagTargets(): { key: string; target: Target; text: string }[] {
    const linked = Object.values(this.index.settings.tag_links ?? {});
    const out: { key: string; target: Target; text: string }[] = [];
    for (const h of this.humidors) {
      for (const x of this.targetsOf(h.id)) {
        const name = targetName(this.index, x) ?? "";
        const detail = targetDetail(this.index, x);
        out.push({ key: targetKey(x), target: x, text: x.target === "box" ? t("labels.box", { name: `${name}${detail ? ` · ${detail}` : ""}` }) : name });
      }
    }
    for (const l of linked) {
      const x: Target = { ...l };
      delete (x as TagLink).open_on_phone;
      if (x.target === "box" && !out.some((o) => o.key === targetKey(x))) {
        out.push({ key: targetKey(x), target: x, text: t("labels.box", { name: targetName(this.index, x) ?? t("labels.deletedWord") }) });
      }
    }
    [...this.index.data.cigars]
      .sort((a, b) => cigarName(a).localeCompare(cigarName(b)))
      .forEach((c) => {
        const x: Target = { target: "cigar", cigar_id: c.id };
        out.push({ key: targetKey(x), target: x, text: t("labels.cigar", { name: cigarName(c) }) });
      });
    return out;
  }

  private async link(tagId: string, key: string, openOnPhone: boolean) {
    this._error = "";
    try {
      const target = key ? this.tagTargets.find((x) => x.key === key)?.target ?? null : null;
      await api.tagLink(this.hass, tagId, target, openOnPhone);
    } catch (err) {
      this._error = errorText(err);
    }
  }

  private renderTags() {
    if (!this.tagLoaded) {
      return html`<div class="card">
        <h2>${t("labels.nfcTitle")}</h2>
        <p class="muted">${t("labels.noTagIntegration")}</p>
      </div>`;
    }
    const links = this.index.settings.tag_links ?? {};
    const tags = this._tags ?? [];
    const targets = this.tagTargets;
    return html`<div class="card">
      <h2>${t("labels.nfcTitle")}</h2>
      <p class="muted">${t("labels.nfcText")}</p>
      ${this._tags == null ? html`<p class="muted">${t("labels.loadingTags")}</p>` : nothing}
      ${this._tags != null && !tags.length ? html`<p class="muted">${t("labels.noTags")}</p>` : nothing}
      ${tags.map((tag) => {
        const link = links[tag.id];
        const current = link ? targetKey(link) : "";
        const gone = link && targetName(this.index, link) == null;
        return html`<div class="tag">
          <div class="field">
            ${tag.name || tag.id}
            <select @change=${(e: Event) => this.link(tag.id, (e.target as HTMLSelectElement).value, link?.open_on_phone ?? true)}>
              <option value="" ?selected=${!link}>${t("labels.notLinked")}</option>
              ${gone && !targets.some((x) => x.key === current) ? html`<option value=${current} selected>${t("labels.deleted")}</option>` : nothing}
              ${targets.map((x) => html`<option value=${x.key} ?selected=${x.key === current}>${x.text}</option>`)}
            </select>
          </div>
          ${link
            ? html`<label class="check">
                <input
                  type="checkbox"
                  .checked=${link.open_on_phone ?? true}
                  @change=${(e: Event) => this.link(tag.id, current, (e.target as HTMLInputElement).checked)}
                />
                ${t("labels.notify")}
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
