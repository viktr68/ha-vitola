import type en from "../en/access.ts";
import type { Translated } from "../types.ts";

export default {
  note: "Du kan titta runt och logga dina egna cigarrstunder. En administratör har ställt in att du bara kan läsa resten.",
  form: "En administratör har ställt in att du bara kan läsa, så det här går inte att ändra. Du kan fortfarande logga dina egna cigarrstunder.",
  settingsTitle: "Vem får ändra",
  settingsText:
    "Alla får ändra som standard. Den som bara får läsa ser allt och loggar sina egna cigarrstunder (cigarren de röker försvinner fortfarande ur lager), men kan inte ändra humidorer, cigarrer, köp, önskelistan eller inställningar.",
  readOnly: "Bara läsa",
  admin: "Administratör · får alltid ändra",
  readOnlyAria: "{name} får bara läsa",
} satisfies Translated<typeof en>;

/** Keys whose Swedish is intentionally the same as the English. */
export const same: string[] = [];
