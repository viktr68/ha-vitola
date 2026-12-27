import type en from "../en/pace.ts";
import type { Translated } from "../types.ts";

export default {
  left: "Reicht bei deinem Tempo noch etwa {span}",
  none: "In den letzten 12 Monaten nicht aus deinen Humidoren geraucht, daher noch kein Tempo",
  smokeFirstTitle: "Diese zuerst rauchen",
  smokeFirstEmpty: "Nichts ist nahe am Ende seines Fensters oder weit länger gelagert als bei dir üblich.",
  runningOutTitle: "Geht zur Neige",
  runningOutEmpty: "Nichts, was du hoch bewertest, wird knapp.",
  sticksLeft: { one: "noch {count}", other: "noch {count}" },
  windowEnded: "Fenster endete am {date}",
  smokeBy: "Rauchen bis {date}",
  restedBeyond: "{rested} gelagert; bei dir üblich: {usual}",
  atPace: "etwa {span} bei deinem Tempo",
  lowMark: "an der Warnschwelle für niedrigen Bestand",
  youScore: "deine Wertung: {score}",
  more: { one: "{count} weitere", other: "{count} weitere" },
} satisfies Translated<typeof en>;

export const same: string[] = [];
