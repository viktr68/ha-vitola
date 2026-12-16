// On each humidor card: "Last counted …", and Count / Resume to start a stock count (SPEC §9g).

import { define } from "./define";
import { LitElement, html, css, nothing } from "lit";
import type { Hass, Humidor, Index } from "./api";
import { agoText, countApi, lastCountOf, openCountOf, scopeText } from "./count-api";
import { errorText } from "./format";
import { navigate } from "./nav";
import { shared } from "./styles";

export class VitolaCountStart extends LitElement {
  static properties = {
    hass: { attribute: false },
    index: { attribute: false },
    humidor: { attribute: false },
    _open: { state: true },
    _busy: { state: true },
    _error: { state: true },
  };
  hass!: Hass;
  index!: Index;
  humidor!: Humidor;
  _open = false;
  _busy = false;
  _error = "";

  render() {
    const h = this.humidor;
    const open = openCountOf(this.index, h.id);
    const last = lastCountOf(this.index, h.id);
    return html`
      <div class="row bar">
        <span class="muted grow">
          ${open
            ? html`Count open since ${agoText(this.hass, open.started_at)}`
            : last
              ? html`Last counted ${agoText(this.hass, last.applied_at)}${last.shelf ? ` (${last.shelf})` : ""}`
              : "Never counted"}
        </span>
        ${open
          ? html`<button class="primary" @click=${() => navigate(this, { view: "count", id: open.id })}>Resume count</button>`
          : html`<button aria-expanded=${this._open ? "true" : "false"} @click=${() => (this._open = !this._open)}>Count</button>`}
      </div>
      ${this._open && !open
        ? html`<div class="sheet" role="menu">
            <p class="muted">Count what's really there, shelf by shelf. Nothing changes until you apply it.</p>
            <button class="choice" role="menuitem" ?disabled=${this._busy} @click=${() => this.start(null)}>
              Whole humidor
            </button>
            ${h.shelves.map(
              (shelf) => html`<button class="choice" role="menuitem" ?disabled=${this._busy} @click=${() => this.start(shelf)}>
                Shelf ${shelf}
              </button>`,
            )}
            ${last || this.index.data.counts?.some((c) => c.humidor_id === h.id && c.status !== "open")
              ? html`<button class="link" @click=${() => navigate(this, { view: "count-history", humidorId: h.id })}>
                  Past counts
                </button>`
              : nothing}
            ${this._error ? html`<div class="error-box">${this._error}</div>` : nothing}
          </div>`
        : nothing}
      ${open
        ? html`<div class="muted small">${scopeText(open)} · ${open.rows.filter((r) => r.counted != null).length} of ${open.rows.length} counted</div>`
        : nothing}
    `;
  }

  private async start(shelf: string | null) {
    this._busy = true;
    this._error = "";
    try {
      const { count } = await countApi.start(this.hass, this.humidor.id, shelf);
      navigate(this, { view: "count", id: count.id });
    } catch (err) {
      this._error = errorText(err);
    } finally {
      this._busy = false;
    }
  }

  static styles = [
    shared,
    css`
      .bar {
        margin-top: 8px;
      }
      .sheet {
        display: flex;
        flex-direction: column;
        gap: 8px;
        margin-top: 8px;
        padding: 12px;
        border-radius: 12px;
        background: var(--secondary-background-color);
      }
      .sheet p {
        margin: 0 0 4px;
      }
      .choice {
        min-height: 48px;
        text-align: left;
        color: var(--primary-text-color);
        background: var(--card-background-color);
        border-radius: 12px;
      }
      .sheet .link {
        align-self: flex-start;
      }
      .small {
        font-size: 13px;
        margin-top: 2px;
      }
    `,
  ];
}
define("vitola-count-start", VitolaCountStart);
