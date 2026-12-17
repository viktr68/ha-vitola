import type en from "../en/print.ts";
import type { Translated } from "../types.ts";

export default {
  // Styles
  groupingLocation: "Var den ligger",
  groupingBrand: "Per märke",
  groupingMenu: "Meny",
  helpLocation: "Per humidor, hylla och fack: en lista för humidordörren.",
  helpBrand: "Varje cigarr per märke, var den än ligger: samlarens huvudlista.",
  helpMenu: "Märke, cigarr, storlek, styrka och ditt betyg, att ge till en gäst. Inga priser, antal eller platser.",
  titleLocation: "Det här finns i humidorn",
  titleBrand: "Samling",
  titleMenu: "Cigarrmeny",
  // Columns
  colCigar: "Cigarr",
  colSize: "Storlek",
  colWrapper: "Täckblad",
  colStrength: "Styrka",
  colCount: "Antal",
  colLocation: "Plats",
  colDateIn: "Inlagd",
  colRested: "Lagrad",
  colPrice: "Per cigarr",
  colScore: "Mitt betyg",
  // The options screen
  style: "Stil",
  humidors: "Humidorer",
  columns: "Kolumner",
  thumbnails: "Miniatyrbilder",
  prices: "Priser (per cigarr, och värdet i summeringen)",
  heading: "Rubrik",
  title: "Titel",
  dateLine: "Dagens datum under titeln",
  print: "Skriv ut",
  shareFile: "Dela fil…",
  saveFile: "Spara som fil",
  appIos:
    "Home Assistant-appen kan inte skriva ut. Dela eller spara filen och öppna den i Safari (eller Filer) för att skriva ut den eller spara den som PDF, eller öppna Vitola i telefonens webbläsare och skriv ut därifrån.",
  appAndroid:
    "Home Assistant-appen kan inte skriva ut. Spara filen och öppna den i Chrome för att skriva ut den eller spara den som PDF, eller öppna Vitola i telefonens webbläsare och skriv ut därifrån.",
  browserHint: "Webbläsarens utskriftsdialog kan också spara den som PDF; välj A4 eller Letter där.",
  madeHere: "Skapad på den här enheten; Vitola skickar den ingenstans.",
  preview: "Förhandsvisning",
  // The document
  noShelf: "Ingen hylla",
  otherBrand: "Övrigt",
  cigarKinds: { one: "{count} sort", other: "{count} sorter" },
  noPrices: "Inga priser",
  unpriced: { one: "{count} cigarr utan pris", other: "{count} cigarrer utan pris" },
  empty: "Inget i lager.",
  restedYears: { one: "{count} år", other: "{count} år" },
  restedMonths: { one: "{count} månad", other: "{count} månader" },
  restedWeeks: { one: "{count} vecka", other: "{count} veckor" },
  restedDays: { one: "{count} dag", other: "{count} dagar" },
} satisfies Translated<typeof en>;

/** Keys whose Swedish is intentionally the same as the English. */
export const same: string[] = [];
