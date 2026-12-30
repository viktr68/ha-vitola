// A humidor's door (SPEC §5a): openings from history, in words, and whether it is open now.

import type { Hass, Humidor } from "./api";
import type { ClimatePeriod, ClimateStatus } from "./climate-api";
import { t, type Key } from "./i18n/index.ts";
import type { Recovery, Visit } from "./recovery";

export interface DoorFigures {
  /** Openings that started inside the period (or since data_from). */
  count: number;
  longest_seconds: number;
  open_seconds: number;
  /** When the door's raw history starts (the period's start, or later after the recorder's purge). */
  data_from: string;
  /** Days from data_from to the end. */
  days: number;
}

export interface DoorClimate {
  entity_id: string;
  status: ClimateStatus;
  /** [opened ms, closed ms], clipped to the period. */
  openings: [number, number][];
  figures: DoorFigures | null;
  /** Openings close together as visits, and how fast the humidity was back after them (SPEC §13.1); empty and
   *  null without a humidity sensor or its history. */
  visits?: Visit[];
  recovery?: Recovery | null;
}

const PERIOD_WORDS: Record<ClimatePeriod, Key> = {
  "24h": "climate.last24h",
  "7d": "climate.last7d",
  "30d": "climate.last30d",
  "1y": "climate.last1y",
};

/** 45 s, 6 min, 1 h 20 min. */
export function durationText(seconds: number): string {
  if (seconds < 60) return t("door.seconds", { n: Math.round(seconds) });
  const minutes = Math.round(seconds / 60);
  if (minutes < 60) return t("door.minutes", { n: minutes });
  return t("door.hours", { h: Math.floor(minutes / 60), m: minutes % 60 });
}

/** "The door was opened 14 times in the last 7 days. About 2 a day. Longest open: 6 min." */
export function doorText(
  hass: Hass,
  door: DoorClimate,
  period: ClimatePeriod,
  start: string,
  graphs: boolean,
): string {
  const f = door.figures;
  if (!f) return t("door.noHistory", { entity: door.entity_id });
  const lang = hass.locale?.language || hass.language;
  const late = new Date(f.data_from).getTime() - new Date(start).getTime() > 2 * 3_600_000;
  const span = late
    ? t("door.spanSince", { date: new Date(f.data_from).toLocaleDateString(lang, { month: "short", day: "numeric" }) })
    : t(PERIOD_WORDS[period]);
  if (!f.count) return t("door.notOpened", { span });
  const parts = [t("door.opened", { count: f.count, span })];
  if (f.days >= 2) {
    const perDay = new Intl.NumberFormat(lang, { maximumFractionDigits: f.count / f.days < 10 ? 1 : 0 }).format(
      f.count / f.days,
    );
    parts.push(t("door.perDay", { perDay }));
  }
  if (f.longest_seconds > 0) parts.push(t("door.longest", { duration: durationText(f.longest_seconds) }));
  if (graphs) parts.push(t("door.marked"));
  return parts.join(" ");
}

/** Whether the humidor's linked door sensor says open right now. */
export function doorOpen(states: Record<string, { state: string }>, h: Humidor): boolean {
  return Boolean(h.door_entity) && states[h.door_entity!]?.state === "on";
}
