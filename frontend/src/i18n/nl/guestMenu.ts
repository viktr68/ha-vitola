// Tonight's cigars as a guest sees them (SPEC §13.6): on the guest page, in its picker and on the Menu card.

import type en from "../en/guestMenu.ts";
import type { Translated } from "../types.ts";

export default {
  ring: "ringmaat {gauge}",
  ourScore: "Onze score {score}",
  published: "Gepubliceerde score",
  goesWith: "Past erbij: {drinks}",
  whyMinutes: "ongeveer {minutes} min",
  whyDrink: "past bij {drink}",
  time: "Hoeveel tijd heb je?",
  timeShort: "Minder dan 45 min",
  timeHour: "Ongeveer een uur",
  timeLong: "90 min of meer",
  strength: "Hoe krachtig?",
  drink: "Wat drink je?",
  strength_mild: "Mild",
  strength_mild_medium: "Mild tot medium",
  strength_medium: "Medium",
  strength_medium_full: "Medium tot krachtig",
  strength_full: "Krachtig",
} satisfies Translated<typeof en>;

/** Keys whose Dutch is intentionally the same as the English. */
export const same: string[] = ["strength_mild", "strength_medium"];
