import type en from "../en/year.ts";
import type { Translated } from "../types.ts";

export default {
  statsLinkText: "Your {year}: smokes, favourites and new finds.",
  favoritePlace: "Favourite place",
  topFlavors: "Top flavours",
  flavorsSub: "How many smokes had each flavour, in any third.",
  tickPlace: "Favourite place",
} satisfies Translated<typeof en>;
