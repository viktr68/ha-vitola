// The QR encoder against known-good codes made by the Python qrcode library (see make_qr_fixtures.py).
// Run: npm test (Node's own test runner; Node strips the TypeScript types itself).
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { capacity, encodeQr, qrSvg, type Ecc } from "../src/qr.ts";

interface Fixture {
  text: string;
  ecc: Ecc;
  version: number;
  mask: number;
  rows: string[];
}

const fixtures: Fixture[] = JSON.parse(readFileSync(new URL("./qr-fixtures.json", import.meta.url), "utf8"));

for (const f of fixtures) {
  const short = f.text.length > 40 ? `${f.text.slice(0, 40)}…` : f.text;
  test(`${short} (${f.ecc}, v${f.version}, mask ${f.mask})`, () => {
    const code = encodeQr(f.text, { ecc: f.ecc, mask: f.mask });
    assert.equal(code.version, f.version, "version");
    assert.equal(code.mask, f.mask, "mask");
    const rows = code.modules.map((row) => row.map((m) => (m ? "1" : "0")).join(""));
    assert.deepEqual(rows, f.rows);
  });
}

test("capacity matches the standard's byte-mode table", () => {
  // ISO/IEC 18004, byte mode capacities.
  assert.equal(capacity(1, "L"), 17);
  assert.equal(capacity(1, "H"), 7);
  assert.equal(capacity(10, "M"), 213);
  assert.equal(capacity(40, "L"), 2953);
  assert.equal(capacity(40, "H"), 1273);
});

test("too long throws", () => {
  assert.throws(() => encodeQr("a".repeat(3000), { ecc: "L" }));
});

test("svg is black on white with a quiet zone and escapes the title", () => {
  const svg = qrSvg(encodeQr("hi"), { title: "<Upper & lower>" });
  assert.match(svg, /viewBox="0 0 29 29"/);
  assert.match(svg, /fill="#fff"/);
  assert.match(svg, /fill="#000"/);
  assert.ok(!svg.includes("<Upper"));
});
