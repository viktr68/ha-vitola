// The smoking calendar's layout (SPEC §9b). Run: npm test.
import { test } from "node:test";
import assert from "node:assert/strict";
import { calendarGrid, firstWeekday, level } from "../src/calendar-grid.ts";

test("weeks start on Monday: 1 January 2026 is a Thursday, so it sits in row 3 of the first column", () => {
  const g = calendarGrid("2026-01-01", "2026-12-16", 1);
  assert.deepEqual(g.days[0], { date: "2026-01-01", col: 0, row: 3 });
  assert.deepEqual(g.days.find((d) => d.date === "2026-01-05"), { date: "2026-01-05", col: 1, row: 0 });
  assert.equal(g.days.length, 350);
  assert.equal(g.days.at(-1)!.date, "2026-12-16");
  assert.equal(g.weeks, 51);
  assert.deepEqual(g.rows, [1, 2, 3, 4, 5, 6, 7]);
});

test("weeks starting on Sunday move every day down a row", () => {
  const g = calendarGrid("2026-01-01", "2026-01-31", 7);
  assert.deepEqual(g.days[0], { date: "2026-01-01", col: 0, row: 4 });
  assert.deepEqual(g.days.find((d) => d.date === "2026-01-04"), { date: "2026-01-04", col: 1, row: 0 });
  assert.deepEqual(g.rows, [7, 1, 2, 3, 4, 5, 6]);
});

test("every day appears once, across both DST changes and a leap day", () => {
  const g = calendarGrid("2024-01-01", "2024-12-31", 1);
  assert.equal(g.days.length, 366);
  assert.equal(new Set(g.days.map((d) => d.date)).size, 366);
  for (const date of ["2024-02-29", "2024-03-31", "2024-10-27"]) assert.ok(g.days.some((d) => d.date === date));
  // Consecutive days step one row, wrapping into the next column.
  for (let i = 1; i < g.days.length; i++) {
    const a = g.days[i - 1];
    const b = g.days[i];
    assert.equal(b.col * 7 + b.row, a.col * 7 + a.row + 1);
  }
});

test("month names sit over the column with the first of the month", () => {
  const g = calendarGrid("2026-01-01", "2026-12-16", 1);
  assert.equal(g.months.length, 12);
  assert.deepEqual(g.months[0], { col: 0, year: 2026, month: 1 });
  const feb = g.days.find((d) => d.date === "2026-02-01")!;
  assert.deepEqual(g.months[1], { col: feb.col, year: 2026, month: 2 });
  // Twelve months from a December: the year changes in the labels.
  const span = calendarGrid("2025-01-01", "2025-12-31", 1);
  assert.equal(span.months.at(-1)!.month, 12);
});

test("a period that starts mid-month keeps a name for it unless the next month crowds it", () => {
  assert.deepEqual(calendarGrid("2026-03-10", "2026-05-01", 1).months.map((m) => m.month), [3, 4, 5]);
  assert.deepEqual(calendarGrid("2026-03-27", "2026-05-01", 1).months.map((m) => m.month), [4, 5]);
});

test("first weekday: HA's setting wins, else the language, else Monday", () => {
  assert.equal(firstWeekday("sunday", "sv"), 7);
  assert.equal(firstWeekday("monday", "en-US"), 1);
  assert.equal(firstWeekday("language", "sv"), 1);
  assert.equal(firstWeekday(undefined, "xx-invalid-tag-!!"), 1);
});

test("shades: 0, 1, 2 and 3 for three or more", () => {
  assert.deepEqual([0, 1, 2, 3, 4, 12].map(level), [0, 1, 2, 3, 3, 3]);
});
