// The printable collection list (SPEC §8b): rows from what is in stock, and a
// standalone HTML document with its own print stylesheet. Read-only; nothing here
// talks to the server. The document is printed from an iframe of its own, so its
// styles never touch the panel or any other print stylesheet.

import type { Cigar, Hass, Holding, Index, Purchase } from "./api";
import { cigarSvg, frameFor, type CigarSize } from "./cigar-shape";
import { cigarName, dateText, enumLabel, money, restingSince, scoreText, sizeText, t } from "./format";
import { language, type Key } from "./i18n/index.ts";
import { spotText } from "./spot";

export type Grouping = "location" | "brand" | "menu";
export type Column = "size" | "silhouette" | "wrapper" | "strength" | "count" | "location" | "date_in" | "rested" | "price" | "score";

export const COLUMNS: Column[] = ["size", "silhouette", "wrapper", "strength", "count", "location", "date_in", "rested", "price", "score"];
/** The menu never shows counts, locations, dates or prices. */
export const MENU_COLUMNS: Column[] = ["size", "silhouette", "wrapper", "strength", "score"];

const COLUMN_KEYS: Record<Column, Key> = {
  size: "print.colSize",
  silhouette: "scale.silhouette",
  wrapper: "print.colWrapper",
  strength: "print.colStrength",
  count: "print.colCount",
  location: "print.colLocation",
  date_in: "print.colDateIn",
  rested: "print.colRested",
  price: "print.colPrice",
  score: "print.colScore",
};

/** A column's name in the current language. */
export const columnLabel = (c: Column): string => t(COLUMN_KEYS[c]);

export interface PrintOptions {
  /** Humidor ids to include; null = every humidor that is not archived. */
  humidors: string[] | null;
  grouping: Grouping;
  columns: Column[];
  /** Prices (per stick, and value in the totals). Off unless asked for; never in the menu. */
  prices: boolean;
  photos: boolean;
  /** Empty = the grouping's default title. */
  title: string;
  dateLine: boolean;
}

export const DEFAULT_OPTIONS: PrintOptions = {
  humidors: null,
  grouping: "location",
  columns: ["size", "strength", "count", "rested"],
  prices: false,
  photos: false,
  title: "",
  dateLine: true,
};

const TITLE_KEYS: Record<Grouping, Key> = {
  location: "print.titleLocation",
  brand: "print.titleBrand",
  menu: "print.titleMenu",
};

/** A style's title when the user gives none, in the current language. */
export const defaultTitle = (g: Grouping): string => t(TITLE_KEYS[g]);

export interface PrintRow {
  cigarId: string;
  /** Full name (location list) or the name without the brand (brand list, menu). */
  name: string;
  size: string;
  wrapper: string;
  strength: string;
  count: number;
  location: string;
  dateIn: string;
  rested: string;
  price: string;
  score: string;
  photoId: string | null;
  /** The cigar's size and shape, drawn to scale in the Silhouette column (SPEC §9l). */
  silhouette: CigarSize;
}

export interface PrintGroup {
  /** 1: a humidor or a brand; 2: a shelf or compartment inside a humidor. */
  level: 1 | 2;
  title: string;
  /** e.g. "42 sticks"; empty in the menu. */
  note: string;
  rows: PrintRow[];
}

export interface PrintTotals {
  sticks: number;
  cigars: number;
  /** Value at purchase price, one entry per currency; never added across currencies. */
  value: { currency: string; amount: number }[];
  /** Sticks with no price, left out of the value. */
  unpriced: number;
}

export interface PrintList {
  title: string;
  dateLine: string;
  grouping: Grouping;
  /** The columns actually shown, in order. */
  columns: Column[];
  groups: PrintGroup[];
  totals: PrintTotals;
}

/** What the options allow: the menu's fixed set, prices only when on, no location column in a location list. */
export function shownColumns(o: PrintOptions): Column[] {
  const allowed = o.grouping === "menu" ? MENU_COLUMNS : COLUMNS;
  return allowed.filter((c) => {
    if (!o.columns.includes(c) && c !== "price") return false;
    if (c === "price") return o.prices && o.grouping !== "menu";
    if (c === "location") return o.grouping === "brand";
    return true;
  });
}

