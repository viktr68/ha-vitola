// The order humidors are shown in (SPEC §9, screen 1): the household's own order, by name, or by size.
// No imports beyond types, so Node's test runner can load it as is.

import type { Humidor, Settings } from "./api";

export type HumidorSort = "custom" | "name" | "size";

type Sortable = Pick<Humidor, "id" | "name" | "capacity">;
type OrderSettings = Pick<Settings, "humidor_sort" | "humidor_order">;

const byName = (a: Sortable, b: Sortable) => a.name.localeCompare(b.name, undefined, { sensitivity: "base", numeric: true });

/** The humidors in the chosen order. Ids in the saved order that are gone are ignored;
 *  humidors missing from it (new ones) follow, in the order they came in (the order they were added). */
export function sortHumidors<T extends Sortable>(humidors: readonly T[], settings: Partial<OrderSettings>): T[] {
  const sort = settings.humidor_sort ?? "custom";
  if (sort === "name") return [...humidors].sort(byName);
  if (sort === "size") {
    return [...humidors].sort((a, b) => {
      const ca = a.capacity ?? null;
      const cb = b.capacity ?? null;
      if (ca !== cb) {
        if (ca == null) return 1;
        if (cb == null) return -1;
        return cb - ca;
      }
      return byName(a, b);
    });
  }
  return customOrder(humidors, settings.humidor_order ?? []);
}

function customOrder<T extends Sortable>(humidors: readonly T[], order: readonly string[]): T[] {
  const rank = new Map(order.map((id, i) => [id, i]));
  const at = (h: T, i: number) => rank.get(h.id) ?? order.length + i;
  return humidors
    .map((h, i) => ({ h, key: at(h, i) }))
    .sort((a, b) => a.key - b.key)
    .map(({ h }) => h);
}

/** The saved order after moving one humidor up (-1) or down (+1) among those shown.
 *  Archived or deleted humidors in the old order are dropped; it is rewritten from what is shown. */
export function moveHumidor(shown: readonly Sortable[], id: string, step: -1 | 1): string[] {
  const ids = shown.map((h) => h.id);
  const from = ids.indexOf(id);
  const to = from + step;
  if (from < 0 || to < 0 || to >= ids.length) return ids;
  [ids[from], ids[to]] = [ids[to], ids[from]];
  return ids;
}
