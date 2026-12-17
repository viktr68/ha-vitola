// Add or edit a supply (SPEC §4d): kind, RH and size for humidity packs, count, unit, low-stock level, note.

import { define } from "./define";
import { LitElement, html, css, nothing } from "lit";
import type { Hass, Index } from "./api";
import { enumLabel, errorText, t } from "./format";
import { back } from "./nav";
import { shared } from "./styles";
import { SUPPLY_KINDS, countText, suppliesApi, suppliesOf, type SupplyKind, type SupplyValues } from "./supplies-api";

interface Draft {
  name: string;
  kind: SupplyKind;
  rh: string;
  size: string;
  count: string;
  unit: string;
  threshold: string;
  note: string;
}

const RH_CHOICES = [62, 65, 69, 72, 75, 84];

export class VitolaSupplyForm extends LitElement {
  static properties = {
    hass: { attribute: false },
    index: { attribute: false },
    supplyId: { attribute: false },
    _d: { state: true },
    _error: { state: true },
    _busy: { state: true },
  };
  hass!: Hass;
  index!: Index;
  supplyId?: string;
  _d!: Draft;
  _error = "";
  _busy = false;

  connectedCallback() {
    super.connectedCallback();
    if (this._d) return;
    const s = this.supplyId ? suppliesOf(this.index).find((x) => x.id === this.supplyId) : undefined;
    this._d = s
      ? {
          name: s.name,
          kind: s.kind,
          rh: s.rh == null ? "" : String(s.rh),
          size: s.size,
          count: String(s.count),
          unit: s.unit,
          threshold: s.low_stock_threshold == null ? "" : String(s.low_stock_threshold),
          note: s.note,
        }
      : { name: "", kind: "humidity_pack", rh: "69", size: "", count: "0", unit: "", threshold: "", note: "" };
  }

  private set<K extends keyof Draft>(key: K, value: Draft[K]) {
    this._d = { ...this._d, [key]: value };
  }

  /** The name a supply left unnamed gets: "Boveda 69 % 60 g", "Butane"; none for "other". */
  private defaultName(): string {
    const d = this._d;
    if (d.kind === "other") return "";
    if (d.kind !== "humidity_pack") return enumLabel("supplyKind", d.kind);
    if (!d.rh) return "";
    return [t("supplies.packName", { rh: d.rh }), d.size.trim()].filter(Boolean).join(" ");
  }

  render() {
    if (!this._d) return nothing;
    if (this.supplyId && !suppliesOf(this.index).some((s) => s.id === this.supplyId)) {
      return html`<div class="card">${t("supplies.gone")}</div>`;
    }
    const d = this._d;
    const pack = d.kind === "humidity_pack";
    const input = (key: keyof Draft) => (e: InputEvent) => this.set(key, (e.target as HTMLInputElement).value as never);
    return html`
      <div class="card">
        <div class="fields">
          <label class="field">
            ${t("supplies.kind")}
            <select @change=${(e: Event) => this.set("kind", (e.target as HTMLSelectElement).value as SupplyKind)}>
              ${SUPPLY_KINDS.map((k) => html`<option value=${k} ?selected=${k === d.kind}>${enumLabel("supplyKind", k)}</option>`)}
            </select>
          </label>
          ${pack
            ? html`<label class="field">
                  ${t("supplies.rhLabel")}
                  <input type="number" inputmode="numeric" min="40" max="90" list="rh-choices" .value=${d.rh} @input=${input("rh")} />
                  <datalist id="rh-choices">${RH_CHOICES.map((rh) => html`<option value=${rh}></option>`)}</datalist>
                </label>
                <label class="field">
                  ${t("supplies.size")}
                  <input .value=${d.size} placeholder=${t("supplies.sizePlaceholder")} @input=${input("size")} />
                </label>`
            : nothing}
          <label class="field wide">
            ${t("supplies.name")}
            <input .value=${d.name} placeholder=${this.defaultName() || t("supplies.namePlaceholder")} @input=${input("name")} />
          </label>
          <label class="field">
            ${t("supplies.count")}
            <input type="number" inputmode="numeric" min="0" .value=${d.count} @input=${input("count")} />
          </label>
          <label class="field">
            ${t("supplies.unit")}
            <input .value=${d.unit} placeholder=${countText({ count: 2, unit: "", kind: d.kind }).replace(/^2\s*/, "")} @input=${input("unit")} />
          </label>
          <label class="field">
            ${t("supplies.threshold")}
            <input type="number" inputmode="numeric" min="0" placeholder=${t("supplies.optional")} .value=${d.threshold} @input=${input("threshold")} />
          </label>
        </div>
        <p class="muted">${t("supplies.thresholdHelp")}</p>
        <label class="field">
          ${t("supplies.note")}
          <textarea .value=${d.note} @input=${input("note")}></textarea>
        </label>
      </div>
      ${this._error ? html`<div class="error-box">${this._error}</div>` : nothing}
      <div class="actions">
        ${this.supplyId ? html`<button class="danger" ?disabled=${this._busy} @click=${this.deleteSupply}>${t("common.delete")}</button>` : nothing}
        <span class="grow"></span>
        <button @click=${() => back(this)}>${t("common.cancel")}</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>${this.supplyId ? t("common.save") : t("supplies.add")}</button>
      </div>
    `;
  }

  private values(): SupplyValues | undefined {
    const d = this._d;
    const name = d.name.trim() || this.defaultName();
    if (!name) return void (this._error = t("supplies.nameMissing"));
    const whole = (raw: string) => (raw.trim() === "" ? null : Math.max(0, Math.round(Number(raw))));
    const count = whole(d.count) ?? 0;
    const threshold = whole(d.threshold);
    if (Number.isNaN(count) || Number.isNaN(threshold)) return void (this._error = t("supplies.notANumber"));
    return {
      name,
      kind: d.kind,
      rh: d.kind === "humidity_pack" ? whole(d.rh) : null,
      size: d.kind === "humidity_pack" ? d.size.trim() : "",
      count,
      unit: d.unit.trim(),
      low_stock_threshold: threshold,
      note: d.note.trim(),
    };
  }

  private save = async () => {
    this._error = "";
    const values = this.values();
    if (!values) return;
    this._busy = true;
    try {
      if (this.supplyId) await suppliesApi.update(this.hass, this.supplyId, values);
      else await suppliesApi.add(this.hass, values);
      back(this);
    } catch (err) {
      this._error = errorText(err);
    } finally {
      this._busy = false;
    }
  };

  private deleteSupply = async () => {
    if (!this.supplyId || !confirm(t("supplies.confirmDelete", { name: this._d.name }))) return;
    this._busy = true;
    try {
      await suppliesApi.remove(this.hass, this.supplyId);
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
      .actions .grow {
        flex: 1;
      }
    `,
  ];
}
define("vitola-supply-form", VitolaSupplyForm);
