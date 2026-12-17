// Add or edit a humidor: sensors, target range, shelves and their compartments, humidification.

import { define } from "./define";
import { LitElement, html, css, nothing } from "lit";
import { api, type Hass, type Humidor, type Index } from "./api";
import { enumLabel, errorText, t, today } from "./format";
import { back } from "./nav";
import "./photos";
import { shared } from "./styles";
import { countText, packsFor, suppliesApi } from "./supplies-api";

const TYPES = ["cabinet", "desktop", "tupperdor", "coolerdor", "walk_in", "other"];
/** Binary sensors that can be a humidor's door (SPEC §5a). */
const DOOR_CLASSES = ["door", "opening", "window"];
const HUMIDIFICATION = ["none", "boveda_62", "boveda_65", "boveda_69", "boveda_72", "beads", "active"];

type Values = Omit<Humidor, "id" | "created_at" | "updated_at" | "humidification_packs">;

const blank = (): Values => ({
  name: "",
  type: "cabinet",
  capacity: null,
  shelves: [],
  compartments: {},
  humidity_entity: null,
  temperature_entity: null,
  target_humidity_min: 65,
  target_humidity_max: 72,
  out_of_range_minutes: 30,
  door_entity: null,
  door_open_minutes: 5,
  humidification: "none",
  humidification_changed_on: null,
  humidification_interval_days: 60,
  notes: "",
  photo_ids: [],
  archived: false,
});

export class VitolaHumidorForm extends LitElement {
  static properties = {
    hass: { attribute: false },
    index: { attribute: false },
    humidorId: { attribute: false },
    _v: { state: true },
    _error: { state: true },
    _busy: { state: true },
    _comps: { state: true },
    _take: { state: true },
  };
  hass!: Hass;
  index!: Index;
  humidorId?: string;
  _v!: Values;
  _error = "";
  _busy = false;
  /** Compartment names per shelf, by shelf position, so renaming a shelf keeps them. */
  _comps: string[][] = [];
  /** "Take N packs from Supplies" (SPEC §4d): never ticked until the user ticks it. */
  _take = { on: false, count: 1, supplyId: "" };

  connectedCallback() {
    super.connectedCallback();
    if (this._v) return;
    const existing = this.humidorId ? this.index.humidors.get(this.humidorId) : undefined;
    if (existing) {
      const { id, created_at, updated_at, humidification_packs, ...rest } = existing as Humidor & Record<string, unknown>;
      this._take = { ...this._take, count: existing.humidification_packs ?? 1 };
      this._v = {
        ...blank(),
        ...(rest as Values),
        shelves: [...existing.shelves],
        compartments: { ...(existing.compartments ?? {}) },
        photo_ids: [...(existing.photo_ids ?? [])],
      };
      this._comps = existing.shelves.map((s) => [...(existing.compartments?.[s] ?? [])]);
    } else {
      this._v = blank();
    }
  }

  private set<K extends keyof Values>(key: K, value: Values[K]) {
    this._v = { ...this._v, [key]: value };
  }

  private sensors(deviceClass: string) {
    return Object.values(this.hass.states)
      .filter((s) => s.entity_id.startsWith("sensor.") && s.attributes.device_class === deviceClass)
      // Not Vitola's own corrected readings (SPEC §5b): a humidor would correct twice, or itself.
      .filter((s) => (this.hass as { entities?: Record<string, { platform?: string }> }).entities?.[s.entity_id]?.platform !== "vitola")
      .map((s) => ({ id: s.entity_id, name: (s.attributes.friendly_name as string) || s.entity_id }))
      .sort((a, b) => a.name.localeCompare(b.name));
  }

  private entitySelect(key: "humidity_entity" | "temperature_entity", title: string, deviceClass: string) {
    const current = this._v[key];
    const options = this.sensors(deviceClass);
    if (current && !options.some((o) => o.id === current)) options.unshift({ id: current, name: current });
    return html`<label class="field wide">
      ${title}
      <select @change=${(e: Event) => this.set(key, (e.target as HTMLSelectElement).value || null)}>
        <option value="" ?selected=${!current}>${t("common.none")}</option>
        ${options.map((o) => html`<option value=${o.id} ?selected=${o.id === current}>${o.name}</option>`)}
      </select>
    </label>`;
  }

