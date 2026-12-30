// Drawn to scale (SPEC §9l): the geometry behind the drawing. Run: npm test.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  FRAME_MM,
  bandSpan,
  cigarSvg,
  diameterMm,
  drawable,
  frameFor,
  kindOf,
  printGrey,
  profile,
  rulerTicks,
  viewBox,
  wrapperShade,
  type Drawable,
} from "../src/cigar-shape.ts";

const cigar = (shape: string | null, length_mm: number, ring_gauge: number, more: Partial<Drawable> = {}): Drawable => ({
  shape,
  length_mm,
  ring_gauge,
  box_pressed: false,
  cap: null,
  wrapper: "",
  ...more,
});
const near = (a: number, b: number, eps = 0.01) => assert.ok(Math.abs(a - b) <= eps, `${a} is not ${b}`);

test("ring gauge is 64ths of an inch", () => {
  near(diameterMm(64), 25.4);
  near(diameterMm(50), 19.84);
  near(profile(cigar("robusto", 127, 50)).radius, 9.92);
});

test("nothing is drawn without a usable length and ring gauge; never a guess", () => {
  assert.equal(drawable(cigar("robusto", 127, 50)), true);
  for (const c of [
    { shape: "robusto", length_mm: null, ring_gauge: 50 },
    { shape: "robusto", length_mm: 127, ring_gauge: null },
    { shape: "robusto", length_mm: 0, ring_gauge: 50 },
    { shape: "robusto", length_mm: 127, ring_gauge: -2 },
    { shape: "robusto", length_mm: Number.NaN, ring_gauge: 50 },
    { shape: "robusto", length_mm: 1270, ring_gauge: 50 }, // a typo, not a cigar
    { shape: "robusto", length_mm: 127, ring_gauge: 500 },
    null,
    undefined,
  ]) {
    assert.equal(drawable(c), false, JSON.stringify(c));
    assert.equal(cigarSvg(c ?? {}), "");
  }
});

test("the frame is 8 inches, or the longest cigar shown together", () => {
  assert.equal(FRAME_MM, 203.2);
  assert.equal(frameFor([]), FRAME_MM);
  assert.equal(frameFor([cigar("robusto", 127, 50), null, { length_mm: null }]), FRAME_MM);
  assert.equal(frameFor([cigar("robusto", 127, 50), cigar("churchill", 235, 47)]), 235);
});

test("every drawing in one frame has the same view box width, so sizes compare honestly", () => {
  const frame = frameFor([cigar("robusto", 127, 50), cigar("lancero", 190.5, 38)]);
  const a = viewBox(cigar("robusto", 127, 50), frame);
  const b = viewBox(cigar("lancero", 190.5, 38), frame);
  assert.equal(a.width, b.width);
  // A robusto fills five eighths of the frame.
  near(127 / FRAME_MM, 0.625);
  // Height follows the ring gauge, so the thinner one is shorter on screen too.
  assert.ok(b.height < a.height);
  const svg = cigarSvg(cigar("robusto", 127, 50), { frame });
  assert.match(svg, new RegExp(`viewBox="-1.5 [-\\d.]+ ${a.width} `));
});

test("shapes map to how they are drawn; unknown and missing shapes are straight", () => {
  assert.equal(kindOf("robusto"), "parejo");
  assert.equal(kindOf("cigarillo"), "parejo");
  assert.equal(kindOf("other"), "parejo");
  assert.equal(kindOf(null), "parejo");
  assert.equal(kindOf("something new"), "parejo");
  for (const k of ["belicoso", "torpedo", "pyramid", "figurado", "perfecto", "salomon", "culebra", "cheroot"]) assert.equal(kindOf(k), k);
});

test("a parejo is straight with an open foot and a rounded head that closes", () => {
  const p = profile(cigar("toro", 152.4, 52));
  const R = p.radius;
  near(p.radiusAt(0), R);
  near(p.radiusAt(76), R);
  near(p.radiusAt(p.headStart), R);
  near(p.radiusAt(152.4), 0);
  assert.ok(p.radiusAt(152) < R && p.radiusAt(152) > 0);
  assert.ok(p.openFoot);
  assert.ok(!p.openHead);
  // The head is short: a cap, not a taper.
  assert.ok(152.4 - p.headStart < R);
});

