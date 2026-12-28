// "Add a cigar" to the wishlist: pick a cigar or make a new one (the same fields as
// Add purchase), with an optional note, priority, link and quantity. "Fill from link"
// reads the product page only on the user's click, exactly as in Add purchase (SPEC §8).

import { define } from "./define";
import { LitElement, html, css, nothing } from "lit";
import { api, type Hass, type Index, type LinkSuggestion } from "./api";
import type { CigarValues } from "./cigar-fields";
import "./cigar-fields";
import { cigarName, enumLabel, errorText, lengthText, t } from "./format";
import { back, navigate } from "./nav";
import { segmented } from "./segmented";
import { shared } from "./styles";
import { PRIORITIES, activeEntry, wishlistApi, type Priority } from "./wishlist-api";

const NEW = "__new__";

export class VitolaWishlistAdd extends LitElement {
  static properties = {
    hass: { attribute: false },
    index: { attribute: false },
    _cigar: { state: true },
    _newCigar: { state: true },
    _note: { state: true },
    _priority: { state: true },
    _url: { state: true },
    _quantity: { state: true },
    _found: { state: true },
    _useCigar: { state: true },
    _usePicture: { state: true },
    _reading: { state: true },
    _linkError: { state: true },
    _busy: { state: true },
    _error: { state: true },
  };
  hass!: Hass;
  index!: Index;
  _cigar = "";
  _newCigar: CigarValues = {};
  _note = "";
  _priority: Priority = "normal";
  _url = "";
  _quantity = "";
  _found?: LinkSuggestion;
  _useCigar = true;
  _usePicture = false;
  _reading = false;
  _linkError = "";
  _busy = false;
  _error = "";

  connectedCallback() {
    super.connectedCallback();
    if (!this._cigar && !this.index.data.cigars.length) this._cigar = NEW;
  }

  // ----- fill from link -------------------------------------------------------

  private async readLink() {
    const url = this._url.trim();
    if (!/^https?:\/\//i.test(url)) {
      this._linkError = t("purchase.pasteHttps");
      return;
    }
    this._reading = true;
    this._linkError = "";
    this._found = undefined;
    try {
      const found = await api.readLink(this.hass, url);
      this._found = found;
      this._useCigar = !!(found.cigar_id || found.cigar.brand) && (this._cigar === "" || this._cigar === NEW);
      this._usePicture = false;
    } catch (err) {
      this._linkError = errorText(err);
    } finally {
      this._reading = false;
    }
  }

  /** Put the ticked suggestions into the form. Nothing is saved until Save. */
  private async useFound() {
    const f = this._found;
    if (!f) return;
    if (this._useCigar) {
      if (f.cigar_id) {
        this._cigar = f.cigar_id;
      } else {
        const values: CigarValues = { ...this._newCigar };
        for (const [k, v] of Object.entries(f.cigar)) {
          const key = k as keyof CigarValues;
          if (v != null && v !== "" && (values[key] == null || values[key] === "")) (values as any)[key] = v;
        }
        this._cigar = NEW;
        this._newCigar = values;
      }
    }
    if (this._usePicture && f.image_url && this._cigar === NEW) {
      this._reading = true;
      try {
        const photo = await api.linkImage(this.hass, f.image_url);
        this._newCigar = { ...this._newCigar, photo_ids: [...(this._newCigar.photo_ids ?? []), photo.id] };
      } catch (err) {
        this._linkError = t("purchase.pictureFailed", { error: errorText(err) });
      } finally {
        this._reading = false;
      }
    }
    this._found = undefined;
  }

  private renderFound(f: LinkSuggestion) {
    const existing = f.cigar_id ? this.index.cigars.get(f.cigar_id) : undefined;
    const c = f.cigar;
    const willBeNew = !f.cigar_id && (this._useCigar || this._cigar === NEW);
    const tick = (checked: boolean, set: (v: boolean) => void, text: unknown, disabled = false) => html`<label class="tick">
      <input type="checkbox" .checked=${checked && !disabled} ?disabled=${disabled} @change=${(e: Event) => set((e.target as HTMLInputElement).checked)} />
      <span>${text}</span>
    </label>`;
    return html`<div class="wide found">
      <div class="muted small">${t("purchase.foundOn", { domain: f.facts.domain, name: f.name || f.facts.product_name })}</div>
      ${c.brand || existing
        ? tick(
            this._useCigar,
            (v) => (this._useCigar = v),
            existing
              ? html`${t("purchase.foundCigar")} <strong>${cigarName(existing)}</strong> ${t("purchase.foundAlready")}`
              : html`${t("purchase.foundNewCigar")} <strong>${[c.brand, c.line].filter(Boolean).join(" ")}</strong>${c.shape ? `, ${enumLabel("shape", c.shape)}` : ""}${c.length_mm && c.ring_gauge ? `, ${lengthText(this.hass, this.index.settings, c.length_mm)} × ${c.ring_gauge}` : ""}`,
          )
        : html`<div class="muted small">${t("purchase.foundNoDetails")}</div>`}
      ${f.image_url
        ? tick(this._usePicture, (v) => (this._usePicture = v), willBeNew ? t("purchase.useStorePicture") : t("purchase.useStorePictureNewOnly"), !willBeNew)
        : nothing}
      <div class="row">
        <button class="link" @click=${() => (this._found = undefined)}>${t("purchase.dismiss")}</button>
        <span class="grow"></span>
        <button class="primary" ?disabled=${this._reading} @click=${() => this.useFound()}>${this._reading ? t("purchase.fetchingPicture") : t("purchase.useThese")}</button>
      </div>
      <div class="muted small">${t("purchase.foundHint")}</div>
    </div>`;
  }

