// Every language besides English, with the keys each leaves the same as English on purpose (SPEC §6c).
// A new language is a folder like sv/, one entry here, its card areas in cards.ts, and its code in
// scripts/backend-texts.mjs. The tests then cover it like the others.

import { de, same as deSame } from "./de/index.ts";
import { es, same as esSame } from "./es/index.ts";
import { sv, same as svSame } from "./sv/index.ts";
import type { Area } from "./types.ts";

export interface Translation {
  /** The language's name in English, for test messages. */
  name: string;
  areas: Record<string, Area>;
  same: Record<string, string[]>;
}

export const TRANSLATED: Record<string, Translation> = {
  sv: { name: "Swedish", areas: sv as Record<string, Area>, same: svSame },
  es: { name: "Spanish", areas: es as Record<string, Area>, same: esSame },
  de: { name: "German", areas: de as Record<string, Area>, same: deSame },
};
