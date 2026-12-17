import type en from "../en/where.ts";
import type { Translated } from "../types.ts";

export default {
  settingsTitle: "Plats från min position",
  settingsCheck: "Föreslå var jag röker utifrån min position",
  settingsText:
    "När du börjar röka eller loggar en cigarrstund läser Vitola var din person var vid den tiden ur Home Assistants historik och föreslår den sparade plats du var på (inom 300 m), eller en plats hemma om du var hemma. Det kräver en person kopplad till din användare, med en telefon som rapporterar sin position. Inget lämnar din Home Assistant, och bara platsen du behåller sparas.",
  fromLocation: "Från din position",
  useMyLocation: "Använd min position",
  noLocation: "Home Assistant har ingen position för dig just nu.",
} satisfies Translated<typeof en>;

/** Keys whose Swedish is intentionally the same as the English. */
export const same: string[] = [];
