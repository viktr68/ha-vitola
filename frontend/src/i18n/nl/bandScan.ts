import type en from "../en/bandScan.ts";
import type { Translated } from "../types.ts";

export default {
  yourEntity: "je AI-taakentiteit",
  uploadFailed: "Kon de foto niet uploaden: {error}",
  readFailed: "Kon het bandje niet lezen: {error}",
  noAnswer: "geen antwoord binnen de tijd.",
  notice:
    "“Scan bandje” stuurt deze foto van het bandje naar {entity}, de AI-dienst die in Home Assistant is ingesteld. Dat kan een clouddienst zijn. Vitola zelf stuurt de foto nergens anders heen en vult suggesties in die je kunt aanpassen voordat je bewaart.",
  takeOrPick: "Maak of kies een foto",
  notNow: "Niet nu",
  uploading: "Foto uploaden…",
  reading: "Bandje lezen…",
  scanBand: "Scan bandje",
  scanHint: "Vult in wat er op het bandje staat",
  errorKept: "Het formulier is niet veranderd; de foto blijft bewaard als foto van het bandje.",
  alreadyIn: "Al in je collectie:",
  closeMatch: "(lijkt erop)",
  useThisCigar: "Gebruik deze sigaar",
  orKeep: "Of vul hieronder verder een nieuwe sigaar in.",
  fromScanHint: "Velden met “uit scan” zijn suggesties. Controleer ze voordat je bewaart.",
  // Settings
  title: "Bandjes scannen",
  showToggle: "Toon “Scan bandje” bij het toevoegen van een nieuwe sigaar",
  entity: "AI-taakentiteit",
  haDefault: "Standaard van Home Assistant",
  missing: "{entity} (ontbreekt)",
  needsEntity:
    "Hiervoor is een AI-taakentiteit nodig die afbeeldingen accepteert, in Home Assistant ingesteld via een AI-integratie (Instellingen → Apparaten en diensten).",
  entityMissing: "De gekozen AI-taakentiteit is weg of niet beschikbaar. Kies een andere.",
  pickEntity: "Kies welke AI-taakentiteit bandjes leest, of stel een voorkeur in bij Instellingen → Systeem → AI.",
  privacy:
    "Alleen als je op “Scan bandje” drukt: de foto van het bandje gaat naar de AI-dienst die je in Home Assistant hebt ingesteld (dat kan een clouddienst zijn), en die stelt het merk, de serie, de vitolanaam, het dekblad en het land voor die erop staan. Vitola zelf bevat geen AI en stuurt de foto nergens anders heen. Er wordt niets bewaard tot je de sigaar bewaart.",
} satisfies Translated<typeof en>;

export const same: string[] = [];
