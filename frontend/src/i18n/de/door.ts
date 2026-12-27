import type en from "../en/door.ts";
import type { Translated } from "../types.ts";

export default {
  title: "Tür",
  sensor: "Türsensor",
  leftOpenAfter: "Offen gelassen nach (Minuten)",
  help: "Verknüpfe einen Tür- oder Kontaktsensor, um neben dem Klimaverlauf zu sehen, wann der Humidor geöffnet wurde. „Tür offen gelassen“ schaltet sich ein, wenn die Tür so lange offen bleibt.",
  opened: {
    one: "Die Tür wurde einmal geöffnet ({span}).",
    other: "Die Tür wurde {count}-mal geöffnet ({span}).",
  },
  notOpened: "Die Tür wurde nicht geöffnet ({span}).",
  spanSince: "die Zeit seit {date}, dem Beginn des Türverlaufs",
  perDay: "Etwa {perDay} pro Tag.",
  longest: "Am längsten offen: {duration}.",
  marked: "Jede Öffnung ist in den Diagrammen markiert.",
  seconds: "{n} s",
  minutes: "{n} min",
  hours: "{h} h {m} min",
  noHistory: "Noch kein Verlauf für den Türsensor {entity} in diesem Zeitraum.",
  graphOpen: "Tür offen",
  cardOpen: "Tür offen",
} satisfies Translated<typeof en>;

export const same: string[] = ["seconds", "minutes", "hours"];
