import type en from "../en/pause.ts";
import type { Translated } from "../types.ts";

export default {
  pause: "Alarm pausieren",
  intro: "Der Feuchtigkeitsalarm bleibt bis dahin aus, und diese Zeit zählt nicht in den Werten des Humidors.",
  why: "Grund",
  howLong: "Wie lange",
  hours: "Stunden",
  days: "Tage",
  until: "Bis",
  go: "Pausieren",
  change: "Ändern",
  resume: "Jetzt fortsetzen",
  line: "Alarm pausiert bis {until} · {reason}",
  leftOutDays: {
    one: "{count} Tag Pause ({reasons}) ist nicht mitgerechnet.",
    other: "{count} Tage Pause ({reasons}) sind nicht mitgerechnet.",
  },
  leftOutHours: {
    one: "{count} Stunde Pause ({reasons}) ist nicht mitgerechnet.",
    other: "{count} Stunden Pause ({reasons}) sind nicht mitgerechnet.",
  },
  leftOutShort: "Pausen nicht mitgerechnet",
  allPaused: "Der Alarm war die ganze Zeit pausiert, daher gibt es nichts zu beurteilen.",
  steadyDays: {
    one: "Seit einem Tag ohne Unterbrechung im Zielbereich.",
    other: "Seit {count} Tagen ohne Unterbrechung im Zielbereich.",
  },
  steadyHours: {
    one: "Seit einer Stunde ohne Unterbrechung im Zielbereich.",
    other: "Seit {count} Stunden ohne Unterbrechung im Zielbereich.",
  },
  inSeasoning: "Erstbefeuchtung",
  inCalibrating: "Kalibrierung",
  inCleaning: "Reinigung",
  inOther: "anderer Grund",
  graph: "pausiert: {reason}",
  duringTest: "Alarm pausieren, solange der Sensor im Test ist",
  startTest: "Test starten",
  testHelp:
    "Der Alarm bleibt höchstens 2 Tage aus. Sobald du die Kalibrierung speicherst, endet die Pause 2 Stunden später, wenn sich der Sensor im Humidor eingependelt hat.",
} satisfies Translated<typeof en>;

export const same: string[] = [];
