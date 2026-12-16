// Screen 8: the wishlist. Cigars the household wants to try or buy again (SPEC §9e).
// One tap on "Buy" opens Add purchase with the cigar and link filled in; saving it
// ticks the entry off into "Bought", where it can be put back or deleted.

import { define } from "./define";
import { LitElement, html, css, nothing } from "lit";
import { cigarPhotoId, type Hass, type Index } from "./api";
import { cigarName, dateText, errorText, label, scoreText, sizeText } from "./format";
import { navigate } from "./nav";
import "./photos";
import { segmented } from "./segmented";
import { shared } from "./styles";
import { PRIORITIES, wishlistApi, wishlistOf, type Priority, type WishlistEntry } from "./wishlist-api";

type Sort = "priority" | "newest" | "brand";
const RANK: Record<Priority, number> = { high: 0, normal: 1, low: 2 };

interface Draft {
  note: string;
  priority: Priority;
  product_url: string;
  quantity: string;
}

/** A person's name for an HA user id, from the person entities; "you" for the viewer. */
export function userName(hass: Hass, userId: string | null): string {
  if (!userId) return "";
  if (hass.user?.id === userId) return "you";
  const person = Object.values(hass.states).find(
    (s) => s.entity_id.startsWith("person.") && s.attributes.user_id === userId,
  );
  return person?.attributes.friendly_name ?? "";
}

export class VitolaWishlistView extends LitElement {
  static properties = {
    hass: { attribute: false },
    index: { attribute: false },
    _sort: { state: true },
    _editing: { state: true },
    _draft: { state: true },
    _busy: { state: true },
    _error: { state: true },
  };
  hass!: Hass;
  index!: Index;
  _sort: Sort = "priority";
  _editing: string | null = null;
  _draft: Draft = { note: "", priority: "normal", product_url: "", quantity: "" };
  _busy = false;
  _error = "";

  private async run(fn: () => Promise<unknown>) {
    this._busy = true;
    this._error = "";
    try {
      await fn();
      this._editing = null;
    } catch (err) {
      this._error = errorText(err);
    } finally {
      this._busy = false;
    }
  }

  private sorted(entries: WishlistEntry[]): WishlistEntry[] {
    const newest = (a: WishlistEntry, b: WishlistEntry) => b.created_at.localeCompare(a.created_at);
    const name = (e: WishlistEntry) => cigarName(this.index.cigars.get(e.cigar_id));
    const out = [...entries];
    if (this._sort === "priority") out.sort((a, b) => RANK[a.priority] - RANK[b.priority] || newest(a, b));
    else if (this._sort === "brand") out.sort((a, b) => name(a).localeCompare(name(b)));
    else out.sort(newest);
    return out;
  }

  render() {
    const all = wishlistOf(this.index).filter((e) => this.index.cigars.has(e.cigar_id));
    const active = this.sorted(all.filter((e) => !e.bought_on));
    const bought = all.filter((e) => e.bought_on).sort((a, b) => (b.bought_on ?? "").localeCompare(a.bought_on ?? ""));
    return html`
      ${this._error ? html`<div class="error-box">${this._error}</div>` : nothing}
      ${active.length
        ? html`<div class="row bar">
              <span class="muted grow">${active.length} ${active.length === 1 ? "cigar" : "cigars"}</span>
              <label class="muted sort">
                Sort
                <select @change=${(e: Event) => (this._sort = (e.target as HTMLSelectElement).value as Sort)}>
                  <option value="priority" ?selected=${this._sort === "priority"}>Priority</option>
                  <option value="newest" ?selected=${this._sort === "newest"}>Date added</option>
                  <option value="brand" ?selected=${this._sort === "brand"}>Brand</option>
                </select>
              </label>
            </div>
            ${active.map((e) => this.renderEntry(e))}`
        : html`<div class="card empty">
            <h2>Nothing on the wishlist</h2>
            <p class="muted">
              Keep cigars you want to try or buy again here. Add one from its page, from a review you'd buy again, or
              here. Buying it ticks it off.
            </p>
            <button class="primary" @click=${() => navigate(this, { view: "wishlist-add" })}>Add a cigar</button>
          </div>`}
      ${bought.length
        ? html`<details class="card bought">
            <summary><h3>Bought (${bought.length})</h3></summary>
            ${bought.map((e) => this.renderBought(e))}
          </details>`
        : nothing}
    `;
  }

  private renderEntry(e: WishlistEntry) {
    const cigar = this.index.cigars.get(e.cigar_id)!;
    const photo = cigarPhotoId(cigar);
    const stock = this.index.stock(cigar.id);
    const mine = this.index.reviewsOf(cigar.id).filter((r) => r.smoked_by === this.hass.user?.id);
    const average = this.index.averageScore(mine);
    const who = userName(this.hass, e.created_by);
    const size = sizeText(this.hass, cigar);
    const editing = this._editing === e.id;
    return html`<div class="card entry">
      <div class="row top">
        ${photo
          ? html`<vitola-photo class="thumb" .hass=${this.hass} .photoId=${photo}></vitola-photo>`
          : html`<div class="thumb blank" aria-hidden="true"></div>`}
        <div class="grow">
          <a href="#" class="name plain" @click=${(ev: Event) => (ev.preventDefault(), navigate(this, { view: "cigar", id: cigar.id }))}>
            ${cigarName(cigar)}
          </a>
          ${size || cigar.shape ? html`<div class="muted">${[label(cigar.shape), size].filter(Boolean).join(" · ")}</div>` : nothing}
          <div class="row wrap chips">
            ${e.priority !== "normal" ? html`<span class="chip prio-${e.priority}">${label(e.priority)} priority</span>` : nothing}
            <span class="chip">${stock ? `${stock} in stock` : "none in stock"}</span>
            ${average != null ? html`<span class="chip">your average ${scoreText(this.index.settings, average)}</span>` : nothing}
            ${e.quantity ? html`<span class="chip">want ${e.quantity}</span>` : nothing}
          </div>
        </div>
      </div>
      ${e.note ? html`<p class="note">${e.note}</p>` : nothing}
      <div class="muted small">
        Added ${dateText(this.hass, e.created_at.slice(0, 10))}${who ? ` by ${who}` : ""}${e.product_url
          ? html` · <a href=${e.product_url} target="_blank" rel="noreferrer">link</a>`
          : nothing}
      </div>
      <div class="row buttons">
        <button class="primary" @click=${() => navigate(this, { view: "purchase", wishlistId: e.id })}>Buy</button>
        <button ?disabled=${this._busy} @click=${() => this.edit(e)}>${editing ? "Close" : "Edit"}</button>
      </div>
      ${editing ? this.renderEdit(e) : nothing}
    </div>`;
  }