  // ----- form -------------------------------------------------------------------

  render() {
    const cigars = [...this.index.data.cigars].sort((a, b) => cigarName(a).localeCompare(cigarName(b)));
    const already = this._cigar && this._cigar !== NEW ? activeEntry(this.index, this._cigar) : undefined;
    return html`
      <div class="card">
        <div class="fields">
          <label class="field wide">
            ${t("wishlist.productLink")}
            <input type="url" inputmode="url" placeholder=${t("purchase.linkPlaceholder")} .value=${this._url} @input=${(e: InputEvent) => (this._url = (e.target as HTMLInputElement).value)} />
          </label>
          <div class="wide row link-row">
            <button class="link" ?disabled=${!this._url.trim() || this._reading} @click=${() => this.readLink()}>
              ${this._reading ? t("purchase.reading") : t("purchase.fillFromLink")}
            </button>
            <span class="muted small">${t("purchase.fillFromLinkHint")}</span>
          </div>
          ${this._linkError ? html`<div class="wide error-box">${this._linkError}</div>` : nothing}
          ${this._found ? this.renderFound(this._found) : nothing}
          <label class="field wide">
            ${t("wishlist.cigar")}
            <select @change=${(e: Event) => (this._cigar = (e.target as HTMLSelectElement).value)}>
              <option value="" ?selected=${this._cigar === ""} disabled>${t("wishlist.pickCigar")}</option>
              ${cigars.map(
                (c) => html`<option value=${c.id} ?selected=${this._cigar === c.id}>
                  ${activeEntry(this.index, c.id) ? t("wishlist.onWishlistOption", { name: cigarName(c) }) : cigarName(c)}
                </option>`,
              )}
              <option value=${NEW} ?selected=${this._cigar === NEW}>${t("wishlist.newCigar")}</option>
            </select>
          </label>
          ${already ? html`<div class="wide muted small">${t("wishlist.alreadyOn")}</div>` : nothing}
        </div>
        ${this._cigar === NEW
          ? html`<vitola-cigar-fields
              .hass=${this.hass}
              .settings=${this.index.settings}
              .values=${this._newCigar}
              scan
              @use-cigar=${(e: CustomEvent<string>) => (this._cigar = e.detail)}
              @change=${(e: Event) => (this._newCigar = (e.target as any).values)}
            ></vitola-cigar-fields>`
          : nothing}
      </div>

      <div class="card">
        <div class="fields">
          <label class="field wide">
            ${t("wishlist.note")}
            <textarea placeholder=${t("wishlist.notePlaceholder")} .value=${this._note} @input=${(e: InputEvent) => (this._note = (e.target as HTMLTextAreaElement).value)}></textarea>
          </label>
          <div class="field wide">
            ${t("wishlist.priority")}
            ${segmented(PRIORITIES, this._priority, (p) => (this._priority = p ?? "normal"), {
              clearable: false,
              label: (p) => enumLabel("priority", p),
            })}
          </div>
          <label class="field">
            ${t("wishlist.howMany")}
            <input type="number" inputmode="numeric" min="1" placeholder=${t("wishlist.optional")} .value=${this._quantity} @input=${(e: InputEvent) => (this._quantity = (e.target as HTMLInputElement).value)} />
          </label>
        </div>
      </div>

      ${this._error ? html`<div class="error-box">${this._error}</div>` : nothing}
      <div class="actions">
        <button @click=${() => back(this)}>${t("common.cancel")}</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>${t("wishlist.addToWishlist")}</button>
      </div>
    `;
  }

  private save = async () => {
    this._error = "";
    if (!this._cigar) return void (this._error = t("wishlist.pickOrNew"));
    if (this._cigar === NEW && !this._newCigar.brand?.trim()) return void (this._error = t("wishlist.newNeedsBrand"));
    const values = {
      note: this._note,
      priority: this._priority,
      product_url: this._url.trim() || null,
      quantity: parseInt(this._quantity, 10) || null,
    };
    this._busy = true;
    try {
      await wishlistApi.add(
        this.hass,
        this._cigar === NEW ? { new_cigar: this._newCigar as Record<string, unknown> } : { cigar_id: this._cigar },
        values,
      );
      // Replace the form in history so Back skips it.
      navigate(this, { view: "wishlist" }, true);
    } catch (err) {
      this._error = errorText(err);
    } finally {
      this._busy = false;
    }
  };

  static styles = [
    shared,
    css`
      .small {
        font-size: 13px;
      }
      .link-row {
        margin: -6px 0 12px;
        gap: 4px;
        flex-wrap: wrap;
      }
      .found {
        display: flex;
        flex-direction: column;
        gap: 8px;
        padding: 12px;
        margin-bottom: 12px;
        border-radius: 8px;
        background: var(--secondary-background-color);
      }
      .tick {
        display: flex;
        gap: 8px;
        align-items: flex-start;
        color: var(--primary-text-color);
        font-size: 14px;
      }
      .tick input {
        width: auto;
        margin-top: 2px;
      }
    `,
  ];
}
define("vitola-wishlist-add", VitolaWishlistAdd);
