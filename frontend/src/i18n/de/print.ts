import type en from "../en/print.ts";
import type { Translated } from "../types.ts";

export default {
  // Styles
  groupingLocation: "Wo sie liegt",
  groupingBrand: "Nach Marke",
  groupingMenu: "Zigarrenkarte",
  helpLocation: "Nach Humidor, Ebene und Fach: eine Liste für die Humidortür.",
  helpBrand: "Jede Zigarre nach Marke, egal wo sie liegt: die Gesamtliste für Sammler.",
  helpMenu: "Marke, Zigarre, Größe, Stärke und deine Wertung, zum Überreichen an einen Gast. Keine Preise, Mengen oder Orte.",
  titleLocation: "Was im Humidor ist",
  titleBrand: "Sammlung",
  titleMenu: "Zigarrenkarte",
  // Columns
  colCigar: "Zigarre",
  colSize: "Größe",
  colWrapper: "Deckblatt",
  colStrength: "Stärke",
  colCount: "Anzahl",
  colLocation: "Lagerort",
  colDateIn: "Eingelagert",
  colRested: "Gelagert",
  colPrice: "Pro Zigarre",
  colScore: "Meine Wertung",
  // The options screen
  style: "Stil",
  humidors: "Humidore",
  columns: "Spalten",
  thumbnails: "Vorschaubilder",
  prices: "Preise (pro Zigarre, und der Wert in den Summen)",
  heading: "Überschrift",
  title: "Titel",
  dateLine: "Heutiges Datum unter dem Titel",
  print: "Drucken",
  shareFile: "Datei teilen…",
  saveFile: "Als Datei speichern",
  appIos:
    "Die Home-Assistant-App kann nicht drucken. Teile oder speichere die Datei und öffne sie in Safari (oder Dateien), um sie zu drucken oder als PDF zu speichern; oder öffne Vitola im Browser deines Handys und drucke von dort.",
  appAndroid:
    "Die Home-Assistant-App kann nicht drucken. Speichere die Datei und öffne sie in Chrome, um sie zu drucken oder als PDF zu speichern; oder öffne Vitola im Browser deines Handys und drucke von dort.",
  browserHint: "Der Druckdialog deines Browsers kann sie auch als PDF speichern; wähle dort A4 oder Letter.",
  madeHere: "Auf diesem Gerät erstellt; Vitola sendet sie nirgendwohin.",
  preview: "Druckvorschau",
  // The document
  noShelf: "Keine Ebene",
  otherBrand: "Andere",
  cigarKinds: { one: "{count} Sorte", other: "{count} Sorten" },
  noPrices: "Keine Preise",
  unpriced: { one: "{count} Zigarre ohne Preis", other: "{count} Zigarren ohne Preis" },
  empty: "Nichts im Bestand.",
  restedYears: { one: "{count} Jahr", other: "{count} Jahre" },
  restedMonths: { one: "{count} Monat", other: "{count} Monate" },
  restedWeeks: { one: "{count} Woche", other: "{count} Wochen" },
  restedDays: { one: "{count} Tag", other: "{count} Tage" },
} satisfies Translated<typeof en>;

export const same: string[] = [];
