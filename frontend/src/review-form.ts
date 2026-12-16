// Screen 4: smoke / review. Pick the stick (or a cigar not from the humidors), where and
// when, conditions fill in, thirds, score, photos. Saving takes the stick out of stock.

import { define } from "./define";
import { LitElement, html, css, nothing } from "lit";
import {
  api,
  THIRDS,
  type Condition,
  type Hass,
  type Index,
  type Review,
  type Third,
  type ThirdName,
} from "./api";
import type { CigarValues } from "./cigar-fields";
import "./cigar-fields";
import {
  CONDITION_LABELS,
  cigarName,
  conditionText,
  errorText,
  fromLocalInput,
  label,
  scoreFromScale,
  scoreToScale,
  toLocalInput,
} from "./format";
import { goneCard } from "./gone";
import { back, navigate, type ReviewFormRoute } from "./nav";
import { gatheringApi, gatheringOf, gatheringTitle, sharedConditions, type User } from "./gathering-api";
import { blankDraft, toPeople, type PersonDraft } from "./gathering-people";
import "./gathering-people";
import "./photos";
import { segmented } from "./segmented";
import { spotText } from "./spot";
import { shared } from "./styles";
import { blankThird, thirdFields, thirdStyles } from "./third-fields";

const SETTINGS = ["indoor", "outdoor", "covered_outdoor"] as const;
const CUTS = ["straight", "v_cut", "punch", "none"] as const;
const LIGHTS = ["torch", "soft_flame", "cedar", "matches"] as const;
const BURNS = ["even", "some_correction", "canoe", "tunnel"] as const;
const FIRMNESS = ["flaky", "medium", "firm"] as const;
const BUY_AGAIN = ["yes", "maybe", "no"] as const;
const ONE_TO_FIVE = [1, 2, 3, 4, 5] as const;
const DRAW = ["Tight", "Firm", "Right", "Easy", "Loose"];
const DRINKS = ["Coffee", "Espresso", "Whisky", "Bourbon", "Rum", "Cognac", "Port", "Beer", "Wine", "Tea", "Water", "Soda"];
const NEW = "new";

type Values = Omit<Review, "id" | "created_at" | "updated_at" | "created_by" | "smoked_by" | "started_at" | "live">;

const blank = (): Values => ({
  cigar_id: "",
  purchase_id: null,
  humidor_id: null,
  duration_min: null,
  place_id: null,
  setting: null,
  occasion: "",
  pairing_drink: "",
  pairing_notes: "",
  cut: null,
  light: null,
  draw: null,
  burn: null,
  ash_color: "",
  ash_firmness: null,
  ash_hold: "",
  wrapper_condition: "",
  thirds: { first: blankThird(), second: blankThird(), final: blankThird() },
  aroma: "",
  retrohale: "",
  finish: "",
  score: null,
  would_buy_again: null,
  favorite: false,
  summary: "",
  conditions: {},
  photo_ids: [],
  tags: [],
  gathering_id: null,
});

export class VitolaReviewForm extends LitElement {
  static properties = {
    hass: { attribute: false },
    index: { attribute: false },
    route: { attribute: false },
    _v: { state: true },
    _source: { state: true },
    _newCigar: { state: true },
    _started: { state: true },
    _score: { state: true },
    _third: { state: true },
    _fetching: { state: true },
    _error: { state: true },
    _busy: { state: true },
    _startError: { state: true },
    _with: { state: true },
    _people: { state: true },
    _users: { state: true },
  };
  hass!: Hass;
  index!: Index;
  route!: ReviewFormRoute;
  _v!: Values;
  /** For a new review with no fixed stick: "h:<holding>", "c:<cigar>", NEW or "". */
  _source = "";
  _newCigar: CigarValues = {};
  _started = "";
  /** The score on the user's scale, as typed. */
  _score: number | null = null;
  _third: ThirdName = "first";
  _fetching = false;
  _error = "";
  _busy = false;
  _startError = "";
  /** "Smoking with others" is on: the form logs a gathering (SPEC §4c). */
  _with = false;
  _people: PersonDraft[] = [];
  _users: User[] = [];

