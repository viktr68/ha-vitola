import type en from "../en/door.ts";
import type { Translated } from "../types.ts";

export default {
  title: "Dörr",
  sensor: "Dörrsensor",
  leftOpenAfter: "Lämnad öppen efter (minuter)",
  help: "Koppla en dörr- eller kontaktsensor för att se när humidorn öppnades, bredvid klimathistoriken. ”Dörr lämnad öppen” slås på när dörren står öppen så här länge.",
  opened: {
    one: "Dörren öppnades en gång under {span}.",
    other: "Dörren öppnades {count} gånger under {span}.",
  },
  notOpened: "Dörren öppnades inte under {span}.",
  spanSince: "tiden sedan {date}, då dörrens historik börjar",
  perDay: "Ungefär {perDay} gånger om dagen.",
  longest: "Längst öppen: {duration}.",
  marked: "Varje öppning är markerad i graferna.",
  seconds: "{n} s",
  minutes: "{n} min",
  hours: "{h} tim {m} min",
  noHistory: "Ingen historik för dörrsensorn {entity} under den här perioden ännu.",
  graphOpen: "dörren öppen",
  cardOpen: "Dörr öppen",
} satisfies Translated<typeof en>;

/** Keys whose Swedish is intentionally the same as the English. */
export const same: string[] = ["seconds", "minutes"];
