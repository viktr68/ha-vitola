// A gathering (smoking with others, SPEC §4c): everyone's sticks side by side.

import { define } from "./define";
import { LitElement, html, css, nothing } from "lit";
import { THIRDS, cigarPhotoId, type Hass, type Index, type Review } from "./api";
import { CONDITION_ORDER, conditionLabel, cigarName, conditionText, dateTimeText, enumLabel, errorText, flavorLabel, scoreText, t } from "./format";
import {
  gatheringApi,
  gatheringOf,
  gatheringTitle,
  guestCigarText,
  guestName,
  isBlindOpen,
  isHidden,
  isHost,
  namesText,
  numberCigar,
  numberText,
  usualScore,
  peopleNames,
  reviewsIn,
  userName,
  type Gathering,
  type PersonLine,
  type User,
} from "./gathering-api";
import { navigate } from "./nav";
import "./photos";
import { shared } from "./styles";
import { thirdTitle } from "./third-fields";

export class VitolaGatheringView extends LitElement {
  static properties = {
    hass: { attribute: false },
    index: { attribute: false },
    gatheringId: { attribute: false },
    _users: { state: true },
    _error: { state: true },
    _busy: { state: true },
  };
  hass!: Hass;
  index!: Index;
  gatheringId!: string;
  _users: User[] = [];
  _error = "";
  _busy = false;

  connectedCallback() {
    super.connectedCallback();
    gatheringApi.users(this.hass).then((u) => (this._users = u)).catch(() => undefined);
  }

  render() {
    const g = gatheringOf(this.index, this.gatheringId);
    if (!g) return html`<div class="card">${t("gathering.deleted")}</div>`;
    const me = this.hass.user?.id;
    const place = g.place_id ? this.index.places.get(g.place_id) : undefined;
    const all = reviewsIn(this.index, g);
    const joined = all.some((r) => r.smoked_by === me);
    // At a blind tasting, the numbered smokes are shown by number (SPEC §4c).
    const reviews = all.filter((r) => !r.blind);
    const waiting = g.people.filter((p) => p.user_id && !p.number && !all.some((r) => r.smoked_by === p.user_id));
    const guestLines = g.people.filter((p) => !p.user_id && !p.number);
    // My number, while it still has no score; once scored, its row opens it.
    const myBlind = all.find((r) => r.smoked_by === me && isHidden(r) && r.score == null);
    const conditions = Object.entries(g.conditions).filter(([k, c]) => CONDITION_ORDER.includes(k) && conditionText(k, c));
    return html`
      <div class="card">
        <h2>${gatheringTitle(this.hass, this.index, g)}</h2>
        <div class="muted">${[dateTimeText(this.hass, g.started_at), place?.name, g.setting && place?.setting !== g.setting ? enumLabel("setting", g.setting).toLowerCase() : ""].filter(Boolean).join(" · ")}</div>
        <div class="muted">${t("gathering.with", { names: namesText(peopleNames(this.index, this._users, g, me)) })}</div>
        ${g.blind
          ? html`<div class="row wrap blind-state">
              <span class="chip">${t("blind.tasting")}</span>
              <span class="muted">${g.blind.revealed_at ? t("blind.revealedAt", { when: dateTimeText(this.hass, g.blind.revealed_at) }) : t("blind.notRevealed")}</span>
            </div>`
          : nothing}
        ${g.notes ? html`<p class="notes">${g.notes}</p>` : nothing}
        ${conditions.length
          ? html`<div class="conditions">${conditions.map(([k, c]) => html`<span class="chip">${conditionLabel(k)} ${conditionText(k, c)}</span>`)}</div>`
          : nothing}
      </div>

      ${myBlind
        ? html`<button class="primary wide" @click=${() => navigate(this, { view: "review-form", id: myBlind.id })}>${t("blind.scoreMine", { number: myBlind.blind!.number })}</button>`
        : !joined && !isBlindOpen(g)
          ? html`<button class="primary wide" @click=${() => navigate(this, { view: "review-form", gatheringId: g.id })}>${t("gathering.addMySmoke")}</button>`
          : nothing}

      ${g.blind ? this.renderBlind(g, all) : nothing}

      ${!g.blind || reviews.length || waiting.length
        ? html`<div class="card">
        <h3>${t("gathering.sticks")}</h3>
        ${reviews.map((r) => this.renderReview(r))}
        ${waiting.map(
          (p) => html`<div class="stick waiting">
            <div class="who">${userName(this._users, p.user_id, me)}</div>
            <div class="muted">${t("gathering.hasntAdded")}</div>
          </div>`,
        )}
        ${!reviews.length && !waiting.length ? html`<p class="muted">${t("gathering.noHouseholdSmokes")}</p>` : nothing}
      </div>`
        : nothing}

      ${guestLines.length
        ? html`<div class="card">
            <h3>${t("gathering.guests")}</h3>
            <p class="muted hint">${t("gathering.guestsHint")}</p>
            ${guestLines.map(
              (p) => html`<div class="stick">
                <div class="grow">
                  <div class="who">${guestName(this.index, p.guest_id)}</div>
                  <div class="muted">${guestCigarText(this.index, p) || t("gathering.cigarNotNotedCap")}${p.purchase_id ? " · " + t("gathering.fromMyHumidor") : p.cigar_id || p.cigar_text ? " · " + t("gathering.broughtOwnLower") : ""}</div>
                  ${p.note ? html`<div class="muted clip">“${p.note}”</div>` : nothing}
                </div>
                ${p.score != null ? html`<span class="score guest">${scoreText(this.index.settings, p.score)}</span>` : nothing}
              </div>`,
            )}
          </div>`
        : nothing}

      ${this.renderCompare(all.filter((r) => !isHidden(r)))}

      ${g.photo_ids.length
        ? html`<div class="card"><vitola-photos .hass=${this.hass} .photoIds=${g.photo_ids}></vitola-photos></div>`
        : nothing}

      ${this._error ? html`<div class="error-box">${this._error}</div>` : nothing}
      ${this.index.readOnly
        ? nothing
        : html`<div class="actions">
            <button class="primary" @click=${() => navigate(this, { view: "gathering-form", id: g.id })}>${t("common.edit")}</button>
          </div>`}
    `;
  }

