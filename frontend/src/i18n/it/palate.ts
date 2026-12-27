import type en from "../en/palate.ts";
import type { Translated } from "../types.ts";

export default {
  tapSpoke: "Tocca un gruppo di aromi per vederlo",
  yourPalate: "Il tuo palato",
  noneYours: "Nessuna delle tue recensioni in questo periodo ha ancora degli aromi.",
  fromSmokes: { one: "Da {count} tua fumata con aromi.", other: "Da {count} tue fumate con aromi." },
  weighting: "Gli aromi contano in base all'intensità in ogni terzo; 1,5× nelle fumate con un punteggio sopra la tua media, la metà in quelle sotto.",
  topFlavors: "I tuoi aromi principali",
  smokes: { one: "{count} fumata", other: "{count} fumate" },
  showAll: "Mostra tutti ({count})",
  showFewer: "Mostra meno",
  ownTagsNote: "Gli aromi che hai aggiunto tu contano tra quelli principali, non nel radar.",
  cigarProfile: "Profilo aromatico",
  everyone: "Tutti",
  mine: "I miei",
  noneMine: "Nessuna delle tue recensioni di questo sigaro ha ancora degli aromi.",
  cigarFromSmokes: { one: "Da {count} fumata con aromi.", other: "Da {count} fumate con aromi." },
  cigarWeighting: "Gli aromi contano in base all'intensità in ogni terzo.",
  compareWith: "Confronta con…",
  stopComparing: "Chiudi confronto",
} satisfies Translated<typeof en>;

/** Keys whose Italian is intentionally the same as the English. */
export const same: string[] = [];
