import type en from "../en/pace.ts";
import type { Translated } from "../types.ts";

export default {
  left: "Al tuo ritmo bastano per circa {span}",
  none: "Negli ultimi 12 mesi non ne hai fumati dai tuoi humidor, quindi non c'è ancora un ritmo",
  smokeFirstTitle: "Da fumare per primi",
  smokeFirstEmpty: "Nessun sigaro è vicino alla fine del suo periodo ideale o ha riposato molto più del tuo solito.",
  runningOutTitle: "In esaurimento",
  runningOutEmpty: "Nessuno dei sigari a cui dai punteggi alti sta finendo.",
  sticksLeft: { one: "ne resta {count}", other: "ne restano {count}" },
  windowEnded: "Periodo ideale finito: {date}",
  smokeBy: "Fumare entro: {date}",
  restedBeyond: "{rested} di riposo; di solito lo fumi dopo {usual}",
  atPace: "circa {span} al tuo ritmo",
  lowMark: "alla soglia di scorte basse",
  youScore: "gli dai {score}",
  more: { one: "un altro ({count})", other: "altri {count}" },
} satisfies Translated<typeof en>;

/** Keys whose Italian is intentionally the same as the English. */
export const same: string[] = [];
