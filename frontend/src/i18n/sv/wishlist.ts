import type en from "../en/wishlist.ts";
import type { Translated } from "../types.ts";

export default {
  you: "dig",
  sort: "Sortera",
  sortPriority: "Prioritet",
  sortNewest: "Datum tillagd",
  sortBrand: "Märke",
  emptyTitle: "Inget på önskelistan",
  emptyText:
    "Spara cigarrer du vill prova eller köpa igen här. Lägg till en från dess sida, från en recension där du skulle köpa igen, eller här. När du köper den bockas den av.",
  addCigar: "Lägg till en cigarr",
  boughtCount: "Köpta ({count})",
  priorityHigh: "Hög prioritet",
  priorityLow: "Låg prioritet",
  inStock: "{count} i lager",
  noneInStock: "inga i lager",
  yourAverage: "ditt snitt {score}",
  want: "vill ha {count}",
  added: "Tillagd {date}",
  addedBy: "Tillagd {date} av {who}",
  link: "länk",
  buy: "Köp",
  note: "Anteckning",
  notePlaceholder: "Varför, eller vem som tipsade om den",
  priority: "Prioritet",
  productLink: "Produktlänk",
  howMany: "Hur många du vill ha",
  optional: "Valfritt",
  removeFromWishlist: "Ta bort från önskelistan",
  boughtOn: "Köpt {date}",
  putBack: "Lägg tillbaka",
  confirmDelete: "Ta bort {name} från önskelistan?",
  cigar: "Cigarr *",
  pickCigar: "Välj en cigarr",
  onWishlistOption: "{name} (på önskelistan)",
  newCigar: "Ny cigarr…",
  alreadyOn: "Redan på önskelistan; när du sparar ändras den posten.",
  addToWishlist: "Lägg till på önskelistan",
  pickOrNew: "Välj en cigarr eller lägg till en ny.",
  newNeedsBrand: "Den nya cigarren behöver ett märke.",
  onTheWishlist: "På önskelistan",
  offerBuyAgain: "Du skulle köpa den igen.",
  wantMore: "Vill du ha fler av dessa?",
} satisfies Translated<typeof en>;

/** Keys whose Swedish is intentionally the same as the English. */
export const same: string[] = [];
