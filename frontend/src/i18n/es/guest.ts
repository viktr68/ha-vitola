// The guest page's own words (SPEC §13.6), the same in every integration that has one.

import type en from "../en/guest.ts";
import type { Translated } from "../types.ts";

export default {
  loading: "Cargando el menú…",
  ended: "La página de invitados terminó",
  endedText: "Pide un código nuevo a tu anfitrión.",
  tvTitle: "Mostrar el menú en esta pantalla",
  tvText:
    "Escribe este código en {app} en tu teléfono: Página de invitados, en Mostrar en un televisor.",
  unavailable: "Se acaba de terminar",
  stale: "Sin conexión en este momento; puede que esto no esté al día.",
  nothing: "No hay nada en el menú en este momento.",
  help: "Ayúdame a elegir",
  scan: "Escanea el código para ver esto en tu teléfono",
  close: "Cerrar",
  skip: "Puedes saltarte cualquier pregunta.",
  surprise: "Sorpréndeme",
  another: "Otra sorpresa",
  near: "Nada cumple con todas las respuestas. Estos son los más cercanos.",
} satisfies Translated<typeof en>;

/** Keys whose Spanish is intentionally the same as the English. */
export const same: string[] = [];
