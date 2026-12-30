// Screen 7: stats and graphs (SPEC §9b). The server does the counting (vitola/stats);
// this screen picks the period and currency and draws the figures.

import { define } from "./define";
import { LitElement, html, css, nothing } from "lit";
import { api, type Hass, type Index, type PairingTable, type Stats, type StatsGroup, type StatsPeriod } from "./api";
import { barRows, barStyles, type BarRow, type ChartPoint } from "./charts";
import "./charts";
import "./palate-stats";
import "./stats-attention";
import "./stats-calendar";
import { kindTitle } from "./drinks-api";
import { cigarName, enumLabel, errorText, flavorLabel, money, round, t } from "./format";
import type { Key } from "./i18n/index.ts";
import { navigate } from "./nav";
import { segmented } from "./segmented";
import { shared } from "./styles";
import { yearsFromReviews } from "./year-api";

const PERIODS: StatsPeriod[] = ["12m", "year", "all"];
const PERIOD_KEYS = { "12m": "stats.period12m", year: "stats.periodYear", all: "stats.periodAll" } as const;
const GROUPS: StatsGroup[] = ["brand", "country", "wrapper", "strength", "shape"];
const GROUP_KEYS = {
  brand: "stats.groupBrand",
  country: "stats.groupCountry",
  wrapper: "stats.groupWrapper",
  strength: "stats.groupStrength",
  shape: "stats.groupShape",
} as const;
const SCORE_GROUPS = ["brand", "wrapper", "strength"] as const;
type ScoreGroup = (typeof SCORE_GROUPS)[number];
const REST_SHORT = ["stats.rest0Short", "stats.rest1Short", "stats.rest2Short", "stats.rest3Short", "stats.rest4Short", "stats.rest5Short"] as const;
/** The rest buckets' names, in the server's order (stats.py REST_BUCKETS); the server's English label is the fallback. */
const REST_LONG = ["stats.rest0", "stats.rest1", "stats.rest2", "stats.rest3", "stats.rest4", "stats.rest5"] as const;
const restShort = (i: number): string => (REST_SHORT[i] ? t(REST_SHORT[i]) : "");
const restLong = (i: number, fallback: string): string => (REST_LONG[i] ? t(REST_LONG[i]) : fallback);
const TOP = 8;

const sticks = (count: number) => t("common.sticks", { count });
const smokes = (count: number) => t("stats.smokes", { count });

