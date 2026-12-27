import type en from "../en/smoke.ts";
import type { Translated } from "../types.ts";

export default {
  elapsedMin: "{minutes} min",
  elapsedHours: "{hours} h {minutes} min",
  confirmCancel: "¿Cancelar esta fumada? No se guarda nada en el diario.",
  confirmCancelStock: "¿Cancelar esta fumada? No se guarda nada en el diario. El puro vuelve al humidor.",
  overTitle: "Esta fumada ya terminó",
  overText: "Se terminó o se canceló, tal vez en otro dispositivo.",
  toJournal: "Ir al diario",
  clockLabel: "Tiempo desde que se encendió",
  since: "desde las {time}",
  lit: "Encendido a las {time}",
  change: "Cambiar",
  finish: "Terminar",
  notesAsYouGo: "Notas sobre la marcha",
  photos: "Fotos",
  footnote: "Terminar la guarda en el diario de inmediato y abre la reseña para completar el resto. Si queda en curso, se cierra después de {hours} horas.",
  cancelSmoke: "Cancelar fumada",
  litAt: "Hora de encendido",
  place: "Lugar",
} satisfies Translated<typeof en>;

/** Keys whose Spanish is intentionally the same as the English. */
export const same: string[] = ["elapsedMin", "elapsedHours"];
