// The guest page's own words (SPEC §13.6), the same in every integration that has one.

import type en from "../en/guest.ts";
import type { Translated } from "../types.ts";

export default {
  loading: "Hämtar menyn…",
  ended: "Gästsidan är avslutad",
  endedText: "Be din värd om en ny kod.",
  tvTitle: "Visa menyn på den här skärmen",
  tvText: "Skriv koden i {app} på din telefon: Gästsida, under Visa på en tv.",
  unavailable: "Precis slut",
  stale: "Ingen kontakt just nu, så det här kan vara inaktuellt.",
  nothing: "Inget på menyn just nu.",
  help: "Hjälp mig välja",
  scan: "Skanna koden för att se det här i din telefon",
  close: "Stäng",
  skip: "Hoppa över de frågor du vill.",
  surprise: "Överraska mig",
  another: "En annan överraskning",
  near: "Inget passar alla svar. De här kommer närmast.",
} satisfies Translated<typeof en>;

/** Keys whose Swedish is intentionally the same as the English. */
export const same: string[] = [];
