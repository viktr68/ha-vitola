import type en from "../en/palate.ts";
import type { Translated } from "../types.ts";

export default {
  tapSpoke: "Toca un grupo de sabores para verlo",
  yourPalate: "Tu paladar",
  noneYours: "Ninguna de tus reseñas de este periodo tiene sabores aún.",
  fromSmokes: { one: "De {count} fumada tuya con sabores.", other: "De {count} fumadas tuyas con sabores." },
  weighting: "Los sabores cuentan según su intensidad en cada tercio; 1.5× en las fumadas que puntuaste por encima de tu promedio, la mitad en las que quedaron por debajo.",
  topFlavors: "Tus sabores principales",
  smokes: { one: "{count} fumada", other: "{count} fumadas" },
  showAll: "Mostrar los {count}",
  showFewer: "Mostrar menos",
  ownTagsNote: "Los sabores que agregaste tú cuentan en los sabores principales, no en el radar.",
  cigarProfile: "Perfil de sabores",
  everyone: "Todos",
  mine: "Míos",
  noneMine: "Ninguna de tus reseñas de este puro tiene sabores aún.",
  cigarFromSmokes: { one: "De {count} fumada con sabores.", other: "De {count} fumadas con sabores." },
  cigarWeighting: "Los sabores cuentan según su intensidad en cada tercio.",
  compareWith: "Comparar con…",
  stopComparing: "Dejar de comparar",
} satisfies Translated<typeof en>;

/** Keys whose Spanish is intentionally the same as the English. */
export const same: string[] = [];
