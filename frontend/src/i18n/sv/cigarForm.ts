import type en from "../en/cigarForm.ts";
import type { Translated } from "../types.ts";

export default {
  deleted: "Den här cigarren har tagits bort.",
  needsBrand: "En cigarr behöver ett märke.",
  fromScan: "från skanning",
  brand: "Märke *",
  line: "Serie",
  vitolaName: "Vitolanamn",
  shape: "Format",
  lengthInches: "Längd (tum)",
  lengthMm: "Längd (mm)",
  ringGauge: "Ringmått",
  cap: "Huvud",
  capPlain: "Vanligt",
  boxPressed: "Boxpressad",
  wrapper: "Täckblad",
  binder: "Omblad",
  filler: "Inlägg",
  fillerPlaceholder: "Nicaragua, Dominikanska republiken",
  country: "Ursprungsland",
  strength: "Styrka",
  lowStock: "Varna för lågt lager vid",
  lowStockOff: "Av",
  publishedRating: "Publicerat betyg",
  publishedScore: "Poäng",
  publishedSource: "Betygsatt av",
  publishedYear: "År",
  publishedHint: "En tidnings betyg, till exempel Cigar Aficionados, 0–100; lägg till en rad varje gång den betygsätts igen. Hålls skilt från era egna betyg.",
  addRating: "Lägg till ett betyg till",
  removeRating: "Ta bort betyget",
  restGoal: "Lagringsmål för nya köp",
  restGoalDefault: "Standard från inställningarna",
  smokeWithin: "Rök inom, räknat från mogen",
  band: "Cigarrband",
  addBand: "Lägg till cigarrband",
  photos: "Foton",
  notes: "Anteckningar",
} satisfies Translated<typeof en>;

/** Keys whose Swedish is intentionally the same as the English. */
export const same: string[] = [];
