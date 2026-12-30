// "Goes with" on a cigar's page (SPEC §13.3): up to three kinds of drink, each with why, and what they
// were chosen by. The server works them out each time (`vitola/pairing/suggest`), the viewer's own
// smokes first; nothing about it is stored.

import { define } from "./define";
import { LitElement, html, css, nothing } from "lit";
import type { Hass, Index } from "./api";
import { capital, drinksApi, type Pairing } from "./drinks-api";
import { errorText, t, textOf } from "./format";
import { shared } from "./styles";

export class VitolaCigarPairing extends LitElement {
  static properties = {
    hass: { attribute: false },
    index: { attribute: false },
    cigarId: { attribute: false },
    _result: { state: true },
    _error: { state: true },
  };
  hass!: Hass;
  index!: Index;
  cigarId!: string;
  _result?: Pairing;
  _error = "";
  private _asked = 0;

  protected updated(changed: Map<string, unknown>) {
    if (changed.has("index") || changed.has("cigarId")) this.load();
  }

  private async load() {
    const ask = ++this._asked;
    try {
      const result = await drinksApi.suggest(this.hass, this.cigarId);
      if (ask !== this._asked) return;
      this._result = result;
      this._error = "";
    } catch (err) {
      if (ask === this._asked) this._error = errorText(err);
    }
  }

  render() {
    const r = this._result;
    if (!r && !this._error) return nothing;
    return html`<div class="card">
      <h3>${t("pairing.title")}</h3>
      ${this._error
        ? html`<div class="error-box">${this._error}</div>`
        : r!.suggestions.length
          ? html`<ul>${r!.suggestions.map((s) => html`<li>${capital(textOf(s.reason))}</li>`)}</ul>
              <p class="muted">${textOf(r!.water)}</p>
              <p class="muted">${textOf(r!.how)}</p>`
          : html`<p class="muted">${textOf(r!.message)}</p>`}
    </div>`;
  }

  static styles = [
    shared,
    css`
      h3 {
        margin-top: 0;
      }
      ul {
        list-style: none;
        margin: 0 0 8px;
        padding: 0;
      }
      li {
        padding: 8px 0;
        border-bottom: 1px solid var(--divider-color);
      }
      li:last-child {
        border-bottom: none;
      }
      p {
        font-size: 13px;
        margin: 4px 0 0;
      }
    `,
  ];
}
define("vitola-cigar-pairing", VitolaCigarPairing);
