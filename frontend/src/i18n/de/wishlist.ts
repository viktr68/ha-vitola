import type en from "../en/wishlist.ts";
import type { Translated } from "../types.ts";

export default {
  you: "dir",
  sort: "Sortieren",
  sortPriority: "Priorität",
  sortNewest: "Hinzugefügt am",
  sortBrand: "Marke",
  sortRating: "Veröffentlichte Wertung",
  emptyTitle: "Nichts auf der Wunschliste",
  emptyText:
    "Sammle hier Zigarren, die du probieren oder wieder kaufen willst. Füge eine von ihrer Seite hinzu, aus einer Bewertung, bei der du sie wieder kaufen würdest, oder hier. Mit dem Kauf wird sie abgehakt.",
  addCigar: "Zigarre hinzufügen",
  boughtCount: "Gekauft ({count})",
  priorityHigh: "Hohe Priorität",
  priorityLow: "Niedrige Priorität",
  inStock: "{count} im Bestand",
  noneInStock: "keine im Bestand",
  want: "{count} gewünscht",
  added: "Hinzugefügt am {date}",
  addedBy: "Hinzugefügt am {date} von {who}",
  link: "Link",
  buy: "Kaufen",
  note: "Notiz",
  notePlaceholder: "Warum, oder wer sie empfohlen hat",
  priority: "Priorität",
  productLink: "Produktlink",
  howMany: "Wie viele du möchtest",
  optional: "Optional",
  removeFromWishlist: "Von der Wunschliste entfernen",
  boughtOn: "Gekauft am {date}",
  putBack: "Wieder auf die Liste",
  confirmDelete: "{name} von der Wunschliste löschen?",
  // Add a cigar
  cigar: "Zigarre *",
  pickCigar: "Zigarre wählen",
  onWishlistOption: "{name} (auf der Wunschliste)",
  newCigar: "Neue Zigarre…",
  alreadyOn: "Schon auf der Wunschliste; Speichern ändert den Eintrag.",
  addToWishlist: "Auf die Wunschliste",
  pickOrNew: "Wähle eine Zigarre oder lege eine neue an.",
  newNeedsBrand: "Die neue Zigarre braucht eine Marke.",
  // The toggle
  onTheWishlist: "Auf der Wunschliste",
  offerBuyAgain: "Du würdest sie wieder kaufen.",
  wantMore: "Mehr davon?",
} satisfies Translated<typeof en>;

export const same: string[] = ["optional"];
