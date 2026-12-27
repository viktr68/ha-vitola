// What every dashboard card (SPEC §9a) shares: one data load and one change
// subscription for all cards on a page, a small card base and an editor base.

import { LitElement, html, css, nothing, type CSSResultGroup, type PropertyDeclarations, type TemplateResult } from "lit";
import { setLanguage, t, type Key } from "./i18n/index.ts";
import { errorText } from "./i18n/messages.ts";
import { api, Index, type Cigar, type Hass } from "./api";
import { on, SCORES, scoresOf, showsPublished, showsYours, type Scores } from "./card-options.ts";
import { navigate, PREFIX, toPath, type Route } from "./nav";
import "./photos";
import { smallBadges } from "./score-badge";

// ----- one data load and subscription for every card on the page -------------------------

type Listener = (index: Index | undefined, error: string) => void;
const listeners = new Set<Listener>();
let current: Index | undefined;
let lastError = "";
let unsub: Promise<() => void> | undefined;
let timer: number | undefined;

/** A websocket error as the card shows it; Vitola missing gets a plain line. */
export const errorOf = (err: any): string =>
  err?.code === "not_loaded" || err?.code === "unknown_command"
    ? t("card.notSetUp")
    : errorText(err);

async function load(hass: Hass) {
  try {
    current = new Index(await api.data(hass));
    lastError = "";
  } catch (err: any) {
    await setLanguage(hass);
    lastError = errorOf(err);
  }
  listeners.forEach((l) => l(current, lastError));
}

