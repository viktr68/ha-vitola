import type en from "../en/calibration.ts";
import type { Translated } from "../types.ts";

export default {
  title: "Kalibrierung",
  humidity: "Luftfeuchtigkeit",
  temperature: "Temperatur",
  notCorrected: "{what}: nicht korrigiert.",
  corrected: "{what}: seit {date} um {offset} korrigiert.",
  correctedAlways: "{what}: um {offset} korrigiert.",
  appCorrects:
    "Wenn die App deines Sensors ihn schon korrigiert (SwitchBot zum Beispiel), lass das hier auf 0, sonst korrigierst du doppelt.",
  bovedaBetter:
    "Ein Boveda-Pack nahe an deinem Zielwert ist eine bessere Referenz als Salz (75 %): Der Fehler eines günstigen Sensors ändert sich über seinen Messbereich.",
  calibrate: "Kalibrieren",
  which: "Was kalibriert werden soll",
  test: "Test",
  kindSalt: "Salz (75 %)",
  kindBoveda: "Boveda {percent} %",
  kindReference: "Referenz-Hygrometer",
  kindManual: "Korrekturwert eingeben",
  kindThermometer: "Referenz-Thermometer",
  kindTemperature: "Temperatur",
  howSalt:
    "Lege den Sensor für 24 Stunden in einen verschlossenen Beutel oder eine Dose mit etwas feuchtem Salz (Salz mit ein paar Tropfen Wasser, nicht aufgelöst). Drücke dann auf „Jetzt ablesen“.",
  howBoveda:
    "Lege den Sensor für 24 Stunden mit einem frischen Boveda-Pack {percent} % in einen verschlossenen Beutel. Drücke dann auf „Jetzt ablesen“.",
  howReference:
    "Lege den Sensor für 2 Stunden neben dein Referenz-Hygrometer. Gib ein, was die Referenz anzeigt, und drücke dann auf „Jetzt ablesen“.",
  howThermometer:
    "Lege den Sensor für 2 Stunden neben ein Referenz-Thermometer. Gib ein, was das Thermometer anzeigt, und drücke dann auf „Jetzt ablesen“.",
  howManual: "Gib ein, wie viel zu jedem Messwert addiert werden soll; eine negative Zahl zieht ab.",
  duringTest: "Während der Test läuft, misst der Sensor den Test, nicht den Humidor: Der Feuchtigkeitsalarm kann auslösen.",
  reference: "Referenz zeigt",
  readNow: "Jetzt ablesen",
  reading: "Wird abgelesen…",
  readHistory: {
    one: "Der Sensor zeigte {value}, sein Durchschnitt der letzten Minute.",
    other: "Der Sensor zeigte {value}, sein Durchschnitt der letzten {count} Minuten.",
  },
  readCurrent: "Der Sensor zeigt jetzt {value} (es gibt keinen Verlauf für einen Durchschnitt).",
  noReading: "Der Sensor hat gerade keinen Messwert.",
  offset: "Korrekturwert",
  offsetHelp: "Wird ab jetzt zu jedem Messwert addiert. Vorschlag: Referenz − Messwert; du kannst ihn ändern.",
  farOff:
    "Der Sensor weicht um {offset} von der Referenz ab. Ist er defekt oder noch im Testbeutel? Diesen Korrekturwert trotzdem speichern?",
  save: "Kalibrierung speichern",
  history: "Kalibrierungen",
  entry: "{date} · {kind} · {offset}",
  entryNumbers: "Referenz {reference}, gemessen {reading}",
  removeLatest: "Entfernen",
  confirmRemove: "Die Kalibrierung vom {date} entfernen? Ab dann gilt wieder die davor.",
  reminder: "An die Kalibrierung erinnern",
  reminderEvery: "Alle (Monate)",
  reminderHelp: "Trägt „Hygrometer kalibrieren“ in den Vitola-Kalender ein.",
} satisfies Translated<typeof en>;

export const same: string[] = ["test", "entry"];
