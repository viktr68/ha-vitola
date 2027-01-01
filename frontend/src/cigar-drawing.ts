// Drawn to scale (SPEC §9l): a cigar from the side, in the panel's theme.
//
//   <vitola-cigar-drawing .hass .settings .cigar .frame ruler hint>  one drawing (frame: shared by everything shown together)
//   <vitola-cigar-scale .hass .index .cigarId>             the cigar page's drawing with Compare sizes
//
// The geometry and the SVG are in cigar-shape.ts (also used by the print list).

import { define } from "./define";
import { LitElement, html, css, nothing } from "lit";
import { unsafeHTML } from "lit/directives/unsafe-html.js";
import type { Cigar, Hass, Index, Settings } from "./api";
import { FRAME_MM, VIEW_LEFT, VIEW_RIGHT, cigarSvg, drawable, frameFor, rulerTicks, type CigarSize } from "./cigar-shape";
import { cigarName, enumLabel, round, sizeText, t, usesInches } from "./format";
import { shared } from "./styles";

/** The wrapper leaf strips, served with the panel (PANEL_STATIC_URL in const.py). */
export const LEAF_URL = "/vitola_static/leaf";

/** The size in words, for screen readers: "Robusto drawn to scale, 5 inches long, ring gauge 50, box-pressed". */
export function sizeWords(hass: Hass, settings: Settings, c: CigarSize): string {
  if (!drawable(c)) return "";
  const length = usesInches(hass, settings)
    ? t("scale.inches", { count: round(c.length_mm / 25.4, 2) })
    : t("scale.millimetres", { count: round(c.length_mm, 0) });
  const params = { length, ring: c.ring_gauge };
  const base = c.shape ? t("scale.ariaShape", { ...params, shape: enumLabel("shape", c.shape) }) : t("scale.aria", params);
  const extras = [c.box_pressed ? t("common.boxPressed") : "", c.cap ? enumLabel("cap", c.cap).toLocaleLowerCase() : ""];
  return [base, ...extras].filter(Boolean).join(", ");
}

export class VitolaCigarDrawing extends LitElement {
  static properties = {
    hass: { attribute: false },
    settings: { attribute: false },
    cigar: { attribute: false },
    frame: { attribute: false },
    ruler: { type: Boolean },
    hint: { type: Boolean },
  };
  hass!: Hass;
  settings!: Settings;
  cigar: CigarSize | null = null;
  /** The common frame in mm; give every drawing shown together the same one (frameFor). */
  frame?: number;
  /** A small ruler under the drawing, in inches or centimetres as lengths are shown (SPEC Q3). */
  ruler = false;
  /** Say how to get a drawing when the size is missing (else nothing shows). */
  hint = false;

  render() {
    const c = this.cigar;
    if (!drawable(c)) return this.hint ? html`<p class="muted hint">${t("scale.hint")}</p>` : nothing;
    const frame = Math.max(this.frame ?? FRAME_MM, c.length_mm);
    const total = frame + VIEW_LEFT + VIEW_RIGHT;
    const svg = cigarSvg(c, { frame, label: sizeWords(this.hass, this.settings, c), leaf: LEAF_URL });
    return html`<div class="drawing">
      ${unsafeHTML(svg)}
      ${this.ruler
        ? html`<div class="ruler" aria-hidden="true" style="margin-left:${(VIEW_LEFT / total) * 100}%;width:${(frame / total) * 100}%">
            ${rulerTicks(frame, usesInches(this.hass, this.settings)).map(
              (tick) => html`<span class="tick ${tick.major ? "major" : ""}" style="left:${(tick.x / frame) * 100}%"></span>${tick.label
                ? html`<span class="label ${tick.x > frame - 12 ? "end" : ""}" style="left:${(tick.x / frame) * 100}%">${tick.label}</span>`
                : nothing}`,
            )}
          </div>`
        : nothing}
    </div>`;
  }

