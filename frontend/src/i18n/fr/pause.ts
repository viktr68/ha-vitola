import type en from "../en/pause.ts";
import type { Translated } from "../types.ts";

export default {
  pause: "Suspendre les alertes",
  intro: "L'alerte d'humidité reste désactivée jusque-là, et cette période ne compte pas dans les chiffres de la cave.",
  why: "Pourquoi",
  howLong: "Combien de temps",
  hours: "Heures",
  days: "Jours",
  until: "Jusqu'à",
  go: "Suspendre",
  change: "Modifier",
  resume: "Reprendre maintenant",
  line: "Alertes suspendues, reprise : {until} · {reason}",
  leftOutDays: {
    one: "{count} jour de suspension ({reasons}) n'est pas compté.",
    other: "{count} jours de suspension ({reasons}) ne sont pas comptés.",
  },
  leftOutHours: {
    one: "{count} heure de suspension ({reasons}) n'est pas comptée.",
    other: "{count} heures de suspension ({reasons}) ne sont pas comptées.",
  },
  leftOutShort: "hors suspensions",
  allPaused: "Les alertes ont été suspendues tout ce temps, il n'y a donc rien à évaluer.",
  steadyDays: {
    one: "Dans votre cible depuis un jour sans interruption.",
    other: "Dans votre cible depuis {count} jours sans interruption.",
  },
  steadyHours: {
    one: "Dans votre cible depuis une heure sans interruption.",
    other: "Dans votre cible depuis {count} heures sans interruption.",
  },
  inSeasoning: "préparation",
  inCalibrating: "étalonnage",
  inCleaning: "nettoyage",
  inOther: "autre raison",
  graph: "suspendu : {reason}",
  duringTest: "Suspendre les alertes pendant que le capteur est dans le test",
  startTest: "Commencer le test",
  testHelp:
    "Les alertes restent désactivées 2 jours au maximum. Une fois l'étalonnage enregistré, la suspension prend fin 2 heures plus tard, quand le capteur s'est stabilisé dans la cave.",
} satisfies Translated<typeof en>;

export const same: string[] = [];
