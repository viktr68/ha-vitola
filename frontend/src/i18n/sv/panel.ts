import type en from "../en/panel.ts";
import type { Translated } from "../types.ts";

export default {
  addPurchase: "Lägg till köp",
  editPurchase: "Ändra köp",
  editHumidor: "Ändra humidor",
  addHumidor: "Lägg till humidor",
  editCigar: "Ändra cigarr",
  climate: "Klimat",
  addToWishlist: "Lägg till i önskelistan",
  settings: "Inställningar",
  import: "Importera från My Humidor",
  editPlace: "Ändra plats",
  addPlace: "Lägg till plats",
  review: "Recension",
  editReview: "Ändra recension",
  logSmoke: "Logga en rökning",
  pick: "Vad ska jag röka?",
  smoke: "Rökning",
  print: "Skriv ut lista",
  share: "Dela som bild",
  humidor: "Humidor",
  box: "Låda",
  labels: "Etiketter och taggar",
  count: "Inventering",
  countHistory: "Tidigare inventeringar",
  gathering: "Röka med andra",
  editGathering: "Ändra sällskap",
  addCigar: "Lägg till en cigarr",
  reviewDeleted: "Den här recensionen har tagits bort.",
  photoTooLarge: "Fotot är för stort",
} satisfies Translated<typeof en>;

/** Keys whose Swedish is intentionally the same as the English. */
export const same: string[] = ["humidor"];
