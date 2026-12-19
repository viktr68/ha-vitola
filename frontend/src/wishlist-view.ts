// Screen 8: the wishlist. Cigars the household wants to try or buy again (SPEC §9e).
// One tap on "Buy" opens Add purchase with the cigar and link filled in; saving it
// ticks the entry off into "Bought", where it can be put back or deleted.

import { define } from "./define";
import { LitElement, html, css, nothing } from "lit";
import { cigarPhotoId, type Hass, type Index } from "./api";
import { byPublished, cigarName, dateText, enumLabel, errorText, publishedText, scoreText, sizeText, t } from "./format";
import { navigate } from "./nav";
import "./photos";
import { segmented } from "./segmented";
import { shared } from "./styles";
import { PRIORITIES, wishlistApi, wishlistOf, type Priority, type WishlistEntry } from "./wishlist-api";

type Sort = "priority" | "newest" | "brand" | "rating";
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
  if (hass.user?.id === userId) return t("wishlist.you");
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
    else if (this._sort === "rating") {
      const cigar = (e: WishlistEntry) => this.index.cigars.get(e.cigar_id);
      out.sort((a, b) => byPublished(cigar(a), cigar(b)) || RANK[a.priority] - RANK[b.priority] || newest(a, b));
    }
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
              <span class="muted grow">${t("common.cigars", { count: active.length })}</span>
              <label class="muted sort">
                ${t("wishlist.sort")}
                <select @change=${(e: Event) => (this._sort = (e.target as HTMLSelectElement).value as Sort)}>
                  <option value="priority" ?selected=${this._sort === "priority"}>${t("wishlist.sortPriority")}</option>
                  <option value="newest" ?selected=${this._sort === "newest"}>${t("wishlist.sortNewest")}</option>
                  <option value="brand" ?selected=${this._sort === "brand"}>${t("wishlist.sortBrand")}</option>
                  <option value="rating" ?selected=${this._sort === "rating"}>${t("wishlist.sortRating")}</option>
                </select>
              </label>
            </div>
            ${active.map((e) => this.renderEntry(e))}`
        : html`<div class="card empty">
            <h2>${t("wishlist.emptyTitle")}</h2>
            <p class="muted">${t("wishlist.emptyText")}</p>
            ${this.index.readOnly
              ? nothing
              : html`<button class="primary" @click=${() => navigate(this, { view: "wishlist-add" })}>${t("wishlist.addCigar")}</button>`}
          </div>`}
      ${bought.length
        ? html`<details class="card bought">
            <summary><h3>${t("wishlist.boughtCount", { count: bought.length })}</h3></summary>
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
          ${size || cigar.shape ? html`<div class="muted">${[enumLabel("shape", cigar.shape), size].filter(Boolean).join(" · ")}</div>` : nothing}
          <div class="row wrap chips">
            ${e.priority !== "normal" ? html`<span class="chip prio-${e.priority}">${e.priority === "high" ? t("wishlist.priorityHigh") : t("wishlist.priorityLow")}</span>` : nothing}
            ${cigar.published_rating != null ? html`<span class="chip">${publishedText(cigar)}</span>` : nothing}
            <span class="chip">${stock ? t("wishlist.inStock", { count: stock }) : t("wishlist.noneInStock")}</span>
            ${average != null ? html`<span class="chip">${t("wishlist.yourAverage", { score: scoreText(this.index.settings, average) })}</span>` : nothing}
            ${e.quantity ? html`<span class="chip">${t("wishlist.want", { count: e.quantity })}</span>` : nothing}
          </div>
        </div>
      </div>
      ${e.note ? html`<p class="note">${e.note}</p>` : nothing}
      <div class="muted small">
        ${who
          ? t("wishlist.addedBy", { date: dateText(this.hass, e.created_at.slice(0, 10)), who })
          : t("wishlist.added", { date: dateText(this.hass, e.created_at.slice(0, 10)) })}${e.product_url
          ? html` · <a href=${e.product_url} target="_blank" rel="noreferrer">${t("wishlist.link")}</a>`
          : nothing}
      </div>
      ${this.index.readOnly
        ? nothing
        : html`<div class="row buttons">
            <button class="primary" @click=${() => navigate(this, { view: "purchase", wishlistId: e.id })}>${t("wishlist.buy")}</button>
            <button ?disabled=${this._busy} @click=${() => this.edit(e)}>${editing ? t("common.close") : t("common.edit")}</button>
          </div>`}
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
        ${t("wishlist.note")}
        <textarea
          placeholder=${t("wishlist.notePlaceholder")}
          .value=${d.note}
          @input=${(ev: InputEvent) => set({ note: (ev.target as HTMLTextAreaElement).value })}
        ></textarea>
      </label>
      <div class="field wide">
        ${t("wishlist.priority")}
        ${segmented(PRIORITIES, d.priority, (p) => set({ priority: p ?? "normal" }), {
          clearable: false,
          label: (p) => enumLabel("priority", p),
        })}
      </div>
      <label class="field wide">
        ${t("wishlist.productLink")}
        <input type="url" inputmode="url" placeholder="https://…" .value=${d.product_url} @input=${(ev: InputEvent) => set({ product_url: (ev.target as HTMLInputElement).value })} />
      </label>
      <label class="field">
        ${t("wishlist.howMany")}
        <input type="number" inputmode="numeric" min="1" .value=${d.quantity} @input=${(ev: InputEvent) => set({ quantity: (ev.target as HTMLInputElement).value })} />
      </label>
      <div class="actions wide">
        <button class="danger" ?disabled=${this._busy} @click=${() => this.run(() => wishlistApi.remove(this.hass, e.id))}>
          ${t("wishlist.removeFromWishlist")}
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
          ${t("common.save")}
        </button>
      </div>
    </div>`;
  }

  private renderBought(e: WishlistEntry) {
    const cigar = this.index.cigars.get(e.cigar_id)!;
    return html`<div class="bought-row">
      <div class="grow">
        <a href="#" class="plain" @click=${(ev: Event) => (ev.preventDefault(), navigate(this, { view: "cigar", id: cigar.id }))}>${cigarName(cigar)}</a>
        <div class="muted small">${t("wishlist.boughtOn", { date: dateText(this.hass, e.bought_on) })}${e.note ? ` · ${e.note}` : ""}</div>
      </div>
      ${this.index.readOnly
        ? nothing
        : html`<button class="link" ?disabled=${this._busy} @click=${() => this.run(() => wishlistApi.restore(this.hass, e.id))}>${t("wishlist.putBack")}</button>
            <button
              class="link danger"
              ?disabled=${this._busy}
              @click=${() => confirm(t("wishlist.confirmDelete", { name: cigarName(cigar) })) && this.run(() => wishlistApi.remove(this.hass, e.id))}
            >
              ${t("common.delete")}
            </button>`}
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
