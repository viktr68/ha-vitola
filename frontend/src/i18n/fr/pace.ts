import type en from "../en/pace.ts";
import type { Translated } from "../types.ts";

export default {
  left: "Environ {span} de stock à votre rythme",
  none: "Pas fumé depuis vos caves au cours des 12 derniers mois : pas encore de rythme",
  smokeFirstTitle: "À fumer en priorité",
  smokeFirstEmpty: "Rien n'approche de la fin de sa période idéale ni ne repose depuis bien plus longtemps que d'habitude.",
  runningOutTitle: "Bientôt épuisés",
  runningOutEmpty: "Aucun cigare que vous notez bien n'est bientôt épuisé.",
  sticksLeft: { one: "reste {count}", other: "reste {count}" },
  windowEnded: "Période idéale terminée le {date}",
  smokeBy: "À fumer avant le {date}",
  restedBeyond: "{rested} de repos ; d'habitude, vous le fumez à {usual}",
  atPace: "environ {span} à votre rythme",
  lowMark: "au seuil de stock bas",
  youScore: "vous le notez {score}",
  more: { one: "{count} de plus", other: "{count} de plus" },
} satisfies Translated<typeof en>;

export const same: string[] = [];
