import type en from "../en/where.ts";
import type { Translated } from "../types.ts";

export default {
  settingsTitle: "Luogo dalla mia posizione",
  settingsCheck: "Suggerisci dove fumo in base alla mia posizione",
  settingsText:
    "Quando inizi o registri una fumata, Vitola legge dallo storico di Home Assistant dove si trovava la tua persona in quel momento e suggerisce il luogo salvato in cui eri (entro 300 m), o un luogo di casa se eri a casa. Serve una persona collegata al tuo utente, con un telefono che comunica la posizione. Nulla esce dal tuo Home Assistant e viene salvato solo il luogo che tieni.",
  fromLocation: "Dalla tua posizione",
  useMyLocation: "Usa la mia posizione",
  noLocation: "Al momento Home Assistant non conosce la tua posizione.",
} satisfies Translated<typeof en>;

/** Keys whose Italian is intentionally the same as the English. */
export const same: string[] = [];
