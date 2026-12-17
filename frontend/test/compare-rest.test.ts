// Compare by rest (SPEC §9j). Run: npm test.
import { test } from "node:test";
import assert from "node:assert/strict";
import { daysFrom, firstLine, localDate, restColumns, reviewers, scorePoints, topFlavors } from "../src/compare-rest.ts";

const purchase = (id: string, extra: Record<string, unknown> = {}) =>
  ({ id, into_humidor_on: null, received_on: null, ordered_on: null, created_at: "2025-01-01T10:00:00Z", box_date: null, ...extra }) as never;

// Noon UTC, so the local date is the same day in every time zone the test may run in (UTC−11…UTC+11).
const review = (id: string, day: string, extra: Record<string, unknown> = {}) =>
  ({ id, started_at: `${day}T12:00:00Z`, purchase_id: null, smoked_by: "anna", score: 80, summary: "", thirds: {}, ...extra }) as never;

const purchases = new Map([
  ["box", purchase("box", { into_humidor_on: "2025-03-01", received_on: "2025-02-20", box_date: "2024-09-01" })],
  ["single", purchase("single", { received_on: "2025-06-01" })],
  ["saved", purchase("saved")],
]);
const of = (id: string) => purchases.get(id);
const ids = (cols: { review: { id: string } }[]) => cols.map((c) => c.review.id).join(",");

test("days between dates, never below zero", () => {
  assert.equal(daysFrom("2025-03-01", "2025-03-01"), 0);
  assert.equal(daysFrom("2025-03-01", "2025-04-01"), 31);
  assert.equal(daysFrom("2025-03-30", "2025-03-31"), 1); // across a DST change
  assert.equal(daysFrom("2025-04-01", "2025-03-01"), 0);
  assert.equal(localDate("2025-05-04T12:00:00Z"), "2025-05-04");
});

test("rest runs from the purchase's rest start; box age from its box date", () => {
  const cols = restColumns(
    [
      review("a", "2025-09-01", { purchase_id: "box" }),
      review("b", "2025-07-01", { purchase_id: "single" }),
      review("c", "2025-01-11", { purchase_id: "saved" }),
    ],
    of,
  );
  const a = cols.find((c) => c.review.id === "a")!;
  assert.equal(a.restDays, 184); // from into_humidor_on, not received_on
  assert.equal(a.boxDays, 365);
  const b = cols.find((c) => c.review.id === "b")!;
  assert.equal(b.restDays, 30); // received_on when there is no into-humidor date
  assert.equal(b.boxDays, null);
  assert.equal(cols.find((c) => c.review.id === "c")!.restDays, 10); // the day it was saved
});

test("shortest rest first, same rest by date, unknown rest last by date", () => {
  const cols = restColumns(
    [
      review("long", "2026-03-01", { purchase_id: "box" }),
      review("lounge2", "2025-12-01"),
      review("short", "2025-03-15", { purchase_id: "box" }),
      review("gone", "2025-01-05", { purchase_id: "deleted" }),
      review("tie-late", "2025-07-01", { purchase_id: "single" }),
      review("tie-early", "2025-03-31", { purchase_id: "box" }),
      review("lounge1", "2025-02-01"),
    ],
    of,
  );
  assert.equal(ids(cols), "short,tie-early,tie-late,long,gone,lounge1,lounge2");
  assert.equal(cols.find((c) => c.review.id === "gone")!.restDays, null);
});

test("yours keeps the viewer's smokes only", () => {
  const list = [review("a", "2025-04-01", { smoked_by: "anna" }), review("b", "2025-05-01", { smoked_by: "sam" }), review("c", "2025-06-01", { smoked_by: null })];
  assert.equal(ids(restColumns(list, of, "sam")), "b");
  assert.equal(ids(restColumns(list, of, null)), "a,b,c");
  assert.deepEqual([...reviewers(list)].sort(), ["anna", "sam"]);
});

test("the chart takes smokes with a known rest and a score", () => {
  const cols = restColumns(
    [
      review("a", "2025-04-01", { purchase_id: "box" }),
      review("b", "2025-05-01", { purchase_id: "box", score: null }),
      review("c", "2025-06-01"),
    ],
    of,
  );
  assert.equal(ids(scorePoints(cols)), "a");
});

test("top flavors and the summary's first line", () => {
  const third = {
    flavors: [
      { tag: "cedar", intensity: 1 },
      { tag: "pepper", intensity: 3 },
      { tag: "cocoa", intensity: 2 },
      { tag: "leather", intensity: 2 },
    ],
    strength: null,
    body: null,
    notes: "",
  };
  assert.deepEqual(topFlavors(third).map((f) => f.tag), ["pepper", "cocoa", "leather"]);
  assert.deepEqual(topFlavors(undefined), []);
  assert.equal(firstLine("\n  Creamy, then spice.\nSecond line"), "Creamy, then spice.");
  assert.equal(firstLine(""), "");
});
