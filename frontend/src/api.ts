// Types for Vitola's records and the websocket calls the panel makes.

import { canEditReview, isReadOnly, type Access } from "./access-rule";
import { sortHumidors } from "./humidor-order";
import { t } from "./i18n/index.ts";
import type { WishlistEntry } from "./wishlist-api";
import type { StockCount } from "./count-api";
import type { Gathering, Guest } from "./gathering-api";
import type { Drink, DrinkKind } from "./drinks-api";
import type { Supply } from "./supplies-api";
import type { Pause } from "./pause";

export interface HassEntity {
  entity_id: string;
  state: string;
  attributes: Record<string, any>;
}

export interface Hass {
  states: Record<string, HassEntity>;
  config: {
    unit_system: { length: string; temperature: string; wind_speed?: string };
    currency: string;
    time_zone?: string;
    components?: string[];
    internal_url?: string | null;
    external_url?: string | null;
  };
  /** The address the frontend was loaded from (labels, SPEC §9f). */
  auth?: { data?: { hassUrl?: string } };
  /** first_weekday: HA profile's "language", "monday" … "sunday". */
  locale: { language: string; first_weekday?: string };
  language: string;
  user?: { id: string; name: string };
  callWS<T>(msg: Record<string, unknown>): Promise<T>;
  fetchWithAuth(path: string, init?: RequestInit): Promise<Response>;
  connection: {
    subscribeMessage<T>(cb: (msg: T) => void, msg: Record<string, unknown>): Promise<() => void>;
  };
}

interface Base {
  id: string;
  created_at: string;
  updated_at: string;
}

/** The readings' judgement that the humidification looks like running low (SPEC §5c). */
export interface HumidificationLow {
  /** The latest day's corrected average humidity, %. */
  latest: number;
  latest_on: string;
  /** The fitted fall, % per day (negative). */
  slope: number;
  /** Days with an average in the fit, and the first of them. */
  days: number;
  from: string;
  since: string;
}

export interface Humidor extends Base {
  name: string;
  type: string;
  capacity: number | null;
  shelves: string[];
  /** Compartments per shelf; shelves with none are left out. */
  compartments: Record<string, string[]>;
  humidity_entity: string | null;
  temperature_entity: string | null;
  target_humidity_min: number;
  target_humidity_max: number;
  out_of_range_minutes: number;
  /** A door or contact binary_sensor; its openings show in the climate view (SPEC §5a). */
  door_entity?: string | null;
  /** "Door left open" turns on after the door is open this long. */
  door_open_minutes?: number;
  humidification: string;
  humidification_changed_on: string | null;
  /** Packs taken from Supplies at the last change, offered again next time (SPEC §4d). */
  humidification_packs?: number | null;
  /** Change the packs or beads every N days; the calendar shows the next change. */
  humidification_interval_days: number;
  /** Added to the humidity sensor's readings (SPEC §5b); set only by calibrating. */
  humidity_offset?: number;
  /** Added to the temperature sensor's readings, in its own unit. */
  temperature_offset?: number;
  /** Every calibration, oldest first; the offset in effect is the latest before a moment. */
  calibrations?: Calibration[];
  /** Times the humidity alert was paused, oldest first; set only by pausing and resuming (SPEC §13.2). */
  pauses?: Pause[];
  /** Remind to calibrate every N months on the Vitola calendar; null = off. */
  calibration_reminder_months?: number | null;
  /** Set by Vitola when the readings say the packs or beads look like running low (SPEC §5c). */
  humidification_low?: HumidificationLow | null;
  notes: string;
  /** Photos of the humidor itself; the first is shown on its card. */
  photo_ids: string[];
  archived: boolean;
}

export interface Calibration {
  /** When it was saved (UTC). */
  on: string;
  /** salt_75, boveda_62/65/69/72, reference, manual (humidity) or temperature. */
  kind: string;
  reference: number | null;
  reading: number | null;
  offset: number;
}

export interface Store extends Base {
  name: string;
  kind: string;
  website: string | null;
  location: string;
  notes: string;
}

/** One published rating; `score` null only in an empty form row (SPEC §9m). */
export interface PublishedRating {
  score: number | null;
  source: string;
  year: number | null;
}

