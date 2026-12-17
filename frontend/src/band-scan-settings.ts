// Settings → Band scan (SPEC §8): which AI Task entity reads bands, and what is sent.

import { define } from "./define";
import { LitElement, html, css, nothing, type PropertyValues } from "lit";
import { api, type BandScanStatus, type Hass, type Settings } from "./api";
import { errorText, t } from "./format";
import { shared } from "./styles";

const DEFAULT = "";

export class VitolaBandScanSettings extends LitElement {
  static properties = {
    hass: { attribute: false },
    settings: { attribute: false },
    _status: { state: true },
    _error: { state: true },
  };
  hass!: Hass;
  settings!: Settings;
  _status?: BandScanStatus;
  _error = "";

  protected willUpdate(changed: PropertyValues) {
    // Settings change → the entity it would use may change too.
    if (changed.has("settings")) {
      api
        .bandScanStatus(this.hass)
        .then((s) => (this._status = s))
        .catch(() => (this._status = undefined));
    }
  }

  private async save(values: Partial<Settings>) {
    this._error = "";
    try {
      await api.settings(this.hass, values);
    } catch (err) {
      this._error = errorText(err);
    }
  }

  private needed(status: BandScanStatus) {
    switch (status.reason) {
      case "no_ai_task":
      case "no_entity":
        return t("bandScan.needsEntity");
      case "entity_missing":
        return t("bandScan.entityMissing");
      case "pick_entity":
        return t("bandScan.pickEntity");
      default:
        return "";
    }
  }

  render() {
    const s = this.settings;
    const status = this._status;
    const enabled = s.band_scan ?? true;
    const entities = status?.entities ?? [];
    const picked = s.band_scan_entity ?? DEFAULT;
    const needed = status ? this.needed(status) : "";
    return html`<div class="card">
      <h3>${t("bandScan.title")}</h3>
      <label class="check">
        <input
          type="checkbox"
          .checked=${enabled}
          @change=${(e: Event) => this.save({ band_scan: (e.target as HTMLInputElement).checked })}
        />
        ${t("bandScan.showToggle")}
      </label>
      ${entities.length
        ? html`<div class="fields">
            <label class="field">
              ${t("bandScan.entity")}
              <select
                @change=${(e: Event) => this.save({ band_scan_entity: (e.target as HTMLSelectElement).value || null })}
              >
                <option value=${DEFAULT} ?selected=${picked === DEFAULT}>${t("bandScan.haDefault")}</option>
                ${entities.map(
                  (en) => html`<option value=${en.entity_id} ?selected=${picked === en.entity_id}>${en.name}</option>`,
                )}
                ${picked && !entities.some((en) => en.entity_id === picked)
                  ? html`<option value=${picked} selected>${t("bandScan.missing", { entity: picked })}</option>`
                  : nothing}
              </select>
            </label>
          </div>`
        : nothing}
      ${enabled && needed ? html`<p>${needed}</p>` : nothing}
      <p class="muted">${t("bandScan.privacy")}</p>
      ${this._error ? html`<div class="error-box">${this._error}</div>` : nothing}
    </div>`;
  }

  static styles = [
    shared,
    css`
      :host {
        display: block;
      }
      h3 {
        margin-top: 0;
      }
      .check {
        display: flex;
        align-items: center;
        gap: 8px;
      }
      .check input {
        width: 20px;
        height: 20px;
        flex: none;
      }
    `,
  ];
}
define("vitola-band-scan-settings", VitolaBandScanSettings);
