import type en from "../en/pause.ts";
import type { Translated } from "../types.ts";

export default {
  pause: "Pausar alertas",
  intro: "La alerta de humedad queda apagada hasta entonces, y ese tiempo no cuenta en las cifras del humidor.",
  why: "Por qué",
  howLong: "Cuánto tiempo",
  hours: "Horas",
  days: "Días",
  until: "Hasta",
  go: "Pausar",
  change: "Cambiar",
  resume: "Reanudar ahora",
  line: "Alertas en pausa hasta {until} · {reason}",
  leftOutDays: {
    one: "No se cuenta {count} día en pausa ({reasons}).",
    other: "No se cuentan {count} días en pausa ({reasons}).",
  },
  leftOutHours: {
    one: "No se cuenta {count} hora en pausa ({reasons}).",
    other: "No se cuentan {count} horas en pausa ({reasons}).",
  },
  leftOutShort: "sin contar el tiempo en pausa",
  allPaused: "Las alertas estuvieron en pausa todo este tiempo, así que no hay nada que evaluar.",
  steadyDays: {
    one: "Dentro de tu objetivo el último día, sin interrupción.",
    other: "Dentro de tu objetivo los últimos {count} días, sin interrupción.",
  },
  steadyHours: {
    one: "Dentro de tu objetivo la última hora, sin interrupción.",
    other: "Dentro de tu objetivo las últimas {count} horas, sin interrupción.",
  },
  inSeasoning: "curado",
  inCalibrating: "calibración",
  inCleaning: "limpieza",
  inOther: "otro motivo",
  graph: "en pausa: {reason}",
  duringTest: "Pausar alertas mientras el sensor está en la prueba",
  startTest: "Empezar la prueba",
  testHelp:
    "Las alertas quedan apagadas 2 días como máximo. Al guardar la calibración, la pausa termina 2 horas después, cuando el sensor se ha estabilizado en el humidor.",
} satisfies Translated<typeof en>;

export const same: string[] = [];
