// Sticks kept in their box (SPEC §4, Holding): the size shown, and a line of its own.
import assert from "node:assert/strict";
import { test } from "node:test";
import { boxSize } from "../src/boxed.ts";

test("one box, by its own size", () => assert.deepEqual(boxSize({ pack_size: 20, quantity: 20 }, 14), { boxes: 1, size: 20 }));
test("a purchase of two boxes", () => {
  assert.deepEqual(boxSize({ pack_size: 20, quantity: 40 }, 36), { boxes: 2, size: 40 });
  assert.deepEqual(boxSize({ pack_size: 20, quantity: 40 }, 20), { boxes: 1, size: 20 });
});
test("no size given: the sticks bought", () => assert.deepEqual(boxSize({ pack_size: null, quantity: 25 }, 9), { boxes: 1, size: 25 }));
