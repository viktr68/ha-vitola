import type en from "../en/year.ts";
import type { Translated } from "../types.ts";

export default {
  heading: "Jouw jaar",
  shareHeading: "Deel jouw jaar",
  statsLink: "Jouw jaar in sigaren",
  statsLinkText: "Jouw {year}: smokes, favorieten en nieuwe ontdekkingen.",
  noneTitle: "Nog niets om op terug te kijken",
  noneText:
    "Jouw jaar toont de smokes die je in een kalenderjaar hebt genoteerd. Dit jaar opent op 1 december; eerdere jaren zodra er een smoke van jou in staat.",
  noSmokes: "Je hebt in {year} geen smokes genoteerd.",
  title: "Jouw {year}",
  shareButton: "Deel als afbeelding",
  // Tiles: the number is drawn above the word.
  tileSmokes: { one: "smoke", other: "smokes" },
  tileHours: { one: "uur gerookt", other: "uur gerookt" },
  tileNewBrands: { one: "nieuw merk", other: "nieuwe merken" },
  tileNewCountries: { one: "nieuw land", other: "nieuwe landen" },
  untimed: {
    one: "Van {count} smoke is geen duur bekend, dus die telt niet mee in de uren.",
    other: "Van {count} smokes is geen duur bekend, dus die tellen niet mee in de uren.",
  },
  noTimes: "Van geen enkele smoke dit jaar is een duur bekend, dus er zijn geen uren om op te tellen.",
  // Highlights
  highlights: "Hoogtepunten",
  topScored: "Sigaar met de hoogste score",
  mostSmoked: "Meest gerookt",
  longestRested: "Langste rust",
  favoritePlace: "Favoriete plek",
  busiestMonth: "Drukste maand",
  newBrands: "Nieuwe merken",
  newCountries: "Nieuwe landen",
  cigarScore: "{cigar} · {score}",
  cigarTimes: { one: "{cigar} · één keer", other: "{cigar} · {count} keer" },
  cigarRested: "{cigar} · {rest}",
  placeSmokes: { one: "{place} · {count} smoke", other: "{place} · {count} smokes" },
  monthSmokes: { one: "{month} · {count} smoke", other: "{month} · {count} smokes" },
  perMonth: "Smokes per maand",
  monthReadout: "{month}: {smokes}",
  smokes: { one: "{count} smoke", other: "{count} smokes" },
  topFlavors: "Topsmaken",
  flavorsSub: "In hoeveel smokes elke smaak voorkwam, in welk derde dan ook.",
  withOthers: "Samen",
  togetherText: "{smokes} samen met anderen, op {gatherings}.",
  gatherings: { one: "{count} rookavond", other: "{count} rookavonden" },
  togetherSmokes: { one: "{count} smoke samen met anderen", other: "{count} smokes samen met anderen" },
  smokedWith: "Gerookt met",
  someone: "Iemand",
  guest: "Gast",
  // The picture
  cardKicker: "Mijn jaar in sigaren",
  cardKickerName: "Mijn sigarenjaar · {name}",
  previewAlt: "Jouw {year} als afbeelding",
  alsoShowHelp: "Elke keer dat je dit opent staat alles uit. Alleen wat je aanvinkt, komt op de afbeelding.",
  tickPlace: "Favoriete plek",
  tickPeople: "Met wie je hebt gerookt",
  tickName: "Je naam",
  never: "Nooit op de afbeelding: prijzen, winkels, humidors, waar plekken liggen, of notities.",
} satisfies Translated<typeof en>;

export const same: string[] = [
  "tileSmokes", "cigarScore", "cigarRested", "placeSmokes", "monthSmokes", "monthReadout", "smokes",
];
