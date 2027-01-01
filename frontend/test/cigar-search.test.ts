// Search and folding on the Humidors screen (SPEC §9, screen 1). Run: npm test.
import { test } from "node:test";
import assert from "node:assert/strict";
import { cigarMatcher, filterLayout } from "../src/cigar-search.ts";
import { foldKey, readFolded, saveFolded, shelfCount, toggled } from "../src/shelf-fold.ts";

const padron = { brand: "Padrón", line: "1964 Anniversary", vitola_name: "Exclusivo", wrapper: "Maduro, Nicaragua", country_of_origin: "Nicaragua", tags: ["gift"] };

test("nothing typed is no search", () => {
  assert.equal(cigarMatcher(""), null);
  assert.equal(cigarMatcher("   "), null);
});

test("every word must match, in any order, ignoring case and accents", () => {
  for (const q of ["padron", "PADRÓN 1964", "exclusivo padron", "maduro", "nicar", "gift"]) assert.equal(cigarMatcher(q)!(padron), true, q);
  assert.equal(cigarMatcher("padron connecticut")!(padron), false);
  assert.equal(cigarMatcher("padron")!(undefined), false);
  assert.equal(cigarMatcher("undefined")!({ brand: "Oliva" }), false);
});

const line = (cigarId: string, count: number) => ({ cigarId, name: cigarId, count, aging: null });
const layout = [
  { name: "Upper", loose: [line("a", 3)], compartments: [{ name: "Left", lines: [line("b", 2)] }, { name: "Right", lines: [line("a", 1)] }] },
  { name: "Lower", loose: [line("b", 5)], compartments: [] },
];

test("filtering drops the shelves and compartments left empty, and leaves the layout alone", () => {
  const out = filterLayout(layout, (l) => l.cigarId === "a");
  assert.deepEqual(out.map((s) => [s.name, s.loose.length, s.compartments.map((c) => c.name)]), [["Upper", 1, ["Right"]]]);
  assert.equal(layout[0].compartments.length, 2);
});

test("a shelf's count includes its compartments", () => assert.deepEqual(layout.map(shelfCount), [6, 5]));

test("folds are saved per user, and a broken or blocked store folds nothing", () => {
  const store = new Map<string, string>();
  const g = globalThis as any;
  const before = Object.getOwnPropertyDescriptor(g, "localStorage");
  Object.defineProperty(g, "localStorage", { configurable: true, value: { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => store.set(k, v) } });
  try {
    const key = foldKey("h1", "Upper");
    const one = toggled(new Set(), key);
    assert.deepEqual([...toggled(one, key)], []);
    saveFolded(one, "u1");
    assert.deepEqual([...readFolded("u1")], [key]);
    assert.deepEqual([...readFolded("u2")], []);
    // Which shelves stand side by side is kept apart from the folds.
    assert.deepEqual([...readFolded("u1", "standing")], []);
    saveFolded(toggled(new Set(), foldKey("h1", "Lower")), "u1", "standing");
    assert.deepEqual([...readFolded("u1", "standing")], [foldKey("h1", "Lower")]);
    assert.deepEqual([...readFolded("u1")], [key]);
    store.set("vitola.folded.u1", "{oops");
    assert.equal(readFolded("u1").size, 0);
    Object.defineProperty(g, "localStorage", { configurable: true, get: () => { throw new Error("blocked"); } });
    assert.equal(readFolded("u1").size, 0);
    saveFolded(one, "u1");
  } finally {
    if (before) Object.defineProperty(g, "localStorage", before);
    else delete g.localStorage;
  }
});
