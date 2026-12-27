import type en from "../en/links.ts";
import type { Translated } from "../types.ts";

export default {
  thisAddress: "Diese Adresse",
  internalUrl: "Interne URL von Home Assistant",
  externalUrl: "Externe URL von Home Assistant",
} satisfies Translated<typeof en>;

export const same: string[] = [];
