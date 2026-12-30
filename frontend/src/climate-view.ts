// A humidor's climate history (SPEC §5a): humidity and temperature graphs over a
// chosen period, with the stability figure in plain words.

import { define } from "./define";
import { LitElement, html, css, nothing, type PropertyValues } from "lit";
import type { Hass, Index } from "./api";
import {
  CLIMATE_PERIODS,
  climateApi,
  periodLabel,
  runningLowText,
  sensorProblem,
  stabilityText,
  type ClimatePeriod,
  type HumidorClimate,
  type SensorClimate,
} from "./climate-api";
import "./calibrate";
import "./climate-graph";
import { doorText } from "./door";
import { dateText, errorText, t } from "./format";
import { navigate } from "./nav";
import { leftOutText, pauseOf, pausesKey, steadyText } from "./pause";
import { canPause } from "./pause-sheet";
import { recoveryNotes, recoveryText } from "./recovery";
import { segmented } from "./segmented";
import { shared } from "./styles";

export class VitolaClimateView extends LitElement {
  static properties = {
    hass: { attribute: false },
    index: { attribute: false },
    humidorId: { attribute: false },
    _period: { state: true },
    _climate: { state: true },
    _error: { state: true },
    _loading: { state: true },
    _pausing: { state: true },
  };
  hass!: Hass;
  index!: Index;
  humidorId!: string;
  _period: ClimatePeriod = "7d";
  _climate: HumidorClimate | null = null;
  _error = "";
  _loading = false;
  /** The pause sheet is open. */
  _pausing = false;
  private _loadedKey = "";
  private _request = 0;

  protected willUpdate(changed: PropertyValues) {
    // Reload when the period, the humidor or its sensors and target change; not on every state update.
    const h = this.index?.humidors.get(this.humidorId);
    const key = h
      ? [h.id, this._period, h.humidity_entity, h.temperature_entity, h.target_humidity_min, h.target_humidity_max, h.humidification_changed_on, h.calibrations?.length ?? 0, pausesKey(h), h.door_entity].join("|")
      : "";
    if (key && key !== this._loadedKey && (changed.has("index") || changed.has("_period") || changed.has("humidorId"))) {
      this._loadedKey = key;
      this.load();
    }
  }

  private async load() {
    const request = ++this._request;
    this._loading = true;
    this._error = "";
    try {
      const climate = await climateApi.history(this.hass, this.humidorId, this._period);
      if (request === this._request) this._climate = climate;
    } catch (err) {
      if (request === this._request) this._error = errorText(err);
    } finally {
      if (request === this._request) this._loading = false;
    }
  }

  render() {
    const humidor = this.index.humidors.get(this.humidorId);
    if (!humidor) return html`<div class="card">${t("climate.deleted")}</div>`;
    const climate = this._climate?.period === this._period && this._climate.humidor_id === humidor.id ? this._climate : null;
    const running = pauseOf(humidor);
    return html`
      <div class="card">
        <div class="row">
          <h2 class="grow">${humidor.name}</h2>
          ${canPause(humidor, this.index.readOnly) && !running
            ? html`<button class="link" aria-expanded=${this._pausing ? "true" : "false"} @click=${() => (this._pausing = !this._pausing)}>
                ${t("pause.pause")}
              </button>`
            : nothing}
          ${this.index.readOnly
            ? nothing
            : html`<button class="link" @click=${() => navigate(this, { view: "humidor-form", id: humidor.id })}>${t("common.edit")}</button>`}
        </div>
        <vitola-pause
          .hass=${this.hass}
          .humidor=${humidor}
          .readOnly=${this.index.readOnly}
          .open=${this._pausing}
          @vitola-pause-closed=${() => (this._pausing = false)}
        ></vitola-pause>
        ${running?.reason === "seasoning" && climate?.in_target_since
          ? html`<p class="figure steady">${steadyText(climate.in_target_since)}</p>`
          : nothing}
        ${segmented(CLIMATE_PERIODS, this._period, (p) => p && (this._period = p), {
          clearable: false,
          label: (p) => periodLabel(p),
        })}
        ${humidor.humidification_low
          ? html`<p class="bad">${runningLowText(humidor, true)}</p>
              <p class="muted small">${t("climate.runningLowMaybe")}</p>`
          : nothing}
        ${this._error ? html`<div class="error-box">${this._error}</div>` : nothing}
        ${climate ? this.renderClimate(climate) : html`<p class="muted">${this._loading ? t("common.loading") : ""}</p>`}
      </div>
      ${(humidor.humidity_entity || humidor.temperature_entity) && !this.index.readOnly
        ? html`<vitola-calibrate .hass=${this.hass} .humidor=${humidor}></vitola-calibrate>`
        : nothing}
    `;
  }

