// Screen 5: the journal. Every smoke, newest first, with filters.

import { define } from "./define";
import { LitElement, html, css, nothing } from "lit";
import { cigarPhotoId, type Hass, type Index, type Review } from "./api";
import { cigarName, dateText, round, scoreText, scoreToScale } from "./format";
import { navigate } from "./nav";
import "./photos";
import { shared } from "./styles";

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
  };
  hass!: Hass;
  index!: Index;
  _q = "";
  _place = "";
  _min = "";
  _favorites = false;
  _sort: Sort = "newest";

  private filtered(): Review[] {
    const q = this._q.trim().toLowerCase();
    const min = this._min === "" ? null : Number(this._min);
    const out = this.index.reviewsOf().filter((r) => {
      if (this._favorites && !r.favorite) return false;
      if (this._place && r.place_id !== this._place) return false;
      if (min != null && (scoreToScale(this.index.settings, r.score) ?? -1) < min) return false;
      if (q) {
        const cigar = this.index.cigars.get(r.cigar_id);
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
    if (!all.length) {
      return html`<div class="card empty">
        <h2>No smokes yet</h2>
        <p class="muted">Log a smoke from a stick in your humidor, or one you had somewhere else.</p>
        <button class="primary" @click=${() => navigate(this, { view: "review-form" })}>Log a smoke</button>
      </div>`;
    }
    const reviews = this.filtered();
    const average = this.index.averageScore(reviews);
    const scale = Number(this.index.settings.score_scale);
    const steps = scale === 100 ? [95, 90, 85, 80] : scale === 10 ? [9, 8, 7] : [4.5, 4, 3];
    return html`
      <div class="filters">
        <input type="search" placeholder="Search cigars, notes, drinks" .value=${this._q} @input=${(e: InputEvent) => (this._q = (e.target as HTMLInputElement).value)} />
        <div class="filter-grid">
          <select @change=${(e: Event) => (this._place = (e.target as HTMLSelectElement).value)}>
            <option value="">All places</option>
            ${this.index.data.places.map((p) => html`<option value=${p.id} ?selected=${p.id === this._place}>${p.name}</option>`)}
          </select>
          <select @change=${(e: Event) => (this._min = (e.target as HTMLSelectElement).value)}>
            <option value="">Any score</option>
            ${steps.map((s) => html`<option value=${s} ?selected=${String(s) === this._min}>${s}+</option>`)}
          </select>
          <select @change=${(e: Event) => (this._sort = (e.target as HTMLSelectElement).value as Sort)}>
            <option value="newest" ?selected=${this._sort === "newest"}>Newest</option>
            <option value="score" ?selected=${this._sort === "score"}>Best</option>
          </select>
          <button class="fav" aria-pressed=${this._favorites ? "true" : "false"} @click=${() => (this._favorites = !this._favorites)}>
            ${this._favorites ? "★" : "☆"} Favorites
          </button>
        </div>
      </div>
      <div class="muted summary">
        ${reviews.length} ${reviews.length === 1 ? "smoke" : "smokes"}${average != null
          ? html` · average ${scale === 100 ? Math.round((average * scale) / 100) : round((average * scale) / 100, 1)}`
          : nothing}
      </div>
      ${reviews.map((r) => this.renderRow(r))}
    `;
  }

  private renderRow(r: Review) {
    const cigar = this.index.cigars.get(r.cigar_id);
    const place = r.place_id ? this.index.places.get(r.place_id) : undefined;
    const photo = r.photo_ids[0] ?? cigarPhotoId(cigar);
    return html`<div class="card review" @click=${() => navigate(this, { view: "review", id: r.id })}>
      ${photo ? html`<vitola-photo class="thumb" .hass=${this.hass} .photoId=${photo} @click=${(e: Event) => e.stopPropagation()}></vitola-photo>` : nothing}
      <div class="grow">
        <div class="name">${r.favorite ? html`<span class="star">★</span> ` : nothing}${cigarName(cigar)}</div>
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
      .thumb {
        width: 56px;
        height: 56px;
        flex: none;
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
