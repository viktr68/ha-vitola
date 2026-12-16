// Edit a gathering (SPEC §4c): what is common, who was there, guests' verdicts.

import { define } from "./define";
import { LitElement, html, css, nothing } from "lit";
import type { Hass, Index } from "./api";
import { errorText, fromLocalInput, scoreToScale, toLocalInput } from "./format";
import {
  gatheringApi,
  gatheringOf,
  guestCigarText,
  guestName,
  reviewsIn,
  userName,
  type PersonLine,
  type User,
} from "./gathering-api";
import { toPeople, type PersonDraft } from "./gathering-people";
import "./gathering-people";
import { back, navigate } from "./nav";
import "./photos";
import { segmented } from "./segmented";
import { shared } from "./styles";

const SETTINGS = ["indoor", "outdoor", "covered_outdoor"] as const;

export class VitolaGatheringForm extends LitElement {
  static properties = {
    hass: { attribute: false },
    index: { attribute: false },
    gatheringId: { attribute: false },
    _title: { state: true },
    _notes: { state: true },
    _place: { state: true },
    _setting: { state: true },
    _started: { state: true },
    _photos: { state: true },
    _people: { state: true },
    _users: { state: true },
    _error: { state: true },
    _busy: { state: true },
  };
  hass!: Hass;
  index!: Index;
  gatheringId!: string;
  _title = "";
  _notes = "";
  _place: string | null = null;
  _setting: string | null = null;
  _started = "";
  _photos: string[] = [];
  _people: PersonDraft[] = [];
  _users: User[] = [];
  _error = "";
  _busy = false;

  connectedCallback() {
    super.connectedCallback();
    gatheringApi.users(this.hass).then((u) => (this._users = u)).catch(() => undefined);
    const g = gatheringOf(this.index, this.gatheringId);
    if (!g) return;
    this._title = g.title;
    this._notes = g.notes;
    this._place = g.place_id;
    this._setting = g.setting;
    this._started = toLocalInput(g.started_at);
    this._photos = [...g.photo_ids];
  }

  render() {
    const g = gatheringOf(this.index, this.gatheringId);
    if (!g) return html`<div class="card">This gathering was deleted.</div>`;
    return html`
      <div class="card">
        <div class="fields">
          <label class="field wide">
            Title
            <input .value=${this._title} placeholder="Friday on the veranda" @input=${(e: InputEvent) => (this._title = (e.target as HTMLInputElement).value)} />
          </label>
          <label class="field started">
            Started
            <input type="datetime-local" .value=${this._started} @change=${(e: Event) => (this._started = (e.target as HTMLInputElement).value)} />
          </label>
          <label class="field">
            Place
            <select @change=${(e: Event) => {
              const id = (e.target as HTMLSelectElement).value || null;
              this._place = id;
              if (id) this._setting = this.index.places.get(id)!.setting;
            }}>
              <option value="" ?selected=${!this._place}>Not set</option>
              ${this.index.data.places.map((p) => html`<option value=${p.id} ?selected=${p.id === this._place}>${p.name}</option>`)}
            </select>
          </label>
        </div>
        ${segmented(SETTINGS, this._setting as (typeof SETTINGS)[number] | null, (s) => (this._setting = s))}
        <label class="field spaced">
          Notes
          <textarea .value=${this._notes} @input=${(e: InputEvent) => (this._notes = (e.target as HTMLTextAreaElement).value)}></textarea>
        </label>
        <p class="muted hint">Each smoke here that still has the old place or time follows a change; ones changed on their own keep theirs.</p>
      </div>

      <div class="card">
        <h3>Photos</h3>
        <vitola-photos .hass=${this.hass} .photoIds=${this._photos} kind="smoke" editable @photos-changed=${(e: CustomEvent<string[]>) => (this._photos = e.detail)}></vitola-photos>
      </div>

      <div class="card">
        <h3>Who was there</h3>
        ${g.people.map((p) => this.renderPerson(p))}
        <h3>Add people</h3>
        <vitola-gathering-people
          .hass=${this.hass}
          .index=${this.index}
          .users=${this._users.filter((u) => !g.people.some((p) => p.user_id === u.id))}
          .lines=${this._people}
          @lines-changed=${(e: CustomEvent<PersonDraft[]>) => (this._people = e.detail)}
        ></vitola-gathering-people>
      </div>

      ${this._error ? html`<div class="error-box">${this._error}</div>` : nothing}
      <div class="actions">
        <button class="danger" ?disabled=${this._busy} @click=${this.deleteGathering}>Delete</button>
        <span class="grow"></span>
        <button @click=${() => back(this)}>Cancel</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>Save</button>
      </div>
    `;
  }

