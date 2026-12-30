// Your year (SPEC §9i): what `vitola/year` returns. Scores are on the user's scale.

import type { Hass } from "./api";
import { dayOf, type Moment } from "./profile.ts";

export interface YearPerson {
  user_id: string | null;
  guest_id: string | null;
  smokes: number;
}

export interface YearData {
  /** Years to offer, newest first. */
  years: number[];
  year: number | null;
  score_scale: number;
  smokes: number;
  minutes?: number;
  timed?: number;
  untimed?: number;
  /** Smokes per month, January first. */
  months?: number[];
  busiest_month?: { month: number; smokes: number } | null;
  top_scored?: { cigar_id: string; review_id: string; score: number; date: string } | null;
  most_smoked?: { cigar_id: string; smokes: number; average_score: number | null } | null;
  new_brands?: string[];
  new_countries?: string[];
  favorite_place?: { place_id: string; name: string; smokes: number } | null;
  longest_rested?: { cigar_id: string; review_id: string; days: number; date: string } | null;
  flavors?: { key: string; label: string; smokes: number }[];
  together?: { smokes: number; gatherings: number; people: YearPerson[] } | null;
}

export const yearApi = {
  get: (hass: Hass, year?: number) =>
    hass.callWS<YearData>(year ? { type: "vitola/year", year } : { type: "vitola/year" }),
};

const yearOf = (at: Moment): number => Number(dayOf(at).slice(0, 4));

/** Years the Stats link can offer without asking the server: past years with my smokes, this year from 1 December. */
export function yearsFromReviews(
  reviews: { smoked_by: string | null; created_by: string | null; started_at: string; cigar_id?: string | null; blind?: unknown }[],
  userId: string | undefined,
  now = new Date(),
): number[] {
  const years = new Set<number>();
  for (const r of reviews) {
    if ((r.smoked_by || r.created_by) !== userId || !r.started_at || (r.blind && !r.cigar_id)) continue; // blind, not yet revealed
    const y = yearOf(r.started_at);
    if (y < yearOf(now)) years.add(y);
  }
  if (dayOf(now).slice(5, 7) === "12") years.add(yearOf(now));
  return [...years].sort((a, b) => b - a);
}
