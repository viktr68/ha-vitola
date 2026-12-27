import type en from "../en/smokeCalendar.ts";
import type { Translated } from "../types.ts";

export default {
  title: "Calendrier des dégustations",
  legend: "dégustations par jour ; touchez un jour pour les voir",
  dayTitle: "{date} : {smokes}",
} satisfies Translated<typeof en>;

export const same: string[] = [];
