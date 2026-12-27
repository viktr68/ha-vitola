import type en from "../en/door.ts";
import type { Translated } from "../types.ts";

export default {
  title: "Porte",
  sensor: "Capteur de porte",
  leftOpenAfter: "Restée ouverte après (minutes)",
  help: "Associez un capteur de porte ou de contact pour voir quand la cave a été ouverte, à côté de son historique climatique. « Porte restée ouverte » s'active quand la porte reste ouverte aussi longtemps.",
  opened: {
    one: "La porte a été ouverte {count} fois pendant {span}.",
    other: "La porte a été ouverte {count} fois pendant {span}.",
  },
  notOpened: "La porte n'a pas été ouverte pendant {span}.",
  spanSince: "la période depuis le {date}, début de l'historique de la porte",
  perDay: "Environ {perDay} par jour.",
  longest: "Ouverture la plus longue : {duration}.",
  marked: "Chaque ouverture est indiquée sur les graphiques.",
  seconds: "{n} s",
  minutes: "{n} min",
  hours: "{h} h {m} min",
  noHistory: "Pas encore d'historique pour le capteur de porte {entity} sur cette période.",
  graphOpen: "porte ouverte",
  cardOpen: "Porte ouverte",
} satisfies Translated<typeof en>;

export const same: string[] = ["minutes", "hours"];
