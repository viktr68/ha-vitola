// Drinks and what goes with a cigar (SPEC §13.3). The kinds' names and the reasons come from the backend
// (strings/<lang>.json "drink" and "pairing").

import type en from "../en/pairing.ts";
import type { Translated } from "../types.ts";

export default {
  title: "À boire avec",
  goesWithThis: "À boire avec ce cigare",
  askKind: "De quel type de boisson s'agit-il ?",
  askHint: "La question n'est posée qu'une fois pour {name}. Les statistiques comptent par type.",
  pickKind: "Choisissez un type",
  skip: "Passer",
  drinks: "Boissons",
  drinksIntro: "Les boissons de vos dégustations et le type de chacune. Touchez-en une pour la renommer, la fusionner avec une autre ou la retirer.",
  drinksNone: "Aucune boisson pour l'instant. Elles arrivent ici avec les dégustations que vous ajoutez.",
  sortTitle: "Classez vos boissons",
  sorted: "Classées",
  noKind: "Pas encore de type",
  kindOf: "Type de {name}",
  sameDrinkAs: "Même boisson que…",
  confirmRemove: "Retirer {name} de la liste ? Ses dégustations gardent le texte ; son type est oublié.",
  remove: "Retirer",
  alcoholCheck: "Proposer des boissons avec alcool",
  alcoholText: "Si vous désactivez ce réglage, toutes les boissons proposées par Vitola sont sans alcool, pour tout le foyer. Ce que vous saisissez et les statistiques ne changent pas.",
} satisfies Translated<typeof en>;

/** Keys whose French is intentionally the same as the English. */
export const same: string[] = [];
