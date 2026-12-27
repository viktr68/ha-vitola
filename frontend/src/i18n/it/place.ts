import type en from "../en/place.ts";
import type { Translated } from "../types.ts";

export default {
  name: "Nome *",
  namePlaceholder: "Terrazza",
  atHome: "In casa",
  sensors: "Sensori",
  sensorsText: "Letti all'orario di ogni fumata in questo luogo.",
  sensorsIndoor: "Al chiuso si usano solo questi.",
  sensorsOutdoor: "All'aperto hanno la precedenza sull'entità meteo impostata in Vitola.",
  location: "Posizione",
  locationText:
    "Facoltativa. Se “Meteo fuori casa” è attivo nelle impostazioni di Vitola, le fumate all'aperto in questo luogo ricevono il meteo da Open-Meteo per queste coordinate. In un'app di mappe, tieni premuto sul punto per copiarle.",
  latitude: "Latitudine",
  longitude: "Longitudine",
  notes: "Note",
  usedBy: { one: "{count} recensione di fumate in questo luogo", other: "{count} recensioni di fumate in questo luogo" },
  add: "Aggiungi luogo",
  needName: "Dagli un nome.",
  deleteConfirm: "Eliminare {name}?",
} satisfies Translated<typeof en>;

/** Keys whose Italian is intentionally the same as the English. */
export const same: string[] = [];
