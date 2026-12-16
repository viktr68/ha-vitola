// Tonight's pick card (SPEC §9a): one suggestion from the picker (§9c,
// `vitola/suggest`) for the filters set in the card. It stays the same through
// a day: one of the top five, chosen from the date and the options; "Another"
// steps down the ranked list. "Smoke this" opens the Log a smoke form.

import { define } from "./define";
import { html, css, nothing } from "lit";
import type { Index } from "./api";
import { agingBadge } from "./aging";
import { VitolaCard, VitolaCardEditor, errorOf, type BaseConfig } from "./card-base";
import { cigarName, today } from "./format";
import { navigate } from "./nav";
import type { Suggestion } from "./pick-view";

interface PickCardConfig extends BaseConfig {
  humidors?: string[];
  minutes?: number;
  strength?: string[];
  ready_only?: boolean;
  preference?: "liked" | "new";
  include_last?: boolean;
}

interface SuggestResult {
  in_stock: number;
  suggestions: Suggestion[];
  message: string | null;
}

/** The day's pick is one of this many from the top of the ranking. */
const TOP = 5;
const STRENGTHS: [string, string][] = [
  ["mild", "Mild"],
  ["mild_medium", "Mild–medium"],
  ["medium", "Medium"],
  ["medium_full", "Medium–full"],
  ["full", "Full"],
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
    return {};
  }

  protected defaults() {
    return {};
  }

  protected defaultTitle() {
    return "Tonight's pick";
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

  // "Another" is kept per day and per options, so a refresh keeps the place.
  private get key(): string {
    const { type, title, show_photos, ...filters } = this._config;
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
    if (!result) return html`<div class="muted">Looking…</div>`;
    const list = result.suggestions;
    if (!list.length) {
      return html`<div class="muted">${result.in_stock ? result.message || "Nothing fits these filters." : "Nothing in stock to pick from."}</div>`;
    }
    const first = hash(`${today()}|${this.key}`) % Math.min(TOP, list.length);
    const s = list[(first + this._step) % list.length];
    const cigar = index.cigars.get(s.cigar_id);
    const where = [s.humidor, s.shelf, s.compartment].filter(Boolean).join(" · ");
    const open = () => navigate(this, { view: "cigar", id: s.cigar_id });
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
          <div class="muted one">${where}</div>
          ${s.aging_state ? html`<div>${agingBadge(s.aging_state)}</div>` : nothing}
        </div>
      </div>
      <div class="why">${s.reason}</div>
      <div class="buttons">
        ${list.length > 1 ? html`<button @click=${() => this.another()}>Another</button>` : nothing}
        <button class="primary" @click=${() => navigate(this, { view: "review-form", holdingId: s.holding_id })}>
          Smoke this
        </button>
      </div>`;
  }

  static styles = [
    VitolaCard.styles,
    css`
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
      .aging {
        margin-top: 4px;
      }
      .why {
        margin: 2px 2px 10px;
      }
      .buttons {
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
      ${this.text("title", "Title (optional)", "Tonight's pick")}
      ${humidors.length > 1
        ? this.ticks(
            "humidors",
            "Humidors (none ticked: all)",
            humidors.map((h) => [h.id, h.name]),
          )
        : nothing}
      ${this.select<number>("minutes", "Time you have", [
        [undefined, "Any length"],
        [45, "Under 45 min"],
        [75, "About an hour"],
      ])}
      ${this.ticks("strength", "Strength (none ticked: any)", STRENGTHS)}
      ${this.select<string>("preference", "In the mood for", [
        [undefined, "Anything"],
        ["liked", "Something I like"],
        ["new", "Something new"],
      ])}
      ${this.check("ready_only", "Only ready to smoke (sticks without a rest goal count as ready)", false)}
      ${this.check("include_last", "Include last sticks (a cigar you have only one of)", false)}
      ${this.check("show_photos", "Show cigar picture")}
    `;
  }
}
define("vitola-pick-card-editor", VitolaPickCardEditor);
