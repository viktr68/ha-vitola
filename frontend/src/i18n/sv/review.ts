import type en from "../en/review.ts";
import type { Translated } from "../types.ts";

export default {
  deleted: "Den här recensionen har tagits bort.",
  duration: "{minutes} min",
  from: "Från",
  draw1: "Trögt",
  draw2: "Fast",
  draw3: "Precis lagom",
  draw4: "Lätt",
  draw5: "Löst",
  ashHeld: "höll {hold}",
  smokedBy: "Rökt av {name}",
  buyAgainYes: "Köpa igen: ja",
  buyAgainMaybe: "Köpa igen: kanske",
  buyAgainNo: "Köpa igen: nej",
  buyAgainOther: "Köpa igen: {value}",
  autoClosed: "Den här rökningen fick fortsätta, så Vitola avslutade den.",
  autoClosedLink: "Lägg till hur länge den varade",
  autoClosedAfter: ".",
  strength: "styrka {level}",
  body: "kropp {level}",
  strength1: "mild",
  strength2: "mild–medel",
  strength3: "medel",
  strength4: "medel–kraftig",
  strength5: "kraftig",
  body1: "lätt",
  body2: "lätt–medel",
  body3: "medel",
  body4: "medel–fyllig",
  body5: "fyllig",
  thirdFrom: "från {time}",
  typed: "(inskrivet)",
  share: "Dela som bild",
  withOthers: "med {names}",
} satisfies Translated<typeof en>;

/** Keys whose Swedish is intentionally the same as the English. */
export const same: string[] = ["duration", "strength1"];
