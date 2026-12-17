import type en from "../en/scale.ts";
import type { Translated } from "../types.ts";

export default {
  hint: "Fyll i längd och ringmått så ritas cigarren i skala.",
  compare: "Jämför storlek",
  compareWith: "Jämför med",
  pickCigar: "Välj en cigarr",
  aria: "Cigarr ritad i skala, {length} lång, ringmått {ring}",
  ariaShape: "{shape} ritad i skala, {length} lång, ringmått {ring}",
  inches: { one: "{count} tum", other: "{count} tum" },
  millimetres: { one: "{count} millimeter", other: "{count} millimeter" },
  silhouette: "Siluett",
} satisfies Translated<typeof en>;

export const same: string[] = [];
