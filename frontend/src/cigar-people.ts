// Who smoked a cigar (SPEC §4c): the average per person, and guests' verdicts apart.

import { define } from "./define";
import { LitElement, html, css, nothing } from "lit";
import type { Hass, Index } from "./api";
import { dateText, scoreText, t } from "./format";
import { gatheringApi, gatherings, guestName, userName, type User } from "./gathering-api";
import { navigate } from "./nav";
import { shared } from "./styles";

/** A user's name, for lists that only hold an id. */
export class VitolaUserName extends LitElement {
  static properties = { hass: { attribute: false }, userId: { attribute: false }, _users: { state: true } };
  hass!: Hass;
  userId: string | null = null;
  _users: User[] = [];

  connectedCallback() {
    super.connectedCallback();
    gatheringApi.users(this.hass).then((u) => (this._users = u)).catch(() => undefined);
  }

  render() {
    return this.userId ? userName(this._users, this.userId) : nothing;
  }

  static styles = css`
    :host {
      display: inline;
    }
  `;
}
define("vitola-user-name", VitolaUserName);

export class VitolaCigarPeople extends LitElement {
  static properties = {
    hass: { attribute: false },
    index: { attribute: false },
    cigarId: { attribute: false },
    _users: { state: true },
  };
  hass!: Hass;
  index!: Index;
  cigarId!: string;
  _users: User[] = [];

  connectedCallback() {
    super.connectedCallback();
    gatheringApi.users(this.hass).then((u) => (this._users = u)).catch(() => undefined);
  }

  render() {
    const settings = this.index.settings;
    const me = this.hass.user?.id;
    const byPerson = new Map<string, number[]>();
    for (const r of this.index.reviewsOf(this.cigarId)) {
      if (r.score == null || !r.smoked_by) continue;
      byPerson.set(r.smoked_by, [...(byPerson.get(r.smoked_by) ?? []), r.score]);
    }
    const verdicts = gatherings(this.index).flatMap((g) =>
      g.people.filter((p) => !p.user_id && p.cigar_id === this.cigarId).map((p) => ({ g, p })),
    );
    // Only worth a card once more than one person has scored it, or a guest has.
    if (byPerson.size < 2 && !verdicts.length) return nothing;
    const rows = [...byPerson.entries()]
      .map(([id, scores]) => ({ id, avg: scores.reduce((a, b) => a + b, 0) / scores.length, n: scores.length }))
      .sort((a, b) => b.avg - a.avg);
    return html`<div class="card">
      ${rows.length > 1
        ? html`<h3>${t("cigar.byPerson")}</h3>
            ${rows.map(
              (row) => html`<div class="line">
                <span class="grow">${userName(this._users, row.id, me)} <span class="muted">· ${t("cigar.reviewCount", { count: row.n })}</span></span>
                <span class="score">${scoreText(settings, row.avg)}</span>
              </div>`,
            )}`
        : nothing}
      ${verdicts.length
        ? html`<h3>${t("cigar.guestVerdicts")}</h3>
            <p class="muted hint">${t("cigar.guestVerdictsHint")}</p>
            ${verdicts.map(
              ({ g, p }) => html`<div class="line link" @click=${() => navigate(this, { view: "gathering", id: g.id })}>
                <span class="grow">${guestName(this.index, p.guest_id)} <span class="muted">· ${dateText(this.hass, g.started_at.slice(0, 10))}</span>
                  ${p.note ? html`<div class="muted clip">${t("cigar.noteQuote", { note: p.note })}</div>` : nothing}</span>
                ${p.score != null ? html`<span class="score guest">${scoreText(settings, p.score)}</span>` : nothing}
              </div>`,
            )}`
        : nothing}
    </div>`;
  }

  static styles = [
    shared,
    css`
      .card > h3:first-child {
        margin-top: 0;
      }
      .hint {
        margin-top: 0;
      }
      .line {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 6px 0;
      }
      .line.link {
        cursor: pointer;
      }
      .clip {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .score.guest {
        background: var(--secondary-background-color);
        color: var(--primary-text-color);
      }
    `,
  ];
}
define("vitola-cigar-people", VitolaCigarPeople);
