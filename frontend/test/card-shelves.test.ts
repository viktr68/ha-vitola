// The humidor card's lines, folds and Smoke one's stick (SPEC §9a). Run: npm test.
import { test } from "node:test";
import assert from "node:assert/strict";
import { cutShelves, rowLimit } from "../src/card-shelves.ts";
import { smokeFirst, type Stick } from "../src/smoke-first.ts";

const line = (name: string, count = 1) => ({ cigarId: name, name, count, aging: null });
const layout = [
  { name: "Upper", loose: [line("a", 2)], compartments: [{ name: "Left", lines: [line("b", 3), line("c")] }, { name: "Right", lines: [line("d")] }] },
  { name: "Middle", loose: [], compartments: [] },
  { name: "Lower", loose: [line("e", 5), line("f")], compartments: [] },
];
const names = (r: ReturnType<typeof cutShelves>) =>
  r.shelves.map((s) => [s.name, s.folded ? "folded" : [...s.loose, ...s.compartments.flatMap((c) => c.lines)].map((l) => l.name).join("")]);

test("rows: unset or no number is every line, and 50 at most", () => {
  assert.deepEqual([undefined, "x", 0, 1, "7", 80].map(rowLimit), [Infinity, Infinity, Infinity, 1, 7, 50]);
});

test("without rows every shelf shows, empty ones too", () => {
  const r = cutShelves(layout, Infinity);
  assert.deepEqual(names(r), [["Upper", "abcd"], ["Middle", ""], ["Lower", "ef"]]);
  assert.equal(r.more, 0);
  assert.deepEqual(r.shelves.map((s) => s.sticks), [7, 0, 6]);
});

test("shelves and compartments past the cut are left out and counted", () => {
  const r = cutShelves(layout, 3);
  assert.deepEqual(names(r), [["Upper", "abc"]]);
  assert.deepEqual(r.shelves[0].compartments.map((c) => c.name), ["Left"]);
  assert.equal(r.more, 3);
});

test("a folded shelf uses no rows and is not in the count of the rest", () => {
  const r = cutShelves(layout, 1, (s) => s === "Upper");
  assert.deepEqual(names(r), [["Upper", "folded"], ["Middle", ""], ["Lower", "e"]]);
  assert.equal(r.shelves[0].sticks, 7);
  assert.equal(r.more, 1);
});

test("a folded shelf past the cut is left out and counted, and an empty one never folds", () => {
  const r = cutShelves(layout, 4, (s) => s !== "Upper");
  assert.deepEqual(names(r), [["Upper", "abcd"]]);
  assert.equal(r.more, 2);
  assert.deepEqual(names(cutShelves(layout, Infinity, () => true))[1], ["Middle", ""]);
});

test("the stick to smoke: aging state, then the oldest, then loose before opening a box", () => {
  const stick = (s: Partial<Stick>): Stick => ({ state: "ready", since: "2026-01-01", boxed: false, where: "b", ...s });
  const first = (...sticks: Stick[]) => sticks.sort(smokeFirst)[0];
  const [box, loose] = [stick({ boxed: true, where: "a" }), stick({})];
  assert.equal(first(box, loose), loose);
  const older = stick({ boxed: true, since: "2025-01-01" });
  assert.equal(first(loose, older), older);
  const closing = stick({ boxed: true, state: "closing" });
  assert.equal(first(older, closing), closing);
});
