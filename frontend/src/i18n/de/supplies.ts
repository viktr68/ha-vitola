import type en from "../en/supplies.ts";
import type { Translated } from "../types.ts";

export default {
  emptyTitle: "Noch keine Vorräte",
  emptyText:
    "Behalte Befeuchterpacks, Perlen, Feuerzeuggas und den Rest im Blick. Gib einem Vorrat eine Warnschwelle, und Vitola sagt dir, wenn er knapp wird; beim Wechsel der Packs eines Humidors können sie von hier genommen werden.",
  add: "Vorrat hinzufügen",
  lowCount: { one: "{count} wird knapp", other: "{count} werden knapp" },
  noneLow: "Nichts wird knapp",
  low: "knapp",
  less: "{name}: eins weniger",
  more: "{name}: eins mehr",
  help: "Tippe auf einen Vorrat, um ihn zu ändern. Werden die Packs eines Humidors gewechselt, bietet sein Formular an, sie von hier zu nehmen.",
  rh: "{rh} % rF",
  unitPack: { one: "{count} Pack", other: "{count} Packs" },
  unitJar: { one: "{count} Glas", other: "{count} Gläser" },
  unitCan: { one: "{count} Dose", other: "{count} Dosen" },
  unitBox: { one: "{count} Schachtel", other: "{count} Schachteln" },
  unitSheet: { one: "{count} Blatt", other: "{count} Blatt" },
  unitPiece: { one: "{count} Stück", other: "{count} Stück" },
  // The form
  kind: "Art",
  rhLabel: "rF %",
  size: "Größe",
  sizePlaceholder: "60 g",
  name: "Name *",
  namePlaceholder: "Destilliertes Wasser",
  packName: "Boveda {rh} %",
  nameMissing: "Gib einen Namen an.",
  notANumber: "Mengen sind ganze Zahlen.",
  count: "Wie viele",
  unit: "Einheit",
  threshold: "Warnung bei niedrigem Bestand ab",
  optional: "Optional",
  thresholdHelp:
    "Vitola sagt dir Bescheid, wenn so viele oder weniger übrig sind. Lass es leer, um nie benachrichtigt zu werden.",
  note: "Notiz",
  confirmDelete: "{name} löschen?",
  gone: "Dieser Vorrat wurde gelöscht.",
} satisfies Translated<typeof en>;

export const same: string[] = ["sizePlaceholder", "name", "packName", "optional"];
