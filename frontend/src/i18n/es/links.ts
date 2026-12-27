import type en from "../en/links.ts";
import type { Translated } from "../types.ts";

export default {
  thisAddress: "Esta dirección",
  internalUrl: "URL interna de Home Assistant",
  externalUrl: "URL externa de Home Assistant",
} satisfies Translated<typeof en>;

/** Keys whose Spanish is intentionally the same as the English. */
export const same: string[] = [];
