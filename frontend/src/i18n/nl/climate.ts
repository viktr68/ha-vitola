import type en from "../en/climate.ts";
import type { Translated } from "../types.ts";

export default {
  period24h: "24 u",
  period7d: "7 dagen",
  period30d: "30 dagen",
  period1y: "1 jaar",
  last24h: "de laatste 24 uur",
  last7d: "de laatste 7 dagen",
  last30d: "de laatste 30 dagen",
  last1y: "het afgelopen jaar",
  spanSince: "de tijd sinds {date}, het begin van de geschiedenis",
  inRange: "{percent}% van {span} binnen bereik (streefwaarde {min}–{max}%).",
  figures: "Gemiddeld {average}, laagste {min}, hoogste {max}.",
  figuresOver: "Over {span}: gemiddeld {average}, laagste {min}, hoogste {max}.",
  figuresSince: "Sinds {date}, het begin van de geschiedenis: gemiddeld {average}, laagste {min}, hoogste {max}.",
  swingAt: "Grootste schommeling binnen een dag: {value}, om {time}.",
  swingOn: "Grootste schommeling binnen een dag: {value}, op {date}.",
  cardInRange: "7 dagen: {percent}% binnen bereik · {range}",
  cardRange: "7 dagen: {range}",
  noHistory: "Geen geschiedenis voor {entity} in deze periode.",
  noHistoryYet: "Nog geen geschiedenis voor {entity} in deze periode.",
  noStatistics:
    "{entity} houdt geen langetermijnstatistieken bij (geen statusklasse), dus alleen de recente geschiedenis is te zien: kies 24 uur of 7 dagen.",
  deleted: "Deze humidor is verwijderd.",
  noSensor: "Koppel een vochtigheids- of temperatuursensor aan deze humidor om de geschiedenis te zien.",
  noRecorder:
    "De Recorder van Home Assistant draait niet, dus er is geen geschiedenis. De actuele metingen op de kaart van de humidor werken nog wel.",
  humidificationChanged: "Bevochtiging laatst vervangen op {date}.",
  humidificationChangedMarked: "Bevochtiging laatst vervangen op {date} (de stippellijn).",
  statisticsHourly:
    "Uurgemiddelden uit de langetermijnstatistieken van Home Assistant; het gekleurde vlak loopt van de laagste tot de hoogste meting. De tijd binnen bereik telt de uren met een gemiddelde binnen bereik.",
  statisticsDaily:
    "Daggemiddelden uit de langetermijnstatistieken van Home Assistant; het gekleurde vlak loopt van de laagste tot de hoogste meting. De tijd binnen bereik telt de uren met een gemiddelde binnen bereik.",
  runningLowShort: "De bevochtiging lijkt uitgewerkt te raken.",
  runningLow:
    "De bevochtiging lijkt uitgewerkt te raken: het daggemiddelde is in {days} dagen met ongeveer {rate} per week gedaald, tot {latest} (de streefwaarde begint bij {min}).",
  runningLowMaybe:
    "Een deur die vaak opengaat, een hittegolf of een nieuwe humidor die nog moet acclimatiseren kan er hetzelfde uitzien. Vervang de zakjes of parels (en vul “Laatst vervangen” in bij de humidor) en de melding verdwijnt.",
  humidity: "Vochtigheid",
  temperature: "Temperatuur",
  graphLabelTarget: "Streefwaarde {min}–{max}% gekleurd. Tik voor een meting.",
  graphLabel: "Tik voor een meting.",
  markerHumidification: "Bevochtiging",
} satisfies Translated<typeof en>;

export const same: string[] = [];
