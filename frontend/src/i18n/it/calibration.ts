import type en from "../en/calibration.ts";
import type { Translated } from "../types.ts";

export default {
  title: "Calibrazione",
  humidity: "Umidità",
  temperature: "Temperatura",
  notCorrected: "{what}: nessuna correzione.",
  corrected: "{what}: correzione di {offset}, impostata: {date}.",
  correctedAlways: "{what}: correzione di {offset}.",
  appCorrects:
    "Se l'app del sensore lo corregge già (per esempio SwitchBot), lascia 0, altrimenti la correzione viene applicata due volte.",
  bovedaBetter:
    "Una bustina Boveda vicina al tuo obiettivo è un riferimento migliore del sale (75%): l'errore di un sensore economico cambia lungo la scala.",
  calibrate: "Calibra",
  which: "Cosa calibrare",
  test: "Prova",
  kindSalt: "Sale (75%)",
  kindBoveda: "Boveda {percent}%",
  kindReference: "Igrometro di riferimento",
  kindManual: "Inserisci una correzione",
  kindThermometer: "Termometro di riferimento",
  kindTemperature: "Temperatura",
  howSalt:
    "Metti il sensore in un sacchetto o contenitore ermetico con un po' di sale umido (sale con qualche goccia d'acqua, non sciolto) per 24 ore. Poi premi Leggi ora.",
  howBoveda: "Metti il sensore in un sacchetto ermetico con una bustina Boveda {percent}% nuova per 24 ore. Poi premi Leggi ora.",
  howReference: "Metti il sensore accanto al tuo igrometro di riferimento per 2 ore. Scrivi il valore del riferimento, poi premi Leggi ora.",
  howThermometer: "Metti il sensore accanto a un termometro di riferimento per 2 ore. Scrivi il valore del termometro, poi premi Leggi ora.",
  howManual: "Scrivi quanto aggiungere a ogni lettura; un numero negativo sottrae.",
  duringTest: "Durante la prova il sensore misura la prova e non l'humidor: può scattare l'avviso di umidità.",
  reference: "Valore di riferimento",
  readNow: "Leggi ora",
  reading: "Lettura…",
  readHistory: {
    one: "Il sensore ha misurato {value}, la media dell'ultimo minuto.",
    other: "Il sensore ha misurato {value}, la media degli ultimi {count} minuti.",
  },
  readCurrent: "Il sensore ora misura {value} (non c'è uno storico da cui ricavare la media).",
  noReading: "Al momento il sensore non dà alcun valore.",
  offset: "Correzione",
  offsetHelp: "Viene aggiunta a ogni lettura da ora in poi. Valore suggerito: riferimento − lettura; puoi cambiarlo.",
  farOff:
    "Il sensore si scosta di {offset} dal riferimento. È guasto, o è ancora nel sacchetto della prova? Salvare comunque questa correzione?",
  save: "Salva calibrazione",
  history: "Calibrazioni",
  entry: "{date} · {kind} · {offset}",
  entryNumbers: "riferimento {reference}, lettura {reading}",
  removeLatest: "Rimuovi",
  confirmRemove: "Rimuovere questa calibrazione ({date})? Da quella data torna a valere la precedente.",
  reminder: "Ricordami di calibrare",
  reminderEvery: "Ogni (mesi)",
  reminderHelp: "Aggiunge “Calibra igrometro” al calendario di Vitola.",
} satisfies Translated<typeof en>;

/** Keys whose Italian is intentionally the same as the English. */
export const same: string[] = ["kindBoveda", "entry"];
