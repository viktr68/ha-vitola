import type en from "../en/reviewForm.ts";
import type { Translated } from "../types.ts";

export default {
  favorite: "Favourite",
  ashColor: "Ash colour",
  ashColorPlaceholder: "Light grey",
  tapHint: "Tap a flavour once, twice or three times for how strong it is.",
} satisfies Translated<typeof en>;
