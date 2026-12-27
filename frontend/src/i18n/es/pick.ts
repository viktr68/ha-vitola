import type en from "../en/pick.ts";
import type { Translated } from "../types.ts";

export default {
  timeShort: "Menos de 45 min",
  timeHour: "Alrededor de una hora",
  timeLong: "90 min o más",
  strengthMild: "Suave",
  strengthMildMedium: "Suave–media",
  strengthMedium: "Media",
  strengthMediumFull: "Media–fuerte",
  strengthFull: "Fuerte",
  prefLiked: "Algo que me gusta",
  prefNew: "Algo nuevo",
  howLong: "¿Cuánto tiempo tienes?",
  strength: "Fortaleza",
  humidors: "Humidores",
  mood: "Con ganas de",
  readyOnly: "Solo listos para fumar",
  readyHint: "Los puros sin meta de reposo cuentan como listos.",
  includeLast: "Incluir últimos puros",
  includeLastHint: "Un puro del que solo tienes uno.",
  clear: "Borrar respuestas",
  surprise: "Sorpréndeme",
  looking: "Buscando…",
  surprisePick: "Elección sorpresa",
  fit: { one: "1 puro encaja", other: "{count} puros encajan" },
  ofTotal: "de {total}",
  anotherSurprise: "Otra sorpresa",
  startOver: "Empezar de nuevo",
  another: "Otro",
  nothingInStock: "No hay nada en existencia para elegir.",
  addPurchase: "Agregar compra",
  drop: "Quitar “{text}”",
  sticksLeft: { one: "queda {count} puro", other: "quedan {count} puros" },
  here: "({count} aquí)",
  lastSmoked: "fumado por última vez el {date}",
  cigarPage: "Página del puro",
  smokeThis: "Fumar este",
} satisfies Translated<typeof en>;

/** Keys whose Spanish is intentionally the same as the English. */
export const same: string[] = [];
