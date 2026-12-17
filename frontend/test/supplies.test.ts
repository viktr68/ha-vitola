// Supplies helpers (SPEC §4d), in both languages. Run: npm test.
import { test } from "node:test";
import assert from "node:assert/strict";
import "../src/i18n/all.ts";
import { setLanguageCode } from "../src/i18n/index.ts";
import { countText, isLow, packRh, packsFor, sortSupplies, type Supply } from "../src/supplies-api.ts";

const supply = (id: string, values: Partial<Supply>): Supply => ({
  id,
  name: id,
  kind: "other",
  rh: null,
  size: "",
  count: 0,
  unit: "",
  low_stock_threshold: null,
  note: "",
  created_at: "",
  updated_at: "",
  created_by: null,
  ...values,
});

const index = (supplies: Supply[]) => ({ data: { supplies } }) as never;

test("the count reads with the supply's unit, else a word for its kind", () => {
  setLanguageCode("en");
  assert.equal(countText(supply("a", { kind: "humidity_pack", count: 1 })), "1 pack");
  assert.equal(countText(supply("a", { kind: "butane", count: 3 })), "3 cans");
  assert.equal(countText(supply("a", { kind: "matches", count: 2, unit: "boxes of 50" })), "2 boxes of 50");
  setLanguageCode("sv");
  assert.equal(countText(supply("a", { kind: "beads", count: 2 })), "2 burkar");
  assert.equal(countText(supply("a", { kind: "humidity_pack", count: 5 })), "5 paket");
  setLanguageCode("en");
});

test("low at or under the threshold; no threshold, never low", () => {
  assert.ok(isLow(supply("a", { count: 2, low_stock_threshold: 2 })));
  assert.ok(!isLow(supply("a", { count: 3, low_stock_threshold: 2 })));
  assert.ok(isLow(supply("a", { count: 0, low_stock_threshold: 0 })));
  assert.ok(!isLow(supply("a", { count: 0 })));
});

test("packs for a humidor match its Boveda RH, most left first", () => {
  assert.equal(packRh("boveda_69"), 69);
  assert.equal(packRh("beads"), null);
  assert.equal(packRh(null), null);
  const list = [
    supply("small", { kind: "humidity_pack", rh: 69, count: 2 }),
    supply("big", { kind: "humidity_pack", rh: 69, count: 8 }),
    supply("other rh", { kind: "humidity_pack", rh: 65, count: 20 }),
    supply("beads", { kind: "beads", count: 1 }),
  ];
  assert.deepEqual(packsFor(index(list), "boveda_69").map((s) => s.id), ["big", "small"]);
  assert.deepEqual(packsFor(index(list), "beads"), []);
  assert.deepEqual(packsFor(index([]), "boveda_65"), []);
});

test("the list goes by kind, packs by RH, then name", () => {
  const list = [
    supply("Zippo fuel", { kind: "butane" }),
    supply("Boveda 72", { kind: "humidity_pack", rh: 72 }),
    supply("Boveda 65", { kind: "humidity_pack", rh: 65 }),
    supply("Cedar", { kind: "cedar" }),
    supply("Beads", { kind: "beads" }),
  ];
  assert.deepEqual(sortSupplies(list).map((s) => s.id), ["Boveda 65", "Boveda 72", "Beads", "Zippo fuel", "Cedar"]);
});
