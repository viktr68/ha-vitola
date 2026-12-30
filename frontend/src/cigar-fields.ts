// The cigar's own fields, shared by "new cigar" in Add purchase and the cigar edit form.

import { define } from "./define";
import { LitElement, html, css, nothing } from "lit";
import type { BandScanResult, Cigar, Hass, PublishedRating, Settings } from "./api";
import { goalField, goalValues, windowField, windowInput, windowValues } from "./aging";
import "./band-scan";
import "./cigar-drawing";
import { enumLabel, lengthFromInput, lengthInput, t, usesInches } from "./format";
import "./photos";
import { shared } from "./styles";

export const SHAPES = [
  "cigarillo", "robusto", "toro", "corona", "petit_corona", "corona_gorda", "churchill", "double_corona",
  "lancero", "lonsdale", "panatela", "gordo", "rothschild", "belicoso", "torpedo", "pyramid", "perfecto",
  "salomon", "figurado", "culebra", "cheroot", "other",
];
/** Unset is a plain cap. */
export const CAPS = ["triple_cap", "pigtail", "flag", "sweet_tip"];
export const STRENGTHS = ["mild", "mild_medium", "medium", "medium_full", "full"];

/** Sources the published-rating field suggests; any text goes (SPEC §9m). */
export const RATING_SOURCES = ["Cigar Aficionado", "Cigar Journal", "Cigar Snob", "halfwheel"];
const DEFAULT_SOURCE = RATING_SOURCES[0];

export type CigarValues = Partial<Omit<Cigar, "id" | "created_at" | "updated_at">>;

/** Emits `change` with `.values` whenever a field changes. */
export class VitolaCigarFields extends LitElement {
  static properties = {
    hass: { attribute: false },
    settings: { attribute: false },
    values: { attribute: false },
    scan: { type: Boolean },
    _fromScan: { state: true },
  };
  hass!: Hass;
  settings!: Settings;
  values: CigarValues = {};
  /** Offer Scan band (new cigars only; a scan never changes a saved cigar). */
  scan = false;
  /** Fields filled by a band scan and not edited since. */
  _fromScan = new Set<string>();

  private set(key: keyof CigarValues, value: unknown) {
    if (this._fromScan.has(key)) this._fromScan = new Set([...this._fromScan].filter((k) => k !== key));
    this.values = { ...this.values, [key]: value };
    this.dispatchEvent(new Event("change"));
  }

  /** Fill only empty fields from a scan; what the user typed wins. Nothing is saved here. */
  private applyScan(result: BandScanResult) {
    const marked = new Set(this._fromScan);
    const values: CigarValues = { ...this.values };
    for (const [key, value] of Object.entries(result.suggestions)) {
      const k = key as keyof CigarValues;
      if (!value || (values[k] != null && values[k] !== "")) continue;
      (values as Record<string, unknown>)[k] = value;
      marked.add(k);
    }
    this._fromScan = marked;
    this.values = values;
    this.dispatchEvent(new Event("change"));
  }

  private mark(key: keyof CigarValues) {
    return this._fromScan.has(key) ? html` <span class="from-scan">${t("cigarForm.fromScan")}</span>` : nothing;
  }

  private text(key: keyof CigarValues, title: string, placeholder = "", wide = false) {
    return html`<label class="field ${wide ? "wide" : ""}">
      ${title}${this.mark(key)}
      <input
        .value=${(this.values[key] as string) ?? ""}
        placeholder=${placeholder}
        @input=${(e: InputEvent) => this.set(key, (e.target as HTMLInputElement).value)}
      />
    </label>`;
  }

  private select(key: keyof CigarValues, title: string, options: string[], none = "—") {
    const current = (this.values[key] as string | null) ?? "";
    return html`<label class="field">
      ${title}${this.mark(key)}
      <select @change=${(e: Event) => this.set(key, (e.target as HTMLSelectElement).value || null)}>
        <option value="" ?selected=${!current}>${none}</option>
        ${options.map((o) => html`<option value=${o} ?selected=${o === current}>${enumLabel(key, o)}</option>`)}
      </select>
    </label>`;
  }

