// The guest page (SPEC §13.6): the picker, how an entry is written, the frame's rules and the built bundle.
// What the server lets out is tested in tests/test_guest*.py. Run: npm test.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import "../src/i18n/all.ts";
import { cigarSvg } from "../src/cigar-shape.ts";
import { fullLink, isLarge, spaced } from "../src/guest/frame.ts";
import { plainSvg, scoreLine, sizeLine } from "../src/guest-entry.ts";
import { choose, drinkFit, goesWell, type MenuEntry, surprise } from "../src/guest-picker.ts";
import { enumLabel, setLanguageCode, tMaybe } from "../src/i18n/index.ts";
import { capacity, encodeQr } from "../src/qr.ts";

const read = (path: string) => readFileSync(new URL(path, import.meta.url), "utf8");
const LANGS = ["en", "sv", "es", "de", "fr", "nl", "it"];

const cigar = (id: string, more: Partial<MenuEntry> = {}): MenuEntry => ({
  id, name: id, photo_id: null, brand: id, cigar: "", length_mm: 124, ring_gauge: 50, shape: "robusto", box_pressed: false, cap: null,
  wrapper: "", strength: null, country: "", minutes: null, goes_with: [], fits: {}, ...more,
});
const MENU = [
  cigar("short-mild", { minutes: 30, strength: "mild", fits: { espresso: 0.2, lager: 0.8 } }),
  cigar("hour-medium", { minutes: 60, strength: "medium", fits: { espresso: 0.5, lager: 0.5 } }),
  cigar("long-full", { minutes: 110, strength: "full", fits: { espresso: 0.9, lager: 0.1 } }),
  cigar("hour-full", { minutes: 65, strength: "full", fits: { espresso: 0.9, lager: 0.1 } }),
];
const ids = (list: MenuEntry[]) => list.map((e) => e.id);

test("each question narrows the menu, and any can be skipped", () => {
  assert.deepEqual(ids(choose(MENU, { time: "short" }).list), ["short-mild"]);
  assert.deepEqual(ids(choose(MENU, { time: "long" }).list), ["long-full"]);
  assert.deepEqual(ids(choose(MENU, { strength: "full" }).list), ["long-full", "hour-full"]);
  assert.deepEqual(ids(choose(MENU, { drink: "lager" }).list), ["short-mild", "hour-medium"]);
  assert.deepEqual(ids(choose(MENU, { time: "hour", strength: "full", drink: "espresso" }).list), ["hour-full"]);
  assert.equal(choose(MENU, { time: "hour" }).near, false);
  assert.equal(choose(MENU, {}).list.length, 3);
});

test("when nothing fits every answer, the closest are shown and said to be", () => {
  const { list, near } = choose(MENU, { time: "short", strength: "full" });
  assert.equal(near, true);
  assert.equal(list.length, 3);
  assert.deepEqual(choose([], { time: "short" }), { list: [], near: true });
});

test("never more than three, and a cigar that ran out is never one of them", () => {
  const many = Array.from({ length: 9 }, (_, i) => cigar(`c${i}`, { minutes: 60, unavailable: i < 5 }));
  assert.equal(choose(many, { time: "hour" }).list.length, 3);
  assert.ok(choose(many, { time: "hour" }).list.every((e) => !e.unavailable));
  for (let i = 0; i < 40; i++) assert.ok(!surprise(many, {})!.unavailable);
});

test("a cigar little is known of comes after one that fits, before one that doesn't", () => {
  assert.deepEqual(ids(choose([MENU[0], cigar("unknown"), MENU[2]], { strength: "medium", time: "short" }).list), ["short-mild", "unknown", "long-full"]);
  assert.deepEqual(ids(choose([cigar("unknown"), MENU[3]], { strength: "full" }).list), ["hour-full"]);
  assert.equal(goesWell(cigar("unknown"), "espresso"), false);
  assert.equal(drinkFit(MENU[2], "espresso"), 1);
  assert.equal(drinkFit(MENU[2], "gone"), 0);
});

test("a surprise fits the answers so far, and the next one is another", () => {
  for (let i = 0; i < 40; i++) {
    const first = surprise(MENU, { strength: "full" })!;
    assert.equal(first.strength, "full");
    assert.notEqual(surprise(MENU, { strength: "full" }, first.id)!.id, first.id);
  }
  assert.equal(surprise([MENU[0]], {}, "short-mild")!.id, "short-mild");
  assert.equal(surprise([], {}), null);
});

