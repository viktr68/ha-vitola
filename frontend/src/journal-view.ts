// Screen 5: the journal. Every smoke, newest first, with filters.

import { define } from "./define";
import { LitElement, html, css, nothing } from "lit";
import { cigarPhotoId, type Hass, type Index, type Review } from "./api";
import { cigarName, dateText, round, scoreText, scoreToScale, t } from "./format";
import { navigate } from "./nav";
import {
  gatheringApi,
  gatheringOf,
  gatheringTitle,
  gatherings,
  guests,
  isBlindOpen,
  isHidden,
  reviewCigarName,
  namesText,
  openFor,
  peopleNames,
  wasThere,
  type Gathering,
  type User,
} from "./gathering-api";
import "./photos";
import { gatheringPhotoId } from "./gathering-photo";
import { shared } from "./styles";

const PEOPLE_ICON = html`<svg viewBox="0 0 24 24"><path d="M16 17V19H2V17S2 13 9 13 16 17 16 17M12.5 7.5A3.5 3.5 0 1 0 9 11A3.5 3.5 0 0 0 12.5 7.5M15.94 13A5.32 5.32 0 0 1 18 17V19H22V17S22 13.37 15.94 13M15 4A3.39 3.39 0 0 0 13.07 4.59A5 5 0 0 1 13.07 10.41A3.39 3.39 0 0 0 15 11A3.5 3.5 0 0 0 15 4Z" /></svg>`;

type Sort = "newest" | "score";

export class VitolaJournalView extends LitElement {
  static properties = {
    hass: { attribute: false },
    index: { attribute: false },
    _q: { state: true },
    _place: { state: true },
    _min: { state: true },
    _favorites: { state: true },
    _sort: { state: true },
    _with: { state: true },
    _users: { state: true },
  };
  hass!: Hass;
  index!: Index;
  _q = "";
  _place = "";
  _min = "";
  _favorites = false;
  _sort: Sort = "newest";
  /** "u:<user>" or "g:<guest>": only smokes this person was at (SPEC §4c). */
  _with = "";
  _users: User[] = [];

  connectedCallback() {
    super.connectedCallback();
    gatheringApi.users(this.hass).then((u) => (this._users = u)).catch(() => undefined);
  }

  private filtered(): Review[] {
    const q = this._q.trim().toLowerCase();
    const min = this._min === "" ? null : Number(this._min);
    const out = this.index.reviewsOf().filter((r) => {
      if (this._favorites && !r.favorite) return false;
      if (this._place && r.place_id !== this._place) return false;
      if (this._with) {
        const g = gatheringOf(this.index, r.gathering_id);
        if (!g || !wasThere(g, this._with)) return false;
      }
      if (min != null && (scoreToScale(this.index.settings, r.score) ?? -1) < min) return false;
      if (q) {
        const cigar = this.index.cigars.get(r.cigar_id ?? "");
        const text = [cigarName(cigar), cigar?.wrapper, r.summary, r.pairing_drink, ...r.tags].join(" ").toLowerCase();
        if (!text.includes(q)) return false;
      }
      return true;
    });
    if (this._sort === "score") out.sort((a, b) => (b.score ?? -1) - (a.score ?? -1));
    return out;
  }