export function attach(hass: Hass, listener: Listener): () => void {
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

// ----- the header every card shares ------------------------------------------------------

/**
 * A card's header (SPEC §9a): the title, which opens the card's own screen when it has one,
 * and the "Vitola" link to the panel's main page, unless the card hides it.
 */
export function cardHead(el: HTMLElement, title: string, route: Route | undefined, link = true) {
  const go = (e: Event, to: Route) => {
    e.preventDefault();
    navigate(el, to);
  };
  return html`<div class="head">
    ${route
      ? html`<a class="title" href=${PREFIX + toPath(route)} @click=${(e: Event) => go(e, route)}>${title}</a>`
      : html`<div class="title">${title}</div>`}
    ${link
      ? html`<a class="open" href=${PREFIX} title=${t("card.openVitola")} @click=${(e: Event) => go(e, { view: "humidors" })}>Vitola</a>`
      : nothing}
  </div>`;
}

export const headStyles = css`
  .head {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .title {
    flex: 1;
    min-width: 0;
    font-size: 20px;
    line-height: 28px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    color: inherit;
    text-decoration: none;
  }
  a.title:hover {
    text-decoration: underline;
  }
  .open {
    flex: none;
    font-size: 13px;
    color: var(--primary-color);
    text-decoration: none;
    padding: 4px;
  }
`;

/** The aging badge (aging.ts), in the cards' size. */
export const agingStyles = css`
    .aging {
      display: inline-block;
      font-size: 11px;
      font-weight: 500;
      line-height: 16px;
      padding: 1px 7px;
      border-radius: 9px;
      white-space: nowrap;
      border: 1px solid currentColor;
    }
    .aging.fresh {
      color: var(--info-color, #039be5);
    }
    .aging.resting {
      color: var(--warning-color, #ffa600);
    }
    .aging.ready {
      color: var(--text-primary-color, #fff);
      background: var(--success-color, #43a047);
      border-color: var(--success-color, #43a047);
    }
    .aging.closing {
      color: var(--text-primary-color, #fff);
      background: var(--warning-color, #ffa600);
      border-color: var(--warning-color, #ffa600);
    }
    .aging.past {
      color: var(--text-primary-color, #fff);
      background: var(--error-color, #db4437);
      border-color: var(--error-color, #db4437);
    }
`;

// ----- the cards ------------------------------------------------------------------------

export interface BaseConfig {
  type: string;
  title?: string;
  show_photos?: boolean;
  /** The "Vitola" link in the header; the title opens the panel either way. */
  show_link?: boolean;
  /** Which score badges show, on the cards that have them. */
  scores?: Scores;
}

/** A read-only card on the shared data. Subclasses render the body. */
export abstract class VitolaCard<C extends BaseConfig> extends LitElement {
  static properties: PropertyDeclarations = {
    hass: { attribute: false },
    _config: { state: true },
    _index: { state: true },
    _error: { state: true },
  };
  hass!: Hass;
  _config!: C;
  _index?: Index;
  _error = "";
  private _detach?: () => void;

  protected abstract defaults(): Partial<C>;
  protected abstract defaultTitle(): string;
  protected abstract body(index: Index): TemplateResult | TemplateResult[];
  /** The panel screen the card's title opens (SPEC §9a); none: a plain title. */
  protected titleRoute(_index: Index): Route | undefined {
    return undefined;
  }

  setConfig(config: C) {
    if (!config) throw new Error(t("card.invalidConfig"));
    this._config = { show_photos: true, ...this.defaults(), ...config };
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
      if (index) this.indexChanged();
    });
  }

  /** Called after every data load (stock or reviews changed). */
  protected indexChanged() {}

  protected thumb(photoId: string | undefined | null) {
    if (this._config.show_photos === false) return nothing;
    return photoId
      ? html`<vitola-photo class="thumb" .hass=${this.hass} .photoId=${photoId}></vitola-photo>`
      : html`<span class="thumb blank"></span>`;
  }

  /** The score badges the card's `scores` option allows. */
  protected badges(index: Index, cigar: Cigar | undefined, yours: number | null | undefined) {
    const scores = scoresOf(this._config);
    return smallBadges(index.settings, {
      cigar: showsPublished(scores) ? cigar : undefined,
      yours: showsYours(scores) ? yours : null,
    });
  }

  render() {
    if (!this._config) return nothing;
    const content = this._error
      ? html`<div class="muted">${this._error}</div>`
      : this._index
        ? this.body(this._index)
        : html`<div class="muted">${t("common.loading")}</div>`;
    return html`<ha-card>
      ${cardHead(this, this._config.title || this.defaultTitle(), this._index && this.titleRoute(this._index), on(this._config.show_link))}
      ${content}
    </ha-card>`;
  }

  static styles: CSSResultGroup = [
    headStyles,
    agingStyles,
    css`
    :host {
      display: block;
    }
    ha-card {
      padding: 12px 16px;
      height: 100%;
      box-sizing: border-box;
    }
    .head {
      margin-bottom: 4px;
    }
    .muted {
      color: var(--secondary-text-color);
      font-size: 14px;
    }
    .line {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 8px 2px;
      border-bottom: 1px solid var(--divider-color);
    }
    .line:last-child {
      border-bottom: none;
    }
    .tap {
      cursor: pointer;
    }
    .tap:hover {
      background: var(--secondary-background-color);
    }
    .grow {
      flex: 1;
      min-width: 0;
    }
    .name,
    .one {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .name {
      font-weight: 500;
    }
    .thumb {
      width: 40px;
      height: 40px;
      flex: none;
      pointer-events: none;
      border-radius: 6px;
      overflow: hidden;
    }
    .thumb.blank {
      background: var(--secondary-background-color);
    }
    .score {
      font-size: 18px;
      font-weight: 500;
      flex: none;
    }
    button {
      font: inherit;
      font-size: 14px;
      font-weight: 500;
      border-radius: 18px;
      padding: 6px 14px;
      min-height: 36px;
      cursor: pointer;
      border: 1px solid var(--divider-color);
      background: transparent;
      color: var(--primary-color);
      flex: none;
    }
    button.primary {
      background: var(--primary-color);
      color: var(--text-primary-color, #fff);
      border-color: var(--primary-color);
    }
  `,
  ];
}

// ----- the editors ----------------------------------------------------------------------

