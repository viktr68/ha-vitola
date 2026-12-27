import type en from "../en/cigarForm.ts";
import type { Translated } from "../types.ts";

export default {
  deleted: "Questo sigaro è stato eliminato.",
  needsBrand: "Un sigaro deve avere una marca.",
  fromScan: "da scansione",
  brand: "Marca *",
  line: "Linea",
  vitolaName: "Nome della vitola",
  shape: "Formato",
  lengthInches: "Lunghezza (pollici)",
  lengthMm: "Lunghezza (mm)",
  ringGauge: "Cepo",
  cap: "Testa",
  capPlain: "Semplice",
  boxPressed: "Box pressed",
  wrapper: "Fascia",
  binder: "Sottofascia",
  filler: "Ripieno",
  fillerPlaceholder: "Nicaragua, Repubblica Dominicana",
  country: "Paese di origine",
  strength: "Forza",
  lowStock: "Avviso scorte basse a",
  lowStockOff: "Disattivato",
  publishedRating: "Valutazione pubblicata",
  publishedScore: "Punteggio",
  publishedSource: "Valutato da",
  publishedYear: "Anno della valutazione",
  publishedHint: "Il punteggio di una rivista, come quello di Cigar Aficionado, da 0 a 100; aggiungi una riga ogni volta che il sigaro viene rivalutato. Resta separato dai tuoi punteggi.",
  addRating: "Aggiungi un'altra valutazione",
  removeRating: "Rimuovi questa valutazione",
  restGoal: "Obiettivo di riposo per i nuovi acquisti",
  restGoalDefault: "Predefinito delle impostazioni",
  smokeWithin: "Da fumare entro, una volta pronto",
  band: "Anilla",
  addBand: "Aggiungi anilla",
  photos: "Foto",
  notes: "Note",
} satisfies Translated<typeof en>;

/** Keys whose Italian is intentionally the same as the English. */
export const same: string[] = [];
