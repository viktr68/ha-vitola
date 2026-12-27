import type en from "../en/humidors.ts";
import type { Translated } from "../types.ts";

export default {
  emptyTitle: "Inizia da un humidor",
  emptyText: "Aggiungi il tuo humidor, collega i suoi sensori di umidità e temperatura, poi aggiungi i sigari che contiene.",
  add: "Aggiungi humidor",
  summary: { one: "{sticks} sigari in {count} humidor", other: "{sticks} sigari in {count} humidor" },
  printList: "Stampa",
  supplies: "Accessori",
  suppliesLow: { one: "Accessori ({count} in esaurimento)", other: "Accessori ({count} in esaurimento)" },
  pick: "Cosa fumo?",
  filterLabel: "Mostra",
  all: "Tutti",
  ready: "Pronti da fumare",
  readyCount: "Pronti da fumare ({count})",
  sortLabel: "Ordina",
  sortAria: "Ordina gli humidor",
  reorder: "Riordina",
  reorderHelp: "Sposta gli humidor nell'ordine in cui vuoi vederli.",
  moveUp: "Sposta su {name}",
  moveDown: "Sposta giù {name}",
  up: "Su",
  down: "Giù",
  byRating: "Per valutazione",
  unrated: { one: "{count} sigaro in scorta non ha una valutazione pubblicata.", other: "{count} sigari in scorta non hanno una valutazione pubblicata." },
  readyEmpty:
    "Nessun sigaro ha ancora raggiunto il suo obiettivo di riposo. Impostane uno su un acquisto (o uno predefinito sul sigaro o nelle impostazioni) per vederlo qui quando è pronto.",
  readySince: "pronto: {date}",
  goneTitle: "Questo humidor non è più in Vitola",
  goneText: "È stato eliminato, quindi l'etichetta non porta più da nessuna parte.",
  archived: "Humidor archiviato",
  allHumidors: "Tutti gli humidor",
  missingShelf:
    "{humidor} non ha più un ripiano chiamato “{shelf}”: è stato rinominato o rimosso. Ecco l'humidor completo.",
  labels: "Etichette",
  sticksStat: "sigari",
  humidityStat: "umidità · {min}–{max}%",
  temperatureStat: "temperatura",
  climate: "Clima",
  noShelf: "Senza ripiano",
  shelf: "Ripiano",
  emptyShelf: "Vuoto",
  addHere: "Aggiungi sigari qui",
} satisfies Translated<typeof en>;

/** Keys whose Italian is intentionally the same as the English. */
export const same: string[] = [];
