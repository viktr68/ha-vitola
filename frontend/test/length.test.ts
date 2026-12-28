// The unit cigar lengths are shown and typed in (SPEC Q3). Run: npm test.
import { test } from "node:test";
import assert from "node:assert/strict";
import type { Hass, Settings } from "../src/api.ts";
import { lengthFromInput, lengthInput, lengthText, sizeText, usesInches } from "../src/format.ts";
import "../src/i18n/all.ts";
import { setLanguageCode } from "../src/i18n/index.ts";

setLanguageCode("en");

const metric = { config: { unit_system: { length: "km" } } } as Hass;
const us = { config: { unit_system: { length: "mi" } } } as Hass;
const unit = (length_unit?: Settings["length_unit"]) => ({ length_unit }) as Settings;

test("without the setting, or on auto, lengths follow Home Assistant", () => {
  for (const settings of [unit(), unit("auto")]) {
    assert.equal(usesInches(metric, settings), false);
    assert.equal(usesInches(us, settings), true);
    assert.equal(lengthText(metric, settings, 139.7), "140 mm");
    assert.equal(lengthText(us, settings, 139.7), "5.5″");
  }
});

test("inches or millimeters win over Home Assistant's unit system", () => {
  for (const hass of [metric, us]) {
    assert.equal(sizeText(hass, unit("in"), { length_mm: 127, ring_gauge: 50 } as never), "5″ × 50 ring");
    assert.equal(sizeText(hass, unit("mm"), { length_mm: 127, ring_gauge: 50 } as never), "127 mm × 50 ring");
  }
  assert.equal(lengthText(metric, unit("in"), null), "");
});

test("a length typed in inches reads back as typed, and saving it again does not move it", () => {
  for (let sixteenths = 48; sixteenths <= 160; sixteenths++) {
    const typed = String(Math.round((sixteenths / 16) * 1000) / 1000);
    const stored = lengthFromInput(typed, true);
    assert.equal(lengthInput(stored, true), typed);
    assert.equal(lengthFromInput(lengthInput(stored, true), true), stored);
  }
  assert.equal(lengthFromInput("5", true), 127);
});

test("the length field in mm, and an empty one", () => {
  assert.equal(lengthInput(139.7, false), "139.7");
  assert.equal(lengthFromInput("139.7", false), 139.7);
  assert.equal(lengthInput(null, true), "");
  assert.equal(lengthFromInput("", true), null);
});
