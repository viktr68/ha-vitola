import type en from "../en/aging.ts";
import type { Translated } from "../types.ts";

export default {
  days: { one: "{count} dag", other: "{count} dagar" },
  weeks: { one: "{count} vecka", other: "{count} veckor" },
  months: { one: "{count} månad", other: "{count} månader" },
  years: { one: "{count} år", other: "{count} år" },
  yearsMonths: "{years} {months}",
  intoHumidorToday: "in i humidorn i dag",
  rested: "lagrad {span}",
  boxAge: "lådan {span} gammal",
  readySince: "sedan {date} · {rested} (mål {goal})",
  readyOn: "mogen {date}, {left} kvar · {rested} av {goal}",
  unit: "Enhet",
  unitDays: "dagar",
  unitWeeks: "veckor",
  unitMonths: "månader",
  unitYears: "år",
  onADate: "ett datum",
  smokeBy: "rök senast {date}",
  windowEnded: "fönstret stängde {date}",
} satisfies Translated<typeof en>;

/** Keys whose Swedish is intentionally the same as the English. */
export const same: string[] = ["yearsMonths"];
