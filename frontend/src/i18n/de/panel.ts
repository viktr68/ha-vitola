import type en from "../en/panel.ts";
import type { Translated } from "../types.ts";

export default {
  addPurchase: "Kauf hinzufügen",
  editPurchase: "Kauf bearbeiten",
  editHumidor: "Humidor bearbeiten",
  addHumidor: "Humidor hinzufügen",
  editCigar: "Zigarre bearbeiten",
  climate: "Klima",
  addToWishlist: "Auf die Wunschliste",
  settings: "Einstellungen",
  import: "Aus My Humidor importieren",
  importCsv: "Aus einer CSV-Datei importieren",
  editPlace: "Ort bearbeiten",
  addPlace: "Ort hinzufügen",
  review: "Bewertung",
  editReview: "Bewertung bearbeiten",
  logSmoke: "Smoke eintragen",
  pick: "Was soll ich rauchen?",
  smoke: "Smoke",
  print: "Liste drucken",
  share: "Als Bild teilen",
  humidor: "Humidor",
  box: "Kiste",
  labels: "Etiketten und Tags",
  count: "Inventur",
  countHistory: "Frühere Inventuren",
  gathering: "Gemeinsam rauchen",
  editGathering: "Runde bearbeiten",
  addCigar: "Zigarre hinzufügen",
  supplies: "Vorräte",
  addSupply: "Vorrat hinzufügen",
  editSupply: "Vorrat bearbeiten",
  reviewDeleted: "Diese Bewertung wurde gelöscht.",
  photoTooLarge: "Das Foto ist zu groß",
} satisfies Translated<typeof en>;

export const same: string[] = ["humidor", "smoke"];
