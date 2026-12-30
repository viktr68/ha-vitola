// Calibrate a humidor's hygrometer (SPEC §5b), on its Climate screen: pick a test,
// read the sensor, save the offset; the calibrations so far and the reminder.

import { define } from "./define";
import { LitElement, html, css, nothing } from "lit";
import { api, type Calibration, type Hass, type Humidor } from "./api";
import { valueText } from "./climate-api";
import { errorText, t } from "./format";
import { pauseApi, pauseLine, pauseOf, TEST_HOURS } from "./pause";
import { segmented } from "./segmented";
import { shared } from "./styles";

type Quantity = "humidity" | "temperature";
const BOVEDA = [62, 65, 69, 72];
const HUMIDITY_KINDS = ["salt_75", ...BOVEDA.map((p) => `boveda_${p}`), "reference", "manual"];
const TEMPERATURE_KINDS = ["temperature", "manual_temperature"];
/** More than this far from the reference: ask before saving. */
const FAR_OFF = 8;

interface Reading {
  entity_id: string;
  unit: string | null;
  reading: number | null;
  minutes: number;
  source: "history" | "current" | null;
}

/** The test's humidity, for salt and Boveda. */
const testHumidity = (kind: string): number | null =>
  kind === "salt_75" ? 75 : kind.startsWith("boveda_") ? Number(kind.slice(7)) : null;

export function kindLabel(kind: string): string {
  if (kind === "salt_75") return t("calibration.kindSalt");
  if (kind.startsWith("boveda_")) return t("calibration.kindBoveda", { percent: kind.slice(7) });
  if (kind === "reference") return t("calibration.kindReference");
  if (kind === "temperature") return t("calibration.kindTemperature");
  return t("calibration.kindManual");
}

/** +3.4% / −0.5°C */
export function signed(value: number, unit: string | null): string {
  const text = valueText(Math.abs(value), unit);
  return value < 0 ? `−${text}` : `+${text}`;
}

export class VitolaCalibrate extends LitElement {
  static properties = {
    hass: { attribute: false },
    humidor: { attribute: false },
    _open: { state: true },
    _quantity: { state: true },
    _kind: { state: true },
    _reference: { state: true },
    _reading: { state: true },
    _offset: { state: true },
    _busy: { state: true },
    _pause: { state: true },
    _error: { state: true },
  };
  hass!: Hass;
  humidor!: Humidor;
  _open = false;
  _quantity: Quantity = "humidity";
  _kind = "boveda_69";
  _reference = "";
  _reading: Reading | null = null;
  _offset = "";
  _busy = false;
  /** "Pause alerts while the sensor is in the test" (SPEC §13.2). */
  _pause = true;
  _error = "";

  private unit(quantity: Quantity): string | null {
    if (quantity === "humidity") return "%";
    const id = this.humidor.temperature_entity;
    return (id && this.hass.states[id]?.attributes.unit_of_measurement) || null;
  }

  private quantities(): Quantity[] {
    const out: Quantity[] = [];
    if (this.humidor.humidity_entity) out.push("humidity");
    if (this.humidor.temperature_entity) out.push("temperature");
    return out;
  }

  private start() {
    const quantity = this.quantities()[0];
    this._open = true;
    this.pickQuantity(quantity);
  }

  private pickQuantity(quantity: Quantity) {
    this._quantity = quantity;
    this.pickKind(quantity === "humidity" ? this.nearestBoveda() : "temperature");
  }

  /** The Boveda pack nearest the humidor's target: the better reference. */
  private nearestBoveda(): string {
    const target = (this.humidor.target_humidity_min + this.humidor.target_humidity_max) / 2;
    const best = BOVEDA.reduce((a, b) => (Math.abs(b - target) < Math.abs(a - target) ? b : a));
    return `boveda_${best}`;
  }

  private pickKind(kind: string) {
    this._kind = kind;
    this._reading = null;
    this._offset = "";
    this._error = "";
    const test = testHumidity(kind);
    this._reference = test == null ? "" : String(test);
  }

  private get typedOffset(): boolean {
    return this._kind === "manual" || this._kind === "manual_temperature";
  }

  private suggest() {
    const reference = parseFloat(this._reference);
    const reading = this._reading?.reading;
    if (reading == null || isNaN(reference)) return;
    this._offset = String(Math.round((reference - reading) * 10) / 10);
  }

  private read = async () => {
    this._busy = true;
    this._error = "";
    try {
      this._reading = await this.hass.callWS<Reading>({
        type: "vitola/calibration/reading",
        humidor_id: this.humidor.id,
        quantity: this._quantity,
      });
      this.suggest();
    } catch (err) {
      this._error = errorText(err);
    } finally {
      this._busy = false;
    }
  };

  private startTest = async () => {
    this._busy = true;
    this._error = "";
    try {
      await pauseApi.pause(this.hass, this.humidor.id, "calibrating", { hours: TEST_HOURS });
    } catch (err) {
      this._error = errorText(err);
    } finally {
      this._busy = false;
    }
  };

