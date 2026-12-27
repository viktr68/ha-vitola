import type en from "../en/print.ts";
import type { Translated } from "../types.ts";

export default {
  // Styles
  groupingLocation: "Waar ze liggen",
  groupingBrand: "Op merk",
  groupingMenu: "Sigarenkaart",
  helpLocation: "Per humidor, plank en vak: een lijst voor op de deur van de humidor.",
  helpBrand: "Elke sigaar op merk, waar hij ook ligt: de complete lijst voor de verzamelaar.",
  helpMenu: "Merk, sigaar, maat, sterkte en jouw score, om aan een gast te geven. Geen prijzen, aantallen of plekken.",
  titleLocation: "Wat er in de humidor ligt",
  titleBrand: "Collectie",
  titleMenu: "Sigarenkaart",
  // Columns
  colCigar: "Sigaar",
  colSize: "Maat",
  colWrapper: "Dekblad",
  colStrength: "Sterkte",
  colCount: "Aantal",
  colLocation: "Plek",
  colDateIn: "Erin sinds",
  colRested: "Rust",
  colPrice: "Per sigaar",
  colScore: "Mijn score",
  // The options screen
  style: "Stijl",
  humidors: "Humidors",
  columns: "Kolommen",
  thumbnails: "Miniaturen",
  prices: "Prijzen (per sigaar, en de waarde in de totalen)",
  heading: "Kop",
  title: "Titel",
  dateLine: "Datum van vandaag onder de titel",
  print: "Print",
  shareFile: "Deel bestand…",
  saveFile: "Bewaar als bestand",
  appIos:
    "De Home Assistant-app kan niet printen. Deel of bewaar het bestand en open het in Safari (of Bestanden) om het te printen of als pdf te bewaren; of open Vitola in de browser van je telefoon en print van daaruit.",
  appAndroid:
    "De Home Assistant-app kan niet printen. Bewaar het bestand en open het in Chrome om het te printen of als pdf te bewaren; of open Vitola in de browser van je telefoon en print van daaruit.",
  browserHint: "Het printvenster van je browser kan de lijst ook als pdf bewaren; kies daar A4 of Letter.",
  madeHere: "Op dit apparaat gemaakt; Vitola stuurt de lijst nergens heen.",
  preview: "Afdrukvoorbeeld",
  // The document
  noShelf: "Geen plank",
  otherBrand: "Overige",
  cigarKinds: { one: "{count} soort", other: "{count} soorten" },
  noPrices: "Geen prijzen",
  unpriced: { one: "{count} sigaar zonder prijs", other: "{count} sigaren zonder prijs" },
  empty: "Niets op voorraad.",
  restedYears: { one: "{count} jaar", other: "{count} jaar" },
  restedMonths: { one: "{count} maand", other: "{count} maanden" },
  restedWeeks: { one: "{count} week", other: "{count} weken" },
  restedDays: { one: "{count} dag", other: "{count} dagen" },
} satisfies Translated<typeof en>;

export const same: string[] = ["humidors", "print"];
