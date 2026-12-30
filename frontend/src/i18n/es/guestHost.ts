// The guest page as the host sees it (SPEC §13.6): starting it, running it, and the settings.

import type en from "../en/guestHost.ts";
import type { Translated } from "../types.ts";

export default {
  title: "Página de invitados",
  intro:
    "Los puros de esta noche en un televisor y en los teléfonos de tus invitados. Escanean el código y ven el menú, con ayuda para elegir: sin aplicación, cuenta ni inicio de sesión. Nunca ven cantidades, precios, lugares, notas ni personas.",
  humidors: "Humidores",
  hours: "Termina por sí sola después de",
  hoursN: "{hours} horas",
  minSticks: "Omitir los puros con menos existencias que",
  showScore: "Nuestra puntuación",
  showScoreText: "Tu promedio y las calificaciones publicadas, junto a cada puro.",
  offMenu: "Fuera del menú de invitados",
  offMenuHint: "Para dejar un puro fuera del menú, edítalo y marca «Fuera del menú de invitados».",
  address: "Dónde funciona el enlace",
  atHome: "Solo en casa",
  anywhere: "Desde cualquier lugar",
  wifi:
    "Tus invitados deben estar en una red wifi que llegue a Home Assistant. Muchas redes de invitados lo impiden, así que prueba antes el enlace en la tuya.",
  anywhereText:
    "Cualquiera que tenga el enlace puede abrir la página desde internet, sin iniciar sesión, hasta que termine.",
  start: "Iniciar la página de invitados",
  startAgain: "Iniciar de nuevo con otro código",
  confirmAgain: "¿Iniciar de nuevo? El enlace que tienen tus invitados dejará de funcionar.",
  running: "La página de invitados está activa",
  endsAt: "Termina: {time}",
  scan: "Tus invitados escanean el código o abren el enlace.",
  openLarge: "Abrir la vista grande",
  end: "Terminar la página de invitados",
  confirmEnd: "¿Terminar la página de invitados? El enlace dejará de funcionar de inmediato.",
  tvTitle: "Mostrar en un televisor",
  tvText: "Abre esta dirección en el navegador del televisor. Muestra un código; escríbelo aquí.",
  tvCode: "Código del televisor",
  letIn: "Mostrar el menú",
  letInDone: "Listo. El televisor mostrará el menú en unos segundos.",
  remoteCheck: "Permitir la página de invitados en la URL externa",
  remoteText:
    "Desactivado, el enlace solo funciona en casa. Activado, quien inicie una página de invitados puede elegir que el enlace funcione desde internet: cualquiera que lo tenga verá el menú sin iniciar sesión, hasta que la página termine. Solo un administrador puede cambiarlo.",
  proxyText:
    "Si accedes a Home Assistant a través de tu propio proxy o túnel, asegúrate de que transmite la dirección del visitante. Si no, todos parecen estar en casa y el enlace funciona desde internet aunque esto esté desactivado.",
  noRemote: "Home Assistant no tiene una URL externa configurada, así que aún no hay nada que usar.",
} satisfies Translated<typeof en>;

/** Keys whose Spanish is intentionally the same as the English. */
export const same: string[] = [];
