import type en from "../en/door.ts";
import type { Translated } from "../types.ts";

export default {
  title: "Puerta",
  sensor: "Sensor de puerta",
  leftOpenAfter: "Quedó abierta tras (minutos)",
  help: "Vincula un sensor de puerta o de contacto para ver cuándo se abrió el humidor, junto a su historial de clima. \"La puerta quedó abierta\" se activa cuando la puerta sigue abierta este tiempo.",
  opened: {
    one: "La puerta se abrió una vez en {span}.",
    other: "La puerta se abrió {count} veces en {span}.",
  },
  notOpened: "La puerta no se abrió en {span}.",
  spanSince: "el tiempo desde el {date}, cuando empieza el historial de la puerta",
  perDay: "Unas {perDay} veces al día.",
  longest: "Mayor tiempo abierta: {duration}.",
  marked: "Cada apertura está marcada en las gráficas.",
  seconds: "{n} s",
  minutes: "{n} min",
  hours: "{h} h {m} min",
  noHistory: "Aún no hay historial del sensor de puerta {entity} en este periodo.",
  graphOpen: "puerta abierta",
  cardOpen: "Puerta abierta",
} satisfies Translated<typeof en>;

/** Keys whose Spanish is intentionally the same as the English. */
export const same: string[] = ["seconds", "minutes", "hours"];
