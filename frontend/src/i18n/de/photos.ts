import type en from "../en/photos.ts";
import type { Translated } from "../types.ts";

export default {
  addPhoto: "Foto hinzufügen",
  removePhoto: "Foto entfernen",
  uploading: "Wird hochgeladen…",
  previous: "Vorheriges Foto",
  next: "Nächstes Foto",
  couldNotRead: "Das Foto konnte nicht gelesen werden",
} satisfies Translated<typeof en>;

export const same: string[] = [];
