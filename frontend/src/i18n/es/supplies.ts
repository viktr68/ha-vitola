import type en from "../en/supplies.ts";
import type { Translated } from "../types.ts";

export default {
  emptyTitle: "Todavía no hay accesorios",
  emptyText:
    "Lleva la cuenta de sobres de humedad, perlas, butano y lo demás. Dale a uno un nivel de pocas existencias y Vitola te avisa cuando esté por agotarse; al cambiar los sobres de un humidor se pueden tomar de aquí.",
  add: "Agregar accesorio",
  lowCount: { one: "{count} por agotarse", other: "{count} por agotarse" },
  noneLow: "Nada está por agotarse",
  low: "por agotarse",
  less: "Uno menos: {name}",
  more: "Uno más: {name}",
  help: "Toca un accesorio para cambiarlo. Cuando se cambian los sobres de un humidor, su formulario ofrece tomarlos de aquí.",
  rh: "{rh} % HR",
  unitPack: { one: "{count} paquete", other: "{count} paquetes" },
  unitJar: { one: "{count} frasco", other: "{count} frascos" },
  unitCan: { one: "{count} lata", other: "{count} latas" },
  unitBox: { one: "{count} caja", other: "{count} cajas" },
  unitSheet: { one: "{count} lámina", other: "{count} láminas" },
  unitPiece: { one: "{count} pieza", other: "{count} piezas" },
  kind: "Tipo",
  rhLabel: "HR %",
  size: "Tamaño",
  sizePlaceholder: "60 g",
  name: "Nombre *",
  namePlaceholder: "Agua destilada",
  packName: "Boveda {rh} %",
  nameMissing: "Ponle un nombre.",
  notANumber: "Las cantidades son números enteros.",
  count: "Cuántos",
  unit: "Unidad",
  threshold: "Aviso de pocas existencias en",
  optional: "Opcional",
  thresholdHelp: "Vitola te avisa cuando queden estos o menos. Déjalo vacío para que nunca te avise.",
  note: "Nota",
  confirmDelete: "¿Eliminar {name}?",
  gone: "Este accesorio fue eliminado.",
} satisfies Translated<typeof en>;

/** Keys whose Spanish is intentionally the same as the English. */
export const same: string[] = ["sizePlaceholder", "packName"];
