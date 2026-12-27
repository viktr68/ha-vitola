import type en from "../en/bandScan.ts";
import type { Translated } from "../types.ts";

export default {
  yourEntity: "la tua entità AI Task",
  uploadFailed: "Impossibile caricare la foto: {error}",
  readFailed: "Impossibile leggere l'anilla: {error}",
  noAnswer: "nessuna risposta in tempo.",
  notice:
    "Scansiona anilla invia questa foto dell'anilla a {entity}, il servizio di IA configurato in Home Assistant, che può essere un servizio cloud. Vitola non la invia a nessun altro e compila il modulo con suggerimenti che puoi correggere prima di salvare.",
  takeOrPick: "Scatta o scegli una foto",
  notNow: "Non ora",
  uploading: "Caricamento della foto…",
  reading: "Lettura dell'anilla…",
  scanBand: "Scansiona anilla",
  scanHint: "Compila i campi con ciò che si legge sull'anilla",
  errorKept: "Il modulo è rimasto com'era; la foto resta come foto dell'anilla.",
  alreadyIn: "Già nella tua collezione:",
  closeMatch: "(molto simile)",
  useThisCigar: "Usa questo sigaro",
  orKeep: "Oppure continua qui sotto con un nuovo sigaro.",
  fromScanHint: "I campi con la dicitura “da scansione” sono suggerimenti. Controllali prima di salvare.",
  title: "Scansione dell'anilla",
  showToggle: "Mostra Scansiona anilla quando si aggiunge un nuovo sigaro",
  entity: "Entità AI Task",
  haDefault: "Predefinita di Home Assistant",
  missing: "{entity} (mancante)",
  needsEntity:
    "Serve un'entità AI Task che accetti immagini, configurata in Home Assistant da un'integrazione di IA (Impostazioni → Dispositivi e servizi).",
  entityMissing: "L'entità AI Task scelta non esiste più o non è disponibile. Scegline un'altra.",
  pickEntity: "Scegli quale entità AI Task legge le anille, oppure impostane una preferita in Impostazioni → Sistema → IA.",
  privacy:
    "Solo quando premi Scansiona anilla: la foto dell'anilla va al servizio di IA che hai configurato in Home Assistant, che può essere un servizio cloud e che suggerisce marca, linea, nome della vitola, fascia e paese stampati sull'anilla. Vitola non include alcuna IA e non invia la foto a nessun altro. Nulla viene salvato finché non salvi il sigaro.",
} satisfies Translated<typeof en>;

/** Keys whose Italian is intentionally the same as the English. */
export const same: string[] = [];
