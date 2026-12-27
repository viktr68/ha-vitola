import type en from "../en/nav.ts";
import type { Translated } from "../types.ts";

export default {
  humidors: "Humidors",
  journal: "Dagboek",
  wishlist: "Verlanglijst",
  stats: "Statistiek",
  settings: "Instellingen",
} satisfies Translated<typeof en>;

export const same: string[] = ["humidors"];
