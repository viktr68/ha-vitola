// Tonight's pick card (SPEC §9a): one suggestion from the picker (§9c,
// `vitola/suggest`) for the filters set in the card. It stays the same through
// a day: one of the top five, chosen from the date and the options; "Another"
// steps down the ranked list. "Smoke this" opens the Log a smoke form.

import { define } from "./define";
import { html, css, nothing } from "lit";
import type { Index } from "./api";
import { boxText } from "./boxed.ts";
import { on, scoresOf, showsYours } from "./card-options.ts";
import { VitolaCard, VitolaCardEditor, errorOf, type BaseConfig } from "./card-base";
import { cigarName, enumLabel, t, textOf, today, whyText } from "./format";
import { badgeStyles } from "./score-badge";
import { navigate, type Route } from "./nav";
import type { Suggestion } from "./pick-view";

interface PickCardConfig extends BaseConfig {
  humidors?: string[];
  minutes?: number;
  strength?: string[];
  ready_only?: boolean;
  preference?: "liked" | "new";
  include_last?: boolean;
  show_where?: boolean;
  /** "Box · 14 of 20" when the stick is in its box; off when unset. */
  show_box?: boolean;
  show_why?: boolean;
  show_another?: boolean;
}

interface SuggestResult {
  in_stock: number;
  suggestions: Suggestion[];
  message: string | null;
}

/** The day's pick is one of this many from the top of the ranking. */
const TOP = 5;
const strengths = (): [string, string][] => [
  ["mild", enumLabel("strength", "mild")],
  ["mild_medium", t("card.strengthMildMedium")],
  ["medium", enumLabel("strength", "medium")],
  ["medium_full", t("card.strengthMediumFull")],
  ["full", enumLabel("strength", "full")],
];

/** A small stable hash (FNV-1a), so a date and options always give the same pick. */
function hash(text: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 0x01000193);
  return h >>> 0;
}

class VitolaPickCard extends VitolaCard<PickCardConfig> {
  static properties = {
    _result: { state: true },
    _askError: { state: true },
    _step: { state: true },
  };
  _result?: SuggestResult;
  _askError = "";
  _step = 0;
  private _ask = 0;

  static getConfigElement() {
    return document.createElement("vitola-pick-card-editor");
  }

  static getStubConfig(): Partial<PickCardConfig> {
    return { show_link: false, show_box: true };
  }

  protected defaults() {
    return {};
  }

  protected titleRoute(): Route {
    return { view: "pick" };
  }

  protected defaultTitle() {
    return t("card.pickTitle");
  }

  getCardSize() {
    return 4;
  }

  setConfig(config: PickCardConfig) {
    super.setConfig(config);
    this._step = this.savedStep();
    if (this._index) this.ask();
  }

  protected indexChanged() {
    this.ask();
  }

  /** The filters as `vitola/suggest` takes them; humidors no longer in Vitola are dropped. */
  private filters() {
    const c = this._config;
    return {
      minutes: c.minutes ?? null,
      strength: c.strength ?? [],
      humidors: (c.humidors ?? []).filter((id) => this._index?.humidors.has(id)),
      ready_only: !!c.ready_only,
      preference: c.preference ?? null,
      include_last: !!c.include_last,
    };
  }

  private async ask() {
    const ask = ++this._ask;
    try {
      const result = await this.hass.callWS<SuggestResult>({ type: "vitola/suggest", ...this.filters(), limit: 50 });
      if (ask !== this._ask) return;
      this._result = result;
      this._askError = "";
    } catch (err) {
      if (ask === this._ask) this._askError = errorOf(err);
    }
  }

  // "Another" is kept per day and per filters, so a refresh keeps the place; what the card shows doesn't move it.
  private get key(): string {
    const { type, title, show_photos, show_link, show_where, show_box, show_why, show_another, scores, ...filters } = this._config;
    return `vitola-pick-card:${JSON.stringify(filters)}`;
  }

  private savedStep(): number {
    try {
      const saved = JSON.parse(localStorage.getItem(this.key) || "null");
      return saved?.day === today() ? Number(saved.step) || 0 : 0;
    } catch {
      return 0;
    }
  }

  private another() {
    this._step += 1;
    try {
      localStorage.setItem(this.key, JSON.stringify({ day: today(), step: this._step }));
    } catch {
      /* private mode: the step lasts until the page reloads */
    }
  }

