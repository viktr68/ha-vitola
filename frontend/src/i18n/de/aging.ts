import type en from "../en/aging.ts";
import type { Translated } from "../types.ts";

export default {
  days: { one: "{count} Tag", other: "{count} Tage" },
  weeks: { one: "{count} Woche", other: "{count} Wochen" },
  months: { one: "{count} Monat", other: "{count} Monate" },
  years: { one: "{count} Jahr", other: "{count} Jahre" },
  yearsMonths: "{years} {months}",
  intoHumidorToday: "heute in den Humidor",
  rested: "{span} gelagert",
  boxAge: "Kiste {span} alt",
  readySince: "seit {date} · {rested} (Ziel {goal})",
  readyOn: "rauchreif am {date}, noch {left} · {rested} von {goal}",
  unit: "Einheit",
  unitDays: "Tage",
  unitWeeks: "Wochen",
  unitMonths: "Monate",
  unitYears: "Jahre",
  onADate: "an einem Datum",
  smokeBy: "rauchen bis {date}",
  windowEnded: "Fenster endete am {date}",
} satisfies Translated<typeof en>;

export const same: string[] = ["yearsMonths"];
