import type en from "../en/palate.ts";
import type { Translated } from "../types.ts";

export default {
  tapSpoke: "Tap a flavour group to see it",
  noneYours: "None of your reviews in this period has flavours yet.",
  fromSmokes: { one: "From {count} smoke of yours with flavours.", other: "From {count} smokes of yours with flavours." },
  weighting: "Flavours count by their intensity in each third; 1.5× in smokes you scored above your average, half in those below.",
  topFlavors: "Your top flavours",
  ownTagsNote: "Tags you added yourself count in the top flavours, not on the radar.",
  cigarProfile: "Flavour profile",
  noneMine: "None of your reviews of this cigar has flavours yet.",
  cigarFromSmokes: { one: "From {count} smoke with flavours.", other: "From {count} smokes with flavours." },
  cigarWeighting: "Flavours count by their intensity in each third.",
} satisfies Translated<typeof en>;
