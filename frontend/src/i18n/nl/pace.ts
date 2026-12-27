import type en from "../en/pace.ts";
import type { Translated } from "../types.ts";

export default {
  left: "In jouw tempo nog genoeg voor ongeveer {span}",
  none: "De laatste 12 maanden niet uit je humidors gerookt, dus nog geen tempo",
  smokeFirstTitle: "Rook deze eerst",
  smokeFirstEmpty: "Geen enkele sigaar nadert het einde van de rookperiode of ligt veel langer dan je gewend bent.",
  runningOutTitle: "Bijna op",
  runningOutEmpty: "Niets wat jij een hoge score geeft, is bijna op.",
  sticksLeft: { one: "nog {count}", other: "nog {count}" },
  windowEnded: "Rookperiode voorbij sinds {date}",
  smokeBy: "Roken t/m {date}",
  restedBeyond: "{rested} rust; meestal rook je hem na {usual}",
  atPace: "ongeveer {span} in jouw tempo",
  lowMark: "op de waarschuwingsgrens voor lage voorraad",
  youScore: "jouw score: {score}",
  more: { one: "nog {count}", other: "nog {count}" },
} satisfies Translated<typeof en>;

export const same: string[] = [];
