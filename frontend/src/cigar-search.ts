// Finding a cigar by typing (SPEC §9, screen 1): every word must be somewhere in the cigar's own words.

import type { Cigar } from "./api";
import type { ShelfLayout, ShelfLine } from "./layout";

/** Lower case without accents, so "padron" finds "Padrón". */
export const plain = (text: string): string => text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

type Words = Partial<Pick<Cigar, "brand" | "line" | "vitola_name" | "wrapper" | "country_of_origin" | "tags">>;

/** A test for one search text; null when nothing is typed. */
export function cigarMatcher(query: string): ((cigar: Words | undefined) => boolean) | null {
  const words = plain(query).split(/\s+/).filter(Boolean);
  if (!words.length) return null;
  return (cigar) => {
    if (!cigar) return false;
    const text = plain(
      [cigar.brand, cigar.line, cigar.vitola_name, cigar.wrapper, cigar.country_of_origin, ...(cigar.tags ?? [])].join(" "),
    );
    return words.every((w) => text.includes(w));
  };
}

/** Only the lines that pass, without the shelves and compartments left empty. */
export function filterLayout(layout: ShelfLayout[], keep: (line: ShelfLine) => boolean): ShelfLayout[] {
  return layout
    .map((s) => ({
      ...s,
      loose: s.loose.filter(keep),
      compartments: s.compartments.map((c) => ({ ...c, lines: c.lines.filter(keep) })).filter((c) => c.lines.length),
    }))
    .filter((s) => s.loose.length || s.compartments.length);
}
