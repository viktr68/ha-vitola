// Screen 4: smoke / review. Pick the stick (or a cigar not from the humidors), where and
// when, conditions fill in, thirds, score, photos. Saving takes the stick out of stock.

import { define } from "./define";
import { LitElement, html, css, nothing } from "lit";
import { readOnlyCard } from "./access";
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
  CONDITION_ORDER,
  conditionLabel,
  cigarName,
  conditionText,
  enumLabel,
  errorText,
  fromLocalInput,
  scoreFromScale,
  scoreToScale,
  t,
  toLocalInput,
} from "./format";
import "./drink-field";
import type { VitolaDrinkField } from "./drink-field";
import { goneCard } from "./gone";
import { back, navigate, type ReviewFormRoute } from "./nav";
import { gatheringApi, gatheringOf, gatheringTitle, isHidden, sharedConditions, type User } from "./gathering-api";
import { blankDraft, toPeople, type PersonDraft } from "./gathering-people";
import "./gathering-people";
import "./photos";
import { segmented } from "./segmented";
import { spotText } from "./spot";
import { shared } from "./styles";
import { blankThird, thirdFields, thirdStyles } from "./third-fields";

const SETTINGS = ["indoor", "outdoor", "covered_outdoor"] as const;
// Air quality a place at home can link a sensor for (SPEC §5).
const AIR_KEYS = ["pm25", "voc", "co2"] as const;
const CUTS = ["straight", "v_cut", "punch", "none"] as const;
const LIGHTS = ["torch", "soft_flame", "cedar", "matches"] as const;
const BURNS = ["even", "some_correction", "canoe", "tunnel"] as const;
const FIRMNESS = ["flaky", "medium", "firm"] as const;
const BUY_AGAIN = ["yes", "maybe", "no"] as const;
const ONE_TO_FIVE = [1, 2, 3, 4, 5] as const;
const DRAW = ["reviewForm.draw1", "reviewForm.draw2", "reviewForm.draw3", "reviewForm.draw4", "reviewForm.draw5"] as const;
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
    _fromLocation: { state: true },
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
  /** The place was suggested from the user's location (SPEC §5, "Where was I?"). */
  _fromLocation = false;
  /** The user picked the place themselves: no suggestion replaces it. */
  private _placePicked = false;
  private _whereAsked = 0;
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
    this.suggestPlace();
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

  // ----- where was I? (SPEC §5) -------------------------------------------------

  /** Suggest the place from the user's location at the start time, unless they picked one. */
  private async suggestPlace() {
    if (this.editing || this._v.gathering_id || this._placePicked || !this.index.settings.use_location || !this._started) return;
    const asked = ++this._whereAsked;
    try {
      const found = await api.where(this.hass, fromLocalInput(this._started));
      if (asked !== this._whereAsked || this._placePicked) return;
      const place = found.place_id ? this.index.places.get(found.place_id) : undefined;
      // No match leaves the place as it is, but it is no longer this time's location.
      if (!place) return void (this._fromLocation = false);
      const changed = place.id !== this._v.place_id;
      this._v = { ...this._v, place_id: place.id, setting: place.setting };
      this._fromLocation = true;
      if (changed) this.fetchConditions();
    } catch {
      // Only a suggestion: never an error in the form.
    }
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
    // A field for each air sensor the place links, so a value can be typed before anything is filled.
    const place = this._v.place_id ? this.index.places.get(this._v.place_id) : undefined;
    if (place?.is_home) for (const key of AIR_KEYS) if (place[`${key}_entity`]) keys.push(key);
    for (const key of CONDITION_ORDER) {
      if (this._v.conditions[key] && !keys.includes(key)) keys.push(key);
    }
    return keys;
  }

  private defaultUnit(key: string): string | null {
    const units = this.hass.config.unit_system;
    if (key === "temperature" || key === "dew_point") return units.temperature;
    if (key === "humidity" || key === "humidor_humidity_7d") return "%";
    if (key === "wind_speed" || key === "wind_gust") return units.wind_speed ?? null;
    if ((AIR_KEYS as readonly string[]).includes(key)) {
      // Typed by hand: the unit the place's sensor reports, so it matches the filled values.
      const place = this._v.place_id ? this.index.places.get(this._v.place_id) : undefined;
      const entity = place?.[`${key as (typeof AIR_KEYS)[number]}_entity`];
      const unit = entity ? this.hass.states[entity]?.attributes.unit_of_measurement : undefined;
      if (unit) return String(unit);
      if (key === "pm25") return "µg/m³";
      if (key === "co2") return "ppm";
    }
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
      return goneCard(this, t("reviewForm.goneTitle"), t("reviewForm.goneText"));
    }
    // Someone else's review, for a read-only viewer (SPEC §3a): theirs to change.
    const existing = this.editing ? this.index.reviews.get(this.route.id!) : undefined;
    if (existing && !this.index.canEditReview(existing, this.hass.user?.id)) return readOnlyCard();
    const v = this._v;
    const place = v.place_id ? this.index.places.get(v.place_id) : undefined;
    const settings = this.index.settings;
    const scale = Number(settings.score_scale);
    const live = this.editing ? this.index.reviews.get(this.route.id!)?.live : null;
    return html`
      ${this.renderStick()}
      ${live?.auto_closed && v.duration_min == null
        ? html`<div class="card note">${t("reviewForm.autoClosed", { hours: Math.round(this.index.data.session_limit_min / 60) })}</div>`
        : nothing}
      ${this.renderWith()}

      <div class="card">
        <h3>${t("reviewForm.whenWhere")}</h3>
        <div class="fields">
          <label class="field started">
            ${t("reviewForm.started")}
            <input
              type="datetime-local"
              .value=${this._started}
              @change=${(e: Event) => {
                this._started = (e.target as HTMLInputElement).value;
                this.fetchConditions();
                this.suggestPlace();
              }}
            />
          </label>
          <label class="field">
            ${t("reviewForm.minutes")}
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
            ${t("reviewForm.place")}
            <select
              @change=${(e: Event) => {
                const id = (e.target as HTMLSelectElement).value || null;
                if (id === "__new__") return navigate(this, { view: "place-form" });
                this._placePicked = true;
                this._fromLocation = false;
                this._v = { ...this._v, place_id: id, setting: id ? this.index.places.get(id)!.setting : this._v.setting };
                this.fetchConditions();
              }}
            >
              <option value="" ?selected=${!v.place_id}>${t("common.notSet")}</option>
              ${this.index.data.places.map((p) => html`<option value=${p.id} ?selected=${p.id === v.place_id}>${p.name}</option>`)}
              ${this.index.readOnly ? nothing : html`<option value="__new__">${t("reviewForm.newPlace")}</option>`}
            </select>
            ${this._fromLocation ? html`<span class="muted">${t("where.fromLocation")}</span>` : nothing}
          </label>
        </div>
        ${segmented(SETTINGS, v.setting as (typeof SETTINGS)[number] | null, (s) => {
          this.set("setting", s);
          this.fetchConditions();
        }, { label: (s) => enumLabel("setting", s) })}
        <div class="fields spaced">
          <label class="field wide">
            ${t("reviewForm.occasion")}
            <input .value=${v.occasion} placeholder=${t("reviewForm.occasionPlaceholder")} @input=${(e: InputEvent) => this.set("occasion", (e.target as HTMLInputElement).value)} />
          </label>
        </div>
      </div>

      <div class="card">
        <div class="row title-row">
          <h3 class="grow">${t("reviewForm.conditions")}</h3>
          ${this._fetching ? html`<span class="muted">${t("reviewForm.reading")}</span>` : html`<button class="link" @click=${() => {
            this._edited.clear();
            this.fetchConditions(0);
          }}>${t("reviewForm.fillFromHa")}</button>`}
        </div>
        <div class="fields">
          ${this.conditionKeys().map((key) => {
            const c = v.conditions[key];
            return html`<label class="field">
              ${conditionLabel(key)}${c?.unit && key !== "condition" ? html` (${c.unit})` : nothing}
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
        <h3>${t("reviewForm.byThird")}</h3>
        <div class="tabs" role="tablist">
          ${THIRDS.map(
            (third) => html`<button role="tab" aria-selected=${this._third === third ? "true" : "false"} @click=${() => (this._third = third)}>
              ${enumLabel("third", third)}${v.thirds[third].flavors.length ? html` <span class="chip">${v.thirds[third].flavors.length}</span>` : nothing}
            </button>`,
          )}
        </div>
        ${this.renderThird(this._third)}
      </div>

      <div class="card">
        <h3>${t("reviewForm.overall")}</h3>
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
        <div class="field-label">${t("reviewForm.wouldBuyAgain")}</div>
        ${segmented(BUY_AGAIN, v.would_buy_again as (typeof BUY_AGAIN)[number] | null, (x) => this.set("would_buy_again", x), { label: (x) => enumLabel("buyAgain", x) })}
        <label class="check">
          <input type="checkbox" .checked=${v.favorite} @change=${(e: Event) => this.set("favorite", (e.target as HTMLInputElement).checked)} />
          ${t("reviewForm.favorite")}
        </label>
        <div class="fields">
          ${this.text("aroma", t("reviewForm.aroma"))} ${this.text("retrohale", t("reviewForm.retrohale"))} ${this.text("finish", t("reviewForm.finish"))}
          <label class="field wide">
            ${t("reviewForm.summary")}
            <textarea .value=${v.summary} @input=${(e: InputEvent) => this.set("summary", (e.target as HTMLTextAreaElement).value)}></textarea>
          </label>
        </div>
      </div>

      <div class="card">
        <h3>${t("reviewForm.photos")}</h3>
        <vitola-photos
          .hass=${this.hass}
          .photoIds=${v.photo_ids}
          kind="smoke"
          editable
          @photos-changed=${(e: CustomEvent<string[]>) => this.set("photo_ids", e.detail)}
        ></vitola-photos>
      </div>

      <details class="card">
        <summary><h3>${t("reviewForm.pairing")}</h3></summary>
        <div class="fields">
          <vitola-drink-field
            class="wide"
            .hass=${this.hass}
            .index=${this.index}
            .value=${v.pairing_drink}
            .cigarId=${this.cigarId}
            @drink-changed=${(e: CustomEvent<string>) => this.set("pairing_drink", e.detail)}
          ></vitola-drink-field>
          <label class="field wide">
            ${t("reviewForm.pairingNotes")}
            <input .value=${v.pairing_notes} @input=${(e: InputEvent) => this.set("pairing_notes", (e.target as HTMLInputElement).value)} />
          </label>
        </div>
        <div class="field-label">${t("reviewForm.cut")}</div>
        ${segmented(CUTS, v.cut as (typeof CUTS)[number] | null, (x) => this.set("cut", x), { label: (c) => enumLabel("cut", c) })}
        <div class="field-label">${t("reviewForm.light")}</div>
        ${segmented(LIGHTS, v.light as (typeof LIGHTS)[number] | null, (x) => this.set("light", x), { label: (x) => enumLabel("light", x) })}
      </details>

      <details class="card">
        <summary><h3>${t("reviewForm.construction")}</h3></summary>
        <div class="field-label">${t("reviewForm.draw")}</div>
        ${segmented(ONE_TO_FIVE, v.draw as (typeof ONE_TO_FIVE)[number] | null, (x) => this.set("draw", x), { label: (n) => t(DRAW[n - 1]) })}
        <div class="field-label">${t("reviewForm.burn")}</div>
        ${segmented(BURNS, v.burn as (typeof BURNS)[number] | null, (x) => this.set("burn", x), { label: (x) => enumLabel("burn", x) })}
        <div class="field-label">${t("reviewForm.ash")}</div>
        ${segmented(FIRMNESS, v.ash_firmness as (typeof FIRMNESS)[number] | null, (x) => this.set("ash_firmness", x), { label: (x) => enumLabel("ashFirmness", x) })}
        <div class="fields spaced">
          ${this.text("ash_color", t("reviewForm.ashColor"), t("reviewForm.ashColorPlaceholder"))} ${this.text("ash_hold", t("reviewForm.ashHeld"), t("reviewForm.ashHeldPlaceholder"))}
          ${this.text("wrapper_condition", t("reviewForm.wrapper"), t("reviewForm.wrapperPlaceholder"))}
        </div>
      </details>

      ${this._error ? html`<div class="error-box">${this._error}</div>` : nothing}
      <div class="actions">
        ${this.editing ? html`<button class="danger" ?disabled=${this._busy} @click=${this.deleteReview}>${t("common.delete")}</button><span class="grow"></span>` : nothing}
        <button @click=${() => back(this)}>${t("common.cancel")}</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>${this.saveLabel()}</button>
      </div>
    `;
  }

  private saveLabel(): string {
    if (this.editing) return t("common.save");
    if (this._with) return t("reviewForm.saveEveryone");
    return this.holdingId ? t("reviewForm.saveTakeStock") : t("reviewForm.saveReview");
  }

  /** Joining a gathering, or turning this smoke into one with "Smoking with others". */
  private renderWith() {
    const joining = gatheringOf(this.index, this.route.gatheringId);
    if (joining) {
      return html`<div class="card"><span class="muted">${t("reviewForm.partOf", { title: gatheringTitle(this.hass, this.index, joining) })}</span></div>`;
    }
    // Starting a gathering gives sticks to guests: shared, so not for a read-only viewer (SPEC §3a).
    if (this.editing || this.index.readOnly) return nothing;
    if (!this._with) {
      return html`<button class="with" @click=${() => {
        this._with = true;
        if (!this._people.length) this._people = [blankDraft()];
      }}>${t("reviewForm.smokingWithOthers")}</button>`;
    }
    return html`<div class="card">
      <div class="row">
        <h3 class="grow">${t("reviewForm.with")}</h3>
        <button class="link" @click=${() => (this._with = false)}>${t("reviewForm.justMe")}</button>
      </div>
      <p class="muted hint">${t("reviewForm.withHint")}</p>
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
    const existing = this.editing ? this.index.reviews.get(this.route.id!) : undefined;
    if (existing && isHidden(existing)) {
      // A blind tasting: the number only; nothing that gives the cigar away (SPEC §4c).
      return html`<div class="card">
        <h2>${t("blind.hiddenName", { number: existing.blind!.number })}</h2>
        <span class="muted">${t("blind.formHint")}</span>
      </div>`;
    }
    if (this.editing || this.route.purchaseId || this.route.cigarId) {
      const cigar = this.index.cigars.get(this._v.cigar_id ?? "");
      return html`<div class="card">
        <h2>${cigarName(cigar)}</h2>
        ${this.route.purchaseId ? html`<span class="muted">${t("reviewForm.alreadyTaken")}</span>` : nothing}
        ${this.route.cigarId ? html`<span class="muted">${t("reviewForm.notFromYourHumidors")}</span>` : nothing}
        ${this.route.cigarId ? this.renderStartNow() : nothing}
      </div>`;
    }
    if (this.route.holdingId) {
      const holding = this.index.holdings.get(this.route.holdingId);
      if (!holding) return html`<div class="card error-box">${t("reviewForm.goneShort")}</div>`;
      return html`<div class="card">
        <h2>${cigarName(this.index.cigarOf(holding))}</h2>
        <span class="muted">${t("reviewForm.holdingNote", { where: this.holdingText(holding.id, false) })}</span>
        ${this.renderStartNow()}
      </div>`;
    }
    const holdings = [...this.index.data.holdings].sort((a, b) =>
      cigarName(this.index.cigarOf(a)).localeCompare(cigarName(this.index.cigarOf(b))),
    );
    const cigars = [...this.index.data.cigars].sort((a, b) => cigarName(a).localeCompare(cigarName(b)));
    return html`<div class="card">
      <h3>${t("reviewForm.whatSmoking")}</h3>
      <label class="field">
        <select
          @change=${(e: Event) => {
            this._source = (e.target as HTMLSelectElement).value;
            this.fetchConditions();
          }}
        >
          <option value="" ?selected=${!this._source} disabled>${t("reviewForm.pickCigar")}</option>
          ${holdings.length
            ? html`<optgroup label=${t("reviewForm.fromMyHumidors")}>
                ${holdings.map((h) => html`<option value=${"h:" + h.id} ?selected=${this._source === "h:" + h.id}>${this.holdingText(h.id, true)}</option>`)}
              </optgroup>`
            : nothing}
          <optgroup label=${t("reviewForm.notFromMyHumidors")}>
            ${cigars.map((c) => html`<option value=${"c:" + c.id} ?selected=${this._source === "c:" + c.id}>${cigarName(c)}</option>`)}
            <option value=${NEW} ?selected=${this._source === NEW}>${t("reviewForm.newCigar")}</option>
          </optgroup>
        </select>
      </label>
      ${this.holdingId ? html`<span class="muted">${t("reviewForm.oneStickOut")}</span>` : nothing}
      ${this._source.startsWith("c:") ? html`<span class="muted">${t("reviewForm.stockUnchanged")}</span>` : nothing}
      ${this._source === NEW
        ? html`<vitola-cigar-fields
            scan
            .hass=${this.hass}
            .settings=${this.index.settings}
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
        <span class="grow muted">${t("reviewForm.smokeGoing", { cigar: cigarName(this.index.cigars.get(going.cigar_id)) })}</span>
        <button @click=${() => navigate(this, { view: "smoke", id: going.id })}>${t("reviewForm.openIt")}</button>
      </div>`;
    }
    return html`<div class="row start-now">
      <span class="grow muted">${t("reviewForm.lightingNow")}</span>
      <button ?disabled=${this._busy} @click=${this.startNow}>${t("reviewForm.startSmoke")}</button>
    </div>
    ${this._startError ? html`<div class="error-box">${this._startError}</div>` : nothing}`;
  }

  private startNow = async () => {
    this._startError = "";
    if (!this.cigarId && this._source !== NEW) return void (this._startError = t("reviewForm.errPick"));
    if (this._source === NEW && !this._newCigar.brand?.trim()) return void (this._startError = t("reviewForm.errBrand"));
    this._busy = true;
    try {
      const holdingId = this.holdingId;
      const session = await api.smokeStart(this.hass, {
        ...(holdingId ? { holding_id: holdingId } : this._source === NEW ? { new_cigar: this._newCigar as Record<string, unknown> } : { cigar_id: this.cigarId }),
        place_id: this._v.place_id,
        setting: this._v.setting,
        pairing_drink: this._v.pairing_drink.trim(),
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
    if (!place) return html`<p class="muted">${t("reviewForm.noPlace")}</p>`;
    if (!place.is_home) {
      const outdoor = (this._v.setting ?? place.setting) !== "indoor";
      const fromWeb = Object.values(this._v.conditions).some((c) => c.source === "open-meteo");
      if (fromWeb) return html`<p class="muted">${t("reviewForm.weatherBefore")}<a href="https://open-meteo.com/" target="_blank" rel="noreferrer">Open-Meteo.com</a>${t("reviewForm.weatherAfter")}</p>`;
      if (!outdoor) return html`<p class="muted">${t("reviewForm.indoorsAway")}</p>`;
      if (!this.index.settings.online_weather) {
        return html`<p class="muted">${t("reviewForm.turnOnWeather")}</p>`;
      }
      if (place.latitude == null || place.longitude == null) {
        return html`<p class="muted">${t("reviewForm.addCoordinates", { place: place.name })}</p>`;
      }
      return this._fetched && !this._fetching
        ? html`<p class="muted">${t("reviewForm.noOpenMeteo")}</p>`
        : nothing;
    }
    const outdoor = this._v.setting && this._v.setting !== "indoor";
    const hints: string[] = [];
    if (!place.temperature_entity && !place.humidity_entity && !AIR_KEYS.some((k) => place[`${k}_entity`]) && !(outdoor && this.index.settings.weather_entity)) {
      hints.push(outdoor ? t("reviewForm.linkSensorsOutdoor", { place: place.name }) : t("reviewForm.linkSensors", { place: place.name }));
    }
    if (!this.index.data.recorder) hints.push(t("reviewForm.recorderOff"));
    return hints.length ? html`<p class="muted">${hints.join(" ")}</p>` : nothing;
  }

  private renderThird(name: ThirdName) {
    return thirdFields(this.index, this._v.thirds[name], (change) => this.setThird(name, change));
  }

  private text(key: "aroma" | "retrohale" | "finish" | "ash_color" | "ash_hold" | "wrapper_condition", title: string, placeholder = "") {
    return html`<label class="field">
      ${title}
      <input .value=${this._v[key]} placeholder=${placeholder} @input=${(e: InputEvent) => this.set(key, (e.target as HTMLInputElement).value)} />
    </label>`;
  }

  // ----- save ---------------------------------------------------------------------

  /** "What kind of drink is it?" is asked before a smoke with a new drink is saved (SPEC §13.3). */
  private async drinkSettled(): Promise<boolean> {
    return (await this.renderRoot.querySelector<VitolaDrinkField>("vitola-drink-field")?.settle()) ?? true;
  }

  private save = async () => {
    this._error = "";
    const scale = Number(this.index.settings.score_scale);
    if (this._score != null && (this._score < 0 || this._score > scale)) {
      return void (this._error = t("reviewForm.errScore", { scale }));
    }
    if (!this.editing && !this.cigarId && this._source !== NEW) return void (this._error = t("reviewForm.errPick"));
    if (this._source === NEW && !this._newCigar.brand?.trim()) return void (this._error = t("reviewForm.errBrand"));
    if (!this._started) return void (this._error = t("reviewForm.errWhen"));
    if (!(await this.drinkSettled())) return;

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
    if (error) throw new Error(error);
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
    if (!this.route.id || !confirm(t("reviewForm.confirmDelete"))) return;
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
