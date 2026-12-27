import type en from "../en/nav.ts";
import type { Translated } from "../types.ts";

export default {
  humidors: "Humidores",
  journal: "Diario",
  wishlist: "Deseos",
  stats: "Estadísticas",
  settings: "Configuración",
} satisfies Translated<typeof en>;

/** Keys whose Spanish is intentionally the same as the English. */
export const same: string[] = [];
