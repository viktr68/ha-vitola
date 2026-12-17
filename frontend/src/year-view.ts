// Your year (SPEC §9i): one calendar year of the viewer's own smokes, and the same as a
// picture to share. The server counts (vitola/year); this screen shows and draws it.

import { define } from "./define";
import { LitElement, html, css, nothing } from "lit";
import type { Hass, Index } from "./api";
import { barRows, barStyles, type ChartPoint } from "./charts";
import "./charts";
import { cigarName, errorText, flavorLabel, round, t } from "./format";
import { gatheringApi, namesText, type User } from "./gathering-api";
import type { Key } from "./i18n/index.ts";
import { navigate } from "./nav";
import { segmented } from "./segmented";
import { cardBlob, type CardShape, type CardStyle } from "./share-card";
import { daysText } from "./stats-view";
import { shared } from "./styles";
import { yearApi, type YearData, type YearPerson } from "./year-api";
import { drawYearCard, hoursOf, yearCardContent, type YearCardHelpers } from "./year-card";

const SHAPES: CardShape[] = ["square", "story"];
const STYLES: CardStyle[] = ["light", "dark"];
const SHAPE_LABELS: Record<CardShape, Key> = { square: "share.shapeSquare", story: "share.shapeStory" };
const STYLE_LABELS: Record<CardStyle, Key> = { light: "share.styleLight", dark: "share.styleDark" };
/** Shape and style are the review card's choice too (SPEC §8b). */
const PREFS = "vitola.share";

export class VitolaYearView extends LitElement {
  static properties = {
    hass: { attribute: false },
    index: { attribute: false },
    year: { attribute: false },
    share: { attribute: false },
    _data: { state: true },
    _error: { state: true },
    _users: { state: true },
    _shape: { state: true },
    _style: { state: true },
    _place: { state: true },
    _people: { state: true },
    _name: { state: true },
    _url: { state: true },
    _file: { state: true },
    _busy: { state: true },
  };
  hass!: Hass;
  index!: Index;
  /** The year in the address; unset = the newest one offered. */
  year?: number;
  share = false;
  _data?: YearData;
  _error = "";
  _users: User[] = [];
  _shape: CardShape = "square";
  _style: CardStyle = "light";
  _place = false;
  _people = false;
  _name = false;
  _url = "";
  _file?: File;
  _busy = false;
  private _asked = 0;
  private _token = 0;
  private _drawn = "";
  private _canvas = document.createElement("canvas");

  connectedCallback() {
    super.connectedCallback();
    try {
      const prefs = JSON.parse(localStorage.getItem(PREFS) ?? "{}");
      if (SHAPES.includes(prefs.shape)) this._shape = prefs.shape;
      if (STYLES.includes(prefs.style)) this._style = prefs.style;
    } catch {
      /* no saved choice */
    }
    gatheringApi.users(this.hass).then(
      (users) => (this._users = users),
      () => undefined, // names fall back to "Someone"
    );
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    if (this._url) URL.revokeObjectURL(this._url);
    this._url = "";
    this._drawn = "";
  }

  protected willUpdate(changed: Map<string, unknown>) {
    // Opening the picture (or another year) starts with every private detail off again.
    if (changed.has("share") || changed.has("year")) this._place = this._people = this._name = false;
  }

  protected updated(changed: Map<string, unknown>) {
    if (changed.has("index") || changed.has("year")) this.load();
    if (this.share && this._data?.year) {
      const key = JSON.stringify([this._data, this._shape, this._style, this._place, this._people, this._name, this._users.length, this.index.settings.score_scale]);
      if (key !== this._drawn) {
        this._drawn = key;
        this.redraw();
      }
    }
  }

  private async load() {
    const ask = ++this._asked;
    try {
      const data = await yearApi.get(this.hass, this.year);
      if (ask !== this._asked) return;
      this._data = data;
      this._error = "";
    } catch (err) {
      if (ask === this._asked) this._error = errorText(err);
    }
  }

  // ----- formatting -----------------------------------------------------------

  private get locale(): string {
    return this.hass.locale?.language || this.hass.language;
  }

  private score(v: number): string {
    const scale = this._data?.score_scale ?? 100;
    const text = scale === 100 ? String(Math.round(v)) : this.number(round(v, 1));
    return scale === 5 ? `${text} ★` : text;
  }

  private number(n: number): string {
    return new Intl.NumberFormat(this.locale, { maximumFractionDigits: 1 }).format(n);
  }

  private month(m: number, style: "long" | "short" = "long"): string {
    return new Date(2000, m - 1, 1).toLocaleDateString(this.locale, { month: style });
  }

