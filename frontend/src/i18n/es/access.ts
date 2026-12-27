import type en from "../en/access.ts";
import type { Translated } from "../types.ts";

export default {
  note: "Puedes mirar todo y registrar tus propias fumadas. Un administrador te dejó en solo lectura para lo demás.",
  form: "Un administrador te dejó en solo lectura, así que esto no se puede cambiar aquí. Aún puedes registrar tus propias fumadas.",
  settingsTitle: "Quién puede editar",
  settingsText:
    "Todos pueden editar de forma predeterminada. Un usuario de solo lectura ve todo y registra sus propias fumadas (el puro que fuma igual sale de las existencias), pero no puede cambiar humidores, puros, compras, la lista de deseos ni la configuración.",
  readOnly: "Solo lectura",
  admin: "Administrador · siempre puede editar",
  readOnlyAria: "{name} es de solo lectura",
} satisfies Translated<typeof en>;

/** Keys whose Spanish is intentionally the same as the English. */
export const same: string[] = [];
