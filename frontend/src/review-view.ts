// One review: score, when and where, conditions, thirds, photos.

import { define } from "./define";
import { LitElement, html, css, nothing } from "lit";
import { api, THIRDS, type Hass, type Index, type Review } from "./api";
import { CONDITION_LABELS, cigarName, conditionText, dateTimeText, errorText, label, scoreText } from "./format";
import { navigate } from "./nav";
import { gatheringApi, gatheringOf, gatheringTitle, namesText, othersThere, userName, type User } from "./gathering-api";
import "./photos";
import "./wishlist-toggle";
import { shared } from "./styles";

const DRAW = ["Tight", "Firm", "Just right", "Easy", "Loose"];
const STRENGTH = ["Mild", "Mild–medium", "Medium", "Medium–full", "Full"];
const BODY = ["Light", "Light–medium", "Medium", "Medium–full", "Full"];

export class VitolaReviewView extends LitElement {
  static properties = {
    hass: { attribute: false },
    index: { attribute: false },
    reviewId: { attribute: false },
    _error: { state: true },
    _users: { state: true },
  };
  hass!: Hass;
  index!: Index;
  reviewId!: string;
  _error = "";
  _users: User[] = [];

  connectedCallback() {
    super.connectedCallback();
    gatheringApi.users(this.hass).then((u) => (this._users = u)).catch(() => undefined);
  }

  render() {
    const r = this.index.reviews.get(this.reviewId);
    if (!r) return html`<div class="card">This review was deleted.</div>`;
    const cigar = this.index.cigars.get(r.cigar_id);
    const place = r.place_id ? this.index.places.get(r.place_id) : undefined;
    const humidor = r.humidor_id ? this.index.humidors.get(r.humidor_id) : undefined;
    const settings = this.index.settings;
    const when = [dateTimeText(this.hass, r.started_at), r.duration_min ? `${r.duration_min} min` : ""];
    const where = [place?.name, r.setting && place?.setting !== r.setting ? label(r.setting).toLowerCase() : ""];
    const facts: [string, string][] = (
      [
        ["Occasion", r.occasion],
        ["Drink", [r.pairing_drink, r.pairing_notes].filter(Boolean).join(" · ")],
        ["Cut", r.cut === "v_cut" ? "V-cut" : label(r.cut)],
        ["Light", label(r.light)],
        ["From", humidor ? humidor.name : ""],
        ["Aroma", r.aroma],
        ["Retrohale", r.retrohale],
        ["Finish", r.finish],
      ] as [string, string][]
    ).filter(([, v]) => v);
    const construction: [string, string][] = (
      [
        ["Draw", r.draw ? DRAW[r.draw - 1] : ""],
        ["Burn", label(r.burn)],
        ["Ash", [label(r.ash_firmness), r.ash_color, r.ash_hold ? `held ${r.ash_hold}` : ""].filter(Boolean).join(", ")],
        ["Wrapper", r.wrapper_condition],
      ] as [string, string][]
    ).filter(([, v]) => v);
    const conditions = Object.entries(r.conditions).filter(([k, c]) => CONDITION_LABELS[k] && conditionText(k, c));

    return html`
      <div class="card">
        <div class="row top">
          <div class="grow">
            <h2><a class="plain" href="#" @click=${(e: Event) => this.go(e, r.cigar_id)}>${cigarName(cigar)}</a></h2>
            <div class="muted">${when.filter(Boolean).join(" · ")}</div>
            <div class="muted">${where.filter(Boolean).join(", ")}</div>
            ${r.smoked_by ? html`<div class="muted">Smoked by ${userName(this._users, r.smoked_by, this.hass.user?.id)}</div>` : nothing}
            ${this.renderWith(r)}
          </div>
          ${r.score != null ? html`<span class="score big">${scoreText(settings, r.score)}</span>` : nothing}
        </div>
        <div class="row wrap tags">
          <button class="link fav" aria-pressed=${r.favorite ? "true" : "false"} @click=${() => this.toggleFavorite(r)}>
            <span class=${r.favorite ? "star" : "muted"}>${r.favorite ? "★" : "☆"}</span> Favorite
          </button>
          ${r.would_buy_again ? html`<span class="chip">Buy again: ${r.would_buy_again}</span>` : nothing}
          ${r.tags.map((t) => html`<span class="chip">${t}</span>`)}
        </div>
        ${r.summary ? html`<p class="summary">${r.summary}</p>` : nothing}
        ${r.would_buy_again === "yes"
          ? html`<vitola-wishlist-toggle class="wish" offer .hass=${this.hass} .index=${this.index} .cigarId=${r.cigar_id}></vitola-wishlist-toggle>`
          : nothing}
      </div>

      ${this._error ? html`<div class="error-box">${this._error}</div>` : nothing}
      ${r.live?.auto_closed && r.duration_min == null
        ? html`<div class="card">This smoke was left running, so Vitola closed it. <a href="#" @click=${(e: Event) => {
            e.preventDefault();
            navigate(this, { view: "review-form", id: r.id });
          }}>Add how long it lasted</a>.</div>`
        : nothing}

      ${r.photo_ids.length
        ? html`<div class="card"><vitola-photos .hass=${this.hass} .photoIds=${r.photo_ids}></vitola-photos></div>`
        : nothing}

      ${THIRDS.some((t) => this.hasThird(r, t))
        ? html`<div class="card">
            ${THIRDS.filter((t) => this.hasThird(r, t)).map((t) => {
              const third = r.thirds[t];
              const sb = [third.strength ? `strength ${STRENGTH[third.strength - 1].toLowerCase()}` : "", third.body ? `body ${BODY[third.body - 1].toLowerCase()}` : ""];
              const from = t === "second" ? r.live?.second_at : t === "final" ? r.live?.final_at : null;
              return html`<div class="third">
                <h3>${label(t)} third${from ? html` <span class="since">· from ${new Date(from).toLocaleTimeString(this.hass.locale?.language || this.hass.language, { hour: "numeric", minute: "2-digit" })}</span>` : nothing}</h3>
                <div class="flavors">
                  ${[...third.flavors]
                    .sort((a, b) => b.intensity - a.intensity)
                    .map((f) => html`<span class="flavor level-${f.intensity}">${f.tag}</span>`)}
                </div>
                ${sb.some(Boolean) ? html`<div class="muted">${sb.filter(Boolean).join(" · ")}</div>` : nothing}
                ${third.notes ? html`<p class="notes">${third.notes}</p>` : nothing}
              </div>`;
            })}
          </div>`
        : nothing}

      ${facts.length || construction.length
        ? html`<div class="card">
            ${facts.length ? html`<dl>${facts.map(([k, v]) => html`<dt>${k}</dt><dd>${v}</dd>`)}</dl>` : nothing}
            ${construction.length
              ? html`<h3>Construction</h3>
                  <dl>${construction.map(([k, v]) => html`<dt>${k}</dt><dd>${v}</dd>`)}</dl>`
              : nothing}
          </div>`
        : nothing}

      ${conditions.length
        ? html`<div class="card">
            <h3>Conditions</h3>
            <dl>
              ${conditions.map(
                ([k, c]) => html`<dt>${CONDITION_LABELS[k]}</dt>
                  <dd>${conditionText(k, c)}${c.source === "manual" ? html` <span class="muted">(typed)</span>` : nothing}</dd>`,
              )}
            </dl>
          </div>`
        : nothing}

      <div class="actions">
        <button class="link" @click=${() => navigate(this, { view: "share", reviewId: r.id })}>Share as image</button>
        ${!r.gathering_id ? html`<button @click=${() => this.startGathering(r)}>Smoking with others…</button>` : nothing}
        <button class="primary" @click=${() => navigate(this, { view: "review-form", id: r.id })}>Edit</button>
      </div>
    `;
  }

