// Drinks and what goes with a cigar (SPEC §13.3). The kinds' names and the reasons come from the backend
// (strings/<lang>.json "drink" and "pairing").

import type en from "../en/pairing.ts";
import type { Translated } from "../types.ts";

export default {
  title: "Passar till",
  goesWithThis: "Passar till den här cigarren",
  askKind: "Vad är det för sorts dryck?",
  askHint: "Frågan ställs en gång för {name}. Statistiken räknar efter sort.",
  pickKind: "Välj sort",
  skip: "Hoppa över",
  drinks: "Drycker",
  drinksIntro: "Dryckerna till era cigarrstunder och vilken sort var och en är. Tryck på en för att byta namn, slå ihop den med en annan eller ta bort den.",
  drinksNone: "Inga drycker än. De hamnar här från cigarrstunderna du loggar.",
  sortTitle: "Sortera dina drycker",
  sorted: "Sorterade",
  noKind: "Ingen sort än",
  kindOf: "Sort för {name}",
  sameDrinkAs: "Samma dryck som…",
  confirmRemove: "Ta bort {name} från listan? Cigarrstunderna behåller texten, men sorten glöms.",
  remove: "Ta bort",
  alcoholCheck: "Föreslå drycker med alkohol",
  alcoholText: "Stäng av så är alla drycker Vitola föreslår utan alkohol, för alla här. Det du själv skriver och statistiken påverkas inte.",
} satisfies Translated<typeof en>;

/** Keys whose Swedish is intentionally the same as the English. */
export const same: string[] = [];
