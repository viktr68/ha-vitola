# Vitola

**Cigar humidor & tasting journal for Home Assistant.**

Vitola keeps track of the cigars you own and where each one is (humidor, shelf, compartment, how many, how long they have rested). It also keeps a journal of every smoke: when and where, indoor or outdoor, the conditions at the time, flavors by third, scores and photos. Because it runs inside Home Assistant, it reads your humidor's humidity and temperature sensors, and the weather during a smoke, so you don't have to type them in.

> **Status: early (0.3).** Humidors with shelves and compartments, cigars, purchases, where every stick is, and a tasting journal with conditions from Home Assistant and photos. Weather for smokes away from home and band scanning come later. English only for now. See [SPEC.md](SPEC.md) for the plan.

<p>
  <img src="docs/screenshots/humidors.jpg" alt="Humidors: live humidity and temperature, sticks per shelf and compartment" width="200">
  <img src="docs/screenshots/cigar.jpg" alt="A cigar: where its sticks are, how long they have rested, reviews and purchases" width="200">
  <img src="docs/screenshots/review.jpg" alt="A review: flavors by third, construction and the weather during the smoke" width="200">
  <img src="docs/screenshots/journal.jpg" alt="The journal: every smoke, searchable, with scores and favorites" width="200">
</p>

## What it does

- **Humidors** with their humidity and temperature sensors, a target range, shelves (each optionally split into compartments), and when the Boveda packs were last changed.
- **Purchases**, a whole order at a time: the store, order number and dates once, then each cigar in it. Paste the product link and the store fills in; pick or add the cigar; box, packs or singles; price per stick; put the sticks on one or more shelves, or mark some given away (bought two packs and handed one to a friend).
- **Where every stick is**: smoke one, move some, give some away (and to whom), or fix a count after a hand count. For each purchase, sticks in humidors + smoked + given away always equals what you bought.
- **Journal**: smoke a stick and review it in one go, or review one you had somewhere else. Where and when, indoor or outdoor, drink, cut and light, construction, flavors by third from a flavor wheel (plus your own tags), score, would buy again, favorites and photos from the phone camera.
- **Conditions filled in for you**: for smokes at home, the temperature and humidity of the room, or outdoors the weather entity's temperature, humidity, wind, gusts and dew point, read for the time the smoke started (from history, so a review written the next day still gets them). Away from home, outdoors, the weather for that hour from [Open-Meteo](https://open-meteo.com/) if you turn it on. Plus how humid the humidor was over the 7 days before.
- **Scores** on a 100-point, 10-point or 5-star scale; switching converts every score.
- **Entities** per humidor: stick count (with per-shelf and per-compartment breakdowns), a humidity alert, and the humidification age. For the collection: total sticks, distinct cigars, the last review, and an activity event for automations (purchase added, stick smoked, review logged, low stock).
- **Moving in from My Humidor**: pick the files of a My Humidor (iPhone) backup, check a preview of the humidors, cigars, stock and reviews it would add, then import. Nothing already in Vitola is overwritten (only empty fields are filled), likely duplicates start unticked, and an import can be undone until any of it is used.
- **Fill from link**: paste a store's product link and Vitola suggests the store, cigar, pack size and price from the page's public details, for you to tick and save.
- **Humidor card** for any dashboard: pick "Vitola humidor" in the card picker to show one humidor's humidity, temperature, stick count and the cigars on each shelf; tap a cigar to open it.
- **Export** everything as one zip (data plus photos), or your stock and journal as CSV files for a spreadsheet.
- **Actions** for automations and voice: `vitola.add_purchase`, `vitola.move`, `vitola.smoke`, `vitola.log_review`, `vitola.scan_band`.

### Scan a band

When you add a new cigar (on Add purchase, or when logging a smoke of a cigar that isn't in Vitola yet), **Scan band** lets you take or pick a photo of the band. Home Assistant's AI Task reads it and Vitola fills in the brand, line, vitola name, wrapper and country it could read, each marked "from scan" for you to check and change. If the cigar is already in your collection, Vitola offers it instead of making a duplicate. Nothing is saved until you save, and the photo becomes the cigar's band photo either way.

- **It needs an AI Task entity you set up yourself**, one that accepts images, from an AI integration in Home Assistant (Settings → Devices & services). Vitola ships no AI of its own. Without one, the button doesn't show; Settings → Band scan says what is missing and lets you pick which entity to use (default: the one Home Assistant prefers, under Settings → System → AI).
- **What is sent where:** only when you press Scan band, the band photo (resized, without any location or other metadata) goes to that AI service, which may be a cloud service. Vitola itself sends it nowhere.
- It reads only what is printed on the band, so size, strength and blend are left for you. A band it can't read just says so and leaves the form as it was.
- `vitola.scan_band` does the same for automations: give it a Vitola `photo_id` or a `media_content_id` (such as a camera snapshot) and it returns the suggestions and any matching cigars, saving nothing.

## Install

Vitola is not listed in the Home Assistant Marketplace yet. Until it is, add it from its GitHub link:

[![Open your Home Assistant instance and open this repository in the Marketplace.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=viktr68&repository=ha-vitola&category=integration)

Or by hand:

1. In Home Assistant, open **Settings → Marketplace → Add from link**.
2. Paste `https://github.com/viktr68/ha-vitola` and select **Add**.
3. Open **Vitola**, select **Install**, then restart Home Assistant.
4. Go to **Settings → Devices & services → Add integration → Vitola**.

A **Vitola** entry appears in the sidebar.

Requires Home Assistant 2026.11 or newer.

## Your data

- All data stays on your Home Assistant box, in `.storage/vitola.data`. It is included in your Home Assistant backups.
- Photos are stored in `/config/vitola/photos`, outside `/config/www`, and are only served to signed-in users. They are resized and saved without any EXIF metadata, so the location your phone recorded is not kept.
- Exports are only served to signed-in users. Files uploaded for an import are kept in `/config/vitola/import` only until the import is saved or cancelled (and deleted after a day if it never finishes).
- Vitola contacts no outside service on its own. Two exceptions, both your choice (and band scan, which hands a band photo to the AI service you set up in Home Assistant, only when you press it):
  - **Fill from link**: when you press it, your Home Assistant opens that one product page (and its picture, if you tick it). It never opens addresses on your own network.
  - **Weather away from home**, off until you turn it on in Vitola's settings: for an outdoor smoke at an away place with coordinates, those coordinates (rounded to about 1 km) and the date go to Open-Meteo. Weather data by [Open-Meteo.com](https://open-meteo.com/), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- When using your phone's location arrives, it will be off until you turn it on.

## Development

```bash
python3 -m venv .venv
.venv/bin/pip install -r requirements_test.txt
.venv/bin/pytest
```

The panel is TypeScript + Lit in `frontend/`, built into one file that is committed (the Marketplace installs straight from the repo):

```bash
cd frontend && npm ci && npm run build
```

CI runs the HACS action, hassfest, the tests and a check that the committed panel bundle matches the source, on every push. A release's tag must equal the `version` in `custom_components/vitola/manifest.json` (no leading `v`); see [CHANGELOG.md](CHANGELOG.md).

The screenshots use made-up brands and a local demo instance.

## License

MIT, see [LICENSE](LICENSE).
