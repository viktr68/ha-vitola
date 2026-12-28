import type en from "../en/scale.ts";
import type { Translated } from "../types.ts";

export default {
  millimetres: { one: "{count} millimetre", other: "{count} millimetres" },
} satisfies Translated<typeof en>;