export interface Cigar extends Base {
  brand: string;
  line: string;
  vitola_name: string;
  shape: string | null;
  length_mm: number | null;
  ring_gauge: number | null;
  box_pressed: boolean;
  /** triple_cap / pigtail / flag / sweet_tip; null is a plain cap. */
  cap: string | null;
  wrapper: string;
  binder: string;
  filler: string[];
  country_of_origin: string;
  factory: string;
  strength: string | null;
  limited_edition: boolean;
  limited_edition_text: string;
  msrp: number | null;
  /** A magazine's scores over time, typed in; never counted as the household's (SPEC §9m). */
  published_ratings: PublishedRating[];
  /** The latest of them, set by Vitola. */
  published_rating: number | null;
  published_rating_source: string;
  published_rating_year: number | null;
  notes: string;
  tags: string[];
  low_stock_threshold: number | null;
  /** "Not on the guest menu" (SPEC §13.6). */
  off_menu?: boolean;
  /** Default rest goal for new purchases of this cigar (SPEC §4a). */
  aging_goal: number | null;
  aging_goal_unit: "days" | "weeks" | "months";
  /** Default smoke-by window after ready for new purchases of it (SPEC §4a). */
  smoke_window: number | null;
  smoke_window_unit: WindowUnit;
  /** The band; doubles as the cigar's logo and thumbnail. */
  band_photo_id: string | null;
  photo_ids: string[];
}

/** The picture that stands for a cigar in lists: its band, else its first photo. */
export function cigarPhotoId(cigar: Cigar | undefined): string | undefined {
  return cigar?.band_photo_id ?? cigar?.photo_ids?.[0];
}

export interface Purchase extends Base {
  cigar_id: string;
  store_id: string | null;
  product_url: string | null;
  order_number: string;
  packaging: string;
  pack_size: number | null;
  box_code: string;
  box_date: string | null;
  quantity: number;
  price_total: number | null;
  currency: string | null;
  ordered_on: string | null;
  received_on: string | null;
  into_humidor_on: string | null;
  gifted_by: string;
  notes: string;
  smoked_count: number;
  given_away_count: number;
  given_away: { quantity: number; to: string; on: string }[];
  /** Lost, damaged or unknown, from a stock count (SPEC §4b). */
  written_off_count: number;
  written_off: { quantity: number; reason: string; on: string; count_id?: string }[];
  order_id: string | null;
  /** Rest goal (SPEC §4a); null is none. */
  aging_goal: number | null;
  aging_goal_unit: "days" | "weeks" | "months";
  /** Set once "ready to smoke" was announced; managed by the integration. */
  ready_notified: boolean;
  /** The end of the window (SPEC §4a): a date, or a time after ready; never both. */
  smoke_by: string | null;
  smoke_window: number | null;
  smoke_window_unit: WindowUnit;
  /** Set once "window closing" was announced; managed by the integration. */
  closing_notified: boolean;
}

export type WindowUnit = "days" | "weeks" | "months" | "years";

/** One cigar of an order: the purchase, where its sticks go, and any given away. */
export interface OrderLine {
  purchase: Record<string, unknown>;
  placements: Placement[];
  new_cigar?: Record<string, unknown>;
  given_away?: { quantity: number; to: string };
}

export interface Holding {
  id: string;
  purchase_id: string;
  humidor_id: string;
  shelf: string | null;
  compartment?: string | null;
  quantity: number;
  /** Still in the box they came in; missing on older records. */
  boxed?: boolean;
}

export interface Place extends Base {
  name: string;
  setting: string;
  is_home: boolean;
  latitude: number | null;
  longitude: number | null;
  temperature_entity: string | null;
  humidity_entity: string | null;
  pm25_entity: string | null;
  voc_entity: string | null;
  co2_entity: string | null;
  notes: string;
}

export interface Flavor {
  tag: string;
  intensity: number;
}

export interface Third {
  flavors: Flavor[];
  strength: number | null;
  body: number | null;
  notes: string;
}

export type ThirdName = "first" | "second" | "final";
export const THIRDS: ThirdName[] = ["first", "second", "final"];

export interface Condition {
  value: number | string | null;
  unit: string | null;
  source: string | null;
  min?: number;
  max?: number;
}

