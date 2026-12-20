// What should I smoke? (SPEC §9c). Taps narrow the answers; the server ranks
// what is in stock (`vitola/suggest`) and says why each one was picked.

import { define } from "./define";
import { LitElement, html, css, nothing } from "lit";
import type { Hass, Index } from "./api";
import { agingBadge, type AgingState } from "./aging";
import { cigarName, dateText, enumLabel, errorText, lengthText, t, textOf } from "./format";
import { badgeStyles, smallBadges } from "./score-badge";
import type { Key, Message } from "./i18n/index.ts";
import { navigate } from "./nav";
import { LIKE_KEY } from "./pick-like";
import "./pick-like";
import "./cigar-drawing";
import { frameFor, type CigarSize } from "./cigar-shape";
import "./photos";
import { segmented } from "./segmented";
import { shared } from "./styles";

/** One suggestion, as `vitola/suggest` returns it. */
export interface Suggestion {
  cigar_id: string;
  cigar: string;
  holding_id: string;
  humidor: string;
  shelf: string | null;
  compartment: string | null;
  photo_id: string | null;
  length_mm: number | null;
  ring_gauge: number | null;
  strength: string | null;
  aging_state: AgingState | null;
  rested_days: number;
  ready_on: string | null;
  average_score: number | null;
  last_smoked: string | null;
  sticks_left: number;
  sticks_here: number;
  last_stick: boolean;
  minutes: number | null;
  minutes_source: "reviews" | "size" | "shape" | null;
  /** Why it was picked: a backend message (older servers: plain English). */
  reason: string | Message;
  /** With "Something like…" (§9k): how alike, and why. */
  like_reason?: string | Message | null;
}

interface SuggestResult {
  total: number;
  in_stock: number;
  suggestions: Suggestion[];
  blocked_by: { answer: string; text: string | Message; would_fit: number }[];
  message: string | Message | null;
}

type Time = "short" | "hour" | "long";
type Preference = "liked" | "new";

interface Answers {
  time: Time | null;
  strength: string[];
  humidors: string[];
  ready_only: boolean;
  preference: Preference | null;
  include_last: boolean;
  like: string | null;
}

/** Time you have → the most minutes a cigar may take (null: any length). */
const TIME_MINUTES: Record<Time, number | null> = { short: 45, hour: 75, long: null };
const TIME_LABEL: Record<Time, Key> = { short: "pick.timeShort", hour: "pick.timeHour", long: "pick.timeLong" };
const STRENGTHS = ["mild", "mild_medium", "medium", "medium_full", "full"];
const STRENGTH_LABEL: Record<string, Key> = {
  mild: "pick.strengthMild",
  mild_medium: "pick.strengthMildMedium",
  medium: "pick.strengthMedium",
  medium_full: "pick.strengthMediumFull",
  full: "pick.strengthFull",
};
const PREF_LABEL: Record<Preference, Key> = { liked: "pick.prefLiked", new: "pick.prefNew" };

/** Shown three at a time; "Surprise me" shows one. */
const PAGE = 3;
const FETCH = 50;
const STORE_KEY = "vitola-pick";

const blank = (): Answers => ({
  time: null,
  strength: [],
  humidors: [],
  ready_only: false,
  preference: null,
  include_last: false,
  like: null,
});

/** Answers and place survive a trip to the cigar page and back. */
interface Saved {
  answers: Answers;
  surprise: boolean;
  page: number;
}

export class VitolaPickView extends LitElement {
  static properties = {
    hass: { attribute: false },
    index: { attribute: false },
    _answers: { state: true },
    _result: { state: true },
    _surprise: { state: true },
    _page: { state: true },
    _busy: { state: true },
    _error: { state: true },
  };
  hass!: Hass;
  index!: Index;
  _answers: Answers = blank();
  _result?: SuggestResult;
  _surprise = false;
  _page = 0;
  _busy = false;
  _error = "";

  private _ask = 0;

  protected updated(changed: Map<string, unknown>) {
    // Stock changed while open (a stick smoked elsewhere): ask again, keep the place.
    if (changed.has("index") && changed.get("index")) this.fetch(false);
  }

