import type en from "../en/humidors.ts";
import type { Translated } from "../types.ts";

export default {
  emptyTitle: "Börja med en humidor",
  emptyText: "Lägg till din humidor, koppla dess sensorer för luftfuktighet och temperatur och lägg sedan till cigarrerna i den.",
  add: "Lägg till humidor",
  summary: { one: "{sticks} cigarrer i {count} humidor", other: "{sticks} cigarrer i {count} humidorer" },
  printList: "Skriv ut lista",
  supplies: "Tillbehör",
  suppliesLow: { one: "Tillbehör ({count} snart slut)", other: "Tillbehör ({count} snart slut)" },
  pick: "Vad ska jag röka?",
  filterLabel: "Visa",
  all: "Alla",
  ready: "Mogen att röka",
  readyCount: "Mogen att röka ({count})",
  sortLabel: "Sortera",
  sortAria: "Sortera humidorer",
  reorder: "Ändra ordning",
  reorderHelp: "Flytta humidorerna till den ordning du vill visa dem i.",
  moveUp: "Flytta upp {name}",
  moveDown: "Flytta ner {name}",
  up: "Upp",
  down: "Ner",
  byRating: "Efter betyg",
  unrated: { one: "{count} cigarr i lager saknar publicerat betyg.", other: "{count} cigarrer i lager saknar publicerat betyg." },
  readyEmpty:
    "Inget har nått sitt lagringsmål ännu. Sätt ett mål på ett köp (eller ett standardmål på cigarren eller i Inställningar) så syns det här när det är moget.",
  readySince: "mogen sedan {date}",
  goneTitle: "Den här humidorn finns inte längre i Vitola",
  goneText: "Den har tagits bort, så etiketten eller taggen pekar ingenstans nu.",
  archived: "Arkiverad humidor",
  allHumidors: "Alla humidorer",
  missingShelf:
    "{humidor} har ingen hylla som heter ”{shelf}” längre; den har bytt namn eller tagits bort. Här är hela humidorn.",
  labels: "Etiketter",
  sticksStat: "cigarrer",
  humidityStat: "luftfuktighet · {min}–{max} %",
  temperatureStat: "temperatur",
  climate: "Klimat",
  noShelf: "Ingen hylla",
  shelf: "Hylla",
  emptyShelf: "Tom",
  addHere: "Lägg till cigarrer här",
} satisfies Translated<typeof en>;

/** Keys whose Swedish is intentionally the same as the English. */
export const same: string[] = [];
