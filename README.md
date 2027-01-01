# Vitola

**Cigar humidor & tasting journal for Home Assistant.**

Vitola keeps track of the cigars you own and where each one is (humidor, shelf, compartment, how many, how long they have rested). It also keeps a journal of every smoke: when and where, indoor or outdoor, the conditions at the time, flavors by third, scores and photos. Because it runs inside Home Assistant, it reads your humidor's humidity and temperature sensors, and the weather during a smoke, so you don't have to type them in.

> **Status: before 1.0.** Humidors with shelves and compartments, cigars, purchases and where every stick is; a tasting journal with flavors by third, photos, and the conditions of each smoke from Home Assistant (and Open-Meteo away from home, if you turn it on); stats, climate history, live smokes, blind tastings, imports and exports, notification blueprints, Assist, dashboard cards, and a guest page with tonight's menu. In English (US and UK), Swedish, Spanish, German, French, Dutch and Italian. 1.0 comes after a stretch of real use. See [CHANGELOG.md](CHANGELOG.md) for what each release added and [SPEC.md](SPEC.md) for the plan.

*A "vitola" is a cigar's size and shape, so other cigar apps and websites use the name too. This one, Vitola for Home Assistant, is not affiliated with any of them.*

<p>
  <img src="docs/screenshots/humidors.jpg" alt="Humidors: live humidity and temperature, sticks per shelf and compartment" width="200">
  <img src="docs/screenshots/cigar.jpg" alt="A cigar: drawn to scale, its pace, and where its sticks are and how long they have rested" width="200">
  <img src="docs/screenshots/review.jpg" alt="A review: score, summary and flavors by third" width="200">
  <img src="docs/screenshots/journal.jpg" alt="The journal: every smoke, searchable, with scores and favorites" width="200">
  <img src="docs/screenshots/stats.jpg" alt="Stats: smokes per month and a smoking calendar" width="200">
  <img src="docs/screenshots/pick.jpg" alt="What should I smoke?: a pick for the time you have, with the reasons" width="200">
  <img src="docs/screenshots/live-smoke.jpg" alt="A live smoke: the time since lit, and flavors for each third" width="200">
  <img src="docs/screenshots/climate.jpg" alt="A humidor's climate: humidity and temperature over 30 days" width="200">
  <br>
  <img src="docs/screenshots/cards.jpg" alt="Seven of the eight dashboard cards" width="800">
</p>

## What it does

