import type en from "../en/labels.ts";
import type { Translated } from "../types.ts";

export default {
  sizeSmall: "Liten 40×25 mm",
  sizeMedium: "Mellan 60×35 mm",
  sizeLarge: "Stor 90×50 mm",
  styleApp: "Home Assistant-appen",
  styleWeb: "Webbadress",
  tagsError: "Kunde inte läsa Home Assistants taggar: {error}",
  printTitle: "Vitola-etiketter",
  copyFailed: "Kunde inte kopiera; markera länken och kopiera den för hand.",
  qrTitle: "QR-etiketter",
  qrText:
    "Sätt en etikett på en humidor, en hylla eller en låda. När du skannar den med en telefon öppnas den platsen i Vitola; den ändrar aldrig ditt lager. En etikett innehåller bara en länk (inget lösenord, ingen token), och för att öppna den krävs fortfarande din inloggning i Home Assistant.",
  codeOpens: "Koden öppnar",
  appText:
    "Home Assistant-appen i telefonen, hemma eller borta. Fungerar på iPhone och Android där appen är inställd (med flera servrar frågar appen vilken). En telefon utan appen kan inte öppna den.",
  address: "Adress",
  webText:
    "Öppnas i vilken webbläsare eller kameraapp som helst, men bara där adressen fungerar: en adress inom ditt hem fungerar bara hemma. Använd den externa adressen (eller appen) för etiketter du skannar borta.",
  size: "Storlek",
  whatToLabel: "Vad ska få etikett",
  none: "Inga",
  all: "Alla",
  addHumidorFirst: "Lägg till en humidor först.",
  count: { one: "{count} etikett", other: "{count} etiketter" },
  print: "Skriv ut",
  previewText:
    "Tryck på en etikett för att se den stort, spara den som bild eller kopiera länken. Utskriften använder webbläsarens utskriftsdialog; klipp längs de streckade linjerna.",
  theHumidor: "Humidorn",
  shelf: "Hylla: {shelf}",
  box: "Låda: {name}",
  cigar: "Cigarr: {name}",
  deletedWord: "borttagen",
  deleted: "(borttagen)",
  thisCodeOpens: "Den här koden öppnar:",
  saveImage: "Spara bild",
  copied: "Kopierad",
  copyLink: "Kopiera länk",
  nfcWrite: "Länken kan också skrivas till en NFC-tagg med valfri app för att skriva NFC.",
  nfcTitle: "NFC-taggar",
  noTagIntegration:
    "Home Assistants integration Taggar är inte laddad här, så NFC-taggar kan inte kopplas. Den ingår i Home Assistants standardinstallation.",
  nfcText:
    "Skriv en tagg med Home Assistant-appen (Inställningar → Taggar → Lägg till tagg → Skriv) och koppla den sedan här. När den skannas skickar Vitola ”Tagg skannad” på sin aktivitetshändelse (för automationer) och, om du låter det vara på, en avisering till telefonen som skannade den som öppnar sidan. En skanning öppnar aldrig en sida av sig själv: det avgör telefonen, se README.",
  loadingTags: "Läser in taggar…",
  noTags: "Inga taggar än.",
  notLinked: "Inte kopplad",
  notify: "Skicka en avisering som öppnar sidan till telefonen som skannar den",
} satisfies Translated<typeof en>;

/** Keys whose Swedish is intentionally the same as the English. */
export const same: string[] = [];
