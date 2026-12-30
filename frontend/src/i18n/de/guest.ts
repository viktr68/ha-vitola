// The guest page's own words (SPEC §13.6), the same in every integration that has one.

import type en from "../en/guest.ts";
import type { Translated } from "../types.ts";

export default {
  loading: "Die Karte wird geladen…",
  ended: "Die Gästeseite ist beendet",
  endedText: "Frag deinen Gastgeber nach einem neuen Code.",
  tvTitle: "Die Karte auf diesem Bildschirm zeigen",
  tvText:
    "Gib diesen Code auf deinem Handy in {app} ein: Gästeseite, unter Auf einem Fernseher zeigen.",
  unavailable: "Gerade ausgegangen",
  stale: "Gerade keine Verbindung; das hier ist vielleicht nicht mehr aktuell.",
  nothing: "Gerade steht nichts auf der Karte.",
  help: "Hilf mir wählen",
  scan: "Scanne den Code, um das hier auf deinem Handy zu sehen",
  close: "Schließen",
  skip: "Du kannst jede Frage überspringen.",
  surprise: "Überrasch mich",
  another: "Noch eine Überraschung",
  near: "Nichts passt zu allen Antworten. Das hier kommt am nächsten.",
} satisfies Translated<typeof en>;

/** Keys whose German is intentionally the same as the English. */
export const same: string[] = [];
