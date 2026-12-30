// Small SVG charts for the Stats screen: columns, a line, and dots; plus labelled bar rows.
// Drawn at the element's real pixel width so text stays its true size, in the theme's colors.
// One series per chart, so no legend; tapping a mark shows its value above the chart.

import { define } from "./define";
import { LitElement, html, svg, css, nothing } from "lit";
import { t } from "./i18n/index.ts";
import { numberText } from "./profile.ts";

export interface ChartPoint {
  /** Short axis label ("Mar"). */
  label: string;
  value: number | null;
  /** What tapping it shows ("March 2026: 4 smokes"). */
  text: string;
  /** Always label this one (a year's January); others make room for it. */
  major?: boolean;
}

export interface ChartDot {
  x: number;
  y: number;
  text: string;
}

type Kind = "columns" | "line" | "dots";

const PAD = { top: 10, right: 10, bottom: 22, left: 36 };

/** A round top for the axis: 1, 2, 2.5 or 5 times a power of ten. */
export function niceMax(value: number): number {
  if (value <= 0) return 1;
  const p = 10 ** Math.floor(Math.log10(value));
  for (const m of [1, 2, 2.5, 5, 10]) if (value <= m * p) return m * p;
  return 10 * p;
}

const compact = (n: number): string =>
  Math.abs(n) >= 10_000
    ? `${numberText(n / 1000, 0)}k`
    : Math.abs(n) >= 1000
      ? `${numberText(n / 1000, 1)}k`
      : numberText(n, 1);

export class VitolaChart extends LitElement {
  static properties = {
    kind: {},
    points: { attribute: false },
    dots: { attribute: false },
    yMin: { attribute: false },
    yMax: { attribute: false },
    xLabel: { attribute: false },
    yFormat: { attribute: false },
    xFormat: { attribute: false },
    hint: {},
    joined: { type: Boolean },
    height: { type: Number },
    _width: { state: true },
    _sel: { state: true },
  };
  kind: Kind = "columns";
  points: ChartPoint[] = [];
  dots: ChartDot[] = [];
  yMin?: number;
  yMax?: number;
  yFormat: (n: number) => string = compact;
  xFormat: (n: number) => string = compact;
  /** What the readout says before anything is tapped; a default in the current language when unset. */
  hint?: string;
  /** Dots only: join them left to right with a line (one series over a continuous x, SPEC §9j). */
  joined = false;
  height = 160;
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
    if (changed.has("points") || changed.has("dots")) this._sel = null;
  }

  private pick(i: number) {
    this._sel = this._sel === i ? null : i;
  }

  render() {
    const readout =
      this._sel != null
        ? (this.kind === "dots" ? this.dots[this._sel]?.text : this.points[this._sel]?.text) ?? ""
        : this.hint ?? t("stats.tapColumn");
    return html`<div class="readout ${this._sel != null ? "on" : ""}" aria-live="polite">${readout}</div>
      ${this._width ? this.chart() : html`<div style="height:${this.height}px"></div>`}`;
  }

  private chart() {
    const w = this._width;
    const h = this.height;
    const plotW = Math.max(10, w - PAD.left - PAD.right);
    const plotH = h - PAD.top - PAD.bottom;
    const values =
      this.kind === "dots" ? this.dots.map((d) => d.y) : this.points.map((p) => p.value).filter((v): v is number => v != null);
    const lo = this.yMin ?? 0;
    const hi = this.yMax ?? niceMax(Math.max(0, ...values));
    const span = hi - lo || 1;
    const y = (v: number) => PAD.top + plotH - ((Math.min(hi, Math.max(lo, v)) - lo) / span) * plotH;
    const ticks = [lo, lo + span / 2, hi];

    const grid = svg`${ticks.map(
      (t) => svg`<line class="grid" x1=${PAD.left} x2=${w - PAD.right} y1=${y(t)} y2=${y(t)}></line>
        <text class="tick" x=${PAD.left - 6} y=${y(t) + 4} text-anchor="end">${this.yFormat(t)}</text>`,
    )}`;

    let marks;
    if (this.kind === "dots") marks = this.dotMarks(plotW, y);
    else marks = this.seriesMarks(plotW, y, lo);

    return html`<svg width=${w} height=${h} viewBox="0 0 ${w} ${h}" role="img">
      ${grid}${marks}
    </svg>`;
  }

  private seriesMarks(plotW: number, y: (v: number) => number, lo: number) {
    const n = this.points.length || 1;
    const band = plotW / n;
    const cx = (i: number) => PAD.left + band * i + band / 2;
    const base = y(lo);
    // Show only as many axis labels as fit (~38 px each).
    const every = Math.max(1, Math.ceil((38 * n) / plotW));
    const majors = this.points.flatMap((p, i) => (p.major ? [i] : []));
    const show = (i: number) =>
      majors.length
        ? this.points[i].major || (majors.every((j) => Math.abs(j - i) >= every) && (i - majors[0]) % every === 0)
        : (n - 1 - i) % every === 0;
    const labels = this.points.map((p, i) =>
      show(i)
        ? svg`<text class="tick" x=${cx(i)} y=${this.height - 6} text-anchor="middle">${p.label}</text>`
        : nothing,
    );
    const sel = this._sel;
    const hits = this.points.map(
      (p, i) => svg`<rect class="hit" x=${PAD.left + band * i} y=${PAD.top} width=${band} height=${base - PAD.top + 4}
        @click=${() => this.pick(i)}><title>${p.text}</title></rect>`,
    );
    if (this.kind === "columns") {
      const bw = Math.max(2, Math.min(28, band - 2));
      const r = Math.min(4, bw / 2);
      const cols = this.points.map((p, i) => {
        if (!p.value) return nothing;
        const top = y(p.value);
        const x = cx(i) - bw / 2;
        const hgt = Math.max(2, base - top);
        const rr = Math.min(r, hgt);
        const d = `M${x},${base}V${top + rr}Q${x},${top} ${x + rr},${top}H${x + bw - rr}Q${x + bw},${top} ${x + bw},${top + rr}V${base}Z`;
        return svg`<path class="mark ${sel != null && sel !== i ? "dim" : ""}" d=${d}></path>`;
      });
      return svg`${cols}<line class="axis" x1=${PAD.left} x2=${PAD.left + plotW} y1=${base} y2=${base}></line>${labels}${hits}`;
    }
    // line: segments join neighbours that both have a value
    const segs: string[] = [];
    let cur = "";
    this.points.forEach((p, i) => {
      if (p.value == null) {
        if (cur) segs.push(cur);
        cur = "";
        return;
      }
      cur += `${cur ? "L" : "M"}${cx(i)},${y(p.value)}`;
    });
    if (cur) segs.push(cur);
    const dots = this.points.map((p, i) =>
      p.value == null
        ? nothing
        : svg`<circle class="dot ${sel === i ? "on" : ""}" cx=${cx(i)} cy=${y(p.value)} r=${sel === i ? 6 : 4}></circle>`,
    );
    return svg`${segs.map((d) => svg`<path class="line" d=${d}></path>`)}${dots}${labels}${hits}`;
  }

  private dotMarks(plotW: number, y: (v: number) => number) {
    const xs = this.dots.map((d) => d.x);
    const xHi = niceMax(Math.max(0, ...xs));
    const x = (v: number) => PAD.left + (v / xHi) * plotW;
    const xticks = [0, xHi / 2, xHi];
    const sel = this._sel;
    const path = this.joined
      ? [...this.dots]
          .sort((a, b) => a.x - b.x)
          .map((d, i) => `${i ? "L" : "M"}${x(d.x)},${y(d.y)}`)
          .join("")
      : "";
    return svg`
      ${path ? svg`<path class="line" d=${path}></path>` : nothing}
      ${xticks.map(
        (t, i) => svg`<text class="tick" x=${x(t)} y=${this.height - 6} text-anchor=${i === 0 ? "start" : i === 2 ? "end" : "middle"}>${this.xFormat(t)}</text>`,
      )}
      ${this.dots.map(
        (d, i) => svg`<circle class="dot ${sel === i ? "on" : sel != null ? "dim" : ""}" cx=${x(d.x)} cy=${y(d.y)} r=${sel === i ? 7 : 5}></circle>`,
      )}
      ${this.dots.map(
        (d, i) => svg`<circle class="hit" cx=${x(d.x)} cy=${y(d.y)} r="14" @click=${() => this.pick(i)}><title>${d.text}</title></circle>`,
      )}`;
  }

  static styles = css`
    :host {
      display: block;
      margin: 4px 0 8px;
      -webkit-tap-highlight-color: transparent;
    }
    svg {
      display: block;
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
    .grid {
      stroke: var(--divider-color);
      stroke-width: 1;
      stroke-dasharray: 2 3;
    }
    .axis {
      stroke: var(--divider-color);
      stroke-width: 1;
    }
    .tick {
      fill: var(--secondary-text-color);
      font-size: 11px;
      font-family: inherit;
    }
    .mark {
      fill: var(--primary-color);
    }
    .mark.dim,
    .dot.dim {
      opacity: 0.45;
    }
    .line {
      fill: none;
      stroke: var(--primary-color);
      stroke-width: 2;
      stroke-linejoin: round;
      stroke-linecap: round;
    }
    .dot {
      fill: var(--primary-color);
      stroke: var(--ha-card-background, var(--card-background-color, #fff));
      stroke-width: 2;
    }
    .hit {
      fill: transparent;
      cursor: pointer;
    }
  `;
}
define("vitola-chart", VitolaChart);