  private renderClimate(climate: HumidorClimate) {
    if (climate.status === "no_sensor") {
      return html`<p class="muted">${t("climate.noSensor")}</p>`;
    }
    if (climate.status === "no_recorder") {
      return html`<p class="muted">${t("climate.noRecorder")}</p>`;
    }
    const changed = climate.humidification_changed_on;
    return html`
      ${climate.humidity ? this.renderSensor(climate, climate.humidity, "humidity") : nothing}
      ${climate.temperature ? this.renderSensor(climate, climate.temperature, "temperature") : nothing}
      ${climate.paused && [climate.humidity, climate.temperature].some((s) => s?.figures)
        ? html`<p class="muted small">${leftOutText(climate.paused)}</p>`
        : nothing}
      ${climate.door
        ? html`<h3>${t("door.title")}</h3>
            <p class="figure">
              ${doorText(
                this.hass,
                climate.door,
                climate.period,
                climate.start,
                [climate.humidity, climate.temperature].some((s) => s?.points?.length),
              )}
            </p>`
        : nothing}
      ${climate.door?.recovery
        ? html`<h3>${t("recovery.title")}</h3>
            <p class="figure">${recoveryText(climate.door.recovery)}</p>
            <p class="muted small">${recoveryNotes(climate.door.recovery, climate.door.figures?.data_from)}</p>`
        : nothing}
      ${changed
        ? html`<p class="muted small">
            ${new Date(changed + "T00:00:00").getTime() >= new Date(climate.start).getTime()
              ? t("climate.humidificationChangedMarked", { date: dateText(this.hass, changed) })
              : t("climate.humidificationChanged", { date: dateText(this.hass, changed) })}
          </p>`
        : nothing}
      ${[climate.humidity, climate.temperature].some((s) => s?.source === "statistics" && s.figures)
        ? html`<p class="muted small">
            ${climate.period === "1y" ? t("climate.statisticsDaily") : t("climate.statisticsHourly")}
          </p>`
        : nothing}
    `;
  }

  private renderSensor(climate: HumidorClimate, sensor: SensorClimate, kind: "humidity" | "temperature") {
    const title = kind === "humidity" ? t("climate.humidity") : t("climate.temperature");
    if (!sensor.points?.length) {
      return html`<h3>${title}</h3>
        <p class="muted">${sensorProblem(sensor, climate.period) || t("climate.noHistoryYet", { entity: sensor.entity_id })}</p>`;
    }
    return html`
      <h3>${title}</h3>
      <vitola-climate-graph
        .points=${sensor.points}
        .period=${climate.period}
        .start=${climate.start}
        .end=${climate.end}
        .unit=${sensor.unit}
        .band=${kind === "humidity" ? climate.target : null}
        .marker=${kind === "humidity" ? climate.humidification_changed_on : null}
        .openings=${climate.door?.openings ?? []}
        .visits=${climate.door?.visits ?? []}
        .pauses=${climate.pauses ?? []}
        .locale=${this.hass.locale?.language || this.hass.language}
        .color=${kind === "humidity" ? "var(--primary-color)" : "var(--warning-color, #ff9800)"}
        .label=${kind === "humidity"
          ? t("climate.graphLabelTarget", { min: climate.target.min, max: climate.target.max })
          : climate.humidity?.points?.length
            ? "" // said once, above the humidity graph
            : t("climate.graphLabel")}
        .heading=${title}
      ></vitola-climate-graph>
      <p class="figure">${sensor.figures ? stabilityText(this.hass, climate, sensor, kind) : climate.paused ? t("pause.allPaused") : ""}</p>
    `;
  }

  static styles = [
    shared,
    css`
      .segmented {
        margin: 12px 0 4px;
      }
      .segmented {
        flex-wrap: nowrap;
      }
      .segmented button {
        flex: 1;
        min-height: 40px;
        padding: 6px 4px;
        white-space: nowrap;
      }
      .figure {
        margin: 8px 0 4px;
        line-height: 1.45;
      }
      .small {
        font-size: 13px;
      }
    `,
  ];
}
define("vitola-climate-view", VitolaClimateView);
