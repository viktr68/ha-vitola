// Sticks still in the box they came in (SPEC §4, Holding): "Box · 14 of 20".

import type { Holding, Purchase } from "./api";
import { t } from "./i18n/index.ts";

/** How many boxes hold these sticks, and how many sticks those boxes take. */
export function boxSize(purchase: Pick<Purchase, "pack_size" | "quantity">, count: number): { boxes: number; size: number } {
  const per = purchase.pack_size || Math.max(purchase.quantity, count);
  const boxes = Math.max(1, Math.ceil(count / per));
  return { boxes, size: boxes * per };
}

/** "Box · 14 of 20" or "2 boxes · 36 of 40"; "" for loose sticks. */
export function boxText(holding: Pick<Holding, "boxed" | "quantity">, purchase: Purchase | undefined): string {
  if (!holding.boxed || !purchase) return "";
  const { boxes, size } = boxSize(purchase, holding.quantity);
  return t(boxes > 1 ? "humidors.boxes" : "humidors.box", { boxes, count: holding.quantity, size });
}
