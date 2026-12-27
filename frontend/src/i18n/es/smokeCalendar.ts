import type en from "../en/smokeCalendar.ts";
import type { Translated } from "../types.ts";

export default {
  title: "Calendario de fumadas",
  legend: "fumadas por día; toca un día para verlas",
  dayTitle: "{date}: {smokes}",
} satisfies Translated<typeof en>;

/** Keys whose Spanish is intentionally the same as the English. */
export const same: string[] = ["dayTitle"];
