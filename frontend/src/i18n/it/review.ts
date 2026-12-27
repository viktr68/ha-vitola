import type en from "../en/review.ts";
import type { Translated } from "../types.ts";

export default {
  deleted: "Questa recensione è stata eliminata.",
  duration: "{minutes} min",
  from: "Da",
  draw1: "Chiuso",
  draw2: "Sostenuto",
  draw3: "Giusto",
  draw4: "Facile",
  draw5: "Aperto",
  ashHeld: "tenuta: {hold}",
  smokedBy: "Fumato da {name}",
  buyAgainYes: "Da ricomprare: sì",
  buyAgainMaybe: "Da ricomprare: forse",
  buyAgainNo: "Da ricomprare: no",
  buyAgainOther: "Da ricomprare: {value}",
  autoClosed: "Questa fumata era rimasta in corso, quindi Vitola l'ha chiusa.",
  autoClosedLink: "Aggiungi quanto è durata",
  autoClosedAfter: ".",
  strength: "forza {level}",
  body: "corpo {level}",
  strength1: "leggera",
  strength2: "leggera–media",
  strength3: "media",
  strength4: "media–forte",
  strength5: "forte",
  body1: "leggero",
  body2: "leggero–medio",
  body3: "medio",
  body4: "medio–pieno",
  body5: "pieno",
  thirdFrom: "dalle ore {time}",
  typed: "(inserito a mano)",
  share: "Condividi come immagine",
  withOthers: "con {names}",
} satisfies Translated<typeof en>;

/** Keys whose Italian is intentionally the same as the English. */
export const same: string[] = ["duration"];
