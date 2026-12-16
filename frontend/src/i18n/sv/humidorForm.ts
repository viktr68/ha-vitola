import type en from "../en/humidorForm.ts";
import type { Translated } from "../types.ts";

export default {
  name: "Namn *",
  namePlaceholder: "Skåpet",
  nameMissing: "Ge den ett namn.",
  type: "Typ",
  capacity: "Kapacitet (cigarrer)",
  optional: "Valfritt",
  photos: "Foton",
  photosHelp: "Det första fotot visas på humidorns kort.",
  climate: "Klimat",
  humiditySensor: "Sensor för luftfuktighet",
  temperatureSensor: "Sensor för temperatur",
  targetMin: "Mål lägst %",
  targetMax: "Mål högst %",
  alertAfter: "Larma efter (minuter)",
  alertHelp: "Larmet för luftfuktighet slår till när luftfuktigheten ligger utanför målområdet så här länge.",
  shelves: "Hyllor",
  shelfName: "Hyllans namn",
  compartmentName: "Fackets namn",
  moveUp: "Flytta upp",
  removeShelf: "Ta bort hylla",
  removeCompartment: "Ta bort fack",
  addCompartment: "Lägg till fack",
  addShelf: "Lägg till hylla",
  humidification: "Befuktning",
  kind: "Sort",
  lastChanged: "Senast bytt",
  changedToday: "Bytt i dag",
  changeEvery: "Byt efter (dagar)",
  notes: "Anteckningar",
  confirmDelete: "Ta bort {name}?",
} satisfies Translated<typeof en>;

/** Keys whose Swedish is intentionally the same as the English. */
export const same: string[] = [];
