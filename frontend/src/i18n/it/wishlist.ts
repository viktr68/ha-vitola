import type en from "../en/wishlist.ts";
import type { Translated } from "../types.ts";

export default {
  you: "te",
  sort: "Ordina",
  sortPriority: "Priorità",
  sortNewest: "Data di aggiunta",
  sortBrand: "Marca",
  sortRating: "Valutazione pubblicata",
  emptyTitle: "La lista dei desideri è vuota",
  emptyText:
    "Tieni qui i sigari che vuoi provare o ricomprare. Aggiungine uno dalla sua pagina, da una recensione di un sigaro che ricompreresti, o da qui. Quando lo compri viene spuntato.",
  addCigar: "Aggiungi un sigaro",
  boughtCount: "Comprati ({count})",
  priorityHigh: "Priorità alta",
  priorityLow: "Priorità bassa",
  inStock: "{count} in scorta",
  noneInStock: "nessuno in scorta",
  want: "ne vorrei {count}",
  added: "Aggiunto: {date}",
  addedBy: "Aggiunto da {who}: {date}",
  link: "link",
  buy: "Compra",
  note: "Nota",
  notePlaceholder: "Perché, o chi l'ha consigliato",
  priority: "Priorità",
  productLink: "Link al prodotto",
  howMany: "Quanti ne vorresti",
  optional: "Facoltativo",
  removeFromWishlist: "Togli dai desideri",
  boughtOn: "Comprato: {date}",
  putBack: "Rimetti in lista",
  confirmDelete: "Eliminare {name} dalla lista dei desideri?",
  cigar: "Sigaro *",
  pickCigar: "Scegli un sigaro",
  onWishlistOption: "{name} (nella lista dei desideri)",
  newCigar: "Nuovo sigaro…",
  alreadyOn: "È già nella lista dei desideri; salvando ne modifichi la voce.",
  addToWishlist: "Aggiungi ai desideri",
  pickOrNew: "Scegli un sigaro o aggiungine uno nuovo.",
  newNeedsBrand: "Il nuovo sigaro deve avere una marca.",
  onTheWishlist: "Nella lista dei desideri",
  offerBuyAgain: "Lo ricompreresti.",
  wantMore: "Ne vuoi altri?",
} satisfies Translated<typeof en>;

/** Keys whose Italian is intentionally the same as the English. */
export const same: string[] = ["link"];
