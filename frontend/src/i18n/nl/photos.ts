import type en from "../en/photos.ts";
import type { Translated } from "../types.ts";

export default {
  addPhoto: "Voeg foto toe",
  removePhoto: "Verwijder foto",
  uploading: "Uploaden…",
  previous: "Vorige foto",
  next: "Volgende foto",
  couldNotRead: "Kon de foto niet lezen",
} satisfies Translated<typeof en>;

export const same: string[] = [];
