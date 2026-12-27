// What a dashboard card shows (SPEC §9a). Every part has its own switch. An option that is not
// set keeps the card as it looked before the switch existed, so an update changes no card.

export type Scores = "both" | "published" | "yours" | "none";
export const SCORES: readonly Scores[] = ["both", "published", "yours", "none"];

/** Which score badges a card shows; `fallback` is what an unset (or mistyped) option means. */
export function scoresOf(config: { scores?: string }, fallback: Scores = "both"): Scores {
  return SCORES.includes(config.scores as Scores) ? (config.scores as Scores) : fallback;
}

export const showsPublished = (s: Scores): boolean => s === "both" || s === "published";
export const showsYours = (s: Scores): boolean => s === "both" || s === "yours";

/** A part that shows unless it is switched off. */
export const on = (value: boolean | undefined): boolean => value !== false;

/** The humidor card's scores: `show_ratings` is the older switch for both badges, off when unset. */
export function humidorScores(config: { scores?: string; show_ratings?: boolean }): Scores {
  return scoresOf(config, config.show_ratings === true ? "both" : "none");
}

/** The humidor card's readings: `show_climate` is the older switch for both. */
export function climateShown(config: { show_humidity?: boolean; show_temperature?: boolean; show_climate?: boolean }) {
  return {
    humidity: on(config.show_humidity ?? config.show_climate),
    temperature: on(config.show_temperature ?? config.show_climate),
  };
}

export const STATS_TILES = ["sticks", "cigars", "smokes", "average", "value"] as const;
export type StatsTile = (typeof STATS_TILES)[number];
export type StatsTileConfig = { [K in StatsTile as `show_${K}`]?: boolean } & { show_tiles?: boolean };

/** The stats card's figures, in order: `show_tiles` is the older switch for all of them. */
export function statsTiles(config: StatsTileConfig): StatsTile[] {
  return STATS_TILES.filter((tile) => on(config[`show_${tile}`] ?? config.show_tiles));
}
