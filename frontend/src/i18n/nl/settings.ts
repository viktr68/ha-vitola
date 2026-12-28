import type en from "../en/settings.ts";
import type { Translated } from "../types.ts";

export default {
  scale100: "100 punten",
  scale10: "10 punten",
  scale5: "5 sterren",
  importUndoConfirm: "Alles verwijderen wat deze import heeft toegevoegd?",
  importTitle: "Importeren",
  importFrom: "Uit My Humidor",
  importFromCsv: "Uit een CSV-bestand",
  importText:
    "Voegt sigaren, voorraad en beoordelingen toe uit een CSV-bestand (een spreadsheet, een andere app of de export van Vitola zelf) of een back-up van My Humidor. Wat al in Vitola staat, wordt niet overschreven.",
  importSourceCsv: "CSV-bestand",
  importSourceMyHumidor: "My Humidor",
  importCounts: "{cigars} soorten, {sticks} sigaren, {reviews} beoordelingen",
  undone: "Ongedaan gemaakt",
  undo: "Maak ongedaan",
  scoreTitle: "Score",
  scoreText: "Kies je een andere schaal, dan wordt elke score omgerekend; er gaat niets verloren.",
  lengthTitle: "Sigaarlengte",
  lengthAuto: "Zoals Home Assistant",
  lengthMm: "Millimeter",
  lengthInches: "Inch",
  lengthText:
    "Bepaalt alleen hoe de lengte van sigaren wordt getoond en ingevoerd, voor iedereen; wat is opgeslagen verandert niet. Ringmaat en temperaturen blijven zoals ze zijn.",
  restTitle: "Rust na verzending",
  restGoal: "Standaard rustdoel",
  restText:
    "Nieuwe aankopen krijgen dit rustdoel, tenzij hun sigaar een eigen doel heeft. Elke aankoop staat op vers, in rust of rookklaar, en Home Assistant krijgt een gebeurtenis “Rookklaar” als het doel is bereikt.",
  smokeByTitle: "Roken t/m",
  smokeWithin: "Standaard rookperiode, vanaf rookklaar",
  smokeByText:
    "Nieuwe aankopen krijgen deze rookperiode, tenzij hun sigaar een eigen periode heeft. Tegen het einde staat een aankoop op “Binnenkort roken”, daarna op “Rookperiode voorbij”, en Home Assistant krijgt een gebeurtenis “Rookperiode loopt af”. Je tempo en de statistiek helpen je om ze op tijd te roken.",
  weatherHomeTitle: "Weer thuis",
  weatherEntity: "Weerentiteit",
  weatherHomeText: "Voor smokes buiten bij je thuis: temperatuur, vochtigheid, wind, windstoten en het weer op dat moment.",
  weatherAwayTitle: "Weer buitenshuis",
  weatherAwayCheck: "Zoek het weer op voor smokes in de buitenlucht als je niet thuis bent",
  weatherAwayText:
    "Stuurt de coördinaten van de plek (afgerond op ongeveer 1 km) en de tijd van de smoke naar Open-Meteo (open-meteo.com), een gratis weerdienst, die de temperatuur, vochtigheid, wind en het weer voor dat uur teruggeeft. Alleen voor plekken buitenshuis met coördinaten; zolang dit uitstaat, wordt er niets verstuurd. Weergegevens van Open-Meteo.com, CC BY 4.0.",
  calendarTitle: "Agenda",
  calendarCheck: "Toon smokes in de Vitola-agenda",
  calendarText:
    "De Vitola-agenda toont altijd wanneer aankopen rookklaar zijn en wanneer de bevochtiging aan vervanging toe is. Staat dit aan, dan toont hij ook elke smoke uit het rookdagboek, met de score. Iedereen die de agenda kan zien, ziet ze.",
  labelsTitle: "Etiketten en tags",
  suppliesTitle: "Accessoires",
  suppliesText: "Vochtzakjes, vochtparels, aanstekergas en de rest, geteld, met een waarschuwing als iets bijna op is.",
  open: "Open",
  labelsText: "Print QR-etiketten voor humidors, planken en kisten, en koppel de NFC-tags van Home Assistant eraan.",
  placesTitle: "Plekken",
  addPlace: "Voeg plek toe",
  placeSensors: { one: "{count} sensor", other: "{count} sensoren" },
  placeHome: "thuis",
  placeAway: "buitenshuis",
  exportTitle: "Exporteren",
  exportText: "Alles als één zip (om te bewaren of naar een andere Home Assistant te verhuizen), of als spreadsheets.",
  exportZip: "Alles met foto's",
  exportNoPhotos: "Zonder foto's",
  exportStock: "Voorraad (CSV)",
  exportJournal: "Rookdagboek (CSV)",
  printList: "Print lijst",
  flavorsTitle: "Jouw smaken",
  flavorsText: "Staan op het smaakwiel onder “Van jou”.",
  removeFlavor: "Verwijder {tag}",
  flavorPlaceholder: "bijv. stal",
} satisfies Translated<typeof en>;

export const same: string[] = ["importSourceMyHumidor", "scoreTitle", "open"];
