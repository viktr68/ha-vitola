import type en from "../en/supplies.ts";
import type { Translated } from "../types.ts";

export default {
  emptyTitle: "Nog geen accessoires",
  emptyText:
    "Houd vochtzakjes, vochtparels, aanstekergas en de rest bij. Stel een ondergrens in en Vitola laat weten wanneer iets bijna op is; vervang je de zakjes in een humidor, dan kunnen ze meteen hier worden afgeboekt.",
  add: "Voeg accessoire toe",
  lowCount: { one: "{count} bijna op", other: "{count} bijna op" },
  noneLow: "Niets is bijna op",
  low: "bijna op",
  less: "{name}: één minder",
  more: "{name}: één meer",
  help: "Tik op een accessoire om het te wijzigen. Vervang je de zakjes in een humidor, dan kun je ze in het formulier van de humidor meteen hier afboeken.",
  rh: "{rh}% RV",
  unitPack: { one: "{count} zakje", other: "{count} zakjes" },
  unitJar: { one: "{count} pot", other: "{count} potten" },
  unitCan: { one: "{count} bus", other: "{count} bussen" },
  unitBox: { one: "{count} doosje", other: "{count} doosjes" },
  unitSheet: { one: "{count} vel", other: "{count} vellen" },
  unitPiece: { one: "{count} stuk", other: "{count} stuks" },
  // The form
  kind: "Soort",
  rhLabel: "RV %",
  size: "Formaat",
  sizePlaceholder: "60 g",
  name: "Naam *",
  namePlaceholder: "Gedestilleerd water",
  packName: "Boveda {rh}%",
  nameMissing: "Geef een naam op.",
  notANumber: "Aantallen zijn hele getallen.",
  count: "Hoeveel",
  unit: "Eenheid",
  threshold: "Waarschuw bij een voorraad van",
  optional: "Optioneel",
  thresholdHelp: "Vitola laat het weten als er zoveel of minder over zijn. Laat leeg om nooit een waarschuwing te krijgen.",
  note: "Notitie",
  confirmDelete: "{name} verwijderen?",
  gone: "Dit accessoire is verwijderd.",
} satisfies Translated<typeof en>;

export const same: string[] = ["packName"];
