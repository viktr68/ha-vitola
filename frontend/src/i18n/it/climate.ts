import type en from "../en/climate.ts";
import type { Translated } from "../types.ts";

export default {
  period24h: "24 h",
  period7d: "7 giorni",
  period30d: "30 giorni",
  period1y: "1 anno",
  last24h: "ultime 24 ore",
  last7d: "ultimi 7 giorni",
  last30d: "ultimi 30 giorni",
  last1y: "ultimo anno",
  spanSince: "dall'inizio dello storico, {date}",
  inRange: "Tempo nell'intervallo: {percent}% ({span}; obiettivo {min}–{max}%).",
  figures: "Media {average}, minimo {min}, massimo {max}.",
  figuresOver: "Valori ({span}): media {average}, minimo {min}, massimo {max}.",
  figuresSince: "Valori dall'inizio dello storico ({date}): media {average}, minimo {min}, massimo {max}.",
  swingAt: "Escursione massima in un giorno: {value} (ore {time}).",
  swingOn: "Escursione massima in un giorno: {value} ({date}).",
  cardInRange: "7 giorni: {percent}% nell'intervallo · {range}",
  cardRange: "7 giorni: {range}",
  noHistory: "Nessuno storico per {entity} in questo periodo.",
  noHistoryYet: "Ancora nessuno storico per {entity} in questo periodo.",
  noStatistics:
    "{entity} non conserva statistiche a lungo termine (non ha una classe di stato), quindi si può mostrare solo lo storico recente: scegli 24 h o 7 giorni.",
  deleted: "Questo humidor è stato eliminato.",
  noSensor: "Collega a questo humidor un sensore di umidità o di temperatura per vederne lo storico.",
  noRecorder:
    "Il registratore di Home Assistant non è in funzione, quindi non c'è uno storico da mostrare. I valori attuali sulla scheda dell'humidor continuano a funzionare.",
  humidificationChanged: "Ultimo cambio dell'umidificazione: {date}.",
  humidificationChangedMarked: "Ultimo cambio dell'umidificazione: {date} (la linea tratteggiata).",
  statisticsHourly:
    "Medie orarie dalle statistiche a lungo termine di Home Assistant; l'area ombreggiata va dal valore minimo al massimo. Il tempo nell'intervallo conta le ore con una media nell'intervallo.",
  statisticsDaily:
    "Medie giornaliere dalle statistiche a lungo termine di Home Assistant; l'area ombreggiata va dal valore minimo al massimo. Il tempo nell'intervallo conta le ore con una media nell'intervallo.",
  runningLowShort: "L'umidificazione sembra in esaurimento.",
  runningLow:
    "L'umidificazione sembra in esaurimento: in {days} giorni la media giornaliera è scesa di circa {rate} a settimana (ora {latest}; minimo dell'obiettivo: {min}).",
  runningLowMaybe:
    "Uno sportello aperto spesso, un'ondata di caldo o un humidor ancora in fase di condizionamento possono dare lo stesso effetto. L'avviso sparisce quando cambi le bustine o le perle (e aggiorni “Ultimo cambio” sull'humidor).",
  humidity: "Umidità",
  temperature: "Temperatura",
  graphLabelTarget: "Obiettivo {min}–{max}% ombreggiato. Tocca per leggere un valore.",
  graphLabel: "Tocca per leggere un valore.",
  markerHumidification: "Umidificazione",
} satisfies Translated<typeof en>;

/** Keys whose Italian is intentionally the same as the English. */
export const same: string[] = [];
