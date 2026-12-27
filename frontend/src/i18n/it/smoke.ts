import type en from "../en/smoke.ts";
import type { Translated } from "../types.ts";

export default {
  elapsedMin: "{minutes} min",
  elapsedHours: "{hours} h {minutes} min",
  confirmCancel: "Annullare questa fumata? Nel diario non viene salvato nulla.",
  confirmCancelStock: "Annullare questa fumata? Nel diario non viene salvato nulla. Il sigaro torna nell'humidor.",
  overTitle: "Questa fumata è finita",
  overText: "È stata conclusa o annullata, forse su un altro dispositivo.",
  toJournal: "Vai al diario",
  clockLabel: "Tempo dall'accensione",
  since: "dalle ore {time}",
  lit: "Acceso alle ore {time}",
  change: "Modifica",
  finish: "Concludi",
  notesAsYouGo: "Note durante la fumata",
  photos: "Foto",
  footnote: "Con Concludi la fumata va subito nel diario e si apre la recensione per il resto. Se la lasci in corso, viene chiusa dopo {hours} ore.",
  cancelSmoke: "Annulla fumata",
  litAt: "Ora di accensione",
  place: "Luogo",
} satisfies Translated<typeof en>;

/** Keys whose Italian is intentionally the same as the English. */
export const same: string[] = ["elapsedMin", "elapsedHours"];
