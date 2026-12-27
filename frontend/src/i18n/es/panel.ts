import type en from "../en/panel.ts";
import type { Translated } from "../types.ts";

export default {
  addPurchase: "Agregar compra",
  editPurchase: "Editar compra",
  editHumidor: "Editar humidor",
  addHumidor: "Agregar humidor",
  editCigar: "Editar puro",
  climate: "Clima",
  addToWishlist: "Agregar a la lista de deseos",
  settings: "Configuración",
  import: "Importar desde My Humidor",
  importCsv: "Importar desde un archivo CSV",
  editPlace: "Editar lugar",
  addPlace: "Agregar lugar",
  review: "Reseña",
  editReview: "Editar reseña",
  logSmoke: "Registrar una fumada",
  pick: "¿Qué debería fumar?",
  smoke: "Fumada",
  print: "Imprimir lista",
  share: "Compartir como imagen",
  humidor: "Humidor",
  box: "Caja",
  labels: "Etiquetas y etiquetas NFC",
  count: "Inventario",
  countHistory: "Inventarios anteriores",
  gathering: "Tertulia",
  editGathering: "Editar tertulia",
  addCigar: "Agregar un puro",
  supplies: "Accesorios",
  addSupply: "Agregar accesorio",
  editSupply: "Editar accesorio",
  reviewDeleted: "Esta reseña fue eliminada.",
  photoTooLarge: "La foto es demasiado grande",
} satisfies Translated<typeof en>;

/** Keys whose Spanish is intentionally the same as the English. */
export const same: string[] = ["humidor"];
