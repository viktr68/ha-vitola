// A radar (spider) chart in SVG for palate profiles (SPEC §9h): one spoke per flavor group,
// one or two shapes. Drawn at the element's real width like the other charts, in theme colors.
// The second shape is dashed and in the accent color, with a legend, so neither is told by color alone.
// Tapping a spoke (anywhere in its slice) shows every shape's value for it above the chart.

import { define } from "./define";
import { LitElement, html, svg, css, nothing } from "lit";
import { t } from "./i18n/index.ts";
import { numberText } from "./profile.ts";

export interface RadarSeries {
  /** Shown in the legend and the readout when there are two. */
  name: string;
  /** One value per axis, ≥ 0 (shares). */
  values: number[];
}

const MAX_SIZE = 420;

export class VitolaRadar extends LitElement {
  static properties = {
    axes: { attribute: false },
    series: { attribute: false },
    format: { attribute: false },
    hint: {},
    _width: { state: true },
    _sel: { state: true },
  };
  axes: string[] = [];
  series: RadarSeries[] = [];
  format: (v: number) => string = (v) => numberText(v);
  hint?: string;
  _width = 0;
  _sel: number | null = null;
  private _observer?: ResizeObserver;

  connectedCallback() {
    super.connectedCallback();
    this._observer = new ResizeObserver((entries) => {
      const w = Math.floor(entries[0].contentRect.width);
      if (w && w !== this._width) this._width = w;
    });
    this._observer.observe(this);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this._observer?.disconnect();
  }

  protected willUpdate(changed: Map<string, unknown>) {
    if (changed.has("axes") || changed.has("series")) this._sel = null;
  }

  private pick(i: number) {
    this._sel = this._sel === i ? null : i;
  }

  private readout(): string {
    const i = this._sel;
    if (i == null) return this.hint ?? t("palate.tapSpoke");
    const values = this.series.map((s) =>
      this.series.length > 1 ? `${s.name} ${this.format(s.values[i] ?? 0)}` : this.format(s.values[i] ?? 0),
    );
    return `${this.axes[i]}: ${values.join(" · ")}`;
  }

  render() {
    return html`<div class="readout ${this._sel != null ? "on" : ""}" aria-live="polite">${this.readout()}</div>
      ${this._width ? this.chart() : html`<div style="height:240px"></div>`}
      ${this.series.length > 1
        ? html`<div class="legend">
            ${this.series.map(
              (s, k) => html`<span class="key"
                ><svg width="22" height="10" aria-hidden="true">
                  <line class="swatch s${k}" x1="1" x2="21" y1="5" y2="5"></line></svg
                >${s.name}</span
              >`,
            )}
          </div>`
        : nothing}`;
  }

