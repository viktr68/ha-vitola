import type en from "../en/box.ts";
import type { Translated } from "../types.ts";

export default {
  goneTitle: "Deze kist staat niet meer in Vitola",
  goneText: "De aankoop is verwijderd, dus het etiket verwijst nergens meer naar.",
  code: "code {code}",
  boxDate: "kistdatum {date}",
  received: "ontvangen {date}",
  noneLeft: "Geen sigaren meer uit deze kist ({smoked} gerookt).",
  noneLeftGiven: "Geen sigaren meer uit deze kist ({smoked} gerookt, {given} weggegeven).",
  pickAnother: "Kies hieronder een ander exemplaar van deze sigaar, of een sigaar uit je humidors.",
  logSmoke: "Noteer een smoke uit deze kist",
} satisfies Translated<typeof en>;

export const same: string[] = ["code"];
