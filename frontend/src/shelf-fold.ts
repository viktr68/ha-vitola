// Which shelves are folded, and which stand side by side (§9l), on the Humidors screen (SPEC §9, screen 1),
// kept in this browser per user.

import type { ShelfLayout } from "./layout";

export const foldKey = (humidorId: string, shelf: string): string => `${humidorId}|${shelf}`;

/** What is kept: the folded shelves, or those shown side by side. */
export type ShelfChoice = "folded" | "standing";

const storeKey = (userId: string | undefined, what: ShelfChoice) => `vitola.${what}.${userId ?? "anyone"}`;

export function readFolded(userId?: string, what: ShelfChoice = "folded"): Set<string> {
  try {
    const saved = JSON.parse(localStorage.getItem(storeKey(userId, what)) ?? "[]");
    return new Set(Array.isArray(saved) ? saved.filter((k) => typeof k === "string") : []);
  } catch {
    return new Set();
  }
}

export function saveFolded(folded: Set<string>, userId?: string, what: ShelfChoice = "folded"): void {
  try {
    localStorage.setItem(storeKey(userId, what), JSON.stringify([...folded]));
  } catch {
    /* storage full or blocked: the fold still works until the page is left */
  }
}

/** The set with one shelf folded or unfolded. */
export function toggled(folded: Set<string>, key: string): Set<string> {
  const next = new Set(folded);
  if (!next.delete(key)) next.add(key);
  return next;
}

/** Sticks on a shelf, its compartments included. */
export const shelfCount = (s: ShelfLayout): number =>
  [s.loose, ...s.compartments.map((c) => c.lines)].flat().reduce((n, line) => n + line.count, 0);
