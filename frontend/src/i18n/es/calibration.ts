import type en from "../en/calibration.ts";
import type { Translated } from "../types.ts";

export default {
  title: "Calibración",
  humidity: "Humedad",
  temperature: "Temperatura",
  notCorrected: "{what}: sin corrección.",
  corrected: "{what}: corrección de {offset} desde el {date}.",
  correctedAlways: "{what}: corrección de {offset}.",
  appCorrects:
    "Si la app de tu sensor ya lo corrige (SwitchBot, por ejemplo), deja esto en 0, o lo corregirás dos veces.",
  bovedaBetter:
    "Un sobre Boveda cercano a tu objetivo es mejor referencia que la sal (75 %): el error de un sensor barato cambia a lo largo de su rango.",
  calibrate: "Calibrar",
  which: "Qué calibrar",
  test: "Prueba",
  kindSalt: "Sal (75 %)",
  kindBoveda: "Boveda {percent} %",
  kindReference: "Higrómetro de referencia",
  kindManual: "Escribir una corrección",
  kindThermometer: "Termómetro de referencia",
  kindTemperature: "Temperatura",
  howSalt:
    "Pon el sensor en una bolsa o caja sellada con un poco de sal húmeda (sal con unas gotas de agua, sin disolver) durante 24 horas. Luego presiona Leer ahora.",
  howBoveda: "Pon el sensor en una bolsa sellada con un sobre Boveda nuevo de {percent} % durante 24 horas. Luego presiona Leer ahora.",
  howReference: "Pon el sensor junto a tu higrómetro de referencia durante 2 horas. Escribe lo que marca la referencia y luego presiona Leer ahora.",
  howThermometer: "Pon el sensor junto a un termómetro de referencia durante 2 horas. Escribe lo que marca el termómetro y luego presiona Leer ahora.",
  howManual: "Escribe cuánto sumar a cada lectura; un número negativo resta.",
  duringTest: "Mientras dura la prueba, el sensor mide la prueba, no el humidor: la alerta de humedad puede activarse.",
  reference: "La referencia marca",
  readNow: "Leer ahora",
  reading: "Leyendo…",
  readHistory: {
    one: "El sensor marcó {value}, su promedio del último minuto.",
    other: "El sensor marcó {value}, su promedio de los últimos {count} minutos.",
  },
  readCurrent: "El sensor marca {value} ahora (no hay historial para promediar).",
  noReading: "El sensor no tiene lectura en este momento.",
  offset: "Corrección",
  offsetHelp: "Se suma a cada lectura de ahora en adelante. Sugerida: referencia − lectura; puedes cambiarla.",
  farOff:
    "El sensor marca {offset} de diferencia con la referencia. ¿Está dañado, o sigue en la bolsa de prueba? ¿Guardar esta corrección de todos modos?",
  save: "Guardar calibración",
  history: "Calibraciones",
  entry: "{date} · {kind} · {offset}",
  entryNumbers: "referencia {reference}, lectura {reading}",
  removeLatest: "Quitar",
  confirmRemove: "¿Quitar la calibración del {date}? La anterior vuelve a aplicarse desde entonces.",
  reminder: "Recordarme calibrar",
  reminderEvery: "Cada (meses)",
  reminderHelp: "Agrega “Calibrar higrómetro” al calendario de Vitola.",
} satisfies Translated<typeof en>;

/** Keys whose Spanish is intentionally the same as the English. */
export const same: string[] = ["kindBoveda", "entry"];