const collator = new Intl.Collator(undefined, { sensitivity: "base", numeric: true });
const byName = (a: { name: string }, b: { name: string }) => collator.compare(a.name, b.name);

const stickCount = (n: number) => t("common.sticks", { count: n });
const cigarCount = (n: number) => t("print.cigarKinds", { count: n });

/** "14 months" for a date, the same steps as the cigar page's "resting 14 months". */
export function restedFor(since: string, now = Date.now()): string {
  const days = Math.max(0, Math.floor((now - new Date(since + "T00:00:00").getTime()) / 86_400_000));
  if (days >= 365 * 2) return t("print.restedYears", { count: Math.floor(days / 365) });
  if (days >= 60) return t("print.restedMonths", { count: Math.floor(days / 30.44) });
  if (days >= 14) return t("print.restedWeeks", { count: Math.floor(days / 7) });
  return t("print.restedDays", { count: days });
}

/** A stick's purchase price in its currency, or null when the purchase has no price. */
function perStick(p: Purchase | undefined, fallbackCurrency: string): { currency: string; amount: number } | null {
  if (!p || p.price_total == null || !p.quantity) return null;
  return { currency: p.currency || fallbackCurrency, amount: p.price_total / p.quantity };
}

/** Builds the list. `now` is for tests. */
export function buildPrintList(hass: Hass, index: Index, o: PrintOptions, now = Date.now()): PrintList {
  const columns = shownColumns(o);
  const fallbackCurrency = index.data.currency || hass.config.currency || "USD";
  const humidors = index.data.humidors
    .filter((h) => !h.archived && (o.humidors == null || o.humidors.includes(h.id)))
    .sort(byName);
  const humidorIds = new Set(humidors.map((h) => h.id));
  const holdings = index.data.holdings.filter((h) => humidorIds.has(h.humidor_id) && h.quantity > 0);
  const many = humidors.length > 1;

  const scores = new Map<string, string>();
  const scoreOf = (cigarId: string) => {
    if (!scores.has(cigarId)) {
      scores.set(cigarId, scoreText(index.settings, index.averageScore(index.reviewsOf(cigarId))));
    }
    return scores.get(cigarId)!;
  };

  const where = (h: Holding) => {
    const humidor = index.humidors.get(h.humidor_id);
    return [many ? humidor?.name : "", spotText(h.shelf, h.compartment)].filter(Boolean).join(" · ") || humidor?.name || "";
  };

  /** One row from the holdings of one cigar (in one spot, or everywhere). */
  const row = (cigar: Cigar, hs: Holding[], withBrand: boolean): PrintRow => {
    const count = hs.reduce((n, h) => n + h.quantity, 0);
    const purchases = hs.map((h) => index.purchases.get(h.purchase_id)).filter((p): p is Purchase => !!p);
    const since = purchases.map(restingSince).sort()[0] ?? "";
    // Price per stick, averaged over the sticks, one figure per currency.
    const sums = new Map<string, { amount: number; sticks: number }>();
    for (const h of hs) {
      const price = perStick(index.purchases.get(h.purchase_id), fallbackCurrency);
      if (!price) continue;
      const sum = sums.get(price.currency) ?? { amount: 0, sticks: 0 };
      sum.amount += price.amount * h.quantity;
      sum.sticks += h.quantity;
      sums.set(price.currency, sum);
    }
    const locations = new Map<string, number>();
    for (const h of hs) locations.set(where(h), (locations.get(where(h)) ?? 0) + h.quantity);
    const rest = [cigar.line, cigar.vitola_name].filter(Boolean).join(" ");
    return {
      cigarId: cigar.id,
      name: withBrand ? cigarName(cigar) : rest || cigar.brand,
      size: [sizeText(hass, index.settings, cigar), enumLabel("shape", cigar.shape), cigar.box_pressed ? t("common.boxPressed") : ""].filter(Boolean).join(", "),
      wrapper: cigar.wrapper,
      strength: enumLabel("strength", cigar.strength),
      count,
      location: [...locations.entries()]
        .map(([place, n]) => (locations.size > 1 ? `${place} (${n})` : place))
        .join("; "),
      dateIn: since ? dateText(hass, since) : "",
      rested: since ? restedFor(since, now) : "",
      price: [...sums.entries()]
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([currency, s]) => money(hass, s.amount / s.sticks, currency))
        .join(" / "),
      score: scoreOf(cigar.id),
      photoId: cigar.band_photo_id ?? cigar.photo_ids?.[0] ?? null,
      silhouette: cigar,
    };
  };

  /** Rows for a set of holdings: one per cigar. */
  const rowsOf = (hs: Holding[], withBrand: boolean): PrintRow[] => {
    const byCigar = new Map<string, Holding[]>();
    for (const h of hs) {
      const cigar = index.cigarOf(h);
      if (!cigar) continue;
      byCigar.set(cigar.id, [...(byCigar.get(cigar.id) ?? []), h]);
    }
    return [...byCigar.entries()].map(([id, list]) => row(index.cigars.get(id)!, list, withBrand)).sort(byName);
  };

  const groups: PrintGroup[] = [];
  const sticks = (hs: Holding[]) => hs.reduce((n, h) => n + h.quantity, 0);
  if (o.grouping === "location") {
    for (const humidor of humidors) {
      const inside = holdings.filter((h) => h.humidor_id === humidor.id);
      if (!inside.length) continue;
      groups.push({ level: 1, title: humidor.name, note: stickCount(sticks(inside)), rows: [] });
      // Shelves in the humidor's own order, compartments in theirs, then sticks on no shelf.
      const spots: { shelf: string; compartment: string }[] = [];
      for (const shelf of humidor.shelves) {
        spots.push({ shelf, compartment: "" });
        for (const c of humidor.compartments?.[shelf] ?? []) spots.push({ shelf, compartment: c });
      }
      const known = new Set(spots.map((s) => `${s.shelf}\u001f${s.compartment}`));
      const keyOf = (h: Holding) => {
        const key = `${h.shelf ?? ""}\u001f${h.shelf ? (h.compartment ?? "") : ""}`;
        return known.has(key) ? key : `${h.shelf && known.has(`${h.shelf}\u001f`) ? h.shelf : ""}\u001f`;
      };
      for (const spot of [...spots, { shelf: "", compartment: "" }]) {
        const key = `${spot.shelf}\u001f${spot.compartment}`;
        const here = inside.filter((h) => keyOf(h) === key);
        if (!here.length) continue;
        const title = spot.shelf ? spotText(spot.shelf, spot.compartment) : humidor.shelves.length ? t("print.noShelf") : "";
        if (title) groups.push({ level: 2, title, note: stickCount(sticks(here)), rows: rowsOf(here, true) });
        else groups[groups.length - 1].rows.push(...rowsOf(here, true));
      }
    }
  } else {
    const brands = new Map<string, Holding[]>();
    for (const h of holdings) {
      const brand = index.cigarOf(h)?.brand.trim() || t("print.otherBrand");
      // Same brand, any case or accents: "Padrón" and "Padron" are one group.
      const key = [...brands.keys()].find((b) => collator.compare(b, brand) === 0) ?? brand;
      brands.set(key, [...(brands.get(key) ?? []), h]);
    }
    for (const [brand, hs] of [...brands.entries()].sort(([a], [b]) => collator.compare(a, b))) {
      const rows = rowsOf(hs, false);
      groups.push({
        level: 1,
        title: brand,
        note: o.grouping === "menu" ? "" : `${cigarCount(rows.length)}, ${stickCount(sticks(hs))}`,
        rows,
      });
    }
  }

  const value = new Map<string, number>();
  let unpriced = 0;
  for (const h of holdings) {
    const price = perStick(index.purchases.get(h.purchase_id), fallbackCurrency);
    if (!price) unpriced += h.quantity;
    else value.set(price.currency, (value.get(price.currency) ?? 0) + price.amount * h.quantity);
  }
  return {
    title: o.title.trim() || defaultTitle(o.grouping),
    dateLine: o.dateLine ? dateText(hass, isoDay(now)) : "",
    grouping: o.grouping,
    columns,
    groups,
    totals: {
      sticks: sticks(holdings),
      cigars: new Set(holdings.map((h) => index.cigarOf(h)?.id).filter(Boolean)).size,
      value: [...value.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([currency, amount]) => ({ currency, amount })),
      unpriced,
    },
  };
}

