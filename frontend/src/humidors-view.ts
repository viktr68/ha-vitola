// Screen 1: one card per humidor with live climate, count and what's on each shelf and compartment.

import { define } from "./define";
import { LitElement, html, css, nothing, type PropertyValues } from "lit";
import { api, cigarPhotoId, type Hass, type Humidor, type Index, type Settings } from "./api";
import { agingBadge, agingState, readyOn } from "./aging";
import { cardLine, climateApi } from "./climate-api";
import { cigarName, dateText, errorText, label } from "./format";
import { moveHumidor, sortHumidors, type HumidorSort } from "./humidor-order";
import { goneCard } from "./gone";
import { humidityOf, humidorCount, humidorLayout, temperatureOf, type ShelfLine } from "./layout";
import { navigate } from "./nav";
import "./count-start";
import "./photos";
import { shared } from "./styles";

export class VitolaHumidorsView extends LitElement {
  static properties = {
    hass: { attribute: false },
    index: { attribute: false },
    humidorId: { attribute: false },
    shelf: { attribute: false },
    _climate: { state: true },
    _ready: { state: true },
    _reordering: { state: true },
    _pending: { state: true },
    _error: { state: true },
  };
  hass!: Hass;
  index!: Index;
  /** The 7-day stability line per humidor, keyed by what it depends on (SPEC §5a). */
  _climate = new Map<string, { key: string; line: string }>();

  /** Reorder mode: the humidors as a short list with Up and Down buttons. */
  _reordering = false;
  /** Order settings just saved, shown until the new data arrives. */
  _pending: Partial<Settings> | null = null;
  _error = "";

  protected willUpdate(changed: PropertyValues) {
    if (!changed.has("index")) return;
    this._pending = null;
    for (const h of this.index.data.humidors) {
      if (h.archived || !h.humidity_entity) continue;
      const key = [h.humidity_entity, h.target_humidity_min, h.target_humidity_max].join("|");
      if (this._climate.get(h.id)?.key === key) continue;
      this._climate.set(h.id, { key, line: "" });
      climateApi
        .history(this.hass, h.id, "7d", false)
        .then((c) => {
          this._climate = new Map(this._climate).set(h.id, { key, line: cardLine(c) });
        })
        .catch(() => undefined); // the line is a nice-to-have
    }
  }
  /** Show only what is ready to smoke (SPEC §4a). */
  _ready = false;
  /** Set by a deep link (a label or tag, SPEC §9f): show this humidor alone, this shelf marked. */
  humidorId?: string;
  shelf?: string;

  protected firstUpdated() {
    this.renderRoot.querySelector(".marked")?.scrollIntoView({ block: "center" });
  }

  render() {
    if (this.humidorId) return this.renderOne(this.humidorId);
    const order = { ...this.index.settings, ...this._pending };
    const humidors = sortHumidors(
      this.index.data.humidors.filter((h) => !h.archived),
      order,
    );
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
    const ready = this.index.data.holdings.filter((h) => {
      const p = this.index.purchases.get(h.purchase_id);
      return p && agingState(p) === "ready";
    });
    const goals = this.index.data.holdings.some((h) => this.index.purchases.get(h.purchase_id)?.aging_goal);
    const readyCount = ready.reduce((n, h) => n + h.quantity, 0);
    return html`
      <div class="row summary">
        <span class="muted grow">${total} sticks in ${humidors.length} ${humidors.length === 1 ? "humidor" : "humidors"}</span>
        ${total ? html`<button class="link" @click=${() => navigate(this, { view: "print" })}>Print list</button>` : nothing}
        <button class="link" @click=${() => navigate(this, { view: "humidor-form" })}>Add humidor</button>
      </div>
      ${total ? html`<button class="pick" @click=${() => navigate(this, { view: "pick" })}>What should I smoke?</button>` : nothing}
      ${goals || this._ready
        ? html`<div class="segmented filter" role="group" aria-label="Show">
            <button aria-pressed=${String(!this._ready)} @click=${() => (this._ready = false)}>All</button>
            <button aria-pressed=${String(this._ready)} @click=${() => (this._ready = true)}>
              Ready to smoke${readyCount ? ` (${readyCount})` : ""}
            </button>
          </div>`
        : nothing}
      ${this._ready ? nothing : this.renderSort(humidors, order.humidor_sort ?? "custom")}
      ${this._error ? html`<div class="error-box">${this._error}</div>` : nothing}
      ${this._ready
        ? this.renderReady(ready)
        : this._reordering
          ? this.renderReorder(humidors)
          : humidors.map((h) => this.renderHumidor(h))}
    `;
  }

  private async saveOrder(values: Partial<Settings>) {
    this._error = "";
    this._pending = { ...this._pending, ...values };
    try {
      await api.settings(this.hass, values);
    } catch (err) {
      this._pending = null;
      this._error = errorText(err);
    }
  }

