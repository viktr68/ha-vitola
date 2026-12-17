// More like this (SPEC §9k): up to five other cigars in stock most alike this one, where their
// sticks are and why. The server ranks them (`vitola/suggest` with `like_cigar_id`), with the
// picker's own rules: never the cigar itself, no last sticks, best stick first.

import { define } from "./define";
import { LitElement, html, css, nothing } from "lit";
import type { Hass, Index } from "./api";
import { cigarName, errorText, t, textOf } from "./format";
import type { Message } from "./i18n/index.ts";
import { navigate } from "./nav";
import { openPickLike } from "./pick-like";
import type { Suggestion } from "./pick-view";
import "./photos";
import { shared } from "./styles";

const SHOWN = 5;

export interface LikeSuggestion extends Suggestion {
  similarity: number | null;
  like_reason: string | Message | null;
}

interface LikeResult {
  in_stock: number;
  suggestions: LikeSuggestion[];
  like?: { cigar_id: string; comparable: boolean };
}

export class VitolaCigarLike extends LitElement {
  static properties = {
    hass: { attribute: false },
    index: { attribute: false },
    cigarId: { attribute: false },
    _result: { state: true },
    _error: { state: true },
  };
  hass!: Hass;
  index!: Index;
  cigarId!: string;
  _result?: LikeResult;
  _error = "";
  private _asked = 0;

  protected updated(changed: Map<string, unknown>) {
    if (changed.has("index") || changed.has("cigarId")) this.load();
  }

  private async load() {
    const ask = ++this._asked;
    try {
      const result = await this.hass.callWS<LikeResult>({
        type: "vitola/suggest",
        like_cigar_id: this.cigarId,
        limit: SHOWN,
      });
      if (ask !== this._asked) return;
      this._result = result;
      this._error = "";
    } catch (err) {
      if (ask === this._asked) this._error = errorText(err);
    }
  }

  render() {
    if (this._error) return html`<div class="card"><h3>${t("like.title")}</h3><div class="error-box">${this._error}</div></div>`;
    const result = this._result;
    // Left out until asked, with nothing in stock, or when too little is known to compare.
    if (!result || !result.in_stock || !result.like?.comparable) return nothing;
    return html`<div class="card">
      <h3>${t("like.title")}</h3>
      ${result.suggestions.length
        ? result.suggestions.map((s) => this.renderRow(s))
        : html`<p class="muted">${t("like.nothingAlike")}</p>`}
      <p class="muted note">${t("like.howAlike")}</p>
      <div class="actions">
        <button class="link" @click=${() => openPickLike(this, this.cigarId)}>${t("like.askPicker")}</button>
      </div>
    </div>`;
  }

  private renderRow(s: LikeSuggestion) {
    const where = [s.humidor, s.shelf, s.compartment].filter(Boolean).join(" · ");
    const open = () => navigate(this, { view: "cigar", id: s.cigar_id });
    const cigar = this.index.cigars.get(s.cigar_id);
    return html`<div class="row like" role="button" tabindex="0" @click=${open} @keydown=${(e: KeyboardEvent) => e.key === "Enter" && open()}>
      ${s.photo_id
        ? html`<vitola-photo class="thumb" .hass=${this.hass} .photoId=${s.photo_id}></vitola-photo>`
        : html`<span class="thumb blank"></span>`}
      <div class="grow">
        <div class="name">${cigar ? cigarName(cigar) : s.cigar}</div>
        ${s.like_reason ? html`<div class="why">${textOf(s.like_reason)}</div>` : nothing}
        <div class="muted">${where}</div>
      </div>
    </div>`;
  }

  static styles = [
    shared,
    css`
      .like {
        display: flex;
        gap: 12px;
        align-items: flex-start;
        padding: 8px 0;
        cursor: pointer;
        border-bottom: 1px solid var(--divider-color);
      }
      .like:last-of-type {
        border-bottom: none;
      }
      .thumb {
        width: 44px;
        height: 44px;
        flex: none;
        pointer-events: none;
        border-radius: 8px;
        overflow: hidden;
      }
      .thumb.blank {
        background: var(--secondary-background-color);
      }
      .name {
        font-weight: 500;
      }
      .why {
        margin: 2px 0;
      }
      .note {
        font-size: 13px;
        margin: 12px 0 0;
      }
      .actions {
        margin-top: 4px;
      }
    `,
  ];
}
define("vitola-cigar-like", VitolaCigarLike);
