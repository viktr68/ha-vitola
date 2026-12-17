import type en from "../en/place.ts";
import type { Translated } from "../types.ts";

export default {
  name: "Namn *",
  namePlaceholder: "Altanen",
  atHome: "Hemma",
  sensors: "Sensorer",
  sensorsText: "Läses av vid tiden för varje cigarrstund här.",
  sensorsIndoor: "Inomhus används bara dessa.",
  sensorsOutdoor: "Utomhus går dessa före väderentiteten i Vitolas inställningar.",
  location: "Position",
  locationText:
    "Valfritt. Med ”Väder borta” påslaget i Vitolas inställningar får cigarrstunder utomhus här vädret från Open-Meteo för dessa koordinater. I en kartapp kan du hålla fingret på platsen för att kopiera dem.",
  latitude: "Latitud",
  longitude: "Longitud",
  notes: "Anteckningar",
  usedBy: { one: "{count} omdöme från den här platsen", other: "{count} omdömen från den här platsen" },
  add: "Lägg till plats",
  needName: "Ge den ett namn.",
  deleteConfirm: "Ta bort {name}?",
} satisfies Translated<typeof en>;

/** Keys whose Swedish is intentionally the same as the English. */
export const same: string[] = [];
