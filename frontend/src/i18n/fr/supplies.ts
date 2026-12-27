import type en from "../en/supplies.ts";
import type { Translated } from "../types.ts";

export default {
  emptyTitle: "Pas encore d'accessoires",
  emptyText:
    "Suivez vos sachets d'humidité, perles, gaz et le reste. Définissez un seuil de stock bas et Vitola vous prévient quand il est atteint ; quand vous changez les sachets d'une cave, ils peuvent être déduits d'ici.",
  add: "Ajouter un accessoire",
  lowCount: { one: "{count} à racheter", other: "{count} à racheter" },
  noneLow: "Rien à racheter",
  low: "stock bas",
  less: "Un de moins : {name}",
  more: "Un de plus : {name}",
  help: "Touchez un accessoire pour le modifier. Quand les sachets d'une cave sont changés, son formulaire propose de les prendre ici.",
  rh: "{rh} % HR",
  unitPack: { one: "{count} sachet", other: "{count} sachets" },
  unitJar: { one: "{count} pot", other: "{count} pots" },
  unitCan: { one: "{count} recharge", other: "{count} recharges" },
  unitBox: { one: "{count} boîte", other: "{count} boîtes" },
  unitSheet: { one: "{count} feuille", other: "{count} feuilles" },
  unitPiece: { one: "{count} pièce", other: "{count} pièces" },
  // The form
  kind: "Type",
  rhLabel: "HR %",
  size: "Taille",
  sizePlaceholder: "60 g",
  name: "Nom *",
  namePlaceholder: "Eau distillée",
  packName: "Boveda {rh} %",
  nameMissing: "Donnez-lui un nom.",
  notANumber: "Les quantités sont des nombres entiers.",
  count: "Combien",
  unit: "Unité",
  threshold: "Alerte de stock bas à",
  optional: "Facultatif",
  thresholdHelp: "Vitola vous prévient quand il en reste ce nombre ou moins. Laissez vide pour ne recevoir aucune alerte.",
  note: "Remarque",
  confirmDelete: "Supprimer {name} ?",
  gone: "Cet accessoire a été supprimé.",
} satisfies Translated<typeof en>;

export const same: string[] = [];