  /** Conditions were filled from HA at least once (else the server fills them on save). */
  private _fetched = false;
  /** The stored score and how it was shown, so an untouched score is saved unchanged
   * (93 shows as 4.7 stars; converting 4.7 back would save 94). */
  private _stored: { score: number | null; shown: number | null } = { score: null, shown: null };
  /** Conditions the user typed; a refill leaves them alone. */
  private _edited = new Set<string>();
  private _fetchTimer?: number;

  connectedCallback() {
    super.connectedCallback();
    if (this._v) return;
    const existing = this.route.id ? this.index.reviews.get(this.route.id) : undefined;
    if (existing) {
      const { id, created_at, updated_at, created_by, smoked_by, started_at, live, ...rest } = existing;
      this._v = structuredClone({ ...blank(), ...rest });
      this._started = toLocalInput(started_at);
      this._score = scoreToScale(this.index.settings, existing.score);
      this._stored = { score: existing.score, shown: this._score };
      // Values filled from HA refill when the time, place or duration changes; typed ones stay.
      this._edited = new Set(Object.entries(existing.conditions).filter(([, c]) => !c.source || c.source === "manual").map(([k]) => k));
      this._fetched = true;
      return;
    }
    this._v = blank();
    this._started = toLocalInput(null);
    gatheringApi.users(this.hass).then((u) => (this._users = u)).catch(() => undefined);
    const gathering = gatheringOf(this.index, this.route.gatheringId);
    if (gathering) {
      // Joining: place, time, setting and conditions come from the gathering; the server
      // adds this stick's humidor reading when nothing here is changed.
      this._v = { ...this._v, gathering_id: gathering.id, place_id: gathering.place_id, setting: gathering.setting, conditions: sharedConditions(gathering.conditions) };
      this._started = toLocalInput(gathering.started_at);
      if (!this.index.data.holdings.length) this._source = this.index.data.cigars.length ? "" : NEW;
      return;
    }
    // Where the last smoke was is the best guess for this one.
    const last = this.index.reviewsOf()[0];
    const place = (last?.place_id && this.index.places.get(last.place_id)) || this.index.data.places[0];
    if (place) this._v = { ...this._v, place_id: place.id, setting: place.setting };
    if (this.route.purchaseId) {
      const purchase = this.index.purchases.get(this.route.purchaseId);
      if (purchase) {
        this._v = { ...this._v, cigar_id: purchase.cigar_id, purchase_id: purchase.id, humidor_id: this.route.humidorId ?? null };
      }
    } else if (this.route.cigarId) {
      this._v = { ...this._v, cigar_id: this.route.cigarId };
    } else if (!this.route.holdingId && !this.index.data.holdings.length) {
      this._source = this.index.data.cigars.length ? "" : NEW;
    }
    this.fetchConditions();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    window.clearTimeout(this._fetchTimer);
  }

  private get editing(): boolean {
    return Boolean(this.route.id);
  }

  private get holdingId(): string | undefined {
    if (this.route.holdingId) return this.route.holdingId;
    return this._source.startsWith("h:") ? this._source.slice(2) : undefined;
  }

  private get cigarId(): string | undefined {
    const holding = this.holdingId ? this.index.holdings.get(this.holdingId) : undefined;
    if (holding) return this.index.purchases.get(holding.purchase_id)?.cigar_id;
    if (this._source.startsWith("c:")) return this._source.slice(2);
    return this._v.cigar_id || undefined;
  }

  private set<K extends keyof Values>(key: K, value: Values[K]) {
    this._v = { ...this._v, [key]: value };
  }

  private setThird(name: ThirdName, change: Partial<Third>) {
    this._v = { ...this._v, thirds: { ...this._v.thirds, [name]: { ...this._v.thirds[name], ...change } } };
  }

  // ----- conditions ---------------------------------------------------------

  /** Refill conditions shortly after where / when / which stick changes. */
  private fetchConditions(delay = 300) {
    window.clearTimeout(this._fetchTimer);
    this._fetchTimer = window.setTimeout(() => this.doFetch(), delay);
  }

