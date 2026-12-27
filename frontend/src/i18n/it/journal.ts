import type en from "../en/journal.ts";
import type { Translated } from "../types.ts";

export default {
  emptyTitle: "Ancora nessuna fumata",
  emptyText: "Registra una fumata di un sigaro del tuo humidor, o di uno fumato altrove.",
  logSmoke: "Registra una fumata",
  search: "Cerca sigari, note, bevande",
  allPlaces: "Tutti i luoghi",
  anyScore: "Tutti i punteggi",
  newest: "Più recenti",
  best: "Migliori",
  favorites: "Preferiti",
  smokes: { one: "{count} fumata", other: "{count} fumate" },
  average: "media {score}",
  withLabel: "Con",
  withAnyone: "Con chiunque",
} satisfies Translated<typeof en>;

/** Keys whose Italian is intentionally the same as the English. */
export const same: string[] = [];
