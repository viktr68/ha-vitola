import type en from "../en/where.ts";
import type { Translated } from "../types.ts";

export default {
  settingsTitle: "Plek op basis van mijn locatie",
  settingsCheck: "Stel op basis van mijn locatie voor waar ik rook",
  settingsText:
    "Als je een smoke start of noteert, leest Vitola in de geschiedenis van Home Assistant waar jouw persoon op dat moment was en stelt het de opgeslagen plek voor waar je was (binnen 300 m), of een plek thuis als je thuis was. Daarvoor moet er een persoon aan je gebruiker zijn gekoppeld, met een telefoon die zijn locatie doorgeeft. Er gaat niets je Home Assistant uit, en alleen de plek die je laat staan, wordt bewaard.",
  fromLocation: "Op basis van je locatie",
  useMyLocation: "Gebruik mijn locatie",
  noLocation: "Home Assistant heeft op dit moment geen locatie voor je.",
} satisfies Translated<typeof en>;

export const same: string[] = [];
