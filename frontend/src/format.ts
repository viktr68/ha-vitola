import type { Cigar, Condition, Hass, Purchase, Settings } from "./api";
import { enumLabel, prettify, t, type Key } from "./i18n/index.ts";
import { currencyText, dayStart, dayText, dayTimeText, numberText, percentSign, profileOf, today } from "./profile.ts";

export { errorText, messageText, textOf, whyText } from "./i18n/messages.ts";
export { fromLocalInput, percentSign, toLocalInput, today } from "./profile.ts";
export { enumLabel, flavorLabel, flavorGroupLabel, setLanguage, t } from "./i18n/index.ts";

export const cigarName = (c: Cigar | undefined): string =>
  c ? [c.brand, c.line, c.vitola_name].filter(Boolean).join(" ") : t("common.unknownCigar");

/** Highest published rating first, unrated last; 0 when both are the same (SPEC §9m). */
export const byPublished = (a: Cigar | undefined, b: Cigar | undefined): number =>
  (b?.published_rating ?? -1) - (a?.published_rating ?? -1);

/** Cigar lengths in inches: the length unit setting, else Home Assistant's unit system (SPEC Q3). */
export const usesInches = (hass: Hass, settings: Settings): boolean =>
  settings.length_unit === "in" || (settings.length_unit !== "mm" && hass.config.unit_system.length === "mi");

/** A stored length as the form's length field shows it. */
export const lengthInput = (mm: number | null | undefined, inches: boolean): string =>
  mm == null ? "" : String(inches ? round(mm / 25.4, 3) : round(mm, 1));

/** What was typed in the length field, in mm. Inches keep 0.01 mm, so 5.125 reads back as 5.125. */
export function lengthFromInput(raw: string, inches: boolean): number | null {
  const n = parseFloat(raw);
  if (isNaN(n)) return null;
  return inches ? round(n * 25.4, 2) : round(n, 1);
}

export function lengthText(hass: Hass, settings: Settings, mm: number | null): string {
  if (mm == null) return "";
  return usesInches(hass, settings) ? `${numberText(mm / 25.4, 2)}″` : `${numberText(mm, 0)} mm`;
}

export function sizeText(hass: Hass, settings: Settings, c: Cigar): string {
  const parts = [lengthText(hass, settings, c.length_mm), c.ring_gauge ? t("common.ring", { gauge: c.ring_gauge }) : ""];
  return parts.filter(Boolean).join(" × ");
}

export const round = (n: number, places: number): number => {
  const f = 10 ** places;
  return Math.round(n * f) / f;
};

export function restingSince(p: Purchase): string {
  return p.into_humidor_on || p.received_on || p.ordered_on || p.created_at.slice(0, 10);
}

/** "resting 14 months", "resting 3 weeks", "resting 2 days" */
export function restingText(p: Purchase): string {
  const days = Math.max(0, Math.round((dayStart(today()) - dayStart(restingSince(p))) / 86_400_000));
  if (days >= 365 * 2) return t("common.restingYears", { count: Math.floor(days / 365) });
  if (days >= 60) return t("common.restingMonths", { count: Math.floor(days / 30.44) });
  if (days >= 14) return t("common.restingWeeks", { count: Math.floor(days / 7) });
  if (days === 0) return t("common.restingToday");
  return t("common.restingDays", { count: days });
}

export function money(hass: Hass, amount: number | null, currency: string | null): string {
  if (amount == null) return "";
  try {
    return currencyText(amount, currency || hass.config.currency || "USD", undefined, profileOf(hass));
  } catch {
    return `${numberText(amount, 2, profileOf(hass))} ${currency ?? ""}`.trim();
  }
}

/** A stored calendar day (YYYY-MM-DD): "Sep 14, 2025". */
export const dateText = (hass: Hass, day: string | null): string => (day ? dayText(day, profileOf(hass)) : "");

export const domainOf = (url: string): string | null => {
  try {
    return new URL(url).hostname.replace(/^www\./, "").toLowerCase() || null;
  } catch {
    return null;
  }
};

/** A 0-100 score on the user's scale: "92", "9.2", "4.5 ★". */
export function scoreText(settings: Settings, score: number | null | undefined): string {
  if (score == null) return "";
  const scale = Number(settings.score_scale);
  return scoreOnScale((score * scale) / 100, scale);
}

/** A score already on the user's scale, without its star: "92", "9.2", "4.5". */
export const scoreNumber = (value: number, scale: number): string => numberText(value, scale === 100 ? 0 : 1);

/** A score already on the user's scale: "92", "9.2", "4.5 ★". */
export const scoreOnScale = (value: number, scale: number): string =>
  scale === 5 ? `${scoreNumber(value, scale)} ★` : scoreNumber(value, scale);

export const scoreToScale = (settings: Settings, score: number | null): number | null =>
  score == null ? null : round((score * Number(settings.score_scale)) / 100, 1);

export const scoreFromScale = (settings: Settings, value: number | null): number | null =>
  value == null ? null : (value * 100) / Number(settings.score_scale);

/** A stored moment: "Sep 14, 2025, 8:15 PM". */
export const dateTimeText = (hass: Hass, iso: string | null): string => (iso ? dayTimeText(iso, profileOf(hass)) : "");

const CONDITION_KEYS: Record<string, Key> = {
  temperature: "common.conditionTemperature",
  humidity: "common.conditionHumidity",
  dew_point: "common.conditionDewPoint",
  wind_speed: "common.conditionWindSpeed",
  wind_gust: "common.conditionWindGust",
  condition: "common.conditionCondition",
  pm25: "common.conditionPm25",
  voc: "common.conditionVoc",
  co2: "common.conditionCo2",
  humidor_humidity_7d: "common.conditionHumidorHumidity7d",
};

/** The conditions a review can hold, in the order they show. */
export const CONDITION_ORDER = Object.keys(CONDITION_KEYS);

/** A condition's name ("Dew point"). */
export const conditionLabel = (key: string): string => (CONDITION_KEYS[key] ? t(CONDITION_KEYS[key]) : prettify(key));

/** A unit as it follows a number: "%" as the language writes it, "°C" close to it, others after a space. */
export const unitText = (unit: string): string =>
  unit === "%" ? percentSign() : unit.startsWith("°") ? unit : ` ${unit}`;

export function conditionText(key: string, c: Condition): string {
  if (c.value == null || c.value === "") return "";
  if (key === "condition") return enumLabel("weather", String(c.value));
  const shown = (v: string | number): string => (typeof v === "number" ? numberText(v) : v);
  let text = `${shown(c.value)}${c.unit ? unitText(c.unit) : ""}`;
  if (c.min != null && c.max != null && c.min !== c.max) text += ` (${shown(c.min)}–${shown(c.max)})`;
  return text;
}
