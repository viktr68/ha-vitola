import type en from "../en/climate.ts";
import type { Translated } from "../types.ts";

export default {
  period24h: "24 h",
  period7d: "7 días",
  period30d: "30 días",
  period1y: "1 año",
  last24h: "las últimas 24 horas",
  last7d: "los últimos 7 días",
  last30d: "los últimos 30 días",
  last1y: "el último año",
  spanSince: "el tiempo desde el {date}, cuando empieza su historial",
  inRange: "En rango el {percent}% de {span} (objetivo {min}–{max}%).",
  figures: "Promedio {average}, mínima {min}, máxima {max}.",
  figuresOver: "En {span}: promedio {average}, mínima {min}, máxima {max}.",
  figuresSince: "Desde el {date}, cuando empieza su historial: promedio {average}, mínima {min}, máxima {max}.",
  swingAt: "Mayor variación dentro de un día: {value}, a las {time}.",
  swingOn: "Mayor variación dentro de un día: {value}, el {date}.",
  cardInRange: "7 días: {percent}% en rango · {range}",
  cardRange: "7 días: {range}",
  noHistory: "No hay historial de {entity} en este periodo.",
  noHistoryYet: "Aún no hay historial de {entity} en este periodo.",
  noStatistics:
    "{entity} no guarda estadísticas a largo plazo (no tiene clase de estado), así que solo se puede mostrar el historial reciente: elige 24 horas o 7 días.",
  deleted: "Este humidor fue eliminado.",
  noSensor: "Vincula un sensor de humedad o de temperatura a este humidor para ver su historial.",
  noRecorder:
    "El grabador de Home Assistant no está en marcha, así que no hay historial que mostrar. Las lecturas en vivo de la tarjeta del humidor siguen funcionando.",
  humidificationChanged: "Último cambio de la humidificación: {date}.",
  humidificationChangedMarked: "Último cambio de la humidificación: {date} (la línea punteada).",
  statisticsHourly:
    "Promedios por hora de las estadísticas a largo plazo de Home Assistant; el área sombreada va de la lectura más baja a la más alta. El tiempo en rango cuenta las horas cuyo promedio estuvo en rango.",
  statisticsDaily:
    "Promedios diarios de las estadísticas a largo plazo de Home Assistant; el área sombreada va de la lectura más baja a la más alta. El tiempo en rango cuenta las horas cuyo promedio estuvo en rango.",
  runningLowShort: "La humidificación parece estar por agotarse.",
  runningLow:
    "La humidificación parece estar por agotarse: el promedio diario ha bajado unos {rate} por semana durante {days} días, hasta {latest} (el objetivo empieza en {min}).",
  runningLowMaybe:
    "Una puerta que se abre seguido, una ola de calor o un humidor que aún se está curando pueden verse igual. Cambiar los sobres o las perlas (y poner \"Último cambio\" en el humidor) lo quita.",
  humidity: "Humedad",
  temperature: "Temperatura",
  graphLabelTarget: "Objetivo {min}–{max}% sombreado. Toca para ver una lectura.",
  graphLabel: "Toca para ver una lectura.",
  markerHumidification: "Humidificación",
} satisfies Translated<typeof en>;

/** Keys whose Spanish is intentionally the same as the English. */
export const same: string[] = ["period24h"];
