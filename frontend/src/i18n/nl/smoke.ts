import type en from "../en/smoke.ts";
import type { Translated } from "../types.ts";

export default {
  elapsedMin: "{minutes} min",
  elapsedHours: "{hours} u {minutes} min",
  confirmCancel: "Deze smoke annuleren? Er komt niets in het rookdagboek.",
  confirmCancelStock: "Deze smoke annuleren? Er komt niets in het rookdagboek. De sigaar gaat terug in de humidor.",
  overTitle: "Deze smoke is voorbij",
  overText: "Hij is afgerond of geannuleerd, misschien op een ander apparaat.",
  toJournal: "Naar het rookdagboek",
  clockLabel: "Tijd sinds het aansteken",
  since: "sinds {time}",
  lit: "Aangestoken om {time}",
  change: "Wijzig",
  finish: "Rond af",
  notesAsYouGo: "Notities tussendoor",
  photos: "Foto's",
  footnote:
    "“Rond af” zet hem meteen in het rookdagboek en opent de beoordeling voor de rest. Blijft hij lopen, dan wordt hij na {hours} uur afgesloten.",
  cancelSmoke: "Annuleer smoke",
  litAt: "Aangestoken om",
  place: "Plek",
} satisfies Translated<typeof en>;

export const same: string[] = ["elapsedMin"];
