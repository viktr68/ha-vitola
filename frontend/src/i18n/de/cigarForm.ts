import type en from "../en/cigarForm.ts";
import type { Translated } from "../types.ts";

export default {
  deleted: "Diese Zigarre wurde gelöscht.",
  needsBrand: "Eine Zigarre braucht eine Marke.",
  fromScan: "aus Scan",
  brand: "Marke *",
  line: "Serie",
  vitolaName: "Vitola-Name",
  shape: "Format",
  lengthInches: "Länge (Zoll)",
  lengthMm: "Länge (mm)",
  ringGauge: "Ringmaß",
  cap: "Kopf",
  capPlain: "Schlicht",
  boxPressed: "Boxpressed",
  wrapper: "Deckblatt",
  binder: "Umblatt",
  filler: "Einlage",
  fillerPlaceholder: "Nicaragua, Dominikanische Republik",
  country: "Herkunftsland",
  strength: "Stärke",
  lowStock: "Warnung bei niedrigem Bestand ab",
  lowStockOff: "Aus",
  publishedRating: "Veröffentlichte Wertung",
  publishedScore: "Wertung",
  publishedSource: "Bewertet von",
  publishedYear: "Jahr der Wertung",
  publishedHint:
    "Die Wertung eines Magazins, etwa von Cigar Aficionado, 0–100; füge bei jeder neuen Wertung eine Zeile hinzu. Bleibt getrennt von deinen eigenen Wertungen.",
  addRating: "Weitere Wertung hinzufügen",
  removeRating: "Diese Wertung entfernen",
  restGoal: "Reifeziel für neue Käufe",
  restGoalDefault: "Standard aus den Einstellungen",
  smokeWithin: "Rauchen innerhalb von, ab Rauchreife",
  band: "Bauchbinde",
  addBand: "Bauchbinde hinzufügen",
  photos: "Fotos",
  notes: "Notizen",
} satisfies Translated<typeof en>;

export const same: string[] = [];