  private async doFetch() {
    if (!this._started) return;
    this._fetching = true;
    try {
      const found = await api.conditions(this.hass, {
        place_id: this._v.place_id,
        started_at: fromLocalInput(this._started),
        holding_id: this.holdingId ?? null,
        humidor_id: this._v.humidor_id,
        setting: this._v.setting,
        duration_min: this._v.duration_min,
      });
      const next: Record<string, Condition> = {};
      // Editing a saved review never loses a value the refill can't find again (history may be gone).
      for (const [key, c] of Object.entries(this._v.conditions)) if (this._edited.has(key) || (this.editing && !(key in found))) next[key] = c;
      for (const [key, c] of Object.entries(found)) if (!this._edited.has(key)) next[key] = c;
      this.set("conditions", next);
      this._fetched = true;
    } catch (err) {
      this._error = errorText(err);
    } finally {
      this._fetching = false;
    }
  }

  private conditionKeys(): string[] {
    const outdoor = this._v.setting && this._v.setting !== "indoor";
    const keys = ["temperature", "humidity", ...(outdoor ? ["wind_speed", "condition"] : [])];
    for (const key of Object.keys(CONDITION_LABELS)) {
      if (this._v.conditions[key] && !keys.includes(key)) keys.push(key);
    }
    return keys;
  }

  private defaultUnit(key: string): string | null {
    const units = this.hass.config.unit_system;
    if (key === "temperature" || key === "dew_point") return units.temperature;
    if (key === "humidity" || key === "humidor_humidity_7d") return "%";
    if (key === "wind_speed" || key === "wind_gust") return units.wind_speed ?? null;
    if (key === "pm25") return "µg/m³";
    return null;
  }

  private editCondition(key: string, raw: string) {
    const conditions = { ...this._v.conditions };
    this._edited.add(key);
    if (raw.trim() === "") {
      delete conditions[key];
    } else {
      const value = key === "condition" ? raw : Number(raw);
      if (key !== "condition" && Number.isNaN(value)) return;
      conditions[key] = { value, unit: conditions[key]?.unit ?? this.defaultUnit(key), source: "manual" };
    }
    this.set("conditions", conditions);
  }

  // ----- render ---------------------------------------------------------------

