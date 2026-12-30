// One humidity or temperature graph, drawn as SVG at the element's own width
// (no chart library). Theme colors, so it follows light and dark.
// Behind the line: the target band (humidity) and the lowest–highest envelope;
// a dashed marker for the day the humidification was changed. Tap or hover
// for the reading at that time. Door openings, when the humidor has a door
// sensor, as light bands over the time the door was open (SPEC §5a); tapping one says
// what the visit did to the humidity (SPEC §13.1). The time the alerts were paused is
// shaded and named (SPEC §13.2).

import { define } from "./define";
import { LitElement, html, svg, css, nothing, type PropertyValues } from "lit";
import type { ClimatePeriod, ClimatePoint } from "./climate-api";
import { valueText } from "./climate-api";
import { enumLabel, t } from "./i18n/index.ts";
import { reasonWord, type PauseReason } from "./pause";
import { dayStart, fromWallClock, hourText, momentText, shortDayText, wallClock } from "./profile.ts";
import { openingNear, visitOf, visitText, type Visit } from "./recovery";

const HEIGHT = 180;
/** How close to an opening a tap has to be to mean it. */
const REACH_PX = 5;
const PAD = { left: 40, right: 10, top: 10, bottom: 24 };

// Bucket size per period (as the server sends it), to break the line over gaps.
const STEP_MS: Record<ClimatePeriod, number> = {
  "24h": 5 * 60_000,
  "7d": 30 * 60_000,
  "30d": 3_600_000,
  "1y": 86_400_000,
};

function niceStep(range: number): number {
  const raw = range / 4;
  for (const s of [0.2, 0.5, 1, 2, 5, 10, 20, 50]) if (s >= raw) return s;
  return 100;
}

export class VitolaClimateGraph extends LitElement {
  static properties = {
    points: { attribute: false },
    period: { attribute: false },
    start: { attribute: false },
    end: { attribute: false },
    unit: { attribute: false },
    band: { attribute: false },
    marker: { attribute: false },
    openings: { attribute: false },
    visits: { attribute: false },
    pauses: { attribute: false },
    color: { attribute: false },
    label: { attribute: false },
    heading: { attribute: false },
    _width: { state: true },
    _picked: { state: true },
    _opening: { state: true },
  };
  points: ClimatePoint[] = [];
  period: ClimatePeriod = "7d";
  start = "";
  end = "";
  unit: string | null = null;
  band: { min: number; max: number } | null = null;
  /** ISO date of the last humidification change. */
  marker: string | null = null;
  /** Door openings, [opened ms, closed ms]. */
  openings: [number, number][] = [];
  /** What the openings did to the humidity. */
  visits: Visit[] = [];
  /** Stretches the humidor's alerts were paused, [from ms, until ms, reason] (SPEC §13.2). */
  pauses: [number, number, PauseReason][] = [];
  color = "var(--primary-color)";
  label = "";
  /** What the graph shows, for screen readers. */
  heading = "";
  _width = 0;
  _picked: number | null = null;
  /** The opening that was tapped, or that the reading tapped falls in. */
  _opening: [number, number] | null = null;
  private _observer?: ResizeObserver;

  connectedCallback() {
    super.connectedCallback();
    this._observer = new ResizeObserver((entries) => {
      const width = Math.floor(entries[0].contentRect.width);
      if (width && width !== this._width) this._width = width;
    });
    this._observer.observe(this);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this._observer?.disconnect();
  }

  protected willUpdate(changed: PropertyValues) {
    if (changed.has("points") || changed.has("period")) this._picked = this._opening = null;
  }

