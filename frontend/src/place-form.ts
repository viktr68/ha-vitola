// Add or edit a place where cigars are smoked.

import { define } from "./define";
import { LitElement, html, css, nothing } from "lit";
import { api, type Hass, type Index, type Place } from "./api";
import { entitySelect, sensorOf } from "./entities";
import { enumLabel, errorText, t } from "./format";
import { back } from "./nav";
import { segmented } from "./segmented";
import { shared } from "./styles";

const SETTINGS = ["indoor", "outdoor", "covered_outdoor"] as const;

type Values = Omit<Place, "id" | "created_at" | "updated_at">;

const blank = (): Values => ({
  name: "",
  setting: "indoor",
  is_home: true,
  latitude: null,
  longitude: null,
  temperature_entity: null,
  humidity_entity: null,
  pm25_entity: null,
  voc_entity: null,
  co2_entity: null,
  notes: "",
});

export class VitolaPlaceForm extends LitElement {
  static properties = {
    hass: { attribute: false },
    index: { attribute: false },
    placeId: { attribute: false },
    _v: { state: true },
    _error: { state: true },
    _busy: { state: true },
    _locating: { state: true },
    _noLocation: { state: true },
  };
  hass!: Hass;
  index!: Index;
  placeId?: string;
  _v!: Values;
  _error = "";
  _busy = false;
  _locating = false;
  _noLocation = false;

  connectedCallback() {
    super.connectedCallback();
    if (this._v) return;
    const existing = this.placeId ? this.index.places.get(this.placeId) : undefined;
    if (existing) {
      const { id, created_at, updated_at, ...rest } = existing as Place & Record<string, unknown>;
      this._v = { ...blank(), ...(rest as Values) };
    } else {
      this._v = blank();
    }
  }

  private set<K extends keyof Values>(key: K, value: Values[K]) {
    this._v = { ...this._v, [key]: value };
  }

  private coordinate(key: "latitude" | "longitude", title: string) {
    return html`<label class="field">
      ${title}
      <input
        type="number"
        inputmode="decimal"
        step="any"
        .value=${this._v[key] == null ? "" : String(this._v[key])}
        @input=${(e: InputEvent) => {
          const raw = (e.target as HTMLInputElement).value;
          this.set(key, raw === "" ? null : Number(raw));
        }}
      />
    </label>`;
  }

  render() {
    const v = this._v;
    const used = this.placeId ? this.index.data.reviews.filter((r) => r.place_id === this.placeId).length : 0;
    return html`
      <div class="card">
        <label class="field">
          ${t("place.name")}
          <input .value=${v.name} placeholder=${t("place.namePlaceholder")} @input=${(e: InputEvent) => this.set("name", (e.target as HTMLInputElement).value)} />
        </label>
        ${segmented(SETTINGS, v.setting as (typeof SETTINGS)[number], (s) => s && this.set("setting", s), {
          clearable: false,
          label: (s) => enumLabel("setting", s),
        })}
        <label class="check">
          <input type="checkbox" .checked=${v.is_home} @change=${(e: Event) => this.set("is_home", (e.target as HTMLInputElement).checked)} />
          ${t("place.atHome")}
        </label>
      </div>

      ${v.is_home
        ? html`<div class="card">
            <h3>${t("place.sensors")}</h3>
            <p class="muted">
              ${t("place.sensorsText")} ${v.setting === "indoor" ? t("place.sensorsIndoor") : t("place.sensorsOutdoor")}
            </p>
            <div class="fields">
              ${entitySelect(this.hass, t("common.conditionTemperature"), v.temperature_entity, sensorOf("temperature"), (x) => this.set("temperature_entity", x))}
              ${entitySelect(this.hass, t("common.conditionHumidity"), v.humidity_entity, sensorOf("humidity"), (x) => this.set("humidity_entity", x))}
              ${entitySelect(this.hass, t("common.conditionPm25"), v.pm25_entity, sensorOf("pm25"), (x) => this.set("pm25_entity", x))}
              ${entitySelect(this.hass, t("common.conditionVoc"), v.voc_entity, sensorOf("volatile_organic_compounds", "volatile_organic_compounds_parts"), (x) => this.set("voc_entity", x))}
              ${entitySelect(this.hass, t("common.conditionCo2"), v.co2_entity, sensorOf("carbon_dioxide"), (x) => this.set("co2_entity", x))}
            </div>
          </div>`
        : html`<div class="card">
            <h3>${t("place.location")}</h3>
            <p class="muted">${t("place.locationText")}</p>
            <div class="fields">${this.coordinate("latitude", t("place.latitude"))} ${this.coordinate("longitude", t("place.longitude"))}</div>
            ${this.index.settings.use_location
              ? html`<div class="row locate">
                  <button ?disabled=${this._locating} @click=${this.useMyLocation}>${t("where.useMyLocation")}</button>
                  ${this._noLocation ? html`<span class="muted">${t("where.noLocation")}</span>` : nothing}
                </div>`
              : nothing}
          </div>`}

      <div class="card">
        <label class="field">
          ${t("place.notes")}
          <textarea .value=${v.notes} @input=${(e: InputEvent) => this.set("notes", (e.target as HTMLTextAreaElement).value)}></textarea>
        </label>
      </div>

      ${this._error ? html`<div class="error-box">${this._error}</div>` : nothing}
      <div class="actions">
        ${this.placeId
          ? html`<button class="danger" ?disabled=${this._busy || used > 0} title=${used ? t("place.usedBy", { count: used }) : ""} @click=${this.deletePlace}>${t("common.delete")}</button>`
          : nothing}
        <span class="grow"></span>
        <button @click=${() => back(this)}>${t("common.cancel")}</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>${this.placeId ? t("common.save") : t("place.add")}</button>
      </div>
    `;
  }

  /** Fill the coordinates from the user's person's current location (SPEC §5). */
  private useMyLocation = async () => {
    this._locating = true;
    this._noLocation = false;
    try {
      const found = await api.myLocation(this.hass);
      if (found.latitude == null || found.longitude == null) this._noLocation = true;
      else this._v = { ...this._v, latitude: found.latitude, longitude: found.longitude };
    } catch (err) {
      this._error = errorText(err);
    } finally {
      this._locating = false;
    }
  };

  private save = async () => {
    if (!this._v.name.trim()) return void (this._error = t("place.needName"));
    this._busy = true;
    this._error = "";
    try {
      if (this.placeId) await api.update(this.hass, "place", this.placeId, this._v);
      else await api.create(this.hass, "place", this._v);
      back(this);
    } catch (err) {
      this._error = errorText(err);
    } finally {
      this._busy = false;
    }
  };

  private deletePlace = async () => {
    if (!this.placeId || !confirm(t("place.deleteConfirm", { name: this._v.name }))) return;
    this._busy = true;
    try {
      await api.remove(this.hass, "place", this.placeId);
      back(this);
    } catch (err) {
      this._error = errorText(err);
    } finally {
      this._busy = false;
    }
  };

  static styles = [
    shared,
    css`
      h3 {
        margin-top: 0;
      }
      .check {
        display: flex;
        align-items: center;
        gap: 8px;
        margin-top: 14px;
      }
      .check input {
        width: 20px;
        height: 20px;
      }
      .locate {
        display: flex;
        align-items: center;
        gap: 12px;
        margin-top: 12px;
      }
      .actions .grow {
        flex: 1;
      }
    `,
  ];
}
define("vitola-place-form", VitolaPlaceForm);
