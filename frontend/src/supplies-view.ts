// Screen 11: Supplies. Humidity packs, beads, butane and the rest, counted by hand (SPEC §4d).
// − and + on each row; a tap opens the form. No prices, stores or reordering.

import { define } from "./define";
import { LitElement, html, css, nothing } from "lit";
import type { Hass, Index } from "./api";
import { enumLabel, errorText, t } from "./format";
import { navigate } from "./nav";
import { shared } from "./styles";
import { countText, isLow, sortSupplies, suppliesApi, suppliesOf, type Supply } from "./supplies-api";

export class VitolaSuppliesView extends LitElement {
  static properties = {
    hass: { attribute: false },
    index: { attribute: false },
    _error: { state: true },
    _pending: { state: true },
  };
  hass!: Hass;
  index!: Index;
  _error = "";
  /** Counts changed here and not yet back from the server, so taps feel instant. */
  _pending = new Map<string, number>();

  render() {
    const list = sortSupplies(suppliesOf(this.index));
    if (!list.length) {
      return html`<div class="card empty">
        <h2>${t("supplies.emptyTitle")}</h2>
        <p class="muted">${t("supplies.emptyText")}</p>
        ${this.index.readOnly
          ? nothing
          : html`<button class="primary" @click=${() => navigate(this, { view: "supply-form" })}>${t("supplies.add")}</button>`}
      </div>`;
    }
    const low = list.filter((s) => isLow({ ...s, count: this.count(s) })).length;
    return html`
      <div class="row summary">
        <span class="muted grow">${low ? t("supplies.lowCount", { count: low }) : t("supplies.noneLow")}</span>
        ${this.index.readOnly
          ? nothing
          : html`<button class="link" @click=${() => navigate(this, { view: "supply-form" })}>${t("supplies.add")}</button>`}
      </div>
      ${this._error ? html`<div class="error-box">${this._error}</div>` : nothing}
      <div class="card list">${list.map((s) => this.renderRow(s))}</div>
      <p class="muted help">${t("supplies.help")}</p>
    `;
  }

  private count(s: Supply): number {
    return this._pending.get(s.id) ?? s.count;
  }

  private renderRow(s: Supply) {
    const count = this.count(s);
    const low = isLow({ ...s, count });
    const kind = enumLabel("supplyKind", s.kind);
    const details = [
      s.kind === "humidity_pack" && s.rh != null
        ? t("supplies.rh", { rh: s.rh })
        : kind.toLocaleLowerCase() === s.name.toLocaleLowerCase()
          ? ""
          : kind,
      s.size,
    ].filter(Boolean);
    const readOnly = this.index.readOnly;
    const open = () => !readOnly && navigate(this, { view: "supply-form", id: s.id });
    return html`<div class="supply">
      <div
        class="grow what"
        role=${readOnly ? nothing : "button"}
        tabindex=${readOnly ? nothing : "0"}
        @click=${open}
        @keydown=${(e: KeyboardEvent) => e.key === "Enter" && open()}
      >
        <span class="name">${s.name}</span>
        <span class="muted">${details.join(" · ")}${s.note ? html` · ${s.note}` : nothing}</span>
      </div>
      <div class="count">
        <span class=${low ? "bad" : ""}>${countText(s, count)}</span>
        ${low ? html`<span class="chip low">${t("supplies.low")}</span>` : nothing}
      </div>
      ${readOnly
        ? nothing
        : html`<button class="step" aria-label=${t("supplies.less", { name: s.name })} ?disabled=${count === 0} @click=${() => this.step(s, -1)}>−</button>
            <button class="step" aria-label=${t("supplies.more", { name: s.name })} @click=${() => this.step(s, 1)}>+</button>`}
    </div>`;
  }

  private async step(s: Supply, delta: number) {
    const next = Math.max(0, this.count(s) + delta);
    this._pending = new Map(this._pending).set(s.id, next);
    this._error = "";
    try {
      await suppliesApi.adjust(this.hass, s.id, delta);
    } catch (err) {
      this._error = errorText(err);
      const pending = new Map(this._pending);
      pending.delete(s.id);
      this._pending = pending;
    }
  }

  protected willUpdate(changed: Map<string, unknown>) {
    // New data from the server: drop the guesses it has caught up with.
    if (changed.has("index") && this._pending.size) {
      const pending = new Map(this._pending);
      for (const s of suppliesOf(this.index)) if (pending.get(s.id) === s.count) pending.delete(s.id);
      this._pending = pending;
    }
  }

  static styles = [
    shared,
    css`
      .summary {
        margin: 0 2px 10px;
      }
      .list {
        padding: 4px 12px;
      }
      .supply {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 10px 0;
        border-bottom: 1px solid var(--divider-color);
      }
      .supply:last-child {
        border-bottom: none;
      }
      .what {
        cursor: pointer;
        display: flex;
        flex-direction: column;
      }
      .name {
        font-weight: 500;
      }
      .count {
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        gap: 2px;
        white-space: nowrap;
      }
      .chip.low {
        background: rgba(219, 68, 55, 0.12);
        color: var(--error-color, #db4437);
      }
      button.step {
        width: 44px;
        height: 44px;
        padding: 0;
        font-size: 20px;
        border-radius: 50%;
        flex: none;
      }
      .help {
        margin: 8px 2px;
      }
      .empty {
        text-align: center;
      }
    `,
  ];
}
define("vitola-supplies-view", VitolaSuppliesView);
