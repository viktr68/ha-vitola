import type en from "../en/pause.ts";
import type { Translated } from "../types.ts";

export default {
  pause: "Pausa larm",
  intro: "Fuktlarmet är av till dess, och den tiden räknas inte med i humidorns siffror.",
  why: "Varför",
  howLong: "Hur länge",
  hours: "Timmar",
  days: "Dagar",
  until: "Till",
  go: "Pausa",
  change: "Ändra",
  resume: "Återuppta nu",
  line: "Larm pausade till {until} · {reason}",
  leftOutDays: {
    one: "{count} pausad dag ({reasons}) är inte medräknad.",
    other: "{count} pausade dagar ({reasons}) är inte medräknade.",
  },
  leftOutHours: {
    one: "{count} pausad timme ({reasons}) är inte medräknad.",
    other: "{count} pausade timmar ({reasons}) är inte medräknade.",
  },
  leftOutShort: "pausad tid inte medräknad",
  allPaused: "Larmen var pausade hela tiden, så det finns inget att bedöma.",
  steadyDays: {
    one: "Inom målet det senaste dygnet utan avbrott.",
    other: "Inom målet de senaste {count} dagarna utan avbrott.",
  },
  steadyHours: {
    one: "Inom målet den senaste timmen utan avbrott.",
    other: "Inom målet de senaste {count} timmarna utan avbrott.",
  },
  inSeasoning: "konditionering",
  inCalibrating: "kalibrering",
  inCleaning: "rengöring",
  inOther: "annat skäl",
  graph: "pausat: {reason}",
  duringTest: "Pausa larm medan sensorn är i testet",
  startTest: "Starta testet",
  testHelp:
    "Larmen är av i högst 2 dagar. När du har sparat kalibreringen slutar pausen 2 timmar senare, när sensorn har ställt in sig i humidorn.",
} satisfies Translated<typeof en>;

export const same: string[] = [];
