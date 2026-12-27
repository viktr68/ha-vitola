// Wishlist card (SPEC §9a): the entries still wanted, with priority, published
// rating and stock. A row opens the cigar; Buy opens Add purchase from the entry,
// as the Wishlist screen's Buy does. The card itself writes nothing.

import { define } from "./define";
import { html, css, nothing } from "lit";
import { cigarPhotoId, type Index } from "./api";
import { on } from "./card-options.ts";
import { VitolaCard, VitolaCardEditor, type BaseConfig } from "./card-base";
import { byPublished, cigarName, t } from "./format";
import { badgeStyles } from "./score-badge";
import { navigate, type Route } from "./nav";
import { wishlistOf, type Priority, type WishlistEntry } from "./wishlist-api";

interface WishlistCardConfig extends BaseConfig {
  rows?: number;
  sort?: "priority" | "rating" | "newest";
  show_priority?: boolean;
  show_stock?: boolean;
  show_buy?: boolean;
}

const RANK: Record<Priority, number> = { high: 0, normal: 1, low: 2 };

class VitolaWishlistCard extends VitolaCard<WishlistCardConfig> {
  static getConfigElement() {
    return document.createElement("vitola-wishlist-card-editor");
  }

  static getStubConfig(): Partial<WishlistCardConfig> {
    return { show_link: false };
  }

  protected defaults() {
    return { rows: 5, sort: "priority" as const };
  }

  protected defaultTitle() {
    return t("card.wishlistTitle");
  }

  protected titleRoute(): Route {
    return { view: "wishlist" };
  }

  private get rowCount(): number {
    return Math.max(1, Math.min(20, Math.round(Number(this._config.rows)) || 5));
  }

  getCardSize() {
    return 1 + this.rowCount;
  }

  private entries(index: Index): WishlistEntry[] {
    const newest = (a: WishlistEntry, b: WishlistEntry) => b.created_at.localeCompare(a.created_at);
    const byPriority = (a: WishlistEntry, b: WishlistEntry) => RANK[a.priority] - RANK[b.priority] || newest(a, b);
    const order =
      this._config.sort === "newest"
        ? newest
        : this._config.sort === "rating"
          ? (a: WishlistEntry, b: WishlistEntry) =>
              byPublished(index.cigars.get(a.cigar_id), index.cigars.get(b.cigar_id)) || byPriority(a, b)
          : byPriority;
    return wishlistOf(index)
      .filter((e) => !e.bought_on && index.cigars.has(e.cigar_id))
      .sort(order)
      .slice(0, this.rowCount);
  }

  protected body(index: Index) {
    const entries = this.entries(index);
    if (!entries.length) return html`<div class="muted">${t("card.wishlistNothing")}</div>`;
    return entries.map((e) => {
      const cigar = index.cigars.get(e.cigar_id)!;
      const stock = index.stock(cigar.id);
      const open = () => navigate(this, { view: "cigar", id: cigar.id });
      const priority = e.priority === "high" ? t("card.wishlistHigh") : e.priority === "low" ? t("card.wishlistLow") : "";
      const facts = [
        on(this._config.show_priority) ? priority : "",
        on(this._config.show_stock) ? (stock ? t("card.wishlistInStock", { count: stock }) : t("card.wishlistNoneInStock")) : "",
      ].filter(Boolean);
      const badges = this.badges(index, cigar, index.averageScore(index.reviewsOf(cigar.id)));
      return html`<div class="line">
        ${this.thumb(cigarPhotoId(cigar))}
        <div
          class="grow tap"
          role="button"
          tabindex="0"
          @click=${open}
          @keydown=${(ev: KeyboardEvent) => ev.key === "Enter" && open()}
        >
          <div class="name">${cigarName(cigar)}</div>
          ${facts.length ? html`<div class="muted one">${facts.join(" · ")}</div>` : nothing}
          ${badges === nothing ? nothing : html`<div class="meta">${badges}</div>`}
        </div>
        ${index.readOnly || !on(this._config.show_buy)
          ? nothing
          : html`<button @click=${() => navigate(this, { view: "purchase", wishlistId: e.id })}>${t("card.wishlistBuy")}</button>`}
      </div>`;
    });
  }

  static styles = [
    VitolaCard.styles,
    badgeStyles,
    css`
      .tap {
        border-radius: 6px;
        padding: 2px;
      }
      .meta {
        margin-top: 4px;
      }
    `,
  ];
}
define("vitola-wishlist-card", VitolaWishlistCard);

class VitolaWishlistCardEditor extends VitolaCardEditor<WishlistCardConfig> {
  protected fields() {
    return html`
      ${this.text("title", t("card.editorTitle"), t("card.wishlistTitle"))}
      ${this.select<number>("rows", t("card.smokeRows"), [3, 5, 8, 10].map((n) => [n, String(n)] as [number, string]), 5)}
      ${this.select<string>(
        "sort",
        t("card.smokeOrder"),
        [
          ["priority", t("card.wishlistOrderPriority")],
          ["rating", t("card.orderRating")],
          ["newest", t("card.wishlistOrderNewest")],
        ],
        "priority",
      )}
      ${this.scoresField()}
      ${this.shows(
        this.check("show_photos", t("card.showPhotos")),
        this.check("show_priority", t("card.showPriority")),
        this.check("show_stock", t("card.showStock")),
        this.check("show_buy", t("card.showButton", { name: t("card.wishlistBuy") })),
        this.linkCheck(),
      )}
    `;
  }
}
define("vitola-wishlist-card-editor", VitolaWishlistCardEditor);
