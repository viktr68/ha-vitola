// The cigar's own fields, shared by "new cigar" in Add purchase and the cigar edit form.

import { define } from "./define";
import { LitElement, html, css } from "lit";
import type { Cigar, Hass } from "./api";
import { goalField, goalValues } from "./aging";
import { label, round, usesInches } from "./format";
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

export type CigarValues = Partial<Omit<Cigar, "id" | "created_at" | "updated_at">>;

/** Emits `change` with `.values` whenever a field changes. */
export class VitolaCigarFields extends LitElement {
  static properties = { hass: { attribute: false }, values: { attribute: false } };
  hass!: Hass;
  values: CigarValues = {};

  private set(key: keyof CigarValues, value: unknown) {
    this.values = { ...this.values, [key]: value };
    this.dispatchEvent(new Event("change"));
  }

  private text(key: keyof CigarValues, title: string, placeholder = "", wide = false) {
    return html`<label class="field ${wide ? "wide" : ""}">
      ${title}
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
      ${title}
      <select @change=${(e: Event) => this.set(key, (e.target as HTMLSelectElement).value || null)}>
        <option value="" ?selected=${!current}>${none}</option>
        ${options.map((o) => html`<option value=${o} ?selected=${o === current}>${label(o)}</option>`)}
      </select>
    </label>`;
  }

  render() {
    const inches = usesInches(this.hass);
    const mm = this.values.length_mm;
    const shown = mm == null ? "" : inches ? String(round(mm / 25.4, 3)) : String(round(mm, 1));
    return html`<div class="fields">
      ${this.text("brand", "Brand *", "Padrón")} ${this.text("line", "Line", "1964 Anniversary")}
      ${this.text("vitola_name", "Vitola name", "Exclusivo")} ${this.select("shape", "Shape", SHAPES)}
      <label class="field">
        Length (${inches ? "inches" : "mm"})
        <input
          type="number"
          inputmode="decimal"
          step="any"
          min="0"
          .value=${shown}
          @input=${(e: InputEvent) => {
            const raw = (e.target as HTMLInputElement).value;
            const n = parseFloat(raw);
            this.set("length_mm", raw === "" || isNaN(n) ? null : round(inches ? n * 25.4 : n, 1));
          }}
        />
      </label>
      <label class="field">
        Ring gauge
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
      ${this.select("cap", "Cap", CAPS, "Plain")}
      <label class="check">
        <input
          type="checkbox"
          .checked=${this.values.box_pressed ?? false}
          @change=${(e: Event) => this.set("box_pressed", (e.target as HTMLInputElement).checked)}
        />
        Box-pressed
      </label>
      ${this.text("wrapper", "Wrapper", "Habano, Ecuador")} ${this.text("binder", "Binder")}
      <label class="field">
        Filler
        <input
          .value=${(this.values.filler ?? []).join(", ")}
          placeholder="Nicaragua, Dominican Republic"
          @change=${(e: Event) =>
            this.set(
              "filler",
              (e.target as HTMLInputElement).value.split(",").map((s) => s.trim()).filter(Boolean),
            )}
        />
      </label>
      ${this.text("country_of_origin", "Country of origin", "Nicaragua")}
      ${this.select("strength", "Strength", STRENGTHS)}
      <label class="field">
        Low-stock warning at
        <input
          type="number"
          inputmode="numeric"
          min="0"
          placeholder="Off"
          .value=${this.values.low_stock_threshold == null ? "" : String(this.values.low_stock_threshold)}
          @input=${(e: InputEvent) => {
            const n = parseInt((e.target as HTMLInputElement).value, 10);
            this.set("low_stock_threshold", isNaN(n) ? null : n);
          }}
        />
      </label>
      ${goalField(
        "Rest goal for new purchases",
        { amount: this.values.aging_goal == null ? "" : String(this.values.aging_goal), unit: this.values.aging_goal_unit ?? "months" },
        (amount, unit) => {
          const goal = goalValues(amount, unit);
          this.values = { ...this.values, ...goal };
          this.dispatchEvent(new Event("change"));
        },
        "Settings' default",
      )}
      <div class="field">
        Band
        <vitola-photos
          class="band"
          .hass=${this.hass}
          .photoIds=${this.values.band_photo_id ? [this.values.band_photo_id] : []}
          kind="band"
          max="1"
          addLabel="Add band"
          editable
          @photos-changed=${(e: CustomEvent<string[]>) => this.set("band_photo_id", e.detail[0] ?? null)}
        ></vitola-photos>
      </div>
      <div class="field wide">
        Photos
        <vitola-photos
          .hass=${this.hass}
          .photoIds=${this.values.photo_ids ?? []}
          kind="cigar"
          editable
          @photos-changed=${(e: CustomEvent<string[]>) => this.set("photo_ids", e.detail)}
        ></vitola-photos>
      </div>
      <label class="field wide">
        Notes
        <textarea
          .value=${this.values.notes ?? ""}
          @input=${(e: InputEvent) => this.set("notes", (e.target as HTMLTextAreaElement).value)}
        ></textarea>
      </label>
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
      vitola-photos.band {
        max-width: 120px;
      }
    `,
  ];
}
define("vitola-cigar-fields", VitolaCigarFields);
