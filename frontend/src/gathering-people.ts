// "Smoking with others": one line per other person — who, and which cigar from where (SPEC §4c).

import { define } from "./define";
import { LitElement, html, css, nothing } from "lit";
import type { Hass, Index } from "./api";
import { cigarName, t } from "./format";
import { guests, numberText, type PersonInput, type User } from "./gathering-api";
import { spotText } from "./spot";
import { shared } from "./styles";

/** One line as the form holds it. */
export interface PersonDraft {
  /** "u:<user>", "g:<guest>", "new" (a guest typed now) or "" (not picked). */
  who: string;
  name: string;
  /** "" (a member adds it themselves), "h:<holding>", "c:<cigar>" or "own" (a guest brought their own);
   * at a blind tasting "n:<number>", or "" for not tasting. */
  what: string;
  text: string;
  score: string;
  note: string;
}

export const blankDraft = (): PersonDraft => ({ who: "", name: "", what: "", text: "", score: "", note: "" });

/** The lines as the server takes them; errors as text, else null. */
export function toPeople(drafts: PersonDraft[], scale: number): { people: PersonInput[]; error: string | null } {
  const people: PersonInput[] = [];
  for (const [i, d] of drafts.entries()) {
    const n = drafts.length > 1 ? i + 1 : 0;
    if (!d.who) return { people, error: n ? t("gathering.errWhoN", { n }) : t("gathering.errWho") };
    if (d.who === "new" && !d.name.trim()) return { people, error: n ? t("gathering.errNameN", { n }) : t("gathering.errName") };
    const p: PersonInput = {};
    if (d.who.startsWith("u:")) p.user_id = d.who.slice(2);
    else if (d.who.startsWith("g:")) p.guest_id = d.who.slice(2);
    else p.guest_name = d.name.trim();
    if (d.what.startsWith("h:")) p.holding_id = d.what.slice(2);
    if (d.what.startsWith("c:")) p.cigar_id = d.what.slice(2);
    if (d.what.startsWith("n:")) p.number = Number(d.what.slice(2));
    if (!p.user_id) {
      if ((d.what === "own" || !d.what) && d.text.trim()) p.cigar_text = d.text.trim();
      if (d.score.trim() !== "") {
        const score = Number(d.score);
        if (Number.isNaN(score) || score < 0 || score > scale) return { people, error: n ? t("gathering.errScoreN", { n, scale }) : t("gathering.errScore", { scale }) };
        p.score = score;
      }
      if (d.note.trim()) p.note = d.note.trim();
    }
    people.push(p);
  }
  return { people, error: null };
}

export class VitolaGatheringPeople extends LitElement {
  static properties = {
    hass: { attribute: false },
    index: { attribute: false },
    users: { attribute: false },
    lines: { attribute: false },
    me: { attribute: false },
    /** Holdings already spoken for in this form (my own stick), so counts stay honest. */
    taken: { attribute: false },
    /** A blind tasting's numbers: each person gets one instead of a stick (SPEC §4c). */
    numbers: { attribute: false },
  };
  hass!: Hass;
  index!: Index;
  users: User[] = [];
  lines: PersonDraft[] = [];
  me?: string;
  taken: string[] = [];
  numbers: number[] = [];

  private emit(lines: PersonDraft[]) {
    this.lines = lines;
    this.dispatchEvent(new CustomEvent("lines-changed", { detail: lines }));
  }

  private change(i: number, patch: Partial<PersonDraft>) {
    this.emit(this.lines.map((l, n) => (n === i ? { ...l, ...patch } : l)));
  }

  render() {
    return html`
      ${this.lines.map((line, i) => this.renderLine(line, i))}
      <button class="add" @click=${() => this.emit([...this.lines, blankDraft()])}>${t("gathering.addPerson")}</button>
    `;
  }

  /** Sticks left in a holding after the other lines (and my own stick) take theirs. */
  private left(holdingId: string, except: number): number {
    const h = this.index.holdings.get(holdingId);
    if (!h) return 0;
    const used =
      this.taken.filter((t) => t === holdingId).length +
      this.lines.filter((l, n) => n !== except && l.what === "h:" + holdingId).length;
    return h.quantity - used;
  }

