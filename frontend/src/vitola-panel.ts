// The Vitola sidebar panel: loads data, keeps it live, and shows the current screen.

import "./i18n/panel.ts";
import { define } from "./define";
import { setLanguage } from "./i18n/index.ts";
import { LitElement, html, css, nothing } from "lit";
import { keyed } from "lit/directives/keyed.js";
import { readOnlyCard, readOnlyNote } from "./access";
import { api, Index, type Hass } from "./api";
import { firstHolding } from "./box-view";
import "./cigar-form";
import "./cigar-view";
import "./compare-view";
import "./climate-view";
import "./count-history";
import "./count-view";
import "./gathering-form";
import "./gathering-view";
import "./blind-form";
import "./humidor-form";
import "./humidors-view";
import "./import-view";
import "./csv-import-view";
import "./journal-view";
import "./pick-view";
import "./labels-view";
import "./place-form";
import "./print-view";
import "./guest-view";
import "./purchase-form";
import "./purchase-edit-form";
import "./review-form";
import "./review-view";
import "./settings-view";
import "./stats-view";
import "./year-view";
import "./supplies-view";
import "./supply-form";
import "./smoke-view";
import "./wishlist-view";
import "./wishlist-add";
import "./share-view";
import { cigarName, errorText, t } from "./format";
import { gatheringOf, gatheringTitle, reviewCigarName } from "./gathering-api";
import { back, fromPath, navigate, type Route } from "./nav";
import { shared } from "./styles";

/** Forms and screens that only change what the household shares: a read-only viewer gets a line instead. */
const SHARED_VIEWS = new Set<Route["view"]>([
  "purchase",
  "purchase-edit",
  "humidor-form",
  "cigar-form",
  "wishlist-add",
  "import",
  "place-form",
  "count",
  "gathering-form",
  "supply-form",
  "import-csv",
  "blind-form",
  "guest",
]);

interface PanelRoute {
  prefix: string;
  path: string;
}

class VitolaPanel extends LitElement {
  static properties = {
    hass: { attribute: false },
    narrow: { type: Boolean },
    route: { attribute: false },
    _index: { state: true },
    _error: { state: true },
  };
  hass!: Hass;
  narrow = false;
  route?: PanelRoute;
  _index?: Index;
  _error = "";

  private _unsub?: Promise<() => void>;
  private _reloadTimer?: number;
  /** Records a screen was opened for before the data that has them arrived. */
  private _awaited = new Map<string, number>();
  private _boxSmoke?: { path: string; holdingId?: string };

  connectedCallback() {
    super.connectedCallback();
    if (this.hass) this.start();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this._unsub?.then((unsub) => unsub()).catch(() => undefined);
    this._unsub = undefined;
  }

  protected scheduleUpdate(): void | Promise<unknown> {
    // Draw once the user's language is here (SPEC §6c).
    const wait = setLanguage(this.hass);
    return wait ? wait.then(() => super.scheduleUpdate()) : super.scheduleUpdate();
  }

  protected updated(changed: Map<string, unknown>) {
    if (changed.has("hass") && this.hass && !this._unsub) this.start();
  }

  private start() {
    if (this._unsub) return;
    this._unsub = api.subscribe(this.hass, () => this.scheduleReload());
    this._unsub.catch((err) => (this._error = errorText(err)));
    this.load();
  }

  private scheduleReload() {
    // Several changes arrive together (e.g. a new cigar plus its purchase).
    window.clearTimeout(this._reloadTimer);
    this._reloadTimer = window.setTimeout(() => this.load(), 150);
  }

  private async load() {
    try {
      this._index = new Index(await api.data(this.hass));
      this._error = "";
    } catch (err) {
      await setLanguage(this.hass);
      this._error = errorText(err);
    }
  }

  private get current(): Route {
    return fromPath(this.route?.path ?? "");
  }

