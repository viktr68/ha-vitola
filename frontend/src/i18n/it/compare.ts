import type en from "../en/compare.ts";
import type { Translated } from "../types.ts";

export default {
  open: "Confronta per riposo",
  sub: { one: "{count} fumata, prima il riposo più breve", other: "{count} fumate, prima il riposo più breve" },
  whose: "Fumate di chi",
  mine: "Tue",
  everyone: "Tutti",
  tooFew: "Ancora niente da confrontare: servono due fumate di questo sigaro.",
  tooFewMine: "Per il confronto servono due tue fumate di questo sigaro. Scegli Tutti per vedere quelle di casa.",
  restUnknown: "Riposo sconosciuto",
  restUnknownWhy: "non viene da un acquisto",
  sameDay: "fumato il giorno dell'arrivo",
  chartTitle: "Punteggio e riposo",
  chartHint: "Tocca un punto per vederlo",
  chartNeeds: "Il grafico compare quando tre fumate hanno un punteggio e un riposo noto.",
  dot: "{rest} · {score} · {date}",
  score: "Punteggio",
  noScore: "Senza punteggio",
  smokedBy: "Fumato da",
  openReview: "Apri questa recensione",
} satisfies Translated<typeof en>;

/** Keys whose Italian is intentionally the same as the English. */
export const same: string[] = ["dot"];
