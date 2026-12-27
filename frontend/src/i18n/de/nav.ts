import type en from "../en/nav.ts";
import type { Translated } from "../types.ts";

export default {
  humidors: "Humidore",
  journal: "Tagebuch",
  wishlist: "Wunschliste",
  stats: "Statistik",
  settings: "Einstellungen",
} satisfies Translated<typeof en>;

export const same: string[] = [];
