import type en from "../en/nav.ts";
import type { Translated } from "../types.ts";

export default {
  humidors: "Humidor",
  journal: "Diario",
  wishlist: "Desideri",
  stats: "Statistiche",
  settings: "Impostazioni",
} satisfies Translated<typeof en>;

/** Keys whose Italian is intentionally the same as the English. */
export const same: string[] = [];
