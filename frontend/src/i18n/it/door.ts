import type en from "../en/door.ts";
import type { Translated } from "../types.ts";

export default {
  title: "Sportello",
  sensor: "Sensore dello sportello",
  leftOpenAfter: "Lasciato aperto dopo (minuti)",
  help: "Collega un sensore porta o di contatto per vedere quando l'humidor è stato aperto, accanto allo storico del clima. “Sportello lasciato aperto” si attiva quando lo sportello resta aperto per questo tempo.",
  opened: {
    one: "Sportello aperto {count} volta ({span}).",
    other: "Sportello aperto {count} volte ({span}).",
  },
  notOpened: "Sportello mai aperto ({span}).",
  spanSince: "dall'inizio dello storico dello sportello, {date}",
  perDay: "In media {perDay} al giorno.",
  longest: "Apertura più lunga: {duration}.",
  marked: "Ogni apertura è segnata sui grafici.",
  seconds: "{n} s",
  minutes: "{n} min",
  hours: "{h} h {m} min",
  noHistory: "Ancora nessuno storico per il sensore dello sportello {entity} in questo periodo.",
  graphOpen: "sportello aperto",
  cardOpen: "Sportello aperto",
} satisfies Translated<typeof en>;

/** Keys whose Italian is intentionally the same as the English. */
export const same: string[] = ["minutes", "hours"];
