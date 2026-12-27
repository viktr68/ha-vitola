import type en from "../en/review.ts";
import type { Translated } from "../types.ts";

export default {
  deleted: "Esta reseña fue eliminada.",
  duration: "{minutes} min",
  from: "De",
  draw1: "Apretado",
  draw2: "Firme",
  draw3: "En su punto",
  draw4: "Fácil",
  draw5: "Suelto",
  ashHeld: "aguantó {hold}",
  smokedBy: "Fumado por {name}",
  buyAgainYes: "Volver a comprar: sí",
  buyAgainMaybe: "Volver a comprar: tal vez",
  buyAgainNo: "Volver a comprar: no",
  buyAgainOther: "Volver a comprar: {value}",
  autoClosed: "Esta fumada quedó en curso, así que Vitola la cerró.",
  autoClosedLink: "Agrega cuánto duró",
  autoClosedAfter: ".",
  strength: "fortaleza {level}",
  body: "cuerpo {level}",
  strength1: "suave",
  strength2: "suave–media",
  strength3: "media",
  strength4: "media–fuerte",
  strength5: "fuerte",
  body1: "ligero",
  body2: "ligero–medio",
  body3: "medio",
  body4: "medio–completo",
  body5: "completo",
  thirdFrom: "desde las {time}",
  typed: "(escrito)",
  share: "Compartir como imagen",
  withOthers: "con {names}",
} satisfies Translated<typeof en>;

/** Keys whose Spanish is intentionally the same as the English. */
export const same: string[] = ["duration", "autoClosedAfter"];
