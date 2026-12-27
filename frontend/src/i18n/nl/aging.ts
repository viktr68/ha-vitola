import type en from "../en/aging.ts";
import type { Translated } from "../types.ts";

export default {
  days: { one: "{count} dag", other: "{count} dagen" },
  weeks: { one: "{count} week", other: "{count} weken" },
  months: { one: "{count} maand", other: "{count} maanden" },
  years: { one: "{count} jaar", other: "{count} jaar" },
  yearsMonths: "{years} {months}",
  intoHumidorToday: "vandaag in de humidor gelegd",
  rested: "{span} rust",
  boxAge: "kist {span} oud",
  readySince: "sinds {date} · {rested} (doel {goal})",
  readyOn: "rookklaar op {date}, nog {left} · {rested} van {goal}",
  unit: "Eenheid",
  unitDays: "dagen",
  unitWeeks: "weken",
  unitMonths: "maanden",
  unitYears: "jaar",
  onADate: "op een datum",
  smokeBy: "roken t/m {date}",
  windowEnded: "rookperiode voorbij sinds {date}",
} satisfies Translated<typeof en>;

export const same: string[] = ["yearsMonths"];
