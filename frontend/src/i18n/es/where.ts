import type en from "../en/where.ts";
import type { Translated } from "../types.ts";

export default {
  settingsTitle: "Lugar según mi ubicación",
  settingsCheck: "Sugerir dónde fumo según mi ubicación",
  settingsText:
    "Cuando empiezas o registras una fumada, Vitola lee en el historial de Home Assistant dónde estaba tu persona a esa hora y sugiere el lugar guardado en el que estabas (a menos de 300 m), o un lugar de casa si estabas en casa. Necesita una persona vinculada a tu usuario con un teléfono que informe su ubicación. Nada sale de tu Home Assistant, y solo se guarda el lugar que conserves.",
  fromLocation: "Según tu ubicación",
  useMyLocation: "Usar mi ubicación",
  noLocation: "Home Assistant no tiene una ubicación tuya en este momento.",
} satisfies Translated<typeof en>;

/** Keys whose Spanish is intentionally the same as the English. */
export const same: string[] = [];
