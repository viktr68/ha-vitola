// Screen 1: one card per humidor with live climate, count and what's on each shelf and compartment.

import { define } from "./define";
import { LitElement, html, css, nothing } from "lit";
import { cigarPhotoId, type Hass, type Humidor, type Index } from "./api";
import { label } from "./format";
import { goneCard } from "./gone";
import { humidityOf, humidorCount, humidorLayout, temperatureOf, type ShelfLine } from "./layout";
import { navigate } from "./nav";
import "./photos";
import { shared } from "./styles";

export class VitolaHumidorsView extends LitElement {
  static properties = {
    hass: { attribute: false },
    index: { attribute: false },
    humidorId: { attribute: false },
    shelf: { attribute: false },
  };
  hass!: Hass;
  index!: Index;
  /** Set by a deep link (a label or tag, SPEC §9b): show this humidor alone, this shelf marked. */
  humidorId?: string;
  shelf?: string;

  protected firstUpdated() {
    this.renderRoot.querySelector(".marked")?.scrollIntoView({ block: "center" });
  }

  render() {
    if (this.humidorId) return this.renderOne(this.humidorId);
    const humidors = this.index.data.humidors.filter((h) => !h.archived);
    if (!humidors.length) {
      return html`<div class="card empty">
        <h2>Start with a humidor</h2>
        <p class="muted">
          Add your humidor, link its humidity and temperature sensors, then add the cigars in it.
        </p>
        <button class="primary" @click=${() => navigate(this, { view: "humidor-form" })}>Add humidor</button>
      </div>`;
    }
    const total = this.index.data.holdings.reduce((n, h) => n + h.quantity, 0);
    return html`
      <div class="row summary">
        <span class="muted grow">${total} sticks in ${humidors.length} ${humidors.length === 1 ? "humidor" : "humidors"}</span>
        <button class="link" @click=${() => navigate(this, { view: "humidor-form" })}>Add humidor</button>
      </div>
      ${humidors.map((h) => this.renderHumidor(h))}
    `;
  }

  private renderOne(id: string) {
    const h = this.index.humidors.get(id);
    if (!h) return goneCard(this, "This humidor is no longer in Vitola", "It was deleted, so the label or tag points nowhere now.");
    const missingShelf = this.shelf != null && !h.shelves.includes(this.shelf);
    return html`
      <div class="row summary">
        <span class="muted grow">${h.archived ? "Archived humidor" : ""}</span>
        <button class="link" @click=${() => navigate(this, { view: "humidors" }, true)}>All humidors</button>
      </div>
      ${missingShelf
        ? html`<div class="card notice">
            ${h.name} has no shelf called “${this.shelf}” any more; it was renamed or removed. Here is the whole humidor.
          </div>`
        : nothing}
      ${this.renderHumidor(h)}
    `;
  }

  private renderHumidor(h: Humidor) {
    const count = humidorCount(this.index, h);

    return html`<div class="card">
      <div class="row">
        <div class="grow">
          <h2>${h.name}</h2>
          ${label(h.type).toLowerCase() !== h.name.toLowerCase()
            ? html`<span class="muted">${label(h.type)}</span>`
            : nothing}
        </div>
        <button class="link" @click=${() => navigate(this, { view: "labels", humidorId: h.id })}>Labels</button>
        <button class="link" @click=${() => navigate(this, { view: "humidor-form", id: h.id })}>Edit</button>
      </div>
      <div class="stats">
        ${this.renderHumidity(h)} ${this.renderTemperature(h)}
        <div class="stat">
          <span class="value">${count}${h.capacity ? html`<small> / ${h.capacity}</small>` : nothing}</span>
          <span class="muted">sticks</span>
        </div>
      </div>
      ${humidorLayout(this.index, h).map(
        (shelf) => html`
          ${h.shelves.length
            ? html`<h3 class=${this.humidorId && this.shelf != null && shelf.name === this.shelf ? "marked" : ""}>${shelf.name || "No shelf"}</h3>`
            : nothing}
          ${shelf.loose.length || !shelf.compartments.length ? this.renderLines(shelf.loose) : nothing}
          ${shelf.compartments.map(
            (c) => html`<div class="compartment">
              <h4>${c.name}</h4>
              ${this.renderLines(c.lines)}
            </div>`,
          )}
        `,
      )}
      <div class="actions">
        <button @click=${() => navigate(this, { view: "purchase", humidorId: h.id })}>Add cigars here</button>
      </div>
    </div>`;
  }

