// What a dashboard card shows (SPEC §9a): unset options keep a card as it was. Run: npm test.
import { test } from "node:test";
import assert from "node:assert/strict";
import { climateShown, humidorScores, on, scoresOf, showsPublished, showsYours, statsTiles } from "../src/card-options.ts";

test("an unset switch shows its part", () => {
  assert.equal(on(undefined), true);
  assert.equal(on(true), true);
  assert.equal(on(false), false);
});

test("scores: both unless set, and a mistyped value is the fallback", () => {
  assert.equal(scoresOf({}), "both");
  assert.equal(scoresOf({ scores: "yours" }), "yours");
  assert.equal(scoresOf({ scores: "everything" }), "both");
  assert.deepEqual([showsPublished("published"), showsYours("published")], [true, false]);
  assert.deepEqual([showsPublished("yours"), showsYours("yours")], [false, true]);
  assert.deepEqual([showsPublished("none"), showsYours("none")], [false, false]);
});

test("the humidor card's older show_ratings still means both badges, and no badges when unset", () => {
  assert.equal(humidorScores({}), "none");
  assert.equal(humidorScores({ show_ratings: true }), "both");
  assert.equal(humidorScores({ show_ratings: false }), "none");
  assert.equal(humidorScores({ show_ratings: true, scores: "published" }), "published");
});

test("the humidor card's older show_climate still covers both readings", () => {
  assert.deepEqual(climateShown({}), { humidity: true, temperature: true });
  assert.deepEqual(climateShown({ show_climate: false }), { humidity: false, temperature: false });
  assert.deepEqual(climateShown({ show_climate: false, show_humidity: true }), { humidity: true, temperature: false });
  assert.deepEqual(climateShown({ show_temperature: false }), { humidity: true, temperature: false });
});

test("the stats card's older show_tiles still covers every figure", () => {
  assert.deepEqual(statsTiles({}), ["sticks", "cigars", "smokes", "average", "value"]);
  assert.deepEqual(statsTiles({ show_tiles: false }), []);
  assert.deepEqual(statsTiles({ show_value: false }), ["sticks", "cigars", "smokes", "average"]);
  assert.deepEqual(statsTiles({ show_tiles: false, show_smokes: true }), ["smokes"]);
});
