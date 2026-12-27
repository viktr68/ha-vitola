import type en from "../en/wishlist.ts";
import type { Translated } from "../types.ts";

export default {
  you: "vous",
  sort: "Trier",
  sortPriority: "Priorité",
  sortNewest: "Date d'ajout",
  sortBrand: "Marque",
  sortRating: "Note publiée",
  emptyTitle: "Rien dans la liste d'envies",
  emptyText:
    "Gardez ici les cigares que vous voulez essayer ou racheter. Ajoutez-en un depuis sa page, depuis un avis où vous le rachèteriez, ou ici. L'acheter le coche dans la liste.",
  addCigar: "Ajouter un cigare",
  boughtCount: "Achetés ({count})",
  priorityHigh: "Priorité haute",
  priorityLow: "Priorité basse",
  inStock: "{count} en stock",
  noneInStock: "aucun en stock",
  want: "souhaité : {count}",
  added: "Ajouté le {date}",
  addedBy: "Ajouté le {date} par {who}",
  link: "lien",
  buy: "Acheter",
  note: "Remarque",
  notePlaceholder: "Pourquoi, ou qui l'a conseillé",
  priority: "Priorité",
  productLink: "Lien du produit",
  howMany: "Combien vous en voulez",
  optional: "Facultatif",
  removeFromWishlist: "Retirer des envies",
  boughtOn: "Acheté le {date}",
  putBack: "Remettre",
  confirmDelete: "Supprimer {name} de la liste d'envies ?",
  // Add a cigar
  cigar: "Cigare *",
  pickCigar: "Choisir un cigare",
  onWishlistOption: "{name} (déjà dans la liste)",
  newCigar: "Nouveau cigare…",
  alreadyOn: "Déjà dans la liste d'envies ; enregistrer modifie son entrée.",
  addToWishlist: "Ajouter aux envies",
  pickOrNew: "Choisissez un cigare ou ajoutez-en un nouveau.",
  newNeedsBrand: "Le nouveau cigare doit avoir une marque.",
  // The toggle
  onTheWishlist: "Dans vos envies",
  offerBuyAgain: "Vous le rachèteriez.",
  wantMore: "En voulez-vous d'autres ?",
} satisfies Translated<typeof en>;

export const same: string[] = [];
