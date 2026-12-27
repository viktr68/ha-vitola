import type en from "../en/panel.ts";
import type { Translated } from "../types.ts";

export default {
  addPurchase: "Aggiungi acquisto",
  editPurchase: "Modifica acquisto",
  editHumidor: "Modifica humidor",
  addHumidor: "Aggiungi humidor",
  editCigar: "Modifica sigaro",
  climate: "Clima",
  addToWishlist: "Aggiungi ai desideri",
  settings: "Impostazioni",
  import: "Importa da My Humidor",
  importCsv: "Importa da un file CSV",
  editPlace: "Modifica luogo",
  addPlace: "Aggiungi luogo",
  review: "Recensione",
  editReview: "Modifica recensione",
  logSmoke: "Registra una fumata",
  pick: "Cosa fumo?",
  smoke: "Fumata",
  print: "Stampa elenco",
  share: "Condividi come immagine",
  humidor: "Humidor",
  box: "Scatola",
  labels: "Etichette QR e NFC",
  count: "Inventario",
  countHistory: "Inventari passati",
  gathering: "In compagnia",
  editGathering: "Modifica ritrovo",
  addCigar: "Aggiungi un sigaro",
  supplies: "Accessori",
  addSupply: "Aggiungi accessorio",
  editSupply: "Modifica accessorio",
  reviewDeleted: "Questa recensione è stata eliminata.",
  photoTooLarge: "La foto è troppo grande",
} satisfies Translated<typeof en>;

/** Keys whose Italian is intentionally the same as the English. */
export const same: string[] = ["humidor"];
