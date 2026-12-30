// Tonight's cigars as a guest sees them (SPEC §13.6): on the guest page, in its picker and on the Menu card.

import type en from "../en/guestMenu.ts";
import type { Translated } from "../types.ts";

export default {
  ring: "Ringmaß {gauge}",
  ourScore: "Unsere Wertung {score}",
  published: "Veröffentlichte Wertung",
  goesWith: "Passt dazu: {drinks}",
  whyMinutes: "etwa {minutes} min",
  whyDrink: "passt dazu: {drink}",
  time: "Wie viel Zeit hast du?",
  timeShort: "Unter 45 min",
  timeHour: "Etwa eine Stunde",
  timeLong: "90 min oder mehr",
  strength: "Wie kräftig?",
  drink: "Was trinkst du?",
  strength_mild: "Mild",
  strength_mild_medium: "Mild bis mittel",
  strength_medium: "Mittel",
  strength_medium_full: "Mittel bis kräftig",
  strength_full: "Kräftig",
} satisfies Translated<typeof en>;

/** Keys whose German is intentionally the same as the English. */
export const same: string[] = ["strength_mild"];
