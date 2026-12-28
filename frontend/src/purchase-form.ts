// Screen 3: add a purchase — a whole order. Store, order number, dates and
// currency once; then one card per cigar: link, cigar (pick or new),
// packaging, packs, price, and where the sticks go (or who got them).

import { define } from "./define";
import { LitElement, html, css, nothing } from "lit";
import { api, type Hass, type Index, type LinkSuggestion, type OrderLine, type Placement, type Purchase } from "./api";
import type { CigarValues } from "./cigar-fields";
import "./cigar-fields";
import {
  addGoal,
  defaultGoal,
  defaultWindow,
  goalField,
  goalText,
  goalValues,
  smokeByOn,
  windowField,
  windowInput,
  windowValues,
  type WindowInput,
} from "./aging";
import { cigarName, dateText, domainOf, enumLabel, errorText, money, lengthText, t, today } from "./format";
import type { Key } from "./i18n/index.ts";
import { back, navigate } from "./nav";
import { spotSelect } from "./spot";
import { shared } from "./styles";

const PACKAGING = ["single", "pack", "box", "sampler", "gift"];
const PACKED = ["pack", "box", "sampler"];
/** The packs field's title, and "Sticks per …", by packaging. */
const PLURAL: Record<string, Key> = { pack: "purchase.packsPack", box: "purchase.packsBox", sampler: "purchase.packsSampler" };
const PER: Record<string, Key> = {
  pack: "purchase.sticksPerPack",
  box: "purchase.sticksPerBox",
  sampler: "purchase.sticksPerSampler",
};
const STORE_KINDS = ["online", "brick_and_mortar", "duty_free", "private"];
const NEW = "__new__";
const AUTO = "__auto__";
/** The "humidor" a placement row picks to mean the sticks were given away. */
const GIVEN = "__given__";

interface OrderForm {
  store: string; // AUTO (from a link, or none) | NEW | store id
  new_store_name: string;
  new_store_kind: string;
  /** The new store's website, when Fill from link named the store. */
  new_store_website: string;
  order_number: string;
  currency: string;
  ordered_on: string;
  received_on: string;
  into_humidor_on: string;
}

interface Place {
  humidor_id: string; // a humidor id, or GIVEN
  shelf: string;
  compartment: string;
  quantity: string;
  to: string; // who got them, for GIVEN
  boxed: boolean; // still in the box they came in
}

interface Line {
  key: number;
  product_url: string;
  cigar: string; // NEW | cigar id
  newCigar: CigarValues;
  packaging: string;
  packs: string;
  pack_size: string;
  quantity: string;
  /** The stick count was typed, so packs × size no longer fills it. */
  quantityTyped: boolean;
  price_total: string;
  box_code: string;
  box_date: string;
  gifted_by: string;
  notes: string;
  /** Rest goal (SPEC §4a): filled from the cigar's default, else Settings', until typed. */
  aging_goal: string;
  aging_goal_unit: string;
  goalTyped: boolean;
  /** Smoke by (SPEC §4a): filled the same way, until typed. */
  window: WindowInput;
  windowTyped: boolean;
  places: Place[];
  /** Fill from link: reading, what it found, and which suggestions are ticked. */
  link?: LinkState;
}

type LinkPart = "store" | "cigar" | "pack" | "price" | "image";

interface LinkState {
  busy: boolean;
  error: string;
  found?: LinkSuggestion;
  ticks: Record<LinkPart, boolean>;
}

let nextKey = 1;

const int = (v: string) => parseInt(v, 10) || 0;

export class VitolaPurchaseForm extends LitElement {
  static properties = {
    hass: { attribute: false },
    index: { attribute: false },
    cigarId: { attribute: false },
    humidorId: { attribute: false },
    wishlistId: { attribute: false },
    _order: { state: true },
    _lines: { state: true },
    _error: { state: true },
    _busy: { state: true },
  };
  hass!: Hass;
  index!: Index;
  cigarId?: string;
  humidorId?: string;
  /** "Buy" on a wishlist entry: its cigar and link start the first line. */
  wishlistId?: string;
  _order!: OrderForm;
  _lines: Line[] = [];
  _error = "";
  _busy = false;

