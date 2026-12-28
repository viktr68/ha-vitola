import type en from "../en/settings.ts";
import type { Translated } from "../types.ts";

export default {
  scale100: "100 poäng",
  scale10: "10 poäng",
  scale5: "5 stjärnor",
  importUndoConfirm: "Ta bort allt som den här importen lade till?",
  importTitle: "Import",
  importFrom: "Från My Humidor",
  importFromCsv: "Från en CSV-fil",
  importText:
    "Lägger till cigarrer, lager och omdömen från en CSV-fil (ett kalkylark, en annan app eller Vitolas egen export) eller en säkerhetskopia från My Humidor. Inget som redan finns i Vitola skrivs över.",
  importSourceCsv: "CSV-fil",
  importSourceMyHumidor: "My Humidor",
  importCounts: "{cigars} sorter, {sticks} cigarrer, {reviews} omdömen",
  undone: "Ångrad",
  undo: "Ångra",
  scoreTitle: "Betyg",
  scoreText: "När du byter skala räknas alla betyg om; inget går förlorat.",
  lengthTitle: "Cigarrlängd",
  lengthAuto: "Som Home Assistant",
  lengthMm: "Millimeter",
  lengthInches: "Tum",
  lengthText:
    "Gäller bara hur cigarrers längd visas och skrivs in, för alla; inget sparat ändras. Ringmått och temperaturer påverkas inte.",
  restTitle: "Lagring efter frakt",
  restGoal: "Standardmål för lagring",
  restText:
    "Nya köp får det här lagringsmålet om inte cigarren har ett eget. Varje köp visas som Färsk, Lagras eller Mogen, och Home Assistant får en ”mogen att röka”-händelse när målet nås.",
  smokeByTitle: "Rök senast",
  smokeWithin: "Standardtid att röka inom, räknat från mogen",
  smokeByText:
    "Nya köp får det här fönstret om inte cigarren har ett eget. Mot slutet visar köpet ”Rök snart” och sedan ”Förbi fönstret”, och Home Assistant får händelsen ”rökfönstret stänger”. Takt och statistik hjälper dig att röka dem i tid.",
  weatherHomeTitle: "Väder hemma",
  weatherEntity: "Väderentitet",
  weatherHomeText: "Används för cigarrstunder utomhus hemma: temperatur, luftfuktighet, vind, byar och vädret vid tillfället.",
  weatherAwayTitle: "Väder borta",
  weatherAwayCheck: "Hämta vädret för cigarrstunder utomhus borta",
  weatherAwayText:
    "Skickar platsens koordinater (avrundade till ungefär 1 km) och tiden för cigarrstunden till Open-Meteo (open-meteo.com), en gratis vädertjänst, som svarar med temperatur, luftfuktighet, vind och väder för den timmen. Bara för platser borta som har koordinater; inget skickas när detta är avstängt. Väderdata från Open-Meteo.com, CC BY 4.0.",
  calendarTitle: "Kalender",
  calendarCheck: "Visa cigarrstunder i Vitola-kalendern",
  calendarText:
    "Vitola-kalendern visar alltid när köp är mogna att röka och när det är dags för befuktning. Med detta på visar den också varje cigarrstund från dagboken, med sitt betyg. Alla som kan se kalendern ser dem.",
  labelsTitle: "Etiketter och taggar",
  suppliesTitle: "Tillbehör",
  suppliesText: "Fuktpaket, fuktpärlor, butan och resten, räknade, med en varning när något håller på att ta slut.",
  open: "Öppna",
  labelsText: "Skriv ut QR-etiketter för humidorer, hyllor och lådor, och koppla Home Assistants NFC-taggar till dem.",
  placesTitle: "Platser",
  addPlace: "Lägg till plats",
  placeSensors: { one: "{count} sensor", other: "{count} sensorer" },
  placeHome: "hemma",
  placeAway: "borta",
  exportTitle: "Export",
  exportText: "Allt i en zip-fil (att spara eller flytta till en annan Home Assistant), eller som kalkylblad.",
  exportZip: "Allt med foton",
  exportNoPhotos: "Utan foton",
  exportStock: "Lager (CSV)",
  exportJournal: "Rökdagbok (CSV)",
  printList: "Skriv ut lista",
  flavorsTitle: "Dina smaker",
  flavorsText: "Läggs till i smakhjulet under ”Dina”.",
  removeFlavor: "Ta bort {tag}",
  flavorPlaceholder: "t.ex. stall",
} satisfies Translated<typeof en>;

/** Keys whose Swedish is intentionally the same as the English. */
export const same: string[] = ["importTitle", "exportTitle", "importSourceMyHumidor"];
