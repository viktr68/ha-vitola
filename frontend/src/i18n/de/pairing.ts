// Drinks and what goes with a cigar (SPEC §13.3). The kinds' names and the reasons come from the backend
// (strings/<lang>.json "drink" and "pairing").

import type en from "../en/pairing.ts";
import type { Translated } from "../types.ts";

export default {
  title: "Passt dazu",
  goesWithThis: "Passt zu dieser Zigarre",
  askKind: "Was für ein Getränk ist das?",
  askHint: "Die Frage kommt für {name} nur einmal. Die Statistik zählt nach Getränkeart.",
  pickKind: "Art wählen",
  skip: "Überspringen",
  drinks: "Getränke",
  drinksIntro: "Die Getränke zu euren Smokes und welche Art jedes ist. Tippe auf eines, um es umzubenennen, mit einem anderen zusammenzuführen oder zu entfernen.",
  drinksNone: "Noch keine Getränke. Sie kommen aus den Smokes, die du einträgst.",
  sortTitle: "Ordne deine Getränke zu",
  sorted: "Zugeordnet",
  noKind: "Noch keine Art",
  kindOf: "Art von {name}",
  sameDrinkAs: "Dasselbe Getränk wie…",
  confirmRemove: "{name} aus der Liste entfernen? Die Smokes behalten den Text, die Art wird vergessen.",
  remove: "Entfernen",
  alcoholCheck: "Getränke mit Alkohol vorschlagen",
  alcoholText: "Ausgeschaltet schlägt Vitola nur Getränke ohne Alkohol vor, für alle im Haushalt. Was du selbst einträgst und die Statistik bleiben, wie sie sind.",
} satisfies Translated<typeof en>;

/** Keys whose German is intentionally the same as the English. */
export const same: string[] = [];
