import type en from "../en/box.ts";
import type { Translated } from "../types.ts";

export default {
  goneTitle: "Questa scatola non è più in Vitola",
  goneText: "Il suo acquisto è stato eliminato, quindi l'etichetta non porta più da nessuna parte.",
  code: "codice {code}",
  boxDate: "data della scatola: {date}",
  received: "ricevuta: {date}",
  noneLeft: "Questa scatola è finita (fumati: {smoked}).",
  noneLeftGiven: "Questa scatola è finita (fumati: {smoked}, regalati: {given}).",
  pickAnother: "Scegli qui sotto un altro esemplare di questo sigaro, oppure uno dai tuoi humidor.",
  logSmoke: "Registra una fumata da questa scatola",
} satisfies Translated<typeof en>;

/** Keys whose Italian is intentionally the same as the English. */
export const same: string[] = [];
