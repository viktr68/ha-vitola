import type en from "../en/humidors.ts";
import type { Translated } from "../types.ts";

export default {
  emptyTitle: "Empieza con un humidor",
  emptyText: "Agrega tu humidor, vincula sus sensores de humedad y temperatura, y luego agrega los puros que tiene.",
  add: "Agregar humidor",
  summary: { one: "{sticks} puros en {count} humidor", other: "{sticks} puros en {count} humidores" },
  printList: "Imprimir",
  supplies: "Accesorios",
  suppliesLow: { one: "Accesorios ({count} por agotarse)", other: "Accesorios ({count} por agotarse)" },
  pick: "¿Qué debería fumar?",
  filterLabel: "Mostrar",
  all: "Todos",
  ready: "Listos para fumar",
  readyCount: "Listos para fumar ({count})",
  sortLabel: "Ordenar",
  sortAria: "Ordenar humidores",
  reorder: "Reordenar",
  reorderHelp: "Mueve los humidores al orden en que quieres verlos.",
  moveUp: "Subir {name}",
  moveDown: "Bajar {name}",
  up: "Subir",
  down: "Bajar",
  byRating: "Por calificación",
  unrated: { one: "{count} puro en existencia no tiene calificación publicada.", other: "{count} puros en existencia no tienen calificación publicada." },
  readyEmpty:
    "Nada ha llegado aún a su meta de reposo. Define una meta en una compra (o una predeterminada en el puro o en Configuración) para verla aquí cuando esté lista.",
  readySince: "listo desde el {date}",
  goneTitle: "Este humidor ya no está en Vitola",
  goneText: "Fue eliminado, así que la etiqueta o etiqueta NFC ya no lleva a ningún lado.",
  archived: "Humidor archivado",
  allHumidors: "Todos los humidores",
  missingShelf:
    "{humidor} ya no tiene un estante llamado “{shelf}”; se le cambió el nombre o se quitó. Aquí está el humidor completo.",
  labels: "Etiquetas",
  sticksStat: "puros",
  humidityStat: "humedad · {min}–{max}%",
  temperatureStat: "temperatura",
  climate: "Clima",
  noShelf: "Sin estante",
  shelf: "Estante",
  emptyShelf: "Vacío",
  addHere: "Agregar puros aquí",
} satisfies Translated<typeof en>;

/** Keys whose Spanish is intentionally the same as the English. */
export const same: string[] = [];
