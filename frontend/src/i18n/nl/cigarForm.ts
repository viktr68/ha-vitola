import type en from "../en/cigarForm.ts";
import type { Translated } from "../types.ts";

export default {
  deleted: "Deze sigaar is verwijderd.",
  needsBrand: "Een sigaar heeft een merk nodig.",
  fromScan: "uit scan",
  brand: "Merk *",
  line: "Serie",
  vitolaName: "Vitolanaam",
  shape: "Model",
  lengthInches: "Lengte (inch)",
  lengthMm: "Lengte (mm)",
  ringGauge: "Ringmaat",
  cap: "Kop",
  capPlain: "Gewoon",
  boxPressed: "Box-pressed",
  wrapper: "Dekblad",
  binder: "Omblad",
  filler: "Binnengoed",
  fillerPlaceholder: "Nicaragua, Dominicaanse Republiek",
  country: "Land van herkomst",
  strength: "Sterkte",
  lowStock: "Waarschuw bij een voorraad van",
  lowStockOff: "Uit",
  publishedRating: "Gepubliceerde score",
  publishedScore: "Score",
  publishedSource: "Score van",
  publishedYear: "Jaar van de score",
  publishedHint:
    "De score van een tijdschrift, zoals Cigar Aficionado, 0–100; voeg een rij toe als de sigaar opnieuw is beoordeeld. Blijft gescheiden van je eigen scores.",
  addRating: "Voeg nog een score toe",
  removeRating: "Verwijder deze score",
  restGoal: "Rustdoel voor nieuwe aankopen",
  restGoalDefault: "Standaard uit de instellingen",
  smokeWithin: "Rookperiode, vanaf rookklaar",
  band: "Bandje",
  addBand: "Voeg bandje toe",
  photos: "Foto's",
  notes: "Notities",
} satisfies Translated<typeof en>;

export const same: string[] = ["boxPressed", "publishedScore"];
