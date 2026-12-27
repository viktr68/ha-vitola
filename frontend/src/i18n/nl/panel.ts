import type en from "../en/panel.ts";
import type { Translated } from "../types.ts";

export default {
  addPurchase: "Voeg aankoop toe",
  editPurchase: "Wijzig aankoop",
  editHumidor: "Wijzig humidor",
  addHumidor: "Voeg humidor toe",
  editCigar: "Wijzig sigaar",
  climate: "Klimaat",
  addToWishlist: "Zet op verlanglijst",
  settings: "Instellingen",
  import: "Importeer uit My Humidor",
  importCsv: "Importeer uit een CSV-bestand",
  editPlace: "Wijzig plek",
  addPlace: "Voeg plek toe",
  review: "Beoordeling",
  editReview: "Wijzig beoordeling",
  logSmoke: "Noteer smoke",
  pick: "Wat zal ik roken?",
  smoke: "Smoke",
  print: "Print lijst",
  share: "Deel als afbeelding",
  humidor: "Humidor",
  box: "Kist",
  labels: "Etiketten en tags",
  count: "Voorraadtelling",
  countHistory: "Eerdere tellingen",
  gathering: "Samen roken",
  editGathering: "Wijzig rookavond",
  addCigar: "Voeg een sigaar toe",
  supplies: "Accessoires",
  addSupply: "Voeg accessoire toe",
  editSupply: "Wijzig accessoire",
  reviewDeleted: "Deze beoordeling is verwijderd.",
  photoTooLarge: "De foto is te groot",
} satisfies Translated<typeof en>;

export const same: string[] = ["smoke", "humidor"];
