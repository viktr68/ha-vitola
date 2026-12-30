// The guest page's own words (SPEC §13.6), the same in every integration that has one.

import type en from "../en/guest.ts";
import type { Translated } from "../types.ts";

export default {
  loading: "De kaart wordt geladen…",
  ended: "De gastenpagina is afgesloten",
  endedText: "Vraag je gastheer om een nieuwe code.",
  tvTitle: "Toon de kaart op dit scherm",
  tvText: "Typ deze code op je telefoon in {app}: Gastenpagina, onder Toon op een tv.",
  unavailable: "Net op",
  stale: "Even geen verbinding, dus dit kan verouderd zijn.",
  nothing: "Er staat nu niets op de kaart.",
  help: "Help me kiezen",
  scan: "Scan de code om dit op je telefoon te zien",
  close: "Sluit",
  skip: "Je mag elke vraag overslaan.",
  surprise: "Verras me",
  another: "Nog een verrassing",
  near: "Niets past bij alle antwoorden. Dit komt het dichtst in de buurt.",
} satisfies Translated<typeof en>;

/** Keys whose Dutch is intentionally the same as the English. */
export const same: string[] = [];
