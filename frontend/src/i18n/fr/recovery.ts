import type en from "../en/recovery.ts";
import type { Translated } from "../types.ts";

export default {
  title: "Récupération",
  figure: "Retour à la normale environ {duration} après la fermeture de la porte ({visits} ouvertures ; {typical}).",
  never:
    "En général, pas de retour à la normale dans les 6 heures après la fermeture de la porte ({visits} ouvertures ; {typical}).",
  typicalDip: "baisse typique : {change}",
  typicalRise: "hausse typique : {change}",
  slower:
    "Cela semble plus lent qu'il y a un mois ({before} alors). La cause peut être des sachets ou des perles épuisés, ou un joint qui fuit.",
  faster: "Cela semble plus rapide qu'il y a un mois ({before} alors).",
  longer: "Ouvertures sans retour dans les 6 heures : {count} sur {visits}.",
  notEnough: "Pas encore assez d'ouvertures de la porte pour le dire ({measured} sur {needed}).",
  noMark: {
    one: "Ouvertures sans effet visible : {count} sur {visits}.",
    other: "Ouvertures sans effet visible : {count} sur {visits}.",
  },
  notMeasured: "Non mesurées : {list}.",
  lastDays: {
    one: "Seul le dernier jour compte ici.",
    other: "Seuls les {count} derniers jours comptent ici.",
  },
  visit: "Des ouvertures à moins de 5 minutes d'intervalle comptent pour une seule.",
  moves:
    "La durée d'ouverture de la porte, une boîte de nouveaux cigares et l'humidité de la pièce font varier ce chiffre.",
  open: "Ouverte {duration}",
  fell: "baisse de {change}",
  rose: "hausse de {change}",
  back: "retour après {duration}",
  tapNotBack: "pas de retour dans les 6 heures",
  tapNoMark: "sans effet visible sur l'humidité",
  tapNotMeasured: "non mesurée : {why}",
  tooSoon: "trop tôt pour le dire",
  whyInterrupted: "autre ouverture avant le retour de l'humidité",
  whyLeftOpen: "ouverte plus de 15 min",
  whyPaused: "alertes suspendues",
  whyHumidification: "humidification changée ce jour-là",
  whyCalibrated: "hygromètre étalonné ce jour-là",
  whyNoReading: "aucune mesure d'humidité",
} satisfies Translated<typeof en>;

export const same: string[] = [];