  /** Sort choice; in "My order", a link to reorder (SPEC §9, screen 1). */
  private renderSort(humidors: Humidor[], sort: HumidorSort) {
    if (humidors.length < 2) return nothing;
    const options: [HumidorSort, string][] = [
      ["custom", "My order"],
      ["name", "Name"],
      ["size", "Size"],
    ];
    return html`<div class="row sort">
      <span class="muted">Sort</span>
      <div class="segmented grow" role="group" aria-label="Sort humidors">
        ${options.map(
          ([value, text]) => html`<button
            type="button"
            aria-pressed=${String(sort === value)}
            @click=${() => {
              this._reordering = false;
              if (sort !== value) this.saveOrder({ humidor_sort: value });
            }}
          >
            ${text}
          </button>`,
        )}
      </div>
      ${sort === "custom"
        ? html`<button class="link" @click=${() => (this._reordering = !this._reordering)}>
            ${this._reordering ? "Done" : "Reorder"}
          </button>`
        : nothing}
    </div>`;
  }

  /** The humidors as a list with Up and Down buttons; each tap saves the new order. */
  private renderReorder(humidors: Humidor[]) {
    const move = (h: Humidor, step: -1 | 1) => this.saveOrder({ humidor_order: moveHumidor(humidors, h.id, step) });
    return html`<div class="card">
      <p class="muted">Move the humidors into the order you want them shown.</p>
      ${humidors.map(
        (h, i) => html`<div class="reorder-line">
          <span class="grow">${h.name}</span>
          <button
            type="button"
            class="link"
            aria-label=${`Move ${h.name} up`}
            ?disabled=${i === 0}
            @click=${() => move(h, -1)}
          >
            Up
          </button>
          <button
            type="button"
            class="link"
            aria-label=${`Move ${h.name} down`}
            ?disabled=${i === humidors.length - 1}
            @click=${() => move(h, 1)}
          >
            Down
          </button>
        </div>`,
      )}
      <div class="actions">
        <button class="primary" @click=${() => (this._reordering = false)}>Done</button>
      </div>
    </div>`;
  }

  /** Sticks that reached their rest goal, longest ready first, with where they are. */
  private renderReady(holdings: Index["data"]["holdings"]) {
    if (!holdings.length) {
      return html`<div class="card"><p class="muted">
        Nothing has reached its rest goal yet. Set a goal on a purchase (or a default on the cigar or in Settings)
        to see it here once it is ready.
      </p></div>`;
    }
    const rows = holdings
      .map((h) => ({ h, p: this.index.purchases.get(h.purchase_id)!, cigar: this.index.cigarOf(h) }))
      .sort((a, b) => (readyOn(a.p) ?? "").localeCompare(readyOn(b.p) ?? "") || cigarName(a.cigar).localeCompare(cigarName(b.cigar)));
    const anyPhoto = rows.some(({ cigar }) => cigarPhotoId(cigar));
    return html`<div class="card">
      ${rows.map(({ h, p, cigar }) => {
        const humidor = this.index.humidors.get(h.humidor_id);
        const where = [humidor?.name, h.shelf, h.compartment].filter(Boolean).join(" · ");
        const photo = cigarPhotoId(cigar);
        return html`<div
          class="line"
          role="button"
          tabindex="0"
          @click=${() => navigate(this, { view: "cigar", id: p.cigar_id })}
          @keydown=${(e: KeyboardEvent) => e.key === "Enter" && navigate(this, { view: "cigar", id: p.cigar_id })}
        >
          ${anyPhoto
            ? photo
              ? html`<vitola-photo class="thumb" .hass=${this.hass} .photoId=${photo}></vitola-photo>`
              : html`<span class="thumb"></span>`
            : nothing}
          <span class="grow">
            ${cigarName(cigar)}
            <span class="muted sub">${where} · ready since ${dateText(this.hass, readyOn(p))}</span>
          </span>
          <span class="count">${h.quantity}</span>
        </div>`;
      })}
    </div>`;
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

    const cover = h.photo_ids?.[0];
    return html`<div class="card">
      <div class="row">
        ${cover ? html`<vitola-photo class="cover" .hass=${this.hass} .photoId=${cover}></vitola-photo>` : nothing}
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
      ${h.humidity_entity || h.temperature_entity
        ? html`<div class="row climate">
            <span class="muted grow">${this._climate.get(h.id)?.line ?? ""}</span>
            <button class="link" @click=${() => navigate(this, { view: "climate", id: h.id })}>Climate</button>
          </div>`
        : nothing}
      <vitola-count-start .hass=${this.hass} .index=${this.index} .humidor=${h}></vitola-count-start>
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
          <span class="grow">${line.name} ${agingBadge(line.aging)}</span><span class="count">${line.count}</span>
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
      .climate {
        margin: 0 0 4px;
        min-height: 32px;
      }
      .filter {
        margin: 0 4px 12px;
      }
      .sort {
        margin: 0 4px 12px;
        gap: 8px;
        flex-wrap: wrap;
      }
      .sort .segmented {
        flex: 1 1 auto;
      }
      .cover {
        width: 64px;
        height: 64px;
        flex: none;
      }
      .reorder-line {
        display: flex;
        align-items: center;
        gap: 4px;
        padding: 6px 4px;
        border-bottom: 1px solid var(--divider-color);
        min-height: 44px;
      }

      .pick {
        display: block;
        width: calc(100% - 8px);
        margin: 0 4px 12px;
        min-height: 44px;
      }
      .sub {
        display: block;
        font-size: 13px;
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
