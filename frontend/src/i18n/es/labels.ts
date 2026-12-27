import type en from "../en/labels.ts";
import type { Translated } from "../types.ts";

export default {
  sizeSmall: "Pequeña 40×25 mm",
  sizeMedium: "Mediana 60×35 mm",
  sizeLarge: "Grande 90×50 mm",
  styleApp: "Aplicación de Home Assistant",
  styleWeb: "Dirección web",
  tagsError: "No se pudieron leer las etiquetas NFC de Home Assistant: {error}",
  printTitle: "Etiquetas de Vitola",
  copyFailed: "No se pudo copiar; selecciona el enlace y cópialo a mano.",
  qrTitle: "Etiquetas QR",
  qrText:
    "Pega una etiqueta en un humidor, un estante o una caja. Al escanearla con un teléfono se abre ese lugar en Vitola; nunca cambia tus existencias. Una etiqueta solo contiene un enlace (sin contraseña ni token), y para abrirlo igual hace falta tu inicio de sesión de Home Assistant.",
  codeOpens: "El código abre",
  appText:
    "La aplicación de Home Assistant en el teléfono, en casa o fuera. Funciona en iPhone y Android donde la aplicación esté configurada (con varios servidores, la aplicación pregunta cuál). Un teléfono sin la aplicación no puede abrirlo.",
  address: "Dirección",
  webText:
    "Se abre en cualquier navegador o aplicación de cámara, pero solo donde esa dirección funciona: una dirección interna de tu casa solo funciona en casa. Usa la URL externa (o la aplicación) para las etiquetas que escanees fuera de casa.",
  size: "Tamaño",
  whatToLabel: "Qué etiquetar",
  none: "Ninguno",
  all: "Todos",
  addHumidorFirst: "Primero agrega un humidor.",
  count: { one: "{count} etiqueta", other: "{count} etiquetas" },
  print: "Imprimir",
  previewText:
    "Toca una etiqueta para verla en grande, guardarla como imagen o copiar su enlace. Imprimir usa el cuadro de impresión del navegador; corta por las líneas punteadas.",
  theHumidor: "El humidor",
  shelf: "Estante: {shelf}",
  box: "Caja: {name}",
  cigar: "Puro: {name}",
  deletedWord: "eliminado",
  deleted: "(eliminado)",
  thisCodeOpens: "Este código abre:",
  saveImage: "Guardar imagen",
  copied: "Copiado",
  copyLink: "Copiar enlace",
  nfcWrite: "El enlace también se puede escribir en una etiqueta NFC con cualquier aplicación para escribir NFC.",
  nfcTitle: "Etiquetas NFC",
  noTagIntegration:
    "La integración Etiquetas de Home Assistant no está cargada aquí, así que no se pueden vincular etiquetas NFC. Viene con la configuración predeterminada de Home Assistant.",
  nfcText:
    "Escribe una etiqueta NFC con la aplicación de Home Assistant (Configuración → Etiquetas → Agregar etiqueta → Escribir) y luego vincúlala aquí. Cuando se escanea, Vitola emite “Etiqueta NFC escaneada” en su evento de actividad (para automatizaciones) y, si lo dejas activado, envía al teléfono que la escaneó una notificación que abre la página. Un escaneo por sí solo nunca abre una página: eso depende del teléfono, consulta el README.",
  loadingTags: "Cargando etiquetas NFC…",
  noTags: "Aún no hay etiquetas NFC.",
  notLinked: "Sin vincular",
  notify: "Enviar al teléfono que la escanee una notificación que abre la página",
} satisfies Translated<typeof en>;

/** Keys whose Spanish is intentionally the same as the English. */
export const same: string[] = [];