  private number(key: "target_humidity_min" | "target_humidity_max" | "out_of_range_minutes" | "capacity", title: string, placeholder = "") {
    const value = this._v[key];
    return html`<label class="field">
      ${title}
      <input
        type="number"
        inputmode="decimal"
        min="0"
        placeholder=${placeholder}
        .value=${value == null ? "" : String(value)}
        @input=${(e: InputEvent) => {
          const raw = (e.target as HTMLInputElement).value;
          this.set(key, (raw === "" ? (key === "capacity" ? null : 0) : Number(raw)) as never);
        }}
      />
    </label>`;
  }

  render() {
    const v = this._v;
    const editing = Boolean(this.humidorId);
    return html`
      <div class="card">
        <div class="fields">
          <label class="field">
            ${t("humidorForm.name")}
            <input .value=${v.name} placeholder=${t("humidorForm.namePlaceholder")} @input=${(e: InputEvent) => this.set("name", (e.target as HTMLInputElement).value)} />
          </label>
          <label class="field">
            ${t("humidorForm.type")}
            <select @change=${(e: Event) => this.set("type", (e.target as HTMLSelectElement).value)}>
              ${TYPES.map((type) => html`<option value=${type} ?selected=${type === v.type}>${enumLabel("humidorType", type)}</option>`)}
            </select>
          </label>
          ${this.number("capacity", t("humidorForm.capacity"), t("humidorForm.optional"))}
        </div>
      </div>

      <div class="card">
        <h3>${t("humidorForm.photos")}</h3>
        <vitola-photos
          .hass=${this.hass}
          .photoIds=${v.photo_ids}
          kind="humidor"
          editable
          @photos-changed=${(e: CustomEvent<string[]>) => this.set("photo_ids", e.detail)}
        ></vitola-photos>
        <p class="muted">${t("humidorForm.photosHelp")}</p>
      </div>

      <div class="card">
        <h3>${t("humidorForm.climate")}</h3>
        <div class="fields">
          ${this.entitySelect("humidity_entity", t("humidorForm.humiditySensor"), "humidity")}
          ${this.entitySelect("temperature_entity", t("humidorForm.temperatureSensor"), "temperature")}
          ${this.number("target_humidity_min", t("humidorForm.targetMin"))} ${this.number("target_humidity_max", t("humidorForm.targetMax"))}
          ${this.number("out_of_range_minutes", t("humidorForm.alertAfter"))}
        </div>
        <p class="muted">${t("humidorForm.alertHelp")}</p>
      </div>

      ${this.renderDoor()}

      <div class="card">
        <h3>${t("humidorForm.shelves")}</h3>
        ${v.shelves.map(
          (shelf, i) => html`<div class="shelf">
            <div class="row">
              <input
                class="grow"
                .value=${shelf}
                placeholder=${t("humidorForm.shelfName")}
                @input=${(e: InputEvent) => {
                  const shelves = [...v.shelves];
                  shelves[i] = (e.target as HTMLInputElement).value;
                  this.set("shelves", shelves);
                }}
              />
              <button class="link" ?disabled=${i === 0} aria-label=${t("humidorForm.moveUp")} @click=${() => this.moveShelf(i, -1)}>↑</button>
              <button class="link danger" aria-label=${t("humidorForm.removeShelf")} @click=${() => this.removeShelf(i)}>✕</button>
            </div>
            ${(this._comps[i] ?? []).map(
              (name, j) => html`<div class="row compartment">
                <span class="muted" aria-hidden="true">›</span>
                <input
                  class="grow"
                  .value=${name}
                  placeholder=${t("humidorForm.compartmentName")}
                  @input=${(e: InputEvent) => this.setComp(i, j, (e.target as HTMLInputElement).value)}
                />
                <button class="link" ?disabled=${j === 0} aria-label=${t("humidorForm.moveUp")} @click=${() => this.moveComp(i, j)}>↑</button>
                <button class="link danger" aria-label=${t("humidorForm.removeCompartment")} @click=${() => this.removeComp(i, j)}>✕</button>
              </div>`,
            )}
            <button class="link compartment-add" @click=${() => this.addComp(i)}>${t("humidorForm.addCompartment")}</button>
          </div>`,
        )}
        <button class="link" @click=${this.addShelf}>${t("humidorForm.addShelf")}</button>
      </div>

      <div class="card">
        <h3>${t("humidorForm.humidification")}</h3>
        <div class="fields">
          <label class="field">
            ${t("humidorForm.kind")}
            <select @change=${(e: Event) => this.set("humidification", (e.target as HTMLSelectElement).value)}>
              ${HUMIDIFICATION.map((h) => html`<option value=${h} ?selected=${h === v.humidification}>${enumLabel("humidification", h)}</option>`)}
            </select>
          </label>
          ${v.humidification !== "none" && v.humidification !== "active"
            ? html`<label class="field">
                ${t("humidorForm.lastChanged")}
                <input
                  type="date"
                  .value=${v.humidification_changed_on ?? ""}
                  @input=${(e: InputEvent) => this.set("humidification_changed_on", (e.target as HTMLInputElement).value || null)}
                />
              </label>
              <div class="field">
                &nbsp;
                <button @click=${() => this.set("humidification_changed_on", today())}>${t("humidorForm.changedToday")}</button>
              </div>
              <label class="field">
                ${t("humidorForm.changeEvery")}
                <input
                  type="number"
                  min="1"
                  max="3650"
                  .value=${String(v.humidification_interval_days ?? 60)}
                  @input=${(e: InputEvent) => {
                    const n = parseInt((e.target as HTMLInputElement).value, 10);
                    if (n >= 1) this.set("humidification_interval_days", n);
                  }}
                />
              </label>`
            : nothing}
        </div>
        ${this.renderTake()}
        <label class="field">
          ${t("humidorForm.notes")}
          <textarea .value=${v.notes} @input=${(e: InputEvent) => this.set("notes", (e.target as HTMLTextAreaElement).value)}></textarea>
        </label>
      </div>

      ${this._error ? html`<div class="error-box">${this._error}</div>` : nothing}
      <div class="actions">
        ${editing ? html`<button class="danger" ?disabled=${this._busy} @click=${this.deleteHumidor}>${t("common.delete")}</button>` : nothing}
        <span class="grow"></span>
        <button @click=${() => back(this)}>${t("common.cancel")}</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>${editing ? t("common.save") : t("humidors.add")}</button>
      </div>
    `;
  }