export interface Review extends Base {
  created_by: string | null;
  /** Empty on a blind-tasting review until the host reveals it (SPEC §4c). */
  cigar_id: string | null;
  purchase_id: string | null;
  humidor_id: string | null;
  smoked_by: string | null;
  started_at: string;
  duration_min: number | null;
  place_id: string | null;
  setting: string | null;
  occasion: string;
  pairing_drink: string;
  pairing_notes: string;
  cut: string | null;
  light: string | null;
  draw: number | null;
  burn: string | null;
  ash_color: string;
  ash_firmness: string | null;
  ash_hold: string;
  wrapper_condition: string;
  thirds: Record<ThirdName, Third>;
  aroma: string;
  retrohale: string;
  finish: string;
  /** Always 0-100; shown on the user's scale. */
  score: number | null;
  would_buy_again: string | null;
  favorite: boolean;
  summary: string;
  conditions: Record<string, Condition>;
  photo_ids: string[];
  tags: string[];
  /** Set when it came from a live session (SPEC §9d). */
  live?: { second_at: string | null; final_at: string | null; auto_closed: boolean } | null;
  /** The gathering (smoking with others) it was part of. */
  gathering_id: string | null;
  /** A blind tasting's review: its number, and whether the smoker (the host) knew it (SPEC §4c). */
  blind?: { number: number; knew: boolean } | null;
}

/** A smoke still burning (SPEC §9d); one per user, kept on the server. */
export interface Session extends Base {
  smoked_by: string | null;
  cigar_id: string;
  from_stock: boolean;
  purchase_id: string | null;
  humidor_id: string | null;
  shelf: string | null;
  compartment: string | null;
  place_id: string | null;
  setting: string | null;
  started_at: string;
  thirds_at: { second: string | null; final: string | null };
  thirds: Record<ThirdName, Third>;
  photo_ids: string[];
  pairing_drink?: string;
}

export interface Photo {
  id: string;
  file: string;
  thumb: string;
  taken_at: string | null;
  caption: string;
  kind: string | null;
  width: number;
  height: number;
  parent_collection: string | null;
  parent_id: string | null;
  created_at: string;
}

export interface Settings {
  score_scale: "100" | "10" | "5";
  /** Cigar lengths, shown and typed (SPEC Q3); "auto" follows Home Assistant. Stored in mm either way. */
  length_unit?: "auto" | "mm" | "in";
  weather_entity: string | null;
  /** Open-Meteo for outdoor smokes away from home. */
  online_weather: boolean;
  /** "Where was I?": suggest a smoke's place from the user's person location (SPEC §5). */
  use_location?: boolean;
  custom_flavors: string[];
  /** Rest goal for new purchases whose cigar has none (SPEC §4a). */
  default_aging_goal: number | null;
  default_aging_goal_unit: "days" | "weeks" | "months";
  /** Smoke-by window for new purchases whose cigar has none (SPEC §4a). */
  default_smoke_window: number | null;
  default_smoke_window_unit: WindowUnit;
  /** Smokes on calendar.vitola (off by default). */
  calendar_smokes: boolean;
  /** HA tag id -> what it opens (SPEC §9f); written only by vitola/tag_link. */
  tag_links?: Record<string, TagLink>;
  /** Band scan (SPEC §8): show the button; null entity = Home Assistant's default. */
  band_scan?: boolean;
  band_scan_entity?: string | null;
  /** Humidors screen order (SPEC §9, screen 1); "custom" follows humidor_order (ids). */
  humidor_sort?: "custom" | "name" | "size";
  humidor_order?: string[];
  /** HA users who may only read what the household shares (SPEC §3a); admins only change it. */
  read_only_users?: string[];
  /** Off: every suggested drink is without alcohol (SPEC §13.3). */
  suggest_alcohol?: boolean;
  /** A guest page may use the remote address (SPEC §13.6); admins only change it. */
  guest_remote?: boolean;
}

export interface TagLink {
  target: "humidor" | "shelf" | "cigar" | "box";
  humidor_id?: string;
  shelf?: string;
  cigar_id?: string;
  purchase_id?: string;
  open_on_phone?: boolean;
}

export interface BandScanStatus {
  available: boolean;
  enabled: boolean;
  entity_id: string | null;
  reason: "" | "no_ai_task" | "no_entity" | "entity_missing" | "pick_entity";
  entities: { entity_id: string; name: string }[];
}

/** What a band scan suggests. Untrusted text from a model: show it as text only. */
export interface BandScanResult {
  entity_id: string;
  photo_id: string | null;
  suggestions: Partial<Record<"brand" | "line" | "vitola_name" | "wrapper" | "country_of_origin" | "shape", string>>;
  matches: { cigar_id: string; label: string; exact: boolean }[];
}

