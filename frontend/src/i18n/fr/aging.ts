import type en from "../en/aging.ts";
import type { Translated } from "../types.ts";

export default {
  days: { one: "{count} jour", other: "{count} jours" },
  weeks: { one: "{count} semaine", other: "{count} semaines" },
  months: { one: "{count} mois", other: "{count} mois" },
  years: { one: "{count} an", other: "{count} ans" },
  yearsMonths: "{years} {months}",
  intoHumidorToday: "mis en cave aujourd'hui",
  rested: "{span} de repos",
  boxAge: "boîte de {span}",
  readySince: "depuis le {date} · {rested} (objectif {goal})",
  readyOn: "prêt le {date}, encore {left} · {rested} sur {goal}",
  unit: "Unité",
  unitDays: "jours",
  unitWeeks: "semaines",
  unitMonths: "mois",
  unitYears: "ans",
  onADate: "à une date",
  smokeBy: "à fumer avant le {date}",
  windowEnded: "période idéale terminée le {date}",
} satisfies Translated<typeof en>;

export const same: string[] = ["yearsMonths"];
