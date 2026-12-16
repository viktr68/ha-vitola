// Screen 7: stats and graphs (SPEC §9b). The server does the counting (vitola/stats);
// this screen picks the period and currency and draws the figures.

import { define } from "./define";
import { LitElement, html, css, nothing } from "lit";
import { api, type Hass, type Index, type Stats, type StatsGroup, type StatsPeriod } from "./api";
import { barRows, barStyles, type BarRow, type ChartPoint } from "./charts";
import "./charts";
import { cigarName, errorText, label, money, round } from "./format";
import { navigate } from "./nav";
import { segmented } from "./segmented";
import { shared } from "./styles";

const PERIODS: StatsPeriod[] = ["12m", "year", "all"];
const PERIOD_LABELS: Record<StatsPeriod, string> = { "12m": "Last 12 months", year: "This year", all: "All time" };
const GROUPS: StatsGroup[] = ["brand", "country", "wrapper", "strength", "shape"];
const GROUP_LABELS: Record<StatsGroup, string> = {
  brand: "Brand",
  country: "Country",
  wrapper: "Wrapper",
  strength: "Strength",
  shape: "Shape",
};
const SCORE_GROUPS = ["brand", "wrapper", "strength"] as const;
type ScoreGroup = (typeof SCORE_GROUPS)[number];
const REST_SHORT = ["<1m", "1–3m", "3–6m", "6–12m", "1–2y", "2y+"];
const TOP = 8;

const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

export function daysText(days: number): string {
  if (days >= 730) return `${round(days / 365.25, 1)} years`;
  if (days >= 60) return `${Math.floor(days / 30.44)} months`;
  if (days >= 14) return `${Math.floor(days / 7)} weeks`;
  return plural(days, "day");
}

export class VitolaStatsView extends LitElement {
  static properties = {
    hass: { attribute: false },
    index: { attribute: false },
    _period: { state: true },
    _stats: { state: true },
    _error: { state: true },
    _currency: { state: true },
    _group: { state: true },
    _metric: { state: true },
    _scoreGroup: { state: true },
    _open: { state: true },
  };
  hass!: Hass;
  index!: Index;
  _period: StatsPeriod = "12m";
  _stats?: Stats;
  _error = "";
  _currency = "";
  _group: StatsGroup = "brand";
  _metric: "sticks" | "value" = "sticks";
  _scoreGroup: ScoreGroup = "brand";
  /** Lists showing all their rows instead of the top few. */
  _open = new Set<string>();
  private _asked = 0;

  protected updated(changed: Map<string, unknown>) {
    // The panel hands over a new index after every change, so the figures follow the data.
    if (changed.has("index") || changed.has("_period")) this.load();
  }

  private async load() {
    const ask = ++this._asked;
    try {
      const stats = await api.stats(this.hass, this._period);
      if (ask !== this._asked) return;
      this._stats = stats;
      this._error = "";
      if (!stats.money.currencies.includes(this._currency)) this._currency = stats.money.currencies[0] ?? "";
    } catch (err) {
      if (ask === this._asked) this._error = errorText(err);
    }
  }

  // ----- formatting -----------------------------------------------------------

  private score(v: number | null | undefined): string {
    if (v == null) return "–";
    const scale = this._stats?.score_scale ?? 100;
    const text = scale === 100 ? String(Math.round(v)) : String(round(v, 1));
    return scale === 5 ? `${text} ★` : text;
  }

  private money(amount: number, currency: string): string {
    return money(this.hass, amount, currency);
  }

  private get locale(): string {
    return this.hass.locale?.language || this.hass.language;
  }

  /** Axis label and readout name of a time bucket ("2026-03" or "2026"). */
  private bucketNames(key: string, manyYears = false): { short: string; long: string; major: boolean } {
    if (!key.includes("-")) return { short: key, long: key, major: false };
    const [y, m] = key.split("-").map(Number);
    const d = new Date(y, m - 1, 1);
    return {
      // Over more than a year, January carries the year so the axis can be read.
      short: manyYears && m === 1 ? String(y) : d.toLocaleDateString(this.locale, { month: "short" }),
      long: d.toLocaleDateString(this.locale, { month: "long", year: "numeric" }),
      major: manyYears && m === 1,
    };
  }

  private groupLabel(group: string, key: string): string {
    if (!key) return "Not set";
    return group === "strength" || group === "shape" ? label(key) : key;
  }

  private toggle(name: string) {
    const open = new Set(this._open);
    if (open.has(name)) open.delete(name);
    else open.add(name);
    this._open = open;
  }

