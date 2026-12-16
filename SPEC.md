# Vitola — spec

**Vitola: cigar humidor & tasting journal for Home Assistant.**
Status: draft v0.4, 2026-12-16. Owner: viktr68. Phases 0–2 are built (0.2.1: 0.2.0 plus whole orders and give-aways at purchase time); 0.3.0 adds compartments inside shelves. This file is still the thing to mark up. 2026-12-16: the next features are decided (Phase 5, §10): export/import, fill from link, a humidor card, an optional lookup. Band scan is set aside for now.

---

## 1. What it is

One Home Assistant integration that does two jobs:

1. **Organizer** — what cigars you own, where each one is (humidor, shelf, compartment), how many, where and when you bought them, and how long they have rested.
2. **Journal** — reviews of each smoke: when, where, indoor or outdoor, the conditions, flavors by third, scores, and photos.

What makes it different from the phone apps already out there (Humidor Companion, Cigarino, ACJ, My Humidor…): **it lives where the humidor sensors already are.** Humidity alerts, the climate a cigar rested in, and the room or weather conditions during a smoke come from Home Assistant itself instead of being typed.

### Non-goals (v1)
- Not a public cigar database. No scraping of retailers or review sites.
- No social features, sharing, or cloud sync. Data stays on the HA box.
- No purchasing, price tracking, or store integrations.
- No humidor *control* (humidifiers, fans). Vitola reads sensors; automations stay the user's.

---

## 2. Distribution

- **Marketplace type: Integration** (one repo, one install). The integration ships its own frontend and registers a **sidebar panel** ("Vitola"), the same pattern Alarmo uses. A dashboard **card** for "what's in this humidor" ships in the same integration (§9a).
- Domain: `vitola`. Repo: `ha-vitola` (public GitHub, personal account; the catalog PR must come from a personal account).
- Catalog requirements, built in from the first commit:
  - `hacs.json` (`name`, `homeassistant` minimum version) and `README.md` in the root; GitHub description, topics, issues on.
  - `custom_components/vitola/manifest.json` with `domain`, `name`, `version`, `documentation`, `issue_tracker`, `codeowners`, `config_flow: true`, `single_config_entry: true`, `iot_class: "calculated"` (state is derived from local data and other entities; nothing is polled), `dependencies` (`frontend`, `http`, `panel_custom`, `websocket_api`). `recorder` is in `after_dependencies` only, not `dependencies`: as a hard dependency, an install without the recorder could not load Vitola at all. Without it, conditions fill only for a smoke happening now (live states). `ai_task` is **not** listed, not even in `after_dependencies`: if it fails to load, HA then refuses to load Vitola too. Band scan checks at runtime whether AI Task is loaded.
  - `custom_components/vitola/brand/icon.png` (and `logo.png`, `@2x` variants) — local brand images, supported since HA 2026.3.
  - GitHub **releases**, tag == manifest `version`.
  - CI: `.github/workflows/validate.yaml` running `hacs/action@main` (category `integration`) and `home-assistant/actions/hassfest@master`, both passing with no `ignore`. Plus `pytest` with `pytest-homeassistant-custom-component`.
  - Then a PR adding `<owner>/ha-vitola` to the `integration` list in `hacs/default`. Review can take months; until then it installs as a custom repository via a My link.
- Minimum HA version: **2026.11** (Marketplace). Decide whether to go lower (open question Q1).

---

## 3. Architecture

| Layer | What | Notes |
|---|---|---|
| Storage | `helpers.storage.Store` JSON at `.storage/vitola.data`, schema-versioned with migrations | One file; hundreds of cigars and reviews is small. Revisit SQLite only if it measures slow. |
| Photos | Files under `/config/vitola/photos/<uuid>.<ext>` + generated thumbnails | **Never under `www/`** — `/local` is served without auth. Included in HA backups automatically. |
| Photo serving | `HomeAssistantView` with `requires_auth = True`; the panel asks for a **signed path** (`auth/sign_path`) so `<img src>` works without a bearer header | |
| Photo upload | `HomeAssistantView` POST, multipart, auth required; resized (2048 px long edge + 480 px thumbnail) and re-encoded as JPEG with **no EXIF at all** (GPS gone); the capture time is read first and kept on the record | Limit is HA's 16 MB request size. HEIC/HEIF (iPhone photos) is read on the server (`pillow-heif`), so it works from any browser; AVIF and files over 15 MB are converted to JPEG in the browser first when it can decode them, and otherwise sent as they are. Uploads not attached to a record within a day are deleted at startup. |
| API for the panel | Websocket commands `vitola/*` (list, get, create, update, delete per record type) | Admin not required: any HA user can use Vitola (Q2). |
| Actions (services) | `vitola.add_purchase`, `vitola.move`, `vitola.smoke`, `vitola.log_review`, `vitola.scan_band` — return response data | So automations, scripts and voice can drive it. |
| Entities | See §6 | |
| Frontend | TypeScript + Lit, built to **one JS file** served from the integration folder and registered with `panel_custom` | Uses HA's own `ha-*` components where they're public enough; follows the user's theme. |

