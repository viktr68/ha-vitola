import type en from "../en/journal.ts";
import type { Translated } from "../types.ts";

export default {
  emptyTitle: "Inga cigarrstunder än",
  emptyText: "Logga en cigarrstund av en cigarr ur din humidor, eller en du rökte någon annanstans.",
  logSmoke: "Logga en cigarrstund",
  search: "Sök cigarrer, anteckningar, drycker",
  allPlaces: "Alla platser",
  anyScore: "Alla betyg",
  newest: "Senaste",
  best: "Bästa",
  favorites: "Favoriter",
  smokes: { one: "{count} cigarrstund", other: "{count} cigarrstunder" },
  average: "snitt {score}",
  withLabel: "Med",
  withAnyone: "Med vem som helst",
} satisfies Translated<typeof en>;

/** Keys whose Swedish is intentionally the same as the English. */
export const same: string[] = [];
