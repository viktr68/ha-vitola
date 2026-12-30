// Tonight's cigars as a guest sees them (SPEC §13.6): on the guest page, in its picker and on the Menu card.

import type en from "../en/guestMenu.ts";
import type { Translated } from "../types.ts";

export default {
  ring: "cepo {gauge}",
  ourScore: "Il nostro punteggio {score}",
  published: "Valutazione pubblicata",
  goesWith: "Si abbina a: {drinks}",
  whyMinutes: "circa {minutes} min",
  whyDrink: "si abbina a {drink}",
  time: "Quanto tempo hai?",
  timeShort: "Meno di 45 min",
  timeHour: "Circa un'ora",
  timeLong: "90 min o più",
  strength: "Quanto forte?",
  drink: "Che cosa bevi?",
  strength_mild: "Leggera",
  strength_mild_medium: "Leggera–media",
  strength_medium: "Media",
  strength_medium_full: "Media–forte",
  strength_full: "Forte",
} satisfies Translated<typeof en>;

/** Keys whose Italian is intentionally the same as the English. */
export const same: string[] = [];
