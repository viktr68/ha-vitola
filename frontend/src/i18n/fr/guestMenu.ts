// Tonight's cigars as a guest sees them (SPEC §13.6): on the guest page, in its picker and on the Menu card.

import type en from "../en/guestMenu.ts";
import type { Translated } from "../types.ts";

export default {
  ring: "cepo {gauge}",
  ourScore: "Notre note : {score}",
  published: "Note publiée",
  goesWith: "À boire avec : {drinks}",
  whyMinutes: "environ {minutes} min",
  whyDrink: "à boire avec : {drink}",
  time: "Combien de temps avez-vous ?",
  timeShort: "Moins de 45 min",
  timeHour: "Environ une heure",
  timeLong: "90 min ou plus",
  strength: "Quelle force ?",
  drink: "Que buvez-vous ?",
  strength_mild: "Légère",
  strength_mild_medium: "Légère à moyenne",
  strength_medium: "Moyenne",
  strength_medium_full: "Moyenne à forte",
  strength_full: "Forte",
} satisfies Translated<typeof en>;

/** Keys whose French is intentionally the same as the English. */
export const same: string[] = [];
