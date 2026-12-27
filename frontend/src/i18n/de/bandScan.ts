import type en from "../en/bandScan.ts";
import type { Translated } from "../types.ts";

export default {
  yourEntity: "deine AI-Task-Entität",
  uploadFailed: "Das Foto konnte nicht hochgeladen werden: {error}",
  readFailed: "Die Bauchbinde konnte nicht gelesen werden: {error}",
  noAnswer: "keine Antwort in der vorgesehenen Zeit.",
  notice:
    "„Bauchbinde scannen“ sendet dieses Foto der Bauchbinde an {entity}, den in Home Assistant eingerichteten KI-Dienst. Das kann ein Cloud-Dienst sein. Vitola selbst sendet es nirgendwo sonst hin und trägt Vorschläge ein, die du vor dem Speichern ändern kannst.",
  takeOrPick: "Foto aufnehmen oder auswählen",
  notNow: "Nicht jetzt",
  uploading: "Foto wird hochgeladen…",
  reading: "Bauchbinde wird gelesen…",
  scanBand: "Bauchbinde scannen",
  scanHint: "Trägt ein, was auf der Bauchbinde steht",
  errorKept: "Das Formular ist unverändert; das Foto bleibt als Foto der Bauchbinde erhalten.",
  alreadyIn: "Schon in deiner Sammlung:",
  closeMatch: "(ähnlich)",
  useThisCigar: "Diese Zigarre verwenden",
  orKeep: "Oder fülle unten weiter eine neue Zigarre aus.",
  fromScanHint: "Felder mit „aus Scan“ sind Vorschläge. Prüfe sie vor dem Speichern.",
  // Settings
  title: "Bauchbinden-Scan",
  showToggle: "„Bauchbinde scannen“ beim Anlegen einer neuen Zigarre zeigen",
  entity: "AI-Task-Entität",
  haDefault: "Standard von Home Assistant",
  missing: "{entity} (fehlt)",
  needsEntity:
    "Benötigt eine AI-Task-Entität, die Bilder annimmt, eingerichtet in Home Assistant über eine KI-Integration (Einstellungen → Geräte & Dienste).",
  entityMissing: "Die gewählte AI-Task-Entität ist weg oder nicht verfügbar. Wähle eine andere.",
  pickEntity:
    "Wähle, welche AI-Task-Entität Bauchbinden liest, oder lege unter Einstellungen → System → KI eine bevorzugte fest.",
  privacy:
    "Nur wenn du auf „Bauchbinde scannen“ drückst: Das Foto der Bauchbinde geht an den KI-Dienst, den du in Home Assistant eingerichtet hast (das kann ein Cloud-Dienst sein), und er schlägt Marke, Serie, Vitola-Name, Deckblatt und Land vor, die darauf gedruckt sind. Vitola selbst bringt keine KI mit und sendet das Foto nirgendwo sonst hin. Gespeichert wird erst, wenn du die Zigarre speicherst.",
} satisfies Translated<typeof en>;

export const same: string[] = [];