export interface VitolaData {
  humidors: Humidor[];
  stores: Store[];
  cigars: Cigar[];
  purchases: Purchase[];
  holdings: Holding[];
  places: Place[];
  reviews: Review[];
  photos: Photo[];
  imports: ImportEntry[];
  sessions: Session[];
  /** Minutes after which Vitola closes a session left running. */
  session_limit_min: number;
  wishlist?: WishlistEntry[];
  /** Packs, beads, butane… (SPEC §4d). Older servers send none. */
  supplies?: Supply[];
  /** The drinks on the smokes, most used first, and the kinds there are (SPEC §13.3). Older servers send none. */
  drinks?: Drink[];
  drink_kinds?: DrinkKind[];
  counts: StockCount[];
  gatherings?: Gathering[];
  guests?: Guest[];
  settings: Settings;
  flavor_wheel: Record<string, string[]>;
  recorder: boolean;
  currency: string;
  /** What the viewer may change (SPEC §3a). */
  access?: Access;
}

export interface Placement {
  humidor_id: string;
  shelf: string | null;
  compartment: string | null;
  quantity: number;
  boxed?: boolean;
}

/** One import, kept so it can be undone (SPEC §8a). */
export interface ImportEntry {
  id: string;
  source: string;
  created_at: string;
  created_by: string | null;
  undone_at: string | null;
  counts: {
    humidors: number;
    /** Stores and places a CSV import made (0.11 on). */
    stores?: number;
    places?: number;
    cigars: number;
    purchases: number;
    sticks: number;
    reviews: number;
    photos: number;
    photos_skipped: number;
    fields_filled: number;
  };
}

export interface ImportPreview {
  source: string;
  boxes: { key: string; name: string; size: number | null; match: string | null }[];
  cigars: {
    key: string;
    name: string;
    brand: string;
    line: string;
    match: string | null;
    shape: string | null;
    vitola_name: string;
    length_mm: number | null;
    ring_gauge: number | null;
    strength: string | null;
    has_photo: boolean;
  }[];
  stock: {
    key: string;
    cigar: string;
    name: string;
    quantity: number;
    added_on: string | null;
    price: number | null;
    box: string | null;
    box_code: string;
    box_date: string | null;
    comments: string;
    /** My Humidor's agingGoalMonths; null is none. */
    aging_goal_months: number | null;
    has_photo: boolean;
  }[];
  smokes: {
    key: string;
    cigar: string;
    name: string;
    smoked_at: string | null;
    smoked_on: string | null;
    score: number | null;
    review: string;
    photos: number;
  }[];
}

export interface ImportChoices {
  currency: string | null;
  boxes: Record<string, { humidor_id: string | null; shelf: string | null; name?: string }>;
  cigars: Record<string, { cigar_id?: string; brand?: string; line?: string; vitola_name?: string; shape?: string | null }>;
  stock: string[];
  smokes: string[];
}

/** A CSV import's preview (SPEC §8a). Every row is read again with the mapping sent. */
export type CsvKind = "stock" | "journal";
export interface CsvOptions {
  kind: CsvKind;
  decimal: "auto" | "." | ",";
  date_order: "auto" | "ymd" | "dmy" | "mdy";
  length_unit: "auto" | "in" | "mm";
  score_scale: "auto" | "5" | "10" | "100";
  goal_unit: "days" | "weeks" | "months";
}
export type CsvMapping = Record<string, number | null>;
export interface CsvRow {
  key: string;
  line: number;
  cigar: string | null;
  /** Codes: no_brand, none_left, bad_quantity. A row with any can't be imported. */
  errors: string[];
  /** Values that couldn't be read and are left out. */
  dropped: { field: string; value: string }[];
  // stock
  quantity?: number;
  price_total?: number | null;
  currency?: string | null;
  bought_on?: string | null;
  store?: string;
  shelf?: string;
  box?: string;
  aging_goal?: number | null;
  aging_goal_unit?: "days" | "weeks" | "months";
  smoke_by?: string | null;
  smoke_window?: number | null;
  smoke_window_unit?: "days" | "weeks" | "months" | "years";
  notes?: string;
  // journal
  smoked_at?: string | null;
  smoked_on?: string | null;
  score?: number | null;
  place?: string;
}
export interface CsvPreview {
  source: "csv";
  headers: string[];
  sample: string[][];
  delimiter: string;
  encoding: string;
  fields: string[];
  mapping: CsvMapping;
  options: CsvOptions;
  cigars: {
    key: string;
    name: string;
    brand: string;
    line: string;
    vitola_name: string;
    match: string | null;
    shape: string | null;
    length_mm: number | null;
    ring_gauge: number | null;
    strength: string | null;
    wrapper: string;
    country: string;
    published_rating?: number | null;
  }[];
  boxes: { key: string; name: string; match: string | null; shelves: string[] }[];
  new_stores: string[];
  new_places: string[];
  rows: CsvRow[];
}
export interface CsvChoices {
  mapping: CsvMapping;
  options: CsvOptions;
  currency: string | null;
  boxes: Record<string, { humidor_id: string | null; shelf: string | null; name?: string }>;
  cigars: Record<string, { cigar_id?: string; brand?: string; line?: string; vitola_name?: string; shape?: string | null }>;
  rows: string[];
}