export function daysText(days: number): string {
  if (days >= 730) return t("stats.years", { count: round(days / 365.25, 1) });
  if (days >= 60) return t("stats.months", { count: Math.floor(days / 30.44) });
  if (days >= 14) return t("stats.weeks", { count: Math.floor(days / 7) });
  return t("stats.days", { count: days });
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
    if (!key) return t("common.notSet");
    return group === "strength" || group === "shape" ? enumLabel(group, key) : key;
  }

  private toggle(name: string) {
    const open = new Set(this._open);
    if (open.has(name)) open.delete(name);
    else open.add(name);
    this._open = open;
  }

  /** The first few rows, with a "Show all" when there are more. */
  private top(name: string, rows: BarRow[], max?: number) {
    if (!rows.length) return html`<p class="muted">${t("stats.nothingYet")}</p>`;
    const open = this._open.has(name);
    return html`${barRows(open ? rows : rows.slice(0, TOP), max)}
    ${rows.length > TOP
      ? html`<button class="link more" @click=${() => this.toggle(name)}>
          ${open ? t("stats.showFewer") : t("stats.showAll", { count: rows.length })}
        </button>`
      : nothing}`;
  }

  // ----- render ---------------------------------------------------------------

  render() {
    const s = this._stats;
    if (!s) {
      return this._error ? html`<div class="error-box">${this._error}</div>` : html`<p class="muted">${t("common.loading")}</p>`;
    }
    if (s.empty) {
      return html`<div class="card">
        <h2>${t("stats.emptyTitle")}</h2>
        <p class="muted">${t("stats.emptyText")}</p>
        <button class="primary" @click=${() => navigate(this, { view: "humidors" }, true)}>${t("stats.goToHumidors")}</button>
      </div>`;
    }
    const currencies = s.money.currencies;
    const years = yearsFromReviews(this.index.data.reviews, this.hass.user?.id);
    return html`
      ${this._error ? html`<div class="error-box">${this._error}</div>` : nothing}
      ${years.length
        ? html`<button class="card year-link" @click=${() => navigate(this, { view: "year", year: years[0] })}>
            <strong>${t("year.statsLink")}</strong>
            <span class="muted">${t("year.statsLinkText", { year: years[0] })}</span>
          </button>`
        : nothing}
      <div class="filters">
        ${segmented(PERIODS, this._period, (p) => p && (this._period = p), {
          clearable: false,
          label: (p) => t(PERIOD_KEYS[p]),
        })}
        ${currencies.length > 1
          ? html`<div class="row currency">
              <span class="muted">${t("stats.currency")}</span>
              ${segmented(currencies, this._currency, (c) => c && (this._currency = c), { clearable: false, label: (c) => c })}
            </div>`
          : nothing}
      </div>
      <vitola-stats-attention .hass=${this.hass} .index=${this.index} .stats=${s}></vitola-stats-attention>
      ${this.renderCollection(s)} ${this.renderSmoking(s)} ${this.renderTaste(s)}
      <vitola-palate-stats .hass=${this.hass} .index=${this.index} .period=${this._period}></vitola-palate-stats>
      ${this.renderMoney(s)}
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
          text: [sticks(row.sticks), amount ? this.money(amount, cur) : ""].filter(Boolean).join(" · "),
        };
      })
      .filter((r) => !byValue || r.value > 0);
    if (byValue) rows.sort((a, b) => b.value - a.value);
    return html`<section class="card">
      <h2>${t("stats.collection")}</h2>
      <p class="muted sub">${t("stats.collectionSub")}</p>
      ${this.tiles([
        [t("stats.tileSticks"), c.sticks],
        [t("stats.tileCigars"), c.cigars],
        ...c.value.map((v): [string, unknown] => [
          c.value.length > 1 ? t("stats.tileValueSticks", { sticks: sticks(v.sticks) }) : t("stats.tileValue"),
          this.money(v.amount, v.currency),
        ]),
      ])}
      ${c.unpriced_sticks ? html`<p class="muted">${t("stats.unpricedSticks", { count: c.unpriced_sticks })}</p>` : nothing}
      ${c.sticks
        ? html`<div class="pickers">
              ${segmented(GROUPS, this._group, (g) => g && (this._group = g), { clearable: false, label: (g) => t(GROUP_KEYS[g]) })}
              ${value
                ? segmented(["sticks", "value"] as const, this._metric, (m) => m && (this._metric = m), {
                    clearable: false,
                    label: (m) => (m === "sticks" ? t("stats.tileSticks") : t("stats.valueIn", { currency: cur })),
                  })
                : nothing}
            </div>
            ${this.top(`by-${this._group}-${this._metric}`, rows)}`
        : html`<p class="muted">${t("stats.noSticks")}</p>`}
    </section>`;
  }

  private renderSmoking(s: Stats) {
    const sm = s.smoking;
    const names = s.buckets.map((k) => this.bucketNames(k, s.buckets.length > 12));
    const perBucket: ChartPoint[] = sm.series.map((row, i) => ({
      label: names[i].short,
      major: names[i].major,
      value: row.smokes,
      text: t("stats.readout", { when: names[i].long, value: smokes(row.smokes) }),
    }));
    const scores: ChartPoint[] = sm.series.map((row, i) => ({
      label: names[i].short,
      major: names[i].major,
      value: row.average_score,
      text: t("stats.readout", {
        when: names[i].long,
        value: row.average_score == null ? t("stats.noScores") : t("stats.average", { score: this.score(row.average_score) }),
      }),
    }));
    const yearly = s.bucket === "year";
    return html`<section class="card">
      <h2>${t("stats.smoking")}</h2>
      ${this.tiles([
        [t("stats.tileSmokes"), sm.smokes],
        [t("stats.tileAverageScore"), this.score(sm.average_score)],
        // All from your humidors: the two would only repeat the total.
        ...(sm.elsewhere
          ? ([
              [t("stats.tileFromHumidors"), sm.from_stock],
              [t("stats.tileElsewhere"), sm.elsewhere],
            ] as [string, number][])
          : []),
      ])}
      ${sm.smokes
        ? html`
            <h3>${yearly ? t("stats.smokesPerYear") : t("stats.smokesPerMonth")}</h3>
            <vitola-chart kind="columns" .points=${perBucket} .yFormat=${(n: number) => String(Math.round(n))}></vitola-chart>
            <h3>${t("smokeCalendar.title")}</h3>
            <vitola-smoke-calendar .hass=${this.hass} .index=${this.index} period=${this._period}></vitola-smoke-calendar>
            ${sm.scored
              ? html`<h3>${yearly ? t("stats.scorePerYear") : t("stats.scorePerMonth")}</h3>${this.scoreLine(scores)}`
              : nothing}
            <h3>${t("stats.places")}</h3>
            ${this.top(
              "places",
              sm.places.map((p) => ({
                label: p.key ? p.label || t("stats.removedPlace") : t("stats.noPlace"),
                value: p.smokes,
                text: smokes(p.smokes),
              })),
            )}
            ${sm.settings.some((x) => x.key)
              ? html`<h3>${t("stats.indoorOutdoor")}</h3>
                  ${this.top(
                    "settings",
                    sm.settings.map((x) => ({
                      label: x.key ? enumLabel("setting", x.key) : t("common.notSet"),
                      value: x.smokes,
                      text: smokes(x.smokes),
                    })),
                  )}`
              : nothing}
            <h3>${t("stats.pairings")}</h3>
            ${this.renderPairings(s)}
          `
        : html`<p class="muted">${t("stats.noSmokes")}</p>`}
    </section>`;
  }

  /** Smokes by kind of drink, each opening to its drinks as typed (SPEC §13.3). */
  private renderPairings(s: Stats) {
    const kinds = s.smoking.pairings;
    if (!kinds.length) return html`<p class="muted">${t("stats.nothingYet")}</p>`;
    const text = (r: { smokes: number; average_score: number | null }) =>
      r.average_score == null ? smokes(r.smokes) : `${this.score(r.average_score)} · ${smokes(r.smokes)}`;
    const most = Math.max(...kinds.map((k) => k.smokes));
    const open = this._open.has("pairings");
    return html`${(open ? kinds : kinds.slice(0, TOP)).map(
        (k) => html`<details class="kind">
          <summary>${barRows([{ label: k.kind ? kindTitle(k.kind) : t("pairing.noKind"), value: k.smokes, text: text(k) }], most)}</summary>
          ${k.drinks.map((d) => html`<div class="row drink"><span class="grow">${d.label}</span><span class="muted">${text(d)}</span></div>`)}
        </details>`,
      )}
      ${kinds.length > TOP
        ? html`<button class="link more" @click=${() => this.toggle("pairings")}>
            ${open ? t("stats.showFewer") : t("stats.showAll", { count: kinds.length })}
          </button>`
        : nothing}`;
  }

  /** What was scored with which drink, by the cigar's strength and its wrapper's shade (SPEC §13.3). */
  private renderPairingTables(s: Stats) {
    const tables = s.taste.pairing;
    if (!tables || !(tables.strength.rows.length || tables.shade.rows.length)) return nothing;
    const shades: Record<string, Key> = { light: "stats.shadeLight", medium: "stats.shadeMedium", dark: "stats.shadeDark" };
    const table = (of: PairingTable, title: string, column: (key: string) => string) =>
      of.rows.length
        ? html`<div class="scroll"><table class="blind by-drink">
            <thead><tr><th>${title}</th>${of.columns.map((c) => html`<th>${column(c)}</th>`)}</tr></thead>
            <tbody>
              ${of.rows.map(
                (r) => html`<tr>
                  <td>${kindTitle(r.kind)}</td>
                  ${r.cells.map((c) => html`<td>${c ? html`${this.score(c.average_score)} <span class="muted" title=${smokes(c.smokes)}>(${c.smokes})</span>` : "–"}</td>`)}
                </tr>`,
              )}
            </tbody>
          </table></div>`
        : nothing;
    return html`<h3>${t("stats.byDrinkTitle")}</h3>
      <p class="muted sub">${t("stats.byDrinkSub")}</p>
      ${table(tables.strength, t("stats.groupStrength"), (c) => enumLabel("strength", c))}
      ${table(tables.shade, t("stats.groupWrapper"), (c) => t(shades[c]))}`;
  }

  /** A score axis from a little below the lowest score to the top of the scale, so differences show. */
  private scoreAxis(values: number[]) {
    const scale = this._stats!.score_scale;
    const step = scale / 10;
    const lo = values.length ? Math.max(0, Math.floor((Math.min(...values) - step) / step) * step) : 0;
    return { yMin: lo, yMax: scale, yFormat: (n: number) => String(round(n, scale === 100 ? 0 : 1)) };
  }

  /** Averages are dots on a line, not columns: their axis does not start at 0. */
  private scoreLine(points: ChartPoint[], hint = t("stats.tapPoint")) {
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
    const taste = s.taste;
    const scale = s.score_scale;
    const rows = taste.score_by[this._scoreGroup]
      .filter((r) => r.average_score != null)
      .map((r) => ({
        label: this.groupLabel(this._scoreGroup, r.key),
        value: r.average_score ?? 0,
        text: `${this.score(r.average_score)} · ${smokes(r.smokes)}`,
      }));
    return html`<section class="card">
      <h2>${t("stats.taste")}</h2>
      <h3>${t("stats.flavorsTitle")}</h3>
      ${taste.flavors.length
        ? html`<p class="muted sub">${t("stats.flavorsSub", { smokes: smokes(taste.reviews_with_flavors) })}</p>
            ${this.top(
              "flavors",
              taste.flavors.map((f) => {
                // The key is the stored tag, lower-cased: the built-in wheel's show translated, the user's own as typed.
                const shown = flavorLabel(f.key);
                return { label: shown === f.key ? f.label : shown, value: f.reviews, text: smokes(f.reviews) };
              }),
            )}`
        : html`<p class="muted">${t("stats.noFlavors")}</p>`}
      <h3>${t("stats.scoreBy")}</h3>
      <div class="pickers">
        ${segmented(SCORE_GROUPS, this._scoreGroup, (g) => g && (this._scoreGroup = g), {
          clearable: false,
          label: (g) => t(GROUP_KEYS[g]),
        })}
      </div>
      ${rows.length ? this.top(`score-${this._scoreGroup}`, rows, scale) : html`<p class="muted">${t("stats.noScored")}</p>`}
      ${taste.blind?.length
        ? html`<h3>${t("blind.statsTitle")}</h3>
            <p class="muted sub">${t("blind.statsSub")}</p>
            <table class="blind">
              <thead><tr><th></th><th>${t("blind.statsBlind")}</th><th>${t("blind.statsKnown")}</th></tr></thead>
              <tbody>
                ${taste.blind.map(
                  (b) => html`<tr>
                    <td>${cigarName(this.index.cigars.get(b.cigar_id))}</td>
                    <td>${this.score(b.blind_score)} <span class="muted">· ${smokes(b.blind_smokes)}</span></td>
                    <td>${b.known_score != null ? html`${this.score(b.known_score)} <span class="muted">· ${smokes(b.known_smokes)}</span>` : "–"}</td>
                  </tr>`,
                )}
              </tbody>
            </table>`
        : nothing}
      ${this.renderPairingTables(s)}
      ${this.renderPublished(s)}
    </section>`;
  }

  /** You and the published ratings (SPEC §9b, §9m): the magazine's score against the household's average. */
  private renderPublished(s: Stats) {
    const p = s.taste.published;
    if (!p?.rows.length) return nothing;
    const gap = p.average_gap;
    const points = gap == null ? "" : String(Math.round(Math.abs(gap)));
    const line =
      gap == null
        ? ""
        : Math.round(gap) === 0
          ? t("stats.publishedSame")
          : t(gap < 0 ? "stats.publishedUnder" : "stats.publishedOver", { points });
    return html`<h3>${t("stats.publishedTitle")}</h3>
      <p class="muted sub">${t("stats.publishedSub")}${line ? html` ${line}` : nothing}</p>
      <table class="blind">
        <thead><tr><th></th><th>${t("stats.publishedRating")}</th><th>${t("stats.publishedYours")}</th></tr></thead>
        <tbody>
          ${p.rows.map(
            (r) => html`<tr>
              <td>${cigarName(this.index.cigars.get(r.cigar_id))}</td>
              <td>${r.published} <span class="muted">${[r.source, r.year].filter(Boolean).join(" · ")}</span></td>
              <td>${this.score(r.average_score)} <span class="muted">· ${smokes(r.smokes)}</span></td>
            </tr>`,
          )}
        </tbody>
      </table>`;
  }

  private renderMoney(s: Stats) {
    const m = s.money;
    const cur = this._currency;
    const per = m.per_currency.find((p) => p.currency === cur);
    const names = s.buckets.map((k) => this.bucketNames(k, s.buckets.length > 12));
    const series = m.series[cur];
    const best = m.best_value.filter((b) => b.currency === cur && b.average_score != null);
    const yearly = s.bucket === "year";
    return html`<section class="card">
      <h2>${t("stats.money")}</h2>
      <p class="muted sub">${m.currencies.length > 1 ? t("stats.atPurchasePriceIn", { currency: cur }) : t("stats.atPurchasePrice")}</p>
      ${per
        ? html`${this.tiles([
              [t("stats.tileSpent"), this.money(per.spent, cur)],
              [t("stats.tileSticksBought"), per.sticks],
              [t("stats.tilePerStick"), per.per_stick != null ? this.money(per.per_stick, cur) : "–"],
            ])}
            <h3>${yearly ? t("stats.spendPerYear") : t("stats.spendPerMonth")}</h3>
            <vitola-chart
              kind="columns"
              .points=${series.map((v, i) => ({ label: names[i].short, major: names[i].major, value: v, text: t("stats.readout", { when: names[i].long, value: this.money(v, cur) }) }))}
            ></vitola-chart>`
        : html`<p class="muted">${t("stats.noPriced")}</p>`}
      ${m.unpriced_purchases
        ? html`<p class="muted">${t("stats.unpricedPurchases", { count: m.unpriced_purchases })}</p>`
        : nothing}
      <h3>${t("stats.bestValue")}</h3>
      ${best.length
        ? html`<p class="muted sub">${t("stats.bestValueSub")}</p>
            ${best.length > 1
              ? this.scoreDots(
                  best.map((b) => ({
                    x: b.price_per_stick,
                    y: b.average_score!,
                    text: t("stats.bestDot", {
                      cigar: cigarName(this.index.cigars.get(b.cigar_id)),
                      score: this.score(b.average_score),
                      price: this.money(b.price_per_stick, cur),
                    }),
                  })),
                  t("stats.tapDotValue"),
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
        : html`<p class="muted">${t("stats.bestValueEmpty")}</p>`}
    </section>`;
  }

  private renderAging(s: Stats) {
    const a = s.aging;
    const stock: ChartPoint[] = a.stock.map((b, i) => ({
      label: restShort(i),
      value: b.sticks,
      text: t("stats.readout", { when: restLong(i, b.label), value: sticks(b.sticks) }),
    }));
    const scored = a.score_by_rest.some((b) => b.average_score != null);
    const byRest: ChartPoint[] = a.score_by_rest.map((b, i) => ({
      label: restShort(i),
      value: b.average_score,
      text: t("stats.readout", {
        when: restLong(i, b.label),
        value:
          b.average_score == null
            ? t("stats.noScoredSmokes")
            : t("stats.averageFrom", { score: this.score(b.average_score), smokes: smokes(b.smokes) }),
      }),
    }));
    return html`<section class="card">
      <h2>${t("stats.aging")}</h2>
      <h3>${t("stats.restedTitle")}</h3>
      ${s.collection.sticks
        ? html`${a.median_days != null
              ? html`<p class="muted sub">
                  ${t("stats.median", { median: daysText(a.median_days), oldest: daysText(a.oldest_days ?? 0) })}
                </p>`
              : nothing}
            <vitola-chart kind="columns" .points=${stock} .yFormat=${(n: number) => String(Math.round(n))}></vitola-chart>`
        : html`<p class="muted">${t("stats.noSticks")}</p>`}
      <h3>${t("stats.scoreByRest")}</h3>
      ${scored
        ? html`<p class="muted sub">${t("stats.scoreByRestSub")}</p>
            ${this.scoreLine(byRest)}
            ${a.points.length >= 3
              ? html`<h3>${t("stats.eachSmoke")}</h3>
                  ${this.scoreDots(
                    a.points.map((p) => ({
                      x: p.days,
                      y: p.score,
                      text: t("stats.afterDays", {
                        cigar: cigarName(this.index.cigars.get(p.cigar_id)),
                        score: this.score(p.score),
                        days: daysText(p.days),
                      }),
                    })),
                    t("stats.tapDot"),
                    (n: number) => t("stats.daysShort", { count: Math.round(n) }),
                  )}`
              : nothing}`
        : html`<p class="muted">${t("stats.noScoredFromHumidors")}</p>`}
    </section>`;
  }

  static styles = [
    shared,
    barStyles,
    css`
      table.blind {
        width: 100%;
        border-collapse: collapse;
        font-size: 14px;
      }
      table.blind th {
        text-align: left;
        font-weight: 500;
        padding: 4px 6px;
      }
      table.blind td {
        padding: 4px 6px;
        border-top: 1px solid var(--divider-color);
      }
      .scroll {
        overflow-x: auto;
      }
      .scroll + .scroll {
        margin-top: 12px;
      }
      table.by-drink td {
        vertical-align: top;
      }
      table.by-drink :is(th, td) {
        padding-inline: 0 8px;
      }
      table.by-drink td:not(:first-child) {
        white-space: nowrap;
      }
      table.by-drink td .muted {
        font-size: 12px;
      }
      details.kind summary {
        cursor: pointer;
        list-style: none;
        display: flex;
        align-items: center;
        gap: 8px;
      }
      details.kind summary > * {
        flex: 1;
        min-width: 0;
      }
      details.kind summary::after {
        content: "▸";
        color: var(--secondary-text-color);
      }
      details.kind[open] summary::after {
        content: "▾";
      }
      details.kind summary::-webkit-details-marker {
        display: none;
      }
      details.kind .drink {
        padding: 4px 22px 4px 14px;
      }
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
      .year-link {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 2px;
        width: 100%;
        text-align: left;
        font: inherit;
        color: var(--primary-text-color);
        cursor: pointer;
        border-left: 4px solid var(--primary-color);
      }
    `,
  ];
}
define("vitola-stats-view", VitolaStatsView);
