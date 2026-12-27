import type en from "../en/year.ts";
import type { Translated } from "../types.ts";

export default {
  heading: "Dein Jahr",
  shareHeading: "Dein Jahr teilen",
  statsLink: "Dein Jahr in Zigarren",
  statsLinkText: "Dein {year}: Smokes, Favoriten und Neuentdeckungen.",
  noneTitle: "Noch nichts zum Zurückblicken",
  noneText:
    "Dein Jahr zeigt die Smokes, die du in einem Kalenderjahr eingetragen hast. Dieses Jahr öffnet am 1. Dezember; frühere Jahre, sobald sie einen Smoke von dir haben.",
  noSmokes: "Du hast {year} keine Smokes eingetragen.",
  title: "Dein {year}",
  shareButton: "Als Bild teilen",
  // Tiles: the number is drawn above the word.
  tileSmokes: { one: "Smoke", other: "Smokes" },
  tileHours: { one: "Stunde geraucht", other: "Stunden geraucht" },
  tileNewBrands: { one: "neue Marke", other: "neue Marken" },
  tileNewCountries: { one: "neues Land", other: "neue Länder" },
  untimed: {
    one: "{count} Smoke hatte keine Dauer und fehlt daher in den Stunden.",
    other: "{count} Smokes hatten keine Dauer und fehlen daher in den Stunden.",
  },
  noTimes: "Keiner der Smokes dieses Jahres hat eine Dauer, daher gibt es keine Stunden zu addieren.",
  // Highlights
  highlights: "Höhepunkte",
  topScored: "Am besten bewertete Zigarre",
  mostSmoked: "Am häufigsten geraucht",
  longestRested: "Am längsten gelagert",
  favoritePlace: "Lieblingsort",
  busiestMonth: "Aktivster Monat",
  newBrands: "Neue Marken",
  newCountries: "Neue Länder",
  cigarScore: "{cigar} · {score}",
  cigarTimes: { one: "{cigar} · einmal", other: "{cigar} · {count}-mal" },
  cigarRested: "{cigar} · {rest}",
  placeSmokes: { one: "{place} · {count} Smoke", other: "{place} · {count} Smokes" },
  monthSmokes: { one: "{month} · {count} Smoke", other: "{month} · {count} Smokes" },
  perMonth: "Smokes pro Monat",
  monthReadout: "{month}: {smokes}",
  smokes: { one: "{count} Smoke", other: "{count} Smokes" },
  topFlavors: "Häufigste Aromen",
  flavorsSub: "Wie viele Smokes jedes Aroma hatten, in irgendeinem Drittel.",
  withOthers: "Gemeinsam",
  togetherText: "{smokes} gemeinsam, bei {gatherings}.",
  gatherings: { one: "{count} Runde", other: "{count} Runden" },
  togetherSmokes: { one: "{count} Smoke gemeinsam", other: "{count} Smokes gemeinsam" },
  smokedWith: "Geraucht mit",
  someone: "Jemand",
  guest: "Gast",
  // The picture
  cardKicker: "Mein Jahr in Zigarren",
  cardKickerName: "Mein Zigarrenjahr · {name}",
  previewAlt: "Dein {year} als Bild",
  alsoShowHelp: "Bei jedem Öffnen aus. Nur was du anhakst, kommt aufs Bild.",
  tickPlace: "Lieblingsort",
  tickPeople: "Mit wem du geraucht hast",
  tickName: "Dein Name",
  never: "Nie auf dem Bild: Preise, Händler, Humidore, wo Orte liegen, oder Notizen.",
} satisfies Translated<typeof en>;

export const same: string[] = ["cigarScore", "cigarRested", "monthReadout"];
