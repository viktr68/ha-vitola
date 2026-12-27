import type en from "../en/photos.ts";
import type { Translated } from "../types.ts";

export default {
  addPhoto: "Agregar foto",
  removePhoto: "Quitar foto",
  uploading: "Subiendo…",
  previous: "Foto anterior",
  next: "Foto siguiente",
  couldNotRead: "No se pudo leer la foto",
} satisfies Translated<typeof en>;

/** Keys whose Spanish is intentionally the same as the English. */
export const same: string[] = [];
