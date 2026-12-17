// Live readings with the humidor's calibration (SPEC §5b). Run: npm test.
import { test } from "node:test";
import assert from "node:assert/strict";
import { corrected } from "../src/calibration.ts";

test("a live reading gets the current offset; humidity stays within 0–100", () => {
  assert.equal(corrected("66", 3, true), 69);
  assert.equal(corrected("66.4", undefined, true), 66.4);
  assert.equal(corrected("98", 5, true), 100);
  assert.equal(corrected("2", -5, true), 0);
  assert.equal(corrected("18.5", -0.7, false), 17.8);
  assert.equal(corrected("-3", -1, false), -4);
  assert.ok(Number.isNaN(corrected("unavailable", 3, true)));
  assert.ok(Number.isNaN(corrected(undefined, 3, true)));
});
