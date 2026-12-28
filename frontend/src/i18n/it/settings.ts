import type en from "../en/settings.ts";
import type { Translated } from "../types.ts";

export default {
  scale100: "100 punti",
  scale10: "10 punti",
  scale5: "5 stelle",
  importUndoConfirm: "Rimuovere tutto ciò che questa importazione ha aggiunto?",
  importTitle: "Importa",
  importFrom: "Da My Humidor",
  importFromCsv: "Da un file CSV",
  importText:
    "Aggiunge sigari, scorte e recensioni da un file CSV (un foglio di calcolo, un'altra app o l'esportazione di Vitola) o da un backup di My Humidor. Ciò che è già in Vitola non viene sovrascritto.",
  importSourceCsv: "File CSV",
  importSourceMyHumidor: "My Humidor",
  importCounts: "Sigari diversi: {cigars}, sigari: {sticks}, recensioni: {reviews}",
  undone: "Annullata",
  undo: "Annulla",
  scoreTitle: "Punteggio",
  scoreText: "Cambiando la scala vengono convertiti tutti i punteggi; non si perde nulla.",
  lengthTitle: "Lunghezza dei sigari",
  lengthAuto: "Come Home Assistant",
  lengthMm: "Millimetri",
  lengthInches: "Pollici",
  lengthText:
    "Cambia solo come viene mostrata e inserita la lunghezza dei sigari, per tutti; i dati salvati non cambiano. Il cepo e le temperature restano come sono.",
  restTitle: "Riposo dopo la spedizione",
  restGoal: "Obiettivo di riposo predefinito",
  restText:
    "I nuovi acquisti ricevono questo obiettivo di riposo, a meno che il sigaro non ne abbia uno suo. Ogni acquisto risulta fresco, a riposo o pronto, e quando l'obiettivo è raggiunto Home Assistant riceve un evento “Pronto da fumare”.",
  smokeByTitle: "Fumare entro",
  smokeWithin: "Periodo ideale predefinito, una volta pronto",
  smokeByText:
    "I nuovi acquisti ricevono questo periodo, a meno che il sigaro non ne abbia uno suo. Verso la fine un acquisto risulta “Da fumare presto”, poi “Periodo superato”, e Home Assistant riceve un evento “Da fumare presto”. Il ritmo e le statistiche ti aiutano a fumarli in tempo.",
  weatherHomeTitle: "Meteo a casa",
  weatherEntity: "Entità meteo",
  weatherHomeText: "Usata per le fumate all'aperto a casa: temperatura, umidità, vento, raffiche e meteo del momento.",
  weatherAwayTitle: "Meteo fuori casa",
  weatherAwayCheck: "Cerca il meteo per le fumate all'aperto fuori casa",
  weatherAwayText:
    "Invia le coordinate del luogo (arrotondate a circa 1 km) e l'ora della fumata a Open-Meteo (open-meteo.com), un servizio meteo gratuito, che restituisce temperatura, umidità, vento e meteo di quell'ora. Solo per i luoghi fuori casa con coordinate; se l'opzione è disattivata non viene inviato nulla. Dati meteo di Open-Meteo.com, CC BY 4.0.",
  calendarTitle: "Calendario",
  calendarCheck: "Mostra le fumate nel calendario di Vitola",
  calendarText:
    "Il calendario di Vitola mostra sempre quando gli acquisti sono pronti da fumare e quando va cambiata l'umidificazione. Con questa opzione mostra anche ogni fumata del diario, con il punteggio. Le vede chiunque possa vedere il calendario.",
  labelsTitle: "Etichette QR e NFC",
  suppliesTitle: "Accessori",
  suppliesText: "Bustine umidificanti, perle, gas e il resto, con le quantità e un avviso quando qualcosa sta finendo.",
  open: "Apri",
  labelsText: "Stampa etichette QR per humidor, ripiani e scatole, e collega le etichette NFC di Home Assistant.",
  placesTitle: "Luoghi",
  addPlace: "Aggiungi luogo",
  placeSensors: { one: "{count} sensore", other: "{count} sensori" },
  placeHome: "casa",
  placeAway: "fuori casa",
  exportTitle: "Esporta",
  exportText: "Tutto in un unico zip (da conservare o spostare in un altro Home Assistant), oppure come fogli di calcolo.",
  exportZip: "Tutto con foto",
  exportNoPhotos: "Senza foto",
  exportStock: "Scorte (CSV)",
  exportJournal: "Diario (CSV)",
  printList: "Stampa elenco",
  flavorsTitle: "I tuoi aromi",
  flavorsText: "Aggiunti alla ruota degli aromi sotto “I tuoi”.",
  removeFlavor: "Rimuovi {tag}",
  flavorPlaceholder: "es. stalla",
} satisfies Translated<typeof en>;

/** Keys whose Italian is intentionally the same as the English. */
export const same: string[] = ["importSourceMyHumidor"];
