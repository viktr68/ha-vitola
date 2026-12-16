// Stock count (SPEC §4b): records, websocket calls, and the rules the screens share with the server.

import type { Cigar, Hass, Holding, Humidor, Index, Purchase } from "./api";
import { cigarName, t } from "./format";

export type FewerAction = "smoked" | "given_away" | "moved" | "written_off";
export type MoreAction = "moved_here" | "still_here" | "quantity";
export type TakeBack = "smoked" | "given_away" | "written_off";

/** One reason for part of a difference. */
export interface CountPart {
  action: FewerAction | MoreAction;
  quantity: number;
  on?: string | null;
  to?: string | null;
  reason?: "lost" | "damaged" | "unknown" | null;
  humidor_id?: string | null;
  shelf?: string | null;
  compartment?: string | null;
  holding_id?: string | null;
  purchase_id?: string | null;
  from?: TakeBack | null;
}

export interface CountRow {
  id: string;
  shelf: string | null;
  compartment: string | null;
  cigar_id: string;
  expected: number;
  holdings: Record<string, number>;
  counted: number | null;
  found: boolean;
  resolutions: CountPart[];
}

export interface CountDifference {
  row_id: string;
  cigar_id: string;
  cigar: string;
  shelf: string | null;
  compartment: string | null;
  expected: number;
  counted: number;
  found: boolean;
  moved_in: number;
  resolutions: (CountPart & { humidor?: string | null; from_spot?: { humidor: string | null; shelf: string | null; compartment: string | null } })[];
}

export interface StockCount {
  id: string;
  humidor_id: string;
  humidor_name: string;
  shelf: string | null;
  status: "open" | "applied" | "undone";
  step: number;
  started_at: string;
  started_by: string | null;
  updated_at: string;
  rows: CountRow[];
  applied_at: string | null;
  applied_by: string | null;
  applied_by_name: string | null;
  rows_checked: number;
  differences: CountDifference[];
  undone_at: string | null;
}

export interface CountChange {
  row_id: string | null;
  shelf: string | null;
  compartment: string | null;
  cigar_id: string;
  cigar: string;
  before: number;
  after: number;
}

export interface CountView {
  count: StockCount;
  changed: CountChange[];
}

export const countApi = {
  start: (hass: Hass, humidor_id: string, shelf: string | null) =>
    hass.callWS<CountView>({ type: "vitola/count/start", humidor_id, shelf }),
  get: (hass: Hass, count_id: string) => hass.callWS<CountView>({ type: "vitola/count/get", count_id }),
  set: (
    hass: Hass,
    count_id: string,
    rows: { id: string; counted?: number | null; resolutions?: CountPart[] }[],
    step?: number,
  ) => hass.callWS<CountView>({ type: "vitola/count/set", count_id, rows, ...(step != null ? { step } : {}) }),
  addRow: (hass: Hass, count_id: string, shelf: string | null, compartment: string | null, cigar_id: string, counted: number) =>
    hass.callWS<CountView>({ type: "vitola/count/add_row", count_id, shelf, compartment, cigar_id, counted }),
  removeRow: (hass: Hass, count_id: string, row_id: string) =>
    hass.callWS<CountView>({ type: "vitola/count/remove_row", count_id, row_id }),
  refresh: (hass: Hass, count_id: string) => hass.callWS<CountView>({ type: "vitola/count/refresh", count_id }),
  discard: (hass: Hass, count_id: string) => hass.callWS<void>({ type: "vitola/count/discard", count_id }),
  apply: (hass: Hass, count_id: string) => hass.callWS<StockCount>({ type: "vitola/count/apply", count_id }),
  undo: (hass: Hass, count_id: string) => hass.callWS<StockCount>({ type: "vitola/count/undo", count_id }),
};

// ----- reading ---------------------------------------------------------------------

export const countsOf = (index: Index, humidorId: string): StockCount[] =>
  (index.data.counts ?? []).filter((c) => c.humidor_id === humidorId);