  private person(p: YearPerson): string {
    if (p.user_id) return this._users.find((u) => u.id === p.user_id)?.name || t("year.someone");
    return (p.guest_id && this.index.data.guests?.find((g) => g.id === p.guest_id)?.name) || t("year.guest");
  }

  /** The viewer's name from their person entity (as on review cards); null when there is none. */
  private ownName(): string | null {
    const id = this.hass.user?.id;
    if (!id) return null;
    const person = Object.values(this.hass.states).find((s) => s.entity_id.startsWith("person.") && s.attributes.user_id === id);
    if (person?.attributes.friendly_name) return String(person.attributes.friendly_name);
    return this.hass.user?.name || null;
  }

  private helpers(): YearCardHelpers {
    return {
      cigar: (id) => cigarName(this.index.cigars.get(id)),
      score: (v) => this.score(v),
      month: (m) => this.month(m),
      days: daysText,
      person: (p) => this.person(p),
      flavor: (key, label) => {
        // The built-in wheel's tags show translated, the user's own as typed.
        const shown = flavorLabel(key);
        return shown === key ? label : shown;
      },
      names: namesText,
      number: (n) => this.number(n),
    };
  }

  private go(year: number | undefined, share = this.share) {
    navigate(this, { view: "year", year, share }, true);
  }

  // ----- the picture ----------------------------------------------------------

  private async redraw() {
    const data = this._data;
    if (!data?.year) return;
    const token = ++this._token;
    this._busy = true;
    try {
      const content = yearCardContent(data, { place: this._place, people: this._people, name: this._name ? this.ownName() : null }, this.helpers());
      drawYearCard(this._canvas, content, this._shape, this._style);
      const blob = await cardBlob(this._canvas);
      if (token !== this._token) return;
      if (this._url) URL.revokeObjectURL(this._url);
      this._file = new File([blob], `vitola-year-${data.year}.jpg`, { type: blob.type });
      this._url = URL.createObjectURL(blob);
      this._error = "";
    } catch (err) {
      this._error = errorText(err);
    } finally {
      if (token === this._token) this._busy = false;
    }
  }

  private remember(change: Partial<{ shape: CardShape; style: CardStyle }>) {
    if (change.shape) this._shape = change.shape;
    if (change.style) this._style = change.style;
    let prefs = {};
    try {
      prefs = JSON.parse(localStorage.getItem(PREFS) ?? "{}");
    } catch {
      /* start over */
    }
    localStorage.setItem(PREFS, JSON.stringify({ ...prefs, shape: this._shape, style: this._style }));
  }

  private get canShare(): boolean {
    try {
      return !!this._file && typeof navigator.share === "function" && !!navigator.canShare?.({ files: [this._file] });
    } catch {
      return false;
    }
  }

  private async shareFile() {
    if (!this._file) return;
    try {
      await navigator.share({ files: [this._file] });
    } catch (err) {
      if ((err as DOMException)?.name !== "AbortError") this._error = t("share.shareFailed", { error: errorText(err) });
    }
  }

  // ----- render ---------------------------------------------------------------

  render() {
    const d = this._data;
    if (!d) return this._error ? html`<div class="error-box">${this._error}</div>` : html`<p class="muted">${t("common.loading")}</p>`;
    if (!d.year) {
      return html`<div class="card">
        <h2>${t("year.noneTitle")}</h2>
        <p class="muted">${t("year.noneText")}</p>
      </div>`;
    }
    return html`
      ${this._error ? html`<div class="error-box">${this._error}</div>` : nothing}
      ${d.years.length > 1 || !d.years.includes(d.year)
        ? html`<div class="filters">
            ${segmented(d.years.includes(d.year) ? d.years : [d.year, ...d.years], d.year, (y) => y && this.go(y), { clearable: false, label: String })}
          </div>`
        : nothing}
      ${!d.smokes
        ? html`<div class="card"><p class="muted">${t("year.noSmokes", { year: d.year })}</p></div>`
        : this.share
          ? this.renderShare(d)
          : this.renderYear(d)}
    `;
  }

  private tiles(items: [string, string][]) {
    return html`<div class="tiles">
      ${items.map(([value, name]) => html`<div class="tile"><div class="tile-value">${value}</div><div class="muted">${name}</div></div>`)}
    </div>`;
  }

  private highlight(label: string, value: unknown, click?: () => void) {
    return html`<div class="highlight">
      <div class="muted">${label}</div>
      ${click ? html`<button class="link value" @click=${click}>${value}</button>` : html`<div class="value">${value}</div>`}
    </div>`;
  }

