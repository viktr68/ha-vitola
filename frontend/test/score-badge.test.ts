// Published ratings on the cigar page (SPEC §9m): earlier ratings under the badge. Run: npm test.
import { test } from "node:test";
import assert from "node:assert/strict";
import "../src/i18n/all.ts";
import { setLanguageCode } from "../src/i18n/index.ts";
import { earlierText } from "../src/score-badge.ts";
import type { Cigar, PublishedRating } from "../src/api.ts";

const cigar = (history: PublishedRating[], latest: PublishedRating | null): Cigar =>
  ({
    id: "c1",
    published_ratings: history,
    published_rating: latest?.score ?? null,
    published_rating_source: latest?.source ?? "",
    published_rating_year: latest?.year ?? null,
  }) as Cigar;

const ca = (score: number, year: number | null): PublishedRating => ({ score, source: "Cigar Aficionado", year });

test("one rating has no earlier line", () => {
  setLanguageCode("en");
  assert.equal(earlierText(cigar([ca(92, 2025)], ca(92, 2025))), "");
});

test("earlier ratings newest first; a source shows only when it differs from the latest's", () => {
  setLanguageCode("en");
  const history = [ca(89, 2019), { score: 94, source: "Cigar Journal", year: 2022 }, ca(92, 2025), ca(90, null)];
  assert.equal(earlierText(cigar(history, ca(92, 2025))), "Earlier: Cigar Journal 94 · 2022, 89 · 2019, 90");
});

test("Swedish", () => {
  setLanguageCode("sv");
  assert.equal(earlierText(cigar([ca(89, 2019), ca(92, 2025)], ca(92, 2025))), "Tidigare: 89 · 2019");
  setLanguageCode("en");
});
