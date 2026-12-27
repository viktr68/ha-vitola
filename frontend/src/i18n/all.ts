// Every language at once, for the tests. Not in any bundle: those fetch a language when it is used (load.ts).

import * as de from "./backend/de.ts";
import * as enTexts from "./backend/en.ts";
import * as es from "./backend/es.ts";
import * as sv from "./backend/sv.ts";
import { en } from "./en/index.ts";
import { register } from "./store.ts";
import { TRANSLATED } from "./translated.ts";

export const BACKEND: Record<string, { exceptions: Record<string, string> } & Record<string, Record<string, string>>> = { en: enTexts, sv, es, de };

for (const [lang, { exceptions, ...strings }] of Object.entries(BACKEND)) {
  register(lang, { areas: lang === "en" ? en : TRANSLATED[lang].areas, exceptions, strings });
}
