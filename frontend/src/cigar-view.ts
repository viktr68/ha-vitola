// Screen 2: one cigar — specs, where its sticks are (with actions), reviews, purchases.

import { define } from "./define";
import { LitElement, html, css, nothing, type PropertyValues } from "lit";
import { api, type Cigar, type Hass, type Holding, type Index, type Purchase } from "./api";
import { climateApi, shortDate, startsLate, valueText, type PurchaseClimate } from "./climate-api";
import { agingBadge, agingState, agingText, bestState, goalText } from "./aging";
import { pace, paceText } from "./pace";
import { cigarName, dateText, enumLabel, errorText, money, scoreText, sizeText, t } from "./format";
import { numberText } from "./profile.ts";
import { badgeStyles, earlierText, largeBadges } from "./score-badge";
import { goneCard } from "./gone";
import { back, navigate } from "./nav";
import { boxText } from "./boxed.ts";
import { compartmentsOf, spotSelect, spotText } from "./spot";
import "./cigar-drawing";
import "./cigar-people";
import "./cigar-palate";
import "./cigar-like";
import "./cigar-pairing";
import "./photos";
import "./wishlist-toggle";
import { shared } from "./styles";

type Action = "start" | "move" | "give" | "count";

export class VitolaCigarView extends LitElement {
  static properties = {
    hass: { attribute: false },
    index: { attribute: false },
    cigarId: { attribute: false },
    _open: { state: true },
    _error: { state: true },
    _busy: { state: true },
    _moveTo: { state: true },
    _giveTo: { state: true },
    _confirmSmoke: { state: true },
    _smoked: { state: true },
    _rested: { state: true },
    _startPlace: { state: true },
    _ratings: { state: true },
    _startFromLocation: { state: true },
  };
  hass!: Hass;
  index!: Index;
  cigarId!: string;
  _open: { holdingId: string; action: Action } | null = null;
  _error = "";
  _busy = false;
  /** `boxed` null: as it is now for the whole holding, loose for part of it. */
  _moveTo: { humidorId: string; shelf: string; compartment: string; quantity: number; boxed: boolean | null } = {
    humidorId: "",
    shelf: "",
    compartment: "",
    quantity: 1,
    boxed: null,
  };
  _giveTo = "";
  /** Holding whose "Smoke one" was tapped once; a second tap confirms. */
  _confirmSmoke: string | null = null;
  /** The stick just taken out with "Smoke one", so it can still get a review. */
  _smoked: { purchaseId: string; humidorId: string } | null = null;
  /** Where a live smoke started here will be. */
  _startPlace = "";
  _ratings = false;
  /** The start place was suggested from the user's location (SPEC §5). */
  _startFromLocation = false;
  private _confirmTimer?: number;
  /** The climate each purchase rested in (SPEC §5a), from long-term statistics. */
  _rested: PurchaseClimate[] = [];
  private _restedKey = "";

  protected willUpdate(changed: PropertyValues) {
    if (!changed.has("index") && !changed.has("cigarId")) return;
    // Ask again only when something the answer depends on changed.
    const purchases = this.index.data.purchases.filter((p) => p.cigar_id === this.cigarId);
    const ids = new Set(purchases.map((p) => p.id));
    const key = JSON.stringify([
      this.cigarId,
      purchases.map((p) => [p.id, p.into_humidor_on, p.received_on]),
      this.index.data.holdings.filter((h) => ids.has(h.purchase_id)).map((h) => h.humidor_id),
      this.index.data.humidors.map((h) => [h.id, h.humidity_entity, h.temperature_entity, h.calibrations?.length ?? 0]),
    ]);
    if (key === this._restedKey) return;
    this._restedKey = key;
    const cigarId = this.cigarId;
    climateApi
      .purchases(this.hass, cigarId)
      .then((r) => {
        if (cigarId === this.cigarId) this._rested = r.purchases;
      })
      .catch(() => (this._rested = [])); // a nice-to-have; the page works without it
  }

