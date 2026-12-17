// Compare by rest (SPEC §9j): a cigar's reviews ordered by how long the stick had rested.
// Pure data, no Lit, so node --test can run it.

import type { Flavor, Purchase, Review, Third } from "./api";
import { restingSince } from "./format.ts";

export interface RestColumn {
  review: Review;
  /** Days from the purchase's rest start to the smoke; null when there is no purchase. */
  restDays: number | null;
  /** Days from the purchase's box date to the smoke; null without one. */
  boxDays: number | null;
}

const DAY = 86_400_000;
const pad = (n: number) => String(n).padStart(2, "0");

/** The local calendar date (YYYY-MM-DD) of a stored UTC time. */
export function localDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso.slice(0, 10);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

/** Whole days from one date (YYYY-MM-DD) to another, never below 0. */
export function daysFrom(from: string, to: string): number {
  const a = Date.UTC(+from.slice(0, 4), +from.slice(5, 7) - 1, +from.slice(8, 10));
  const b = Date.UTC(+to.slice(0, 4), +to.slice(5, 7) - 1, +to.slice(8, 10));
  return Math.max(0, Math.round((b - a) / DAY));
}

/** People who reviewed (by smoked_by); reviews with no one count as nobody. */
export const reviewers = (reviews: Review[]): Set<string> =>
  new Set(reviews.map((r) => r.smoked_by).filter((x): x is string => !!x));

/**
 * The columns: shortest rest first, same rest by date smoked; unknown rest last, by date.
 * `onlyUser` keeps the reviews that user smoked.
 */
export function restColumns(
  reviews: Review[],
  purchaseOf: (id: string) => Purchase | undefined,
  onlyUser?: string | null,
): RestColumn[] {
  const columns = reviews
    .filter((r) => !onlyUser || r.smoked_by === onlyUser)
    .map((review): RestColumn => {
      const p = review.purchase_id ? purchaseOf(review.purchase_id) : undefined;
      const smoked = localDate(review.started_at);
      return {
        review,
        restDays: p ? daysFrom(restingSince(p), smoked) : null,
        boxDays: p?.box_date ? daysFrom(p.box_date, smoked) : null,
      };
    });
  return columns.sort((a, b) => {
    if ((a.restDays == null) !== (b.restDays == null)) return a.restDays == null ? 1 : -1;
    if (a.restDays != null && b.restDays != null && a.restDays !== b.restDays) return a.restDays - b.restDays;
    return a.review.started_at.localeCompare(b.review.started_at);
  });
}

/** Points for the score-against-rest chart: columns with both a rest and a score, by rest. */
export const scorePoints = (columns: RestColumn[]): RestColumn[] =>
  columns.filter((c) => c.restDays != null && c.review.score != null);

/** The strongest flavors of a third, strongest first; ties keep the order they were tapped in. */
export function topFlavors(third: Third | undefined, n = 3): Flavor[] {
  return [...(third?.flavors ?? [])].sort((a, b) => b.intensity - a.intensity).slice(0, n);
}

/** The first non-empty line of a summary. */
export const firstLine = (text: string | null | undefined): string =>
  (text ?? "").split(/\r?\n/).map((s) => s.trim()).find(Boolean) ?? "";
