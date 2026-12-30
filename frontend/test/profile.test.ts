// Numbers, dates and times as the user's Home Assistant profile has them (SPEC §6c). Run: npm test.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import "../src/i18n/all.ts";
import { setLanguage, setLanguageCode, t } from "../src/i18n/index.ts";
import { messageText } from "../src/i18n/messages.ts";
import { dateText, dateTimeText, lengthText, money, scoreText } from "../src/format.ts";
import {
  currencyText, dayOf, dayStart, dayText, dayTimeText, fromLocalInput, fromWallClock, homeDay, hourText, languageTag, localInputTime,
  monthText, numberText, type Profile, profileOf, shortDayText, timeText, toLocalInput, weekdayText,
} from "../src/profile.ts";
import type { Hass, Settings } from "../src/api.ts";

/** Intl's spaces before "PM" and in "1 234" are narrow or no-break ones. */
const plain = (s: string) => s.replace(/\s/g, " ");
const p = (more: Partial<Profile> = {}): Profile => ({ language: "en", ...more });
const hass = (locale: Partial<Profile>, zone = "UTC") =>
  ({ language: "en", locale: { language: "en", ...locale }, config: { time_zone: zone, currency: "USD", unit_system: { length: "km" } } }) as unknown as Hass;

test("numbers follow the number format, whatever the language", () => {
  const as = (number_format: string, language = "en") => plain(numberText(12345.678, 1, p({ number_format, language })));
  assert.equal(as("language"), "12,345.7");
  assert.equal(as("language", "de"), "12.345,7");
  assert.equal(as("comma_decimal", "sv"), "12,345.7");
  assert.equal(as("decimal_comma"), "12.345,7");
  assert.equal(as("space_comma"), "12 345,7");
  assert.match(as("quote_decimal"), /^12[’']345\.7$/);
  assert.equal(as("none", "de"), "12345.7");
  assert.equal(plain(numberText(12345.678, 1, p({ language: "de" }))), "12.345,7", "an older Home Assistant sends no setting");
  assert.equal(numberText(-0.04, 1, p()), "0");
  assert.equal(numberText(68, 1, p()), "68");
});

test("prices follow it too, and an unknown currency still shows", () => {
  assert.equal(money(hass({}), 1460.5, "USD"), "$1,460.50");
  assert.equal(plain(money(hass({ number_format: "decimal_comma" }), 1460.5, "USD")), "1.460,50 $");
  assert.equal(currencyText(1460.5, "USD", 0, p()), "$1,461");
  assert.equal(money(hass({ number_format: "decimal_comma" }), 12.5, "pesos"), "12,5 pesos");
});

test("the clock follows the time format, whatever the language", () => {
  const at = "2025-09-14T20:15:00Z";
  const as = (more: Partial<Profile>) => plain(timeText(at, p({ time_zone: "server", home_zone: "UTC", ...more })));
  assert.equal(as({}), "8:15 PM");
  assert.equal(as({ time_format: "24" }), "20:15");
  assert.equal(as({ language: "sv" }), "20:15");
  assert.equal(as({ language: "sv", time_format: "12" }).includes("8:15"), true);
  // In the morning: a language's own way is left alone, a picked 24-hour clock has two digits.
  const early = (more: Partial<Profile>) => timeText("2025-09-14T09:15:00Z", p({ time_zone: "server", home_zone: "UTC", ...more }));
  for (const language of ["sv", "es", "de", "fr", "nl", "it", "en-GB"]) {
    const usual = new Date("2025-09-14T09:15:00Z").toLocaleTimeString(language, { hour: "numeric", minute: "2-digit", timeZone: "UTC" });
    assert.equal(early({ language }), usual);
    assert.equal(early({ language, time_format: "language" }), usual);
  }
  assert.equal(early({ time_format: "24" }), "09:15");
  const hour = (time_format: string) => plain(hourText(at, p({ time_zone: "server", home_zone: "UTC", time_format })));
  assert.deepEqual([hour("12"), hour("24")], ["8 PM", "20:15"]);
});

test("a date has its month in words until the user picks a date format", () => {
  const as = (more: Partial<Profile>) => dayText("2025-09-04", p(more));
  assert.equal(as({}), "Sep 4, 2025");
  assert.equal(as({ date_format: "language" }), "Sep 4, 2025");
  assert.equal(as({ date_format: "DMY" }), "4/9/2025");
  assert.equal(as({ date_format: "MDY" }), "9/4/2025");
  assert.equal(as({ date_format: "YMD" }), "2025/9/4");
  assert.equal(as({ date_format: "YMD", language: "sv" }), "2025-09-04");
  assert.equal(as({ date_format: "DMY", language: "de" }), "4.9.2025");
  assert.equal(as({ date_format: "custom", date_format_custom: "YYYY-MM-DD" }), "2025-09-04");
  assert.equal(as({ date_format: "custom", date_format_custom: "D.M.YY" }), "4.9.25");
  for (const bad of [undefined, "", "YYYY", "DD/DD/YYYY", "YYYY-MM-DD hh"]) assert.equal(as({ date_format: "custom", date_format_custom: bad }), "Sep 4, 2025", bad);
  // Without a year it stays in words, as Home Assistant writes such a date.
  assert.equal(shortDayText("2025-09-04T12:00:00Z", p({ date_format: "DMY", time_zone: "server", home_zone: "UTC" })), "Sep 4");
  assert.equal(dayText("no date", p()), "no date");
  assert.deepEqual([monthText(3, "short", undefined, p()), monthText(3, "long", 2026, p()), weekdayText(1, p()), weekdayText(7, p())], ["Mar", "March 2026", "Mon", "Sun"]);
});

test("a day and a time together", () => {
  const at = "2025-09-14T20:15:00Z";
  const zone = { time_zone: "server", home_zone: "UTC" };
  assert.equal(plain(dayTimeText(at, p(zone))), "Sep 14, 2025, 8:15 PM");
  assert.equal(plain(dayTimeText(at, p({ ...zone, date_format: "DMY", time_format: "24" }))), "14/9/2025, 20:15");
  assert.deepEqual([dayTimeText("nonsense", p()), timeText("nonsense", p()), dayOf("nonsense", p())], ["", "", ""]);
});

test("the home's time zone moves the day, the clock and the form fields together", () => {
  const home = p({ time_zone: "server", home_zone: "America/Chicago", time_format: "24" });
  const at = "2026-01-01T03:30:00.000Z"; // still New Year's Eve in Chicago
  assert.equal(dayOf(at, home), "2025-12-31");
  assert.equal(timeText(at, home), "21:30");
  assert.equal(toLocalInput(at, home), "2025-12-31T21:30");
  assert.equal(fromLocalInput("2025-12-31T21:30", home), at);
  assert.equal(new Date(dayStart("2026-01-01", home)).toISOString(), "2026-01-01T06:00:00.000Z");
  assert.equal(homeDay(hass({ time_zone: "local" }, "America/Chicago"), at), "2025-12-31");
  assert.ok(Number.isNaN(localInputTime("", home)));
});

test("form times come back as typed on every hour of the year, in either time zone setting", () => {
  const before = process.env.TZ;
  try {
    for (const device of ["UTC", "Europe/Stockholm", "Australia/Lord_Howe"]) {
      process.env.TZ = device;
      for (const now of [p(), p({ time_zone: "server", home_zone: "America/Chicago" }), p({ time_zone: "server", home_zone: "Asia/Kathmandu" })]) {
        for (let h = Date.UTC(2026, 0, 1); h < Date.UTC(2027, 0, 1); h += 3_600_000) {
          const typed = toLocalInput(h, now);
          assert.equal(toLocalInput(localInputTime(typed, now), now), typed);
        }
        // The hour skipped in spring reads as one beside it, never as nothing.
        assert.ok(Math.abs(fromWallClock(Date.UTC(2026, 2, 8, 2, 30), now) - Date.UTC(2026, 2, 8, 2, 30)) < 86_400_000);
      }
    }
  } finally {
    if (before === undefined) delete process.env.TZ;
    else process.env.TZ = before;
  }
});

test("this device's time zone is the default", () => {
  const before = process.env.TZ;
  process.env.TZ = "Asia/Tokyo";
  try {
    assert.equal(dayOf("2025-12-31T20:00:00Z", p({ home_zone: "UTC" })), "2026-01-01");
    assert.equal(dayOf("2025-12-31T20:00:00Z", p({ home_zone: "UTC", time_zone: "local" })), "2026-01-01");
  } finally {
    if (before === undefined) delete process.env.TZ;
    else process.env.TZ = before;
  }
});

test("texts, scores and lengths follow the profile once hass is given", () => {
  const settings = { score_scale: "10", length_unit: "in" } as unknown as Settings;
  const german = hass({ language: "de" });
  setLanguage(german);
  assert.equal(scoreText(settings, 92), "9,2");
  assert.equal(lengthText(german, settings, 130), "5,12″");
  setLanguage(hass({ number_format: "decimal_comma" }));
  assert.equal(scoreText(settings, 92), "9,2");
  assert.equal(t("common.sticks", { count: 1234 }), "1.234 sticks");
  assert.equal(messageText({ key: "like.why_only", params: { percent: 62 } }), "62% alike");
  assert.match(t("year.title", { year: 2026 }), /2026/, "a year is not a quantity");
  setLanguageCode("en");
  assert.equal(scoreText(settings, 92), "9.2");
  assert.equal(dateText(hass({ date_format: "DMY" }), "2025-09-14"), "14/9/2025");
  assert.deepEqual([dateText(german, null), dateTimeText(german, null)], ["", ""]);
});

test("any language tag is usable", () => {
  assert.deepEqual([languageTag("en_US"), languageTag("sv"), languageTag(undefined), languageTag("not a tag")], ["en-US", "sv", "en", "en"]);
  assert.equal(profileOf({ language: "sv" }).language, "sv");
});

test("nothing else formats numbers, dates or times by itself", () => {
  const src = new URL("../src/", import.meta.url);
  const files = readdirSync(src, { recursive: true, encoding: "utf8" }).filter((f) => f.endsWith(".ts") && f !== "profile.ts");
  assert.ok(files.length > 100);
  const own = files.filter((f) => /toLocale(Date|Time)?String|Intl\.(DateTime|Number)Format\(/.test(readFileSync(new URL(f, src), "utf8")));
  assert.deepEqual(own, []);
});
