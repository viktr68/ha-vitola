// Palate profiles (SPEC §9h): the websocket answers and small helpers shared by Stats and the cigar page.

import type { Hass, Index, Review } from "./api";
import type { StatsPeriod } from "./api";
import { flavorGroupLabel, flavorLabel, language } from "./i18n/index.ts";

export interface PalateTag {
  /** The stored tag, lower-cased. */
  key: string;
  /** As first typed. */
  label: string;
  /** Its wheel group; null for a tag the user added. */
  group: string | null;
  weight: number;
  /** Share of all weight, 0–1. */
  share: number;
  reviews: number;
}

export interface PalateProfile {
  reviews: number;
  /** Nine shares in `groups` order, summing to 1 (all 0 with no wheel tag). */
  vector: number[];
  groups: Record<string, number>;
  /** Share of all weight in the user's own tags (not on the radar). */
  other: number;
  tags: PalateTag[];
}

export const palateApi = {
  mine: (hass: Hass, period: StatsPeriod) =>
    hass.callWS<{ groups: string[]; profile: PalateProfile }>({ type: "vitola/palate", period }),
  cigars: (hass: Hass, cigarIds: string[], mine: boolean) =>
    hass.callWS<{ groups: string[]; cigars: Record<string, PalateProfile> }>({
      type: "vitola/palate/cigars",
      cigar_ids: cigarIds,
      mine,
    }),
};

/** "34 %" in the current language. */
export const percent = (share: number): string =>
  new Intl.NumberFormat(language(), { style: "percent", maximumFractionDigits: 0 }).format(share);

/** A tag as it shows: the wheel's translated, the user's own as first typed. */
export function tagLabel(tag: PalateTag): string {
  const shown = flavorLabel(tag.key);
  return shown === tag.key ? tag.label : shown;
}

export const groupLabels = (groups: string[]): string[] => groups.map(flavorGroupLabel);

/** Whose a review is, as the rest of the panel counts it. */
export const reviewer = (r: Review): string | null => r.smoked_by ?? r.created_by;

export const hasFlavors = (r: Review): boolean =>
  Object.values(r.thirds ?? {}).some((third) => (third?.flavors ?? []).length > 0);

/** Cigars with at least one review with flavors (only `userId`'s reviews when given). */
export function flavoredCigars(index: Index, userId?: string | null): Set<string> {
  const out = new Set<string>();
  for (const r of index.data.reviews) {
    if (r.cigar_id && hasFlavors(r) && (userId == null || reviewer(r) === userId)) out.add(r.cigar_id); // a blind review not yet revealed has no cigar
  }
  return out;
}