  private renderLine(line: PersonDraft, i: number) {
    const isUser = line.who.startsWith("u:");
    const guest = line.who && !isUser;
    const others = this.users.filter((u) => u.id !== this.me);
    const holdings = [...this.index.data.holdings]
      .filter((h) => this.left(h.id, i) > 0 || line.what === "h:" + h.id)
      .sort((a, b) => cigarName(this.index.cigarOf(a)).localeCompare(cigarName(this.index.cigarOf(b))));
    const cigars = [...this.index.data.cigars].sort((a, b) => cigarName(a).localeCompare(cigarName(b)));
    const scale = Number(this.index.settings.score_scale);
    return html`<div class="person">
      <div class="row">
        <select
          class="grow"
          aria-label=${t("gathering.who")}
          @change=${(e: Event) => {
            const who = (e.target as HTMLSelectElement).value;
            // A member's default is "they'll add it themselves"; "brought their own" is for guests.
            const what = who.startsWith("u:") && line.what === "own" ? "" : line.what;
            this.change(i, { who, what });
          }}
        >
          <option value="" ?selected=${!line.who} disabled>${t("gathering.whoPick")}</option>
          ${others.length
            ? html`<optgroup label=${t("gathering.household")}>
                ${others.map((u) => html`<option value=${"u:" + u.id} ?selected=${line.who === "u:" + u.id}>${u.name}</option>`)}
              </optgroup>`
            : nothing}
          <optgroup label=${t("gathering.guests")}>
            ${guests(this.index).map((g) => html`<option value=${"g:" + g.id} ?selected=${line.who === "g:" + g.id}>${g.name}</option>`)}
            <option value="new" ?selected=${line.who === "new"}>${t("gathering.newGuest")}</option>
          </optgroup>
        </select>
        <button class="link danger" aria-label=${t("gathering.removePerson")} @click=${() => this.emit(this.lines.filter((_, n) => n !== i))}>✕</button>
      </div>
      ${line.who === "new"
        ? html`<input class="spaced" placeholder=${t("gathering.guestNamePlaceholder")} autocomplete="off" .value=${line.name} @input=${(e: InputEvent) => this.change(i, { name: (e.target as HTMLInputElement).value })} />`
        : nothing}
      ${line.who && this.numbers.length
        ? html`<select class="spaced" aria-label=${t("blind.whichNumber")} @change=${(e: Event) => this.change(i, { what: (e.target as HTMLSelectElement).value })}>
            <option value="" ?selected=${!line.what}>${t("blind.notTasting")}</option>
            ${this.numbers.map((n) => html`<option value=${"n:" + n} ?selected=${line.what === "n:" + n}>${numberText(n)}</option>`)}
          </select>`
        : nothing}
      ${line.who && !this.numbers.length
        ? html`<select class="spaced" aria-label=${t("gathering.whatSmoked")} @change=${(e: Event) => this.change(i, { what: (e.target as HTMLSelectElement).value })}>
            ${isUser
              ? html`<option value="" ?selected=${!line.what}>${t("gathering.addThemselves")}</option>`
              : html`<option value="own" ?selected=${line.what === "own" || !line.what}>${t("gathering.broughtOwn")}</option>`}
            ${holdings.length
              ? html`<optgroup label=${guest ? t("gathering.fromHumidorsGiven") : t("gathering.fromHumidors")}>
                  ${holdings.map((h) => {
                    const humidor = this.index.humidors.get(h.humidor_id);
                    const where = [humidor?.name, spotText(h.shelf, h.compartment)].filter(Boolean).join(" · ");
                    return html`<option value=${"h:" + h.id} ?selected=${line.what === "h:" + h.id}>
                      ${cigarName(this.index.cigarOf(h))} — ${where} (${this.left(h.id, i)})
                    </option>`;
                  })}
                </optgroup>`
              : nothing}
            <optgroup label=${t("gathering.notFromHumidors")}>
              ${cigars.map((c) => html`<option value=${"c:" + c.id} ?selected=${line.what === "c:" + c.id}>${cigarName(c)}</option>`)}
            </optgroup>
          </select>`
        : nothing}
      ${guest && !this.numbers.length && (line.what === "own" || !line.what)
        ? html`<input class="spaced" placeholder=${t("gathering.whatSmokedOptional")} .value=${line.text} @input=${(e: InputEvent) => this.change(i, { text: (e.target as HTMLInputElement).value })} />`
        : nothing}
      ${line.what.startsWith("h:")
        ? html`<div class="muted small">${guest ? t("gathering.stickGiven") : t("gathering.stickMember")}</div>`
        : nothing}
      ${guest
        ? html`<div class="row verdict">
            <input
              class="score-in"
              type="number"
              inputmode="decimal"
              min="0"
              max=${scale}
              step=${scale === 100 ? 1 : 0.5}
              placeholder=${t("gathering.score")}
              aria-label=${t("gathering.theirScore")}
              .value=${line.score}
              @input=${(e: InputEvent) => this.change(i, { score: (e.target as HTMLInputElement).value })}
            />
            <input class="grow" placeholder=${t("gathering.verdictOptional")} .value=${line.note} @input=${(e: InputEvent) => this.change(i, { note: (e.target as HTMLInputElement).value })} />
          </div>`
        : nothing}
    </div>`;
  }

  static styles = [
    shared,
    css`
      .person {
        border-top: 1px solid var(--divider-color);
        padding: 12px 0;
      }
      .person:first-child {
        border-top: none;
        padding-top: 0;
      }
      .spaced {
        margin-top: 8px;
      }
      .verdict {
        margin-top: 8px;
      }
      input.score-in {
        width: 84px;
        flex: none;
      }
      .small {
        font-size: 13px;
        margin-top: 4px;
      }
      .add {
        margin-top: 4px;
      }
    `,
  ];
}
define("vitola-gathering-people", VitolaGatheringPeople);
