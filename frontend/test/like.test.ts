// More like this (SPEC §9k): the why line's flavor words and the cigars "Something like…" offers. Run: npm test.
import { test } from "node:test";
import assert from "node:assert/strict";
import "../src/i18n/all.ts";
import * as backend from "../src/i18n/backend.ts";
import enFlavor from "../src/i18n/en/flavor.ts";
import deFlavor from "../src/i18n/de/flavor.ts";
import esFlavor from "../src/i18n/es/flavor.ts";
import svFlavor from "../src/i18n/sv/flavor.ts";
import { setLanguageCode } from "../src/i18n/index.ts";
import { messageText } from "../src/i18n/messages.ts";
import { likeChoices } from "../src/like-api.ts";
import type { Index } from "../src/api.ts";

test("the backend's flavor words are the panel's flavor wheel (groups lower-cased)", () => {
  for (const [wheel, strings] of [
    [enFlavor, backend.strings_en_flavor],
    [svFlavor, backend.strings_sv_flavor],
    [esFlavor, backend.strings_es_flavor],
    [deFlavor, backend.strings_de_flavor],
  ] as const) {
    const expected = Object.fromEntries(
      Object.entries(wheel as Record<string, string>)
        .filter(([key]) => key !== "group_mine")
        .map(([key, text]) => [key.replace(/ /g, "_"), key.startsWith("group_") ? text.toLowerCase() : text]),
    );
    assert.deepEqual(strings, expected);
  }
});

test("the why line renders in both languages", () => {
  const why = {
    key: "like.why",
    params: {
      percent: 82,
      parts: {
        items: [
          { key: "like.same_wrapper", params: {} },
          { key: "like.similar", params: { flavors: { key: "like.and", params: { a: { key: "flavor.cedar", params: {} }, b: { key: "flavor.cocoa", params: {} } } } } },
        ],
        sep: ", ",
      },
    },
  };
  setLanguageCode("en");
  assert.equal(messageText(why), "82 % alike: same wrapper, similar cedar and cocoa");
  setLanguageCode("sv");
  assert.equal(messageText(why), "82 % lik: samma täckblad, liknande ceder och kakao");
  setLanguageCode("en");
});

test("Something like… offers cigars with reviewed flavors or a known blend, by name", () => {
  const cigar = (id: string, brand: string, over: Record<string, unknown> = {}) => ({
    id, brand, line: "", vitola_name: "", wrapper: "", strength: null, country_of_origin: "", ...over,
  });
  const cigars = [
    cigar("a", "Oliva", { wrapper: "Habano" }),
    cigar("b", "Bare"),
    cigar("c", "Fuente", { strength: "full" }),
    cigar("d", "Davidoff"),
  ];
  const index = {
    cigars: new Map(cigars.map((c) => [c.id, c])),
    data: { reviews: [{ cigar_id: "d", thirds: { first: { flavors: [{ tag: "cedar", intensity: 2 }] } } }] },
  } as unknown as Index;
  assert.deepEqual(likeChoices(index).map((c) => c.id), ["d", "c", "a"]);
});
