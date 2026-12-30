// Humidor climate history (SPEC §5a): the websocket answers and the words for them.

import type { Hass, Humidor } from "./api";
import type { DoorClimate } from "./door";
import { unitText } from "./format.ts";
import { t, type Key } from "./i18n/index.ts";
import type { PausedTime, PauseReason } from "./pause.ts";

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
  /** The humidor's current offsets and when each was last calibrated (SPEC §5b); the figures are corrected. */
  calibration?: Record<"humidity" | "temperature", { offset: number; calibrated_on: string | null }>;
  humidity: SensorClimate | null;
  temperature: SensorClimate | null;
  /** Openings of the linked door; null without one (or for the card's figures-only answer). */
  door?: DoorClimate | null;
  /** Paused stretches in the period, [from ms, until ms, reason]; drawn, but left out of the figures (SPEC §13.2). */
  pauses?: [number, number, PauseReason][];
  /** How much the figures leave out; null when nothing was paused. */
  paused?: PausedTime | null;
  /** While a seasoning pause runs: since when the humidity has been inside the target without a break. */
  in_target_since?: string | null;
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

const PERIOD_LABEL: Record<ClimatePeriod, Key> = {
  "24h": "climate.period24h",
  "7d": "climate.period7d",
  "30d": "climate.period30d",
  "1y": "climate.period1y",
};

/** The period's name on its button: "7 days". */
export const periodLabel = (period: ClimatePeriod): string => t(PERIOD_LABEL[period]);

/** "Looks like it is running low", in words, or "" (SPEC §5c). Never "is": it is a hint. */
export function runningLowText(h: Humidor, long = false): string {
  const low = h.humidification_low;
  if (!low) return "";
  if (!long) return t("climate.runningLowShort");
  return t("climate.runningLow", {
    rate: valueText(-low.slope * 7, "%"),
    days: low.days,
    latest: valueText(low.latest, "%"),
    min: valueText(h.target_humidity_min, "%"),
  });
}

/** 68% (68 % where the language wants it) and 18.2°C as the live readings show them; other units after a space. */
export function valueText(value: number | null | undefined, unit: string | null, places = 1): string {
  if (value == null || isNaN(value)) return "—";
  const f = 10 ** places;
  const n = Math.round(value * f) / f;
  if (!unit) return String(n);
  return `${n}${unitText(unit)}`;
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

/** The stability figure in plain words, for the graph screen; the period and the target are already shown above it. */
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
  const since = shortDate(hass, f.data_from);
  const figures = { average: valueText(f.average, unit), min: valueText(f.min, unit), max: valueText(f.max, unit) };
  const parts: string[] = [];
  if (kind === "humidity" && f.in_range != null) {
    const percent = Math.round(f.in_range);
    parts.push(late ? t("climate.inRangeSince", { percent, date: since }) : t("climate.inRange", { percent }));
    parts.push(t("climate.figures", figures));
  } else {
    parts.push(late ? t("climate.figuresSince", { ...figures, date: since }) : t("climate.figures", figures));
  }
  if (f.swing && f.swing.value > 0) {
    const value = valueText(f.swing.value, unit);
    parts.push(
      climate.period === "24h"
        ? t("climate.swingAt", { value, time: shortTime(hass, f.swing.at) })
        : t("climate.swingOn", { value, date: shortDate(hass, f.swing.at) }),
    );
  }
  return parts.join(" ");
}

/** One short line for the humidor's card: "7 days: 94% in range", and that paused time is left out. */
export function cardLine(climate: HumidorClimate): string {
  const h = climate.humidity?.figures;
  if (!h) return "";
  const left = climate.paused ? ` · ${t("pause.leftOutShort")}` : "";
  if (h.in_range != null) return t("climate.cardInRange", { percent: Math.round(h.in_range) }) + left;
  const unit = climate.humidity!.unit;
  return t("climate.cardRange", { range: `${valueText(h.min, unit, 0)}–${valueText(h.max, unit, 0)}` }) + left;
}

/** Why a sensor has nothing to show, in words. */
export function sensorProblem(sensor: SensorClimate, period: ClimatePeriod): string {
  switch (sensor.status) {
    case "no_statistics":
      return period === "24h" || period === "7d"
        ? t("climate.noHistory", { entity: sensor.entity_id })
        : t("climate.noStatistics", { entity: sensor.entity_id });
    case "no_data":
      return t("climate.noHistoryYet", { entity: sensor.entity_id });
    default:
      return "";
  }
}