  /** Who else was there, when it was part of a gathering (SPEC §4c). */
  private renderWith(r: Review) {
    const g = gatheringOf(this.index, r.gathering_id);
    if (!g) return nothing;
    const others = othersThere(this.index, this._users, r, this.hass.user?.id);
    return html`<div class="muted">
      <a href="#" @click=${(e: Event) => {
        e.preventDefault();
        navigate(this, { view: "gathering", id: g.id });
      }}>${gatheringTitle(this.hass, this.index, g)}</a>${others.length ? html`, with ${namesText(others)}` : nothing}
    </div>`;
  }

  private startGathering = async (r: Review) => {
    try {
      const g = await gatheringApi.fromReview(this.hass, r.id);
      navigate(this, { view: "gathering-form", id: g.id });
    } catch (err) {
      this._error = errorText(err);
    }
  };

  private hasThird(r: Review, t: (typeof THIRDS)[number]): boolean {
    const third = r.thirds[t];
    return Boolean(third.flavors.length || third.strength || third.body || third.notes);
  }

  private go(e: Event, cigarId: string) {
    e.preventDefault();
    navigate(this, { view: "cigar", id: cigarId });
  }

  private async toggleFavorite(r: Review) {
    try {
      await api.update(this.hass, "review", r.id, { favorite: !r.favorite });
    } catch (err) {
      this._error = errorText(err);
    }
  }

  static styles = [
    shared,
    css`
      .since {
        text-transform: none;
        letter-spacing: 0;
        font-weight: 400;
      }
      .top {
        align-items: flex-start;
      }
      .card > h3:first-child {
        margin-top: 0;
      }
      .score.big {
        font-size: 24px;
        padding: 6px 12px;
        border-radius: 14px;
      }
      a.plain {
        color: inherit;
        text-decoration: none;
      }
      .tags {
        margin-top: 8px;
      }
      .wish {
        display: block;
        margin-top: 12px;
        padding-top: 12px;
        border-top: 1px solid var(--divider-color);
      }
      .fav {
        color: var(--primary-text-color);
        padding-left: 0;
      }
      .summary,
      .notes {
        white-space: pre-wrap;
      }
      .third + .third {
        border-top: 1px solid var(--divider-color);
        margin-top: 12px;
      }
      .third h3 {
        margin-top: 12px;
      }
      .third:first-child h3 {
        margin-top: 0;
      }
      .flavors {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        margin-bottom: 6px;
      }
      .flavor {
        font-size: 13px;
        padding: 2px 10px;
        border-radius: 12px;
        border: 1px solid var(--primary-color);
      }
      .flavor.level-2 {
        background: rgba(var(--rgb-primary-color, 3, 169, 244), 0.35);
      }
      .flavor.level-3 {
        background: var(--primary-color);
        color: var(--text-primary-color, #fff);
      }
      dl {
        display: grid;
        grid-template-columns: max-content 1fr;
        gap: 4px 16px;
        margin: 0;
      }
      dt {
        color: var(--secondary-text-color);
      }
      dd {
        margin: 0;
      }
    `,
  ];
}
define("vitola-review-view", VitolaReviewView);
