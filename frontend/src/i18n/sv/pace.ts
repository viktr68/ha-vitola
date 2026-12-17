import type en from "../en/pace.ts";
import type { Translated } from "../types.ts";

export default {
  left: "Räcker cirka {span} i din takt",
  none: "Inte rökt ur dina humidorer de senaste 12 månaderna, så ingen takt än",
  smokeFirstTitle: "Rök de här först",
  smokeFirstEmpty: "Inget närmar sig slutet av sitt fönster eller har lagrats mycket längre än du brukar.",
  runningOutTitle: "Snart slut",
  runningOutEmpty: "Inget du ger högt betyg börjar ta slut.",
  sticksLeft: { one: "{count} kvar", other: "{count} kvar" },
  windowEnded: "Fönstret stängde {date}",
  smokeBy: "Rök senast {date}",
  restedBeyond: "Lagrad {rested}, du brukar röka den efter {usual}",
  atPace: "cirka {span} i din takt",
  lowMark: "vid sin gräns för lågt lager",
  youScore: "du ger den {score}",
  more: { one: "{count} till", other: "{count} till" },
} satisfies Translated<typeof en>;

/** Keys whose Swedish is intentionally the same as the English. */
export const same: string[] = [];
