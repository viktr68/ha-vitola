// Paused alerts in words, and the colour of a paused humidor's reading (SPEC §13.2). Run: npm test.
import { test } from "node:test";
import assert from "node:assert/strict";
import "../src/i18n/all.ts";
import { setLanguageCode } from "../src/i18n/index.ts";
import { leftOutText, pauseLine, pauseOf, pausesKey, steadyText, untilText, type Pause } from "../src/pause.ts";
import type { Hass, Humidor } from "../src/api.ts";

const hass = (language: string) => ({ language, locale: { language } }) as unknown as Hass;
// Local times, so the test reads the same in any time zone. 2026-12-09 is a Wednesday.
const at = (day: number, hour: number) => new Date(2026, 11, day, hour);
const NOW = at(9, 12).getTime();
const HOUR = 3_600_000;
const pause = (from: Date, until: Date, values: Partial<Pause> = {}): Pause => ({
  from: from.toISOString(),
  until: until.toISOString(),
  reason: "seasoning",
  ended: null,
  ...values,
});
const humidor = (...pauses: Pause[]) => ({ pauses }) as unknown as Humidor;

test("paused while now is inside the last pause", () => {
  const running = pause(at(8, 12), at(11, 14));
  assert.equal(pauseOf(humidor(running), NOW), running);
  assert.equal(pauseOf(humidor(running), at(11, 14).getTime()), null);
  assert.equal(pauseOf(humidor(running, pause(at(9, 8), at(9, 10))), NOW), null);
  assert.equal(pauseOf(humidor(), NOW), null);
  assert.equal(pauseOf({}, NOW), null);
  assert.notEqual(pausesKey(humidor(running)), pausesKey(humidor({ ...running, ended: "resumed" })));
  assert.equal(pausesKey({}), "");
});

test("until: today, this week, later", () => {
  assert.equal(untilText(hass("sv"), at(9, 14).toISOString(), NOW), "14:00");
  assert.equal(untilText(hass("sv"), at(11, 14).toISOString(), NOW), "fre 14:00");
  assert.match(untilText(hass("sv"), at(23, 14).toISOString(), NOW), /^23 dec\.?,? .*14:00$/);
});

test("the line on the cards", () => {
  setLanguageCode("sv");
  assert.equal(pauseLine(hass("sv"), pause(at(8, 12), at(11, 14)), NOW), "Larm pausade till fre 14:00 · Konditionering");
  setLanguageCode("en");
  assert.match(pauseLine(hass("en-GB"), pause(at(8, 12), at(11, 14)), NOW), /^Alerts paused until Fri,? 14:00 · Seasoning$/);
});

test("what the figures leave out: hours under two days, else days", () => {
  setLanguageCode("en");
  assert.equal(leftOutText({ seconds: 2 * 86_400, reasons: ["seasoning"] }), "2 days paused (seasoning) are left out.");
  assert.equal(leftOutText({ seconds: 3600, reasons: ["cleaning"] }), "1 hour paused (cleaning) is left out.");
  assert.equal(leftOutText({ seconds: 600, reasons: ["cleaning"] }), "1 hour paused (cleaning) is left out.");
  assert.equal(leftOutText({ seconds: 86_400, reasons: ["calibrating", "other"] }), "24 hours paused (calibrating, other reason) are left out.");
  setLanguageCode("de");
  assert.equal(leftOutText({ seconds: 3 * 86_400, reasons: ["seasoning"] }), "3 Tage Pause (Erstbefeuchtung) sind nicht mitgerechnet.");
  setLanguageCode("en");
});

test("how long a humidor being seasoned has held its target", () => {
  setLanguageCode("en");
  const since = (hours: number) => new Date(NOW - hours * HOUR).toISOString();
  assert.equal(steadyText(since(75), NOW), "Inside your target for the last 3 days without a break.");
  assert.equal(steadyText(since(5.9), NOW), "Inside your target for the last 5 hours without a break.");
  assert.equal(steadyText(since(1), NOW), "Inside your target for the last hour without a break.");
  assert.equal(steadyText(since(0.5), NOW), "");
  assert.equal(steadyText(null, NOW), "");
});
