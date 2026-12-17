// Edit one purchase: where it came from, what it cost, dates, box, notes.
// The cigar and the stick count stay as they are: the count follows the
// sticks (fix it from the humidor), and reviews point at this cigar.

import { define } from "./define";
import { LitElement, html, css, nothing } from "lit";
import { api, type Hass, type Index, type Purchase } from "./api";
import { agingBadge, agingState, agingText, goalField, goalValues, windowField, windowInput, windowValues, type WindowInput } from "./aging";
import { cigarName, enumLabel, errorText, money, t } from "./format";
import type { Key } from "./i18n/index.ts";
import { back } from "./nav";
import { shared } from "./styles";

const PACKAGING = ["single", "pack", "box", "sampler", "gift"];
const PACKED = ["pack", "box", "sampler"];
const STORE_KINDS = ["online", "brick_and_mortar", "duty_free", "private"];
const PER: Record<string, Key> = {
  pack: "purchase.sticksPerPack",
  box: "purchase.sticksPerBox",
  sampler: "purchase.sticksPerSampler",
};
const NONE = "";
const NEW = "__new__";

interface Form {
  store: string; // NONE | NEW | store id
  new_store_name: string;
  new_store_kind: string;
  order_number: string;
  product_url: string;
  packaging: string;
  pack_size: string;
  price_total: string;
  currency: string;
  ordered_on: string;
  received_on: string;
  into_humidor_on: string;
  box_code: string;
  box_date: string;
  gifted_by: string;
  notes: string;
  aging_goal: string;
  aging_goal_unit: string;
  /** Smoke by (SPEC §4a): a time after ready, or a date. */
  window: WindowInput;
}

const str = (v: string | number | null | undefined) => (v == null ? "" : String(v));

export class VitolaPurchaseEditForm extends LitElement {
  static properties = {
    hass: { attribute: false },
    index: { attribute: false },
    purchaseId: { attribute: false },
    _f: { state: true },
    _error: { state: true },
    _busy: { state: true },
  };
  hass!: Hass;
  index!: Index;
  purchaseId!: string;
  _f?: Form;
  _error = "";
  _busy = false;

  connectedCallback() {
    super.connectedCallback();
    if (this._f) return;
    const p = this.index.purchases.get(this.purchaseId);
    if (!p) return;
    this._f = {
      store: p.store_id ?? NONE,
      new_store_name: "",
      new_store_kind: "brick_and_mortar",
      order_number: p.order_number,
      product_url: str(p.product_url),
      packaging: p.packaging,
      pack_size: str(p.pack_size),
      price_total: str(p.price_total),
      currency: str(p.currency),
      ordered_on: str(p.ordered_on),
      received_on: str(p.received_on),
      into_humidor_on: str(p.into_humidor_on),
      box_code: p.box_code,
      box_date: str(p.box_date),
      gifted_by: p.gifted_by,
      notes: p.notes,
      aging_goal: str(p.aging_goal),
      aging_goal_unit: p.aging_goal_unit || "months",
      window: windowInput(p),
    };
  }

  private set(key: keyof Form, value: string) {
    this._f = { ...this._f!, [key]: value };
  }

  private input(key: keyof Form, title: string, type = "text", extra: Record<string, string> = {}) {
    return html`<label class="field ${extra.class ?? ""}">
      ${title}
      <input
        type=${type}
        inputmode=${extra.inputmode ?? (type === "number" ? "decimal" : "text")}
        placeholder=${extra.placeholder ?? ""}
        min=${extra.min ?? ""}
        step=${extra.step ?? "any"}
        .value=${this._f![key]}
        @input=${(e: InputEvent) => this.set(key, (e.target as HTMLInputElement).value)}
      />
    </label>`;
  }

  private select(key: keyof Form, title: string, options: [string, string][]) {
    return html`<label class="field">
      ${title}
      <select @change=${(e: Event) => this.set(key, (e.target as HTMLSelectElement).value)}>
        ${options.map(([value, text]) => html`<option value=${value} ?selected=${this._f![key] === value}>${text}</option>`)}
      </select>
    </label>`;
  }

