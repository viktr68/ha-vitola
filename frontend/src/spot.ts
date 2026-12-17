// Where in a humidor sticks sit: a shelf, and optionally a compartment on it.
// One select covers both, so a placement stays one field wide on a phone.

import { html, nothing } from "lit";
import type { Humidor } from "./api";
import { t } from "./i18n/index.ts";

export interface Spot {
  shelf: string;
  compartment: string;
}

const SEP = "\u001f";

const value = (shelf: string, compartment: string) => `${shelf}${SEP}${compartment}`;

export function parseSpot(raw: string): Spot {
  const [shelf = "", compartment = ""] = raw.split(SEP);
  return { shelf, compartment };
}

export const compartmentsOf = (humidor: Humidor | undefined, shelf: string | null | undefined): string[] =>
  (shelf && humidor?.compartments?.[shelf]) || [];

/** "Upper · Left", "Upper", or "" for no shelf. */
export const spotText = (shelf: string | null | undefined, compartment: string | null | undefined): string =>
  [shelf, shelf ? compartment : null].filter(Boolean).join(" · ");

/** A "Shelf" select listing each shelf followed by its compartments; nothing when the humidor has no shelves. */
export function spotSelect(
  humidor: Humidor | undefined,
  spot: Spot,
  onChange: (spot: Spot) => void,
) {
  if (!humidor?.shelves.length) return nothing;
  const current = value(spot.shelf, spot.shelf ? spot.compartment : "");
  return html`<label class="field">
    ${t("humidors.shelf")}
    <select @change=${(e: Event) => onChange(parseSpot((e.target as HTMLSelectElement).value))}>
      <option value=${value("", "")} ?selected=${!spot.shelf}>${t("humidors.noShelf")}</option>
      ${humidor.shelves.map(
        (shelf) => html`<option value=${value(shelf, "")} ?selected=${current === value(shelf, "")}>${shelf}</option>
          ${compartmentsOf(humidor, shelf).map(
            (c) => html`<option value=${value(shelf, c)} ?selected=${current === value(shelf, c)}>${shelf} › ${c}</option>`,
          )}`,
      )}
    </select>
  </label>`;
}
