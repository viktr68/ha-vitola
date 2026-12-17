// "Something like…" (SPEC §9k): the picker's question, and the way in from a cigar page.
// The server works out how alike cigars are (`like_cigar_id` on `vitola/suggest`).

import { define } from "./define";
import { LitElement, html, css, nothing } from "lit";
import type { Index } from "./api";
import { t } from "./format";
import { likeChoices } from "./like-api";
import { navigate } from "./nav";
import { shared } from "./styles";

/** Read once by the picker when it opens: start with this cigar as "Something like…". */
export const LIKE_KEY = "vitola-pick-like";

/** Open What should I smoke? with "Something like" this cigar. */
export function openPickLike(from: HTMLElement, cigarId: string): void {
  sessionStorage.setItem(LIKE_KEY, cigarId);
  navigate(from, { view: "pick" });
}

export class VitolaPickLike extends LitElement {
  static properties = {
    index: { attribute: false },
    value: { attribute: false },
  };
  index!: Index;
  value: string | null = null;

  private choose(id: string) {
    this.dispatchEvent(new CustomEvent("like-changed", { detail: id || null }));
  }

  render() {
    const choices = likeChoices(this.index);
    if (!choices.length) return nothing;
    return html`<h3>${t("like.question")}</h3>
      <select aria-label=${t("like.question")} @change=${(e: Event) => this.choose((e.target as HTMLSelectElement).value)}>
        <option value="" ?selected=${!this.value}>${t("like.anyCigar")}</option>
        ${choices.map((c) => html`<option value=${c.id} ?selected=${c.id === this.value}>${c.name}</option>`)}
      </select>
      <span class="muted hint">${t("like.questionHint")}</span>`;
  }

  static styles = [
    shared,
    css`
      select {
        width: 100%;
        min-height: 40px;
      }
      .hint {
        display: block;
        font-size: 13px;
        margin-top: 4px;
      }
    `,
  ];
}
define("vitola-pick-like", VitolaPickLike);
