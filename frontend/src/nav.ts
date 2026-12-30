// Screens live at real URLs under /vitola/… so the phone's back gesture works.

export type Route =
  | { view: "humidors" }
  | { view: "journal" }
  | { view: "stats" }
  | { view: "year"; year?: number; share?: boolean }
  | { view: "wishlist" }
  | { view: "wishlist-add" }
  | { view: "settings" }
  | { view: "import" }
  | { view: "import-csv" }
  | { view: "cigar"; id: string }
  | { view: "compare"; cigarId: string }
  | { view: "purchase"; cigarId?: string; humidorId?: string; wishlistId?: string }
  | { view: "purchase-edit"; id: string }
  | { view: "humidor-form"; id?: string }
  | { view: "climate"; id: string }
  | { view: "cigar-form"; id: string }
  | { view: "place-form"; id?: string }
  | { view: "review"; id: string }
  | { view: "pick" }
  | { view: "smoke"; id: string }
  | { view: "print" }
  | { view: "guest" }
  | { view: "share"; reviewId?: string; cigarId?: string }
  // Deep links for labels and tags (SPEC §9f)
  | { view: "humidor"; id: string; shelf?: string }
  | { view: "box"; id: string; smoke?: boolean }
  | { view: "labels"; humidorId?: string }
  | { view: "count"; id: string }
  | { view: "count-history"; humidorId: string }
  | { view: "gathering"; id: string }
  | { view: "gathering-form"; id: string }
  // Supplies (SPEC §4d)
  | { view: "supplies" }
  | { view: "supply-form"; id?: string }
  | { view: "blind-form" }
  | ReviewFormRoute;

/** New review from a stick in stock, a cigar, an already-smoked purchase; or an edit. */
export interface ReviewFormRoute {
  view: "review-form";
  id?: string;
  holdingId?: string;
  cigarId?: string;
  purchaseId?: string;
  humidorId?: string;
  /** Join a gathering: place, time and conditions come from it. */
  gatheringId?: string;
}

export const PREFIX = "/vitola";

