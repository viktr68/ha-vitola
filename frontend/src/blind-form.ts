// Start a blind tasting (SPEC §4c): the numbers, each a hidden cigar, and who gets which.

import { define } from "./define";
import { LitElement, html, css, nothing } from "lit";
import type { Hass, Index } from "./api";
import { cigarName, enumLabel, errorText, fromLocalInput, t, toLocalInput } from "./format";
import { gatheringApi, numberText, type NumberInput, type PersonInput, type User } from "./gathering-api";
import { toPeople, type PersonDraft } from "./gathering-people";
import "./gathering-people";
import { back, navigate } from "./nav";
import { segmented } from "./segmented";
import { spotText } from "./spot";
import { shared } from "./styles";

const SETTINGS = ["indoor", "outdoor", "covered_outdoor"] as const;

export class VitolaBlindForm extends LitElement {
  static properties = {
    hass: { attribute: false },
    index: { attribute: false },
    _title: { state: true },
    _place: { state: true },
    _setting: { state: true },
    _started: { state: true },
    _numbers: { state: true },
    _mine: { state: true },
    _people: { state: true },
    _users: { state: true },
    _error: { state: true },
    _busy: { state: true },
  };
  hass!: Hass;
  index!: Index;
  _title = "";
  _place: string | null = null;
  _setting: string | null = null;
  _started = toLocalInput(new Date().toISOString());
  /** One per number, #1 first: "h:<holding>", "c:<cigar>" or "" (not picked yet). */
  _numbers: string[] = ["", ""];
  /** The host's own number ("n:<number>"), or "" for not tasting. */
  _mine = "n:1";
  _people: PersonDraft[] = [];
  _users: User[] = [];
  _error = "";
  _busy = false;

  connectedCallback() {
    super.connectedCallback();
    gatheringApi.users(this.hass).then((u) => (this._users = u)).catch(() => undefined);
    const place = this.index.defaultPlace(this.hass.user?.id);
    if (place) {
      this._place = place.id;
      this._setting = place.setting;
    }
  }

  /** How many people have each number, the host included. */
  private takers(n: number): number {
    return [this._mine, ...this._people.map((p) => p.what)].filter((w) => w === "n:" + n).length;
  }

  render() {
    const numbers = this._numbers.map((_, i) => i + 1);
    return html`
      <div class="card">
        <p class="muted intro">${t("blind.intro")}</p>
        <div class="fields">
          <label class="field wide">
            ${t("gathering.title")}
            <input .value=${this._title} placeholder=${t("blind.titlePlaceholder")} @input=${(e: InputEvent) => (this._title = (e.target as HTMLInputElement).value)} />
          </label>
          <label class="field started">
            ${t("gathering.started")}
            <input type="datetime-local" .value=${this._started} @change=${(e: Event) => (this._started = (e.target as HTMLInputElement).value)} />
          </label>
          <label class="field">
            ${t("gathering.place")}
            <select @change=${(e: Event) => {
              const id = (e.target as HTMLSelectElement).value || null;
              this._place = id;
              if (id) this._setting = this.index.places.get(id)!.setting;
            }}>
              <option value="" ?selected=${!this._place}>${t("common.notSet")}</option>
              ${this.index.data.places.map((p) => html`<option value=${p.id} ?selected=${p.id === this._place}>${p.name}</option>`)}
            </select>
          </label>
        </div>
        ${segmented(SETTINGS, this._setting as (typeof SETTINGS)[number] | null, (s) => (this._setting = s), { label: (s) => enumLabel("setting", s) })}
      </div>

      <div class="card">
        <h3>${t("blind.numbers")}</h3>
        <p class="muted hint">${t("blind.numbersHint")}</p>
        ${this._numbers.map((value, i) => this.renderNumber(value, i))}
        <button class="add" ?disabled=${this._numbers.length >= 20} @click=${() => (this._numbers = [...this._numbers, ""])}>${t("blind.addNumber")}</button>
        <p class="muted hint small">${t("blind.stockHint")}</p>
      </div>

      <div class="card">
        <h3>${t("blind.whoTastes")}</h3>
        <label class="field">
          ${t("blind.yourNumber")}
          <select @change=${(e: Event) => (this._mine = (e.target as HTMLSelectElement).value)}>
            <option value="" ?selected=${!this._mine}>${t("blind.notTasting")}</option>
            ${numbers.map((n) => html`<option value=${"n:" + n} ?selected=${this._mine === "n:" + n}>${numberText(n)}</option>`)}
          </select>
        </label>
        <p class="muted hint small">${t("blind.hostKnows")}</p>
        <vitola-gathering-people
          .hass=${this.hass}
          .index=${this.index}
          .users=${this._users}
          .me=${this.hass.user?.id}
          .numbers=${numbers}
          .lines=${this._people}
          @lines-changed=${(e: CustomEvent<PersonDraft[]>) => (this._people = e.detail)}
        ></vitola-gathering-people>
      </div>

      ${this._error ? html`<div class="error-box">${this._error}</div>` : nothing}
      <div class="actions">
        <span class="grow"></span>
        <button @click=${() => back(this)}>${t("common.cancel")}</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>${t("blind.start")}</button>
      </div>
    `;
  }

