import type en from "../en/restore.ts";
import type { Translated } from "../types.ts";

export default {
  title: "Restaurar desde un zip de Vitola",
  restored: "Restaurado el {when}.",
  restoredFrom: "Restaurado el {when} desde una exportación hecha el {exported}.",
  restoredBy: "Restaurado el {when} por Vitola {version}.",
  restoredFromBy: "Restaurado el {when} desde una exportación hecha el {exported} por Vitola {version}.",
  notEmpty:
    "La restauración solo se hace en un Vitola vacío, así que aquí no se sobrescribe nada. Este tiene {reasons}. En un Home Assistant nuevo está vacío hasta que agregues algo; para empezar de cero, elimina eso primero.",
  pickText:
    "Recupera un zip hecho con Exportar: para mudarte a un Home Assistant nuevo o para empezar de cero. Ves lo que contiene antes de que se guarde algo, y luego entra todo de una vez, o nada.",
  pickZip: "Elegir el zip",
  migrated: "Hecho por un Vitola anterior (esquema {schema}); se actualiza al entrar.",
  smokesClosed: {
    one: "{count} fumada que seguía en curso cuando se hizo el zip se guardará como reseña, cerrada como Vitola cierra una que quedó abierta.",
    other: "{count} fumadas que seguían en curso cuando se hizo el zip se guardarán como reseñas, cerradas como Vitola cierra una que quedó abierta.",
  },
  photosDropped: {
    one: "{count} foto no está en el zip (¿una exportación sin fotos?), así que se omite.",
    other: "{count} fotos no están en el zip (¿una exportación sin fotos?), así que se omiten.",
  },
  thumbnailsMade: {
    one: "{count} miniatura faltante se volverá a crear.",
    other: "{count} miniaturas faltantes se volverán a crear.",
  },
  filesIgnored: {
    one: "{count} archivo del zip no pertenece a nada y se omite.",
    other: "{count} archivos del zip no pertenecen a nada y se omiten.",
  },
  photosAttached: {
    one: "{count} foto de recibo o de caja que un Vitola anterior dejó suelta se guardará con su compra.",
    other: "{count} fotos de recibo o de caja que un Vitola anterior dejó sueltas se guardarán con sus compras.",
  },
  linkCleared: "{link} se borra.",
  settingsLinkGone: "{link}: el vínculo se conserva y aparece como no encontrado hasta que vuelvas a vincular la etiqueta NFC.",
  exported: "Exportado el {when}.",
  exportedBy: "Exportado el {when} por Vitola {version}.",
  anExport: "Una exportación.",
  anExportBy: "Una exportación de Vitola {version}.",
  sticksInStock: { one: "{count} puro en existencia", other: "{count} puros en existencia" },
  yourSettings: "tu configuración",
  notFoundTitle: "No se encontraron aquí, revísalos",
  notFoundText:
    "Estos sensores y entidades se conservan como estaban, pero este Home Assistant no tiene ninguno con ese nombre. Elige los correctos después.",
  peopleTitle: "Personas del otro Home Assistant",
  peopleText:
    "Las reseñas y los registros hechos por usuarios que no están en este Home Assistant aparecen como de una persona desconocida. Marca los que eran tuyos para que pasen a ser tuyos.",
  personWasMe: { one: "La persona {n}, con {count} registro, era yo", other: "La persona {n}, con {count} registros, era yo" },
  thePersonWasMe: { one: "La persona con {count} registro era yo", other: "La persona con {count} registros era yo" },
  noUndo: "No se guarda nada hasta que presiones Restaurar. No se puede deshacer: para volver atrás, empieza de cero con un Vitola vacío.",
  restoring: "Restaurando…",
  restore: "Restaurar",
  sending: "Enviando el zip… {pct} %",
  checking: "Revisando cada registro y cada foto…",
  refused: "Este zip no se puede restaurar. No se guardó nada.",
  pickAnother: "Elegir otro zip",
  done: "Restaurado. Todo lo del zip ya está en Vitola.",
} satisfies Translated<typeof en>;

/** Keys whose Spanish is intentionally the same as the English. */
export const same: string[] = [];
