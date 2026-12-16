// Past stock counts of one humidor, newest first, with each difference and what was done (SPEC §9g).

import { define } from "./define";
import { LitElement, html, css, nothing } from "lit";
import type { Hass, Index } from "./api";
import {
  ACTION_LABELS,
  agoText,
  countApi,
  countsOf,
  latestApplied,
  openCountOf,
  scopeText,
  spotText,
  type CountDifference,
  type StockCount,
} from "./count-api";
import { dateTimeText, errorText } from "./format";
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
      ${open
        ? html`<div class="card row">
            <span class="grow">A count is open (${scopeText(open)}, started ${agoText(this.hass, open.started_at)}).</span>
            <button class="primary" @click=${() => navigate(this, { view: "count", id: open.id })}>Resume</button>
          </div>`
        : nothing}
      ${done.length ? done.map((c) => this.renderCount(c, c.id === latest?.id)) : html`<p class="muted">No counts yet.</p>`}
    `;
  }

  private renderCount(c: StockCount, canUndo: boolean) {
    return html`<div class="card ${c.status === "undone" ? "undone" : ""}">
      <div class="row">
        <div class="grow">
          <h2>${dateTimeText(this.hass, c.applied_at)}</h2>
          <div class="muted">
            ${scopeText(c)} · ${c.rows_checked} ${c.rows_checked === 1 ? "row" : "rows"} checked
            ${c.applied_by_name ? html` · ${c.applied_by_name}` : nothing}
          </div>
        </div>
        ${c.status === "undone"
          ? html`<span class="chip">Undone</span>`
          : html`<span class="chip">${c.differences.length ? `${c.differences.length} off` : "All matched"}</span>`}
      </div>
      ${c.differences.map((d) => this.renderDifference(d))}
      ${canUndo
        ? html`<div class="actions">
            <button class="danger" ?disabled=${this._busy} @click=${() => this.undo(c)}>Undo this count</button>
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
        ${spotText(d.shelf, d.compartment, h)}${d.found ? " · found" : ""}${d.moved_in ? ` · ${d.moved_in} moved here in this count` : ""}
      </div>
      ${d.resolutions.length
        ? html`<ul>
            ${d.resolutions.map((p) => html`<li>${this.partText(p)}</li>`)}
          </ul>`
        : nothing}
    </div>`;
  }

  private partText(p: Part): string {
    const n = `${p.quantity} ${p.quantity === 1 ? "stick" : "sticks"}`;
    switch (p.action) {
      case "smoked":
        return `${n} smoked without a review${p.on ? `, ${p.on}` : ""}`;
      case "given_away":
        return `${n} given away${p.to ? ` to ${p.to}` : ""}`;
      case "written_off":
        return `${n} written off (${p.reason ?? "unknown"})`;
      case "moved":
        return `${n} moved to ${p.humidor ?? "another humidor"}${p.shelf ? ` · ${spotText(p.shelf, p.compartment ?? null)}` : ""}`;
      case "moved_here": {
        const from = p.from_spot;
        return `${n} moved here from ${from ? `${from.humidor ?? ""}${from.shelf ? ` · ${spotText(from.shelf, from.compartment)}` : ""}` : "elsewhere"}`;
      }
      case "still_here":
        return `${n} still here, no longer ${(ACTION_LABELS[p.from ?? ""] ?? "").toLowerCase()}`;
      case "quantity":
        return `${n} more than the purchase said; quantity raised`;
    }
    return n;
  }

  private async undo(c: StockCount) {
    if (!confirm("Undo this count? Every stick it changed goes back to how it was before.")) return;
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