  connectedCallback() {
    super.connectedCallback();
    try {
      const saved: Saved | null = JSON.parse(sessionStorage.getItem(STORE_KEY) || "null");
      if (saved) {
        this._answers = { ...blank(), ...saved.answers };
        this._surprise = saved.surprise;
        this._page = saved.page;
      }
    } catch {
      /* a bad saved value just starts fresh */
    }
    // From a cigar page's "More like this": start over with just that answer.
    const like = sessionStorage.getItem(LIKE_KEY);
    if (like) {
      sessionStorage.removeItem(LIKE_KEY);
      this._answers = { ...blank(), like };
      this._surprise = false;
      this._page = 0;
    }
    this.fetch(false);
  }

  private save() {
    const saved: Saved = { answers: this._answers, surprise: this._surprise, page: this._page };
    sessionStorage.setItem(STORE_KEY, JSON.stringify(saved));
  }

  /** Ask the server again. Surprise reshuffles; a changed answer starts at the top. */
  private async fetch(reset = true) {
    const ask = ++this._ask;
    const a = this._answers;
    this._busy = true;
    try {
      const result = await this.hass.callWS<SuggestResult>({
        type: "vitola/suggest",
        minutes: a.time ? TIME_MINUTES[a.time] : null,
        strength: a.strength,
        // Humidors archived or removed since the answer was saved are dropped.
        humidors: a.humidors.filter((id) => this.index.humidors.has(id)),
        ready_only: a.ready_only,
        preference: a.preference,
        include_last: a.include_last,
        // A cigar deleted since the answer was saved is dropped.
        like_cigar_id: a.like && this.index.cigars.has(a.like) ? a.like : null,
        surprise: this._surprise,
        limit: FETCH,
      });
      if (ask !== this._ask) return;
      this._result = result;
      this._error = "";
      if (reset || this._page * this.pageSize >= result.suggestions.length) this._page = 0;
    } catch (err) {
      if (ask === this._ask) this._error = errorText(err);
    } finally {
      if (ask === this._ask) this._busy = false;
      this.save();
    }
  }

  private set(change: Partial<Answers>) {
    this._answers = { ...this._answers, ...change };
    this._surprise = false;
    this.fetch();
  }

  private get pageSize(): number {
    return this._surprise ? 1 : PAGE;
  }

  private surprise() {
    this._surprise = true;
    this.fetch();
  }

  private another() {
    const shown = this._result?.suggestions.length ?? 0;
    this._page = (this._page + 1) * this.pageSize >= shown ? 0 : this._page + 1;
    this.save();
    this.renderRoot.querySelector(".results")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  private clear(answer: string) {
    const fresh = blank();
    if (answer === "include_last") this.set({ include_last: true });
    else if (answer === "minutes") this.set({ time: null });
    else if (answer === "like") this.set({ like: null });
    else this.set({ [answer]: fresh[answer as keyof Answers] } as Partial<Answers>);
  }

  render() {
    return html`${this.renderQuestions()} ${this.renderResults()}`;
  }

  private renderQuestions() {
    const a = this._answers;
    const humidors = this.index.shownHumidors();
    const toggle = (list: string[], v: string) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);
    return html`<div class="card questions">
      <h3>${t("pick.howLong")}</h3>
      ${segmented(["short", "hour", "long"] as Time[], a.time, (v) => this.set({ time: v }), { label: (v) => t(TIME_LABEL[v]) })}

      <h3>${t("pick.strength")}</h3>
      <div class="segmented" role="group" aria-label=${t("pick.strength")}>
        ${STRENGTHS.map(
          (s) => html`<button
            type="button"
            aria-pressed=${String(a.strength.includes(s))}
            @click=${() => this.set({ strength: toggle(a.strength, s) })}
          >
            ${t(STRENGTH_LABEL[s])}
          </button>`,
        )}
      </div>

      ${humidors.length > 1
        ? html`<h3>${t("pick.humidors")}</h3>
            <div class="segmented" role="group" aria-label=${t("pick.humidors")}>
              ${humidors.map(
                (h) => html`<button
                  type="button"
                  aria-pressed=${String(a.humidors.includes(h.id))}
                  @click=${() => this.set({ humidors: toggle(a.humidors, h.id) })}
                >
                  ${h.name}
                </button>`,
              )}
            </div>`
        : nothing}

      <h3>${t("pick.mood")}</h3>
      ${segmented(["liked", "new"] as Preference[], a.preference, (v) => this.set({ preference: v }), {
        label: (v) => t(PREF_LABEL[v]),
      })}

      <vitola-pick-like .index=${this.index} .value=${a.like} @like-changed=${(e: CustomEvent<string | null>) => this.set({ like: e.detail })}></vitola-pick-like>

      <label class="check">
        <input type="checkbox" .checked=${a.ready_only} @change=${(e: Event) => this.set({ ready_only: (e.target as HTMLInputElement).checked })} />
        <span>${t("pick.readyOnly")} <span class="muted hint">${t("pick.readyHint")}</span></span>
      </label>
      <label class="check">
        <input type="checkbox" .checked=${a.include_last} @change=${(e: Event) => this.set({ include_last: (e.target as HTMLInputElement).checked })} />
        <span>${t("pick.includeLast")} <span class="muted hint">${t("pick.includeLastHint")}</span></span>
      </label>

      <div class="actions">
        <button class="link" ?disabled=${!this.answered} @click=${() => { this._answers = blank(); this._surprise = false; this.fetch(); }}>
          ${t("pick.clear")}
        </button>
        <button class="primary" ?disabled=${!this._result?.total} @click=${() => this.surprise()}>${t("pick.surprise")}</button>
      </div>
    </div>`;
  }

