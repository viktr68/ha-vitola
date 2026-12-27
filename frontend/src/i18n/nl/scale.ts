import type en from "../en/scale.ts";
import type { Translated } from "../types.ts";

export default {
  hint: "Vul lengte en ringmaat in om de sigaar op schaal getekend te zien.",
  compare: "Vergelijk maten",
  compareWith: "Vergelijk met",
  pickCigar: "Kies een sigaar",
  aria: "Sigaar op schaal getekend, {length} lang, ringmaat {ring}",
  ariaShape: "{shape} op schaal getekend, {length} lang, ringmaat {ring}",
  inches: { one: "{count} inch", other: "{count} inch" },
  millimetres: { one: "{count} millimeter", other: "{count} millimeter" },
  silhouette: "Silhouet",
} satisfies Translated<typeof en>;

export const same: string[] = [];
