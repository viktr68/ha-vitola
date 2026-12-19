// Stats card (SPEC §9a): a row of tiles from the Stats screen's figures, and
// optionally its "Smoke these first" and "Running out" lists. One vitola/stats
// call for the card's period, asked again whenever Vitola's data changes.

import { define } from "./define";
import { html, css, nothing, type PropertyDeclarations } from "lit";
import { api, type Index, type Stats, type StatsPeriod } from "./api";
import { firstWhy, outWhy, scoreOnScale } from "./attention-text";
import { VitolaCard, VitolaCardEditor, errorOf, type BaseConfig } from "./card-base";
import { cigarName, money, t } from "./format";
import { navigate, type Route } from "./nav";

interface StatsCardConfig extends BaseConfig {
  period?: StatsPeriod;
  show_tiles?: boolean;
  show_smoke_first?: boolean;
  show_running_out?: boolean;
  lines?: number;
}

const PERIODS: StatsPeriod[] = ["12m", "year", "all"];

class VitolaStatsCard extends VitolaCard<StatsCardConfig> {
  static properties: PropertyDeclarations = {
    ...VitolaCard.properties,
    _stats: { state: true },
    _statsError: { state: true },
  };
  _stats?: Stats;
  _statsError = "";
  /** The period the shown figures are for, and a counter so a slow answer never overwrites a newer one. */
  private _asked?: StatsPeriod;
  private _request = 0;

  static getConfigElement() {
    return document.createElement("vitola-stats-card-editor");
  }

  static getStubConfig(): Partial<StatsCardConfig> {
    return {};
  }

  protected defaults() {
    return { period: "12m" as const, show_tiles: true, show_smoke_first: true, show_running_out: true, lines: 3 };
  }

  protected defaultTitle() {
    return t("card.statsTitle");
  }

  protected titleRoute(): Route {
    return { view: "stats" };
  }

  private get period(): StatsPeriod {
    return PERIODS.includes(this._config.period as StatsPeriod) ? (this._config.period as StatsPeriod) : "12m";
  }

  private get lineCount(): number {
    return Math.max(1, Math.min(5, Math.round(Number(this._config.lines)) || 3));
  }

  getCardSize() {
    const lists = (this._config.show_smoke_first !== false ? 1 : 0) + (this._config.show_running_out !== false ? 1 : 0);
    return 1 + (this._config.show_tiles !== false ? 2 : 0) + lists * (1 + this.lineCount);
  }

  protected indexChanged() {
    this.ask();
  }

  protected updated(changed: Map<string, unknown>) {
    super.updated(changed);
    // A new period in the editor: ask again, once the data is there.
    if (changed.has("_config") && this._index && this._asked !== this.period) this.ask();
  }

  private async ask() {
    const request = ++this._request;
    const period = this.period;
    this._asked = period;
    try {
      const stats = await api.stats(this.hass, period);
      if (request !== this._request) return;
      this._stats = stats;
      this._statsError = "";
    } catch (err) {
      if (request !== this._request) return;
      this._statsError = errorOf(err);
    }
  }

  protected body(index: Index) {
    if (this._statsError) return html`<div class="muted">${this._statsError}</div>`;
    const s = this._stats;
    if (!s) return html`<div class="muted">${t("common.loading")}</div>`;
    const c = this._config;
    return html`
      ${c.show_tiles !== false ? this.tiles(s) : nothing}
      ${c.show_smoke_first !== false
        ? this.list(
            t("card.statsSmokeFirst"),
            s.attention.smoke_first.items.map((i) => [i.cigar_id, firstWhy(this.hass, i)] as [string, string]),
            s.attention.smoke_first.total,
            t("card.statsSmokeFirstNone"),
            index,
          )
        : nothing}
      ${c.show_running_out !== false
        ? this.list(
            t("card.statsRunningOut"),
            s.attention.running_out.items.map((i) => [i.cigar_id, outWhy(i, s.score_scale)] as [string, string]),
            s.attention.running_out.total,
            t("card.statsRunningOutNone"),
            index,
          )
        : nothing}
    `;
  }