  private renderLines(lines: ShelfLine[]) {
    if (!lines.length) return html`<div class="muted empty-shelf">Empty</div>`;
    const photo = (line: ShelfLine) => cigarPhotoId(this.index.cigars.get(line.cigarId));
    // Keep names lined up: once one line has a picture, the others get a blank of the same size.
    const anyPhoto = lines.some(photo);
    return lines.map(
        (line) => html`<div
          class="line"
          role="button"
          tabindex="0"
          @click=${() => navigate(this, { view: "cigar", id: line.cigarId })}
          @keydown=${(e: KeyboardEvent) => e.key === "Enter" && navigate(this, { view: "cigar", id: line.cigarId })}
        >
          ${anyPhoto
            ? photo(line)
              ? html`<vitola-photo class="thumb" .hass=${this.hass} .photoId=${photo(line)}></vitola-photo>`
              : html`<span class="thumb"></span>`
            : nothing}
          <span class="grow">${line.name}</span><span class="count">${line.count}</span>
        </div>`,
      );
  }

  private renderHumidity(h: Humidor) {
    const humidity = humidityOf(this.hass.states, h);
    if (!humidity) return nothing;
    const { value, out } = humidity;
    return html`<div class="stat">
      <span class="value ${out ? "bad" : ""}">${isNaN(value) ? "—" : `${Math.round(value)}%`}</span>
      <span class="muted">humidity · ${h.target_humidity_min}–${h.target_humidity_max}%</span>
    </div>`;
  }

  private renderTemperature(h: Humidor) {
    const temperature = temperatureOf(this.hass.states, h);
    if (!temperature) return nothing;
    const { value, unit } = temperature;
    return html`<div class="stat">
      <span class="value">${isNaN(value) ? "—" : `${Math.round(value * 10) / 10}${unit}`}</span>
      <span class="muted">temperature</span>
    </div>`;
  }

  static styles = [
    shared,
    css`
      .summary {
        margin: 0 4px 8px;
      }
      h3.marked {
        color: var(--primary-color);
        border-left: 4px solid var(--primary-color);
        padding-left: 8px;
      }
      .notice {
        color: var(--secondary-text-color);
      }
      .stats {
        display: flex;
        gap: 24px;
        flex-wrap: wrap;
        margin: 12px 0 4px;
      }
      .stat {
        display: flex;
        flex-direction: column;
      }
      .stat .value {
        font-size: 26px;
        font-weight: 400;
      }
      .stat small {
        font-size: 15px;
        color: var(--secondary-text-color);
      }
      .line {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 10px 4px;
        border-bottom: 1px solid var(--divider-color);
        cursor: pointer;
      }
      .thumb {
        width: 36px;
        height: 36px;
        flex: none;
        pointer-events: none; /* a tap opens the cigar, not the photo */
      }
      .line:last-of-type {
        border-bottom: none;
      }
      .line:hover {
        background: var(--secondary-background-color);
      }
      .count {
        font-weight: 500;
        min-width: 2ch;
        text-align: right;
      }
      .empty-shelf {
        padding: 4px;
      }
      .compartment {
        margin-left: 12px;
        padding-left: 10px;
        border-left: 2px solid var(--divider-color);
      }
      h4 {
        margin: 8px 0 2px;
        font-size: 14px;
        font-weight: 500;
        color: var(--secondary-text-color);
      }
    `,
  ];
}
define("vitola-humidors-view", VitolaHumidorsView);
