// Screen 1: one card per humidor with live climate, count and what's on each shelf and compartment.

import { define } from "./define";
import { LitElement, html, css, nothing } from "lit";
import { cigarPhotoId, type Hass, type Humidor, type Index } from "./api";
import { cigarName, label } from "./format";
import { navigate } from "./nav";
import { compartmentsOf } from "./spot";
import "./photos";
import { shared } from "./styles";

interface ShelfLine {
  cigarId: string;
  name: string;
  count: number;
}

export class VitolaHumidorsView extends LitElement {
  static properties = { hass: { attribute: false }, index: { attribute: false } };
  hass!: Hass;
  index!: Index;

  render() {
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

  private renderHumidor(h: Humidor) {
    const holdings = this.index.holdingsIn(h.id);
    const count = holdings.reduce((n, x) => n + x.quantity, 0);
    // shelf -> compartment ("" = on the shelf, outside any compartment) -> cigar lines
    const shelves: Map<string, Map<string, Map<string, ShelfLine>>> = new Map();
    for (const name of [...h.shelves, ""]) {
      const spots = new Map<string, Map<string, ShelfLine>>([["", new Map()]]);
      for (const c of compartmentsOf(h, name)) spots.set(c, new Map());
      shelves.set(name, spots);
    }
    for (const holding of holdings) {
      const cigar = this.index.cigarOf(holding);
      if (!cigar) continue;
      const shelf = shelves.get(holding.shelf ?? "") ?? shelves.get("")!;
      const spot = shelf.get(holding.compartment ?? "") ?? shelf.get("")!;
      const line = spot.get(cigar.id) ?? { cigarId: cigar.id, name: cigarName(cigar), count: 0 };
      line.count += holding.quantity;
      spot.set(cigar.id, line);
    }
    const shelfList = [...shelves.entries()].filter(
      ([name, spots]) => name !== "" || spots.get("")!.size,
    );

    return html`<div class="card">
      <div class="row">
        <div class="grow">
          <h2>${h.name}</h2>
          ${label(h.type).toLowerCase() !== h.name.toLowerCase()
            ? html`<span class="muted">${label(h.type)}</span>`
            : nothing}
        </div>
        <button class="link" @click=${() => navigate(this, { view: "humidor-form", id: h.id })}>Edit</button>
      </div>
      <div class="stats">
        ${this.renderHumidity(h)} ${this.renderTemperature(h)}
        <div class="stat">
          <span class="value">${count}${h.capacity ? html`<small> / ${h.capacity}</small>` : nothing}</span>
          <span class="muted">sticks</span>
        </div>
      </div>
      ${shelfList.map(([name, spots]) => {
        const loose = spots.get("")!;
        const compartments = [...spots.entries()].filter(([c]) => c !== "");
        return html`
          ${h.shelves.length ? html`<h3>${name || "No shelf"}</h3>` : nothing}
          ${loose.size || !compartments.length ? this.renderLines(loose) : nothing}
          ${compartments.map(
            ([c, lines]) => html`<div class="compartment">
              <h4>${c}</h4>
              ${this.renderLines(lines)}
            </div>`,
          )}
        `;
      })}
      <div class="actions">
        <button @click=${() => navigate(this, { view: "purchase", humidorId: h.id })}>Add cigars here</button>
      </div>
    </div>`;
  }

  private renderLines(lines: Map<string, ShelfLine>) {
    if (!lines.size) return html`<div class="muted empty-shelf">Empty</div>`;
    const photo = (line: ShelfLine) => cigarPhotoId(this.index.cigars.get(line.cigarId));
    // Keep names lined up: once one line has a picture, the others get a blank of the same size.
    const anyPhoto = [...lines.values()].some(photo);
    return [...lines.values()]
      .sort((a, b) => a.name.localeCompare(b.name))
      .map(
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
    if (!h.humidity_entity) return nothing;
    const state = this.hass.states[h.humidity_entity];
    const value = state ? parseFloat(state.state) : NaN;
    const out = !isNaN(value) && (value < h.target_humidity_min || value > h.target_humidity_max);
    return html`<div class="stat">
      <span class="value ${out ? "bad" : ""}">${isNaN(value) ? "—" : `${Math.round(value)}%`}</span>
      <span class="muted">humidity · ${h.target_humidity_min}–${h.target_humidity_max}%</span>
    </div>`;
  }

  private renderTemperature(h: Humidor) {
    if (!h.temperature_entity) return nothing;
    const state = this.hass.states[h.temperature_entity];
    const value = state ? parseFloat(state.state) : NaN;
    const unit = state?.attributes.unit_of_measurement ?? "";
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
