// The marks on a chart's axis. Run: npm test.
import { test } from "node:test";
import assert from "node:assert/strict";
import { axisMarks, niceMax, wholeMax } from "../src/axis.ts";

test("a count's axis has whole marks only, evenly placed, and room for the highest column", () => {
  const marks = (most: number) => axisMarks(0, wholeMax(most), true);
  assert.deepEqual(marks(0), [0, 1]);
  assert.deepEqual(marks(1), [0, 1]);
  assert.deepEqual(marks(2), [0, 1, 2]);
  assert.deepEqual(marks(3), [0, 2, 4]);
  assert.deepEqual(marks(5), [0, 3, 6]);
  assert.deepEqual(marks(23), [0, 20, 40]);
  for (let most = 0; most <= 3000; most++) {
    const m = marks(most);
    assert.ok(m.every(Number.isInteger), `${most}: ${m}`);
    assert.ok(m[m.length - 1] >= most, `${most}: ${m}`);
    assert.equal(new Set(m).size, m.length);
  }
});

test("other axes keep their three marks", () => {
  assert.deepEqual(axisMarks(0, niceMax(1)), [0, 0.5, 1]);
  assert.deepEqual(axisMarks(0, niceMax(23)), [0, 12.5, 25]);
  assert.deepEqual(axisMarks(70, 100), [70, 85, 100]);
});