test("sizes and scores are written as in the rest of Vitola", () => {
  setLanguageCode("en");
  assert.equal(sizeLine(MENU[0], false), "124 mm × 50 ring");
  assert.equal(sizeLine(MENU[0], true), "4.88″ × 50 ring");
  assert.equal(sizeLine(cigar("x", { length_mm: null }), true), "50 ring");
  assert.deepEqual([scoreLine(91.6, "100"), scoreLine(92, "10"), scoreLine(90, "5")], ["92", "9.2", "4.5 ★"]);
});

test("a strength has the same word on the guest page as in Vitola", () => {
  for (const lang of LANGS) {
    setLanguageCode(lang);
    for (const s of ["mild", "mild_medium", "medium", "medium_full", "full"]) assert.equal(tMaybe(`guestMenu.strength_${s}`), enumLabel("strength", s));
  }
  setLanguageCode("en");
});

test("the drawing needs no inline style, which the page's policy refuses", () => {
  for (const cap of [null, "pigtail", "flag", "triple_cap", "sweet_tip"]) {
    const svg = cigarSvg({ length_mm: 150, ring_gauge: 52, shape: "torpedo", box_pressed: true, cap, wrapper: "Maduro" });
    assert.match(svg, / style="/);
    const plain = plainSvg(svg);
    assert.doesNotMatch(plain, / style=/);
    assert.equal((plain.match(/ fill="/g) ?? []).length, (svg.match(/[";]fill:/g) ?? []).length);
  }
});

test("the layout goes by the screen, or by what the link asks for", () => {
  assert.equal(isLarge("", 390, 844), false);
  assert.equal(isLarge("", 844, 390), false, "a phone on its side is still a phone");
  assert.equal(isLarge("", 1920, 1080), true);
  assert.equal(isLarge("", 768, 1024), true);
  assert.equal(isLarge("?view=large", 390, 844), true);
  assert.equal(isLarge("?view=larger", 390, 844), false);
});

test("the QR code holds the whole link, and stays coarse enough for a TV", () => {
  const code = "A".repeat(22);
  assert.equal(fullLink(`/api/vitola/guest/${code}`, "http://ha.local"), `http://ha.local/api/vitola/guest/${code}`);
  assert.equal(fullLink(`https://ha.example/api/vitola/guest/${code}`, "http://ha.local"), `https://ha.example/api/vitola/guest/${code}`);
  const link = `http://homeassistant.local:8123/api/vitola/guest/${code}`;
  const qr = encodeQr(link);
  assert.ok(qr.version <= 5 && qr.size <= 37, `version ${qr.version}`);
  assert.ok(link.length <= capacity(qr.version, qr.ecc));
  assert.equal(spaced("482913"), "482 913");
});

test("the frame knows nothing about cigars, so it can be copied as it is", () => {
  for (const file of ["frame.ts", "style.ts", "host-api.ts"]) {
    const code = read(`../src/guest/${file}`).replace('export const DOMAIN = "vitola";', "");
    assert.doesNotMatch(code, /cigar|vitola|humidor|stick|smok/i, file);
  }
  for (const lang of LANGS) assert.doesNotMatch(read(`../src/i18n/${lang}/guest.ts`), /cigar|puro|zigarr|sigar/i, lang);
});

test("the built page can be written into a script tag, and names no other address", () => {
  const code = read("../../custom_components/vitola/frontend/vitola-guest.js");
  assert.ok(code.length > 20000 && code.length < 80000, String(code.length));
  assert.doesNotMatch(code, /<\/script/i);
  const addresses = [...code.matchAll(/https?:\/\/[^"'`\s)]+/g)].map((m) => m[0]);
  assert.deepEqual(addresses.filter((a) => !a.startsWith("http://www.w3.org/")), []);
  assert.doesNotMatch(code, /globalThis|replaceAll|\bimport\(/, "nothing an older TV's browser lacks");
  const said = code.replace(/\\x([0-9A-F]{2})/g, (_, hex) => String.fromCharCode(parseInt(hex, 16)));
  for (const text of ["Help me choose", "Hjälp mig välja", "Ayúdame a elegir", "Hilf mir wählen", "Aidez-moi à choisir", "Help me kiezen", "Aiutami a scegliere"])
    assert.ok(said.includes(text), text);
});