- **Humidors** with their humidity and temperature sensors, a target range, shelves (each optionally split into compartments), and when the Boveda packs were last changed. A box can stay in its box on the shelf, a shelf can show its cigars side by side at one scale, shelves fold, and a search box finds a cigar.
- **Purchases**, a whole order at a time: the store, order number and dates once, then each cigar in it. Paste the product link and the store fills in; pick or add the cigar; box, packs or singles; price per stick; put the sticks on one or more shelves, or mark some given away (bought two packs and handed one to a friend).
- **Where every stick is**: smoke one, move some, give some away (and to whom), or fix a count after a hand count. For each purchase, sticks in humidors + smoked + given away + written off always equals what you bought.
- **Stock count**: stand at the humidor with your phone and go shelf by shelf, ticking what is right and correcting what is not. Nothing changes until you review the differences and say what happened to each (smoked without a review, given away, moved, lost). The latest count can be undone.
- **Climate history**: each humidor's humidity and temperature over a day, a week, a month or a year, how much of the time it stayed in range, and the average climate each purchase has rested in. Read from the history Home Assistant already keeps for the sensors you linked.
- **Recovery**: with a door sensor linked too, how long after the door closes the humidity is usually back, and whether that is slower or faster than a month ago. A humidor is only compared with its own past. Tap an opening on the graph to see what it did.
- **Pause alerts**: seasoning a new humidor, testing the hygrometer or cleaning? Pause that humidor's humidity alert for a set time and say why. It comes back by itself, and the paused stretch is left out of the humidor's figures but stays on the graph, shaded.
- **Aging goals**: give a purchase a rest goal (or a default on the cigar, or one in Settings for rest after shipping) and it shows as fresh, resting or ready, with the date it is ready. The Humidors screen can show only what is ready to smoke; `sensor.vitola_ready_to_smoke` counts it, and the activity event fires `ready_to_smoke` once when a goal is reached.
- **What should I smoke?**: a picker on the Humidors screen suggests sticks from your stock by the time you have, strength, humidor, readiness, your past scores or how alike they are to a cigar you pick, says why and where each one is, and opens Log a smoke from a suggestion. `vitola.suggest_smoke` returns the same suggestions to automations and voice.
- **Journal**: smoke a stick and review it in one go, or review one you had somewhere else. Where and when, indoor or outdoor, drink, cut and light, construction, flavors by third from a flavor wheel (plus your own tags), score, would buy again, favorites and photos from the phone camera. The cigar page and each review show their photos large across the top; swipe for the rest, tap to open one whole.
- **Live smoke**: tap Start smoke on a stick and a timer runs while it burns, on any device and through a restart. Mark the second and final thirds, note flavors as you go, add photos, then Finish: it is saved to the journal with the conditions averaged over the whole smoke, and the review opens for the rest. Cancel puts the stick back.
- **What goes with it**: each cigar's page suggests three kinds of drink and says why, from its strength, flavors and wrapper, always one of them without alcohol (or all, with a switch in Settings). What you have scored well with that cigar yourself comes first. The guide is Vitola's own: nothing is fetched and no AI is used. Vitola works out what kind each of your drinks is from its name and remembers it (change it in Settings → Drinks), and Stats shows how each kind scored with which cigars.
- **Conditions filled in for you**: for smokes at home, the temperature and humidity of the room, or outdoors the weather entity's temperature, humidity, wind, gusts and dew point, read for the time the smoke started (from history, so a review written the next day still gets them). Away from home, outdoors, the weather for that hour from [Open-Meteo](https://open-meteo.com/) if you turn it on. Plus how humid the humidor was over the 7 days before.
- **Smoking with others**: log an evening once (place, time, conditions) with everyone's stick. Household members add their own reviews from their own phones; guests are remembered names, a stick you give them leaves stock as given away, and their verdict can be jotted without counting in any average. The journal shows the evening as one entry with everyone side by side, and the cigar page shows each person's average.
- **Stats** with graphs: your collection by brand, country, wrapper, strength and shape; smokes and scores per month; your most-used flavors; spend and best value; how long your stock has rested. Worked out from your own records, at purchase price, with currencies kept apart.
- **Scores** on a 100-point, 10-point or 5-star scale; switching converts every score.
- **Cigar lengths** in millimeters or inches: the same as Home Assistant, or your own choice in Vitola's settings (inches with °C, for example).
- **Entities** per humidor: stick count (with per-shelf and per-compartment breakdowns), a humidity alert, the humidification age, "door left open" when a door sensor is linked, and the recovery time when a door and a humidity sensor are. For the collection: total sticks, distinct cigars, the last review, the wishlist count, how many supplies are running low, an activity event for automations (purchase added, stick smoked, review logged, low stock, smoke started, smoke finished, added to wishlist, tag scanned, gathering logged, alerts paused and resumed), and a "smoking" sensor that is on while a smoke is going (for lights, a fan or do-not-disturb).
- **Moving in from My Humidor**: pick the files of a My Humidor (iPhone) backup, check a preview of the humidors, cigars, stock and reviews it would add, then import. Nothing already in Vitola is overwritten (only empty fields are filled), likely duplicates start unticked, and an import can be undone until any of it is used.
- **Fill from link**: paste a store's product link and Vitola suggests the store, cigar, pack size and price from the page's public details, for you to tick and save.
- **Published ratings**: type in a magazine's score for a cigar (Cigar Aficionado, Cigar Journal or any other, with the year), then sort the wishlist and your stock by it and see in Stats where you and the magazine disagree. A cigar keeps a history of them (a later review, or another magazine); the latest is the one shown and sorted by. It never mixes with your own scores, and Vitola never fetches it.
- **Score badges**: on the cigar page, in lists and on the cards, *Yours* (the household's average) is a filled badge and *Published* an outlined one, so the two never look like the same number.
- **Wishlist** of cigars to try or buy again, shared by the household: a note, priority and link per cigar, your average score and current stock beside it. "Buy" opens Add purchase already filled in, and saving the purchase ticks it off.
- **Supplies**: humidity packs, beads, butane and the rest, counted with − and +, with a warning when one runs low. Changing a humidor's packs offers to take them from the list.
- **Humidor card** for any dashboard: pick "Vitola humidor" in the card picker to show one humidor's humidity, temperature, stick count and the cigars on each shelf; tap a cigar to open it.
- **Notifications and a calendar**: four ready-made automation blueprints (humidity alert, humidification due, low stock, ready to smoke) and `calendar.vitola` with ready dates and humidification due dates; see [Notifications](#notifications).
- **When I smoke**: a blueprint that runs your own actions when a smoke starts and ends, for chosen places, settings, people, at home or away: a patio heater outdoors, the purifier indoors until the air is clear again. See [When I smoke](#when-i-smoke).
- **More dashboard cards**: the last review (or the last few), tonight's pick from your stock, a short "smoke one" list, the wishlist, stats, and what's being smoked now. See [Dashboard cards](#dashboard-cards).
- **Print** what's in stock as a list for the humidor door, a master list by brand, or a menu for guests; **share a review as an image** (square or story) made on your phone, with private details left out unless you tick them. Vitola uploads nothing.
- **Guest page**: tonight's cigars on a TV and on your guests' own phones. They scan a code, see the menu and get help choosing, with no app, account or login. See [Guest page](#guest-page).
- **Labels and tags**: print QR labels for humidors, shelves and boxes, or link Home Assistant's NFC tags to them; scanning one opens that place in Vitola (see below).
- **Export** everything as one zip (data plus photos), or your stock and journal as CSV files for a spreadsheet.
- **Actions** for automations and voice: `vitola.add_purchase`, `vitola.move`, `vitola.smoke`, `vitola.log_review`, `vitola.scan_band`, `vitola.add_to_wishlist`, `vitola.remove_from_wishlist`, `vitola.start_smoke`, `vitola.finish_smoke`, `vitola.cancel_smoke`, `vitola.pause_alerts`, `vitola.resume_alerts`, `vitola.suggest_pairing`.
- **Ask Assist** about your humidor, by voice or text (see below).
- **English (US and UK), Swedish, Spanish, German, French, Dutch and Italian**: the panel, the cards, the print list, shared images, entities and errors follow the language you picked in your Home Assistant profile. Spanish is Latin American and serves both of Home Assistant's Spanish choices. All but English and Swedish are new: Assist still answers in English in them, and corrections from cigar smokers who speak them are welcome as issues. Other languages fall back to English.
- **Your number, date and time settings**: the panel and the cards also follow the number format, 12 or 24-hour clock, date format and time zone in your Home Assistant profile, so each person in the household sees their own.

## Dashboard cards

Vitola adds eight cards to every dashboard. Find them in the card picker under "Vitola"; each has a visual editor, so no YAML is needed. They only read: every tap opens the Vitola panel, and nothing leaves stock until you save the Log a smoke form there. Each card's title opens its own screen in the panel (the humidor, the Wishlist, Stats…), and the "Vitola" link in the corner opens the panel.

**You pick what each card shows.** Every card's editor has a "Show" section with a switch for each part: pictures, scores (published, yours, both or none), where a stick is, the Buy button, each figure on the stats card, the "Vitola" link and so on. A new card starts with the essentials; switch on what you want.

- **Vitola humidor**: one humidor's humidity, temperature, stick count and the cigars on each shelf. It can stop after a number of cigars (`rows`) with a link to the rest. Switch on the scores on each line (`scores`), the Ready and Resting badges (`show_aging`), how much of the last 7 days was in range (`show_in_range`), shelves that fold when you tap their name (`show_fold`), or a **Find a cigar** box (`show_search`). With the search on and the shelves off it is a small "where is it?" card.
- **Vitola last review**: the newest review (or the last few, yours or everyone's) with the cigar, score, date, place and the first line of the summary. Tap one to open it.
- **Vitola tonight's pick**: one cigar from your stock, from the same picker as "What should I smoke?" with the filters you set in the card, with where it is (and "Box · 14 of 20" when it is in its box) and why. It stays the same all day; **Another** shows the next one and **Smoke this** opens Log a smoke for that stick. It can also say what to drink with it (off unless you switch it on).
- **Vitola smoke one**: a short list of what is in stock (one humidor or all), by what you smoked most lately, by name or by published rating, each with a **Smoke** button that opens Log a smoke for that stick. Switch on **Find a cigar** (`show_search`) to reach everything in stock from the card.
- **Vitola wishlist**: the cigars you still want, by priority, by published rating or newest first, with how many you have, each with a **Buy** button that opens Add purchase.
- **Vitola stats**: sticks, cigars, smokes, average score and value for the last 12 months, this year or all time, with "Smoke these first" and "Running out" under them.
- **Vitola now smoking**: the smokes going now, with how long since each was lit and which third it's in. To show it only while someone smokes, set the card's visibility to `binary_sensor.vitola_smoking` being on.
- **Vitola guest menu**: tonight's cigars as your guests see them on the [guest page](#guest-page), for a tablet that is signed in to Home Assistant. Pick the humidors, leave out cigars with few sticks left (`min_sticks`), and switch on your score (`show_score`) if you like.

```yaml
type: custom:vitola-humidor-card
rows: 10
scores: both
show_aging: true
show_fold: true
```

```yaml
type: custom:vitola-humidor-card
title: Where is it?
show_shelves: false
show_search: true
```

```yaml
type: custom:vitola-last-review-card
count: 3
only_mine: true
```

```yaml
type: custom:vitola-pick-card
minutes: 75
strength: [medium, medium_full]
ready_only: true
```

```yaml
type: custom:vitola-smoke-card
rows: 5
sort: recent
```

```yaml
type: custom:vitola-wishlist-card
sort: rating
```

```yaml
type: custom:vitola-stats-card
period: year
show_value: false
show_running_out: false
```

```yaml
type: custom:vitola-now-smoking-card
only_mine: true
```

```yaml
type: custom:vitola-menu-card
min_sticks: 2
```

## Guest page

A menu of tonight's cigars for people who have no login to your Home Assistant. It is off until you start it.

1. On the Humidors screen (or in Settings), open **Guest page**. Pick the humidors and how long it runs: 3, 6, 12 or 24 hours. You can leave out cigars with few sticks left, and show your score.
2. Guests **scan the code** with their phone's camera and see each cigar with its picture, size, wrapper, strength, country and what goes with it. **Help me choose** asks how long they have, how strong and what they are drinking, and suggests up to three; **Surprise me** picks one.
3. **On a TV**, open the short address the panel shows in the TV's web browser. The TV shows a code; type it in Vitola and the menu appears, with the QR code in the corner. On a computer or tablet, use **Open the large view**.
4. **End** it when the evening is over, or let it run out. The link is dead from then on, and starting again makes a new one.

- **Guests only look.** The page changes nothing, and nothing they tap is sent back. It never shows counts, prices, stores, humidors, dates, notes, reviews or anyone's name. To keep a cigar off the menu, edit it and tick **Not on the guest menu**.
- **Guests must be on a network that reaches Home Assistant.** Many guest Wi-Fi networks are set up not to. Try the link on yours before the evening.
- **It works only at home** unless an admin turns on "Allow the guest page on the remote address" in Settings and you choose "From anywhere" when you start it. The page can then be reached from the internet, without a login, by anyone who has the link, until it ends.
- **Behind a reverse proxy**, make sure it passes on the visitor's address (`X-Forwarded-For`, with `trusted_proxies` set in Home Assistant). A proxy that doesn't makes every visitor look as if they were at home.

## Scan a band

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

## Notifications

Four automation blueprints send a notification to your phone (through the Home Assistant app) or any other notifier, with no YAML to write. Select a button to import one into your Home Assistant, then create an automation from it: pick the humidors (where it applies) and where to send it. Each has optional quiet hours: a message due then waits until they end. When you add a humidor later, add it to your humidity and humidification automations too.

| Blueprint | Tells you when | Needs | Import |
|---|---|---|---|
| Humidity alert | A humidor's humidity has been outside its target range for the time set on the humidor. Says the reading and the range; optionally again when it is back in range, and every N minutes while it stays out. Optionally also when a humidor's door is left open (pick its "Door left open" entities). Pausing a humidor's alerts is not told as "back in range". | A humidity sensor linked to the humidor (a door sensor for the door option). | [![Import blueprint](https://my.home-assistant.io/badges/blueprint_import.svg)](https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fgithub.com%2Fviktr68%2Fha-vitola%2Fblob%2Fmain%2Fblueprints%2Fautomation%2Fvitola%2Fhumidity_alert.yaml) |
| Humidification due | The Boveda packs or beads reach an age you pick (default 60 days). Once, not every day; again after you mark them changed. | The humidification kind and "Last changed" date set on the humidor. | [![Import blueprint](https://my.home-assistant.io/badges/blueprint_import.svg)](https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fgithub.com%2Fviktr68%2Fha-vitola%2Fblob%2Fmain%2Fblueprints%2Fautomation%2Fvitola%2Fhumidification_due.yaml) |
| Low stock | A cigar or a supply (humidity packs, butane…) falls to its low-stock mark; names it and how many are left. | A low-stock mark on the cigar or supply. | [![Import blueprint](https://my.home-assistant.io/badges/blueprint_import.svg)](https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fgithub.com%2Fviktr68%2Fha-vitola%2Fblob%2Fmain%2Fblueprints%2Fautomation%2Fvitola%2Flow_stock.yaml) |
| Ready to smoke | A purchase reaches its aging goal; names the cigar, the sticks and where they are. Optionally only for some humidors. | An aging goal on the purchase (or a default one). | [![Import blueprint](https://my.home-assistant.io/badges/blueprint_import.svg)](https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fgithub.com%2Fviktr68%2Fha-vitola%2Fblob%2Fmain%2Fblueprints%2Fautomation%2Fvitola%2Fready_to_smoke.yaml) |

Or import by hand: **Settings → Automations & scenes → Blueprints → Import blueprint**, and paste the file's link from [`blueprints/automation/vitola`](blueprints/automation/vitola). Re-import a blueprint from its menu to get fixes. The blueprints are in English: Home Assistant has no way to translate a blueprint, so edit the messages in your automation if you want them in another language.

**Calendar:** `calendar.vitola` shows the day each purchase is ready to smoke and the day each humidor's humidification is due (set "Change every" on the humidor; 60 days by default). Turn on "Show smokes on the Vitola calendar" in Vitola's settings to add your smokes and their scores too.

## When I smoke

[![Import blueprint](https://my.home-assistant.io/badges/blueprint_import.svg)](https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fgithub.com%2Fviktr68%2Fha-vitola%2Fblob%2Fmain%2Fblueprints%2Fautomation%2Fvitola%2Fwhen_smoking.yaml)

The **Vitola - when I smoke** blueprint runs your own actions when a live smoke starts, and again when it ends (finished, cancelled, or closed by Vitola after 4 hours). Create one automation from it per rule: the action fields take any action Home Assistant has, so you can turn on a heater, play music, dim lights or start a fan.

- **When it applies** (leave a choice empty to cover every smoke): the **places** (type the names as they are in Vitola), the **setting** (indoor, outdoor, covered outdoor), **at home or away** (from the place's home mark), **who** (people in Home Assistant; empty also covers smokes started by automations), and **extra conditions** such as "after sunset". The extra conditions are checked when the smoke starts; what runs when it ends runs even if they no longer hold, unless you turn on "Check the extra conditions when it ends too".
- **When it ends**, it waits, in this order: until nobody else is still smoking somewhere this rule covers (on by default), the delay you set (0–120 minutes), and, if you pick an air sensor, until it is at or under your value (at most the longest wait, 60 minutes by default). Then the "when it ends" actions run.
- In the actions, `event` holds the smoke: `{{ event.cigar }}`, `{{ event.place }}`, `{{ event.setting }}`, `{{ event.is_home }}`, `{{ event.smoked_by }}` (a user id), and when it ends `{{ event.outcome }}` (`finished`, `cancelled` or `auto_closed`) and `{{ event.duration_min }}`.
- **Two people at once.** The start actions run for each smoke the rule covers, so make them safe to repeat ("turn on", not "toggle"). The end actions run once, after the last covered smoke has ended. If someone lights up while the rule is waiting to run its end actions, that wait is dropped and the end actions run after their smoke instead. A smoke the rule doesn't cover (another place, or away) never holds it up.

**Example: patio heater outdoors.** Setting: Outdoor and Covered outdoor; At home only. When the smoke starts: turn on `switch.patio_heater`. When it ends: turn it off. Extra condition: `sensor.outdoor_temperature` below 15 (it is still turned off at the end if it got warmer meanwhile).

**Example: purifier indoors.** Setting: Indoor; At home only. When the smoke starts: set `fan.living_room_purifier` to 100%. When it ends: set it back to auto (`fan.set_preset_mode`). Clear the air first: `sensor.living_room_pm25`, at or under 12, longest wait 60 minutes, so it keeps running at full speed until the smoke has cleared.

## Ask Assist

Vitola works with your own Assist setup. It adds intents to Home Assistant; your conversation agent does the talking. Vitola itself makes no AI calls and sends nothing anywhere. It answers in English or Swedish, the language of your Assist pipeline; in another language it answers in English.

You can ask:

- "How many cigars do I have?", "How many Padróns do I have?", "What's in the cabinet?"
- "Where are my Hemingways?" (humidor, shelf, compartment and how many)
- "How is the cabinet doing?", "How are my humidors?" (humidity and temperature against the target range, and days since the humidification was changed)
- "What did I smoke last?", "When did I last smoke a Padrón 1964?" (with your score)
- "What's running low?" (cigars at or under their low-stock level)
- "I'm smoking a Padrón Exclusivo from the desk" takes one stick out of stock, like the `vitola.smoke` action. If the name fits more than one cigar, or the cigar is in more than one place, it changes nothing and tells you the choices.

In Swedish: "Hur många cigarrer har jag?", "Vad finns i skåpet?", "Var är mina Hemingways?", "Hur mår humidorerna?", "Vad rökte jag senast?", "Vad håller på att ta slut?", "Jag röker en Padrón Exclusivo från skåpet".

Names are matched ignoring case, accents and punctuation, on brand, line and vitola name, and plurals are fine. Vitola never guesses a near-miss: a name it doesn't know gets "I found no cigar called …". "What did I smoke" uses the Home Assistant user you are signed in as; from a voice satellite, where there is no user, it uses everyone's reviews and says whose smoke it was. Nothing is deleted, bought or moved by voice.

**With an AI agent** (OpenAI, Anthropic, Google, Ollama and others), allow it to control Home Assistant with **Assist**: Vitola's intents are offered to it as tools. Nothing else to set up.

**With the built-in Home Assistant agent**, add the sentences for your language: copy [`docs/assist/en/vitola.yaml`](docs/assist/en/vitola.yaml) to `custom_sentences/en/vitola.yaml` in your config folder (Swedish: [`docs/assist/sv/vitola.yaml`](docs/assist/sv/vitola.yaml) to `custom_sentences/sv/vitola.yaml`; both if you use both) and restart Home Assistant. (Integrations from the Marketplace can't add sentences to the built-in agent themselves.) Edit the file to add your own ways of asking.

## Labels and tags

Stick a QR label or an NFC tag on a humidor, a shelf or a box of cigars; scanning it opens that place in Vitola: the humidor, the shelf, or the box with **Log a smoke from this box** one tap away. Scanning only opens a page. It never changes your stock.

**Print labels.** Open **Labels** on a humidor's card (or **Settings → Labels and tags**), tick what to label, pick a size (40×25, 60×35 or 90×50 mm) and press **Print**. Your browser's print dialog opens with a sheet of labels, black on white, with dashed lines to cut along. Printing works best from a computer's browser. Tap any label to see it large, save it as a picture or copy its link.

**What a code opens** is your choice:

- **Home Assistant app** (default): a `homeassistant://navigate/vitola/…` link. Opens in the Home Assistant app on iPhone and Android, at home or away, wherever the app is set up. A phone without the app can't open it.
- **Web address**: the address you have Vitola open on, or Home Assistant's internal or external URL. Opens in any phone's camera or browser, but only where that address works (an internal address only at home).

**A label holds no secret.** The code is only an address and a page path: no password, no token. Opening it still asks for your Home Assistant login if the phone isn't signed in, then opens the page. If what a label points at is gone (a deleted humidor, a renamed shelf, a box smoked down), it opens on a short note with a way onward.

**NFC tags.** Vitola uses Home Assistant's own tags:

1. Write a tag with the Home Assistant app: **Settings → Tags → Add tag → Write** (an NFC-capable phone; on iPhone an XS/XR or newer).
2. In Vitola's **Labels and tags**, link that tag to a humidor, shelf, cigar or box.
3. When the tag is scanned, Vitola fires **Tag scanned** on its Activity event (`event.vitola_activity`, with the target and the page's path), so you can automate on it.

A tag scan doesn't open a page by itself. On **iPhone**, the phone shows a notification; tapping it opens the Home Assistant app, which records the scan. On **Android**, the app records the scan right away. So, unless you turn it off per tag, Vitola then sends the phone that scanned it a notification, **Open … in Vitola**; tap it and the page opens. This uses the companion app's notification link and that phone's `notify.mobile_app_…` action. Scans from anything that isn't a companion-app phone only fire the event.

Prefer the page to open straight away, with no event? Write a label's link (**Copy link** in the large view) onto a tag with any NFC writer app instead. The phone then opens the link itself, the way it opens any link on a tag. How that looks differs by phone and isn't something Home Assistant documents; on iPhone a web link shows up as a notification to tap.

Vitola works without Home Assistant's tag integration; then the tag part of the screen is hidden.

## Your data

- All data stays on your Home Assistant box, in `.storage/vitola.data`. It is included in your Home Assistant backups.
- Photos are stored in `/config/vitola/photos`, outside `/config/www`, and are only served to signed-in users. The one exception is the [guest page](#guest-page): while it runs, whoever has its link gets small versions of the pictures of the cigars on its menu. They are resized and saved without any EXIF metadata, so the location your phone recorded is not kept.
- Exports are only served to signed-in users. Files uploaded for an import or a restore are kept in `/config/vitola/import` only until it is saved or cancelled (an import's are deleted after a day if it never finishes; a restore's at the next start).
- Guests' names (people you smoked with who have no Home Assistant account) are names only. They stay in Vitola's own data and your exports; they never go into entity states or attributes, events, logs or any outside request. Settings → Guests can rename, merge or forget a name.
- Vitola contacts no outside service on its own. Two exceptions, both your choice (and band scan, which hands a band photo to the AI service you set up in Home Assistant, only when you press it):
  - **Fill from link**: when you press it, your Home Assistant opens that one product page (and its picture, if you tick it). It never opens addresses on your own network.
  - **Weather away from home**, off until you turn it on in Vitola's settings: for an outdoor smoke at an away place with coordinates, those coordinates (rounded to about 1 km) and the date go to Open-Meteo. Weather data by [Open-Meteo.com](https://open-meteo.com/), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- QR labels are made on your own device; nothing is sent anywhere to make them.
- **Place from my location** is off until you turn it on in Vitola's settings. It then suggests where you smoked from your Home Assistant person's location, read from Home Assistant's own history. The lookup stays on your box.

## Moving to a new Home Assistant, or starting over

1. On the old box: Vitola → Settings → Export → **Everything with photos**. You get one zip.
2. On the new box: install Vitola from the Marketplace and add it under Settings → Devices & services. Don't add anything in Vitola yet: restore only goes into an empty Vitola.
3. Vitola → Settings → **Restore from a Vitola zip**, pick the zip. Vitola checks all of it and shows what it holds before anything is saved; press **Restore** and everything goes in at once, with the same ids, so links, NFC tags and automations that name a humidor or cigar keep working. If the zip is damaged or from a newer Vitola, nothing is saved and you're told why (update Vitola first for a newer one).

Sensors and the weather entity are kept as they were; the preview lists the ones this Home Assistant doesn't have, so you can pick the right ones afterwards. Reviews by users of the old box can be made yours in the preview. A smoke that was still going when you exported comes back as a finished review.

Home Assistant's own backups also cover Vitola (`.storage/vitola.data` and `/config/vitola`): restoring a full Home Assistant backup brings Vitola back too, without any of this.

## Development

```bash
python3 -m venv .venv
.venv/bin/pip install -r requirements_test.txt
.venv/bin/pytest
```

The panel is TypeScript + Lit in `frontend/`, built into files that are committed (the Marketplace installs straight from the repo):

```bash
cd frontend && npm ci && npm run build && npm test
```

`npm test` checks the panel's QR encoder against codes made by the Python `qrcode` library (`frontend/test/make_qr_fixtures.py` makes the fixtures).

CI runs the HACS action, hassfest, the tests and a check that the committed panel files match the source, on every push. A release's tag must equal the `version` in `custom_components/vitola/manifest.json` (no leading `v`); see [CHANGELOG.md](CHANGELOG.md).

The screenshots use made-up brands and a local demo instance.

The wrapper leaf in the cigar drawings (`custom_components/vitola/frontend/leaf/`) was made with Google Gemini, an AI image generator, and cut to size by `tools/leaf/make_leaves.py`. Google's terms don't allow using images its AI made to train AI models.

## License

MIT, see [LICENSE](LICENSE).
