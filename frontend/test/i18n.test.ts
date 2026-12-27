// The language files (SPEC §6c). Run: npm test.
import { test } from "node:test";
import assert from "node:assert/strict";
import "../src/i18n/all.ts";
import { en } from "../src/i18n/en/index.ts";
import { TRANSLATED } from "../src/i18n/translated.ts";
import { enumLabel, flavorLabel, pickLanguage, setLanguageCode, t } from "../src/i18n/index.ts";
import { errorText, messageText } from "../src/i18n/messages.ts";
import { restingText, sizeText } from "../src/format.ts";
import type { Text } from "../src/i18n/types.ts";

type Lang = Record<string, Record<string, Text>>;
const EN = en as unknown as Lang;

const placeholders = (text: Text): string[] => {
  const all = typeof text === "string" ? [text] : Object.values(text);
  return [...new Set(all.flatMap((s) => [...(s ?? "").matchAll(/\{(\w+)\}/g)].map((m) => m[1])))].sort();
};
const keys = (lang: Lang) => Object.entries(lang).flatMap(([area, texts]) => Object.keys(texts).map((k) => `${area}.${k}`));
const get = (lang: Lang, key: string) => {
  const dot = key.indexOf(".");
  return lang[key.slice(0, dot)]?.[key.slice(dot + 1)];
};

// The same checks for every language besides English.
for (const [code, { name, areas, same }] of Object.entries(TRANSLATED)) {
  const OTHER = areas as unknown as Lang;

  test(`every ${name} key exists in English, with the same placeholders and plural shape`, () => {
    const problems: string[] = [];
    const allowed = new Intl.PluralRules(code).resolvedOptions().pluralCategories;
    for (const key of keys(OTHER)) {
      const e = get(EN, key);
      const o = get(OTHER, key)!;
      if (e === undefined) {
        problems.push(`${key}: not in English`);
        continue;
      }
      // A plural's forms may drop {count} (e.g. "resting 1 day"), so compare all forms together.
      if (placeholders(e).join() !== placeholders(o).join()) problems.push(`${key}: placeholders ${placeholders(o)} vs ${placeholders(e)}`);
      if ((typeof e === "string") !== (typeof o === "string")) problems.push(`${key}: plural in one language only`);
      if (typeof o !== "string") {
        for (const form of Object.keys(o)) if (!allowed.includes(form as Intl.LDMLPluralRule)) problems.push(`${key}: no "${form}" form in ${name}`);
      }
    }
    assert.deepEqual(problems, []);
  });

  test(`no English key is missing from ${name}`, () => {
    const missing = keys(EN).filter((key) => get(OTHER, key) === undefined);
    assert.deepEqual(missing, []);
  });

  test(`no ${name} text is left in English, except words that are the same in both`, () => {
    const listed = new Set(Object.entries(same).flatMap(([area, ks]) => ks.map((k) => `${area}.${k}`)));
    const leftover = keys(OTHER).filter((key) => {
      if (listed.has(key)) return false;
      const e = get(EN, key);
      const o = get(OTHER, key);
      return JSON.stringify(e) === JSON.stringify(o) && /[a-z]{3}/i.test(JSON.stringify(e));
    });
    assert.deepEqual(leftover, []);
    for (const key of listed) assert.ok(get(EN, key) !== undefined, `same: ${key} is not a key`);
  });
}

test("the language follows Home Assistant's, falling back to English", () => {
  assert.equal(pickLanguage("sv"), "sv");
  assert.equal(pickLanguage("sv-FI"), "sv");
  assert.equal(pickLanguage("es"), "es");
  assert.equal(pickLanguage("es-419"), "es");
  assert.equal(pickLanguage("es_MX"), "es");
  assert.equal(pickLanguage("de-AT"), "de");
  assert.equal(pickLanguage("fr"), "en");
  assert.equal(pickLanguage(undefined), "en");
});

test("helpers speak Swedish, Spanish and English", () => {
  const hass = { config: { unit_system: { length: "km" } } } as never;
  const cigar = { brand: "Padrón", line: "1964", vitola_name: null, length_mm: 140, ring_gauge: 50 } as never;
  setLanguageCode("sv");
  assert.equal(t("common.sticks", { count: 1 }), "1 cigarr");
  assert.equal(t("common.sticks", { count: 3 }), "3 cigarrer");
  assert.equal(enumLabel("strength", "medium_full"), "Medel–kraftig");
  assert.equal(enumLabel("strength", "something_new"), "Something new");
  assert.equal(flavorLabel("black pepper"), "svartpeppar");
  assert.equal(flavorLabel("my own tag"), "my own tag");
  assert.equal(sizeText(hass, cigar), "140 mm × ringmått 50");
  const today = new Date().toISOString().slice(0, 10);
  assert.equal(restingText({ into_humidor_on: today } as never), "lagras sedan i dag");
  setLanguageCode("es-419");
  assert.equal(t("common.sticks", { count: 1 }), "1 puro");
  assert.equal(t("common.sticks", { count: 3 }), "3 puros");
  assert.equal(enumLabel("strength", "medium_full"), "Media–fuerte");
  assert.equal(flavorLabel("black pepper"), "pimienta negra");
  assert.equal(sizeText(hass, cigar), "140 mm × cepo 50");
  assert.equal(restingText({ into_humidor_on: today } as never), "en reposo desde hoy");
  setLanguageCode("en");
  assert.equal(t("common.sticks", { count: 1 }), "1 stick");
  assert.equal(sizeText(hass, cigar), "140 mm × 50 ring");
  assert.equal(restingText({ into_humidor_on: today } as never), "resting since today");
});

test("errors without a Vitola key show their message", () => {
  assert.equal(errorText({ message: "Unauthorized" }), "Unauthorized");
  assert.equal(errorText("boom"), "boom");
  assert.equal(messageText({ key: "no_such_key" }), "no_such_key");
});