  render() {
    const width = this._width;
    const t0 = new Date(this.start).getTime();
    const t1 = new Date(this.end).getTime();
    if (!width || !(t1 > t0)) return html`<div style="height:${HEIGHT}px"></div>`;
    const pts = this.points;
    const innerW = width - PAD.left - PAD.right;
    const innerH = HEIGHT - PAD.top - PAD.bottom;

    // Value range: the data, and for humidity the target band too.
    let lo = Infinity;
    let hi = -Infinity;
    for (const [, , min, max] of pts) {
      lo = Math.min(lo, min);
      hi = Math.max(hi, max);
    }
    if (this.band) {
      lo = Math.min(lo, this.band.min);
      hi = Math.max(hi, this.band.max);
    }
    if (!isFinite(lo)) return nothing;
    if (hi - lo < 1) {
      lo -= 0.5;
      hi += 0.5;
    }
    const step = niceStep(hi - lo);
    lo = Math.floor(lo / step) * step;
    hi = Math.ceil(hi / step) * step;

    const x = (t: number) => PAD.left + ((t - t0) / (t1 - t0)) * innerW;
    const y = (v: number) => PAD.top + (1 - (v - lo) / (hi - lo)) * innerH;
    const half = STEP_MS[this.period] / 2;

    // Runs of points without gaps; each run is one line and one envelope.
    const runs: ClimatePoint[][] = [];
    let run: ClimatePoint[] = [];
    for (const p of pts) {
      if (run.length && p[0] - run[run.length - 1][0] > STEP_MS[this.period] * 2.5) {
        runs.push(run);
        run = [];
      }
      run.push(p);
    }
    if (run.length) runs.push(run);

    const line = (r: ClimatePoint[]) =>
      r.map((p, i) => `${i ? "L" : "M"}${x(p[0] + half).toFixed(1)},${y(p[1]).toFixed(1)}`).join("") +
      (r.length === 1 ? `h2` : "");
    const envelope = (r: ClimatePoint[]) =>
      r.map((p, i) => `${i ? "L" : "M"}${x(p[0] + half).toFixed(1)},${y(p[3]).toFixed(1)}`).join("") +
      [...r].reverse().map((p) => `L${x(p[0] + half).toFixed(1)},${y(p[2]).toFixed(1)}`).join("") +
      "Z";

    const yTicks: number[] = [];
    for (let v = lo; v <= hi + 1e-9; v += step) yTicks.push(Math.round(v * 100) / 100);
    const xTicks = this.xTicks(t0, t1);
    const markerT = this.marker ? dayStart(this.marker) : NaN;
    const picked = this._picked != null ? pts[this._picked] : null;
    const opening = picked && this._opening;
    const visit = opening && visitOf(this.visits, opening);

    const pausedAt = (p: ClimatePoint) => this.pauses.find(([a, b]) => a < p[0] + 2 * half && b > p[0]);
    const pausedPick = picked && pausedAt(picked);

    return html`
      <div class="readout" aria-live="polite">
        ${picked
          ? html`<span>${this.when(picked[0] + half)}</span>
              <b>${valueText(picked[1], this.unit)}</b>
              ${picked[2] !== picked[3]
                ? html`<span class="muted">${valueText(picked[2], this.unit)}–${valueText(picked[3], this.unit)}</span>`
                : nothing}
              ${opening ? html`<span class="door-text">${visit ? visitText(visit) : t("door.graphOpen")}</span>` : nothing}
              ${pausedPick ? html`<span class="door-text">${t("pause.graph", { reason: reasonWord(pausedPick[2]) })}</span>` : nothing}`
          : html`<span class="muted">${this.label}</span>`}
      </div>
      <svg
        width=${width}
        height=${HEIGHT}
        viewBox="0 0 ${width} ${HEIGHT}"
        role="img"
        aria-label=${[this.heading, this.label].filter(Boolean).join(". ")}
        @pointerdown=${this.pick}
        @pointermove=${this.pick}
      >
        ${this.band
          ? svg`<rect class="band" x=${PAD.left} width=${innerW}
              y=${y(this.band.max)} height=${Math.max(y(this.band.min) - y(this.band.max), 0)}></rect>`
          : nothing}
        ${this.pauses.map(([a, b, reason]) => {
          const left = x(Math.max(a, t0));
          const right = x(Math.min(b, t1));
          const name = enumLabel("pauseReason", reason);
          // The name only where it fits; the readout and the text below say it too.
          return svg`<rect class="paused" x=${left} width=${Math.max(right - left, 1.5)} y=${PAD.top} height=${innerH}></rect>
            ${right - left > name.length * 6.5 + 8
              ? svg`<text class="marker-text" x=${(left + right) / 2} y=${HEIGHT - PAD.bottom - 8} text-anchor="middle">${name}</text>`
              : nothing}`;
        })}
        ${this.openings.map(([a, b]) => {
          const left = x(Math.max(a, t0));
          const right = x(Math.min(b, t1));
          if (right < PAD.left || left > width - PAD.right) return nothing;
          return svg`<rect class="door" x=${left} width=${Math.max(right - left, 1.5)} y=${PAD.top} height=${innerH}></rect>
            <rect class="door-tick" x=${left} width=${Math.max(right - left, 1.5)} y=${HEIGHT - PAD.bottom - 3} height="3"></rect>`;
        })}
        ${yTicks.map(
          (v) => svg`<line class="grid" x1=${PAD.left} x2=${width - PAD.right} y1=${y(v)} y2=${y(v)}></line>
            <text class="axis" x=${PAD.left - 6} y=${y(v) + 4} text-anchor="end">${valueText(v, this.unit, 1)}</text>`,
        )}
        ${xTicks.map(
          ([t, text]) => svg`<line class="grid" x1=${x(t)} x2=${x(t)} y1=${PAD.top} y2=${HEIGHT - PAD.bottom}></line>
            <text class="axis" x=${x(t)} y=${HEIGHT - 6} text-anchor="middle">${text}</text>`,
        )}
        ${runs.map(
          (r) => svg`<path class="envelope" style="fill:${this.color}" d=${envelope(r)}></path>
            <path class="line" style="stroke:${this.color}" d=${line(r)}></path>`,
        )}
        ${markerT >= t0 && markerT <= t1
          ? svg`<line class="marker" x1=${x(markerT)} x2=${x(markerT)} y1=${PAD.top} y2=${HEIGHT - PAD.bottom}></line>
              <text class="marker-text" x=${Math.min(x(markerT) + 4, width - PAD.right - 4)} y=${PAD.top + 10}
                text-anchor=${x(markerT) > width - 90 ? "end" : "start"}>${t("climate.markerHumidification")}</text>`
          : nothing}
        ${picked
          ? svg`<line class="pick" x1=${x(picked[0] + half)} x2=${x(picked[0] + half)} y1=${PAD.top} y2=${HEIGHT - PAD.bottom}></line>
              <circle class="dot" style="fill:${this.color}" cx=${x(picked[0] + half)} cy=${y(picked[1])} r="4"></circle>`
          : nothing}
      </svg>
    `;
  }

