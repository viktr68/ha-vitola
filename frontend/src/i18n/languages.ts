// The languages besides English. Each is a file of its own that a bundle fetches when a user needs it
// (load.ts, build.mjs, SPEC §6c). Imports nothing: the bundles, the build and the tests all read it.
// A code is written as Home Assistant writes it ("en-GB"), and so are its folder and files.

export const CODES: readonly string[] = ["sv", "es", "de", "fr", "nl", "it", "en-GB"];

/** A code as a name in the source, for what its files export: "en-GB" -> "enGB". */
export const identifier = (code: string): string => code.replaceAll("-", "");

/** The areas the dashboard cards use; their language files hold only these. */
export const CARD_AREAS = ["aging", "card", "common", "door", "enum", "flavor", "guestMenu", "humidors", "pace", "panel", "pause", "photos"] as const;
/** The strings/<lang>.json sections the dashboard cards use. */
export const CARD_SECTIONS = ["drink", "guest", "photo", "picker"] as const;