  private renderDoor() {
    const current = this._v.door_entity ?? null;
    const options = Object.values(this.hass.states)
      .filter((s) => s.entity_id.startsWith("binary_sensor.") && DOOR_CLASSES.includes(s.attributes.device_class as string))
      .map((s) => ({ id: s.entity_id, name: (s.attributes.friendly_name as string) || s.entity_id }))
      .sort((a, b) => a.name.localeCompare(b.name));
    if (current && !options.some((o) => o.id === current)) options.unshift({ id: current, name: current });
    return html`<div class="card">
      <h3>${t("door.title")}</h3>
      <div class="fields">
        <label class="field wide">
          ${t("door.sensor")}
          <select @change=${(e: Event) => this.set("door_entity", (e.target as HTMLSelectElement).value || null)}>
            <option value="" ?selected=${!current}>${t("common.none")}</option>
            ${options.map((o) => html`<option value=${o.id} ?selected=${o.id === current}>${o.name}</option>`)}
          </select>
        </label>
        ${current
          ? html`<label class="field">
              ${t("door.leftOpenAfter")}
              <input
                type="number"
                inputmode="numeric"
                min="1"
                max="1440"
                .value=${String(this._v.door_open_minutes ?? 5)}
                @input=${(e: InputEvent) => {
                  const n = parseInt((e.target as HTMLInputElement).value, 10);
                  if (n >= 1) this.set("door_open_minutes", Math.min(n, 1440));
                }}
              />
            </label>`
          : nothing}
      </div>
      <p class="muted">${t("door.help")}</p>
    </div>`;
  }

  /** The packs a new "Last changed" date can take from Supplies, if any (SPEC §4d). */
  private takeOffer() {
    const v = this._v;
    const stored = this.humidorId ? this.index.humidors.get(this.humidorId)?.humidification_changed_on : null;
    if (!v.humidification_changed_on || v.humidification_changed_on === stored) return undefined;
    const packs = packsFor(this.index, v.humidification);
    if (!packs.length) return undefined;
    const supply = packs.find((s) => s.id === this._take.supplyId) ?? packs[0];
    return { packs, supply };
  }

