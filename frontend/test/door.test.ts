// The door's words in the climate view (SPEC §5a). Run: npm test.
import { test } from "node:test";
import assert from "node:assert/strict";
import "../src/i18n/all.ts";
import { setLanguageCode } from "../src/i18n/index.ts";
import { doorOpen, doorText, durationText, type DoorClimate } from "../src/door.ts";
import type { Hass, Humidor } from "../src/api.ts";

const hass = (language: string) => ({ language, locale: { language } }) as unknown as Hass;
const START = "2026-12-09T12:00:00+00:00";
const door = (figures: DoorClimate["figures"]): DoorClimate => ({
  entity_id: "binary_sensor.cabinet_door",
  status: figures ? "ok" : "no_data",
  openings: [],
  figures,
});
const week = { count: 14, longest_seconds: 6 * 60 + 10, open_seconds: 1800, data_from: START, days: 7 };

test("durations", () => {
  setLanguageCode("en");
  assert.equal(durationText(45), "45 s");
  assert.equal(durationText(370), "6 min");
  assert.equal(durationText(80 * 60), "1 h 20 min");
  setLanguageCode("sv");
  assert.equal(durationText(80 * 60), "1 tim 20 min");
});

test("openings in words, English and Swedish", () => {
  setLanguageCode("en");
  assert.equal(
    doorText(hass("en"), door(week), "7d", START, true),
    "The door was opened 14 times in the last 7 days. About 2 a day. Longest open: 6 min. Each opening is marked on the graphs.",
  );
  assert.equal(
    doorText(hass("en"), door({ ...week, count: 1, days: 1 }), "24h", START, false),
    "The door was opened once in the last 24 hours. Longest open: 6 min.",
  );
  assert.equal(doorText(hass("en"), door({ ...week, count: 0 }), "7d", START, true), "The door was not opened in the last 7 days.");
  // After the recorder's purge: from when, never a guess.
  const late = { ...week, count: 9, data_from: "2026-12-06T12:00:00+00:00", days: 10 };
  assert.match(
    doorText(hass("en"), door(late), "30d", "2026-11-16T12:00:00+00:00", true),
    /^The door was opened 9 times in the time since Dec 6, when the door's history starts\. About 0\.9 a day\./,
  );
  assert.equal(doorText(hass("en"), door(null), "7d", START, true), "No history for the door sensor binary_sensor.cabinet_door in this period yet.");

  setLanguageCode("sv");
  assert.equal(
    doorText(hass("sv"), door(week), "7d", START, true),
    "Dörren öppnades 14 gånger under de senaste 7 dagarna. Ungefär 2 gånger om dagen. Längst öppen: 6 min. Varje öppning är markerad i graferna.",
  );
  assert.equal(
    doorText(hass("sv"), door({ ...week, count: 1, days: 1 }), "24h", START, false),
    "Dörren öppnades en gång under de senaste 24 timmarna. Längst öppen: 6 min.",
  );
});

test("open now", () => {
  const h = { door_entity: "binary_sensor.cabinet_door" } as Humidor;
  assert.equal(doorOpen({ "binary_sensor.cabinet_door": { state: "on" } }, h), true);
  assert.equal(doorOpen({ "binary_sensor.cabinet_door": { state: "off" } }, h), false);
  assert.equal(doorOpen({}, h), false);
  assert.equal(doorOpen({ "binary_sensor.cabinet_door": { state: "on" } }, { door_entity: null } as Humidor), false);
});
