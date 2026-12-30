// Tonight's cigars as a guest sees them (SPEC §13.6): on the guest page, in its picker and on the Menu card.

import type en from "../en/guestMenu.ts";
import type { Translated } from "../types.ts";

export default {
  ring: "cepo {gauge}",
  ourScore: "Nuestra puntuación {score}",
  published: "Calificación publicada",
  goesWith: "Va bien con: {drinks}",
  whyMinutes: "unos {minutes} min",
  whyDrink: "va bien con {drink}",
  time: "¿Cuánto tiempo tienes?",
  timeShort: "Menos de 45 min",
  timeHour: "Alrededor de una hora",
  timeLong: "90 min o más",
  strength: "¿Qué fortaleza?",
  drink: "¿Qué estás tomando?",
  strength_mild: "Suave",
  strength_mild_medium: "Suave–media",
  strength_medium: "Media",
  strength_medium_full: "Media–fuerte",
  strength_full: "Fuerte",
} satisfies Translated<typeof en>;

/** Keys whose Spanish is intentionally the same as the English. */
export const same: string[] = [];