  private heading(route: Route): string {
    switch (route.view) {
      case "humidors":
        return "Vitola";
      case "cigar":
        return cigarName(this._index?.cigars.get(route.id));
      case "compare":
        return cigarName(this._index?.cigars.get(route.cigarId));
      case "purchase":
        return t("panel.addPurchase");
      case "purchase-edit":
        return t("panel.editPurchase");
      case "humidor-form":
        return route.id ? t("panel.editHumidor") : t("panel.addHumidor");
      case "cigar-form":
        return t("panel.editCigar");
      case "climate":
        return t("panel.climate");
      case "journal":
      case "stats":
      case "wishlist":
        return "Vitola";
      case "wishlist-add":
        return t("panel.addToWishlist");
      case "settings":
        return t("panel.settings");
      case "import":
        return t("panel.import");
      case "import-csv":
        return t("panel.importCsv");
      case "place-form":
        return route.id ? t("panel.editPlace") : t("panel.addPlace");
      case "review": {
        const review = this._index?.reviews.get(route.id);
        return review && this._index ? reviewCigarName(this._index, review) : t("panel.review");
      }
      case "review-form":
        return route.id ? t("panel.editReview") : t("panel.logSmoke");
      case "pick":
        return t("panel.pick");
      case "smoke": {
        const session = this._index?.data.sessions.find((s) => s.id === route.id);
        return session ? cigarName(this._index?.cigars.get(session.cigar_id)) : t("panel.smoke");
      }
      case "print":
        return t("panel.print");
      case "guest":
        return t("guestHost.title");
      case "share":
        return t("panel.share");
      case "year":
        return route.share ? t("year.shareHeading") : t("year.heading");
      case "humidor":
        return this._index?.humidors.get(route.id)?.name ?? t("panel.humidor");
      case "box":
        return route.smoke && this._index && firstHolding(this._index, route.id) ? t("panel.logSmoke") : t("panel.box");
      case "labels":
        return t("panel.labels");
      case "count":
        return t("panel.count");
      case "count-history":
        return t("panel.countHistory");
      case "gathering": {
        const g = this._index && gatheringOf(this._index, route.id);
        return g ? gatheringTitle(this.hass, this._index!, g) : t("panel.gathering");
      }
      case "gathering-form":
        return t("panel.editGathering");
      case "supplies":
        return t("panel.supplies");
      case "supply-form":
        return route.id ? t("panel.editSupply") : t("panel.addSupply");
      case "blind-form":
        return t("blind.startTitle");
    }
  }

  render() {
    const route = this.current;
    const home =
      route.view === "humidors" || route.view === "journal" || route.view === "wishlist" || route.view === "stats";
    return html`
      <header>
        ${home
          ? html`<ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>`
          : html`<button class="icon" aria-label=${t("common.back")} @click=${() => back(this)}>
              <svg viewBox="0 0 24 24"><path d="M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z" /></svg>
            </button>`}
        <h1>${this.heading(route)}</h1>
        ${home
          ? html`<button class="icon" aria-label=${t("nav.settings")} @click=${() => navigate(this, { view: "settings" })}>
              <svg viewBox="0 0 24 24"><path d="M12,15.5A3.5,3.5 0 0,1 8.5,12A3.5,3.5 0 0,1 12,8.5A3.5,3.5 0 0,1 15.5,12A3.5,3.5 0 0,1 12,15.5M19.43,12.97C19.47,12.65 19.5,12.33 19.5,12C19.5,11.67 19.47,11.34 19.43,11L21.54,9.37C21.73,9.22 21.78,8.95 21.66,8.73L19.66,5.27C19.54,5.05 19.27,4.96 19.05,5.05L16.56,6.05C16.04,5.66 15.5,5.32 14.87,5.07L14.5,2.42C14.46,2.18 14.25,2 14,2H10C9.75,2 9.54,2.18 9.5,2.42L9.13,5.07C8.5,5.32 7.96,5.66 7.44,6.05L4.95,5.05C4.73,4.96 4.46,5.05 4.34,5.27L2.34,8.73C2.21,8.95 2.27,9.22 2.46,9.37L4.57,11C4.53,11.34 4.5,11.67 4.5,12C4.5,12.33 4.53,12.65 4.57,12.97L2.46,14.63C2.27,14.78 2.21,15.05 2.34,15.27L4.34,18.73C4.46,18.95 4.73,19.03 4.95,18.95L7.44,17.94C7.96,18.34 8.5,18.68 9.13,18.93L9.5,21.58C9.54,21.82 9.75,22 10,22H14C14.25,22 14.46,21.82 14.5,21.58L14.87,18.93C15.5,18.67 16.04,18.34 16.56,17.94L19.05,18.95C19.27,19.03 19.54,18.95 19.66,18.73L21.66,15.27C21.78,15.05 21.73,14.78 21.54,14.63L19.43,12.97Z" /></svg>
            </button>`
          : nothing}
      </header>
      ${home
        ? html`<nav class="tabs" role="tablist">
            <button role="tab" aria-selected=${route.view === "humidors" ? "true" : "false"} @click=${() => navigate(this, { view: "humidors" }, true)}>${t("nav.humidors")}</button>
            <button role="tab" aria-selected=${route.view === "journal" ? "true" : "false"} @click=${() => navigate(this, { view: "journal" }, true)}>${t("nav.journal")}</button>
            <button role="tab" aria-selected=${route.view === "wishlist" ? "true" : "false"} @click=${() => navigate(this, { view: "wishlist" }, true)}>${t("nav.wishlist")}</button>
            <button role="tab" aria-selected=${route.view === "stats" ? "true" : "false"} @click=${() => navigate(this, { view: "stats" }, true)}>${t("nav.stats")}</button>
          </nav>`
        : nothing}
      <main>
        ${this._error ? html`<div class="error-box">${this._error}</div>` : nothing}
        ${home && this._index?.readOnly ? readOnlyNote() : nothing}
        ${this.renderSmokeBar(route)}
        ${this._index ? this.renderView(route, this._index) : this._error ? nothing : html`<p class="muted">${t("common.loading")}</p>`}
      </main>
      ${this.renderFab(route)}
    `;
  }

