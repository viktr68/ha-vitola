// Smoke-by windows and pace in the panel (SPEC §4a): the same rules as aging.py and pace.py. Run: npm test.
import { test } from "node:test";
import assert from "node:assert/strict";
import "../src/i18n/all.ts";
import { setLanguageCode } from "../src/i18n/index.ts";
import { smokeByOn, windowInput, windowState, windowValues } from "../src/aging.ts";
import { pace, paceText } from "../src/pace.ts";
import type { Holding, Purchase, Review } from "../src/api.ts";

const purchase = (over: Partial<Purchase> = {}): Purchase =>
  ({
    id: "p1",
    cigar_id: "c1",
    created_at: "2026-01-01T10:00:00+00:00",
    ordered_on: null,
    received_on: null,
    into_humidor_on: "2026-01-01",
    box_date: null,
    aging_goal: 2,
    aging_goal_unit: "months",
    smoke_by: null,
    smoke_window: null,
    smoke_window_unit: "years",
    ...over,
  }) as Purchase;
const day = (iso: string) => new Date(iso + "T12:00:00");

test("the smoke-by date counts from ready, else from resting; a date is a date", () => {
  assert.equal(smokeByOn(purchase()), null);
  assert.equal(smokeByOn(purchase({ smoke_window: 1 })), "2027-03-01");
  assert.equal(smokeByOn(purchase({ smoke_window: 6, smoke_window_unit: "months" })), "2026-09-01");
  assert.equal(smokeByOn(purchase({ aging_goal: null, smoke_window: 1 })), "2027-01-01");
  assert.equal(smokeByOn(purchase({ smoke_by: "2026-12-24" })), "2026-12-24");
});

test("closing in the last 30 days (or last third of a short window), past the day after", () => {
  const p = purchase({ smoke_window: 1 });
  assert.equal(windowState(p, day("2027-01-29")), null);
  assert.equal(windowState(p, day("2027-01-30")), "closing");
  assert.equal(windowState(p, day("2027-03-01")), "closing");
  assert.equal(windowState(p, day("2027-03-02")), "past");
  const short = purchase({ smoke_window: 3, smoke_window_unit: "weeks" }); // 2026-03-22
  assert.equal(windowState(short, day("2026-03-14")), null);
  assert.equal(windowState(short, day("2026-03-15")), "closing");
});

test("a window field reads and writes a date or a number and unit", () => {
  assert.deepEqual(windowInput({ smoke_by: "2027-01-01" }), { amount: "", unit: "date", date: "2027-01-01" });
  assert.deepEqual(windowValues({ amount: "", unit: "date", date: "2027-01-01" }), {
    smoke_by: "2027-01-01",
    smoke_window: null,
    smoke_window_unit: "years",
  });
  assert.deepEqual(windowValues({ amount: "18", unit: "months", date: "" }), {
    smoke_by: null,
    smoke_window: 18,
    smoke_window_unit: "months",
  });
  assert.equal(windowValues({ amount: "", unit: "years", date: "" }).smoke_window, null);
});

test("pace: stock over the household's smokes from stock in the last 12 months", () => {
  const holdings = [{ id: "h1", purchase_id: "p1", quantity: 6 }] as Holding[];
  const smoke = (when: string, purchase_id: string | null = "p1") =>
    ({ cigar_id: "c1", purchase_id, started_at: `${when}T20:00:00+00:00`, created_at: when }) as Review;
  const data = { purchases: [purchase({ into_humidor_on: "2025-01-01" })], holdings, reviews: [] as Review[] };
  const now = day("2026-06-01");
  assert.deepEqual(pace(data, "c1", now), { sticks: 6, smokes: 0, spanDays: 365, daysLeft: null });
  data.reviews = [smoke("2026-05-01", null), smoke("2025-05-01")];
  assert.equal(pace(data, "c1", now).daysLeft, null);
  data.reviews.push(...["2025-07-01", "2025-10-01", "2026-01-01", "2026-04-01"].map((d) => smoke(d)));
  const p = pace(data, "c1", now);
  assert.deepEqual(p, { sticks: 6, smokes: 4, spanDays: 365, daysLeft: 548 });

  setLanguageCode("en");
  assert.equal(paceText(p), "About 1 year 6 months left at your pace");
  assert.equal(paceText({ ...p, daysLeft: null }), "Not smoked from your humidors in the last 12 months, so no pace yet");
  assert.equal(paceText({ ...p, sticks: 0 }), "");
  setLanguageCode("sv");
  assert.equal(paceText(p), "Räcker cirka 1 år 6 månader i din takt");
  setLanguageCode("en");
});

test("pace of a new box counts from when it started resting", () => {
  const data = {
    purchases: [purchase({ into_humidor_on: "2026-04-02" })],
    holdings: [{ id: "h1", purchase_id: "p1", quantity: 5 }] as Holding[],
    reviews: ["2026-04-20", "2026-05-10", "2026-05-30"].map(
      (d) => ({ cigar_id: "c1", purchase_id: "p1", started_at: `${d}T20:00:00+00:00` }) as Review,
    ),
  };
  assert.equal(pace(data, "c1", day("2026-06-01")).daysLeft, 100);
});
