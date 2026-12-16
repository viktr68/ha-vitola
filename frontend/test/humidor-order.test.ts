// The Humidors screen order (SPEC §9, screen 1). Run: npm test.
import { test } from "node:test";
import assert from "node:assert/strict";
import { moveHumidor, sortHumidors } from "../src/humidor-order.ts";

const h = (id: string, name: string, capacity: number | null = null) => ({ id, name, capacity });
const all = [h("a", "Walk-in", 500), h("b", "cabinet", 150), h("c", "Desk"), h("d", "Travel 2", 5), h("e", "Travel 10", 5)];
const ids = (list: { id: string }[]) => list.map((x) => x.id).join("");

test("my order follows the saved ids; new humidors follow in the order they were added", () => {
  assert.equal(ids(sortHumidors(all, {})), "abcde");
  assert.equal(ids(sortHumidors(all, { humidor_sort: "custom", humidor_order: ["d", "gone", "b"] })), "dbace");
});

test("name ignores case and reads numbers as numbers", () => {
  assert.equal(ids(sortHumidors(all, { humidor_sort: "name" })), "bcdea");
});

test("size is capacity, largest first, ties and no capacity by name", () => {
  assert.equal(ids(sortHumidors(all, { humidor_sort: "size" })), "abdec");
});

test("moving up or down swaps with the neighbour and stops at the ends", () => {
  assert.deepEqual(moveHumidor(all, "c", -1), ["a", "c", "b", "d", "e"]);
  assert.deepEqual(moveHumidor(all, "e", 1), ["a", "b", "c", "d", "e"]);
  assert.deepEqual(moveHumidor(all, "a", -1), ["a", "b", "c", "d", "e"]);
});