  render() {
    // A stale link (an old tag or bookmark) to sticks that are gone: say so instead of a form (SPEC §9f).
    if (this.route.holdingId && !this._busy && !this.index.holdings.has(this.route.holdingId)) {
      return goneCard(this, "Those sticks are gone", "They were smoked, given away or moved since this link was made. Pick a cigar from your humidors.");
    }
    const v = this._v;
    const place = v.place_id ? this.index.places.get(v.place_id) : undefined;
    const settings = this.index.settings;
    const scale = Number(settings.score_scale);
    const live = this.editing ? this.index.reviews.get(this.route.id!)?.live : null;
    return html`
      ${this.renderStick()}
      ${live?.auto_closed && v.duration_min == null
        ? html`<div class="card note">This smoke was still going after ${Math.round(this.index.data.session_limit_min / 60)} hours, so Vitola closed it. Fill in how many minutes it lasted.</div>`
        : nothing}
      ${this.renderWith()}

      <div class="card">
        <h3>When and where</h3>
        <div class="fields">
          <label class="field started">
            Started
            <input
              type="datetime-local"
              .value=${this._started}
              @change=${(e: Event) => {
                this._started = (e.target as HTMLInputElement).value;
                this.fetchConditions();
              }}
            />
          </label>
          <label class="field">
            Minutes
            <input
              type="number"
              inputmode="numeric"
              min="0"
              placeholder="75"
              .value=${v.duration_min == null ? "" : String(v.duration_min)}
              @input=${(e: InputEvent) => {
                const raw = (e.target as HTMLInputElement).value;
                this.set("duration_min", raw === "" ? null : parseInt(raw, 10));
                // Over the whole smoke now (SPEC §5).
                this.fetchConditions(600);
              }}
            />
          </label>
          <label class="field wide">
            Place
            <select
              @change=${(e: Event) => {
                const id = (e.target as HTMLSelectElement).value || null;
                if (id === "__new__") return navigate(this, { view: "place-form" });
                this._v = { ...this._v, place_id: id, setting: id ? this.index.places.get(id)!.setting : this._v.setting };
                this.fetchConditions();
              }}
            >
              <option value="" ?selected=${!v.place_id}>Not set</option>
              ${this.index.data.places.map((p) => html`<option value=${p.id} ?selected=${p.id === v.place_id}>${p.name}</option>`)}
              <option value="__new__">New place…</option>
            </select>
          </label>
        </div>
        ${segmented(SETTINGS, v.setting as (typeof SETTINGS)[number] | null, (s) => {
          this.set("setting", s);
          this.fetchConditions();
        })}
        <div class="fields spaced">
          <label class="field wide">
            Occasion
            <input .value=${v.occasion} placeholder="After dinner" @input=${(e: InputEvent) => this.set("occasion", (e.target as HTMLInputElement).value)} />
          </label>
        </div>
      </div>

      <div class="card">
        <div class="row">
          <h3 class="grow">Conditions</h3>
          ${this._fetching ? html`<span class="muted">Reading…</span>` : html`<button class="link" @click=${() => {
            this._edited.clear();
            this.fetchConditions(0);
          }}>Fill from Home Assistant</button>`}
        </div>
        <div class="fields">
          ${this.conditionKeys().map((key) => {
            const c = v.conditions[key];
            return html`<label class="field">
              ${CONDITION_LABELS[key]}${c?.unit && key !== "condition" ? html` (${c.unit})` : nothing}
              <input
                type=${key === "condition" ? "text" : "number"}
                inputmode=${key === "condition" ? "text" : "decimal"}
                step="any"
                .value=${c?.value == null ? "" : String(c.value)}
                @change=${(e: Event) => this.editCondition(key, (e.target as HTMLInputElement).value)}
              />
              ${c?.source && c.source !== "manual"
                ? html`<span class="source">${key === "humidor_humidity_7d" ? conditionText(key, c) + " · " : c.min != null && c.max != null && c.min !== c.max ? `${c.min}–${c.max} · ` : ""}${c.source === "open-meteo" ? "Open-Meteo" : (this.hass.states[c.source]?.attributes.friendly_name ?? c.source)}</span>`
                : nothing}
            </label>`;
          })}
        </div>
        ${this.conditionsNote(place)}
      </div>

      <div class="card">
        <h3>By third</h3>
        <div class="tabs" role="tablist">
          ${THIRDS.map(
            (t) => html`<button role="tab" aria-selected=${this._third === t ? "true" : "false"} @click=${() => (this._third = t)}>
              ${label(t)}${v.thirds[t].flavors.length ? html` <span class="chip">${v.thirds[t].flavors.length}</span>` : nothing}
            </button>`,
          )}
        </div>
        ${this.renderThird(this._third)}
      </div>

      <div class="card">
        <h3>Overall</h3>
        <div class="score-row">
          <input
            type="range"
            min="0"
            max=${scale}
            step=${scale === 100 ? 1 : 0.5}
            .value=${String(this._score ?? (scale * 0.8))}
            class=${this._score == null ? "unset" : ""}
            @input=${(e: InputEvent) => (this._score = Number((e.target as HTMLInputElement).value))}
          />
          <input
            class="score-box"
            type="number"
            inputmode="decimal"
            min="0"
            max=${scale}
            step=${scale === 100 ? 1 : 0.5}
            placeholder="–"
            .value=${this._score == null ? "" : String(this._score)}
            @input=${(e: InputEvent) => {
              const raw = (e.target as HTMLInputElement).value;
              this._score = raw === "" ? null : Number(raw);
            }}
          />
          <span class="muted">/ ${scale}</span>
        </div>
        <div class="field-label">Would buy again</div>
        ${segmented(BUY_AGAIN, v.would_buy_again as (typeof BUY_AGAIN)[number] | null, (x) => this.set("would_buy_again", x))}
        <label class="check">
          <input type="checkbox" .checked=${v.favorite} @change=${(e: Event) => this.set("favorite", (e.target as HTMLInputElement).checked)} />
          Favorite
        </label>
        <div class="fields">
          ${this.text("aroma", "Aroma")} ${this.text("retrohale", "Retrohale")} ${this.text("finish", "Finish")}
          <label class="field wide">
            Summary
            <textarea .value=${v.summary} @input=${(e: InputEvent) => this.set("summary", (e.target as HTMLTextAreaElement).value)}></textarea>
          </label>
        </div>
      </div>

      <div class="card">
        <h3>Photos</h3>
        <vitola-photos
          .hass=${this.hass}
          .photoIds=${v.photo_ids}
          kind="smoke"
          editable
          @photos-changed=${(e: CustomEvent<string[]>) => this.set("photo_ids", e.detail)}
        ></vitola-photos>
      </div>

      <details class="card">
        <summary><h3>Pairing and prep</h3></summary>
        <div class="fields">
          <label class="field">
            Drink
            <input list="drinks" .value=${v.pairing_drink} @input=${(e: InputEvent) => this.set("pairing_drink", (e.target as HTMLInputElement).value)} />
            <datalist id="drinks">${DRINKS.map((d) => html`<option value=${d}></option>`)}</datalist>
          </label>
          ${this.text("pairing_notes", "Pairing notes")}
        </div>
        <div class="field-label">Cut</div>
        ${segmented(CUTS, v.cut as (typeof CUTS)[number] | null, (x) => this.set("cut", x), { label: (c) => (c === "v_cut" ? "V-cut" : label(c)) })}
        <div class="field-label">Light</div>
        ${segmented(LIGHTS, v.light as (typeof LIGHTS)[number] | null, (x) => this.set("light", x))}
      </details>

      <details class="card">
        <summary><h3>Construction</h3></summary>
        <div class="field-label">Draw</div>
        ${segmented(ONE_TO_FIVE, v.draw as (typeof ONE_TO_FIVE)[number] | null, (x) => this.set("draw", x), { label: (n) => DRAW[n - 1] })}
        <div class="field-label">Burn</div>
        ${segmented(BURNS, v.burn as (typeof BURNS)[number] | null, (x) => this.set("burn", x))}
        <div class="field-label">Ash</div>
        ${segmented(FIRMNESS, v.ash_firmness as (typeof FIRMNESS)[number] | null, (x) => this.set("ash_firmness", x))}
        <div class="fields spaced">
          ${this.text("ash_color", "Ash color", "Light grey")} ${this.text("ash_hold", "Ash held", "1 inch")}
          ${this.text("wrapper_condition", "Wrapper", "Oily, no cracks")}
        </div>
      </details>

      ${this._error ? html`<div class="error-box">${this._error}</div>` : nothing}
      <div class="actions">
        ${this.editing ? html`<button class="danger" ?disabled=${this._busy} @click=${this.deleteReview}>Delete</button><span class="grow"></span>` : nothing}
        <button @click=${() => back(this)}>Cancel</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>${this.saveLabel()}</button>
      </div>
    `;
  }