  /** The numbers: before reveal the host's answer and Reveal; after, what each was and everyone's scores. */
  private renderBlind(g: Gathering, all: Review[]) {
    const me = this.hass.user?.id;
    const open = isBlindOpen(g);
    const host = isHost(g, me);
    return html`
      ${open && host
        ? html`<div class="card answer">
            <h3>${t("blind.onlyYou")}</h3>
            ${g.blind!.numbers.map(
              (n) => html`<div class="muted">${numberText(n.number)}: ${cigarName(this.index.cigars.get(n.cigar_id ?? ""))}${n.purchase_id ? " · " + t("gathering.fromMyHumidor") : ""}</div>`,
            )}
            ${this.index.readOnly
              ? nothing
              : html`<p class="muted hint">${t("blind.revealHint")}</p>
                  <button class="primary" ?disabled=${this._busy} @click=${() => this.reveal(g)}>${t("blind.reveal")}</button>`}
          </div>`
        : open
          ? html`<div class="card"><span class="muted">${t("blind.waitForHost")}</span></div>`
          : nothing}
      ${g.blind!.numbers.map((n) => {
        const cigarId = numberCigar(g, n.number);
        const cigar = cigarId ? this.index.cigars.get(cigarId) : undefined;
        const smokes = all.filter((r) => r.blind?.number === n.number);
        const guestLines = g.people.filter((p) => !p.user_id && p.number === n.number);
        return html`<div class="card">
          <h3>${numberText(n.number)}</h3>
          ${!open && cigarId
            ? html`<div class="revealed"><a class="plain" href="#" @click=${(e: Event) => {
                e.preventDefault();
                navigate(this, { view: "cigar", id: cigarId });
              }}>${cigarName(cigar)}</a></div>`
            : nothing}
          ${smokes.map((r) => this.renderBlindSmoke(r, open, cigarId))}
          ${guestLines.map((p) => this.renderGuestVerdict(p, open && !host))}
          ${!smokes.length && !guestLines.length ? html`<p class="muted">${t("blind.nobody")}</p>` : nothing}
        </div>`;
      })}
    `;
  }

  private renderBlindSmoke(r: Review, open: boolean, cigarId: string | undefined) {
    const me = this.hass.user?.id;
    const mine = r.smoked_by === me;
    const settings = this.index.settings;
    // Before reveal, others' scores stay hidden so no one is swayed; your own you see.
    const showScore = !open || mine;
    const usual = !open && cigarId ? usualScore(this.index, cigarId, r.smoked_by, r.gathering_id ?? undefined) : null;
    const note = !open && r.score != null && usual != null
      ? mine
        ? t("blind.youGaveUsually", { score: scoreText(settings, r.score), usual: scoreText(settings, usual) })
        : t("blind.usually", { usual: scoreText(settings, usual) })
      : r.blind?.knew
        ? t("blind.knew")
        : "";
    return html`<div class="stick" @click=${() => navigate(this, { view: mine && open ? "review-form" : "review", id: r.id })}>
      <div class="grow">
        <div class="who">${userName(this._users, r.smoked_by, me)}</div>
        ${note ? html`<div class="muted">${note}</div>` : nothing}
        ${showScore && r.summary ? html`<div class="muted clip">${r.summary}</div>` : nothing}
      </div>
      ${showScore
        ? r.score != null
          ? html`<span class="score">${scoreText(settings, r.score)}</span>`
          : html`<span class="muted">–</span>`
        : html`<span class="muted">${r.score != null ? t("blind.scored") : t("blind.notScored")}</span>`}
    </div>`;
  }

  /** A guest's impression (intryck), as jotted down by the host. */
  private renderGuestVerdict(p: PersonLine, hide: boolean) {
    return html`<div class="stick">
      <div class="grow">
        <div class="who">${guestName(this.index, p.guest_id)} <span class="muted">· ${t("blind.guest")}</span></div>
        ${!hide && p.note ? html`<div class="muted clip">“${p.note}”</div>` : nothing}
      </div>
      ${p.score != null
        ? hide
          ? html`<span class="muted">${t("blind.scored")}</span>`
          : html`<span class="score guest">${scoreText(this.index.settings, p.score)}</span>`
        : nothing}
    </div>`;
  }

