import type en from "../en/aging.ts";
import type { Translated } from "../types.ts";

export default {
  days: { one: "{count} día", other: "{count} días" },
  weeks: { one: "{count} semana", other: "{count} semanas" },
  months: { one: "{count} mes", other: "{count} meses" },
  years: { one: "{count} año", other: "{count} años" },
  yearsMonths: "{years} {months}",
  intoHumidorToday: "entró al humidor hoy",
  rested: "{span} de reposo",
  boxAge: "caja de {span}",
  readySince: "desde el {date} · {rested} (meta {goal})",
  readyOn: "listo el {date}, faltan {left} · {rested} de {goal}",
  unit: "Unidad",
  unitDays: "días",
  unitWeeks: "semanas",
  unitMonths: "meses",
  unitYears: "años",
  onADate: "en una fecha",
  smokeBy: "fumar antes del {date}",
  windowEnded: "mejor momento hasta el {date}",
} satisfies Translated<typeof en>;

/** Keys whose Spanish is intentionally the same as the English. */
export const same: string[] = ["yearsMonths"];