  private renderRested(purchaseId: string) {
    return this._rested
      .filter((r) => r.purchase_id === purchaseId)
      .map((r) => {
        const values = [r.humidity, r.temperature].filter((v) => v && v.status === "ok" && v.average != null);
        if (!values.length) return nothing;
        const humidor = this.index.humidors.get(r.humidor_id);
        const from = values.map((v) => v!.data_from!).sort().pop()!;
        const texts = values.map((v) => valueText(v!.average, v!.unit));
        const params = {
          humidor: humidor?.name ?? t("cigar.aHumidor"),
          values: texts.length > 1 ? t("cigar.valuesAnd", { first: texts[0], second: texts[1] }) : texts[0],
          date: shortDate(this.hass, from),
        };
        return html`<div class="muted rested">
          ${startsLate(from, r.since, 24) ? t("cigar.restedInSince", params) : t("cigar.restedIn", params)}
        </div>`;
      });
  }

  private async run(fn: () => Promise<unknown>) {
    this._busy = true;
    this._error = "";
    try {
      await fn();
      this._open = null;
    } catch (err) {
      this._error = errorText(err);
    } finally {
      this._busy = false;
    }
  }

  render() {
    const cigar = this.index.cigars.get(this.cigarId);
    if (!cigar) return goneCard(this, t("cigar.goneTitle"), t("cigar.goneText"));
    const holdings = this.index.holdingsOf(cigar.id);
    const stock = holdings.reduce((n, h) => n + h.quantity, 0);
    const inStock = new Set(holdings.map((h) => h.purchase_id));
    const state = bestState([...inStock].map((id) => agingState(this.index.purchases.get(id)!)));
    const purchases = this.index.data.purchases
      .filter((p) => p.cigar_id === cigar.id)
      .sort((a, b) => (b.received_on ?? b.created_at).localeCompare(a.received_on ?? a.created_at));
    const specs: [string, string][] = (
      [
        [t("cigar.specShape"), [enumLabel("shape", cigar.shape), cigar.box_pressed ? t("common.boxPressed") : ""].filter(Boolean).join(", ")],
        [t("cigar.specCap"), enumLabel("cap", cigar.cap)],
        [t("cigar.specSize"), sizeText(this.hass, this.index.settings, cigar)],
        [t("cigar.specWrapper"), cigar.wrapper],
        [t("cigar.specBinder"), cigar.binder],
        [t("cigar.specFiller"), cigar.filler.join(", ")],
        [t("cigar.specOrigin"), cigar.country_of_origin],
        [t("cigar.specStrength"), enumLabel("strength", cigar.strength)],
      ] as [string, string][]
    ).filter(([, v]) => v);

    return html`
      <div class="card">
        ${cigar.photo_ids.length ? html`<vitola-hero .hass=${this.hass} .photoIds=${cigar.photo_ids}></vitola-hero>` : nothing}
        <div class="row">
          ${cigar.band_photo_id
            ? html`<vitola-photo class="band" .hass=${this.hass} .photoId=${cigar.band_photo_id}></vitola-photo>`
            : nothing}
          <div class="grow">
            <h2>${cigarName(cigar)}</h2>
            <span class="muted">${t("cigar.inStock", { count: stock })}${cigar.low_stock_threshold != null && stock <= cigar.low_stock_threshold
              ? html` · <span class="bad">${t("cigar.low")}</span>`
              : nothing}</span>
            ${agingBadge(state)}
            ${stock ? html`<div class="muted">${paceText(pace(this.index.data, cigar.id))}</div>` : nothing}
          </div>
          ${this.index.readOnly
            ? nothing
            : html`<button class="link" @click=${() => navigate(this, { view: "cigar-form", id: cigar.id })}>${t("common.edit")}</button>`}
        </div>
        ${this.renderScores(cigar)}
        ${specs.length
          ? html`<dl>${specs.map(([k, v]) => html`<dt>${k}</dt><dd>${v}</dd>`)}</dl>`
          : nothing}
        <vitola-cigar-scale .hass=${this.hass} .index=${this.index} .cigarId=${cigar.id}></vitola-cigar-scale>
        ${cigar.notes ? html`<p class="notes">${cigar.notes}</p>` : nothing}
        <vitola-wishlist-toggle class="wish" .hass=${this.hass} .index=${this.index} .cigarId=${cigar.id}></vitola-wishlist-toggle>
      </div>

      ${this._error ? html`<div class="error-box">${this._error}</div>` : nothing}
      ${this._smoked
        ? html`<div class="card row smoked">
            <span class="grow">${t("cigar.oneTakenOut")}</span>
            <button class="primary" @click=${() => navigate(this, { view: "review-form", purchaseId: this._smoked!.purchaseId, humidorId: this._smoked!.humidorId })}>
              ${t("cigar.reviewIt")}
            </button>
          </div>`
        : nothing}

      <div class="card">
        <div class="row">
          <h3 class="grow">${t("cigar.whereItIs")}</h3>
          ${this.index.readOnly
            ? nothing
            : html`<button class="link" @click=${() => navigate(this, { view: "purchase", cigarId: cigar.id })}>${t("cigar.addMore")}</button>`}
        </div>
        ${holdings.length ? holdings.map((h) => this.renderHolding(h)) : html`<p class="muted">${t("cigar.noneLeft")}</p>`}
      </div>

      ${this.renderReviews(cigar.id)}
      <vitola-cigar-people .hass=${this.hass} .index=${this.index} .cigarId=${cigar.id}></vitola-cigar-people>
      <vitola-cigar-palate .hass=${this.hass} .index=${this.index} .cigarId=${cigar.id}></vitola-cigar-palate>
      <vitola-cigar-like .hass=${this.hass} .index=${this.index} .cigarId=${cigar.id}></vitola-cigar-like>
      <vitola-cigar-pairing .hass=${this.hass} .index=${this.index} .cigarId=${cigar.id}></vitola-cigar-pairing>

      <div class="card">
        <h3>${t("cigar.purchases")}</h3>
        ${purchases.map((p) => {
          const store = p.store_id ? this.index.stores.get(p.store_id) : undefined;
          const each = p.price_total != null ? p.price_total / p.quantity : null;
          return html`<div class="purchase">
            <div class="row">
              <span class="grow">
                ${p.quantity} × ${enumLabel("packaging", p.packaging)}${store ? html` · ${store.name}` : nothing}
                ${inStock.has(p.id) ? agingBadge(agingState(p)) : nothing}
              </span>
              <span>${money(this.hass, p.price_total, p.currency)}</span>
            </div>
            <div class="muted">
              ${dateText(this.hass, p.received_on ?? p.ordered_on ?? p.created_at.slice(0, 10))}
              ${each != null ? html` · ${t("cigar.eachPrice", { price: money(this.hass, each, p.currency) })}` : nothing}
              ${p.smoked_count ? html` · ${t("cigar.smokedCount", { count: p.smoked_count })}` : nothing}
              ${p.given_away_count ? html` · ${givenText(p)}` : nothing}
              ${p.written_off_count ? html` · ${t("cigar.writtenOffCount", { count: p.written_off_count })}` : nothing}
              ${p.order_id ? html` · ${orderText(this.index, p)}` : nothing}
              ${p.box_code ? html` · ${t("cigar.boxCode", { code: p.box_code })}` : nothing}
              ${p.aging_goal ? html` · ${t("cigar.restGoal", { goal: goalText(p.aging_goal, p.aging_goal_unit) })}` : nothing}
              ${p.product_url ? html` · <a href=${p.product_url} target="_blank" rel="noreferrer">${t("cigar.link")}</a>` : nothing}
            </div>
            ${this.renderRested(p.id)}
            ${this.index.readOnly
              ? nothing
              : html`<div class="actions small">
                  <button class="link" @click=${() => navigate(this, { view: "purchase-edit", id: p.id })}>${t("common.edit")}</button>
                  <button class="link danger" ?disabled=${this._busy} @click=${() => this.deletePurchase(p.id, p.quantity)}>
                    ${t("cigar.deletePurchase")}
                  </button>
                </div>`}
          </div>`;
        })}
      </div>
      ${!purchases.length && !this.index.reviewsOf(cigar.id).length && !this.index.readOnly
        ? html`<div class="actions">
            <button class="danger" @click=${this.deleteCigar}>${t("cigar.deleteCigar")}</button>
          </div>`
        : nothing}
    `;
  }

