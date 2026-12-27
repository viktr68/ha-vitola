import type en from "../en/journal.ts";
import type { Translated } from "../types.ts";

export default {
  emptyTitle: "Noch keine Smokes",
  emptyText: "Trage einen Smoke mit einer Zigarre aus deinem Humidor ein oder mit einer, die du woanders geraucht hast.",
  logSmoke: "Smoke eintragen",
  search: "Zigarren, Notizen, Getränke suchen",
  allPlaces: "Alle Orte",
  anyScore: "Jede Wertung",
  newest: "Neueste",
  best: "Beste",
  favorites: "Favoriten",
  smokes: { one: "{count} Smoke", other: "{count} Smokes" },
  average: "Durchschnitt {score}",
  withLabel: "Mit",
  withAnyone: "Egal mit wem",
} satisfies Translated<typeof en>;

export const same: string[] = [];
