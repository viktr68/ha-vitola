import type en from "../en/compare.ts";
import type { Translated } from "../types.ts";

export default {
  open: "Comparar por reposo",
  sub: { one: "{count} fumada, primero el reposo más corto", other: "{count} fumadas, primero el reposo más corto" },
  whose: "Fumadas de quién",
  mine: "Tuyas",
  everyone: "Todos",
  tooFew: "Aún no hay nada que comparar: se necesitan dos fumadas de este puro.",
  tooFewMine: "Para comparar se necesitan dos fumadas tuyas de este puro. Elige Todos para ver las del hogar.",
  restUnknown: "Reposo desconocido",
  restUnknownWhy: "no viene de una compra",
  sameDay: "fumado el día que llegó",
  chartTitle: "Puntuación frente a reposo",
  chartHint: "Toca un punto para verlo",
  chartNeeds: "La gráfica aparece cuando tres fumadas tienen puntuación y un reposo conocido.",
  dot: "{rest} · {score} · {date}",
  score: "Puntuación",
  noScore: "Sin puntuación",
  smokedBy: "Fumado por",
  openReview: "Abrir esta reseña",
} satisfies Translated<typeof en>;

/** Keys whose Spanish is intentionally the same as the English. */
export const same: string[] = ["dot"];
