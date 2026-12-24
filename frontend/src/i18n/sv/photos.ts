import type en from "../en/photos.ts";
import type { Translated } from "../types.ts";

export default {
  addPhoto: "Lägg till foto",
  removePhoto: "Ta bort foto",
  uploading: "Laddar upp…",
  previous: "Föregående foto",
  next: "Nästa foto",
  couldNotRead: "Kunde inte läsa fotot",
} satisfies Translated<typeof en>;

/** Keys whose Swedish is intentionally the same as the English. */
export const same: string[] = [];
