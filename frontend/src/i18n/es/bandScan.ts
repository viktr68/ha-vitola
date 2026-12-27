import type en from "../en/bandScan.ts";
import type { Translated } from "../types.ts";

export default {
  yourEntity: "tu entidad de AI Task",
  uploadFailed: "No se pudo subir la foto: {error}",
  readFailed: "No se pudo leer la anilla: {error}",
  noAnswer: "no hubo respuesta a tiempo.",
  notice:
    "Escanear anilla envía esta foto de la anilla a {entity}, el servicio de IA configurado en Home Assistant. Puede ser un servicio en la nube. Vitola no la envía a ningún otro lugar, y completa sugerencias que puedes cambiar antes de guardar.",
  takeOrPick: "Tomar o elegir una foto",
  notNow: "Ahora no",
  uploading: "Subiendo la foto…",
  reading: "Leyendo la anilla…",
  scanBand: "Escanear anilla",
  scanHint: "Completa lo que muestra la anilla",
  errorKept: "El formulario quedó como estaba; la foto se conserva como foto de la anilla.",
  alreadyIn: "Ya está en tu colección:",
  closeMatch: "(coincidencia cercana)",
  useThisCigar: "Usar este puro",
  orKeep: "O sigue completando un puro nuevo abajo.",
  fromScanHint: "Los campos marcados “del escaneo” son sugerencias. Revísalos antes de guardar.",
  // Configuración
  title: "Escanear anilla",
  showToggle: "Mostrar Escanear anilla al agregar un puro nuevo",
  entity: "Entidad de AI Task",
  haDefault: "La predeterminada de Home Assistant",
  missing: "{entity} (falta)",
  needsEntity:
    "Necesita una entidad de AI Task que acepte imágenes, configurada en Home Assistant desde una integración de IA (Configuración → Dispositivos y servicios).",
  entityMissing: "La entidad de AI Task elegida ya no existe o no está disponible. Elige otra.",
  pickEntity: "Elige qué entidad de AI Task lee las anillas, o define una preferida en Configuración → Sistema → IA.",
  privacy:
    "Solo cuando presionas Escanear anilla: la foto de la anilla va al servicio de IA que configuraste en Home Assistant, que puede ser un servicio en la nube, y este sugiere la marca, la línea, el nombre de vitola, la capa y el país impresos en ella. Vitola no incluye ninguna IA y no envía la foto a ningún otro lugar. No se guarda nada hasta que guardas el puro.",
} satisfies Translated<typeof en>;

/** Keys whose Spanish is intentionally the same as the English. */
export const same: string[] = [];
