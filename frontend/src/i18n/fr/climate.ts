import type en from "../en/climate.ts";
import type { Translated } from "../types.ts";

export default {
  period24h: "24 h",
  period7d: "7 jours",
  period30d: "30 jours",
  period1y: "1 an",
  last24h: "les dernières 24 heures",
  last7d: "les 7 derniers jours",
  last30d: "les 30 derniers jours",
  last1y: "la dernière année",
  spanSince: "la période depuis le {date}, début de son historique",
  inRange: "Dans la plage {percent} % du temps sur {span} (cible {min}–{max} %).",
  figures: "Moyenne {average}, minimum {min}, maximum {max}.",
  figuresOver: "Sur {span} : moyenne {average}, minimum {min}, maximum {max}.",
  figuresSince: "Depuis le {date}, début de son historique : moyenne {average}, minimum {min}, maximum {max}.",
  swingAt: "Plus forte variation en une journée : {value}, à {time}.",
  swingOn: "Plus forte variation en une journée : {value}, le {date}.",
  cardInRange: "7 jours : {percent} % dans la plage · {range}",
  cardRange: "7 jours : {range}",
  noHistory: "Aucun historique pour {entity} sur cette période.",
  noHistoryYet: "Pas encore d'historique pour {entity} sur cette période.",
  noStatistics:
    "{entity} ne conserve pas de statistiques à long terme (pas de classe d'état) ; seul l'historique récent peut être affiché : choisissez 24 heures ou 7 jours.",
  deleted: "Cette cave a été supprimée.",
  noSensor: "Associez un capteur d'humidité ou de température à cette cave pour voir son historique.",
  noRecorder:
    "Le Recorder de Home Assistant ne fonctionne pas : il n'y a pas d'historique à afficher. Les mesures en direct sur la carte de la cave restent disponibles.",
  humidificationChanged: "Dernier changement de l'humidification : {date}.",
  humidificationChangedMarked: "Dernier changement de l'humidification : {date} (la ligne pointillée).",
  statisticsHourly:
    "Moyennes horaires issues des statistiques à long terme de Home Assistant ; la zone ombrée va de la mesure la plus basse à la plus haute. Le temps dans la plage compte les heures dont la moyenne y était.",
  statisticsDaily:
    "Moyennes quotidiennes issues des statistiques à long terme de Home Assistant ; la zone ombrée va de la mesure la plus basse à la plus haute. Le temps dans la plage compte les heures dont la moyenne y était.",
  runningLowShort: "L'humidification semble s'épuiser.",
  runningLow:
    "L'humidification semble s'épuiser : la moyenne quotidienne a baissé d'environ {rate} par semaine sur {days} jours, jusqu'à {latest} (la cible commence à {min}).",
  runningLowMaybe:
    "Une porte souvent ouverte, une vague de chaleur ou une cave neuve encore en préparation peuvent donner le même résultat. Changer les sachets ou les perles (et mettre à jour « Dernier changement » sur la cave) fait disparaître ce message.",
  humidity: "Humidité",
  temperature: "Température",
  graphLabelTarget: "Cible {min}–{max} % ombrée. Touchez pour voir une mesure.",
  graphLabel: "Touchez pour voir une mesure.",
  markerHumidification: "Humidification",
} satisfies Translated<typeof en>;

export const same: string[] = ["markerHumidification"];
