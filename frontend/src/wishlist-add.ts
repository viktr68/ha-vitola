// "Add a cigar" to the wishlist: pick a cigar or make a new one (the same fields as
// Add purchase), with an optional note, priority, link and quantity. "Fill from link"
// reads the product page only on the user's click, exactly as in Add purchase (SPEC §8).

import { define } from "./define";
import { LitElement, html, css, nothing } from "lit";
import { api, type Hass, type Index, type LinkSuggestion } from "./api";
import type { CigarValues } from "./cigar-fields";
import "./cigar-fields";
import { cigarName, errorText, label } from "./format";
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
      this._linkError = "Paste a link starting with https://";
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
        this._linkError = `The picture couldn't be fetched: ${errorText(err)}`;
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
      <div class="muted small">Found on ${f.facts.domain}: “${f.name || f.facts.product_name}”. Tick what to use:</div>
      ${c.brand || existing
        ? tick(
            this._useCigar,
            (v) => (this._useCigar = v),
            existing
              ? html`Cigar: <strong>${cigarName(existing)}</strong> (already in Vitola)`
              : html`New cigar: <strong>${[c.brand, c.line].filter(Boolean).join(" ")}</strong>${c.shape ? `, ${label(c.shape)}` : ""}${c.length_mm && c.ring_gauge ? `, ${c.length_mm} mm × ${c.ring_gauge}` : ""}`,
          )
        : html`<div class="muted small">No cigar details on that page.</div>`}
      ${f.image_url
        ? tick(this._usePicture, (v) => (this._usePicture = v), html`Use the store's picture as a cigar photo${willBeNew ? "" : " (only for a new cigar)"}`, !willBeNew)
        : nothing}
      <div class="row">
        <button class="link" @click=${() => (this._found = undefined)}>Dismiss</button>
        <span class="grow"></span>
        <button class="primary" ?disabled=${this._reading} @click=${() => this.useFound()}>${this._reading ? "Fetching picture…" : "Use these"}</button>
      </div>
      <div class="muted small">The form is only filled in; nothing is saved until you save.</div>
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
            Product link
            <input type="url" inputmode="url" placeholder="https://… (optional)" .value=${this._url} @input=${(e: InputEvent) => (this._url = (e.target as HTMLInputElement).value)} />
          </label>
          <div class="wide row link-row">
            <button class="link" ?disabled=${!this._url.trim() || this._reading} @click=${() => this.readLink()}>
              ${this._reading ? "Reading…" : "Fill from link"}
            </button>
            <span class="muted small">Vitola opens this one page and reads its public product details.</span>
          </div>
          ${this._linkError ? html`<div class="wide error-box">${this._linkError}</div>` : nothing}
          ${this._found ? this.renderFound(this._found) : nothing}
          <label class="field wide">
            Cigar *
            <select @change=${(e: Event) => (this._cigar = (e.target as HTMLSelectElement).value)}>
              <option value="" ?selected=${this._cigar === ""} disabled>Pick a cigar</option>
              ${cigars.map(
                (c) => html`<option value=${c.id} ?selected=${this._cigar === c.id}>
                  ${cigarName(c)}${activeEntry(this.index, c.id) ? " (on the wishlist)" : ""}
                </option>`,
              )}
              <option value=${NEW} ?selected=${this._cigar === NEW}>New cigar…</option>
            </select>
          </label>
          ${already ? html`<div class="wide muted small">Already on the wishlist; saving changes its entry.</div>` : nothing}
        </div>
        ${this._cigar === NEW
          ? html`<vitola-cigar-fields
              .hass=${this.hass}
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
            Note
            <textarea placeholder="Why, or who recommended it" .value=${this._note} @input=${(e: InputEvent) => (this._note = (e.target as HTMLTextAreaElement).value)}></textarea>
          </label>
          <div class="field wide">
            Priority
            ${segmented(PRIORITIES, this._priority, (p) => (this._priority = p ?? "normal"), { clearable: false })}
          </div>
          <label class="field">
            How many you'd like
            <input type="number" inputmode="numeric" min="1" placeholder="Optional" .value=${this._quantity} @input=${(e: InputEvent) => (this._quantity = (e.target as HTMLInputElement).value)} />
          </label>
        </div>
      </div>

      ${this._error ? html`<div class="error-box">${this._error}</div>` : nothing}
      <div class="actions">
        <button @click=${() => back(this)}>Cancel</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>Add to wishlist</button>
      </div>
    `;
  }

  private save = async () => {
    this._error = "";
    if (!this._cigar) return void (this._error = "Pick a cigar or add a new one.");
    if (this._cigar === NEW && !this._newCigar.brand?.trim()) return void (this._error = "The new cigar needs a brand.");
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
