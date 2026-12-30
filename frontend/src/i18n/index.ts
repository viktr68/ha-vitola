// The panel's and cards' translation layer (SPEC §6c).
//
//   t("humidors.add")                       -> "Add humidor"
//   t("common.sticks", { count: 3 })        -> "3 sticks" (plural form from count)
//   t("cigar.resting", { time: "2 weeks" }) -> "{time}" filled in
//
// Keys are "<area>.<key>": the area is a file in en/ and sv/. A key missing in the
// current language falls back to English. Call setLanguage(hass) when hass changes.
// Each bundle registers the English areas it uses first thing (panel.ts, cards.ts) and fetches the user's
// language when it is another one (load.ts).

import { followProfile, languageTag, numberText, profileOf, type ProfileSource } from "../profile.ts";
import type { en } from "./en/index.ts";
import { CODES } from "./languages.ts";
import type { Loader } from "./load.ts";
import { store } from "./store.ts";
import type { Text } from "./types.ts";

type En = typeof en;
/** Every key the English files have, e.g. "humidors.add". */
export type Key = { [A in keyof En]: `${A & string}.${keyof En[A] & string}` }[keyof En];
export type Params = Record<string, string | number | null | undefined>;

const rulesFor = new Map<string, Intl.PluralRules>();
const rules = (lang: string): Intl.PluralRules => {
  let r = rulesFor.get(lang);
  if (!r) rulesFor.set(lang, (r = new Intl.PluralRules(lang)));
  return r;
};
const known = (lower: string): string | undefined => CODES.find((code) => code.toLowerCase() === lower);
/**
 * The Vitola language for a HA language tag: exact ("en-GB"), else its base ("sv-FI" -> "sv", "es-419" -> "es"),
 * else English ("en-AU" too).
 */
export function pickLanguage(tag: string | null | undefined): string {
  const lower = (tag || "en").toLowerCase().replace("_", "-");
  return known(lower) ?? known(lower.split("-")[0]) ?? "en";
}

let loader: Loader | undefined;
/** Where this bundle gets the languages it doesn't hold. Without it (the tests) they must be registered. */
export function loadWith(l: Loader): void {
  loader = l;
}

/**
 * Follow Home Assistant's language and the profile's number, date and time settings for this user. Returns a promise while that language's file is on
 * the way; an element waits for it before drawing (`scheduleUpdate`), so no English flashes by.
 */
export function setLanguage(hass: ProfileSource | undefined): Promise<void> | undefined {
  if (!hass) return undefined;
  const wait = setLanguageCode(hass.locale?.language || hass.language);
  followProfile(profileOf(hass));
  return wait;
}

export function setLanguageCode(tag: string | null | undefined): Promise<void> | undefined {
  const lang = pickLanguage(tag);
  followProfile({ language: languageTag(tag) });
  if (loader) return loader.use(lang);
  store.language = lang;
  return undefined;
}

/** The language texts are in now ("en", "sv", "en-GB"). */
export const language = (): string => store.language;

function find(lang: string, key: string): Text | undefined {
  const dot = key.indexOf(".");
  if (dot < 0) return undefined;
  return store.texts[lang]?.areas[key.slice(0, dot)]?.[key.slice(dot + 1)];
}

/** A param as it reads in a sentence: a number the profile's way, but a year as it is ("2026", not "2,026"). */
export const paramText = (name: string, value: string | number): string =>
  typeof value === "number" && name !== "year" ? numberText(value) : String(value);

function fill(text: string, params?: Params): string {
  if (!params) return text;
  return text.replace(/\{(\w+)\}/g, (whole, name: string) => {
    const value = params[name];
    return value == null ? whole : paramText(name, value);
  });
}

function render(key: string, params?: Params): string | undefined {
  const current = language();
  let text = find(current, key);
  let lang = current;
  if (text === undefined && current !== "en") {
    text = find("en", key);
    lang = "en";
  }
  if (text === undefined) return undefined;
  if (typeof text !== "string") {
    const count = Number(params?.count ?? 0);
    const form = rules(lang).select(count);
    text = text[form] ?? text.other;
  }
  return fill(text, params);
}

/** The text for a key in the current language, with {placeholders} filled from params. */
export function t(key: Key, params?: Params): string {
  return render(key, params) ?? key;
}

/** For keys built at runtime: the text, or undefined when no language has the key. */
export function tMaybe(key: string, params?: Params): string | undefined {
  return render(key, params);
}

/** Old fallback for a stored value no language knows: "brick_and_mortar" -> "Brick and mortar". */
export const prettify = (value: string | null | undefined): string =>
  value ? value.replace(/_/g, " ").replace(/^\w/, (ch) => ch.toUpperCase()) : "";

/** A stored choice's label: enum.<field>.<value>, e.g. enumLabel("shape", "petit_corona"). */
export function enumLabel(field: string, value: string | number | null | undefined): string {
  if (value == null || value === "") return "";
  return render(`enum.${field}.${value}`) ?? prettify(String(value));
}

/** A flavor tag as it shows: the built-in wheel's are translated, the user's own stay as typed. */
export const flavorLabel = (tag: string): string => render(`flavor.${tag}`) ?? tag;

/** A flavor wheel group's name ("floral_herbal"). The user's own tags are the group "mine". */
export const flavorGroupLabel = (group: string): string =>
  render(`flavor.group_${group}`) ?? prettify(group.split("_").join(" / "));

/** A message from the backend: {key, params}, params possibly holding more messages (SPEC §6c). */
export interface Message {
  key: string;
  params?: Record<string, unknown>;
}
