// Pace (SPEC §4a): how long a cigar's stock lasts at the household's rate of
// smoking it from stock. The same rule as custom_components/vitola/pace.py.

import type { VitolaData } from "./api";
import { restStart, spanText } from "./aging.ts";
import { t } from "./format.ts";

/** Smokes are counted over the last 12 months, or since the cigar's first stock, at least 30 days. */
const PACE_DAYS = 365;
const MIN_PACE_DAYS = 30;
const DAY = 86_400_000;

const localIso = (d: Date): string =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const dayNumber = (iso: string): number => Math.round(new Date(iso + "T00:00:00").getTime() / DAY);

export interface Pace {
  sticks: number;
  smokes: number;
  spanDays: number;
  /** Null when there is no pace (no smokes from stock in the span, or nothing left). */
  daysLeft: number | null;
}

export function pace(
  data: Pick<VitolaData, "purchases" | "holdings" | "reviews">,
  cigarId: string,
  now: Date = new Date(),
): Pace {
  const today = dayNumber(localIso(now));
  const purchases = data.purchases.filter((p) => p.cigar_id === cigarId);
  const ids = new Set(purchases.map((p) => p.id));
  const sticks = data.holdings.filter((h) => ids.has(h.purchase_id)).reduce((n, h) => n + h.quantity, 0);
  let spanDays = PACE_DAYS;
  if (purchases.length) {
    const first = Math.min(...purchases.map((p) => dayNumber(restStart(p))));
    spanDays = Math.min(PACE_DAYS, Math.max(MIN_PACE_DAYS, today - first));
  }
  const smokes = data.reviews.filter((r) => {
    if (r.cigar_id !== cigarId || !r.purchase_id) return false;
    const when = r.started_at || r.created_at;
    if (!when) return false;
    const day = dayNumber(when.length === 10 ? when : localIso(new Date(when)));
    return day > today - spanDays && day <= today;
  }).length;
  const daysLeft = smokes && sticks ? Math.round((sticks * spanDays) / smokes) : null;
  return { sticks, smokes, spanDays, daysLeft };
}

/** "About 14 months at your pace", or why there is none; empty with nothing in stock. */
export function paceText(p: Pace): string {
  if (!p.sticks) return "";
  if (p.daysLeft == null) return t("pace.none");
  return t("pace.left", { span: spanText(Math.max(1, p.daysLeft)) });
}