  private renderYear(d: YearData) {
    const h = this.helpers();
    const tiles: [string, string][] = [[String(d.smokes), t("year.tileSmokes", { count: d.smokes })]];
    if (d.minutes) tiles.push([this.number(hoursOf(d.minutes)), t("year.tileHours", { count: hoursOf(d.minutes) })]);
    if (d.new_brands?.length) tiles.push([String(d.new_brands.length), t("year.tileNewBrands", { count: d.new_brands.length })]);
    if (d.new_countries?.length) tiles.push([String(d.new_countries.length), t("year.tileNewCountries", { count: d.new_countries.length })]);
    const months: ChartPoint[] = (d.months ?? []).map((n, i) => ({
      label: this.month(i + 1, "short"),
      value: n,
      text: t("year.monthReadout", { month: this.month(i + 1), smokes: t("year.smokes", { count: n }) }),
    }));
    const review = (id: string) => () => navigate(this, { view: "review", id });
    const cigar = (id: string) => () => navigate(this, { view: "cigar", id });
    return html`
      <section class="card">
        <div class="hero">
          <h2>${t("year.title", { year: d.year! })}</h2>
          <button class="primary" @click=${() => this.go(d.year!, true)}>${t("year.shareButton")}</button>
        </div>
        ${this.tiles(tiles)}
        ${d.minutes && d.untimed ? html`<p class="muted sub">${t("year.untimed", { count: d.untimed })}</p>` : nothing}
        ${!d.minutes ? html`<p class="muted sub">${t("year.noTimes")}</p>` : nothing}
      </section>

      <section class="card">
        <h2>${t("year.highlights")}</h2>
        ${d.top_scored
          ? this.highlight(t("year.topScored"), t("year.cigarScore", { cigar: h.cigar(d.top_scored.cigar_id), score: this.score(d.top_scored.score) }), review(d.top_scored.review_id))
          : nothing}
        ${d.most_smoked
          ? this.highlight(t("year.mostSmoked"), t("year.cigarTimes", { cigar: h.cigar(d.most_smoked.cigar_id), count: d.most_smoked.smokes }), cigar(d.most_smoked.cigar_id))
          : nothing}
        ${d.longest_rested
          ? this.highlight(t("year.longestRested"), t("year.cigarRested", { cigar: h.cigar(d.longest_rested.cigar_id), rest: daysText(d.longest_rested.days) }), review(d.longest_rested.review_id))
          : nothing}
        ${d.favorite_place
          ? this.highlight(t("year.favoritePlace"), t("year.placeSmokes", { place: d.favorite_place.name, count: d.favorite_place.smokes }))
          : nothing}
        ${d.busiest_month
          ? this.highlight(t("year.busiestMonth"), t("year.monthSmokes", { month: this.month(d.busiest_month.month), count: d.busiest_month.smokes }))
          : nothing}
        ${d.new_brands?.length ? this.highlight(t("year.newBrands"), d.new_brands.join(", ")) : nothing}
        ${d.new_countries?.length ? this.highlight(t("year.newCountries"), d.new_countries.join(", ")) : nothing}
      </section>

      <section class="card">
        <h2>${t("year.perMonth")}</h2>
        <vitola-chart kind="columns" .points=${months} .yFormat=${(n: number) => String(Math.round(n))}></vitola-chart>
      </section>

      ${d.flavors?.length
        ? html`<section class="card">
            <h2>${t("year.topFlavors")}</h2>
            <p class="muted sub">${t("year.flavorsSub")}</p>
            ${barRows(d.flavors.map((f) => ({ label: h.flavor(f.key, f.label), value: f.smokes, text: t("year.smokes", { count: f.smokes }) })))}
          </section>`
        : nothing}

      ${d.together
        ? html`<section class="card">
            <h2>${t("year.withOthers")}</h2>
            <p class="muted sub">${t("year.togetherText", { smokes: t("year.smokes", { count: d.together.smokes }), gatherings: t("year.gatherings", { count: d.together.gatherings }) })}</p>
            ${d.together.people.length
              ? barRows(d.together.people.map((p) => ({ label: this.person(p), value: p.smokes, text: t("year.smokes", { count: p.smokes }) })))
              : nothing}
          </section>`
        : nothing}
    `;
  }

