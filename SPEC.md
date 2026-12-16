# Vitola — spec

**Vitola: cigar humidor & tasting journal for Home Assistant.**
Status: draft v0.3, 2026-12-15. Owner: viktr68. Phases 0–2 are built (0.2.1: 0.2.0 plus whole orders and give-aways at purchase time); 0.3.0 adds compartments inside shelves. This file is still the thing to mark up.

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

- **Marketplace type: Integration** (one repo, one install). The integration ships its own frontend and registers a **sidebar panel** ("Vitola"), the same pattern Alarmo uses. A dashboard **card** for "what's in this humidor" comes later in the same bundle if the panel alone isn't enough.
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
`brand`, `line`, `vitola_name` (the maker's name for it, e.g. "Exclusivo"), `shape` (parejo shapes: robusto, toro, corona, churchill, lancero, gordo… / figurados: belicoso, torpedo, perfecto…), `length` (stored in mm, shown in inches or mm), `ring_gauge` (64ths), `wrapper` (leaf + country, e.g. "Habano, Ecuador"), `binder`, `filler` (list), `country_of_origin`, `factory` (optional), `strength` (mild / mild-medium / medium / medium-full / full), `limited_edition` (bool + text), `msrp` (optional), `band_photo_id` (doubles as the logo), `photo_ids`, `notes`, `tags`.

### Purchase
One order line. A purchase of a box of 20 is one record with `quantity: 20`.
**Orders:** one order often holds several cigars. "Add purchase" takes a whole order: the store, order number, dates and currency are entered once, then one line per cigar. Each line is saved as a purchase, all written together (all or nothing) and sharing an `order_id`. There is no separate order record: everything about stock, reviews and the cigar page stays per purchase. (If per-order shipping or a per-order receipt is wanted later, an Order record can hold them.)
`cigar_id`, `store_id`, **`product_url`** (the direct link; store fills in from its domain), `order_number`, **`packaging`** (single / pack / box / sampler / gift), `pack_size` (sticks per pack/box), `box_code` / `box_date` (if box; matters for aging and for authenticating Cuban boxes), `quantity` (sticks), `price_total` + `currency` (price per stick computed), `ordered_on`, `received_on`, **`into_humidor_on`**, `receipt_photo_id`, `box_photo_ids`, `notes`, `order_id`.
**Given away**: `given_away` is a list of `{quantity, to, on}`, one entry per time sticks were given away, at purchase time (a line's sticks can go to "Given away" instead of a humidor, e.g. two packs bought and one handed to a brother) or later from a humidor. Its total is the managed `given_away_count`; the price still covers every stick bought.
Gifts: `packaging: gift`, `store_id` empty, `gifted_by` text.

### Holding (where sticks are)
`purchase_id`, `humidor_id`, `shelf`, `compartment`, `quantity`.
A compartment belongs to a shelf: `compartment` is set only with `shelf`, and only to one of that shelf's compartments. Sticks can sit on a shelf outside its compartments (`compartment` empty). A shelf or compartment holding sticks cannot be removed.
A purchase can be split across humidors. **Count in a humidor = sum of its holdings.** "Move" splits or merges holdings; "smoke" decrements one (and deletes it at 0). The sum of a purchase's holdings plus its smoked and given-away count always equals `quantity` — a check the integration enforces.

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

---

## 6. Home Assistant entities

Per humidor (one device per humidor):
- `sensor.<humidor>_sticks` — count; attributes: per-shelf counts, per-compartment counts (`{shelf: {compartment: n}}`), number of distinct cigars.
- `binary_sensor.<humidor>_humidity_alert` — `problem` device class, on when out of the target range for a configurable time (default 30 min, per humidor). Unavailable when no humidity entity is linked or it has no reading.
- `sensor.<humidor>_humidification_age` — days since Boveda/beads changed.

Collection (one device "Vitola"):
- `sensor.vitola_total_sticks`, `sensor.vitola_distinct_cigars`
- `sensor.vitola_last_review` — state = cigar name, attributes: score, date, place.
- `event.vitola_activity` — fires `purchase_added`, `stick_smoked`, `review_logged`, `low_stock`.
- Low-stock threshold per cigar (optional) → `low_stock` event + attribute list on the total sensor.

Entity names are translatable (`translations/en.json`). The first release is English only: the panel's text is written into the components with no translation layer, so a backend-only translation would give a half-translated UI. Translations (Swedish first) come later as one piece of work: a translation layer for the panel, then the language for backend and panel together.

---

## 7. Flavor wheel

A built-in tag set, grouped: **earth** (soil, leather, cedar, oak, hay, mushroom), **spice** (black pepper, red pepper, cinnamon, clove, nutmeg, baking spice), **sweet** (cocoa, chocolate, caramel, honey, molasses, vanilla, brown sugar), **nut** (almond, cashew, peanut, walnut), **fruit** (dried fruit, raisin, citrus, cherry, fig), **roast** (coffee, espresso, toast, char), **cream** (cream, butter), **floral/herbal** (floral, grass, tea, mint), **mineral** (salt, mineral). Users can add their own tags. Each tag carries an intensity 1–3 per third.

---

## 8. Band scan and lookup

- **Band scan (v3):** photograph the band → `ai_task.generate_data` with the photo attached and a fixed `structure` → pre-fills brand, line, vitola name, wrapper and country in the new-cigar form. The user confirms; nothing is saved from AI output unconfirmed. The band photo becomes the cigar's logo. Requires an AI Task entity; hidden when none exists.
- **Lookup provider (later, optional):** a pluggable interface (`async_search(query) -> list[CigarCandidate]`), **off by default**, for a source the user has rights to. No provider ships enabled. No scraping of retailer pages in the public build.
- **From a product link:** a manual "fill from link" button may read the page's public metadata (title, `og:image`) on the user's click. Open question Q5 whether this ships at all.

---

## 9. The panel (screens)

1. **Humidors** — one card per humidor: live humidity / temperature (red when out of range), stick count, shelves (and their compartments) with what's on them. Tap a cigar → cigar page.
2. **Cigar page** — photos, band, specs, holdings (where and how many), purchase history, aging ("resting 14 months"), all reviews with average score. Each purchase can be edited (store, order number, link, packaging, price, currency, dates, box, gift, notes) or deleted. Its cigar and stick count are not edited there: the count follows the sticks and is fixed from the holding. The band photo (else the first cigar photo) is the cigar's thumbnail in humidor lists and on journal rows without a photo of their own.
3. **Add purchase** (a whole order) — store, order number, dates once; then per cigar: paste link → store fills in; pick or create cigar (or scan band); packaging, packs × sticks per pack, price; place sticks in humidor/shelf/compartment or mark some given away (to whom); "Add another cigar" for the next line; photos.
4. **Smoke / review** — pick from inventory (or "not from my humidor"); place + setting; conditions fill in; thirds; score; photos. Saving decrements the holding.
5. **Journal** — reviews list, filter by brand, score, place, date; favorites.
6. **Settings** — units, score scale, flavor tags, privacy switches, weather entity.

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


---

## 11. Open questions

- **Q1** Minimum HA version: 2026.11 only, or support older (HACS) installs too?
- **Q2** Who can edit: every HA user, or admins only with others read-only? Reviews are per user either way.
- **Q3** Units default: US (inches, °F) with metric switch — or follow HA's unit system?
- **Q4** Score scale: 100-point (magazine style), 10-point, or 5 stars? *Built as:* scores stored 0–100; a setting picks the scale for entering and showing them (default 100), so averages stay simple and switching loses nothing. The maintainer to confirm the default.
- **Q5** Ship "fill from link" at all, given store terms vary?
- **Q6** Export/import (CSV + photos zip) in v1, or later? Needed for migrating from Cigarino/My Humidor users.
- **Q7** Trademark check on "Vitola" (USPTO) before the first public release. *Checked 2026-12-15 (web search, not legal advice): one pending US application, serial 99928254, "VITOLA SMOKE, SHARE, CONNECT" (VDV Entertainment, LLC, filed 2026-07-08), covering API software and online social networking in the field of cigars. Not registered; not yet examined. "Vitola" itself is a common cigar term. Decided: keep the name Vitola.*
- **Q8** GitHub owner for the public repo: personal account or an org? *Decided: the maintainer's personal account (the catalog PR must come from it).*