test("box-pressed keeps the width but squares the shoulder", () => {
  const round = profile(cigar("robusto", 127, 50));
  const pressed = profile(cigar("robusto", 127, 50, { box_pressed: true }));
  near(pressed.radius, round.radius);
  const x = round.headStart + 0.6 * (127 - round.headStart);
  assert.ok(pressed.radiusAt(x) > round.radiusAt(x));
  assert.match(cigarSvg(cigar("robusto", 127, 50, { box_pressed: true })), /stroke-opacity:0.3;/);
});

test("figurados taper at the head: torpedo longer and sharper than belicoso, pyramid from the foot", () => {
  const bel = profile(cigar("belicoso", 140, 52));
  const tor = profile(cigar("torpedo", 140, 52));
  const pyr = profile(cigar("pyramid", 140, 52));
  const R = bel.radius;
  assert.ok(tor.headStart < bel.headStart);
  assert.ok(pyr.headStart < tor.headStart);
  near(bel.radiusAt(140), 0);
  near(tor.radiusAt(140), 0);
  // Narrower near the tip than the belicoso.
  assert.ok(tor.radiusAt(137) < bel.radiusAt(137));
  // The pyramid is already clearly narrower half way along.
  assert.ok(pyr.radiusAt(90) < 0.85 * R);
  near(pyr.radiusAt(0), R);
  // Tapers only narrow towards the head.
  for (const p of [bel, tor, pyr]) {
    let last = Infinity;
    for (let x = 0; x <= 140; x += 0.5) {
      const r = p.radiusAt(x);
      assert.ok(r <= last + 1e-9, `${p.kind} widens at ${x}`);
      last = r;
    }
  }
});

test("perfecto and salomon taper at both ends and reach the ring gauge between", () => {
  for (const shape of ["perfecto", "salomon"]) {
    const p = profile(cigar(shape, 150, 54));
    const R = p.radius;
    const widest = Math.max(...Array.from({ length: 301 }, (_, i) => p.radiusAt(i / 2)));
    near(widest, R, 0.05);
    assert.ok(p.radiusAt(0) < 0.35 * R, `${shape} foot`);
    near(p.radiusAt(150), 0);
    assert.ok(p.footEnd > 0);
  }
  assert.equal(profile(cigar("perfecto", 150, 54)).openFoot, true);
  // The salomon's foot is a closed nipple.
  assert.equal(profile(cigar("salomon", 150, 54)).openFoot, false);
  near(profile(cigar("salomon", 150, 54)).radiusAt(0), 0);
});

test("a cheroot is open at both ends and narrower at the head", () => {
  const p = profile(cigar("cheroot", 100, 40));
  assert.ok(p.openFoot && p.openHead);
  assert.ok(p.radiusAt(100) < p.radiusAt(0));
  assert.ok(p.radiusAt(100) > 0.8 * p.radius);
});

test("the band sits behind the head, and leaves out where there is no room", () => {
  const robusto = profile(cigar("robusto", 127, 50));
  const [a, b] = bandSpan(robusto)!;
  assert.ok(b < robusto.headStart && b > 100 && a > 90, `${a}–${b}`);
  const torpedo = profile(cigar("torpedo", 156, 52));
  assert.ok(bandSpan(torpedo)![1] <= torpedo.headStart);
  // A stubby cigar has no room for a band.
  assert.equal(bandSpan(profile(cigar("robusto", 25, 60))), null);
});

test("the drawing and the server tell the same shade (tests/test_pairing.py has the same cases)", () => {
  const cases = JSON.parse(readFileSync(new URL("../../tests/wrapper_shade_cases.json", import.meta.url), "utf8")) as Record<string, number | null>;
  assert.ok(Object.keys(cases).length > 10);
  for (const [wrapper, shade] of Object.entries(cases)) {
    assert.deepEqual(wrapperShade(wrapper), shade == null ? { index: 3, known: false } : { index: shade, known: true }, wrapper);
  }
});

