import type en from "../en/palate.ts";
import type { Translated } from "../types.ts";

export default {
  tapSpoke: "Tik op een smaakgroep om die te bekijken",
  yourPalate: "Jouw smaakprofiel",
  noneYours: "Geen van je beoordelingen in deze periode heeft al smaken.",
  fromSmokes: { one: "Uit {count} smoke van jou met smaken.", other: "Uit {count} smokes van jou met smaken." },
  weighting:
    "Smaken tellen naar hun intensiteit in elk derde; 1,5× in smokes die je boven je gemiddelde hebt beoordeeld, half in smokes eronder.",
  topFlavors: "Jouw topsmaken",
  smokes: { one: "{count} smoke", other: "{count} smokes" },
  showAll: "Toon alle {count}",
  showFewer: "Toon minder",
  ownTagsNote: "Smaken die je zelf hebt toegevoegd, tellen mee bij de topsmaken, maar niet in het radardiagram.",
  cigarProfile: "Smaakprofiel",
  everyone: "Iedereen",
  mine: "Van mij",
  noneMine: "Geen van je beoordelingen van deze sigaar heeft al smaken.",
  cigarFromSmokes: { one: "Uit {count} smoke met smaken.", other: "Uit {count} smokes met smaken." },
  cigarWeighting: "Smaken tellen naar hun intensiteit in elk derde.",
  compareWith: "Vergelijk met…",
  stopComparing: "Stop met vergelijken",
} satisfies Translated<typeof en>;

export const same: string[] = ["smokes"];