  render() {
    const all = this.index.data.reviews;
    if (!all.length && !gatherings(this.index).length) {
      return html`<div class="card empty">
        <h2>${t("journal.emptyTitle")}</h2>
        <p class="muted">${t("journal.emptyText")}</p>
        <button class="primary" @click=${() => navigate(this, { view: "review-form" })}>${t("journal.logSmoke")}</button>
      </div>`;
    }
    const reviews = this.filtered();
    const average = this.index.averageScore(reviews);
    const scale = Number(this.index.settings.score_scale);
    const steps = scale === 100 ? [95, 90, 85, 80] : scale === 10 ? [9, 8, 7] : [4.5, 4, 3];
    const open = openFor(this.index, this.hass.user?.id);
    const me = this.hass.user?.id;
    // My blind smokes still to score, at tastings not yet revealed (SPEC §4c).
    const blindMine = this.index.data.reviews.filter((r) => r.smoked_by === me && isHidden(r) && isBlindOpen(gatheringOf(this.index, r.gathering_id)));
    return html`
      ${blindMine.map((r) => {
        const g = gatheringOf(this.index, r.gathering_id)!;
        return html`<div class="card open">
          <div class="grow">
            <div class="name">${gatheringTitle(this.hass, this.index, g)}</div>
            <div class="muted">${t("blind.yourNumberIs", { number: r.blind!.number })}</div>
          </div>
          <button class="primary" @click=${() => navigate(this, { view: "review-form", id: r.id })}>${r.score == null ? t("blind.scoreIt", { number: r.blind!.number }) : t("common.edit")}</button>
        </div>`;
      })}
      ${open.map(
        (g) => html`<div class="card open">
          <div class="grow">
            <div class="name">${gatheringTitle(this.hass, this.index, g)}</div>
            <div class="muted">${t("gathering.with", { names: namesText(peopleNames(this.index, this._users, g)) })}</div>
          </div>
          <button class="primary" @click=${() => navigate(this, { view: "review-form", gatheringId: g.id })}>${t("gathering.addMySmoke")}</button>
        </div>`,
      )}
      <div class="filters">
        <input type="search" placeholder=${t("journal.search")} .value=${this._q} @input=${(e: InputEvent) => (this._q = (e.target as HTMLInputElement).value)} />
        <div class="filter-grid">
          <select @change=${(e: Event) => (this._place = (e.target as HTMLSelectElement).value)}>
            <option value="">${t("journal.allPlaces")}</option>
            ${this.index.data.places.map((p) => html`<option value=${p.id} ?selected=${p.id === this._place}>${p.name}</option>`)}
          </select>
          <select @change=${(e: Event) => (this._min = (e.target as HTMLSelectElement).value)}>
            <option value="">${t("journal.anyScore")}</option>
            ${steps.map((s) => html`<option value=${s} ?selected=${String(s) === this._min}>${s}+</option>`)}
          </select>
          <select @change=${(e: Event) => (this._sort = (e.target as HTMLSelectElement).value as Sort)}>
            <option value="newest" ?selected=${this._sort === "newest"}>${t("journal.newest")}</option>
            <option value="score" ?selected=${this._sort === "score"}>${t("journal.best")}</option>
          </select>
          ${this.withFilter()}
          <button class="fav" aria-pressed=${this._favorites ? "true" : "false"} @click=${() => (this._favorites = !this._favorites)}>
            ${this._favorites ? "★" : "☆"} ${t("journal.favorites")}
          </button>
        </div>
      </div>
      <div class="muted summary row">
        <span class="grow">${t("journal.smokes", { count: reviews.length })}${average != null
          ? html` · ${t("journal.average", { score: scale === 100 ? Math.round((average * scale) / 100) : round((average * scale) / 100, 1) })}`
          : nothing}
      </span>
        ${this.index.readOnly
          ? nothing
          : html`<button class="link" @click=${() => navigate(this, { view: "blind-form" })}>${t("blind.startLink")}</button>`}
      </div>
      ${this.entries(reviews).map((e) => ("people" in e ? this.renderGathering(e) : this.renderRow(e)))}
    `;
  }

  private withFilter() {
    const users = this._users;
    const known = guests(this.index);
    if (!gatherings(this.index).length) return nothing;
    return html`<select aria-label=${t("journal.withLabel")} @change=${(e: Event) => (this._with = (e.target as HTMLSelectElement).value)}>
      <option value="">${t("journal.withAnyone")}</option>
      ${users.map((u) => html`<option value=${"u:" + u.id} ?selected=${this._with === "u:" + u.id}>${t("gathering.with", { names: u.name })}</option>`)}
      ${known.map((g) => html`<option value=${"g:" + g.id} ?selected=${this._with === "g:" + g.id}>${t("gathering.with", { names: g.name })}</option>`)}
    </select>`;
  }

  /** One entry per smoke, except a gathering's smokes, which are one entry together. */
  private entries(reviews: Review[]): (Review | Gathering)[] {
    const out: (Review | Gathering)[] = [];
    const seen = new Set<string>();
    for (const r of reviews) {
      const g = gatheringOf(this.index, r.gathering_id);
      if (!g) out.push(r);
      else if (!seen.has(g.id)) {
        seen.add(g.id);
        out.push(g);
      }
    }
    // Gatherings with no household smoke yet (only guests, or nobody has added theirs).
    if (!this._q.trim() && this._min === "" && !this._favorites) {
      for (const g of gatherings(this.index)) {
        if (seen.has(g.id) || (this._place && g.place_id !== this._place) || (this._with && !wasThere(g, this._with))) continue;
        if (this.index.data.reviews.some((r) => r.gathering_id === g.id)) continue;
        const at = out.findIndex((e) => ("people" in e ? e.started_at : e.started_at) < g.started_at);
        out.splice(at < 0 ? out.length : at, 0, g);
      }
    }
    return out;
  }