export interface BarRow {
  label: string;
  value: number;
  /** The number written out ("8 sticks · $160"). */
  text: string;
  click?: () => void;
}

/** A labelled horizontal bar per row; the number is always written out, never told by length alone. */
export function barRows(rows: BarRow[], max?: number) {
  const top = max ?? Math.max(0, ...rows.map((r) => r.value));
  return html`<div class="bars">
    ${rows.map(
      (r) => html`<div class="bar-row ${r.click ? "link" : ""}" @click=${r.click ?? nothing}>
        <div class="bar-label">${r.label}</div>
        <div class="bar-text">${r.text}</div>
        <svg class="bar" width="100%" height="8" aria-hidden="true">
          <rect class="bar-bg" x="0" y="0" width="100%" height="8" rx="4"></rect>
          ${r.value > 0
            ? svg`<rect class="bar-fill" x="0" y="0" width="${Math.max(2, top ? (r.value / top) * 100 : 0)}%" height="8" rx="4"></rect>`
            : nothing}
        </svg>
      </div>`,
    )}
  </div>`;
}

export const barStyles = css`
  .bars {
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin: 6px 0 4px;
  }
  .bar-row {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    column-gap: 8px;
    row-gap: 3px;
    align-items: baseline;
    font-size: 14px;
  }
  .bar-row.link {
    cursor: pointer;
  }
  .bar-label {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .bar-text {
    color: var(--secondary-text-color);
    font-size: 13px;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }
  svg.bar {
    grid-column: 1 / -1;
    display: block;
  }
  .bar-bg {
    fill: var(--secondary-background-color, rgba(127, 127, 127, 0.15));
  }
  .bar-fill {
    fill: var(--primary-color);
  }
`;
