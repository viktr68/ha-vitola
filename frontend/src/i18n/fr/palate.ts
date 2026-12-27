import type en from "../en/palate.ts";
import type { Translated } from "../types.ts";

export default {
  tapSpoke: "Touchez une famille d'arômes pour la voir",
  yourPalate: "Votre palais",
  noneYours: "Aucun de vos avis sur cette période n'a encore d'arômes.",
  fromSmokes: { one: "D'après {count} de vos dégustations avec arômes.", other: "D'après {count} de vos dégustations avec arômes." },
  weighting: "Les arômes comptent selon leur intensité dans chaque tiers ; 1,5× dans les dégustations notées au-dessus de votre moyenne, moitié moins dans celles en dessous.",
  topFlavors: "Vos arômes principaux",
  smokes: { one: "{count} dégustation", other: "{count} dégustations" },
  showAll: "Tout afficher ({count})",
  showFewer: "Afficher moins",
  ownTagsNote: "Les arômes que vous avez ajoutés comptent dans les arômes principaux, pas sur le radar.",
  cigarProfile: "Profil aromatique",
  everyone: "Tout le monde",
  mine: "Moi",
  noneMine: "Aucun de vos avis sur ce cigare n'a encore d'arômes.",
  cigarFromSmokes: { one: "D'après {count} dégustation avec arômes.", other: "D'après {count} dégustations avec arômes." },
  cigarWeighting: "Les arômes comptent selon leur intensité dans chaque tiers.",
  compareWith: "Comparer avec…",
  stopComparing: "Arrêter la comparaison",
} satisfies Translated<typeof en>;

export const same: string[] = [];