  private tiles(s: Stats) {
    const value = s.collection.value[0];
    const score = s.smoking.average_score;
    const tiles: [string, string][] = [
      [String(s.collection.sticks), t("card.statsSticks")],
      [String(s.collection.cigars), t("card.statsCigars")],
      [String(s.smoking.smokes), t(`card.statsSmokes_${this.period}`)],
      [score == null ? "–" : scoreOnScale(score, s.score_scale), t("card.statsAverage")],
    ];
    if (value) tiles.push([this.whole(value.amount, value.currency), t("card.statsValue")]);
    const open = () => navigate(this, { view: "stats" });
    return html`<div
      class="tiles tap"
      role="button"
      tabindex="0"
      @click=${open}
      @keydown=${(e: KeyboardEvent) => e.key === "Enter" && open()}
    >
      ${tiles.map(([v, label]) => html`<div class="tile"><span class="value">${v}</span><span class="muted">${label}</span></div>`)}
    </div>`;
  }

  /** "$1,460": the value without cents, so the tile stays short. */
  private whole(amount: number, currency: string): string {
    try {
      return new Intl.NumberFormat(this.hass.locale?.language || this.hass.language, {
        style: "currency",
        currency,
        maximumFractionDigits: 0,
      }).format(amount);
    } catch {
      return money(this.hass, Math.round(amount), currency);
    }
  }

  private list(title: string, items: [string, string][], total: number, none: string, index: Index) {
    const shown = items.slice(0, this.lineCount);
    return html`<div class="sub">${title}</div>
      ${shown.length
        ? shown.map(([cigarId, why]) => {
            const open = () => navigate(this, { view: "cigar", id: cigarId });
            return html`<div
              class="line tap"
              role="button"
              tabindex="0"
              @click=${open}
              @keydown=${(e: KeyboardEvent) => e.key === "Enter" && open()}
            >
              <div class="grow">
                <div class="name">${cigarName(index.cigars.get(cigarId))}</div>
                <div class="muted one">${why}</div>
              </div>
            </div>`;
          })
        : html`<div class="muted">${none}</div>`}
      ${total > shown.length ? html`<div class="muted more">${t("card.statsMore", { count: total - shown.length })}</div>` : nothing}`;
  }

  static styles = [
    VitolaCard.styles,
    css`
      .tiles {
        display: flex;
        flex-wrap: wrap;
        gap: 8px 20px;
        margin: 6px 0 4px;
        border-radius: 6px;
      }
      .tile {
        display: flex;
        flex-direction: column;
      }
      .value {
        font-size: 24px;
      }
      .sub {
        margin: 12px 0 0;
        font-size: 12px;
        font-weight: 500;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        color: var(--secondary-text-color);
      }
      .more {
        padding: 4px 2px 0;
        font-size: 13px;
      }
    `,
  ];
}
define("vitola-stats-card", VitolaStatsCard);

class VitolaStatsCardEditor extends VitolaCardEditor<StatsCardConfig> {
  protected fields() {
    return html`
      ${this.text("title", t("card.editorTitle"), t("card.statsTitle"))}
      ${this.select<string>(
        "period",
        t("card.statsPeriod"),
        PERIODS.map((p) => [p, t(`card.statsPeriod_${p}`)] as [string, string]),
        "12m",
      )}
      ${this.check("show_tiles", t("card.statsShowTiles"))}
      ${this.check("show_smoke_first", t("card.statsShowSmokeFirst"))}
      ${this.check("show_running_out", t("card.statsShowRunningOut"))}
      ${this.select<number>("lines", t("card.statsLines"), [1, 2, 3, 4, 5].map((n) => [n, String(n)] as [number, string]), 3)}
    `;
  }
}
define("vitola-stats-card-editor", VitolaStatsCardEditor);
