// Screens live at real URLs under /vitola/… so the phone's back gesture works.

export type Route =
  | { view: "humidors" }
  | { view: "journal" }
  | { view: "settings" }
  | { view: "import" }
  | { view: "cigar"; id: string }
  | { view: "purchase"; cigarId?: string; humidorId?: string }
  | { view: "purchase-edit"; id: string }
  | { view: "humidor-form"; id?: string }
  | { view: "cigar-form"; id: string }
  | { view: "place-form"; id?: string }
  | { view: "review"; id: string }
  // Deep links for labels and tags (SPEC §9b)
  | { view: "humidor"; id: string; shelf?: string }
  | { view: "box"; id: string; smoke?: boolean }
  | { view: "labels"; humidorId?: string }
  | ReviewFormRoute;

/** New review from a stick in stock, a cigar, an already-smoked purchase; or an edit. */
export interface ReviewFormRoute {
  view: "review-form";
  id?: string;
  holdingId?: string;
  cigarId?: string;
  purchaseId?: string;
  humidorId?: string;
}

export const PREFIX = "/vitola";

export function toPath(route: Route): string {
  switch (route.view) {
    case "humidors":
      return "";
    case "cigar":
      return `/cigar/${route.id}`;
    case "purchase":
      if (route.cigarId) return `/purchase/cigar/${route.cigarId}`;
      if (route.humidorId) return `/purchase/humidor/${route.humidorId}`;
      return "/purchase";
    case "purchase-edit":
      return `/purchase/${route.id}/edit`;
    case "humidor-form":
      return route.id ? `/humidor/${route.id}` : "/humidor/new";
    case "cigar-form":
      return `/cigar/${route.id}/edit`;
    case "journal":
      return "/journal";
    case "settings":
      return "/settings";
    case "import":
      return "/settings/import";
    case "place-form":
      return route.id ? `/place/${route.id}` : "/place/new";
    case "review":
      return `/review/${route.id}`;
    case "review-form":
      if (route.id) return `/review/${route.id}/edit`;
      if (route.holdingId) return `/review/new/holding/${route.holdingId}`;
      if (route.purchaseId)
        return `/review/new/purchase/${route.purchaseId}${route.humidorId ? `/${route.humidorId}` : ""}`;
      if (route.cigarId) return `/review/new/cigar/${route.cigarId}`;
      return "/review/new";
    case "humidor":
      return `/humidors/${route.id}${route.shelf != null ? `/shelf/${encodeURIComponent(route.shelf)}` : ""}`;
    case "box":
      return `/box/${route.id}${route.smoke ? "/smoke" : ""}`;
    case "labels":
      return route.humidorId ? `/labels/humidor/${route.humidorId}` : "/labels";
  }
}

export function fromPath(path: string): Route {
  const parts = path.split("/").filter(Boolean);
  if (parts[0] === "cigar" && parts[1]) {
    return parts[2] === "edit" ? { view: "cigar-form", id: parts[1] } : { view: "cigar", id: parts[1] };
  }
  if (parts[0] === "purchase") {
    if (parts[1] === "cigar" && parts[2]) return { view: "purchase", cigarId: parts[2] };
    if (parts[1] === "humidor" && parts[2]) return { view: "purchase", humidorId: parts[2] };
    if (parts[1] && parts[2] === "edit") return { view: "purchase-edit", id: parts[1] };
    return { view: "purchase" };
  }
  if (parts[0] === "journal") return { view: "journal" };
  if (parts[0] === "settings") return parts[1] === "import" ? { view: "import" } : { view: "settings" };
  if (parts[0] === "place" && parts[1]) {
    return parts[1] === "new" ? { view: "place-form" } : { view: "place-form", id: parts[1] };
  }
  if (parts[0] === "review" && parts[1] === "new") {
    if (parts[2] === "holding" && parts[3]) return { view: "review-form", holdingId: parts[3] };
    if (parts[2] === "purchase" && parts[3])
      return { view: "review-form", purchaseId: parts[3], humidorId: parts[4] };
    if (parts[2] === "cigar" && parts[3]) return { view: "review-form", cigarId: parts[3] };
    return { view: "review-form" };
  }
  if (parts[0] === "review" && parts[1]) {
    return parts[2] === "edit" ? { view: "review-form", id: parts[1] } : { view: "review", id: parts[1] };
  }
  if (parts[0] === "humidors" && parts[1]) {
    const shelf = parts[2] === "shelf" && parts[3] != null ? safeDecode(parts[3]) : undefined;
    return shelf != null ? { view: "humidor", id: parts[1], shelf } : { view: "humidor", id: parts[1] };
  }
  if (parts[0] === "box" && parts[1]) return parts[2] === "smoke" ? { view: "box", id: parts[1], smoke: true } : { view: "box", id: parts[1] };
  if (parts[0] === "labels") return parts[1] === "humidor" && parts[2] ? { view: "labels", humidorId: parts[2] } : { view: "labels" };
  if (parts[0] === "humidor" && parts[1]) {
    return parts[1] === "new" ? { view: "humidor-form" } : { view: "humidor-form", id: parts[1] };
  }
  return { view: "humidors" };
}

function safeDecode(s: string): string {
  try {
    return decodeURIComponent(s);
  } catch {
    return s;
  }
}

/** Go to a screen the way HA's own frontend does: push state, tell the app. */
export function navigate(_from: HTMLElement, route: Route, replace = false): void {
  const url = PREFIX + toPath(route);
  // The marker says "Vitola put this entry here", so back() knows it can pop it.
  if (replace) history.replaceState(history.state, "", url);
  else history.pushState({ vitola: true }, "", url);
  window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace } }));
}

/** Back one screen; to the humidors when there's nothing in history to go back to. */
export function back(from: HTMLElement): void {
  if (history.state?.vitola) {
    history.back();
  } else {
    navigate(from, { view: "humidors" }, true);
  }
}