  private renderHolding(h: Holding) {
    const humidor = this.index.humidors.get(h.humidor_id);
    const purchase = this.index.purchases.get(h.purchase_id)!;
    const open = this._open?.holdingId === h.id ? this._open.action : null;
    return html`<div class="holding">
      <div class="row">
        <div class="grow">
          <div>${humidor?.name ?? "?"}${h.shelf ? html` · ${spotText(h.shelf, h.compartment)}` : nothing}</div>
          ${h.boxed ? html`<div class="muted">${boxText(h, purchase)}</div>` : nothing}
          <div class="muted">${agingBadge(agingState(purchase))} ${agingText(this.hass, purchase)}</div>
        </div>
        <span class="count">${h.quantity}</span>
      </div>
      <div class="row wrap buttons">
        <button class="primary" ?disabled=${this._busy} @click=${() => this.toggle(h, "start")}>${t("cigar.startSmoke")}</button>
        <button ?disabled=${this._busy} @click=${() => navigate(this, { view: "review-form", holdingId: h.id })}>
          ${t("cigar.smokeAndReview")}
        </button>
        <button class="smoke-one" ?disabled=${this._busy} @click=${() => this.smoke(h)}>
          ${this._confirmSmoke === h.id ? t("cigar.confirm") : t("cigar.smokeOne")}
        </button>
        ${this.index.readOnly
          ? nothing
          : html`<button ?disabled=${this._busy} @click=${() => this.toggle(h, "move")}>${t("cigar.move")}</button>
              <button ?disabled=${this._busy} @click=${() => this.toggle(h, "give")}>${t("cigar.giveAway")}</button>
              <button ?disabled=${this._busy} @click=${() => this.toggle(h, "count")}>${t("cigar.fixCount")}</button>
              ${purchase.packaging === "box"
                ? html`<button ?disabled=${this._busy} @click=${() => this.setBoxed(h, !h.boxed)}>
                    ${h.boxed ? t("cigar.outOfBox") : t("cigar.intoBox")}
                  </button>`
                : nothing}`}
      </div>
      ${open === "start" ? this.renderStart(h) : nothing}
      ${open === "move" ? this.renderMove(h) : nothing}
      ${open === "give" ? this.renderGive(h) : nothing}
      ${open === "count" ? this.renderCount(h) : nothing}
    </div>`;
  }

