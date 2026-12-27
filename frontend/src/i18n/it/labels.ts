import type en from "../en/labels.ts";
import type { Translated } from "../types.ts";

export default {
  sizeSmall: "Piccola 40×25 mm",
  sizeMedium: "Media 60×35 mm",
  sizeLarge: "Grande 90×50 mm",
  styleApp: "App Home Assistant",
  styleWeb: "Indirizzo web",
  tagsError: "Impossibile leggere le etichette NFC di Home Assistant: {error}",
  printTitle: "Etichette Vitola",
  copyFailed: "Impossibile copiare; seleziona il link e copialo a mano.",
  qrTitle: "Etichette QR",
  qrText:
    "Attacca un'etichetta a un humidor, a un ripiano o a una scatola. Scansionandola con un telefono si apre quel punto in Vitola; le scorte non cambiano mai. L'etichetta contiene solo un link (nessuna password, nessun token) e per aprirlo serve comunque l'accesso a Home Assistant.",
  codeOpens: "Il codice apre",
  appText:
    "L'app Home Assistant sul telefono, in casa o fuori. Funziona su iPhone e Android ovunque l'app sia configurata (con più server, l'app chiede quale). Un telefono senza l'app non può aprirlo.",
  address: "Indirizzo",
  webText:
    "Si apre in qualsiasi browser o app fotocamera, ma solo dove quell'indirizzo funziona: un indirizzo di casa, solo in casa. Per le etichette da scansionare fuori casa usa l'URL esterno (o l'app).",
  size: "Dimensione",
  whatToLabel: "Cosa etichettare",
  none: "Nessuna",
  all: "Tutte",
  addHumidorFirst: "Prima aggiungi un humidor.",
  count: { one: "{count} etichetta", other: "{count} etichette" },
  print: "Stampa",
  previewText:
    "Tocca un'etichetta per vederla in grande, salvarla come immagine o copiarne il link. Con Stampa si apre la finestra di stampa del browser; taglia lungo le linee tratteggiate.",
  theHumidor: "L'humidor",
  shelf: "Ripiano: {shelf}",
  box: "Scatola: {name}",
  cigar: "Sigaro: {name}",
  deletedWord: "eliminato",
  deleted: "(eliminato)",
  thisCodeOpens: "Questo codice apre:",
  saveImage: "Salva immagine",
  copied: "Copiato",
  copyLink: "Copia link",
  nfcWrite: "Il link si può anche scrivere su un'etichetta NFC con qualsiasi app che scriva NFC.",
  nfcTitle: "Etichette NFC",
  noTagIntegration:
    "L'integrazione di Home Assistant per le etichette NFC (tag) qui non è caricata, quindi non si possono collegare etichette NFC. Fa parte della configurazione predefinita di Home Assistant.",
  nfcText:
    "Scrivi un'etichetta NFC con l'app Home Assistant (Impostazioni → Etichette → Aggiungi etichetta → Scrivi), poi collegala qui. Quando viene scansionata, Vitola genera “Etichetta scansionata” sul suo evento Attività (per le automazioni) e, se lasci l'opzione attiva, invia al telefono che l'ha scansionata una notifica che apre la pagina. La sola scansione non apre mai una pagina: dipende dal telefono, vedi il README.",
  loadingTags: "Caricamento delle etichette NFC…",
  noTags: "Ancora nessuna etichetta NFC.",
  notLinked: "Non collegata",
  notify: "Invia al telefono che la scansiona una notifica che apre la pagina",
} satisfies Translated<typeof en>;

/** Keys whose Italian is intentionally the same as the English. */
export const same: string[] = [];
