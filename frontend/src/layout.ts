// What sits where in one humidor: shelves, their compartments, and the cigars on each.
// Shared by the panel's humidor cards and the dashboard card, so both read the same.

import { agingState, bestState, type AgingState } from "./aging";
import type { Humidor, Index } from "./api";
import { boxText } from "./boxed.ts";
import { corrected } from "./calibration";
import { cigarName } from "./format";
import { pauseOf } from "./pause.ts";
import { compartmentsOf } from "./spot";

export interface ShelfLine {
  cigarId: string;
  name: string;
  count: number;
  /** Best aging state among the line's purchases (SPEC §4a); null when none has a goal. */
  aging: AgingState | null;
  /** "Box · 14 of 20" when these sticks are in their box, which is a line of its own. */
  box?: string;
}

export interface ShelfLayout {
  /** The shelf's name; "" for sticks on no shelf. */
  name: string;
  /** Sticks on the shelf outside any compartment, by name. */
  loose: ShelfLine[];
  compartments: { name: string; lines: ShelfLine[] }[];
}

const sorted = (lines: Map<string, ShelfLine>) => [...lines.values()].sort((a, b) => a.name.localeCompare(b.name) || Number(!!a.box) - Number(!!b.box));

/** Every shelf in order (empty ones too), then "no shelf" when sticks sit there. */
export function humidorLayout(index: Index, h: Humidor): ShelfLayout[] {
  const shelves = new Map<string, Map<string, Map<string, ShelfLine>>>();
  for (const name of [...h.shelves, ""]) {
    const spots = new Map<string, Map<string, ShelfLine>>([["", new Map()]]);
    for (const c of compartmentsOf(h, name)) spots.set(c, new Map());
    shelves.set(name, spots);
  }
  for (const holding of index.holdingsIn(h.id)) {
    const cigar = index.cigarOf(holding);
    if (!cigar) continue;
    const shelf = shelves.get(holding.shelf ?? "") ?? shelves.get("")!;
    const spot = shelf.get(holding.compartment ?? "") ?? shelf.get("")!;
    const purchase = index.purchases.get(holding.purchase_id);
    const box = boxText(holding, purchase);
    const key = box ? `box ${holding.id}` : cigar.id;
    const line = spot.get(key) ?? { cigarId: cigar.id, name: cigarName(cigar), count: 0, aging: null, ...(box ? { box } : {}) };
    line.count += holding.quantity;
    line.aging = bestState([line.aging, purchase ? agingState(purchase) : null]);
    spot.set(key, line);
  }
  return [...shelves.entries()]
    .filter(([name, spots]) => name !== "" || spots.get("")!.size)
    .map(([name, spots]) => ({
      name,
      loose: sorted(spots.get("")!),
      compartments: [...spots.entries()].filter(([c]) => c !== "").map(([c, lines]) => ({ name: c, lines: sorted(lines) })),
    }));
}

/** Sticks in a humidor. */
export const humidorCount = (index: Index, h: Humidor): number =>
  index.holdingsIn(h.id).reduce((n, x) => n + x.quantity, 0);

/** Humidity reading (corrected) and whether it is outside the humidor's target range; never while its alerts are paused. */
export function humidityOf(states: Record<string, { state: string }>, h: Humidor): { value: number; out: boolean } | null {
  if (!h.humidity_entity) return null;
  const value = corrected(states[h.humidity_entity]?.state, h.humidity_offset, true);
  return { value, out: !isNaN(value) && !pauseOf(h) && (value < h.target_humidity_min || value > h.target_humidity_max) };
}

export function temperatureOf(
  states: Record<string, { state: string; attributes: Record<string, any> }>,
  h: Humidor,
): { value: number; unit: string } | null {
  if (!h.temperature_entity) return null;
  const state = states[h.temperature_entity];
  return { value: corrected(state?.state, h.temperature_offset, false), unit: state?.attributes.unit_of_measurement ?? "" };
}
