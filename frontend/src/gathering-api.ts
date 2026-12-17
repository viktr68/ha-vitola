// Gatherings (smoking with others, SPEC §4c): types, websocket calls and lookups.
// Kept apart from api.ts so other features' edits there don't meet these.

import type { Condition, Hass, Index, Review } from "./api";
import { cigarName, dateTimeText, t } from "./format";

/** One person present: an HA user (their stick is their review) or a guest. */
export interface PersonLine {
  id: string;
  user_id?: string | null;
  guest_id?: string | null;
  /** Guests only. */
  cigar_id?: string | null;
  purchase_id?: string | null;
  cigar_text?: string;
  score?: number | null;
  note?: string;
  /** A blind tasting's number (SPEC §4c). */
  number?: number | null;
}

/** One number of a blind tasting. Until reveal, only the host gets more than `number`. */
export interface BlindNumber {
  number: number;
  cigar_id?: string | null;
  holding_id?: string | null;
  purchase_id?: string | null;
  humidor_id?: string | null;
}

export interface Gathering {
  id: string;
  created_at: string;
  updated_at: string;
  created_by: string | null;
  started_at: string;
  place_id: string | null;
  setting: string | null;
  title: string;
  notes: string;
  photo_ids: string[];
  conditions: Record<string, Condition>;
  people: PersonLine[];
  /** A blind tasting (SPEC §4c), else null. */
  blind?: { numbers: BlindNumber[]; revealed_at: string | null; revealed_by: string | null } | null;
}

export interface Guest {
  id: string;
  name: string;
}

export interface User {
  id: string;
  name: string;
  /** An HA admin: can always edit (SPEC §3a). */
  admin?: boolean;
}

/** A person line as the panel sends it. */
export interface PersonInput {
  user_id?: string;
  guest_id?: string;
  guest_name?: string;
  holding_id?: string;
  cigar_id?: string;
  cigar_text?: string;
  score?: number | null;
  note?: string;
  number?: number;
}

/** A blind tasting's number as the panel sends it: a stick, or a cigar not from the humidors. */
export interface NumberInput {
  holding_id?: string;
  cigar_id?: string;
}

let users: Promise<User[]> | undefined;

export const gatheringApi = {
  /** The household's HA users, loaded once per page. */
  users(hass: Hass): Promise<User[]> {
    users ??= hass
      .callWS<{ users: User[] }>({ type: "vitola/users" })
      .then((r) => r.users)
      .catch((err) => {
        users = undefined;
        throw err;
      });
    return users;
  },
  log: (
    hass: Hass,
    gathering: Record<string, unknown>,
    own: { review: Record<string, unknown>; holding_id?: string; new_cigar?: Record<string, unknown> } | undefined,
    people: PersonInput[],
    fill_conditions: boolean,
    blind?: NumberInput[],
  ) =>
    hass.callWS<Gathering>({
      type: "vitola/gathering/log",
      gathering,
      ...(own ? { own } : {}),
      ...(blind ? { blind } : {}),
      people,
      fill_conditions,
    }),
  reveal: (hass: Hass, gathering_id: string) => hass.callWS<Gathering>({ type: "vitola/gathering/reveal", gathering_id }),
  fromReview: (hass: Hass, review_id: string) =>
    hass.callWS<Gathering>({ type: "vitola/gathering/from_review", review_id }),
  update: (hass: Hass, gathering_id: string, values: Record<string, unknown>) =>
    hass.callWS<Gathering>({ type: "vitola/gathering/update", gathering_id, values }),
  remove: (hass: Hass, gathering_id: string) => hass.callWS<void>({ type: "vitola/gathering/delete", gathering_id }),
  addPeople: (hass: Hass, gathering_id: string, people: PersonInput[]) =>
    hass.callWS<Gathering>({ type: "vitola/gathering/add_people", gathering_id, people }),
  updatePerson: (hass: Hass, gathering_id: string, line_id: string, values: Record<string, unknown>) =>
    hass.callWS<Gathering>({ type: "vitola/gathering/update_person", gathering_id, line_id, values }),
  removePerson: (hass: Hass, gathering_id: string, line_id: string) =>
    hass.callWS<Gathering>({ type: "vitola/gathering/remove_person", gathering_id, line_id }),
  renameGuest: (hass: Hass, guest_id: string, name: string) =>
    hass.callWS<Guest>({ type: "vitola/guest/rename", guest_id, name }),
  mergeGuest: (hass: Hass, guest_id: string, into_id: string) =>
    hass.callWS<Guest>({ type: "vitola/guest/merge", guest_id, into_id }),
  forgetGuest: (hass: Hass, guest_id: string) => hass.callWS<void>({ type: "vitola/guest/delete", guest_id }),
};

// ----- lookups ---------------------------------------------------------------------

export const gatherings = (index: Index): Gathering[] => index.data.gatherings ?? [];
export const guests = (index: Index): Guest[] =>
  [...(index.data.guests ?? [])].sort((a, b) => a.name.localeCompare(b.name));

export const gatheringOf = (index: Index, id: string | null | undefined): Gathering | undefined =>
  id ? gatherings(index).find((g) => g.id === id) : undefined;

