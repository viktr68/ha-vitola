import type en from "../en/like.ts";
import type { Translated } from "../types.ts";

export default {
  title: "Más como este",
  howAlike:
    "Parecidos por perfil de sabores (60 %) y por capa, fortaleza, país, formato y tamaño (40 %); solo por estos últimos en los puros sin sabores reseñados.",
  nothingAlike: "Nada en existencia se parece mucho a este.",
  askPicker: "Más en ¿Qué debería fumar?",
  question: "Algo parecido a…",
  anyCigar: "Cualquier puro",
  questionHint: "Los más parecidos primero. Nunca el mismo puro.",
} satisfies Translated<typeof en>;

/** Keys whose Spanish is intentionally the same as the English. */
export const same: string[] = [];