  private save = async () => {
    const offset = parseFloat(this._offset.replace(",", "."));
    if (isNaN(offset)) return;
    const unit = this.unit(this._quantity);
    if (this._quantity === "humidity" && Math.abs(offset) > FAR_OFF && !confirm(t("calibration.farOff", { offset: signed(offset, unit) })))
      return;
    const kind = this._kind === "manual_temperature" ? "temperature" : this._kind;
    const values: Record<string, unknown> = { type: "vitola/calibration/save", humidor_id: this.humidor.id, kind, offset };
    if (!this.typedOffset) {
      if (this._reference !== "") values.reference = parseFloat(this._reference.replace(",", "."));
      if (this._reading?.reading != null) values.reading = this._reading.reading;
    }
    this._busy = true;
    this._error = "";
    try {
      await this.hass.callWS({ ...values });
      this._open = false;
    } catch (err) {
      this._error = errorText(err);
    } finally {
      this._busy = false;
    }
  };

  private async removeEntry(entry: Calibration) {
    if (!confirm(t("calibration.confirmRemove", { date: this.when(entry.on) }))) return;
    try {
      await this.hass.callWS({ type: "vitola/calibration/remove", humidor_id: this.humidor.id, on: entry.on });
    } catch (err) {
      this._error = errorText(err);
    }
  }

  private async setReminder(months: number | null) {
    try {
      await api.update(this.hass, "humidor", this.humidor.id, { calibration_reminder_months: months });
    } catch (err) {
      this._error = errorText(err);
    }
  }

