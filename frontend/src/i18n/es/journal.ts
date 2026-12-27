import type en from "../en/journal.ts";
import type { Translated } from "../types.ts";

export default {
  emptyTitle: "Aún no hay fumadas",
  emptyText: "Registra una fumada con un puro de tu humidor, o con uno que fumaste en otro lado.",
  logSmoke: "Registrar una fumada",
  search: "Buscar puros, notas, bebidas",
  allPlaces: "Todos los lugares",
  anyScore: "Cualquier puntuación",
  newest: "Más recientes",
  best: "Mejores",
  favorites: "Favoritos",
  smokes: { one: "{count} fumada", other: "{count} fumadas" },
  average: "promedio {score}",
  withLabel: "Con",
  withAnyone: "Con cualquiera",
} satisfies Translated<typeof en>;

/** Keys whose Spanish is intentionally the same as the English. */
export const same: string[] = [];
