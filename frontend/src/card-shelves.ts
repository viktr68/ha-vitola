// Which lines the humidor card shows (SPEC §9a): at most `rows` cigars over all shelves,
// a folded shelf as its name and stick count only.

import type { ShelfLayout } from "./layout";
import { shelfCount } from "./shelf-fold.ts";

/** A shelf as the card draws it; `sticks` counts all of it, also what was cut. */
export type CutShelf = ShelfLayout & { folded?: boolean; sticks?: number };

/** The `rows` option as a number of lines; not set (or not a number): every line. */
export function rowLimit(rows: unknown): number {
  const n = Math.round(Number(rows));
  return n >= 1 ? Math.min(n, 50) : Infinity;
}

/**
 * The shelves with at most `limit` lines, and how many cigars that left out. A shelf or
 * compartment past the cut is left out, heading and all. A folded shelf uses no lines, so
 * one that shows always has room for a line when it is unfolded.
 */
export function cutShelves(
  layout: ShelfLayout[],
  limit: number,
  isFolded: (shelf: string) => boolean = () => false,
): { shelves: CutShelf[]; more: number } {
  let left = limit;
  let more = 0;
  const take = <T>(lines: T[]): T[] => {
    const shown = lines.slice(0, left);
    left -= shown.length;
    more += lines.length - shown.length;
    return shown;
  };
  const shelves: CutShelf[] = [];
  for (const s of layout) {
    const show = left > 0;
    const sticks = shelfCount(s);
    if (show && sticks && isFolded(s.name)) {
      shelves.push({ ...s, sticks, folded: true });
      continue;
    }
    const loose = take(s.loose);
    const compartments = s.compartments.flatMap((c) => {
      const room = left > 0;
      const lines = take(c.lines);
      return room ? [{ ...c, lines }] : [];
    });
    if (show) shelves.push({ ...s, sticks, loose, compartments });
  }
  return { shelves, more };
}
