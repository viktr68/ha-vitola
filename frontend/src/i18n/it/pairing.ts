// Drinks and what goes with a cigar (SPEC §13.3). The kinds' names and the reasons come from the backend
// (strings/<lang>.json "drink" and "pairing").

import type en from "../en/pairing.ts";
import type { Translated } from "../types.ts";

export default {
  title: "Si abbina a",
  goesWithThis: "Si abbina a questo sigaro",
  askKind: "Che tipo di bevanda è?",
  askHint: "Per {name} la domanda compare una volta sola. Le statistiche contano per tipo.",
  pickKind: "Scegli un tipo",
  skip: "Salta",
  drinks: "Bevande",
  drinksIntro: "Le bevande delle tue fumate e il tipo di ciascuna. Toccane una per rinominarla, unirla a un'altra o rimuoverla.",
  drinksNone: "Ancora nessuna bevanda. Arrivano qui dalle fumate che registri.",
  sortTitle: "Classifica le tue bevande",
  sorted: "Classificate",
  noKind: "Ancora senza tipo",
  kindOf: "Tipo di {name}",
  sameDrinkAs: "La stessa bevanda di…",
  confirmRemove: "Rimuovere {name} dall'elenco? Le sue fumate conservano il testo; il tipo viene dimenticato.",
  remove: "Rimuovi",
  alcoholCheck: "Suggerisci bevande con alcol",
  alcoholText: "Se lo disattivi, ogni bevanda suggerita da Vitola è senza alcol, per tutti in casa. Quello che scrivi e le statistiche restano come sono.",
} satisfies Translated<typeof en>;

/** Keys whose Italian is intentionally the same as the English. */
export const same: string[] = [];
