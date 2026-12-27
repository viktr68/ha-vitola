import type en from "../en/scale.ts";
import type { Translated } from "../types.ts";

export default {
  hint: "Agrega un largo y un cepo para verlo dibujado a escala.",
  compare: "Comparar tamaños",
  compareWith: "Comparar con",
  pickCigar: "Elige un puro",
  aria: "Puro dibujado a escala, {length} de largo, cepo {ring}",
  ariaShape: "{shape} dibujado a escala, {length} de largo, cepo {ring}",
  inches: { one: "{count} pulgada", other: "{count} pulgadas" },
  millimetres: { one: "{count} milímetro", other: "{count} milímetros" },
  silhouette: "Silueta",
} satisfies Translated<typeof en>;

/** Keys whose Spanish is intentionally the same as the English. */
export const same: string[] = [];