/** What "Fill from link" found on a product page; suggestions only (SPEC §8). */
export interface LinkSuggestion {
  name: string;
  store_id: string | null;
  store_name: string;
  cigar_id: string | null;
  cigar: { brand: string; line: string; shape: string | null; length_mm: number | null; ring_gauge: number | null };
  packaging: string | null;
  pack_size: number | null;
  price: number | null;
  currency: string | null;
  image_url: string;
  facts: { url: string; domain: string | null; site_name: string; product_name: string; brand: string; sku: string };
}

export type StatsPeriod = "12m" | "year" | "all";
export type StatsGroup = "brand" | "country" | "wrapper" | "strength" | "shape";

/** What `vitola/stats_calendar` returns (SPEC §9b): each day's review ids, oldest first. */
export interface StatsCalendar {
  period: StatsPeriod;
  /** The calendar year shown for all time; null otherwise. */
  year: number | null;
  /** Years with a smoke, and this year. */
  years: number[];
  start: string;
  end: string;
  smokes: number;
  days: Record<string, string[]>;
}

/** What `vitola/stats` returns (SPEC §9b). Scores are on the user's scale; money is per currency. */
export interface Stats {
  period: StatsPeriod;
  start: string | null;
  end: string;
  bucket: "month" | "year";
  buckets: string[];
  score_scale: number;
  empty: boolean;
  collection: {
    sticks: number;
    cigars: number;
    value: { currency: string; amount: number; sticks: number }[];
    unpriced_sticks: number;
    by: Record<StatsGroup, { key: string; sticks: number; value: Record<string, number> }[]>;
  };
  smoking: {
    smokes: number;
    scored: number;
    average_score: number | null;
    from_stock: number;
    elsewhere: number;
    series: { key: string; smokes: number; average_score: number | null }[];
    places: { key: string; label: string; smokes: number }[];
    settings: { key: string; smokes: number }[];
    /** By kind of drink (null: none yet), each with its drinks as typed. */
    pairings: {
      kind: string | null;
      smokes: number;
      average_score: number | null;
      drinks: { key: string; label: string; smokes: number; average_score: number | null }[];
    }[];
  };
  taste: {
    reviews_with_flavors: number;
    flavors: { key: string; label: string; reviews: number }[];
    score_by: Record<"brand" | "wrapper" | "strength", { key: string; average_score: number | null; smokes: number }[]>;
    /** Blind tastings (SPEC §4c): per cigar, blind against known scores; empty when none. */
    blind?: { cigar_id: string; blind_score: number | null; blind_smokes: number; known_score: number | null; known_smokes: number }[];
    /** You and the published ratings (SPEC §9m); `gap` and `average_gap` are on 0-100. Older servers send none. */
    published?: {
      rows: { cigar_id: string; published: number; source: string; year: number | null; average_score: number | null; smokes: number; gap: number }[];
      cigars: number;
      average_gap: number | null;
    };
    /** Average score by kind of drink against strength and wrapper shade; a cell needs two smokes. */
    pairing?: Record<"strength" | "shade", PairingTable>;
  };
  money: {
    currencies: string[];
    series: Record<string, number[]>;
    per_currency: { currency: string; spent: number; sticks: number; per_stick: number | null }[];
    unpriced_purchases: number;
    best_value: {
      cigar_id: string;
      currency: string;
      price_per_stick: number;
      average_score: number | null;
      smokes: number;
      value: number | null;
    }[];
  };
  aging: {
    stock: { label: string; min_days: number; max_days: number | null; sticks: number }[];
    median_days: number | null;
    oldest_days: number | null;
    score_by_rest: { label: string; average_score: number | null; smokes: number }[];
    points: { days: number; score: number; cigar_id: string }[];
  };
  /** "Smoke these first" and "Running out" (SPEC §9b), always now. */
  attention: {
    smoke_first: { items: SmokeFirst[]; total: number };
    running_out: { items: RunningOut[]; total: number };
  };
}

export interface PairingTable {
  columns: string[];
  rows: { kind: string; cells: ({ average_score: number; smokes: number } | null)[] }[];
}

