// How this user writes numbers, dates and times: the settings on their Home Assistant profile (SPEC §6c). Everything
// the panel and the cards show goes through here; a test keeps other files from formatting by themselves.
//
// The same rules as Home Assistant's own frontend: numbers, the clock and the time zone follow the profile; a date in
// digits follows the date format; a date with its month in words follows the language. Vitola's dates have the month in
// words until the user picks a date format.

import { store } from "./i18n/store.ts";

export interface Profile {
  /** Home Assistant's language tag ("es-419"), which may be one Vitola has no texts in. */
  language: string;
  /** "language", "system", "comma_decimal", "decimal_comma", "quote_decimal", "space_comma", "none". */
  number_format?: string;
  /** "language", "system", "12", "24". */
  time_format?: string;
  /** "language", "system", "DMY", "MDY", "YMD", "custom". */
  date_format?: string;
  /** With "custom": a pattern like "YYYY-MM-DD". */
  date_format_custom?: string;
  /** "local" (this device's, the default) or "server" (the home's). */
  time_zone?: string;
  /** The home's time zone. */
  home_zone?: string;
}

/** What of `hass` holds the profile. */
export interface ProfileSource {
  locale?: Partial<Omit<Profile, "home_zone">>;
  language?: string;
  config?: { time_zone?: string };
}

export type Moment = string | number | Date;

/** A language tag Intl takes, whatever the browser or Home Assistant sent. */
export function languageTag(tag: string | null | undefined): string {
  try {
    return Intl.getCanonicalLocales((tag || "en").replace("_", "-"))[0] ?? "en";
  } catch {
    return "en";
  }
}

export const profileOf = (hass: ProfileSource): Profile => ({
  ...hass.locale,
  language: languageTag(hass.locale?.language || hass.language),
  home_zone: hass.config?.time_zone,
});

/** Called with the language (i18n/index.ts), so texts and numbers change together. */
export function followProfile(profile: Profile): void {
  store.profile = profile;
}

/** The profile followed now. */
export const profile = (): Profile => store.profile ?? { language: store.language };

// Making a formatter is slow next to using one, and a list draws hundreds of prices and dates.
const made = new Map<string, unknown>();
function cached<T>(kind: string, locale: string | undefined, options: object, make: () => T): T {
  const key = `${kind}|${locale}|${JSON.stringify(options)}`;
  let one = made.get(key) as T | undefined;
  if (!one) made.set(key, (one = make()));
  return one;
}
const numbers = (locale: string | string[] | undefined, options: Intl.NumberFormatOptions) =>
  cached("n", String(locale), options, () => new Intl.NumberFormat(locale, options));
const dates = (locale: string | undefined, options: Intl.DateTimeFormatOptions) =>
  cached("d", locale, options, () => new Intl.DateTimeFormat(locale, options));

// ----- numbers --------------------------------------------------------------------------

const NUMBER_LOCALES: Record<string, string | string[] | undefined> = {
  comma_decimal: ["en-US", "en"],
  decimal_comma: ["de", "es", "it"],
  space_comma: ["fr", "sv", "cs"],
  quote_decimal: ["de-CH"],
  system: undefined,
  none: "en-US",
};

function format(n: number, options: Intl.NumberFormatOptions, p: Profile): string {
  const setting = p.number_format ?? "language";
  const f = numbers(setting in NUMBER_LOCALES ? NUMBER_LOCALES[setting] : p.language, setting === "none" ? { ...options, useGrouping: false } : options);
  // A small negative number rounds to "-0".
  return n < 0 && f.format(-n) === f.format(0) ? f.format(0) : f.format(n);
}

/** "1,234.5" as the profile writes it, with at most `places` decimals. For showing only: a number field takes "1234.5". */
export const numberText = (n: number, places = 2, p = profile()): string => format(n, { maximumFractionDigits: places }, p);

/** An amount with its currency. Throws on a currency that is not a code. */
export const currencyText = (n: number, currency: string, places?: number, p = profile()): string =>
  format(n, { style: "currency", currency, ...(places == null ? {} : { minimumFractionDigits: places, maximumFractionDigits: places }) }, p);