  private renderShare(d: YearData) {
    const place = d.favorite_place?.name;
    const people = d.together?.people.length ? namesText(d.together.people.slice(0, 3).map((p) => this.person(p))) : "";
    const name = this.ownName();
    const tick = (on: boolean, set: (v: boolean) => void, text: string, detail: string) =>
      html`<label class="check"><input type="checkbox" .checked=${on} @change=${(e: Event) => set((e.target as HTMLInputElement).checked)} />
        <span>${text} <span class="muted">${detail}</span></span></label>`;
    return html`
      <div class="preview ${this._shape}">
        ${this._url ? html`<img src=${this._url} alt=${t("year.previewAlt", { year: d.year! })} />` : html`<div class="blank muted">${t("share.making")}</div>`}
      </div>
      <div class="card">
        <div class="actions first">
          ${this.canShare ? html`<button class="primary" ?disabled=${this._busy} @click=${this.shareFile}>${t("share.share")}</button>` : nothing}
          ${this._url && this._file
            ? html`<a class="button ${this.canShare ? "" : "primary"}" href=${this._url} download=${this._file.name}>${t("share.saveImage")}</a>`
            : nothing}
        </div>
        <p class="muted">
          ${t("share.madeHere")} ${/iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)
            ? t("share.holdToSave")
            : ""}
        </p>
      </div>
      <div class="card">
        <h3>${t("share.shape")}</h3>
        ${segmented(SHAPES, this._shape, (x) => x && this.remember({ shape: x }), { clearable: false, label: (x) => t(SHAPE_LABELS[x]) })}
        <h3>${t("share.style")}</h3>
        ${segmented(STYLES, this._style, (x) => x && this.remember({ style: x }), { clearable: false, label: (x) => t(STYLE_LABELS[x]) })}
      </div>
      <div class="card">
        <h3>${t("share.alsoShow")}</h3>
        <p class="muted">${t("year.alsoShowHelp")}</p>
        ${place ? tick(this._place, (v) => (this._place = v), t("year.tickPlace"), `(${place})`) : nothing}
        ${people ? tick(this._people, (v) => (this._people = v), t("year.tickPeople"), `(${people})`) : nothing}
        ${name ? tick(this._name, (v) => (this._name = v), t("year.tickName"), `(${name})`) : nothing}
        ${!place && !people && !name ? html`<p class="muted">${t("share.nothingToAdd")}</p>` : nothing}
        <p class="muted">${t("year.never")}</p>
      </div>
    `;
  }

  static styles = [
    shared,
    barStyles,
    css`
      .filters {
        margin-bottom: 12px;
      }
      .sub {
        margin: 0 0 8px;
      }
      .hero {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        flex-wrap: wrap;
      }
      .hero h2 {
        margin: 0;
      }
      .tiles {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(130px, 1fr));
        gap: 8px;
        margin: 12px 0 8px;
      }
      .tile {
        background: var(--secondary-background-color);
        border-radius: 8px;
        padding: 8px 10px;
        min-width: 0;
      }
      .tile-value {
        font-size: 24px;
        font-weight: 500;
        font-variant-numeric: tabular-nums;
      }
      .tile .muted {
        font-size: 12px;
      }
      .highlight {
        padding: 8px 0;
        border-top: 1px solid var(--divider-color);
      }
      .highlight:first-of-type {
        border-top: none;
      }
      .highlight .muted {
        font-size: 12px;
      }
      .highlight .value {
        font-size: 16px;
        text-align: left;
        padding: 2px 0 0;
      }
      .preview {
        display: flex;
        justify-content: center;
        margin-bottom: 12px;
      }
      .preview img,
      .preview .blank {
        width: 100%;
        max-width: 420px;
        aspect-ratio: 1;
        border-radius: 12px;
        box-shadow: 0 1px 6px rgba(0, 0, 0, 0.25);
        display: block;
        -webkit-touch-callout: default;
      }
      .preview.story img,
      .preview.story .blank {
        aspect-ratio: 9 / 16;
        max-width: 300px;
      }
      .preview .blank {
        display: flex;
        align-items: center;
        justify-content: center;
        background: var(--secondary-background-color);
      }
      .card h3:first-child {
        margin-top: 0;
      }
      .actions.first {
        margin-top: 0;
        justify-content: flex-start;
      }
      a.button {
        display: inline-flex;
        align-items: center;
        font-size: 14px;
        font-weight: 500;
        border-radius: 18px;
        padding: 8px 16px;
        min-height: 36px;
        box-sizing: border-box;
        border: 1px solid var(--divider-color);
        text-decoration: none;
        color: var(--primary-color);
      }
      a.button.primary {
        background: var(--primary-color);
        color: var(--text-primary-color, #fff);
        border-color: var(--primary-color);
      }
      .check {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 6px 0;
      }
      .check input {
        width: 20px;
        height: 20px;
        flex: none;
      }
    `,
  ];
}
define("vitola-year-view", VitolaYearView);
