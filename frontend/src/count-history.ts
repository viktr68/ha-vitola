// Past stock counts of one humidor, newest first, with each difference and what was done (SPEC §9g).

import { define } from "./define";
import { LitElement, html, css, nothing } from "lit";
import type { Hass, Index } from "./api";
import {
  agoText,
  countApi,
  countsOf,
  latestApplied,
  reasonText,
  openCountOf,
  scopeText,
  spotText,
  type CountDifference,
  type StockCount,
} from "./count-api";
import { dateTimeText, errorText, t } from "./format";
import { navigate } from "./nav";
import { shared } from "./styles";

type Part = CountDifference["resolutions"][number];

export class VitolaCountHistory extends LitElement {
  static properties = {
    hass: { attribute: false },
    index: { attribute: false },
    humidorId: { attribute: false },
    _error: { state: true },
    _busy: { state: true },
  };
  hass!: Hass;
  index!: Index;
  humidorId!: string;
  _error = "";
  _busy = false;

  render() {
    const h = this.index.humidors.get(this.humidorId);
    const open = openCountOf(this.index, this.humidorId);
    const done = countsOf(this.index, this.humidorId)
      .filter((c) => c.status !== "open")
      .sort((a, b) => (b.applied_at ?? "").localeCompare(a.applied_at ?? ""));
    const latest = latestApplied(this.index);
    return html`
      <div class="row summary">
        <span class="grow muted">${h?.name ?? done[0]?.humidor_name ?? ""}</span>
      </div>
      ${this._error ? html`<div class="error-box">${this._error}</div>` : nothing}
      ${open && !this.index.readOnly
        ? html`<div class="card row">
            <span class="grow">${t("count.openNotice", { scope: scopeText(open), ago: agoText(this.hass, open.started_at) })}</span>
            <button class="primary" @click=${() => navigate(this, { view: "count", id: open.id })}>${t("count.resume")}</button>
          </div>`
        : nothing}
      ${done.length ? done.map((c) => this.renderCount(c, c.id === latest?.id)) : html`<p class="muted">${t("count.noCounts")}</p>`}
    `;
  }

  private renderCount(c: StockCount, canUndo: boolean) {
    return html`<div class="card ${c.status === "undone" ? "undone" : ""}">
      <div class="row">
        <div class="grow">
          <h2>${dateTimeText(this.hass, c.applied_at)}</h2>
          <div class="muted">
            ${scopeText(c)} · ${t("count.rowsChecked", { count: c.rows_checked })}
            ${c.applied_by_name ? html` · ${c.applied_by_name}` : nothing}
          </div>
        </div>
        ${c.status === "undone"
          ? html`<span class="chip">${t("count.undone")}</span>`
          : html`<span class="chip">${c.differences.length ? t("count.offChip", { count: c.differences.length }) : t("count.allMatched")}</span>`}
      </div>
      ${c.differences.map((d) => this.renderDifference(d))}
      ${canUndo && !this.index.readOnly
        ? html`<div class="actions">
            <button class="danger" ?disabled=${this._busy} @click=${() => this.undo(c)}>${t("count.undoCount")}</button>
          </div>`
        : nothing}
    </div>`;
  }

  private renderDifference(d: CountDifference) {
    const h = this.index.humidors.get(this.humidorId);
    return html`<div class="diff">
      <div class="row">
        <span class="grow">${d.cigar}</span>
        <span class="muted">${d.expected} → ${d.counted}</span>
      </div>
      <div class="muted">
        ${spotText(d.shelf, d.compartment, h)}${d.found ? ` · ${t("count.found")}` : ""}${d.moved_in ? ` · ${t("count.movedInThisCount", { count: d.moved_in })}` : ""}
      </div>
      ${d.resolutions.length
        ? html`<ul>
            ${d.resolutions.map((p) => html`<li>${this.partText(p)}</li>`)}
          </ul>`
        : nothing}
    </div>`;
  }

  private partText(p: Part): string {
    const n = t("common.sticks", { count: p.quantity });
    switch (p.action) {
      case "smoked":
        return p.on ? t("count.partSmokedOn", { sticks: n, on: p.on }) : t("count.partSmoked", { sticks: n });
      case "given_away":
        return p.to ? t("count.partGivenAwayTo", { sticks: n, to: p.to }) : t("count.partGivenAway", { sticks: n });
      case "written_off":
        return t("count.partWrittenOff", { sticks: n, reason: reasonText(p.reason ?? "unknown") });
      case "moved":
        return t("count.partMoved", {
          sticks: n,
          where: `${p.humidor ?? t("count.anotherHumidor")}${p.shelf ? ` · ${spotText(p.shelf, p.compartment ?? null)}` : ""}`,
        });
      case "moved_here": {
        const from = p.from_spot;
        return t("count.partMovedHere", {
          sticks: n,
          where: from ? `${from.humidor ?? ""}${from.shelf ? ` · ${spotText(from.shelf, from.compartment)}` : ""}` : t("count.elsewhere"),
        });
      }
      case "still_here":
        if (p.from === "smoked") return t("count.partStillHereSmoked", { sticks: n });
        if (p.from === "given_away") return t("count.partStillHereGivenAway", { sticks: n });
        if (p.from === "written_off") return t("count.partStillHereWrittenOff", { sticks: n });
        return t("count.partStillHere", { sticks: n });
      case "quantity":
        return t("count.partQuantity", { sticks: n });
    }
    return n;
  }

  private async undo(c: StockCount) {
    if (!confirm(t("count.undoConfirm"))) return;
    this._busy = true;
    this._error = "";
    try {
      await countApi.undo(this.hass, c.id);
    } catch (err) {
      this._error = errorText(err);
    } finally {
      this._busy = false;
    }
  }

  static styles = [
    shared,
    css`
      .summary {
        margin: 0 4px 8px;
      }
      .undone {
        opacity: 0.6;
      }
      .diff {
        padding: 10px 0;
        border-top: 1px solid var(--divider-color);
        margin-top: 10px;
      }
      ul {
        margin: 4px 0 0;
        padding-left: 20px;
        font-size: 14px;
      }
    `,
  ];
}
define("vitola-count-history", VitolaCountHistory);