export function toPath(route: Route): string {
  switch (route.view) {
    case "humidors":
      return "";
    case "cigar":
      return `/cigar/${route.id}`;
    case "purchase":
      if (route.wishlistId) return `/purchase/wishlist/${route.wishlistId}`;
      if (route.cigarId) return `/purchase/cigar/${route.cigarId}`;
      if (route.humidorId) return `/purchase/humidor/${route.humidorId}`;
      return "/purchase";
    case "purchase-edit":
      return `/purchase/${route.id}/edit`;
    case "humidor-form":
      return route.id ? `/humidor/${route.id}` : "/humidor/new";
    case "climate":
      return `/humidor/${route.id}/climate`;
    case "cigar-form":
      return `/cigar/${route.id}/edit`;
    case "compare":
      return `/cigar/${route.cigarId}/compare`;
    case "journal":
      return "/journal";
    case "stats":
      return "/stats";
    case "year":
      return `/stats/year${route.year ? `/${route.year}` : ""}${route.year && route.share ? "/share" : ""}`;
    case "wishlist":
      return "/wishlist";
    case "wishlist-add":
      return "/wishlist/add";
    case "settings":
      return "/settings";
    case "import":
      return "/settings/import";
    case "import-csv":
      return "/settings/import-csv";
    case "place-form":
      return route.id ? `/place/${route.id}` : "/place/new";
    case "review":
      return `/review/${route.id}`;
    case "pick":
      return "/pick";
    case "smoke":
      return `/smoke/${route.id}`;
    case "print":
      return "/print";
    case "guest":
      return "/guest";
    case "share":
      return route.reviewId ? `/review/${route.reviewId}/share` : `/cigar/${route.cigarId}/share`;
    case "count":
      return `/count/${route.id}`;
    case "count-history":
      return `/counts/${route.humidorId}`;
    case "gathering":
      return `/gathering/${route.id}`;
    case "gathering-form":
      return `/gathering/${route.id}/edit`;
    case "supplies":
      return "/supplies";
    case "supply-form":
      return route.id ? `/supplies/${route.id}` : "/supplies/new";
    case "blind-form":
      return "/blind/new";
    case "review-form":
      if (route.id) return `/review/${route.id}/edit`;
      if (route.gatheringId) return `/review/new/gathering/${route.gatheringId}`;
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
    if (parts[2] === "share") return { view: "share", cigarId: parts[1] };
    if (parts[2] === "compare") return { view: "compare", cigarId: parts[1] };
    return parts[2] === "edit" ? { view: "cigar-form", id: parts[1] } : { view: "cigar", id: parts[1] };
  }
  if (parts[0] === "purchase") {
    if (parts[1] === "cigar" && parts[2]) return { view: "purchase", cigarId: parts[2] };
    if (parts[1] === "wishlist" && parts[2]) return { view: "purchase", wishlistId: parts[2] };
    if (parts[1] === "humidor" && parts[2]) return { view: "purchase", humidorId: parts[2] };
    if (parts[1] && parts[2] === "edit") return { view: "purchase-edit", id: parts[1] };
    return { view: "purchase" };
  }
  if (parts[0] === "journal") return { view: "journal" };
  if (parts[0] === "stats" && parts[1] === "year") {
    const year = Number(parts[2]) || undefined;
    return { view: "year", year, share: !!year && parts[3] === "share" };
  }
  if (parts[0] === "stats") return { view: "stats" };
  if (parts[0] === "pick") return { view: "pick" };
  if (parts[0] === "smoke" && parts[1]) return { view: "smoke", id: parts[1] };
  if (parts[0] === "wishlist") return parts[1] === "add" ? { view: "wishlist-add" } : { view: "wishlist" };
  if (parts[0] === "print") return { view: "print" };
  if (parts[0] === "guest") return { view: "guest" };
  if (parts[0] === "supplies") {
    if (!parts[1]) return { view: "supplies" };
    return parts[1] === "new" ? { view: "supply-form" } : { view: "supply-form", id: parts[1] };
  }
  if (parts[0] === "count" && parts[1]) return { view: "count", id: parts[1] };
  if (parts[0] === "counts" && parts[1]) return { view: "count-history", humidorId: parts[1] };
  if (parts[0] === "settings") {
    if (parts[1] === "import") return { view: "import" };
    if (parts[1] === "import-csv") return { view: "import-csv" };
    return { view: "settings" };
  }
  if (parts[0] === "place" && parts[1]) {
    return parts[1] === "new" ? { view: "place-form" } : { view: "place-form", id: parts[1] };
  }
  if (parts[0] === "review" && parts[1] === "new") {
    if (parts[2] === "holding" && parts[3]) return { view: "review-form", holdingId: parts[3] };
    if (parts[2] === "purchase" && parts[3])
      return { view: "review-form", purchaseId: parts[3], humidorId: parts[4] };
    if (parts[2] === "cigar" && parts[3]) return { view: "review-form", cigarId: parts[3] };
    if (parts[2] === "gathering" && parts[3]) return { view: "review-form", gatheringId: parts[3] };
    return { view: "review-form" };
  }
  if (parts[0] === "review" && parts[1]) {
    if (parts[2] === "share") return { view: "share", reviewId: parts[1] };
    return parts[2] === "edit" ? { view: "review-form", id: parts[1] } : { view: "review", id: parts[1] };
  }
  if (parts[0] === "humidor" && parts[1] && parts[2] === "climate") return { view: "climate", id: parts[1] };
  if (parts[0] === "humidors" && parts[1]) {
    const shelf = parts[2] === "shelf" && parts[3] != null ? safeDecode(parts[3]) : undefined;
    return shelf != null ? { view: "humidor", id: parts[1], shelf } : { view: "humidor", id: parts[1] };
  }
  if (parts[0] === "box" && parts[1]) return parts[2] === "smoke" ? { view: "box", id: parts[1], smoke: true } : { view: "box", id: parts[1] };
  if (parts[0] === "labels") return parts[1] === "humidor" && parts[2] ? { view: "labels", humidorId: parts[2] } : { view: "labels" };
  if (parts[0] === "blind" && parts[1] === "new") return { view: "blind-form" };
  if (parts[0] === "gathering" && parts[1]) {
    return parts[2] === "edit" ? { view: "gathering-form", id: parts[1] } : { view: "gathering", id: parts[1] };
  }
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