  private renderGathering(g: Gathering) {
    const place = g.place_id ? this.index.places.get(g.place_id) : undefined;
    const mine = this.index.data.reviews.filter((r) => r.gathering_id === g.id);
    // Before the reveal, only my own score shows (SPEC §4c).
    const shown = isBlindOpen(g) ? mine.filter((r) => r.smoked_by === this.hass.user?.id) : mine;
    const guestSticks = g.people.filter((p) => !p.user_id).length;
    const sticks = mine.length + guestSticks;
    const photo = gatheringPhotoId(g, mine, (id) => cigarPhotoId(this.index.cigars.get(id)));
    return html`<div class="card review gathering" @click=${() => navigate(this, { view: "gathering", id: g.id })}>
      ${photo
        ? html`<div class="thumb-wrap">
            <vitola-photo class="thumb" .hass=${this.hass} .photoId=${photo} @click=${(e: Event) => e.stopPropagation()}></vitola-photo>
            <span class="people-badge" aria-hidden="true">${PEOPLE_ICON}</span>
          </div>`
        : html`<div class="people-icon" aria-hidden="true">
            ${PEOPLE_ICON}
          </div>`}
      <div class="grow">
        <div class="name">${gatheringTitle(this.hass, this.index, g)}</div>
        <div class="muted">${[dateText(this.hass, g.started_at.slice(0, 10)), place?.name, t("common.sticks", { count: sticks })].filter(Boolean).join(" · ")}</div>
        <div class="muted clip">${t("gathering.with", { names: namesText(peopleNames(this.index, this._users, g)) })}</div>
        ${g.blind ? html`<div class="muted">${isBlindOpen(g) ? t("blind.tastingOpen") : t("blind.tasting")}</div>` : nothing}
      </div>
      <div class="scores">
        ${shown.filter((r) => r.score != null).slice(0, 3).map((r) => html`<span class="score small">${scoreText(this.index.settings, r.score)}</span>`)}
      </div>
    </div>`;
  }

  private renderRow(r: Review) {
    const cigar = this.index.cigars.get(r.cigar_id ?? "");
    const place = r.place_id ? this.index.places.get(r.place_id) : undefined;
    const photo = r.photo_ids[0] ?? (isHidden(r) ? undefined : cigarPhotoId(cigar));
    return html`<div class="card review" @click=${() => navigate(this, { view: "review", id: r.id })}>
      ${photo ? html`<vitola-photo class="thumb" .hass=${this.hass} .photoId=${photo} @click=${(e: Event) => e.stopPropagation()}></vitola-photo>` : nothing}
      <div class="grow">
        <div class="name">${r.favorite ? html`<span class="star">★</span> ` : nothing}${reviewCigarName(this.index, r)}${r.blind && !isHidden(r) ? html` <span class="chip small">${t("blind.chip", { number: r.blind.number })}</span>` : nothing}</div>
        <div class="muted">${[dateText(this.hass, r.started_at.slice(0, 10)), place?.name].filter(Boolean).join(" · ")}</div>
        ${r.summary ? html`<div class="muted clip">${r.summary}</div>` : nothing}
      </div>
      ${r.score != null ? html`<span class="score">${scoreText(this.index.settings, r.score)}</span>` : nothing}
    </div>`;
  }

  static styles = [
    shared,
    css`
      .filters {
        display: flex;
        flex-direction: column;
        gap: 8px;
        margin-bottom: 8px;
      }
      .filter-grid {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 8px;
      }
      @media (max-width: 600px) {
        .filter-grid {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
      }
      .fav {
        color: var(--primary-text-color);
      }
      .fav[aria-pressed="true"] {
        border-color: var(--warning-color, #ffa600);
      }
      .summary {
        margin: 4px 2px 10px;
      }
      .review {
        display: flex;
        align-items: center;
        gap: 12px;
        cursor: pointer;
        padding: 12px;
      }
      .thumb,
      .people-icon {
        width: 56px;
        height: 56px;
        flex: none;
      }
      .people-icon {
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 8px;
        background: var(--secondary-background-color);
        color: var(--primary-color);
      }
      .thumb-wrap {
        position: relative;
        flex: none;
      }
      .thumb-wrap .thumb {
        display: block;
      }
      .people-badge {
        position: absolute;
        right: -4px;
        bottom: -4px;
        width: 22px;
        height: 22px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        background: var(--primary-color);
        color: var(--text-primary-color, #fff);
        border: 2px solid var(--card-background-color, #fff);
        pointer-events: none;
      }
      .people-badge svg {
        width: 14px;
        height: 14px;
        fill: currentColor;
      }
      .people-icon svg {
        width: 30px;
        height: 30px;
        fill: currentColor;
      }
      .scores {
        display: flex;
        flex-direction: column;
        gap: 4px;
        align-items: flex-end;
      }
      .score.small {
        font-size: 13px;
      }
      .open {
        display: flex;
        align-items: center;
        gap: 12px;
        border-color: var(--primary-color);
      }
      .name {
        font-weight: 500;
      }
      .clip {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
    `,
  ];
}
define("vitola-journal-view", VitolaJournalView);
