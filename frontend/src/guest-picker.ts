// "Help me choose" on the guest page (SPEC §13.6): which cigars on the menu fit the guest's answers. Pure, and
// worked out on the guest's phone from the menu's own data; nothing is sent back.

import type { Answers, GuestData, GuestEntry } from "./guest/frame.ts";

/** One cigar as the server sends it (guest_menu.py, where the list of fields is kept). */
export interface MenuEntry extends GuestEntry {
  brand: string;
  cigar: string;
  length_mm: number | null;
  ring_gauge: number | null;
  shape: string | null;
  box_pressed: boolean;
  cap: string | null;
  wrapper: string;
  strength: string | null;
  country: string;
  /** By its size. */
  minutes: number | null;
  /** The kinds of drink that go best, by name. */
  goes_with: string[];
  /** How well each kind of drink goes with it, 0–1; empty when too little is known of the cigar. */
  fits: Record<string, number>;
  /** The household's average (0–100) and a magazine's; only when the host shows them. */
  score?: number | null;
  published?: { score: number; source: string; year: number | null } | null;
}

export interface MenuData extends GuestData<MenuEntry> {
  drinks: { family: string; kinds: { id: string; name: string }[] }[];
  inches: boolean;
  score_scale: string;
}

export const TIMES = ["short", "hour", "long"] as const;
export const STRENGTHS = ["mild", "medium", "full"] as const;
const LEVELS = ["mild", "mild_medium", "medium", "medium_full", "full"];

const SHOWN = 3;
/** From this a cigar fits an answer. */
const FITS = 0.75;
/** What a cigar gets for an answer it says nothing about: behind one that fits, ahead of one that doesn't. */
const UNKNOWN = 0.4;

const clamp = (n: number) => Math.max(0, Math.min(1, n));

/** 1 inside the time asked for, falling to 0 half an hour outside it. */
function timeFit(minutes: number | null, time: string): number {
  if (minutes == null) return UNKNOWN;
  const outside = time === "short" ? minutes - 45 : time === "long" ? 90 - minutes : Math.abs(minutes - 60) - 15;
  return outside <= 0 ? 1 : clamp(1 - outside / 30);
}

/** Per answer, how well each of the five levels fits. */
const STRENGTH_FIT: Record<string, number[]> = {
  mild: [1, 0.9, 0.4, 0.1, 0],
  medium: [0.2, 0.85, 1, 0.85, 0.2],
  full: [0, 0.1, 0.4, 0.9, 1],
};

function strengthFit(strength: string | null, wanted: string): number {
  return strength ? (STRENGTH_FIT[wanted]?.[LEVELS.indexOf(strength)] ?? UNKNOWN) : UNKNOWN;
}

/** Against the kind that goes best with this cigar, so a cigar little is known of isn't held back for it. */
export function drinkFit(entry: MenuEntry, kind: string): number {
  const all = Object.keys(entry.fits).map((k) => entry.fits[k]);
  const best = Math.max(0, ...all);
  return best > 0 ? clamp((entry.fits[kind] ?? 0) / best) : UNKNOWN;
}

export const goesWell = (entry: MenuEntry, kind: string): boolean => Object.keys(entry.fits).length > 0 && drinkFit(entry, kind) >= FITS;

function parts(entry: MenuEntry, answers: Answers): number[] {
  const out: number[] = [];
  if (answers.time) out.push(timeFit(entry.minutes, answers.time));
  if (answers.strength) out.push(strengthFit(entry.strength, answers.strength));
  if (answers.drink) out.push(drinkFit(entry, answers.drink));
  return out;
}

/** Every cigar that hasn't run out, best first, and how many of them fit every answer. `order` settles ties. */
function ranked(entries: MenuEntry[], answers: Answers, order: (id: string) => number): { list: MenuEntry[]; fitting: number } {
  const scored = entries
    .filter((entry) => !entry.unavailable)
    .map((entry) => {
      const p = parts(entry, answers);
      return { entry, fits: p.every((x) => x >= FITS), total: p.reduce((a, b) => a + b, 0) };
    })
    .sort((a, b) => Number(b.fits) - Number(a.fits) || b.total - a.total || order(a.entry.id) - order(b.entry.id));
  return { list: scored.map((s) => s.entry), fitting: scored.filter((s) => s.fits).length };
}

/** Up to three that fit every answer; when none does, the three that come closest. */
export function choose(entries: MenuEntry[], answers: Answers, order: (id: string) => number = () => 0): { list: MenuEntry[]; near: boolean } {
  const { list, fitting } = ranked(entries, answers, order);
  return { list: list.slice(0, fitting ? Math.min(fitting, SHOWN) : SHOWN), near: !fitting };
}

/** One by chance: of those that fit the answers so far, else of the closest. Another than `last` when there is one. */
export function surprise(entries: MenuEntry[], answers: Answers, last?: string, random: () => number = Math.random): MenuEntry | null {
  const { list, fitting } = ranked(entries, answers, () => 0);
  const pool = list.slice(0, fitting || SHOWN);
  const others = pool.filter((e) => e.id !== last);
  const from = others.length ? others : pool;
  return from[Math.floor(random() * from.length)] ?? null;
}
