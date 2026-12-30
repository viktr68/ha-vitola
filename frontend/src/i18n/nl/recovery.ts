import type en from "../en/recovery.ts";
import type { Translated } from "../types.ts";

export default {
  title: "Herstel",
  figure: "Ongeveer {duration} na het sluiten van de deur weer normaal ({visits} openingen; {typical}).",
  never: "Meestal 6 uur na het sluiten van de deur nog niet weer normaal ({visits} openingen; {typical}).",
  typicalDip: "typische daling {change}",
  typicalRise: "typische stijging {change}",
  slower:
    "Dat lijkt langzamer dan een maand geleden (toen {before}). Het kan komen door uitgewerkte zakjes of parels, of door een afdichting die lekt.",
  faster: "Dat lijkt sneller dan een maand geleden (toen {before}).",
  longer: "Niet binnen 6 uur weer normaal: {count} van {visits} openingen.",
  notEnough: "Nog te weinig deuropeningen om iets te zeggen ({measured} van {needed}).",
  noMark: {
    one: "{count} van {visits} openingen had geen merkbaar effect.",
    other: "{count} van {visits} openingen hadden geen merkbaar effect.",
  },
  notMeasured: "Niet gemeten: {list}.",
  lastDays: {
    one: "Alleen de laatste dag telt hier mee.",
    other: "Alleen de laatste {count} dagen tellen hier mee.",
  },
  visit: "Openingen met minder dan 5 minuten ertussen tellen als één.",
  moves: "Hoe lang de deur openstond, een kist nieuwe sigaren en de vochtigheid van de kamer beïnvloeden dit getal.",
  open: "{duration} open",
  fell: "{change} gedaald",
  rose: "{change} gestegen",
  back: "na {duration} weer normaal",
  tapNotBack: "niet binnen 6 uur weer normaal",
  tapNoMark: "geen merkbaar effect op de vochtigheid",
  tapNotMeasured: "niet gemeten: {why}",
  tooSoon: "nog te vroeg om te zeggen",
  whyInterrupted: "nog een opening voordat de vochtigheid weer normaal was",
  whyLeftOpen: "langer dan 15 min open",
  whyPaused: "alarm was gepauzeerd",
  whyHumidification: "bevochtiging die dag vervangen",
  whyCalibrated: "hygrometer die dag gekalibreerd",
  whyNoReading: "geen vochtigheidsmetingen",
} satisfies Translated<typeof en>;

export const same: string[] = [];
