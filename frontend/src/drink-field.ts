// The drink of a smoke (SPEC §13.3): the text field with the drinks used before, the kinds that go
// with the cigar as buttons under it, and "What kind of drink is it?" for a new name no word tells.
// Used on Log a smoke and on a live smoke.
//
// Events: "drink-changed" with every keystroke, "drink-settled" when the text is done.

import { define } from "./define";
import { LitElement, html, css, nothing } from "lit";
import type { Hass, Index } from "./api";
import { kindSelect } from "./drink-kind-select";
import { drinksApi, drinksOf, kindTitle, type Pairing } from "./drinks-api";
import { errorText, t } from "./format";
import { shared } from "./styles";

export class VitolaDrinkField extends LitElement {
  static properties = {
    hass: { attribute: false },
    index: { attribute: false },
    value: { attribute: false },
    cigarId: { attribute: false },
    _pairing: { state: true },
    _open: { state: true },
    _ask: { state: true },
    _kind: { state: true },
    _error: { state: true },
  };
  hass!: Hass;
  index!: Index;
  value = "";
  /** The cigar to suggest for; none while it isn't known (a new cigar, a blind tasting). */
  cigarId?: string;
  _pairing?: Pairing;
  /** The kind whose drinks are listed to pick from. */
  _open = "";
  /** The name being asked about, or "". */
  _ask = "";
  _kind: string | null = null;
  _error = "";
  private _asked = 0;
  private _waiting?: (go: boolean) => void;

  protected updated(changed: Map<string, unknown>) {
    if (changed.has("cigarId") || changed.has("index")) this.suggest();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.release(false);
  }

  private async suggest() {
    const ask = ++this._asked;
    let found: Pairing | undefined;
    try {
      if (this.cigarId) found = await drinksApi.suggest(this.hass, this.cigarId);
    } catch {
      // Only a suggestion: never an error in the form.
    }
    if (ask === this._asked) this._pairing = found;
  }

  private release(go: boolean) {
    this._waiting?.(go);
    this._waiting = undefined;
  }

  private send(type: "drink-changed" | "drink-settled") {
    this.dispatchEvent(new CustomEvent<string>(type, { detail: this.value }));
  }

  private typed = (e: InputEvent) => {
    this.value = (e.target as HTMLInputElement).value;
    // Another name, so another answer; a save that waited for this one is off.
    this._ask = "";
    this.release(false);
    this.send("drink-changed");
  };

  private pick(name: string) {
    this.value = name;
    this._open = "";
    this._ask = "";
    this.release(false);
    this.send("drink-changed");
    this.send("drink-settled");
  }

  private async lookUp() {
    const name = this.value.trim();
    if (!name || name === this._ask) return;
    try {
      const found = await drinksApi.lookUp(this.hass, name);
      if (this.value.trim() !== name) return;
      this._kind = null;
      this._error = "";
      this._ask = found.ask ? name : "";
    } catch {
      // The smoke is worth more than its drink's kind: Settings has the drink without one.
    }
  }

  /** Before saving: true at once when nothing is to ask; else after the answer or Skip, or false
   * when the text was changed instead. */
  async settle(): Promise<boolean> {
    await this.lookUp();
    if (!this._ask) return true;
    this.closest("details")?.setAttribute("open", "");
    await this.updateComplete;
    this.renderRoot.querySelector(".ask")?.scrollIntoView({ block: "center" });
    this.release(false);
    return new Promise((resolve) => (this._waiting = resolve));
  }

  private async answer(kind: string | null) {
    this._error = "";
    try {
      await drinksApi.answer(this.hass, this._ask, kind);
      this._ask = "";
      this.release(true);
    } catch (err) {
      this._error = errorText(err);
    }
  }

  private tapKind(kind: string) {
    if (!drinksOf(this.index).some((d) => d.kind === kind)) return this.pick(kindTitle(kind));
    this._open = this._open === kind ? "" : kind;
  }

  render() {
    const drinks = drinksOf(this.index);
    const kinds = this._pairing?.suggestions ?? [];
    return html`<label class="field">
        ${t("reviewForm.drink")}
        <input
          list="drinks"
          .value=${this.value}
          @input=${this.typed}
          @change=${() => {
            this.send("drink-settled");
            void this.lookUp();
          }}
        />
        <datalist id="drinks">${drinks.map((d) => html`<option value=${d.name}></option>`)}</datalist>
      </label>
      ${this._ask
        ? html`<div class="ask">
            <div>${t("pairing.askKind")}</div>
            <div class="row wrap">
              ${kindSelect(this.index, this._kind, t("pairing.askKind"), t("pairing.pickKind"), (kind) => (this._kind = kind))}
              <button ?disabled=${!this._kind} @click=${() => this.answer(this._kind)}>${t("common.save")}</button>
              <button class="link" @click=${() => this.answer(null)}>${t("pairing.skip")}</button>
            </div>
            <div class="muted">${t("pairing.askHint", { name: this._ask })}</div>
            ${this._error ? html`<div class="error-box">${this._error}</div>` : nothing}
          </div>`
        : nothing}
      ${kinds.length
        ? html`<div class="goes">
            <span class="muted">${t("pairing.goesWithThis")}</span>
            <div class="row wrap">
              ${kinds.map((s) => {
                const own = drinks.some((d) => d.kind === s.kind);
                return html`<button aria-expanded=${own ? String(this._open === s.kind) : nothing} @click=${() => this.tapKind(s.kind)}>${kindTitle(s.kind)}</button>`;
              })}
            </div>
            ${this._open
              ? html`<div class="row wrap own" role="group" aria-label=${kindTitle(this._open)}>
                  ${drinks
                    .filter((d) => d.kind === this._open)
                    .map((d) => html`<button class="link" @click=${() => this.pick(d.name)}>${d.name}</button>`)}
                </div>`
              : nothing}
          </div>`
        : nothing}`;
  }

  static styles = [
    shared,
    css`
      :host {
        margin-bottom: 12px;
      }
      .field {
        margin-bottom: 8px;
      }
      .goes button:not(.link) {
        padding: 4px 12px;
        min-height: 32px;
      }
      .goes .row {
        margin-top: 4px;
      }
      .own {
        border-left: 2px solid var(--divider-color);
        padding-left: 6px;
      }
      .ask {
        display: flex;
        flex-direction: column;
        gap: 8px;
        border: 1px solid var(--primary-color);
        border-radius: 8px;
        padding: 10px 12px;
        margin-bottom: 10px;
      }
      .ask select {
        min-width: 160px;
      }
      .muted {
        font-size: 13px;
      }
    `,
  ];
}
define("vitola-drink-field", VitolaDrinkField);
