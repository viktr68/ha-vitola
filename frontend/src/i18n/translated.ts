// Every language besides English, with the keys each leaves the same as English on purpose, for the tests
// (SPEC §6c, which has the steps to add one). Not in any bundle.

import { de, same as deSame } from "./de/index.ts";
import { enGB } from "./en-GB/index.ts";
import { es, same as esSame } from "./es/index.ts";
import { fr, same as frSame } from "./fr/index.ts";
import { it, same as itSame } from "./it/index.ts";
import { nl, same as nlSame } from "./nl/index.ts";
import { sv, same as svSame } from "./sv/index.ts";
import type { Area } from "./types.ts";

export interface Translation {
  /** The language's name in English, for test messages. */
  name: string;
  areas: Record<string, Area>;
  same: Record<string, string[]>;
  /** Holds only the texts that differ from English, on purpose; the rest falls back key by key. */
  partial?: true;
}

export const TRANSLATED: Record<string, Translation> = {
  sv: { name: "Swedish", areas: sv as Record<string, Area>, same: svSame },
  es: { name: "Spanish", areas: es as Record<string, Area>, same: esSame },
  de: { name: "German", areas: de as Record<string, Area>, same: deSame },
  fr: { name: "French", areas: fr as Record<string, Area>, same: frSame },
  nl: { name: "Dutch", areas: nl as Record<string, Area>, same: nlSame },
  it: { name: "Italian", areas: it as Record<string, Area>, same: itSame },
  "en-GB": { name: "UK English", areas: enGB as Record<string, Area>, same: {}, partial: true },
};
