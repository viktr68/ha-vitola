import type en from "../en/cigarForm.ts";
import type { Translated } from "../types.ts";

export default {
  deleted: "Este puro fue eliminado.",
  needsBrand: "Un puro necesita una marca.",
  fromScan: "del escaneo",
  brand: "Marca *",
  line: "Línea",
  vitolaName: "Nombre de vitola",
  shape: "Formato",
  lengthInches: "Largo (pulgadas)",
  lengthMm: "Largo (mm)",
  ringGauge: "Cepo",
  cap: "Perilla",
  capPlain: "Sencilla",
  boxPressed: "Prensado",
  wrapper: "Capa",
  binder: "Capote",
  filler: "Tripa",
  fillerPlaceholder: "Nicaragua, República Dominicana",
  country: "País de origen",
  strength: "Fortaleza",
  lowStock: "Aviso de pocas existencias en",
  lowStockOff: "Desactivado",
  publishedRating: "Calificación publicada",
  publishedScore: "Puntuación",
  publishedSource: "Calificado por",
  publishedYear: "Año de la calificación",
  publishedHint: "La puntuación de una revista, como la de Cigar Aficionado, de 0 a 100; agrega una fila cada vez que lo califiquen de nuevo. Se guarda aparte de tus propias puntuaciones.",
  addRating: "Agregar otra calificación",
  removeRating: "Quitar esta calificación",
  restGoal: "Meta de reposo para compras nuevas",
  restGoalDefault: "La predeterminada de Configuración",
  smokeWithin: "Fumar en un plazo de, una vez listo",
  band: "Anilla",
  addBand: "Agregar anilla",
  photos: "Fotos",
  notes: "Notas",
} satisfies Translated<typeof en>;

/** Keys whose Spanish is intentionally the same as the English. */
export const same: string[] = [];