  /** The sticks in this spot go in their box, or out of it; nothing moves. */
  private setBoxed(h: Holding, boxed: boolean) {
    this.run(() => api.move(this.hass, h.id, h.humidor_id, h.shelf, h.compartment ?? null, h.quantity, boxed));
  }

  private smoke(h: Holding) {
    window.clearTimeout(this._confirmTimer);
    if (this._confirmSmoke !== h.id) {
      this._confirmSmoke = h.id;
      this._confirmTimer = window.setTimeout(() => (this._confirmSmoke = null), 4000);
      return;
    }
    this._confirmSmoke = null;
    this.run(async () => {
      await api.takeOut(this.hass, h.id, 1, "smoked");
      this._smoked = { purchaseId: h.purchase_id, humidorId: h.humidor_id };
    });
  }

  /** Published and household scores as badges; earlier published ratings under them (SPEC §9m). */
  private renderScores(cigar: Cigar) {
    const reviews = this.index.reviewsOf(cigar.id);
    const average = this.index.averageScore(reviews);
    const smokes = reviews.filter((r) => r.score != null && r.cigar_id).length;
    const earlier = earlierText(cigar);
    const history = [...(cigar.published_ratings ?? [])]
      .map((r, i) => ({ r, i }))
      .sort((a, b) => (b.r.year ?? 0) - (a.r.year ?? 0) || b.i - a.i);
    return html`${largeBadges(this.index.settings, cigar, average, smokes)}
      ${earlier
        ? html`<button class="link earlier" aria-expanded=${this._ratings ? "true" : "false"} @click=${() => (this._ratings = !this._ratings)}>
            ${earlier}
          </button>`
        : nothing}
      ${earlier && this._ratings
        ? html`<table class="ratings">
            <caption class="muted">${t("common.publishedHistory")}</caption>
            <tbody>
              ${history.map(
                ({ r }) => html`<tr><td>${r.score == null ? "" : numberText(r.score)}</td><td>${r.source}</td><td>${r.year ?? ""}</td></tr>`,
              )}
            </tbody>
          </table>`
        : nothing}`;
  }

