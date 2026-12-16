// Settings → Guests: the remembered names, to rename, merge or forget (SPEC §4b).

import { define } from "./define";
import { LitElement, html, css, nothing } from "lit";
import type { Hass, Index } from "./api";
import { errorText } from "./format";
import { gatheringApi, gatherings, guests, type Guest } from "./gathering-api";
import { shared } from "./styles";

export class VitolaGuestList extends LitElement {
  static properties = {
    hass: { attribute: false },
    index: { attribute: false },
    _open: { state: true },
    _name: { state: true },
    _into: { state: true },
    _error: { state: true },
    _busy: { state: true },
  };
  hass!: Hass;
  index!: Index;
  /** The guest being edited. */
  _open = "";
  _name = "";
  _into = "";
  _error = "";
  _busy = false;

  render() {
    const list = guests(this.index);
    return html`<div class="card">
      <h3>Guests</h3>
      <p class="muted">Names of people you smoked with, so you can pick them again. Names only: they stay on this Home Assistant and are never sent anywhere.</p>
      ${list.length ? list.map((g) => this.renderGuest(g, list)) : html`<p class="muted">None yet. Add one with "Smoking with others" when you log a smoke.</p>`}
      ${this._error ? html`<div class="error-box">${this._error}</div>` : nothing}
    </div>`;
  }

  private renderGuest(g: Guest, list: Guest[]) {
    const times = gatherings(this.index).filter((x) => x.people.some((p) => p.guest_id === g.id)).length;
    if (this._open !== g.id) {
      return html`<div class="line" @click=${() => {
        this._open = g.id;
        this._name = g.name;
        this._into = "";
        this._error = "";
      }}>
        <span class="grow">${g.name}</span>
        <span class="muted">${times} ${times === 1 ? "time" : "times"}</span>
      </div>`;
    }
    const others = list.filter((x) => x.id !== g.id);
    return html`<div class="edit">
      <div class="row">
        <input class="grow" aria-label="Name" .value=${this._name} @input=${(e: InputEvent) => (this._name = (e.target as HTMLInputElement).value)} />
        <button ?disabled=${this._busy || !this._name.trim() || this._name.trim() === g.name} @click=${() => this.run(() => gatheringApi.renameGuest(this.hass, g.id, this._name))}>Rename</button>
      </div>
      ${others.length
        ? html`<div class="row">
            <select class="grow" aria-label="Same person as" @change=${(e: Event) => (this._into = (e.target as HTMLSelectElement).value)}>
              <option value="" ?selected=${!this._into}>Same person as…</option>
              ${others.map((o) => html`<option value=${o.id} ?selected=${this._into === o.id}>${o.name}</option>`)}
            </select>
            <button ?disabled=${this._busy || !this._into} @click=${() => this.run(() => gatheringApi.mergeGuest(this.hass, g.id, this._into))}>Merge</button>
          </div>`
        : nothing}
      <div class="row">
        <button class="danger" ?disabled=${this._busy} @click=${() => {
          if (confirm(`Forget ${g.name}? The name goes from every gathering and give-away; the sticks stay recorded as an unnamed guest.`)) {
            this.run(() => gatheringApi.forgetGuest(this.hass, g.id));
          }
        }}>Forget name</button>
        <span class="grow"></span>
        <button class="link" @click=${() => (this._open = "")}>Done</button>
      </div>
    </div>`;
  }

  private async run(job: () => Promise<unknown>) {
    this._busy = true;
    this._error = "";
    try {
      await job();
      this._open = "";
    } catch (err) {
      this._error = errorText(err);
    } finally {
      this._busy = false;
    }
  }

  static styles = [
    shared,
    css`
      .card > h3:first-child {
        margin-top: 0;
      }
      .line {
        display: flex;
        gap: 8px;
        padding: 10px 0;
        border-top: 1px solid var(--divider-color);
        cursor: pointer;
      }
      .edit {
        display: flex;
        flex-direction: column;
        gap: 8px;
        padding: 10px 0;
        border-top: 1px solid var(--divider-color);
      }
    `,
  ];
}
define("vitola-guest-list", VitolaGuestList);