  /** Smokes going, on every screen but their own (SPEC §9d). */
  private renderSmokeBar(route: Route) {
    const index = this._index;
    if (!index) return nothing;
    const sessions = index.sessionsFor(this.hass.user?.id).filter((s) => route.view !== "smoke" || s.id !== route.id);
    return sessions.length
      ? html`<vitola-smoke-bar .hass=${this.hass} .index=${index} .sessions=${sessions}></vitola-smoke-bar>`
      : nothing;
  }

  private renderFab(route: Route) {
    const index = this._index;
    if (!index) return nothing;
    const plus = html`<svg viewBox="0 0 24 24"><path d="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z" /></svg>`;
    if (route.view === "humidors" && index.data.humidors.length && !index.readOnly) {
      return html`<button class="fab primary" @click=${() => navigate(this, { view: "purchase" })}>${plus} ${t("panel.addPurchase")}</button>`;
    }
    if (route.view === "journal" && index.data.reviews.length) {
      return html`<button class="fab primary" @click=${() => navigate(this, { view: "review-form" })}>${plus} ${t("panel.logSmoke")}</button>`;
    }
    if (route.view === "wishlist" && index.data.wishlist?.some((e) => !e.bought_on) && !index.readOnly) {
      return html`<button class="fab primary" @click=${() => navigate(this, { view: "wishlist-add" })}>${plus} ${t("panel.addCigar")}</button>`;
    }
    return nothing;
  }

  /**
   * True while a record just made elsewhere (a smoke just started or finished) is
   * not in the data yet: its screen shows "Loading…" for a moment instead of "gone".
   */
  private arriving(key: string, present: boolean): boolean {
    if (present) {
      this._awaited.delete(key);
      return false;
    }
    const since = this._awaited.get(key) ?? Date.now();
    if (!this._awaited.has(key)) {
      this._awaited.set(key, since);
      window.setTimeout(() => this.requestUpdate(), 3000);
    }
    return Date.now() - since < 3000;
  }

