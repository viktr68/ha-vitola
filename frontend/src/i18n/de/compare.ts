import type en from "../en/compare.ts";
import type { Translated } from "../types.ts";

export default {
  open: "Nach Lagerzeit vergleichen",
  sub: { one: "{count} Smoke, kürzeste Lagerzeit zuerst", other: "{count} Smokes, kürzeste Lagerzeit zuerst" },
  whose: "Wessen Smokes",
  mine: "Deine",
  everyone: "Alle",
  tooFew: "Noch nichts zu vergleichen: Dafür braucht es zwei Smokes dieser Zigarre.",
  tooFewMine: "Zum Vergleichen braucht es zwei deiner Smokes dieser Zigarre. Wähle „Alle“, um die des Haushalts zu sehen.",
  restUnknown: "Lagerzeit unbekannt",
  restUnknownWhy: "nicht aus einem Kauf",
  sameDay: "am Tag der Ankunft geraucht",
  chartTitle: "Wertung gegenüber Lagerzeit",
  chartHint: "Tippe auf einen Punkt, um ihn zu sehen",
  chartNeeds: "Das Diagramm erscheint, sobald drei Smokes eine Wertung und eine bekannte Lagerzeit haben.",
  dot: "{rest} · {score} · {date}",
  score: "Wertung",
  noScore: "Keine Wertung",
  smokedBy: "Geraucht von",
  openReview: "Diese Bewertung öffnen",
} satisfies Translated<typeof en>;

export const same: string[] = ["dot"];
