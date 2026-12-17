import type en from "../en/climate.ts";
import type { Translated } from "../types.ts";

export default {
  period24h: "24 tim",
  period7d: "7 dagar",
  period30d: "30 dagar",
  period1y: "1 år",
  last24h: "de senaste 24 timmarna",
  last7d: "de senaste 7 dagarna",
  last30d: "de senaste 30 dagarna",
  last1y: "det senaste året",
  spanSince: "tiden sedan {date}, då historiken börjar",
  inRange: "Inom målet {percent} % av {span} (mål {min}–{max} %).",
  figures: "Medel {average}, lägst {min}, högst {max}.",
  figuresOver: "Under {span}: medel {average}, lägst {min}, högst {max}.",
  figuresSince: "Sedan {date}, då historiken börjar: medel {average}, lägst {min}, högst {max}.",
  swingAt: "Största svängning inom ett dygn: {value}, kl. {time}.",
  swingOn: "Största svängning inom ett dygn: {value}, den {date}.",
  cardInRange: "7 dagar: {percent} % inom målet · {range}",
  cardRange: "7 dagar: {range}",
  noHistory: "Ingen historik för {entity} under den här perioden.",
  noHistoryYet: "Ingen historik för {entity} under den här perioden ännu.",
  noStatistics:
    "{entity} sparar ingen långtidsstatistik (den saknar tillståndsklass), så bara den senaste historiken kan visas: välj 24 timmar eller 7 dagar.",
  deleted: "Den här humidorn har tagits bort.",
  noSensor: "Koppla en sensor för luftfuktighet eller temperatur till humidorn för att se dess historik.",
  noRecorder:
    "Home Assistants inspelare (recorder) är inte igång, så det finns ingen historik att visa. Mätvärdena i realtid på humidorns kort fungerar fortfarande.",
  humidificationChanged: "Befuktningen byttes senast {date}.",
  humidificationChangedMarked: "Befuktningen byttes senast {date} (den streckade linjen).",
  statisticsHourly:
    "Medelvärden per timme från Home Assistants långtidsstatistik; det skuggade fältet går från lägsta till högsta mätvärde. Tid inom målet räknar timmar vars medelvärde låg inom målet.",
  statisticsDaily:
    "Medelvärden per dygn från Home Assistants långtidsstatistik; det skuggade fältet går från lägsta till högsta mätvärde. Tid inom målet räknar timmar vars medelvärde låg inom målet.",
  runningLowShort: "Befuktningen ser ut att ta slut.",
  runningLow:
    "Befuktningen ser ut att ta slut: dygnsmedelvärdet har sjunkit ungefär {rate} i veckan under {days} dagar, till {latest} (målet börjar på {min}).",
  runningLowMaybe:
    "En dörr som öppnats ofta, en värmebölja eller en humidor som fortfarande sätter sig kan se likadan ut. Det försvinner när du byter Bovedapåsarna eller fuktpärlorna (och anger \"Senast bytt\" på humidorn).",
  humidity: "Luftfuktighet",
  temperature: "Temperatur",
  graphLabelTarget: "Målet {min}–{max} % är skuggat. Tryck för ett mätvärde.",
  graphLabel: "Tryck för ett mätvärde.",
  markerHumidification: "Befuktning",
} satisfies Translated<typeof en>;

/** Keys whose Swedish is intentionally the same as the English. */
export const same: string[] = [];