  private async reveal(g: Gathering) {
    if (!confirm(t("blind.confirmReveal"))) return;
    this._error = "";
    this._busy = true;
    try {
      await gatheringApi.reveal(this.hass, g.id);
    } catch (err) {
      this._error = errorText(err);
    } finally {
      this._busy = false;
    }
  }

  private renderReview(r: Review) {
    const cigar = this.index.cigars.get(r.cigar_id ?? "");
    const photo = r.photo_ids[0] ?? cigarPhotoId(cigar);
    return html`<div class="stick" @click=${() => navigate(this, { view: "review", id: r.id })}>
      ${photo ? html`<vitola-photo class="thumb" .hass=${this.hass} .photoId=${photo} @click=${(e: Event) => e.stopPropagation()}></vitola-photo>` : nothing}
      <div class="grow">
        <div class="who">${userName(this._users, r.smoked_by, this.hass.user?.id)}</div>
        <div class="muted">${cigarName(cigar)}</div>
        ${r.summary ? html`<div class="muted clip">${r.summary}</div>` : nothing}
      </div>
      ${r.score != null ? html`<span class="score">${scoreText(this.index.settings, r.score)}</span>` : html`<span class="muted">–</span>`}
    </div>`;
  }

  /** Flavors per third, side by side, for each cigar two or more people smoked. */
  private renderCompare(reviews: Review[]) {
    const byCigar = new Map<string, Review[]>();
    for (const r of reviews) if (r.cigar_id) byCigar.set(r.cigar_id, [...(byCigar.get(r.cigar_id) ?? []), r]);
    const same = [...byCigar.entries()].filter(([, rs]) => rs.length > 1);
    if (!same.length) return nothing;
    return same.map(([cigarId, rs]) => {
      const rows = THIRDS.map((third) => {
        const tags = [...new Set(rs.flatMap((r) => r.thirds[third].flavors.map((f) => f.tag)))].sort();
        return { third, tags };
      }).filter((row) => row.tags.length);
      return html`<div class="card">
        <h3>${t("gathering.compared", { cigar: cigarName(this.index.cigars.get(cigarId)) })}</h3>
        ${rows.length
          ? html`<div class="table-wrap"><table>
              <thead>
                <tr><th></th>${rs.map((r) => html`<th>${userName(this._users, r.smoked_by)}</th>`)}</tr>
              </thead>
              <tbody>
                ${rows.map(
                  ({ third, tags }) => html`<tr class="third"><td colspan=${rs.length + 1}>${thirdTitle(third)}</td></tr>
                    ${tags.map(
                      (tag) => html`<tr>
                        <td>${flavorLabel(tag)}</td>
                        ${rs.map((r) => {
                          const n = r.thirds[third].flavors.find((f) => f.tag === tag)?.intensity ?? 0;
                          return html`<td class="dots" aria-label=${n ? t("gathering.intensity", { n }) : t("gathering.notNoted")}>${n ? "●".repeat(n) : "·"}</td>`;
                        })}
                      </tr>`,
                    )}`,
                )}
              </tbody>
            </table></div>`
          : html`<p class="muted">${t("gathering.noFlavors")}</p>`}
      </div>`;
    });
  }

  static styles = [
    shared,
    css`
      .notes {
        white-space: pre-wrap;
      }
      .conditions {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        margin-top: 8px;
      }
      .card > h3:first-child {
        margin-top: 0;
      }
      .hint {
        margin-top: 0;
      }
      button.wide {
        width: 100%;
        margin-bottom: 12px;
        min-height: 44px;
      }
      .stick {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 8px 0;
        border-top: 1px solid var(--divider-color);
        cursor: pointer;
      }
      .stick:first-of-type {
        border-top: none;
      }
      .stick.waiting {
        display: block;
        cursor: default;
      }
      .thumb {
        width: 48px;
        height: 48px;
        flex: none;
      }
      .who {
        font-weight: 500;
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
      .blind-state {
        margin-top: 6px;
        gap: 8px;
        align-items: center;
      }
      .revealed {
        font-size: 18px;
        font-weight: 500;
        margin: -4px 0 4px;
      }
      .answer {
        border-left: 3px solid var(--primary-color);
      }
      .table-wrap {
        overflow-x: auto;
      }
      table {
        border-collapse: collapse;
        width: 100%;
        font-size: 14px;
      }
      th {
        text-align: center;
        font-weight: 500;
        padding: 4px 6px;
        white-space: nowrap;
      }
      td {
        padding: 3px 6px;
      }
      td.dots {
        text-align: center;
        color: var(--primary-color);
        letter-spacing: -1px;
      }
      tr.third td {
        color: var(--secondary-text-color);
        font-size: 12px;
        text-transform: uppercase;
        padding-top: 10px;
      }
    `,
  ];
}
define("vitola-gathering-view", VitolaGatheringView);
