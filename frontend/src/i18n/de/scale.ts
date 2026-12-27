import type en from "../en/scale.ts";
import type { Translated } from "../types.ts";

export default {
  hint: "Gib Länge und Ringmaß an, um sie maßstabsgetreu gezeichnet zu sehen.",
  compare: "Größen vergleichen",
  compareWith: "Vergleichen mit",
  pickCigar: "Zigarre wählen",
  aria: "Zigarre, maßstabsgetreu gezeichnet, {length} lang, Ringmaß {ring}",
  ariaShape: "{shape}, maßstabsgetreu gezeichnet, {length} lang, Ringmaß {ring}",
  inches: { one: "{count} Zoll", other: "{count} Zoll" },
  millimetres: { one: "{count} Millimeter", other: "{count} Millimeter" },
  silhouette: "Silhouette",
} satisfies Translated<typeof en>;

export const same: string[] = ["silhouette"];
