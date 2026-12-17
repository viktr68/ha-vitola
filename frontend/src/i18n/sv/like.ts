// Fler som den här (SPEC §9k).

import type en from "../en/like.ts";
import type { Translated } from "../types.ts";

export default {
  title: "Fler som den här",
  howAlike:
    "Lika i smakprofil (60 %) och i täckblad, styrka, land, format och storlek (40 %); bara i de senare för cigarrer utan smaker i omdömena.",
  nothingAlike: "Inget i lagret liknar den här särskilt mycket.",
  askPicker: "Fler i Vad ska jag röka?",
  question: "Något som liknar…",
  anyCigar: "Vilken cigarr som helst",
  questionHint: "Mest lika först. Aldrig cigarren själv.",
} satisfies Translated<typeof en>;

/** Keys whose Swedish is intentionally the same as the English. */
export const same: string[] = [];