---

## 4. Data model

IDs are UUIDs. Every record has `created_at`, `updated_at`, `created_by` (HA user id). Dates are ISO-8601; times are stored in UTC and shown in the HA time zone.

### Humidor
`name`, `type` (cabinet / desktop / tupperdor / coolerdor / walk-in / other), `capacity` (sticks, optional), `shelves` (ordered list of names: "Upper", "Lower", "Drawer 2"…), `compartments` (per shelf, an ordered list of names: `{"Upper": ["Left", "Right"]}`; a shelf with none is one open space), `humidity_entity`, `temperature_entity` (both optional), `target_humidity_min/max` (default 65–72 %), `humidification` (Boveda 62/65/69/72, beads, active, none) + `humidification_changed_on`, `photo_ids`, `notes`, `archived`.

### Place
Where a cigar was smoked. Reusable, picked from a list.
`name` ("Cigar Lounge", "Veranda", "Club X", "Golf course"), `setting` (indoor / outdoor / covered-outdoor), `is_home` (bool), `latitude/longitude` (optional), `temperature_entity` / `humidity_entity` (optional, for indoor places at home), `notes`.
A default home-indoor and home-outdoor place are created at setup.

### Store
`name`, `kind` (online / brick-and-mortar / duty-free / private), `website` (domain), `location` (text), `notes`. Auto-created from a purchase link's domain.

