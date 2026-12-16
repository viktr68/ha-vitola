// "Smoking with others": one line per other person — who, and which cigar from where (SPEC §4c).

import { define } from "./define";
import { LitElement, html, css, nothing } from "lit";
import type { Hass, Index } from "./api";
import { cigarName } from "./format";
import { guests, type PersonInput, type User } from "./gathering-api";
import { spotText } from "./spot";
import { shared } from "./styles";

/** One line as the form holds it. */
export interface PersonDraft {
  /** "u:<user>", "g:<guest>", "new" (a guest typed now) or "" (not picked). */
  who: string;
  name: string;
  /** "" (a member adds it themselves), "h:<holding>", "c:<cigar>" or "own" (a guest brought their own). */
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
    const n = drafts.length > 1 ? `Person ${i + 1}: ` : "";
    if (!d.who) return { people, error: `${n}say who it is.` };
    if (d.who === "new" && !d.name.trim()) return { people, error: `${n}type the guest's name.` };
    const p: PersonInput = {};
    if (d.who.startsWith("u:")) p.user_id = d.who.slice(2);
    else if (d.who.startsWith("g:")) p.guest_id = d.who.slice(2);
    else p.guest_name = d.name.trim();
    if (d.what.startsWith("h:")) p.holding_id = d.what.slice(2);
    if (d.what.startsWith("c:")) p.cigar_id = d.what.slice(2);
    if (!p.user_id) {
      if ((d.what === "own" || !d.what) && d.text.trim()) p.cigar_text = d.text.trim();
      if (d.score.trim() !== "") {
        const score = Number(d.score);
        if (Number.isNaN(score) || score < 0 || score > scale) return { people, error: `${n}the score goes from 0 to ${scale}.` };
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
  };
  hass!: Hass;
  index!: Index;
  users: User[] = [];
  lines: PersonDraft[] = [];
  me?: string;
  taken: string[] = [];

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
      <button class="add" @click=${() => this.emit([...this.lines, blankDraft()])}>+ Add a person</button>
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
          aria-label="Who"
          @change=${(e: Event) => {
            const who = (e.target as HTMLSelectElement).value;
            // A member's default is "they'll add it themselves"; "brought their own" is for guests.
            const what = who.startsWith("u:") && line.what === "own" ? "" : line.what;
            this.change(i, { who, what });
          }}
        >
          <option value="" ?selected=${!line.who} disabled>Who?</option>
          ${others.length
            ? html`<optgroup label="Household">
                ${others.map((u) => html`<option value=${"u:" + u.id} ?selected=${line.who === "u:" + u.id}>${u.name}</option>`)}
              </optgroup>`
            : nothing}
          <optgroup label="Guests">
            ${guests(this.index).map((g) => html`<option value=${"g:" + g.id} ?selected=${line.who === "g:" + g.id}>${g.name}</option>`)}
            <option value="new" ?selected=${line.who === "new"}>New guest…</option>
          </optgroup>
        </select>
        <button class="link danger" aria-label="Remove this person" @click=${() => this.emit(this.lines.filter((_, n) => n !== i))}>✕</button>
      </div>
      ${line.who === "new"
        ? html`<input class="spaced" placeholder="Guest's name" autocomplete="off" .value=${line.name} @input=${(e: InputEvent) => this.change(i, { name: (e.target as HTMLInputElement).value })} />`
        : nothing}
      ${line.who
        ? html`<select class="spaced" aria-label="What they smoked" @change=${(e: Event) => this.change(i, { what: (e.target as HTMLSelectElement).value })}>
            ${isUser
              ? html`<option value="" ?selected=${!line.what}>They'll add their smoke themselves</option>`
              : html`<option value="own" ?selected=${line.what === "own" || !line.what}>Brought their own</option>`}
            ${holdings.length
              ? html`<optgroup label=${guest ? "From my humidors (given to them)" : "From my humidors"}>
                  ${holdings.map((h) => {
                    const humidor = this.index.humidors.get(h.humidor_id);
                    const where = [humidor?.name, spotText(h.shelf, h.compartment)].filter(Boolean).join(" · ");
                    return html`<option value=${"h:" + h.id} ?selected=${line.what === "h:" + h.id}>
                      ${cigarName(this.index.cigarOf(h))} — ${where} (${this.left(h.id, i)})
                    </option>`;
                  })}
                </optgroup>`
              : nothing}
            <optgroup label="Not from my humidors">
              ${cigars.map((c) => html`<option value=${"c:" + c.id} ?selected=${line.what === "c:" + c.id}>${cigarName(c)}</option>`)}
            </optgroup>
          </select>`
        : nothing}
      ${guest && (line.what === "own" || !line.what)
        ? html`<input class="spaced" placeholder="What they smoked (optional)" .value=${line.text} @input=${(e: InputEvent) => this.change(i, { text: (e.target as HTMLInputElement).value })} />`
        : nothing}
      ${line.what.startsWith("h:")
        ? html`<div class="muted small">${guest ? "One stick leaves stock as given to them." : "One stick leaves stock; they add their scores and notes."}</div>`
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
              placeholder="Score"
              aria-label="Their score"
              .value=${line.score}
              @input=${(e: InputEvent) => this.change(i, { score: (e.target as HTMLInputElement).value })}
            />
            <input class="grow" placeholder="Their verdict, in a line (optional)" .value=${line.note} @input=${(e: InputEvent) => this.change(i, { note: (e.target as HTMLInputElement).value })} />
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
