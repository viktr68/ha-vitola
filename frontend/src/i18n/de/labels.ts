import type en from "../en/labels.ts";
import type { Translated } from "../types.ts";

export default {
  sizeSmall: "Klein 40×25 mm",
  sizeMedium: "Mittel 60×35 mm",
  sizeLarge: "Groß 90×50 mm",
  styleApp: "Home-Assistant-App",
  styleWeb: "Webadresse",
  tagsError: "Die Tags von Home Assistant konnten nicht gelesen werden: {error}",
  printTitle: "Vitola-Etiketten",
  copyFailed: "Kopieren ging nicht; markiere den Link und kopiere ihn von Hand.",
  qrTitle: "QR-Etiketten",
  qrText:
    "Klebe ein Etikett auf einen Humidor, eine Ebene oder eine Kiste. Scannst du es mit dem Handy, öffnet sich diese Stelle in Vitola; dein Bestand ändert sich dadurch nie. Ein Etikett enthält nur einen Link (kein Passwort, kein Token), und zum Öffnen brauchst du weiterhin deine Home-Assistant-Anmeldung.",
  codeOpens: "Der Code öffnet",
  appText:
    "Die Home-Assistant-App auf dem Handy, zu Hause oder unterwegs. Funktioniert auf iPhone und Android überall, wo die App eingerichtet ist (bei mehreren Servern fragt die App, welcher). Ein Handy ohne die App kann ihn nicht öffnen.",
  address: "Adresse",
  webText:
    "Öffnet sich in jedem Browser oder jeder Kamera-App, aber nur dort, wo diese Adresse funktioniert: eine Adresse aus deinem Heimnetz nur zu Hause. Nimm die externe URL (oder die App) für Etiketten, die du unterwegs scannst.",
  size: "Größe",
  whatToLabel: "Was etikettiert werden soll",
  none: "Keine",
  all: "Alle",
  addHumidorFirst: "Füge zuerst einen Humidor hinzu.",
  count: { one: "{count} Etikett", other: "{count} Etiketten" },
  print: "Drucken",
  previewText:
    "Tippe auf ein Etikett, um es groß zu sehen, als Bild zu speichern oder seinen Link zu kopieren. Drucken nutzt den Druckdialog des Browsers; schneide entlang der gestrichelten Linien.",
  theHumidor: "Der Humidor",
  shelf: "Ebene: {shelf}",
  box: "Kiste: {name}",
  cigar: "Zigarre: {name}",
  deletedWord: "gelöscht",
  deleted: "(gelöscht)",
  thisCodeOpens: "Dieser Code öffnet:",
  saveImage: "Bild speichern",
  copied: "Kopiert",
  copyLink: "Link kopieren",
  nfcWrite: "Der Link lässt sich auch mit jeder NFC-Schreib-App auf einen NFC-Tag schreiben.",
  nfcTitle: "NFC-Tags",
  noTagIntegration:
    "Die Tags-Integration von Home Assistant ist hier nicht geladen, daher lassen sich keine NFC-Tags verknüpfen. Sie gehört zur Standardeinrichtung von Home Assistant.",
  nfcText:
    "Beschreibe einen Tag mit der Home-Assistant-App (Einstellungen → Tags → Tag hinzufügen → Schreiben) und verknüpfe ihn dann hier. Wird er gescannt, löst Vitola „Tag gescannt“ auf seinem Aktivitäts-Ereignis aus (für Automationen) und sendet, wenn du es eingeschaltet lässt, dem scannenden Handy eine Benachrichtigung, die die Seite öffnet. Ein Scan allein öffnet nie eine Seite: Das liegt am Handy, siehe README.",
  loadingTags: "Tags werden geladen…",
  noTags: "Noch keine Tags.",
  notLinked: "Nicht verknüpft",
  notify: "Dem scannenden Handy eine Benachrichtigung senden, die die Seite öffnet",
} satisfies Translated<typeof en>;

export const same: string[] = [];
