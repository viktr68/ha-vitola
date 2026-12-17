import type en from "../en/smokeCalendar.ts";
import type { Translated } from "../types.ts";

export default {
  title: "Rökkalender",
  legend: "cigarrstunder per dag; tryck på en dag för att se dem",
  dayTitle: "{date}: {smokes}",
} satisfies Translated<typeof en>;

/** Keys whose Swedish is intentionally the same as the English. */
export const same: string[] = ["dayTitle"];