export interface SmokeFirst {
  purchase_id: string;
  cigar_id: string;
  sticks: number;
  kind: "past" | "closing" | "beyond";
  rested_days: number;
  smoke_by: string | null;
  usual_days: number | null;
}

export interface RunningOut {
  cigar_id: string;
  sticks: number;
  days_left: number | null;
  smokes: number;
  average_score: number;
  low_stock: boolean;
}

export type ExportKind = "zip" | "zip-no-photos" | "stock.csv" | "journal.csv";

const PIECE = 8 * 1024 * 1024; // HA refuses requests over 16 MB

export type RecordType = "humidor" | "place" | "store" | "cigar" | "purchase" | "review" | "photo";

export const api = {
  data: (hass: Hass) => hass.callWS<VitolaData>({ type: "vitola/data" }),
  subscribe: (hass: Hass, cb: () => void) =>
    hass.connection.subscribeMessage(cb, { type: "vitola/subscribe" }),
  create: <T>(hass: Hass, record_type: RecordType, values: Record<string, unknown>) =>
    hass.callWS<T>({ type: "vitola/create", record_type, values }),
  update: <T>(hass: Hass, record_type: RecordType, record_id: string, values: Record<string, unknown>) =>
    hass.callWS<T>({ type: "vitola/update", record_type, record_id, values }),
  remove: (hass: Hass, record_type: RecordType, record_id: string) =>
    hass.callWS<void>({ type: "vitola/delete", record_type, record_id }),
  addPurchase: (
    hass: Hass,
    purchase: Record<string, unknown>,
    placements: Placement[],
    new_cigar?: Record<string, unknown>,
  ) =>
    hass.callWS<Purchase>({
      type: "vitola/add_purchase",
      purchase,
      placements,
      ...(new_cigar ? { new_cigar } : {}),
    }),
  addOrder: (hass: Hass, lines: OrderLine[]) =>
    hass.callWS<{ purchases: Purchase[] }>({ type: "vitola/add_order", lines }),
  move: (
    hass: Hass,
    holding_id: string,
    humidor_id: string,
    shelf: string | null,
    compartment: string | null,
    quantity: number,
    boxed: boolean,
  ) => hass.callWS<Holding>({ type: "vitola/move", holding_id, humidor_id, shelf, compartment, quantity, boxed }),
  takeOut: (hass: Hass, holding_id: string, quantity: number, reason: "smoked" | "given_away", to?: string) =>
    hass.callWS<{ remaining: number }>({
      type: "vitola/remove",
      holding_id,
      quantity,
      reason,
      ...(to ? { to } : {}),
    }),
  adjust: (hass: Hass, holding_id: string, quantity: number) =>
    hass.callWS({ type: "vitola/adjust", holding_id, quantity }),
  logReview: (
    hass: Hass,
    review: Record<string, unknown>,
    opts: { holding_id?: string; new_cigar?: Record<string, unknown>; fill_conditions?: boolean } = {},
  ) => hass.callWS<Review>({ type: "vitola/log_review", review, ...opts }),
  conditions: (
    hass: Hass,
    q: {
      place_id: string | null;
      started_at: string;
      humidor_id?: string | null;
      holding_id?: string | null;
      setting?: string | null;
      duration_min?: number | null;
    },
  ) => hass.callWS<Record<string, Condition>>({ type: "vitola/conditions", ...q }),
  /** Where was I? The place suggested from the caller's own location at a time (SPEC §5). */
  where: (hass: Hass, started_at?: string) =>
    hass.callWS<{ place_id: string | null; match?: "near" | "home"; reason?: string }>({
      type: "vitola/where",
      ...(started_at ? { started_at } : {}),
    }),
  /** The caller's person's current coordinates, for a place. */
  myLocation: (hass: Hass) =>
    hass.callWS<{ latitude: number | null; longitude?: number; accuracy?: number | null }>({ type: "vitola/my_location" }),
  smokeStart: (
    hass: Hass,
    q: {
      holding_id?: string;
      cigar_id?: string;
      new_cigar?: Record<string, unknown>;
      place_id?: string | null;
      setting?: string | null;
      pairing_drink?: string;
    },
  ) => hass.callWS<Session>({ type: "vitola/smoke/start", ...q }),
  smokeUpdate: (hass: Hass, session_id: string, values: Record<string, unknown>) =>
    hass.callWS<Session>({ type: "vitola/smoke/update", session_id, values }),
  smokeMark: (hass: Hass, session_id: string, third: "second" | "final") =>
    hass.callWS<Session>({ type: "vitola/smoke/mark", session_id, third }),
  smokeFinish: (hass: Hass, session_id: string, duration_min?: number) =>
    hass.callWS<Review>({ type: "vitola/smoke/finish", session_id, ...(duration_min != null ? { duration_min } : {}) }),
  smokeCancel: (hass: Hass, session_id: string) => hass.callWS<void>({ type: "vitola/smoke/cancel", session_id }),
  settings: (hass: Hass, values: Partial<Settings>) =>
    hass.callWS<Settings>({ type: "vitola/settings", values }),
  stats: (hass: Hass, period: StatsPeriod) => hass.callWS<Stats>({ type: "vitola/stats", period }),
  statsCalendar: (hass: Hass, period: StatsPeriod, year?: number) =>
    hass.callWS<StatsCalendar>({ type: "vitola/stats_calendar", period, ...(year != null ? { year } : {}) }),
  tagLink: (hass: Hass, tag_id: string, target: Omit<TagLink, "open_on_phone"> | null, open_on_phone = true) =>
    hass.callWS<Record<string, TagLink>>({ type: "vitola/tag_link", tag_id, target, open_on_phone }),
  readLink: (hass: Hass, url: string) => hass.callWS<LinkSuggestion>({ type: "vitola/read_link", url }),
  linkImage: (hass: Hass, url: string) => hass.callWS<Photo>({ type: "vitola/link_image", url }),
  bandScanStatus: (hass: Hass) => hass.callWS<BandScanStatus>({ type: "vitola/band_scan_status" }),
  scanBand: (hass: Hass, photo_id: string) => hass.callWS<BandScanResult>({ type: "vitola/scan_band", photo_id }),
  importStart: (hass: Hass) => hass.callWS<{ session: string }>({ type: "vitola/import/start" }),
  importPreview: (hass: Hass, session: string) =>
    hass.callWS<ImportPreview>({ type: "vitola/import/preview", session }),
  importCommit: (hass: Hass, session: string, choices: ImportChoices) =>
    hass.callWS<ImportEntry>({ type: "vitola/import/commit", session, ...choices }),
  importCancel: (hass: Hass, session: string) =>
    hass.callWS<void>({ type: "vitola/import/cancel", session }),
  csvPreview: (hass: Hass, session: string, mapping?: CsvMapping, options?: Partial<CsvOptions>) =>
    hass.callWS<CsvPreview>({
      type: "vitola/import/csv_preview",
      session,
      ...(mapping ? { mapping } : {}),
      options: options ?? {},
    }),
  csvCommit: (hass: Hass, session: string, choices: CsvChoices) =>
    hass.callWS<ImportEntry>({ type: "vitola/import/csv_commit", session, ...choices }),
  importUndo: (hass: Hass, import_id: string) =>
    hass.callWS<ImportEntry>({ type: "vitola/import/undo", import_id }),
  /** Send one file to an import's staging folder, in pieces. */
  async importFile(hass: Hass, session: string, file: File, progress: (sent: number) => void, name = file.name): Promise<void> {
    for (let offset = 0; offset < file.size || offset === 0; offset += PIECE) {
      const piece = file.slice(offset, offset + PIECE);
      const url = `/api/vitola/import/${session}?name=${encodeURIComponent(name)}&offset=${offset}`;
      const resp = await hass.fetchWithAuth(url, { method: "POST", body: piece });
      if (!resp.ok) {
        const body = await resp.json().catch(() => ({}));
        throw httpError(body, body.message || resp.statusText);
      }
      progress(Math.min(offset + PIECE, file.size));
      if (file.size === 0) break;
    }
  },
  /** Download an export through a short-lived signed link. */
  async download(hass: Hass, kind: ExportKind): Promise<void> {
    const { path } = await hass.callWS<{ path: string }>({
      type: "auth/sign_path",
      path: `/api/vitola/export/${kind}`,
      expires: 60,
    });
    const a = document.createElement("a");
    a.href = path;
    a.download = "";
    document.body.appendChild(a);
    a.click();
    a.remove();
  },
  async upload(hass: Hass, file: Blob, kind: string, name = "photo.jpg"): Promise<Photo> {
    const form = new FormData();
    form.append("file", file, name);
    form.append("kind", kind);
    const resp = await hass.fetchWithAuth("/api/vitola/photos", { method: "POST", body: form });
    if (!resp.ok) {
      const body = await resp.json().catch(() => ({}));
      throw httpError(body, body.message || (resp.status === 413 ? t("panel.photoTooLarge") : resp.statusText));
    }
    return resp.json();
  },
};