  render() {
    const inches = usesInches(this.hass, this.settings);
    return html`${this.scan
        ? html`<vitola-band-scan
            .hass=${this.hass}
            @band-photo=${(e: CustomEvent<string>) => this.set("band_photo_id", e.detail)}
            @band-scanned=${(e: CustomEvent<BandScanResult>) => this.applyScan(e.detail)}
          ></vitola-band-scan>`
        : nothing}
      <div class="fields">
      ${this.text("brand", t("cigarForm.brand"), "Padrón")} ${this.text("line", t("cigarForm.line"), "1964 Anniversary")}
      ${this.text("vitola_name", t("cigarForm.vitolaName"), "Exclusivo")} ${this.select("shape", t("cigarForm.shape"), SHAPES)}
      <label class="field">
        ${inches ? t("cigarForm.lengthInches") : t("cigarForm.lengthMm")}
        <input
          type="number"
          inputmode="decimal"
          step="any"
          min="0"
          .value=${lengthInput(this.values.length_mm, inches)}
          @input=${(e: InputEvent) => this.set("length_mm", lengthFromInput((e.target as HTMLInputElement).value, inches))}
        />
      </label>
      <label class="field">
        ${t("cigarForm.ringGauge")}
        <input
          type="number"
          inputmode="numeric"
          min="1"
          .value=${this.values.ring_gauge == null ? "" : String(this.values.ring_gauge)}
          @input=${(e: InputEvent) => {
            const n = parseInt((e.target as HTMLInputElement).value, 10);
            this.set("ring_gauge", isNaN(n) ? null : n);
          }}
        />
      </label>
      ${this.select("cap", t("cigarForm.cap"), CAPS, t("cigarForm.capPlain"))}
      <label class="check">
        <input
          type="checkbox"
          .checked=${this.values.box_pressed ?? false}
          @change=${(e: Event) => this.set("box_pressed", (e.target as HTMLInputElement).checked)}
        />
        ${t("cigarForm.boxPressed")}
      </label>
      <vitola-cigar-drawing class="wide preview" .hass=${this.hass} .settings=${this.settings} .cigar=${this.values} ruler hint></vitola-cigar-drawing>
      ${this.text("wrapper", t("cigarForm.wrapper"), "Habano, Ecuador")} ${this.text("binder", t("cigarForm.binder"))}
      <label class="field">
        ${t("cigarForm.filler")}
        <input
          .value=${(this.values.filler ?? []).join(", ")}
          placeholder=${t("cigarForm.fillerPlaceholder")}
          @change=${(e: Event) =>
            this.set(
              "filler",
              (e.target as HTMLInputElement).value.split(",").map((s) => s.trim()).filter(Boolean),
            )}
        />
      </label>
      ${this.text("country_of_origin", t("cigarForm.country"), "Nicaragua")}
      ${this.select("strength", t("cigarForm.strength"), STRENGTHS)}
      <label class="field">
        ${t("cigarForm.lowStock")}
        <input
          type="number"
          inputmode="numeric"
          min="0"
          placeholder=${t("cigarForm.lowStockOff")}
          .value=${this.values.low_stock_threshold == null ? "" : String(this.values.low_stock_threshold)}
          @input=${(e: InputEvent) => {
            const n = parseInt((e.target as HTMLInputElement).value, 10);
            this.set("low_stock_threshold", isNaN(n) ? null : n);
          }}
        />
      </label>
      <label class="check">
        <input
          type="checkbox"
          .checked=${this.values.off_menu ?? false}
          @change=${(e: Event) => this.set("off_menu", (e.target as HTMLInputElement).checked)}
        />
        ${t("guestHost.offMenu")}
      </label>
      ${this.renderRating()}
      ${goalField(
        t("cigarForm.restGoal"),
        { amount: this.values.aging_goal == null ? "" : String(this.values.aging_goal), unit: this.values.aging_goal_unit ?? "months" },
        (amount, unit) => {
          const goal = goalValues(amount, unit);
          this.values = { ...this.values, ...goal };
          this.dispatchEvent(new Event("change"));
        },
        t("cigarForm.restGoalDefault"),
      )}
      ${windowField(
        t("cigarForm.smokeWithin"),
        windowInput(this.values),
        (value) => {
          const { smoke_window, smoke_window_unit } = windowValues(value);
          this.values = { ...this.values, smoke_window, smoke_window_unit };
          this.dispatchEvent(new Event("change"));
        },
        "",
        t("cigarForm.restGoalDefault"),
      )}
      <div class="field">
        ${t("cigarForm.band")}
        <vitola-photos
          class="band"
          .hass=${this.hass}
          .photoIds=${this.values.band_photo_id ? [this.values.band_photo_id] : []}
          kind="band"
          max="1"
          addLabel=${t("cigarForm.addBand")}
          editable
          @photos-changed=${(e: CustomEvent<string[]>) => this.set("band_photo_id", e.detail[0] ?? null)}
        ></vitola-photos>
      </div>
      <div class="field wide">
        ${t("cigarForm.photos")}
        <vitola-photos
          .hass=${this.hass}
          .photoIds=${this.values.photo_ids ?? []}
          kind="cigar"
          editable
          @photos-changed=${(e: CustomEvent<string[]>) => this.set("photo_ids", e.detail)}
        ></vitola-photos>
      </div>
      <label class="field wide">
        ${t("cigarForm.notes")}
        <textarea
          .value=${this.values.notes ?? ""}
          @input=${(e: InputEvent) => this.set("notes", (e.target as HTMLTextAreaElement).value)}
        ></textarea>
      </label>
    </div>`;
  }

