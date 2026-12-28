import type en from "../en/settings.ts";
import type { Translated } from "../types.ts";

export default {
  scale100: "100 puntos",
  scale10: "10 puntos",
  scale5: "5 estrellas",
  importUndoConfirm: "¿Quitar todo lo que agregó esta importación?",
  importTitle: "Importar",
  importFrom: "Desde My Humidor",
  importFromCsv: "Desde un archivo CSV",
  importText:
    "Agrega puros, existencias y reseñas desde un archivo CSV (una hoja de cálculo, otra app o la propia exportación de Vitola) o una copia de seguridad de My Humidor. No se sobrescribe nada de lo que ya está en Vitola.",
  importSourceCsv: "Archivo CSV",
  importSourceMyHumidor: "My Humidor",
  importCounts: "{cigars} puros distintos, {sticks} puros, {reviews} reseñas",
  undone: "Deshecho",
  undo: "Deshacer",
  scoreTitle: "Puntuación",
  scoreText: "Cambiar la escala convierte todas las puntuaciones; no se pierde nada.",
  lengthTitle: "Largo de los puros",
  lengthAuto: "Igual que Home Assistant",
  lengthMm: "Milímetros",
  lengthInches: "Pulgadas",
  lengthText:
    "Solo cambia cómo se muestra y se escribe el largo de los puros, para todos; no cambia nada de lo guardado. El cepo y las temperaturas siguen igual.",
  restTitle: "Reposo después del envío",
  restGoal: "Meta de reposo predeterminada",
  restText:
    'Las compras nuevas reciben esta meta de reposo, salvo que su puro tenga la suya. Cada compra aparece como fresco, en reposo o listo, y Home Assistant recibe un evento "listo para fumar" cuando se alcanza la meta.',
  smokeByTitle: "Fumar antes de",
  smokeWithin: "Plazo predeterminado para fumar, una vez listo",
  smokeByText:
    'Las compras nuevas reciben este plazo, salvo que su puro tenga el suyo. Cerca del final, una compra aparece como "Fumar pronto" y luego "Pasó su mejor momento", y Home Assistant recibe un evento "Fumar pronto". Ritmo y Estadísticas te ayudan a fumarlos a tiempo.',
  weatherHomeTitle: "Tiempo en casa",
  weatherEntity: "Entidad del tiempo",
  weatherHomeText: "Se usa para las fumadas en exterior en casa: temperatura, humedad, viento, ráfagas y el tiempo en ese momento.",
  weatherAwayTitle: "Tiempo fuera de casa",
  weatherAwayCheck: "Consultar el tiempo para las fumadas en exterior fuera de casa",
  weatherAwayText:
    "Envía las coordenadas del lugar (redondeadas a cerca de 1 km) y la hora de la fumada a Open-Meteo (open-meteo.com), un servicio meteorológico gratuito, que devuelve la temperatura, la humedad, el viento y el tiempo de esa hora. Solo para lugares fuera de casa con coordenadas; no se envía nada mientras esto esté desactivado. Datos del tiempo de Open-Meteo.com, CC BY 4.0.",
  calendarTitle: "Calendario",
  calendarCheck: "Mostrar las fumadas en el calendario de Vitola",
  calendarText:
    "El calendario de Vitola siempre muestra cuándo las compras están listas para fumar y cuándo toca la humidificación. Con esto activado, también muestra cada fumada del diario, con su puntuación. Cualquiera que pueda ver el calendario las ve.",
  labelsTitle: "Etiquetas y etiquetas NFC",
  suppliesTitle: "Accesorios",
  suppliesText: "Sobres de humedad, perlas, butano y lo demás, contados, con un aviso cuando alguno está por agotarse.",
  open: "Abrir",
  labelsText: "Imprime etiquetas QR para humidores, estantes y cajas, y vincúlales las etiquetas NFC de Home Assistant.",
  placesTitle: "Lugares",
  addPlace: "Agregar lugar",
  placeSensors: { one: "{count} sensor", other: "{count} sensores" },
  placeHome: "en casa",
  placeAway: "fuera de casa",
  exportTitle: "Exportar",
  exportText: "Todo en un solo zip (para guardarlo o pasarlo a otro Home Assistant), o como hojas de cálculo.",
  exportZip: "Todo con fotos",
  exportNoPhotos: "Sin fotos",
  exportStock: "Existencias (CSV)",
  exportJournal: "Diario (CSV)",
  printList: "Imprimir lista",
  flavorsTitle: "Tus sabores",
  flavorsText: 'Se agregan a la rueda de sabores en "Tuyos".',
  removeFlavor: "Quitar {tag}",
  flavorPlaceholder: "p. ej., establo",
} satisfies Translated<typeof en>;

/** Keys whose Spanish is intentionally the same as the English. */
export const same: string[] = ["importSourceMyHumidor"];