  private saveLabel(): string {
    if (this.editing) return "Save";
    if (this._with) return "Save for everyone";
    return this.holdingId ? "Save and take from stock" : "Save review";
  }

  /** Joining a gathering, or turning this smoke into one with "Smoking with others". */
  private renderWith() {
    const joining = gatheringOf(this.index, this.route.gatheringId);
    if (joining) {
      return html`<div class="card"><span class="muted">Part of ${gatheringTitle(this.hass, this.index, joining)}: place, time and conditions are filled from it.</span></div>`;
    }
    if (this.editing) return nothing;
    if (!this._with) {
      return html`<button class="with" @click=${() => {
        this._with = true;
        if (!this._people.length) this._people = [blankDraft()];
      }}>Smoking with others…</button>`;
    }
    return html`<div class="card">
      <div class="row">
        <h3 class="grow">With</h3>
        <button class="link" @click=${() => (this._with = false)}>Just me</button>
      </div>
      <p class="muted hint">Place, time and conditions below are entered once for everyone. Household members add their own scores; for a guest you can jot theirs.</p>
      <vitola-gathering-people
        .hass=${this.hass}
        .index=${this.index}
        .users=${this._users}
        .me=${this.hass.user?.id}
        .lines=${this._people}
        .taken=${this.holdingId ? [this.holdingId] : []}
        @lines-changed=${(e: CustomEvent<PersonDraft[]>) => (this._people = e.detail)}
      ></vitola-gathering-people>
    </div>`;
  }