  /** The first few rows, with a "Show all" when there are more. */
  private top(name: string, rows: BarRow[], max?: number) {
    if (!rows.length) return html`<p class="muted">Nothing yet.</p>`;
    const open = this._open.has(name);
    return html`${barRows(open ? rows : rows.slice(0, TOP), max)}
    ${rows.length > TOP
      ? html`<button class="link more" @click=${() => this.toggle(name)}>
          ${open ? "Show fewer" : `Show all ${rows.length}`}
        </button>`
      : nothing}`;
  }

  // ----- render ---------------------------------------------------------------

  render() {
    const s = this._stats;
    if (!s) {
      return this._error ? html`<div class="error-box">${this._error}</div>` : html`<p class="muted">Loading…</p>`;
    }
    if (s.empty) {
      return html`<div class="card">
        <h2>Nothing to count yet</h2>
        <p class="muted">Stats fill in as you add purchases and log smokes.</p>
        <button class="primary" @click=${() => navigate(this, { view: "humidors" }, true)}>Go to humidors</button>
      </div>`;
    }
    const currencies = s.money.currencies;
    return html`
      ${this._error ? html`<div class="error-box">${this._error}</div>` : nothing}
      <div class="filters">
        ${segmented(PERIODS, this._period, (p) => p && (this._period = p), {
          clearable: false,
          label: (p) => PERIOD_LABELS[p],
        })}
        ${currencies.length > 1
          ? html`<div class="row currency">
              <span class="muted">Currency</span>
              ${segmented(currencies, this._currency, (c) => c && (this._currency = c), { clearable: false, label: (c) => c })}
            </div>`
          : nothing}
      </div>
      ${this.renderCollection(s)} ${this.renderSmoking(s)} ${this.renderTaste(s)} ${this.renderMoney(s)}
      ${this.renderAging(s)}
    `;
  }

  private tiles(items: [string, unknown][]) {
    return html`<div class="tiles">
      ${items.map(([name, value]) => html`<div class="tile"><div class="tile-value">${value}</div><div class="muted">${name}</div></div>`)}
    </div>`;
  }

  private renderCollection(s: Stats) {
    const c = s.collection;
    const cur = this._currency;
    const value = c.value.find((v) => v.currency === cur);
    const byValue = this._metric === "value" && !!cur;
    const rows = c.by[this._group]
      .map((row) => {
        const amount = row.value[cur] ?? 0;
        return {
          label: this.groupLabel(this._group, row.key),
          value: byValue ? amount : row.sticks,
          text: [plural(row.sticks, "stick"), amount ? this.money(amount, cur) : ""].filter(Boolean).join(" · "),
        };
      })
      .filter((r) => !byValue || r.value > 0);
    if (byValue) rows.sort((a, b) => b.value - a.value);
    return html`<section class="card">
      <h2>Collection</h2>
      <p class="muted sub">In your humidors now, at purchase price</p>
      ${this.tiles([
        ["Sticks", c.sticks],
        ["Cigars", c.cigars],
        ...c.value.map((v): [string, unknown] => [
          c.value.length > 1 ? `Value, ${plural(v.sticks, "stick")}` : "Value",
          this.money(v.amount, v.currency),
        ]),
      ])}
      ${c.unpriced_sticks ? html`<p class="muted">${plural(c.unpriced_sticks, "stick")} without a price.</p>` : nothing}
      ${c.sticks
        ? html`<div class="pickers">
              ${segmented(GROUPS, this._group, (g) => g && (this._group = g), { clearable: false, label: (g) => GROUP_LABELS[g] })}
              ${value
                ? segmented(["sticks", "value"] as const, this._metric, (m) => m && (this._metric = m), {
                    clearable: false,
                    label: (m) => (m === "sticks" ? "Sticks" : `Value (${cur})`),
                  })
                : nothing}
            </div>
            ${this.top(`by-${this._group}-${this._metric}`, rows)}`
        : html`<p class="muted">No sticks in your humidors.</p>`}
    </section>`;
  }

