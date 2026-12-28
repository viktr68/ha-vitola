// A box (one purchase) opened from its label or tag: what is left and where, "Log a smoke"
// from it one tap away, then the cigar's page. Opening it changes nothing (SPEC §9f).

import { define } from "./define";
import { LitElement, html, css, nothing } from "lit";
import type { Hass, Holding, Index } from "./api";
import { boxText } from "./boxed.ts";
import { cigarName, dateText, enumLabel, t } from "./format";
import { goneCard } from "./gone";
import { navigate } from "./nav";
import { spotText } from "./spot";
import "./cigar-view";
import { shared } from "./styles";

/** The holding a "log a smoke from this box" link takes from: first by humidor, then shelf. */
export function firstHolding(index: Index, purchaseId: string): Holding | undefined {
  return index.data.holdings
    .filter((h) => h.purchase_id === purchaseId && h.quantity > 0)
    .sort(
      (a, b) =>
        (index.humidors.get(a.humidor_id)?.name ?? "").localeCompare(index.humidors.get(b.humidor_id)?.name ?? "") ||
        (a.shelf ?? "").localeCompare(b.shelf ?? ""),
    )[0];
}

export class VitolaBoxView extends LitElement {
  static properties = {
    hass: { attribute: false },
    index: { attribute: false },
    purchaseId: { attribute: false },
    smoke: { type: Boolean },
  };
  hass!: Hass;
  index!: Index;
  purchaseId!: string;
  /** Opened from a "log a smoke" link with no sticks left. */
  smoke = false;

  render() {
    const purchase = this.index.purchases.get(this.purchaseId);
    if (!purchase) {
      return goneCard(this, t("box.goneTitle"), t("box.goneText"));
    }
    const cigar = this.index.cigars.get(purchase.cigar_id);
    const holdings = this.index.data.holdings.filter((h) => h.purchase_id === purchase.id);
    const left = holdings.reduce((n, h) => n + h.quantity, 0);
    const first = firstHolding(this.index, purchase.id);
    const facts = [
      enumLabel("packaging", purchase.packaging),
      purchase.box_code ? t("box.code", { code: purchase.box_code }) : "",
      purchase.box_date ? t("box.boxDate", { date: dateText(this.hass, purchase.box_date) }) : "",
      purchase.received_on ? t("box.received", { date: dateText(this.hass, purchase.received_on) }) : "",
    ].filter(Boolean);
    return html`
      <div class="card">
        <h2>${cigarName(cigar)}</h2>
        <span class="muted">${facts.join(" · ")}</span>
        ${left
          ? html`<div class="spots">
              ${holdings.map(
                (h) => html`<div class="row">
                  <span class="grow">${this.index.humidors.get(h.humidor_id)?.name ?? "?"}${h.shelf ? ` · ${spotText(h.shelf, h.compartment)}` : ""}${h.boxed ? html` <span class="muted">${boxText(h, purchase)}</span>` : nothing}</span>
                  <span class="count">${h.quantity}</span>
                </div>`,
              )}
            </div>`
          : html`<p class="muted">
              ${purchase.given_away_count
                ? t("box.noneLeftGiven", { smoked: purchase.smoked_count, given: purchase.given_away_count })
                : t("box.noneLeft", { smoked: purchase.smoked_count })}
              ${this.smoke ? t("box.pickAnother") : ""}
            </p>`}
        ${first
          ? html`<div class="row wrap">
              <button class="primary" @click=${() => navigate(this, { view: "review-form", holdingId: first.id })}>${t("box.logSmoke")}</button>
            </div>`
          : nothing}
      </div>
      <vitola-cigar-view .hass=${this.hass} .index=${this.index} .cigarId=${purchase.cigar_id}></vitola-cigar-view>
    `;
  }

  static styles = [
    shared,
    css`
      .spots {
        margin: 12px 0;
      }
      .spots .row {
        padding: 6px 0;
        border-bottom: 1px solid var(--divider-color);
      }
      .count {
        font-weight: 500;
      }
    `,
  ];
}
define("vitola-box-view", VitolaBoxView);
