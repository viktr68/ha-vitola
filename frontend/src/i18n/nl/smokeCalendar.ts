import type en from "../en/smokeCalendar.ts";
import type { Translated } from "../types.ts";

export default {
  title: "Rookkalender",
  legend: "smokes per dag; tik op een dag om ze te zien",
  dayTitle: "{date}: {smokes}",
} satisfies Translated<typeof en>;

export const same: string[] = ["dayTitle"];