  private renderSmoking(s: Stats) {
    const sm = s.smoking;
    const names = s.buckets.map((k) => this.bucketNames(k, s.buckets.length > 12));
    const smokes: ChartPoint[] = sm.series.map((row, i) => ({
      label: names[i].short,
      major: names[i].major,
      value: row.smokes,
      text: `${names[i].long}: ${plural(row.smokes, "smoke")}`,
    }));
    const scores: ChartPoint[] = sm.series.map((row, i) => ({
      label: names[i].short,
      major: names[i].major,
      value: row.average_score,
      text: row.average_score == null ? `${names[i].long}: no scores` : `${names[i].long}: average ${this.score(row.average_score)}`,
    }));
    const per = s.bucket === "year" ? "year" : "month";
    return html`<section class="card">
      <h2>Smoking</h2>
      ${this.tiles([
        ["Smokes", sm.smokes],
        ["Average score", this.score(sm.average_score)],
        ["From your humidors", sm.from_stock],
        ["Elsewhere", sm.elsewhere],
      ])}
      ${sm.smokes
        ? html`
            <h3>Smokes per ${per}</h3>
            <vitola-chart kind="columns" .points=${smokes} .yFormat=${(n: number) => String(Math.round(n))}></vitola-chart>
            ${sm.scored ? html`<h3>Average score per ${per}</h3>${this.scoreLine(scores)}` : nothing}
            <h3>Places</h3>
            ${this.top(
              "places",
              sm.places.map((p) => ({ label: p.key ? p.label || "Removed place" : "No place", value: p.smokes, text: plural(p.smokes, "smoke") })),
            )}
            ${sm.settings.some((x) => x.key)
              ? html`<h3>Indoor or outdoor</h3>
                  ${this.top(
                    "settings",
                    sm.settings.map((x) => ({ label: x.key ? label(x.key) : "Not set", value: x.smokes, text: plural(x.smokes, "smoke") })),
                  )}`
              : nothing}
            <h3>Pairings</h3>
            ${this.top(
              "pairings",
              sm.pairings.map((p) => ({ label: p.label, value: p.smokes, text: plural(p.smokes, "smoke") })),
            )}
          `
        : html`<p class="muted">No smokes in this period.</p>`}
    </section>`;
  }

  /** A score axis from a little below the lowest score to the top of the scale, so differences show. */
  private scoreAxis(values: number[]) {
    const scale = this._stats!.score_scale;
    const step = scale / 10;
    const lo = values.length ? Math.max(0, Math.floor((Math.min(...values) - step) / step) * step) : 0;
    return { yMin: lo, yMax: scale, yFormat: (n: number) => String(round(n, scale === 100 ? 0 : 1)) };
  }

  /** Averages are dots on a line, not columns: their axis does not start at 0. */
  private scoreLine(points: ChartPoint[], hint = "Tap a point to see it") {
    const axis = this.scoreAxis(points.map((p) => p.value).filter((v): v is number => v != null));
    return html`<vitola-chart
      kind="line"
      hint=${hint}
      .points=${points}
      .yMin=${axis.yMin}
      .yMax=${axis.yMax}
      .yFormat=${axis.yFormat}
    ></vitola-chart>`;
  }

  private scoreDots(dots: { x: number; y: number; text: string }[], hint: string, xFormat?: (n: number) => string) {
    const axis = this.scoreAxis(dots.map((d) => d.y));
    return html`<vitola-chart
      kind="dots"
      hint=${hint}
      .dots=${dots}
      .xFormat=${xFormat ?? ((n: number) => String(round(n, 1)))}
      .yMin=${axis.yMin}
      .yMax=${axis.yMax}
      .yFormat=${axis.yFormat}
    ></vitola-chart>`;
  }

  private renderTaste(s: Stats) {
    const t = s.taste;
    const scale = s.score_scale;
    const rows = t.score_by[this._scoreGroup]
      .filter((r) => r.average_score != null)
      .map((r) => ({
        label: this.groupLabel(this._scoreGroup, r.key),
        value: r.average_score ?? 0,
        text: `${this.score(r.average_score)} · ${plural(r.smokes, "smoke")}`,
      }));
    return html`<section class="card">
      <h2>Taste</h2>
      <h3>Flavors you noted most</h3>
      ${t.flavors.length
        ? html`<p class="muted sub">In ${plural(t.reviews_with_flavors, "smoke")} with flavors</p>
            ${this.top(
              "flavors",
              t.flavors.map((f) => ({ label: f.label, value: f.reviews, text: plural(f.reviews, "smoke") })),
            )}`
        : html`<p class="muted">No flavors noted in this period.</p>`}
      <h3>Average score by</h3>
      <div class="pickers">
        ${segmented(SCORE_GROUPS, this._scoreGroup, (g) => g && (this._scoreGroup = g), {
          clearable: false,
          label: (g) => GROUP_LABELS[g],
        })}
      </div>
      ${rows.length ? this.top(`score-${this._scoreGroup}`, rows, scale) : html`<p class="muted">No scored smokes in this period.</p>`}
    </section>`;
  }

