// Supplies: packs, beads, butane and the rest (SPEC §4d). Records, websocket calls and helpers.

import type { Hass, Index } from "./api";
import { t, type Key } from "./i18n/index.ts";

export const SUPPLY_KINDS = ["humidity_pack", "beads", "butane", "matches", "cedar", "other"] as const;
export type SupplyKind = (typeof SUPPLY_KINDS)[number];

export interface Supply {
  id: string;
  name: string;
  kind: SupplyKind;
  /** Only for humidity packs: the RH they hold, e.g. 69. */
  rh: number | null;
  size: string;
  count: number;
  /** Free text; empty shows a word for the kind. */
  unit: string;
  low_stock_threshold: number | null;
  note: string;
  created_at: string;
  updated_at: string;
  created_by: string | null;
}

export type SupplyValues = Partial<Omit<Supply, "id" | "created_at" | "updated_at" | "created_by">>;

export const suppliesApi = {
  add: (hass: Hass, values: SupplyValues) => hass.callWS<Supply>({ type: "vitola/supplies/add", values }),
  update: (hass: Hass, supply_id: string, values: SupplyValues) =>
    hass.callWS<Supply>({ type: "vitola/supplies/update", supply_id, values }),
  remove: (hass: Hass, supply_id: string) => hass.callWS<void>({ type: "vitola/supplies/remove", supply_id }),
  adjust: (hass: Hass, supply_id: string, delta: number) =>
    hass.callWS<Supply>({ type: "vitola/supplies/adjust", supply_id, delta }),
  take: (hass: Hass, supply_id: string, quantity: number, humidor_id?: string) =>
    hass.callWS<{ supply: Supply; taken: number }>({
      type: "vitola/supplies/take",
      supply_id,
      quantity,
      ...(humidor_id ? { humidor_id } : {}),
    }),
};

/** Every supply. Older servers send none. */
export const suppliesOf = (index: Index): Supply[] => index.data.supplies ?? [];

export const isLow = (s: Supply): boolean => s.low_stock_threshold != null && s.count <= s.low_stock_threshold;

/** In kind order (humidity packs by RH first), then by name. */
export function sortSupplies(list: Supply[]): Supply[] {
  const rank = (k: string) => {
    const i = SUPPLY_KINDS.indexOf(k as SupplyKind);
    return i < 0 ? SUPPLY_KINDS.length : i;
  };
  return [...list].sort(
    (a, b) =>
      rank(a.kind) - rank(b.kind) || (a.rh ?? 0) - (b.rh ?? 0) || a.name.localeCompare(b.name),
  );
}

const UNIT_KEYS: Record<SupplyKind, Key> = {
  humidity_pack: "supplies.unitPack",
  beads: "supplies.unitJar",
  butane: "supplies.unitCan",
  matches: "supplies.unitBox",
  cedar: "supplies.unitSheet",
  other: "supplies.unitPiece",
};

/** "3 packs": the count with the supply's own unit, else a word for its kind. */
export function countText(s: Pick<Supply, "count" | "unit" | "kind">, count = s.count): string {
  if (s.unit.trim()) return `${count} ${s.unit.trim()}`;
  return t(UNIT_KEYS[s.kind] ?? UNIT_KEYS.other, { count });
}

/** The RH of the packs a humidor uses: "boveda_69" -> 69; null for beads and the rest. */
export function packRh(humidification: string | null | undefined): number | null {
  const m = /^boveda_(\d+)$/.exec(humidification ?? "");
  return m ? Number(m[1]) : null;
}

/** Humidity packs of the RH a humidor uses, the one with most left first. */
export function packsFor(index: Index, humidification: string | null | undefined): Supply[] {
  const rh = packRh(humidification);
  if (rh == null) return [];
  return suppliesOf(index)
    .filter((s) => s.kind === "humidity_pack" && s.rh === rh)
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}
