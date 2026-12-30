// Recovery's words in the climate view (SPEC §13.1). Run: npm test.
import { test } from "node:test";
import assert from "node:assert/strict";
import "../src/i18n/all.ts";
import { setLanguageCode } from "../src/i18n/index.ts";
import { TRANSLATED } from "../src/i18n/translated.ts";
import { openingNear, recoveryNotes, recoveryText, visitOf, visitText, type Recovery, type Visit } from "../src/recovery.ts";

const MIN = 60_000;
const DAY = 86_400_000;
const NOW = Date.now();
const recovery = (more: Partial<Recovery> = {}): Recovery => ({
  minutes: 25,
  typical_change: -5,
  slowest: 48,
  visits: 17,
  measured: 12,
  needed: 5,
  not_back: 0,
  not_measured: { no_mark: 5 },
  data_from: new Date(NOW - 7 * DAY).toISOString(),
  month_ago: null,
  trend: null,
  ...more,
});
const visit = (more: Partial<Visit> = {}): Visit => ({
  from: 0,
  until: 2 * MIN,
  open_seconds: 120,
  result: "back",
  change: -6,
  minutes: 25,
  ...more,
});

test("the figure in words", () => {
  setLanguageCode("en");
  assert.equal(recoveryText(recovery()), "Back to normal about 25 min after the door closes (12 visits; typical dip 5%).");
  assert.equal(
    recoveryText(recovery({ minutes: 80, typical_change: 4 })),
    "Back to normal about 1 h 20 min after the door closes (12 visits; typical rise 4%).",
  );
  assert.equal(recoveryText(recovery({ minutes: 0 })), "Back to normal about 1 min after the door closes (12 visits; typical dip 5%).");
  assert.equal(
    recoveryText(recovery({ minutes: 360, not_back: 9 })),
    "Usually not back to normal within 6 hours after the door closes (12 visits; typical dip 5%).",
  );
  assert.equal(recoveryText(recovery({ minutes: null, typical_change: null, measured: 3 })), "Not enough door openings yet to say (3 of 5).");
  setLanguageCode("sv");
  assert.equal(
    recoveryText(recovery()),
    "Tillbaka till det normala ungefär 25 min efter att dörren stängts (12 besök; typiskt tapp 5\u00a0%).",
  );
});

test("the percent sign and the counts, as each language writes them", () => {
  const seen = (language: string) => {
    setLanguageCode(language);
    return [visitText(visit()), recoveryNotes(recovery({ minutes: null, not_measured: { no_mark: 1 } })).split(".")[0]];
  };
  assert.deepEqual(seen("sv"), ["Öppen 2 min · sjönk 6\u00a0% · tillbaka efter 25 min", "1 av 17 besök gav inget utslag"]);
  assert.deepEqual(seen("es"), ["Abierta 2 min · bajó 6\u00a0% · volvió en 25 min", "Sin efecto visible: 1 de 17 aperturas"]);
  assert.deepEqual(seen("de"), ["2 min offen · um 6\u00a0% gefallen · nach 25 min wieder normal", "1 von 17 Öffnungen zeigte keine Wirkung"]);
  assert.deepEqual(seen("fr")[1], "Ouvertures sans effet visible\u00a0: 1 sur 17");
  assert.match(seen("fr")[0], /^Ouverte 2 min · baisse de 6[\u00a0\u202f]% · retour après 25 min$/);
  assert.deepEqual(seen("nl"), ["2 min open · 6% gedaald · na 25 min weer normaal", "1 van 17 openingen had geen merkbaar effect"]);
  // No article before the number: it would have to be "dell'8%" but "del 6%".
  assert.deepEqual(seen("it"), ["Aperto 2 min · calo: 6% · di nuovo normale dopo 25 min", "Aperture senza effetto visibile: 1 su 17"]);
});