  private renderMoney(s: Stats) {
    const m = s.money;
    const cur = this._currency;
    const per = m.per_currency.find((p) => p.currency === cur);
    const names = s.buckets.map((k) => this.bucketNames(k, s.buckets.length > 12));
    const series = m.series[cur];
    const best = m.best_value.filter((b) => b.currency === cur && b.average_score != null);
    const unit = s.bucket === "year" ? "year" : "month";
    return html`<section class="card">
      <h2>Money</h2>
      <p class="muted sub">At purchase price${m.currencies.length > 1 ? html`, in ${cur}` : nothing}</p>
      ${per
        ? html`${this.tiles([
              ["Spent", this.money(per.spent, cur)],
              ["Sticks bought", per.sticks],
              ["Per stick", per.per_stick != null ? this.money(per.per_stick, cur) : "–"],
            ])}
            <h3>Spend per ${unit}</h3>
            <vitola-chart
              kind="columns"
              .points=${series.map((v, i) => ({ label: names[i].short, major: names[i].major, value: v, text: `${names[i].long}: ${this.money(v, cur)}` }))}
            ></vitola-chart>`
        : html`<p class="muted">No priced purchases in this period.</p>`}
      ${m.unpriced_purchases
        ? html`<p class="muted">${plural(m.unpriced_purchases, "purchase")} without a price left out.</p>`
        : nothing}
      <h3>Best value</h3>
      ${best.length
        ? html`<p class="muted sub">Average score against price per stick; the list is ranked by score for the money.</p>
            ${best.length > 1
              ? this.scoreDots(
                  best.map((b) => ({
                    x: b.price_per_stick,
                    y: b.average_score!,
                    text: `${cigarName(this.index.cigars.get(b.cigar_id))}: ${this.score(b.average_score)} at ${this.money(b.price_per_stick, cur)}`,
                  })),
                  "Tap a dot to see it; further up and left is better value",
                )
              : nothing}
            ${this.top(
              "best",
              best.map((b) => ({
                label: cigarName(this.index.cigars.get(b.cigar_id)),
                value: b.value ?? 0,
                text: `${this.score(b.average_score)} · ${this.money(b.price_per_stick, cur)}`,
                click: () => navigate(this, { view: "cigar", id: b.cigar_id }),
              })),
            )}`
        : html`<p class="muted">Score a smoke of a cigar you paid for to see it here.</p>`}
    </section>`;
  }

  private renderAging(s: Stats) {
    const a = s.aging;
    const stock: ChartPoint[] = a.stock.map((b, i) => ({
      label: REST_SHORT[i],
      value: b.sticks,
      text: `${b.label}: ${plural(b.sticks, "stick")}`,
    }));
    const scored = a.score_by_rest.some((b) => b.average_score != null);
    const byRest: ChartPoint[] = a.score_by_rest.map((b, i) => ({
      label: REST_SHORT[i],
      value: b.average_score,
      text:
        b.average_score == null
          ? `${b.label}: no scored smokes`
          : `${b.label}: average ${this.score(b.average_score)} from ${plural(b.smokes, "smoke")}`,
    }));
    return html`<section class="card">
      <h2>Aging</h2>
      <h3>How long your sticks have rested</h3>
      ${s.collection.sticks
        ? html`${a.median_days != null
              ? html`<p class="muted sub">Half have rested ${daysText(a.median_days)} or more; the oldest ${daysText(a.oldest_days ?? 0)}.</p>`
              : nothing}
            <vitola-chart kind="columns" .points=${stock} .yFormat=${(n: number) => String(Math.round(n))}></vitola-chart>`
        : html`<p class="muted">No sticks in your humidors.</p>`}
      <h3>Score by rest when smoked</h3>
      ${scored
        ? html`<p class="muted sub">Smokes from your humidors, by how long the stick had rested</p>
            ${this.scoreLine(byRest)}
            ${a.points.length >= 3
              ? html`<h3>Each smoke: score against days rested</h3>
                  ${this.scoreDots(
                    a.points.map((p) => ({
                      x: p.days,
                      y: p.score,
                      text: `${cigarName(this.index.cigars.get(p.cigar_id))}: ${this.score(p.score)} after ${daysText(p.days)}`,
                    })),
                    "Tap a dot to see it",
                    (n: number) => `${Math.round(n)} d`,
                  )}`
              : nothing}`
        : html`<p class="muted">No scored smokes from your humidors in this period.</p>`}
    </section>`;
  }

  static styles = [
    shared,
    barStyles,
    css`
      .filters {
        display: flex;
        flex-direction: column;
        gap: 8px;
        margin-bottom: 12px;
      }
      .currency {
        flex-wrap: wrap;
      }
      .sub {
        margin: 0 0 8px;
      }
      .tiles {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(130px, 1fr));
        gap: 8px;
        margin: 8px 0;
      }
      .tile {
        background: var(--secondary-background-color);
        border-radius: 8px;
        padding: 8px 10px;
        min-width: 0;
      }
      .tile-value {
        font-size: 20px;
        font-weight: 500;
        font-variant-numeric: tabular-nums;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .tile .muted {
        font-size: 12px;
      }
      .pickers {
        display: flex;
        flex-direction: column;
        gap: 6px;
        margin: 12px 0 8px;
      }
      .more {
        margin-top: 4px;
      }
    `,
  ];
}
define("vitola-stats-view", VitolaStatsView);