export const openCountOf = (index: Index, humidorId: string): StockCount | undefined =>
  countsOf(index, humidorId).find((c) => c.status === "open");

export const lastCountOf = (index: Index, humidorId: string): StockCount | undefined =>
  countsOf(index, humidorId)
    .filter((c) => c.status === "applied")
    .sort((a, b) => (b.applied_at ?? "").localeCompare(a.applied_at ?? ""))[0];

/** The most recent applied count anywhere: the only one that can be undone. */
export const latestApplied = (index: Index): StockCount | undefined =>
  (index.data.counts ?? [])
    .filter((c) => c.status === "applied")
    .sort((a, b) => (b.applied_at ?? "").localeCompare(a.applied_at ?? ""))[0];

export function spotText(shelf: string | null, compartment: string | null, humidor?: Humidor): string {
  if (!shelf) return humidor && !humidor.shelves.length ? t("count.inHumidor") : t("count.outsideShelf");
  return compartment ? `${shelf} · ${compartment}` : shelf;
}

export const scopeText = (c: StockCount): string => (c.shelf ? t("count.shelfScope", { shelf: c.shelf }) : t("count.wholeHumidor"));

/** "3 months ago", "yesterday", "today". */
export function agoText(hass: Hass, iso: string | null): string {
  if (!iso) return "";
  const days = Math.floor((Date.now() - new Date(iso).getTime()) / 86_400_000);
  const rtf = new Intl.RelativeTimeFormat(hass.locale?.language || hass.language, { numeric: "auto" });
  if (days < 1) return t("count.today");
  if (days < 14) return rtf.format(-days, "day");
  if (days < 60) return rtf.format(-Math.floor(days / 7), "week");
  if (days < 730) return rtf.format(-Math.floor(days / 30.44), "month");
  return rtf.format(-Math.floor(days / 365), "year");
}

// ----- steps ----------------------------------------------------------------------------

export interface Step {
  shelf: string | null;
  compartment: string | null;
}

const sameSpot = (a: Step, b: Step) => a.shelf === b.shelf && a.compartment === b.compartment;

/** The spots to walk, in the humidor's order (SPEC §9g). */
export function stepsOf(h: Humidor, count: StockCount): Step[] {
  const steps: Step[] = [];
  const shelves = count.shelf ? [count.shelf] : h.shelves;
  for (const shelf of shelves) {
    const compartments = h.compartments?.[shelf] ?? [];
    if (!compartments.length || count.rows.some((r) => r.shelf === shelf && !r.compartment)) {
      steps.push({ shelf, compartment: null });
    }
    compartments.forEach((compartment) => steps.push({ shelf, compartment }));
  }
  if (!count.shelf) steps.push({ shelf: null, compartment: null });
  // Rows on a spot the humidor no longer has (renamed) still get counted.
  for (const r of count.rows) {
    const spot = { shelf: r.shelf, compartment: r.compartment };
    if (!steps.some((s) => sameSpot(s, spot))) steps.push(spot);
  }
  return steps;
}

export const rowsAt = (count: StockCount, step: Step): CountRow[] =>
  count.rows.filter((r) => sameSpot(r, step));

export const inScope = (count: StockCount, humidorId: string, shelf: string | null): boolean =>
  humidorId === count.humidor_id && (count.shelf == null || shelf === count.shelf);

// ----- differences (the same rules as stockcount.py) ---------------------------------------------

/** Sticks each row receives from moves inside this count, by row id. */
export function incoming(count: StockCount): Map<string, number> {
  const out = new Map<string, number>();
  for (const row of count.rows) {
    if (row.counted == null || row.counted >= row.expected) continue;
    for (const part of row.resolutions) {
      if (part.action !== "moved" || part.humidor_id !== count.humidor_id) continue;
      const shelf = part.shelf || null;
      const compartment = shelf ? part.compartment || null : null;
      if (!inScope(count, count.humidor_id, shelf)) continue;
      const target = count.rows.find((r) => r.cigar_id === row.cigar_id && r.shelf === shelf && r.compartment === compartment);
      if (target && target !== row) out.set(target.id, (out.get(target.id) ?? 0) + (part.quantity || 0));
    }
  }
  return out;
}

