import type en from "../en/nav.ts";
import type { Translated } from "../types.ts";

export default {
  humidors: "Caves",
  journal: "Journal",
  wishlist: "Envies",
  stats: "Stats",
  settings: "Paramètres",
} satisfies Translated<typeof en>;

export const same: string[] = ["journal", "stats"];
