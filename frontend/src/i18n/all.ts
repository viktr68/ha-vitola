// The panel's languages: every area, and every backend text it can show. Import first.

import * as backend from "./backend.ts";
import { en } from "./en/index.ts";
import { register } from "./index.ts";
import { registerBackend } from "./messages.ts";
import { TRANSLATED } from "./translated.ts";

register("en", en);
for (const [lang, { areas }] of Object.entries(TRANSLATED)) register(lang, areas);

for (const lang of ["en", ...Object.keys(TRANSLATED)]) {
  const table = backend as unknown as Record<string, Record<string, string>>;
  const strings: Record<string, Record<string, string>> = {};
  const prefix = `strings_${lang}_`;
  for (const [name, texts] of Object.entries(table)) if (name.startsWith(prefix)) strings[name.slice(prefix.length)] = texts;
  registerBackend(lang, table[`exceptions_${lang}`], strings);
}
