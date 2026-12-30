import type en from "../en/supplies.ts";
import type { Translated } from "../types.ts";

export default {
  emptyTitle: "Inga tillbehör än",
  emptyText:
    "Håll räkningen på fuktpåsar, fuktpärlor, butan och resten. Ge ett tillbehör en nivå för lågt lager så säger Vitola till när det håller på att ta slut. När du byter fuktpåsar i en humidor kan du ta dem härifrån.",
  add: "Lägg till tillbehör",
  lowCount: { one: "{count} håller på att ta slut", other: "{count} håller på att ta slut" },
  noneLow: "Inget håller på att ta slut",
  low: "snart slut",
  less: "En {name} mindre",
  more: "En {name} till",
  help: "Tryck på ett tillbehör för att ändra det. När du byter fuktpåsar i en humidor erbjuder formuläret att ta dem härifrån.",
  rh: "{rh} % RF",
  unitPack: { one: "{count} påse", other: "{count} påsar" },
  unitJar: { one: "{count} burk", other: "{count} burkar" },
  unitCan: { one: "{count} flaska", other: "{count} flaskor" },
  unitBox: { one: "{count} ask", other: "{count} askar" },
  unitSheet: { one: "{count} ark", other: "{count} ark" },
  unitPiece: { one: "{count} st", other: "{count} st" },
  kind: "Sort",
  rhLabel: "RF %",
  size: "Storlek",
  sizePlaceholder: "60 g",
  name: "Namn *",
  namePlaceholder: "Destillerat vatten",
  packName: "Boveda {rh} %",
  nameMissing: "Ge den ett namn.",
  notANumber: "Antal är hela tal.",
  count: "Antal",
  unit: "Enhet",
  threshold: "Varna för lågt lager vid",
  optional: "Valfritt",
  thresholdHelp: "Vitola säger till när så här många eller färre är kvar. Lämna tomt om du aldrig vill bli påmind.",
  note: "Anteckning",
  confirmDelete: "Ta bort {name}?",
  gone: "Tillbehöret är borttaget.",
} satisfies Translated<typeof en>;

/** Keys whose Swedish is intentionally the same as the English. */
export const same: string[] = ["sizePlaceholder", "packName"];