  private renderStick() {
    if (this.editing || this.route.purchaseId || this.route.cigarId) {
      const cigar = this.index.cigars.get(this._v.cigar_id);
      return html`<div class="card">
        <h2>${cigarName(cigar)}</h2>
        ${this.route.purchaseId ? html`<span class="muted">Already taken out of stock.</span>` : nothing}
        ${this.route.cigarId ? html`<span class="muted">Not from your humidors; stock is not changed.</span>` : nothing}
        ${this.route.cigarId ? this.renderStartNow() : nothing}
      </div>`;
    }
    if (this.route.holdingId) {
      const holding = this.index.holdings.get(this.route.holdingId);
      if (!holding) return html`<div class="card error-box">Those sticks are gone. Go back and pick another.</div>`;
      return html`<div class="card">
        <h2>${cigarName(this.index.cigarOf(holding))}</h2>
        <span class="muted">${this.holdingText(holding.id, false)} · one stick comes out of stock when you save.</span>
        ${this.renderStartNow()}
      </div>`;
    }
    const holdings = [...this.index.data.holdings].sort((a, b) =>
      cigarName(this.index.cigarOf(a)).localeCompare(cigarName(this.index.cigarOf(b))),
    );
    const cigars = [...this.index.data.cigars].sort((a, b) => cigarName(a).localeCompare(cigarName(b)));
    return html`<div class="card">
      <h3>What are you smoking?</h3>
      <label class="field">
        <select
          @change=${(e: Event) => {
            this._source = (e.target as HTMLSelectElement).value;
            this.fetchConditions();
          }}
        >
          <option value="" ?selected=${!this._source} disabled>Pick a cigar</option>
          ${holdings.length
            ? html`<optgroup label="From my humidors">
                ${holdings.map((h) => html`<option value=${"h:" + h.id} ?selected=${this._source === "h:" + h.id}>${this.holdingText(h.id, true)}</option>`)}
              </optgroup>`
            : nothing}
          <optgroup label="Not from my humidors">
            ${cigars.map((c) => html`<option value=${"c:" + c.id} ?selected=${this._source === "c:" + c.id}>${cigarName(c)}</option>`)}
            <option value=${NEW} ?selected=${this._source === NEW}>New cigar…</option>
          </optgroup>
        </select>
      </label>
      ${this.holdingId ? html`<span class="muted">One stick comes out of stock when you save.</span>` : nothing}
      ${this._source.startsWith("c:") ? html`<span class="muted">Stock is not changed.</span>` : nothing}
      ${this._source === NEW
        ? html`<vitola-cigar-fields
            scan
            .hass=${this.hass}
            .values=${this._newCigar}
            @use-cigar=${(e: CustomEvent<string>) => {
              this._source = "c:" + e.detail;
              this.fetchConditions();
            }}
            @change=${(e: Event) => (this._newCigar = (e.target as any).values)}
          ></vitola-cigar-fields>`
        : nothing}
      ${this.cigarId || this._source === NEW ? this.renderStartNow() : nothing}
    </div>`;
  }

  /** Smoking it right now: a live session instead of typing it all afterwards (SPEC §9d). */
  private renderStartNow() {
    // A gathering is logged afterwards for everyone; a live smoke would leave it behind.
    if (this.route.gatheringId || this._with) return nothing;
    const going = this.index.sessionsFor(this.hass.user?.id).find((s) => s.smoked_by === this.hass.user?.id);
    if (going) {
      return html`<div class="row start-now">
        <span class="grow muted">You have a smoke going: ${cigarName(this.index.cigars.get(going.cigar_id))}.</span>
        <button @click=${() => navigate(this, { view: "smoke", id: going.id })}>Open it</button>
      </div>`;
    }
    return html`<div class="row start-now">
      <span class="grow muted">Lighting it now?</span>
      <button ?disabled=${this._busy} @click=${this.startNow}>Start smoke</button>
    </div>
    ${this._startError ? html`<div class="error-box">${this._startError}</div>` : nothing}`;
  }

