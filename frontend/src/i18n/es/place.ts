import type en from "../en/place.ts";
import type { Translated } from "../types.ts";

export default {
  name: "Nombre *",
  namePlaceholder: "La terraza",
  atHome: "En casa",
  sensors: "Sensores",
  sensorsText: "Se leen a la hora de cada fumada aquí.",
  sensorsIndoor: "En interior solo se usan estos.",
  sensorsOutdoor: "En exterior tienen prioridad sobre la entidad del tiempo elegida en la configuración de Vitola.",
  location: "Ubicación",
  locationText:
    'Opcional. Con "Tiempo fuera de casa" activado en la configuración de Vitola, las fumadas en exterior aquí reciben el tiempo de Open-Meteo para estas coordenadas. En una app de mapas, mantén presionado el punto para copiarlas.',
  latitude: "Latitud",
  longitude: "Longitud",
  notes: "Notas",
  usedBy: { one: "{count} reseña se fumó aquí", other: "{count} reseñas se fumaron aquí" },
  add: "Agregar lugar",
  needName: "Ponle un nombre.",
  deleteConfirm: "¿Eliminar {name}?",
} satisfies Translated<typeof en>;

/** Keys whose Spanish is intentionally the same as the English. */
export const same: string[] = [];
