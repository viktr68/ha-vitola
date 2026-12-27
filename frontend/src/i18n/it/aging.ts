import type en from "../en/aging.ts";
import type { Translated } from "../types.ts";

export default {
  days: { one: "{count} giorno", other: "{count} giorni" },
  weeks: { one: "{count} settimana", other: "{count} settimane" },
  months: { one: "{count} mese", other: "{count} mesi" },
  years: { one: "{count} anno", other: "{count} anni" },
  yearsMonths: "{years} e {months}",
  intoHumidorToday: "nell'humidor da oggi",
  rested: "{span} di riposo",
  boxAge: "scatola di {span}",
  readySince: "pronto: {date} · {rested} (obiettivo: {goal})",
  readyOn: "pronto tra {left} ({date}) · {rested} su {goal}",
  unit: "Unità",
  unitDays: "giorni",
  unitWeeks: "settimane",
  unitMonths: "mesi",
  unitYears: "anni",
  onADate: "in una data",
  smokeBy: "fumare entro: {date}",
  windowEnded: "periodo ideale finito: {date}",
} satisfies Translated<typeof en>;

/** Keys whose Italian is intentionally the same as the English. */
export const same: string[] = [];
