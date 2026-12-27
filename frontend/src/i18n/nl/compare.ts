import type en from "../en/compare.ts";
import type { Translated } from "../types.ts";

export default {
  open: "Vergelijk op rusttijd",
  sub: { one: "{count} smoke, kortste rusttijd eerst", other: "{count} smokes, kortste rusttijd eerst" },
  whose: "Wiens smokes",
  mine: "Van jou",
  everyone: "Iedereen",
  tooFew: "Nog niets te vergelijken: hiervoor zijn twee smokes van deze sigaar nodig.",
  tooFewMine: "Om te vergelijken zijn twee smokes van jou met deze sigaar nodig. Kies “Iedereen” om die van het hele huishouden te zien.",
  restUnknown: "Rusttijd onbekend",
  restUnknownWhy: "niet uit een aankoop",
  sameDay: "gerookt op de dag dat hij binnenkwam",
  chartTitle: "Score naar rusttijd",
  chartHint: "Tik op een punt om het te bekijken",
  chartNeeds: "De grafiek verschijnt zodra drie smokes een score en een bekende rusttijd hebben.",
  dot: "{rest} · {score} · {date}",
  score: "Score",
  noScore: "Geen score",
  smokedBy: "Gerookt door",
  openReview: "Open deze beoordeling",
} satisfies Translated<typeof en>;

export const same: string[] = ["dot", "score"];
