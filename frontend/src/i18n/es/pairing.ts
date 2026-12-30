// Drinks and what goes with a cigar (SPEC §13.3). The kinds' names and the reasons come from the backend
// (strings/<lang>.json "drink" and "pairing").

import type en from "../en/pairing.ts";
import type { Translated } from "../types.ts";

export default {
  title: "Va bien con",
  goesWithThis: "Va bien con este puro",
  askKind: "¿Qué tipo de bebida es?",
  askHint: "Se pregunta una sola vez por {name}. Las estadísticas cuentan por tipo.",
  pickKind: "Elige un tipo",
  skip: "Omitir",
  drinks: "Bebidas",
  drinksIntro: "Las bebidas de tus fumadas y de qué tipo es cada una. Toca una para cambiarle el nombre, combinarla con otra o quitarla.",
  drinksNone: "Aún no hay bebidas. Llegan aquí desde las fumadas que registras.",
  sortTitle: "Clasifica tus bebidas",
  sorted: "Clasificadas",
  noKind: "Aún sin tipo",
  kindOf: "Tipo de {name}",
  sameDrinkAs: "La misma bebida que…",
  confirmRemove: "¿Quitar {name} de la lista? Sus fumadas conservan el texto; su tipo se olvida.",
  remove: "Quitar",
  alcoholCheck: "Sugerir bebidas con alcohol",
  alcoholText: "Si lo desactivas, todas las bebidas que sugiere Vitola son sin alcohol, para todos en casa. Lo que escribes y las estadísticas no cambian.",
} satisfies Translated<typeof en>;

/** Keys whose Spanish is intentionally the same as the English. */
export const same: string[] = [];
