import type en from "../en/door.ts";
import type { Translated } from "../types.ts";

export default {
  title: "Deur",
  sensor: "Deursensor",
  leftOpenAfter: "Open blijven staan na (minuten)",
  help: "Koppel een deur- of contactsensor om naast de klimaatgeschiedenis te zien wanneer de humidor is geopend. “Deur open blijven staan” gaat aan als de deur zo lang openstaat.",
  opened: {
    one: "De deur is één keer geopend ({span}).",
    other: "De deur is {count} keer geopend ({span}).",
  },
  notOpened: "De deur is niet geopend ({span}).",
  spanSince: "de tijd sinds {date}, het begin van de geschiedenis van de deur",
  perDay: "Ongeveer {perDay} keer per dag.",
  longest: "Langst open: {duration}.",
  marked: "Elke opening staat in de grafieken aangegeven.",
  seconds: "{n} s",
  minutes: "{n} min",
  hours: "{h} u {m} min",
  noHistory: "Nog geen geschiedenis voor de deursensor {entity} in deze periode.",
  graphOpen: "deur open",
  cardOpen: "Deur open",
} satisfies Translated<typeof en>;

export const same: string[] = ["minutes"];
