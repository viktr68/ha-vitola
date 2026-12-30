// Drinks and what goes with a cigar (SPEC §13.3), the panel's side. Run: npm test.
import { test } from "node:test";
import assert from "node:assert/strict";
import { capital, kindFamilies, kindName, kindTitle, twoOf } from "../src/drinks-api.ts";
import { BACKEND } from "../src/i18n/all.ts";
import { setLanguageCode } from "../src/i18n/index.ts";
import { messageText } from "../src/i18n/messages.ts";

test("a kind's name inside a sentence and at the start of a line", () => {
  setLanguageCode("en");
  assert.equal(kindName("aged_rum"), "aged rum");
  assert.equal(kindTitle("aged_rum"), "Aged rum");
  assert.equal(kindName("ipa"), "IPA");
  setLanguageCode("sv");
  assert.equal(kindTitle("aged_rum"), "Lagrad rom");
  assert.equal(capital("öl"), "Öl");
  setLanguageCode("en");
});

test("kinds stay in the server's order under their families", () => {
  const kind = (k: string, family: string) => ({ kind: k, family, alcohol: family !== "no_alcohol" });
  assert.deepEqual(kindFamilies([kind("gin", "spirits"), kind("port", "wine"), kind("cola", "no_alcohol"), kind("coffee", "no_alcohol")]), [
    { family: "spirits", kinds: ["gin"] },
    { family: "wine", kinds: ["port"] },
    { family: "no_alcohol", kinds: ["cola", "coffee"] },
  ]);
});

test("the card names two: the first, and one without alcohol when the first has it", () => {
  const s = (kind: string, alcohol: boolean) => ({ kind, alcohol });
  assert.deepEqual(twoOf([s("aged_rum", true), s("port", true), s("espresso", false)]), ["aged_rum", "espresso"]);
  assert.deepEqual(twoOf([s("espresso", false), s("stout", true), s("port", true)]), ["espresso", "stout"]);
  assert.deepEqual(twoOf([s("aged_rum", true)]), ["aged_rum"]);
  assert.deepEqual(twoOf([]), []);
});

test("a reason from the server is a whole sentence in every language", () => {
  const reason = { key: "pairing.meets", params: { kind: { key: "drink.stout" }, flavors: { key: "like.and", params: { a: { key: "flavor.cocoa" }, b: { key: "flavor.espresso" } } } } };
  for (const code of Object.keys(BACKEND)) {
    setLanguageCode(code);
    assert.doesNotMatch(messageText(reason), /[{}]|pairing\.|drink\.|flavor\./, code);
  }
  setLanguageCode("en");
  assert.equal(messageText(reason), "stout or porter: meets the cocoa and espresso");
});
