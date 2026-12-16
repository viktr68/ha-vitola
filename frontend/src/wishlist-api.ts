// The wishlist's records and websocket calls (SPEC §4, §9e).

import type { Hass, Index } from "./api";

export type Priority = "low" | "normal" | "high";
export const PRIORITIES: Priority[] = ["high", "normal", "low"];

export interface WishlistEntry {
  id: string;
  cigar_id: string;
  note: string;
  priority: Priority;
  product_url: string | null;
  quantity: number | null;
  /** Set when a purchase ticked it off; the entry then leaves the active list. */
  bought_on: string | null;
  purchase_id: string | null;
  created_at: string;
  updated_at: string;
  created_by: string | null;
}

export type WishlistValues = Partial<Pick<WishlistEntry, "note" | "priority" | "product_url" | "quantity">>;

export const wishlistApi = {
  add: (hass: Hass, target: { cigar_id: string } | { new_cigar: Record<string, unknown> }, values: WishlistValues = {}) =>
    hass.callWS<{ entry: WishlistEntry; created: boolean }>({ type: "vitola/wishlist/add", ...target, values }),
  update: (hass: Hass, entry_id: string, values: WishlistValues) =>
    hass.callWS<WishlistEntry>({ type: "vitola/wishlist/update", entry_id, values }),
  remove: (hass: Hass, entry_id: string) => hass.callWS<void>({ type: "vitola/wishlist/remove", entry_id }),
  restore: (hass: Hass, entry_id: string) =>
    hass.callWS<WishlistEntry>({ type: "vitola/wishlist/restore", entry_id }),
};

/** Every entry, active and bought. Older servers send none. */
export const wishlistOf = (index: Index): WishlistEntry[] => index.data.wishlist ?? [];

/** The cigar's entry that is still wanted, if any. */
export const activeEntry = (index: Index, cigarId: string): WishlistEntry | undefined =>
  wishlistOf(index).find((e) => e.cigar_id === cigarId && !e.bought_on);
