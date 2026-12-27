import type en from "../en/smoke.ts";
import type { Translated } from "../types.ts";

export default {
  elapsedMin: "{minutes} min",
  elapsedHours: "{hours} h {minutes} min",
  confirmCancel: "Annuler cette dégustation ? Rien n'est enregistré dans le journal.",
  confirmCancelStock: "Annuler cette dégustation ? Rien n'est enregistré dans le journal. Le cigare retourne en cave.",
  overTitle: "Cette dégustation est terminée",
  overText: "Elle a été terminée ou annulée, peut-être sur un autre appareil.",
  toJournal: "Aller au journal",
  clockLabel: "Temps écoulé depuis l'allumage",
  since: "depuis {time}",
  lit: "Allumé à {time}",
  change: "Modifier",
  finish: "Terminer",
  notesAsYouGo: "Remarques au fil de la dégustation",
  photos: "Photos",
  footnote: "Terminer l'enregistre aussitôt dans le journal et ouvre l'avis pour compléter le reste. Laissée en cours, elle est terminée après {hours} heures.",
  cancelSmoke: "Annuler la dégustation",
  litAt: "Allumé à",
  place: "Lieu",
} satisfies Translated<typeof en>;

export const same: string[] = ["elapsedMin", "elapsedHours", "photos"];
