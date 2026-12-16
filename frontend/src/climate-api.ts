// Humidor climate history (SPEC §5a): the websocket answers and the words for them.

import type { Hass } from "./api";

export type ClimatePeriod = "24h" | "7d" | "30d" | "1y";
export const CLIMATE_PERIODS: readonly ClimatePeriod[] = ["24h", "7d", "30d", "1y"];

/** no_recorder / no_sensor for the whole answer; no_data / no_statistics per sensor. */
export type ClimateStatus = "ok" | "no_recorder" | "no_sensor" | "no_data" | "no_statistics";

export interface ClimateFigures {
  average: number;
  min: number;
  max: number;
  /** Share of the period inside the target range (humidity only), 0–100. */
  in_range?: number;
  /** Biggest gap between highest and lowest inside any 24 hours. */
  swing: { value: number; at: string } | null;
  hours: number;
  data_from: string;
}

/** [epoch ms of the bucket's start, mean, min, max] */
export type ClimatePoint = [number, number, number, number];

export interface SensorClimate {
  entity_id: string;
  unit: string | null;
  status: ClimateStatus;
  source: "history" | "statistics";
  figures: ClimateFigures | null;
  points?: ClimatePoint[];
}

export interface HumidorClimate {
  humidor_id: string;
  period: ClimatePeriod;
  status: ClimateStatus;
  start: string;
  end: string;
  target: { min: number; max: number };
  humidification_changed_on: string | null;
  humidity: SensorClimate | null;
  temperature: SensorClimate | null;
}

export interface RestedValue {
  entity_id: string;
  unit: string | null;
  status: ClimateStatus;
  average?: number;
  data_from?: string;
}

export interface PurchaseClimate {
  purchase_id: string;
  humidor_id: string;
  since: string;
  humidity?: RestedValue;
  temperature?: RestedValue;
}

export const climateApi = {
  history: (hass: Hass, humidor_id: string, period: ClimatePeriod, series = true) =>
    hass.callWS<HumidorClimate>({ type: "vitola/climate/history", humidor_id, period, series }),
  purchases: (hass: Hass, cigar_id: string) =>
    hass.callWS<{ status: ClimateStatus; purchases: PurchaseClimate[] }>({
      type: "vitola/climate/purchases",
      cigar_id,
    }),
};

export const PERIOD_LABEL: Record<ClimatePeriod, string> = {
  "24h": "24 h",
  "7d": "7 days",
  "30d": "30 days",
  "1y": "1 year",
};

const PERIOD_WORDS: Record<ClimatePeriod, string> = {
  "24h": "the last 24 hours",
  "7d": "the last 7 days",
  "30d": "the last 30 days",
  "1y": "the last year",
};

/** 68% and 18.2°C as the live readings show them; other units after a space. */
export function valueText(value: number | null | undefined, unit: string | null, places = 1): string {
  if (value == null || isNaN(value)) return "—";
  const f = 10 ** places;
  const n = Math.round(value * f) / f;
  if (!unit) return String(n);
  return unit === "%" || unit.startsWith("°") ? `${n}${unit}` : `${n} ${unit}`;
}

const lang = (hass: Hass) => hass.locale?.language || hass.language;

export function shortDate(hass: Hass, iso: string): string {
  return new Date(iso).toLocaleDateString(lang(hass), { month: "short", day: "numeric" });
}

export function shortTime(hass: Hass, iso: string): string {
  return new Date(iso).toLocaleTimeString(lang(hass), { hour: "numeric", minute: "2-digit" });
}

/** Whether history starts noticeably after the period (or the purchase) does. */
export function startsLate(dataFrom: string | undefined, start: string, slackHours = 2): boolean {
  if (!dataFrom) return false;
  return new Date(dataFrom).getTime() - new Date(start).getTime() > slackHours * 3_600_000;
}

/** The stability figure in plain words, for the graph screen. */
export function stabilityText(
  hass: Hass,
  climate: HumidorClimate,
  sensor: SensorClimate,
  kind: "humidity" | "temperature",
): string {
  const f = sensor.figures;
  if (!f) return "";
  const unit = sensor.unit;
  const late = startsLate(f.data_from, climate.start);
  const span = late
    ? `the time since ${shortDate(hass, f.data_from)}, when its history starts`
    : PERIOD_WORDS[climate.period];
  const parts: string[] = [];
  if (kind === "humidity" && f.in_range != null) {
    const { min, max } = climate.target;
    parts.push(`In range ${Math.round(f.in_range)}% of ${span} (target ${min}–${max}%).`);
    parts.push(`Average ${valueText(f.average, unit)}, lowest ${valueText(f.min, unit)}, highest ${valueText(f.max, unit)}.`);
  } else {
    parts.push(
      `${late ? `Since ${shortDate(hass, f.data_from)}, when its history starts` : `Over ${span}`}: average ${valueText(f.average, unit)}, ` +
        `lowest ${valueText(f.min, unit)}, highest ${valueText(f.max, unit)}.`,
    );
  }
  if (f.swing && f.swing.value > 0) {
    const when = climate.period === "24h" ? `at ${shortTime(hass, f.swing.at)}` : `on ${shortDate(hass, f.swing.at)}`;
    parts.push(`Largest swing within a day: ${valueText(f.swing.value, unit)}, ${when}.`);
  }
  return parts.join(" ");
}

/** One short line for the humidor's card: "7 days: 94% in range · 64–71%". */
export function cardLine(climate: HumidorClimate): string {
  const h = climate.humidity?.figures;
  if (!h) return "";
  const unit = climate.humidity!.unit;
  const range = `${valueText(h.min, unit, 0)}–${valueText(h.max, unit, 0)}`;
  return h.in_range != null
    ? `7 days: ${Math.round(h.in_range)}% in range · ${range}`
    : `7 days: ${range}`;
}

/** Why a sensor has nothing to show, in words. */
export function sensorProblem(sensor: SensorClimate, period: ClimatePeriod): string {
  switch (sensor.status) {
    case "no_statistics":
      return period === "24h" || period === "7d"
        ? `No history for ${sensor.entity_id} in this period.`
        : `${sensor.entity_id} keeps no long-term statistics (it has no state class), so only recent history ` +
            `can be shown: pick 24 hours or 7 days.`;
    case "no_data":
      return `No history for ${sensor.entity_id} in this period yet.`;
    default:
      return "";
  }
}
