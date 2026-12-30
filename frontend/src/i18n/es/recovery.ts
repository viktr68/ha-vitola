import type en from "../en/recovery.ts";
import type { Translated } from "../types.ts";

export default {
  title: "Recuperación",
  figure: "Vuelve a lo normal unos {duration} después de cerrar la puerta ({visits} aperturas; {typical}).",
  never:
    "Por lo general no vuelve a lo normal en las 6 horas después de cerrar la puerta ({visits} aperturas; {typical}).",
  typicalDip: "bajada típica {change}",
  typicalRise: "subida típica {change}",
  slower:
    "Parece más lento que hace un mes (entonces {before}). Puede deberse a sobres o perlas agotados, o a un cierre que no sella bien.",
  faster: "Parece más rápido que hace un mes (entonces {before}).",
  longer: "No volvió en 6 horas: {count} de {visits} aperturas.",
  notEnough: "Aún no hay suficientes aperturas de la puerta para decirlo ({measured} de {needed}).",
  noMark: {
    one: "Sin efecto visible: {count} de {visits} aperturas.",
    other: "Sin efecto visible: {count} de {visits} aperturas.",
  },
  notMeasured: "Sin medir: {list}.",
  lastDays: {
    one: "Aquí solo cuenta el último día.",
    other: "Aquí solo cuentan los últimos {count} días.",
  },
  visit: "Las aperturas con menos de 5 minutos entre ellas cuentan como una sola.",
  moves:
    "El tiempo que la puerta estuvo abierta, una caja de puros nuevos que entra y la humedad de la habitación cambian este número.",
  open: "Abierta {duration}",
  fell: "bajó {change}",
  rose: "subió {change}",
  back: "volvió en {duration}",
  tapNotBack: "no volvió en 6 horas",
  tapNoMark: "sin efecto visible en la humedad",
  tapNotMeasured: "sin medir: {why}",
  tooSoon: "aún es pronto para saberlo",
  whyInterrupted: "otra apertura antes de que volviera la humedad",
  whyLeftOpen: "abierta más de 15 min",
  whyPaused: "las alertas estaban en pausa",
  whyHumidification: "ese día se cambió la humidificación",
  whyCalibrated: "ese día se calibró el higrómetro",
  whyNoReading: "sin lecturas de humedad",
} satisfies Translated<typeof en>;

export const same: string[] = [];
