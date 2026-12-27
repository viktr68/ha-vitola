import type en from "../en/access.ts";
import type { Translated } from "../types.ts";

export default {
  note: "Du kannst dich umsehen und deine eigenen Smokes eintragen. Für den Rest hat dich ein Administrator auf „Nur lesen“ gesetzt.",
  form: "Ein Administrator hat dich auf „Nur lesen“ gesetzt, daher lässt sich das hier nicht ändern. Deine eigenen Smokes kannst du weiterhin eintragen.",
  settingsTitle: "Wer bearbeiten darf",
  settingsText:
    "Standardmäßig dürfen alle bearbeiten. Ein Benutzer mit „Nur lesen“ sieht alles und trägt eigene Smokes ein (die gerauchte Zigarre verlässt trotzdem den Bestand), kann aber Humidore, Zigarren, Käufe, die Wunschliste und die Einstellungen nicht ändern.",
  readOnly: "Nur lesen",
  admin: "Administrator · darf immer bearbeiten",
  readOnlyAria: "{name} darf nur lesen",
} satisfies Translated<typeof en>;

export const same: string[] = [];