  protected body(index: Index) {
    if (this._askError) return html`<div class="muted">${this._askError}</div>`;
    const result = this._result;
    if (!result) return html`<div class="muted">${t("card.pickLooking")}</div>`;
    const list = result.suggestions;
    if (!list.length) {
      return html`<div class="muted">${result.in_stock ? textOf(result.message) || t("card.pickNothingFits") : t("card.pickNothingInStock")}</div>`;
    }
    const first = hash(`${today()}|${this.key}`) % Math.min(TOP, list.length);
    const s = list[(first + this._step) % list.length];
    const cigar = index.cigars.get(s.cigar_id);
    const where = [s.humidor, s.shelf, s.compartment].filter(Boolean).join(" · ");
    const holding = this._config.show_box === true ? index.holdings.get(s.holding_id) : undefined;
    const box = holding ? boxText(holding, index.purchases.get(holding.purchase_id)) : "";
    const open = () => navigate(this, { view: "cigar", id: s.cigar_id });
    const scores = this.badges(index, cigar, s.average_score);
    // The why line leaves the score to its badge; without the badge it says it.
    const why = showsYours(scoresOf(this._config)) ? whyText(s.reason) : textOf(s.reason);
    const more = list.length > 1 && on(this._config.show_another);
    return html`<div
        class="line tap pick"
        role="button"
        tabindex="0"
        @click=${open}
        @keydown=${(e: KeyboardEvent) => e.key === "Enter" && open()}
      >
        ${this.thumb(s.photo_id)}
        <div class="grow">
          <div class="name">${cigar ? cigarName(cigar) : s.cigar}</div>
          ${on(this._config.show_where) ? html`<div class="muted one">${where}</div>` : nothing}
          ${box ? html`<div class="muted one">${box}</div>` : nothing}
          ${scores === nothing ? nothing : html`<div class="scores">${scores}</div>`}
        </div>
      </div>
      ${on(this._config.show_why) ? html`<div class="why">${why}</div>` : nothing}
      <div class="buttons">
        ${more ? html`<button @click=${() => this.another()}>${t("card.pickAnother")}</button>` : nothing}
        <button class="primary" @click=${() => navigate(this, { view: "review-form", holdingId: s.holding_id })}>
          ${t("card.pickSmoke")}
        </button>
      </div>`;
  }

  static styles = [
    VitolaCard.styles,
    badgeStyles,
    css`
      .scores {
        margin-top: 6px;
      }
      .pick {
        border-bottom: none;
        align-items: flex-start;
      }
      .pick .thumb {
        width: 56px;
        height: 56px;
      }
      .pick .name {
        font-size: 16px;
        white-space: normal;
      }
      .why {
        margin: 2px 2px 2px;
      }
      .buttons {
        margin-top: 8px;
        display: flex;
        justify-content: flex-end;
        gap: 8px;
      }
    `,
  ];
}
define("vitola-pick-card", VitolaPickCard);

class VitolaPickCardEditor extends VitolaCardEditor<PickCardConfig> {
  protected fields() {
    const humidors = this.humidors();
    return html`
      ${this.text("title", t("card.editorTitle"), t("card.pickTitle"))}
      ${humidors.length > 1
        ? this.ticks(
            "humidors",
            t("card.editorHumidors"),
            humidors.map((h) => [h.id, h.name]),
          )
        : nothing}
      ${this.select<number>("minutes", t("card.pickMinutes"), [
        [undefined, t("card.pickAnyLength")],
        [45, t("card.pickUnder45")],
        [75, t("card.pickAboutHour")],
      ])}
      ${this.ticks("strength", t("card.pickStrength"), strengths())}
      ${this.select<string>("preference", t("card.pickMood"), [
        [undefined, t("card.pickAnything")],
        ["liked", t("card.pickLiked")],
        ["new", t("card.pickNew")],
      ])}
      ${this.check("ready_only", t("card.pickReadyOnly"), false)}
      ${this.check("include_last", t("card.pickIncludeLast"), false)}
      ${this.scoresField()}
      ${this.shows(
        this.check("show_photos", t("card.showPhoto")),
        this.check("show_where", t("card.showWhere")),
        this.check("show_box", t("card.showBox"), false),
        this.check("show_why", t("card.showWhy")),
        this.check("show_another", t("card.showButton", { name: t("card.pickAnother") })),
        this.linkCheck(),
      )}
    `;
  }
}
define("vitola-pick-card-editor", VitolaPickCardEditor);
