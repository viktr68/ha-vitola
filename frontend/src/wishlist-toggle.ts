// "Add to wishlist" / "On wishlist · Remove", for the cigar page and a review (SPEC §9e).
// Nothing is added without the tap.

import { define } from "./define";
import { LitElement, html, css, nothing } from "lit";
import type { Hass, Index } from "./api";
import { errorText, t } from "./format";
import { navigate } from "./nav";
import { shared } from "./styles";
import { activeEntry, wishlistApi } from "./wishlist-api";

export class VitolaWishlistToggle extends LitElement {
  static properties = {
    hass: { attribute: false },
    index: { attribute: false },
    cigarId: { attribute: false },
    /** On a review: offered because the answer to "would buy again" was yes. */
    offer: { type: Boolean },
    _busy: { state: true },
    _error: { state: true },
  };
  hass!: Hass;
  index!: Index;
  cigarId!: string;
  offer = false;
  _busy = false;
  _error = "";

  private async run(fn: () => Promise<unknown>) {
    this._busy = true;
    this._error = "";
    try {
      await fn();
    } catch (err) {
      this._error = errorText(err);
    } finally {
      this._busy = false;
    }
  }

  render() {
    const entry = activeEntry(this.index, this.cigarId);
    // A read-only viewer (SPEC §3a) sees whether it is on the list, and nothing to change.
    if (this.index.readOnly && !entry) return nothing;
    const open = () => navigate(this, { view: "wishlist" });
    const body = entry
      ? html`<span class="grow">
            <span class="heart on" aria-hidden="true">♥</span>
            <a href="#" class="plain" @click=${(e: Event) => (e.preventDefault(), open())}>${t("wishlist.onTheWishlist")}</a>
          </span>
          ${this.offer || this.index.readOnly
            ? nothing
            : html`<button class="link" ?disabled=${this._busy} @click=${() => this.run(() => wishlistApi.remove(this.hass, entry.id))}>
                ${t("common.remove")}
              </button>`}`
      : html`<span class="grow muted">${this.offer ? t("wishlist.offerBuyAgain") : t("wishlist.wantMore")}</span>
          <button ?disabled=${this._busy} @click=${() => this.run(() => wishlistApi.add(this.hass, { cigar_id: this.cigarId }))}>
            <span class="heart" aria-hidden="true">♡</span> ${t("wishlist.addToWishlist")}
          </button>`;
    return html`<div class="row">${body}</div>
      ${this._error ? html`<div class="error-box">${this._error}</div>` : nothing}`;
  }

  static styles = [
    shared,
    css`
      .heart {
        color: var(--error-color, #db4437);
      }
      .heart.on {
        margin-right: 4px;
      }
      a.plain {
        text-decoration: none;
      }
    `,
  ];
}
define("vitola-wishlist-toggle", VitolaWishlistToggle);
