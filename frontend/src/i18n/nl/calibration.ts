import type en from "../en/calibration.ts";
import type { Translated } from "../types.ts";

export default {
  title: "Kalibratie",
  humidity: "Vochtigheid",
  temperature: "Temperatuur",
  notCorrected: "{what}: niet gecorrigeerd.",
  corrected: "{what}: gecorrigeerd met {offset} sinds {date}.",
  correctedAlways: "{what}: gecorrigeerd met {offset}.",
  appCorrects:
    "Als de eigen app van je sensor al corrigeert (SwitchBot bijvoorbeeld), laat dit dan op 0 staan, anders corrigeer je dubbel.",
  bovedaBetter:
    "Een Boveda-zakje dicht bij je streefwaarde is een betere referentie dan zout (75%): de afwijking van een goedkope sensor verschilt over zijn bereik.",
  calibrate: "Kalibreer",
  which: "Wat je kalibreert",
  test: "Test",
  kindSalt: "Zout (75%)",
  kindBoveda: "Boveda {percent}%",
  kindReference: "Referentiehygrometer",
  kindManual: "Typ een correctie",
  kindThermometer: "Referentiethermometer",
  kindTemperature: "Temperatuur",
  howSalt:
    "Leg de sensor 24 uur in een afgesloten zak of doos met wat vochtig zout (zout met een paar druppels water, niet opgelost). Druk daarna op “Lees nu af”.",
  howBoveda: "Leg de sensor 24 uur in een afgesloten zak met een vers Boveda-zakje van {percent}%. Druk daarna op “Lees nu af”.",
  howReference:
    "Leg de sensor 2 uur naast je referentiehygrometer. Typ wat de referentie aangeeft en druk daarna op “Lees nu af”.",
  howThermometer:
    "Leg de sensor 2 uur naast een referentiethermometer. Typ wat de thermometer aangeeft en druk daarna op “Lees nu af”.",
  howManual: "Typ hoeveel er bij elke meting moet worden opgeteld; een negatief getal trekt af.",
  duringTest: "Tijdens de test meet de sensor de test en niet de humidor: het vochtigheidsalarm kan afgaan.",
  reference: "Referentie geeft aan",
  readNow: "Lees nu af",
  reading: "Aflezen…",
  readHistory: {
    one: "De sensor gaf {value} aan, het gemiddelde over de laatste minuut.",
    other: "De sensor gaf {value} aan, het gemiddelde over de laatste {count} minuten.",
  },
  readCurrent: "De sensor geeft nu {value} aan (er is geen geschiedenis voor een gemiddelde).",
  noReading: "De sensor geeft op dit moment geen meting.",
  offset: "Correctie",
  offsetHelp: "Wordt vanaf nu bij elke meting opgeteld. Voorstel: referentie − meting; je kunt het aanpassen.",
  farOff:
    "De sensor wijkt {offset} af van de referentie. Is hij kapot, of ligt hij nog in de testzak? Deze correctie toch bewaren?",
  save: "Bewaar kalibratie",
  history: "Kalibraties",
  entry: "{date} · {kind} · {offset}",
  entryNumbers: "referentie {reference}, gemeten {reading}",
  removeLatest: "Verwijder",
  confirmRemove: "De kalibratie van {date} verwijderen? Vanaf die datum geldt dan weer de vorige.",
  reminder: "Herinner me aan het kalibreren",
  reminderEvery: "Elke (maanden)",
  reminderHelp: "Zet “Kalibreer hygrometer” in de Vitola-agenda.",
} satisfies Translated<typeof en>;

export const same: string[] = ["test", "kindBoveda", "entry"];