/** The percent sign as the texts' language writes it after a number: "%", or " %" (French, German, Spanish, Swedish). */
export const percentSign = (): string =>
  numbers(store.language, { style: "percent" })
    .formatToParts(0)
    .filter((part) => part.type === "literal" || part.type === "percentSign")
    .map((part) => part.value)
    .join("");

// ----- the time zone --------------------------------------------------------------------

/** The time zone times are shown in; undefined is this device's own. */
const zoneOf = (p: Profile): string | undefined => (p.time_zone === "server" ? p.home_zone : undefined);

const ms = (at: Moment): number => new Date(at).getTime();

/** What the clock on the wall shows at a moment, as the milliseconds of the same reading in UTC. */
export function wallClock(at: Moment, p = profile()): number {
  const d = new Date(at);
  if (isNaN(d.getTime())) return NaN;
  const zone = zoneOf(p);
  if (!zone) return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate(), d.getHours(), d.getMinutes(), d.getSeconds(), d.getMilliseconds());
  const parts: Record<string, number> = {};
  const f = dates("en-US", {
    timeZone: zone, hourCycle: "h23", year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric", second: "numeric",
  });
  for (const { type, value } of f.formatToParts(d)) parts[type] = Number(value);
  return Date.UTC(parts.year, parts.month - 1, parts.day, parts.hour, parts.minute, parts.second, d.getUTCMilliseconds());
}

/** The moment the clock on the wall shows a reading (from `wallClock`). */
export function fromWallClock(wall: number, p = profile()): number {
  if (isNaN(wall)) return NaN;
  if (!zoneOf(p)) {
    const w = new Date(wall);
    return new Date(
      w.getUTCFullYear(), w.getUTCMonth(), w.getUTCDate(), w.getUTCHours(), w.getUTCMinutes(), w.getUTCSeconds(), w.getUTCMilliseconds(),
    ).getTime();
  }
  // The zone's offset there, asked twice for a reading near a change of the clocks.
  const guess = wall - (wallClock(wall, p) - wall);
  return wall - (wallClock(guess, p) - guess);
}

/** The calendar day (YYYY-MM-DD) of a moment. */
export function dayOf(at: Moment, p = profile()): string {
  const wall = wallClock(at, p);
  return isNaN(wall) ? "" : new Date(wall).toISOString().slice(0, 10);
}

export const today = (p = profile()): string => dayOf(Date.now(), p);

/** The moment a calendar day starts. */
export const dayStart = (day: string, p = profile()): number => fromWallClock(Date.parse(`${day}T00:00:00Z`), p);

/** The calendar day of a moment in the home's time zone, whatever the profile says: how the server dates an import. */
export const homeDay = (hass: ProfileSource, at: Moment): string => dayOf(at, { ...profileOf(hass), time_zone: "server" });

/** A moment -> the value of <input type="datetime-local">. */
export const toLocalInput = (at: Moment | null, p = profile()): string => {
  const wall = wallClock(at ?? Date.now(), p);
  return isNaN(wall) ? "" : new Date(wall).toISOString().slice(0, 16);
};

/** The value of <input type="datetime-local"> -> milliseconds; NaN while it is empty. */
export const localInputTime = (value: string, p = profile()): number => fromWallClock(Date.parse(`${value}Z`), p);

/** The value of <input type="datetime-local"> -> ISO with time zone. */
export const fromLocalInput = (value: string, p = profile()): string => new Date(localInputTime(value, p)).toISOString();

// ----- dates and times ------------------------------------------------------------------

/** 8:15 PM rather than 20:15. */
function twelveHours(p: Profile): boolean {
  const setting = p.time_format ?? "language";
  if (setting === "12" || setting === "24") return setting === "12";
  return !!dates(setting === "system" ? undefined : p.language, { hour: "numeric" }).resolvedOptions().hour12;
}

/** A moment in words ("Fri 20:15", "Jan 12"), with the parts `options` asks for. */
export function momentText(at: Moment, options: Intl.DateTimeFormatOptions, p = profile()): string {
  const time = ms(at);
  if (isNaN(time)) return "";
  // Without a pick of 12 or 24 hours, exactly as the language writes a time.
  const own = (p.time_format ?? "language") === "language";
  const clock: Intl.DateTimeFormatOptions =
    !options.hour || own ? {} : twelveHours(p) ? { hourCycle: "h12" } : { hour: "2-digit", hourCycle: "h23" };
  return dates(p.language, { ...options, ...clock, timeZone: zoneOf(p) }).format(time);
}