/** Lookups built once per data load. */
export class Index {
  readonly humidors = new Map<string, Humidor>();
  readonly stores = new Map<string, Store>();
  readonly cigars = new Map<string, Cigar>();
  readonly purchases = new Map<string, Purchase>();
  readonly places = new Map<string, Place>();
  readonly reviews = new Map<string, Review>();
  readonly photos = new Map<string, Photo>();
  readonly holdings = new Map<string, Holding>();

  constructor(readonly data: VitolaData) {
    data.humidors.forEach((h) => this.humidors.set(h.id, h));
    data.stores.forEach((s) => this.stores.set(s.id, s));
    data.cigars.forEach((c) => this.cigars.set(c.id, c));
    data.purchases.forEach((p) => this.purchases.set(p.id, p));
    data.places.forEach((p) => this.places.set(p.id, p));
    data.reviews.forEach((r) => this.reviews.set(r.id, r));
    data.photos.forEach((p) => this.photos.set(p.id, p));
    data.holdings.forEach((h) => this.holdings.set(h.id, h));
  }

  get settings(): Settings {
    return this.data.settings;
  }

  /**
   * The viewer may only read what the household shares (SPEC §3a): no button that
   * would just fail. Their own smokes (reviews, live smokes) stay theirs.
   */
  get readOnly(): boolean {
    return isReadOnly(this.data.access);
  }

