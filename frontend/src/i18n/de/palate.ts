import type en from "../en/palate.ts";
import type { Translated } from "../types.ts";

export default {
  tapSpoke: "Tippe auf eine Aromagruppe, um sie zu sehen",
  yourPalate: "Dein Geschmacksprofil",
  noneYours: "Keine deiner Bewertungen in diesem Zeitraum hat bisher Aromen.",
  fromSmokes: { one: "Aus {count} Smoke von dir mit Aromen.", other: "Aus {count} Smokes von dir mit Aromen." },
  weighting:
    "Aromen zählen nach ihrer Intensität in jedem Drittel; 1,5-fach in Smokes, die du über deinem Durchschnitt bewertet hast, halb in denen darunter.",
  topFlavors: "Deine häufigsten Aromen",
  smokes: { one: "{count} Smoke", other: "{count} Smokes" },
  showAll: "Alle {count} zeigen",
  showFewer: "Weniger zeigen",
  ownTagsNote: "Selbst hinzugefügte Tags zählen bei den häufigsten Aromen mit, nicht im Netzdiagramm.",
  cigarProfile: "Aromaprofil",
  everyone: "Alle",
  mine: "Meine",
  noneMine: "Keine deiner Bewertungen dieser Zigarre hat bisher Aromen.",
  cigarFromSmokes: { one: "Aus {count} Smoke mit Aromen.", other: "Aus {count} Smokes mit Aromen." },
  cigarWeighting: "Aromen zählen nach ihrer Intensität in jedem Drittel.",
  compareWith: "Vergleichen mit…",
  stopComparing: "Vergleich beenden",
} satisfies Translated<typeof en>;

export const same: string[] = [];
