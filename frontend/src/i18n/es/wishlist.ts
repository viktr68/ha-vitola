import type en from "../en/wishlist.ts";
import type { Translated } from "../types.ts";

export default {
  you: "ti",
  sort: "Ordenar",
  sortPriority: "Prioridad",
  sortNewest: "Fecha en que se agregó",
  sortBrand: "Marca",
  sortRating: "Calificación publicada",
  emptyTitle: "No hay nada en la lista de deseos",
  emptyText:
    "Guarda aquí los puros que quieres probar o volver a comprar. Agrega uno desde su página, desde una reseña de uno que volverías a comprar, o aquí. Al comprarlo queda marcado como comprado.",
  addCigar: "Agregar un puro",
  boughtCount: "Comprados ({count})",
  priorityHigh: "Prioridad alta",
  priorityLow: "Prioridad baja",
  inStock: "{count} en existencia",
  noneInStock: "ninguno en existencia",
  want: "quiero {count}",
  added: "Agregado el {date}",
  addedBy: "Agregado el {date} por {who}",
  link: "enlace",
  buy: "Comprar",
  note: "Nota",
  notePlaceholder: "Por qué, o quién lo recomendó",
  priority: "Prioridad",
  productLink: "Enlace del producto",
  howMany: "Cuántos te gustaría",
  optional: "Opcional",
  removeFromWishlist: "Quitar de la lista de deseos",
  boughtOn: "Comprado el {date}",
  putBack: "Volver a poner",
  confirmDelete: "¿Eliminar {name} de la lista de deseos?",
  cigar: "Puro *",
  pickCigar: "Elige un puro",
  onWishlistOption: "{name} (en la lista de deseos)",
  newCigar: "Nuevo puro…",
  alreadyOn: "Ya está en la lista de deseos; al guardar se cambia su entrada.",
  addToWishlist: "Agregar a la lista de deseos",
  pickOrNew: "Elige un puro o agrega uno nuevo.",
  newNeedsBrand: "El nuevo puro necesita una marca.",
  onTheWishlist: "En la lista de deseos",
  offerBuyAgain: "Lo volverías a comprar.",
  wantMore: "¿Quieres más de estos?",
} satisfies Translated<typeof en>;

/** Keys whose Spanish is intentionally the same as the English. */
export const same: string[] = [];
