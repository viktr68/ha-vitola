import type en from "../en/pause.ts";
import type { Translated } from "../types.ts";

export default {
  pause: "Pauzeer alarm",
  intro: "Het vochtigheidsalarm blijft tot dan uit, en die tijd telt niet mee in de cijfers van de humidor.",
  why: "Waarom",
  howLong: "Hoe lang",
  hours: "Uren",
  days: "Dagen",
  until: "Tot",
  go: "Pauzeer",
  change: "Wijzig",
  resume: "Hervat nu",
  line: "Alarm gepauzeerd tot {until} · {reason}",
  leftOutDays: {
    one: "{count} dag pauze ({reasons}) telt niet mee.",
    other: "{count} dagen pauze ({reasons}) tellen niet mee.",
  },
  leftOutHours: {
    one: "{count} uur pauze ({reasons}) telt niet mee.",
    other: "{count} uur pauze ({reasons}) telt niet mee.",
  },
  leftOutShort: "pauzes niet meegeteld",
  allPaused: "Het alarm was de hele tijd gepauzeerd, dus er valt niets te beoordelen.",
  steadyDays: {
    one: "De laatste dag zonder onderbreking binnen je streefwaarde.",
    other: "De laatste {count} dagen zonder onderbreking binnen je streefwaarde.",
  },
  steadyHours: {
    one: "Het laatste uur zonder onderbreking binnen je streefwaarde.",
    other: "De laatste {count} uur zonder onderbreking binnen je streefwaarde.",
  },
  inSeasoning: "acclimatiseren",
  inCalibrating: "kalibreren",
  inCleaning: "schoonmaken",
  inOther: "andere reden",
  graph: "gepauzeerd: {reason}",
  duringTest: "Pauzeer het alarm zolang de sensor in de test zit",
  startTest: "Start de test",
  testHelp:
    "Het alarm blijft hoogstens 2 dagen uit. Zodra je de kalibratie bewaart, eindigt de pauze 2 uur later, als de sensor in de humidor tot rust is gekomen.",
} satisfies Translated<typeof en>;

export const same: string[] = [];
