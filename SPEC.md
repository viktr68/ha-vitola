# Vitola — spec

**Vitola: cigar humidor & tasting journal for Home Assistant.**
Status: v0.7, 2027-01-01. Owner: viktr68. Everything decided so far is built: Phases 0–7 through batch C, released through **0.25.0** (cigars drawn with real-looking leaf and a shelf side by side §9l, the guest page's first step: the menu and a picker on a TV, a tablet and guests' phones §13.6, two new kinds of drink §13.7, numbers, dates and times by the user's profile §6c, pausing alerts §13.2, Recovery §13.1: how fast the humidity is back after the door closes, pairing kinds and the pairing guide §13.3, cigar lengths in mm or inches Q3, folding, searching and boxes on the dashboard cards §9a, search and foldable shelves §9, a box kept in its box §4, faster with thousands of cigars, a switch for each part of a dashboard card §9a, less repeated text, eight languages, one file per language §6c, published ratings with their history and score badges §9m, three more cards and links on every card §9a, larger photos). English (US and UK), Swedish, Spanish, German, French, Dutch and Italian, storage schema 1.5 (1.4 in 0.23.0). Not built: the two "maybe" features (§12.18 budget, §12.19 milestones), the lookup provider (§8, waits for a named source) and a Cigarino preset (§8a, waits for a real export file). Still short proposals: §13.4 the Habanos box date, §13.5 Mushroom and Bubble Card recipes. Designed and not built: the guest page's later steps (§13.6) and pairing with what can be made in Swizzle (§13.7; its two new kinds of drink, sour and alcohol-free cocktail, are in 0.24.0). Next is a stretch of real use before 1.0; what is still to be seen in real use is listed under §10. No questions are open (§11, all settled 2026-12-17). This file is still the thing to mark up.

---

## 1. What it is

One Home Assistant integration that does two jobs:

1. **Organizer** — what cigars you own, where each one is (humidor, shelf, compartment), how many, where and when you bought them, and how long they have rested.
2. **Journal** — reviews of each smoke: when, where, indoor or outdoor, the conditions, flavors by third, scores, and photos.

What makes it different from the phone apps already out there (Humidor Companion, Cigarino, ACJ, My Humidor…): **it lives where the humidor sensors already are.** Humidity alerts, the climate a cigar rested in, and the room or weather conditions during a smoke come from Home Assistant itself instead of being typed.

### Non-goals (v1)
- Not a public cigar database. No scraping of retailers or review sites.
- No social features, sharing, or cloud sync. Data stays on the HA box. (A printout or a picture the user makes on their own device and hands over themselves is not this: §8b. Nor is the guest page, §13.6, allowed 2026-12-30: a menu the user's own Home Assistant shows to people who have its link, while a user keeps it running. Still no accounts, feeds, uploads or cloud.)
- No purchasing, price tracking, or store integrations.
- No humidor *control* (humidifiers, fans). Vitola reads sensors; automations stay the user's.

---

## 2. Distribution

- **Marketplace type: Integration** (one repo, one install). The integration ships its own frontend and registers a **sidebar panel** ("Vitola"), the same pattern Alarmo uses. Dashboard **cards** (what's in a humidor, the last review, tonight's pick, smoke one) ship in the same integration (§9a).
- Domain: `vitola`. Repo: `ha-vitola` (public GitHub, personal account; the catalog PR must come from a personal account).
- Catalog requirements, built in from the first commit:
  - `hacs.json` (`name`, `homeassistant` minimum version) and `README.md` in the root; GitHub description, topics, issues on.
  - `custom_components/vitola/manifest.json` with `domain`, `name`, `version`, `documentation`, `issue_tracker`, `codeowners`, `config_flow: true`, `single_config_entry: true`, `iot_class: "calculated"` (state is derived from local data and other entities; nothing is polled), `dependencies` (`frontend`, `http`, `panel_custom`, `websocket_api`). `recorder` is in `after_dependencies` only, not `dependencies`: as a hard dependency, an install without the recorder could not load Vitola at all. Without it, conditions fill only for a smoke happening now (live states). `ai_task` is **not** listed, not even in `after_dependencies`: if it fails to load, HA then refuses to load Vitola too. Band scan checks at runtime whether AI Task is loaded. `tag` is not listed either (§9f): Vitola only listens for its event.
  - `custom_components/vitola/brand/icon.png` (and `logo.png`, `@2x` variants) — local brand images, supported since HA 2026.3.
  - GitHub **releases**, tag == manifest `version`.
  - CI: `.github/workflows/validate.yaml` running `hacs/action@main` (category `integration`) and `home-assistant/actions/hassfest@master`, both passing with no `ignore`. Plus `pytest` with `pytest-homeassistant-custom-component`.
  - Then a PR adding `<owner>/ha-vitola` to the `integration` list in `hacs/default`. Review can take months; until then it installs as a custom repository via a My link.
- Minimum HA version: **2026.11** (Marketplace; decided, Q1).

---

## 3. Architecture

| Layer | What | Notes |
|---|---|---|
| Storage | `helpers.storage.Store` JSON at `.storage/vitola.data`, schema-versioned with migrations | One file; hundreds of cigars and reviews is small. Revisit SQLite only if it measures slow. |
| Photos | Files under `/config/vitola/photos/<uuid>.<ext>` + generated thumbnails | **Never under `www/`** — `/local` is served without auth. Included in HA backups automatically. |
| Photo serving | `HomeAssistantView` with `requires_auth = True`; the panel asks for a **signed path** (`auth/sign_path`) so `<img src>` works without a bearer header | One exception, allowed 2026-12-30: the guest page (§13.6) serves the thumbnails of the cigars on its menu through its own view, only while its link lives. Never under `www/`. |
| Photo upload | `HomeAssistantView` POST, multipart, auth required; resized (2048 px long edge + 480 px thumbnail) and re-encoded as JPEG with **no EXIF at all** (GPS gone); the capture time is read first and kept on the record | Limit is HA's 16 MB request size. HEIC/HEIF (iPhone photos) is read on the server (`pillow-heif`), so it works from any browser; AVIF and files over 15 MB are converted to JPEG in the browser first when it can decode them, and otherwise sent as they are. Uploads not attached to a record within a day are deleted at startup. |
| API for the panel | Websocket commands `vitola/*` (list, get, create, update, delete per record type) | Admin not required: any HA user can use Vitola. An admin can make chosen users read-only for what the household shares (§3a). |
| Actions (services) | `vitola.add_purchase`, `vitola.move`, `vitola.smoke`, `vitola.log_review`, `vitola.add_to_wishlist`, `vitola.remove_from_wishlist`, `vitola.suggest_smoke` (§9e), `vitola.scan_band`, `vitola.start_smoke`, `vitola.finish_smoke`, `vitola.cancel_smoke` (§9d), `vitola.pause_alerts`, `vitola.resume_alerts` (§13.2), `vitola.suggest_pairing` (§13.3) — return response data | So automations, scripts and voice can drive it. |
| Assist intents | `VitolaCountSticks`, `VitolaWhereIs`, `VitolaHumidorStatus`, `VitolaLastSmoke`, `VitolaLowStock`, `VitolaSmoke` (`intent.py`), offered to LLM agents as `vitola__*` tools (`llm.py`) | See §6b. No AI calls from Vitola. |
| Entities | See §6 | |
| Frontend | TypeScript + Lit, built to **one JS file** served from the integration folder and registered with `panel_custom` | Uses HA's own `ha-*` components where they're public enough; follows the user's theme. |

---

## 3a. Who can edit (decided 2026-12-16, Q2)

A household humidor is shared, but not everyone in the house should be able to change it: a teenager, a guest account, the person who only smokes. Every HA user could edit everything up to 0.10.0; reviews were already per user.

**The setting.** `read_only_users` (HA user ids), a household setting like the rest of Settings. Default: empty, so nothing changes for an existing install (a new setting with a default, filled on load; no storage step). Only a **Home Assistant admin** can change it (anyone else gets `admins_only`). An admin is **never read-only**: the check asks HA at call time whether the user is an admin, and an admin's id in the list is ignored. Why not: an admin can change this setting, Vitola's config entry and HA itself, so a read-only admin would be a speed bump, not a rule. Settings shows the list of HA users (people who log in, not system users), each with a **Read-only** switch; admins are listed with "Admin · can always edit" and no switch. Users who aren't admins don't see the card.

**Read-only means.** A read-only user sees everything (every screen, stats, the picker, climate, exports, the print list, share images, cards) and may not change what the household shares: humidors, cigars, purchases and stock (moves, give-aways, adjusting a count, stock counts), places, stores, the wishlist, settings, labels and tag links, gatherings and guest names, imports, undo import and restore. What stays theirs:
- **Their own smokes.** Log a smoke (a review whose `smoked_by` is them), edit or delete their own reviews (not anyone else's, and they can't hand a review to another user), start, change, finish and cancel their own live smoke (or one started without a user, which the panel shows to everyone), and attach photos to those.
- **The stick they smoke leaves stock**, as for anyone: from a review with a stick, a live smoke, "Smoked" (one stick) on a holding, `vitola.smoke`, and Assist's "smoke one". That is a change to stock, and it is allowed on purpose: smoking is the point of a humidor, and stock that didn't go down when a stick was smoked would be wrong for everyone. Cancelling their own live smoke puts the stick back. Anything else that changes stock (more than one stick, give-aways, moves) is refused.
- **A cigar not in Vitola yet** can be added as part of logging that smoke (the review form's or live smoke's "new cigar"), since a cigar smoked at a lounge has to exist to be reviewed; never on its own from the cigar form.
- **Joining a gathering** with their own smoke (a review with `gathering_id`, which adds them to its people). Starting a gathering, or editing one, is shared: it gives sticks away to guests and keeps guests' names.

**Where it is enforced: one place, on the server** (`access.py`). The panel only hides what would fail.
- Every websocket command declares its access with one decorator under `@callback` / `@websocket_api.async_response`: `@access.shared` (refused for a read-only user before the handler runs), `@access.own` (the handler checks the record is the caller's with `access.check_own_review`, `check_own_session` or `check_own_photo`; nothing else of the household's may change) or `@access.reads` (writes nothing). Every action function gets the same mark; an action with no mark is treated as `shared` (refused), so forgetting it fails closed. HTTP views: photo upload is open (a read-only user's smoke photos; an upload attaches to nothing until a record lists it, and unattached ones go after a day), the import upload is `shared`, export reads.
- **Who is asking.** A websocket command: the connection's user. An action: `call.context.user_id`; an action with no user (automations, scripts and blueprints run by HA, a voice satellite) is allowed, as today: whoever can write an automation is already an admin. Assist: the conversation's user, by the same rule (its only writing intent, "smoke one", is allowed anyway).
- **A new command opts in** by adding its decorator line (or the mark on its action function). A test lists every registered `vitola/*` command and fails when one has no mark, then calls every `shared` command and action as a read-only user and expects the refusal with nothing changed; the `own` ones have their own tests. A branch that adds a write command without the mark fails CI.
- Errors are `VitolaError("unauthorized", key)`: `read_only` (an admin made you read-only; your own smokes still work), `not_your_review`, `not_your_smoke`, `admins_only`, translated like every error (§6c).

**Panel.** `vitola/data` says `access: {read_only, admin}` for the viewer. A read-only user sees one quiet line under the tabs ("You can look around and log your own smokes. An admin has made you read-only for the rest.") and no button that would fail: no Add purchase, Add humidor, Edit, Move, Give away, Count, Sort or Reorder, wishlist buttons, Import, Restore or settings controls (Settings shows the line, Export and Print list), no "Smoking with others" except joining one, and Edit and Delete only on their own reviews. A form opened from a link they can't use says so instead of showing fields that would fail. HA's own users and groups are not changed: this is Vitola's rule inside Vitola.

---

## 4. Data model

IDs are UUIDs. Every record has `created_at`, `updated_at`, `created_by` (HA user id). Dates are ISO-8601; times are stored in UTC and shown in the time zone of the user's profile (this device's, or the home's; §6c). What the server counts by day or year uses the HA time zone.

### Humidor
`name`, `type` (cabinet / desktop / tupperdor / coolerdor / walk-in / other), `capacity` (sticks, optional), `shelves` (ordered list of names: "Upper", "Lower", "Drawer 2"…), `compartments` (per shelf, an ordered list of names: `{"Upper": ["Left", "Right"]}`; a shelf with none is one open space), `humidity_entity`, `temperature_entity` (both optional), `door_entity` (optional: a door or contact `binary_sensor`, device class `door`, `opening` or `window`) + `door_open_minutes` ("left open after", default 5), `target_humidity_min/max` (default 65–72 %), `humidification` (Boveda 62/65/69/72, beads, active, none) + `humidification_changed_on`, `photo_ids`, `notes`, `archived`.
Calibration (§5b): `humidity_offset` and `temperature_offset` (default 0, in the sensor's own unit), `calibrations` (a list of `{on, kind, reference, reading, offset}`, oldest first) and `calibration_reminder_months` (optional, off by default). The offsets and the list are set only by calibrating (§5b), never by a plain edit of the humidor, so a form opened before a calibration can't undo it.

Paused alerts (§13.2): `pauses` (a list of `{from, until, reason, ended}`, oldest first, the latest 50). Set only by pausing and resuming, in the same way.
Running low (§5c): `humidification_low` and `humidification_low_told`, set only by Vitola's daily check of the readings.

### Place
Where a cigar was smoked. Reusable, picked from a list.
`name` ("Cigar Lounge", "Veranda", "Club X", "Golf course"), `setting` (indoor / outdoor / covered-outdoor), `is_home` (bool), `latitude/longitude` (optional), `temperature_entity` / `humidity_entity` (optional, for indoor places at home), `pm25_entity` / `voc_entity` / `co2_entity` (optional air-quality sensors, mainly for indoor places at home, §5), `notes`.
A default home-indoor and home-outdoor place are created at setup.

### Store
`name`, `kind` (online / brick-and-mortar / duty-free / private), `website` (domain), `location` (text), `notes`. Auto-created from a purchase link's domain.

### Cigar (the kind, not a stick)
`brand`, `line`, `vitola_name` (the maker's name for it, e.g. "Exclusivo"), `shape` (parejos: cigarillo, petit corona, rothschild, robusto, corona, corona gorda, toro, lonsdale, panatela, lancero, churchill, double corona, gordo / figurados: belicoso, torpedo, pyramid, perfecto, salomon, figurado, culebra / cheroot / other; a factory name such as Laguito No. 1 or Julieta No. 2 is a `vitola_name`, and imports read it as its shape), `box_pressed` (bool; any shape can be pressed), `cap` (optional: triple cap / pigtail / flag / sweet tip; unset is a plain cap), `length` (stored in mm, shown and typed in inches or mm: the length unit setting, Q3), `ring_gauge` (64ths), `wrapper` (leaf + country, e.g. "Habano, Ecuador"), `binder`, `filler` (list), `country_of_origin`, `factory` (optional), `strength` (mild / mild-medium / medium / medium-full / full), `limited_edition` (bool + text), `msrp` (optional), `published_ratings` (a magazine's scores over time, optional, §9m; the latest is copied into `published_rating`, `published_rating_source` and `published_rating_year`), `band_photo_id` (doubles as the logo), `photo_ids`, `notes`, `tags`.

**On the guest page** (§13.6): `off_menu` (default false), "Not on the guest menu".

### Purchase
One order line. A purchase of a box of 20 is one record with `quantity: 20`.
**Orders:** one order often holds several cigars. "Add purchase" takes a whole order: the store, order number, dates and currency are entered once, then one line per cigar. Each line is saved as a purchase, all written together (all or nothing) and sharing an `order_id`. There is no separate order record: everything about stock, reviews and the cigar page stays per purchase. (If per-order shipping or a per-order receipt is wanted later, an Order record can hold them.)
`cigar_id`, `store_id`, **`product_url`** (the direct link; store fills in from its domain), `order_number`, **`packaging`** (single / pack / box / sampler / gift), `pack_size` (sticks per pack/box), `box_code` / `box_date` (if box; matters for aging and for authenticating Cuban boxes), `quantity` (sticks), `price_total` + `currency` (price per stick computed), `ordered_on`, `received_on`, **`into_humidor_on`**, `receipt_photo_id`, `box_photo_ids`, `notes`, `order_id`.
**Given away**: `given_away` is a list of `{quantity, to, on}` (plus `gathering_id` and `guest_id` for a guest's stick at a gathering, §4c), one entry per time sticks were given away, at purchase time (a line's sticks can go to "Given away" instead of a humidor, e.g. two packs bought and one handed to a brother) or later from a humidor. Its total is the managed `given_away_count`; the price still covers every stick bought.
**Written off** (§4b): `written_off` is a list of `{quantity, reason, on, count_id}` (reason `lost` / `damaged` / `unknown`), for sticks that are gone without being smoked or given away. Its total is the managed `written_off_count`. Only a stock count writes it.
Gifts: `packaging: gift`, `store_id` empty, `gifted_by` text.

### Holding (where sticks are)
`purchase_id`, `humidor_id`, `shelf`, `compartment`, `quantity`, `boxed`.
A compartment belongs to a shelf: `compartment` is set only with `shelf`, and only to one of that shelf's compartments. Sticks can sit on a shelf outside its compartments (`compartment` empty). A shelf or compartment holding sticks cannot be removed.
A purchase can be split across humidors. **Count in a humidor = sum of its holdings.** "Move" splits or merges holdings; "smoke" decrements one (and deletes it at 0). The sum of a purchase's holdings plus its smoked, given-away and written-off counts always equals `quantity` — a check the integration enforces.
**In its box** (`boxed`, decided 2026-12-28): the sticks there are still in the box they came in. Always optional, off unless the user ticks "Keep in its box" when adding the purchase or taps "Put in its box" on the cigar page, and only for a purchase with `packaging: box`; changing the packaging to something else clears it. One box is one purchase: a box filled with different cigars is a compartment.
- **Shown** as a line of its own on the shelf, in the compartment, or straight in a humidor without shelves (Humidors screen and humidor card), never added together with loose sticks of the same cigar: "Box · 14 of 20", or "2 boxes · 36 of 40" when the purchase was several. The size is `pack_size`, else the sticks bought.
- **Moving** all of it moves the box; sticks taken out of it arrive loose unless the user ticks the box. Smoking, giving away and counting work as for any holding, and a cancelled live smoke goes back in the box.
- **In one spot a purchase's sticks are all in the box or all loose** (a spot is one holding per purchase, which the stock count and its undo build on). A few sticks lying beside their own box on the same shelf are counted in the box; moved to another shelf or compartment they are loose. When sticks move to a spot where their box is, they go in it.
- **Smoke from**: with equal rest, loose sticks before opening a box (`vitola.smoke`, Assist, the picker). A stock count's row still adds up all of a cigar in one spot, boxed or not (§4b); a box moved whole in a count stays a box.
- `in_box` on `vitola.add_purchase` and `vitola.move`, and in the stock CSV (written, not read back). No storage migration: an older holding has no `boxed` and is loose.

### Review
`cigar_id` (required), `purchase_id` + `humidor_id` (optional — a cigar bought at a lounge or handed to you never was in inventory; a holding given when logging takes the stick out of stock and fills both), `smoked_by` (HA user), **`started_at`**, `duration_min`, **`place_id`**, **`setting`** (copied from the place, editable), `occasion`, `pairing_drink` + `pairing_notes`, `cut` (straight / V / punch / none), `light` (torch / soft flame / cedar / matches).
- **Construction:** draw (1–5, tight→loose), burn (even / some correction / canoe / tunnel), ash (color, firmness, how long it held), wrapper condition.
- **By third:** for each of `first`, `second`, `final`: flavor tags (from the wheel, §7), strength, body, free notes.
- **Overall:** aroma, retrohale notes, finish, `score` (stored 0–100, entered and shown on the scale picked in settings, Q4), `would_buy_again` (yes / no / maybe), `favorite`, summary.
- **Conditions** (auto-filled, editable, stored with `source`): see §5.
- `photo_ids` (smoking photos), `tags`.
- `live` (only on a review made from a live session, §9d): `{second_at, final_at, auto_closed}` — when the second and final thirds were marked, and whether Vitola closed the session itself.
- `gathering_id` (optional): the gathering (§4c) this smoke was part of.
- `pairing_drink` is the drink as typed; what kind it is comes from the drink of that name (below).

### Drink (§13.3)
The household's drinks (`drinks`), one record per name: `name`, `kind` (one of the pairing kinds in §13.3, or empty: not sorted). Names are compared ignoring case, accents and punctuation. Made with the first smoke that has the drink.

### Smoke session (live, §9d)
A smoke still burning, one per HA user at a time. Kept in the store (collection `sessions`), not in the browser, so it survives closing the app, a restart and a second device.
`smoked_by`, `cigar_id`, `from_stock` + `purchase_id`, `humidor_id`, `shelf`, `compartment` (where the stick came from, so a cancel can put it back), `place_id`, `setting`, `started_at`, `thirds_at` (`{second, final}`, the times they were marked), `thirds` (as on a review), `photo_ids`, `pairing_drink` (§13.3). Finishing turns it into a review and deletes it. Schema 1.4 adds the collection and the review's `live` field.

### Wishlist entry
A cigar someone wants to try or buy again (§9e). It points at a Cigar record (the kind, which can exist with no stock at all) and adds:
`cigar_id` (required), `note` (why, who recommended it), `priority` (low / normal / high; default normal), `product_url` (optional), `quantity` (optional target number of sticks). `added_at` / `added_by` are the record's `created_at` / `created_by` (HA user). Managed: `bought_on` (date) and `purchase_id`, set when a purchase ticks it off.
- **One shared list for the household**, each entry showing who added it. Stock, purchases and humidors are already shared by everyone in the house, and the wishlist is what the house buys next; a per-user list would split the one shopping list in two. Reviews stay per user, so "your average" on the list is the viewer's own.
- At most one **active** entry (no `bought_on`) per cigar. Adding a cigar that is already on the list changes the existing entry instead.
- **Bought:** when a purchase of a cigar with an active entry is saved, by any route (the panel, `vitola.add_purchase`), the entry gets `bought_on` (the purchase's ordered or received date, else today) and `purchase_id`, and leaves the active list. It is kept, so it isn't lost: the user can put it back on the list or delete it. Buying fewer sticks than the target quantity still ticks it off. An import (§8a) never ticks entries off.
- **Deleting a cigar** with an active entry is refused ("take it off the wishlist first"), like a cigar with purchases or reviews. Bought entries go with the cigar. An import cannot be undone while a cigar it made is on the wishlist.
- No prices, stores or availability are tracked (non-goals, §1); the link is only kept to open it and to fill Add purchase.

### Photo
`id`, `file`, `thumb`, `taken_at` (EXIF or upload time), `caption`, `kind` (cigar / band / box / receipt / smoke / humidor / place), attached to exactly one parent record.

### 4a. Aging goals and "ready to smoke" (decided 2026-12-16)
The most common feature in other humidor apps (My Humidor, Cigar Humidor: Aging Log, CigarTrakr) that Vitola lacked: a rest goal per purchase and a state that says when it is reached.
- **Fields.** Purchase: `aging_goal` (whole number ≥ 1, optional) + `aging_goal_unit` (`days` / `weeks` / `months`, default `months`). Cigar: the same two fields as a default that new purchases of it get. Settings: `default_aging_goal` + `default_aging_goal_unit` (default `weeks`), for "rest after shipping"; unset by default. Managed on the purchase: `ready_notified` (bool), so the event fires once.
- **Which goal a new purchase gets.** An explicit goal (or an explicit "none") wins; else the cigar's default; else the settings default; else none. The panel fills the line's goal from the same chain when a cigar is picked, so the user sees and can change it. Imports take only what the file says.
- **Counted from** `into_humidor_on`, else `received_on`, else `ordered_on`, else the day the purchase was saved. Months are calendar months (Jan 31 + 1 month = Feb 28). When `box_date` is set, the age since the box date is shown too, but the goal runs from when the sticks went into the humidor.
- **State,** only for a purchase with a goal and sticks left: **fresh** (rested less than 14 days, or less than the goal when the goal is shorter), **resting** (until the ready date), **ready** (from the ready date on). Shown with "ready on <date>" and the time left. A purchase with no goal has no state and shows how long it has rested, as before.
- **Panel:** the goal is set per line in Add purchase (filled as above) and in the purchase editor; the cigar form has the default; Settings has the global default. The cigar page and humidor lists show the state as a small badge; the Humidors screen has a "Ready to smoke" filter.
- **Actions and data in/out:** `vitola.add_purchase` takes `aging_goal` + `aging_goal_unit` (left out: the chain above). The JSON export carries the fields as stored; the stock CSV adds `aging_goal`, `aging_goal_unit`, `ready_on` and `aging_state`. My Humidor's `agingGoalMonths` imports (§8a). The generic CSV import (§8a) reads a goal and its unit from optional columns.
- **Smoke by: the end of the window (decided 2026-12-16).** From CellarTracker's ready-to-drink report: a rest goal says when a box is ready, and nothing said when it should be gone. Now a purchase can have an end too.
  - **Fields.** Purchase: `smoke_by` (a date, optional) **or** `smoke_window` (whole number ≥ 1, optional) + `smoke_window_unit` (`days` / `weeks` / `months` / `years`, default `years`): "smoke within 2 years of ready". Never both: saving both is refused, and a change that sets one clears the other. Cigar: `smoke_window` + `smoke_window_unit` as the default new purchases of it get (a fixed date makes no sense as a default). Settings: `default_smoke_window` + `default_smoke_window_unit` (default `years`); unset by default. Managed on the purchase: `closing_notified` (bool), so its event fires once. No storage version bump: the fields are filled in on load like every added field.
  - **Which window a new purchase gets:** the same chain as the goal. An explicit `smoke_by` or `smoke_window` (or an explicit none) wins; else the cigar's window; else the settings window; else none. The panel fills each line from the chain when a cigar is picked. Imports take only what the file says.
  - **The smoke-by date** is `smoke_by` when set; else the window counted from the ready date, or from when resting started (§4a's "counted from") when the purchase has no goal. Months and years are calendar months, clamped to the month's end.
  - **States** (only with sticks left): **past its window** (`past`) from the day after the smoke-by date; **window closing** (`closing`) from 30 days before it, or in the last third of the window when the window is shorter than 90 days (so a three-week window isn't "closing" from the first day); before that the states of §4a as they were. A purchase with a window but no goal has no state until its window is closing, as before. Past and closing win over the §4a states (a smoke-by date set before the ready date is the user's word). They count as smokable: the Humidors "Ready to smoke" filter and the picker's `ready_only` keep them; `sensor.vitola_ready_to_smoke` and `ready_to_smoke` still go by the ready date alone. Decided to have "window closing": a state that only appears once it is too late is a reminder that comes too late.
  - **Where it shows:** wherever the state badge shows today (cigar page, humidor lists, purchase editor, the picker and the pick card). The line after a purchase's badge adds "smoke by <date>" (or "window ended <date>"). Add purchase shows the smoke-by date next to the ready date. A cigar's line on the humidor lists shows its most pressing state: past, closing, ready, resting, fresh.
  - **Event:** `window_closing` on `event.vitola_activity` (purchase, cigar, sticks left, smoke-by date, humidors), once, when a purchase with sticks left becomes closing (or past, when it skipped closing between two checks). Checked with `ready_to_smoke` at startup and just after midnight. Setting, changing, importing or restoring a window that is already closing marks it as told without firing; moving it later arms it again. Decided worth it: it is the one moment the user can still act on, and an automation (or the user's own blueprint) can tell them. No new blueprint: the *ready to smoke* one is unchanged.
  - **Calendar:** "<cigar>: smoke by" on each purchase's smoke-by date, for purchases with a window and sticks left, past dates too (§6a). Location: the humidors.
  - **Actions and data in/out:** `vitola.add_purchase` takes `smoke_by` or `smoke_window` + `smoke_window_unit` (left out: the chain above). The purchase editor and Add purchase enter it as a number and a unit, or "on a date" with a date; the cigar form and Settings as a number and a unit. The JSON export carries the fields as stored; the stock CSV adds `smoke_by` (the smoke-by date, whichever way it was entered), `smoke_window` and `smoke_window_unit`. The CSV import (§8a) reads all three back: a row with a window gets the window (the date beside it is only what the window works out to), a row with only a date gets the date; a window with no unit is in years. A purchase imported already in its closing stretch fires no event for it.
- **Pace (decided 2026-12-16).** How long a cigar's stock lasts at the household's pace: "about 14 months at your pace", on the cigar page next to the stock.
  - **From** the household's smokes of that cigar **from stock** (reviews with a purchase, any user) in the last 12 months. Smokes from elsewhere (a lounge, a gift smoked on the spot) never touched the stock, so they don't say how fast it goes. Sticks taken out with `vitola.smoke` or by voice and never reviewed have no date, so they don't count either.
  - **Rate** = smokes ÷ the span they are counted over: 12 months, or less when the cigar's first purchase started resting less than 12 months ago (at least 30 days), so a box bought in October and half gone isn't read as a year's pace. Time left = sticks in stock ÷ rate, shown roughly (days, weeks, months, years as elsewhere).
  - **No smokes from stock in that span: no pace.** The page says "not smoked in the last 12 months, so no pace yet", never a division by zero. No sticks left: no pace line.
  - Computed in the panel from data it already has (`pace.ts`) and on the server (`pace.py`) for Stats; both pure, both tested.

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

### 4c. Gathering (smoking with others)

Cigars are often smoked in company. Each person smokes their own stick: sometimes everyone has the same cigar (a box opened to compare), often not. Some people are HA users in the household who write their own review; others are guests with no account, whose stick often came out of the host's humidor. A **gathering** ties one such occasion together. (Not to be confused with the live *smoke session*, which is one user's running timer for one stick; see the note at the end.)

**Gathering** (`gatherings`): `started_at`, `place_id`, `setting`, `title` (optional: "Friday on the veranda"), `notes`, `photo_ids`, `conditions` (§5, filled once for the place and time, same sources as a review; the humidor's 7-day humidity stays per review, since it is per stick), and `people`: one line per person present.
- **HA user line** `{id, user_id}`: their stick is an ordinary review by that user with `gathering_id` set. A review linked to a gathering takes `started_at`, `place_id`, `setting` and `conditions` from it unless it gives its own; each stays editable per review. When the gathering's place, setting, time or conditions change, linked reviews that still hold the old value follow; ones edited on their own keep theirs. Each user writes their own scores and notes. Any HA user can already edit any review; that rule is kept, except that a read-only user (§3a) changes only their own.
- **Guest line** `{id, guest_id, cigar_id, purchase_id, cigar_text, score, note}`:
  - *A stick from the host's stock* is a **give-away**: one stick leaves the holding, `given_away_count` goes up by one and the purchase's `given_away` list gets `{quantity: 1, to: <guest name>, on: <date of the gathering>, gathering_id, guest_id}`. The line keeps `cigar_id` and `purchase_id`. **Why a give-away, not "smoked":** the stick left the household's stock to someone else, which is exactly what the given-away list records; `smoked_count`, the journal, stats and "last smoked" stay about the household's own smokes; and the stock rule (holdings + smoked + given away = `quantity`) needs no new term.
  - *A guest who brought their own*: just `cigar_text` (free text, optional), or a `cigar_id` when it is a cigar already in Vitola; stock is not touched.
  - The host may jot the guest's verdict: `score` (0–100, shown on the user's scale) and a one-line `note`. It is not a review: it does not count as the host's, is not in any average, and shows apart as "Guests' verdicts".
- **Guests** (`guests`): remembered names only, `{name}`. No accounts, no contact details, nothing sent anywhere. Picked again next time. In Settings → Guests a name can be **renamed** (gathering lines and give-aways show the new name), **merged** into another (every reference moves; the old name goes), or **removed**: the name is forgotten everywhere, and the sticks stay recorded as an unnamed "Guest" so stock still adds up.

**Starting one:**
- *Log a smoke → "Smoking with others"* turns the form into the shared version: the logger's own stick and review as usual, then one line per other person (who; which cigar and from where: a stick from my humidors, a cigar not from them, "brought their own", or for an HA user "they'll add it themselves"). Place, time, setting and conditions are entered once. Saving writes the gathering, the logger's review, any reviews started for other users (their stick out of stock, scores left for them), the guests' give-aways and new guest names, all or nothing.
- *From an existing review:* "Smoking with others" on a review makes a gathering from its place, time and conditions, links the review, and opens it to add people.
- *Join:* another HA user, on their own phone, sees open gatherings from the last 24 hours that they have not added a smoke to at the top of the Journal, and "Add my smoke" opens Log a smoke with place, time and conditions already filled from the gathering. Saving adds them to the people if they were not listed.

**Deleting:** a review in a gathering is deleted as before (the gathering stays). Deleting a gathering keeps every review and give-away; they lose the link and keep their own copy of place, time and conditions; the gathering's photos go. Removing a person from a gathering unlinks their reviews (or, for a guest, keeps the give-away as given away, unlinked). A place used by a gathering cannot be deleted (like one used by a review); a cigar named on a guest line cannot be deleted. Deleting a purchase drops the `purchase_id` on any guest line that pointed at it.

**Privacy:** guests are other people's names in the user's own data. They stay on the box: never in entity states or attributes (which the recorder keeps), never in events, logs or any outside request. They are in the user's own export files (the JSON backup, so a restore brings them back, and the journal CSV's `with` column), which the user downloads on purpose.

**Storage:** schema 1.3 → 1.4 adds the `gatherings` and `guests` collections and `gathering_id` on reviews (empty for older ones). The other 0.8.0 features share the same 1.3 → 1.4 step.

**Meeting the live smoke session** (§9d): a live session belongs to one user and one stick; it carries an optional `gathering_id`, and on finish becomes a review with that `gathering_id`. "Add my smoke" on a gathering can then also offer "Start a live smoke".

#### Blind tasting (decided 2026-12-16)

The classic cigar-club evening: the cigars are hidden, everyone scores what is in front of them, and the host reveals what each one was. A gathering can be **blind**.

**Starting one.** Journal → "Blind tasting" opens its own form: place, time, setting and title as for any gathering, then the **numbers** (#1, #2…), each a cigar: a stick from my humidors (one stick per person on that number leaves that holding) or a cigar not from them (bought for the evening; stock untouched). Then the **people**: me (the host) and each other person, a household member or a guest, each with the number they get. Several people may get the same number. One number per person per gathering (a second cigar is a second tasting). A person may be listed with no number (there, not tasting). Saving writes everything at once, all or nothing.

**The host knows.** Whoever starts it is the host (`created_by`); they picked the sticks, so they see which cigar each number is, and the panel tells them that only they see it. The host can taste too; their review is stored the same way and marked `knew` (it shows "you knew", and does not count as a blind score in Stats). A blind tasting where nobody knows needs a host who doesn't taste.

**Stored.** The gathering gets `blind`: `{numbers: [{number, cigar_id, purchase_id, humidor_id}], given: [{line_id, purchase_id, ref}], revealed_at, revealed_by}` (`null` on an ordinary gathering). Each person line gets `number` (or null). A household member with a number gets a **blind review** made for them at the start: `blind: {number, knew}` and `gathering_id` set, **`cigar_id`, `purchase_id` and `humidor_id` empty until reveal**. Leaving them empty, rather than hiding them on the way out, means every part of Vitola that reads reviews (entities, Assist, the calendar, the picker, Stats, CSV export, features still to come) cannot leak what it never sees. A guest's line keeps `cigar_id`/`purchase_id` empty until reveal too.

**Stock leaves at the start**, like a live smoke: the sticks are physically out of the humidor. A member's stick counts as smoked, a guest's as given away; the give-away entry has no name or gathering until reveal (only a random `ref` the hidden part points at), and the "stick smoked" and low-stock events are held until reveal. Plainly said, in the form too: anyone who opens the humidor, or compares the stock before and after, can see which cigars went into the evening (with one number, which one); Vitola keeps which number is which.

**Before reveal, no one but the host can see which cigar a number is:** `vitola/data` and every gathering command send other users the gathering with `blind.numbers` cut to the numbers alone and `blind.given` left out; reviews hold no cigar; `review_logged` is not fired for the blind reviews made at start, and `gathering_logged` carries counts and `blind: true` only; `sensor.vitola_last_review`, Assist's last smoke, calendar smokes, the picker and Stats leave such reviews out (none of them count in any average). The `.storage` file on the box holds the answer, as it holds everything; an admin reading it is outside what an app can hide. The **review form** for a blind review shows "#2" in place of the cigar and hides the stick, its photo, the humidor and the price; flavors, thirds, construction, conditions and score are as usual. A member opens theirs from the Journal (the blind tasting is at the top while it is open) or from the gathering.

**While it is blind:** a review's cigar, purchase, humidor and gathering cannot be changed; "Add my smoke" (join) is not offered, since the host hands out the numbers (Edit → Add people, with a number); people with a number cannot be removed and the gathering cannot be deleted (reveal first). A blind review can still be deleted (its stick stays smoked). Guests' verdicts (*intryck*) can be jotted per person as usual.

**Reveal.** The host presses Reveal (if the host's account is gone, anyone may). It fills `cigar_id`, `purchase_id` and `humidor_id` on every blind review from its number, `cigar_id`/`purchase_id` on guests' lines, names and links the give-aways, sets `revealed_at`/`revealed_by`, fires the held `stick_smoked` and low-stock events and one `review_logged` per review. It cannot be undone. Reviews stay editable afterwards.

**After reveal** the reviews count like any other, and keep `blind`: the review page and the Journal show "Blind #2". The gathering view lists each number: what it was, everyone's score side by side, guests' *intryck* under it, and for each member their usual score for that cigar ("You gave it 88; you usually give it 92": the average of their own reviews of it that were not blind). **Stats** (§9b, *Taste*) adds one small table, shown only when there is something in it: per cigar tasted blind in the period, the average blind score and the average known score, with how many smokes each is from (`knew` reviews count as known).

**Export/restore** carry `blind` on gatherings and reviews and `number` on person lines as stored; a gathering not yet revealed is exported and restored as it is, still blind. The journal CSV shows a blind review's cigar empty until reveal. No storage version change: older records get `blind: null` and `number: null` on load.

### 4d. Supplies (decided 2026-12-16)

Humidors already say which humidification they use and when it was last changed (§6a). What they didn't know is whether there are packs in the drawer for the next change. Taken from the Boveda Butler app's reorder reminder, without any of its shopping: a household list of consumables, counted by hand, that warns when one runs low.

**Supply** (`supplies`): `name` (required: "Boveda 69% 60 g", "Butane"), `kind` (`humidity_pack` / `beads` / `butane` / `matches` / `cedar` / `other`, default `other`), `rh` (whole %, 40–90, only for humidity packs; cleared for other kinds), `size` (free text: "8 g", "60 g", "320 g"), `count` (whole number ≥ 0, default 0), `unit` (free text: "packs", "cans"; left empty, the panel shows a word per kind: packs, jars, cans, boxes, sheets, pieces), `low_stock_threshold` (whole number ≥ 0, optional), `note`. Plus `created_at`, `updated_at`, `created_by` like every record.
- One shared list for the household, like the wishlist: packs in the drawer belong to the house, not to one person.
- **No prices, stores, links or reordering** (non-goals, §1). The note is the place for "the 60 g ones, not the 8 g".
- **Count:** quick − and + on each row (`vitola/supplies/adjust`, a change of ±1 or more); the count never goes below 0, and a − at 0 does nothing. The edit form sets it outright.

**Packs for a humidor.** A humidor gets `humidification_packs` (whole number ≥ 1, optional): how many packs it took last time. When the humidor form's "Last changed" is set to a new date (a date other than the stored one, or any date for a new humidor) and the humidification is Boveda *NN*, the form offers "Take [N] packs from Supplies", unticked, for the supplies of kind `humidity_pack` with `rh` *NN* (a choice when there are several, the one with the most left first, each with its count). N starts at the humidor's `humidification_packs`, else 1. Only when the user ticks it and saves are the packs taken (`vitola/supplies/take`: the supply, N, the humidor): the count goes down by N, and the humidor's `humidification_packs` becomes N for next time. **Never automatic and never refused for lack of stock:** taking more than are left leaves 0 (the packs came from somewhere; the list was off). No matching supply: no offer. Beads, an active humidifier or none: no offer (beads are recharged, not used up). Changing packs from anywhere else (an import, a restore) takes nothing.

**Low stock.** When a supply's count goes **down** (−, take, or the edit form) and ends at or under its threshold, `low_stock` fires on `event.vitola_activity` with `supply_id`, `supply` (its name), `kind`, `rh`, `unit`, `remaining`, `threshold`, as a cigar's does once per stick while it is low. A cigar's `low_stock` keeps `cigar_id`, `cigar`, `remaining`, `threshold` and gains nothing, so an automation can tell the two apart by `cigar` or `supply`. A count going up, a new supply and an import or restore fire nothing. **`sensor.vitola_supplies_low`** (one sensor, not an attribute on `sensor.vitola_total_sticks`, whose `low_stock` list is about cigars and whose state is sticks): state = number of supplies at or under their threshold; attribute `supplies`: each of those with `name`, `kind`, `rh`, `size`, `count`, `unit`, `threshold`, kept out of the recorder's history. A sensor lets a dashboard or a condition say "packs running low" without catching the event.

**Panel.** A **Supplies** screen (`/vitola/supplies`), not a fifth tab (the four fit a phone; supplies are looked at now and then): reached from a "Supplies" link on the Humidors screen (with "2 low" next to it when any are) and from Settings. Rows in kind order (humidity packs by RH first), each with name, size, RH, count and unit, a "low" mark at or under the threshold, − and + buttons, and a tap to edit. "Add supply" opens the same form (kind, RH and size for humidity packs, count, unit, low-stock level, note); a supply left unnamed is named for what it is: "Boveda <RH> %" with its size for a humidity pack, else its kind ("Butane"); "other" needs a name.

**Assist:** `VitolaLowStock` lists low supplies after the cigars, in the same words ("Running low: Oliva V with 1 left, Boveda 69% 60 g with 2 left."). No intent changes supplies.

**Data in and out.** Supplies are in `vitola.json` (export and restore, like every collection); the humidor's `humidification_packs` too. No CSV: a short list of a few rows isn't worth a spreadsheet format, and the JSON has it. Imports from other apps don't touch supplies.

**Swedish** (decided 2026-12-16, for §6c's glossary): Supplies = **Tillbehör** (the screen, the list and one item: "Lägg till tillbehör", "tillbehöret", "Tillbehör (2 snart slut)"; not Förråd, which reads like a storeroom). Humidity pack = **Fuktpåse**, plural fuktpåsar (2026-12-29; it was Fuktpaket); counted as "2 påsar".

**Storage:** no migration. The collection is created empty on load when missing and new fields get their defaults (`humidification_packs` on humidors), as added fields always are; an export from before has no `supplies` and restores with an empty list.

## 5. Conditions during a smoke

Filled for **`started_at`**, not the time the review is saved — most reviews are written afterwards. Every value is stored with where it came from, and every value can be overwritten.

| Setting | Source |
|---|---|
| Indoor, at home | The place's linked temperature / humidity entities, read from the **recorder** history at `started_at` (plus the air-quality sensors if linked: PM2.5, VOC, CO₂) |
| Outdoor, at home | The configured **weather entity** history + any outdoor sensors: temperature, humidity, **wind speed & gusts**, condition, dew point |
| Outdoor, away | **Open-Meteo** historical weather for the place's coordinates and time (archive API; for the last few days the forecast API's past days). Free, no key, CC BY 4.0 → attribution shown in the panel and README |
| Indoor, away | Nothing auto-filled; optional manual entry |

**Where was I? (decided and built 2026-12-16, the maintainer: "Great")** The place of a smoke can be suggested from where the user was.
- **Off until turned on.** One setting, **Place from my location** (`use_location`, off by default), whose text says it reads the user's `person` location from Home Assistant's history and that nothing leaves the box. While it is off nothing is read.
- **Whose location:** the `person` whose `user_id` is the HA user asking. Each user only ever reads their own person; a user with no person gets nothing. No setting picks another person.
- **When:** at `started_at`: the live state when that is within 2 minutes of now (Start smoke), else the state in effect then, read from the **recorder** (Log a smoke). Without the recorder only the live state is there, so older times get nothing.
- **Matching:** the nearest saved place with coordinates within **300 m** of the person's GPS position (home or away). Else, when the person was in the `home` zone, a home place: the home place this user smoked at last, else the first home place; indoor or outdoor can't be told from a location, so this is only the likeliest. No match (away, no place near): nothing is suggested.
- **Where it applies:** the panel's **Start smoke** (cigar page and Log a smoke) and **Log a smoke** for a new review. Not when editing a review, not when joining a gathering (its place is the gathering's), and not in the `vitola.start_smoke` / `vitola.log_review` actions (an automation has its own way to say the place).
- **Only a suggestion:** it fills the place (and the place's setting) as if picked, with "From your location" under the field. It never replaces a place the user picked in the form. In Log a smoke, changing `started_at` suggests again until the user picks a place; a time with no match leaves the place as it is. The conditions then fill for that place as usual.
- **Use my location** on the place form, next to the coordinates (away places), fills latitude and longitude from the user's person's **current** location. Shown only while the setting is on. Chosen over the browser's own location because that needs HTTPS, which many Home Assistant installs don't have, and the person is what the suggestion matches against anyway. No location: it says so in a line, nothing else changes.
- **Nothing fails:** without the recorder, without a person for the user, or with no GPS in the history, nothing is suggested and no error is shown.
- Websocket: `vitola/where` (`started_at` optional, default now) → `{place_id, match}` with `match` = `near` (with `distance_m`) or `home`, or `{place_id: null, reason}` (`off`, `no_person`, `no_location`, `no_match`); `vitola/my_location` → `{latitude, longitude, accuracy}` or `{latitude: null, reason}`. Any HA user. No storage change; nothing about the location is stored except the place picked.
**Privacy defaults:** using phone location is **off** until the user turns it on; the Open-Meteo lookup is **off** until turned on and says it sends coordinates to an outside service; "store place name only" drops coordinates from the review. Photo EXIF GPS is stripped on upload.

Also stored per review, from the humidor sensors: the humidor's average humidity over the 7 days before the smoke ("how was it kept").

**Over the whole smoke (2026-12-16, with the live session §9d):** when a review has both `started_at` and `duration_min`, every number is the time-weighted **average from `started_at` to `started_at + duration_min`** (cut off at now), stored with its `min` and `max` (so the max gust and the temperature range are kept); the weather condition is the one in effect longest. Same sources as above: the recorder for home places, Open-Meteo's hourly values for away places (one request covering the smoke's hours, only when that setting is on; nothing else is sent). Without a duration, or without the recorder, it is the single reading at `started_at` as before. Each value keeps its `source` and stays editable; changing the duration in the form fills them again unless typed by hand.

**Air quality (decided 2026-12-16, Phase 7 Batch A):** a place at home can link a **PM2.5**, a **VOC** and a **CO₂** sensor, any of them, picked in the place form from sensors whose device class fits (`pm25`; `volatile_organic_compounds` or `volatile_organic_compounds_parts`; `carbon_dioxide`). They are meant for indoor places (a lounge room, a garage), but an outdoor place at home can link them too. A smoke there stores `pm25`, `voc` and `co2` in its conditions like temperature: the time-weighted average with `min` and `max` over the smoke when there is a duration, else the reading at `started_at`, each with its `source` and editable. Units are kept as the sensor reports them (µg/m³, ppb, ppm…), never converted. A value typed by hand takes the linked sensor's unit (else µg/m³ for PM2.5, ppm for CO₂). The review page and the review form show them with the other conditions; the form shows a field for each sensor the place links even before anything is filled.
- **No separate "at the end" reading.** The `max` already is the peak, which is what tells how smoky the room got; with steady smoking the end reading is usually that peak anyway, and a fourth number per value would crowd the review. "Clear the air after a smoke" is the smoke-automation blueprint's job, with a sensor picked there.
- **Not in Stats.** Air quality is a property of the room, not of the cigar, and few users will have the sensors; nothing is added to §9b. The journal CSV carries no conditions today, so it gets no air columns either; the JSON export and restore carry the place links and the review values as stored.

**Open-Meteo, as built (decided and built 2026-12-16, the maintainer: "Weather for away smokes"):**
- One setting, **Weather away from home**, off by default. Its text says it sends the place's coordinates and the smoke's time to open-meteo.com. Nothing is sent while it is off.
- Used only for a place that is **not home**, whose setting is **outdoor or covered outdoor**, and that has **coordinates**. Indoor away still fills nothing. Home keeps the weather entity; Open-Meteo is never used for home places.
- Coordinates are rounded to 2 decimals (about 1 km) before they leave the box. Only the hour matters: the reading is the hourly value nearest `started_at`, in UTC.
- More than 5 days back: the archive API (`archive-api.open-meteo.com/v1/archive`). Within 5 days: the forecast API with that date (`api.open-meteo.com/v1/forecast`), because the archive lags a few days. A time in the future fills nothing.
- Values: temperature, humidity, dew point, wind speed, gusts and the condition (WMO weather code mapped to Home Assistant's condition names; clear is `sunny` by day, `clear-night` at night). Units follow Home Assistant's unit system (°F and mph for US customary). Each value's `source` is `open-meteo`.
- Answers are kept in memory for an hour per rounded place and hour, so editing a review doesn't ask again. Any failure (offline, timeout 10 s, bad answer) fills nothing and never blocks a review.
- The review form shows "Weather: Open-Meteo.com (CC BY 4.0)" under values that came from it, and says why nothing was filled (setting off, no coordinates, indoor). The README credits Open-Meteo.
- Not in this step: "store place name only". The phone-location prefill ("Where was I?") is built, above.

### 5a. Humidor climate history

*Decided 2026-12-16 (the maintainer's ranked feature list, third). The other humidor apps need their own sensors for this; Vitola reads the humidity and temperature entities each humidor is already linked to.*

- **Graph per humidor.** Opened from the humidor's card ("Climate"). Humidity and temperature over **24 hours, 7 days, 30 days or 1 year**, drawn in the panel as SVG (no chart library, nothing from a CDN, theme colors, light and dark, one-handed at phone width). Behind the humidity line: the target band (`target_humidity_min/max`). A marker on the date the humidification was last changed (`humidification_changed_on`). Units are the sensor's own.
- **Where the numbers come from.** 24 hours and 7 days: the recorder's raw history (purged after about 10 days by default), drawn in 5- and 30-minute buckets. 30 days and 1 year: long-term statistics (hourly mean/min/max; the year is drawn per day). When raw history has nothing for a short period, statistics are used instead. Long-term statistics exist only for sensors with a `state_class`.
- **Stability figure** for the chosen period: share of time inside the target range, average, lowest, highest, and the largest swing (the biggest gap between highest and lowest inside any 24 hours, with its date). From raw history it is time-weighted; from statistics it counts hours whose mean was inside the range. Shown in plain words under the graph ("In range 94% of the time. Average 68%, lowest 64%, highest 71%. Largest swing within a day: 5%, on Dec 3."), without repeating the period (its button is lit) or the target (said above the graph); when history starts later than the period, it says since when. On the humidor's card, one short line: "7 days: 94% in range". Time the alerts were paused (§13.2) is left out of these figures, and the text says how much; the graph still draws it, shaded and named.
- **The climate a purchase rested in.** On the cigar page, per purchase with sticks in a humidor that has a sensor: the average humidity and temperature since it went in (`into_humidor_on`, else received, else added), from long-term statistics. When statistics start later, it says from which date ("since 2 Mar, when history starts"). No data: nothing is shown, never a guess. Moves between humidors are **not** tracked over time: the humidors used are the ones the purchase's sticks are in now, or, once they are all smoked, the humidors its reviews name. A purchase split across humidors shows one line per humidor.
- **Server side.** `vitola/climate/history` (humidor, period; series and figures) and `vitola/climate/purchases` (cigar; one entry per purchase and humidor). Any HA user; the panel never needs admin rights or recorder access. The recorder stays in `after_dependencies` (§2): without it, or for a sensor with no statistics, the answer says so (`no_recorder`, `no_statistics`, `no_data`) and the panel says it in words; nothing fails.
- **Entity**: `sensor.<humidor>_humidity_in_range` (§6).
- **Door** *(decided 2026-12-16, Phase 7 batch A)*. A humidor can link a door (contact) sensor in its form (optional; `binary_sensor` with device class `door`, `opening` or `window`). Openings are read from the recorder's raw history of that sensor when the climate view asks; nothing is stored. An opening is the sensor going to `on`; it lasts until the next state (`off`, or unavailable). For the chosen period the view says, under the graphs, how often the door was opened and the longest opening ("The door was opened 14 times in the last 7 days, 2 a day on average; longest 6 min."), and each opening is marked on both graphs (a light band over the time it was open, at least a hair wide), so a humidity dip can be read against it; tapping a reading inside an opening says so. Counted: openings that start inside the period; one already open when the period starts is drawn but not counted. Binary sensors keep no long-term statistics, so for 30 days and 1 year only the raw history the recorder still has (about 10 days by default) is used, and the text says from when ("since 6 Dec, when the door's history starts"); before that nothing is drawn or guessed. No door history at all: it says so. A humidor with only a door linked still has a climate view (the door line, no graphs). The 7-day line on the humidor's card does not read the door. In the answer: `door` (`entity_id`, `status`, `openings` as `[start ms, end ms]` clipped to the period, at most the latest 2000, and `figures`: `count`, `longest_seconds`, `open_seconds`, `data_from`, `days`), or null without a door.
- **Recovery** *(built 2026-12-29, §13.1)*. With a door and a humidity sensor linked, the screen also says, under the door line, how fast the humidity is back after the door closes, and tapping an opening says what that visit did. In the answer: `door.recovery` and `door.visits`.
- No storage change: everything is read from Home Assistant's history when asked.

### 5b. Hygrometer calibration (decided 2026-12-16)

*Some sensors calibrate in their own app (SwitchBot), so Home Assistant already gets corrected values; others can't (IKEA) and are off by however much they are. Vitola corrects the second kind, per humidor, with one offset per quantity.*

- **Fields** (§4 Humidor): `humidity_offset`, `temperature_offset` (default 0) and `calibrations`, each entry `{on, kind, reference, reading, offset}`: `on` is when it was saved (UTC), `kind` the test (`salt_75`, `boveda_62`/`65`/`69`/`72`, `reference` for a typed reference value, `manual` for a typed offset with no test, `temperature` for a temperature offset), `reference` and `reading` the two numbers (null for a typed offset), `offset` the correction. The current offsets are always the latest entry's; they are stored too, so readers need not search the list. Filled on load for older humidors (`_fill_defaults`), no storage change.
- **The offset in effect at a moment is the latest calibration made before it.** Before a humidor's first calibration of a quantity the offset is 0, so calibrating today doesn't rewrite last year. A humidor with an offset and no calibrations (made by hand in an export) uses that offset for all time.
- **One helper** (`calibration.py`) does every correction: `offset_at(humidor, quantity, at)`, `correct(value, …)` for a live reading, and `correct_segments(…)` for history, which splits a stretch of history where a calibration falls inside it. Humidity is kept inside 0–100 %. Every reader goes through it: the humidity alert, `humidity_in_range`, the climate graph and its figures, the humidor card and the Humidors screen, Assist, the climate a purchase rested in, and the "how was it kept" value on new reviews (reviews already saved keep what they stored). Anything later built on the readings (such as "humidification running out") reads through it too.
- **Calibrate** ("Calibrate" on the humidor's Climate screen, any HA user):
  1. Pick the test: **salt** (75 %), a **Boveda pack** (62, 65, 69 or 72 %), a **reference** hygrometer (type its value), or **type an offset** with no test. Temperature has one choice: a reference thermometer, or a typed offset.
  2. It says how long the sensor must sit in the test before reading: 24 hours for salt and for a Boveda pack, 2 hours next to a reference. Nothing is timed by Vitola; the user comes back.
  3. **Read now** takes the time-weighted average of the sensor's raw (uncorrected) readings over the last 30 minutes from the recorder (`vitola/calibration/reading`); without the recorder, the current reading. It suggests `offset = reference − reading`, rounded to 0.1, editable before saving.
  4. When the offset is more than ±8 % humidity, it asks before saving whether the sensor might be broken or still in the test bag (the reading is that far off the reference).
  5. Saving appends a calibration and sets the current offset (`vitola/calibration/save`). Offsets beyond ±30 % humidity or ±20 degrees are refused: that sensor needs replacing, not correcting. The latest one can be removed if it was a mistake (`vitola/calibration/remove`); the one before it is in effect again.
- **The form says plainly:** "If your sensor's own app already corrects it (SwitchBot, for example), leave this at 0, or you will correct it twice." And: a Boveda test near your target is a better reference than salt (75 %), because the error of a cheap sensor changes along its range.
- **One point only.** A single offset per quantity; a two-point (offset and slope) correction can come later.
- **While a test runs** the sensor reads the test, not the humidor: the alert may go off and the graph shows the test. Step 2 offers to pause the alerts while it does (§13.2), which also leaves the test out of the figures. The step a new offset makes in the corrected history also shows in that day's largest swing.
- **Reminder:** `calibration_reminder_months` (off by default; the form suggests 6) adds "Calibrate hygrometer: <humidor>" to `calendar.vitola` on the last humidity calibration's date plus that many months (never calibrated: the day the humidor was added plus that many months), for humidors with a humidity sensor that are not archived. One event, on its date even when overdue, like the humidification change.
- **Entities** (§6): `sensor.<humidor>_humidity` and `sensor.<humidor>_temperature`, the corrected readings, only while a sensor is linked.
- Export and restore carry the fields as they are.

### 5c. Humidification running low, judged from the readings (decided 2026-12-16)

*"Humidification due" (§6a) is a fixed number of days. Vitola can also see it coming: as Boveda packs or beads give out, the humidor's corrected humidity drifts slowly down before it leaves the target range.*

- **Which humidors:** Boveda packs or beads (not active humidification or none), a linked humidity sensor, not archived.
- **When:** at startup, just after midnight (00:05) every day, and when one of its inputs changes (the sensor, humidification kind, target, last changed date, a calibration, archived).
- **What it reads:** the hourly long-term statistics of the linked (raw) humidity sensor over the last **14 complete local days**, corrected through `calibration.correct_segments` (§5b). A day counts with at least 12 hours of statistics; its value is the mean of its hourly means.
- **The window never crosses a humidification change or a humidity calibration:** it starts the day after `humidification_changed_on` (new packs take a while to settle) and the day after the latest humidity calibration. Correcting each hour with the offset in effect then is right for the graph, but it puts a step in the corrected history on the calibration's day (a first calibration of −4 % drops it 4 % overnight), and the day before it the sensor sat in the test bag. So a calibration inside the window would look like a drop; starting after it, it can't. After either, there is no judgement for at least 7 days. A pause of the alerts (§13.2) counts the same way: no judgement while it runs, and the window starts the day after it ended.
- **The fit:** a least-squares line through the daily means (x = day, y = %). The humidor gets the state **"looks like it is running low"** when all hold:
  - at least **7 days** with a value, the latest of them yesterday or the day before;
  - slope **≤ −0.15 % per day** (about 1 % a week; a humidor wanders less than that over two weeks);
  - **R² ≥ 0.6**: the line explains most of the day-to-day change, so a noisy but flat humidor doesn't qualify;
  - the latest day's value (rounded to 0.1) is **at or under the target's lower edge + 1 %**.
- **Never a guess.** No recorder, no statistics (a sensor without `state_class`), too few days: no state. The words are always "looks like it is running low", never "is": a door opened a lot, a heat wave or a humidor still seasoning can look the same, and the climate view says so.
- **Stored** on the humidor (set only by Vitola, never by an edit; filled on load by `_fill_defaults`, no storage change): `humidification_low` (null, or `{latest, latest_on, slope, fit, days, from, since}`) and `humidification_low_told` (the `humidification_changed_on`, or "", the event last fired for). Every check replaces the state, so it clears when the readings stop saying so.
- **Told once:** `humidification_low` on `event.vitola_activity` fires the first time the state is set for the current `humidification_changed_on`, and again only after that date moves (the packs or beads were changed). A restart or the next day's check doesn't repeat it, even if the state cleared and came back in between.
- **Shows** on the humidor's card on the Humidors screen (one line) and on its Climate screen (the numbers in words, and the caution), and as the `humidification_low` attribute of `sensor.<humidor>_humidification_age` (§6). The *humidification due* blueprint can notify on it (§6a).

---

## 6. Home Assistant entities

Per humidor (one device per humidor):
- `sensor.<humidor>_sticks` — count; attributes: per-shelf counts, per-compartment counts (`{shelf: {compartment: n}}`), number of distinct cigars.
- `binary_sensor.<humidor>_humidity_alert` — `problem` device class, on when the corrected humidity (§5b) is out of the target range for a configurable time (default 30 min, per humidor). Unavailable when no humidity entity is linked or it has no reading. While the alerts are paused (§13.2) it is off; attributes `paused` (true / false), `paused_until` and `pause_reason` (`seasoning` / `calibrating` / `cleaning` / `other`), both empty when not paused.
- `sensor.<humidor>_humidification_age` — days since Boveda/beads changed; attributes `humidor`, `change_every_days`, `due_on` (§6a), and `humidification_low` (true while the readings say it looks like running low, §5c; false otherwise, and always false without statistics).
- `sensor.<humidor>_humidity`, `sensor.<humidor>_temperature` — the linked sensor's reading with the humidor's calibration offset added (§5b): same unit and device class as the source, `state_class: measurement` so they get long-term statistics; attributes `source` (the linked entity), `raw` (its reading), `offset`, `calibrated_on`. Only while that sensor is linked: linking adds the entity, unlinking removes it. Unavailable while the source has no reading.
- `binary_sensor.<humidor>_door_left_open` — `problem` device class, on when the linked door sensor has been `on` (open) longer than the humidor's `door_open_minutes` (default 5); off as soon as it closes. Counts from the door's own `last_changed`, so a restart does not reset the wait. Unavailable without a linked door or while the door sensor is unavailable. Attributes: `humidor`, `door_open`, `opened_at`, `open_minutes` (the limit), `source`. States named "Left open" / "Not left open" (§6c).
- `sensor.<humidor>_humidity_in_range` — share of the last 7 days inside the target humidity range (%, raw history, refreshed hourly); attributes: average, min, max, largest swing. Paused time is left out (§13.2). Unavailable without the recorder or a linked humidity sensor (§5a), and when all of the 7 days was paused.
- `sensor.<humidor>_recovery_time` — how long after the door closed the humidity is usually back (minutes, device class `duration`, `state_class: measurement`; §13.1), refreshed hourly from the same history read as `humidity_in_range`; attributes `visits`, `measured`, `no_mark`, `not_back`, `typical_change` (minus for a dip), `slowest`, `data_from`. Only while both a door and a humidity sensor are linked. Unknown under 5 measured visits; unavailable without the recorder.

Collection (one device "Vitola"):
- `sensor.vitola_total_sticks`, `sensor.vitola_distinct_cigars`
- `sensor.vitola_last_review` — state = cigar name, attributes: score, date, place.
- `event.vitola_activity` — fires `purchase_added`, `stick_smoked`, `review_logged`, `low_stock`, `smoke_started`, `smoke_finished` (§9d), `wishlist_added`, `stock_counted` (§4b), `gathering_logged` (a gathering was saved: `gathering_id`, `place`, `setting`, `started_at`, `people`, `household`, `guests` as counts; never names), `humidification_low` (§5c, once per humidification change: `humidor_id`, `humidor`, `entity_id` (its `humidification_age` sensor), `humidity` (the latest day's corrected average), `target_min`, `slope` (% per day), `days`, `changed_on`), `alerts_paused` (§13.2: `humidor_id`, `humidor`, `reason`, `until`) and `alerts_resumed` (the same, with `ended`: `expired` / `resumed`), and `tag_scanned` when a Home Assistant tag linked to a Vitola target is scanned (§9f). Its data: `tag_id`, `tag_name`, `device_id` (the phone that scanned), `target` (`humidor` / `shelf` / `cigar` / `box`), `humidor_id`, `shelf`, `cigar_id`, `purchase_id` (those that apply), `name` (the target's name now), `path` (the panel path, e.g. `/vitola/humidors/<id>`) and `found` (false when the target has since been deleted).
- `binary_sensor.vitola_smoking` — on while any live smoke session runs; attributes: cigar, place, `is_home`, setting, started_at, smoked_by of the latest one, and `sessions` (all running ones).
- `sensor.vitola_wishlist` — number of active wishlist entries; attribute `entries` (cigar, cigar id, priority, note, quantity, link, added at, in stock), kept out of the recorder's history.
- The per-humidor stick sensor's `last_counted` attribute: when the humidor was last counted (§4b).
- Low-stock threshold per cigar (optional) → `low_stock` event + attribute list on the total sensor.
- Supplies (§4d): `low_stock` also fires for a supply (with `supply` instead of `cigar`); `sensor.vitola_supplies_low` counts supplies at or under their threshold, attribute `supplies`.
- `calendar.vitola` — ready dates, smoke-by dates, humidification due dates, calibration reminders (§5b) and (opt-in) smokes (§6a).
- Aging goals (§4a): `event.vitola_activity` also fires `ready_to_smoke` (purchase, cigar, sticks left, ready date) once when a purchase with sticks left reaches its goal. Checked at startup and just after midnight, so a restart catches up. Never twice for the same goal: setting, changing or importing a goal that is already reached marks it as told without firing; moving the goal later arms it again. `window_closing` (purchase, cigar, sticks left, smoke-by date, humidors) fires the same way, once, when a purchase's smoke-by window starts closing (§4a). `sensor.vitola_ready_to_smoke`: state = number of purchases that are ready and have sticks left; attributes `sticks` (their total) and `purchases` (cigar, sticks, ready date, humidors; not recorded in history).

### 6a. Notification blueprints and the calendar (decided 2026-12-16)
Other humidor apps remind people to check humidity, change packs and smoke what has rested. Vitola has the entities and events for that, but a user had to write their own automations. Now:
- **Four automation blueprints** in `blueprints/automation/vitola/` in the repo: *humidity alert*, *humidification due*, *low stock*, *ready to smoke*. Each is set up from the UI: pick the humidors (where it applies), one or more **notify entities** (`notify.send_message`; the companion app's phones are notify entities, and so are other notifiers), and optional **quiet hours** (a message due in quiet hours waits until they end; a humidity alert that cleared meanwhile is dropped). Messages are short and plain, and name the humidor or cigar. `min_version` 2026.11.0.
  - *Humidity alert*: `binary_sensor.<humidor>_humidity_alert` turns on (it already waits the humidor's "out of range for" time): the reading and target range. Optional: tell when it clears; repeat every N minutes while it stays on (0 = never). Pausing the alerts (§13.2) turns the sensor off too, and that is not told as "back in range".
  - *Humidity alert* also, optionally, **when the door is left open** (Phase 7 batch A): an input "Also when the door is left open" takes each humidor's `binary_sensor.<humidor>_door_left_open` (empty by default, so off). When one turns on: "<humidor>: the door has been open for 7 minutes." The same options apply: told when it is closed again ("the door is closed again"), repeated every N minutes while it stays open, and quiet hours (a message waits until they end and is dropped if the door was closed meanwhile). A list of entities, not a switch, for the same reason as the humidors: triggers need fixed entity ids. Quiet hours were fixed at the same time: the check after waiting now really drops an alert that cleared meanwhile (it sat inside the wait's `then` and only ended that branch), and an all-clear whose alert was itself held back by the same quiet hours is dropped too.
  - *Humidification due*: `sensor.<humidor>_humidification_age` reaches the days picked (default 60). It fires once when the age crosses that number, not every day, and again only after the packs are changed and the age passes it again. Option **"Also when the readings say it is running low"** (off by default): also on `humidification_low` from `event.vitola_activity` (§5c) for a picked humidor (matched by the event's `entity_id`), with the humidity and days in the message; it is fired once per change of the packs, and the same quiet hours apply. The activity entity is an input with `event.vitola_activity` as default.
  - *Low stock*: `low_stock` on `event.vitola_activity`: the cigar and how many are left. Supplies too (§4d), with the supply's name, how many and its unit ("Boveda 69% 60 g: only 2 packs left."); a *Supplies too* input (on by default) turns them off.
  - *Ready to smoke*: `ready_to_smoke` on `event.vitola_activity`: the cigar, sticks and where they are; optionally only for some humidors.
  - *Which humidors*: the humidity and humidification blueprints take a list of entities, because a trigger needs fixed entity ids; "all" means picking all of them, and a humidor added later must be added to the automation. *Ready to smoke* takes humidor devices; left empty, it covers all, new ones included.
- **"When I smoke" (decided 2026-12-16, Phase 7 batch A).** A fifth blueprint, `when_smoking.yaml`, that runs the user's **own actions** around a live smoke (§9d), not a notification. Set it up once per rule ("on the veranda, turn on the heater and play music"; "indoors at home, run the purifier and clear the air afterwards"); the action fields take any actions, so it never limits what someone can do. Triggered by `smoke_started` / `smoke_finished` on `event.vitola_activity`; the event's data is the variable `event` in the user's actions (`event.cigar`, `event.place`…).
  - *When it applies* (each optional, empty = always): **places**, a typed list matched against the event's `place` name ignoring case and surrounding spaces (a blueprint can't list Vitola's places); **setting** (indoor / outdoor / covered outdoor, several allowed); **at home or away** (both / home only / away only, from `is_home`; a smoke with no place counts only under "both"); **who**, `person` entities matched through each person's `user_id` to `smoked_by` (empty covers everyone, smokes started by automations included); **extra conditions** (a condition selector: "after sunset", "under 15 °C outside"). The extra conditions are checked when the smoke starts; the "ends" actions run regardless unless *check them when it ends too* is on, so a heater turned on is turned off even after sunrise.
  - *When the smoke starts*: an action list. *When it ends* (finished, cancelled or auto-closed): an action list, after, in this order: **only when nobody else is still smoking** (on by default) waits until no other running smoke the rule covers (places, setting, home/away, who; read from `binary_sensor.vitola_smoking`'s `sessions`) is left, so an away smoke never holds up the home purifier; an optional **delay** (0–120 min); and optional **clear the air first**: wait until a sensor the user picks (PM2.5, VOC, CO₂) is at or under a value, at most a longest wait (default 60 min), then run anyway. An unavailable sensor counts as not clear.
  - **Mode `restart`, per automation.** A new smoke this rule covers cancels whatever the automation is still doing for an earlier one. Two people, A then B, both covered: B's start runs the start actions again (they should be safe to repeat, like "turn on"); A's end waits for B; B's end runs the end actions once. If B lights up while A's end is in its delay or air wait, that wait is cancelled and the end actions run once after B's smoke ends instead. A smoke the rule doesn't cover never restarts it. A covered start that fails the extra conditions still restarts it (cancelling a pending end); its own end then runs the end actions.
  - English like the others (§6c). Tested by running the blueprint in a test Home Assistant against real sessions (filters, delay, air wait and its timeout, two people, restart).
- **How they ship: import links, not files the integration installs.** Home Assistant copies built-in blueprints only from the core `automation` and `script` integrations' own `blueprints/` folder, and only the first time that folder is made (`DomainBlueprints.async_populate`); the docs name no way for another integration, custom or core, to add blueprints, and writing into the user's `/config/blueprints` from Vitola would be outside any supported API. The documented route is import by URL (GitHub is a listed source), so the README has a "My Home Assistant" import link per blueprint pointing at the file on `main` in `viktr68/ha-vitola`. Each file has `source_url`, so re-import picks up fixes. A test loads every file through Home Assistant's blueprint schema, so a broken file fails CI.
- **Event data:** nothing new is needed: `low_stock` carries `cigar`, `remaining`, `threshold` (a supply's: `supply`, `remaining`, `threshold`, `unit`, §4d); `ready_to_smoke` carries `cigar`, `sticks`, `ready_on`, `humidors` (names). The humidity alert and humidification age entities gain a `humidor` attribute (the humidor's name), and the age sensor `change_every_days` and `due_on`, so messages need no name guessing.
- **`calendar.vitola`** on the "Vitola" device, read-only (no create, edit or delete). All-day events, computed from stored records each time; nothing is stored for it:
  - "<cigar> ready to smoke" on each purchase's ready date (§4a), for purchases with a goal and sticks left; past dates too, so it reads as a history. Location: the humidors.
  - "<cigar>: smoke by" on each purchase's smoke-by date (§4a), for purchases with a window and sticks left; past dates too. Location: the humidors.
  - "Change humidification: <humidor>" on `humidification_changed_on` + `humidification_interval_days`: a new per-humidor field, **change every N days** (default 60), set in the humidor form next to "Last changed". Only for humidors with Boveda packs or beads, a changed date, and not archived. One event (the next change), on its date even when overdue.
  - Smokes from the journal as past events ("Smoked <cigar>, 91", the score on the user's scale; no score, no number), only with the setting **Smokes on the calendar** on (off by default: a calendar may be shared more widely than the panel). Location: the place.
  - No storage migration: a new humidor field or setting with a default is filled in on load, as every added field is (`_fill_defaults`, `settings`).
  - Entity name: none of its own, so it takes the device's name, "Vitola", and its id is `calendar.vitola`.

### 6b. Assist and voice (built 2026-12-16)

Vitola offers its data to the user's own Assist setup as **intents**. It makes no AI calls and no outside requests itself: whatever conversation agent the user already has (the built-in one, or an LLM agent with "Assist" control) does the talking.

**Mechanism (checked against the developer docs for 2026.12 and HA's own source):**
- `intent.py` platform: `async_setup_intents` registers one `IntentHandler` per intent. The `intent` integration sets these platforms up; it loads with `conversation` (default config). Vitola does not list `intent`, `conversation` or `llm` in its manifest, so it loads without them and the intents simply aren't there.
- `llm.py` platform: `async_get_tools` returns an `IntentTool` per intent, named `vitola__<Intent>`, for the `assist` API only. Since 2026.10 registering an intent no longer makes it a tool; each integration picks its own, and unprefixed tool names stop working in 2027.3. Hassfest allows `llm.py` to import `homeassistant.components.llm` because it is that integration's platform.
- **Sentences for the built-in agent:** a custom integration has no supported way to ship them (they come from the OHF-Voice intents repository). The README gives a `custom_sentences/en/vitola.yaml` file the user copies into their config folder; it is kept in the repo (`docs/assist/en/vitola.yaml`) and tested. LLM agents need nothing extra.

**Intents** (answers are one or two short spoken sentences):

| Intent | Slots | Answers |
|---|---|---|
| `VitolaCountSticks` | `cigar`, `humidor` (both optional) | total sticks; or a humidor's count and its biggest few cigars; or how many of a cigar / brand (also within one humidor) |
| `VitolaWhereIs` | `cigar` | each place it sits: humidor, shelf, compartment, count |
| `VitolaHumidorStatus` | `humidor` (optional; every humidor when left out and there are several) | humidity and temperature from the linked sensors, against the target range ("alerts are paused until Friday (seasoning)" instead of out of range while they are, §13.2); days since the humidification was changed |
| `VitolaLastSmoke` | `cigar` (optional) | the last smoke (or the last of that cigar): when and the score, on the user's scale |
| `VitolaLowStock` | — | cigars at or under their low-stock threshold, with what's left |
| `VitolaSmoke` | `cigar`, `humidor`, `shelf`, `compartment` (place optional) | takes **one** stick out of stock, as `vitola.smoke` does |

- **Name matching:** names are compared with the same key as imports and fill-from-link (case, accents and punctuation ignored). Each spoken word must equal a word of the cigar's brand, line or vitola name, allowing a plain plural ("Padróns", "Hemingways"). Leading "my/the/a" and trailing "cigars/sticks" are dropped only when the full phrase matches nothing (so "My Father" still works). A cigar whose whole name is the phrase wins over looser matches. No fuzzy matching: speech-to-text mangles names, and "I found no cigar called X" is better than a wrong cigar. Humidors match by name, else by type when only one humidor has it ("the cabinet").
- **Smoke never guesses.** It changes nothing and answers with the choices when the name matches more than one cigar, or the cigar sits in more than one place (humidor + shelf + compartment) after the given place narrows it. Within one place it takes from the longest-resting purchase, as `vitola.smoke` does. It fires `stick_smoked` (and `low_stock`) like the action, and a read-only user (§3a) may use it, since the stick they smoke leaves stock. No other intent writes: no purchases, deletes or moves by voice.
- **Who is asking:** "what did I smoke" uses the HA user from the conversation. A voice satellite has no user; then it uses everyone's reviews and says whose smoke it was (the HA user's name), since a household humidor is shared and guessing one person would be wrong more often.
- **Language:** English and Swedish (§6c). The spoken texts live in `assist_responses/<language>.json` and the sentences in `docs/assist/<language>/vitola.yaml`; another language is those two files.
- No new stored fields, no schema change.

Everything here is translated: entity names, states and attributes, event types, the config flow, actions and their fields, and Vitola's error messages (`translations/<language>.json`). English and Swedish are built (0.10.0, §6c); Spanish and German since 2026-12-26; French, Dutch, Italian and UK English since 2026-12-27.


### 6c. Translations (decided and built 2026-12-16)

Vitola speaks the user's language, Swedish first. The whole product moves at once: panel, cards, print list, share image, errors, entities, calendar, notifications and Assist. English stays the source: every key exists in English, and English looks exactly as it did before.

**Which language.** The panel and cards follow Home Assistant's own language for the user (`hass.locale.language`, else `hass.language`). A language Vitola does not have, or a key a language lacks, falls back to English, key by key. Regional variants fall back to their base (`sv-FI` → `sv`). There is **no Vitola setting to override it**: HA already lets each user pick a language in their profile, a second switch would only disagree with it, and a household where one person wants Swedish and another English already gets that from HA. Dates, numbers and money follow the rest of the profile (**Numbers, dates and times** below). What the backend writes on its own (calendar event titles, the tag-scan notification) has no user to ask, so it uses the server's language (`hass.config.language`, Settings → System → General), with the same fallback.

**Panel layer** (`frontend/src/i18n/`):
- `t(key, params?)` returns the text for a dotted key (`"humidors.add"`) in the current language. `{name}` in the text is replaced from `params`. Plurals: a key whose value is an object `{ one, other }` (and any other `Intl.PluralRules` category a language needs) picks the form from `params.count`, so `t("common.sticks", { count: 3 })` → "3 sticks" / "3 cigarrer". Nothing else: no HTML in strings, no nesting, no gender. A text that needs a link or bold inside it is split into two keys around the element.
- `setLanguage(hass)` is called by the panel and by every card when `hass` changes; everything rendered after that uses it. The current language is one global shared by both bundles, because shared elements (the photo strip) are defined by whichever bundle loads first. The card picker's names and descriptions are read lazily, so they follow the language too. Helpers that build text without `hass` (`cigarName`, `restingText`…) call `t` too.
- **Language files** are TypeScript objects, one per screen or area and language: `i18n/en/<area>.ts` and `i18n/sv/<area>.ts`, joined in `i18n/en/index.ts` and `i18n/sv/index.ts` (area = the first part of the key). The languages besides English are listed in `i18n/languages.ts`, which the bundles and the build read, and in `i18n/translated.ts` for the tests; a test checks the two agree. The English objects give the types, so a key used in code that is missing in English fails the build. Built by esbuild (`build.mjs`), no library. English is in both bundles; every other language is fetched only by its own users (next point). The card bundle and its language files hold only the areas the cards use (`CARD_AREAS`). The backend's `exceptions` and `strings` texts are turned into `i18n/backend/<language>.ts` by `npm run texts` before every build, and CI checks those files are current like the bundle.
- **One file per language, fetched when needed (decided 2026-12-27).** Until then every user downloaded every language, which with four was a third of the panel. Now `build.mjs` writes `languages/panel-<code>.js` and `languages/card-<code>.js` next to the bundles, and `i18n/load.ts` imports the one a user needs. An English user fetches none. The panel is 641 kB instead of 974 and the cards 107 instead of 189; a language file is about 110 kB for the panel and 28 kB for the cards.
  - **No flash of English:** the panel and every card wait for the file before they draw (Lit's `scheduleUpdate`), but at most 4 seconds.
  - **A file that is late or fails** never stops Vitola: it draws in English, tries a failed file again by itself (after 15 seconds, then twice as long each time, at most 10 minutes), and redraws when the file arrives. What is typed in a form stays.
  - **After an update** the browser fetches the new texts: each file's address carries a hash of its content, held in the bundle, whose own address carries a hash too.
  - **Both bundles on one page:** the texts and the current language are on `globalThis` (`i18n/store.ts`), so an element defined by one bundle finds what the other fetched.
  - **The card bundle waits for Home Assistant to start** (`ready.ts`). Home Assistant replaces the page's element registry while starting; cards defined before that showed "Configuration error" until a reload, and a smaller bundle would have hit it more often.
  - **The card picker** reads card names at once and can't wait, so the card bundle fetches the language as soon as Home Assistant sets the page's `lang`.
- **Enums** (shape, cap, strength, setting, packaging, store kind, humidor type, humidification, cut, light, burn, ash, buy again, priority, thirds, count actions and the rest) get real labels from `enum.<field>.<value>` (`enumLabel(field, value)`), in place of the old `label()` that only prettified the stored value. Unknown values (a newer version's, or an import's) still show prettified.
- **Percentages** (2026-12-29) are written the language's way: "68 %" in Swedish, Spanish, German and French, "68%" in English, Dutch and Italian. Readings go through `valueText` / `unitText`, which ask the browser for the language's pattern; a test checks the texts, English and the server's too. Home Assistant has no setting for this, only a list of languages, which leaves Spanish out; Vitola keeps the space there.
- **Numbers, dates and times** (2026-12-30) follow the user's Home Assistant profile, as Home Assistant's own screens do, not only its language. It hands a panel the settings but no way to format a price or a stored date, so `frontend/src/profile.ts` does it, and a test keeps every other file from formatting by itself.
  - **Number format:** every decimal, thousand and price, also inside texts (`t` writes a number param this way; a year is left alone). Number fields keep the plain "9.2" the browser wants.
  - **Time format:** 12 or 24 hours everywhere a time shows.
  - **Date format:** a date keeps its month in words ("Sep 14, 2025") until the user picks an order or a custom pattern; then a date with its year is in digits, as Home Assistant writes it ("14/9/2025"). A date without its year ("Sep 14") stays in words, as there.
  - **Time zone:** this device's (Home Assistant's default) or the home's. It moves times, days, the graphs' midnight marks and the date and time fields together, so a form never disagrees with a list.
  - The guest page (§13.6) has no user, so it follows the phone's language. Notifications, the calendar, Assist and exports are written by the server, which has no profile to follow; they are unchanged.
- **Flavor wheel:** reviews store the built-in tags as they always have (the English words, §7). Only how they show is translated (`flavor.<tag>`, `flavorGroup.<group>`); a tag the user added shows as typed in every language. Stats group by the stored tag, so a Swedish and an English user in one household count the same flavors together.
- **Tests:** for every language besides English, a test checks that every key exists in English with the same `{placeholders}` and plural shape, that no English key is missing (a partial language's may be, see "Adding a partial language"), and that no text is left identical to its English one except a short list of words that are the same in both (Robusto, Vitola, Boveda, PM2.5…), kept per language. A second test runs the helpers (names, sizes, resting, plurals, enum labels, errors) in both languages. Every screen, card, editor, the print list and the share image were checked in a browser with HA set to Swedish (no English left) and to English (text identical to 0.9.0).

**Errors: Home Assistant's exception translations.** `VitolaError(code, key, **placeholders)` carries a translation key, and the messages live in `translations/<language>.json` under `exceptions`, as HA's own integrations do. Chosen over codes translated only in the panel because errors reach people two ways: the panel, and actions run from automations, scripts and developer tools. With HA's mechanism one set of texts serves both: HA's own UI translates an action's error into the user's language, and the panel reads the same `exceptions` texts, built into its bundle and language files from those JSON files at build time (no second copy to drift). The panel gets `translation_key` and `translation_placeholders` in each websocket error and translates them with `t`; an error from HA itself (no Vitola key) shows its message as before. Logs and the error's plain message stay English. An error that wraps another ("Cigar 2: …", a restore's list of problems) carries the inner errors as placeholders that are themselves key + placeholders, so both parts translate.

**Backend texts.** `translations/<language>.json` covers everything `en.json` does; a test checks each has the same keys and placeholders as English and that they pass the same schema checks hassfest makes. Calendar event titles and descriptions and the tag-scan notification come from `strings/<language>.json` in the integration (HA's translation files take only HA's own categories), read once at startup, with the same key test. The two default places a new install gets ("Home (indoor)", "Home (outdoor)") are named in the server's language when Vitola is first set up; an existing install keeps its stored names. Entity names are translated, but sensor units stay as HA reads them: HA takes unit translations from English on purpose, so a unit shows "sticks" in every language. Not translated, on purpose: CSV and export column names and the zip's file names (they are a file format other tools and Vitola's own import read), the blueprints (HA has no way to translate a blueprint; they stay English and say so in the README), and anything the user typed.

**Assist:** `assist_responses/sv.json` and `docs/assist/sv/vitola.yaml`, with the same name-matching rules as §6b, in Swedish: leading "min/mitt/mina/en/ett" and trailing "cigarr/cigarrer/cigarren/cigarrerna" dropped only when the full phrase matches nothing; a word may also match with a Swedish plural or definite ending ("Padróns", "Hemingways", "humidorn", "skåpet"). The README's instructions name the Swedish file. An unknown language answers in English.

**More languages (decided 2026-12-26).** Spanish is the third language and German the fourth, and a language is now only files: nothing in the code names Swedish.
- **Spanish is one language, `es`,** written as neutral Latin American Spanish (informal "tú", "ustedes" for several people, no "vos" or "vosotros"), which also reads fine in Spain. Home Assistant offers two Spanish choices, `es` and `es-419` (Latin America), and has no finer region, so there is no Central American or Mexican variant to pick; Vitola does not make its own.
- **`es-419` gets the same texts.** The panel, the cards and Vitola's own server texts already fall back from a regional code to its base (`es-419` → `es`). Home Assistant's loader does not: it reads `translations/<its language>.json` and then English, never the base language (checked in `homeassistant/helpers/translation.py`). So `translations/es-419.json` is a byte-for-byte copy of `es.json`, written by `npm run texts` (`REGIONAL` in `scripts/backend-texts.mjs`), never edited by hand; a test and CI check the copy is current. `strings/` needs no copy.
- **German is one language, `de`,** in the informal "du" form. Home Assistant offers no regional German, so there is no copy to write.
- **French (`fr`), Dutch (`nl`) and Italian (`it`),** decided 2026-12-27: one file set each, since Home Assistant offers no regional variant of them. French says "vous", the other two the informal form, as Home Assistant does.
- **English and Swedish only, so far:** Assist (§6b) answers in English in every other language, since the name-matching rules need each language's articles, gender and plural endings, and only `docs/assist/en` and `docs/assist/sv` exist. The CSV import's guessing of columns and values (§8a) reads English and Swedish headers only; a sheet in another language is mapped by hand in the preview. The blueprints stay English like everywhere.
- **Review:** Spanish, German, French, Dutch and Italian were written without a native speaker on the project. The maintainer set the trade terms in the glossaries below; the README says they are new and asks for corrections.
- **UK English is a partial language, `en-GB`** (built 2026-12-27): it holds only the texts that differ from US English (flavour, favourite, colour, grey, ageing, towards, dialogue; 37 of them), and everything else falls back to `en` key by key. Its panel file is 2.6 kB and its card file 0.1 kB; an `en` user still fetches none. Spelling follows Home Assistant's own `en-GB`. Words cigar smokers in the UK and Australia share with US ones (stick, smoke, ring gauge, sampler, barnyard) stay. Home Assistant offers no other English, so Australian users pick `en-GB`; any other English tag (`en-AU`) falls back to `en`. Assist answers `en-GB` in English, with no files of its own. Dates and numbers already follow HA's locale.
- **A code is written as Home Assistant writes it** (`en-GB`, not `en-gb`), in `CODES`, folder and file names alike: HA's loader reads `translations/<its language>.json` by that exact name, over English. Looking a language up ignores case, in the panel and on the server. In TypeScript the export drops the hyphen (`enGB`).
- **Adding a language:** `i18n/<code>/` with one file per area and an `index.ts`, the code in `i18n/languages.ts`, one entry in `i18n/translated.ts` and one in `i18n/all.ts` (both for the tests), `translations/<code>.json`, `strings/<code>.json`, and the code in `TRANSLATED` in `tests/test_translations.py`, with its allow-list of texts that equal the English. A regional code Home Assistant offers for it goes in `REGIONAL` in both.
- **Adding a partial language** (a regional variant that differs from English in few texts): the same files, holding only the keys whose text differs. An area with no such text gets no file and no line in `index.ts`; there is no `same` list. Mark its entry in `i18n/translated.ts` `partial: true`, and put its code in `PARTIAL` instead of `TRANSLATED` in `tests/test_translations.py`. `translations/<code>.json` and `strings/<code>.json` must both exist, also with only the differing keys. The tests then check that every key exists in English with the same placeholders and plural shape and that every text differs from it; for `en-GB` also that no US spelling is left in what the user sees, so a new English text with one fails until it has its UK version. A full language stays held to every key. A partial language always falls back to English: one based on another language (Austrian German, say) would need more, since the server falls back to the base language but the panel and Home Assistant go straight to English.

**Spanish glossary** (2026-12-26; the maintainer's rules for the terms cigar smokers would notice). Neutral Spanish for Spain, Latin America and the US, in the Cuban/Spanish trade's words. Every Spanish text uses exactly these words. Plain and direct, "tú" form, no exclamation marks, sentence case, "Agregar" not "Añadir".
- **Cigar:** Cigar and stick = puro (never cigarro or tabaco) · Cigarillo = Purito · Line = Línea · Vitola name = Nombre de vitola · Shape = Formato · Ring gauge = Cepo ("cepo 50") · Wrapper = Capa · Binder = Capote · Filler = Tripa · Cap / Triple cap = Perilla / Triple perilla · Pigtail = Rabito · Flag = Bandera · Sweet tip = Perilla endulzada (punta could be read as the foot) · Box-pressed = prensado · Band = Anilla (never Anillo) · Country of origin = País de origen. Shape names stay (Robusto, Toro…), except Pirámide.
- **Strength** = Fortaleza: Suave · Suave–media · Media · Media–fuerte · Fuerte. Body = Cuerpo: Ligero · Medio · Intenso (never Completo). Aroma = Aroma. Retrohale = Retronasal. Finish = Final.
- **Flavor groups:** Terroso, Especiado, Dulce, Frutos secos, Frutal, Tostado, Cremoso, Floral / herbal, Mineral. Tags where a choice was made: soil = tierra, mushroom = hongos, baking spice = especias dulces, cashew = marañón, peanut = maní, dried fruit = fruta deshidratada, toast = pan tostado, char = carbón, grass = hierba.
- **Smoking:** Cut = Corte: Recto · En V · Punch. Light = Encendido: Soplete · Llama suave · Cedro · Fósforos. Draw = Tiro: Apretado · Firme · En su punto · Ligero · Suelto. Burn = Combustión: Pareja · Algo de corrección · Canoa · Túnel. Ash = Ceniza: Escamosa · Media · Firme. Thirds = Tercios: Primero · Segundo · Último.
- **Pairing** = Maridaje.
- **Drinks** (§13.3, checked 2026-12-30): White / Aged rum = Ron blanco / añejo · Rye = Whisky de centeno · Scotch or malt = Whisky escocés o de malta · Peated = Whisky ahumado · Cognac or brandy = Coñac o brandy · Aged tequila = Tequila añejo · Gin = Ginebra · Port = Oporto · Sherry = Jerez · Sparkling wine = Vino espumoso · Dessert wine = Vino dulce · Lager / Ale = Cerveza lager / ale · Strong cocktail = Cóctel fuerte · Long drink = Trago largo · Sour = Sour · Alcohol-free cocktail = Cóctel sin alcohol (these two not checked yet) · Coffee with milk = Café con leche · Smoked tea = Té ahumado · Cola = Refresco de cola · Ginger beer = Cerveza de jengibre · Sparkling water = Agua con gas. Bourbon, Stout o porter, IPA, Mate and Root beer stay. Family: Destilados. "Goes with" = Va bien con.
- **A smoke** (the event, noun) = fumada ("Nueva fumada", "Tienes una fumada en curso"); verbs stay verbs ("Empezar a fumar", "¿Qué estás fumando?").
- **Aging** = Reposo. Rest goal = Meta de reposo. "Añejamiento" is only for long-term aging, never for resting. States: Fresco · En reposo · Listo · Fumar pronto · Pasó su mejor momento. Ready to smoke = Listo para fumar. Time rested = "3 semanas de reposo". Smoke-by window = período para fumar (never ventana).
- **Stock** = existencias. Packaging = Presentación: Suelto · Paquete · Caja · Sampler · Regalo. Stock count = Inventario. Shelf / Compartment = Estante · Compartimento. Supplies = Accesorios (never Insumos). Humidity pack = Sobre de humedad.
- **Humidors:** el humidor. Gabinete · De mesa · Tupperdor · Coolerdor · Walk-in. Humidification = Humidificación · Perlas · Humidificador activo. Seasoning = Curado ("curado del humidor").
- **Screens:** Journal = Diario. Review = Reseña; a guest's one-line verdict is "impresión". Smoking with others = Tertulia (never Reunión). Tonight's pick = Selección de la noche. Smoke one (card) = Fumar uno. Wishlist = Lista de deseos (the navigation tab is just "Deseos", so four tabs fit a phone). Settings = Configuración. Default places = Casa (interior) · Casa (exterior). Example place = La terraza.
- **Guest page** (§13.6) = página de invitados; it is "iniciada" and "terminada". Scan the code = escanear el código. The menu = el menú (de invitados). Not on the guest menu = Fuera del menú de invitados. Help me choose = Ayúdame a elegir. TV = televisor.
- **Recovery** (§13.1) = Recuperación; a visit to the humidor = apertura (never visita); left no mark = sin efecto visible.
- **Flavor words that vary by country,** still to confirm: maní (cacahuate), marañón (anacardo), hongos (champiñón, setas). Also fósforos (cerillos).

**German glossary** (2026-12-26; the maintainer's rules for the terms cigar smokers would notice). Every German text uses exactly these words. Concise and modern, "du" form, no exclamation marks; lounge words, not dictionary ones.
- **Cigar:** Line = Serie · Vitola name = Vitola-Name · Shape = Format · Ring gauge = Ringmaß · Wrapper = Deckblatt · Binder = Umblatt · Filler = Einlage · Cap = Kopf · Triple Cap, Pigtail and Flag stay English · Sweet tip = Gesüßter Kopf · Box-pressed = Boxpressed · Cigarillo = Zigarillo · Pyramid = Pyramide · Band = Bauchbinde (never Banderole or Zigarrenring) · Country of origin = Herkunftsland.
- **Strength:** Mild · Mild bis mittel · Mittel · Mittel bis kräftig · Kräftig ("Mild–mittel" on small buttons). Body = Körper: leicht, mittel, voll. Aroma = Duft. Retrohale = Retrohale. Finish = Abgang.
- **Flavor** = Aroma (Aromen); Flavor wheel = Aromarad. Groups: Erdig, Würzig, Süß, Nussig, Fruchtig, Röstig, Cremig, Blumig / kräuterig, Mineralisch. Tags: soil = Erde, toast = geröstetes Brot (not Toastbrot), char = Holzkohle, cream = Sahne, baking spice = Backgewürz, floral = Blüten.
- **Smoking:** Cut = Anschnitt: Gerade · V-Schnitt · Punch. Light = Anzünden: Jetfeuerzeug · Softflamme ("weiche Flamme" in running text) · Zedernspan · Streichhölzer; Butane = Feuerzeuggas. Draw = Zug: Eng · Fest · Richtig · Leicht · Locker. Burn = Abbrand: Gleichmäßig · Leicht korrigiert · Schiefbrand · Tunnelbrand. Ash = Asche: Flockig · Mittel · Fest. Thirds = Drittel: Erstes · Zweites · Letztes. Pairing = Begleitung (Getränke dazu in Stats).
- **Drinks** (§13.3, checked 2026-12-30): White / Aged rum = Weißer / Gereifter Rum · Rye = Rye Whiskey · Scotch or malt = Scotch oder Malt Whisky · Peated = Rauchiger Whisky · Irish = Irischer Whiskey · Aged tequila = Gereifter Tequila · Port = Portwein · Sparkling wine = Sekt oder Champagner (Schaumwein is the word of law and tax) · Dessert wine = Dessertwein · Lager = Lager (nobody orders a Lagerbier) · Strong cocktail = Starker Cocktail · Long drink = Longdrink · Sour = Sour · Alcohol-free cocktail = Alkoholfreier Cocktail (these two not checked yet) · Black / Green / Smoked tea = Schwarztee / Grüntee / Rauchtee · Sparkling water = Mineralwasser. Bourbon, Gin, Ale, Stout, IPA, Root Beer and Ginger Beer stay. Family: Spirituosen. "Goes with" = Passt dazu.
- **A smoke** (the event, noun) = der Smoke, plural Smokes ("Smoke eintragen", "Smoke starten"); verbs stay verbs ("Was rauchst du?"). "Rauchgenuss" is for marketing and onboarding copy only, "Zigarrenrunde" only for a group. A gathering = Runde.
- **Aging:** Rest goal = Reifeziel. States: Frisch · Reift · Rauchreif · Bald rauchen · Fenster vorbei. Time rested = "3 Wochen gelagert". "Rauchreif" always stands next to a cigar, a count or a goal, so it is not misread as Raureif (hoarfrost). Smoke by = Rauchen bis; Smoke-by window = Rauchfenster.
- **Stock:** in stock = im Bestand. Different kinds as a count = Sorten. Packaging: Einzeln · Packung · Kiste · Sampler · Geschenk. Store = Händler. Stock count = Inventur (button: Zählen). Shelf / Compartment = Ebene (never Fachboden, Tablar or Einlegeboden) · Fach. Move = Umlagern. Give away = Verschenken. Written off = abgeschrieben.
- **Humidors:** Humidor, plural Humidore. Schrank · Tischhumidor · Walk-in. Humidification = Befeuchtung: Befeuchterperlen · Aktiver Befeuchter. Humidity pack = Befeuchterpack; "Perlen" and "Packs" in running text. Seasoning = Einfahren ("wird eingefahren"; not Erstbefeuchtung). Humidity = Luftfeuchtigkeit ("Feuchte" on the humidor tile). Offset = Korrekturwert.
- **Recovery** (§13.1) = Erholung; Erholungszeit; a visit to the humidor = Öffnung (never Zugriff or Besuch); left no mark = zeigte keine Wirkung; seal = Dichtung.
- **Screens:** Journal = Rauchtagebuch (the navigation tab is just "Tagebuch", so the tabs fit a phone). Review = Bewertung; Score and rating = Wertung; a guest's verdict = Eindruck. Smoking with others = Gemeinsam rauchen. Blind tasting = Blindverkostung, reveal = aufdecken. Tonight's pick = Empfehlung des Abends. Smoke one (card) = Eine rauchen. Wishlist = Wunschliste. Supplies = Vorräte. Stats = Statistik. Labels = Etiketten. Your palate = Dein Geschmacksprofil. Read-only = Nur lesen. Example place = Terrasse.
- **Guest page** (§13.6) = Gästeseite, starten and beenden. Scan the code = den Code scannen. The menu = die Karte (never Menü, which is a meal), Gästekarte. Help me choose = Hilf mir wählen. TV = Fernseher; phone = Handy.

**French glossary** (2026-12-27; the maintainer's rules for the terms cigar smokers would notice). Every French text uses exactly these words. "Vous" form, as Home Assistant's French, with a no-break space before : ; ? ! and %.
- **Cigar:** Cigar and stick = cigare · Different cigars as a count = références · Line = Gamme · Vitola name = Nom de vitole · Shape = Module · Ring gauge = Cepo · Wrapper = Cape · Binder = Sous-cape · Filler = Tripe · Cap = Tête · Triple cap = Triple coiffe · Pigtail and Flag stay English (never queue de cochon or drapeau) · Sweet tip = Tête sucrée · Band = Bague. Shape names stay, except Pyramide.
- **Strength** = Force: Légère · Légère à moyenne · Moyenne · Moyenne à forte · Forte. Body = Corps: Léger · Moyen · Ample. Flavor = Arôme; Aroma = Parfum. Retrohale = Rétro-olfaction. Finish = Finale.
- **Flavor groups:** Terreux, Épicé, Sucré, Fruits à coque, Fruité, Torréfié, Crémeux, Floral / herbacé, Minéral. Tags: baking spice = épices douces, brown sugar = cassonade, char = charbon de bois, dried fruit = fruits séchés, peanut = cacahuète (Quebec says arachide).
- **Smoking:** Cut = Coupe: Droite · En V · Punch. Light = Allumage: Torche · Flamme douce · Cèdre · Allumettes. Draw = Tirage: Serré · Ferme · Idéal · Souple · Lâche (never Aéré). Burn = Combustion: Régulière · Quelques retouches · En biais (canoeing) · En tunnel. Ash = Cendre: Friable · Moyenne · Ferme. Thirds = Tiers: Premier · Deuxième · Dernier. Pairing = Accord.
- **Drinks** (§13.3, checked 2026-12-30): White / Aged rum = Rhum blanc / vieux · Rye = Whiskey de seigle · Scotch or malt = Scotch ou whisky de malt · Peated = Whisky tourbé · Aged tequila = Tequila añejo · Port = Porto · Sherry = Xérès · Sparkling wine = Vin effervescent · Dessert wine = Vin doux · Lager / Ale = Lager / Ale (never bière ale) · Strong cocktail = Cocktail corsé · Sour = Sour · Alcohol-free cocktail = Cocktail sans alcool (these two not checked yet) · Coffee with milk = Café au lait · Smoked tea = Thé fumé · Mate = Maté · Sparkling water = Eau gazeuse. Bourbon, Gin, Stout ou porter, IPA, Long drink, Root beer and Ginger beer stay. Family: Spiritueux. "Goes with" = À boire avec.
- **A smoke** (noun) = dégustation; verbs stay "fumer". A gathering = rencontre.
- **Aging:** Rest goal = Objectif de repos. States: Frais · Au repos · Prêt · À fumer bientôt · Période dépassée. Smoke by = À fumer avant le. Smoke-by window = période idéale (never apogée, which is a single peak).
- **Stock:** Packaging = À l'unité · Paquet · Boîte · Assortiment · Cadeau. Store = Boutique. Stock count = Inventaire. Shelf / Compartment = Étagère · Compartiment. Supplies = Accessoires (never Fournitures).
- **Humidors:** cave, "cave à cigares" where it is introduced, since a cave is a basement in Quebec. Armoire · Cave de table · Walk-in. Humidity pack = Sachet d'humidité; Beads = Perles. Seasoning = préparation.
- **Recovery** (§13.1) = Récupération; a visit to the cave = ouverture (never visite); left no mark = sans effet visible; seal = joint.
- **Screens:** Journal. Review = Avis; Score = Note, so free-text notes are Remarques. Tonight's pick = Le cigare du soir. Smoke one (card) = Fumer un cigare. Wishlist = Liste d'envies (the tab is just "Envies"). Default places = Maison (intérieur) · Maison (extérieur).
- **Guest page** (§13.6) = page des invités, démarrer and terminer. Scan the code = scanner le code. The menu = la carte (never menu, a set meal). Help me choose = Aidez-moi à choisir. TV = téléviseur.

**Dutch glossary** (2026-12-27; the maintainer's rules for the terms cigar smokers would notice). Every Dutch text uses exactly these words. "Je" form, buttons as imperatives (Bewaar, Annuleer, Voeg toe).
- **Cigar:** Cigar and stick = sigaar · Different cigars as a count = soorten · Line = Serie · Vitola name = Vitolanaam · Shape = Model · Ring gauge = Ringmaat · Wrapper = Dekblad · Binder = Omblad · Filler = Binnengoed · Cap = Kop (never Kap) · Triple cap, Pigtail and Flag stay English · Sweet tip = Gezoete kop · Band = Bandje.
- **Strength** = Sterkte: Mild · Mild tot medium · Medium · Medium tot krachtig · Krachtig. Body = Body: licht, medium, vol. Flavor = Smaak; Aroma = Aroma. Retrohale = Retrohale. Finish = Afdronk.
- **Flavor groups:** Aards, Kruidig, Zoet, Nootachtig, Fruitig, Geroosterd, Romig, Bloemig / plantaardig, Mineraal. Tag: baking spice = speculaaskruiden.
- **Smoking:** Cut = Snede: Recht · V-cut · Punch. Light = Aansteken: Jetflame · Zachte vlam · Cederspaan · Lucifers. Draw = Trek: Strak · Stevig · Goed · Licht · Los. Burn = Verbranding: Gelijkmatig · Iets bijgewerkt · Scheefbrand · Tunnelbrand. Ash = As: Schilferig · Gemiddeld · Stevig. Thirds = Eerste · Tweede · Laatste derde. Pairing = Drankje.
- **Drinks** (§13.3, checked 2026-12-30): White / Aged rum = Witte / Gerijpte rum · Rye = Roggewhiskey · Scotch or malt = Schotse whisky of maltwhisky · Peated = Rokerige whisky · Irish = Ierse whiskey · Aged tequila = Gerijpte tequila · Sparkling wine = Mousserende wijn · Dessert wine = Dessertwijn · Lager = Lager (pils is one kind of it, and it stands next to ale) · Strong cocktail = Sterke cocktail · Long drink = Longdrink · Sour = Sour · Alcohol-free cocktail = Alcoholvrije cocktail (these two not checked yet) · Smoked tea = Gerookte thee · Ginger beer = Gemberbier · Alcohol-free beer = Alcoholvrij bier · Sparkling water = Bruiswater. Bourbon, Gin, Port, Sherry, Ale, Stout of porter, IPA and Root beer stay. Family: Sterke drank, two words as on menus (dictionaries: sterkedrank). "Goes with" = Past erbij.
- **A smoke** (noun) = de smoke, plural smokes (never rookmoment). A gathering = rookavond (never bijeenkomst).
- **Aging:** Rest goal = Rustdoel. States: Vers · In rust · Rookklaar · Binnenkort roken · Rookperiode voorbij. Smoke by = Roken t/m. Smoke-by window = Rookperiode (never Rookvenster).
- **Stock:** op voorraad. Packaging = Los · Pakje · Kist · Sampler · Cadeau. Store = Winkel. Stock count = Voorraadtelling. Shelf / Compartment = Plank · Vak. Supplies = Accessoires (never Benodigdheden).
- **Humidors:** Kast · Tafelhumidor · Walk-in. Humidity pack = Vochtzakje; Beads = Vochtparels. Seasoning = voorbereiden, noun voorbereiding (not acclimatiseren). Butane = Aanstekergas.
- **Recovery** (§13.1) = Herstel; a visit to the humidor = opening (never bezoek); left no mark = geen merkbaar effect; typical dip = typische daling (not gemiddelde: it is a median); seal = afdichting.
- **Screens:** Journal = Rookdagboek (the tab is just "Dagboek"). Review = Beoordeling; Score = Score. Tonight's pick = Tip voor vanavond. Smoke one (card) = Eentje roken. Wishlist = Verlanglijst. "Open Vitola" is the same as in English, on purpose. Default places = Thuis (binnen) · Thuis (buiten).
- **Guest page** (§13.6) = gastenpagina, starten and afsluiten. Scan the code = de code scannen. The menu = de kaart, gastenkaart. Help me choose = Help me kiezen. TV = tv.

**Italian glossary** (2026-12-27; the maintainer's rules for the terms cigar smokers would notice). Every Italian text uses exactly these words. "Tu" form, no exclamation marks, no article directly before a {placeholder}.
- **Cigar:** Cigar and stick = sigaro · Line = Linea · Vitola name = Nome della vitola · Shape = Formato · Ring gauge = Cepo · Wrapper / Binder / Filler = Fascia / Sottofascia / Ripieno (never the Spanish words) · Cap = Testa · Triple cap, Pigtail and Flag stay English · Sweet tip = Testa dolcificata · Band = Anilla.
- **Strength** = Forza: Leggera · Leggera–media · Media · Media–forte · Forte. Body = Corpo: Leggero · Medio · Pieno. Flavor = Aroma; Aroma = Profumo. Retrohale = Retronasale. Finish = Retrogusto.
- **Smoking:** Cut = Taglio: Dritto · A V · Punch (never Foro, the hole). Light = Accensione: Fiamma jet (never Torcia, a flashlight) · Fiamma morbida · Cedro · Fiammiferi. Draw = Tiraggio: Chiuso · Sostenuto · Giusto · Facile · Aperto. Burn = Combustione: Regolare · Qualche ritocco · A canoa · A tunnel. Ash = Cenere: Friabile · Media · Compatta. Thirds = Primo · Secondo · Ultimo terzo. Pairing = Abbinamento.
- **Drinks** (§13.3, checked 2026-12-30): White / Aged rum = Rum bianco / invecchiato · Rye = Whiskey di segale · Scotch or malt = Scotch o whisky di malto · Peated = Whisky torbato · Aged tequila = Tequila invecchiata · Port = Porto · Sparkling wine = Spumante · Dessert wine = Vino dolce · Lager / Ale = Birra lager / ale · Strong cocktail = Cocktail forte · Sour = Sour · Alcohol-free cocktail = Cocktail analcolico (these two not checked yet) · Coffee = Caffè americano (a caffè or caffè lungo is an espresso) · Coffee with milk = Caffè con latte · Smoked tea = Tè affumicato · Alcohol-free beer = Birra analcolica · Sparkling water = Acqua frizzante. Bourbon, Gin, Sherry, Stout o porter, IPA, Long drink, Root beer and Ginger beer stay. Family: Distillati. "Goes with" = Si abbina a.
- **A smoke** (noun) = fumata. A gathering = ritrovo.
- **Aging** = Riposo. Rest goal = Obiettivo di riposo. States: Fresco · A riposo · Pronto · Da fumare presto · Periodo superato. Smoke by = Fumare entro. Smoke-by window = periodo ideale (never finestra).
- **Stock** = scorte. Packaging = Sfuso · Pacchetto · Scatola · Sampler · Regalo. Store = Negozio. Stock count = Inventario. Shelf / Compartment = Ripiano · Scomparto. Supplies = Accessori (never Consumabili).
- **Humidors:** humidor, plural unchanged. Armadio · Da tavolo · Walk-in. Humidity pack = Bustina umidificante; Beads = Perle. Seasoning = Preparazione (not Condizionamento, which sounds like air conditioning).
- **Recovery** (§13.1) = Recupero; a visit to the humidor = apertura (never accesso); left no mark = senza effetto visibile; "calo: 6%", since "del" would have to become "dell'" before 8 and 11; seal = guarnizione.
- **Screens:** Journal = Diario. Review = Recensione; Score = Punteggio. Tonight's pick = Il sigaro di stasera. Smoke one (card) = Fumane uno. Wishlist = Lista dei desideri (the tab is just "Desideri"). Default places = Casa (interno) · Casa (esterno).
- **Guest page** (§13.6) = pagina degli ospiti, avviare and terminare. Scan the code = scansionare il codice. The menu = il menu (degli ospiti). Help me choose = Aiutami a scegliere. TV = TV.

**UK English** (2026-12-27): British spelling only (flavour, favourite, colour, ageing, grey, towards). "Store" stays, and "print dialogue" is spelled as Home Assistant's UK English does.

**Swedish glossary** (the maintainer's, final 2026-12-16, checked with Swedish cigar smokers, for beginners and enthusiasts alike). Every Swedish text uses exactly these words; a new text follows them too. Plain and direct, "du" form, no exclamation marks.
- **Cigar:** Line = Serie · Vitola name = Vitolanamn · Shape = Format · Ring gauge = Ringmått · Wrapper = Täckblad · Binder = Omblad · Filler = Inlägg (not Fyllning) · Cap / Triple cap = Huvud / Trippelhuvud · Pigtail = Grisknorr · Flag = Flagga · Sweet tip = Sötat huvud · Box-pressed = Boxpressad · Cigarillo = Cigarill · Band = Cigarrband · Country of origin = Ursprungsland.
- **Strength:** Mild · Mild–medel · Medel · Medel–kraftig · Kraftig. Body = Kropp. Aroma = Doft. Retrohale = Retrohale. Finish = Eftersmak.
- **Flavor groups** (adjectives): Jordigt, Kryddigt, Sött, Nötigt, Fruktigt, Rostat, Krämigt, Blommigt/örtigt (and Mineraliskt, to match). Tags: caramel = kola, toast = rostat bröd, char = bränt, soil = jord.
- **Smoking:** Cut = Snitt: Rakt · V-snitt · Punch (not Hålslag). Light = Tändning: Jettändare · Mjuk låga · Cederspån · Tändstickor. Draw = Drag. Burn (label) = Glöd (not Förbränning); values Snedbränning (kanot) · Tunnel · Fick rättas lite. Ash: Flagnande · Fast. Thirds = Tredjedelar: Första · Andra · Sista.
- **Pairing:** Dryckesval in stats and filters; "Dryck till" is fine as a conversational label on a review.
- **Drinks** (§13.3, checked 2026-12-30): White / Aged rum = Vit / Lagrad rom · Rye = Rågwhiskey · Scotch or malt = Skotsk whisky eller maltwhisky · Peated = Rökig whisky · Irish = Irländsk whiskey · Cognac or brandy = Konjak eller brandy · Aged tequila = Lagrad tequila · Port = Portvin · Sparkling wine = Mousserande vin · Dessert wine = Dessertvin · Strong cocktail = Spritig cocktail (never stark) · Long drink = Longdrink · Sour = Sour · Alcohol-free cocktail = Alkoholfri cocktail (these two not checked yet) · Smoked tea = Rökt te · Sparkling water = Kolsyrat vatten. Bourbon, Gin, Sherry, Lager, Ale, Stout, IPA, Root beer and Ginger beer stay. Family: Sprit. "Goes with" = Passar till.
- **A smoke** (the event, noun) = Cigarrstund where it reads naturally ("Ny cigarrstund", "Du har en cigarrstund igång"); verbs stay verbs ("Börja röka", "Vad röker du?").
- **Aging:** Rest goal = Lagringsmål (not Vilomål). States: Färsk · Lagras · Mogen (not Vilar / Redo). Ready to smoke = Mogen att röka (plural "mogna att röka" where it means several). Time rested = "lagrad 3 veckor".
- **Stock:** Stick(s) = cigarr(er). Different kinds of cigars as a count (Stats) = Sorter. Packaging: Styck · Paket · Låda · Provlåda · Gåva. Stock count = Inventering. Shelf / Compartment = Hylla · Fack.
- **Humidors:** Skåp · Bordshumidor · Walk-in. Humidification = Befuktning · Fuktpärlor · Aktiv befuktare. Seasoning = Infuktning, verb "fukta in" (not Konditionering).
- **Recovery** (§13.1) = Återhämtning; a visit to the humidor = besök; left no mark = gav inget utslag; typical dip = typiskt tapp (not fall, which reads as "case"); not measured = ej uppmätt (not mätt, "full"); humidity packs = fuktpåsar (never fuktpaket or Bovedapåsar); seal = tätning.
- **Screens:** Journal = Rökdagbok (in navigation; "dagbok" in running text is fine). Review = Omdöme (not Recension), e.g. "Spara omdöme"; a guest's one-line verdict is "intryck", so the two never share a word. Smoking with others = Sällskap. Tonight's pick = Kvällens val. Smoke one (card) = Ta en cigarr. Wishlist = Önskelista. Example place = Altanen.
- **Guest page** (§13.6, not checked yet) = gästsida, starta and avsluta. Scan the code = skanna koden. The menu = menyn, gästmenyn. Help me choose = Hjälp mig välja. TV = tv.

---

## 7. Flavor wheel

A built-in tag set, grouped: **earth** (soil, leather, cedar, oak, hay, mushroom), **spice** (black pepper, red pepper, cinnamon, clove, nutmeg, baking spice), **sweet** (cocoa, chocolate, caramel, honey, molasses, vanilla, brown sugar), **nut** (almond, cashew, peanut, walnut), **fruit** (dried fruit, raisin, citrus, cherry, fig), **roast** (coffee, espresso, toast, char), **cream** (cream, butter), **floral/herbal** (floral, grass, tea, mint), **mineral** (salt, mineral). Users can add their own tags. Each tag carries an intensity 1–3 per third.

---

## 8. Band scan and lookup

- **Band scan (set aside 2026-12-16, then chosen by the maintainer the same day; released in 0.8.0):** photograph the band → Home Assistant's own AI Task reads it → the new-cigar form is pre-filled with suggestions. Vitola ships no AI and calls no outside service itself.
  - **Where:** a "Scan band" button in the new-cigar fields (Add purchase's "New cigar…", "Not from my humidors → New cigar…" when logging a smoke, and any later form that reuses the cigar fields). Not on the edit form of an existing cigar: a scan never changes a saved cigar.
  - **The photo** goes through the normal upload pipeline (resized, re-encoded as JPEG, no EXIF, under `/config/vitola/photos`) as an unattached `band` photo, and is shown as the form's band photo straight away. It becomes the cigar's `band_photo_id` only when the cigar is saved; a cancelled form leaves it to the clean-up of unattached photos (a day). It is kept on every failure, so it can still serve as the band photo.
  - **The call (route checked 2026-12-16 against HA's source and docs):** the documented action `ai_task.generate_data` (home-assistant.io/actions/ai_task.generate_data), called with `return_response`. The contributor docs say other integrations use AI Task through its actions; no Python helper is documented for them, so Vitola does not import `ai_task`. Fields: `task_name` ("Vitola band scan"), fixed `instructions`, `entity_id` (see below), a fixed `structure` (field → `description` + `selector`, optional unless `required`; the data may not hold other fields), and `attachments`, a list of Media-selector items `{media_content_id, media_content_type}`. The answer is `{conversation_id, data}`. AI Task resolves an attachment through `media_source` and only accepts local files, so Vitola has a `media_source` platform (`media-source://vitola/photo/<photo id>`) that resolves a Vitola photo to its file; it browses as an empty "Vitola" folder in Media. hassfest allows importing `media_source` without listing it (it is in its allowed internal set), and AI Task itself depends on `media_source`, so whenever AI Task is loaded the platform is too.
  - **What is asked:** `band_found` (required yes/no: is there a cigar band in the photo), and only what a band can show: `brand`, `line`, `vitola_name`, `wrapper`, `country_of_origin`. The instructions say to copy what is printed, not guess, and leave a field empty when unsure. Size, strength and blend are not asked for (a band rarely prints them). A `vitola_name` that is exactly one of Vitola's shapes ("Robusto", "Double Corona") also fills `shape`; nothing else is mapped.
  - **The answer is untrusted text:** only those keys are read; each must be a string, control characters are removed, whitespace collapsed, and it is cut to 80 characters. Anything else (not a dict, `band_found` false, every field empty, wrong types) counts as "could not read the band". The panel shows it as plain text, never HTML.
  - **Which entity:** Settings → "AI Task entity for band scan": Home Assistant's default (`entity_id` left out, so AI Task uses the preferred entity from Settings → System → AI → "Data generation tasks"), or a picked entity. With the default and no preferred entity set, the only AI Task entity that can read images is used if there is exactly one. An entity counts when its `supported_features` has both `GENERATE_DATA` (1) and `SUPPORT_ATTACHMENTS` (2) and it is not unavailable. A switch "Show Scan band" (on by default) hides it for people who don't want it.
  - **Hidden, not disabled,** when `ai_task` is not loaded, no usable entity exists, or the switch is off. Settings then says in one line what is needed (an AI Task entity that accepts attachments, set up from an AI integration in Home Assistant). `ai_task` stays out of `manifest.json` (§2); the check is at runtime, and a test loads Vitola without it.
  - **Privacy: on the user's click only, no off-by-default switch.** Like "Fill from link", nothing is sent until the user presses Scan band on a photo they just took, and what it goes to is an AI service the user set up in Home Assistant themselves; Vitola makes no outside request. The first time on each device, before sending, the form says: the band photo goes to the AI service set up in Home Assistant (named), which may be a cloud service; Vitola itself sends it nowhere else. Settings says the same next to the entity picker.
  - **Match before creating:** brand + line + vitola name are matched against existing cigars with the same name matching as imports (case, accents, punctuation ignored). Exact matches first, then same brand and line; at most 5. The form offers them ("Use this cigar"); picking one switches the line to that cigar and changes nothing on it. The scan's photo is not attached to an existing cigar.
  - **Suggestions, never saved by themselves:** filled fields carry a "from scan" mark until edited, every field stays editable, only empty fields are filled (what the user typed wins), and nothing is written until the user saves the purchase or smoke.
  - **Failure is quiet:** no entity, a 45 s timeout (a "Reading the band…" line shows meanwhile), an error from AI Task or the service behind it, an answer that does not fit, or no band in the photo: each says "Couldn't read the band" with a short reason, leaves the form as it was, keeps the photo. One call per click, no retries.
  - **`vitola.scan_band`** action: takes `photo_id` (a Vitola photo) or `media_content_id` (any media-source image, e.g. `media-source://camera/camera.x`), optional `entity_id`; returns `{entity_id, suggestions, matches}` and saves nothing. Websocket `vitola/scan_band` (by photo id) and `vitola/band_scan_status` serve the panel.
  - **Untested end to end against a real model** at build time (no AI Task entity was available); tests mock the action.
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

- **Export:** Settings → Export makes one zip: `vitola.json` (every record, with `schema_version`; wishlist entries included, bought ones too) and `photos/` (originals and thumbnails). Also offered without photos, and as two flat CSV files for spreadsheets (stock: one row per holding; journal: one row per review). Downloaded through an auth-required view with a signed path, never from `www/`. Gatherings and guest names are in `vitola.json` and come back on restore; the journal CSV adds `smoked_by`, `gathering` and `with` (the others present) columns (§4c).
- **Restore from a Vitola zip (built 2026-12-16):** Settings → Export → "Restore from a Vitola zip", the export's partner (moving boxes, or starting over). Merging into existing data is later, if asked for. Code: `restore.py`, `websocket_restore.py`, panel `restore-card.ts`.
  - **Only into an empty install.** Empty means: no record in any collection, except the two home places exactly as a fresh install makes them (renamed, given a sensor, or a third place: not empty), photos never attached to a record (uploads the user can't remove; startup deletes them after a day) and imports already undone (history only). Settings must all be at their defaults (a setting changed and changed back is fine). A fresh install has no humidors; one where the user has only made empty humidors is not empty. When not empty, Settings says what is there ("2 humidors, settings changed") and offers no restore.
  - **Upload:** `vitola/restore/start` opens a staging folder under `/config/vitola/import/<id>` (the import's), marked as a restore; the zip goes up in 8 MB pieces through the import's upload view (HA caps a request at 16 MB), with progress. Never served, never under `www/`. Removed when the restore finishes, fails, is refused or cancelled (also when the panel is left), when another restore starts, and at startup.
  - **Checked in full before anything is written, and every problem listed** (up to 50): a zip (not encrypted) holding only `vitola.json` and `photos/<name>.jpg|jpeg|png|webp`; no absolute paths, `..`, backslashes or symlinks; at most 50,000 entries, 256 MB for `vitola.json`, 50 MB per photo, 4 GB in all (read sizes are capped too); `format: vitola-export` and a schema version this Vitola knows. A file from a newer schema is refused with "update Vitola here first". An older schema goes through the store's own migration (`VitolaStore._async_migrate_func`, the same steps a normal load runs), then the same defaults a load fills in. Every record of a collection with a model (`models.py`) is validated by it and by the manager's own record checks (shelves, compartments); every link is checked: any `<thing>_id` / `<thing>_ids` field whose `<thing>s` is a collection, a photo's `parent_collection`/`parent_id`, and the same fields inside the objects of a record's list fields, one level down (a give-away's `gathering_id`/`guest_id`, a write-off's `count_id`, a gathering's people lines). A stock count's own record of the time (its humidor, shelf, rows, differences and changes) is kept as recorded and not checked, since it may name things deleted since; an open count comes back open and carries on, because holdings keep their ids. Sticks sit on shelves their humidor has; the sum rule holds for every purchase (`check_stock`, so new counts added to it are covered); every photo decodes as an image (the upload pipeline's `open_image`, never the extension) and each photo belongs to one record at most. Nothing lists collections or fields by hand: a collection added to `COLLECTIONS` is restored, and its links checked, without touching the restore.
  - **Repaired, not refused, and said in the preview:** a photo record whose file isn't in the zip (an export without photos) is dropped and every link to it cleared, as deleting a photo does; a missing thumbnail is made again from the photo; files no record points at are skipped and counted; a link to a photo that no longer exists is cleared (Vitola before 0.8.0 left a purchase's receipt and box photos unattached, so startup deleted them and left the link), and a photo a record lists but that isn't attached to it is attached; a wishlist entry's link to a purchase deleted since is cleared. Links kept in settings (tag links: a tag id to a humidor, shelf, cigar or box) that point at nothing are kept as stored and listed; Vitola shows such a link as gone, as it does for one whose target was deleted.
  - **Preview** (`vitola/restore/preview`, writes nothing): when and by which Vitola the export was made, whether it is migrated, how many of each record, sticks and photos, whether settings come along, and everything above that is dropped, made again or cleared. Nothing is written until the user presses Restore.
  - **Apply** (`vitola/restore/apply`): checks everything again (the install must still be empty), writes the photos to a staging folder next to the photo folder, then swaps the photo folder and the records and saves at once. If anything fails, the install is left as it was (still empty) and staged files are removed. Ids are kept as in the file, so links, NFC tags, labels and automations that hold an id keep working. One restore at a time. Settings then shows when the data was restored and from which export (`restored`, kept beside the collections, never exported). No "Undo restore": the install was empty; to go back, start over.
  - **Not restored as it was, and why:** links to Home Assistant entities (any `*_entity` field: a humidor's or place's sensors, the weather entity) are kept as stored, and those this Home Assistant doesn't have are listed in the preview as "not found here, check them", never dropped. A live smoke session running at export time lands as a review, closed the way Vitola closes one left running (no duration, no conditions, auto-closed; its stick had already left stock, so the sum still holds; the review keeps the session's id and photos). "Ready to smoke" is marked as told for every purchase already past its goal, so a restore doesn't set off one event per old box; a restore fires no `event.vitola_activity` events at all. User ids (any `*_by` or `user_id` field, also a gathering's people lines) are kept; users who aren't on this Home Assistant show as unknown, and the preview offers "this was me" per such user, which makes those records the restoring user's. A gathering from the last 24 hours is offered to join only to users with no smoke in it, as always: once the old user's records are claimed, it isn't offered to them again; unclaimed, the restoring user is a new person to it.
  - Admin not required, like export and import; a read-only user (§3a) can't restore.
- **Import from a CSV file (built 2026-12-16):** Settings → Import → "From a CSV file". A stock list or a smoking journal from a spreadsheet, another app or Vitola's own CSV export. Code: `csvsheet.py` (reading and guessing, no HA), `csvimport.py` (preview and commit), panel `csv-import-view.ts`. Same staging folder, upload view, all-or-nothing write and undo as the My Humidor import.
  - **One file, one kind:** stock (one row = sticks of one cigar) or journal (one row = one smoke). The kind is guessed (a score or smoked-date column and no count column is a journal) and can be switched; switching guesses the columns again.
  - **Reading:** UTF-8 with or without BOM, UTF-16 (Excel's "Unicode text"), else Windows-1252/Latin-1. Delimiter from the header line: `,`, `;` or tab, whichever occurs most outside quotes; Excel's `sep=;` first line is honoured. The first non-empty row is the header; empty rows are skipped. **Caps:** 5 MB, 5,000 rows, 200 columns, each refused with a message saying to split the file (the panel checks the size before sending).
  - **Fields.** Cigar (both kinds): cigar name (brand and line in one text, split as My Humidor names are, used only when there is no brand column), brand, line, vitola name, shape, size (`6 x 52`), length, ring, wrapper, country, strength. Stock: sticks, price per stick, price total, currency, bought on, into humidor on, store, humidor, shelf, box code, box date, rest goal, rest goal unit, notes. Journal: smoked on (date and optional time), score, score scale, notes (the summary), minutes, drink, kind of drink (§13.3), place, would buy again, favorite, first/second/final third notes. Only brand (or cigar name) is required. Each column serves one field.
  - **Guessing the mapping** from header names, English and Swedish, compared ignoring case, accents and punctuation ("Längd (mm)" = "langd mm"). Vitola's own `stock.csv` and `journal.csv` column names are among them, so its exports map in full with no change (a test). The preview shows every field with the column picked and an example value; the user changes any of them.
  - **Options, detected and changeable:** decimal mark (comma when more number cells read as `12,50` than `12.50`; spaces and the other mark are thousands separators; currency signs are ignored), date order (year first when the first part has four digits; else day first if any first part is over 12, month first if any second part is; else month first when most dates use `/`, day first otherwise), length unit (a header ending in "mm" or "in"/"tum", else per value: under 12 is inches; `6 1/2`, `6½"`, `15.2 cm` and `152 mm` read too), score scale (a score-scale column per row as Vitola's journal writes it, else 5, 10 or 100 from the highest score; `4/5` or `88/100` in a cell carries its own scale), rest-goal unit when the file has no unit column (months).
  - **Values:** shapes read as imports already do (`shape_of`: slugs, shape words, factory names); with no shape column a shape word or factory name in the vitola name picks the shape. Strength reads English, Swedish (mild, medel, medel–kraftig, kraftig, lätt, stark) and 1–5. Yes/no/maybe in English and Swedish. A value that can't be read (a length of 0.5, a date like 31.02.2025, an unknown strength) is left out and the preview says which; the row still imports. A row with no brand or with a count that is not a whole number of 1 or more can't be ticked.
  - **What each row makes.** Stock: one purchase (`packaging: single`, `quantity` = the sticks, price total = per-stick × sticks when per stick is given, else the total; the row's currency, else the one picked once; bought on → `received_on`, and `into_humidor_on` unless its own column is mapped; rest goal as the file says, no goal chain) and one holding. With no count column each row is one stick. Journal: one review not taken from stock, `smoked_by` the importing user, a date with no time at noon in HA's time zone, no conditions. Stores and places are matched by name to existing ones, else made (a store with the default kind, a place indoor and away); the preview lists the new ones.
  - **Where sticks go:** with no humidor column the user picks one humidor (and shelf) for every row, or a new humidor with a name. With a humidor column each name in the file is sent to an existing humidor (matched by name) or a new one, as My Humidor boxes are. A row's shelf is used when its humidor has a shelf by that name; otherwise the shelf picked for that humidor (or none). A new humidor is made with the shelves the file names for it.
  - **Cigars:** rows with the same brand, line and vitola name (case, accents and punctuation ignored) are one cigar. It reuses an existing cigar with the same three; when the file has no vitola name, the one existing cigar of that brand and line, if there is exactly one. The preview lets the user pick another cigar or correct a new one's brand, line, vitola name and shape. On an existing cigar only empty fields are filled (shape, length, ring, strength, wrapper, country), listed in the preview.
  - **Duplicates** start unticked, as for My Humidor: a stock row of a cigar that already has sticks, a smoke of a cigar already reviewed that day. "Tick all" toggles every importable row. The panel draws the first 300 rows; the rest are imported as ticked.
  - **Undo** as for My Humidor; the import is recorded in `imports` with `source: "csv"`, and stores and places it made are removed too, unless a purchase or smoke added since uses them. Settings shows each import's source.
  - **Round trip:** Vitola's own stock and journal CSVs import back with the mapping guessed right and the same counts of humidors, cigars, sticks and reviews (a test). A stock row is one holding, so a purchase split over two shelves comes back as two purchases; how many were bought (the `bought` column) is not read back, only what is left. Photos, flavors, conditions, gatherings and who smoked it are not in the CSVs; the zip restore is for moving everything.
- **Presets for other apps** are built from real export files, never guessed. **Cigarino (checked 2026-12-16):** the app shows no data export anywhere public (its site, support page, App Store notes and privacy policy; the only export named is a PDF of statistics). Its site offers a blank inventory spreadsheet template, which it says does not describe the app's own fields, so it is no export format; its English headings happen to be guessed by the generic mapping anyway. No preset: the manual CSV mapping covers Cigarino until someone sends a real export file.
- **My Humidor (iPhone) backup, read from a real backup 2026-12-16.** It is JSON, not CSV, version `"2.0"`: one `humidor-backup-metadata-<ts>.json` (`version`, `timestamp`, `includeImages`, `totalItems` and `chunks` per type) plus `humidor-backup-<type>-chunk-<n>-<ts>.json` files for the types `boxes`, `humidor` and `cigars`. Each chunk is `{metadata: {version, timestamp, itemType, chunkIndex, totalChunks, includesImages}, data: [...]}`. Photos sit inside the rows as base64 in `imageData` (a list, in step with the JSON-encoded file-name list in `image`; JPEG, WebP or GIF; one photo can be ~2 MB of text, so a backup with photos runs to tens of MB). Rows without a photo have `image: "[]"` and no `imageData`. The user picks all the files at once (or a zip of them). Vitola checks the metadata's counts against what it found and refuses an incomplete set.
  - `boxes` (`id`, `name`, `size`, `image`) are humidors: each box is its own climate, even when two are built into one piece of furniture. My Humidor has no shelves, so in the preview the user sends each box either to an existing Vitola humidor (and, if they want, one of its shelves) or to a new humidor (`name`, `capacity = size`, no shelves). Sticks with no shelf picked sit in the humidor outside any shelf and can be moved later.
  - `humidor` rows are stock: `cigarName`, `quantity`, `dateAdded`, `price`, `cigarLength`, `boxCode`, `boxDate`, `comments`, `humidorId` (a box `id`, as a string), `strength`, `agingGoalMonths`, `image`/`imageData`. Each row becomes one purchase (no store, `packaging: single`, `quantity` = the row's count, `price_total = price × quantity`, the currency the user picks once since the file has none, `received_on` and `into_humidor_on` = `dateAdded`, box code and date, comments into notes, `agingGoalMonths` (when above 0) into `aging_goal` in months, shown in the preview) and one holding in the box's humidor/shelf. The count is what is left now; the file does not say how many were bought. The photo becomes a cigar photo.
  - `cigars` rows are smokes (reviews): `cigarName`, `dateSmoked`, `overallRating` plus `drawRating`, `appearanceRating`, `burnRating`, `aromaRating`, `tasteRating` (1–5 in half steps), `review`, `cigarLength`, `formType` (`basic`; the detailed form also fills `blend`, `visualNotes`, `coldDraw`, `firstThird`, `secondThird`, `lastThird`, `smokingDuration`, `construction`, `purchaseLocation`, `strength`), `image`/`imageData`. Each row becomes a review not taken from stock: `started_at = dateSmoked`, `score = overallRating × 20`, `review` into the summary, the thirds into the per-third notes, `smokingDuration` into `duration_min` when it is a number. The five sub-ratings go into the notes as text, because Vitola's draw is tight-to-loose, not a grade. The photo becomes a smoke photo. No place is set.
  - **Cigars** are made from the distinct `cigarName` values across both files, and the same name is one cigar. The name is one free-text string, so the preview shows a brand/line split for each name and the user corrects it: the guess is a known multi-word brand at the start (My Father, Drew Estate, Arturo Fuente, Rocky Patel, Perdomo, Oliva…) or else the first word. Names that match an existing Vitola cigar reuse it. `cigarLength` is a slug (`robusto`, `toro`, `churchill`, `gordo` map to the same shape; `double_toro` → `gordo` with "Double Toro" as the vitola name) or free text: then shape `other`, the text as the vitola name, and a `6.2"x44`-style size read into length and ring. When the text names more than one shape, the last wins ("Corona (Lonsdale)" is a lonsdale).
  - **Nothing already in Vitola is overwritten or removed** (this holds for every import, CSV too). An import adds records, and on records that already exist (a humidor a box is sent to, a cigar a name matches) it fills only fields that are empty: a humidor's capacity; a cigar's shape, length, ring, vitola name, strength; a cigar photo only when the cigar has none. A field that has a value keeps it, even when the file says something else. Shelves, compartments, sensors and targets are never touched. The preview lists each field it will fill.
  - **Duplicates are caught before writing.** People moving over have often already typed some of the same things into Vitola. The preview has a tick box per row, and rows that look already there start unticked, with the reason shown: a review of the same cigar smoked on the same day as an existing review; a stock row for a cigar that already has sticks in Vitola. The user can tick them back on. Nothing is written until they press Import.
  - **Undo:** every record an import makes carries its `import_id`. "Undo import" in Settings removes exactly those records and their photos and empties the fields it filled on existing records (only where they still hold the imported value), all or nothing, and is refused if any of them has since been used or changed (sticks smoked, given away or moved, any imported record edited, a purchase or review added to an imported cigar or humidor), saying which.
  - An import fires no `event.vitola_activity` events (a backup of 30 purchases is not 30 new purchases), and never ticks wishlist entries off.
  - Test fixtures are synthetic files with this layout, never a real backup (real ones hold people's photos and notes).
- Large zips go up in chunks (HA caps a request at 16 MB), for an import and for a restore.

---

## 8b. Print list and review cards (decided 2026-12-16)

Two ways to hand something to another person with no service in between: a printout or a file made on the user's own box and phone. **Vitola itself shares nothing and uploads nothing.** Both read what the panel already has; there are no new stored fields, no server code and no outside requests (no fonts, scripts or libraries from anywhere). The user decides where the file or paper goes. This is not the "social features or sharing" of §1's non-goals: there is no account, feed, link or upload, only a file the user hands over themselves.

**Print list** (Humidors screen → "Print list", and Settings → Export → "Print list"):
- What is in stock, from the humidors picked (all by default; archived ones never). Three styles:
  - **Where it is:** by humidor, then shelf and compartment in the humidor's own order, then sticks on no shelf. A list for the humidor door.
  - **By brand:** a collector's master list, one row per cigar wherever its sticks are, with the locations in one column. Brands match ignoring case and accents, as everywhere else ("Padrón" = "Padron").
  - **Menu:** brand, cigar, size, wrapper, strength and the user's own average score, set like a restaurant menu. Never prices, counts, dates or locations.
- Columns to pick: size, wrapper, strength, count, location (brand list only), date in, how long rested, my average score; thumbnails on or off; a title (each style has a default) and a date line.
- **Prices are off by default** and never in the menu. When on: price per stick (averaged over the sticks in that row, one figure per currency) and in the totals the value at purchase price **per currency, never added across currencies**, plus how many sticks have no price. Totals always give sticks and distinct cigars (not on the menu).
- The choices are remembered per HA user in this browser (local storage), nowhere else.
- The list is its own HTML document with its own print stylesheet, shown in an iframe: the preview is the page that prints, the styles stay inside that iframe (they cannot clash with any other print stylesheet), and HA's sidebar and header are not on the paper. Black on white whatever the HA theme; no page size is forced, so A4 and US Letter both fit (checked in Chrome's print-to-PDF at both). Rows never split across pages, and a heading stays with its first row. The title and column names repeat on each page and page numbers print where the browser supports it (see the table). Several hundred rows build in tens of milliseconds; nothing is paged or drawn in script.
- "Save as file" makes the same list as one `.html` file with the thumbnails inside it (small JPEGs, no signed links, so the file works anywhere and gives nobody access to HA). "Share file…" hands that file to the system share sheet where the browser can do that.

**Share as image** (a review → "Share as image"; a cigar's reviews → "Share"):
- One JPEG drawn on a canvas on the device: the cigar's name and size, the score on the user's scale, the date, a photo (the review's, else the cigar's; another can be picked, or none), the top flavors across the thirds, the summary (fits what room is left, cut only between words with "…"), the drink it was paired with, and a small "Vitola" mark. **Square** (1080 × 1080) or **tall** (1080 × 1920, for stories); **light** or **dark**, fixed colours that do not follow the HA theme. Shape and style are remembered in this browser.
- For a cigar: name, size, wrapper, origin, strength, the average score and how many reviews it averages, and the top flavors across them.
- **Private by default, because this picture leaves the house.** Where it was smoked (the place's name only), the weather and temperature, and who smoked it are each a tick box, **off every time** the screen opens and for each review (not remembered). Never on the card: coordinates, humidor names, prices, stores, and any notes other than the summary (pairing notes and per-third notes stay out; the drink's name is shown). Who smoked it is the name of the person entity linked to that HA user; when there is none the tick box is not offered.
- Names wrap, then shrink within limits, then trim at a word ("…"). System fonts only, so accents ("Padrón", "Söder") render as typed.
- Photos come through the signed-path photo view (§3), fetched as a blob: same origin, so the canvas is never tainted. A photo that does not load is left out and the card is laid out without it, with a note saying so.
- The image carries no metadata: the canvas encoder writes a JFIF header and an sRGB colour profile, no EXIF, no GPS, no text. The preview *is* the file: the same blob is shown, shared and saved. File name: `vitola-<cigar>-<date>.jpg` in plain ASCII.
- Getting it out, in this order: **Share…** (Web Share API with the file, shown only when `navigator.canShare({files})` says yes); **Save image** (a normal download link to the image); on iPhone and iPad, press and hold the picture to save it to Photos.

**What works where** (checked 2026-12-16 against the companion apps' source, WebKit and MDN's compatibility data; not yet on a real phone):

| | Print list | Save as file | Share (file) | Save image | Hold to save |
|---|---|---|---|---|---|
| HA app, iPhone/iPad (WKWebView) | No: WKWebView ignores `window.print()` unless the app adds it, and the HA app does not. Print is hidden there | Yes on iOS 17+ (the app's download sheet: Share, Files) | Yes (WKWebView shows the share sheet, iOS 14+); the first choice there | Yes on iOS 17+ | Likely (WebKit's menu is not turned off); not tested |
| HA app, Android (Android WebView) | No: Android WebView does not print from script, and the app adds nothing. Print is hidden there | Yes, through the app's download manager (the file name may be lost on older app versions) | No: Android WebView has no Web Share; the button is not shown | Yes (same download path) | No |
| Safari on iPhone, Chrome on Android (outside the app) | Yes, the system print dialog (also "Save to PDF") | Yes | Yes | Yes | iPhone yes |
| Desktop Chrome / Edge | Yes; page numbers and repeated headers | Yes | Yes on Windows, ChromeOS and macOS (Chrome 128+); Linux not stated | Yes | — |
| Desktop Safari | Yes; no page numbers and the header does not repeat on each page (WebKit bug 17205) | Yes | Yes | Yes | — |
| Desktop Firefox | Yes; header repeats, no page numbers from the page (the browser's own footer can add them) | Yes | No (not supported); the button is not shown | Yes | — |

In the phone apps the print screen says so and offers Save (and Share on iPhone), to open the file in Safari or Chrome and print from there, or to open Vitola in the phone's browser and print there.

---

## 9. The panel (screens)

1. **Humidors** — one card per humidor: live humidity / temperature (red when out of range), stick count, shelves (and their compartments) with what's on them. "Last counted 3 months ago". Tap a cigar → cigar page. The humidor's "Count" button starts or resumes a stock count (§9g). A one-line stability figure for the last 7 days; "Climate" opens the humidor's graph (§5a), and "Pause alerts" beside it turns the humidity alert off for a while (§13.2). A **What should I smoke?** button opens the picker (§9c). **Order** (decided 2026-12-16): a "Sort" choice above the cards, **My order** (the default) / **Name** (A–Z) / **Size** (capacity, largest first; humidors with no capacity after those with one, by name). In My order a **Reorder** link turns the cards into a short list with Up and Down buttons (no drag, so it works one-handed and with a keyboard); each tap saves. Both are household settings, like the rest of Settings: `humidor_sort` (`custom` / `name` / `size`, default `custom`) and `humidor_order` (humidor ids; humidors not in it, such as new ones, come after it in the order they were added, and ids of deleted humidors are ignored). The same order is used wherever the panel lists humidors to pick from. No storage migration (a setting with a default). **Search and folding** (decided 2026-12-27, from a Reddit question about a shelf with 400 cigars): with 10 or more different cigars in stock, a search box sits above the filter. Every typed word must be in the cigar's brand, line, vitola name, wrapper, country or tags, ignoring case and accents. While searching, All shows each humidor with a match as its name and only the matching lines with their shelf and compartment (no climate, counting or buttons), and folds are ignored; Ready to smoke and By rating are filtered the same way. The text is kept while the page is loaded, so opening a cigar and coming back keeps the results. A shelf's name (or "Cigars" in a humidor without shelves) folds it, compartments included, and a folded shelf shows its stick count; **Fold all** / **Unfold all** is beside the search box. Folds are kept in the browser per user, not in Vitola's storage, and a label or tag link always opens its shelf. **Photos** (2026-12-16): the humidor form has a Photos section (`photo_ids`, kind `humidor`, already in the data model); the first photo shows small on the humidor's card and opens full size on a tap.
2. **Cigar page** — photos, band, specs, holdings (where and how many), purchase history, aging ("resting 14 months") and the climate each purchase rested in (§5a), all reviews with average score. Each purchase can be edited (store, order number, link, packaging, price, currency, dates, box, gift, notes) or deleted. Its cigar and stick count are not edited there: the count follows the sticks and is fixed from the holding. The band photo (else the first cigar photo) is the cigar's thumbnail in humidor lists and on journal rows without a photo of their own.
3. **Add purchase** (a whole order) — store, order number, dates once; then per cigar: paste link → store fills in; pick or create cigar (or scan band); packaging, packs × sticks per pack, price; place sticks in humidor/shelf/compartment or mark some given away (to whom); "Add another cigar" for the next line; photos.
4. **Smoke / review** — pick from inventory (or "not from my humidor"); place + setting; conditions fill in; thirds; score; photos. Saving decrements the holding. Or start a live session instead (§9d). Under the drink, the kinds that go with the cigar (§13.3).
5. **Journal** — reviews list, filter by brand, score, place, date; favorites; "with <person>" (§4c). A gathering is one entry (title or place, who, how many sticks) that opens to the **gathering page**: everyone's sticks side by side (who smoked what, each score, guests' verdicts apart) and, when two or more smoked the same cigar, their flavors per third compared. A review in a gathering shows who else was there. Open gatherings from the last 24 hours the viewer hasn't joined show at the top with "Add my smoke". A review can be turned into an image to share (§8b).
6. **Settings** — who can edit (admins only, §3a), score scale, cigar length unit (same as Home Assistant / millimeters / inches, Q3), flavor tags, privacy switches, weather entity, band scan (show it, which AI Task entity), guests' names (rename, merge, remove; §4c), drinks and their kinds, and whether suggested drinks may have alcohol (§13.3). Export also offers "Print list" (§8b).
7. **Stats** — figures and graphs about the collection, the smoking, taste, money and aging (§9b). The tabs are Humidors, Journal, Wishlist, Stats, in that order.
8. **Wishlist** — its own tab (§9e).
9. **Print list** and **Share as image** — §8b.
10. **Labels** — QR labels to print and Home Assistant NFC tags to link (§9f). From Settings, and from a humidor's card ("Labels").
11. **Supplies** — packs, beads, butane and the rest, with − and + per row (§4d). From the Humidors screen and Settings.

### 9a. Dashboard cards

`custom:vitola-humidor-card`, a small separate JS file the integration registers for every dashboard (`frontend.add_extra_js_url`) and lists in the card picker. Options: humidor, show shelves (default on), show humidity and temperature (default on). It shows the humidor's name, live humidity and temperature (red when out of range; while the alerts are paused, the normal colour and a line saying until when and why, §13.2), stick count, and per shelf (and compartment) the cigars with their counts and thumbnails. Tapping a cigar opens the Vitola panel on its page. Read-only; it uses the panel's websocket commands, so any HA user can see it. The card editor has a humidor picker.

**Menu card** (`custom:vitola-menu-card`, 2026-12-30, §13.6): the guest page's menu for a tablet that is signed in. Options: title, humidors, `min_sticks` (default 1), pictures (default on), `show_score` (default off). No link, code or picker, and no guest page has to run.

*Built 2026-12-16.* Beyond the above: an optional title (default: the humidor's name), a switch for the cigar pictures (default on), and with no humidor picked the card shows the only humidor when there is one. A "Vitola" link in the header opens the panel. Every card on a page shares one data load and one change subscription; the file (all eight cards) is about 140 kB, apart from the panel's bundle, and loads only after Vitola is set up. Example:

```yaml
type: custom:vitola-humidor-card
humidor: <humidor id, picked in the editor>
show_shelves: true
show_climate: true
show_photos: true
```

**More cards (built 2026-12-16).** Three more cards live in the same file (`vitola-card.js`) and work the same way: read-only, the panel's websocket commands, the one shared data load and change subscription, a visual editor with pickers (no YAML needed), a name, description and preview in the card picker, the HA theme (light and dark), phone width, and a plain message when Vitola is not set up. Every tap goes into the panel; no card writes anything.

- **Last review** (`custom:vitola-last-review-card`): the newest review, or the newest few. Each row shows a thumbnail (the review's first photo, else the cigar's), the cigar's name, the score on the user's scale, the date, the place and the first line of the summary. Options: `title` (default "Last review"), `count` (1–10, default 1), `only_mine` (only the reviews the viewing HA user smoked, by `smoked_by`; default off: the household's), `show_photos` (default on). Tapping a row opens that review in the panel. With none: "No reviews yet" (or "You have no reviews yet").
- **Tonight's pick** (`custom:vitola-pick-card`): one suggestion from the picker (§9c, `vitola/suggest`): thumbnail, name, where the stick is (humidor · shelf · compartment), the score badges and the picker's reason line. Options are the picker's own filters, set once in the editor: `title` (default "Tonight's pick"), `humidors` (ids; none = all), `minutes` (45 or 75; unset = any length), `strength` (list), `ready_only`, `preference` (`liked` / `new`), `include_last`, `show_photos`. **Stays put through a day:** the card asks for the ranked list (not "Surprise me") and shows one of the top five, picked from the date and the options, so a dashboard refresh shows the same cigar and tomorrow may show another of the best ones. **Another** steps down the ranked list (and wraps); the step is kept in the browser for that day and those options. Tapping the cigar opens its page; **Smoke this** opens the panel's Log a smoke form for that exact stick (the same route as the picker's button). When nothing fits it shows the picker's own message ("Nothing fits under 45 min; without that answer, 4 would"); with nothing in stock it says so.
- **Smoke one** (`custom:vitola-smoke-card`): a short list of what is in stock, one row per cigar with its stick count, and a **Smoke** button per row that opens the panel's Log a smoke form for one stick of it: the same stick the picker would choose (best aging state, then the oldest purchase). Options: `title` (default "Smoke one"), `humidor` (unset = all), `rows` (default 5), `sort` (`recent`: the cigars smoked most often in the last 90 days first, then the most recently smoked, then by name; `name`: A–Z), `show_photos`. Tapping the name opens the cigar page. With nothing in stock: "Nothing in stock".
  - *Why a link and not a one-tap smoke:* a button on a wall tablet or phone dashboard is easy to tap by accident, and taking a stick out of stock has no undo from the card. So the card opens the form, where the user confirms (and can log the review); saving there takes the stick out, as everywhere else.

```yaml
type: custom:vitola-last-review-card
count: 3
only_mine: true
```

```yaml
type: custom:vitola-pick-card
title: Tonight's pick
minutes: 75
strength: [medium, medium_full]
ready_only: true
```

```yaml
type: custom:vitola-smoke-card
rows: 5
sort: recent
```

*Small fixes (decided 2026-12-21):*
- `rows` (optional, 1–50; unset: every line): at most that many cigar lines over all shelves, then "and 24 more" (cigars, not sticks), which opens the humidor's page. Shelves past the cut are left out.
- `show_ratings` (default off): each line gets the small Published and Yours badges (§9m) before its count.
- **An empty humidor** (no sticks) shows its humidity in the normal colour, not red: an out-of-range reading in an empty box is no alarm about cigars. Its "Empty" line stays; the humidity alert and sensors (§6) are unchanged.
- **Now smoking only while smoking:** no card option. Home Assistant's own card visibility does it (a condition on `binary_sensor.vitola_smoking` being `on`); the card editor's description says so.

```yaml
type: custom:vitola-humidor-card
humidor: <humidor id>
rows: 10
show_ratings: true
```

*Door (Phase 7 batch A):* when the humidor has a door sensor linked and show climate is on, the humidor card shows a small "Door open" mark next to the readings while the door sensor is `on`, live from Home Assistant's state (no history read). The panel's humidor card shows the same mark.

**Three more cards and links on every card (decided 2026-12-19).** Same rules as above: read-only, the shared data load, a visual editor, the HA theme, phone width.

- **Links:** every card's title opens its own screen in the panel, and every card has the "Vitola" link on the right of its header, which opens the panel's main page (Humidors). Title links: humidor card → that humidor's page; Last review → the review (with one) or the Journal (with several); Tonight's pick → What should I smoke?; Smoke one → Humidors; Wishlist → Wishlist; Stats → Stats; Now smoking → the smoke (with one going) or the Journal.
- **Wishlist** (`custom:vitola-wishlist-card`): the entries still wanted, one row each: thumbnail, name, priority (high and low only, as on the Wishlist screen), the published rating and the household's score as small badges under the name (§9m), and how many are in stock. Tapping a row opens the cigar; a **Buy** button opens Add purchase from that entry, as the Wishlist screen's Buy does (left out for read-only users, §3a). Options: `title` (default "Wishlist"), `rows` (default 5), `sort` (`priority`: high first, then newest, the default; `rating`: highest published rating first, unrated last; `newest`), `show_photos`. With nothing wanted: "Nothing on the wishlist."
- **Stats** (`custom:vitola-stats-card`): one `vitola/stats` call for its period, asked again when data changes. A row of tiles (sticks in stock, cigars, smokes in the period, average score in the period on the user's scale, value at purchase price in the main currency), then optionally "Smoke these first" and "Running out" (§9b), at most `lines` each with "and N more". Tiles open Stats; lines open the cigar. Options: `title` (default "Stats"), `period` (`12m` default, `year`, `all`), `show_tiles`, `show_smoke_first`, `show_running_out` (all default on), `lines` (default 3).
- **Now smoking** (`custom:vitola-now-smoking-card`): the smokes going now (§9d), one row each: thumbnail, cigar, time since it was lit (updated every 30 seconds), the third being smoked and, when more than one person has one going, whose it is. Tapping a row opens the smoke. Nothing going: "Nothing lit." (for a card that is only there while smoking, put it in a conditional card on `binary_sensor.vitola_smoking`, §6). Options: `title` (default "Now smoking"), `only_mine` (only the viewing user's smoke; default off, so a shared wall tablet shows everyone's), `show_photos`.

```yaml
type: custom:vitola-wishlist-card
rows: 5
sort: rating
```

```yaml
type: custom:vitola-stats-card
period: year
show_running_out: false
```

```yaml
type: custom:vitola-now-smoking-card
only_mine: true
```

**Pick what each card shows (decided and built 2026-12-27).** Every part of a card has its own switch in a "Show" section of the card's editor, so a card can be as full or as bare as its owner wants.

- **An update changes no card.** An option that is not set means what the card showed before the switch existed. The two parts that are new on the humidor card (the aging badge and the 7-day line) are off unless switched on.
- **A new card starts lean.** The card picker's starting options (`getStubConfig`) leave out the "Vitola" link on every card (the title already opens Vitola), the score badges on Smoke one, and the value on Stats (not everyone wants what the collection is worth on a wall tablet). Everything else starts on.
- **On every card:** `show_link` (the "Vitola" link) and, where the card has pictures, `show_photos`.
- **Scores,** on the cards with score badges (humidor, Tonight's pick, Smoke one, Wishlist): `scores` = `both`, `published`, `yours` or `none`, a drop-down. Unset: `both`; on the humidor card unset follows the older `show_ratings` (so: none). With the household's badge hidden on Tonight's pick, the why line says the score again (§9c).
- **Humidor:** `show_humidity`, `show_temperature` (unset: the older `show_climate`, which still works), `show_sticks`, `show_shelves`, `show_photos`, `show_in_range` (off: "7 days: 94% in range" under the readings, one `vitola/climate/history` call without the series, asked again each hour) and `show_aging` (off: the aging badge on each line, as on the Humidors screen). The door mark shows with either reading.
- **Tonight's pick:** `show_where`, `show_why`, `show_another`, and `show_pairing` (off unless switched on, §13.3): "With: aged rum or espresso", the first suggestion and one without alcohol. **Last review:** `show_score`, `show_date`, `show_place`, `show_summary`. **Smoke one:** `show_count`, `show_where`. **Wishlist:** `show_priority`, `show_stock`, `show_buy`. **Now smoking:** `show_lit`, `show_third` (the time since lit always shows).
- **Stats:** one switch per figure, `show_sticks`, `show_cigars`, `show_smokes`, `show_average`, `show_value` (unset: the older `show_tiles`, which still works), beside `show_smoke_first` and `show_running_out`.
- **The editor moves a card on:** changing one of the new switches writes them out and drops the older option it replaces (`show_climate`, `show_ratings`, `show_tiles`), keeping what was shown.
- **Not offered:** the order of the parts, colours and text sizes. They would crowd the editor, and Home Assistant's themes already do colours.

```yaml
type: custom:vitola-stats-card
show_value: false
show_link: false
```

```yaml
type: custom:vitola-humidor-card
humidor: <humidor id>
scores: yours
show_temperature: false
show_in_range: true
show_aging: true
```

**The 0.20 features on the cards (decided 2026-12-28).** Folding, searching and boxes reach the cards where they fit. All of it is read-only, and an unset option still means the card as it was.

- **Humidor, `show_fold`** (off unless switched on): a shelf's name folds it, compartments included, down to its stick count, as on the Humidors screen (§9, screen 1). The folds are the same ones, kept in the browser per user, so a shelf folded in one place is folded in the other on that device. A folded shelf uses none of the `rows`, and "and N more" leaves its cigars out. A shelf past the cut stays left out, folded or not, and its cigars are counted there. A humidor without shelves has nothing to fold.
- **Humidor and Smoke one, `show_search`** (off unless switched on): a "Find a cigar" box with the Humidors screen's matching. What is typed lasts until the dashboard is left. On the humidor card it shows every matching line with its shelf and compartment, ignoring folds and `rows`, and it works with the shelves switched off: a small card that only answers "where is it?". On Smoke one it searches all that card's stock, not only the rows shown, and lists up to 20 with "and N more".
- **Tonight's pick and Smoke one, `show_box`** (off when unset, on for a new card): "Box · 14 of 20" on a line of its own when the stick to take is in its box. The humidor card has no switch for it: there the text is what tells a box from loose sticks of the same cigar.
- **Smoke one takes loose sticks before opening a box** when the rest is equal, as the picker does (§4, Holding). The card had missed that rule.
- **Not added:** a box on Wishlist (its stock count is there to help decide what to buy), on Stats, or on Last review and Now smoking (those sticks have left the humidor); "Fold all" (a card shows one humidor); a search on Wishlist (a short list, and its screen has the rest).

```yaml
type: custom:vitola-humidor-card
humidor: <humidor id>
show_shelves: false
show_search: true
```

Left out on purpose: no Supplies card (a low supply shows in the panel and the supplies sensors already), no calendar card (Home Assistant's own calendar card shows the Vitola calendar, §6a), and no cards for gatherings, stock counts or Your year, which you start from the panel or use about once a year.

### 9b. Stats

A **Stats** tab (`/vitola/stats`) next to Humidors and Journal. Read-only; everything is computed from records Vitola already keeps, nothing new is stored and nothing is fetched from outside.

- **One websocket command, `vitola/stats`** (`period`: `12m`, `year` or `all`), computed on the server (`stats.py`) and covered by pytest. The panel asks again whenever data changes.
- **Period** applies to the time-based figures: smokes and scores (by the smoke's `started_at`, in HA's time zone), spend (by the purchase's order date, else received, else into-humidor, else created) and taste. The collection and the current rest times are always "now". `12m` is this month and the 11 before it; `year` is since 1 January. Months with nothing show as zero; an all-time span over 36 months is shown per year.
- **Sections:**
  - *Collection:* sticks in stock, distinct cigars, value at purchase price; sticks and value by brand, country of origin, wrapper, strength and shape.
  - *Smoking:* smokes per month, average score per month, most-used places, indoor/outdoor, pairings by kind of drink with their average score, each opening to its drinks as typed (§13.3), smokes from stock vs. from elsewhere (shown once there is one from elsewhere).
  - *Taste:* most-used flavor tags (a review counts once per tag, whatever thirds it is in), average score by brand, wrapper and strength (with how many smokes each is from); blind vs. known scores per cigar, when anything was tasted blind (§4c); average score by kind of drink against the cigar's strength and against its wrapper shade (light, medium, dark), each cell with how many smokes it is from in brackets ("92 (3)", so five columns fit a phone) and a dash under 2, shown once a cell is filled (§13.3).
  - *You and the published ratings* (decided 2026-12-19, §9m): per cigar with a published rating and a scored smoke in the period, the published score against the household's average, at most 10, the largest gap first; and one line over all of them: "On average you score them 3 points under the ratings" (on the 0–100 scale; shown only with at least 3 such cigars). Not shown when no cigar has both.
  - *Money:* spend per month, average price per stick, best value (average score against price per stick, per cigar).
  - *Aging:* how long the sticks in stock have rested (buckets: under 1 month, 1–3, 3–6, 6–12 months, 1–2 years, 2+ years), and average score by how long the stick had rested when it was smoked.
  - *Smoke these first* and *Running out* (decided 2026-12-16), two short lists at the top, always "now" (the period does not apply), each at most 5 lines with one line of why, and how many more there are. Computed in `pace.py`, sent with `vitola/stats` as `attention`, drawn by their own component.
    - *Smoke these first:* purchases with sticks left that are past their window (longest past first), whose window is closing (soonest first), or that have rested far beyond your usual for that cigar (largest first): your usual is the median rest at smoke time of your smokes of it from stock (at least 2), and "far beyond" is twice that and at least 90 days more. Why: "Window ended 2 Mar · 3 left", "Smoke by 12 Jan · 5 left", "Rested 1 year 2 months, you usually smoke it at 4 months · 2 left".
    - *Running out:* cigars with sticks left that you score high (an average of 85 or more, 0–100) and that go fast: under about 6 months left at your pace (§4a), or at or under their low-stock threshold. Fewest days left first. Why: "3 left, about 2 months at your pace · you score it 91" (or "at its low-stock mark" with no pace).
- **Money is at purchase price only** (no market value: that would need scraped prices, a non-goal). Price per stick is `price_total / quantity`. A purchase with no price (or a price of 0, as gifts usually have) is left out of money figures and counted as "no price". **Currencies are never added together:** every money figure is per currency (a purchase with no currency is in HA's currency); when there is more than one, the panel has a currency picker and says how many sticks are in each.
- **Scores** come out on the user's score scale. A review with no score counts as a smoke but not in averages. Reviews not tied to a purchase count in smoking and taste, not in aging. Best value ranks cigars by score per unit of price per stick and shows both numbers.
- **Graphs** are drawn by the panel in SVG (columns over time, a line for average score, a dot plot for score against price and rest), in the theme's primary color with its text and divider colors, so light and dark follow the user's theme. No chart library, nothing from a CDN. Breakdowns are labelled bar rows with the number written out, so no figure is told by color alone. Tapping a column or dot shows its value (one-handed at phone width); breakdowns show the top 8 with "Show all".
- **Empty install:** a short "nothing to count yet" card instead of empty graphs; a section with no data says so.
- **Smoking calendar** (decided 2026-12-16): in the Smoking section, one square per day, shaded by how many smokes that day (0, 1, 2, 3+), weeks as columns, month names above, weekday names on the left, a small legend that names the four shades with their numbers (so no count is told by color alone; each square also has its date and count as its title).
  - **Counts what Stats counts:** the same reviews (every review in the household, whoever smoked it, as the rest of Stats), on the same day: the smoke's `started_at` (else `created_at`) as a date in HA's time zone, so a smoke at 00:30 belongs to that day whatever the DST change around it.
  - **Which days:** follows the period. *12 months* is the same span as Stats (the first of the month 11 months back, through today); *This year* is 1 January through today; *All time* shows one calendar year at a time with a year picker (every year that has a smoke, and this year), opening on the latest year with a smoke. Days after today are not drawn.
  - **Weeks** start on the user's first weekday from HA's profile (`hass.locale.first_weekday`); "language default" follows the language (`Intl.Locale` week info), else Monday.
  - **Tap a day:** a short list of that day's reviews under the calendar (cigar, score, place), each opening the review; tap the day again to close it.
  - **Width:** the squares grow to fill a wide card; where a year does not fit (a phone), the weeks scroll sideways under fixed weekday names and open scrolled to the latest weeks.
  - **One websocket command, `vitola/stats_calendar`** (`period`, and `year` for all time), computed on the server (`smoking_calendar.py`): the days with their review ids, the first and last day, and the years with smokes. The panel takes the reviews' details from the data it already has. Read-only, nothing stored. Its own element (`stats-calendar.ts`, `<vitola-smoke-calendar>`); theme colors (the primary color at four strengths over the divider color), so light and dark follow the theme.

### 9c. What should I smoke? (built 2026-12-16)

A picker that suggests a stick from what is in stock now, with the reason, and no AI and no outside requests: it only reads stored data (no new fields, no schema change). Other apps have a randomizer (My Humidor) or recommendations (Cigar Explorer); Vitola already knows where each stick is, how long it has rested, its size and strength, and the user's own scores.

- **Where:** a "What should I smoke?" button on the Humidors screen opens `/vitola/pick`. The ranking runs on the server (`picker.py`), behind the websocket command `vitola/suggest` and the action `vitola.suggest_smoke`, which take the same answers and return the same suggestions as response data (automations, dashboards, voice).
- **The questions,** all optional, answered with taps; each answer narrows what is suggested:
  - **Time** (`minutes`, the time you have): "Under 45 min" = 45, "About an hour" = 75, "90 min or more" = any length. A cigar fits when its estimate is at most that.
  - **Time estimate,** always shown as approximate ("about 60 min"): the median of your own `duration_min` for that cigar when reviews have one; else from its size: **length in inches × ring gauge ÷ 5** (a robusto 5 × 50 is about 50 min, a toro 6 × 52 about 60, a churchill 7 × 48 about 65), rounded to 5 minutes, at least 10. Without a length or ring, the shape's usual size is used (robusto 127 mm × 50, toro 152 × 52, …; none for figurado, culebra, other). With no estimate at all a cigar does not fit a time answer.
  - **Strength** (`strength`, one or more of mild … full, as stored on the cigar). A cigar with no strength does not fit a strength answer.
  - **Humidors** (`humidors`, ids; the action also takes names). Shown only with more than one humidor. Archived humidors are never searched.
  - **Only ready to smoke** (`ready_only`): leaves out fresh and resting purchases (§4a). Purchases with no rest goal count as allowed, and the panel says so.
  - **Something I know I like / something new** (`preference`: `liked` / `new`). Liked: a review of that cigar marked favorite or "would buy again: yes", or an average score of 85 or more (0–100). New: no review of that cigar yet.
  - **Include last sticks** (`include_last`, off by default): a cigar with one stick left in all of stock is left out unless this is on.
- **One suggestion per cigar,** pointing at one stick: within a cigar, the holding of the best aging state (past its window, window closing, ready, no goal, resting, fresh), then the oldest purchase (rest counted as in §4a), so boxes are smoked oldest first; ties by humidor name, shelf, compartment, then id.
- **Ranking** (deterministic, apart from "Surprise me"; with "Something like…", how alike comes first, §9k): 1. aging state: past its window, then window closing (§4a: those are the sticks to smoke before they fade), then ready, then no goal, then resting, then fresh; 2. average score, highest first, cigars never scored after scored ones; 3. rested longest first; 4. name, then id.
- **Each suggestion shows** the thumbnail, name and size, where the stick is (humidor · shelf · compartment), how long it has rested and its aging state, the average score and last smoked date if any, sticks left, the time estimate, and one plain line why: "Ready, rested 14 months · you scored it 91 · about 60 min".
- **Said once** (2026-12-27): on screen and on the Tonight's pick card, the score is only in its badge and the aging state only in the why line. The action and Assist still get the whole line, score included.
- **Surprise me** shuffles everything that fits. **Another** shows the next ones (three at a time in the panel); after the last it starts over. Up to 50 are returned per call (`limit`, `offset`; default 5).
- **When nothing fits** it says which answer ruled everything out: each answer that, dropped on its own, would leave something ("Nothing fits under 45 min; without that answer, 4 would"). If no single answer does, it says the answers together leave nothing. With nothing in stock it says so.
- **From a suggestion:** "Smoke this" opens the Log a smoke form for that stick (the existing review flow; saving takes it out of stock), and tapping the row opens the cigar page.
- Scores and "last smoked" count every review in the install, whoever logged it (the journal is per household today).
- **Something like…** (`like_cigar_id`, added 2026-12-16 with §9k): narrows to cigars at least 50 % alike the chosen one and ranks by how alike first, then by the ranking above; each suggestion adds "82% alike: same wrapper, similar cedar and cocoa". When nothing is alike enough, "without that answer" names it like any other answer.

### 9d. Live smoke session (2026-12-16)

Log a smoke while it happens instead of afterwards.
- **Start smoke:** on a stick in a humidor (cigar page), or from "Log a smoke" with any cigar ("not from my humidor"). One sheet: the place (default: the home place this user smoked at last, else the first home place) and **Start**. `started_at` is now (editable while it runs). A stick from stock leaves stock at start, like saving a review (`stick_smoked` fires), so counts are right while it burns.
- **While it runs:** a bar at the top of every panel screen shows the cigar and the elapsed time; tapping it opens the live view: a big timer, **Second third** and **Final third** (each stamps the time and opens the third just finished for flavors, strength, body and notes), add a photo, and **Finish**. Everything is optional: Start and Finish are the only taps needed.
- **Finish:** `duration_min` is the elapsed time. The review is saved right away with what was captured (place, setting, start, duration, thirds, photos, conditions averaged over the smoke, §5) and the normal review form opens on it for the rest (construction, score, summary; the duration is editable there). A session finished without writing anything more is still a review.
- **Cancel:** deletes the session and its photos, and puts the stick back where it came from (on no shelf if that shelf is gone; refused if its humidor is gone).
- **Left running:** after 4 hours Vitola closes it itself into a review with no duration (marked `live.auto_closed`, which the review page points out), never deleted. Checked again at startup, so a restart doesn't lose it.
- **One per user:** each HA user can have one running; starting a second is refused. Actions called without a user (automations) form their own slot.
- **Actions:** `vitola.start_smoke` (`holding_id`, or `cigar_id` with `from_stock` and optional `humidor_id`; `place_id`, `setting`), `vitola.finish_smoke` (`session_id` optional, `duration_min`, `score`, `summary`), `vitola.cancel_smoke` (`session_id` optional). Without `session_id` they act on the caller's session, or the only one running. All return response data.
- **Events and entity:** `smoke_started` and `smoke_finished` (`outcome`: `finished` / `cancelled` / `auto_closed`) on `event.vitola_activity`, each with the session's summary: `session_id`, `cigar_id`, `cigar`, `place_id`, `place`, `is_home` (the place's home mark; null with no place), `setting`, `started_at`, `smoked_by`, `from_stock`; `binary_sensor.vitola_smoking` on while any session runs (§6), for the user's own automations (lights, fan, do-not-disturb).
- Websocket: `vitola/smoke/start`, `vitola/smoke/update`, `vitola/smoke/mark`, `vitola/smoke/finish`, `vitola/smoke/cancel`; running sessions come with `vitola/data`.

### 9e. Wishlist

A tab beside Humidors and Journal (the least change to the panel's layout; the list is a place you go to, like the journal).
- **List:** per entry the cigar's thumbnail, name, size, the note, priority, *your* average score if you have smoked it, and how many are in stock now. Sort by priority (then newest), date added, brand, or published rating (§9m; highest first, unrated last). The published rating shows as a chip. Phone width, one-handed, HA theme.
- **Buy:** one tap opens Add purchase with the cigar on the first line and the entry's link filled in. Saving the purchase ticks the entry off (§4).
- **Bought:** a "Bought" section under the list (collapsed) with each entry's date; put back on the list, or delete.
- **Adding:** "Add a cigar" on the wishlist (pick an existing cigar or make a new one with the same cigar fields as Add purchase; a pasted product link can use Fill from link, §8, on the user's click only); "Add to wishlist" / "On wishlist · Remove" on the cigar page; on a review whose answer to *would buy again* is yes, an "Add to wishlist" offer (never added without the tap).
- Each entry can be edited (note, priority, link, quantity) or removed.

### 9f. Labels and tags (decided and built 2026-12-16)

A QR label or an NFC tag on a humidor, a shelf or a box that opens the right page in Vitola when scanned. **Scanning only ever opens a page; it never changes stock.** Logging a smoke still takes the normal Log a smoke form and its Save button.

**Deep links.** Every target has a panel path that works opened cold (app closed, or a browser tab not logged in: HA's login keeps the path and query, `redirect_uri` is built from `location.pathname` and `search`, so after login the page opens):

| Target | Path | Gone |
|---|---|---|
| Humidor | `/vitola/humidors/<humidor id>` — that humidor's card on its own | "This humidor is no longer in Vitola", with All humidors |
| Shelf | `/vitola/humidors/<humidor id>/shelf/<shelf name, URL-encoded>` — the humidor, scrolled to the shelf, which is marked | Shelf renamed or removed: the humidor, with a note that the shelf isn't there any more. Humidor gone: as above |
| Cigar | `/vitola/cigar/<cigar id>` (existing) | "This cigar was deleted", with All humidors |
| Box (a purchase) | `/vitola/box/<purchase id>` — the box (what is left, where), **Log a smoke from this box** one tap away, then the cigar page | "This box is no longer in Vitola", with All humidors. Smoked down: the box says none left, the cigar page follows |
| Log a smoke from a box | `/vitola/box/<purchase id>/smoke` — the Log a smoke form with a stick of this box (the first holding left, by humidor and shelf); it opens the form, nothing is taken until Save | None left: the box page. A holding link (`/vitola/review/new/holding/<id>`) whose sticks are gone says so with a way onward |

Shelves have no id, only a name, so a shelf label follows the name: renaming a shelf strands its labels (they land on the humidor with a note). Purchases keep their id after their last stick is smoked, which is why boxes are labelled by purchase, not by holding.

**QR labels.** The Labels screen lists humidors, their shelves and the boxes (purchases) with sticks in stock, each with a tick box, and makes a printable sheet: per label the QR code, the name in plain text (humidor; humidor · shelf; cigar name and box code or date) and a small "Vitola" mark. Printing is the browser's print dialog with a print stylesheet: three sizes (small 40 × 25 mm, medium 60 × 35 mm by default, large 90 × 50 mm), as many per row as fit an A4 or Letter page, dashed cut lines, always black on white whatever the HA theme. Any label can be shown large on screen and saved as a PNG (drawn in the browser).

- *What the code holds* is a link, and the user picks which, with a plain explanation:
  - **Home Assistant app** (default): `homeassistant://navigate/vitola/…`. The companion app's URL handler opens that frontend path, on iOS and Android, wherever the app is set up, inside or outside the home. With several servers set up the app asks which one. Needs the app; a phone without it can't open it.
  - **Web address**: `<address>/vitola/…`, where the address is the one the panel is open on now, or HA's configured internal or external URL (`hass.config.internal_url` / `external_url`) when set. Opens in any browser, but only where that address works (an internal address only at home).
- **No secret in a code, ever.** A label holds only an address the user picked and a panel path: no token, no signed path. Opening it still needs a Home Assistant login. The repo, examples and tests use only `example.org`-style and documentation addresses.
- QR codes are made in the panel by Vitola's own encoder (`frontend/src/qr.ts`, byte mode, versions 1–40, level M), tested module-for-module against the Python `qrcode` library. No outside service and nothing from a CDN.

**NFC tags.** Vitola does not make its own tag system; it uses Home Assistant's tags (Settings → Tags; written and scanned with the companion app, which writes `https://www.home-assistant.io/tag/<tag id>` onto the tag).
- The Labels screen lists HA's tags (`tag/list`) when the `tag` integration is loaded, and links one to a humidor, shelf, cigar or box. Without `tag` the section is hidden with one line saying why. The links are kept in Vitola's settings (`tag_links`, keyed by tag id), so they need no storage migration and go along in exports.
- When a linked tag is scanned (HA's `tag_scanned` event on the bus), `event.vitola_activity` fires `tag_scanned` naming the target (§6), so automations can act on it.
- **Opening the page.** A tag scan by itself opens no page: on iPhone the system shows a notification that opens the app and fires the event; on Android the scan fires the event straight away. So, per link and on by default, Vitola sends the scanning phone a notification "Open … in Vitola"; tapping it opens the page. It uses the companion app's documented notification link (`data.url` on iOS, `data.clickAction` on Android, a relative path, opened on the server that sent it) through that phone's `notify.mobile_app_<device>` action, found from the scanning device. If that action can't be found (not a companion-app phone), only the event fires.
- **Or the URL on the tag.** Any NFC writer app can write a label's link (the app link or a web address) onto a tag instead of an HA tag id; Vitola's Labels screen copies it. Then the phone opens the link itself, but HA never sees a scan, so no event fires. How each phone treats a non-HA link on a tag is up to the phone and isn't documented by HA; on iPhone, background tag reading offers web links as a notification.
- `tag` is **not** in `manifest.json` (neither `dependencies` nor `after_dependencies`): Vitola listens for the `tag_scanned` event, which needs nothing from `tag`, and loads without it (a test proves this).

### 9g. Stock count

Phone first and one-handed (§4b).
- **Start:** the "Count" button on a humidor card: "Whole humidor" or one shelf; "Resume count" when one is open, with when it was started; "Past counts" opens the history.
- **Count screen:** one spot at a time, "Upper · Left — 2 of 5" with a progress bar. Each row: thumbnail, name, size, the expected count, a big "Correct" tick and a − / + stepper for the real count. "All correct here" ticks every row not yet counted. "Add a found cigar" picks a cigar with stock elsewhere (or goes to Add purchase for this spot). Back and Next at the bottom, in thumb reach. "Leave" keeps the count for later; "Discard count" throws it away (asks first).
- **Changed since you started:** shown on resume and at review when stock in scope changed; lists the rows and old → new numbers; "Count these again".
- **Review:** every difference (cigar, spot, expected → counted) with its reasons and defaults; "Apply count" writes it all or nothing. A clean count says "Everything matches" and applies in one tap.
- **History:** per humidor, newest first: date, who, scope, rows checked, each difference and what was done. "Undo this count" on the most recent one.

### 9h. Palate profile (decided and built 2026-12-16)

What your smokes taste like, from the household's own reviews only (after Distiller's flavor graph). Read-only and worked out when asked; nothing new is stored, nothing is fetched.

- **The numbers.** Every flavor tag on a review counts by its intensity (1–3) in each third it is in, added up over the thirds (a tag at 3 in all three thirds counts 9 for that review). The tags are added up per group of the wheel (§7). User-added tags have no group: they count in the top tags but are **left off the radar** (an "other" spoke would mean something different in every household, and would make profiles from two households, or two cigars with different own tags, hard to compare). The screen says so in one line.
- **Your palate** (Stats, its own section after Taste): your reviews (`smoked_by`, else `created_by`, is you) in Stats' period (12 months / this year / all time, as §9b), each tag also weighted by **how much you liked that smoke**: in a smoke you scored above your own average over the same reviews it counts 1.5×, below it 0.5×, at the average or unscored 1×. One line on screen: "Flavors count by their intensity in each third; 1.5× in smokes you scored above your average, half in those below." Shown as a radar of the nine groups and the top 8 tags (with Show all), each with its share and how many smokes it is from.
- **A cigar's profile** (cigar page, its own card after the reviews, once a review of it has flavors): all reviews of that cigar, intensity only, **not** weighted by score: it describes the cigar, not how much anyone liked it. "Mine / Everyone" picks your reviews or the whole household's (shown only when both exist and differ; default Everyone). Radar plus its top 5 tags.
- **Compare:** "Compare with…" on the cigar card picks any other cigar with reviewed flavors (same Mine / Everyone choice); both go on one radar, the first filled in the theme's primary color with a solid line, the second in the accent color with a dashed line, with a legend naming both, so neither is told by color alone. Tapping a spoke shows the group's share for each.
- **Radar:** SVG drawn by the panel like the other charts (§9b): nine spokes in the wheel's order, three rings, scaled so the largest share shown reaches the edge, theme colors in light and dark, group names through `flavor.group_*`, tags through `flavor.*` (user tags as typed). Fits phone width (labels outside the rings, the chart shrinks to fit).

**Backend** (`palate.py`, covered by pytest) — the base for "More like this" (12.5):
- `profile(reviews, *, weigh_by_score)` → a **profile**:
  ```
  {"reviews": 3,                       # reviews that had any flavor
   "vector": [0.31, 0.12, …],          # 9 floats, in GROUPS order, sum 1.0 (all 0.0 when no wheel tag)
   "groups": {"earth": 0.31, …},       # the same numbers by name
   "other": 0.08,                      # share of all weight that is in user-added tags (not in vector)
   "tags": [{"key": "cedar", "label": "Cedar", "group": "earth" | None,
             "weight": 14.5, "share": 0.22, "reviews": 3}, …]}   # biggest first; share of all weight
  ```
  `GROUPS` is `list(FLAVOR_WHEEL)` (earth, spice, sweet, nut, fruit, roast, cream, floral_herbal, mineral); tags are matched lower-cased and trimmed, so "Cedar" and "cedar" are one tag. The vector is normalized to sum 1, so cigars with many and few reviews compare by shape, not volume; cosine similarity of two vectors is the intended measure for "More like this".
- `user_profile(data, user_id, period=…, today=…)` (liking-weighted), `cigar_profile(data, cigar_id, user_id=None)` and `cigar_profiles(data, user_id=None)` → `{cigar_id: profile}` for every cigar with flavors (intensity only; `user_id` limits to that person's reviews).
- Websocket: `vitola/palate` (`period`) → `{"groups": GROUPS, "profile": …}` for the caller; `vitola/palate/cigars` (`cigar_ids`: 1–2, `mine`: bool) → `{"groups": GROUPS, "cigars": {id: profile}}`; an unknown cigar is refused with `no_cigar`.

### 9i. Your year (decided 2026-12-16)

A look back at one calendar year of the user's own smokes, the way Untappd's yearly recap does it, worth having in December. Read-only: no new stored field, no schema change, nothing fetched from outside.

- **Where:** a "Your year" link at the top of Stats opens `/vitola/stats/year/<year>`. A year picker on the page offers every year with at least one of the user's smokes, plus the current year from 1 December (before that, this year is still running and is not offered, though a direct link still works). With no year to offer, the link is not shown.
- **Whose:** the viewer's own reviews (`smoked_by`, else `created_by` for old records), since a review is one person's smoke. The year is by the smoke's `started_at` in HA's time zone, like Stats.
- **One websocket command, `vitola/year`** (`year`: optional; default is the newest year offered), computed in `year.py` and covered by pytest. It returns `years` (the ones to offer) and the figures below; the panel asks again whenever data changes.
- **What is on the page**, each part left out when it has no data (never a row of zeros):
  - *Smokes* and *hours smoked* (the sum of `duration_min`), with "N smokes had no time" when some had none; no hours at all when none had a time.
  - *Top-scored cigar:* the highest single score of the year (ties: more smokes of that cigar this year, then the later smoke), with that score on the user's scale.
  - *Most smoked:* the cigar smoked most often, shown only when that is at least twice (ties: higher average score, then the earlier first smoke).
  - *New brands* and *new countries:* a brand or country whose first ever review by this user is in this year. Brands and countries match ignoring case and accents ("Padrón" = "Padron"), as everywhere else; shown with how many and their names.
  - *Favorite place:* the place with the most smokes (ties: the most recent).
  - *Longest rested:* the stick from the user's humidors that had rested longest when smoked (rest counted as aging does: into humidor, else received, else ordered).
  - *Top flavors:* how many smokes had each flavor tag, a smoke counting once per tag whatever thirds it is in (the same count as Stats' taste section). A plain count; the weighted palate profile is another feature.
  - *Busiest month* (shown only when a month had at least two smokes; ties: the earlier month), and the twelve months as small columns.
  - *With others:* smokes that were part of a gathering (§4c), how many gatherings, and the people met most (names come from HA users and remembered guests; they stay on the box).
- **Share as image:** the same machinery as review cards (§8b: `share-card.ts` helpers, canvas on the device, JPEG with no metadata, nothing uploaded, Share… / Save image / hold to save). Square or story, light or dark, remembered with the review card's choice. The picture shows the year, smokes, hours, top-scored and most-smoked cigar, new brands and countries (counts), busiest month, longest rest, top flavors and the number of smokes with others. **Off every time, ticked per picture:** the favorite place's name, the names of the people met, and the user's own name (from the linked person entity, as on review cards). **Never on it:** prices, stores, humidor names, coordinates, notes. File name `vitola-year-<year>.jpg`.
- **Translations:** every text through `t()` (area `year`), English and Swedish, plurals as plural keys (§6c). Month names come from `Intl` in HA's locale.

### 9j. Compare by rest (decided 2026-12-16)

The same cigar smoked after different rest times, side by side. Reviews already know which purchase the stick came from, and the purchase knows when resting started (§4a), so this needs no new data: read-only, no storage change, no new websocket command (the panel already holds the reviews and purchases).

- **Where:** on the cigar page, the Reviews card has **Compare by rest** when the cigar has two or more reviews. It opens `/vitola/cigar/<cigar id>/compare` (back returns to the cigar page). With fewer than two reviews (one deleted since) the screen says there is nothing to compare yet.
- **Rest when smoked:** from the purchase's rest start (§4a: into humidor, else received, else ordered, else saved) to the review's `started_at`, in whole days by the viewer's local dates, never below 0 (as Stats counts it, §9b). Shown as a span ("rested 4 months", the same wording as the cigar page). When the purchase has `box_date`, the box's age at the smoke is shown too ("box 2 years old").
- **Order:** shortest rest first; same rest by date smoked. Reviews with no purchase (a stick from a lounge or a gift), or whose purchase was deleted, have unknown rest: they go last, by date, marked "Rest unknown (not from a purchase)".
- **Each column:** the date (tap the header to open the review), rest (and box age), score on the user's scale, who smoked it (only when this cigar's reviews come from more than one person), per third the top 3 flavors by intensity and strength / body, draw and burn, and the summary's first line. A row nobody filled in (no draws noted, say) is left out for every column; a column with nothing for a row shows a dash, so rows line up across columns.
- **Score against rest:** a small chart above the columns when at least three of the shown reviews have both a known rest and a score: a dot per smoke (x = days rested, y = score on the user's scale, the axis starting a little below the lowest score as in Stats), joined left to right by a line. Tapping a dot shows its rest, score and date. SVG, the Stats chart element, theme colors.
- **Filter by person:** **Yours** / **Everyone** (default Everyone), shown only when this cigar's reviews come from more than one person. Yours is the reviews whose `smoked_by` is the viewer. The chart follows the filter.
- **Layout:** columns scroll sideways at phone width (each column at least 160 px, snapping to a column); on a wide screen up to four fit at once, and fewer columns share the width. Rows line up across columns (CSS subgrid). HA theme, light and dark.
- **Texts:** the `compare` area in English and Swedish (§6c); spans and box age reuse the `aging` texts.

### 9l. Drawn to scale (decided 2026-12-16)

Every cigar with a length and a ring gauge is drawn from the side, to scale, so sizes are easy to grasp and to compare. Nothing new is stored: the drawing reads `shape`, `length_mm`, `ring_gauge`, `box_pressed`, `cap` and `wrapper` (§4).

- **Made in the panel:** an SVG built by Vitola's own code (`frontend/src/cigar-shape.ts`, pure geometry, tested; `cigar-drawing.ts`, the element). No library, and nothing fetched from outside Home Assistant.
- **Filled with real-looking leaf (decided 2027-01-01; until then "no images"):** the outline is filled with a picture of flat wrapper leaf, one strip per shade: seven WebP files in `frontend/leaf/`, 210 × 30 mm of leaf each, under 300 KB together, served with the panel's other files; only the shades on screen are loaded. The shape, size, shading, cap and band are still drawn by code, so the scale stays exact for every size; a picture of a whole cigar could not promise that. Under the leaf is the shade's flat colour, which is what shows while a strip loads or if it can't. A cigar starts at its own spot on the strip (from its id), so two of one shade don't have the same veins. The strips are cut by `tools/leaf/make_leaves.py` from pictures **made with Google Gemini**; the README says so. The **print list** stays plain grey, and the **guest page** has the same drawing without the leaf.
- **True scale.** The drawing is in millimetres: the diameter is the ring gauge × 25.4 ÷ 64, the length is the length. Every drawing sits in a common frame **8 inches (203.2 mm) long**, or as long as the longest cigar shown together when that is longer, and every drawing in one view is the same width on screen. So two cigars shown together always compare honestly, and a robusto fills about five eighths of the frame wherever it is shown. A small **ruler** under the drawing marks inches or centimetres, in the unit every length in Vitola is shown in (Q3).
- **Shapes.** Parejos (cigarillo … gordo, other) are straight with a rounded head and an open foot. **Belicoso** a short taper to a rounded point; **torpedo** a longer one to a sharper point; **pyramid** narrows over most of its length from a wide foot; **figurado** (unnamed) a soft tapered head. **Perfecto** and **salomon** taper at both ends with a bulge between (the salomon's foot is a small closed nipple). **Culebra** is drawn as one straight cigar with a braided pattern on it (three intertwined cigars cannot be drawn honestly from one ring gauge). **Cheroot** is open at both ends, a little narrower at the head.
- **Box-pressed:** squarer shoulders at the head and two faint lines along the body where the pressed faces meet. The outline stays the same width: from the side a pressed cigar is about as wide as its ring gauge.
- **Caps:** pigtail a small curl from the head; flag a little folded strip over the head; triple cap three faint seam rings behind the head; sweet tip a honey-tinted tip. A plain cap is just the rounded head.
- **Wrapper shade** from the wrapper text when it names one, on a light→dark scale: Candela (green), Claro/Connecticut (shade), Colorado claro/natural/Cameroon, Colorado/Habano/Corojo/Sumatra/Criollo/Rosado, Colorado maduro, Maduro/Broadleaf/San Andrés, Oscuro/Double maduro. The first word found wins, longer phrases first ("Connecticut Broadleaf" is a maduro). The words are one list, `wrapper_shades.json` in the integration, that the pairing guide reads too (§13.3). Anything else is the neutral middle (Colorado). The shade is a real tobacco colour on both light and dark themes, with a thin outline in the theme's text colour so a dark maduro still shows on a dark theme.
- **Roundness:** light from above, as thin see-through layers that follow the outline, tapers included; the cut foot shows the filler.
- **Band:** a simple red band with gold edges behind the head (after the taper on a figurado). Never a logo or a name.
- **Missing size: nothing is drawn, never a guess.** A drawing from a shape's typical size would sit next to real ones as if it were real. Where the drawing would be, the cigar page and the form say "Add a length and ring gauge to see it drawn to scale."
- **Where:** the cigar page, under the specs, with **Compare sizes**: pick another cigar that has a size and both are drawn one above the other in one frame, with one ruler. The cigar form (and the new-cigar fields in Add purchase, Log a smoke and the wishlist) as a live preview while the size is typed. **What should I smoke?** results, small and without a ruler, all suggestions shown in one frame. The **print list** as an optional column **Silhouette** (also in the menu), in grey and black, one frame for the whole list, no ruler.
- **Side by side (decided 2027-01-01):** on the Humidors screen each open shelf with at least one cigar that has a size gets a **Side by side** button beside its name; **List** brings the list back. Side by side, every kind of cigar on the shelf stands on its foot, head up, in the list's order, with its name and stick count (or "Box · 14 of 20") under it; a tap opens the cigar. A shelf is one row: its compartments follow one another, each cigar with its compartment's name under it, and empty compartments are left out. Everything on a shelf is at one scale: 1.1 px per mm, smaller only when the longest cigar would be over 280 px. So two shelves compare honestly too. When a row is full the next one starts below, so nothing hides off the side. A cigar without a size is never guessed: it stays as a line under the row, in its compartment. Aging and score badges are in the list only. The choice is per shelf, kept in the browser per user like folds; the list is the default, and search results always show the list. Not on the dashboard card or the guest page yet.
- **Accessibility:** the drawing is an image with an `aria-label` that says the size in words ("Robusto drawn to scale, 5 inches long, ring gauge 50, box-pressed, pigtail"); the ruler is hidden from screen readers.

---

### 9k. More like this (decided 2026-12-16, built 2026-12-16)

"Find me something like this one" from what is in the humidors, worked out from the household's own reviews and the cigars' own facts with plain matching: no AI, no outside data, nothing stored. Other cigar apps sell this as an "AI sommelier"; Vitola already has each cigar's flavor profile (§9h) and its blend.

- **On a cigar page:** a "More like this" card after the flavor profile, listing up to five **other** cigars in stock that are most alike, best first. Each row: name, how alike in percent, where the stick is (humidor · shelf · compartment) and one line why: "82% alike: same wrapper, similar cedar and cocoa". Tapping a row opens that cigar; "More in What should I smoke?" opens the picker with this cigar as its "Something like…" answer. When nothing in stock is alike enough the card says so in one line; it is left out when nothing is in stock or too little is known about the cigar to compare (no reviewed flavors, and not enough of its blend filled in).
- **In What should I smoke?** (§9c) a new answer **Something like…** (`like_cigar_id`): pick any cigar, in stock or not, that has reviewed flavors or a wrapper, strength or country. It narrows the suggestions to cigars alike enough and ranks them by how alike they are. `vitola.suggest_smoke` and `vitola/suggest` take `like_cigar_id` the same way; an unknown id is refused (`no_cigar`).
- **The picker's rules still hold:** the cigar itself is never suggested; the last stick of a cigar is left out unless "Include last sticks" is on (the card never includes them); one suggestion per cigar, pointing at its best stick (ready first, then oldest stock, §9c); every other answer still narrows. Cigars equally alike (to the whole percent) fall back to the picker's ranking. "Surprise me" still shuffles what fits.
- **How alike (0–100 %),** between the chosen cigar and each candidate:
  - **Flavor:** cosine similarity of the two profiles' vectors (§9h, everyone's reviews, intensity only). Only when both cigars have reviewed flavors on the wheel.
  - **Blend and size,** each attribute scored 0–1 and weighted: **wrapper ×3** (same text, ignoring case and spaces, 1; same leaf, the part before the first comma, such as "Habano" in "Habano, Ecuador", ½), **strength ×2** (1 − steps apart ÷ 4 on mild … full), **country ×1**, **shape ×1** (same or not), **size ×1** (the mean of length closeness 1 − |Δmm| ÷ 50 and ring closeness 1 − |Δring| ÷ 12, neither below 0; the shape's usual size fills a missing length or ring, as the time estimate). An attribute missing on either cigar is left out of both the sum and the weights. Counted only when the attributes both cigars have weigh at least 3 (the wrapper alone, or strength and one more).
  - **Together:** flavor 60 % and blend 40 % when both are known; either one alone when only it is known; neither: not compared. A cigar is suggested only at **50 % or more**.
  - One line on screen says it: "Alike by flavor profile (60 %) and by wrapper, strength, country, shape and size (40 %); by those alone for cigars without reviewed flavors."
- **The why line** names at most two reasons, the first that apply in this order: same wrapper; similar flavors (the two tags both profiles share most, by the smaller of their two shares, each at least 5 %; with no shared tag, the two wheel groups both lean on most, each at least 15 %); same strength ("also medium-full"); same country ("also from Nicaragua"); same shape; similar size (size closeness 0.8 or more). Flavor tags and groups show in the user's language (`flavor.*` in `strings/<lang>.json`, kept equal to the panel's flavor wheel texts by a test); the user's own tags as typed; countries as typed. With no reason it shows only the percent.
- **Backend:** `like.py` (covered by pytest) computes the similarity and the reasons from `palate.cigar_profiles` and the cigar records; `picker.suggest` takes it as one more answer. Each suggestion gains `similarity` (0–1, two decimals) and `like_reason` (a message); the result gains `like` (`{"cigar_id", "comparable"}`) when the answer is given.


### 9m. Published rating (decided 2026-12-19)

A magazine's score for a cigar, most often Cigar Aficionado's, kept next to the household's own scores and never mixed into them.

- **Fields on the cigar** (§4): `published_ratings`, a history of `{score, source, year}`: `score` a whole number 0–100, `source` free text such as "Cigar Aficionado" or "Cigar Journal", `year` the year it was rated (optional, 1900–2100). A magazine can review the same cigar again, and a cigar can have scores from more than one magazine; each is one entry. Empty rows and exact repeats are dropped; at most 30 entries. *History decided 2026-12-20; before that, one rating per cigar.*
- **The one it goes by is the latest:** the highest year; an entry without a year counts as older than any with one; among equals, the one entered last. Vitola copies it into `published_rating`, `published_rating_source` and `published_rating_year` (set by Vitola, never by callers), and everything below reads those three. Older records (one rating in those three fields) become a history of one on load (no storage version change).
- **Typed in, never fetched** (no scraping, CLAUDE.md). The cigar form (new cigar in Add purchase, Edit cigar, Add to wishlist) has its own full-width block for them: the hint, then one line per rating (score, source, year, and a remove button when there is more than one), then an **Add another rating** button. The lines never wrap into the form's other columns; at phone width each rating's three fields sit together. Typing a score while that row's source is empty fills in "Cigar Aficionado", which the user can change. The source field suggests Cigar Aficionado, Cigar Journal, Cigar Snob and halfwheel.
- **Score badges** (decided 2026-12-20). A score shows as a rounded square, the number large with a small unit under it, in the theme's own colours:
  - **Yours** (the household's average score for the cigar): filled with `--primary-color`, text in `--text-primary-color`. The unit follows the score scale setting: "points" on 100, "of 10" or "of 5" otherwise.
  - **Published** (the latest published rating): outlined in `--secondary-text-color`, text in `--primary-text-color`, unit "points" (always out of 100).
  - Never one badge for both: when a cigar has both, they sit side by side, Published first.
  - **Large** (84 px), on the cigar page under the name and above the specs, each with a label above ("Published", "Yours") and a line under it: the source and year ("Cigar Aficionado · 2025"; without a source, nothing), and "Average of 4 smokes". When the history has more than one entry, a line under the Published badge lists the others, newest first ("Earlier: 91 · 2022, 89 · 2019", with the source when it differs from the latest's); tapping it opens the full list (score, source, year). The specs no longer carry the rating line.
  - **Small** (38 px, number with a one-letter mark under it: "P" for published, "Y" for yours; the full label as a tooltip and for screen readers), at the right end of a row, in: the humidors' All, Ready to smoke and By rating lists; the Wishlist screen (replacing the text chip); the Smoke one card; and the Pick screen (replacing its score pill). The Journal keeps its per-smoke score. A row shows only the badges it has.
  - **On narrow dashboard cards the badges go under the name**, not beside it, so they never squeeze the name out (decided 2026-12-21, after 0.15.0 hid names on the Wishlist card): the Wishlist card (beside priority and stock) and Tonight's pick (under where the stick is). The Last review card shows each smoke's own score as a small Yours badge on the right, as the Journal's score sits, and the humidor card shows badges per line when `show_ratings` is on (§9a).
  - **Large badges' line under them** is as wide as it needs to be: "Cigar Aficionado · 2007" stays on one line.
- **Never counted as the household's:** not in any average, the picker, the palate profile, best value, More like this or Your year.
- **Sort by it** (the latest):
  - Wishlist screen and Wishlist card (§9e, §9a): "Published rating", highest first; unrated entries last, by priority.
  - Humidors screen: a third choice **By rating** next to All and Ready to smoke, shown when a cigar in stock has a rating: each rated cigar in stock once, highest first (ties by name), with its badges, sticks and where they are (humidor · shelf, as the Ready list); tapping opens the cigar. A line under it says how many cigars in stock have no rating.
  - Smoke one card (§9a): `sort: rating` beside `recent` and `name`; unrated cigars last, by name.
- **Stats:** "You and the published ratings" under Taste (§9b), against the latest.
- **CSV import** (§8a): a `published_rating` column (also read from "published rating", "ca rating", "cigar aficionado", "cigar aficionado rating", "magazine rating"): a whole number 0–100, else the cell is dropped and listed, as other unreadable cells. The score is added to the cigar's history (no source, no year) unless the cigar already has that score; undoing the import takes it back out. **Stock CSV export** carries the latest as `published_rating`, `published_rating_source` and `published_rating_year`. Backups carry the whole history.

Phone first (the companion app on iPhone and Android): every flow works one-handed at phone width; uploads use the phone camera directly.

## 10. Build phases

| Phase | Scope | Done when |
|---|---|---|
| 0 | Repo skeleton, config flow, storage + migrations, CI (hassfest + HACS action + pytest) green | A blank install loads and passes validation |
| 1 Organizer | Humidors, stores, cigars, purchases, holdings, move/smoke, entities, panel screens 1–3 | The maintainer's five boxes and current stock are in, counts match a hand count |
| 2 Journal | Places, reviews, thirds, flavor wheel, conditions (home sources), photo upload/serving | The maintainer logs three real smokes from the phone, photos included. *Built in 0.2.0. 2026-12-15: three reviews with phone photos logged (0.3.1, HEIC fix included); they are past smokes (Sep–Nov 2025), older than HA's history, so conditions stayed empty. Still to see: one smoke logged on the day, with conditions filled in.* |
| 3 Outside data | Compartments inside shelves (0.3.0), Open-Meteo, person-location prefill, band scan via AI Task | An away-from-home outdoor review fills its weather correctly |
| 4 Release | README, screenshots, brand images, first GitHub release, catalog PR (English only at first; Swedish since 0.10.0, §6c) | `hacs/default` PR open. *Done 2026-12-15: 0.3.0 released, installed through the Marketplace on the maintainer's box, catalog PR [hacs/default#16511](https://github.com/hacs/default/pull/16511) open (review takes months).* |
| 5 Next features (decided 2026-12-16) | In this order: export/import (§8a; first, because it also protects people's data), fill from link (§8), humidor card (§9a), lookup provider (§8, only once a source is named). Band scan was set aside, then chosen the same day and built with the next batch of features (§8). Open-Meteo and the person-location prefill, open from Phase 3, are built too (§5; the prefill in 0.11.0). | Each ships as its own release. The maintainer moves a real collection in through a CSV and gets the same counts back out in an export; a store link fills a purchase line; the card shows on his dashboard |
| 6 Release 0.8.0 (built 2026-12-16) | One release: stats (§9b), aging goals (§4a), picker (§9c), live smoke session (§9d), climate history (§5a), wishlist (§9e), smoking with others (§4c), stock count (§4b, §9g), blueprints and calendar (§6a), Assist (§6b), three more cards (§9a), labels and tags (§9f), band scan (§8), print and share (§8b), restore (§8a). Next: translations, built 2026-12-16 as **0.10.0** (English and Swedish, §6c); then the Phase 7 features, then 1.0 after a stretch of real use. | Installed on the maintainer's box through the Marketplace as a pre-release and used for real; CI green; then released |
| 7 Next features (decided 2026-12-16) | After translations (released in 0.10.0): batch A (Home Assistant sensors), batch B (journal), batch C (the rest), as in §12. 12.18 and 12.19 are still maybes | Each batch ships as its own release. *Done 2026-12-17: batch A is 0.11.0, batch B is 0.12.0, batch C is 0.13.0 (12.1–12.17).* |

**Still to see in real use (2026-12-17).** Everything above is built and passes its tests; these have not yet been seen working for real, and 1.0 waits for them:
- Phase 2: one smoke logged on the day, with conditions filled in.
- Phase 3: an away-from-home outdoor review that fills its weather from Open-Meteo.
- Phase 5: a real collection moved in through a CSV, with the same counts back out in an export.
- Band scan against a real AI Task entity (§8; tests mock the action).
- Print list and share as image on a real phone (§8b's table is from documentation).
- The Phase 7 features (0.11.0–0.13.0) used for real: calibration, humidification running low, the door sensor, "When I smoke", blind tasting, supplies, read-only users.
- The guest page (§13.6) on a real TV's browser, on guests' own phones and on a real guest Wi-Fi, and from outside with the remote address.

**Known gap, closed 2026-12-26.** The CSV import now reads a purchase's smoke-by date or window back from Vitola's own stock CSV (`smoke_by`, `smoke_window`, `smoke_window_unit`, §4a); it used to read none of the three.


---

## 11. Open questions

- **Q1** Minimum HA version: 2026.11 only, or support older (HACS) installs too? *Decided 2026-12-17 (the maintainer: "whatever makes sense"): stay at 2026.11 (`hacs.json`, and the blueprints' `min_version`). The tests run on 2026.10 and the maintainer's box on 2026.12, so nothing older is checked; going lower would promise what nobody tests. Raise it only when a feature needs a newer Home Assistant, and say so in the changelog.*
- **Q2** Who can edit: every HA user, or admins only with others read-only? Reviews are per user either way. *Decided 2026-12-16: every HA user by default; an admin can make chosen users read-only for what the household shares, while they keep logging and changing their own smokes (the stick they smoke still leaves stock). Admins can't be made read-only. Enforced on the server for every command and action (§3a).*
- **Q3** Units default: US (inches, °F) with metric switch — or follow HA's unit system? *Decided 2026-12-17: follow Home Assistant's unit system, no Vitola setting; this is how it is built. A cigar's length shows in inches (`5.5″`) under US customary and in millimetres (`140 mm`) under metric, which is how Habanos and European shops print it; it is stored in mm either way. **Ring gauge is always in 64ths of an inch**, in every unit system and language: it is the one measure the whole trade uses, and no one gives a cigar's girth in millimetres. Temperature and wind follow HA; sensor readings keep their own units; the drawing's ruler is inches or centimetres to match the length.* *Changed 2026-12-28, after a user with a metric Home Assistant asked for inches (common in the UK, and switching all of Home Assistant to US units would change temperatures too): one shared setting, `length_unit`, for cigar lengths only: `auto` (the default, follows Home Assistant as before), `mm` or `in`. It applies everywhere a cigar's length is shown or typed, for everyone in the household. Lengths are still stored in mm, so switching converts nothing; a length typed in inches is stored to 0.01 mm, so 5.125 reads back as 5.125. Ring gauge, temperature and wind are as above. The CSV import keeps its own length unit choice, which is about the file (§8a).*
- **Q4** Score scale: 100-point (magazine style), 10-point, or 5 stars? *Built as:* scores stored 0–100; a setting picks the scale for entering and showing them, so averages stay simple and switching loses nothing. *Decided 2026-12-17: the default stays 100.*
- **Q5** Ship "fill from link" at all, given store terms vary? *Decided 2026-12-16: yes, try it, on the user's click only, public metadata only (§8).*
- **Q6** Export/import (CSV + photos zip) in v1, or later? Needed for migrating from Cigarino/My Humidor users. *Decided 2026-12-16: next, first of Phase 5 (§8a). My Humidor's backup format is mapped from a real backup; CSV import built in 0.13.0. Cigarino shows no export anywhere public, so there is no preset until someone sends a real file (§8a).*
- **Q7** Trademark check on "Vitola" (USPTO) before the first public release. *Checked 2026-12-15 (web search, not legal advice): one pending US application, serial 99928254, "VITOLA SMOKE, SHARE, CONNECT" (VDV Entertainment, LLC, filed 2026-07-08), covering API software and online social networking in the field of cigars. Not registered; not yet examined. "Vitola" itself is a common cigar term. Decided: keep the name Vitola. Checked again 2027-01-01 (web search): the application is still listed as pending. Other cigar products called Vitola: vitola.ai (Simmera; domain registered 2026-05-15), Vitola: Cigar Finder (Truemium; App Store release 2026-05-30), vitola.online (a social app, apparently VDV Entertainment's) and an app by AEME Solutions on Google Play. None was seen to be for Home Assistant. The name stays; the README says Vitola is not affiliated with them, and public posts say "Vitola for Home Assistant".*
- **Q8** GitHub owner for the public repo: personal account or an org? *Decided: the maintainer's personal account (the catalog PR must come from it).*
- **Q9** Automatic export on a schedule (to a folder the user picks)? Home Assistant backups already include Vitola's data. *Decided 2026-12-17: not now (the maintainer sees no need). HA backups cover it; ask again only if someone needs it.*

---

## 12. Phase 7: next features (decided 2026-12-16)

*From a look at the cigar apps (Humidor Companion, My Humidor, Cigarino, CigarTrakr, Cigar Scanner, ACJ, Arturo, Cigarbase), the Boveda Butler app, and apps from nearby hobbies (CellarTracker for wine, Distiller for whisky, Untappd for beer). Vitola 0.9.0 already does nearly everything the cigar apps list, so these ideas come from two places: things only an app inside Home Assistant can do, and ideas the wine and whisky apps proved. The maintainer went through the list on 2026-12-16; his verdict is in brackets. Nothing here breaks a non-goal (§1).*

**Build order** (as decided; all three batches are now released: A in 0.11.0, B in 0.12.0, C in 0.13.0). Translations (Swedish first, Phase 6) came first, so the new features were written once into the translation layer, not translated later. After that, three batches, each a release:

| Batch | Features | Why together |
|---|---|---|
| A: Home Assistant sensors | 12.1 calibration, 12.3 smoke automations, 12.7 place from location, 12.2 humidification from readings, 12.12 door sensor, 12.11 air quality | Small, only possible inside Home Assistant, and they share the sensor plumbing. Calibration first: 12.2 and the door sensor read calibrated values |
| B: the journal gets smarter | 12.4 palate profile, 12.5 more like this, 12.10 same cigar at different ages, 12.9 pace and smoke-by, 12.8 year in review | All built from reviews Vitola already holds. 12.5 needs 12.4. Year in review is worth shipping in December |
| C: the rest | 12.6 CSV and Cigarino import, 12.14 supplies, 12.15 blind tasting, 12.16 drawn to scale, 12.17 smoking calendar, 12.13 who can edit (Q2) | Independent pieces. 12.6 can move earlier if someone asks to move a collection in |
| Maybe | 12.18 budget, 12.19 milestones | The maintainer: "OK, maybe". Decide after Batch C |
| Dropped | Smokes-per-week sensor and personal limit | The maintainer: not needed |
| Not now | Automatic export on a schedule | Q9, decided 2026-12-17: HA backups cover it |

### 12.1 Hygrometer calibration [like it]
Some sensors calibrate in their own app (SwitchBot), so what Home Assistant gets is already corrected. Others can't (IKEA), and theirs is off by however much it is.
- **Per humidor:** `humidity_offset` and `temperature_offset` (optional, default 0), and `calibrations`, a list of `{on, kind, reference, reading, offset}`. The offset in effect at any moment is the latest one made before it.
- **Calibrate** on the humidor's climate view: pick the test (salt 75 %, a Boveda pack 62/65/69/72 %, or a reference value you type), put the sensor in for the time shown (24 h for salt), then press "Read now". Vitola takes the average of the last 30 minutes and suggests `offset = reference − reading`, which you can edit before saving. A typed offset with no test is allowed too.
- **The form says it plainly:** "If your sensor's own app already corrects it (SwitchBot, for example), leave this at 0, or you will correct it twice." When a sensor's reading is far off the reference (more than ±8 %), Vitola asks whether the sensor is broken or still in the bag before saving.
- **Where it applies:** the humidity alert, `humidity_in_range`, the climate graph and figures, the humidor card, Assist, the climate a purchase rested in, and the "how was it kept" value on new reviews. Past history uses the offset in effect at each time, so calibrating today doesn't rewrite last year. Reviews already saved are not changed.
- **New entities:** `sensor.<humidor>_humidity` and `sensor.<humidor>_temperature` (corrected readings, with `state_class` so they get statistics), for dashboards and the user's own automations. They exist only when a sensor is linked.
- **Reminder:** an optional "calibrate every N months" per humidor (off by default; 6 is suggested) adds "Calibrate hygrometer: <humidor>" to `calendar.vitola`.
- **One point only:** a single offset can be off at other humidities (salt is 75 %, humidors run 62–72 %). Settings says that a Boveda test near your target is the better reference. A two-point correction can come later if anyone asks.

### 12.2 Humidification running out, judged from the readings [like it]
Today "humidification due" is a fixed number of days. Vitola can also see it coming: packs or beads that are giving out make the corrected humidity drift slowly down.
- A daily check over the last 14 days of hourly statistics: when the daily average has fallen steadily (a downward slope over at least 7 days, and the latest day at or under the target's lower edge plus 1 %), the humidor gets the state **"humidification running low"**.
- It shows on the humidor's card, as a `humidification_low` attribute on `sensor.<humidor>_humidification_age`, and fires `humidification_low` on `event.vitola_activity` once (again only after the humidification is changed). The *humidification due* blueprint gains a "Also when the readings say it is running low" option.
- Days opened, a heat wave or a new humidor seasoning can look the same. So the message says "looks like", never "is", and only after the 7-day trend. Without long-term statistics there is no state, never a guess.

### 12.3 Smoke-time automations [like it; "needs to be customizable"]
Vitola already has `binary_sensor.vitola_smoking` and the `smoke_started` / `smoke_finished` events. What is missing is a way to use them without writing YAML. The design for "customizable":
- **One blueprint, "Vitola: when I smoke", set up as many times as you want.** Each copy is one rule: "on the veranda, turn on the heater and play music", "indoors at home, run the purifier and clear the air afterwards". Everything you can do in Home Assistant can go in the action fields, so the blueprint never limits what you can do.
- **When it applies (each optional; empty means always):**
  - *Places*: pick Vitola places. Because a blueprint can't list Vitola's places itself, this is a text list matched against the event's `place` name, and the blueprint's description says to type names as they are in Vitola. (Alternative considered: one `select` entity of places; rejected because it adds an entity used only for this.)
  - *Setting*: indoor, outdoor, covered outdoor (several may be ticked).
  - *At home or away*: home only, away only, or both. Needs `is_home` added to the session summary (`sessions.summary`), so the event and the binary sensor carry it. This is the only change in Vitola itself.
  - *Who*: people (`person` entities), matched through the person's `user_id` to the event's `smoked_by`. Empty covers everyone, smokes started by automations too.
  - *Extra conditions*: a condition selector for anything else ("only after sunset", "only when it's under 15 °C outside").
- **What it does:**
  - *When the smoke starts*: an action list.
  - *When it ends* (finished, cancelled or closed after 4 hours): an action list, run after an optional delay (0–120 min).
  - *Clear the air first* (optional): wait until a sensor you pick (PM2.5, VOC, CO₂) is at or under a value you set, then run the "ends" actions. A longest wait (default 60 min) stops it from waiting forever.
  - *Only when nobody else is still smoking* (on by default): the "ends" actions wait until `binary_sensor.vitola_smoking` is off, so the purifier doesn't stop while a second person is still smoking.
- **Mode:** `restart` per copy, so a new smoke during the clear-the-air wait starts again cleanly.
- **Shipped like the other blueprints** (§6a): an import link in the README and a CI test that loads it through Home Assistant's blueprint schema. The README shows two examples (patio heater outdoors, purifier indoors).

### 12.4 Your palate profile [like it]
From Distiller's flavor graph, built from your own reviews only.
- **Your palate:** the flavor groups of the wheel (§7) added up over your reviews, each tag weighted by its intensity and by how much you liked that smoke (score above your own average counts more). Shown on Stats as a radar of the nine groups, with your top tags under it.
- **A cigar's profile:** the same, from all reviews of that cigar (yours, or everyone's in the household). Shown on the cigar page once it has at least one review with flavors.
- **Compare:** two cigars on one radar ("Compare with…" on the cigar page).
- Read-only and worked out when asked; no storage change.

### 12.5 More like this [like it]
On a cigar page and as an answer in What should I smoke? ("Something like…"): what you have in stock that is similar.
- Similarity from the cigar's profile (12.4) where both have reviews, else from wrapper, strength, country and shape. Each result says why in one line ("same wrapper, similar cedar and cocoa").
- Only cigars in stock. No outside data and no AI.

### 12.6 Generic CSV import and a Cigarino import [great]
Planned in §8a; the CSV import is built (0.13.0), the Cigarino preset is not (no export file exists to build it from): a CSV import with a column-mapping step (aging goal included, §4a), and Cigarino's export once a sample file exists. Same preview, all-or-nothing and undo as the My Humidor import.

### 12.7 Place filled in from where you are [great]
The open "Where was I?" piece of §5: Start smoke and Log a smoke pick the place from the user's `person` location at `started_at`, matched to the nearest saved place with coordinates (within 300 m), else to a home place when the person is home. Off until turned on (Settings), as §5 says. Only a suggestion; the user can change it.

### 12.8 Year in review [like it]
From Untappd's yearly recap. A "Your year" page in Stats for a calendar year, opened from December 1 on: smokes and hours, top-scored cigar, most-smoked cigar, new brands and countries tried, favorite place, longest rested stick smoked, top flavors (12.4). "Share as image" makes a picture with the same rules as review cards (§8b): no prices, stores or places unless ticked.

### 12.9 Pace and smoke-by windows [great]
From CellarTracker's ready-to-drink report.
- **Pace:** from your smokes of the last 12 months, how long each cigar's stock lasts at that rate ("about 14 months at your pace"). A cigar never smoked has no pace.
- **Smoke by:** an optional end to the aging window per purchase (`smoke_by`, a date or a time after ready), with the cigar default and settings chain as aging goals (§4a). States gain **past its window** after it.
- **A list on Stats:** "Smoke these first" (past or near the end of their window, or rested far beyond your usual), and "Running out" (high scores, low stock, fast pace). What should I smoke? puts sticks near the end of their window first.

### 12.10 Same cigar at different ages [great]
On the cigar page, when it has two or more reviews: a "Compare by rest" view with reviews side by side, ordered by how long the stick had rested, each with score and top flavors per third. Read-only.

### 12.11 Air quality during a smoke [OK]
A place can link PM2.5, VOC and CO₂ entities. They are saved with the conditions like temperature (average, min and max over the smoke, §5). The "clear the air" part of 12.3 uses the same entities.

### 12.12 Humidor door sensor [like it]
A humidor can link a door (contact) sensor. Vitola counts openings per day, marks them on the climate graph, and `binary_sensor.<humidor>_door_left_open` turns on after a time you set (default 5 min). The *humidity alert* blueprint gains "also when the door is left open".

### 12.13 Who can edit (Q2) [OK]
Settle Q2 before 1.0: a setting that makes chosen HA users read-only for stock (they can still write their own reviews).

### 12.14 Supplies [like it]
Count consumables in a simple list: Boveda packs (by size), beads, butane, matches, cedar. Each with a low-stock threshold; changing a humidor's humidification can take packs from the list. `low_stock` fires for them too, and the *low stock* blueprint covers them. No shopping or links to stores.

### 12.15 Blind tasting at a gathering [like this]
A gathering (§4c) can be blind: the host gives each stick a number, everyone reviews "#1", "#2" without seeing the cigar, and the host reveals them, which fills in the cigars on everyone's reviews. Reviews made blind are marked, and Stats can show how blind scores compare with your others.

### 12.16 Drawn to scale [yes]
Each cigar drawn as a side view from its length, ring gauge, shape, box press and cap (SVG, theme colors), on the cigar page, in the picker and in print. Two cigars can be shown side by side.

### 12.17 Smoking calendar [OK]
On Stats: one square per day for the year, shaded by number of smokes, tap a day for its reviews.

### 12.18 Personal budget [maybe]
A monthly spending limit per currency, with a sensor for this month's spend and an event when it's passed. Only your own purchases; no market prices.

### 12.19 Milestones [maybe]
Private, opt-in milestones from your own journal ("10 countries", "100 smokes", "first lancero"), shown on Stats. No sharing, no points.

---

## 13. Next ideas (proposed 2026-12-29)

*Picked by the maintainer on 2026-12-29 from a longer list; his verdict is in brackets. 13.1–13.3 were chosen to go first and are designed in full below, and all three are built; 13.4 and 13.5 are still short proposals. 13.6 was added on 2026-12-30 and is the one idea here that changes a non-goal (§1), which the maintainer allowed the same day. 13.7 was asked for on 2026-12-30; its two new kinds of drink are built, the rest is designed. Nothing else here breaks one. The other ideas from that list (a "did you take one?" nudge on a door opening, a sensor-gone-silent alert, a temperature alert, reading an order through AI Task, your ideal humidity) are not decided either way.*

### 13.1 Recovery [like it; designed and built 2026-12-29]
How fast a humidor gets its humidity back after the door was opened. It needs a door sensor and a humidity sensor on the humidor (§5a) and the recorder; without any of them there is no figure, never a guess.

- **A visit, not an opening.** Picking a cigar often opens the door two or three times. Openings less than 5 minutes apart are one visit, from the first opening to the last closing; the time open is the openings' own, added up.
- **Per visit**, from the recorder's raw history, every reading corrected (§5b):
  - *Before:* the time-weighted average humidity over the 30 minutes before the visit. When an earlier visit's humidity came back inside those 30 minutes, only from then on.
  - *The mark it left:* the reading farthest from that average, between the door opening and 30 minutes after it closed. Usually a dip; in a room more humid than the humidor it is a rise, and the text says which ("fell 6 %", "rose 4 %"). Only readings that came in after the door opened count: the one still held from before says nothing about the door.
  - *Back after:* the minutes from the door closing to the first reading within 1 % of the average before, looked for from the farthest reading on. A sensor often still shows the old value when the door closes, and that is not "back". Back already when the door closed is 0 minutes. Longest wait 6 hours; after that the visit counts as "not back within 6 hours" (as 360 minutes in the median).
- **Visits that are not measured,** each counted and said:
  - *Left no mark:* the farthest reading was under 2 % away. Most sensors report in steps of about 1 %, so less than 2 % can't be told from noise. Counted apart ("5 of 17 visits left no mark") and not in the median, which would otherwise read 0.
  - *Interrupted:* the next visit started before the humidity was back. That next visit isn't measured either: it began in the middle of a dip, so it has no level of its own to go back to, and would look falsely quick.
  - *Left open:* the door was open more than 15 minutes. That is the door-left-open sensor's business (§6), not the seal's.
  - A visit inside a pause (13.2), on the day the humidification was changed, on the day of a humidity calibration, or with the humidity sensor unavailable during it. Unavailable means more than 5 minutes in a row without a reading between the 30 minutes before and the humidity being back, so a restart doesn't cost a visit. The day is the visit's own local day; a visit counts as inside a pause when any of that time was paused.
  - A visit that is too recent to tell (the door is open, closed under 30 minutes ago, or the humidity is not back but 6 hours have not passed) is in no count yet; tapped, it says "too soon to tell".
- **The figure:** the median "back after" of the measured visits in the period, when there are at least 5: "Back to normal about 25 minutes after the door closes (12 visits; typical dip 5 %)." Fewer: "Not enough door openings yet to say (3 of 5)." The typical change is the median of the direction most visits went, so falls and rises don't cancel out. A median of 6 hours reads "Usually not back to normal within 6 hours after the door closes".
- **At most the last 10 days,** also on the 30-day and 1-year screens and when the recorder keeps more: it is what the recorder holds by default, older visits belong to the past the figure is compared with, and reading months of raw history each hour would be slow. When the door line counts from further back, the text says "Only the last 10 days count here."
- **Against itself, never against other humidors.** A cabinet full of packs and a tupperdor recover differently, so a grade on one scale would be arbitrary. What tells something is the change: when the figure is at least half as long again, and at least 10 minutes longer, than its own average a month ago (the sensor's long-term statistics for days 21–35 back), the text adds "That looks slower than a month ago (15 min then)", and that this can mean tired packs or beads, or a seal that leaks. Faster is said the same way. No word such as good or bad, and no points.
- **Says "looks like".** How long the door was open, a box of new cigars going in and the room's own humidity all move the number, and the screen says so in one line, in small text with what was not measured ("5 of 17 visits left no mark. Not measured: 2 × another visit before the humidity was back.").
- **Entity:** `sensor.<humidor>_recovery_time` (minutes, device class duration, `state_class: measurement`), on the humidor's device, only while both a door and a humidity sensor are linked. Its state is the median over the last 10 days (or what the recorder holds, if less), refreshed each hour together with `humidity_in_range` from the same read. Unknown under 5 measured visits. Attributes: `visits`, `measured`, `no_mark`, `not_back`, `typical_change`, `slowest`, `data_from`. Home Assistant's long-term statistics keep the trend, so Vitola stores nothing.
- **Climate screen:** the figure under the door line, in words, for the period on screen. Tapping an opening on the graph, or within 5 pixels of it (an opening is a hair wide on a phone), says "Open 2 min · fell 6% · back after 25 min" (or why it was not measured). An opening older than the last 10 days says "door open", as before.
- **Server:** `recovery.py` holds the arithmetic (`visits()`, `judge()`, `recovery()`, `trend()`; pure, tested with made-up histories), `climate.py` the reading. Door and humidity are read from 7 hours before the period, so an earlier visit's dip is known. `humidity_in_range` and `recovery_time` share one hourly reader (`RecentClimate` in `sensor.py`), and either works with the other switched off. `vitola/climate/history` adds `door.recovery` (`minutes`, `typical_change`, `slowest`, `visits`, `measured`, `needed`, `not_back`, `not_measured` (a count per reason), `data_from`, `month_ago`, `trend`: `slower` / `faster` / null), null without a humidity sensor or its history, and `door.visits`, each `{from, until, open_seconds, result, change, minutes}`; an opening's visit is the one whose `from`–`until` holds it. `openings` is unchanged.
- **No alert and no event in this step.** The sensor is there for the user's own automation. If the trend proves trustworthy in real use, the *humidification due* blueprint can take it as one more reason later.
- **Not in this step:** the same idea with the door closed (how much the humidor follows a room sensor).
- Translated in all eight languages (§6c; UK English has nothing that differs). Where a language would not say "visit" of a humidor, its text says "opening" and that openings less than 5 minutes apart count as one. No storage change.
- **The name is Recovery** (decided 2026-12-29; "Recovery after the door closes" where it needs saying in full). The idea started as a "seal check", but that promises a verdict on the seal, and the number also moves with the packs. The words "seal check" appear nowhere on screen or in entity names.

### 13.2 Pause alerts [like it; designed and built 2026-12-29]
A new wooden humidor being seasoned, a sensor sitting in a calibration bag, a humidor emptied for cleaning: each reads "wrong" on purpose. Before this, the alert went off, and the graph and every figure counted the stretch as the humidor's.

- **Stored on the humidor:** `pauses`, a list of `{from, until, reason, ended}` (times in UTC), oldest first, the latest 50 kept. `ended` is empty while it runs, then `expired` or `resumed`, so its end is told once, also across a restart. A humidor is paused while now is inside the last one. `reason`: `seasoning` / `calibrating` / `cleaning` / `other`. Set only by pausing and resuming, never by a plain edit of the humidor, so a form opened before can't undo it (as calibrations, §5b). Filled on load for older humidors; no storage change.
- **A pause always ends.** The length is asked when it starts: 24 hours offered for a calibration, 14 days for seasoning, 1 day for cleaning or other; at least 1 hour, at most 60 days, as hours or days or "until" a date and time. Vitola ends it at that time (and checks at startup, so a restart can't keep it). "Resume now" ends it early; pausing a paused humidor changes its end and reason. Alerts never stay off without a date. Pausing with no length (the action) uses the one offered for the reason; resuming a humidor that isn't paused does nothing.
- **Calibrating** (§5b): step 2 of Calibrate, where it says how long the sensor must sit in the test, offers "Pause alerts while the sensor is in the test", ticked, with a **Start the test** button that begins it. That pause is 48 hours, not 24: the test itself takes 24, and a pause that ended then would set the alert off before the reading is saved. When a calibration is saved (humidity or temperature), a running calibrating pause is moved to end 2 hours later, so the sensor has time to settle back in the humidor before the alert's own wait starts.
- **While paused:**
  - `binary_sensor.<humidor>_humidity_alert` is **off**, not unavailable, with attributes `paused: true`, `paused_until` and `pause_reason` (`paused: false` otherwise). When the pause ends with the reading out of range, the humidor's "out of range for" wait starts then, as if the reading had just left the range.
  - The door-left-open sensor **keeps working**: an open door is a problem whatever the reason.
  - `sensor.<humidor>_humidity` and `_temperature` keep reporting; they are the readings.
  - Assist's humidor status says "alerts are paused until Friday (seasoning)" where it would say out of range; in range, it says so as ever and leaves the pause out.
- **Afterwards, the stretch is left out** wherever Vitola judges the humidor from its history, through one helper (`pauses.py`: `paused_at(humidor, when)`, `cut(segments, humidor)`), as calibration has one:
  - in range, average, lowest, highest and the largest swing (the Climate screen, the card's 7-day line and `humidity_in_range`). The text says so: "2 days paused (seasoning) are left out." The temperature's figures leave it out too. An hour of long-term statistics that a pause touches is left out whole, since its lowest and highest may be from the pause. When all of the period was paused there are no figures: "Alerts were paused the whole time, so there is nothing to judge."
  - "running low" (§5c): no judgement while paused, and its window starts the day after a pause ends, as after a calibration.
  - Recovery (13.1), the climate a purchase rested in (§5a) and the "how was it kept" value on a new review (§5).
  - The graph still draws the readings, with the paused stretch shaded and named, so nothing is hidden.
- **The blueprint** (*humidity alert*, §6a): a pause turns the alert off, and the blueprint's "tell when it clears" would then say "humidity is back in range", which would be false. The all-clear is skipped when the sensor's `paused` attribute is true. That one condition is the only change; a re-import picks it up.
- **Events** on `event.vitola_activity`: `alerts_paused` (`humidor_id`, `humidor`, `reason`, `until`) and `alerts_resumed` (the same, with `ended`: `expired` / `resumed`), so an automation can say "The seasoning pause for the cabinet is over; humidity is 68 %." `alerts_paused` fires again when a running pause's end or reason changes. A restore fires neither. No new blueprint.
- **Actions:** `vitola.pause_alerts` (`humidor_id`, `hours` or `days` or `until`, `reason`, default `other`) and `vitola.resume_alerts` (`humidor_id`), both returning the humidor's pause as response data. Not a switch entity: a switch has no end time, and "on" would mean "alerts off".
- **Who:** shared, so not for a read-only user (§3a). Websocket `vitola/humidors/pause` and `vitola/humidors/resume`, both `@access.shared`.
- **Panel:** "Pause alerts" on the humidor's Climate screen and beside "Climate" on its card on the Humidors screen (the card has no menu) opens one sheet; it is there only with a humidity sensor linked, and not for a read-only user. The sheet asks why (four choices), how long (filled from the reason, editable), **Pause**. While paused, the humidor's card on the Humidors screen and the dashboard humidor card show "Alerts paused until Fri 14:00 · Seasoning", and the humidity is in the normal colour, not red. The Humidors and Climate screens have **Change** (the sheet with this pause's end and reason) and **Resume now** beside it; the dashboard card has neither, since the cards change nothing (§9a), and its line opens the Climate screen.
- **Seasoning,** one line more on the Climate screen while that pause runs: "Inside your target for the last 3 days without a break", the plain fact a person waits for before putting cigars in. Vitola does not say "ready". It counts from the pause's start at most, whatever period is on screen, with long-term statistics for the part older than the recorder's history; more than 2 hours without a reading is a break, and under an hour nothing is shown.
- **Not paused:** the humidification due date (§6a) and its calendar event, the calibration reminder, stock and everything else.
- Export and restore carry `pauses` as stored; a pause still running in a restored file ends at its time, or at once if that has passed. Translated in all eight languages.

### 13.3 Pairing kinds and a pairing guide [like it; designed and built 2026-12-29]
What to drink with a cigar: remembered from the user's own smokes, and suggested from a guide that ships with Vitola. The drink is free text (`pairing_drink`), so before this Stats could only count the words as typed.

**Where the guide comes from, and where it lives.**
- **It is Vitola's own, written for Vitola.** There is no standard or openly licensed pairing table; the published ones are a magazine's or a shop's article and are not copied. What the trade agrees on are principles, which belong to nobody, and the guide is those principles turned into a small table and four rules (below). The table's numbers are judgement. The first draft is in this section, as built, for the maintainer to mark up, and should be read by a few smokers before release, as the glossaries were (§6c).
- **It ships inside the integration** (the table in `pairings.py`, the rules in `pairing.py`, as the flavor wheel is `flavors.py`): on the user's box, nothing fetched, no AI, no outside request. It changes only with a release.
- **Suggestions are worked out when asked and never stored.** Adding a cigar stores nothing about pairings and asks nothing new. Its "Goes with" is computed from what the cigar's record says each time the page opens, so filling in a strength later, logging a first smoke with flavors, or a better guide in a new release all show at once, for every cigar.
- **What is stored** is only the user's own: the drinks they have typed and each one's kind (below).

**Drinks, remembered.**
- A new collection `drinks`: `{name, kind}`, shared by the household like stores and places. One record per name, names compared as everywhere else (case, accents and punctuation ignored: "Zacapa 23" = "zacapa 23").
- **Reviews are not changed.** A review keeps `pairing_drink` as typed; its kind is looked up through the drink of that name. So the actions, the CSV files and old reviews work as they are, and one place says what kind "Zacapa 23" is.
- **Typing a drink** on a review or a live smoke suggests the drinks used before, most used first. On saving a name with no record, the kind is guessed from plain words in it (rum, ron, rhum, bourbon, whisky, cognac, port, stout, IPA, espresso, cappuccino, lapsang, cola and the like, plus each kind's own name in the shipped languages); when no word fits, the form asks "What kind of drink is it?" once, with "Skip". No list of brand names is kept: it would never end, and the user's own answer is remembered anyway. The name of a cocktail wins over what is in it ("rum and coke" is a long drink), and otherwise the first word that tells. Words such as "alcohol-free" win over all of them (§13.7). A plain "beer" counts as a lager and a plain "tea" as black tea; "wine" alone says too little, so it asks. The form asks when the field is left, and at the latest on Save, which waits for the answer.
- **A live smoke** has the drink too (`pairing_drink` on the session, §4), kept on finish; Start smoke takes along what was typed.
- **Settings → Drinks:** the list with each kind, the ones without a kind first ("Sort your drinks": every distinct text on older reviews is there), rename (its reviews follow), merge two names (reviews with the old text get the new one, as guests merge, §4c) and remove (reviews keep their text; the kind is forgotten).
- **One drink per smoke** in this step, as today. A coffee and then a rum is one of them in the field and the other in the pairing notes.
- **Read-only users** (§3a) may answer the question for a new drink on their own smoke. A drink already on the list, and Settings → Drinks, are the household's.
- No storage version change: the collection is made empty on load when missing, as `supplies` was (§4d). While it is empty, every distinct drink on the reviews gets its record, the kind guessed; so removing every drink brings them back at the next start. Export and restore treat it like every collection. "Undo import" removes the drinks the import added, except one that was changed since or is on another smoke; a drink never stops an undo. A rename or merge is not an edit of the smokes it rewrites, so their import can still be undone.

**Kinds** (`pairing kind`), built in, each with a weight from 1 (light) to 5 (heavy), the flavor groups of the wheel (§7) it leans on, and what it does beside a cigar. First draft:

| Kind | Weight | Leans on | Does |
|---|---|---|---|
| *Spirits* | | | |
| White rum | 2 | sweet, fruit | |
| Aged rum | 4 | sweet, fruit | sweet |
| Bourbon | 4 | sweet, earth, spice | sweet |
| Rye whiskey | 4 | spice, earth | |
| Scotch or malt whisky | 3 | fruit, sweet, nut | |
| Peated whisky | 5 | roast, mineral, earth | |
| Irish whiskey | 2 | sweet, cream, fruit | |
| Cognac or brandy | 4 | fruit, sweet, floral / herbal | |
| Aged tequila or mezcal | 4 | earth, spice, roast | |
| Gin | 2 | floral / herbal, fruit | fresh |
| *Wine* | | | |
| Port | 4 | sweet, fruit, nut | sweet |
| Sherry | 3 | nut, fruit, mineral | |
| Red wine | 3 | fruit, earth, spice | tannin |
| White wine | 2 | fruit, floral / herbal, mineral | fresh |
| Sparkling wine | 2 | fruit, cream, mineral | bubbles, fresh |
| Dessert wine | 3 | sweet, fruit | sweet |
| *Beer* | | | |
| Lager | 1 | floral / herbal, roast | bubbles |
| Ale | 3 | sweet, fruit, spice | bubbles |
| Stout or porter | 4 | roast, sweet, cream | |
| IPA | 3 | fruit, floral / herbal | bitter |
| *Cocktails* | | | |
| Strong cocktail (old fashioned, negroni) | 4 | sweet, spice | sweet |
| Sour (daiquiri, whiskey sour, margarita; §13.7) | 3 | fruit, sweet | fresh |
| Long drink (highball, mojito) | 2 | fruit, floral / herbal | bubbles, fresh |
| *Without alcohol* | | | |
| Espresso | 4 | roast, sweet | bitter |
| Coffee | 3 | roast, nut | |
| Coffee with milk | 2 | cream, roast, sweet | |
| Black tea | 2 | floral / herbal, earth | |
| Smoked tea (lapsang) | 4 | roast, earth | |
| Green tea | 1 | floral / herbal | fresh |
| Mate | 3 | floral / herbal, earth | bitter |
| Hot chocolate | 3 | sweet, cream | sweet |
| Cola | 3 | sweet, spice | sweet, bubbles |
| Root beer | 3 | sweet, spice, floral / herbal | sweet, bubbles |
| Ginger beer | 3 | spice, fruit | bubbles |
| Alcohol-free beer | 1 | floral / herbal, roast | bubbles |
| Alcohol-free cocktail (§13.7) | 2 | fruit, floral / herbal | fresh |
| Sparkling water | 1 | mineral | bubbles |
| Other | | | never suggested; counted in Stats |

A spirit, port, dessert wine or strong cocktail also counts as **strong** (rule 4). The names are in `strings/<lang>.json` (`drink`), one copy for the server, the panel and the cards.

**The rules** (`pairing.py`, pure and tested). For one cigar and each kind:
1. **Match the weight.** The cigar's strength (mild … full) is its weight 1–5; closeness is 1 − the steps apart ÷ 4. A mild cigar is drowned by a peated whisky; a full one flattens a lager.
2. **Complement.** How much of the cigar's flavor sits in the groups the drink leans on. The cigar's flavors are its profile from reviews (§9h, everyone's, intensity only) when it has one; else assumed from its wrapper shade (§9l): the light shades lean cream, floral / herbal and nut, the middle ones earth, spice and nut, the dark ones sweet, roast and earth. The first named counts half, the second a third, the last a sixth. Light is the two lightest shades of the scale, dark the two darkest.
3. **Contrast.** Sweet beside a cigar with a lot of spice (a fifth or more of its flavor) rounds off the pepper. Bubbles or fresh beside one heavy in cream or sweet (a fifth or more together) clears the palate, and counts as much as the cigar has of them: counted in full, a cola or a lager came before every plain answer.
4. **Cautions.** Strong and not sweet beside a full cigar sharpens the pepper; tannin or bitter beside a lot of spice stacks up. Each lowers the kind by 0.1 (the whole scale is 0 to 1); none forbids it.
- Together: weight 40 %, complement 40 %, contrast 20 %, less the cautions. **Checked when built:** a full maduro gives stout, espresso, bourbon and aged rum first, as it should. A mild Connecticut has sparkling wine and coffee with milk among the first ten (nine before §13.7's two kinds), but **white rum is in the middle, about 16th of 36**: the table gives it sweet and fruit, which a light wrapper isn't assumed to have, and nothing that it does. "Fresh" in its last column would lift it. The maintainer decided on 2026-12-30 to leave it as it is.
- **The wrapper shade moves to the server:** the words that tell a shade are in the panel today (`cigar-shape.ts`). They become one list both sides read, with a test that the drawing and the guide agree.
- **Too little known, nothing shown.** With no strength, no reviewed flavors and no shade in the wrapper text there is no suggestion, never a guess: "Add a strength or a wrapper to see what goes with it." With only one of weight and flavor, the suggestion goes by that one, and the line under the three says which ("Chosen by the cigar's strength alone. A wrapper, or a review with flavors, would say more.").

**What is suggested:** three kinds, each with one line why, taken from the part in which it stands out most from the other kinds (the largest part would nearly always be the weight, which many share): "Aged rum: its sweetness rounds off the pepper", "Stout: meets the cocoa and roast", "Coffee with milk: as light as the cigar".
- **Always at least one without alcohol,** and never two from the same family (one spirit, not three). Without alcohol, coffee, tea, chocolate, soft drinks and beer count as families of their own, or the setting below would leave one suggestion; an alcohol-free beer is of the same family as a beer.
- **Two, not three, when there is nothing true to say for a third:** beside a full cigar of which only the strength is known, only two kinds without alcohol come near its weight.
- **A setting, "Suggest drinks with alcohol"** (on by default; a household setting): off, every suggestion is without alcohol, everywhere, also when the action is asked for `alcohol: true`. What the user types and Stats are untouched.
- Sparkling water is never one of the three; a fixed line under them says "Water or sparkling water beside any of them."

**Your own smokes come first.** The viewer's own reviews (`smoked_by`), since taste is one person's: per kind, their scored smokes of this cigar with that kind, and, when those are under 3, of cigars at least 70 % alike (§9k) too. A kind with at least 3 such smokes whose average is at or above the average of all those smokes leads the list, at most two, with the fact and no praise (only smokes with a score and a drink with a kind count, and a cigar too little is known of still gets no suggestion): "Aged rum: your 4 smokes of this with it averaged 91" (or "of cigars like this"). The guide fills the rest, and the rules above (one without alcohol, the setting) still hold. Never "best": the score is mostly the cigar's.

**Where.**
- **Cigar page:** a "Goes with" card after More like this: the three lines, and one line on how they were chosen.
- **Log a smoke and Start smoke:** under the drink field, the suggested kinds as small buttons. One tap lists the user's own drinks of that kind to pick from; with none, it fills in the kind's name as the drink.
- **Tonight's pick card:** `show_pairing` (off unless switched on, §9a): "With: aged rum or espresso".
- **Action** `vitola.suggest_pairing` (`cigar_id`; optional `alcohol`: true / false) returns the suggestions as response data (the reasons in the server's language, and the caller's own smokes first), and `vitola/pairing/suggest` serves the panel. No Assist intent in this step.
- **Stats** (§9b): *Smoking* shows pairings by kind (smokes and average score), each opening to its drinks as typed today. *Taste* gains a table, shown once there is something in it: average score by kind against the cigar's strength, and against its wrapper shade (light, medium, dark), each cell with how many smokes it is from, and empty under 2.
- **Journal CSV** (§8a): a `pairing_kind` column, written as the kind's key (`aged_rum`), and read back into the drink of that name when it has no kind yet. A kind's name in any of Vitola's languages is read too.

**Translations:** the kinds, the families, the reason lines and the screens in all eight languages; the drink words are trade terms, so each language's glossary (§6c) has a line for them, checked 2026-12-30. Reason lines are whole sentences per reason, never glued from parts.

**To decide:** whether the suggestion should also show on the picker's rows (proposed: no, they are crowded); and whether a second drink per smoke is wanted (it would change the review, the CSV and the action).

### 13.4 Habanos box date [asked what it is]
Cuban boxes carry two ink stamps underneath: a factory code (three letters, kept secret and changed over time) and, since 2000, the month and year the cigars were boxed in plain Spanish: `MAR 22` is March 2022 (ENE FEB MAR ABR MAY JUN JUL AGO SEP OCT NOV DIC). Collectors age by that date and use the stamps to tell a real box from a fake. Vitola already has `box_code` and `box_date` (§4).
- **The idea:** when the text typed into Box code holds such a stamp ("TOS MAR 22", "MAR22"), Box date is filled with that month (stored as its first day, shown as month and year) while it is empty, marked as filled from the code and editable. Imports do the same.
- **Not done:** decoding the factory (no official list, and the codes change), or the coded dates from before 2000.
- Small. Only this stamp is read; other makers' date marks are not.

### 13.5 Mushroom, Bubble Card and Home Assistant's own cards [asked]
Neither has a way for another integration to plug in: Mushroom's cards and chips read entities and templates, and Bubble Card's buttons and sub-buttons do too, while a Bubble pop-up can hold any card. So "integration" is three things, and no dependency: Vitola never imports, bundles, detects or requires either.
- **Vitola's cards sit well next to them.** Checked and fixed inside a Bubble pop-up and beside Mushroom cards: corner radius, spacing and fonts from the theme's variables, sizes that fit the sections grid. To decide: a one-row layout for the humidor and Now smoking cards (name, humidity, temperature, sticks), the height of a Mushroom or Bubble row.
- **Entities for what only the cards show today,** so their cards (and Home Assistant's Tile card and badges) can show it: `sensor.vitola_tonights_pick` (the cigar, with where it is and why as attributes). To decide: an `image` entity for the band of what is being smoked; Home Assistant serves it with its own token link, which is not `www/` but is a link anyone who sees the entity can open.
- **A recipes page in the docs,** copy and paste: a chips row (humidity that turns red on the alert, sticks, ready to smoke, now smoking), a humidor row, a Bubble button with sub-buttons that opens a pop-up holding `custom:vitola-humidor-card`, taps that open Vitola's pages (§9f's paths). Each recipe says which version it was tested with, since both projects change their options. Generic entity ids only.
- Later, if asked for: a Bubble Card module of Vitola styles for its module store.

### 13.6 The guest page: the menu and a picker on a TV, a tablet and guests' own phones [asked 2026-12-30; both rule changes allowed 2026-12-30; first step built 2026-12-30, released in 0.24.0; the later steps are not]

Tonight's cigars on a TV or tablet, and on the guests' own phones: scan a code, see the menu, get help choosing. No app, no account, no Home Assistant login.

**Made the same way as Swizzle's guest page** (the maintainer's home bar integration; its spec, §7b). The maintainer asked on 2026-12-30 that the two be alike as far as possible, so a host who runs both learns one thing and a guest sees one kind of page. There is still no shared library: the rules under "The same in both" are written into both specs in the same words, the code is written once and copied, and a change to those rules is made in both specs first. Only "What Vitola shows" is Vitola's own.

**This changes two standing rules. The maintainer said yes to both on 2026-12-30, and §1 and §3 now say so:**
- **§1's non-goal** "no social features, sharing, or cloud sync" gains a second exception beside the printout: the guest page, served by the user's own Home Assistant, to people who have the link, while it lives. Still no accounts, feeds, uploads or cloud.
- **The photo rule** (§3, and `CLAUDE.md`): photos are still never under `www/`. The guest page serves the menu cigars' own thumbnails through its own view, which answers only while the link lives and only for cigars on the menu.

#### The same in both (the guest page rules)

- **Off until a user starts it.** A user who may change what the household shares starts it (§3a: a read-only user can't start or end it). Starting makes a link and a QR code. Starting again makes a new link, and the old one is dead.
- **It ends.** When the user ends it, or after a set time: 12 hours unless changed (3, 6, 12 or 24 hours). The end time is stored, so a restart neither ends it early nor keeps it alive. From then on the link gives the same 404 as a wrong one.
- **One at a time.** One guest page is live at a time.
- **The link holds a long random code** that can't be guessed (128 random bits, URL-safe, so the QR code stays coarse enough to scan off a TV), compared in constant time. It is kept in the store and left out of exports.
- **One address shape in both products:** `/api/<domain>/guest/<code>` for the page, `…/<code>/data` for what it shows, `…/<code>/photo/<id>` for a picture. **It must be under `/api/`.** On a device that has opened Home Assistant before (the host's phone, a wall tablet), Home Assistant's own service worker answers every other path on the same address from its cache: a page that has ended would still open from the cached copy, and the data could be a day old. It leaves `/api/` alone (read in the frontend's `service-worker.ts` and `service-worker-navigation.ts`, 2026-12-30).
- **Pictures come through that address, never through Home Assistant's signed paths.** A signed path can't be withdrawn before it runs out, so End would not cut it off.
- **The QR code is drawn by the integration's own code.** No outside service, no library fetched when the page opens. One small encoder, written once and copied.
- **Two layouts of one page.** Large, for a TV or tablet, with the QR code in a corner so guests scan it off the screen; and one for phones. The page picks by screen size, and the large one can be asked for in the link.
- **It follows the house while it is open.** The page asks again every 15 seconds; there is no open connection, because Home Assistant's own needs a login.
- **Guests only look.** The page changes nothing. What it shows comes from its own small answer on the server, built from a fixed list of fields, so a new field elsewhere never reaches it by accident; a test fails when one does.
- **Kept safe.** Wrong and ended codes get the same 404. Requests are limited per address. The page loads nothing from outside, is marked not to be indexed or cached, and sends no referrer.
- **A restore ends it.** Restoring a backup ends a running guest page and leaves the remote address not allowed, so an edited backup file can't open the page to the internet. Adding single things from a file does neither.
- **Which address.** The code uses Home Assistant's local address by default, so guests must be on a network that reaches it. Many guest networks are set up not to, and the panel says so where the page is started. Using the remote address instead means the page can be reached from the internet while the link lives; only an admin can allow that, once, in Settings, where this is spelled out. A page on the local address is also refused when it is asked for from outside the home, whatever address was used to reach it, as far as Home Assistant can tell: behind a proxy or tunnel that doesn't pass on the visitor's address, everyone looks as if they were at home.
- **Language.** The phone's own language when the integration has it, else English.
- **On a TV.** Any TV with a web browser. A long link is no fun to type with a remote, so the TV opens the short address `/api/<domain>/tv`, which shows a short code; the host types that code in the panel, and the TV gets the page. The host lets the screen in, so the short code is not a way in that can be guessed. The short code lives 10 minutes, and the TV asks every few seconds whether it has been let in. Only a few short codes wait at a time: 3 for one address and 30 in all. The address answers only while a guest page is live.
- **Behind a login it is a dashboard card instead.** A wall tablet that is signed in to Home Assistant shows the same menu as a card (below), with no link at all.
- **Guests sending something in is a later step with its own switch,** off by default: limits on how many a phone and an evening can send, an optional first name, a queue the host sees, cleared when the page ends, and nothing from it kept unless the host makes it a record of their own.
- **Words.** The thing is "the guest page"; it is started and ended; guests "scan the code".

#### What Vitola shows

- **Starting it.** Humidors screen → "Guest page" (and Settings). Pick the humidors (all by default; archived never) and how long. The panel then shows the QR code, the link, "Open the large view", when it ends, and End.
- **The menu.** One entry per cigar with sticks in the picked humidors, set like the print list's menu (§8b): brand, cigar, size, wrapper, strength, country, the silhouette drawn to scale (§9), the cigar's own picture, and "Goes with" from the pairing guide (§13.3), which follows the household's alcohol setting. A cigar that runs out drops off within the 15 seconds.
- **Not on the menu.** A cigar can be marked "Not on the guest menu" (the box being saved, the last of something). When starting: "Leave out cigars with fewer than N sticks" (1 unless changed, so nothing is left out).
- **Our score** is off unless the host switches it on: the household's average, as on the printed menu. Published ratings (§9m) follow the same switch.
- **The picker: "Help me choose".** "Surprise me", and three questions, each skippable: how long do you have, how strong, and what are you drinking (the kinds of §13.3). The answer is up to three cigars from the menu with one line of why. It is worked out on the phone from the menu's data, and nothing is sent back (the same in Swizzle). For the drink question the data carries, per cigar, how well each kind goes with it: the pairing guide turned round, from the cigar's own facts (wrapper, strength, size) and never from anyone's reviews or logged flavors.
- **What guests never see.** Counts, prices, stores, humidor names, shelves and locations, dates, notes, reviews and their photos, flavors anyone logged, people, guests' names, the wishlist, supplies, climate, or anything else in Home Assistant.
- **Menu card** (`custom:vitola-menu-card`, §9a): the same menu for a tablet behind Home Assistant's login.
- **Stored:** `off_menu` on a cigar, and one `guest_page` record `{code, options: {humidor_ids, min_sticks, show_score}, remote, started_at, started_by, ends_at}`, emptied when it ends; the household setting `guest_remote` (off). Storage 1.4 → 1.5. The code is never in an entity, an event, a log or an export.

#### As built (2026-12-30)

Where the rules above left a choice, or the building showed something:

- **A page on the local address answers only at home.** The link holds the local address, but Home Assistant's remote address would open the same path, so the server also refuses a caller from the internet or through the cloud (the same 404). "From anywhere" is a choice when starting, shown once an admin has allowed it in Settings (`guest_remote`), and the record keeps it as `remote`. Taking the permission back cuts off a running page at once. Behind a reverse proxy that doesn't pass on the visitor's address (`X-Forwarded-For`), every caller looks local.
- **Limits, per address and minute:** 300 for the page and its data, 1,500 pictures, 120 for the TV's address. At most 3 waiting TV codes per address and 30 in all.
- **The link reaches the panel by a signed-in web request** (`/api/vitola/guest_link`), not by the websocket, whose messages Home Assistant can log. A filter also hides the code in the web server's own log lines.
- **The commands are `vitola/guest_page/…`**, since `vitola/guest/…` already belongs to the guests of a gathering (§4c).
- **A restore ends a running page** and never brings `guest_remote` back: it is off afterwards, so a file someone edited can't open the page to the internet. `off_menu` is in the export and comes back. A file with a `guest_page` in it is refused.
- **The guest page is one file** the server writes into the page: script, styles and all languages (50 kB), for browsers back to about 2017, as in older TVs. It allows no inline style and nothing from another address.
- **A menu longer than the TV** turns to the next screenful every 15 seconds while nobody touches it.
- **When the page ends** an open page says so and forgets the menu. It asks on for 10 minutes, in case Home Assistant was only restarting. Without contact it keeps the last menu, and says so after three tries.
- **The drink question** follows "Suggest drinks with alcohol" too, not only "Goes with". The guide uses a cigar's strength and wrapper; its size decides how long it lasts, not what goes with it.
- **When nothing fits every answer** the picker shows the three that come closest, and says so.
- **The QR encoder** (`frontend/src/qr.ts`) was already there, for the labels (§9f).
- **The files.** Shared, with nothing about cigars (tests check): `guest.py`, `websocket_guest.py`, `frontend/src/guest/` (`frame.ts`, `style.ts`, `host-api.ts`), `frontend/src/qr.ts` and each language's `guest.ts`. The domain is one constant on each side. Vitola's own: `guest_menu.py`, `guest-picker.ts`, `guest-entry.ts`, `vitola-guest.ts`, `guest-view.ts`, `card-menu.ts`, and each language's `guestMenu.ts` and `guestHost.ts`.

#### Later steps, each its own switch

- **"I'd like this one."** A guest taps a cigar and may add a first name. It joins a queue on the host's phone; nothing leaves stock until the host confirms. Confirmed, it is a guest's stick in tonight's gathering (§4c), given away as today, under the name the host picks. The typed name is only a hint and is not kept.
- **Blind tasting on phones.** In a blind gathering (§4c), each guest scores their number and writes a line on their own phone; it lands as that guest line's `score` and `note`, which the host otherwise jots down. The reveal goes up on the large view.
- **The two guest pages link to each other** when both are live in one house ("Drinks" on Vitola's, "Cigars" on Swizzle's), so one code on the TV is enough for the evening. Decided 2026-12-30 (the maintainer, in Swizzle's session: "Yes, link them", then "optionally"). Off unless the host turns it on when starting a page, since one page then hands its guests the other's link; that default is Swizzle's reading of "optionally", not the maintainer's words. Offered only when the other integration is there, found at run time, with neither needing the other. The link goes when either page ends.

**Order of building.** Vitola builds the guest page first (Swizzle's is its Phase 7), so that Swizzle copies it as it copied the skeleton. How the code is split, agreed with Swizzle's session on 2026-12-30:
- **The shared part** owns the code in the link, start, end and running out, the TV's short code, the limits, the headers, the page's frame, the QR code and the asking again. Its `guest_page` record holds its own fields and one `options` object that only the product reads (Vitola's: `humidor_ids`, `min_sticks`, `show_score`).
- **The product supplies** two things on the server: what a guest sees (`view(options, language)` → a title and the entries, each `{id, name, photo_id, …the product's fields}`, built only from the fixed list, and the thing the test checks), and a picture (`photo(options, photo_id)` → a file, or nothing when it isn't in the view). And two on the page: how one entry is drawn, and the picker's questions and how it chooses.
- **The shared part assumes nothing about an entry** beyond its id, name and picture: no count, size or score. An entry may carry "unavailable", for a product that would sooner show what has just run out than drop it.

**To decide:**
- Whether the picker's drink question, with Swizzle live, puts tonight's drinks on top of the plain kinds. A later step that linking the two pages (above) makes possible; the maintainer has not asked for it. Swizzle would offer plain facts about a drink (its name, families, main ingredient, strength) and Vitola would turn them into its own kinds, so a change to the kinds never needs a Swizzle release.

### 13.7 Pairing with what you can make in Swizzle [asked 2026-12-30; designed; the two new kinds built 2026-12-30, released in 0.24.0; the rest not built]
"Goes with" (§13.3) says which kinds of drink suit a cigar. With Swizzle, the drinks app beside Vitola, on the same Home Assistant, it also names the ones that can be had tonight: "You can make: Old Fashioned, Boulevardier", "You have: Zacapa 23". The guide still decides what fits; Swizzle only says what is there.

**Rules.**
- **Neither needs the other.** Vitola asks at run time whether Swizzle's action is there. There is no dependency in the manifest, and nothing to install or set up. Without Swizzle, or when it doesn't answer, everything is as in §13.3, with no error and no hint to go and get it.
- **Swizzle gives plain facts and Vitola judges.** Which kind a drink is, and what goes with a cigar, is decided in Vitola alone, so a change to the kinds never needs a Swizzle release.
- **Asked each time, never stored.** No Swizzle id, drink or bottle is kept in Vitola, its export or its log. A drink's name is stored only when the user picks it for a smoke, as if they had typed it.
- **Everything stays on the box.** It is one action call inside Home Assistant.
- **It only reads.** Vitola logs no pour and lowers no bottle.
- **The guest page is not part of this** (§13.6). It works its pairings out from the cigar's own facts, and no bottle or drink from Swizzle reaches it. The test that lists what a guest may see covers this.

**What Swizzle provides.** Its action `swizzle.what_can_i_make`, already in its spec (§3 there) and returning response data. Vitola calls it with `language` and reads `entries`, in Swizzle's own order (its best guess at what to show first). For each entry:

| Field | What it is |
|---|---|
| `type` | `drink` (mixed, a version of it can be made now), `served` (served as it is: a beer, a wine, a soda) or `bottle` (a spirit or fortified wine on hand that is not marked as served) |
| `name` | In the language asked for; a bottle's own label when it has one |
| `families` | For a drink, Swizzle's fixed family keys: `sour`, `highball`… |
| `base` | The main ingredient as Swizzle's built-in ids, from general to specific: `[whiskey, bourbon]`. An ingredient the user added gives the built-in ones above it |
| `abv` | Estimated percent, or empty |
| `alcohol` | true or false |
| `path` | Where it opens in Swizzle's panel |

```yaml
entries:
  - type: drink
    name: Old Fashioned
    families: [stirred_strong]
    base: [whiskey, bourbon]
    abv: 32
    alcohol: true
    path: /swizzle/drink/old_fashioned
  - type: bottle
    name: Zacapa 23
    families: []
    base: [rum, aged_rum]
    abv: 40
    alcohol: true
    path: /swizzle/item/…
```

- **"Can be made now"** is Swizzle's *ready* and *ready with a swap* (§5 there), at any bar in use. What has to be fetched from another bar, is one short, or is out is left out. Nor does it say which bar, how much is left, ratings or who made what: Vitola has no use for it.
- **`bottle` is there because spirits are not served as they are in Swizzle unless the user says so** (§4a there), and a rum neat is what most often goes with a cigar.
- **Fields may be added, never renamed or given a new meaning.** Vitola skips an entry it can't read and ignores fields it doesn't know.
- **No answer within 2 seconds counts as no Swizzle** for that page. The page shows the guide first and fills the names in when they come, so it never waits.

**Two new kinds** (§13.3's table; built 2026-12-30). They are useful without Swizzle too, so they came first:

| Kind | Family | Weight | Leans on | Does |
|---|---|---|---|---|
| Sour (daiquiri, whiskey sour, margarita) | Cocktails | 3 | fruit, sweet | fresh |
| Alcohol-free cocktail | Without alcohol | 2 | fruit, floral / herbal | fresh |

- **Sour** takes daiquiri, whiskey sour and sidecar from *Strong cocktail*, where they sat before, and adds margarita, mai tai, gimlet, caipirinha and any name with "sour" in it (a sour beer is an ale). It does not count as strong (rule 4). *French 75* is a long drink.
- **Alcohol-free cocktail** is told by words such as "virgin", "mocktail" and "alcohol-free" beside or instead of a cocktail's name; they win over it. Before, "Virgin Mojito" counted as a long drink, with alcohol, in Stats and among your own smokes. It is a branch of its own. The same words beside a beer make it an alcohol-free beer. Beside a wine or a spirit they leave it without a kind, and the form asks: there is no kind for those, and the one with alcohol would be wrong.
- **Drinks already on the list keep their kind.** Vitola can't tell its own guess from the user's answer, so a stored "Daiquiri" stays a strong cocktail until someone changes it in Settings → Drinks. The release notes say so.
- **Tried on the rules, 2026-12-30,** over the 15 pairs of a strength and a light, medium or dark wrapper: the three suggestions change for 2 of them. A medium maduro gets a sour, and a mild to medium cigar in a light wrapper gets an alcohol-free cocktail.
- Both get their word in all eight languages and a place in each glossary line for drinks (§6c). No storage change: a kind is a key.

**From Swizzle's facts to a kind** (one table in Vitola, the first that fits):
1. **A drink without alcohol** is an alcohol-free cocktail.
2. **A drink by its family:** sour or tiki → sour; highball, fizz or spritz → long drink; stirred and strong → strong cocktail. With several, that order counts.
3. **Any other drink by its strength:** 20 % or more → strong cocktail, less → long drink. With no strength known it has no kind.
4. **A bottle, or something served as it is, by its `base`,** the most specific id Vitola knows: `islay_scotch` → peated whisky, `reposado_tequila` → aged tequila, `ipa` → IPA, `cola` → cola.
- **No kind, not shown:** vodka, vermouth, cider, liqueurs and whatever else the table lacks. The name is never used to guess: Swizzle knows what a drink is.

**What it does to the suggestions.**
- **A kind nothing on hand belongs to steps back a little:** 0.05 off its score, half a caution (§13.3, rule 4). So between two kinds that go about equally well, the one you can have wins, and a clearly better match still shows.
- **Coffee, tea, mate and hot chocolate never step back.** Swizzle isn't asked about them, and most homes have them.
- **An empty answer changes nothing.** Someone who has just installed Swizzle and entered no bottles sees the guide as before.
- **The rest holds:** your own smokes first, one per family, always one without alcohol, the alcohol setting, and a true reason on every line.
- **Tried on the rules, 2026-12-30,** with a made-up bar (bourbon, aged rum, Scotch, gin, red wine, lager, cola and the three cocktail kinds with alcohol): 34 of the 45 suggestions could be had, coffee, tea and chocolate counted in, against 28 without it, and 5 of the 15 cigars got a different drink. At 0.1 it would be 39, with 8 changed: too much say for the shelf.

**Where it shows.**
- **Cigar page, "Goes with":** under a kind's reason, up to three names: "You can make: …" for drinks, "You have: …" for bottles and what is served as it is. Names you have had with this cigar come first, then Swizzle's order. Tapping one opens it in Swizzle. A kind with nothing on hand has no such line, and nothing says it is missing.
- **Log a smoke and Start smoke:** tapping a kind lists your own drinks of that kind, as today, and then Swizzle's. Picking one fills in its name.
- **Typing a drink:** when the name is one of Swizzle's, its kind comes from the facts, so the form doesn't ask. The household's own answer for that name still wins.
- **Tonight's pick:** with `show_pairing` on, the first name follows its kind: "With: aged rum (Zacapa 23) or espresso".
- **`vitola.suggest_pairing`:** each suggestion gets `on_hand`, a list of `{name, path}`, empty without Swizzle.
- **Settings → Drinks:** "Use what Swizzle can make", a household setting, on by default, shown only when Swizzle is there.

**Order of building.**
1. **The two kinds, and the words that tell them.** Vitola alone. *Built 2026-12-30, released in 0.24.0.*
2. **The rest, built against a made-up `swizzle.what_can_i_make`** in the tests and the demo. Tests: no Swizzle, a slow one, a failing one, broken entries and an empty answer all give today's suggestions; nothing from Swizzle is in the store, the export or the guest page.
3. **Released once it has been tried with the real one.** That needs Swizzle's drinks (its phase 2), its matching (phase 3) and the action, which is in phase 5 there and could come with phase 3. The fields above have to go into Swizzle's spec first.

**To decide:** the numbers for Sour and Alcohol-free cocktail, and the 0.05, are a first draft for the maintainer to mark up, as the table in §13.3 was.

**Not in this:** tonight's drinks in the guest page's picker (still under "To decide" in §13.6; it could read the same facts, but only for what is on Swizzle's live guest menu), Swizzle suggesting a cigar for a drink, and "one bottle away" suggestions.
