import type en from "../en/climate.ts";
import type { Translated } from "../types.ts";

export default {
  period24h: "24 h",
  period7d: "7 Tage",
  period30d: "30 Tage",
  period1y: "1 Jahr",
  last24h: "die letzten 24 Stunden",
  last7d: "die letzten 7 Tage",
  last30d: "die letzten 30 Tage",
  last1y: "das letzte Jahr",
  spanSince: "die Zeit seit {date}, dem Beginn des Verlaufs",
  inRange: "{percent} % der Zeit im Zielbereich ({span}, Ziel {min}–{max} %).",
  figures: "Durchschnitt {average}, niedrigster Wert {min}, höchster Wert {max}.",
  figuresOver: "Über {span}: Durchschnitt {average}, niedrigster Wert {min}, höchster Wert {max}.",
  figuresSince: "Seit {date}, dem Beginn des Verlaufs: Durchschnitt {average}, niedrigster Wert {min}, höchster Wert {max}.",
  swingAt: "Größte Schwankung innerhalb eines Tages: {value}, um {time}.",
  swingOn: "Größte Schwankung innerhalb eines Tages: {value}, am {date}.",
  cardInRange: "7 Tage: {percent} % im Zielbereich · {range}",
  cardRange: "7 Tage: {range}",
  noHistory: "Kein Verlauf für {entity} in diesem Zeitraum.",
  noHistoryYet: "Noch kein Verlauf für {entity} in diesem Zeitraum.",
  noStatistics:
    "{entity} führt keine Langzeitstatistik (keine Zustandsklasse), daher kann nur der jüngste Verlauf gezeigt werden: Wähle 24 Stunden oder 7 Tage.",
  deleted: "Dieser Humidor wurde gelöscht.",
  noSensor: "Verknüpfe einen Luftfeuchtigkeits- oder Temperatursensor mit diesem Humidor, um seinen Verlauf zu sehen.",
  noRecorder:
    "Der Recorder von Home Assistant läuft nicht, daher gibt es keinen Verlauf. Die aktuellen Messwerte auf der Karte des Humidors funktionieren weiterhin.",
  humidificationChanged: "Befeuchtung zuletzt gewechselt: {date}.",
  humidificationChangedMarked: "Befeuchtung zuletzt gewechselt: {date} (die gestrichelte Linie).",
  statisticsHourly:
    "Stundenmittel aus der Langzeitstatistik von Home Assistant; die schattierte Fläche reicht vom niedrigsten bis zum höchsten Messwert. Die Zeit im Zielbereich zählt Stunden, deren Mittel im Zielbereich lag.",
  statisticsDaily:
    "Tagesmittel aus der Langzeitstatistik von Home Assistant; die schattierte Fläche reicht vom niedrigsten bis zum höchsten Messwert. Die Zeit im Zielbereich zählt Stunden, deren Mittel im Zielbereich lag.",
  runningLowShort: "Die Befeuchtung scheint zur Neige zu gehen.",
  runningLow:
    "Die Befeuchtung scheint zur Neige zu gehen: Das Tagesmittel ist über {days} Tage um etwa {rate} pro Woche gefallen, auf {latest} (der Zielbereich beginnt bei {min}).",
  runningLowMaybe:
    "Eine oft geöffnete Tür, eine Hitzewelle oder ein Humidor in der Erstbefeuchtung können genauso aussehen. Wechsle die Packs oder Perlen (und setze „Zuletzt gewechselt“ beim Humidor), dann verschwindet der Hinweis.",
  humidity: "Luftfeuchtigkeit",
  temperature: "Temperatur",
  graphLabelTarget: "Ziel {min}–{max} % schattiert. Tippe für einen Messwert.",
  graphLabel: "Tippe für einen Messwert.",
  markerHumidification: "Befeuchtung",
} satisfies Translated<typeof en>;

export const same: string[] = ["period24h"];