  private renderView(route: Route, index: Index) {
    const loading = html`<p class="muted">${t("common.loading")}</p>`;
    if (route.view === "smoke" && this.arriving(`s:${route.id}`, index.data.sessions.some((s) => s.id === route.id))) {
      return loading;
    }
    if (route.view === "review-form" && route.id) {
      const present = index.reviews.has(route.id);
      if (this.arriving(`r:${route.id}`, present)) return loading;
      if (!present) return html`<div class="card">${t("panel.reviewDeleted")}</div>`;
    }
    if (!(route.view === "box" && route.smoke)) this._boxSmoke = undefined;
    // Screens that only change what the household shares (SPEC §3a).
    if (index.readOnly && SHARED_VIEWS.has(route.view)) return readOnlyCard();
    switch (route.view) {
      case "humidors":
        return html`<vitola-humidors-view .hass=${this.hass} .index=${index}></vitola-humidors-view>`;
      case "cigar":
        return html`<vitola-cigar-view .hass=${this.hass} .index=${index} .cigarId=${route.id}></vitola-cigar-view>`;
      case "compare":
        return html`<vitola-compare-view .hass=${this.hass} .index=${index} .cigarId=${route.cigarId}></vitola-compare-view>`;
      case "purchase":
        // keyed by path so a fresh form starts each time
        return html`<vitola-purchase-form
          .hass=${this.hass}
          .index=${index}
          .cigarId=${route.cigarId}
          .humidorId=${route.humidorId}
          .wishlistId=${route.wishlistId}
        ></vitola-purchase-form>`;
      case "purchase-edit":
        return html`<vitola-purchase-edit-form .hass=${this.hass} .index=${index} .purchaseId=${route.id}></vitola-purchase-edit-form>`;
      case "humidor-form":
        return html`<vitola-humidor-form .hass=${this.hass} .index=${index} .humidorId=${route.id}></vitola-humidor-form>`;
      case "cigar-form":
        return html`<vitola-cigar-form .hass=${this.hass} .index=${index} .cigarId=${route.id}></vitola-cigar-form>`;
      case "climate":
        return html`<vitola-climate-view .hass=${this.hass} .index=${index} .humidorId=${route.id}></vitola-climate-view>`;
      case "journal":
        return html`<vitola-journal-view .hass=${this.hass} .index=${index}></vitola-journal-view>`;
      case "stats":
        return html`<vitola-stats-view .hass=${this.hass} .index=${index}></vitola-stats-view>`;
      case "year":
        return html`<vitola-year-view .hass=${this.hass} .index=${index} .year=${route.year} .share=${!!route.share}></vitola-year-view>`;
      case "wishlist":
        return html`<vitola-wishlist-view .hass=${this.hass} .index=${index}></vitola-wishlist-view>`;
      case "wishlist-add":
        return html`<vitola-wishlist-add .hass=${this.hass} .index=${index}></vitola-wishlist-add>`;
      case "import":
        return html`<vitola-import-view .hass=${this.hass} .index=${index}></vitola-import-view>`;
      case "import-csv":
        return html`<vitola-csv-import-view .hass=${this.hass} .index=${index}></vitola-csv-import-view>`;
      case "settings":
        return html`<vitola-settings-view .hass=${this.hass} .index=${index}></vitola-settings-view>`;
      case "place-form":
        return html`<vitola-place-form .hass=${this.hass} .index=${index} .placeId=${route.id}></vitola-place-form>`;
      case "pick":
        return html`<vitola-pick-view .hass=${this.hass} .index=${index}></vitola-pick-view>`;
      case "print":
        return html`<vitola-print-view .hass=${this.hass} .index=${index}></vitola-print-view>`;
      case "guest":
        return html`<vitola-guest-view .hass=${this.hass} .index=${index}></vitola-guest-view>`;
      case "share":
        return html`<vitola-share-view .hass=${this.hass} .index=${index} .reviewId=${route.reviewId} .cigarId=${route.cigarId}></vitola-share-view>`;
      case "count":
        return html`<vitola-count-view .hass=${this.hass} .index=${index} .countId=${route.id}></vitola-count-view>`;
      case "count-history":
        return html`<vitola-count-history .hass=${this.hass} .index=${index} .humidorId=${route.humidorId}></vitola-count-history>`;
      case "review":
        return html`<vitola-review-view .hass=${this.hass} .index=${index} .reviewId=${route.id}></vitola-review-view>`;
      case "smoke":
        return keyed(
          route.id,
          html`<vitola-smoke-view .hass=${this.hass} .index=${index} .sessionId=${route.id}></vitola-smoke-view>`,
        );
      case "humidor":
        return html`<vitola-humidors-view .hass=${this.hass} .index=${index} .humidorId=${route.id} .shelf=${route.shelf}></vitola-humidors-view>`;
      case "box": {
        // "Log a smoke from this box" opens the form with a stick of it; none left: the box page.
        // The stick is picked once per visit, so saving (which changes the holdings) doesn't swap it.
        const path = this.route?.path ?? "";
        if (route.smoke && this._boxSmoke?.path !== path) {
          this._boxSmoke = { path, holdingId: firstHolding(index, route.id)?.id };
        }
        const holding = route.smoke ? this._boxSmoke?.holdingId : undefined;
        if (holding) {
          return keyed(
            this.route?.path ?? "",
            html`<vitola-review-form .hass=${this.hass} .index=${index} .route=${{ view: "review-form", holdingId: holding }}></vitola-review-form>`,
          );
        }
        return html`<vitola-box-view .hass=${this.hass} .index=${index} .purchaseId=${route.id} ?smoke=${!!route.smoke}></vitola-box-view>`;
      }
      case "labels":
        return html`<vitola-labels-view .hass=${this.hass} .index=${index} .humidorId=${route.humidorId}></vitola-labels-view>`;
      case "gathering":
        return html`<vitola-gathering-view .hass=${this.hass} .index=${index} .gatheringId=${route.id}></vitola-gathering-view>`;
      case "gathering-form":
        return keyed(this.route?.path ?? "", html`<vitola-gathering-form .hass=${this.hass} .index=${index} .gatheringId=${route.id}></vitola-gathering-form>`);
      case "supplies":
        return html`<vitola-supplies-view .hass=${this.hass} .index=${index}></vitola-supplies-view>`;
      case "supply-form":
        return keyed(this.route?.path ?? "", html`<vitola-supply-form .hass=${this.hass} .index=${index} .supplyId=${route.id}></vitola-supply-form>`);
      case "blind-form":
        return keyed(this.route?.path ?? "", html`<vitola-blind-form .hass=${this.hass} .index=${index}></vitola-blind-form>`);
      case "review-form":
        // keyed by path so each new review starts from a blank form
        return keyed(
          this.route?.path ?? "",
          html`<vitola-review-form .hass=${this.hass} .index=${index} .route=${route}></vitola-review-form>`,
        );
    }
  }