  private renderReviews(cigarId: string) {
    const reviews = this.index.reviewsOf(cigarId);
    const average = this.index.averageScore(reviews);
    const settings = this.index.settings;
    return html`<div class="card">
      <div class="row title-row">
        <h3 class="grow">
          ${t("cigar.reviews")}${average != null ? html` <span class="muted normal">· ${t("cigar.averageScore", { score: scoreText(settings, average) })}</span>` : nothing}
        </h3>
        ${reviews.length ? html`<button class="link" @click=${() => navigate(this, { view: "share", cigarId })}>${t("cigar.share")}</button>` : nothing}
        ${reviews.length >= 2 ? html`<button class="link" @click=${() => navigate(this, { view: "compare", cigarId })}>${t("compare.open")}</button>` : nothing}
        <button class="link" @click=${() => navigate(this, { view: "review-form", cigarId })}>${t("cigar.logOne")}</button>
      </div>
      ${reviews.length
        ? reviews.map(
            (r) => html`<div class="review" @click=${() => navigate(this, { view: "review", id: r.id })}>
              <div class="grow">
                <div>${r.favorite ? html`<span class="star">★</span> ` : nothing}${dateText(this.hass, r.started_at.slice(0, 10))}${r.place_id
                  ? html` · ${this.index.places.get(r.place_id)?.name ?? ""}`
                  : nothing}${r.smoked_by ? html` · <vitola-user-name .hass=${this.hass} .userId=${r.smoked_by}></vitola-user-name>` : nothing}</div>
                ${r.summary ? html`<div class="muted clip">${r.summary}</div>` : nothing}
              </div>
              ${r.score != null ? html`<span class="score">${scoreText(settings, r.score)}</span>` : nothing}
            </div>`,
          )
        : html`<p class="muted">${t("cigar.notSmokedYet")}</p>`}
    </div>`;
  }

  /** Where a move should default to: another shelf or compartment here, else another humidor. */
  private moveTarget(h: Holding): { humidorId: string; shelf: string; compartment: string } {
    const here = this.index.humidors.get(h.humidor_id);
    const spots = (here?.shelves ?? []).flatMap((shelf) => [
      { shelf, compartment: "" },
      ...compartmentsOf(here, shelf).map((compartment) => ({ shelf, compartment })),
    ]);
    const isHere = (s: { shelf: string; compartment: string }) =>
      s.shelf === (h.shelf ?? "") && s.compartment === (h.compartment ?? "");
    // Prefer another compartment on the same shelf, then any other spot here.
    const spot =
      spots.find((s) => s.shelf === h.shelf && !isHere(s)) ?? spots.find((s) => !isHere(s));
    if (spot) return { humidorId: h.humidor_id, ...spot };
    const otherHumidor = this.index.data.humidors.find((x) => !x.archived && x.id !== h.humidor_id);
    if (otherHumidor) return { humidorId: otherHumidor.id, shelf: "", compartment: "" };
    return { humidorId: h.humidor_id, shelf: "", compartment: "" };
  }

  private toggle(h: Holding, action: Action) {
    if (this._open?.holdingId === h.id && this._open.action === action) {
      this._open = null;
      return;
    }
    this._open = { holdingId: h.id, action };
    const target =
      action === "move"
        ? this.moveTarget(h)
        : { humidorId: h.humidor_id, shelf: h.shelf ?? "", compartment: h.compartment ?? "" };
    this._moveTo = { ...target, quantity: action === "give" ? 1 : h.quantity, boxed: null };
    this._giveTo = "";
    this._startPlace = this.index.defaultPlace(this.hass.user?.id)?.id ?? "";
    this._startFromLocation = false;
    if (action === "start" && this.index.settings.use_location) this.suggestStartPlace(h.id);
  }

  /** Where was I? The place from the user's location now, unless they picked one meanwhile. */
  private async suggestStartPlace(holdingId: string) {
    const before = this._startPlace;
    try {
      const found = await api.where(this.hass);
      const open = this._open?.holdingId === holdingId && this._open.action === "start";
      if (!open || this._startPlace !== before || !found.place_id || !this.index.places.has(found.place_id)) return;
      this._startPlace = found.place_id;
      this._startFromLocation = true;
    } catch {
      // Only a suggestion.
    }
  }

