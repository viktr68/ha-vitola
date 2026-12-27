import type en from "../en/compare.ts";
import type { Translated } from "../types.ts";

export default {
  open: "Comparer selon le repos",
  sub: { one: "{count} dégustation, le repos le plus court d'abord", other: "{count} dégustations, le repos le plus court d'abord" },
  whose: "Qui",
  mine: "Vous",
  everyone: "Tout le monde",
  tooFew: "Rien à comparer pour l'instant : il faut deux dégustations de ce cigare.",
  tooFewMine: "Pour comparer, il faut deux de vos dégustations de ce cigare. Choisissez Tout le monde pour voir celles du foyer.",
  restUnknown: "Repos inconnu",
  restUnknownWhy: "ne vient pas d'un achat",
  sameDay: "fumé le jour de son arrivée",
  chartTitle: "Note selon le repos",
  chartHint: "Touchez un point pour le voir",
  chartNeeds: "Le graphique apparaît dès que trois dégustations ont une note et un repos connu.",
  dot: "{rest} · {score} · {date}",
  score: "Note",
  noScore: "Sans note",
  smokedBy: "Fumé par",
  openReview: "Ouvrir cet avis",
} satisfies Translated<typeof en>;

export const same: string[] = ["dot"];