/** Below 0: sticks missing; above 0: extra; what the row's reasons must explain. */
export const need = (row: CountRow, moved: Map<string, number>): number =>
  row.counted == null ? 0 : row.counted - row.expected - (moved.get(row.id) ?? 0);

export const FEWER: FewerAction[] = ["smoked", "given_away", "moved", "written_off"];
export const MORE: MoreAction[] = ["moved_here", "still_here", "quantity"];

const ACTION_KEYS = {
  smoked: "count.actionSmoked",
  given_away: "count.actionGivenAway",
  moved: "count.actionMoved",
  written_off: "count.actionWrittenOff",
  moved_here: "count.actionMovedHere",
  still_here: "count.actionStillHere",
  quantity: "count.actionQuantity",
} as const;

/** A count reason's label ("Smoked", "Moved here"), in the current language. */
export const actionLabel = (action: string): string =>
  action in ACTION_KEYS ? t(ACTION_KEYS[action as keyof typeof ACTION_KEYS]) : action;

/** A write-off reason as a choice ("Lost"). */
export function reasonLabel(reason: string): string {
  if (reason === "lost") return t("count.reasonLost");
  if (reason === "damaged") return t("count.reasonDamaged");
  if (reason === "unknown") return t("count.reasonUnknown");
  return reason;
}

/** A write-off reason inside a sentence ("lost"). */
export function reasonText(reason: string): string {
  if (reason === "lost") return t("count.reasonLostInline");
  if (reason === "damaged") return t("count.reasonDamagedInline");
  if (reason === "unknown") return t("count.reasonUnknownInline");
  return reason;
}

/** Holdings of a cigar outside the count, biggest first: where extra sticks may have come from. */
export function sourcesFor(index: Index, count: StockCount, cigarId: string): Holding[] {
  return index
    .holdingsOf(cigarId)
    .filter((h) => !inScope(count, h.humidor_id, h.shelf))
    .sort((a, b) => b.quantity - a.quantity);
}

export const purchasesOf = (index: Index, cigarId: string): Purchase[] =>
  index.data.purchases
    .filter((p) => p.cigar_id === cigarId)
    .sort((a, b) => (b.received_on ?? b.created_at).localeCompare(a.received_on ?? a.created_at));

/** How many sticks of a purchase can be taken back from smoked / given away / written off. */
export function takeBackAvailable(index: Index, p: Purchase, from: TakeBack): number {
  if (from === "smoked") return p.smoked_count - index.data.reviews.filter((r) => r.purchase_id === p.id).length;
  if (from === "given_away") return p.given_away_count;
  return p.written_off_count ?? 0;
}

/** The likeliest reason for a difference (SPEC §4b). */
export function defaultParts(index: Index, count: StockCount, row: CountRow, n: number): CountPart[] {
  if (n < 0) return [{ action: "smoked", quantity: -n }];
  if (n === 0) return [];
  const source = sourcesFor(index, count, row.cigar_id)[0];
  if (source) return [{ action: "moved_here", quantity: n, holding_id: source.id }];
  const own = Object.keys(row.holdings)
    .map((id) => index.holdings.get(id)?.purchase_id)
    .find(Boolean);
  return [{ action: "quantity", quantity: n, purchase_id: own ?? purchasesOf(index, row.cigar_id)[0]?.id ?? null }];
}

/** Whether a row's reasons fit its difference: right kind and the right number of sticks. */
export function partsFit(row: CountRow, n: number): boolean {
  if (n === 0) return true;
  const allowed: string[] = n < 0 ? FEWER : MORE;
  return (
    row.resolutions.length > 0 &&
    row.resolutions.every((p) => allowed.includes(p.action) && p.quantity >= 1) &&
    row.resolutions.reduce((s, p) => s + p.quantity, 0) === Math.abs(n)
  );
}

export const cigarText = (c: Cigar | undefined): string => cigarName(c);
