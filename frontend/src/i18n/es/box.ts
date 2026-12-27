import type en from "../en/box.ts";
import type { Translated } from "../types.ts";

export default {
  goneTitle: "Esta caja ya no está en Vitola",
  goneText: "Su compra fue eliminada, así que la etiqueta ya no lleva a ningún lado.",
  code: "código {code}",
  boxDate: "fecha de la caja {date}",
  received: "recibida el {date}",
  noneLeft: "No quedan puros de esta caja ({smoked} fumados).",
  noneLeftGiven: "No quedan puros de esta caja ({smoked} fumados, {given} regalados).",
  pickAnother: "Elige abajo otro puro igual, o uno de tus humidores.",
  logSmoke: "Registrar una fumada de esta caja",
} satisfies Translated<typeof en>;

/** Keys whose Spanish is intentionally the same as the English. */
export const same: string[] = [];
