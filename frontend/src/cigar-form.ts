// Edit a cigar's details.

import { define } from "./define";
import { LitElement, html, nothing } from "lit";
import { api, type Hass, type Index } from "./api";
import type { CigarValues } from "./cigar-fields";
import "./cigar-fields";
import { errorText, t } from "./format";
import { back } from "./nav";
import { shared } from "./styles";

export class VitolaCigarForm extends LitElement {
  static properties = {
    hass: { attribute: false },
    index: { attribute: false },
    cigarId: { attribute: false },
    _values: { state: true },
    _error: { state: true },
    _busy: { state: true },
  };
  hass!: Hass;
  index!: Index;
  cigarId!: string;
  _values?: CigarValues;
  _error = "";
  _busy = false;

  connectedCallback() {
    super.connectedCallback();
    if (this._values) return;
    const cigar = this.index.cigars.get(this.cigarId);
    if (cigar) {
      const { id, created_at, updated_at, ...rest } = cigar;
      this._values = { ...rest };
    }
  }

  render() {
    if (!this._values) return html`<div class="card">${t("cigarForm.deleted")}</div>`;
    return html`
      <div class="card">
        <vitola-cigar-fields
          .hass=${this.hass}
          .settings=${this.index.settings}
          .values=${this._values}
          @change=${(e: Event) => (this._values = (e.target as any).values)}
        ></vitola-cigar-fields>
      </div>
      ${this._error ? html`<div class="error-box">${this._error}</div>` : nothing}
      <div class="actions">
        <button @click=${() => back(this)}>${t("common.cancel")}</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>${t("common.save")}</button>
      </div>
    `;
  }

  private save = async () => {
    if (!this._values?.brand?.trim()) return void (this._error = t("cigarForm.needsBrand"));
    this._busy = true;
    this._error = "";
    try {
      const { created_by, ...values } = this._values as CigarValues & { created_by?: string };
      await api.update(this.hass, "cigar", this.cigarId, values);
      back(this);
    } catch (err) {
      this._error = errorText(err);
    } finally {
      this._busy = false;
    }
  };

  static styles = [shared];
}
define("vitola-cigar-form", VitolaCigarForm);