/** The reviews of a gathering, in the order people are listed. */
export function reviewsIn(index: Index, gathering: Gathering): Review[] {
  const order = gathering.people.map((p) => p.user_id);
  return index.data.reviews
    .filter((r) => r.gathering_id === gathering.id)
    .sort((a, b) => order.indexOf(a.smoked_by) - order.indexOf(b.smoked_by) || a.created_at.localeCompare(b.created_at));
}

export function userName(list: User[], id: string | null | undefined, me?: string): string {
  if (!id) return "";
  const name = list.find((u) => u.id === id)?.name || t("gathering.someone");
  return id === me ? t("gathering.you", { name }) : name;
}

export function guestName(index: Index, id: string | null | undefined): string {
  return (id && index.data.guests?.find((g) => g.id === id)?.name) || t("gathering.guest");
}

/** "Alex, Sam and Guest One" */
export function namesText(names: string[]): string {
  if (names.length <= 1) return names.join("");
  return t("gathering.namesAnd", { first: names.slice(0, -1).join(", "), last: names[names.length - 1] });
}

/** Everyone present, as names. */
export function peopleNames(index: Index, list: User[], gathering: Gathering, me?: string): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const line of gathering.people) {
    const key = line.user_id ? "u:" + line.user_id : "g:" + (line.guest_id ?? line.id);
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(line.user_id ? userName(list, line.user_id, me) : guestName(index, line.guest_id));
  }
  return out;
}

/** The others there besides the one who smoked `review`. */
export function othersThere(index: Index, list: User[], review: Review, me?: string): string[] {
  const gathering = gatheringOf(index, review.gathering_id);
  if (!gathering) return [];
  const without = { ...gathering, people: gathering.people.filter((p) => p.user_id !== review.smoked_by) };
  return peopleNames(index, list, without, me);
}

/** What a guest smoked, in words. */
export function guestCigarText(index: Index, line: PersonLine): string {
  if (line.cigar_id) return cigarName(index.cigars.get(line.cigar_id));
  return line.cigar_text || "";
}

/** "Friday on the veranda", else the place and day. */
export function gatheringTitle(hass: Hass, index: Index, g: Gathering): string {
  if (g.title) return g.title;
  const place = g.place_id ? index.places.get(g.place_id)?.name : undefined;
  return place ? t("gathering.atPlace", { place }) : t("gathering.titleDefault", { when: dateTimeText(hass, g.started_at) });
}

/** Gatherings from the last day that `userId` hasn't added a smoke to (SPEC §4c). */
export function openFor(index: Index, userId: string | undefined): Gathering[] {
  if (!userId) return [];
  const now = Date.now();
  const mine = new Set(index.data.reviews.filter((r) => r.smoked_by === userId && r.gathering_id).map((r) => r.gathering_id));
  return gatherings(index).filter((g) => {
    const at = new Date(g.started_at).getTime();
    return !mine.has(g.id) && at <= now && now - at <= 24 * 3600 * 1000;
  });
}

/** True when this person (u:<id> or g:<id>) was at the gathering. */
export function wasThere(g: Gathering, who: string): boolean {
  return g.people.some((p) => (p.user_id ? "u:" + p.user_id : "g:" + p.guest_id) === who);
}

// ----- blind tasting (SPEC §4c) -------------------------------------------------------

/** A blind review not yet revealed: no cigar, in no average. */
export const isHidden = (r: Review): boolean => !!r.blind && !r.cigar_id;

/** A blind tasting whose cigars are not revealed yet. */
export const isBlindOpen = (g: Gathering | undefined): boolean => !!g?.blind && !g.blind.revealed_at;

/** The host started it, picked the sticks, and sees the answer. */
export const isHost = (g: Gathering, userId: string | undefined): boolean => !!userId && g.created_by === userId;

/** "#2" */
export const numberText = (n: number): string => t("blind.number", { number: n });

/** The cigar a number is, when this user may know it. */
export function numberCigar(g: Gathering, n: number | null | undefined): string | undefined {
  return g.blind?.numbers.find((x) => x.number === n)?.cigar_id ?? undefined;
}

/** A review's cigar in words: "#2, blind" until the reveal. */
export function reviewCigarName(index: Index, r: Review): string {
  if (isHidden(r)) return t("blind.hiddenName", { number: r.blind!.number });
  return cigarName(index.cigars.get(r.cigar_id ?? ""));
}

/** The user's own known scores of a cigar, averaged, outside this tasting: not blind ones
 * (the host's own, which they knew, count). */
export function usualScore(index: Index, cigarId: string, userId: string | null | undefined, except?: string): number | null {
  const known = index.data.reviews.filter(
    (r) => r.cigar_id === cigarId && r.smoked_by === userId && r.score != null && (!r.blind || r.blind.knew) && (!except || r.gathering_id !== except),
  );
  return known.length ? known.reduce((n, r) => n + (r.score ?? 0), 0) / known.length : null;
}

/** The humidor's 7-day humidity belongs to the stick, not the evening. */
export function sharedConditions(conditions: Record<string, Condition>): Record<string, Condition> {
  const { humidor_humidity_7d: _, ...rest } = conditions;
  return rest;
}
