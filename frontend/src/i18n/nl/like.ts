import type en from "../en/like.ts";
import type { Translated } from "../types.ts";

export default {
  title: "Meer zoals deze",
  howAlike:
    "Vergeleken op smaakprofiel (60%) en op dekblad, sterkte, land, model en maat (40%); alleen op die laatste bij sigaren zonder beoordeelde smaken.",
  nothingAlike: "Niets op voorraad lijkt echt op deze.",
  askPicker: "Meer in “Wat zal ik roken?”",
  question: "Iets als…",
  anyCigar: "Elke sigaar",
  questionHint: "Wat er het meest op lijkt eerst. Nooit de sigaar zelf.",
} satisfies Translated<typeof en>;

export const same: string[] = [];
