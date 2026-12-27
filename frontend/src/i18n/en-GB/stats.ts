import type en from "../en/stats.ts";
import type { Translated } from "../types.ts";

export default {
  flavorsTitle: "Flavours you noted most",
  flavorsSub: "In {smokes} with flavours",
  noFlavors: "No flavours noted in this period.",
  aging: "Ageing",
} satisfies Translated<typeof en>;