  private when(iso: string): string {
    return new Date(iso).toLocaleDateString(this.hass.locale?.language || this.hass.language, {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  }

  private status(quantity: Quantity) {
    const h = this.humidor;
    const offset = (quantity === "humidity" ? h.humidity_offset : h.temperature_offset) ?? 0;
    const what = quantity === "humidity" ? t("calibration.humidity") : t("calibration.temperature");
    if (!offset) return t("calibration.notCorrected", { what });
    const latest = [...(h.calibrations ?? [])].reverse().find((c) => (c.kind === "temperature") === (quantity === "temperature"));
    const text = signed(offset, this.unit(quantity));
    return latest ? t("calibration.corrected", { what, offset: text, date: this.when(latest.on) }) : t("calibration.correctedAlways", { what, offset: text });
  }

  render() {
    const h = this.humidor;
    const entries = [...(h.calibrations ?? [])].reverse();
    const months = h.calibration_reminder_months ?? null;
    return html`<div class="card">
      <h3>${t("calibration.title")}</h3>
      ${this.quantities().map((q) => html`<p class="status">${this.status(q)}</p>`)}
      ${this._open ? this.renderFlow() : html`<button @click=${() => this.start()}>${t("calibration.calibrate")}</button>`}
      ${this._error ? html`<div class="error-box">${this._error}</div>` : nothing}
      ${entries.length
        ? html`<h4>${t("calibration.history")}</h4>
            <ul>
              ${entries.map((c, i) => {
                const quantity: Quantity = c.kind === "temperature" ? "temperature" : "humidity";
                const unit = this.unit(quantity);
                const latest = entries.findIndex((e) => (e.kind === "temperature") === (quantity === "temperature")) === i;
                return html`<li class="row">
                  <span class="grow">
                    ${t("calibration.entry", { date: this.when(c.on), kind: kindLabel(c.kind), offset: signed(c.offset, unit) })}
                    ${c.reference != null && c.reading != null
                      ? html`<span class="muted small">
                          (${t("calibration.entryNumbers", { reference: valueText(c.reference, unit), reading: valueText(c.reading, unit) })})</span
                        >`
                      : nothing}
                  </span>
                  ${latest ? html`<button class="link danger" @click=${() => this.removeEntry(c)}>${t("calibration.removeLatest")}</button>` : nothing}
                </li>`;
              })}
            </ul>`
        : nothing}
      ${h.humidity_entity
        ? html`<div class="row wrap reminder">
              <label class="check">
                <input type="checkbox" .checked=${months != null} @change=${(e: Event) => this.setReminder((e.target as HTMLInputElement).checked ? 6 : null)} />
                ${t("calibration.reminder")}
              </label>
              ${months != null
                ? html`<label class="field every">
                    ${t("calibration.reminderEvery")}
                    <input
                      type="number"
                      min="1"
                      max="60"
                      .value=${String(months)}
                      @change=${(e: Event) => {
                        const n = parseInt((e.target as HTMLInputElement).value, 10);
                        if (n >= 1 && n <= 60) this.setReminder(n);
                      }}
                    />
                  </label>`
                : nothing}
            </div>
            ${months != null ? html`<p class="muted small">${t("calibration.reminderHelp")}</p>` : nothing}`
        : nothing}
    </div>`;
  }

  private renderFlow() {
    const quantities = this.quantities();
    const kinds = this._quantity === "humidity" ? HUMIDITY_KINDS : TEMPERATURE_KINDS;
    const unit = this.unit(this._quantity);
    const test = testHumidity(this._kind);
    const needsReference = this._kind === "reference" || this._kind === "temperature";
    const how = this._kind === "salt_75"
      ? t("calibration.howSalt")
      : test != null
        ? t("calibration.howBoveda", { percent: test })
        : this._kind === "reference"
          ? t("calibration.howReference")
          : this._kind === "temperature"
            ? t("calibration.howThermometer")
            : t("calibration.howManual");
    const reading = this._reading;
    return html`<div class="flow">
      ${quantities.length > 1
        ? html`<div class="label">${t("calibration.which")}</div>
            ${segmented(quantities, this._quantity, (q) => q && this.pickQuantity(q), {
              clearable: false,
              label: (q) => (q === "humidity" ? t("calibration.humidity") : t("calibration.temperature")),
            })}`
        : nothing}
      <label class="field">
        ${t("calibration.test")}
        <select @change=${(e: Event) => this.pickKind((e.target as HTMLSelectElement).value)}>
          ${kinds.map(
            (k) => html`<option value=${k} ?selected=${k === this._kind}>
              ${k === "temperature" ? t("calibration.kindThermometer") : kindLabel(k)}
            </option>`,
          )}
        </select>
      </label>
      <p class="note">${t("calibration.appCorrects")}</p>
      <p>${how}</p>
      ${this._quantity === "humidity" && !this.typedOffset ? html`<p class="muted small">${t("calibration.bovedaBetter")}</p>` : nothing}
      ${this.typedOffset ? nothing : this.renderPause()}
      ${!this.typedOffset
        ? html`<div class="fields">
            ${needsReference
              ? html`<label class="field">
                  ${t("calibration.reference")}${unit ? ` (${unit})` : ""}
                  <input
                    type="number"
                    inputmode="decimal"
                    step="0.1"
                    .value=${this._reference}
                    @input=${(e: InputEvent) => {
                      this._reference = (e.target as HTMLInputElement).value;
                      this.suggest();
                    }}
                  />
                </label>`
              : nothing}
            <div class="field">
              &nbsp;
              <button ?disabled=${this._busy || (needsReference && this._reference === "")} @click=${this.read}>
                ${this._busy ? t("calibration.reading") : t("calibration.readNow")}
              </button>
            </div>
          </div>
          ${reading
            ? html`<p>
                ${reading.reading == null
                  ? t("calibration.noReading")
                  : reading.source === "history"
                    ? t("calibration.readHistory", { value: valueText(reading.reading, unit), count: reading.minutes })
                    : t("calibration.readCurrent", { value: valueText(reading.reading, unit) })}
              </p>`
            : nothing}`
        : nothing}
      ${this.typedOffset || reading?.reading != null
        ? html`<label class="field">
              ${t("calibration.offset")}${unit ? ` (${unit})` : ""}
              <input
                type="number"
                inputmode="decimal"
                step="0.1"
                .value=${this._offset}
                @input=${(e: InputEvent) => (this._offset = (e.target as HTMLInputElement).value)}
              />
            </label>
            <p class="muted small">${t("calibration.offsetHelp")}</p>`
        : nothing}
      <div class="actions">
        <span class="grow"></span>
        <button @click=${() => (this._open = false)}>${t("common.cancel")}</button>
        <button class="primary" ?disabled=${this._busy || isNaN(parseFloat(this._offset))} @click=${this.save}>
          ${t("calibration.save")}
        </button>
      </div>
    </div>`;
  }

  /** The alert during the test: paused, or the offer to. */
  private renderPause() {
    const h = this.humidor;
    const during = html`<p class="muted small">${t("calibration.duringTest")}</p>`;
    if (!h.humidity_entity) return nothing;
    const running = pauseOf(h);
    if (running) return html`<p>${pauseLine(this.hass, running)}</p>`;
    return html`${during}
      <div class="row wrap">
        <label class="check grow">
          <input type="checkbox" .checked=${this._pause} @change=${(e: Event) => (this._pause = (e.target as HTMLInputElement).checked)} />
          ${t("pause.duringTest")}
        </label>
        ${this._pause ? html`<button ?disabled=${this._busy} @click=${this.startTest}>${t("pause.startTest")}</button>` : nothing}
      </div>
      ${this._pause ? html`<p class="muted small">${t("pause.testHelp")}</p>` : nothing}`;
  }

  static styles = [
    shared,
    css`
      h3 {
        margin-top: 0;
      }
      h4 {
        margin: 16px 0 4px;
      }
      .status {
        margin: 4px 0;
      }
      .flow {
        border-top: 1px solid var(--divider-color);
        margin-top: 8px;
        padding-top: 8px;
      }
      .label {
        margin: 8px 0 4px;
      }
      .note {
        font-weight: 500;
      }
      .small {
        font-size: 13px;
      }
      ul {
        list-style: none;
        margin: 0;
        padding: 0;
      }
      li {
        padding: 4px 0;
      }
      .reminder {
        margin-top: 12px;
        gap: 16px;
        align-items: end;
      }
      .every {
        max-width: 140px;
      }
      .check {
        display: flex;
        gap: 8px;
        align-items: center;
        min-height: 40px;
      }
      .check input {
        width: auto;
        margin: 0;
      }
      .actions .grow {
        flex: 1;
      }
    `,
  ];
}
define("vitola-calibrate", VitolaCalibrate);