  private get answered(): boolean {
    const a = this._answers;
    return !!(a.time || a.strength.length || a.humidors.length || a.ready_only || a.preference || a.include_last || a.like);
  }

  private renderResults() {
    if (this._error) return html`<div class="error-box">${this._error}</div>`;
    const result = this._result;
    if (!result) return html`<p class="muted results">${t("pick.looking")}</p>`;
    if (!result.suggestions.length) return this.renderNothing(result);
    const start = this._page * this.pageSize;
    const shown = result.suggestions.slice(start, start + this.pageSize);
    const more = result.suggestions.length > this.pageSize;
    const end = start + this.pageSize >= result.suggestions.length;
    // One frame for every suggestion, so their sizes compare honestly (SPEC §9l).
    const frame = frameFor(result.suggestions.map((s) => this.sizeOf(s)));
    return html`<div class="results ${this._busy ? "busy" : ""}">
      <div class="row heading">
        <h3 class="grow">
          ${this._surprise ? t("pick.surprisePick") : t("pick.fit", { count: result.total })}
        </h3>
        ${this._surprise ? html`<span class="muted">${t("pick.ofTotal", { total: result.total })}</span>` : nothing}
      </div>
      ${shown.map((s) => this.renderSuggestion(s, frame))}
      ${more
        ? html`<div class="actions another">
            <button @click=${() => this.another()}>
              ${this._surprise ? t("pick.anotherSurprise") : end ? t("pick.startOver") : t("pick.another")}
            </button>
          </div>`
        : nothing}
    </div>`;
  }

  private renderNothing(result: SuggestResult) {
    if (!result.in_stock) {
      return html`<div class="card results">
        <p>${t("pick.nothingInStock")}</p>
        ${this.index.readOnly
          ? nothing
          : html`<div class="actions">
              <button class="primary" @click=${() => navigate(this, { view: "purchase" })}>${t("pick.addPurchase")}</button>
            </div>`}
      </div>`;
    }
    return html`<div class="card results">
      <p>${textOf(result.message)}</p>
      ${result.blocked_by.length
        ? html`<div class="actions">
            ${result.blocked_by.map(
              (b) => html`<button @click=${() => this.clear(b.answer)}>
                ${b.answer === "include_last" ? t("pick.includeLast") : t("pick.drop", { text: textOf(b.text) })}
              </button>`,
            )}
          </div>`
        : html`<div class="actions">
            <button @click=${() => { this._answers = blank(); this.fetch(); }}>${t("pick.clear")}</button>
          </div>`}
    </div>`;
  }

  /** What the drawing needs: the cigar's own fields, else the size the suggestion carries. */
  private sizeOf(s: Suggestion): CigarSize {
    return this.index.cigars.get(s.cigar_id) ?? { length_mm: s.length_mm, ring_gauge: s.ring_gauge };
  }

