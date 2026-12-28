import type en from "../en/humidors.ts";
import type { Translated } from "../types.ts";

export default {
  emptyTitle: "Beginne mit einem Humidor",
  emptyText:
    "Füge deinen Humidor hinzu, verknüpfe seine Sensoren für Luftfeuchtigkeit und Temperatur und trage dann die Zigarren darin ein.",
  add: "Neuer Humidor",
  summary: { one: "{sticks} Zigarren in {count} Humidor", other: "{sticks} Zigarren in {count} Humidoren" },
  printList: "Drucken",
  supplies: "Vorräte",
  suppliesLow: { one: "Vorräte ({count} knapp)", other: "Vorräte ({count} knapp)" },
  pick: "Was soll ich rauchen?",
  filterLabel: "Anzeigen",
  all: "Alle",
  ready: "Rauchreif",
  readyCount: "Rauchreif ({count})",
  sortLabel: "Sortieren",
  sortAria: "Humidore sortieren",
  reorder: "Umsortieren",
  reorderHelp: "Bringe die Humidore in die Reihenfolge, in der sie angezeigt werden sollen.",
  moveUp: "{name} nach oben",
  moveDown: "{name} nach unten",
  up: "Nach oben",
  down: "Nach unten",
  byRating: "Nach Wertung",
  unrated: {
    one: "{count} Zigarre im Bestand hat keine veröffentlichte Wertung.",
    other: "{count} Zigarren im Bestand haben keine veröffentlichte Wertung.",
  },
  readyEmpty:
    "Noch hat nichts sein Reifeziel erreicht. Lege bei einem Kauf ein Ziel fest (oder einen Standard bei der Zigarre oder in den Einstellungen), dann erscheint es hier, sobald es rauchreif ist.",
  readySince: "rauchreif seit {date}",
  goneTitle: "Diesen Humidor gibt es in Vitola nicht mehr",
  goneText: "Er wurde gelöscht, das Etikett oder der Tag führt also nirgendwohin.",
  archived: "Archivierter Humidor",
  allHumidors: "Alle Humidore",
  missingShelf:
    "{humidor} hat keine Ebene „{shelf}“ mehr; sie wurde umbenannt oder entfernt. Hier ist der ganze Humidor.",
  labels: "Etiketten",
  sticksStat: "Zigarren",
  humidityStat: "Feuchte · {min}–{max} %",
  temperatureStat: "Temperatur",
  climate: "Klima",
  noShelf: "Keine Ebene",
  box: "Kiste · {count} von {size}",
  boxes: "{boxes} Kisten · {count} von {size}",
  shelf: "Ebene",
  emptyShelf: "Leer",
  search: "Zigarre suchen",
  foldAll: "Alle einklappen",
  unfoldAll: "Alle ausklappen",
  noMatch: "Keine Zigarre im Bestand passt dazu.",
  cigars: "Zigarren",
  addHere: "Zigarren hier hinzufügen",
} satisfies Translated<typeof en>;

export const same: string[] = [];
