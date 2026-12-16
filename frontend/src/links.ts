// What a label or tag points at, its panel path, and the link a QR code holds (SPEC §9b).
// A link is only an address the user picked plus a panel path: never a token or a signed path.

import type { Hass, Index, TagLink } from "./api";
import { cigarName } from "./format";
import { PREFIX, toPath, type Route } from "./nav";

export type Target = Omit<TagLink, "open_on_phone">;

export function targetRoute(t: Target): Route {
  switch (t.target) {
    case "humidor":
      return { view: "humidor", id: t.humidor_id ?? "" };
    case "shelf":
      return { view: "humidor", id: t.humidor_id ?? "", shelf: t.shelf ?? "" };
    case "cigar":
      return { view: "cigar", id: t.cigar_id ?? "" };
    case "box":
      return { view: "box", id: t.purchase_id ?? "" };
  }
}

/** "/vitola/humidors/<id>" and the like. */
export function targetPath(t: Target): string {
  return PREFIX + toPath(targetRoute(t));
}

export function targetKey(t: Target): string {
  return [t.target, t.humidor_id, t.shelf, t.cigar_id, t.purchase_id].filter((x) => x != null).join("|");
}

/** The name printed on a label; null when the target no longer exists. */
export function targetName(index: Index, t: Target): string | null {
  switch (t.target) {
    case "humidor":
      return index.humidors.get(t.humidor_id ?? "")?.name ?? null;
    case "shelf": {
      const h = index.humidors.get(t.humidor_id ?? "");
      return h && t.shelf != null && h.shelves.includes(t.shelf) ? `${h.name} · ${t.shelf}` : null;
    }
    case "cigar": {
      const c = index.cigars.get(t.cigar_id ?? "");
      return c ? cigarName(c) : null;
    }
    case "box": {
      const p = index.purchases.get(t.purchase_id ?? "");
      return p ? cigarName(index.cigars.get(p.cigar_id)) : null;
    }
  }
}

/** A second line for box labels: box code or date, so two boxes of one cigar tell apart. */
export function targetDetail(index: Index, t: Target): string {
  if (t.target !== "box") return "";
  const p = index.purchases.get(t.purchase_id ?? "");
  if (!p) return "";
  const parts = [p.box_code, p.box_date ?? p.received_on ?? p.ordered_on ?? ""].filter(Boolean);
  return parts.join(" · ");
}

export type LinkStyle = "app" | "web";

/** Where a full web link can start: the address open now, and HA's configured ones. */
export function webAddresses(hass: Hass): { label: string; url: string }[] {
  const here = hass.auth?.data?.hassUrl || window.location.origin;
  const list = [
    { label: "This address", url: here },
    { label: "Home Assistant's internal URL", url: hass.config.internal_url ?? "" },
    { label: "Home Assistant's external URL", url: hass.config.external_url ?? "" },
  ];
  const seen = new Set<string>();
  return list
    .map((a) => ({ ...a, url: a.url.replace(/\/+$/, "") }))
    .filter((a) => /^https?:\/\//i.test(a.url) && !seen.has(a.url) && seen.add(a.url));
}

/** The link a code holds: the companion app's URL handler, or a web address plus the path. */
export function linkFor(path: string, style: LinkStyle, base: string): string {
  return style === "app" ? `homeassistant://navigate${path}` : `${base.replace(/\/+$/, "")}${path}`;
}
