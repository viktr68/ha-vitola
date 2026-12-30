// Pausing a humidor's humidity alert (SPEC §13.2): the running pause, and the words for it and for the
// time its figures leave out. The sheet is pause-sheet.ts.

import type { Hass, Humidor } from "./api";
import { enumLabel, t, type Key } from "./i18n/index.ts";
import { dayOf, momentText, profileOf } from "./profile.ts";

export type PauseReason = "seasoning" | "calibrating" | "cleaning" | "other";
export const PAUSE_REASONS: readonly PauseReason[] = ["seasoning", "calibrating", "cleaning", "other"];

export interface Pause {
  /** UTC. */
  from: string;
  /** When it ends, or ended (UTC). */
  until: string;
  reason: PauseReason;
  /** null while it runs, then how it ended. */
  ended?: "expired" | "resumed" | null;
}

/** What a climate answer's figures leave out. */
export interface PausedTime {
  seconds: number;
  reasons: PauseReason[];
}

export type LengthUnit = "hours" | "days";

/** The length offered for each reason. */
export const OFFERED: Record<PauseReason, { n: number; unit: LengthUnit }> = {
  seasoning: { n: 14, unit: "days" },
  calibrating: { n: 24, unit: "hours" },
  cleaning: { n: 1, unit: "days" },
  other: { n: 1, unit: "days" },
};

const HOUR = 3_600_000;
export const SHORTEST_MS = HOUR;
export const LONGEST_MS = 60 * 24 * HOUR;
/** Calibrate asks for this long: the test takes a day, and saving ends the pause earlier. */
export const TEST_HOURS = 48;

export const pauseApi = {
  pause: (hass: Hass, humidor_id: string, reason: PauseReason, length: { hours?: number; days?: number; until?: string }) =>
    hass.callWS({ type: "vitola/humidors/pause", humidor_id, reason, ...length }),
  resume: (hass: Hass, humidor_id: string) => hass.callWS({ type: "vitola/humidors/resume", humidor_id }),
};

/** The pause a humidor is in now, or null. */
export function pauseOf(h: Pick<Humidor, "pauses">, now = Date.now()): Pause | null {
  const last = h.pauses?.[h.pauses.length - 1];
  return last && new Date(last.from).getTime() <= now && now < new Date(last.until).getTime() ? last : null;
}

/** Changes whenever the humidor's pauses do, to ask for its figures again. */
export function pausesKey(h: Pick<Humidor, "pauses">): string {
  const last = h.pauses?.[h.pauses.length - 1];
  return last ? `${h.pauses!.length} ${last.until} ${last.ended ?? ""}` : "";
}

/** "14:00" today, "Fri 14:00" within a week, else "Jan 12, 14:00". */
export function untilText(hass: Hass, iso: string, now = Date.now()): string {
  const p = profileOf(hass);
  const until = new Date(iso);
  const time: Intl.DateTimeFormatOptions = { hour: "numeric", minute: "2-digit" };
  const day: Intl.DateTimeFormatOptions =
    dayOf(until, p) === dayOf(now, p)
      ? {}
      : until.getTime() - now < 6 * 24 * HOUR
        ? { weekday: "short" }
        : { month: "short", day: "numeric" };
  return momentText(until, { ...day, ...time }, p);
}

/** "Alerts paused until Fri 14:00 · Seasoning" */
export const pauseLine = (hass: Hass, pause: Pause, now = Date.now()): string =>
  t("pause.line", { until: untilText(hass, pause.until, now), reason: enumLabel("pauseReason", pause.reason) });

const REASON_WORDS: Record<PauseReason, Key> = {
  seasoning: "pause.inSeasoning",
  calibrating: "pause.inCalibrating",
  cleaning: "pause.inCleaning",
  other: "pause.inOther",
};

/** The reason inside a sentence: "seasoning". */
export const reasonWord = (reason: PauseReason): string => t(REASON_WORDS[reason] ?? "pause.inOther");

/** Hours under two days, else days. */
function span(seconds: number, round: (n: number) => number): { days: boolean; count: number } {
  const hours = round(seconds / 3600);
  return hours < 48 ? { days: false, count: hours } : { days: true, count: round(seconds / 86_400) };
}

/** "2 days paused (seasoning) are left out." */
export function leftOutText(paused: PausedTime): string {
  const { days, count } = span(paused.seconds, (n) => Math.max(1, Math.round(n)));
  return t(days ? "pause.leftOutDays" : "pause.leftOutHours", { count, reasons: paused.reasons.map(reasonWord).join(", ") });
}

/** "Inside your target for the last 3 days without a break."; "" under an hour. Never says "ready". */
export function steadyText(since: string | null | undefined, now = Date.now()): string {
  if (!since) return "";
  const { days, count } = span((now - new Date(since).getTime()) / 1000, Math.floor);
  return count < 1 ? "" : t(days ? "pause.steadyDays" : "pause.steadyHours", { count });
}
