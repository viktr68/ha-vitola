// Settings → Drinks (SPEC §13.3): the drinks on the household's smokes and the kind of each, the ones
// without a kind first; rename, merge two names, remove. And whether suggestions may have alcohol.

import { define } from "./define";
import { LitElement, html, css, nothing } from "lit";
import { api, type Hass, type Index } from "./api";
import { kindSelect } from "./drink-kind-select";
import { drinksApi, drinksOf, kindTitle, type Drink } from "./drinks-api";
import { errorText, t } from "./format";
import { shared } from "./styles";

/** Drinks with a kind shown before "Show all". */
const TOP = 8;

export class VitolaDrinkList extends LitElement {
  static properties = {
    hass: { attribute: false },
    index: { attribute: false },
    _open: { state: true },
    _name: { state: true },
    _into: { state: true },
    _all: { state: true },
    _error: { state: true },
    _busy: { state: true },
  };
  hass!: Hass;
  index!: Index;
  /** The drink being edited. */
  _open = "";
  _name = "";
  _into = "";
  _all = false;
  _error = "";
  _busy = false;

  render() {
    const list = drinksOf(this.index);
    const unsorted = list.filter((d) => !d.kind);
    const sorted = list.filter((d) => d.kind);
    const shown = this._all ? sorted : sorted.slice(0, TOP);
    return html`<div class="card">
      <h3>${t("pairing.drinks")}</h3>
      <label class="check">
        <input
          type="checkbox"
          .checked=${this.index.settings.suggest_alcohol !== false}
          @change=${(e: Event) => {
            const suggest_alcohol = (e.target as HTMLInputElement).checked;
            this.run(() => api.settings(this.hass, { suggest_alcohol }));
          }}
        />
        ${t("pairing.alcoholCheck")}
      </label>
      <p class="muted">${t("pairing.alcoholText")}</p>
      <p class="muted">${list.length ? t("pairing.drinksIntro") : t("pairing.drinksNone")}</p>
      ${unsorted.length
        ? html`<h4>${t("pairing.sortTitle")}</h4>
            ${unsorted.map((d) => this.renderDrink(d, list))}
            ${sorted.length ? html`<h4>${t("pairing.sorted")}</h4>` : nothing}`
        : nothing}
      ${shown.map((d) => this.renderDrink(d, list))}
      ${sorted.length > TOP
        ? html`<button class="link" @click=${() => (this._all = !this._all)}>
            ${this._all ? t("stats.showFewer") : t("stats.showAll", { count: sorted.length })}
          </button>`
        : nothing}
      ${this._error ? html`<div class="error-box">${this._error}</div>` : nothing}
    </div>`;
  }

  private setKind(d: Drink, kind: string | null) {
    this.run(() => drinksApi.update(this.hass, d.id, { kind }), false);
  }

  private renderDrink(d: Drink, list: Drink[]) {
    if (this._open !== d.id) {
      const open = () => {
        this._open = d.id;
        this._name = d.name;
        this._into = "";
        this._error = "";
      };
      return html`<div class="line">
        <button class="name grow" @click=${open}>
          <span>${d.name}</span>
          <span class="muted">${d.kind ? `${kindTitle(d.kind)} · ` : ""}${t("stats.smokes", { count: d.smokes })}</span>
        </button>
        ${d.kind ? nothing : kindSelect(this.index, null, t("pairing.kindOf", { name: d.name }), t("pairing.pickKind"), (kind) => this.setKind(d, kind))}
      </div>`;
    }
    const others = list.filter((x) => x.id !== d.id).sort((a, b) => a.name.localeCompare(b.name));
    return html`<div class="edit">
      <div class="row">
        <input class="grow" aria-label=${t("gathering.name")} .value=${this._name} @input=${(e: InputEvent) => (this._name = (e.target as HTMLInputElement).value)} />
        <button ?disabled=${this._busy || !this._name.trim() || this._name.trim() === d.name} @click=${() => this.run(() => drinksApi.update(this.hass, d.id, { name: this._name }))}>${t("gathering.rename")}</button>
      </div>
      <div class="row">${kindSelect(this.index, d.kind, t("pairing.kindOf", { name: d.name }), t("pairing.noKind"), (kind) => this.setKind(d, kind))}</div>
      ${others.length
        ? html`<div class="row">
            <select class="grow" aria-label=${t("pairing.sameDrinkAs")} @change=${(e: Event) => (this._into = (e.target as HTMLSelectElement).value)}>
              <option value="" ?selected=${!this._into}>${t("pairing.sameDrinkAs")}</option>
              ${others.map((o) => html`<option value=${o.id} ?selected=${this._into === o.id}>${o.name}</option>`)}
            </select>
            <button ?disabled=${this._busy || !this._into} @click=${() => this.run(() => drinksApi.merge(this.hass, d.id, this._into))}>${t("gathering.merge")}</button>
          </div>`
        : nothing}
      <div class="row">
        <button class="danger" ?disabled=${this._busy} @click=${() => {
          if (confirm(t("pairing.confirmRemove", { name: d.name }))) this.run(() => drinksApi.remove(this.hass, d.id));
        }}>${t("pairing.remove")}</button>
        <span class="grow"></span>
        <button class="link" @click=${() => (this._open = "")}>${t("common.done")}</button>
      </div>
    </div>`;
  }

  private async run(job: () => Promise<unknown>, close = true) {
    this._busy = true;
    this._error = "";
    try {
      await job();
      if (close) this._open = "";
    } catch (err) {
      this._error = errorText(err);
    } finally {
      this._busy = false;
    }
  }

  static styles = [
    shared,
    css`
      .card > h3:first-child {
        margin-top: 0;
      }
      h4 {
        font-size: 14px;
        font-weight: 500;
        margin: 16px 0 4px;
      }
      .check {
        display: flex;
        align-items: center;
        gap: 8px;
      }
      .check input {
        width: 20px;
        height: 20px;
      }
      .line {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 6px 0;
        border-top: 1px solid var(--divider-color);
      }
      .line select {
        flex: 0 1 190px;
        min-width: 0;
      }
      button.name {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        text-align: left;
        border: none;
        border-radius: 0;
        padding: 4px 0;
        font-size: 16px;
        font-weight: 400;
        color: var(--primary-text-color);
        overflow-wrap: anywhere;
      }
      .edit {
        display: flex;
        flex-direction: column;
        gap: 8px;
        padding: 10px 0;
        border-top: 1px solid var(--divider-color);
      }
    `,
  ];
}
define("vitola-drink-list", VitolaDrinkList);