/** A card editor: plain fields that write the card's options as they change. */
export abstract class VitolaCardEditor<C extends BaseConfig> extends LitElement {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
    _index: { state: true },
    _error: { state: true },
  };
  hass!: Hass;
  _config!: C;
  _index?: Index;
  _error = "";
  private _detach?: () => void;

  protected abstract fields(index: Index | undefined): TemplateResult;

  setConfig(config: C) {
    this._config = config;
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this._detach?.();
    this._detach = undefined;
  }

  protected scheduleUpdate(): void | Promise<unknown> {
    // Draw once the user's language is here (SPEC §6c).
    const wait = setLanguage(this.hass);
    return wait ? wait.then(() => super.scheduleUpdate()) : super.scheduleUpdate();
  }

  protected updated() {
    if (this.hass && !this._detach) {
      this._detach = attach(this.hass, (index, error) => {
        this._index = index;
        this._error = error;
      });
    }
  }

  protected change(values: Partial<C>) {
    const config: any = { ...this._config, ...values };
    for (const [k, v] of Object.entries(values)) {
      if (v === undefined || v === "" || (Array.isArray(v) && !v.length)) delete config[k];
    }
    this._config = config;
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config }, bubbles: true, composed: true }));
  }

  protected humidors() {
    return this._index?.shownHumidors() ?? [];
  }

  protected text(key: keyof C & string, title: string, placeholder: string) {
    return html`<label class="field">
      ${title}
      <input
        .value=${(this._config[key] as string | undefined) ?? ""}
        placeholder=${placeholder}
        @input=${(e: InputEvent) => this.change({ [key]: (e.target as HTMLInputElement).value || undefined } as Partial<C>)}
      />
    </label>`;
  }

  /** A switch; `on` is its value when the option is not set. */
  protected check(key: keyof C & string, title: string, on = true) {
    const value = this._config[key] as boolean | undefined;
    return html`<label class="check">
      <input
        type="checkbox"
        .checked=${value ?? on}
        @change=${(e: Event) => this.change({ [key]: (e.target as HTMLInputElement).checked } as Partial<C>)}
      />
      ${title}
    </label>`;
  }

  /**
   * A drop-down. `fallback` is what an unset option means; a value not in the
   * list (typed in YAML) is shown as itself. Values keep their type.
   */
  protected select<V extends string | number>(
    key: keyof C & string,
    title: string,
    options: [V | undefined, string][],
    fallback?: V,
  ) {
    const value = (this._config[key] as V | undefined) ?? fallback;
    const all = value == null || options.some(([v]) => v === value) ? options : [...options, [value, String(value)] as [V, string]];
    return html`<label class="field">
      ${title}
      <select @change=${(e: Event) => this.change({ [key]: all[(e.target as HTMLSelectElement).selectedIndex][0] } as Partial<C>)}>
        ${all.map(([v, text]) => html`<option ?selected=${v === value}>${text}</option>`)}
      </select>
    </label>`;
  }

  /** The "Show" section: one switch per part of the card. */
  protected shows(...switches: unknown[]) {
    return html`<div class="field">
      ${t("card.editorShow")}
      <div class="ticks">${switches}</div>
    </div>`;
  }

  /** The switch for the "Vitola" link every card has. */
  protected linkCheck() {
    return this.check("show_link" as keyof C & string, t("card.showLink"));
  }

  /** Which score badges show; `fallback` is what the card shows with the option unset. */
  protected scoresField(fallback: Scores = "both") {
    return this.select<Scores>(
      "scores" as keyof C & string,
      t("card.showScores"),
      SCORES.map((s) => [s, t(`card.scores_${s}`)] as [Scores, string]),
      fallback,
    );
  }

  /** Several ticks for a list option; none ticked leaves it out. */
  protected ticks(key: keyof C & string, title: string, options: [string, string][]) {
    const list = (this._config[key] as string[] | undefined) ?? [];
    return html`<div class="field">
      ${title}
      <div class="ticks">
        ${options.map(
          ([v, text]) => html`<label class="check">
            <input
              type="checkbox"
              .checked=${list.includes(v)}
              @change=${(e: Event) =>
                this.change({
                  [key]: (e.target as HTMLInputElement).checked ? [...list, v] : list.filter((x) => x !== v),
                } as Partial<C>)}
            />
            ${text}
          </label>`,
        )}
      </div>
    </div>`;
  }

  render() {
    if (!this._config) return nothing;
    if (this._error) return html`<p>${this._error}</p>`;
    return this.fields(this._index);
  }

  static styles = css`
    :host {
      display: block;
    }
    .hint {
      margin: 4px 0 8px;
      font-size: 13px;
      color: var(--secondary-text-color);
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
      font-size: 14px;
      color: var(--primary-text-color);
    }
    .check input {
      width: 18px;
      height: 18px;
      margin: 0;
    }
    .ticks {
      display: flex;
      flex-wrap: wrap;
      gap: 0 16px;
      padding-top: 4px;
    }
  `;
}

/** "sticks" as a switch's label: "Sticks". */
export const cap = (text: string): string => text.charAt(0).toLocaleUpperCase() + text.slice(1);

/**
 * Offer a card in the dashboard card picker. The name and description are read when the picker opens,
 * not now: this bundle loads before Home Assistant knows the user's language (SPEC §6c).
 */
export function listCard(type: string, name: Key, description: Key, preview = true): void {
  const w = window as any;
  w.customCards = w.customCards || [];
  if (!w.customCards.some((c: { type: string }) => c.type === type)) {
    const language = () => {
      const hass = (document.querySelector("home-assistant") as any)?.hass;
      if (hass) setLanguage(hass);
    };
    w.customCards.push({
      type,
      get name() {
        language();
        return t(name);
      },
      get description() {
        language();
        return t(description);
      },
      preview,
      documentationURL: "https://github.com/viktr68/ha-vitola",
    });
  }
}
