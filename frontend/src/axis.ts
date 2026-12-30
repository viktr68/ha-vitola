// The marks on a chart's upright axis: the bottom, the middle and a round top.

const roundUp = (value: number, steps: number[]): number => {
  if (value <= 0) return 1;
  const p = 10 ** Math.floor(Math.log10(value));
  for (const m of steps) if (value <= m * p) return m * p;
  return 10 * p;
};

/** A round top for the axis: 1, 2, 2.5 or 5 times a power of ten. */
export const niceMax = (value: number): number => roundUp(value, [1, 2, 2.5, 5, 10]);

/** A round top for counting whole things. Half of it is whole too, except of 1. */
export const wholeMax = (value: number): number => roundUp(Math.ceil(value), [1, 2, 4, 6, 10]);

/** Where the axis is marked. A count has no mark between two whole numbers: it would be labeled as one of them. */
export function axisMarks(lo: number, hi: number, whole = false): number[] {
  const mid = lo + (hi - lo) / 2;
  return whole && !Number.isInteger(mid) ? [lo, hi] : [lo, mid, hi];
}
