import type en from "../en/wishlist.ts";
import type { Translated } from "../types.ts";

export default {
  you: "jou",
  sort: "Sorteer",
  sortPriority: "Prioriteit",
  sortNewest: "Datum toegevoegd",
  sortBrand: "Merk",
  sortRating: "Gepubliceerde score",
  emptyTitle: "Niets op de verlanglijst",
  emptyText:
    "Bewaar hier sigaren die je wilt proberen of weer wilt kopen. Voeg er een toe vanaf de pagina van de sigaar, vanuit een beoordeling van een sigaar die je weer zou kopen, of hier. Koop je hem, dan wordt hij afgevinkt.",
  addCigar: "Voeg een sigaar toe",
  boughtCount: "Gekocht ({count})",
  priorityHigh: "Hoge prioriteit",
  priorityLow: "Lage prioriteit",
  inStock: "{count} op voorraad",
  noneInStock: "niet op voorraad",
  want: "{count} gewenst",
  added: "Toegevoegd op {date}",
  addedBy: "Toegevoegd op {date} door {who}",
  link: "link",
  buy: "Koop",
  note: "Notitie",
  notePlaceholder: "Waarom, of wie hem aanraadde",
  priority: "Prioriteit",
  productLink: "Productlink",
  howMany: "Hoeveel je er wilt",
  optional: "Optioneel",
  removeFromWishlist: "Haal van verlanglijst",
  boughtOn: "Gekocht op {date}",
  putBack: "Zet terug op de lijst",
  confirmDelete: "{name} van de verlanglijst verwijderen?",
  // Add a cigar
  cigar: "Sigaar *",
  pickCigar: "Kies een sigaar",
  onWishlistOption: "{name} (op de verlanglijst)",
  newCigar: "Nieuwe sigaar…",
  alreadyOn: "Staat al op de verlanglijst; bewaren wijzigt wat er staat.",
  addToWishlist: "Zet op verlanglijst",
  pickOrNew: "Kies een sigaar of voeg een nieuwe toe.",
  newNeedsBrand: "De nieuwe sigaar heeft een merk nodig.",
  // The toggle
  onTheWishlist: "Op de verlanglijst",
  offerBuyAgain: "Je zou hem weer kopen.",
  wantMore: "Meer hiervan?",
} satisfies Translated<typeof en>;

export const same: string[] = ["link"];
