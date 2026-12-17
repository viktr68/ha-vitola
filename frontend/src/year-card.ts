// "Your year" as one picture (SPEC §9i), drawn with the review card's machinery
// (share-card.ts): same sizes, palettes, fonts, text fitting and JPEG encoding.
// Nothing leaves the device; what goes on the card is decided in yearCardContent.

import { t } from "./i18n/index.ts";
import { PALETTES, SERIF, SIZES, fitText, font, roundRect, type CardShape, type CardStyle } from "./share-card.ts";
import type { YearData, YearPerson } from "./year-api.ts";

export interface YearCardContent {
  year: string;
  /** "Sam's year in cigars", or the plain kicker when the name isn't ticked. */
  kicker: string;
  tiles: { value: string; label: string }[];
  rows: { label: string; value: string }[];
  flavors: string[];
}

/** What the picture may show beyond the counts: each off unless ticked (never remembered). */
export interface YearCardChoices {
  place: boolean;
  people: boolean;
  /** The user's own name, or null to leave it off. */
  name: string | null;
}

export interface YearCardHelpers {
  cigar: (id: string) => string;
  score: (value: number) => string;
  month: (month: number) => string;
  days: (days: number) => string;
  person: (p: YearPerson) => string;
  flavor: (key: string, label: string) => string;
  names: (names: string[]) => string;
  /** A number in the user's locale ("2,5" in Swedish). */
  number: (n: number) => string;
}

/** Hours with at most one decimal, as a number for the plural rules. */
export const hoursOf = (minutes: number): number => Math.round(minutes / 6) / 10;

/**
 * The card's text, from the year's figures. Only counts, cigar names, scores and dates;
 * the favorite place and the people met only when ticked. No prices, stores, humidors
 * or coordinates exist in YearData to begin with.
 */
export function yearCardContent(d: YearData, choices: YearCardChoices, h: YearCardHelpers, max = { flavors: 6, people: 3 }): YearCardContent {
  const tiles: YearCardContent["tiles"] = [{ value: String(d.smokes), label: t("year.tileSmokes", { count: d.smokes }) }];
  if (d.minutes) {
    const hours = hoursOf(d.minutes);
    tiles.push({ value: h.number(hours), label: t("year.tileHours", { count: hours }) });
  }
  if (d.new_brands?.length) tiles.push({ value: String(d.new_brands.length), label: t("year.tileNewBrands", { count: d.new_brands.length }) });
  if (d.new_countries?.length) tiles.push({ value: String(d.new_countries.length), label: t("year.tileNewCountries", { count: d.new_countries.length }) });

  const rows: YearCardContent["rows"] = [];
  if (d.top_scored) rows.push({ label: t("year.topScored"), value: t("year.cigarScore", { cigar: h.cigar(d.top_scored.cigar_id), score: h.score(d.top_scored.score) }) });
  if (d.most_smoked) rows.push({ label: t("year.mostSmoked"), value: t("year.cigarTimes", { cigar: h.cigar(d.most_smoked.cigar_id), count: d.most_smoked.smokes }) });
  if (d.busiest_month) rows.push({ label: t("year.busiestMonth"), value: t("year.monthSmokes", { month: h.month(d.busiest_month.month), count: d.busiest_month.smokes }) });
  if (d.longest_rested) rows.push({ label: t("year.longestRested"), value: t("year.cigarRested", { cigar: h.cigar(d.longest_rested.cigar_id), rest: h.days(d.longest_rested.days) }) });
  if (d.together) rows.push({ label: t("year.withOthers"), value: t("year.togetherSmokes", { count: d.together.smokes }) });
  if (choices.place && d.favorite_place?.name) rows.push({ label: t("year.favoritePlace"), value: d.favorite_place.name });
  if (choices.people && d.together?.people.length) {
    rows.push({ label: t("year.smokedWith"), value: h.names(d.together.people.slice(0, max.people).map(h.person)) });
  }
  return {
    year: String(d.year ?? ""),
    kicker: choices.name ? t("year.cardKickerName", { name: choices.name }) : t("year.cardKicker"),
    tiles,
    rows,
    flavors: (d.flavors ?? []).slice(0, max.flavors).map((f) => h.flavor(f.key, f.label)),
  };
}

