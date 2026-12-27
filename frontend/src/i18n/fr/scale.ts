import type en from "../en/scale.ts";
import type { Translated } from "../types.ts";

export default {
  hint: "Ajoutez une longueur et un cepo pour le voir dessiné à l'échelle.",
  compare: "Comparer les tailles",
  compareWith: "Comparer avec",
  pickCigar: "Choisir un cigare",
  aria: "Cigare dessiné à l'échelle, longueur {length}, cepo {ring}",
  ariaShape: "{shape} dessiné à l'échelle, longueur {length}, cepo {ring}",
  inches: { one: "{count} pouce", other: "{count} pouces" },
  millimetres: { one: "{count} millimètre", other: "{count} millimètres" },
  silhouette: "Silhouette",
} satisfies Translated<typeof en>;

export const same: string[] = ["silhouette"];
