// Settings → Band scan (SPEC §8): which AI Task entity reads bands, and what is sent.

import { define } from "./define";
import { LitElement, html, css, nothing, type PropertyValues } from "lit";
import { api, type BandScanStatus, type Hass, type Settings } from "./api";
import { errorText } from "./format";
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
        return "Needs an AI Task entity that accepts images, set up in Home Assistant from an AI integration (Settings → Devices & services).";
      case "entity_missing":
        return "The picked AI Task entity is gone or unavailable. Pick another one.";
      case "pick_entity":
        return "Pick which AI Task entity reads bands, or set a preferred one in Settings → System → AI.";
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
      <h3>Band scan</h3>
      <label class="check">
        <input
          type="checkbox"
          .checked=${enabled}
          @change=${(e: Event) => this.save({ band_scan: (e.target as HTMLInputElement).checked })}
        />
        Show Scan band when adding a new cigar
      </label>
      ${entities.length
        ? html`<div class="fields">
            <label class="field">
              AI Task entity
              <select
                @change=${(e: Event) => this.save({ band_scan_entity: (e.target as HTMLSelectElement).value || null })}
              >
                <option value=${DEFAULT} ?selected=${picked === DEFAULT}>Home Assistant's default</option>
                ${entities.map(
                  (en) => html`<option value=${en.entity_id} ?selected=${picked === en.entity_id}>${en.name}</option>`,
                )}
                ${picked && !entities.some((en) => en.entity_id === picked)
                  ? html`<option value=${picked} selected>${picked} (missing)</option>`
                  : nothing}
              </select>
            </label>
          </div>`
        : nothing}
      ${enabled && needed ? html`<p>${needed}</p>` : nothing}
      <p class="muted">
        Only when you press Scan band: the band photo goes to the AI service you set up in Home Assistant, which may be a
        cloud service, and it suggests the brand, line, vitola name, wrapper and country printed on it. Vitola itself
        ships no AI and sends the photo nowhere else. Nothing is saved until you save the cigar.
      </p>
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
