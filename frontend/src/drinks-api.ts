// The household's drinks, their kinds, and what goes with a cigar (SPEC §13.3). A review keeps its
// drink as typed; the record of that name says what kind it is. The rules are the server's (pairing.py).

import type { Hass, Index } from "./api";
import type { Message } from "./i18n/index.ts";
import { messageText } from "./i18n/messages.ts";

export interface Drink {
  id: string;
  name: string;
  /** null: nobody has said what kind it is. */
  kind: string | null;
  /** How many smokes had it. */
  smokes: number;
}

export interface DrinkKind {
  kind: string;
  family: string;
  alcohol: boolean;
}

export interface PairingSuggestion {
  kind: string;
  alcohol: boolean;
  /** From the viewer's own smokes, not from the guide. */
  yours: boolean;
  reason: Message;
}

export interface Pairing {
  suggestions: PairingSuggestion[];
  /** Why there are none. */
  message: Message | null;
  /** What they were chosen by. */
  how: Message | null;
  water: Message | null;
}

export const drinksApi = {
  lookUp: (hass: Hass, name: string) =>
    hass.callWS<{ known: boolean; kind: string | null; ask: boolean }>({ type: "vitola/drinks/look_up", name }),
  /** The form's "What kind of drink is it?"; null is Skip. */
  answer: (hass: Hass, name: string, kind: string | null) =>
    hass.callWS<Drink>({ type: "vitola/drinks/answer", name, kind }),
  update: (hass: Hass, drink_id: string, values: { name?: string; kind?: string | null }) =>
    hass.callWS<Drink>({ type: "vitola/drinks/update", drink_id, values }),
  merge: (hass: Hass, source_id: string, target_id: string) =>
    hass.callWS<Drink>({ type: "vitola/drinks/merge", source_id, target_id }),
  remove: (hass: Hass, drink_id: string) => hass.callWS<void>({ type: "vitola/drinks/remove", drink_id }),
  suggest: (hass: Hass, cigar_id: string) => hass.callWS<Pairing>({ type: "vitola/pairing/suggest", cigar_id }),
};

/** Every remembered drink, most used first. */
export const drinksOf = (index: Index): Drink[] => index.data.drinks ?? [];
export const drinkKinds = (index: Index): DrinkKind[] => index.data.drink_kinds ?? [];

/** For the start of a line: a kind's name is stored as it stands inside a sentence. */
export const capital = (text: string): string => text.charAt(0).toLocaleUpperCase() + text.slice(1);

export const kindName = (kind: string): string => messageText({ key: `drink.${kind}` });
export const kindTitle = (kind: string): string => capital(kindName(kind));

/** The kinds in the table's order, under their families: spirits, wine, beer, cocktails, without alcohol. */
export function kindFamilies(kinds: DrinkKind[]): { family: string; kinds: string[] }[] {
  const out: { family: string; kinds: string[] }[] = [];
  for (const k of kinds) {
    const group = out.find((g) => g.family === k.family);
    if (group) group.kinds.push(k.kind);
    else out.push({ family: k.family, kinds: [k.kind] });
  }
  return out;
}

/** The two for one line: the first, and one without alcohol when the first has it; else the next. */
export function twoOf(suggestions: Pick<PairingSuggestion, "kind" | "alcohol">[]): string[] {
  const [first, ...rest] = suggestions;
  if (!first) return [];
  const second = (first.alcohol && rest.find((s) => !s.alcohol)) || rest[0];
  return second ? [first.kind, second.kind] : [first.kind];
}
