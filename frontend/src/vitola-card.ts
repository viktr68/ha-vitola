// Dashboard cards (SPEC §9a). This file is loaded on every dashboard through
// frontend.add_extra_js_url, so it stays small; all cards on a page share one
// data load and subscription (card-base.ts). Here: the humidor card, what's in
// one humidor with its live climate. Read-only; a tap on a cigar opens it in
// the Vitola panel. The other cards live in their own card-*.ts files.

import "./i18n/cards.ts";
import { define } from "./define";
import { setLanguage, t } from "./i18n/index.ts";
import { LitElement, html, css, nothing } from "lit";
import { api, cigarPhotoId, type Index, type Hass, type Humidor } from "./api";
import { attach, listCard, VitolaCardEditor } from "./card-base";
import "./card-review";
import "./card-pick";
import "./card-smoke";
import { doorOpen } from "./door";
import { humidityOf, humidorCount, humidorLayout, temperatureOf, type ShelfLine } from "./layout";
import { navigate } from "./nav";
import "./photos";

interface CardConfig {
  type: string;
  humidor?: string;
  title?: string;
  show_shelves?: boolean;
  show_climate?: boolean;
  show_photos?: boolean;
}

function pick(index: Index, config: CardConfig): Humidor | undefined {
  const humidors = index.data.humidors.filter((h) => !h.archived);
  if (config.humidor) return index.humidors.get(config.humidor);
  return humidors.length === 1 ? humidors[0] : undefined;
}

// ----- the card -------------------------------------------------------------------------

