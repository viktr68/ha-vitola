import type en from "../en/recovery.ts";
import type { Translated } from "../types.ts";

export default {
  title: "Erholung",
  figure: "Etwa {duration} nach dem Schließen der Tür wieder normal ({visits} Öffnungen; {typical}).",
  never: "Meist auch 6 Stunden nach dem Schließen der Tür noch nicht wieder normal ({visits} Öffnungen; {typical}).",
  typicalDip: "typischer Abfall {change}",
  typicalRise: "typischer Anstieg {change}",
  slower:
    "Das sieht langsamer aus als vor einem Monat (damals {before}). Es kann an verbrauchten Packs oder Perlen liegen oder an einer Dichtung, die Luft durchlässt.",
  faster: "Das sieht schneller aus als vor einem Monat (damals {before}).",
  longer: "Nicht innerhalb von 6 Stunden wieder normal: {count} von {visits} Öffnungen.",
  notEnough: "Noch zu wenige Türöffnungen für eine Aussage ({measured} von {needed}).",
  noMark: {
    one: "{count} von {visits} Öffnungen zeigte keine Wirkung.",
    other: "{count} von {visits} Öffnungen zeigten keine Wirkung.",
  },
  notMeasured: "Nicht gemessen: {list}.",
  lastDays: {
    one: "Hier zählt nur der letzte Tag.",
    other: "Hier zählen nur die letzten {count} Tage.",
  },
  visit: "Öffnungen mit weniger als 5 Minuten Abstand zählen als eine.",
  moves:
    "Wie lange die Tür offen war, eine neue Kiste Zigarren und die Luftfeuchtigkeit im Raum beeinflussen diese Zahl.",
  open: "{duration} offen",
  fell: "um {change} gefallen",
  rose: "um {change} gestiegen",
  back: "nach {duration} wieder normal",
  tapNotBack: "nach 6 Stunden noch nicht wieder normal",
  tapNoMark: "keine Wirkung auf die Luftfeuchtigkeit",
  tapNotMeasured: "nicht gemessen: {why}",
  tooSoon: "noch zu früh",
  whyInterrupted: "weitere Öffnung, bevor die Luftfeuchtigkeit wieder normal war",
  whyLeftOpen: "länger als 15 min offen",
  whyPaused: "Alarm war pausiert",
  whyHumidification: "Befeuchtung an dem Tag gewechselt",
  whyCalibrated: "Hygrometer an dem Tag kalibriert",
  whyNoReading: "keine Messwerte der Luftfeuchtigkeit",
} satisfies Translated<typeof en>;

export const same: string[] = [];
