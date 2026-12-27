import type en from "../en/like.ts";
import type { Translated } from "../types.ts";

export default {
  title: "Dans le même esprit",
  howAlike:
    "Ressemblance selon le profil aromatique (60 %) et selon la cape, la force, le pays, le module et les dimensions (40 %) ; selon ces derniers seuls pour les cigares sans arômes relevés.",
  nothingAlike: "Rien en stock ne ressemble vraiment à celui-ci.",
  askPicker: "D'autres dans Que fumer ?",
  question: "Dans l'esprit de…",
  anyCigar: "Peu importe",
  questionHint: "Les plus proches d'abord. Jamais le cigare lui-même.",
} satisfies Translated<typeof en>;

export const same: string[] = [];
