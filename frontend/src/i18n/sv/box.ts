import type en from "../en/box.ts";
import type { Translated } from "../types.ts";

export default {
  goneTitle: "Den här lådan finns inte längre i Vitola",
  goneText: "Köpet har tagits bort, så etiketten pekar ingenstans nu.",
  code: "kod {code}",
  boxDate: "lådans datum {date}",
  received: "mottagen {date}",
  noneLeft: "Inga cigarrer kvar i den här lådan ({smoked} rökta).",
  noneLeftGiven: "Inga cigarrer kvar i den här lådan ({smoked} rökta, {given} bortgivna).",
  pickAnother: "Välj en annan cigarr av samma sort nedan, eller en ur dina humidorer.",
  logSmoke: "Logga en cigarrstund ur den här lådan",
} satisfies Translated<typeof en>;

/** Keys whose Swedish is intentionally the same as the English. */
export const same: string[] = [];
