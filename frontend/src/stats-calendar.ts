// The smoking calendar on the Stats screen (SPEC §9b): one square per day, shaded by smokes.
// The server buckets reviews into days (vitola/stats_calendar); this draws them and lists a tapped day.

import { define } from "./define";
import { LitElement, html, svg, css, nothing } from "lit";
import { api, type Hass, type Index, type StatsCalendar, type StatsPeriod } from "./api";
import { calendarGrid, firstWeekday, level } from "./calendar-grid";
import { cigarName, dateText, errorText, scoreText, t } from "./format";
import { navigate } from "./nav";
import { segmented } from "./segmented";
import { shared } from "./styles";

/** Room for the weekday names, which stay put while the weeks scroll. */
const LEFT = 30;
const TOP = 16;
/** A square and its gap: grows to fill a wide card, never under MIN (phones scroll instead). */
const MIN_STEP = 12;
const MAX_STEP = 18;
const CELL = 12;
const LEVELS = [0, 1, 2, 3] as const;

export class VitolaSmokeCalendar extends LitElement {
  static properties = {
    hass: { attribute: false },
    index: { attribute: false },
    period: {},
    _year: { state: true },
    _cal: { state: true },
    _sel: { state: true },
    _error: { state: true },
    _width: { state: true },
  };
  hass!: Hass;
  index!: Index;
  period: StatsPeriod = "12m";
  /** The year shown for all time; unset opens on the latest year with a smoke. */
  _year?: number;
  _cal?: StatsCalendar;
  _sel: string | null = null;
  _error = "";
  _width = 0;
  private _asked = 0;
  private _scrolled = "";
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
    if (changed.has("period")) this._year = undefined;
  }

  protected updated(changed: Map<string, unknown>) {
    if (changed.has("index") || changed.has("period") || changed.has("_year")) this.load();
    // Open scrolled to the latest weeks (phone width), once per calendar shown.
    const key = this._cal ? `${this._cal.start}/${this._cal.end}` : "";
    if (key && key !== this._scrolled) {
      const scroller = this.renderRoot.querySelector(".scroll");
      if (scroller) {
        scroller.scrollLeft = scroller.scrollWidth;
        this._scrolled = key;
      }
    }
  }

  private async load() {
    const ask = ++this._asked;
    try {
      const cal = await api.statsCalendar(this.hass, this.period, this.period === "all" ? this._year : undefined);
      if (ask !== this._asked) return;
      if (this._sel && !cal.days[this._sel]) this._sel = null;
      this._cal = cal;
      this._error = "";
    } catch (err) {
      if (ask === this._asked) this._error = errorText(err);
    }
  }

  private get locale(): string {
    return this.hass.locale?.language || this.hass.language;
  }

  render() {
    const cal = this._cal;
    if (!cal) return this._error ? html`<div class="error-box">${this._error}</div>` : nothing;
    return html`
      ${this._error ? html`<div class="error-box">${this._error}</div>` : nothing}
      ${this.period === "all" && cal.years.length > 1
        ? html`<div class="years">
            ${segmented(cal.years, cal.year, (y) => y && (this._year = y), { clearable: false, label: (y) => String(y) })}
          </div>`
        : nothing}
      ${this.grid(cal)}
      ${this.legend()} ${this._sel ? this.dayList(this._sel, cal.days[this._sel] ?? []) : nothing}
    `;
  }

  private grid(cal: StatsCalendar) {
    const first = firstWeekday(this.hass.locale?.first_weekday, this.locale);
    const g = calendarGrid(cal.start, cal.end, first);
    const step = Math.max(MIN_STEP, Math.min(MAX_STEP, Math.floor((this._width - LEFT) / Math.max(1, g.weeks))));
    const gap = step >= 16 ? 4 : step >= 13 ? 3 : 2;
    const cell = step - gap;
    const height = TOP + 7 * step;
    const y = (row: number) => TOP + row * step;
    const monthName = (yr: number, m: number) => new Date(yr, m - 1, 1).toLocaleDateString(this.locale, { month: "short" });
    // 1 January 2024 was a Monday, so day `wd` (1 = Monday) of that week names it.
    const dayName = (wd: number) => new Date(2024, 0, wd).toLocaleDateString(this.locale, { weekday: "short" });
    return html`<div class="grid">
      <svg class="weekdays" width=${LEFT} height=${height} aria-hidden="true">
        ${g.rows.map((wd, r) =>
          r % 2 === 1 ? nothing : svg`<text class="label" x="0" y=${y(r) + cell - 2}>${dayName(wd)}</text>`,
        )}
      </svg>
      <div class="scroll">
        <svg width=${g.weeks * step} height=${height} role="group" aria-label=${t("smokeCalendar.title")}>
          ${g.months.map((m) => svg`<text class="label" x=${m.col * step} y=${TOP - 5}>${monthName(m.year, m.month)}</text>`)}
          ${g.days.map((d) => {
            const count = cal.days[d.date]?.length ?? 0;
            const title = t("smokeCalendar.dayTitle", { date: dateText(this.hass, d.date), smokes: t("stats.smokes", { count }) });
            return svg`<rect
              class="day l${level(count)} ${d.date === this._sel ? "sel" : ""}"
              x=${d.col * step}
              y=${y(d.row)}
              width=${cell}
              height=${cell}
              rx="2"
              role=${count ? "button" : "img"}
              aria-label=${title}
              tabindex=${count ? "0" : "-1"}
              @click=${() => this.pick(d.date, count)}
              @keydown=${(e: KeyboardEvent) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), this.pick(d.date, count))}
            ><title>${title}</title></rect>`;
          })}
        </svg>
      </div>
    </div>`;
  }

  private pick(date: string, count: number) {
    this._sel = this._sel === date || !count ? null : date;
  }

  private legend() {
    return html`<div class="legend muted">
      ${LEVELS.map(
        (l) => html`<span class="key"
          ><svg width=${CELL} height=${CELL} aria-hidden="true"><rect class="day l${l}" width=${CELL} height=${CELL} rx="2"></rect></svg
          >${l === 3 ? "3+" : l}</span
        >`,
      )}
      <span>${t("smokeCalendar.legend")}</span>
    </div>`;
  }

  private dayList(date: string, ids: string[]) {
    const reviews = ids.map((id) => this.index.reviews.get(id)).filter((r) => r != null);
    return html`<div class="day-list">
      <h4>${dateText(this.hass, date)} · ${t("stats.smokes", { count: ids.length })}</h4>
      ${reviews.map((r) => {
        const place = r.place_id ? this.index.places.get(r.place_id)?.name : "";
        const score = scoreText(this.index.settings, r.score);
        return html`<button class="review" @click=${() => navigate(this, { view: "review", id: r.id })}>
          <span class="name">${cigarName(this.index.cigars.get(r.cigar_id ?? ""))}</span>
          <span class="muted">${[score, place].filter(Boolean).join(" · ")}</span>
        </button>`;
      })}
    </div>`;
  }

  static styles = [
    shared,
    css`
      :host {
        display: block;
      }
      .years {
        margin: 4px 0 8px;
      }
      .grid {
        display: flex;
      }
      .weekdays {
        flex: none;
      }
      .scroll {
        flex: 1;
        min-width: 0;
        overflow-x: auto;
        overscroll-behavior-x: contain;
        padding-bottom: 4px;
      }
      svg {
        display: block;
      }
      .label {
        fill: var(--secondary-text-color);
        font-size: 10px;
      }
      .day {
        fill: var(--primary-color);
        stroke: none;
      }
      .day.l0 {
        fill: var(--divider-color);
        fill-opacity: 0.6;
      }
      .day.l1 {
        fill-opacity: 0.45;
      }
      .day.l2 {
        fill-opacity: 0.72;
      }
      .day.l3 {
        fill-opacity: 1;
      }
      rect[role="button"] {
        cursor: pointer;
      }
      .day.sel,
      rect[role="button"]:focus-visible {
        stroke: var(--primary-text-color);
        stroke-width: 1.5px;
        outline: none;
      }
      .legend {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 10px;
        font-size: 12px;
        margin-top: 4px;
      }
      .key {
        display: inline-flex;
        align-items: center;
        gap: 4px;
      }
      .day-list {
        margin-top: 8px;
        display: flex;
        flex-direction: column;
        gap: 4px;
      }
      .day-list h4 {
        margin: 0 0 2px;
        font-weight: 500;
      }
      .review {
        all: unset;
        cursor: pointer;
        display: flex;
        justify-content: space-between;
        gap: 12px;
        padding: 8px 10px;
        border-radius: 8px;
        background: var(--secondary-background-color);
      }
      .review:focus-visible {
        outline: 2px solid var(--primary-color);
      }
      .review .name {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .review .muted {
        white-space: nowrap;
      }
    `,
  ];
}
define("vitola-smoke-calendar", VitolaSmokeCalendar);
