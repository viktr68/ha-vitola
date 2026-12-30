// The texts loaded so far, by language. The panel and the card bundle each have their own copy of the
// i18n code but share elements (whichever bundle loads first defines them), so the texts and the current
// language live on globalThis: an element finds them whichever bundle fetched them.

import type { Profile } from "../profile.ts";
import type { Area } from "./types.ts";

export interface Texts {
  areas: Record<string, Area>;
  /** translations/<lang>.json "exceptions". */
  exceptions: Record<string, string>;
  /** The sections of strings/<lang>.json. */
  strings: Record<string, Record<string, string>>;
}

interface Store {
  language: string;
  texts: Record<string, Texts>;
  /** How this user writes numbers, dates and times (profile.ts). */
  profile?: Profile;
}

const shared = globalThis as unknown as { __vitolaI18n?: Store };
export const store: Store = (shared.__vitolaI18n ??= { language: "en", texts: {} });

const merge = <T>(into: Record<string, Record<string, T>>, from: Record<string, Record<string, T>>) => {
  for (const [name, texts] of Object.entries(from)) into[name] = { ...into[name], ...texts };
};

/** Add texts for a language to those already there. */
export function register(lang: string, texts: Texts): void {
  const to = (store.texts[lang] ??= { areas: {}, exceptions: {}, strings: {} });
  merge(to.areas, texts.areas);
  merge(to.strings, texts.strings);
  Object.assign(to.exceptions, texts.exceptions);
}