  private chart() {
    const n = this.axes.length;
    if (!n) return nothing;
    const w = Math.min(this._width, MAX_SIZE);
    // Room for the group names left and right; at phone width the rings shrink, the text does not.
    const padX = Math.min(92, Math.max(64, w * 0.24));
    const r = Math.max(40, w / 2 - padX);
    const padY = 34;
    const h = Math.round(2 * r + 2 * padY);
    const cx = w / 2;
    const cy = h / 2;
    const top = Math.max(0, ...this.series.flatMap((s) => s.values)) || 1;
    const angle = (i: number) => -Math.PI / 2 + (2 * Math.PI * i) / n;
    const at = (i: number, radius: number): [number, number] => [
      cx + radius * Math.cos(angle(i)),
      cy + radius * Math.sin(angle(i)),
    ];
    const polygon = (radius: (i: number) => number) =>
      Array.from({ length: n }, (_, i) => at(i, radius(i)).map((v) => v.toFixed(1)).join(",")).join(" ");

    const rings = [1 / 3, 2 / 3, 1].map(
      (f) => svg`<polygon class="ring" points=${polygon(() => r * f)}></polygon>`,
    );
    const spokes = this.axes.map((_, i) => {
      const [x, y] = at(i, r);
      return svg`<line class="spoke" x1=${cx} y1=${cy} x2=${x} y2=${y}></line>`;
    });
    const sel = this._sel;
    const labels = this.axes.map((name, i) => {
      const [x, y] = at(i, r + 10);
      const cos = Math.cos(angle(i));
      const sin = Math.sin(angle(i));
      const anchor = cos > 0.3 ? "start" : cos < -0.3 ? "end" : "middle";
      // Two lines for "Floral / herbal": split at the slash so it fits at phone width.
      const lines = name.includes(" / ") ? name.split(" / ").map((p, k, all) => (k < all.length - 1 ? `${p} /` : p)) : [name];
      const lineH = 13;
      const y0 = y + (sin > 0.3 ? 10 : sin < -0.3 ? -(lines.length - 1) * lineH - 2 : 4 - ((lines.length - 1) * lineH) / 2);
      return svg`<text class="label ${sel === i ? "on" : ""}" x=${x} y=${y0} text-anchor=${anchor}>
        ${lines.map((line, k) => svg`<tspan x=${x} dy=${k ? lineH : 0}>${line}</tspan>`)}
      </text>`;
    });
    const shapes = this.series.map(
      (s, k) => svg`<polygon class="shape s${k}" points=${polygon((i) => (r * (s.values[i] ?? 0)) / top)}></polygon>
        ${s.values.map((v, i) => {
          if (!v) return nothing;
          const [x, y] = at(i, (r * v) / top);
          return svg`<circle class="point s${k}" cx=${x} cy=${y} r=${sel === i ? 4.5 : 3}></circle>`;
        })}`,
    );
    // The outer ring's value, written by the top spoke.
    const scale = svg`<text class="tick" x=${cx + 4} y=${cy - r + 12}>${this.format(top)}</text>`;
    const half = Math.PI / n;
    const hits = this.axes.map((name, i) => {
      const a0 = angle(i) - half;
      const a1 = angle(i) + half;
      const reach = r + 24;
      const d = `M${cx},${cy}L${cx + reach * Math.cos(a0)},${cy + reach * Math.sin(a0)}A${reach},${reach} 0 0 1 ${
        cx + reach * Math.cos(a1)
      },${cy + reach * Math.sin(a1)}Z`;
      return svg`<path class="hit" d=${d} @click=${() => this.pick(i)}><title>${name}</title></path>`;
    });
    const selLine =
      sel != null
        ? (() => {
            const [x, y] = at(sel, r);
            return svg`<line class="spoke on" x1=${cx} y1=${cy} x2=${x} y2=${y}></line>`;
          })()
        : nothing;
    return html`<svg width=${w} height=${h} viewBox="0 0 ${w} ${h}" role="img" aria-label=${this.axes.join(", ")}>
      ${rings}${spokes}${selLine}${shapes}${labels}${scale}${hits}
    </svg>`;
  }

  static styles = css`
    :host {
      display: block;
      margin: 4px 0 8px;
      -webkit-tap-highlight-color: transparent;
    }
    svg {
      display: block;
      margin: 0 auto;
      overflow: visible;
    }
    .readout {
      font-size: 13px;
      min-height: 18px;
      color: var(--secondary-text-color);
      margin-bottom: 2px;
    }
    .readout.on {
      color: var(--primary-text-color);
      font-weight: 500;
    }
    .ring {
      fill: none;
      stroke: var(--divider-color);
      stroke-width: 1;
      stroke-dasharray: 2 3;
    }
    .spoke {
      stroke: var(--divider-color);
      stroke-width: 1;
    }
    .spoke.on {
      stroke: var(--primary-text-color);
      opacity: 0.5;
    }
    .label {
      fill: var(--secondary-text-color);
      font-size: 12px;
      font-family: inherit;
    }
    .label.on {
      fill: var(--primary-text-color);
      font-weight: 500;
    }
    .tick {
      fill: var(--secondary-text-color);
      font-size: 10px;
      font-family: inherit;
    }
    .shape {
      stroke-width: 2;
      stroke-linejoin: round;
    }
    .shape.s0 {
      fill: var(--primary-color);
      fill-opacity: 0.22;
      stroke: var(--primary-color);
    }
    .shape.s1 {
      fill: var(--accent-color, #ff9800);
      fill-opacity: 0.12;
      stroke: var(--accent-color, #ff9800);
      stroke-dasharray: 5 4;
    }
    .point.s0 {
      fill: var(--primary-color);
    }
    .point.s1 {
      fill: var(--accent-color, #ff9800);
    }
    .hit {
      fill: transparent;
      cursor: pointer;
    }
    .legend {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 4px 16px;
      font-size: 13px;
      margin-top: 4px;
    }
    .key {
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }
    .swatch {
      stroke-width: 3;
      stroke-linecap: round;
    }
    .swatch.s0 {
      stroke: var(--primary-color);
    }
    .swatch.s1 {
      stroke: var(--accent-color, #ff9800);
      stroke-dasharray: 5 4;
      stroke-linecap: butt;
    }
  `;
}
define("vitola-radar", VitolaRadar);
