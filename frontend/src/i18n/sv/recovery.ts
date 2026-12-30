import type en from "../en/recovery.ts";
import type { Translated } from "../types.ts";

export default {
  title: "Återhämtning",
  figure: "Tillbaka till det normala ungefär {duration} efter att dörren stängts ({visits} besök; {typical}).",
  never: "Oftast inte tillbaka till det normala inom 6 timmar efter att dörren stängts ({visits} besök; {typical}).",
  typicalDip: "typiskt tapp {change}",
  typicalRise: "typisk ökning {change}",
  slower:
    "Det ser långsammare ut än för en månad sedan (då {before}). Det kan betyda att fuktpåsarna eller fuktpärlorna börjar ta slut, eller att tätningen läcker.",
  faster: "Det ser snabbare ut än för en månad sedan (då {before}).",
  longer: "Inte tillbaka inom 6 timmar: {count} av {visits} besök.",
  notEnough: "För få dörröppningar ännu för att säga något ({measured} av {needed}).",
  noMark: {
    one: "{count} av {visits} besök gav inget utslag.",
    other: "{count} av {visits} besök gav inget utslag.",
  },
  notMeasured: "Ej uppmätta: {list}.",
  lastDays: {
    one: "Här räknas bara det senaste dygnet.",
    other: "Här räknas bara de senaste {count} dagarna.",
  },
  visit: "Öppningar med mindre än 5 minuters mellanrum räknas som ett besök.",
  moves:
    "Hur länge dörren var öppen, en låda nya cigarrer som läggs in och rummets egen luftfuktighet påverkar siffran.",
  open: "Öppen {duration}",
  fell: "sjönk {change}",
  rose: "steg {change}",
  back: "tillbaka efter {duration}",
  tapNotBack: "inte tillbaka inom 6 timmar",
  tapNoMark: "gav inget utslag på luftfuktigheten",
  tapNotMeasured: "ej uppmätt: {why}",
  tooSoon: "för tidigt att säga",
  whyInterrupted: "ett annat besök innan luftfuktigheten var tillbaka",
  whyLeftOpen: "öppen mer än 15 min",
  whyPaused: "larmen var pausade",
  whyHumidification: "befuktningen byttes den dagen",
  whyCalibrated: "hygrometern kalibrerades den dagen",
  whyNoReading: "inga mätvärden för luftfuktigheten",
} satisfies Translated<typeof en>;

export const same: string[] = [];
