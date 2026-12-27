// Screen 1: one card per humidor with live climate, count and what's on each shelf and compartment.

import { define } from "./define";
import { LitElement, html, css, nothing, type PropertyValues } from "lit";
import { api, cigarPhotoId, type Cigar, type Hass, type Humidor, type Index, type Settings } from "./api";
import { agingBadge, agingState, isSmokable, readyOn, smokeByOn } from "./aging";
import { cardLine, climateApi, runningLowText } from "./climate-api";
import { byPublished, cigarName, dateText, enumLabel, errorText, t } from "./format";
import { badgeStyles, smallBadges } from "./score-badge";
import { moveHumidor, sortHumidors, type HumidorSort } from "./humidor-order";
import { goneCard } from "./gone";
import { doorOpen } from "./door";
import { humidityOf, humidorCount, humidorLayout, temperatureOf, type ShelfLine } from "./layout";
import { navigate } from "./nav";
import "./count-start";
import "./photos";
import { shared } from "./styles";
import { isLow, suppliesOf } from "./supplies-api";

/** The "Ready to smoke" list: the end of the window first. */
const URGENT: (string | null)[] = ["past", "closing", "ready"];

export class VitolaHumidorsView extends LitElement {
  static properties = {
    hass: { attribute: false },
    index: { attribute: false },
    humidorId: { attribute: false },
    shelf: { attribute: false },
    _climate: { state: true },
    _mode: { state: true },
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
      const key = [h.humidity_entity, h.target_humidity_min, h.target_humidity_max, h.calibrations?.length ?? 0].join("|");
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
  /** All humidors, only what is ready to smoke (SPEC §4a), or the rated cigars by published rating (SPEC §9m). */
  _mode: "all" | "ready" | "rating" = "all";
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
        <h2>${t("humidors.emptyTitle")}</h2>
        <p class="muted">${t("humidors.emptyText")}</p>
        ${this.index.readOnly
          ? nothing
          : html`<button class="primary" @click=${() => navigate(this, { view: "humidor-form" })}>${t("humidors.add")}</button>`}
      </div>`;
    }
    const total = this.index.data.holdings.reduce((n, h) => n + h.quantity, 0);
    const ready = this.index.data.holdings.filter((h) => {
      const p = this.index.purchases.get(h.purchase_id);
      // Closing and past windows are ready too, and come first (SPEC §4a).
      return p && isSmokable(agingState(p));
    });
    const goals = this.index.data.holdings.some((h) => {
      const p = this.index.purchases.get(h.purchase_id);
      return p?.aging_goal || (p && smokeByOn(p));
    });
    const readyCount = ready.reduce((n, h) => n + h.quantity, 0);
    const rated = this.index.data.holdings.some((h) => h.quantity > 0 && this.index.cigarOf(h)?.published_rating != null);
    // A mode whose list has gone (the last rated cigar smoked) falls back to All.
    const mode = this._mode === "rating" && !rated ? "all" : this._mode;
    return html`
      <div class="row title-row summary">
        <span class="muted grow">${t("humidors.summary", { sticks: total, count: humidors.length })}</span>
        ${total ? html`<button class="link" @click=${() => navigate(this, { view: "print" })}>${t("humidors.printList")}</button>` : nothing}
        ${this.renderSuppliesLink()}
        ${this.index.readOnly
          ? nothing
          : html`<button class="link" @click=${() => navigate(this, { view: "humidor-form" })}>${t("humidors.add")}</button>`}
      </div>
      ${total ? html`<button class="pick" @click=${() => navigate(this, { view: "pick" })}>${t("humidors.pick")}</button>` : nothing}
      ${goals || rated || mode === "ready"
        ? html`<div class="segmented filter" role="group" aria-label=${t("humidors.filterLabel")}>
            <button aria-pressed=${String(mode === "all")} @click=${() => (this._mode = "all")}>${t("humidors.all")}</button>
            ${goals || mode === "ready"
              ? html`<button aria-pressed=${String(mode === "ready")} @click=${() => (this._mode = "ready")}>
                  ${readyCount ? t("humidors.readyCount", { count: readyCount }) : t("humidors.ready")}
                </button>`
              : nothing}
            ${rated
              ? html`<button aria-pressed=${String(mode === "rating")} @click=${() => (this._mode = "rating")}>${t("humidors.byRating")}</button>`
              : nothing}
          </div>`
        : nothing}
      ${mode !== "all" || this.index.readOnly ? nothing : this.renderSort(humidors, order.humidor_sort ?? "custom")}
      ${this._error ? html`<div class="error-box">${this._error}</div>` : nothing}
      ${mode === "ready"
        ? this.renderReady(ready)
        : mode === "rating"
          ? this.renderRated()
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
    const options: [HumidorSort, string][] = (["custom", "name", "size"] as HumidorSort[]).map((v) => [
      v,
      enumLabel("humidorSort", v),
    ]);
    return html`<div class="row sort">
      <span class="muted">${t("humidors.sortLabel")}</span>
      <div class="segmented grow" role="group" aria-label=${t("humidors.sortAria")}>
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
            ${this._reordering ? t("common.done") : t("humidors.reorder")}
          </button>`
        : nothing}
    </div>`;
  }

  /** The humidors as a list with Up and Down buttons; each tap saves the new order. */
  private renderReorder(humidors: Humidor[]) {
    const move = (h: Humidor, step: -1 | 1) => this.saveOrder({ humidor_order: moveHumidor(humidors, h.id, step) });
    return html`<div class="card">
      <p class="muted">${t("humidors.reorderHelp")}</p>
      ${humidors.map(
        (h, i) => html`<div class="reorder-line">
          <span class="grow">${h.name}</span>
          <button
            type="button"
            class="link"
            aria-label=${t("humidors.moveUp", { name: h.name })}
            ?disabled=${i === 0}
            @click=${() => move(h, -1)}
          >
            ${t("humidors.up")}
          </button>
          <button
            type="button"
            class="link"
            aria-label=${t("humidors.moveDown", { name: h.name })}
            ?disabled=${i === humidors.length - 1}
            @click=${() => move(h, 1)}
          >
            ${t("humidors.down")}
          </button>
        </div>`,
      )}
      <div class="actions">
        <button class="primary" @click=${() => (this._reordering = false)}>${t("common.done")}</button>
      </div>
    </div>`;
  }

  /** Sticks that reached their rest goal: past and closing windows first, then longest ready, with where they are. */
  private renderReady(holdings: Index["data"]["holdings"]) {
    if (!holdings.length) {
      return html`<div class="card"><p class="muted">${t("humidors.readyEmpty")}</p></div>`;
    }
    const rows = holdings
      .map((h) => ({ h, p: this.index.purchases.get(h.purchase_id)!, cigar: this.index.cigarOf(h) }))
      .sort(
        (a, b) =>
          URGENT.indexOf(agingState(a.p)) - URGENT.indexOf(agingState(b.p)) ||
          (smokeByOn(a.p) ?? "").localeCompare(smokeByOn(b.p) ?? "") ||
          (readyOn(a.p) ?? "").localeCompare(readyOn(b.p) ?? "") ||
          cigarName(a.cigar).localeCompare(cigarName(b.cigar)),
      );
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
            ${cigarName(cigar)} ${agingState(p) === "ready" ? nothing : agingBadge(agingState(p))}
            <span class="muted sub">${[
              where,
              readyOn(p) ? t("humidors.readySince", { date: dateText(this.hass, readyOn(p)) }) : "",
              smokeByOn(p)
                ? t(agingState(p) === "past" ? "aging.windowEnded" : "aging.smokeBy", { date: dateText(this.hass, smokeByOn(p)) })
                : "",
            ]
              .filter(Boolean)
              .join(" · ")}</span>
          </span>
          ${this.badges(cigar)}
          <span class="count">${h.quantity}</span>
        </div>`;
      })}
    </div>`;
  }

  /** Each cigar in stock with a published rating, highest first, with its sticks and where they are (SPEC §9m). */
  private renderRated() {
    const byCigar = new Map<string, { cigar: Cigar; sticks: number; where: string[] }>();
    for (const h of this.index.data.holdings) {
      const cigar = this.index.cigarOf(h);
      if (!cigar || h.quantity <= 0) continue;
      const row = byCigar.get(cigar.id) ?? { cigar, sticks: 0, where: [] };
      row.sticks += h.quantity;
      const where = [this.index.humidors.get(h.humidor_id)?.name, h.shelf].filter(Boolean).join(" · ");
      if (where && !row.where.includes(where)) row.where.push(where);
      byCigar.set(cigar.id, row);
    }
    const all = [...byCigar.values()];
    const rows = all
      .filter((r) => r.cigar.published_rating != null)
      .sort((a, b) => byPublished(a.cigar, b.cigar) || cigarName(a.cigar).localeCompare(cigarName(b.cigar)));
    const unrated = all.length - rows.length;
    const anyPhoto = rows.some(({ cigar }) => cigarPhotoId(cigar));
    const open = (id: string) => navigate(this, { view: "cigar", id });
    return html`<div class="card">
      ${rows.map(({ cigar, sticks, where }) => {
        const photo = cigarPhotoId(cigar);
        const places = where.length > 2 ? [...where.slice(0, 2), "…"] : where;
        return html`<div
          class="line"
          role="button"
          tabindex="0"
          @click=${() => open(cigar.id)}
          @keydown=${(e: KeyboardEvent) => e.key === "Enter" && open(cigar.id)}
        >
          ${anyPhoto
            ? photo
              ? html`<vitola-photo class="thumb" .hass=${this.hass} .photoId=${photo}></vitola-photo>`
              : html`<span class="thumb"></span>`
            : nothing}
          <span class="grow">
            ${cigarName(cigar)}
            <span class="muted sub">${places.join(", ")}</span>
          </span>
          ${this.badges(cigar)}
          <span class="count">${sticks}</span>
        </div>`;
      })}
      ${unrated ? html`<p class="muted unrated">${t("humidors.unrated", { count: unrated })}</p>` : nothing}
    </div>`;
  }

  private renderOne(id: string) {
    const h = this.index.humidors.get(id);
    if (!h) return goneCard(this, t("humidors.goneTitle"), t("humidors.goneText"));
    const missingShelf = this.shelf != null && !h.shelves.includes(this.shelf);
    return html`
      <div class="row summary">
        <span class="muted grow">${h.archived ? t("humidors.archived") : ""}</span>
        <button class="link" @click=${() => navigate(this, { view: "humidors" }, true)}>${t("humidors.allHumidors")}</button>
      </div>
      ${missingShelf
        ? html`<div class="card notice">
            ${t("humidors.missingShelf", { humidor: h.name, shelf: this.shelf })}
          </div>`
        : nothing}
      ${this.renderHumidor(h)}
    `;
  }

  /** Supplies (SPEC §4d), with how many are low. */
  private renderSuppliesLink() {
    const low = suppliesOf(this.index).filter(isLow).length;
    return html`<button class="link" @click=${() => navigate(this, { view: "supplies" })}>
      ${low ? t("humidors.suppliesLow", { count: low }) : t("humidors.supplies")}
    </button>`;
  }

  private renderHumidor(h: Humidor) {
    const count = humidorCount(this.index, h);

    const cover = h.photo_ids?.[0];
    return html`<div class="card">
      <div class="row">
        ${cover ? html`<vitola-photo class="cover" .hass=${this.hass} .photoId=${cover}></vitola-photo>` : nothing}
        <div class="grow">
          <h2>${h.name}</h2>
          ${enumLabel("humidorType", h.type).toLowerCase() !== h.name.toLowerCase()
            ? html`<span class="muted">${enumLabel("humidorType", h.type)}</span>`
            : nothing}
        </div>
        <button class="link" @click=${() => navigate(this, { view: "labels", humidorId: h.id })}>${t("humidors.labels")}</button>
        ${this.index.readOnly
          ? nothing
          : html`<button class="link" @click=${() => navigate(this, { view: "humidor-form", id: h.id })}>${t("common.edit")}</button>`}
      </div>
      <div class="stats">
        ${this.renderHumidity(h)} ${this.renderTemperature(h)}
        <div class="stat">
          <span class="value">${count}${h.capacity ? html`<small> / ${h.capacity}</small>` : nothing}</span>
          <span class="muted">${t("humidors.sticksStat")}</span>
        </div>
        ${doorOpen(this.hass.states, h) ? html`<span class="door-open">${t("door.cardOpen")}</span>` : nothing}
      </div>
      ${h.humidification_low ? html`<p class="bad small low">${runningLowText(h)}</p>` : nothing}
      ${h.humidity_entity || h.temperature_entity || h.door_entity
        ? html`<div class="row climate">
            <span class="muted grow">${this._climate.get(h.id)?.line ?? ""}</span>
            <button class="link" @click=${() => navigate(this, { view: "climate", id: h.id })}>${t("humidors.climate")}</button>
          </div>`
        : nothing}
      ${this.index.readOnly
        ? nothing
        : html`<vitola-count-start .hass=${this.hass} .index=${this.index} .humidor=${h}></vitola-count-start>`}
      ${humidorLayout(this.index, h).map(
        (shelf) => html`
          ${h.shelves.length
            ? html`<h3 class=${this.humidorId && this.shelf != null && shelf.name === this.shelf ? "marked" : ""}>${shelf.name || t("humidors.noShelf")}</h3>`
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
      ${this.index.readOnly
        ? nothing
        : html`<div class="actions">
            <button @click=${() => navigate(this, { view: "purchase", humidorId: h.id })}>${t("humidors.addHere")}</button>
          </div>`}
    </div>`;
  }

  /** The cigar's published rating and the household's score, small (SPEC §9m). */
  private badges(cigar: Cigar | undefined) {
    if (!cigar) return nothing;
    return smallBadges(this.index.settings, { cigar, yours: this.index.averageScore(this.index.reviewsOf(cigar.id)) });
  }

  private renderLines(lines: ShelfLine[]) {
    if (!lines.length) return html`<div class="muted empty-shelf">${t("humidors.emptyShelf")}</div>`;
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
          <span class="grow">${line.name} ${agingBadge(line.aging)}</span>${this.badges(this.index.cigars.get(line.cigarId))}<span class="count">${line.count}</span>
        </div>`,
      );
  }

  private renderHumidity(h: Humidor) {
    const humidity = humidityOf(this.hass.states, h);
    if (!humidity) return nothing;
    const { value, out } = humidity;
    return html`<div class="stat">
      <span class="value ${out ? "bad" : ""}">${isNaN(value) ? "—" : `${Math.round(value)}%`}</span>
      <span class="muted">${t("humidors.humidityStat", { min: h.target_humidity_min, max: h.target_humidity_max })}</span>
    </div>`;
  }

  private renderTemperature(h: Humidor) {
    const temperature = temperatureOf(this.hass.states, h);
    if (!temperature) return nothing;
    const { value, unit } = temperature;
    return html`<div class="stat">
      <span class="value">${isNaN(value) ? "—" : `${Math.round(value * 10) / 10}${unit}`}</span>
      <span class="muted">${t("humidors.temperatureStat")}</span>
    </div>`;
  }

  static styles = [
    shared,
    badgeStyles,
    css`
      .summary {
        margin: 0 4px 8px;
      }
      .low {
        margin: 4px 0;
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
      .unrated {
        margin: 8px 2px 0;
        font-size: 13px;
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
      .door-open {
        align-self: center;
        padding: 2px 10px;
        border: 1px solid var(--warning-color, #ff9800);
        border-radius: 12px;
        color: var(--warning-color, #ff9800);
        font-size: 13px;
        white-space: nowrap;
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
