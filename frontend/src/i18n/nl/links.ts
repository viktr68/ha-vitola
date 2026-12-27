import type en from "../en/links.ts";
import type { Translated } from "../types.ts";

export default {
  thisAddress: "Dit adres",
  internalUrl: "Interne URL van Home Assistant",
  externalUrl: "Externe URL van Home Assistant",
} satisfies Translated<typeof en>;

export const same: string[] = [];
