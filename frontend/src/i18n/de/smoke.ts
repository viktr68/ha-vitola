import type en from "../en/smoke.ts";
import type { Translated } from "../types.ts";

export default {
  elapsedMin: "{minutes} min",
  elapsedHours: "{hours} h {minutes} min",
  confirmCancel: "Diesen Smoke abbrechen? Nichts wird im Rauchtagebuch gespeichert.",
  confirmCancelStock:
    "Diesen Smoke abbrechen? Nichts wird im Rauchtagebuch gespeichert. Die Zigarre kommt zurück in den Humidor.",
  overTitle: "Dieser Smoke ist vorbei",
  overText: "Er wurde beendet oder abgebrochen, vielleicht auf einem anderen Gerät.",
  toJournal: "Zum Rauchtagebuch",
  clockLabel: "Zeit seit dem Anzünden",
  since: "seit {time}",
  lit: "Angezündet {time}",
  change: "Ändern",
  finish: "Beenden",
  notesAsYouGo: "Notizen nebenbei",
  photos: "Fotos",
  footnote:
    "„Beenden“ speichert ihn sofort im Rauchtagebuch und öffnet die Bewertung für den Rest. Läuft er weiter, wird er nach {hours} Stunden beendet.",
  cancelSmoke: "Smoke abbrechen",
  litAt: "Angezündet um",
  place: "Ort",
} satisfies Translated<typeof en>;

export const same: string[] = ["elapsedMin", "elapsedHours"];
