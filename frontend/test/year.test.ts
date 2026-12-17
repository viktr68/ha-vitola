// Your year (SPEC §9i): what the picture says, and which years the Stats link offers. Run: npm test.
import { test } from "node:test";
import assert from "node:assert/strict";
import "../src/i18n/all.ts";
import { setLanguageCode } from "../src/i18n/index.ts";
import { hoursOf, yearCardContent, type YearCardHelpers } from "../src/year-card.ts";
import { yearsFromReviews, type YearData } from "../src/year-api.ts";
import { fromPath, toPath } from "../src/nav.ts";

const data: YearData = {
  years: [2026, 2025],
  year: 2026,
  score_scale: 100,
  smokes: 5,
  minutes: 150,
  timed: 2,
  untimed: 3,
  months: [0, 0, 2, 0, 0, 0, 1, 0, 0, 0, 1, 1],
  busiest_month: { month: 3, smokes: 2 },
  top_scored: { cigar_id: "c1", review_id: "r1", score: 92, date: "2026-03-20" },
  most_smoked: { cigar_id: "c1", smokes: 2, average_score: 86 },
  new_brands: ["Cohiba", "Oliva"],
  new_countries: ["Cuba"],
  favorite_place: { place_id: "p1", name: "Veranda", smokes: 2 },
  longest_rested: { cigar_id: "c2", review_id: "r2", days: 794, date: "2026-03-05" },
  flavors: [
    { key: "cedar", label: "cedar", smokes: 2 },
    { key: "my own", label: "My Own", smokes: 1 },
  ],
  together: { smokes: 2, gatherings: 2, people: [{ user_id: null, guest_id: "g1", smokes: 2 }] },
};

const helpers: YearCardHelpers = {
  cigar: (id) => ({ c1: "Oliva V", c2: "Padrón 1926" })[id] ?? "?",
  score: (v) => String(Math.round(v)),
  month: (m) => ["January", "February", "March"][m - 1] ?? String(m),
  days: (d) => `${d} days`,
  person: () => "Sam",
  flavor: (_key, label) => label,
  names: (n) => n.join(", "),
  number: (n) => String(n),
};

const off = { place: false, people: false, name: null };

test("the picture leaves out place, people and name unless ticked", () => {
  setLanguageCode("en");
  const plain = yearCardContent(data, off, helpers);
  const text = JSON.stringify(plain);
  for (const word of ["Veranda", "Sam"]) assert.ok(!text.includes(word), word);
  assert.equal(plain.kicker, "My year in cigars");
  assert.equal(plain.year, "2026");
  assert.deepEqual(
    plain.tiles.map((x) => `${x.value} ${x.label}`),
    ["5 smokes", "2.5 hours smoked", "2 new brands", "1 new country"],
  );
  assert.deepEqual(plain.rows.map((r) => r.value), [
    "Oliva V · 92",
    "Oliva V · 2 times",
    "March · 2 smokes",
    "Padrón 1926 · 794 days",
    "2 smokes with others",
  ]);
  assert.deepEqual(plain.flavors, ["cedar", "My Own"]);

  const ticked = yearCardContent(data, { place: true, people: true, name: "Sam" }, helpers);
  assert.equal(ticked.kicker, "Sam's year in cigars");
  assert.deepEqual(ticked.rows.slice(-2), [
    { label: "Favorite place", value: "Veranda" },
    { label: "Smoked with", value: "Sam" },
  ]);
});

test("parts with no data are left out, not shown as zeros", () => {
  setLanguageCode("en");
  const bare: YearData = { years: [2026], year: 2026, score_scale: 100, smokes: 1, minutes: 0, flavors: [], new_brands: [], new_countries: [], together: null };
  const c = yearCardContent(bare, { place: true, people: true, name: null }, helpers);
  assert.deepEqual(c.tiles.map((x) => `${x.value} ${x.label}`), ["1 smoke"]);
  assert.deepEqual(c.rows, []);
  assert.deepEqual(c.flavors, []);
});

test("Swedish picture", () => {
  setLanguageCode("sv");
  const c = yearCardContent(data, { place: false, people: false, name: "Sam" }, { ...helpers, number: (n) => String(n).replace(".", ",") });
  assert.equal(c.kicker, "Mitt cigarrår · Sam");
  assert.deepEqual(c.tiles.map((x) => `${x.value} ${x.label}`), ["5 cigarrstunder", "2,5 timmar rökta", "2 nya märken", "1 nytt land"]);
  assert.equal(c.rows[1].value, "Oliva V · 2 gånger");
  assert.equal(c.rows[4].value, "2 cigarrstunder i sällskap");
  setLanguageCode("en");
});

test("hours keep one decimal", () => {
  assert.equal(hoursOf(150), 2.5);
  assert.equal(hoursOf(60), 1);
  assert.equal(hoursOf(100), 1.7);
});

test("the Stats link offers past years with my smokes, and this year in December", () => {
  const r = (by: string, at: string) => ({ smoked_by: by, created_by: null, started_at: at });
  const reviews = [r("me", "2024-05-01T19:00:00Z"), r("me", "2026-03-01T19:00:00Z"), r("you", "2023-05-01T19:00:00Z")];
  assert.deepEqual(yearsFromReviews(reviews, "me", new Date(2026, 11, 16)), [2026, 2024]);
  assert.deepEqual(yearsFromReviews(reviews, "me", new Date(2026, 5, 10)), [2024]);
  assert.deepEqual(yearsFromReviews([], "me", new Date(2026, 5, 10)), []);
});

test("routes", () => {
  assert.equal(toPath({ view: "year", year: 2026 }), "/stats/year/2026");
  assert.equal(toPath({ view: "year", year: 2026, share: true }), "/stats/year/2026/share");
  assert.equal(toPath({ view: "year" }), "/stats/year");
  assert.deepEqual(fromPath("/stats/year/2025/share"), { view: "year", year: 2025, share: true });
  assert.deepEqual(fromPath("/stats/year"), { view: "year", year: undefined, share: false });
  assert.deepEqual(fromPath("/stats"), { view: "stats" });
});

test("a blind smoke not yet revealed offers no year", () => {
  const blind = { smoked_by: "me", created_by: "me", started_at: "2023-05-01T19:00:00Z", cigar_id: null, blind: { number: 1 } };
  assert.deepEqual(yearsFromReviews([blind], "me", new Date(2026, 5, 10)), []);
});