  private renderNumber(value: string, i: number) {
    const n = i + 1;
    const holdings = [...this.index.data.holdings].sort((a, b) => cigarName(this.index.cigarOf(a)).localeCompare(cigarName(this.index.cigarOf(b))));
    const cigars = [...this.index.data.cigars].sort((a, b) => cigarName(a).localeCompare(cigarName(b)));
    const takers = this.takers(n);
    const holding = value.startsWith("h:") ? this.index.holdings.get(value.slice(2)) : undefined;
    const short = holding && takers > holding.quantity;
    return html`<div class="number">
      <div class="row">
        <span class="tag">${numberText(n)}</span>
        <select class="grow" aria-label=${t("blind.cigarOf", { number: n })} @change=${(e: Event) => {
          const next = [...this._numbers];
          next[i] = (e.target as HTMLSelectElement).value;
          this._numbers = next;
        }}>
          <option value="" ?selected=${!value} disabled>${t("blind.pickCigar")}</option>
          ${holdings.length
            ? html`<optgroup label=${t("gathering.fromHumidors")}>
                ${holdings.map((h) => {
                  const humidor = this.index.humidors.get(h.humidor_id);
                  const where = [humidor?.name, spotText(h.shelf, h.compartment)].filter(Boolean).join(" · ");
                  return html`<option value=${"h:" + h.id} ?selected=${value === "h:" + h.id}>${cigarName(this.index.cigarOf(h))} — ${where} (${h.quantity})</option>`;
                })}
              </optgroup>`
            : nothing}
          <optgroup label=${t("gathering.notFromHumidors")}>
            ${cigars.map((c) => html`<option value=${"c:" + c.id} ?selected=${value === "c:" + c.id}>${cigarName(c)}</option>`)}
          </optgroup>
        </select>
        ${this._numbers.length > 1
          ? html`<button class="link danger" aria-label=${t("blind.removeNumber", { number: n })} @click=${() => this.removeNumber(i)}>✕</button>`
          : nothing}
      </div>
      <div class="muted small ${short ? "warn" : ""}">
        ${short ? t("blind.short", { count: holding!.quantity }) : t("blind.tasters", { count: takers })}
      </div>
    </div>`;
  }

  /** Later numbers move up one; people on the removed number go back to "not tasting". */
  private removeNumber(i: number) {
    const n = i + 1;
    const shift = (what: string) => {
      if (!what.startsWith("n:")) return what;
      const k = Number(what.slice(2));
      return k === n ? "" : k > n ? "n:" + (k - 1) : what;
    };
    this._numbers = this._numbers.filter((_, k) => k !== i);
    this._mine = shift(this._mine);
    this._people = this._people.map((p) => ({ ...p, what: shift(p.what) }));
  }

  private save = async () => {
    this._error = "";
    const me = this.hass.user?.id;
    const missing = this._numbers.findIndex((v) => !v);
    if (missing >= 0) return void (this._error = t("blind.errNumber", { number: missing + 1 }));
    if (!this._started) return void (this._error = t("gathering.errWhen"));
    const { people, error } = toPeople(this._people, Number(this.index.settings.score_scale));
    if (error) return void (this._error = error);
    const host: PersonInput[] = me ? [{ user_id: me, ...(this._mine ? { number: Number(this._mine.slice(2)) } : {}) }] : [];
    const numbers: NumberInput[] = this._numbers.map((v) => (v.startsWith("h:") ? { holding_id: v.slice(2) } : { cigar_id: v.slice(2) }));
    this._busy = true;
    try {
      const gathering = await gatheringApi.log(
        this.hass,
        { title: this._title, place_id: this._place, setting: this._setting, started_at: fromLocalInput(this._started) },
        undefined,
        [...host, ...people],
        true,
        numbers,
      );
      navigate(this, { view: "gathering", id: gathering.id }, true);
    } catch (err) {
      this._error = errorText(err);
    } finally {
      this._busy = false;
    }
  };

  static styles = [
    shared,
    css`
      .card > h3:first-child {
        margin-top: 0;
      }
      .intro {
        margin-top: 0;
      }
      .hint {
        margin-top: 0;
      }
      .small {
        font-size: 13px;
      }
      .warn {
        color: var(--error-color);
      }
      .started {
        grid-column: span 2;
      }
      @media (max-width: 450px) {
        .started {
          grid-column: 1 / -1;
        }
      }
      .number {
        padding: 8px 0;
        border-bottom: 1px solid var(--divider-color);
      }
      .tag {
        font-weight: 600;
        min-width: 2.5em;
      }
      .add {
        margin: 8px 0;
      }
      .actions .grow {
        flex: 1;
      }
    `,
  ];
}
define("vitola-blind-form", VitolaBlindForm);