  private renderPerson(p: PersonLine) {
    const g = gatheringOf(this.index, this.gatheringId)!;
    if (p.user_id) {
      const count = reviewsIn(this.index, g).filter((r) => r.smoked_by === p.user_id).length;
      return html`<div class="line">
        <span class="grow">${userName(this._users, p.user_id, this.hass.user?.id)} <span class="muted">· ${count ? `${count} smoke${count > 1 ? "s" : ""}` : "no smoke yet"}</span></span>
        <button class="link danger" ?disabled=${this._busy} @click=${() => this.removePerson(p, count ? "Their review stays in the journal, no longer part of this gathering." : "")}>Remove</button>
      </div>`;
    }
    const scale = Number(this.index.settings.score_scale);
    const shown = scoreToScale(this.index.settings, p.score ?? null);
    return html`<div class="line guest">
      <div class="row">
        <span class="grow">${guestName(this.index, p.guest_id)} <span class="muted">· ${guestCigarText(this.index, p) || "cigar not noted"}${p.purchase_id ? ", from my humidor" : ""}</span></span>
        <button class="link danger" ?disabled=${this._busy} @click=${() => this.removePerson(p, p.purchase_id ? "The stick stays given away to them." : "")}>Remove</button>
      </div>
      <div class="row">
        <input
          class="score-in"
          type="number"
          inputmode="decimal"
          min="0"
          max=${scale}
          placeholder="Score"
          aria-label="Their score"
          .value=${shown == null ? "" : String(shown)}
          @change=${(e: Event) => {
            const raw = (e.target as HTMLInputElement).value;
            this.updatePerson(p, { score: raw === "" ? null : Number(raw) });
          }}
        />
        ${!p.cigar_id
          ? html`<input placeholder="What they smoked" .value=${p.cigar_text ?? ""} @change=${(e: Event) => this.updatePerson(p, { cigar_text: (e.target as HTMLInputElement).value })} />`
          : nothing}
      </div>
      <input class="note" placeholder="Their verdict, in a line" .value=${p.note ?? ""} @change=${(e: Event) => this.updatePerson(p, { note: (e.target as HTMLInputElement).value })} />
    </div>`;
  }

  private async run(job: () => Promise<unknown>) {
    this._error = "";
    this._busy = true;
    try {
      await job();
    } catch (err) {
      this._error = errorText(err);
    } finally {
      this._busy = false;
    }
  }

  private updatePerson(p: PersonLine, values: Record<string, unknown>) {
    return this.run(() => gatheringApi.updatePerson(this.hass, this.gatheringId, p.id, values));
  }

  private removePerson(p: PersonLine, note: string) {
    const who = p.user_id ? userName(this._users, p.user_id) : guestName(this.index, p.guest_id);
    if (!confirm(`Take ${who} off this gathering?${note ? " " + note : ""}`)) return;
    return this.run(() => gatheringApi.removePerson(this.hass, this.gatheringId, p.id));
  }

  private save = () =>
    this.run(async () => {
      if (!this._started) throw new Error("When was it?");
      const { people, error } = toPeople(this._people.filter((d) => d.who || d.name), Number(this.index.settings.score_scale));
      if (error) throw new Error(error.charAt(0).toUpperCase() + error.slice(1));
      await gatheringApi.update(this.hass, this.gatheringId, {
        title: this._title,
        notes: this._notes,
        place_id: this._place,
        setting: this._setting,
        started_at: fromLocalInput(this._started),
        photo_ids: this._photos,
      });
      if (people.length) await gatheringApi.addPeople(this.hass, this.gatheringId, people);
      this._people = [];
      navigate(this, { view: "gathering", id: this.gatheringId }, true);
    });

  private deleteGathering = () => {
    if (!confirm("Delete this gathering and its photos? Everyone's reviews stay in the journal, and given-away sticks stay given away.")) return;
    return this.run(async () => {
      await gatheringApi.remove(this.hass, this.gatheringId);
      navigate(this, { view: "journal" }, true);
    });
  };

  static styles = [
    shared,
    css`
      .card > h3:first-child {
        margin-top: 0;
      }
      .spaced {
        margin-top: 12px;
      }
      .started {
        grid-column: span 2;
      }
      @media (max-width: 450px) {
        .started {
          grid-column: 1 / -1;
        }
      }
      .hint {
        margin: 0;
      }
      .line {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 8px 0;
        border-bottom: 1px solid var(--divider-color);
      }
      .line.guest {
        display: flex;
        flex-direction: column;
        align-items: stretch;
      }
      input.score-in {
        width: 84px;
        flex: none;
      }
      .actions .grow {
        flex: 1;
      }
    `,
  ];
}
define("vitola-gathering-form", VitolaGatheringForm);