/** "8:15 PM" or "20:15". */
export const timeText = (at: Moment, p = profile()): string => momentText(at, { hour: "numeric", minute: "2-digit" }, p);

/** A clock time on a graph's axis, short where it can be: "8 PM" or "20:00". */
export const hourText = (at: Moment, p = profile()): string =>
  twelveHours(p) ? momentText(at, { hour: "numeric" }, p) : timeText(at, p);

/** "Jan 12". */
export const shortDayText = (at: Moment, p = profile()): string => momentText(at, { month: "short", day: "numeric" }, p);

type Field = "year" | "month" | "day";
const TOKENS: Record<string, [Field, "numeric" | "2-digit"]> = {
  YYYY: ["year", "numeric"], YY: ["year", "2-digit"], MM: ["month", "2-digit"], M: ["month", "numeric"], DD: ["day", "2-digit"], D: ["day", "numeric"],
};

/** The parts of a custom date format, or undefined unless it is one year, one month, one day and separators. */
function customParts(pattern: string | undefined): string[] | undefined {
  const parts = pattern?.match(/YYYY|YY|MM|M|DD|D|[-/. ]/g);
  if (!parts || parts.join("") !== pattern) return undefined;
  const fields = parts.filter((part) => part in TOKENS).map((part) => TOKENS[part][0]);
  return fields.length === 3 && new Set(fields).size === 3 ? parts : undefined;
}

/** The date in digits, in the order the user picked; undefined when they have not picked one. */
function digits(noon: number, p: Profile): string | undefined {
  if (p.date_format === "custom") {
    return customParts(p.date_format_custom)
      ?.map((part) => {
        const token = TOKENS[part];
        if (!token) return part;
        return dates(p.language, { [token[0]]: token[1], timeZone: "UTC" }).formatToParts(noon).find((x) => x.type === token[0])?.value ?? "";
      })
      .join("");
  }
  const order = { DMY: ["day", "month", "year"], MDY: ["month", "day", "year"], YMD: ["year", "month", "day"] }[p.date_format ?? ""];
  if (!order) return undefined;
  // The language's own digits and separator ("14.9.2025"), in the picked order.
  const parts = dates(p.language, { year: "numeric", month: "numeric", day: "numeric", timeZone: "UTC" }).formatToParts(noon);
  const separator = parts.find((x) => x.type === "literal")?.value ?? "/";
  return order.map((field) => parts.find((x) => x.type === field)?.value ?? "").join(separator);
}

/** A calendar day (YYYY-MM-DD) with its year: "Sep 14, 2025", or in digits when the user picked a date format. */
export function dayText(day: string, p = profile()): string {
  const noon = Date.parse(`${day}T12:00:00Z`);
  if (isNaN(noon)) return day;
  const language = p.date_format === "system" ? undefined : p.language;
  return digits(noon, p) ?? dates(language, { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" }).format(noon);
}

/** A moment's day and time: "Sep 14, 2025, 8:15 PM", or "14/09/2025, 20:15". */
export function dayTimeText(at: Moment, p = profile()): string {
  if (isNaN(ms(at))) return "";
  const day = dayOf(at, p);
  if (digits(Date.parse(`${day}T12:00:00Z`), p)) return `${dayText(day, p)}, ${timeText(at, p)}`;
  return momentText(at, { year: "numeric", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }, p);
}

/** A month's name, 1 to 12: "Mar" or "March", with the year when given ("March 2026"). */
export const monthText = (month: number, style: "short" | "long" = "short", year?: number, p = profile()): string =>
  dates(p.language, { month: style, ...(year == null ? {} : { year: "numeric" }), timeZone: "UTC" }).format(Date.UTC(year ?? 2000, month - 1, 15));

/** A weekday's name, 1 (Monday) to 7: "Mon". */
export const weekdayText = (weekday: number, p = profile()): string =>
  // 1 January 2024 was a Monday.
  dates(p.language, { weekday: "short", timeZone: "UTC" }).format(Date.UTC(2024, 0, weekday, 12));
