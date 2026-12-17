// More like this (SPEC §9k): which cigars "Something like…" offers. No DOM, so it tests in node.

import type { Index } from "./api";
import { cigarName } from "./format.ts";
import { flavoredCigars } from "./palate-api.ts";

/** Cigars there is something to compare by: reviewed flavors, or a wrapper, strength or country. */
export function likeChoices(index: Index): { id: string; name: string }[] {
  const flavored = flavoredCigars(index);
  return [...index.cigars.values()]
    .filter((c) => flavored.has(c.id) || c.wrapper || c.strength || c.country_of_origin)
    .map((c) => ({ id: c.id, name: cigarName(c) }))
    .sort((a, b) => a.name.localeCompare(b.name));
}