test("against its own past, never good or bad", () => {
  setLanguageCode("en");
  assert.match(
    recoveryText(recovery({ trend: "slower", month_ago: 15 })),
    /\. That looks slower than a month ago \(15 min then\)\. It can mean tired packs or beads, or a seal that leaks\.$/,
  );
  assert.match(recoveryText(recovery({ trend: "faster", month_ago: 60 })), /\. That looks faster than a month ago \(1 h 0 min then\)\.$/);
  // A small difference is not told, though the past is known.
  assert.doesNotMatch(recoveryText(recovery({ month_ago: 20 })), /month/);
});

test("what is left out, and what else moves it", () => {
  setLanguageCode("en");
  const text = recoveryNotes(recovery({ visits: 20, not_back: 1, not_measured: { no_mark: 5, interrupted: 2, left_open: 1 } }));
  assert.equal(
    text,
    "Not back within 6 hours: 1 of 12 visits. 5 of 20 visits left no mark. " +
      "Not measured: 2 × another visit before the humidity was back, 1 × open more than 15 min. " +
      "Openings less than 5 minutes apart are one visit. " +
      "How long the door was open, a box of new cigars going in and the room's own humidity all move this number.",
  );
  assert.equal(
    recoveryNotes(recovery({ minutes: null, not_measured: {} })),
    "Openings less than 5 minutes apart are one visit.",
  );
  // The door line counts from further back.
  const doorFrom = new Date(NOW - 30 * DAY).toISOString();
  assert.match(recoveryNotes(recovery({ data_from: new Date(NOW - 10 * DAY).toISOString() }), doorFrom), /Only the last 10 days count here\./);
  assert.doesNotMatch(recoveryNotes(recovery(), new Date(NOW - 7 * DAY).toISOString()), /count here/);
});

test("an opening that was tapped", () => {
  setLanguageCode("en");
  assert.equal(visitText(visit()), "Open 2 min · fell 6% · back after 25 min");
  assert.equal(visitText(visit({ change: 4.2 })), "Open 2 min · rose 4% · back after 25 min");
  assert.equal(visitText(visit({ result: "not_back", minutes: 360 })), "Open 2 min · fell 6% · not back within 6 hours");
  const none = { change: null, minutes: null };
  assert.equal(visitText(visit({ ...none, result: "no_mark", open_seconds: 20 })), "Open 20 s · left no mark on the humidity");
  assert.equal(visitText(visit({ ...none, result: "waiting" })), "Open 2 min · too soon to tell");
  assert.equal(
    visitText(visit({ ...none, result: "interrupted" })),
    "Open 2 min · not measured: another visit before the humidity was back",
  );
  assert.equal(visitText(visit({ ...none, result: "paused" })), "Open 2 min · not measured: alerts were paused");
});

test("which opening a tap means, and its visit", () => {
  const openings: [number, number][] = [[10 * MIN, 12 * MIN], [15 * MIN, 16 * MIN], [90 * MIN, 95 * MIN]];
  assert.deepEqual(openingNear(openings, 11 * MIN, 5 * MIN), openings[0]);
  assert.deepEqual(openingNear(openings, 14 * MIN, 5 * MIN), openings[1]);
  assert.equal(openingNear(openings, 50 * MIN, 5 * MIN), null);
  assert.equal(openingNear([], 0, MIN), null);
  // Two openings of one visit; the first is cut at the period's start.
  const visits = [visit({ from: 5 * MIN, until: 16 * MIN }), visit({ from: 90 * MIN, until: 95 * MIN })];
  assert.equal(visitOf(visits, openings[0]), visits[0]);
  assert.equal(visitOf(visits, openings[1]), visits[0]);
  assert.equal(visitOf(visits, [60 * MIN, 61 * MIN]), undefined);
});

test("the old working name is in no language", () => {
  for (const { areas } of Object.values(TRANSLATED)) assert.doesNotMatch(JSON.stringify(areas), /seal check/i);
});
