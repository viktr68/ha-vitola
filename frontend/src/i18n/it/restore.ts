import type en from "../en/restore.ts";
import type { Translated } from "../types.ts";

export default {
  title: "Ripristina da uno zip di Vitola",
  restored: "Ripristino: {when}.",
  restoredFrom: "Ripristino: {when}, da un'esportazione ({exported}).",
  restoredBy: "Ripristino: {when}, da un'esportazione di Vitola {version}.",
  restoredFromBy: "Ripristino: {when}, da un'esportazione di Vitola {version} ({exported}).",
  notEmpty:
    "Il ripristino funziona solo in una Vitola vuota, così qui non viene sovrascritto nulla. Questa contiene {reasons}. In un nuovo Home Assistant resta vuota finché non aggiungi qualcosa; per ricominciare da capo, prima elimina questi dati.",
  pickText:
    "Recupera uno zip creato con Esporta: per passare a un nuovo Home Assistant o ricominciare da capo. Vedi cosa contiene prima che venga salvato qualcosa, poi entra tutto insieme, oppure niente.",
  pickZip: "Scegli lo zip",
  migrated: "Creato da una Vitola meno recente (schema {schema}); viene aggiornato durante il ripristino.",
  smokesClosed: {
    one: "{count} fumata ancora in corso quando è stato creato lo zip verrà salvata come recensione, chiusa come fa Vitola con quelle lasciate in corso.",
    other: "{count} fumate ancora in corso quando è stato creato lo zip verranno salvate come recensioni, chiuse come fa Vitola con quelle lasciate in corso.",
  },
  photosDropped: {
    one: "{count} foto non è nello zip (un'esportazione senza foto?), quindi viene tralasciata.",
    other: "{count} foto non sono nello zip (un'esportazione senza foto?), quindi vengono tralasciate.",
  },
  thumbnailsMade: {
    one: "{count} miniatura mancante verrà ricreata.",
    other: "{count} miniature mancanti verranno ricreate.",
  },
  filesIgnored: {
    one: "{count} file nello zip non appartiene a nulla e viene ignorato.",
    other: "{count} file nello zip non appartengono a nulla e vengono ignorati.",
  },
  photosAttached: {
    one: "{count} foto di uno scontrino o di una scatola, rimasta scollegata in una Vitola meno recente, verrà conservata con il suo acquisto.",
    other: "{count} foto di scontrini o scatole, rimaste scollegate in una Vitola meno recente, verranno conservate con i loro acquisti.",
  },
  linkCleared: "{link} (viene rimosso).",
  settingsLinkGone: "{link}: il collegamento resta e risulta mancante finché non ricolleghi l'etichetta NFC.",
  exported: "Esportazione: {when}.",
  exportedBy: "Esportazione: {when}, da Vitola {version}.",
  anExport: "Un'esportazione.",
  anExportBy: "Un'esportazione di Vitola {version}.",
  sticksInStock: { one: "{count} sigaro in scorta", other: "{count} sigari in scorta" },
  yourSettings: "le tue impostazioni",
  notFoundTitle: "Non trovate qui: controllale",
  notFoundText:
    "Questi sensori ed entità restano com'erano, ma in questo Home Assistant non ce n'è nessuno con quel nome. Scegli poi quelli giusti.",
  peopleTitle: "Persone dell'altro Home Assistant",
  peopleText:
    "Le recensioni e i dati di utenti che non esistono in questo Home Assistant risultano di una persona sconosciuta. Seleziona quelli che eri tu per farli diventare tuoi.",
  personWasMe: { one: "La persona {n}, con {count} elemento, ero io", other: "La persona {n}, con {count} elementi, ero io" },
  thePersonWasMe: { one: "La persona con {count} elemento ero io", other: "La persona con {count} elementi ero io" },
  noUndo: "Non viene salvato nulla finché non premi Ripristina. Non si può annullare: per tornare indietro, ricomincia con una Vitola vuota.",
  restoring: "Ripristino…",
  restore: "Ripristina",
  sending: "Invio dello zip… {pct}%",
  checking: "Controllo di tutti i dati e le foto…",
  refused: "Questo zip non può essere ripristinato. Non è stato salvato nulla.",
  pickAnother: "Scegli un altro zip",
  done: "Ripristino completato. Ora tutto il contenuto dello zip è in Vitola.",
} satisfies Translated<typeof en>;

/** Keys whose Italian is intentionally the same as the English. */
export const same: string[] = [];
