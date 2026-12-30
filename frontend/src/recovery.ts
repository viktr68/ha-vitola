// Recovery (SPEC §13.1): how fast a humidor's humidity is back after its door closed, in words, for the
// Climate screen and for an opening tapped on its graph.

import { valueText } from "./climate-api.ts";
import { durationText } from "./door.ts";
import { t, type Key } from "./i18n/index.ts";

/** Why a visit was not measured. */
export type NotMeasured = "no_mark" | "interrupted" | "left_open" | "paused" | "humidification" | "calibrated" | "no_reading";

/** Openings close together, and what they did to the humidity. */
export interface Visit {
  /** First opening to last closing, ms. */
  from: number;
  until: number;
  /** How long the door was open in all. */
  open_seconds: number;
  /** waiting: too recent to tell. */
  result: "back" | "not_back" | "waiting" | NotMeasured;
  /** How far the humidity moved, % points; minus for a fall. Only for back and not_back. */
  change: number | null;
  /** From the door closing until the humidity was back. */
  minutes: number | null;
}

export interface Recovery {
  /** The median over the measured visits; null while there are fewer than `needed`. */
  minutes: number | null;
  typical_change: number | null;
  slowest: number | null;
  visits: number;
  measured: number;
  needed: number;
  not_back: number;
  not_measured: Partial<Record<NotMeasured, number>>;
  data_from: string;
  /** The recovery time sensor's own average a month ago, minutes. */
  month_ago: number | null;
  trend: "slower" | "faster" | null;
}

/** The longest wait: a visit not back by then counts as this long. */
const LONGEST_MINUTES = 360;

const WHY: Record<Exclude<NotMeasured, "no_mark">, Key> = {
  interrupted: "recovery.whyInterrupted",
  left_open: "recovery.whyLeftOpen",
  paused: "recovery.whyPaused",
  humidification: "recovery.whyHumidification",
  calibrated: "recovery.whyCalibrated",
  no_reading: "recovery.whyNoReading",
};

/** "25 min"; never "0 s": the sensor doesn't report that often. */
const minutesText = (minutes: number): string => durationText(Math.max(1, minutes) * 60);
const percentText = (change: number): string => valueText(Math.abs(change), "%", 0);

/** "Back to normal about 25 min after the door closes (12 visits; typical dip 5%).", or how many visits are missing. */
export function recoveryText(r: Recovery): string {
  if (r.minutes == null) return t("recovery.notEnough", { measured: r.measured, needed: r.needed });
  const change = r.typical_change ?? 0;
  const params = {
    visits: r.measured,
    typical: t(change < 0 ? "recovery.typicalDip" : "recovery.typicalRise", { change: percentText(change) }),
  };
  const parts = [
    r.minutes >= LONGEST_MINUTES
      ? t("recovery.never", params)
      : t("recovery.figure", { ...params, duration: minutesText(r.minutes) }),
  ];
  if (r.trend && r.month_ago != null) {
    parts.push(t(r.trend === "slower" ? "recovery.slower" : "recovery.faster", { before: minutesText(r.month_ago) }));
  }
  return parts.join(" ");
}

/** What the figure leaves out, and what else moves it. `doorFrom`: since when the door line counts. */
export function recoveryNotes(r: Recovery, doorFrom?: string): string {
  const parts: string[] = [];
  if (r.not_back && r.minutes !== LONGEST_MINUTES) parts.push(t("recovery.longer", { count: r.not_back, visits: r.measured }));
  if (r.not_measured.no_mark) parts.push(t("recovery.noMark", { count: r.not_measured.no_mark, visits: r.visits }));
  const list = (Object.keys(WHY) as (keyof typeof WHY)[])
    .filter((why) => r.not_measured[why])
    .map((why) => `${r.not_measured[why]} × ${t(WHY[why])}`);
  if (list.length) parts.push(t("recovery.notMeasured", { list: list.join(", ") }));
  const from = new Date(r.data_from).getTime();
  if (doorFrom && from - new Date(doorFrom).getTime() > 86_400_000) {
    parts.push(t("recovery.lastDays", { count: Math.round((Date.now() - from) / 86_400_000) }));
  }
  parts.push(t("recovery.visit"));
  if (r.minutes != null) parts.push(t("recovery.moves"));
  return parts.join(" ");
}

/** "Open 2 min · fell 6% · back after 25 min", or why it was not measured. */
export function visitText(v: Visit): string {
  const parts = [t("recovery.open", { duration: durationText(v.open_seconds) })];
  if (v.result === "back" || v.result === "not_back") {
    const change = v.change ?? 0;
    parts.push(t(change < 0 ? "recovery.fell" : "recovery.rose", { change: percentText(change) }));
    parts.push(v.result === "back" ? t("recovery.back", { duration: minutesText(v.minutes ?? 0) }) : t("recovery.tapNotBack"));
  } else if (v.result === "waiting") {
    parts.push(t("recovery.tooSoon"));
  } else if (v.result === "no_mark") {
    parts.push(t("recovery.tapNoMark"));
  } else {
    parts.push(t("recovery.tapNotMeasured", { why: t(WHY[v.result]) }));
  }
  return parts.join(" · ");
}

/** The opening nearest to a time and at most `reach` ms from it, or null. */
export function openingNear(openings: [number, number][], at: number, reach: number): [number, number] | null {
  let best: [number, number] | null = null;
  let distance = reach;
  for (const o of openings) {
    const d = Math.max(o[0] - at, at - o[1], 0);
    if (d <= distance && (!best || d < distance)) {
      best = o;
      distance = d;
    }
  }
  return best;
}

/** The visit an opening is part of; none for one older than recovery looks back. */
export const visitOf = (visits: Visit[], [from, until]: [number, number]): Visit | undefined =>
  // An opening is cut at the period's start, its visit is not.
  visits.find((v) => v.from <= from && until <= v.until);
