// Aging goals and "ready to smoke" (SPEC §4a). The same date maths as
// custom_components/vitola/aging.py, so the panel needs no extra round trip.

import { html, nothing, type TemplateResult } from "lit";
import type { Cigar, Hass, Purchase, Settings } from "./api";
import { dateText, enumLabel, restingText, t } from "./format";
import type { Key } from "./i18n/index.ts";

export const GOAL_UNITS = ["days", "weeks", "months"] as const;
export type GoalUnit = (typeof GOAL_UNITS)[number];
export type AgingState = "fresh" | "resting" | "ready";

/** The first two weeks are "fresh" (shipping shock), or the whole goal when shorter. */
const FRESH_DAYS = 14;
const DAY = 86_400_000;

export interface Goal {
  aging_goal: number | null;
  aging_goal_unit: GoalUnit;
}

const parse = (iso: string): Date => new Date(iso + "T00:00:00");
const iso = (d: Date): string =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const daysBetween = (a: Date, b: Date): number => Math.round((b.getTime() - a.getTime()) / DAY);
const today = (): Date => parse(iso(new Date()));

/** start + goal. Months are calendar months, clamped to the month's end. */
export function addGoal(start: Date, amount: number, unit: string): Date {
  if (unit === "days" || unit === "weeks") {
    const d = new Date(start);
    d.setDate(d.getDate() + amount * (unit === "weeks" ? 7 : 1));
    return d;
  }
  const months = start.getMonth() + amount;
  const year = start.getFullYear() + Math.floor(months / 12);
  const month = months % 12;
  const last = new Date(year, month + 1, 0).getDate();
  return new Date(year, month, Math.min(start.getDate(), last));
}

/** When resting started: into humidor, else received, else ordered, else saved. */
export const restStart = (p: Purchase): string =>
  p.into_humidor_on || p.received_on || p.ordered_on || p.created_at.slice(0, 10);

export function readyOn(p: Purchase): string | null {
  if (!p.aging_goal) return null;
  return iso(addGoal(parse(restStart(p)), p.aging_goal, p.aging_goal_unit || "months"));
}

export function agingState(p: Purchase): AgingState | null {
  const ready = readyOn(p);
  if (!ready) return null;
  const now = today();
  if (now >= parse(ready)) return "ready";
  return daysBetween(parse(restStart(p)), now) < FRESH_DAYS ? "fresh" : "resting";
}

const SPAN_KEYS: Record<string, Key> = {
  days: "aging.days",
  weeks: "aging.weeks",
  months: "aging.months",
  years: "aging.years",
};

const UNIT_KEYS: Record<GoalUnit, Key> = { days: "aging.unitDays", weeks: "aging.unitWeeks", months: "aging.unitMonths" };

/** "2 weeks", "1 month", "5 days" */
export function goalText(amount: number, unit: string): string {
  if (SPAN_KEYS[unit]) return t(SPAN_KEYS[unit], { count: amount });
  const one = unit.replace(/s$/, "");
  return `${amount} ${amount === 1 ? one : unit}`;
}

/** "3 weeks", "4 months", "1 year 2 months": a span of days, roughly. */
export function spanText(days: number): string {
  if (days >= 365) {
    const years = Math.floor(days / 365);
    const months = Math.floor((days - years * 365) / 30.44);
    return months
      ? t("aging.yearsMonths", { years: goalText(years, "years"), months: goalText(months, "months") })
      : goalText(years, "years");
  }
  if (days >= 60) return goalText(Math.floor(days / 30.44), "months");
  if (days >= 14) return goalText(Math.floor(days / 7), "weeks");
  return goalText(days, "days");
}

/** The goal a new purchase of this cigar gets: the cigar's, else Settings', else none. */
export function defaultGoal(cigar: Partial<Cigar> | undefined, settings: Settings): Goal {
  if (cigar?.aging_goal) return { aging_goal: cigar.aging_goal, aging_goal_unit: cigar.aging_goal_unit ?? "months" };
  if (settings.default_aging_goal)
    return { aging_goal: settings.default_aging_goal, aging_goal_unit: settings.default_aging_goal_unit ?? "weeks" };
  return { aging_goal: null, aging_goal_unit: "months" };
}

/** The line after a purchase's badge: "since Mar 1 · rested 4 months", "ready on Jul 1, 3 months left". */
export function agingText(hass: Hass, p: Purchase): string {
  const now = today();
  const rested = Math.max(0, daysBetween(parse(restStart(p)), now));
  const restedText = rested === 0 ? t("aging.intoHumidorToday") : t("aging.rested", { span: spanText(rested) });
  const box = p.box_date
    ? ` · ${t("aging.boxAge", { span: spanText(Math.max(0, daysBetween(parse(p.box_date), now))) })}`
    : "";
  const ready = readyOn(p);
  if (!ready) return `${restingText(p)}${box}`;
  const goal = goalText(p.aging_goal!, p.aging_goal_unit);
  const left = daysBetween(now, parse(ready));
  // Shown after the state badge, so it doesn't say "ready" twice.
  if (left <= 0) return t("aging.readySince", { date: dateText(hass, ready), rested: restedText, goal }) + box;
  return t("aging.readyOn", { date: dateText(hass, ready), left: spanText(left), rested: restedText, goal }) + box;
}

/** A small state badge, or nothing for a purchase with no goal. */
export function agingBadge(state: AgingState | null): TemplateResult | typeof nothing {
  return state ? html`<span class="aging ${state}">${enumLabel("agingState", state)}</span>` : nothing;
}

/** The best state among a cigar's purchases with sticks: ready beats resting beats fresh. */
export function bestState(states: (AgingState | null)[]): AgingState | null {
  for (const s of ["ready", "resting", "fresh"] as AgingState[]) if (states.includes(s)) return s;
  return null;
}

/**
 * A goal input: a number and a unit, in one field. `onChange` gets the new
 * goal; an empty number is "no goal".
 */
export function goalField(
  title: string,
  goal: { amount: string; unit: string },
  onChange: (amount: string, unit: string) => void,
  placeholder = t("common.none"),
): TemplateResult {
  return html`<label class="field goal">
    ${title}
    <span class="goal-row">
      <input
        type="number"
        inputmode="numeric"
        min="1"
        step="1"
        placeholder=${placeholder}
        .value=${goal.amount}
        @input=${(e: InputEvent) => onChange((e.target as HTMLInputElement).value, goal.unit)}
      />
      <select
        aria-label=${t("aging.unit")}
        @change=${(e: Event) => onChange(goal.amount, (e.target as HTMLSelectElement).value)}
      >
        ${GOAL_UNITS.map((u) => html`<option value=${u} ?selected=${goal.unit === u}>${t(UNIT_KEYS[u])}</option>`)}
      </select>
    </span>
  </label>`;
}

/** A goal input's text back to stored values. */
export function goalValues(amount: string, unit: string): Goal {
  const n = parseInt(amount, 10);
  return { aging_goal: n > 0 ? n : null, aging_goal_unit: (GOAL_UNITS as readonly string[]).includes(unit) ? (unit as GoalUnit) : "months" };
}
