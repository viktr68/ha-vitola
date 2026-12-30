// Dashboard cards (SPEC §9a). This file is loaded on every dashboard through
// frontend.add_extra_js_url, so it stays small; all cards on a page share one
// data load and subscription (card-base.ts). Here: the humidor card, what's in
// one humidor with its live climate. Read-only; a tap on a cigar opens it in
// the Vitola panel. The other cards live in their own card-*.ts files.

import "./ready.ts";
import "./i18n/cards.ts";
import { define } from "./define";
import { setLanguage, t } from "./i18n/index.ts";
import { LitElement, html, css, nothing } from "lit";
import { api, cigarPhotoId, type Index, type Hass, type Humidor } from "./api";
import { agingBadge } from "./aging";
import { agingStyles, attach, cap, cardHead, headStyles, listCard, VitolaCardEditor } from "./card-base";
import { climateShown, humidorScores, on, showsPublished, showsYours, type Scores } from "./card-options.ts";
import { searchBox, searchStyles } from "./card-search";
import { cutShelves, rowLimit, type CutShelf } from "./card-shelves.ts";
import { cigarMatcher, filterLayout } from "./cigar-search";
import { climateApi, valueText } from "./climate-api";
import "./card-review";
import "./card-pick";
import "./card-smoke";
import "./card-wishlist";
import "./card-stats";
import "./card-now";
import "./card-menu";
import { doorOpen } from "./door";
import { humidityOf, humidorCount, humidorLayout, temperatureOf, type ShelfLayout, type ShelfLine } from "./layout";
import { navigate } from "./nav";
import { pauseLine, pauseOf, pausesKey } from "./pause";
import "./photos";
import { badgeStyles, smallBadges } from "./score-badge";
import { foldKey, readFolded, saveFolded, shelfCount, toggled } from "./shelf-fold";

