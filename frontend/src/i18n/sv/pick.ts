import type en from "../en/pick.ts";
import type { Translated } from "../types.ts";

export default {
  timeShort: "Under 45 min",
  timeHour: "Ungefär en timme",
  timeLong: "90 min eller mer",
  strengthMild: "Mild",
  strengthMildMedium: "Mild–medel",
  strengthMedium: "Medel",
  strengthMediumFull: "Medel–kraftig",
  strengthFull: "Kraftig",
  prefLiked: "Något jag gillar",
  prefNew: "Något nytt",
  howLong: "Hur lång tid har du?",
  strength: "Styrka",
  humidors: "Humidorer",
  mood: "Sugen på",
  readyOnly: "Bara mogna att röka",
  readyHint: "Cigarrer utan lagringsmål räknas som mogna.",
  includeLast: "Ta med sista cigarrer",
  includeLastHint: "En cigarr du bara har en av.",
  clear: "Rensa svaren",
  surprise: "Överraska mig",
  looking: "Letar…",
  surprisePick: "Överraskning",
  fit: { one: "1 cigarr passar", other: "{count} cigarrer passar" },
  ofTotal: "av {total}",
  anotherSurprise: "En annan överraskning",
  startOver: "Börja om",
  another: "En annan",
  nothingInStock: "Inget i lagret att välja bland.",
  addPurchase: "Lägg till köp",
  drop: "Ta bort ”{text}”",
  sticksLeft: { one: "{count} cigarr kvar", other: "{count} cigarrer kvar" },
  here: "({count} här)",
  lastSmoked: "senast rökt {date}",
  cigarPage: "Cigarrsidan",
  smokeThis: "Rök den här",
} satisfies Translated<typeof en>;

/** Keys whose Swedish is intentionally the same as the English. */
export const same: string[] = ["timeShort", "strengthMild"];
