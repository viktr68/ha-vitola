// Which stick of a cigar to smoke first, as the picker chooses (SPEC §9c, picker.py `_stick_key`).

import type { AgingState } from "./aging";

export interface Stick {
  state: AgingState | null;
  /** The day it started resting (ISO). */
  since: string;
  boxed: boolean;
  /** Humidor, shelf, compartment and id: only to settle a tie. */
  where: string;
}

/** The end of the window first. */
const STATE_ORDER: (AgingState | null)[] = ["past", "closing", "ready", null, "resting", "fresh"];

/** Sort order: aging state, then the oldest, then loose sticks before opening a box. */
export const smokeFirst = (a: Stick, b: Stick): number =>
  STATE_ORDER.indexOf(a.state) - STATE_ORDER.indexOf(b.state) ||
  a.since.localeCompare(b.since) ||
  Number(a.boxed) - Number(b.boxed) ||
  a.where.localeCompare(b.where);
