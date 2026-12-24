// One review: score, when and where, conditions, thirds, photos.

import { define } from "./define";
import { LitElement, html, css, nothing } from "lit";
import { api, THIRDS, type Hass, type Index, type Review } from "./api";
import { CONDITION_ORDER, conditionLabel, cigarName, conditionText, dateTimeText, enumLabel, errorText, flavorLabel, scoreText, t } from "./format";
import { navigate } from "./nav";
import { gatheringApi, gatheringOf, gatheringTitle, isHidden, namesText, othersThere, userName, type User } from "./gathering-api";
import "./photos";
import "./wishlist-toggle";
import { shared } from "./styles";
import { thirdTitle } from "./third-fields";

const DRAW = ["review.draw1", "review.draw2", "review.draw3", "review.draw4", "review.draw5"] as const;
const STRENGTH = ["review.strength1", "review.strength2", "review.strength3", "review.strength4", "review.strength5"] as const;
const BODY = ["review.body1", "review.body2", "review.body3", "review.body4", "review.body5"] as const;

/** "Buy again: yes" as a whole phrase per answer. */
function buyAgainText(value: string): string {
  if (value === "yes") return t("review.buyAgainYes");
  if (value === "maybe") return t("review.buyAgainMaybe");
  if (value === "no") return t("review.buyAgainNo");
  return t("review.buyAgainOther", { value });
}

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
    if (!r) return html`<div class="card">${t("review.deleted")}</div>`;
    const cigar = this.index.cigars.get(r.cigar_id ?? "");
    const hidden = isHidden(r);
    const place = r.place_id ? this.index.places.get(r.place_id) : undefined;
    const humidor = r.humidor_id ? this.index.humidors.get(r.humidor_id) : undefined;
    const settings = this.index.settings;
    const when = [dateTimeText(this.hass, r.started_at), r.duration_min ? t("review.duration", { minutes: r.duration_min }) : ""];
    const where = [place?.name, r.setting && place?.setting !== r.setting ? enumLabel("setting", r.setting).toLowerCase() : ""];
    const facts: [string, string][] = (
      [
        [t("reviewForm.occasion"), r.occasion],
        [t("reviewForm.drink"), [r.pairing_drink, r.pairing_notes].filter(Boolean).join(" · ")],
        [t("reviewForm.cut"), enumLabel("cut", r.cut)],
        [t("reviewForm.light"), enumLabel("light", r.light)],
        [t("review.from"), humidor ? humidor.name : ""],
        [t("reviewForm.aroma"), r.aroma],
        [t("reviewForm.retrohale"), r.retrohale],
        [t("reviewForm.finish"), r.finish],
      ] as [string, string][]
    ).filter(([, v]) => v);
    const construction: [string, string][] = (
      [
        [t("reviewForm.draw"), r.draw ? t(DRAW[r.draw - 1]) : ""],
        [t("reviewForm.burn"), enumLabel("burn", r.burn)],
        [t("reviewForm.ash"), [enumLabel("ashFirmness", r.ash_firmness), r.ash_color, r.ash_hold ? t("review.ashHeld", { hold: r.ash_hold }) : ""].filter(Boolean).join(", ")],
        [t("reviewForm.wrapper"), r.wrapper_condition],
      ] as [string, string][]
    ).filter(([, v]) => v);
    const conditions = Object.entries(r.conditions).filter(([k, c]) => CONDITION_ORDER.includes(k) && conditionText(k, c));

    // A read-only viewer (SPEC §3a) changes only their own reviews.
    const editable = this.index.canEditReview(r, this.hass.user?.id);
    const [first, ...rest] = r.photo_ids;
    const score = r.score != null ? html`<span class="score big" slot=${first ? "corner" : nothing}>${scoreText(settings, r.score)}</span>` : nothing;
    return html`
      <div class="card">
        ${first ? html`<vitola-hero .hass=${this.hass} .photoIds=${[first]}>${score}</vitola-hero>` : nothing}
        <div class="row top">
          <div class="grow">
            <h2>${hidden || !r.cigar_id
              ? t("blind.hiddenName", { number: r.blind?.number ?? 0 })
              : html`<a class="plain" href="#" @click=${(e: Event) => this.go(e, r.cigar_id!)}>${cigarName(cigar)}</a>`}</h2>
            ${hidden ? html`<div class="muted">${t("blind.formHint")}</div>` : nothing}
            <div class="muted">${when.filter(Boolean).join(" · ")}</div>
            <div class="muted">${where.filter(Boolean).join(", ")}</div>
            ${r.smoked_by ? html`<div class="muted">${t("review.smokedBy", { name: userName(this._users, r.smoked_by, this.hass.user?.id) })}</div>` : nothing}
            ${this.renderWith(r)}
          </div>
          ${first ? nothing : score}
        </div>
        ${rest.length ? html`<vitola-photos class="more" .hass=${this.hass} .photoIds=${rest}></vitola-photos>` : nothing}
        <div class="row wrap tags">
          ${editable
            ? html`<button class="link fav" aria-pressed=${r.favorite ? "true" : "false"} @click=${() => this.toggleFavorite(r)}>
                <span class=${r.favorite ? "star" : "muted"}>${r.favorite ? "★" : "☆"}</span> ${t("reviewForm.favorite")}
              </button>`
            : r.favorite
              ? html`<span class="chip"><span class="star">★</span> ${t("reviewForm.favorite")}</span>`
              : nothing}
          ${r.blind && !hidden ? html`<span class="chip">${t("blind.chip", { number: r.blind.number })}</span>` : nothing}
          ${r.would_buy_again ? html`<span class="chip">${buyAgainText(r.would_buy_again)}</span>` : nothing}
          ${r.tags.map((t) => html`<span class="chip">${t}</span>`)}
        </div>
        ${r.summary ? html`<p class="summary">${r.summary}</p>` : nothing}
        ${r.would_buy_again === "yes" && r.cigar_id
          ? html`<vitola-wishlist-toggle class="wish" offer .hass=${this.hass} .index=${this.index} .cigarId=${r.cigar_id}></vitola-wishlist-toggle>`
          : nothing}
      </div>

      ${this._error ? html`<div class="error-box">${this._error}</div>` : nothing}
      ${r.live?.auto_closed && r.duration_min == null && editable
        ? html`<div class="card">${t("review.autoClosed")} <a href="#" @click=${(e: Event) => {
            e.preventDefault();
            navigate(this, { view: "review-form", id: r.id });
          }}>${t("review.autoClosedLink")}</a>${t("review.autoClosedAfter")}</div>`
        : nothing}

      ${THIRDS.some((t) => this.hasThird(r, t))
        ? html`<div class="card">
            ${THIRDS.filter((name) => this.hasThird(r, name)).map((name) => {
              const third = r.thirds[name];
              const sb = [
                third.strength ? t("review.strength", { level: t(STRENGTH[third.strength - 1]) }) : "",
                third.body ? t("review.body", { level: t(BODY[third.body - 1]) }) : "",
              ];
              const from = name === "second" ? r.live?.second_at : name === "final" ? r.live?.final_at : null;
              return html`<div class="third">
                <h3>${thirdTitle(name)}${from ? html` <span class="since">· ${t("review.thirdFrom", { time: new Date(from).toLocaleTimeString(this.hass.locale?.language || this.hass.language, { hour: "numeric", minute: "2-digit" }) })}</span>` : nothing}</h3>
                <div class="flavors">
                  ${[...third.flavors]
                    .sort((a, b) => b.intensity - a.intensity)
                    .map((f) => html`<span class="flavor level-${f.intensity}">${flavorLabel(f.tag)}</span>`)}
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
              ? html`<h3>${t("reviewForm.construction")}</h3>
                  <dl>${construction.map(([k, v]) => html`<dt>${k}</dt><dd>${v}</dd>`)}</dl>`
              : nothing}
          </div>`
        : nothing}

      ${conditions.length
        ? html`<div class="card">
            <h3>${t("reviewForm.conditions")}</h3>
            <dl>
              ${conditions.map(
                ([k, c]) => html`<dt>${conditionLabel(k)}</dt>
                  <dd>${conditionText(k, c)}${c.source === "manual" ? html` <span class="muted">${t("review.typed")}</span>` : nothing}</dd>`,
              )}
            </dl>
          </div>`
        : nothing}

      <div class="actions">
        ${!hidden ? html`<button class="link" @click=${() => navigate(this, { view: "share", reviewId: r.id })}>${t("review.share")}</button>` : nothing}
        ${!r.gathering_id && !this.index.readOnly
          ? html`<button @click=${() => this.startGathering(r)}>${t("reviewForm.smokingWithOthers")}</button>`
          : nothing}
        ${editable
          ? html`<button class="primary" @click=${() => navigate(this, { view: "review-form", id: r.id })}>${t("common.edit")}</button>`
          : nothing}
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
      }}>${gatheringTitle(this.hass, this.index, g)}</a>${others.length ? html`, ${t("review.withOthers", { names: namesText(others) })}` : nothing}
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
      .more {
        display: block;
        margin-top: 10px;
      }
      vitola-hero .score {
        box-shadow: 0 0 0 2px rgba(0, 0, 0, 0.25);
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
