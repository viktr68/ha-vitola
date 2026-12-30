// Drinks and what goes with a cigar (SPEC §13.3). The kinds' names and the reasons come from the backend
// (strings/<lang>.json "drink" and "pairing").

import type en from "../en/pairing.ts";
import type { Translated } from "../types.ts";

export default {
  title: "Past erbij",
  goesWithThis: "Past bij deze sigaar",
  askKind: "Wat voor drankje is het?",
  askHint: "Deze vraag komt maar één keer voor {name}. De statistieken tellen per soort.",
  pickKind: "Kies een soort",
  skip: "Overslaan",
  drinks: "Drankjes",
  drinksIntro: "De drankjes bij jullie smokes en welke soort elk is. Tik op een drankje om het te hernoemen, samen te voegen met een ander of te verwijderen.",
  drinksNone: "Nog geen drankjes. Ze komen hier uit de smokes die je noteert.",
  sortTitle: "Deel je drankjes in",
  sorted: "Ingedeeld",
  noKind: "Nog geen soort",
  kindOf: "Soort van {name}",
  sameDrinkAs: "Hetzelfde drankje als…",
  confirmRemove: "{name} uit de lijst verwijderen? De smokes houden de tekst; de soort wordt vergeten.",
  remove: "Verwijder",
  alcoholCheck: "Drankjes met alcohol voorstellen",
  alcoholText: "Zet je dit uit, dan is elk drankje dat Vitola voorstelt zonder alcohol, voor iedereen hier. Wat je zelf invult en de statistieken blijven zoals ze zijn.",
} satisfies Translated<typeof en>;

/** Keys whose Dutch is intentionally the same as the English. */
export const same: string[] = [];