  connectedCallback() {
    super.connectedCallback();
    if (this._order) return;
    this._order = {
      store: AUTO,
      new_store_name: "",
      new_store_kind: "brick_and_mortar",
      new_store_website: "",
      order_number: "",
      currency: this.index.data.currency || this.hass.config.currency || "USD",
      ordered_on: "",
      received_on: today(),
      into_humidor_on: today(),
    };
    const wish = this.wishlistId ? this.index.data.wishlist?.find((e) => e.id === this.wishlistId) : undefined;
    this._lines = [{ ...this.newLine(wish?.cigar_id ?? this.cigarId ?? ""), product_url: wish?.product_url ?? "" }];
  }

  private defaultHumidor(): string {
    return this.humidorId ?? this.index.shownHumidors()[0]?.id ?? "";
  }

  /** The goal a line gets from its cigar (or the new cigar's fields), else Settings. */
  private lineGoal(line: Pick<Line, "cigar" | "newCigar">): { aging_goal: string; aging_goal_unit: string } {
    const cigar = line.cigar === NEW ? line.newCigar : this.index.cigars.get(line.cigar);
    const goal = defaultGoal(cigar, this.index.data.settings);
    return { aging_goal: goal.aging_goal ? String(goal.aging_goal) : "", aging_goal_unit: goal.aging_goal_unit };
  }

  /** The smoke-by window a line gets from its cigar, else Settings. */
  private lineWindow(line: Pick<Line, "cigar" | "newCigar">): { window: WindowInput } {
    const cigar = line.cigar === NEW ? line.newCigar : this.index.cigars.get(line.cigar);
    return { window: windowInput(defaultWindow(cigar, this.index.data.settings)) };
  }

  private newLine(cigar = ""): Line {
    const picked = cigar || (this.index.data.cigars.length ? "" : NEW);
    return {
      ...this.lineGoal({ cigar: picked, newCigar: {} }),
      goalTyped: false,
      ...this.lineWindow({ cigar: picked, newCigar: {} }),
      windowTyped: false,
      key: nextKey++,
      product_url: "",
      cigar: picked,
      newCigar: {},
      packaging: "box",
      packs: "1",
      pack_size: "",
      quantity: "",
      quantityTyped: false,
      price_total: "",
      box_code: "",
      box_date: "",
      gifted_by: "",
      notes: "",
      places: [{ humidor_id: this.defaultHumidor(), shelf: "", compartment: "", quantity: "", to: "", boxed: false }],
    };
  }

  // ----- state ---------------------------------------------------------------

  private setOrder<K extends keyof OrderForm>(key: K, value: OrderForm[K]) {
    this._order = { ...this._order, [key]: value };
  }

  private setLine(i: number, change: Partial<Line>) {
    this._lines = this._lines.map((line, j) => {
      if (j !== i) return line;
      let next = { ...line, ...change };
      if (("cigar" in change || "newCigar" in change) && !next.goalTyped) {
        next = { ...next, ...this.lineGoal(next) };
      }
      if (("cigar" in change || "newCigar" in change) && !next.windowTyped) {
        next = { ...next, ...this.lineWindow(next) };
      }
      // Packs × sticks per pack fills the stick count until it is typed.
      if (("packs" in change || "pack_size" in change || "packaging" in change) && !next.quantityTyped) {
        const size = int(next.pack_size);
        if (PACKED.includes(next.packaging) && size) {
          next.quantity = String((int(next.packs) || 1) * size);
        }
      }
      // One row follows the stick count until the user splits it.
      if (next.quantity !== line.quantity && next.places.length === 1) {
        next = { ...next, places: [{ ...next.places[0], quantity: next.quantity }] };
      }
      return next;
    });
  }

  private setPlace(i: number, k: number, change: Partial<Place>) {
    const line = this._lines[i];
    this.setLine(i, { places: line.places.map((p, j) => (j === k ? { ...p, ...change } : p)) });
  }

  private addPlace(i: number, given: boolean) {
    const line = this._lines[i];
    const placed = line.places.reduce((n, p) => n + int(p.quantity), 0);
    let rest = Math.max(0, int(line.quantity) - placed);
    let places = line.places;
    // Giving away a pack: take it from the single row that holds everything.
    if (given && !rest && places.length === 1) {
      const size = PACKED.includes(line.packaging) ? int(line.pack_size) : 0;
      const take = size && size < int(places[0].quantity) ? size : 1;
      if (int(places[0].quantity) > take) {
        places = [{ ...places[0], quantity: String(int(places[0].quantity) - take) }];
        rest = take;
      }
    }
    const humidor = given ? GIVEN : (line.places.find((p) => p.humidor_id !== GIVEN)?.humidor_id ?? this.defaultHumidor());
    this.setLine(i, {
      places: [...places, { humidor_id: humidor, shelf: "", compartment: "", quantity: rest ? String(rest) : "", to: "", boxed: false }],
    });
  }