  private renderTake() {
    const offer = this.takeOffer();
    if (!offer) return nothing;
    const take = this._take;
    return html`<div class="take">
      <label class="check">
        <input type="checkbox" .checked=${take.on} @change=${(e: Event) => (this._take = { ...take, on: (e.target as HTMLInputElement).checked })} />
        ${t("humidorForm.takePacks")}
      </label>
      <div class="fields">
        <label class="field">
          ${t("humidorForm.takeCount")}
          <input
            type="number"
            inputmode="numeric"
            min="1"
            .value=${String(take.count)}
            @input=${(e: InputEvent) => {
              const n = parseInt((e.target as HTMLInputElement).value, 10);
              if (n >= 1) this._take = { ...take, count: n, on: true };
            }}
          />
        </label>
        <label class="field wide">
          ${t("humidorForm.takeFrom")}
          <select @change=${(e: Event) => (this._take = { ...take, supplyId: (e.target as HTMLSelectElement).value })}>
            ${offer.packs.map(
              (s) => html`<option value=${s.id} ?selected=${s.id === offer.supply.id}>${s.name} (${t("humidorForm.takeLeft", { left: countText(s) })})</option>`,
            )}
          </select>
        </label>
      </div>
      <p class="muted">
        ${offer.supply.count === 0
          ? t("humidorForm.takeNone")
          : take.count > offer.supply.count
            ? t("humidorForm.takeMore", { left: countText(offer.supply) })
            : t("humidorForm.takeHelp")}
      </p>
    </div>`;
  }

  private moveShelf(i: number, by: number) {
    const shelves = [...this._v.shelves];
    [shelves[i + by], shelves[i]] = [shelves[i], shelves[i + by]];
    const comps = [...this._comps];
    [comps[i + by], comps[i]] = [comps[i] ?? [], comps[i + by] ?? []];
    this._comps = comps;
    this.set("shelves", shelves);
  }

  private addShelf = () => {
    this._comps = [...this._comps, []];
    this.set("shelves", [...this._v.shelves, ""]);
  };

  private removeShelf(i: number) {
    this._comps = this._comps.filter((_, j) => j !== i);
    this.set("shelves", this._v.shelves.filter((_, j) => j !== i));
  }

  private setComps(i: number, names: string[]) {
    const comps = [...this._comps];
    while (comps.length <= i) comps.push([]);
    comps[i] = names;
    this._comps = comps;
  }

  private addComp(i: number) {
    this.setComps(i, [...(this._comps[i] ?? []), ""]);
  }

  private setComp(i: number, j: number, name: string) {
    this.setComps(i, (this._comps[i] ?? []).map((n, k) => (k === j ? name : n)));
  }

  private moveComp(i: number, j: number) {
    const names = [...(this._comps[i] ?? [])];
    [names[j - 1], names[j]] = [names[j], names[j - 1]];
    this.setComps(i, names);
  }

  private removeComp(i: number, j: number) {
    this.setComps(i, (this._comps[i] ?? []).filter((_, k) => k !== j));
  }

  private save = async () => {
    const shelves: string[] = [];
    const compartments: Record<string, string[]> = {};
    this._v.shelves.forEach((raw, i) => {
      const shelf = raw.trim();
      if (!shelf) return;
      shelves.push(shelf);
      const names = (this._comps[i] ?? []).map((n) => n.trim()).filter(Boolean);
      if (names.length) compartments[shelf] = names;
    });
    const values = { ...this._v, shelves, compartments };
    if (!values.name.trim()) return void (this._error = t("humidorForm.nameMissing"));
    this._busy = true;
    this._error = "";
    try {
      const offer = this._take.on ? this.takeOffer() : undefined;
      let humidorId = this.humidorId;
      if (humidorId) await api.update(this.hass, "humidor", humidorId, values);
      else humidorId = (await api.create<Humidor>(this.hass, "humidor", values)).id;
      if (offer) await suppliesApi.take(this.hass, offer.supply.id, this._take.count, humidorId);
      back(this);
    } catch (err) {
      this._error = errorText(err);
    } finally {
      this._busy = false;
    }
  };

  private deleteHumidor = async () => {
    if (!this.humidorId || !confirm(t("humidorForm.confirmDelete", { name: this._v.name }))) return;
    this._busy = true;
    try {
      await api.remove(this.hass, "humidor", this.humidorId);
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
      .shelf {
        margin-bottom: 12px;
      }
      .shelf > .row {
        margin-bottom: 4px;
      }
      .compartment {
        margin-left: 16px;
      }
      .compartment-add {
        margin-left: 16px;
      }
      .actions .grow {
        flex: 1;
      }
      .take {
        border-top: 1px solid var(--divider-color);
        padding-top: 12px;
        margin-bottom: 12px;
      }
      .take .check {
        display: flex;
        align-items: center;
        gap: 8px;
        margin-bottom: 8px;
      }
      .take .check input {
        width: auto;
      }
    `,
  ];
}
define("vitola-humidor-form", VitolaHumidorForm);
