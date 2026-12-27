import type en from "../en/humidors.ts";
import type { Translated } from "../types.ts";

export default {
  emptyTitle: "Begin met een humidor",
  emptyText:
    "Voeg je humidor toe, koppel de sensoren voor vochtigheid en temperatuur en voeg dan de sigaren toe die erin liggen.",
  add: "Nieuwe humidor",
  summary: { one: "{sticks} sigaren in {count} humidor", other: "{sticks} sigaren in {count} humidors" },
  printList: "Print lijst",
  supplies: "Accessoires",
  suppliesLow: { one: "Accessoires ({count} bijna op)", other: "Accessoires ({count} bijna op)" },
  pick: "Wat zal ik roken?",
  filterLabel: "Toon",
  all: "Alle",
  ready: "Rookklaar",
  readyCount: "Rookklaar ({count})",
  sortLabel: "Sorteer",
  sortAria: "Sorteer humidors",
  reorder: "Wijzig volgorde",
  reorderHelp: "Zet de humidors in de volgorde waarin je ze wilt zien.",
  moveUp: "{name} omhoog",
  moveDown: "{name} omlaag",
  up: "Omhoog",
  down: "Omlaag",
  byRating: "Op score",
  unrated: {
    one: "{count} sigaar op voorraad heeft geen gepubliceerde score.",
    other: "{count} sigaren op voorraad hebben geen gepubliceerde score.",
  },
  readyEmpty:
    "Nog geen enkele aankoop heeft het rustdoel bereikt. Stel een doel in bij een aankoop (of een standaard bij de sigaar of in de instellingen), dan verschijnt die hier zodra hij rookklaar is.",
  readySince: "rookklaar sinds {date}",
  goneTitle: "Deze humidor staat niet meer in Vitola",
  goneText: "Hij is verwijderd, dus het etiket of de tag verwijst nergens meer naar.",
  archived: "Gearchiveerde humidor",
  allHumidors: "Alle humidors",
  missingShelf: "{humidor} heeft geen plank “{shelf}” meer; die is hernoemd of verwijderd. Hier is de hele humidor.",
  labels: "Etiketten",
  sticksStat: "sigaren",
  humidityStat: "vochtigheid · {min}–{max}%",
  temperatureStat: "temperatuur",
  climate: "Klimaat",
  noShelf: "Geen plank",
  shelf: "Plank",
  emptyShelf: "Leeg",
  addHere: "Voeg hier sigaren toe",
} satisfies Translated<typeof en>;

export const same: string[] = [];
