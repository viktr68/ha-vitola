// The guest page's own words (SPEC §13.6), the same in every integration that has one.

import type en from "../en/guest.ts";
import type { Translated } from "../types.ts";

export default {
  loading: "Chargement de la carte…",
  ended: "La page des invités est terminée",
  endedText: "Demandez un nouveau code à votre hôte.",
  tvTitle: "Afficher la carte sur cet écran",
  tvText:
    "Saisissez ce code dans {app} sur votre téléphone : Page des invités, sous Afficher sur un téléviseur.",
  unavailable: "Vient de s'épuiser",
  stale: "Pas de connexion pour le moment ; la carte n'est peut-être plus à jour.",
  nothing: "Rien à la carte pour le moment.",
  help: "Aidez-moi à choisir",
  scan: "Scannez le code pour voir ceci sur votre téléphone",
  close: "Fermer",
  skip: "Vous pouvez passer n'importe quelle question.",
  surprise: "Surprenez-moi",
  another: "Une autre surprise",
  near: "Rien ne correspond à toutes les réponses. Voici ce qui s'en approche le plus.",
} satisfies Translated<typeof en>;

/** Keys whose French is intentionally the same as the English. */
export const same: string[] = [];
