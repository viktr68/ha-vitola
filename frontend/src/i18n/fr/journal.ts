import type en from "../en/journal.ts";
import type { Translated } from "../types.ts";

export default {
  emptyTitle: "Pas encore de dégustation",
  emptyText: "Ajoutez la dégustation d'un cigare de votre cave, ou d'un cigare fumé ailleurs.",
  logSmoke: "Ajouter une dégustation",
  search: "Chercher cigares, remarques, boissons",
  allPlaces: "Tous les lieux",
  anyScore: "Toutes les notes",
  newest: "Récentes",
  best: "Meilleures",
  favorites: "Favoris",
  smokes: { one: "{count} dégustation", other: "{count} dégustations" },
  average: "moyenne {score}",
  withLabel: "Avec",
  withAnyone: "Avec n'importe qui",
} satisfies Translated<typeof en>;

export const same: string[] = [];
