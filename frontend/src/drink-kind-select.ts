// The kinds of drink as options, grouped by family (SPEC §13.3): for the form's question and for Settings.

import { html } from "lit";
import type { Index } from "./api";
import { capital, drinkKinds, kindFamilies, kindTitle } from "./drinks-api";
import { messageText } from "./format";

/** A select over the kinds. `empty` is the text of the first, empty choice. */
export function kindSelect(index: Index, value: string | null, label: string, empty: string, change: (kind: string | null) => void) {
  const option = (kind: string) => html`<option value=${kind} ?selected=${kind === value}>${kindTitle(kind)}</option>`;
  return html`<select class="grow" aria-label=${label} @change=${(e: Event) => change((e.target as HTMLSelectElement).value || null)}>
    <option value="" ?selected=${!value}>${empty}</option>
    ${kindFamilies(drinkKinds(index)).map((group) =>
      // "Other" is in no family.
      group.family === "other"
        ? group.kinds.map(option)
        : html`<optgroup label=${capital(messageText({ key: `drink.family_${group.family}` }))}>${group.kinds.map(option)}</optgroup>`,
    )}
  </select>`;
}
