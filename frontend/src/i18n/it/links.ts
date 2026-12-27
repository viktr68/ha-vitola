import type en from "../en/links.ts";
import type { Translated } from "../types.ts";

export default {
  thisAddress: "Questo indirizzo",
  internalUrl: "URL interno di Home Assistant",
  externalUrl: "URL esterno di Home Assistant",
} satisfies Translated<typeof en>;

/** Keys whose Italian is intentionally the same as the English. */
export const same: string[] = [];