function isoDay(ms: number): string {
  const d = new Date(ms);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

const ESC: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
export const esc = (s: string): string => s.replace(/[&<>"']/g, (c) => ESC[c]);

/**
 * The whole list as one HTML document. `photoSrc` gives each photo's src (a signed
 * path, or a data: URL for a saved file); missing ones print without a picture.
 */
export function printDocument(hass: Hass, list: PrintList, photoSrc: Map<string, string> | null, lang = language()): string {
  const menu = list.grouping === "menu";
  const cols = list.columns;
  const photos = !!photoSrc;
  const silhouettes = cols.includes("silhouette");
  const span = 1 + (photos ? 1 : 0) + (menu ? 1 + (silhouettes ? 1 : 0) : cols.length);
  // One frame for the whole list, so every silhouette is drawn at the same scale.
  const frame = silhouettes ? frameFor(list.groups.flatMap((g) => g.rows.map((r) => r.silhouette))) : 0;
  const silhouette = (r: PrintRow) => `<td class="c-silhouette">${cigarSvg(r.silhouette, { frame, palette: "print" })}</td>`;
  const img = (r: PrintRow) => {
    const src = r.photoId ? photoSrc?.get(r.photoId) : undefined;
    return `<td class="pic">${src ? `<img src="${esc(src)}" alt="">` : ""}</td>`;
  };
  const cell = (r: PrintRow, c: Column) => {
    if (c === "silhouette") return silhouette(r);
    const v = c === "count" ? String(r.count) : r[({ date_in: "dateIn" } as Record<string, keyof PrintRow>)[c] ?? (c as keyof PrintRow)];
    return `<td class="c-${c}">${esc(String(v ?? ""))}</td>`;
  };
  const line = (r: PrintRow) => {
    if (menu) {
      const sub = cols.filter((c) => c !== "score" && c !== "silhouette").map((c) => r[c as "size" | "wrapper" | "strength"]).filter(Boolean);
      const score = cols.includes("score") && r.score ? r.score : "";
      return `<tr class="row">${photos ? img(r) : ""}<td class="name"><span class="item">${esc(r.name)}</span>${
        sub.length ? `<span class="sub">${esc(sub.join(" · "))}</span>` : ""
      }</td>${silhouettes ? silhouette(r) : ""}<td class="c-score">${esc(score)}</td></tr>`;
    }
    return `<tr class="row">${photos ? img(r) : ""}<td class="name">${esc(r.name)}</td>${cols.map((c) => cell(r, c)).join("")}</tr>`;
  };
  const head = (g: PrintGroup) =>
    `<tr class="h${g.level}"><td colspan="${span}"><span>${esc(g.title)}</span>${g.note ? `<span class="note">${esc(g.note)}</span>` : ""}</td></tr>`;

  // A heading travels with its first row: both sit in one tbody that may not break.
  const bodies: string[] = [];
  let pending: string[] = [];
  for (const g of list.groups) {
    pending.push(head(g));
    if (!g.rows.length) continue;
    bodies.push(`<tbody class="keep">${pending.join("")}${line(g.rows[0])}</tbody>`);
    pending = [];
    if (g.rows.length > 1) bodies.push(`<tbody>${g.rows.slice(1).map(line).join("")}</tbody>`);
  }

  const tot = list.totals;
  const totals = menu
    ? ""
    : `<section class="totals"><span>${esc(stickCount(tot.sticks))}</span><span>${esc(cigarCount(tot.cigars))}</span>${
        cols.includes("price")
          ? tot.value.map((v) => `<span>${esc(money(hass, v.amount, v.currency))}</span>`).join("") +
            (tot.value.length ? "" : `<span>${esc(t("print.noPrices"))}</span>`) +
            (tot.unpriced && tot.value.length ? `<span class="note">${esc(t("print.unpriced", { count: tot.unpriced }))}</span>` : "")
          : ""
      }</section>`;

  const colHead = menu
    ? ""
    : `<tr class="cols">${photos ? "<th></th>" : ""}<th>${esc(t("print.colCigar"))}</th>${cols
        .map((c) => `<th class="c-${c}">${esc(columnLabel(c))}</th>`)
        .join("")}</tr>`;

  return `<!DOCTYPE html>
<html lang="${esc(lang)}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(list.title)}</title>
<style>${PRINT_CSS}</style></head>
<body class="${menu ? "menu" : "list"}${photos ? " photos" : ""}">
<table>
<thead><tr class="title"><th colspan="${span}"><span class="t">${esc(list.title)}</span>${
    list.dateLine ? `<span class="d">${esc(list.dateLine)}</span>` : ""
  }</th></tr>${colHead}</thead>
${bodies.join("\n") || `<tbody><tr><td class="empty" colspan="${span}">${esc(t("print.empty"))}</td></tr></tbody>`}
</table>
${totals}
</body></html>`;
}

// Black on white whatever the HA theme. Rows and headings never split; the
// table header (title and column names) repeats on each page.
const PRINT_CSS = `
@page { margin: 14mm 12mm 16mm; @bottom-right { content: counter(page) " / " counter(pages); font: 8pt system-ui, sans-serif; color: #444; } }
* { box-sizing: border-box; }
html { background: #fff; color: #000; -webkit-text-size-adjust: 100%; }
body { margin: 0; font: 10pt/1.3 system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif; }
table { width: 100%; border-collapse: collapse; }
thead { display: table-header-group; }
tbody.keep, tr { break-inside: avoid; page-break-inside: avoid; }
th, td { text-align: left; vertical-align: top; padding: 3pt 5pt 3pt 0; }
tr.title th { padding: 0 0 6pt; border-bottom: 1.5pt solid #000; }
tr.title .t { font-size: 15pt; font-weight: 700; }
tr.title .d { float: right; font-size: 9pt; font-weight: 400; padding-top: 5pt; }
tr.cols th { font-size: 8pt; font-weight: 600; text-transform: uppercase; letter-spacing: .03em; color: #333; border-bottom: .75pt solid #000; padding-top: 5pt; }
tr.row td { border-bottom: .5pt solid #bbb; }
tr.h1 td { font-size: 12pt; font-weight: 700; padding-top: 12pt; border-bottom: 1pt solid #000; }
tr.h2 td { font-size: 10pt; font-weight: 600; padding-top: 8pt; border-bottom: .75pt solid #555; }
tr.h1 .note, tr.h2 .note { float: right; font-weight: 400; font-size: 9pt; }
td.name { font-weight: 500; min-width: 9em; }
.c-count, .c-price, .c-score, .c-rested { text-align: right; white-space: nowrap; }
.c-date_in { white-space: nowrap; }
td.pic { width: 24pt; padding-right: 6pt; }
td.pic img { width: 24pt; height: 24pt; object-fit: cover; display: block; border-radius: 2pt; }
.totals { display: flex; flex-wrap: wrap; gap: 4pt 16pt; margin-top: 10pt; padding-top: 6pt; border-top: 1.5pt solid #000; font-weight: 600; break-inside: avoid; }
.totals .note { font-weight: 400; }
td.c-silhouette { width: 38mm; vertical-align: middle; }
td.c-silhouette svg { display: block; width: 38mm; height: auto; }
td.empty { padding: 16pt 0; color: #444; }
body.menu { font-family: Georgia, "Times New Roman", serif; }
body.menu tr.title th { text-align: center; border-bottom: none; padding-bottom: 10pt; }
body.menu tr.title .t { font-size: 20pt; font-weight: 400; letter-spacing: .08em; text-transform: uppercase; display: block; }
body.menu tr.title .d { float: none; display: block; padding-top: 2pt; }
body.menu tr.h1 td { text-align: center; font-size: 11pt; font-weight: 400; letter-spacing: .12em; text-transform: uppercase; border-bottom: .5pt solid #000; padding-top: 14pt; }
body.menu td { padding-top: 5pt; padding-bottom: 5pt; }
body.menu tr.row td { border-bottom: none; }
body.menu .item { display: block; font-size: 11pt; }
body.menu .sub { display: block; font-size: 9pt; font-weight: 400; color: #333; font-style: italic; }
body.menu .c-score { font-size: 11pt; vertical-align: middle; }
@media screen {
  html { background: #fff; }
  body { padding: 16px; max-width: 900px; margin: 0 auto; }
}
`;