  private pick(e: PointerEvent) {
    if (e.type === "pointermove" && e.pointerType !== "mouse") return; // a finger scrolls the page
    const pts = this.points;
    if (!pts.length) return;
    const rect = (e.currentTarget as SVGElement).getBoundingClientRect();
    const t0 = new Date(this.start).getTime();
    const t1 = new Date(this.end).getTime();
    const t = t0 + ((e.clientX - rect.left - PAD.left) / (rect.width - PAD.left - PAD.right)) * (t1 - t0);
    const nearest = (time: number) => {
      let best = 0;
      for (let i = 1; i < pts.length; i++) if (Math.abs(pts[i][0] - time) < Math.abs(pts[best][0] - time)) best = i;
      return best;
    };
    const step = STEP_MS[this.period];
    const reach = Math.max((REACH_PX / (rect.width - PAD.left - PAD.right)) * (t1 - t0), step / 2);
    this._opening = openingNear(this.openings, t, reach);
    // A tapped opening shows the reading it started in, so the time shown is the opening's.
    this._picked = nearest(this._opening ? this._opening[0] - step / 2 : t);
  }

  private when(at: number): string {
    if (this.period === "1y") return shortDayText(at);
    const day: Intl.DateTimeFormatOptions = this.period === "30d" ? { month: "short", day: "numeric" } : { weekday: "short" };
    return momentText(at, { ...day, hour: "numeric", minute: "2-digit" });
  }

  /** Where the axis is marked: every 6 hours, or at midnight every day, week or month, by the profile's clock. */
  private xTicks(t0: number, t1: number): [number, string][] {
    const out: [number, string][] = [];
    // The wall clock's reading, stepped as if it were UTC, so a change of the clocks moves no mark.
    const d = new Date(wallClock(t0));
    let label: (t: number) => string;
    let next: () => void;
    if (this.period === "24h") {
      d.setUTCHours(Math.ceil(d.getUTCHours() / 6) * 6, 0, 0, 0);
      label = hourText;
      next = () => d.setUTCHours(d.getUTCHours() + 6);
    } else if (this.period === "7d") {
      d.setUTCHours(24, 0, 0, 0);
      label = (t) => momentText(t, { weekday: "short" });
      next = () => d.setUTCDate(d.getUTCDate() + 1);
    } else if (this.period === "30d") {
      d.setUTCHours(24, 0, 0, 0);
      label = shortDayText;
      next = () => d.setUTCDate(d.getUTCDate() + 7);
    } else {
      d.setUTCHours(0, 0, 0, 0);
      d.setUTCDate(1);
      d.setUTCMonth(d.getUTCMonth() + 1);
      label = (t) => momentText(t, { month: "short" });
      next = () => d.setUTCMonth(d.getUTCMonth() + (this._width < 500 ? 2 : 1));
    }
    for (let at = fromWallClock(d.getTime()); at < t1; next(), at = fromWallClock(d.getTime())) if (at > t0) out.push([at, label(at)]);
    return out;
  }

  static styles = css`
    :host {
      display: block;
      touch-action: pan-y;
      user-select: none;
    }
    svg {
      display: block;
      overflow: visible;
    }
    .readout {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      align-items: baseline;
      min-height: 22px;
      font-size: 14px;
      color: var(--primary-text-color);
    }
    .muted {
      color: var(--secondary-text-color);
    }
    .band {
      fill: var(--success-color, #43a047);
      opacity: 0.14;
    }
    .grid {
      stroke: var(--divider-color);
      stroke-width: 1;
    }
    .axis {
      fill: var(--secondary-text-color);
      font-size: 11px;
    }
    .envelope {
      opacity: 0.16;
    }
    .line {
      fill: none;
      stroke-width: 2;
      stroke-linejoin: round;
      stroke-linecap: round;
    }
    .door {
      fill: var(--secondary-text-color);
      opacity: 0.14;
    }
    .paused {
      fill: var(--warning-color, #ff9800);
      opacity: 0.16;
    }
    .door-tick {
      fill: var(--secondary-text-color);
      opacity: 0.8;
    }
    .door-text {
      color: var(--secondary-text-color);
      font-style: italic;
    }
    .marker {
      stroke: var(--secondary-text-color);
      stroke-dasharray: 4 3;
    }
    .marker-text {
      fill: var(--secondary-text-color);
      font-size: 11px;
    }
    .pick {
      stroke: var(--secondary-text-color);
      opacity: 0.6;
    }
    .dot {
      stroke: var(--card-background-color, #fff);
      stroke-width: 2;
    }
  `;
}
define("vitola-climate-graph", VitolaClimateGraph);
