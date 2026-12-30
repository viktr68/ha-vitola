// Tonight's cigars as a guest sees them (SPEC §13.6): on the guest page, in its picker and on the Menu card.

import type en from "../en/guestMenu.ts";
import type { Translated } from "../types.ts";

export default {
  ring: "ringmått {gauge}",
  ourScore: "Vårt betyg {score}",
  published: "Publicerat betyg",
  goesWith: "Passar till: {drinks}",
  whyMinutes: "ungefär {minutes} min",
  whyDrink: "passar till {drink}",
  time: "Hur lång tid har du?",
  timeShort: "Under 45 min",
  timeHour: "Ungefär en timme",
  timeLong: "90 min eller mer",
  strength: "Hur stark?",
  drink: "Vad dricker du?",
  strength_mild: "Mild",
  strength_mild_medium: "Mild–medel",
  strength_medium: "Medel",
  strength_medium_full: "Medel–kraftig",
  strength_full: "Kraftig",
} satisfies Translated<typeof en>;

/** Keys whose Swedish is intentionally the same as the English. */
export const same: string[] = ["timeShort", "strength_mild"];