### Cigar (the kind, not a stick)
`brand`, `line`, `vitola_name` (the maker's name for it, e.g. "Exclusivo"), `shape` (parejos: cigarillo, petit corona, rothschild, robusto, corona, corona gorda, toro, lonsdale, panatela, lancero, churchill, double corona, gordo / figurados: belicoso, torpedo, pyramid, perfecto, salomon, figurado, culebra / cheroot / other; a factory name such as Laguito No. 1 or Julieta No. 2 is a `vitola_name`, and imports read it as its shape), `box_pressed` (bool; any shape can be pressed), `cap` (optional: triple cap / pigtail / flag / sweet tip; unset is a plain cap), `length` (stored in mm, shown in inches or mm), `ring_gauge` (64ths), `wrapper` (leaf + country, e.g. "Habano, Ecuador"), `binder`, `filler` (list), `country_of_origin`, `factory` (optional), `strength` (mild / mild-medium / medium / medium-full / full), `limited_edition` (bool + text), `msrp` (optional), `band_photo_id` (doubles as the logo), `photo_ids`, `notes`, `tags`.

### Purchase
One order line. A purchase of a box of 20 is one record with `quantity: 20`.
**Orders:** one order often holds several cigars. "Add purchase" takes a whole order: the store, order number, dates and currency are entered once, then one line per cigar. Each line is saved as a purchase, all written together (all or nothing) and sharing an `order_id`. There is no separate order record: everything about stock, reviews and the cigar page stays per purchase. (If per-order shipping or a per-order receipt is wanted later, an Order record can hold them.)
`cigar_id`, `store_id`, **`product_url`** (the direct link; store fills in from its domain), `order_number`, **`packaging`** (single / pack / box / sampler / gift), `pack_size` (sticks per pack/box), `box_code` / `box_date` (if box; matters for aging and for authenticating Cuban boxes), `quantity` (sticks), `price_total` + `currency` (price per stick computed), `ordered_on`, `received_on`, **`into_humidor_on`**, `receipt_photo_id`, `box_photo_ids`, `notes`, `order_id`.
**Given away**: `given_away` is a list of `{quantity, to, on}`, one entry per time sticks were given away, at purchase time (a line's sticks can go to "Given away" instead of a humidor, e.g. two packs bought and one handed to a brother) or later from a humidor. Its total is the managed `given_away_count`; the price still covers every stick bought.
**Written off** (§4b): `written_off` is a list of `{quantity, reason, on, count_id}` (reason `lost` / `damaged` / `unknown`), for sticks that are gone without being smoked or given away. Its total is the managed `written_off_count`. Only a stock count writes it.
Gifts: `packaging: gift`, `store_id` empty, `gifted_by` text.

### Holding (where sticks are)
`purchase_id`, `humidor_id`, `shelf`, `compartment`, `quantity`.
A compartment belongs to a shelf: `compartment` is set only with `shelf`, and only to one of that shelf's compartments. Sticks can sit on a shelf outside its compartments (`compartment` empty). A shelf or compartment holding sticks cannot be removed.
A purchase can be split across humidors. **Count in a humidor = sum of its holdings.** "Move" splits or merges holdings; "smoke" decrements one (and deletes it at 0). The sum of a purchase's holdings plus its smoked, given-away and written-off counts always equals `quantity` — a check the integration enforces.

### Review
`cigar_id` (required), `purchase_id` + `humidor_id` (optional — a cigar bought at a lounge or handed to you never was in inventory; a holding given when logging takes the stick out of stock and fills both), `smoked_by` (HA user), **`started_at`**, `duration_min`, **`place_id`**, **`setting`** (copied from the place, editable), `occasion`, `pairing_drink` + `pairing_notes`, `cut` (straight / V / punch / none), `light` (torch / soft flame / cedar / matches).
- **Construction:** draw (1–5, tight→loose), burn (even / some correction / canoe / tunnel), ash (color, firmness, how long it held), wrapper condition.
- **By third:** for each of `first`, `second`, `final`: flavor tags (from the wheel, §7), strength, body, free notes.
- **Overall:** aroma, retrohale notes, finish, `score` (stored 0–100, entered and shown on the scale picked in settings, Q4), `would_buy_again` (yes / no / maybe), `favorite`, summary.
- **Conditions** (auto-filled, editable, stored with `source`): see §5.
- `photo_ids` (smoking photos), `tags`.

### Photo
`id`, `file`, `thumb`, `taken_at` (EXIF or upload time), `caption`, `kind` (cigar / band / box / receipt / smoke / humidor / place), attached to exactly one parent record.

---

## 4b. Stock count (decided 2026-12-16)

What Vitola says is in a humidor drifts from what is there: a stick smoked and never logged, one handed to a friend, a box put on the wrong shelf. A stock count lets the user stand at the humidor with the phone, go shelf by shelf, confirm or correct each count, and end with Vitola matching the hand count and a record of what was off. Nothing in stock changes until the user reviews and applies the count.

**Scope.** A whole humidor, or one shelf of it. One open count per humidor at a time.

**Rows.** A row is one cigar at one spot (shelf + compartment, or "outside any shelf"), not one holding: two purchases of the same cigar on one shelf can't be told apart by eye, so they are counted together. A row's expected count is the sum of those holdings when the count started. "Add a found cigar" adds a row for a cigar Vitola did not list at that spot (expected 0).

**Steps.** The panel walks the spots in the humidor's order: each shelf (its open space when it has no compartments or holds loose sticks, then each compartment), and for a whole-humidor count a last step for sticks outside any shelf ("In the humidor" when it has no shelves).

**Record.** Collection `counts`, one record per count:
`humidor_id`, `humidor_name` (kept for the history if the humidor is deleted later), `shelf` (null = whole humidor), `status` (`open` / `applied` / `undone`), `step` (where the user was, for resume), `started_at`, `started_by`, `rows` (`id`, `shelf`, `compartment`, `cigar_id`, `expected`, `holdings` = `{holding_id: quantity}` at start, `counted` (null until counted), `found`, `resolutions`), and once applied `applied_at`, `applied_by` (+ `applied_by_name`), `rows_checked`, `differences` (the rows whose count differed, each with what was done), `changes` (before and after of every holding and purchase it touched, for undo), `undone_at`.
- An open count lives on the server: it survives closing the app and a restart, and can be continued on another device. Discarding it deletes it; nothing in stock changed.

**Stock changing during a count.** Each row keeps the holdings it was counted against. When a holding in scope differs from that (a smoke logged, sticks moved in or out, a purchase added there), the count says which rows changed, from what to what, and asks for those rows again ("Count again" takes the new numbers as expected and clears their count). Apply is refused while any row is stale.

**Resolving differences.** At review, every row whose count differs says what happened, split over several reasons if needed (2 smoked, 1 given away). Defaults are the likeliest answer.
- *Fewer than expected* (default: smoked without a review):
  - **smoked without a review** — the purchase's `smoked_count` goes up; no review is made. An optional date is kept on the count record, not on the purchase.
  - **given away** — to whom (optional), on a date; appended to `given_away` with the count's id.
  - **moved** — pick the humidor, shelf and compartment; a move. A move to a spot inside this count must show up in that spot's count (it explains that row's extra sticks; nothing to resolve there).
  - **lost, damaged or unknown** — written off (below).
  Sticks are taken from the row's purchases oldest first (the same order smoking picks).
- *More than expected* (default: moved here from another place when the cigar has stock outside the count, else "quantity was wrong"):
  - **moved here** — pick the holding outside the count they came from; a move.
  - **still here** — a stick recorded as smoked, given away or written off that is in fact here: pick the purchase and which count to take back. A smoke that has a review can't be taken back (smoked minus reviews of that purchase is the most).
  - **quantity was wrong** — the purchase's `quantity` goes up. `price_total` is what was paid and stays as it is, so the price per stick falls: miscounting the box didn't change the receipt.
  For a found row the same choices, among this cigar's purchases. A cigar Vitola doesn't have at all is added with Add purchase (into the spot being counted); the count then shows that row as changed and asks for it again.
- **Apply is all or nothing.** Everything is checked first on a copy: every row ends at its counted number, every in-scope move lands on a counted row, and for every purchase touched holdings + smoked + given away + written off = quantity. Any failure refuses the whole apply, saying which row.
- A clean count (every row as expected) changes no stock and is still recorded, so "Last counted" moves.

**Write-offs: a new count on the purchase.** "Lost or unknown" is `written_off_count` + `written_off` (`{quantity, reason, on, count_id}`) on the purchase, part of the sum rule. Why not something simpler:
- as a smoke, it would add phantom smokes to the journal and every smoking figure (sticks smoked per month, cost per smoke);
- by lowering `quantity`, it would rewrite what was bought, change the price per stick, and lose the fact that sticks went missing;
- as a give-away to "unknown", it would show as a gift on the cigar page.
A separate count keeps purchases and spend honest, keeps the journal to real smokes, and shows on the cigar page ("1 written off"). Statistics count written-off sticks as bought and paid for, never as smoked.

**Undo.** "Undo this count" for the most recent applied count only (across all humidors), refused if any holding or purchase it touched has changed since (said which), in the spirit of Undo import (§8a). Undo puts every touched holding and purchase back as it was before the count and marks the record `undone`; it stays in the history.

**Home Assistant.** Applying fires `stock_counted` on `event.vitola_activity` (`humidor_id`, `humidor`, `shelf`, `rows_checked`, `differences`). Corrections made by a count fire no `stick_smoked` or `low_stock`, as an import fires none. The humidor's stick sensor gets a `last_counted` attribute (when its last applied count was). There is no action for counting.

**Export.** Count records and the write-off fields are in `vitola.json` like every other record.

---

## 5. Conditions during a smoke

Filled for **`started_at`**, not the time the review is saved — most reviews are written afterwards. Every value is stored with where it came from, and every value can be overwritten.

| Setting | Source |
|---|---|
| Indoor, at home | The place's linked temperature / humidity entities, read from the **recorder** history at `started_at` (plus PM2.5 if linked) |
| Outdoor, at home | The configured **weather entity** history + any outdoor sensors: temperature, humidity, **wind speed & gusts**, condition, dew point |
| Outdoor, away | **Open-Meteo** historical weather for the place's coordinates and time (archive API; for the last few days the forecast API's past days). Free, no key, CC BY 4.0 → attribution shown in the panel and README |
| Indoor, away | Nothing auto-filled; optional manual entry |

