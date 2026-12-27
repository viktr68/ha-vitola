import type en from "../en/smokeCalendar.ts";
import type { Translated } from "../types.ts";

export default {
  title: "Rauchkalender",
  legend: "Smokes pro Tag; tippe auf einen Tag, um sie zu sehen",
  dayTitle: "{date}: {smokes}",
} satisfies Translated<typeof en>;

export const same: string[] = ["dayTitle"];
