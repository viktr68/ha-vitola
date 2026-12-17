import type en from "../en/nav.ts";
import type { Translated } from "../types.ts";

export default {
  humidors: "Humidorer",
  journal: "Rökdagbok",
  wishlist: "Önskelista",
  stats: "Statistik",
  settings: "Inställningar",
} satisfies Translated<typeof en>;

/** Keys whose Swedish is intentionally the same as the English. */
export const same: string[] = [];
