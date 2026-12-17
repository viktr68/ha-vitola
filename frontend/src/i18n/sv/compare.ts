import type en from "../en/compare.ts";
import type { Translated } from "../types.ts";

export default {
  open: "Jämför efter lagring",
  sub: { one: "{count} cigarrstund, kortast lagring först", other: "{count} cigarrstunder, kortast lagring först" },
  whose: "Vems cigarrstunder",
  mine: "Dina",
  everyone: "Alla",
  tooFew: "Inget att jämföra än: det behövs två cigarrstunder med den här cigarren.",
  tooFewMine: "Det behövs två av dina cigarrstunder med den här cigarren för att jämföra. Välj Alla för att se hushållets.",
  restUnknown: "Lagring okänd",
  restUnknownWhy: "inte från ett köp",
  sameDay: "rökt samma dag som den kom in",
  chartTitle: "Betyg mot lagring",
  chartHint: "Tryck på en prick för att se den",
  chartNeeds: "Diagrammet visas när tre cigarrstunder har betyg och känd lagring.",
  dot: "{rest} · {score} · {date}",
  score: "Betyg",
  noScore: "Inget betyg",
  smokedBy: "Rökt av",
  openReview: "Öppna omdömet",
} satisfies Translated<typeof en>;

/** Keys whose Swedish is intentionally the same as the English. */
export const same: string[] = ["dot"];
