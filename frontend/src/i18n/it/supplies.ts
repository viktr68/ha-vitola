import type en from "../en/supplies.ts";
import type { Translated } from "../types.ts";

export default {
  emptyTitle: "Ancora nessun accessorio",
  emptyText:
    "Tieni il conto di bustine umidificanti, perle, gas e del resto. Imposta una soglia di scorte basse e Vitola ti avvisa quando sta finendo; quando cambi le bustine di un humidor, possono essere scalate da qui.",
  add: "Aggiungi accessorio",
  lowCount: { one: "{count} in esaurimento", other: "{count} in esaurimento" },
  noneLow: "Niente in esaurimento",
  low: "in esaurimento",
  less: "Uno in meno: {name}",
  more: "Uno in più: {name}",
  help: "Tocca un accessorio per modificarlo. Quando cambi le bustine di un humidor, il suo modulo propone di prenderle da qui.",
  rh: "{rh}% UR",
  unitPack: { one: "{count} bustina", other: "{count} bustine" },
  unitJar: { one: "{count} barattolo", other: "{count} barattoli" },
  unitCan: { one: "{count} bomboletta", other: "{count} bombolette" },
  unitBox: { one: "{count} scatola", other: "{count} scatole" },
  unitSheet: { one: "{count} foglio", other: "{count} fogli" },
  unitPiece: { one: "{count} pezzo", other: "{count} pezzi" },
  kind: "Tipo",
  rhLabel: "UR %",
  size: "Dimensione",
  sizePlaceholder: "60 g",
  name: "Nome *",
  namePlaceholder: "Acqua distillata",
  packName: "Boveda {rh}%",
  nameMissing: "Dagli un nome.",
  notANumber: "Le quantità sono numeri interi.",
  count: "Quanti",
  unit: "Unità",
  threshold: "Avviso scorte basse a",
  optional: "Facoltativo",
  thresholdHelp: "Vitola ti avvisa quando ne resta questa quantità o meno. Lascia vuoto per non ricevere avvisi.",
  note: "Nota",
  confirmDelete: "Eliminare {name}?",
  gone: "Questo accessorio è stato eliminato.",
} satisfies Translated<typeof en>;

/** Keys whose Italian is intentionally the same as the English. */
export const same: string[] = ["packName"];