  static styles = [
    shared,
    css`
      :host {
        min-height: 100vh;
        background: var(--primary-background-color);
      }
      header {
        position: sticky;
        top: 0;
        z-index: 2;
        display: flex;
        align-items: center;
        gap: 4px;
        height: var(--header-height, 56px);
        padding: 0 4px;
        padding-top: env(safe-area-inset-top);
        background: var(--app-header-background-color, var(--primary-color));
        color: var(--app-header-text-color, var(--text-primary-color));
        border-bottom: var(--app-header-border-bottom, none);
      }
      header h1 {
        flex: 1;
        font-size: 20px;
        font-weight: 400;
        margin: 0 0 0 8px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      button.icon {
        border: none;
        background: none;
        color: inherit;
        width: 48px;
        height: 48px;
        padding: 12px;
        border-radius: 50%;
      }
      svg {
        width: 24px;
        height: 24px;
        fill: currentColor;
        display: block;
      }
      nav.tabs {
        position: sticky;
        top: calc(var(--header-height, 56px) + env(safe-area-inset-top));
        z-index: 1;
        margin: 0;
        background: var(--primary-background-color);
      }
      nav.tabs button {
        height: 44px;
        padding: 0 8px; /* four tabs fit a phone in languages with long words */
        font-size: 15px;
      }
      main {
        padding: 12px 12px 96px;
        max-width: 720px;
        margin: 0 auto;
      }
      .fab {
        position: fixed;
        right: 16px;
        bottom: calc(16px + env(safe-area-inset-bottom));
        display: flex;
        align-items: center;
        gap: 6px;
        padding: 0 20px 0 14px;
        height: 56px;
        border-radius: 16px;
        font-size: 15px;
        box-shadow: 0 2px 6px rgba(0, 0, 0, 0.3);
      }
    `,
  ];
}
define("vitola-panel", VitolaPanel);
