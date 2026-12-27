import type en from "../en/like.ts";
import type { Translated } from "../types.ts";

export default {
  title: "Altri simili a questo",
  howAlike:
    "Somiglianza per profilo aromatico (60%) e per fascia, forza, paese, formato e misure (40%); solo per questi ultimi se il sigaro non ha aromi recensiti.",
  nothingAlike: "Nelle scorte non c'è nulla di molto simile a questo.",
  askPicker: "Altri in Cosa fumo?",
  question: "Qualcosa di simile a…",
  anyCigar: "Qualsiasi sigaro",
  questionHint: "Prima i più simili. Mai il sigaro stesso.",
} satisfies Translated<typeof en>;

/** Keys whose Italian is intentionally the same as the English. */
export const same: string[] = [];