  static styles = [
    shared,
    css`
      :host {
        display: block;
        /* The outline and the ruler follow the theme's text colours; the wrapper is a real tobacco colour. */
        color: var(--primary-text-color);
      }
      .drawing {
        width: 100%;
        max-width: var(--vitola-drawing-width, 480px);
      }
      svg {
        display: block;
        width: 100%;
        height: auto;
        overflow: visible;
      }
      .ruler {
        position: relative;
        height: 20px;
        margin-top: 4px;
        border-top: 1px solid var(--secondary-text-color);
        color: var(--secondary-text-color);
        opacity: 0.8;
      }
      .tick {
        position: absolute;
        top: 0;
        height: 3px;
        border-left: 1px solid currentColor;
      }
      .tick.major {
        height: 6px;
      }
      .label {
        position: absolute;
        top: 6px;
        transform: translateX(-50%);
        font-size: 10px;
        line-height: 12px;
        white-space: nowrap;
      }
      .label.end {
        transform: translateX(-100%);
      }
      .hint {
        margin: 8px 0 0;
      }
    `,
  ];
}
define("vitola-cigar-drawing", VitolaCigarDrawing);

/** The cigar page's drawing (under the specs), with Compare sizes: another cigar drawn above or below, one frame. */
export class VitolaCigarScale extends LitElement {
  static properties = {
    hass: { attribute: false },
    index: { attribute: false },
    cigarId: { attribute: false },
    _comparing: { state: true },
    _other: { state: true },
  };
  hass!: Hass;
  index!: Index;
  cigarId!: string;
  _comparing = false;
  _other = "";

  render() {
    const cigar = this.index.cigars.get(this.cigarId);
    if (!cigar) return nothing;
    if (!drawable(cigar)) return html`<vitola-cigar-drawing .hass=${this.hass} .settings=${this.index.settings} .cigar=${cigar} hint></vitola-cigar-drawing>`;
    const others = this.index.data.cigars
      .filter((c) => c.id !== cigar.id && drawable(c))
      .sort((a, b) => cigarName(a).localeCompare(cigarName(b)));
    const other = this._comparing ? this.index.cigars.get(this._other) : undefined;
    const shown = other && drawable(other) ? [cigar, other] : [cigar];
    const frame = frameFor(shown);
    const named = shown.length > 1;
    return html`
      ${shown.map(
        (c, i) => html`${named ? html`<div class="name"><span>${cigarName(c)}</span> <span class="muted">${sizeText(this.hass, this.index.settings, c)}</span></div>` : nothing}
          <vitola-cigar-drawing .hass=${this.hass} .settings=${this.index.settings} .cigar=${c} .frame=${frame} ?ruler=${i === shown.length - 1}></vitola-cigar-drawing>`,
      )}
      ${this._comparing
        ? html`<div class="row compare">
            <label class="field grow">
              ${t("scale.compareWith")}
              <select @change=${(e: Event) => (this._other = (e.target as HTMLSelectElement).value)}>
                <option value="" ?selected=${!this._other}>${t("scale.pickCigar")}</option>
                ${others.map((c: Cigar) => html`<option value=${c.id} ?selected=${c.id === this._other}>${cigarName(c)} · ${sizeText(this.hass, this.index.settings, c)}</option>`)}
              </select>
            </label>
            <button class="link" @click=${() => ((this._comparing = false), (this._other = ""))}>${t("common.close")}</button>
          </div>`
        : others.length
          ? html`<button class="link open" @click=${() => (this._comparing = true)}>${t("scale.compare")}</button>`
          : nothing}
    `;
  }

  static styles = [
    shared,
    css`
      :host {
        margin-top: 12px;
      }
      .name {
        margin: 10px 0 2px;
        font-size: 14px;
      }
      .name:first-child {
        margin-top: 0;
      }
      .compare {
        margin-top: 12px;
        align-items: flex-end;
      }
      .compare .field {
        margin-bottom: 0;
      }
      .open {
        margin-top: 4px;
        padding-left: 0;
      }
    `,
  ];
}
define("vitola-cigar-scale", VitolaCigarScale);
