// The language files (SPEC §6c). Run: npm test.
import { test } from "node:test";
import assert from "node:assert/strict";
import { BACKEND } from "../src/i18n/all.ts";
import { en } from "../src/i18n/en/index.ts";
import { TRANSLATED } from "../src/i18n/translated.ts";
import { enumLabel, flavorLabel, pickLanguage, setLanguageCode, t } from "../src/i18n/index.ts";
import { errorText, messageText, whyText } from "../src/i18n/messages.ts";
import { valueText } from "../src/climate-api.ts";
import { conditionText, percentSign, restingText, sizeText } from "../src/format.ts";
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

// The same checks for every language besides English. A partial one lacks texts on purpose, and each it has must differ.
for (const [code, { name, areas, same, partial }] of Object.entries(TRANSLATED)) {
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

  if (partial) {
    test(`every ${name} text differs from English`, () => {
      const texts = (lang: string) => {
        const { exceptions, ...strings } = BACKEND[lang];
        return { ...(lang === "en" ? EN : OTHER), exceptions, ...Object.fromEntries(Object.entries(strings).map(([s, v]) => [`strings_${s}`, v])) } as Lang;
      };
      const [english, other] = [texts("en"), texts(code)];
      assert.ok(keys(other).length > 0);
      assert.deepEqual(keys(other).filter((key) => JSON.stringify(get(english, key)) === JSON.stringify(get(other, key))), []);
      assert.deepEqual(same, {}, "a partial language leaves such a text out");
    });
    continue;
  }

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

// US spellings that must not reach a user of UK English. The Python tests have the same list for the server's files.
const US = /color|flavor|favorite|\bgray|\baging|\bcenter|\bcatalog\b|\b(milli|centi)?meters?\b|\bliters?\b|\btoward\b|\bdialog\b|canceled|labeled|\w(iz|yz)(e|ed|es|ing|ation)\b/i;
const US_OK = /\b(sizes?|sized)\b/gi;

test("no US spelling is left in what a UK English user sees", () => {
  const seen = (english: Lang, uk: Lang) =>
    keys(english).flatMap((key) => {
      const text = get(uk, key) ?? get(english, key)!;
      const shown = (typeof text === "string" ? [text] : Object.values(text)).join(" ").replace(/\{\w+\}/g, "").replace(US_OK, "");
      return US.test(shown) ? [`${key}: ${shown}`] : [];
    });
  assert.deepEqual(seen(EN, TRANSLATED["en-GB"].areas as unknown as Lang), []);
  assert.deepEqual(seen(BACKEND.en as unknown as Lang, BACKEND["en-GB"] as unknown as Lang), []);
});

test("UK English is its own texts over the English ones, plurals too", () => {
  setLanguageCode("en-GB");
  assert.equal(t("reviewForm.favorite"), "Favourite");
  assert.equal(t("palate.cigarFromSmokes", { count: 1 }), "From 1 smoke with flavours.");
  assert.equal(t("palate.cigarFromSmokes", { count: 2 }), "From 2 smokes with flavours.");
  assert.equal(messageText({ key: "picker.favorite" }), "a favourite");
  // Not in the UK files: English.
  assert.equal(t("common.sticks", { count: 1 }), "1 stick");
  assert.equal(t("common.sticks", { count: 3 }), "3 sticks");
  assert.equal(enumLabel("strength", "medium_full"), "Medium full");
  assert.equal(flavorLabel("black pepper"), "black pepper");
  assert.equal(messageText({ key: "no_cigar", params: { id: "x" } }), "No cigar x");
  setLanguageCode("en-AU");
  assert.equal(t("reviewForm.favorite"), "Favorite");
  setLanguageCode("en");
  assert.equal(t("reviewForm.favorite"), "Favorite");
});

test("the language follows Home Assistant's, falling back to English", () => {
  assert.equal(pickLanguage("sv"), "sv");
  assert.equal(pickLanguage("sv-FI"), "sv");
  assert.equal(pickLanguage("es"), "es");
  assert.equal(pickLanguage("es-419"), "es");
  assert.equal(pickLanguage("es_MX"), "es");
  assert.equal(pickLanguage("de-AT"), "de");
  for (const tag of ["en-GB", "en-gb", "en_GB"]) assert.equal(pickLanguage(tag), "en-GB");
  for (const tag of ["en", "en-AU", "en-US", "xx"]) assert.equal(pickLanguage(tag), "en");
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
  assert.equal(sizeText(hass, {} as never, cigar), "140 mm × ringmått 50");
  const today = new Date().toISOString().slice(0, 10);
  assert.equal(restingText({ into_humidor_on: today } as never), "lagras sedan i dag");
  setLanguageCode("es-419");
  assert.equal(t("common.sticks", { count: 1 }), "1 puro");
  assert.equal(t("common.sticks", { count: 3 }), "3 puros");
  assert.equal(enumLabel("strength", "medium_full"), "Media–fuerte");
  assert.equal(flavorLabel("black pepper"), "pimienta negra");
  assert.equal(sizeText(hass, {} as never, cigar), "140 mm × cepo 50");
  assert.equal(restingText({ into_humidor_on: today } as never), "en reposo desde hoy");
  setLanguageCode("en");
  assert.equal(t("common.sticks", { count: 1 }), "1 stick");
  assert.equal(sizeText(hass, {} as never, cigar), "140 mm × 50 ring");
  assert.equal(restingText({ into_humidor_on: today } as never), "resting since today");
});

test("a percent is written the language's way, in the readings and in the texts", () => {
  const seen = Object.fromEntries(
    ["en", "en-GB", "nl", "it", "sv", "es", "de", "fr"].map((code) => {
      setLanguageCode(code);
      return [code, valueText(68.24, "%").replace(/\s/g, " ")];
    }),
  );
  assert.deepEqual(seen, {
    en: "68.2%", "en-GB": "68.2%", nl: "68.2%", it: "68.2%", sv: "68.2 %", es: "68.2 %", de: "68.2 %", fr: "68.2 %",
  });
  // Never an ordinary space, which could leave the sign alone on the next line.
  assert.match(percentSign(), /^[\u00a0\u202f]%$/);
  assert.match(conditionText("humidity", { value: 60, unit: "%", min: 55, max: 65 } as never), /^60\s% \(55–65\)$/);
  assert.equal(valueText(18.24, "°C"), "18.2°C");
  assert.equal(valueText(5, "km/h"), "5 km/h");
  assert.equal(valueText(null, "%"), "—");

  // Every language's own texts, English and the server's (reasons, exceptions) included.
  const flat = (value: unknown): string[] =>
    typeof value === "string" ? [value] : value && typeof value === "object" ? Object.values(value).flatMap(flat) : [];
  const all: Record<string, unknown> = { en: EN, ...Object.fromEntries(Object.entries(TRANSLATED).map(([code, { areas }]) => [code, areas])) };
  for (const [code, areas] of Object.entries(all)) {
    setLanguageCode(code);
    const wrong = percentSign() === "%" ? /[\d}]\s%/ : /[\d}]%/;
    const server = flat(BACKEND[code]);
    assert.ok(server.length > 0, code);
    assert.deepEqual([...flat(areas), ...server].filter((text) => wrong.test(text)), [], code);
  }
  setLanguageCode("en");
});

test("errors without a Vitola key show their message", () => {
  assert.equal(errorText({ message: "Unauthorized" }), "Unauthorized");
  assert.equal(errorText("boom"), "boom");
  assert.equal(messageText({ key: "no_such_key" }), "no_such_key");
});

test("a pick's why line leaves the score to its badge", () => {
  const reason = {
    key: "picker.reason",
    params: {
      parts: {
        items: [{ key: "picker.favorite" }, { key: "picker.scored_average", params: { score: "92", count: 5 } }, { key: "picker.last_one" }],
        sep: " · ",
      },
    },
  };
  assert.equal(whyText(reason), "a favorite · your last one");
  assert.match(messageText(reason), /92/);
  assert.equal(whyText("plain text"), "plain text");
});
