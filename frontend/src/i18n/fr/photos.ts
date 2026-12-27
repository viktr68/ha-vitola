import type en from "../en/photos.ts";
import type { Translated } from "../types.ts";

export default {
  addPhoto: "Ajouter une photo",
  removePhoto: "Retirer la photo",
  uploading: "Envoi…",
  previous: "Photo précédente",
  next: "Photo suivante",
  couldNotRead: "Impossible de lire la photo",
} satisfies Translated<typeof en>;

export const same: string[] = [];
