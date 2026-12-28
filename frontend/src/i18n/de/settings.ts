import type en from "../en/settings.ts";
import type { Translated } from "../types.ts";

export default {
  scale100: "100 Punkte",
  scale10: "10 Punkte",
  scale5: "5 Sterne",
  importUndoConfirm: "Alles entfernen, was dieser Import hinzugefügt hat?",
  importTitle: "Import",
  importFrom: "Aus My Humidor",
  importFromCsv: "Aus einer CSV-Datei",
  importText:
    "Fügt Zigarren, Bestand und Bewertungen aus einer CSV-Datei (einer Tabelle, einer anderen App oder Vitolas eigenem Export) oder einem My-Humidor-Backup hinzu. Nichts, was schon in Vitola ist, wird überschrieben.",
  importSourceCsv: "CSV-Datei",
  importSourceMyHumidor: "My Humidor",
  importCounts: "{cigars} Sorten, {sticks} Zigarren, {reviews} Bewertungen",
  undone: "Rückgängig gemacht",
  undo: "Rückgängig",
  scoreTitle: "Wertung",
  scoreText: "Ein Wechsel der Skala rechnet jede Wertung um; nichts geht verloren.",
  lengthTitle: "Zigarrenlänge",
  lengthAuto: "Wie Home Assistant",
  lengthMm: "Millimeter",
  lengthInches: "Zoll",
  lengthText:
    "Betrifft nur, wie Zigarrenlängen angezeigt und eingegeben werden, für alle; gespeicherte Werte ändern sich nicht. Ringmaß und Temperaturen bleiben, wie sie sind.",
  restTitle: "Lagerung nach dem Versand",
  restGoal: "Standard-Reifeziel",
  restText:
    "Neue Käufe bekommen dieses Reifeziel, sofern ihre Zigarre kein eigenes hat. Jeder Kauf zeigt frisch, reift oder rauchreif, und Home Assistant bekommt ein Ereignis „Rauchreif“, wenn das Ziel erreicht ist.",
  smokeByTitle: "Rauchen bis",
  smokeWithin: "Standardzeit zum Rauchen, ab Rauchreife",
  smokeByText:
    "Neue Käufe bekommen dieses Fenster, sofern ihre Zigarre kein eigenes hat. Gegen Ende zeigt ein Kauf „bald rauchen“, dann „Fenster vorbei“, und Home Assistant bekommt ein Ereignis „Rauchfenster schließt sich“. Tempo und Statistik helfen dir, sie rechtzeitig zu rauchen.",
  weatherHomeTitle: "Wetter zu Hause",
  weatherEntity: "Wetter-Entität",
  weatherHomeText: "Für Smokes draußen zu Hause: Temperatur, Luftfeuchtigkeit, Wind, Böen und das Wetter zu der Zeit.",
  weatherAwayTitle: "Wetter unterwegs",
  weatherAwayCheck: "Das Wetter für Smokes draußen unterwegs nachschlagen",
  weatherAwayText:
    "Sendet die Koordinaten des Orts (auf etwa 1 km gerundet) und die Zeit des Smokes an Open-Meteo (open-meteo.com), einen kostenlosen Wetterdienst, der Temperatur, Luftfeuchtigkeit, Wind und Wetter für diese Stunde zurückgibt. Nur für Orte unterwegs mit Koordinaten; solange das aus ist, wird nichts gesendet. Wetterdaten von Open-Meteo.com, CC BY 4.0.",
  calendarTitle: "Kalender",
  calendarCheck: "Smokes im Vitola-Kalender zeigen",
  calendarText:
    "Der Vitola-Kalender zeigt immer, wann Käufe rauchreif sind und wann die Befeuchtung fällig ist. Ist das an, zeigt er auch jeden Smoke aus dem Rauchtagebuch, mit Wertung. Wer den Kalender sehen kann, sieht sie.",
  labelsTitle: "Etiketten und Tags",
  suppliesTitle: "Vorräte",
  suppliesText: "Befeuchterpacks, Perlen, Feuerzeuggas und der Rest, gezählt, mit einer Warnung, wenn etwas knapp wird.",
  open: "Öffnen",
  labelsText: "Drucke QR-Etiketten für Humidore, Ebenen und Kisten und verknüpfe die NFC-Tags von Home Assistant damit.",
  placesTitle: "Orte",
  addPlace: "Ort hinzufügen",
  placeSensors: { one: "{count} Sensor", other: "{count} Sensoren" },
  placeHome: "zu Hause",
  placeAway: "unterwegs",
  exportTitle: "Export",
  exportText:
    "Alles als eine Zip-Datei (zum Aufbewahren oder für den Umzug auf ein anderes Home Assistant) oder als Tabellen.",
  exportZip: "Alles mit Fotos",
  exportNoPhotos: "Ohne Fotos",
  exportStock: "Bestand (CSV)",
  exportJournal: "Rauchtagebuch (CSV)",
  printList: "Liste drucken",
  flavorsTitle: "Deine Aromen",
  flavorsText: "Werden dem Aromarad unter „Eigene“ hinzugefügt.",
  removeFlavor: "{tag} entfernen",
  flavorPlaceholder: "z. B. Stall",
} satisfies Translated<typeof en>;

export const same: string[] = ["importTitle", "exportTitle", "importSourceMyHumidor"];
