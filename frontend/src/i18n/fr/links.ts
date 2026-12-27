import type en from "../en/links.ts";
import type { Translated } from "../types.ts";

export default {
  thisAddress: "Cette adresse",
  internalUrl: "URL interne de Home Assistant",
  externalUrl: "URL externe de Home Assistant",
} satisfies Translated<typeof en>;

export const same: string[] = [];
