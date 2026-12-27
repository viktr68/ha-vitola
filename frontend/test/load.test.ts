// Fetching a language when a user needs it (SPEC §6c). Run: npm test.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { CARD_AREAS, CARD_SECTIONS, CODES } from "../src/i18n/languages.ts";
import { Loader } from "../src/i18n/load.ts";
import { register, store, type Texts } from "../src/i18n/store.ts";
import TEXTS_CARD from "../src/i18n/en/card.ts";
import { TRANSLATED } from "../src/i18n/translated.ts";
import { t } from "../src/i18n/index.ts";

const texts = (save: string): Texts => ({ areas: { common: { save } }, exceptions: {}, strings: {} });
const sleep = (ms: number) => new Promise((done) => setTimeout(done, ms));
const fresh = () => {
  for (const lang of Object.keys(store.texts)) delete store.texts[lang];
  register("en", { areas: { common: { save: "Save", cancel: "Cancel" } }, exceptions: {}, strings: {} });
  store.language = "en";
};
const quiet = (run: () => Promise<void>) => async () => {
  const warn = console.warn;
  console.warn = () => undefined;
  try {
    await run();
  } finally {
    console.warn = warn;
  }
};

test("English needs no file; another language is fetched once, and drawn after it arrives", async () => {
  fresh();
  const asked: string[] = [];
  const loader = new Loader(async (lang) => (asked.push(lang), await sleep(5), texts("Spara")));
  assert.equal(loader.use("en"), undefined);
  assert.deepEqual(asked, []);
  const first = loader.use("sv");
  assert.ok(first);
  assert.equal(loader.use("sv"), first, "everyone waits for the same fetch");
  assert.equal(t("common.save"), "Save");
  await first;
  assert.equal(t("common.save"), "Spara");
  assert.equal(t("common.cancel"), "Cancel", "a key the language lacks is English");
  assert.equal(loader.use("sv"), undefined);
  assert.deepEqual(asked, ["sv"]);
});

test("UK English is fetched as its own file, and what it lacks is English", async () => {
  fresh();
  const asked: string[] = [];
  const loader = new Loader(async (lang) => (asked.push(lang), texts("Save, please")));
  await loader.use("en-GB");
  assert.deepEqual(asked, ["en-GB"]);
  assert.equal(t("common.save"), "Save, please");
  assert.equal(t("common.cancel"), "Cancel");
});

test("switching while a file is on the way ends in the language asked for last", async () => {
  fresh();
  const loader = new Loader(async (lang) => (await sleep(lang === "sv" ? 20 : 2), texts(lang)));
  const sv = loader.use("sv");
  const de = loader.use("de");
  await Promise.all([sv, de]);
  assert.equal(store.language, "de");
  loader.use("en");
  assert.equal(t("common.save"), "Save");
});

test("a failed fetch draws in English, is tried again by itself, and redraws once it works", quiet(async () => {
  fresh();
  const attempts: number[] = [];
  let redrawn = 0;
  const loader = new Loader(async (_lang, attempt) => {
    attempts.push(attempt);
    if (attempt < 3) throw new Error("offline");
    return texts("Spara");
  }, 1000, 20, () => redrawn++);
  await loader.use("sv");
  assert.equal(t("common.save"), "Save");
  assert.equal(loader.use("sv"), undefined, "later drawing doesn't wait");
  assert.deepEqual(attempts, [1], "not again at once");
  await sleep(150);
  assert.deepEqual(attempts, [1, 2, 3]);
  assert.equal(t("common.save"), "Spara");
  assert.equal(redrawn, 1);
}));

test("after a failed fetch, someone who has switched language is left alone", quiet(async () => {
  fresh();
  let tries = 0;
  const loader = new Loader(async () => {
    if (++tries === 1) throw new Error("offline");
    return texts("Spara");
  }, 1000, 10, () => assert.fail("nothing to redraw"));
  await loader.use("sv");
  loader.use("en");
  await sleep(40);
  assert.equal(tries, 1);
  assert.equal(store.language, "en");
}));

test("a slow file: draw in English, then change over by itself once it is here", async () => {
  fresh();
  let redrawn = 0;
  const loader = new Loader(async () => (await sleep(40), texts("Spara")), 5, 1000, () => redrawn++);
  await loader.use("sv");
  assert.equal(t("common.save"), "Save");
  assert.equal(loader.use("sv"), undefined);
  await sleep(60);
  assert.equal(t("common.save"), "Spara");
  assert.equal(redrawn, 1);
});

test("the panel's and the cards' texts for a language add up", () => {
  fresh();
  register("sv", { areas: { common: { save: "Spara" } }, exceptions: { a: "A" }, strings: { photo: { x: "X" } } });
  register("sv", { areas: { common: { cancel: "Avbryt" }, card: { y: "Y" } }, exceptions: { b: "B" }, strings: { photo: { z: "Z" } } });
  assert.deepEqual(store.texts.sv, {
    areas: { common: { save: "Spara", cancel: "Avbryt" }, card: { y: "Y" } },
    exceptions: { a: "A", b: "B" },
    strings: { photo: { x: "X", z: "Z" } },
  });
});

const TEXTS = TEXTS_CARD as Record<string, unknown>;
const dist = new URL("../../custom_components/vitola/frontend/", import.meta.url);

test("every language has its two built files, whole, and the bundles hold the hashes of these files", async () => {
  assert.deepEqual([...CODES].sort(), Object.keys(TRANSLATED).sort());
  assert.deepEqual(readdirSync(new URL("languages/", dist)).sort(), CODES.flatMap((c) => [`card-${c}.js`, `panel-${c}.js`]).sort());
  for (const lang of CODES) {
    for (const bundle of ["panel", "card"]) {
      const file = new URL(`languages/${bundle}-${lang}.js`, dist);
      assert.ok(existsSync(file));
      const built = ((await import(file.href)) as { default: Texts }).default;
      const { areas, partial } = TRANSLATED[lang];
      assert.deepEqual(built.areas, bundle === "panel" ? areas : Object.fromEntries(CARD_AREAS.filter((a) => !partial || areas[a]).map((a) => [a, areas[a]])));
      if (bundle === "card") assert.deepEqual(Object.keys(built.strings).sort(), [...CARD_SECTIONS].sort());
      const hash = createHash("sha256").update(readFileSync(file)).digest("hex").slice(0, 12);
      assert.ok(readFileSync(new URL(`vitola-${bundle}.js`, dist), "utf8").includes(hash), `vitola-${bundle}.js asks for ${bundle}-${lang}.js by its hash`);
    }
  }
});

test("the bundles hold no language but English", () => {
  for (const bundle of ["panel", "card"]) {
    const code = readFileSync(new URL(`vitola-${bundle}.js`, dist), "utf8");
    for (const [lang, { areas, partial }] of Object.entries(TRANSLATED)) {
      const own = partial ? Object.values(areas).flatMap((area) => Object.values(area)).filter((text) => typeof text === "string") : Object.entries(areas.card).flatMap(([key, text]) => (typeof text === "string" && text.length > 30 && text !== TEXTS[key] ? [text] : []));
      assert.ok(own.length > 0);
      for (const text of own) assert.ok(!code.includes(text), `${bundle} has ${lang}: ${text}`);
    }
  }
});