  private removePlace(i: number, k: number) {
    this.setLine(i, { places: this._lines[i].places.filter((_, j) => j !== k) });
  }

  private addLine = () => {
    this._lines = [...this._lines, this.newLine()];
    this.updateComplete.then(() => {
      const cards = this.renderRoot.querySelectorAll(".line");
      cards[cards.length - 1]?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  private removeLine(i: number) {
    this._lines = this._lines.filter((_, j) => j !== i);
  }

  // ----- render --------------------------------------------------------------

  private input(
    value: string,
    onInput: (v: string) => void,
    title: string,
    type = "text",
    extra: Record<string, string> = {},
  ) {
    return html`<label class="field ${extra.class ?? ""}">
      ${title}
      <input
        type=${type}
        inputmode=${extra.inputmode ?? (type === "number" ? "decimal" : "text")}
        placeholder=${extra.placeholder ?? ""}
        min=${extra.min ?? ""}
        step=${extra.step ?? "any"}
        .value=${value}
        @input=${(e: InputEvent) => onInput((e.target as HTMLInputElement).value)}
      />
    </label>`;
  }

  private orderInput(key: keyof OrderForm, title: string, type = "text", extra: Record<string, string> = {}) {
    return this.input(this._order[key], (v) => this.setOrder(key, v), title, type, extra);
  }

  private lineInput(i: number, key: keyof Line, title: string, type = "text", extra: Record<string, string> = {}) {
    return this.input(this._lines[i][key] as string, (v) => this.setLine(i, { [key]: v }), title, type, extra);
  }

  render() {
    const o = this._order;
    const humidors = this.index.shownHumidors();
    if (!humidors.length) {
      return html`<div class="card">
        <p>${t("purchase.noHumidor")}</p>
        <button class="primary" @click=${() => navigate(this, { view: "humidor-form" })}>${t("purchase.addHumidor")}</button>
      </div>`;
    }
    const domain = this._lines.map((l) => domainOf(l.product_url)).find(Boolean);
    const linkStore = domain
      ? this.index.data.stores.find((s) => (s.website ?? "").replace(/^www\./, "") === domain)
      : undefined;
    const many = this._lines.length > 1;
    const total = this._lines.reduce((n, l) => n + (l.packaging === "gift" ? 0 : parseFloat(l.price_total) || 0), 0);
    const sticks = this._lines.reduce((n, l) => n + int(l.quantity), 0);

    return html`
      <div class="card">
        <h3>${t("purchase.whereFrom")}</h3>
        <div class="fields">
          <label class="field">
            ${t("purchase.store")}
            <select @change=${(e: Event) => this.setOrder("store", (e.target as HTMLSelectElement).value)}>
              <option value=${AUTO} ?selected=${o.store === AUTO}>
                ${domain
                  ? linkStore
                    ? t("purchase.storeFromLink", { name: linkStore.name })
                    : t("purchase.storeNewFromLink", { domain })
                  : t("common.none")}
              </option>
              ${this.index.data.stores.map((s) => html`<option value=${s.id} ?selected=${o.store === s.id}>${s.name}</option>`)}
              <option value=${NEW} ?selected=${o.store === NEW}>${t("purchase.newStore")}</option>
            </select>
          </label>
          ${this.orderInput("order_number", t("purchase.orderNumber"))}
          ${o.store === NEW
            ? html`${this.orderInput("new_store_name", t("purchase.storeName"))}
                <label class="field">
                  ${t("purchase.kind")}
                  <select @change=${(e: Event) => this.setOrder("new_store_kind", (e.target as HTMLSelectElement).value)}>
                    ${STORE_KINDS.map((k) => html`<option value=${k} ?selected=${o.new_store_kind === k}>${enumLabel("storeKind", k)}</option>`)}
                  </select>
                </label>`
            : nothing}
          ${this.orderInput("ordered_on", t("purchase.ordered"), "date")} ${this.orderInput("received_on", t("purchase.received"), "date")}
          ${this.orderInput("into_humidor_on", t("purchase.intoHumidor"), "date")} ${this.orderInput("currency", t("purchase.currency"))}
        </div>
      </div>

      ${this._lines.map((line, i) => this.renderLine(line, i, many))}

      <button class="add-line" @click=${this.addLine}>${t("purchase.addAnother")}</button>

      ${many
        ? html`<div class="card summary row">
            <span class="grow">${t("common.cigars", { count: this._lines.length })} · ${t("common.sticks", { count: sticks })}</span>
            ${total ? html`<strong>${money(this.hass, total, o.currency)}</strong>` : nothing}
          </div>`
        : nothing}
      ${this._error ? html`<div class="error-box">${this._error}</div>` : nothing}
      <div class="actions">
        <button @click=${() => back(this)}>${t("common.cancel")}</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>
          ${many ? t("purchase.saveOrder") : t("purchase.savePurchase")}
        </button>
      </div>
    `;
  }

  // ----- fill from link ----------------------------------------------------

  private setLink(i: number, change: Partial<LinkState>) {
    const current = this._lines[i].link ?? { busy: false, error: "", ticks: {} as Record<LinkPart, boolean> };
    this._lines = this._lines.map((l, j) => (j === i ? { ...l, link: { ...current, ...change } } : l));
  }

  private async readLink(i: number) {
    const url = this._lines[i].product_url.trim();
    if (!/^https?:\/\//i.test(url)) return this.setLink(i, { error: t("purchase.pasteHttps"), found: undefined });
    this.setLink(i, { busy: true, error: "", found: undefined });
    try {
      const found = await api.readLink(this.hass, url);
      const line = this._lines[i];
      const ticks: Record<LinkPart, boolean> = {
        store: this._order.store === AUTO && !!(found.store_id || found.store_name),
        cigar: !!(found.cigar_id || found.cigar.brand) && (line.cigar === "" || line.cigar === NEW),
        pack: !!found.packaging && !line.quantityTyped,
        price: found.price != null && !line.price_total,
        image: false,
      };
      this.setLink(i, { busy: false, found, ticks });
    } catch (err) {
      this.setLink(i, { busy: false, error: errorText(err) });
    }
  }

  /** Put the ticked suggestions into the form. Nothing is saved until Save. */
  private async applyLink(i: number) {
    const state = this._lines[i].link;
    const f = state?.found;
    if (!state || !f) return;
    const ticks = state.ticks;
    const line = this._lines[i];
    const change: Partial<Line> = {};
    if (ticks.cigar) {
      if (f.cigar_id) {
        change.cigar = f.cigar_id;
      } else {
        const values: CigarValues = { ...line.newCigar };
        for (const [k, v] of Object.entries(f.cigar)) {
          const key = k as keyof CigarValues;
          if (v != null && v !== "" && (values[key] == null || values[key] === "")) (values as any)[key] = v;
        }
        change.cigar = NEW;
        change.newCigar = values;
      }
    }
    if (ticks.pack && f.packaging) {
      change.packaging = f.packaging;
      if (f.packaging === "single") {
        change.quantity = "1";
      } else if (f.pack_size) {
        change.pack_size = String(f.pack_size);
        change.packs = line.packs || "1";
      }
    }
    if (ticks.price && f.price != null) change.price_total = String(f.price);
    this.setLine(i, change);
    if (ticks.price && f.currency && f.currency !== this._order.currency) {
      const otherPrices = this._lines.some((l, j) => j !== i && l.price_total);
      if (!otherPrices) this.setOrder("currency", f.currency);
    }
    if (ticks.store && this._order.store === AUTO) {
      if (f.store_id) this.setOrder("store", f.store_id);
      else if (f.store_name) {
        this._order = {
          ...this._order,
          store: NEW,
          new_store_name: f.store_name,
          new_store_kind: "online",
          new_store_website: f.facts.domain ?? "",
        };
      }
    }
    if (ticks.image && f.image_url && (change.cigar ?? line.cigar) === NEW) {
      this.setLink(i, { busy: true });
      try {
        const photo = await api.linkImage(this.hass, f.image_url);
        const current = this._lines[i];
        this.setLine(i, {
          newCigar: { ...current.newCigar, photo_ids: [...(current.newCigar.photo_ids ?? []), photo.id] },
        });
        this.setLink(i, { busy: false, found: undefined });
      } catch (err) {
        this.setLink(i, { busy: false, error: t("purchase.pictureFailed", { error: errorText(err) }), found: undefined });
      }
      return;
    }
    this.setLink(i, { found: undefined });
  }

  private renderLink(line: Line, i: number) {
    const state = line.link;
    const f = state?.found;
    const button = html`<div class="wide row link-row">
      <button class="link" ?disabled=${!line.product_url.trim() || state?.busy} @click=${() => this.readLink(i)}>
        ${state?.busy ? t("purchase.reading") : t("purchase.fillFromLink")}
      </button>
      <span class="muted small">${t("purchase.fillFromLinkHint")}</span>
    </div>`;
    if (!f) {
      return html`${button}${state?.error ? html`<div class="wide error-box">${state.error}</div>` : nothing}`;
    }
    const tick = (part: LinkPart, text: unknown, disabled = false) => html`<label class="tick">
      <input
        type="checkbox"
        .checked=${state!.ticks[part] && !disabled}
        ?disabled=${disabled}
        @change=${(e: Event) => this.setLink(i, { ticks: { ...state!.ticks, [part]: (e.target as HTMLInputElement).checked } })}
      />
      <span>${text}</span>
    </label>`;
    const existing = f.cigar_id ? this.index.cigars.get(f.cigar_id) : undefined;
    const storeName = f.store_id ? this.index.stores.get(f.store_id)?.name : f.store_name;
    const c = f.cigar;
    const cigarText = existing
      ? html`${t("purchase.foundCigar")} <strong>${cigarName(existing)}</strong> ${t("purchase.foundAlready")}`
      : html`${t("purchase.foundNewCigar")} <strong>${[c.brand, c.line].filter(Boolean).join(" ")}</strong>${c.shape ? `, ${enumLabel("shape", c.shape)}` : ""}${c.length_mm && c.ring_gauge ? `, ${lengthText(this.hass, this.index.settings, c.length_mm)} × ${c.ring_gauge}` : ""}`;
    const willBeNew = !f.cigar_id && (state!.ticks.cigar || line.cigar === NEW);
    return html`<div class="wide found">
      <div class="muted small">${t("purchase.foundOn", { domain: f.facts.domain, name: f.name || f.facts.product_name })}</div>
      ${storeName ? tick("store", html`${t("purchase.foundStore")} <strong>${storeName}</strong>${f.store_id ? "" : ` ${t("purchase.foundNew")}`}`, this._order.store !== AUTO) : nothing}
      ${c.brand || existing ? tick("cigar", cigarText) : nothing}
      ${f.packaging ? tick("pack", f.pack_size && f.packaging !== "single"
            ? t("purchase.packOf", { packaging: enumLabel("packaging", f.packaging), size: f.pack_size })
            : enumLabel("packaging", f.packaging)) : nothing}
      ${f.price != null ? tick("price", html`${t("purchase.foundPrice")} <strong>${money(this.hass, f.price, f.currency ?? this._order.currency)}</strong>`) : nothing}
      ${f.image_url ? tick("image", willBeNew ? t("purchase.useStorePicture") : t("purchase.useStorePictureNewOnly"), !willBeNew) : nothing}
      <div class="row">
        <button class="link" @click=${() => this.setLink(i, { found: undefined })}>${t("purchase.dismiss")}</button>
        <span class="grow"></span>
        <button class="primary" ?disabled=${state!.busy} @click=${() => this.applyLink(i)}>${state!.busy ? t("purchase.fetchingPicture") : t("purchase.useThese")}</button>
      </div>
      <div class="muted small">${t("purchase.foundHintPurchase")}</div>
    </div>`;
  }

  private renderLine(line: Line, i: number, many: boolean) {
    const cigars = [...this.index.data.cigars].sort((a, b) => cigarName(a).localeCompare(cigarName(b)));
    const quantity = int(line.quantity);
    const placed = line.places.reduce((n, p) => n + int(p.quantity), 0);
    const price = parseFloat(line.price_total);
    const packed = PACKED.includes(line.packaging);
    const hasGiven = line.places.some((p) => p.humidor_id === GIVEN);

    return html`
      <div class="card line">
        <div class="row head">
          <h3 class="grow">${many ? t("purchase.cigarN", { n: i + 1 }) : t("purchase.cigar")}</h3>
          ${many
            ? html`<button class="link danger" @click=${() => this.removeLine(i)}>${t("common.remove")}</button>`
            : nothing}
        </div>
        <div class="fields">
          ${this.lineInput(i, "product_url", t("purchase.productLink"), "url", { class: "wide", placeholder: "https://…", inputmode: "url" })}
          ${this.renderLink(line, i)}
          <label class="field wide">
            ${t("purchase.cigarRequired")}
            <select @change=${(e: Event) => this.setLine(i, { cigar: (e.target as HTMLSelectElement).value })}>
              <option value="" ?selected=${line.cigar === ""} disabled>${t("purchase.pickCigar")}</option>
              ${cigars.map((c) => html`<option value=${c.id} ?selected=${line.cigar === c.id}>${cigarName(c)}</option>`)}
              <option value=${NEW} ?selected=${line.cigar === NEW}>${t("purchase.newCigar")}</option>
            </select>
          </label>
        </div>
        ${line.cigar === NEW
          ? html`<vitola-cigar-fields
              scan
              .hass=${this.hass}
              .settings=${this.index.settings}
              .values=${line.newCigar}
              @use-cigar=${(e: CustomEvent<string>) => this.setLine(i, { cigar: e.detail })}
              @change=${(e: Event) => this.setLine(i, { newCigar: (e.target as any).values })}
            ></vitola-cigar-fields>`
          : nothing}

        <div class="fields">
          <label class="field">
            ${t("purchase.packaging")}
            <select @change=${(e: Event) => this.setLine(i, { packaging: (e.target as HTMLSelectElement).value })}>
              ${PACKAGING.map((p) => html`<option value=${p} ?selected=${line.packaging === p}>${enumLabel("packaging", p)}</option>`)}
            </select>
          </label>
          ${packed
            ? html`${this.lineInput(i, "packs", t(PLURAL[line.packaging]), "number", { min: "1", step: "1", inputmode: "numeric" })}
                ${this.lineInput(i, "pack_size", t(PER[line.packaging]), "number", { min: "1", step: "1", inputmode: "numeric" })}`
            : nothing}
          ${this.input(
            line.quantity,
            (v) => this.setLine(i, { quantity: v, quantityTyped: v !== "" }),
            t("purchase.sticksRequired"),
            "number",
            { min: "1", step: "1", inputmode: "numeric" },
          )}
          ${line.packaging === "gift"
            ? this.lineInput(i, "gifted_by", t("purchase.giftFrom"))
            : this.lineInput(i, "price_total", t("purchase.price"), "number", { min: "0" })}
          ${line.packaging === "box"
            ? html`${this.lineInput(i, "box_code", t("purchase.boxCode"))} ${this.lineInput(i, "box_date", t("purchase.boxDate"), "date")}`
            : nothing}
          ${goalField(t("purchase.restGoal"), { amount: line.aging_goal, unit: line.aging_goal_unit }, (amount, unit) =>
            this.setLine(i, { aging_goal: amount, aging_goal_unit: unit, goalTyped: true }),
          )}
          ${windowField(
            t("purchase.smokeWithin"),
            line.window,
            (window) => this.setLine(i, { window, windowTyped: true }),
            t("purchase.smokeBy"),
          )}
        </div>
        ${!isNaN(price) && quantity
          ? html`<div class="muted">${t("purchase.perStick", { price: money(this.hass, price / quantity, this._order.currency) })}</div>`
          : nothing}
        ${this.readyHint(line)}

        <h4>${t("purchase.putThemIn")}</h4>
        ${line.places.map((p, k) => this.renderPlace(i, k, p, line.places.length))}
        <div class="row">
          <span class="grow muted ${quantity && placed !== quantity ? "bad" : ""}">
            ${quantity ? t("purchase.placed", { placed, quantity }) : ""}
          </span>
          <button class="link" @click=${() => this.addPlace(i, false)}>${t("purchase.split")}</button>
          ${hasGiven ? nothing : html`<button class="link" @click=${() => this.addPlace(i, true)}>${t("purchase.giveSomeAway")}</button>`}
        </div>
        ${this.lineInput(i, "notes", t("purchase.notes"), "text", { class: "wide" })}
      </div>
    `;
  }

  /** "Ready to smoke on Jul 1 (6 months)" for the goal on a line, and "Smoke by Jul 1, 2028" for its window. */
  private readyHint(line: Line) {
    const goal = goalValues(line.aging_goal, line.aging_goal_unit);
    const o = this._order;
    const start = o.into_humidor_on || o.received_on || o.ordered_on || today();
    const end = smokeByOn({ into_humidor_on: start, ...goal, ...windowValues(line.window) } as Purchase);
    const smokeBy = end ? t("purchase.smokeByHint", { date: dateText(this.hass, end) }) : "";
    if (!goal.aging_goal) return smokeBy ? html`<div class="muted">${smokeBy}</div>` : nothing;
    const ready = addGoal(new Date(start + "T00:00:00"), goal.aging_goal, goal.aging_goal_unit);
    const iso = `${ready.getFullYear()}-${String(ready.getMonth() + 1).padStart(2, "0")}-${String(ready.getDate()).padStart(2, "0")}`;
    return html`<div class="muted">
      ${t("purchase.readyHint", { date: dateText(this.hass, iso), goal: goalText(goal.aging_goal, goal.aging_goal_unit) })}
      ${smokeBy ? html`· ${smokeBy}` : nothing}
    </div>`;
  }

  private renderPlace(i: number, k: number, p: Place, count: number) {
    const humidors = this.index.shownHumidors();
    const humidor = this.index.humidors.get(p.humidor_id);
    const given = p.humidor_id === GIVEN;
    const otherGiven = this._lines[i].places.some((q, j) => j !== k && q.humidor_id === GIVEN);
    return html`<div class="placement">
      <label class="field">
        ${given ? t("purchase.where") : t("purchase.humidor")}
        <select @change=${(e: Event) => this.setPlace(i, k, { humidor_id: (e.target as HTMLSelectElement).value, shelf: "", compartment: "" })}>
          ${humidors.map((h) => html`<option value=${h.id} ?selected=${h.id === p.humidor_id}>${h.name}</option>`)}
          ${otherGiven ? nothing : html`<option value=${GIVEN} ?selected=${given}>${t("purchase.givenAway")}</option>`}
        </select>
      </label>
      ${given
        ? html`<label class="field">
            ${t("purchase.to")}
            <input
              placeholder=${t("purchase.toPlaceholder")}
              .value=${p.to}
              @input=${(e: InputEvent) => this.setPlace(i, k, { to: (e.target as HTMLInputElement).value })}
            />
          </label>`
        : humidor?.shelves.length
          ? spotSelect(humidor, p, (spot) => this.setPlace(i, k, spot))
          : html`<span></span>`}
      <label class="field qty">
        ${t("purchase.sticks")}
        <input
          type="number"
          inputmode="numeric"
          min="1"
          .value=${p.quantity}
          @input=${(e: InputEvent) => this.setPlace(i, k, { quantity: (e.target as HTMLInputElement).value })}
        />
      </label>
      ${count > 1
        ? html`<button class="link danger remove" aria-label=${t("common.remove")} @click=${() => this.removePlace(i, k)}>✕</button>`
        : nothing}
      ${!given && this._lines[i].packaging === "box"
        ? html`<label class="check in-box">
            <input type="checkbox" .checked=${p.boxed} @change=${(e: Event) => this.setPlace(i, k, { boxed: (e.target as HTMLInputElement).checked })} />
            ${t("purchase.keepInBox")}
          </label>`
        : nothing}
    </div>`;
  }

  // ----- save ----------------------------------------------------------------

  /** The order line to send, or an error message for the user. */
  private toLine(line: Line, i: number, storeId: string | null): OrderLine | string {
    const o = this._order;
    const which = (text: string) => (this._lines.length > 1 ? t("purchase.lineError", { n: i + 1, error: text }) : text);
    if (!line.cigar) return which(t("purchase.pickOrNew"));
    if (line.cigar === NEW && !line.newCigar.brand?.trim()) return which(t("purchase.newNeedsBrand"));
    const quantity = int(line.quantity);
    if (quantity < 1) return which(t("purchase.howManySticks"));

    const num = (v: string) => (v.trim() === "" ? null : Number(v));
    const placements: Placement[] = line.places
      .filter((p) => p.humidor_id !== GIVEN)
      .map((p) => ({
        humidor_id: p.humidor_id,
        shelf: p.shelf || null,
        compartment: (p.shelf && p.compartment) || null,
        quantity: int(p.quantity),
        boxed: line.packaging === "box" && p.boxed,
      }));
    const given = line.places.find((p) => p.humidor_id === GIVEN);
    return {
      purchase: {
        cigar_id: line.cigar === NEW ? "new" : line.cigar,
        store_id: storeId,
        product_url: line.product_url.trim() || null,
        order_number: o.order_number,
        packaging: line.packaging,
        pack_size: PACKED.includes(line.packaging) ? num(line.pack_size) : null,
        quantity,
        price_total: line.packaging === "gift" ? null : num(line.price_total),
        currency: o.currency.trim() || null,
        ordered_on: o.ordered_on || null,
        received_on: o.received_on || null,
        into_humidor_on: o.into_humidor_on || null,
        box_code: line.packaging === "box" ? line.box_code : "",
        box_date: line.packaging === "box" ? line.box_date || null : null,
        gifted_by: line.packaging === "gift" ? line.gifted_by : "",
        notes: line.notes,
        ...goalValues(line.aging_goal, line.aging_goal_unit),
        ...windowValues(line.window),
      },
      placements,
      ...(line.cigar === NEW ? { new_cigar: line.newCigar as Record<string, unknown> } : {}),
      ...(given ? { given_away: { quantity: int(given.quantity), to: given.to.trim() } } : {}),
    };
  }

  private save = async () => {
    const o = this._order;
    this._error = "";
    if (o.store === NEW && !o.new_store_name.trim()) return void (this._error = t("purchase.newStoreNeedsName"));
    const storeId = o.store === NEW || o.store === AUTO ? null : o.store;
    const lines: OrderLine[] = [];
    for (const [i, line] of this._lines.entries()) {
      const result = this.toLine(line, i, storeId);
      if (typeof result === "string") return void (this._error = result);
      lines.push(result);
    }

    this._busy = true;
    try {
      if (o.store === NEW) {
        const store = await api.create<{ id: string }>(this.hass, "store", {
          name: o.new_store_name,
          kind: o.new_store_kind,
          ...(o.new_store_website ? { website: o.new_store_website } : {}),
        });
        lines.forEach((l) => (l.purchase.store_id = store.id));
        // A retry after a failed save must not create the store twice.
        this._order = { ...o, store: store.id };
      }
      const { purchases } = await api.addOrder(this.hass, lines);
      // Replace the form in history so Back skips it.
      const cigarIds = new Set(purchases.map((p) => p.cigar_id));
      navigate(this, cigarIds.size === 1 ? { view: "cigar", id: purchases[0].cigar_id } : { view: "humidors" }, true);
    } catch (err) {
      this._error = errorText(err);
    } finally {
      this._busy = false;
    }
  };

  static styles = [
    shared,
    css`
      .link-row {
        margin: -6px 0 10px;
        gap: 4px;
        flex-wrap: wrap;
      }
      .link-row .link {
        padding-left: 0;
      }
      .small {
        font-size: 13px;
      }
      .found {
        border: 1px solid var(--divider-color);
        border-radius: 8px;
        padding: 10px 12px;
        margin-bottom: 12px;
        display: flex;
        flex-direction: column;
        gap: 6px;
      }
      .found .tick {
        display: flex;
        align-items: flex-start;
        gap: 8px;
        cursor: pointer;
      }
      .found .tick input {
        width: 18px;
        height: 18px;
        margin: 1px 0 0;
        flex: none;
      }
      h3 {
        margin: 0 0 8px;
      }
      .head h3 {
        margin: 0;
      }
      .head {
        margin-bottom: 8px;
      }
      h4 {
        margin: 16px 0 4px;
      }
      .placement {
        display: grid;
        grid-template-columns: 1fr 1fr 80px auto;
        gap: 8px;
        align-items: end;
      }
      .check {
        display: flex;
        align-items: center;
        gap: 8px;
        min-height: 44px;
        cursor: pointer;
      }
      .check input {
        width: 20px;
        height: 20px;
        min-height: 0;
        margin: 0;
        flex: none;
      }
      .in-box {
        grid-column: 1 / -1;
        margin: -4px 0 8px;
      }
      .remove {
        margin-bottom: 14px;
      }
      .add-line {
        width: 100%;
        margin-bottom: 16px;
      }
      .summary {
        align-items: center;
      }
      @media (max-width: 450px) {
        .placement {
          grid-template-columns: 1fr 1fr;
        }
      }
    `,
  ];
}
define("vitola-purchase-form", VitolaPurchaseForm);