  /** A live smoke (SPEC §9d): where, then Start. The stick leaves stock now. */
  private renderStart(h: Holding) {
    const going = this.index.sessionsFor(this.hass.user?.id).find((s) => s.smoked_by === this.hass.user?.id);
    if (going) {
      return html`<div class="drawer row">
        <span class="grow">${t("cigar.smokeGoing", { name: cigarName(this.index.cigars.get(going.cigar_id)) })}</span>
        <button class="primary" @click=${() => navigate(this, { view: "smoke", id: going.id })}>${t("cigar.openIt")}</button>
      </div>`;
    }
    return html`<div class="drawer fields">
      <label class="field">
        ${t("cigar.where")}
        <select
          @change=${(e: Event) => {
            this._startPlace = (e.target as HTMLSelectElement).value;
            this._startFromLocation = false;
          }}
        >
          <option value="" ?selected=${!this._startPlace}>${t("common.notSet")}</option>
          ${this.index.data.places.map((p) => html`<option value=${p.id} ?selected=${p.id === this._startPlace}>${p.name}</option>`)}
        </select>
        ${this._startFromLocation ? html`<span class="muted">${t("where.fromLocation")}</span>` : nothing}
      </label>
      <p class="muted wide">${t("cigar.startHint")}</p>
      <div class="actions wide">
        <button
          class="primary"
          ?disabled=${this._busy}
          @click=${() =>
            this.run(async () => {
              const session = await api.smokeStart(this.hass, { holding_id: h.id, place_id: this._startPlace || null });
              navigate(this, { view: "smoke", id: session.id });
            })}
        >
          ${t("cigar.start")}
        </button>
      </div>
    </div>`;
  }

  private renderMove(h: Holding) {
    const target = this.index.humidors.get(this._moveTo.humidorId);
    const canBox = this.index.purchases.get(h.purchase_id)?.packaging === "box";
    const boxed = canBox && (this._moveTo.boxed ?? (!!h.boxed && this._moveTo.quantity === h.quantity));
    // Nothing to do when it already sits there; the box buttons are for that.
    const here =
      this._moveTo.humidorId === h.humidor_id &&
      this._moveTo.shelf === (h.shelf ?? "") &&
      this._moveTo.compartment === (h.compartment ?? "");
    return html`<div class="drawer fields">
      <label class="field">
        ${t("cigar.toHumidor")}
        <select @change=${(e: Event) => (this._moveTo = { ...this._moveTo, humidorId: (e.target as HTMLSelectElement).value, shelf: "", compartment: "" })}>
          ${this.index
            .shownHumidors()
            .map((x) => html`<option value=${x.id} ?selected=${x.id === this._moveTo.humidorId}>${x.name}</option>`)}
        </select>
      </label>
      ${spotSelect(target, this._moveTo, (spot) => (this._moveTo = { ...this._moveTo, ...spot }))}
      ${this.quantityField(h.quantity)}
      ${canBox
        ? html`<label class="check wide">
            <input
              type="checkbox"
              .checked=${boxed}
              @change=${(e: Event) => (this._moveTo = { ...this._moveTo, boxed: (e.target as HTMLInputElement).checked })}
            />
            ${t("cigar.keepInBox")}
          </label>`
        : nothing}
      <div class="actions wide">
        <button
          class="primary"
          ?disabled=${this._busy || here}
          @click=${() =>
            this.run(() =>
              api.move(
                this.hass,
                h.id,
                this._moveTo.humidorId,
                this._moveTo.shelf || null,
                (this._moveTo.shelf && this._moveTo.compartment) || null,
                this._moveTo.quantity,
                boxed,
              ),
            )}
        >
          ${t("cigar.moveCount", { count: this._moveTo.quantity })}
        </button>
      </div>
    </div>`;
  }

  private renderGive(h: Holding) {
    return html`<div class="drawer fields">
      ${this.quantityField(h.quantity)}
      <label class="field">
        ${t("cigar.giveTo")}
        <input
          placeholder=${t("cigar.giveToPlaceholder")}
          .value=${this._giveTo}
          @input=${(e: InputEvent) => (this._giveTo = (e.target as HTMLInputElement).value)}
        />
      </label>
      <div class="actions wide">
        <button
          class="primary"
          ?disabled=${this._busy}
          @click=${() => this.run(() => api.takeOut(this.hass, h.id, this._moveTo.quantity, "given_away", this._giveTo.trim()))}
        >
          ${t("cigar.giveAwayCount", { count: this._moveTo.quantity })}
        </button>
      </div>
    </div>`;
  }

  private renderCount(h: Holding) {
    return html`<div class="drawer fields">
      <label class="field">
        ${t("cigar.actualCount")}
        <input
          type="number"
          inputmode="numeric"
          min="0"
          .value=${String(this._moveTo.quantity)}
          @input=${(e: InputEvent) => (this._moveTo = { ...this._moveTo, quantity: parseInt((e.target as HTMLInputElement).value, 10) || 0 })}
        />
      </label>
      <p class="muted wide">${t("cigar.countHint")}</p>
      <div class="actions wide">
        <button class="primary" ?disabled=${this._busy} @click=${() => this.run(() => api.adjust(this.hass, h.id, this._moveTo.quantity))}>
          ${t("cigar.setTo", { count: this._moveTo.quantity })}
        </button>
      </div>
    </div>`;
  }

