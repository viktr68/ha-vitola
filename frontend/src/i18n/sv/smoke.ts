import type en from "../en/smoke.ts";
import type { Translated } from "../types.ts";

export default {
  elapsedMin: "{minutes} min",
  elapsedHours: "{hours} tim {minutes} min",
  confirmCancel: "Avbryta den här cigarrstunden? Inget sparas i dagboken.",
  confirmCancelStock: "Avbryta den här cigarrstunden? Inget sparas i dagboken. Cigarren läggs tillbaka i humidorn.",
  overTitle: "Den här cigarrstunden är slut",
  overText: "Den avslutades eller avbröts, kanske på en annan enhet.",
  toJournal: "Gå till dagboken",
  clockLabel: "Tid sedan den tändes",
  since: "sedan {time}",
  lit: "Tänd {time}",
  change: "Ändra",
  finish: "Avsluta",
  notesAsYouGo: "Anteckningar under tiden",
  photos: "Foton",
  footnote: "Avsluta sparar den i dagboken direkt och öppnar omdömet för resten. Får den fortsätta avslutas den efter {hours} timmar.",
  cancelSmoke: "Avbryt cigarrstunden",
  litAt: "Tänd kl.",
  place: "Plats",
} satisfies Translated<typeof en>;

/** Keys whose Swedish is intentionally the same as the English. */
export const same: string[] = ["elapsedMin"];
