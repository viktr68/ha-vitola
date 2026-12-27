import type en from "../en/labels.ts";
import type { Translated } from "../types.ts";

export default {
  sizeSmall: "Klein 40×25 mm",
  sizeMedium: "Middel 60×35 mm",
  sizeLarge: "Groot 90×50 mm",
  styleApp: "Home Assistant-app",
  styleWeb: "Webadres",
  tagsError: "Kon de tags van Home Assistant niet lezen: {error}",
  printTitle: "Vitola-etiketten",
  copyFailed: "Kopiëren lukte niet; selecteer de link en kopieer hem met de hand.",
  qrTitle: "QR-etiketten",
  qrText:
    "Plak een etiket op een humidor, een plank of een kist. Scan je het met een telefoon, dan opent die plek in Vitola; je voorraad verandert er nooit door. Op een etiket staat alleen een link (geen wachtwoord, geen token), en om die te openen moet je nog steeds bij Home Assistant zijn ingelogd.",
  codeOpens: "De code opent",
  appText:
    "De Home Assistant-app op de telefoon, thuis of onderweg. Werkt op iPhone en Android, overal waar de app is ingesteld (bij meerdere servers vraagt de app welke). Een telefoon zonder de app kan hem niet openen.",
  address: "Adres",
  webText:
    "Opent in elke browser of camera-app, maar alleen waar dat adres werkt: een adres binnen je thuisnetwerk alleen thuis. Gebruik de externe URL (of de app) voor etiketten die je buitenshuis scant.",
  size: "Formaat",
  whatToLabel: "Waarvoor je etiketten wilt",
  none: "Geen",
  all: "Alle",
  addHumidorFirst: "Voeg eerst een humidor toe.",
  count: { one: "{count} etiket", other: "{count} etiketten" },
  print: "Print",
  previewText:
    "Tik op een etiket om het groot te zien, als afbeelding te bewaren of de link te kopiëren. “Print” gebruikt het printvenster van de browser; knip langs de stippellijnen.",
  theHumidor: "De humidor",
  shelf: "Plank: {shelf}",
  box: "Kist: {name}",
  cigar: "Sigaar: {name}",
  deletedWord: "verwijderd",
  deleted: "(verwijderd)",
  thisCodeOpens: "Deze code opent:",
  saveImage: "Bewaar afbeelding",
  copied: "Gekopieerd",
  copyLink: "Kopieer link",
  nfcWrite: "Je kunt de link ook met elke NFC-schrijfapp op een NFC-tag zetten.",
  nfcTitle: "NFC-tags",
  noTagIntegration:
    "De integratie Tags van Home Assistant is hier niet geladen, dus NFC-tags kunnen niet worden gekoppeld. Die integratie hoort bij de standaardinstallatie van Home Assistant.",
  nfcText:
    "Beschrijf een tag met de Home Assistant-app (Instellingen → Tags → Voeg tag toe → Schrijven) en koppel hem daarna hier. Wordt hij gescand, dan geeft Vitola “Tag gescand” door via de gebeurtenis Activiteit (voor automatiseringen) en stuurt het, als je dat aan laat staan, de telefoon die hem scande een melding die de pagina opent. Een scan alleen opent nooit een pagina: dat ligt aan de telefoon, zie de README.",
  loadingTags: "Tags laden…",
  noTags: "Nog geen tags.",
  notLinked: "Niet gekoppeld",
  notify: "Stuur de telefoon die hem scant een melding die de pagina opent",
} satisfies Translated<typeof en>;

export const same: string[] = ["print"];