  private renderSuggestion(s: Suggestion, frame: number) {
    const where = [s.humidor, s.shelf, s.compartment].filter(Boolean).join(" · ");
    const size = [lengthText(this.hass, s.length_mm), s.ring_gauge ? t("common.ring", { gauge: s.ring_gauge }) : ""].filter(Boolean).join(" × ");
    const facts = [size, enumLabel("strength", s.strength)].filter(Boolean).join(" · ");
    const open = () => navigate(this, { view: "cigar", id: s.cigar_id });
    const cigar = this.index.cigars.get(s.cigar_id);
    return html`<div class="card suggestion">
      <div class="top" role="button" tabindex="0" @click=${open} @keydown=${(e: KeyboardEvent) => e.key === "Enter" && open()}>
        ${s.photo_id
          ? html`<vitola-photo class="thumb" .hass=${this.hass} .photoId=${s.photo_id}></vitola-photo>`
          : html`<span class="thumb blank"></span>`}
        <div class="grow">
          <div class="name">${cigar ? cigarName(cigar) : s.cigar}</div>
          ${facts ? html`<div class="muted">${facts}</div>` : nothing}
          <div class="muted where">${where}</div>
        </div>
        ${smallBadges(this.index.settings, { cigar, yours: s.average_score })}
      </div>
      <vitola-cigar-drawing class="drawing" .hass=${this.hass} .cigar=${this.sizeOf(s)} .frame=${frame}></vitola-cigar-drawing>
      ${s.like_reason ? html`<p class="why like">${textOf(s.like_reason)}</p>` : nothing}
      <p class="why">${textOf(s.reason)}</p>
      <div class="facts muted">
        ${s.aging_state ? html`<span>${agingBadge(s.aging_state)}</span>` : nothing}
        <span>${t("pick.sticksLeft", { count: s.sticks_left })}${s.sticks_here !== s.sticks_left ? " " + t("pick.here", { count: s.sticks_here }) : ""}</span>
        ${s.last_smoked ? html`<span>${t("pick.lastSmoked", { date: dateText(this.hass, s.last_smoked.slice(0, 10)) })}</span>` : nothing}
      </div>
      <div class="actions">
        <button class="link" @click=${open}>${t("pick.cigarPage")}</button>
        <button class="primary" @click=${() => navigate(this, { view: "review-form", holdingId: s.holding_id })}>${t("pick.smokeThis")}</button>
      </div>
    </div>`;
  }

  static styles = [
    shared,
    badgeStyles,
    css`
      .questions h3:first-child {
        margin-top: 0;
      }
      .questions .segmented button {
        min-height: 40px;
      }
      .check {
        display: flex;
        align-items: flex-start;
        gap: 10px;
        margin-top: 14px;
        cursor: pointer;
      }
      .check input {
        width: 20px;
        height: 20px;
        margin: 1px 0 0;
        flex: none;
      }
      .hint {
        display: block;
        font-size: 13px;
      }
      .results {
        scroll-margin-top: calc(var(--header-height, 56px) + 8px);
      }
      .results.busy {
        opacity: 0.6;
      }
      .heading {
        margin: 0 4px;
      }
      .heading h3 {
        margin-top: 4px;
      }
      .suggestion .top {
        display: flex;
        gap: 12px;
        align-items: flex-start;
        cursor: pointer;
      }
      .thumb {
        width: 56px;
        height: 56px;
        flex: none;
        pointer-events: none;
        border-radius: 8px;
        overflow: hidden;
      }
      .thumb.blank {
        background: var(--secondary-background-color);
      }
      .name {
        font-size: 17px;
        font-weight: 500;
      }
      .where {
        margin-top: 2px;
      }
      .why {
        margin: 12px 0 8px;
      }
      .why.like {
        margin-bottom: 0;
        font-weight: 500;
      }
      .why.like + .why {
        margin-top: 4px;
      }
      .drawing {
        margin-top: 10px;
        --vitola-drawing-width: 260px;
      }
      .facts {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 4px 14px;
      }
      .suggestion .actions {
        margin-top: 12px;
      }
      .suggestion .actions button {
        min-height: 44px;
      }
      .another {
        justify-content: center;
        margin-top: 0;
      }
      .another button {
        min-width: 50%;
        min-height: 44px;
      }
    `,
  ];
}
define("vitola-pick-view", VitolaPickView);