  private edit(e: WishlistEntry) {
    if (this._editing === e.id) {
      this._editing = null;
      return;
    }
    this._editing = e.id;
    this._draft = {
      note: e.note,
      priority: e.priority,
      product_url: e.product_url ?? "",
      quantity: e.quantity ? String(e.quantity) : "",
    };
  }

  private renderEdit(e: WishlistEntry) {
    const d = this._draft;
    const set = (change: Partial<Draft>) => (this._draft = { ...d, ...change });
    return html`<div class="drawer fields">
      <label class="field wide">
        Note
        <textarea
          placeholder="Why, or who recommended it"
          .value=${d.note}
          @input=${(ev: InputEvent) => set({ note: (ev.target as HTMLTextAreaElement).value })}
        ></textarea>
      </label>
      <div class="field wide">
        Priority
        ${segmented(PRIORITIES, d.priority, (p) => set({ priority: p ?? "normal" }), { clearable: false })}
      </div>
      <label class="field wide">
        Product link
        <input type="url" inputmode="url" placeholder="https://…" .value=${d.product_url} @input=${(ev: InputEvent) => set({ product_url: (ev.target as HTMLInputElement).value })} />
      </label>
      <label class="field">
        How many you'd like
        <input type="number" inputmode="numeric" min="1" .value=${d.quantity} @input=${(ev: InputEvent) => set({ quantity: (ev.target as HTMLInputElement).value })} />
      </label>
      <div class="actions wide">
        <button class="danger" ?disabled=${this._busy} @click=${() => this.run(() => wishlistApi.remove(this.hass, e.id))}>
          Remove from wishlist
        </button>
        <button
          class="primary"
          ?disabled=${this._busy}
          @click=${() =>
            this.run(() =>
              wishlistApi.update(this.hass, e.id, {
                note: d.note,
                priority: d.priority,
                product_url: d.product_url.trim() || null,
                quantity: parseInt(d.quantity, 10) || null,
              }),
            )}
        >
          Save
        </button>
      </div>
    </div>`;
  }

  private renderBought(e: WishlistEntry) {
    const cigar = this.index.cigars.get(e.cigar_id)!;
    return html`<div class="bought-row">
      <div class="grow">
        <a href="#" class="plain" @click=${(ev: Event) => (ev.preventDefault(), navigate(this, { view: "cigar", id: cigar.id }))}>${cigarName(cigar)}</a>
        <div class="muted small">Bought ${dateText(this.hass, e.bought_on)}${e.note ? ` · ${e.note}` : ""}</div>
      </div>
      <button class="link" ?disabled=${this._busy} @click=${() => this.run(() => wishlistApi.restore(this.hass, e.id))}>Put back</button>
      <button
        class="link danger"
        ?disabled=${this._busy}
        @click=${() => confirm(`Delete ${cigarName(cigar)} from the wishlist?`) && this.run(() => wishlistApi.remove(this.hass, e.id))}
      >
        Delete
      </button>
    </div>`;
  }

  static styles = [
    shared,
    css`
      .bar {
        margin: 0 2px 10px;
      }
      .sort {
        display: flex;
        align-items: center;
        gap: 6px;
      }
      .sort select {
        width: auto;
        padding: 6px 8px;
      }
      .entry {
        padding: 12px;
      }
      .top {
        align-items: flex-start;
      }
      .thumb {
        width: 56px;
        height: 56px;
        flex: none;
        border-radius: 8px;
      }
      .thumb.blank {
        background: var(--secondary-background-color);
      }
      .name {
        font-weight: 500;
        display: block;
      }
      a.plain {
        color: var(--primary-text-color);
        text-decoration: none;
      }
      .chips {
        gap: 4px;
        margin-top: 4px;
      }
      .prio-high {
        background: var(--primary-color);
        color: var(--text-primary-color, #fff);
      }
      .note {
        white-space: pre-wrap;
        margin: 10px 0 4px;
      }
      .small {
        font-size: 13px;
      }
      .buttons {
        margin-top: 10px;
      }
      .buttons .primary {
        flex: 1;
        min-height: 44px;
      }
      .buttons button {
        min-height: 44px;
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
      .bought summary {
        cursor: pointer;
        list-style: none;
      }
      .bought summary h3 {
        display: inline;
        margin: 0;
      }
      .bought-row {
        display: flex;
        align-items: center;
        gap: 4px;
        padding: 10px 0;
        border-bottom: 1px solid var(--divider-color);
      }
      .bought-row:last-child {
        border-bottom: none;
      }
      .empty {
        text-align: center;
      }
    `,
  ];
}
define("vitola-wishlist-view", VitolaWishlistView);
