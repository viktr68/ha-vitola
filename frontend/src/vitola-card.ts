// Dashboard card (SPEC §9a): what's in one humidor, with its live climate.
// Read-only; a tap on a cigar opens it in the Vitola panel. Loaded on every
// dashboard through frontend.add_extra_js_url, so it stays small and shares
// one data subscription between all cards on a page.

import { define } from "./define";
import { LitElement, html, css, nothing } from "lit";
import { api, cigarPhotoId, Index, type Hass, type Humidor } from "./api";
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

// ----- one data load and subscription for every card on the page -------------------------

type Listener = (index: Index | undefined, error: string) => void;
const listeners = new Set<Listener>();
let current: Index | undefined;
let lastError = "";
let unsub: Promise<() => void> | undefined;
let timer: number | undefined;

async function load(hass: Hass) {
  try {
    current = new Index(await api.data(hass));
    lastError = "";
  } catch (err: any) {
    lastError = err?.code === "not_loaded" || err?.code === "unknown_command"
      ? "Vitola is not set up. Add it under Settings → Devices & services."
      : err?.message ?? String(err);
  }
  listeners.forEach((l) => l(current, lastError));
}

function attach(hass: Hass, listener: Listener): () => void {
  listeners.add(listener);
  if (current || lastError) listener(current, lastError);
  if (!unsub) {
    unsub = api.subscribe(hass, () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => load(hass), 200);
    });
    unsub.catch(() => (unsub = undefined));
    load(hass);
  }
  return () => {
    listeners.delete(listener);
    if (!listeners.size && unsub) {
      // Keep the data for a quick return; stop listening for changes.
      unsub.then((u) => u()).catch(() => undefined);
      unsub = undefined;
      current = undefined;
      lastError = "";
    }
  };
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
    if (!config) throw new Error("Invalid configuration");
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
    if (!this._index) return html`<ha-card><div class="pad muted">Loading…</div></ha-card>`;
    const h = pick(this._index, this._config);
    if (!h) {
      return html`<ha-card><div class="pad muted">
        ${this._config.humidor ? "That humidor is no longer in Vitola." : "Pick a humidor in the card's settings."}
      </div></ha-card>`;
    }
    const count = humidorCount(this._index, h);
    const humidity = this._config.show_climate !== false ? humidityOf(this.hass.states, h) : null;
    const temperature = this._config.show_climate !== false ? temperatureOf(this.hass.states, h) : null;
    return html`<ha-card>
      <div class="head">
        <div class="title">${this._config.title || h.name}</div>
        <button class="open" @click=${() => navigate(this, { view: "humidors" })} title="Open Vitola">Vitola</button>
      </div>
      <div class="stats">
        ${humidity
          ? html`<div class="stat">
              <span class="value ${humidity.out ? "bad" : ""}">${isNaN(humidity.value) ? "—" : `${Math.round(humidity.value)}%`}</span>
              <span class="muted">humidity</span>
            </div>`
          : nothing}
        ${temperature
          ? html`<div class="stat">
              <span class="value">${isNaN(temperature.value) ? "—" : `${Math.round(temperature.value * 10) / 10}${temperature.unit}`}</span>
              <span class="muted">temperature</span>
            </div>`
          : nothing}
        <div class="stat">
          <span class="value">${count}${h.capacity ? html`<small> / ${h.capacity}</small>` : nothing}</span>
          <span class="muted">sticks</span>
        </div>
      </div>
      ${this._config.show_shelves === false ? nothing : this.renderShelves(h)}
    </ha-card>`;
  }

  private renderShelves(h: Humidor) {
    const shelves = humidorLayout(this._index!, h);
    if (!shelves.some((s) => s.loose.length || s.compartments.some((c) => c.lines.length))) {
      return html`<div class="pad muted">Empty</div>`;
    }
    return html`<div class="shelves">
      ${shelves.map(
        (s) => html`
          ${h.shelves.length ? html`<div class="shelf">${s.name || "No shelf"}</div>` : nothing}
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
    if (!lines.length) return html`<div class="muted empty">Empty</div>`;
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

class VitolaHumidorCardEditor extends LitElement {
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

  setConfig(config: CardConfig) {
    this._config = config;
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this._detach?.();
    this._detach = undefined;
  }

  protected updated() {
    if (this.hass && !this._detach) {
      this._detach = attach(this.hass, (index, error) => {
        this._index = index;
        this._error = error;
      });
    }
  }

  private change(values: Partial<CardConfig>) {
    this._config = { ...this._config, ...values };
    for (const [k, v] of Object.entries(values)) {
      if (v === undefined || v === "") delete (this._config as any)[k];
    }
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this._config }, bubbles: true, composed: true }));
  }

  render() {
    if (!this._config) return nothing;
    if (this._error) return html`<p>${this._error}</p>`;
    const humidors = this._index?.data.humidors.filter((h) => !h.archived) ?? [];
    const check = (key: keyof CardConfig, title: string) => html`<label class="check">
      <input
        type="checkbox"
        .checked=${this._config[key] !== false}
        @change=${(e: Event) => this.change({ [key]: (e.target as HTMLInputElement).checked })}
      />
      ${title}
    </label>`;
    return html`
      <label class="field">
        Humidor
        <select @change=${(e: Event) => this.change({ humidor: (e.target as HTMLSelectElement).value || undefined })}>
          <option value="" ?selected=${!this._config.humidor}>${humidors.length === 1 ? "The only humidor" : "Pick a humidor"}</option>
          ${humidors.map((h) => html`<option value=${h.id} ?selected=${h.id === this._config.humidor}>${h.name}</option>`)}
        </select>
      </label>
      <label class="field">
        Title (optional)
        <input .value=${this._config.title ?? ""} placeholder="The humidor's name" @input=${(e: InputEvent) => this.change({ title: (e.target as HTMLInputElement).value || undefined })} />
      </label>
      ${check("show_climate", "Show humidity and temperature")}
      ${check("show_shelves", "Show shelves and cigars")}
      ${check("show_photos", "Show cigar pictures")}
    `;
  }

  static styles = css`
    :host {
      display: block;
    }
    .field {
      display: flex;
      flex-direction: column;
      gap: 4px;
      margin-bottom: 12px;
      font-size: 13px;
      color: var(--secondary-text-color);
    }
    select,
    input:not([type]) {
      font: inherit;
      font-size: 16px;
      color: var(--primary-text-color);
      background: var(--input-fill-color, var(--secondary-background-color));
      border: 1px solid var(--divider-color);
      border-radius: 8px;
      padding: 9px 10px;
    }
    .check {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 8px;
    }
    .check input {
      width: 18px;
      height: 18px;
    }
  `;
}
define("vitola-humidor-card-editor", VitolaHumidorCardEditor);

// Listed in the dashboard's card picker.
const w = window as any;
w.customCards = w.customCards || [];
if (!w.customCards.some((c: { type: string }) => c.type === "vitola-humidor-card")) {
  w.customCards.push({
    type: "vitola-humidor-card",
    name: "Vitola humidor",
    description: "What's in a humidor: humidity, temperature, sticks and the cigars on each shelf.",
    preview: false,
    documentationURL: "https://github.com/viktr68/ha-vitola",
  });
}