  private quantityField(max: number) {
    return html`<label class="field">
      ${t("cigar.howMany", { max })}
      <input
        type="number"
        inputmode="numeric"
        min="1"
        max=${max}
        .value=${String(this._moveTo.quantity)}
        @input=${(e: InputEvent) => (this._moveTo = { ...this._moveTo, quantity: parseInt((e.target as HTMLInputElement).value, 10) || 1 })}
      />
    </label>`;
  }

  private deletePurchase(id: string, quantity: number) {
    if (!confirm(t("cigar.confirmDeletePurchase", { count: quantity }))) return;
    this.run(() => api.remove(this.hass, "purchase", id));
  }

  private deleteCigar = () => {
    if (!confirm(t("cigar.confirmDeleteCigar"))) return;
    this.run(async () => {
      await api.remove(this.hass, "cigar", this.cigarId);
      back(this);
    });
  };

  static styles = [
    shared,
    badgeStyles,
    css`
      .check {
        display: flex;
        align-items: center;
        gap: 8px;
        min-height: 44px;
        cursor: pointer;
      }
      .check input {
        width: 20px;
        height: 20px;
        min-height: 0;
        margin: 0;
        flex: none;
      }
      .earlier {
        display: block;
        margin: -8px 0 12px;
        text-align: left;
        font-size: 13px;
      }
      .ratings {
        margin: 0 0 16px;
        border-collapse: collapse;
        font-size: 14px;
      }
      .ratings caption {
        text-align: left;
        font-size: 12px;
        padding-bottom: 4px;
      }
      .ratings td {
        padding: 2px 16px 2px 0;
      }
      dl {
        display: grid;
        grid-template-columns: max-content 1fr;
        gap: 4px 16px;
        margin: 12px 0 0;
      }
      dt {
        color: var(--secondary-text-color);
      }
      dd {
        margin: 0;
      }
      .notes {
        white-space: pre-wrap;
      }
      .band {
        width: 64px;
        height: 64px;
        flex: none;
      }
      .wish {
        display: block;
        margin-top: 12px;
      }
      h3 {
        margin-top: 0;
      }
      .holding,
      .purchase,
      .review {
        padding: 10px 0;
        border-bottom: 1px solid var(--divider-color);
      }
      .holding:last-child,
      .purchase:last-child,
      .review:last-child {
        border-bottom: none;
      }
      .review {
        display: flex;
        align-items: center;
        gap: 8px;
        cursor: pointer;
      }
      .clip {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .normal {
        text-transform: none;
        letter-spacing: 0;
        font-weight: 400;
      }
      .smoked {
        background: var(--secondary-background-color);
      }
      .count {
        font-size: 22px;
      }
      .buttons {
        margin-top: 8px;
      }
      /* "Smoke one" and "Confirm" keep one width, so the second tap lands. */
      .buttons .smoke-one {
        min-width: 112px;
      }
      .drawer {
        margin-top: 12px;
        padding: 12px;
        border-radius: 8px;
        background: var(--secondary-background-color);
      }
      .drawer .actions {
        margin-top: 0;
      }
      .actions.small {
        margin-top: 4px;
        justify-content: flex-start;
      }
    `,
  ];
}
/** "5 given away (to Sam)" or "3 given away (to Anna, Sam)". */
function givenText(p: Purchase): string {
  const names = [...new Set((p.given_away ?? []).map((g) => g.to).filter(Boolean))];
  const count = p.given_away_count;
  return names.length ? t("cigar.givenAwayTo", { count, names: names.join(", ") }) : t("cigar.givenAway", { count });
}

/** "order A-1, with 2 other cigars". */
function orderText(index: Index, p: Purchase): string {
  const others = index.data.purchases.filter((o) => o.order_id === p.order_id && o.id !== p.id).length;
  const order = p.order_number ? t("cigar.orderNumber", { number: p.order_number }) : t("cigar.oneOrder");
  return others ? t("cigar.orderWithOthers", { order, count: others }) : order;
}

define("vitola-cigar-view", VitolaCigarView);
