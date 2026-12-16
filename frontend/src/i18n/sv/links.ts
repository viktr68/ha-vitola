import type en from "../en/links.ts";
import type { Translated } from "../types.ts";

export default {
  thisAddress: "Den här adressen",
  internalUrl: "Home Assistants interna URL",
  externalUrl: "Home Assistants externa URL",
} satisfies Translated<typeof en>;

/** Keys whose Swedish is intentionally the same as the English. */
export const same: string[] = [];
