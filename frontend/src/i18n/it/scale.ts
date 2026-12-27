import type en from "../en/scale.ts";
import type { Translated } from "../types.ts";

export default {
  hint: "Aggiungi lunghezza e cepo per vederlo disegnato in scala.",
  compare: "Confronta misure",
  compareWith: "Confronta con",
  pickCigar: "Scegli un sigaro",
  aria: "Sigaro disegnato in scala, lunghezza {length}, cepo {ring}",
  ariaShape: "{shape} in scala, lunghezza {length}, cepo {ring}",
  inches: { one: "{count} pollice", other: "{count} pollici" },
  millimetres: { one: "{count} millimetro", other: "{count} millimetri" },
  silhouette: "Sagoma",
} satisfies Translated<typeof en>;

/** Keys whose Italian is intentionally the same as the English. */
export const same: string[] = [];
