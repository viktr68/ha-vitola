import type en from "../en/calibration.ts";
import type { Translated } from "../types.ts";

export default {
  title: "Kalibrering",
  humidity: "Luftfuktighet",
  temperature: "Temperatur",
  notCorrected: "{what}: inte korrigerad.",
  corrected: "{what}: korrigeras med {offset} sedan {date}.",
  correctedAlways: "{what}: korrigeras med {offset}.",
  appCorrects:
    "Om sensorns egen app redan korrigerar den (till exempel SwitchBot), låt det här vara 0, annars korrigerar du den två gånger.",
  bovedaBetter:
    "En fuktpåse från Boveda nära ditt mål är en bättre referens än salt (75 %): en billig sensor kan fela olika mycket över sitt område.",
  calibrate: "Kalibrera",
  which: "Vad du kalibrerar",
  test: "Test",
  kindSalt: "Salt (75 %)",
  kindBoveda: "Boveda {percent} %",
  kindReference: "Referenshygrometer",
  kindManual: "Skriv in en korrigering",
  kindThermometer: "Referenstermometer",
  kindTemperature: "Temperatur",
  howSalt:
    "Lägg sensorn i en tät påse eller burk med lite fuktat salt (salt med några droppar vatten, inte upplöst) i 24 timmar. Tryck sedan på Läs av nu.",
  howBoveda: "Lägg sensorn i en tät påse med en ny fuktpåse från Boveda på {percent} % i 24 timmar. Tryck sedan på Läs av nu.",
  howReference: "Ställ sensorn bredvid din referenshygrometer i 2 timmar. Skriv in vad referensen visar och tryck på Läs av nu.",
  howThermometer: "Ställ sensorn bredvid en referenstermometer i 2 timmar. Skriv in vad termometern visar och tryck på Läs av nu.",
  howManual: "Skriv in hur mycket som ska läggas till varje avläsning; ett minustal drar ifrån.",
  duringTest: "Medan testet pågår mäter sensorn testet, inte humidorn: fuktlarmet kan gå.",
  reference: "Referensen visar",
  readNow: "Läs av nu",
  reading: "Läser av…",
  readHistory: {
    one: "Sensorn visade {value} i snitt den senaste minuten.",
    other: "Sensorn visade {value} i snitt de senaste {count} minuterna.",
  },
  readCurrent: "Sensorn visar {value} nu (det finns ingen historik att ta snitt på).",
  noReading: "Sensorn har ingen avläsning just nu.",
  offset: "Korrigering",
  offsetHelp: "Läggs till varje avläsning från och med nu. Förslag: referens − avläsning; du kan ändra det.",
  farOff:
    "Sensorn visar {offset} från referensen. Är den trasig, eller ligger den kvar i testpåsen? Spara korrigeringen ändå?",
  save: "Spara kalibreringen",
  history: "Kalibreringar",
  entry: "{date} · {kind} · {offset}",
  entryNumbers: "referens {reference}, avläst {reading}",
  removeLatest: "Ta bort",
  confirmRemove: "Ta bort kalibreringen från {date}? Den före gäller då igen från det datumet.",
  reminder: "Påminn mig om att kalibrera",
  reminderEvery: "Var (månader)",
  reminderHelp: "Lägger till ”Kalibrera hygrometern” i Vitolas kalender.",
} satisfies Translated<typeof en>;

/** Keys whose Swedish is intentionally the same as the English. */
export const same: string[] = ["test", "entry"];