  /** Whether the viewer may edit or delete this review: anyone, or a read-only user's own. */
  canEditReview(review: Review, userId: string | undefined): boolean {
    return canEditReview(this.data.access, review.smoked_by, userId);
  }

  /** Humidors not archived, in the household's chosen order (SPEC §9, screen 1). */
  shownHumidors(): Humidor[] {
    return sortHumidors(
      this.data.humidors.filter((h) => !h.archived),
      this.settings,
    );
  }

  /** Newest first. */
  reviewsOf(cigarId?: string): Review[] {
    return this.data.reviews
      .filter((r) => !cigarId || r.cigar_id === cigarId)
      .sort((a, b) => b.started_at.localeCompare(a.started_at));
  }

  averageScore(reviews: Review[]): number | null {
    // A blind review not yet revealed counts in no average (SPEC §4c).
    const scored = reviews.filter((r) => r.score != null && r.cigar_id);
    return scored.length ? scored.reduce((n, r) => n + (r.score ?? 0), 0) / scored.length : null;
  }

  /** The built-in wheel plus the user's own tags. */
  get flavorGroups(): [string, string[]][] {
    const groups = Object.entries(this.data.flavor_wheel);
    const mine = this.settings.custom_flavors;
    return mine.length ? [...groups, ["mine", mine]] : groups;
  }

  cigarOf(holding: Holding): Cigar | undefined {
    const p = this.purchases.get(holding.purchase_id);
    return p ? this.cigars.get(p.cigar_id) : undefined;
  }

  holdingsIn(humidorId: string): Holding[] {
    return this.data.holdings.filter((h) => h.humidor_id === humidorId);
  }

  holdingsOf(cigarId: string): Holding[] {
    return this.data.holdings.filter((h) => this.cigarOf(h)?.id === cigarId);
  }

  stock(cigarId: string): number {
    return this.holdingsOf(cigarId).reduce((n, h) => n + h.quantity, 0);
  }

  /** Smokes going that this user can see and finish: their own, and any started without a user. */
  sessionsFor(userId: string | undefined): Session[] {
    return (this.data.sessions ?? []).filter((s) => s.smoked_by == null || s.smoked_by === userId);
  }

  /** The home place this user smoked at last, else anyone's, else the first home place. */
  defaultPlace(userId: string | undefined): Place | undefined {
    const homes = this.data.places.filter((p) => p.is_home);
    const home = (r: Review) => homes.find((p) => p.id === r.place_id);
    const reviews = this.reviewsOf();
    const mine = reviews.find((r) => r.smoked_by === userId && home(r));
    const any = reviews.find((r) => home(r));
    return (mine && home(mine)) || (any && home(any)) || homes.find((p) => p.setting === "indoor") || homes[0];
  }
}

/** An HTTP view's error, keeping Vitola's translation key so errorText() can translate it (SPEC §6c). */
function httpError(body: Record<string, unknown>, message: string): Error {
  const err = new Error(message) as Error & Record<string, unknown>;
  for (const k of ["translation_domain", "translation_key", "translation_placeholders"]) if (body?.[k] !== undefined) err[k] = body[k];
  return err;
}
