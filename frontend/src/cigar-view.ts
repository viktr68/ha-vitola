// Screen 2: one cigar — specs, where its sticks are (with actions), reviews, purchases.

import { define } from "./define";
import { LitElement, html, css, nothing, type PropertyValues } from "lit";
import { api, type Hass, type Holding, type Index, type Purchase } from "./api";
import { climateApi, shortDate, startsLate, valueText, type PurchaseClimate } from "./climate-api";
import { agingBadge, agingState, agingText, bestState, goalText } from "./aging";
import { cigarName, dateText, errorText, label, money, scoreText, sizeText } from "./format";
import { goneCard } from "./gone";
import { back, navigate } from "./nav";
import { compartmentsOf, spotSelect, spotText } from "./spot";
import "./cigar-people";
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
  };
  hass!: Hass;
  index!: Index;
  cigarId!: string;
  _open: { holdingId: string; action: Action } | null = null;
  _error = "";
  _busy = false;
  _moveTo = { humidorId: "", shelf: "", compartment: "", quantity: 1 };
  _giveTo = "";
  /** Holding whose "Smoke one" was tapped once; a second tap confirms. */
  _confirmSmoke: string | null = null;
  /** The stick just taken out with "Smoke one", so it can still get a review. */
  _smoked: { purchaseId: string; humidorId: string } | null = null;
  /** Where a live smoke started here will be. */
  _startPlace = "";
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
      this.index.data.humidors.map((h) => [h.id, h.humidity_entity, h.temperature_entity]),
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
        return html`<div class="muted rested">
          Rested in ${humidor?.name ?? "a humidor"} at ${values.map((v) => valueText(v!.average, v!.unit)).join(" and ")} on
          average${startsLate(from, r.since, 24) ? ` since ${shortDate(this.hass, from)}, when its history starts` : ""}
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
    if (!cigar) return goneCard(this, "This cigar was deleted", "It is no longer in Vitola, so this link points nowhere now.");
    const holdings = this.index.holdingsOf(cigar.id);
    const stock = holdings.reduce((n, h) => n + h.quantity, 0);
    const inStock = new Set(holdings.map((h) => h.purchase_id));
    const state = bestState([...inStock].map((id) => agingState(this.index.purchases.get(id)!)));
    const purchases = this.index.data.purchases
      .filter((p) => p.cigar_id === cigar.id)
      .sort((a, b) => (b.received_on ?? b.created_at).localeCompare(a.received_on ?? a.created_at));
    const specs: [string, string][] = (
      [
        ["Shape", [label(cigar.shape), cigar.box_pressed ? "box-pressed" : ""].filter(Boolean).join(", ")],
        ["Cap", label(cigar.cap)],
        ["Size", sizeText(this.hass, cigar)],
        ["Wrapper", cigar.wrapper],
        ["Binder", cigar.binder],
        ["Filler", cigar.filler.join(", ")],
        ["Origin", cigar.country_of_origin],
        ["Strength", label(cigar.strength)],
      ] as [string, string][]
    ).filter(([, v]) => v);

    return html`
      <div class="card">
        <div class="row">
          ${cigar.band_photo_id
            ? html`<vitola-photo class="band" .hass=${this.hass} .photoId=${cigar.band_photo_id}></vitola-photo>`
            : nothing}
          <div class="grow">
            <h2>${cigarName(cigar)}</h2>
            <span class="muted">${stock} in stock${cigar.low_stock_threshold != null && stock <= cigar.low_stock_threshold
              ? html` · <span class="bad">low</span>`
              : nothing}</span>
            ${agingBadge(state)}
          </div>
          <button class="link" @click=${() => navigate(this, { view: "cigar-form", id: cigar.id })}>Edit</button>
        </div>
        ${specs.length
          ? html`<dl>${specs.map(([k, v]) => html`<dt>${k}</dt><dd>${v}</dd>`)}</dl>`
          : nothing}
        ${cigar.notes ? html`<p class="notes">${cigar.notes}</p>` : nothing}
        ${cigar.photo_ids.length
          ? html`<vitola-photos class="gallery" .hass=${this.hass} .photoIds=${cigar.photo_ids}></vitola-photos>`
          : nothing}
        <vitola-wishlist-toggle class="wish" .hass=${this.hass} .index=${this.index} .cigarId=${cigar.id}></vitola-wishlist-toggle>
      </div>

      ${this._error ? html`<div class="error-box">${this._error}</div>` : nothing}
      ${this._smoked
        ? html`<div class="card row smoked">
            <span class="grow">One taken out of stock.</span>
            <button class="primary" @click=${() => navigate(this, { view: "review-form", purchaseId: this._smoked!.purchaseId, humidorId: this._smoked!.humidorId })}>
              Review it
            </button>
          </div>`
        : nothing}

      <div class="card">
        <div class="row">
          <h3 class="grow">Where it is</h3>
          <button class="link" @click=${() => navigate(this, { view: "purchase", cigarId: cigar.id })}>Add more</button>
        </div>
        ${holdings.length ? holdings.map((h) => this.renderHolding(h)) : html`<p class="muted">None left.</p>`}
      </div>

      ${this.renderReviews(cigar.id)}
      <vitola-cigar-people .hass=${this.hass} .index=${this.index} .cigarId=${cigar.id}></vitola-cigar-people>

      <div class="card">
        <h3>Purchases</h3>
        ${purchases.map((p) => {
          const store = p.store_id ? this.index.stores.get(p.store_id) : undefined;
          const each = p.price_total != null ? p.price_total / p.quantity : null;
          return html`<div class="purchase">
            <div class="row">
              <span class="grow">
                ${p.quantity} × ${label(p.packaging)}${store ? html` · ${store.name}` : nothing}
                ${inStock.has(p.id) ? agingBadge(agingState(p)) : nothing}
              </span>
              <span>${money(this.hass, p.price_total, p.currency)}</span>
            </div>
            <div class="muted">
              ${dateText(this.hass, p.received_on ?? p.ordered_on ?? p.created_at.slice(0, 10))}
              ${each != null ? html` · ${money(this.hass, each, p.currency)} each` : nothing}
              ${p.smoked_count ? html` · ${p.smoked_count} smoked` : nothing}
              ${p.given_away_count ? html` · ${givenText(p)}` : nothing}
              ${p.written_off_count ? html` · ${p.written_off_count} written off` : nothing}
              ${p.order_id ? html` · ${orderText(this.index, p)}` : nothing}
              ${p.box_code ? html` · box ${p.box_code}` : nothing}
              ${p.aging_goal ? html` · rest goal ${goalText(p.aging_goal, p.aging_goal_unit)}` : nothing}
              ${p.product_url ? html` · <a href=${p.product_url} target="_blank" rel="noreferrer">link</a>` : nothing}
            </div>
            ${this.renderRested(p.id)}
            <div class="actions small">
              <button class="link" @click=${() => navigate(this, { view: "purchase-edit", id: p.id })}>Edit</button>
              <button class="link danger" ?disabled=${this._busy} @click=${() => this.deletePurchase(p.id, p.quantity)}>
                Delete purchase
              </button>
            </div>
          </div>`;
        })}
      </div>
      ${!purchases.length && !this.index.reviewsOf(cigar.id).length
        ? html`<div class="actions">
            <button class="danger" @click=${this.deleteCigar}>Delete cigar</button>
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
          <div class="muted">${agingBadge(agingState(purchase))} ${agingText(this.hass, purchase)}</div>
        </div>
        <span class="count">${h.quantity}</span>
      </div>
      <div class="row wrap buttons">
        <button class="primary" ?disabled=${this._busy} @click=${() => this.toggle(h, "start")}>Start smoke</button>
        <button ?disabled=${this._busy} @click=${() => navigate(this, { view: "review-form", holdingId: h.id })}>
          Smoke and review
        </button>
        <button class="smoke-one" ?disabled=${this._busy} @click=${() => this.smoke(h)}>
          ${this._confirmSmoke === h.id ? "Confirm" : "Smoke one"}
        </button>
        <button ?disabled=${this._busy} @click=${() => this.toggle(h, "move")}>Move</button>
        <button ?disabled=${this._busy} @click=${() => this.toggle(h, "give")}>Give away</button>
        <button ?disabled=${this._busy} @click=${() => this.toggle(h, "count")}>Fix count</button>
      </div>
      ${open === "start" ? this.renderStart(h) : nothing}
      ${open === "move" ? this.renderMove(h) : nothing}
      ${open === "give" ? this.renderGive(h) : nothing}
      ${open === "count" ? this.renderCount(h) : nothing}
    </div>`;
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

  private renderReviews(cigarId: string) {
    const reviews = this.index.reviewsOf(cigarId);
    const average = this.index.averageScore(reviews);
    const settings = this.index.settings;
    return html`<div class="card">
      <div class="row">
        <h3 class="grow">
          Reviews${average != null ? html` <span class="muted normal">· average ${scoreText(settings, average)}</span>` : nothing}
        </h3>
        ${reviews.length ? html`<button class="link" @click=${() => navigate(this, { view: "share", cigarId })}>Share</button>` : nothing}
        <button class="link" @click=${() => navigate(this, { view: "review-form", cigarId })}>Log one</button>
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
        : html`<p class="muted">Not smoked yet. "Smoke and review" logs one and takes the stick out of stock.</p>`}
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
    this._moveTo = { ...target, quantity: action === "give" ? 1 : h.quantity };
    this._giveTo = "";
    this._startPlace = this.index.defaultPlace(this.hass.user?.id)?.id ?? "";
  }

  /** A live smoke (SPEC §9d): where, then Start. The stick leaves stock now. */
  private renderStart(h: Holding) {
    const going = this.index.sessionsFor(this.hass.user?.id).find((s) => s.smoked_by === this.hass.user?.id);
    if (going) {
      return html`<div class="drawer row">
        <span class="grow">You have a smoke going: ${cigarName(this.index.cigars.get(going.cigar_id))}.</span>
        <button class="primary" @click=${() => navigate(this, { view: "smoke", id: going.id })}>Open it</button>
      </div>`;
    }
    return html`<div class="drawer fields">
      <label class="field">
        Where
        <select @change=${(e: Event) => (this._startPlace = (e.target as HTMLSelectElement).value)}>
          <option value="" ?selected=${!this._startPlace}>Not set</option>
          ${this.index.data.places.map((p) => html`<option value=${p.id} ?selected=${p.id === this._startPlace}>${p.name}</option>`)}
        </select>
      </label>
      <p class="muted wide">The timer starts now and one stick comes out of stock. Cancel puts it back.</p>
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
          Start
        </button>
      </div>
    </div>`;
  }

  private renderMove(h: Holding) {
    const target = this.index.humidors.get(this._moveTo.humidorId);
    return html`<div class="drawer fields">
      <label class="field">
        To humidor
        <select @change=${(e: Event) => (this._moveTo = { ...this._moveTo, humidorId: (e.target as HTMLSelectElement).value, shelf: "", compartment: "" })}>
          ${this.index.data.humidors
            .filter((x) => !x.archived)
            .map((x) => html`<option value=${x.id} ?selected=${x.id === this._moveTo.humidorId}>${x.name}</option>`)}
        </select>
      </label>
      ${spotSelect(target, this._moveTo, (spot) => (this._moveTo = { ...this._moveTo, ...spot }))}
      ${this.quantityField(h.quantity)}
      <div class="actions wide">
        <button
          class="primary"
          ?disabled=${this._busy}
          @click=${() =>
            this.run(() =>
              api.move(
                this.hass,
                h.id,
                this._moveTo.humidorId,
                this._moveTo.shelf || null,
                (this._moveTo.shelf && this._moveTo.compartment) || null,
                this._moveTo.quantity,
              ),
            )}
        >
          Move ${this._moveTo.quantity}
        </button>
      </div>
    </div>`;
  }

  private renderGive(h: Holding) {
    return html`<div class="drawer fields">
      ${this.quantityField(h.quantity)}
      <label class="field">
        To
        <input
          placeholder="Who got them (optional)"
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
          Give away ${this._moveTo.quantity}
        </button>
      </div>
    </div>`;
  }

  private renderCount(h: Holding) {
    return html`<div class="drawer fields">
      <label class="field">
        Actual count here
        <input
          type="number"
          inputmode="numeric"
          min="0"
          .value=${String(this._moveTo.quantity)}
          @input=${(e: InputEvent) => (this._moveTo = { ...this._moveTo, quantity: parseInt((e.target as HTMLInputElement).value, 10) || 0 })}
        />
      </label>
      <p class="muted wide">For a hand count. The purchase's total changes to match; nothing is marked smoked.</p>
      <div class="actions wide">
        <button class="primary" ?disabled=${this._busy} @click=${() => this.run(() => api.adjust(this.hass, h.id, this._moveTo.quantity))}>
          Set to ${this._moveTo.quantity}
        </button>
      </div>
    </div>`;
  }

  private quantityField(max: number) {
    return html`<label class="field">
      How many (of ${max})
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
    if (!confirm(`Delete this purchase? Its ${quantity} sticks and their counts are removed too.`)) return;
    this.run(() => api.remove(this.hass, "purchase", id));
  }

  private deleteCigar = () => {
    if (!confirm("Delete this cigar?")) return;
    this.run(async () => {
      await api.remove(this.hass, "cigar", this.cigarId);
      back(this);
    });
  };

  static styles = [
    shared,
    css`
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
      .gallery,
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
  return `${p.given_away_count} given away${names.length ? ` (to ${names.join(", ")})` : ""}`;
}

/** "order A-1, with 2 other cigars". */
function orderText(index: Index, p: Purchase): string {
  const others = index.data.purchases.filter((o) => o.order_id === p.order_id && o.id !== p.id).length;
  const order = p.order_number ? `order ${p.order_number}` : "one order";
  return others ? `${order}, with ${others} other cigar${others === 1 ? "" : "s"}` : order;
}

define("vitola-cigar-view", VitolaCigarView);