**Where was I?** Optionally pre-filled from the reviewer's HA `person` location in history at `started_at`, matched to the nearest saved Place.
**Privacy defaults:** using phone location is **off** until the user turns it on; the Open-Meteo lookup is **off** until turned on and says it sends coordinates to an outside service; "store place name only" drops coordinates from the review. Photo EXIF GPS is stripped on upload.

Also stored per review, from the humidor sensors: the humidor's average humidity over the 7 days before the smoke ("how was it kept").

**Open-Meteo, as built (decided and built 2026-12-16, the maintainer: "Weather for away smokes"):**
- One setting, **Weather away from home**, off by default. Its text says it sends the place's coordinates and the smoke's time to open-meteo.com. Nothing is sent while it is off.
- Used only for a place that is **not home**, whose setting is **outdoor or covered outdoor**, and that has **coordinates**. Indoor away still fills nothing. Home keeps the weather entity; Open-Meteo is never used for home places.
- Coordinates are rounded to 2 decimals (about 1 km) before they leave the box. Only the hour matters: the reading is the hourly value nearest `started_at`, in UTC.
- More than 5 days back: the archive API (`archive-api.open-meteo.com/v1/archive`). Within 5 days: the forecast API with that date (`api.open-meteo.com/v1/forecast`), because the archive lags a few days. A time in the future fills nothing.
- Values: temperature, humidity, dew point, wind speed, gusts and the condition (WMO weather code mapped to Home Assistant's condition names; clear is `sunny` by day, `clear-night` at night). Units follow Home Assistant's unit system (°F and mph for US customary). Each value's `source` is `open-meteo`.
- Answers are kept in memory for an hour per rounded place and hour, so editing a review doesn't ask again. Any failure (offline, timeout 10 s, bad answer) fills nothing and never blocks a review.
- The review form shows "Weather: Open-Meteo.com (CC BY 4.0)" under values that came from it, and says why nothing was filled (setting off, no coordinates, indoor). The README credits Open-Meteo.
- Not in this step: the phone-location prefill ("Where was I?") and "store place name only".

---

## 6. Home Assistant entities

Per humidor (one device per humidor):
- `sensor.<humidor>_sticks` — count; attributes: per-shelf counts, per-compartment counts (`{shelf: {compartment: n}}`), number of distinct cigars.
- `binary_sensor.<humidor>_humidity_alert` — `problem` device class, on when out of the target range for a configurable time (default 30 min, per humidor). Unavailable when no humidity entity is linked or it has no reading.
- `sensor.<humidor>_humidification_age` — days since Boveda/beads changed.

Collection (one device "Vitola"):
- `sensor.vitola_total_sticks`, `sensor.vitola_distinct_cigars`
- `sensor.vitola_last_review` — state = cigar name, attributes: score, date, place.
- `event.vitola_activity` — fires `purchase_added`, `stick_smoked`, `review_logged`, `low_stock`, `stock_counted` (§4b).
- The per-humidor stick sensor's `last_counted` attribute: when the humidor was last counted (§4b).
- Low-stock threshold per cigar (optional) → `low_stock` event + attribute list on the total sensor.

Entity names are translatable (`translations/en.json`). The first release is English only: the panel's text is written into the components with no translation layer, so a backend-only translation would give a half-translated UI. Translations (Swedish first) come later as one piece of work: a translation layer for the panel, then the language for backend and panel together.

---

## 7. Flavor wheel

A built-in tag set, grouped: **earth** (soil, leather, cedar, oak, hay, mushroom), **spice** (black pepper, red pepper, cinnamon, clove, nutmeg, baking spice), **sweet** (cocoa, chocolate, caramel, honey, molasses, vanilla, brown sugar), **nut** (almond, cashew, peanut, walnut), **fruit** (dried fruit, raisin, citrus, cherry, fig), **roast** (coffee, espresso, toast, char), **cream** (cream, butter), **floral/herbal** (floral, grass, tea, mint), **mineral** (salt, mineral). Users can add their own tags. Each tag carries an intensity 1–3 per third.

---

## 8. Band scan and lookup

- **Band scan (v3; set aside for now, 2026-12-16):** photograph the band → `ai_task.generate_data` with the photo attached and a fixed `structure` → pre-fills brand, line, vitola name, wrapper and country in the new-cigar form. The user confirms; nothing is saved from AI output unconfirmed. The band photo becomes the cigar's logo. Requires an AI Task entity; hidden when none exists.
- **Lookup provider (later, optional):** a pluggable interface (`async_search(query) -> list[CigarCandidate]`), **off by default**, for a source the user has rights to. No provider ships enabled. No scraping of retailer pages in the public build.
- **Lookup provider (decided 2026-12-16):** in scope, built last, and only once a named source exists that has an API and terms allowing it. Without one the interface ships nothing anyone can see.
- **Fill from link (decided 2026-12-16, Q5; built 2026-12-16; released in 0.5.0, and the maintainer confirmed it filled a purchase from a real store page the same day):** a "Fill from link" button next to the product link on a purchase line. Nothing is fetched until the user clicks it.
  - The server fetches the page (websocket `vitola/read_link`; the browser cannot, because of CORS): one GET, `http`/`https` on ports 80/443 only, no private, loopback, link-local or shared (CGNAT) addresses (checked on every connection after DNS, so also after each redirect, at most 3; `.local`/`.lan`/`localhost` names refused outright), 10 s timeout, 2 MB cap, no cookies, a plain `Vitola (Home Assistant)` user agent. Only that one page; no links followed, nothing crawled, nothing stored but what the user keeps.
  - It reads only public metadata: `<title>`, Open Graph (`og:title`, `og:site_name`, `og:image`) and schema.org `Product` JSON-LD (`name`, `brand`, `sku`, `offers.price`, `offers.priceCurrency`).
  - It fills suggestions, marked as such: store name, price and currency for the line, and a brand/line guess for the cigar picker (matched to an existing cigar when one fits). The image is offered as a photo for a new cigar only and downloaded only if the user ticks it (`vitola/link_image`, 15 MB at most), then goes through the normal photo pipeline. A matched existing cigar is only picked, never changed. Pack wording ("Box of 20", "5 Pack", "Single") and a size ("6 x 52") in the product name fill packaging, sticks per pack, shape, length and ring. Names are matched ignoring case, accents and punctuation ("Padrón" = "Padron"), here and in imports. Nothing is saved until the user saves the purchase.
  - Many stores block automated requests. Then it says it couldn't read the page and the form stays as it was. No retries, no workarounds.
  - Shown even with the outside-lookup switches off, because it acts only on a click and says it fetches the page.

---

## 8a. Export and import (decided 2026-12-16, Q6)

- **Export:** Settings → Export makes one zip: `vitola.json` (every record, with `schema_version`) and `photos/` (originals and thumbnails). Also offered without photos, and as two flat CSV files for spreadsheets (stock: one row per holding; journal: one row per review). Downloaded through an auth-required view with a signed path, never from `www/`.
- **Restore from a Vitola zip:** into an install with no records only (moving boxes, or starting over). Checked in full before anything is written; migrated if its schema is older; all or nothing. Merging into existing data is later, if asked for.
- **Import from another app (CSV):** upload a CSV, map its columns to Vitola fields (brand, line, vitola name, shape, length, ring, wrapper, strength, quantity, price, currency, bought on, store, notes; for a journal file also date, score and notes), pick the humidor and shelf the sticks go to, see a preview of what will be made (new cigars, purchases, holdings, reviews), then write it all or nothing. Rows that match an existing cigar (same brand, line and vitola name) reuse it. Scores are scaled into 0–100 from the scale the file uses.
- **Presets for other apps** are built from real export files, never guessed. Cigarino: no sample yet, so the manual CSV mapping covers it.
- **My Humidor (iPhone) backup, read from a real backup 2026-12-16.** It is JSON, not CSV, version `"2.0"`: one `humidor-backup-metadata-<ts>.json` (`version`, `timestamp`, `includeImages`, `totalItems` and `chunks` per type) plus `humidor-backup-<type>-chunk-<n>-<ts>.json` files for the types `boxes`, `humidor` and `cigars`. Each chunk is `{metadata: {version, timestamp, itemType, chunkIndex, totalChunks, includesImages}, data: [...]}`. Photos sit inside the rows as base64 in `imageData` (a list, in step with the JSON-encoded file-name list in `image`; JPEG, WebP or GIF; one photo can be ~2 MB of text, so a backup with photos runs to tens of MB). Rows without a photo have `image: "[]"` and no `imageData`. The user picks all the files at once (or a zip of them). Vitola checks the metadata's counts against what it found and refuses an incomplete set.
  - `boxes` (`id`, `name`, `size`, `image`) are humidors: each box is its own climate, even when two are built into one piece of furniture. My Humidor has no shelves, so in the preview the user sends each box either to an existing Vitola humidor (and, if they want, one of its shelves) or to a new humidor (`name`, `capacity = size`, no shelves). Sticks with no shelf picked sit in the humidor outside any shelf and can be moved later.
  - `humidor` rows are stock: `cigarName`, `quantity`, `dateAdded`, `price`, `cigarLength`, `boxCode`, `boxDate`, `comments`, `humidorId` (a box `id`, as a string), `strength`, `agingGoalMonths`, `image`/`imageData`. Each row becomes one purchase (no store, `packaging: single`, `quantity` = the row's count, `price_total = price × quantity`, the currency the user picks once since the file has none, `received_on` and `into_humidor_on` = `dateAdded`, box code and date, comments into notes) and one holding in the box's humidor/shelf. The count is what is left now; the file does not say how many were bought. The photo becomes a cigar photo.
  - `cigars` rows are smokes (reviews): `cigarName`, `dateSmoked`, `overallRating` plus `drawRating`, `appearanceRating`, `burnRating`, `aromaRating`, `tasteRating` (1–5 in half steps), `review`, `cigarLength`, `formType` (`basic`; the detailed form also fills `blend`, `visualNotes`, `coldDraw`, `firstThird`, `secondThird`, `lastThird`, `smokingDuration`, `construction`, `purchaseLocation`, `strength`), `image`/`imageData`. Each row becomes a review not taken from stock: `started_at = dateSmoked`, `score = overallRating × 20`, `review` into the summary, the thirds into the per-third notes, `smokingDuration` into `duration_min` when it is a number. The five sub-ratings go into the notes as text, because Vitola's draw is tight-to-loose, not a grade. The photo becomes a smoke photo. No place is set.
  - **Cigars** are made from the distinct `cigarName` values across both files, and the same name is one cigar. The name is one free-text string, so the preview shows a brand/line split for each name and the user corrects it: the guess is a known multi-word brand at the start (My Father, Drew Estate, Arturo Fuente, Rocky Patel, Perdomo, Oliva…) or else the first word. Names that match an existing Vitola cigar reuse it. `cigarLength` is a slug (`robusto`, `toro`, `churchill`, `gordo` map to the same shape; `double_toro` → `gordo` with "Double Toro" as the vitola name) or free text: then shape `other`, the text as the vitola name, and a `6.2"x44`-style size read into length and ring. When the text names more than one shape, the last wins ("Corona (Lonsdale)" is a lonsdale).
  - **Nothing already in Vitola is overwritten or removed** (this holds for every import, CSV too). An import adds records, and on records that already exist (a humidor a box is sent to, a cigar a name matches) it fills only fields that are empty: a humidor's capacity; a cigar's shape, length, ring, vitola name, strength; a cigar photo only when the cigar has none. A field that has a value keeps it, even when the file says something else. Shelves, compartments, sensors and targets are never touched. The preview lists each field it will fill.
  - **Duplicates are caught before writing.** People moving over have often already typed some of the same things into Vitola. The preview has a tick box per row, and rows that look already there start unticked, with the reason shown: a review of the same cigar smoked on the same day as an existing review; a stock row for a cigar that already has sticks in Vitola. The user can tick them back on. Nothing is written until they press Import.
  - **Undo:** every record an import makes carries its `import_id`. "Undo import" in Settings removes exactly those records and their photos and empties the fields it filled on existing records (only where they still hold the imported value), all or nothing, and is refused if any of them has since been used or changed (sticks smoked, given away or moved, any imported record edited, a purchase or review added to an imported cigar or humidor), saying which.
  - An import fires no `event.vitola_activity` events (a backup of 30 purchases is not 30 new purchases).
  - Test fixtures are synthetic files with this layout, never a real backup (real ones hold people's photos and notes).
- Large zips go up in chunks (HA caps a request at 16 MB).

---

## 9. The panel (screens)

1. **Humidors** — one card per humidor: live humidity / temperature (red when out of range), stick count, shelves (and their compartments) with what's on them, "Last counted 3 months ago". Tap a cigar → cigar page. The humidor's "Count" button starts or resumes a stock count (§9c).
2. **Cigar page** — photos, band, specs, holdings (where and how many), purchase history, aging ("resting 14 months"), all reviews with average score. Each purchase can be edited (store, order number, link, packaging, price, currency, dates, box, gift, notes) or deleted. Its cigar and stick count are not edited there: the count follows the sticks and is fixed from the holding. The band photo (else the first cigar photo) is the cigar's thumbnail in humidor lists and on journal rows without a photo of their own.
3. **Add purchase** (a whole order) — store, order number, dates once; then per cigar: paste link → store fills in; pick or create cigar (or scan band); packaging, packs × sticks per pack, price; place sticks in humidor/shelf/compartment or mark some given away (to whom); "Add another cigar" for the next line; photos.
4. **Smoke / review** — pick from inventory (or "not from my humidor"); place + setting; conditions fill in; thirds; score; photos. Saving decrements the holding.
5. **Journal** — reviews list, filter by brand, score, place, date; favorites.
6. **Settings** — units, score scale, flavor tags, privacy switches, weather entity.

### 9a. Humidor card

`custom:vitola-humidor-card`, a small separate JS file the integration registers for every dashboard (`frontend.add_extra_js_url`) and lists in the card picker. Options: humidor, show shelves (default on), show humidity and temperature (default on). It shows the humidor's name, live humidity and temperature (red when out of range), stick count, and per shelf (and compartment) the cigars with their counts and thumbnails. Tapping a cigar opens the Vitola panel on its page. Read-only; it uses the panel's websocket commands, so any HA user can see it. The card editor has a humidor picker.

*Built 2026-12-16.* Beyond the above: an optional title (default: the humidor's name), a switch for the cigar pictures (default on), and with no humidor picked the card shows the only humidor when there is one. A "Vitola" link in the header opens the panel. Every card on a page shares one data load and one change subscription; the file is about 40 kB, apart from the panel's bundle, and loads only after Vitola is set up. Example:

```yaml
type: custom:vitola-humidor-card
humidor: <humidor id, picked in the editor>
show_shelves: true
show_climate: true
show_photos: true
```

### 9c. Stock count

Phone first and one-handed (§4b).
- **Start:** the "Count" button on a humidor card: "Whole humidor" or one shelf; "Resume count" when one is open, with when it was started; "Past counts" opens the history.
- **Count screen:** one spot at a time, "Upper · Left — 2 of 5" with a progress bar. Each row: thumbnail, name, size, the expected count, a big "Correct" tick and a − / + stepper for the real count. "All correct here" ticks every row not yet counted. "Add a found cigar" picks a cigar with stock elsewhere (or goes to Add purchase for this spot). Back and Next at the bottom, in thumb reach. "Leave" keeps the count for later; "Discard count" throws it away (asks first).
- **Changed since you started:** shown on resume and at review when stock in scope changed; lists the rows and old → new numbers; "Count these again".
- **Review:** every difference (cigar, spot, expected → counted) with its reasons and defaults; "Apply count" writes it all or nothing. A clean count says "Everything matches" and applies in one tap.
- **History:** per humidor, newest first: date, who, scope, rows checked, each difference and what was done. "Undo this count" on the most recent one.

Phone first (the companion app on iPhone and Android): every flow works one-handed at phone width; uploads use the phone camera directly.

---

## 10. Build phases

| Phase | Scope | Done when |
|---|---|---|
| 0 | Repo skeleton, config flow, storage + migrations, CI (hassfest + HACS action + pytest) green | A blank install loads and passes validation |
| 1 Organizer | Humidors, stores, cigars, purchases, holdings, move/smoke, entities, panel screens 1–3 | The maintainer's five boxes and current stock are in, counts match a hand count |
| 2 Journal | Places, reviews, thirds, flavor wheel, conditions (home sources), photo upload/serving | The maintainer logs three real smokes from the phone, photos included. *Built in 0.2.0. 2026-12-15: three reviews with phone photos logged (0.3.1, HEIC fix included); they are past smokes (Sep–Nov 2025), older than HA's history, so conditions stayed empty. Still to see: one smoke logged on the day, with conditions filled in.* |
| 3 Outside data | Compartments inside shelves (0.3.0), Open-Meteo, person-location prefill, band scan via AI Task | An away-from-home outdoor review fills its weather correctly |
| 4 Release | README, screenshots, brand images, first GitHub release, catalog PR (English only; translations later, §6) | `hacs/default` PR open. *Done 2026-12-15: 0.3.0 released, installed through the Marketplace on the maintainer's box, catalog PR [hacs/default#16511](https://github.com/hacs/default/pull/16511) open (review takes months).* |
| 5 Next features (decided 2026-12-16) | In this order: export/import (§8a; first, because it also protects people's data), fill from link (§8), humidor card (§9a), lookup provider (§8, only once a source is named). Band scan is set aside for now (decided 2026-12-16). Still open from Phase 3: Open-Meteo and person-location prefill. | Each ships as its own release. The maintainer moves a real collection in through a CSV and gets the same counts back out in an export; a store link fills a purchase line; the card shows on his dashboard |


---

## 11. Open questions

- **Q1** Minimum HA version: 2026.11 only, or support older (HACS) installs too?
- **Q2** Who can edit: every HA user, or admins only with others read-only? Reviews are per user either way.
- **Q3** Units default: US (inches, °F) with metric switch — or follow HA's unit system?
- **Q4** Score scale: 100-point (magazine style), 10-point, or 5 stars? *Built as:* scores stored 0–100; a setting picks the scale for entering and showing them (default 100), so averages stay simple and switching loses nothing. The maintainer to confirm the default.
- **Q5** Ship "fill from link" at all, given store terms vary? *Decided 2026-12-16: yes, try it, on the user's click only, public metadata only (§8).*
- **Q6** Export/import (CSV + photos zip) in v1, or later? Needed for migrating from Cigarino/My Humidor users. *Decided 2026-12-16: next, first of Phase 5 (§8a). My Humidor's backup format is mapped from a real backup; Cigarino still needs a sample.*
- **Q7** Trademark check on "Vitola" (USPTO) before the first public release. *Checked 2026-12-15 (web search, not legal advice): one pending US application, serial 99928254, "VITOLA SMOKE, SHARE, CONNECT" (VDV Entertainment, LLC, filed 2026-07-08), covering API software and online social networking in the field of cigars. Not registered; not yet examined. "Vitola" itself is a common cigar term. Decided: keep the name Vitola.*
- **Q8** GitHub owner for the public repo: personal account or an org? *Decided: the maintainer's personal account (the catalog PR must come from it).*