  private startNow = async () => {
    this._startError = "";
    if (!this.cigarId && this._source !== NEW) return void (this._startError = "Pick what you're smoking.");
    if (this._source === NEW && !this._newCigar.brand?.trim()) return void (this._startError = "The new cigar needs a brand.");
    this._busy = true;
    try {
      const holdingId = this.holdingId;
      const session = await api.smokeStart(this.hass, {
        ...(holdingId ? { holding_id: holdingId } : this._source === NEW ? { new_cigar: this._newCigar as Record<string, unknown> } : { cigar_id: this.cigarId }),
        place_id: this._v.place_id,
        setting: this._v.setting,
      });
      navigate(this, { view: "smoke", id: session.id }, true);
    } catch (err) {
      this._startError = errorText(err);
    } finally {
      this._busy = false;
    }
  };

  private holdingText(holdingId: string, withCigar: boolean): string {
    const h = this.index.holdings.get(holdingId)!;
    const humidor = this.index.humidors.get(h.humidor_id);
    const where = [humidor?.name, spotText(h.shelf, h.compartment)].filter(Boolean).join(" · ");
    return withCigar ? `${cigarName(this.index.cigarOf(h))} — ${where} (${h.quantity})` : where;
  }

  private conditionsNote(place: ReturnType<Index["places"]["get"]>) {
    if (!place) return html`<p class="muted">Pick a place to fill these from Home Assistant.</p>`;
    if (!place.is_home) {
      const outdoor = (this._v.setting ?? place.setting) !== "indoor";
      const fromWeb = Object.values(this._v.conditions).some((c) => c.source === "open-meteo");
      if (fromWeb) return html`<p class="muted">Weather data by <a href="https://open-meteo.com/" target="_blank" rel="noreferrer">Open-Meteo.com</a> (CC BY 4.0).</p>`;
      if (!outdoor) return html`<p class="muted">Indoors away from home nothing is filled in; type what you know.</p>`;
      if (!this.index.settings.online_weather) {
        return html`<p class="muted">Turn on "Weather away from home" in Vitola's settings to fill this in from Open-Meteo, or type what you know.</p>`;
      }
      if (place.latitude == null || place.longitude == null) {
        return html`<p class="muted">Add coordinates to ${place.name} to fill in the weather, or type what you know.</p>`;
      }
      return this._fetched && !this._fetching
        ? html`<p class="muted">Open-Meteo had no weather for that time; type what you know.</p>`
        : nothing;
    }
    const outdoor = this._v.setting && this._v.setting !== "indoor";
    const hints = [];
    if (!place.temperature_entity && !place.humidity_entity && !(outdoor && this.index.settings.weather_entity)) {
      hints.push(html`Link sensors to ${place.name}${outdoor ? html`, or pick a weather entity in settings,` : nothing} to fill these in.`);
    }
    if (!this.index.data.recorder) hints.push(html` The recorder is off, so only a smoke happening now can be filled.`);
    return hints.length ? html`<p class="muted">${hints}</p>` : nothing;
  }

  private renderThird(name: ThirdName) {
    return thirdFields(this.index, this._v.thirds[name], (change) => this.setThird(name, change));
  }

  private text(key: "aroma" | "retrohale" | "finish" | "pairing_notes" | "ash_color" | "ash_hold" | "wrapper_condition", title: string, placeholder = "") {
    return html`<label class="field">
      ${title}
      <input .value=${this._v[key]} placeholder=${placeholder} @input=${(e: InputEvent) => this.set(key, (e.target as HTMLInputElement).value)} />
    </label>`;
  }

  // ----- save ---------------------------------------------------------------------

