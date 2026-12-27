import type en from "../en/like.ts";
import type { Translated } from "../types.ts";

export default {
  title: "Mehr wie diese",
  howAlike:
    "Ähnlich nach Aromaprofil (60 %) und nach Deckblatt, Stärke, Land, Format und Größe (40 %); nur nach diesen bei Zigarren ohne bewertete Aromen.",
  nothingAlike: "Nichts im Bestand ist dieser sehr ähnlich.",
  askPicker: "Mehr in „Was soll ich rauchen?“",
  question: "Etwas wie…",
  anyCigar: "Beliebige Zigarre",
  questionHint: "Die ähnlichsten zuerst. Nie die Zigarre selbst.",
} satisfies Translated<typeof en>;

export const same: string[] = [];