test("wrapper shade from the words in the wrapper text, light to dark; unknown is the middle", () => {
  const shade = (w: string) => wrapperShade(w).index;
  assert.equal(shade("Candela"), 0);
  assert.equal(shade("Connecticut Shade, Ecuador"), 1);
  assert.equal(shade("Claro"), 1);
  assert.equal(shade("Colorado Claro"), 2);
  assert.equal(shade("Cameroon"), 2);
  assert.equal(shade("Habano, Ecuador"), 3);
  assert.equal(shade("Corojo 99"), 3);
  assert.equal(shade("Colorado Maduro"), 4);
  assert.equal(shade("Connecticut Broadleaf Maduro"), 5);
  assert.equal(shade("San Andrés, Mexico"), 5);
  assert.equal(shade("MADURO"), 5);
  assert.equal(shade("Oscuro"), 6);
  assert.equal(shade("Double Maduro"), 6);
  assert.deepEqual(wrapperShade("Ecuador"), { index: 3, known: false });
  assert.deepEqual(wrapperShade(""), { index: 3, known: false });
  assert.deepEqual(wrapperShade(null), { index: 3, known: false });
  // Words, not parts of words.
  assert.equal(wrapperShade("Claroscuro blend").known, false);
});

test("print greys keep light wrappers lighter than dark ones", () => {
  const v = (hex: string) => parseInt(printGrey(hex).slice(1, 3), 16);
  assert.ok(v("#cfa66b") > v("#4b2d1b"));
  assert.match(printGrey("#8d5a2f"), /^#([0-9a-f]{2})\1\1$/);
  assert.ok(v("#000000") > 100); // never as dark as the outline
});

test("the ruler marks inches in halves, or centimetres labelled every 5", () => {
  const inch = rulerTicks(FRAME_MM, true);
  assert.equal(inch.length, 17); // 0 … 8 inches in halves
  assert.deepEqual(inch.filter((t) => t.label).map((t) => t.label), ["1″", "2″", "3″", "4″", "5″", "6″", "7″", "8″"]);
  near(inch[2].x, 25.4);
  assert.equal(inch[1].major, false);
  const cm = rulerTicks(FRAME_MM, false);
  assert.equal(cm.length, 21); // 0 … 200 mm
  assert.deepEqual(cm.filter((t) => t.label).map((t) => t.label), ["5 cm", "10 cm", "15 cm", "20 cm"]);
});

test("the SVG carries its label, caps and nothing from outside", () => {
  const svg = cigarSvg(cigar("robusto", 127, 50, { cap: "pigtail" }), { label: `Robusto "5" <b>` });
  assert.match(svg, /^<svg [^>]*role="img" aria-label="Robusto &quot;5&quot; &lt;b&gt;"/);
  assert.doesNotMatch(svg, /href|url\(|<image|<script/);
  assert.match(cigarSvg(cigar("robusto", 127, 50)), /aria-hidden="true"/);
  // Each cap adds its own mark; a plain cap adds none.
  const plain = cigarSvg(cigar("robusto", 127, 50));
  for (const cap of ["pigtail", "flag", "triple_cap", "sweet_tip"]) {
    assert.ok(cigarSvg(cigar("robusto", 127, 50, { cap })).length > plain.length, cap);
  }
  // Print uses greys and black, never the theme's currentColor or the gold band.
  const print = cigarSvg(cigar("robusto", 127, 50, { wrapper: "Maduro" }), { palette: "print" });
  assert.doesNotMatch(print, /currentColor|#c9a227/);
  assert.match(cigarSvg(cigar("robusto", 127, 50)), /currentColor/);
});

test("every shape draws a closed outline with finite numbers", () => {
  for (const shape of ["cigarillo", "robusto", "lancero", "belicoso", "torpedo", "pyramid", "figurado", "perfecto", "salomon", "culebra", "cheroot", "other", null]) {
    for (const pressed of [false, true]) {
      const svg = cigarSvg(cigar(shape, shape === "cigarillo" ? 90 : 150, shape === "cigarillo" ? 26 : 52, { box_pressed: pressed, cap: "triple_cap" }));
      assert.ok(svg.startsWith("<svg"), String(shape));
      assert.doesNotMatch(svg, /NaN|Infinity|undefined/, String(shape));
    }
  }
});