  private save = async () => {
    this._error = "";
    const scale = Number(this.index.settings.score_scale);
    if (this._score != null && (this._score < 0 || this._score > scale)) {
      return void (this._error = `The score goes from 0 to ${scale}.`);
    }
    if (!this.editing && !this.cigarId && this._source !== NEW) return void (this._error = "Pick what you're smoking.");
    if (this._source === NEW && !this._newCigar.brand?.trim()) return void (this._error = "The new cigar needs a brand.");
    if (!this._started) return void (this._error = "When did you light it?");

    const { cigar_id, purchase_id, humidor_id, ...rest } = this._v;
    const values: Record<string, unknown> = {
      ...rest,
      started_at: fromLocalInput(this._started),
      score:
        this.editing && this._score === this._stored.shown
          ? this._stored.score
          : scoreFromScale(this.index.settings, this._score),
    };
    this._busy = true;
    try {
      let saved: Review;
      if (this.editing) {
        saved = await api.update<Review>(this.hass, "review", this.route.id!, values);
      } else {
        const holdingId = this.holdingId;
        if (!holdingId && this._source !== NEW) {
          Object.assign(values, { cigar_id: this.cigarId, purchase_id, humidor_id });
        }
        if (this._with) return void (await this.saveGathering(values));
        if (this.route.gatheringId && !this._edited.size && !this._fetched) values.conditions = {};
        saved = await api.logReview(this.hass, values, {
          holding_id: holdingId,
          new_cigar: this._source === NEW ? (this._newCigar as Record<string, unknown>) : undefined,
          fill_conditions: !this._fetched,
        });
      }
      // Replace the form in history so Back from the review skips it.
      navigate(this, { view: "review", id: saved.id }, true);
    } catch (err) {
      this._error = errorText(err);
    } finally {
      this._busy = false;
    }
  };

  /** My review plus everyone else's sticks, as one gathering (SPEC §4c). */
  private async saveGathering(values: Record<string, unknown>) {
    const { people, error } = toPeople(this._people, Number(this.index.settings.score_scale));
    if (error) throw new Error(error.charAt(0).toUpperCase() + error.slice(1));
    const { started_at, place_id, setting, conditions, occasion, ...review } = values;
    const shared = this._fetched ? sharedConditions(conditions as Record<string, Condition>) : {};
    const gathering = await gatheringApi.log(
      this.hass,
      { started_at, place_id, setting, title: occasion, conditions: shared },
      {
        review: { ...review, occasion, ...(this._fetched ? { conditions } : {}) },
        holding_id: this.holdingId,
        new_cigar: this._source === NEW ? (this._newCigar as Record<string, unknown>) : undefined,
      },
      people,
      !this._fetched,
    );
    navigate(this, { view: "gathering", id: gathering.id }, true);
  }

  private deleteReview = async () => {
    if (!this.route.id || !confirm("Delete this review and its photos? The stick stays smoked.")) return;
    this._busy = true;
    try {
      await api.remove(this.hass, "review", this.route.id);
      navigate(this, { view: "journal" }, true);
    } catch (err) {
      this._error = errorText(err);
    } finally {
      this._busy = false;
    }
  };

  static styles = [
    shared,
    thirdStyles,
    css`
      h3 {
        margin-top: 0;
      }
      .started {
        grid-column: span 2;
      }
      .start-now {
        margin-top: 12px;
        padding-top: 12px;
        border-top: 1px solid var(--divider-color);
      }
      .note {
        border-color: var(--warning-color, #ffa600);
      }
      @media (max-width: 450px) {
        .started {
          grid-column: 1 / -1;
        }
      }
      .source {
        font-size: 12px;
        color: var(--secondary-text-color);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .score-row {
        display: flex;
        align-items: center;
        gap: 12px;
      }
      .score-row input[type="range"] {
        flex: 1;
        padding: 0;
        border: none;
        background: none;
        accent-color: var(--primary-color);
      }
      .score-row input.unset {
        opacity: 0.4;
      }
      .score-box {
        width: 80px;
        font-size: 22px;
        text-align: center;
      }
      .check {
        display: flex;
        align-items: center;
        gap: 8px;
        margin: 14px 0 12px;
      }
      .check input {
        width: 20px;
        height: 20px;
      }
      details summary {
        list-style: none;
        cursor: pointer;
      }
      details summary::-webkit-details-marker {
        display: none;
      }
      details summary h3::after {
        content: " ▸";
      }
      details[open] summary h3::after {
        content: " ▾";
      }
      details:not([open]) summary h3 {
        margin-bottom: 0;
      }
      .actions .grow {
        flex: 1;
      }
      button.with {
        width: 100%;
        margin-bottom: 12px;
      }
    `,
  ];
}
define("vitola-review-form", VitolaReviewForm);