class VitolaHumidorCard extends LitElement {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
    _index: { state: true },
    _error: { state: true },
  };
  hass!: Hass;
  _config!: CardConfig;
  _index?: Index;
  _error = "";
  private _detach?: () => void;

  static getConfigElement() {
    return document.createElement("vitola-humidor-card-editor");
  }

  static async getStubConfig(hass: Hass): Promise<Partial<CardConfig>> {
    try {
      const data = await api.data(hass);
      const first = data.humidors.find((h) => !h.archived);
      return first ? { humidor: first.id } : {};
    } catch {
      return {};
    }
  }

  setConfig(config: CardConfig) {
    if (!config) throw new Error(t("card.invalidConfig"));
    this._config = { show_shelves: true, show_climate: true, show_photos: true, ...config };
  }

  getCardSize() {
    const h = this._index && pick(this._index, this._config);
    if (!h || this._config.show_shelves === false) return 2;
    return 2 + Math.ceil(new Set(this._index!.holdingsIn(h.id).map((x) => x.purchase_id)).size / 2) + h.shelves.length;
  }

  getGridOptions() {
    return { columns: 6, min_columns: 4, rows: "auto" };
  }

  connectedCallback() {
    super.connectedCallback();
    if (this.hass) this.start();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this._detach?.();
    this._detach = undefined;
  }

  protected willUpdate(changed: Map<string, unknown>) {
    if (changed.has("hass")) setLanguage(this.hass);
  }

  protected updated(changed: Map<string, unknown>) {
    if (changed.has("hass") && this.hass && !this._detach) this.start();
  }

  private start() {
    if (this._detach) return;
    this._detach = attach(this.hass, (index, error) => {
      this._index = index;
      this._error = error;
    });
  }

  private open(cigarId: string) {
    navigate(this, { view: "cigar", id: cigarId });
  }

  render() {
    if (!this._config) return nothing;
    if (this._error) return html`<ha-card><div class="pad muted">${this._error}</div></ha-card>`;
    if (!this._index) return html`<ha-card><div class="pad muted">${t("common.loading")}</div></ha-card>`;
    const h = pick(this._index, this._config);
    if (!h) {
      return html`<ha-card><div class="pad muted">
        ${this._config.humidor ? t("card.humidorGone") : t("card.humidorPick")}
      </div></ha-card>`;
    }
    const count = humidorCount(this._index, h);
    const humidity = this._config.show_climate !== false ? humidityOf(this.hass.states, h) : null;
    const temperature = this._config.show_climate !== false ? temperatureOf(this.hass.states, h) : null;
    const open = this._config.show_climate !== false && doorOpen(this.hass.states, h);
    return html`<ha-card>
      <div class="head">
        <div class="title">${this._config.title || h.name}</div>
        <button class="open" @click=${() => navigate(this, { view: "humidors" })} title=${t("card.openVitola")}>Vitola</button>
      </div>
      <div class="stats">
        ${humidity
          ? html`<div class="stat">
              <span class="value ${humidity.out ? "bad" : ""}">${isNaN(humidity.value) ? "—" : `${Math.round(humidity.value)}%`}</span>
              <span class="muted">${t("card.humidity")}</span>
            </div>`
          : nothing}
        ${temperature
          ? html`<div class="stat">
              <span class="value">${isNaN(temperature.value) ? "—" : `${Math.round(temperature.value * 10) / 10}${temperature.unit}`}</span>
              <span class="muted">${t("card.temperature")}</span>
            </div>`
          : nothing}
        <div class="stat">
          <span class="value">${count}${h.capacity ? html`<small> / ${h.capacity}</small>` : nothing}</span>
          <span class="muted">${t("card.sticks")}</span>
        </div>
        ${open ? html`<span class="door-open">${t("door.cardOpen")}</span>` : nothing}
      </div>
      ${this._config.show_shelves === false ? nothing : this.renderShelves(h)}
    </ha-card>`;
  }

  private renderShelves(h: Humidor) {
    const shelves = humidorLayout(this._index!, h);
    if (!shelves.some((s) => s.loose.length || s.compartments.some((c) => c.lines.length))) {
      return html`<div class="pad muted">${t("card.empty")}</div>`;
    }
    return html`<div class="shelves">
      ${shelves.map(
        (s) => html`
          ${h.shelves.length ? html`<div class="shelf">${s.name || t("card.noShelf")}</div>` : nothing}
          ${s.loose.length || !s.compartments.length ? this.renderLines(s.loose) : nothing}
          ${s.compartments.map(
            (c) => html`<div class="compartment">
              <div class="sub">${c.name}</div>
              ${this.renderLines(c.lines)}
            </div>`,
          )}
        `,
      )}
    </div>`;
  }

  private renderLines(lines: ShelfLine[]) {
    if (!lines.length) return html`<div class="muted empty">${t("card.empty")}</div>`;
    const photos = this._config.show_photos !== false;
    const photo = (line: ShelfLine) => (photos ? cigarPhotoId(this._index!.cigars.get(line.cigarId)) : undefined);
    const anyPhoto = lines.some(photo);
    return lines.map(
      (line) => html`<div
        class="line"
        role="button"
        tabindex="0"
        @click=${() => this.open(line.cigarId)}
        @keydown=${(e: KeyboardEvent) => e.key === "Enter" && this.open(line.cigarId)}
      >
        ${anyPhoto
          ? photo(line)
            ? html`<vitola-photo class="thumb" .hass=${this.hass} .photoId=${photo(line)}></vitola-photo>`
            : html`<span class="thumb"></span>`
          : nothing}
        <span class="name">${line.name}</span><span class="count">${line.count}</span>
      </div>`,
    );
  }

  static styles = css`
    :host {
      display: block;
    }
    ha-card {
      padding: 12px 16px 8px;
      height: 100%;
      box-sizing: border-box;
    }
    .pad {
      padding: 4px 0 8px;
    }
    .muted {
      color: var(--secondary-text-color);
      font-size: 14px;
    }
    .head {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .title {
      flex: 1;
      font-size: 20px;
      line-height: 28px;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .open {
      font: inherit;
      font-size: 13px;
      border: none;
      background: none;
      color: var(--primary-color);
      cursor: pointer;
      padding: 4px;
    }
    .stats {
      display: flex;
      gap: 20px;
      flex-wrap: wrap;
      margin: 6px 0 4px;
    }
    .stat {
      display: flex;
      flex-direction: column;
    }
    .value {
      font-size: 24px;
    }
    .value small {
      font-size: 14px;
      color: var(--secondary-text-color);
    }
    .bad {
      color: var(--error-color, #db4437);
      font-weight: 500;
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
    .shelf {
      margin: 10px 0 2px;
      font-size: 12px;
      font-weight: 500;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: var(--secondary-text-color);
    }
    .compartment {
      margin-left: 10px;
      padding-left: 8px;
      border-left: 2px solid var(--divider-color);
    }
    .sub {
      font-size: 13px;
      color: var(--secondary-text-color);
      margin-top: 4px;
    }
    .line {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 6px 2px;
      border-bottom: 1px solid var(--divider-color);
      cursor: pointer;
    }
    .line:last-child {
      border-bottom: none;
    }
    .line:hover {
      background: var(--secondary-background-color);
    }
    .name {
      flex: 1;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .count {
      font-weight: 500;
    }
    .thumb {
      width: 28px;
      height: 28px;
      flex: none;
      pointer-events: none;
    }
    .empty {
      padding: 2px;
      font-size: 13px;
    }
  `;
}
define("vitola-humidor-card", VitolaHumidorCard);

// ----- the card's editor ------------------------------------------------------------------

class VitolaHumidorCardEditor extends VitolaCardEditor<CardConfig> {
  protected fields() {
    const humidors = this.humidors();
    return html`
      ${this.select<string>("humidor", t("card.editorHumidor"), [
        [undefined, humidors.length === 1 ? t("card.humidorOnly") : t("card.humidorPickOption")],
        ...humidors.map((h) => [h.id, h.name] as [string, string]),
      ])}
      ${this.text("title", t("card.editorTitle"), t("card.humidorTitlePlaceholder"))}
      ${this.check("show_climate", t("card.humidorShowClimate"))}
      ${this.check("show_shelves", t("card.humidorShowShelves"))}
      ${this.check("show_photos", t("card.editorShowPhotosMany"))}
    `;
  }
}
define("vitola-humidor-card-editor", VitolaHumidorCardEditor);

// The card picker reads these once, at load: use the user's language if HA is already up.
listCard("vitola-humidor-card", "card.listHumidorName", "card.listHumidorText", false);
listCard("vitola-last-review-card", "card.listReviewName", "card.listReviewText");
listCard("vitola-pick-card", "card.listPickName", "card.listPickText");
listCard("vitola-smoke-card", "card.listSmokeName", "card.listSmokeText");