  render() {
    const p = this.index.purchases.get(this.purchaseId);
    const f = this._f;
    if (!p || !f) return html`<div class="card">${t("purchase.deleted")}</div>`;
    const cigar = this.index.cigars.get(p.cigar_id);
    const packed = PACKED.includes(f.packaging);
    const price = parseFloat(f.price_total);
    const stores: [string, string][] = [
      [NONE, t("common.none")],
      ...this.index.data.stores.map((s): [string, string] => [s.id, s.name]),
      [NEW, t("purchase.newStore")],
    ];

    return html`
      <div class="card">
        <h3>${cigarName(cigar)}</h3>
        <p class="muted">
          ${t("purchase.editCount", { count: p.quantity })}
          ${p.order_id ? t("purchase.editOrderNote") : nothing}
        </p>
      </div>

      <div class="card">
        <h3>${t("purchase.whereFrom")}</h3>
        <div class="fields">
          ${this.select("store", t("purchase.store"), stores)} ${this.input("order_number", t("purchase.orderNumber"))}
          ${f.store === NEW
            ? html`${this.input("new_store_name", t("purchase.storeName"))}
              ${this.select("new_store_kind", t("purchase.kind"), STORE_KINDS.map((k): [string, string] => [k, enumLabel("storeKind", k)]))}`
            : nothing}
          ${this.input("product_url", t("purchase.productLink"), "url", { class: "wide", placeholder: "https://…", inputmode: "url" })}
          ${this.input("ordered_on", t("purchase.ordered"), "date")} ${this.input("received_on", t("purchase.received"), "date")}
          ${this.input("into_humidor_on", t("purchase.intoHumidor"), "date")}
          ${goalField(t("purchase.restGoal"), { amount: f.aging_goal, unit: f.aging_goal_unit }, (amount, unit) => {
            this._f = { ...this._f!, aging_goal: amount, aging_goal_unit: unit };
          })}
          ${windowField(
            t("purchase.smokeWithin"),
            f.window,
            (window) => {
              this._f = { ...this._f!, window };
            },
            t("purchase.smokeBy"),
          )}
        </div>
        <div class="muted">${agingBadge(agingState(this.preview(p, f)))} ${agingText(this.hass, this.preview(p, f))}</div>
      </div>

      <div class="card">
        <h3>${t("purchase.what")}</h3>
        <div class="fields">
          ${this.select("packaging", t("purchase.packaging"), PACKAGING.map((k): [string, string] => [k, enumLabel("packaging", k)]))}
          ${packed
            ? this.input("pack_size", t(PER[f.packaging]), "number", { min: "1", step: "1", inputmode: "numeric" })
            : nothing}
          ${f.packaging === "gift"
            ? this.input("gifted_by", t("purchase.giftFrom"))
            : html`${this.input("price_total", t("purchase.price"), "number", { min: "0" })} ${this.input("currency", t("purchase.currency"))}`}
          ${f.packaging === "box"
            ? html`${this.input("box_code", t("purchase.boxCode"))} ${this.input("box_date", t("purchase.boxDate"), "date")}`
            : nothing}
        </div>
        ${f.packaging !== "gift" && !isNaN(price)
          ? html`<div class="muted">${t("purchase.perStick", { price: money(this.hass, price / p.quantity, f.currency || null) })}</div>`
          : nothing}
        <label class="field">
          ${t("purchase.notes")}
          <textarea .value=${f.notes} @input=${(e: InputEvent) => this.set("notes", (e.target as HTMLTextAreaElement).value)}></textarea>
        </label>
      </div>

      ${this._error ? html`<div class="error-box">${this._error}</div>` : nothing}
      <div class="actions">
        <button @click=${() => back(this)}>${t("common.cancel")}</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>${t("common.save")}</button>
      </div>
    `;
  }

  /** The purchase as it would be saved, for the rest line. */
  private preview(p: Purchase, f: Form): Purchase {
    return {
      ...p,
      ordered_on: f.ordered_on || null,
      received_on: f.received_on || null,
      into_humidor_on: f.into_humidor_on || null,
      box_date: f.packaging === "box" ? f.box_date || null : null,
      ...goalValues(f.aging_goal, f.aging_goal_unit),
      ...windowValues(f.window),
    };
  }

  private save = async () => {
    const f = this._f!;
    this._error = "";
    if (f.store === NEW && !f.new_store_name.trim()) return void (this._error = t("purchase.newStoreNeedsName"));
    const num = (v: string) => (v.trim() === "" ? null : Number(v));
    const values: Partial<Purchase> = {
      order_number: f.order_number,
      product_url: f.product_url.trim() || null,
      packaging: f.packaging,
      pack_size: PACKED.includes(f.packaging) ? num(f.pack_size) : null,
      price_total: f.packaging === "gift" ? null : num(f.price_total),
      currency: f.currency.trim() || null,
      ordered_on: f.ordered_on || null,
      received_on: f.received_on || null,
      into_humidor_on: f.into_humidor_on || null,
      box_code: f.packaging === "box" ? f.box_code : "",
      box_date: f.packaging === "box" ? f.box_date || null : null,
      gifted_by: f.packaging === "gift" ? f.gifted_by : "",
      notes: f.notes,
      ...goalValues(f.aging_goal, f.aging_goal_unit),
      ...windowValues(f.window),
    };

    this._busy = true;
    try {
      let storeId: string | null = f.store || null;
      if (f.store === NEW) {
        const store = await api.create<{ id: string }>(this.hass, "store", {
          name: f.new_store_name,
          kind: f.new_store_kind,
        });
        storeId = store.id;
        // A retry after a failed save must not create the store twice.
        this._f = { ...f, store: store.id };
      }
      await api.update(this.hass, "purchase", this.purchaseId, { ...values, store_id: storeId });
      back(this);
    } catch (err) {
      this._error = errorText(err);
    } finally {
      this._busy = false;
    }
  };

  static styles = [
    shared,
    css`
      h3 {
        margin: 0 0 8px;
      }
      textarea {
        margin-top: 4px;
      }
    `,
  ];
}
define("vitola-purchase-edit-form", VitolaPurchaseEditForm);