/** Draw the year on `canvas` (resized to the shape), in the review card's colours and type. */
export function drawYearCard(canvas: HTMLCanvasElement, c: YearCardContent, shape: CardShape, style: CardStyle): void {
  const { w, h } = SIZES[shape];
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;
  const p = PALETTES[style];
  const story = shape === "story";
  const pad = story ? 84 : 64;
  const inner = w - pad * 2;
  const footer = story ? 120 : 84;
  const bottom = h - footer;

  ctx.fillStyle = p.bg;
  ctx.fillRect(0, 0, w, h);
  ctx.textBaseline = "alphabetic";

  // Kicker and the year.
  let y = story ? 200 : pad;
  const kicker = fitText(ctx, c.kicker, inner, 1, { max: story ? 40 : 32, min: 22, weight: 600 });
  ctx.fillStyle = p.soft;
  ctx.font = font(kicker.size, 600);
  y += kicker.size;
  ctx.fillText(kicker.lines[0] ?? "", pad, y);
  const yearSize = story ? 220 : 150;
  ctx.fillStyle = p.accent;
  ctx.font = font(yearSize, 700, SERIF);
  y += Math.round(yearSize * 0.92);
  ctx.fillText(c.year, pad - 4, y);
  y += story ? 60 : 36;

  // Tiles: up to four big numbers in one row.
  if (c.tiles.length) {
    const gap = 16;
    const n = c.tiles.length;
    const tw = (inner - gap * (n - 1)) / n;
    const th = story ? 200 : 150;
    c.tiles.forEach((tile, i) => {
      const x = pad + i * (tw + gap);
      ctx.fillStyle = p.chip;
      roundRect(ctx, x, y, tw, th, 22);
      ctx.fill();
      const value = fitText(ctx, tile.value, tw - 32, 1, { max: story ? 88 : 66, min: 36, weight: 700 });
      ctx.fillStyle = p.ink;
      ctx.font = font(value.size, 700);
      ctx.fillText(value.lines[0], x + 18, y + (story ? 104 : 78));
      const label = fitText(ctx, tile.label, tw - 32, 2, { max: story ? 30 : 24, min: story ? 22 : 18, weight: 500 });
      ctx.fillStyle = p.soft;
      ctx.font = font(label.size, 500);
      label.lines.forEach((l, j) => ctx.fillText(l, x + 18, y + (story ? 148 : 110) + j * Math.round(label.size * 1.15)));
    });
    y += th + (story ? 48 : 30);
  }

  // Flavor chips take one row at the bottom of the content; rows fill what is above.
  const chipSize = story ? 32 : 26;
  const chipH = Math.round(chipSize * 1.7);
  const flavorsHeight = c.flavors.length ? chipH + (story ? 70 : 52) : 0;
  const labelSize = story ? 30 : 24;
  const valueSize = story ? 40 : 32;
  // Rows get at least their minimum height and share out any room left, up to a limit.
  const room = bottom - flavorsHeight - y;
  const minRow = story ? 104 : 76;
  const fitRows = Math.max(0, Math.floor(room / minRow));
  const shown = Math.min(fitRows, c.rows.length);
  const rowH = shown ? Math.min(story ? 150 : 96, Math.floor(room / shown)) : minRow;
  for (const row of c.rows.slice(0, fitRows)) {
    ctx.fillStyle = p.accent;
    ctx.fillRect(pad, y + 4, 4, rowH - 20);
    const label = fitText(ctx, row.label, inner - 24, 1, { max: labelSize, min: Math.round(labelSize * 0.8), weight: 500 });
    ctx.fillStyle = p.soft;
    ctx.font = font(label.size, 500);
    ctx.fillText(label.lines[0], pad + 22, y + labelSize);
    const value = fitText(ctx, row.value, inner - 24, 1, { max: valueSize, min: Math.round(valueSize * 0.75), weight: 600, family: SERIF });
    ctx.fillStyle = p.ink;
    ctx.font = font(value.size, 600, SERIF);
    ctx.fillText(value.lines[0], pad + 22, y + labelSize + Math.round(valueSize * 1.15));
    y += rowH;
  }

  if (c.flavors.length) {
    y += story ? 16 : 6;
    ctx.fillStyle = p.soft;
    ctx.font = font(labelSize, 500);
    ctx.fillText(t("year.topFlavors"), pad, y + labelSize);
    y += labelSize + 14;
    ctx.font = font(chipSize, 500);
    let x = pad;
    for (const tag of c.flavors) {
      const tw = Math.min(ctx.measureText(tag).width + chipSize * 1.2, inner);
      if (x > pad && x + tw > pad + inner) break;
      ctx.fillStyle = p.chip;
      roundRect(ctx, x, y, tw, chipH, chipH / 2);
      ctx.fill();
      ctx.fillStyle = p.ink;
      ctx.fillText(tag, x + chipSize * 0.6, y + chipH * 0.68, tw - chipSize * 1.2);
      x += tw + 12;
    }
  }

  // The mark, as on review cards.
  ctx.fillStyle = p.accent;
  ctx.fillRect(pad, h - footer + (story ? 34 : 24), 56, 4);
  ctx.font = font(story ? 34 : 28, 600, SERIF);
  ctx.fillStyle = p.soft;
  ctx.textAlign = "right";
  ctx.fillText("Vitola", w - pad, h - (story ? 52 : 34));
  ctx.textAlign = "left";
}