  /** A magazine's scores: one row each, score, source and year (SPEC §9m). A score typed with no source names Cigar Aficionado. */
  private ratingRows(): PublishedRating[] {
    const rows = this.values.published_ratings ?? [];
    return rows.length ? rows : [{ score: null, source: "", year: null }];
  }

  private setRating(index: number, change: Partial<PublishedRating>) {
    const rows = this.ratingRows().map((r, i) => (i === index ? { ...r, ...change } : r));
    this.set("published_ratings", rows);
  }

  private renderRating() {
    const whole = (raw: string, min: number, max: number) => {
      const n = Number(raw);
      return raw.trim() === "" || !Number.isInteger(n) || n < min || n > max ? null : n;
    };
    const rows = this.ratingRows();
    return html`<div class="wide ratings">
      <span class="ratings-title">${t("cigarForm.publishedRating")}</span>
      <p class="muted hint">${t("cigarForm.publishedHint")}</p>
      ${rows.map(
        (r, i) => html`<div class="rating-row">
          <label class="field">
            ${t("cigarForm.publishedScore")}
            <input
              type="number"
              inputmode="numeric"
              min="0"
              max="100"
              step="1"
              placeholder="0–100"
              .value=${r.score == null ? "" : String(r.score)}
              @input=${(e: InputEvent) => {
                const score = whole((e.target as HTMLInputElement).value, 0, 100);
                const row = this.ratingRows()[i];
                this.setRating(i, { score, source: score != null && !row.source ? DEFAULT_SOURCE : row.source });
              }}
            />
          </label>
          <label class="field">
            ${t("cigarForm.publishedSource")}
            <input
              list="vitola-rating-sources"
              .value=${r.source ?? ""}
              placeholder=${DEFAULT_SOURCE}
              @input=${(e: InputEvent) => this.setRating(i, { source: (e.target as HTMLInputElement).value })}
            />
          </label>
          <label class="field">
            ${t("cigarForm.publishedYear")}
            <input
              type="number"
              inputmode="numeric"
              min="1900"
              max="2100"
              .value=${r.year == null ? "" : String(r.year)}
              @input=${(e: InputEvent) => this.setRating(i, { year: whole((e.target as HTMLInputElement).value, 1900, 2100) })}
            />
          </label>
          ${rows.length > 1
            ? html`<button
                type="button"
                class="remove"
                title=${t("cigarForm.removeRating")}
                aria-label=${t("cigarForm.removeRating")}
                @click=${(e: Event) => {
                  e.preventDefault();
                  this.set("published_ratings", rows.filter((_, j) => j !== i));
                }}
              >×</button>`
            : html`<span class="remove-space"></span>`}
        </div>`,
      )}
      <datalist id="vitola-rating-sources">${RATING_SOURCES.map((s) => html`<option value=${s}></option>`)}</datalist>
      <div>
        <button
          type="button"
          class="add-rating"
          @click=${() => this.set("published_ratings", [...rows, { score: null, source: "", year: null }])}
        >+ ${t("cigarForm.addRating")}</button>
      </div>
    </div>`;
  }

  static styles = [
    shared,
    css`
      .check {
        display: flex;
        align-items: center;
        gap: 8px;
        align-self: end;
        min-height: 40px;
        margin-bottom: 12px;
      }
      .check input {
        width: 20px;
        height: 20px;
      }
      .preview {
        margin-bottom: 12px;
      }
      .hint {
        margin: -6px 0 12px;
        font-size: 13px;
      }
      .ratings {
        display: flex;
        flex-direction: column;
        margin-bottom: 12px;
      }
      .ratings-title {
        font-size: 13px;
        color: var(--secondary-text-color);
      }
      .ratings .hint {
        margin: 2px 0 8px;
      }
      .rating-row {
        display: grid;
        grid-template-columns: minmax(70px, 1fr) minmax(120px, 2fr) minmax(70px, 1fr) 36px;
        gap: 0 12px;
        align-items: end;
      }
      .rating-row .field {
        min-width: 0;
      }
      .rating-row input {
        width: 100%;
        box-sizing: border-box;
      }
      .remove {
        min-width: 36px;
        height: 36px;
        padding: 0;
        margin-bottom: 12px;
        font-size: 18px;
        line-height: 1;
      }
      .add-rating {
        margin-top: 2px;
      }
      vitola-photos.band {
        max-width: 120px;
      }
      .from-scan {
        align-self: flex-start;
        width: fit-content;
        font-size: 11px;
        padding: 1px 6px;
        border-radius: 8px;
        background: var(--primary-color);
        color: var(--text-primary-color, #fff);
        vertical-align: middle;
      }
    `,
  ];
}
define("vitola-cigar-fields", VitolaCigarFields);
