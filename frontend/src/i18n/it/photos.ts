import type en from "../en/photos.ts";
import type { Translated } from "../types.ts";

export default {
  addPhoto: "Aggiungi foto",
  removePhoto: "Rimuovi foto",
  uploading: "Caricamento…",
  previous: "Foto precedente",
  next: "Foto successiva",
  couldNotRead: "Impossibile leggere la foto",
} satisfies Translated<typeof en>;

/** Keys whose Italian is intentionally the same as the English. */
export const same: string[] = [];
