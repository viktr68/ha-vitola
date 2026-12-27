import type en from "../en/restore.ts";
import type { Translated } from "../types.ts";

export default {
  title: "Aus einer Vitola-Zip-Datei wiederherstellen",
  restored: "Wiederhergestellt {when}.",
  restoredFrom: "Wiederhergestellt {when} aus einem Export ({exported}).",
  restoredBy: "Wiederhergestellt {when} mit Vitola {version}.",
  restoredFromBy: "Wiederhergestellt {when} aus einem Export ({exported}), erstellt mit Vitola {version}.",
  notEmpty:
    "Wiederherstellen geht nur in ein leeres Vitola, damit hier nichts überschrieben wird. Dieses enthält bereits: {reasons}. Auf einem neuen Home Assistant ist es leer, bis du etwas hinzufügst; um neu anzufangen, lösche diese zuerst.",
  pickText:
    "Hole eine Zip-Datei aus dem Export zurück: beim Umzug auf ein neues Home Assistant oder für einen Neuanfang. Du siehst, was drin ist, bevor etwas gespeichert wird, und dann kommt alles auf einmal hinein oder nichts.",
  pickZip: "Zip-Datei auswählen",
  migrated: "Von einem älteren Vitola erstellt (Schema {schema}); sie wird beim Einlesen auf den aktuellen Stand gebracht.",
  smokesClosed: {
    one: "{count} Smoke, der beim Erstellen der Zip-Datei noch lief, wird als Bewertung gespeichert und so beendet, wie Vitola einen weiterlaufenden beendet.",
    other: "{count} Smokes, die beim Erstellen der Zip-Datei noch liefen, werden als Bewertungen gespeichert und so beendet, wie Vitola einen weiterlaufenden beendet.",
  },
  photosDropped: {
    one: "{count} Foto ist nicht in der Zip-Datei (ein Export ohne Fotos?) und wird daher ausgelassen.",
    other: "{count} Fotos sind nicht in der Zip-Datei (ein Export ohne Fotos?) und werden daher ausgelassen.",
  },
  thumbnailsMade: {
    one: "{count} fehlendes Vorschaubild wird neu erstellt.",
    other: "{count} fehlende Vorschaubilder werden neu erstellt.",
  },
  filesIgnored: {
    one: "{count} Datei in der Zip-Datei gehört zu nichts und wird übersprungen.",
    other: "{count} Dateien in der Zip-Datei gehören zu nichts und werden übersprungen.",
  },
  photosAttached: {
    one: "{count} Beleg- oder Kistenfoto, das ein älteres Vitola lose gelassen hat, bleibt bei seinem Kauf.",
    other: "{count} Beleg- oder Kistenfotos, die ein älteres Vitola lose gelassen hat, bleiben bei ihren Käufen.",
  },
  linkCleared: "{link} wird geleert.",
  settingsLinkGone: "{link}: Die Verknüpfung bleibt und wird als fehlend angezeigt, bis du den Tag wieder verknüpfst.",
  exported: "Exportiert {when}.",
  exportedBy: "Exportiert {when} mit Vitola {version}.",
  anExport: "Ein Export.",
  anExportBy: "Ein Export von Vitola {version}.",
  sticksInStock: { one: "{count} Zigarre im Bestand", other: "{count} Zigarren im Bestand" },
  yourSettings: "deine Einstellungen",
  notFoundTitle: "Hier nicht gefunden, bitte prüfen",
  notFoundText:
    "Diese Sensoren und Entitäten bleiben, wie sie waren, aber dieses Home Assistant hat keine mit diesem Namen. Wähle danach die richtigen aus.",
  peopleTitle: "Personen vom anderen Home Assistant",
  peopleText:
    "Bewertungen und Einträge von Benutzern, die es auf diesem Home Assistant nicht gibt, erscheinen als von einer unbekannten Person. Hake die an, die du warst, um sie zu deinen zu machen.",
  personWasMe: { one: "Person {n} mit {count} Eintrag war ich", other: "Person {n} mit {count} Einträgen war ich" },
  thePersonWasMe: { one: "Die Person mit {count} Eintrag war ich", other: "Die Person mit {count} Einträgen war ich" },
  noUndo:
    "Nichts wird gespeichert, bis du auf Wiederherstellen drückst. Rückgängig machen geht nicht: Um zurückzugehen, fang mit einem leeren Vitola neu an.",
  restoring: "Wird wiederhergestellt…",
  restore: "Wiederherstellen",
  sending: "Zip-Datei wird gesendet… {pct} %",
  checking: "Jeder Eintrag und jedes Foto wird geprüft…",
  refused: "Diese Zip-Datei kann nicht wiederhergestellt werden. Nichts wurde gespeichert.",
  pickAnother: "Andere Zip-Datei auswählen",
  done: "Wiederhergestellt. Alles aus der Zip-Datei ist jetzt in Vitola.",
} satisfies Translated<typeof en>;

export const same: string[] = [];
