import type en from "../en/access.ts";
import type { Translated } from "../types.ts";

export default {
  note: "Puoi consultare tutto e registrare le tue fumate. Per il resto, un amministratore ti ha dato la sola lettura.",
  form: "Un amministratore ti ha dato la sola lettura, quindi qui non puoi modificare nulla. Puoi comunque registrare le tue fumate.",
  settingsTitle: "Chi può modificare",
  settingsText:
    "Di base tutti possono modificare. Chi ha la sola lettura vede tutto e registra le proprie fumate (il sigaro fumato esce comunque dalle scorte), ma non può modificare humidor, sigari, acquisti, lista dei desideri o impostazioni.",
  readOnly: "Sola lettura",
  admin: "Amministratore · può sempre modificare",
  readOnlyAria: "Sola lettura per {name}",
} satisfies Translated<typeof en>;

/** Keys whose Italian is intentionally the same as the English. */
export const same: string[] = [];
