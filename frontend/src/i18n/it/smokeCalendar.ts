import type en from "../en/smokeCalendar.ts";
import type { Translated } from "../types.ts";

export default {
  title: "Calendario delle fumate",
  legend: "fumate al giorno; tocca un giorno per vederle",
  dayTitle: "{date}: {smokes}",
} satisfies Translated<typeof en>;

/** Keys whose Italian is intentionally the same as the English. */
export const same: string[] = ["dayTitle"];