interface CardConfig {
  type: string;
  humidor?: string;
  title?: string;
  show_shelves?: boolean;
  /** Humidity and temperature, each with its own switch. `show_climate` is the older switch for both. */
  show_humidity?: boolean;
  show_temperature?: boolean;
  show_climate?: boolean;
  show_sticks?: boolean;
  /** "7 days: 94% in range" under the readings (SPEC §5a); off unless switched on. */
  show_in_range?: boolean;
  /** The aging badge on each line (SPEC §4a); off unless switched on. */
  show_aging?: boolean;
  /** Shelves fold by their name (SPEC §9a); off unless switched on. */
  show_fold?: boolean;
  /** A box to find a cigar in this humidor; off unless switched on. */
  show_search?: boolean;
  show_photos?: boolean;
  show_link?: boolean;
  /** At most this many cigar lines, then "and N more" (SPEC §9a). */
  rows?: number;
  /** Small published and household badges per line (SPEC §9m). `show_ratings` is the older switch for both. */
  scores?: Scores;
  show_ratings?: boolean;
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
    _range: { state: true },
    _q: { state: true },
    _folded: { state: true },
  };
  hass!: Hass;
  _config!: CardConfig;
  _index?: Index;
  _error = "";
  /** The share of the last 7 days in range, with what it was asked for. */
  _range?: { key: string; humidorId: string; percent: number | null; paused: boolean };
  _q = "";
  /** Folded shelves, as `foldKey`s; null until read from this browser. */
  _folded: Set<string> | null = null;
  private _detach?: () => void;

  static getConfigElement() {
    return document.createElement("vitola-humidor-card-editor");
  }

  static async getStubConfig(hass: Hass): Promise<Partial<CardConfig>> {
    try {
      const data = await api.data(hass);
      const first = data.humidors.find((h) => !h.archived);
      return first ? { humidor: first.id, show_link: false } : { show_link: false };
    } catch {
      return { show_link: false };
    }
  }

  setConfig(config: CardConfig) {
    if (!config) throw new Error(t("card.invalidConfig"));
    this._config = { show_shelves: true, show_photos: true, ...config };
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
    this._folded = null; // read again when the dashboard is back: the panel may have folded some
  }

  protected scheduleUpdate(): void | Promise<unknown> {
    // Draw once the user's language is here (SPEC §6c).
    const wait = setLanguage(this.hass);
    return wait ? wait.then(() => super.scheduleUpdate()) : super.scheduleUpdate();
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

  protected willUpdate() {
    if (this._config?.show_fold === true && !this._folded && this.hass) this._folded = readFolded(this.hass.user?.id);
    if (this._config?.show_in_range === true && this._index && this.hass) this.askRange(this._index);
  }

  /** Asked once per humidor, target and hour: the figure moves slowly (SPEC §5a). */
  private askRange(index: Index) {
    const h = pick(index, this._config);
    if (!h?.humidity_entity) return;
    const hour = Math.floor(Date.now() / 3_600_000);
    const key = [h.id, h.humidity_entity, h.target_humidity_min, h.target_humidity_max, h.calibrations?.length ?? 0, pausesKey(h), hour].join("|");
    if (this._range?.key === key) return;
    const before = this._range?.humidorId === h.id ? this._range.percent : null;
    this._range = { key, humidorId: h.id, percent: before, paused: false };
    climateApi
      .history(this.hass, h.id, "7d", false)
      .then((c) => {
        if (this._range?.key === key) this._range = { key, humidorId: h.id, percent: c.humidity?.figures?.in_range ?? null, paused: Boolean(c.paused) };
      })
      .catch(() => undefined); // the line is a nice-to-have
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
    const shown = climateShown(this._config);
    const humidity = shown.humidity ? humidityOf(this.hass.states, h) : null;
    const temperature = shown.temperature ? temperatureOf(this.hass.states, h) : null;
    const open = (shown.humidity || shown.temperature) && doorOpen(this.hass.states, h);
    const sticks = on(this._config.show_sticks);
    const range = this._config.show_in_range === true && this._range?.humidorId === h.id ? this._range.percent : null;
    // Said with the humidity it explains; resuming is in the panel, as no card writes anything (SPEC §9a).
    const pause = shown.humidity && h.humidity_entity ? pauseOf(h) : null;
    return html`<ha-card>
      ${cardHead(this, this._config.title || h.name, { view: "humidor", id: h.id }, on(this._config.show_link))}
      ${humidity || temperature || sticks || open
        ? html`<div class="stats">
        ${humidity
          ? html`<div class="stat">
              <span class="value ${humidity.out && count > 0 ? "bad" : ""}">${isNaN(humidity.value) ? "—" : valueText(humidity.value, "%", 0)}</span>
              <span class="muted">${t("card.humidity")}</span>
            </div>`
          : nothing}
        ${temperature
          ? html`<div class="stat">
              <span class="value">${isNaN(temperature.value) ? "—" : `${Math.round(temperature.value * 10) / 10}${temperature.unit}`}</span>
              <span class="muted">${t("card.temperature")}</span>
            </div>`
          : nothing}
        ${sticks
          ? html`<div class="stat">
              <span class="value">${count}${h.capacity ? html`<small> / ${h.capacity}</small>` : nothing}</span>
              <span class="muted">${t("card.sticks")}</span>
            </div>`
          : nothing}
        ${open ? html`<span class="door-open">${t("door.cardOpen")}</span>` : nothing}
      </div>`
        : nothing}
      ${pause
        ? html`<a class="paused" href="#" @click=${(e: Event) => {
            e.preventDefault();
            navigate(this, { view: "climate", id: h.id });
          }}>${pauseLine(this.hass, pause)}</a>`
        : nothing}
      ${range != null ? html`<div class="muted range">${t("card.humidorInRange", { percent: Math.round(range) })}${this._range?.paused ? ` · ${t("pause.leftOutShort")}` : ""}</div>` : nothing}
      ${this.renderShelves(h)}
    </ha-card>`;
  }

  /** What the card lists: the shelves cut to `rows`, or while searching every match. */
  private renderShelves(h: Humidor) {
    const index = this._index!;
    const layout = humidorLayout(index, h);
    if (!layout.some(shelfCount)) {
      return this._config.show_shelves === false ? nothing : html`<div class="pad muted">${t("card.empty")}</div>`;
    }
    if (this._config.show_search !== true) return this.renderList(h, layout);
    // One template for every search text, so the box keeps its focus while typing.
    const matches = cigarMatcher(this._q);
    return html`${searchBox(this._q, (q) => (this._q = q))}
      ${matches ? this.renderFound(h, filterLayout(layout, (line) => matches(index.cigars.get(line.cigarId)))) : this.renderList(h, layout)}`;
  }

  private renderFound(h: Humidor, found: ShelfLayout[]) {
    return found.length
      ? html`<div class="shelves">${found.map((s) => this.renderShelf(h, s, false))}</div>`
      : html`<div class="pad muted">${t("card.noMatch")}</div>`;
  }

  private renderList(h: Humidor, layout: ShelfLayout[]) {
    if (this._config.show_shelves === false) return nothing;
    const folds = this._config.show_fold === true && h.shelves.length > 0;
    const { shelves, more } = cutShelves(layout, rowLimit(this._config.rows), (name) => folds && !!this._folded?.has(foldKey(h.id, name)));
    return html`<div class="shelves">
      ${shelves.map((s) => this.renderShelf(h, s, folds))}
      ${more
        ? html`<a
            class="more"
            href="#"
            @click=${(e: Event) => {
              e.preventDefault();
              navigate(this, { view: "humidor", id: h.id });
            }}
            >${t("card.humidorMore", { count: more })}</a
          >`
        : nothing}
    </div>`;
  }

  private renderShelf(h: Humidor, s: CutShelf, folds: boolean) {
    const name = s.name || t("card.noShelf");
    // An empty shelf has nothing to fold.
    const head = !h.shelves.length
      ? nothing
      : folds && s.sticks
        ? html`<button class="shelf fold" type="button" aria-expanded=${String(!s.folded)} @click=${() => this.toggleFold(foldKey(h.id, s.name))}>
            <span class="chevron" aria-hidden="true"></span>
            <span class="fold-name">${name}</span>
            ${s.folded ? html`<span class="folded-count">${t("common.sticks", { count: s.sticks })}</span>` : nothing}
          </button>`
        : html`<div class="shelf">${name}</div>`;
    if (s.folded) return head;
    return html`${head} ${s.loose.length || !s.compartments.length ? this.renderLines(s.loose) : nothing}
    ${s.compartments.map(
      (c) => html`<div class="compartment">
        <div class="sub">${c.name}</div>
        ${this.renderLines(c.lines)}
      </div>`,
    )}`;
  }

  /** Folds are the Humidors screen's own (SPEC §9); read again first, as another card may have changed them. */
  private toggleFold(key: string) {
    const user = this.hass.user?.id;
    this._folded = toggled(this._folded ?? new Set(), key);
    const saved = readFolded(user);
    if (this._folded.has(key)) saved.add(key);
    else saved.delete(key);
    saveFolded(saved, user);
  }

  private renderLines(lines: ShelfLine[]) {
    if (!lines.length) return html`<div class="muted empty">${t("card.empty")}</div>`;
    const scores = humidorScores(this._config);
    const aging = this._config.show_aging === true;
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
        <span class="name">${line.name}${line.box ? html`<span class="box">${line.box}</span>` : nothing}</span>${aging ? agingBadge(line.aging) : nothing}${smallBadges(this._index!.settings, {
          cigar: showsPublished(scores) ? this._index!.cigars.get(line.cigarId) : undefined,
          yours: showsYours(scores) ? this._index!.averageScore(this._index!.reviewsOf(line.cigarId)) : null,
        })}<span class="count">${line.count}</span>
      </div>`,
    );
  }

  static styles = [
    headStyles,
    badgeStyles,
    agingStyles,
    searchStyles,
    css`
    .paused {
      display: block;
      margin: 0 0 4px;
      font-size: 14px;
      color: var(--primary-text-color);
      text-decoration: none;
    }
    .range {
      margin: 0 0 4px;
    }
    .aging {
      flex: none;
    }
    .more {
      display: block;
      padding: 8px 2px 2px;
      font-size: 14px;
      color: var(--primary-color);
      text-decoration: none;
    }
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
    .fold {
      display: flex;
      align-items: center;
      gap: 8px;
      width: 100%;
      min-height: 40px;
      margin: 2px 0 0;
      padding: 0 2px;
      border: none;
      background: none;
      font-family: inherit;
      text-align: left;
      cursor: pointer;
    }
    .fold-name {
      flex: 1;
      min-width: 0;
    }
    .chevron {
      flex: none;
      width: 6px;
      height: 6px;
      margin: 0 2px;
      border-right: 2px solid currentColor;
      border-bottom: 2px solid currentColor;
      transform: rotate(-45deg);
    }
    [aria-expanded="true"] > .chevron {
      transform: translateY(-2px) rotate(45deg);
    }
    .folded-count {
      font-weight: 400;
      text-transform: none;
      letter-spacing: normal;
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
    .box {
      display: block;
      font-size: 12px;
      color: var(--secondary-text-color);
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
  `,
  ];
}
define("vitola-humidor-card", VitolaHumidorCard);

// ----- the card's editor ------------------------------------------------------------------

class VitolaHumidorCardEditor extends VitolaCardEditor<CardConfig> {
  /** A new switch replaces the older one that covered it, keeping what was shown. */
  protected change(values: Partial<CardConfig>) {
    if ("scores" in values) values = { ...values, show_ratings: undefined };
    if ("show_humidity" in values || "show_temperature" in values) {
      const was = climateShown(this._config);
      values = { show_humidity: was.humidity, show_temperature: was.temperature, ...values, show_climate: undefined };
    }
    super.change(values);
  }

  protected fields() {
    const humidors = this.humidors();
    const climate = climateShown(this._config);
    return html`
      ${this.select<string>("humidor", t("card.editorHumidor"), [
        [undefined, humidors.length === 1 ? t("card.humidorOnly") : t("card.humidorPickOption")],
        ...humidors.map((h) => [h.id, h.name] as [string, string]),
      ])}
      ${this.text("title", t("card.editorTitle"), t("card.humidorTitlePlaceholder"))}
      ${this.scoresField(humidorScores(this._config))}
      ${this.shows(
        this.check("show_humidity", cap(t("card.humidity")), climate.humidity),
        this.check("show_temperature", cap(t("card.temperature")), climate.temperature),
        this.check("show_sticks", t("card.showCount")),
        this.check("show_in_range", t("card.showInRange"), false),
        this.check("show_shelves", t("card.showShelves")),
        this.check("show_fold", t("card.showFold"), false),
        this.check("show_search", t("humidors.search"), false),
        this.check("show_photos", t("card.showPhotos")),
        this.check("show_aging", t("card.showAging"), false),
        this.linkCheck(),
      )}
      ${this.select<number>(
        "rows",
        t("card.humidorRows"),
        [[undefined, t("card.humidorRowsAll")], ...[5, 10, 15, 20, 30].map((n) => [n, String(n)] as [number, string])],
      )}
    `;
  }
}
define("vitola-humidor-card-editor", VitolaHumidorCardEditor);

// The card picker reads these once, at load: use the user's language if HA is already up.
listCard("vitola-humidor-card", "card.listHumidorName", "card.listHumidorText", false);
listCard("vitola-last-review-card", "card.listReviewName", "card.listReviewText");
listCard("vitola-pick-card", "card.listPickName", "card.listPickText");
listCard("vitola-smoke-card", "card.listSmokeName", "card.listSmokeText");
listCard("vitola-wishlist-card", "card.listWishlistName", "card.listWishlistText");
listCard("vitola-stats-card", "card.listStatsName", "card.listStatsText");
listCard("vitola-now-smoking-card", "card.listNowName", "card.listNowText");
listCard("vitola-menu-card", "card.listMenuName", "card.listMenuText");
