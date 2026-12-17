import type en from "../en/palate.ts";
import type { Translated } from "../types.ts";

export default {
  tapSpoke: "Tryck på en smakgrupp för att se den",
  yourPalate: "Din smakprofil",
  noneYours: "Inget av dina omdömen under perioden har smaker än.",
  fromSmokes: { one: "Från {count} av dina cigarrstunder med smaker.", other: "Från {count} av dina cigarrstunder med smaker." },
  weighting: "Smakerna räknas efter hur starka de är i varje tredjedel: 1,5 gånger så mycket i cigarrstunder du gav högre betyg än ditt snitt, hälften så mycket i dem under.",
  topFlavors: "Dina vanligaste smaker",
  smokes: { one: "{count} cigarrstund", other: "{count} cigarrstunder" },
  showAll: "Visa alla {count}",
  showFewer: "Visa färre",
  ownTagsNote: "Taggar du lagt till själv räknas bland de vanligaste smakerna, men inte i diagrammet.",
  cigarProfile: "Smakprofil",
  everyone: "Alla",
  mine: "Mina",
  noneMine: "Inget av dina omdömen av den här cigarren har smaker än.",
  cigarFromSmokes: { one: "Från {count} cigarrstund med smaker.", other: "Från {count} cigarrstunder med smaker." },
  cigarWeighting: "Smakerna räknas efter hur starka de är i varje tredjedel.",
  compareWith: "Jämför med…",
  stopComparing: "Sluta jämföra",
} satisfies Translated<typeof en>;

/** Keys whose Swedish is intentionally the same as the English. */
export const same: string[] = [];
