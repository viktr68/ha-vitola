# Changelog

Each version here is a GitHub release whose tag equals the `version` in `custom_components/vitola/manifest.json` (no leading `v`).

## Unreleased

## Unreleased

- **Compare by rest.** On a cigar's page with two or more reviews, "Compare by rest" puts its smokes side by side, ordered by how long the stick had rested when you smoked it (counted from when its purchase went into the humidor, as the aging goal is). Each column has the date, the rest and the box's age when the purchase has a box date, the score, per third the top flavors and strength and body, draw and burn, and the summary's first line; tap the date to open the review. Above the columns, a small chart of score against rest once three smokes have both. Smokes not from a purchase have unknown rest and come last. When more than one person has smoked the cigar, each column says who, and a Yours / Everyone choice narrows it down. Columns scroll sideways on a phone; a wide screen shows up to four. Read-only, no storage change.

- **Your palate.** Stats has a new section that shows what your smokes taste like: a radar of the nine flavor groups (earth, spice, sweet and the rest) and your top flavors, for the period you picked. Each flavor counts by its intensity in each third, and counts more in smokes you scored above your own average (1.5×) and less in those below (half). Tags you added yourself count in the top flavors but stay off the radar.
- **A cigar's flavor profile.** Once a review of a cigar has flavors, its page shows the same radar from all its reviews, or only yours, with its top flavors. "Compare with…" puts another cigar you have reviewed on the same radar.
- **More like this.** A cigar page now lists up to five other cigars in stock that are most like it, with where the sticks are and why: "82 % alike: same wrapper, similar cedar and cocoa". How alike comes from the flavor profiles of your household's reviews (60 %) and the cigars' wrapper, strength, country, shape and size (40 %), or from those alone for cigars nobody has reviewed with flavors yet.
- **Something like…** in What should I smoke?: pick any cigar and the picker suggests what in stock is most like it, still with its usual rules (never the cigar itself, last sticks only when you ask, ready and oldest stock first). The `vitola.suggest_smoke` action takes it as `like_cigar_id`.
- Worked out from your own reviews when you open the screen; nothing is stored or fetched. No storage change.

## 0.11.0

- **Hygrometer calibration per humidor.** "Calibrate" on a humidor's Climate screen: pick the test (salt 75 %, a Boveda pack 62/65/69/72 %, a reference hygrometer you type, or a typed offset with no test), leave the sensor in it for the time shown (24 hours for salt and Boveda), press "Read now". Vitola averages the sensor's last 30 minutes and suggests the offset (reference − reading), which you can change before saving. Temperature can be corrected too, against a reference thermometer or by a typed offset. If the sensor's own app already corrects it (SwitchBot, for example), leave it at 0. When a reading is more than 8 % off, it asks whether the sensor is broken or still in the bag before saving. The latest calibration can be removed if it was a mistake.
- The correction applies everywhere Vitola reads the sensors: the humidity alert (and the humidity alert blueprint's message), humidity in range, the climate graph and figures, the humidor card and the Humidors screen, Assist, the climate a purchase rested in, and the "how was it kept" value on new reviews. History keeps the offset that was in effect at each moment, so calibrating today doesn't rewrite last year; reviews already saved are not changed.
- **New entities:** `sensor.<humidor>_humidity` and `sensor.<humidor>_temperature`, the corrected readings with long-term statistics, while a sensor is linked to the humidor. If your sensor already has that entity id, the new one gets `_2`.
- **Reminder:** "Remind me to calibrate" every N months (off by default; 6 when turned on) adds "Calibrate hygrometer: <humidor>" to `calendar.vitola`.
- **Humidification running low, judged from the readings.** For humidors with Boveda packs or beads and a humidity sensor, Vitola looks at the last 14 days of the sensor's long-term statistics (corrected by the calibration) once a day. When the daily average has fallen steadily for at least a week and has reached the bottom of the target range (within 1 %), the humidor's card and Climate screen say the humidification "looks like it is running low", with the numbers. It is a hint, not a fact: a door opened often, a heat wave or a humidor still seasoning can look the same. Days before the last change of the packs or the last calibration are left out, so neither looks like a drop. Without long-term statistics nothing is shown.
- For automations: a `humidification_low` attribute on `sensor.<humidor>_humidification_age`, and `humidification_low` on `event.vitola_activity`, fired once until the packs or beads are changed ("Last changed" on the humidor). The *humidification due* blueprint has a new option, "Also when the readings say it is running low" (off by default); re-import it to get it.
- **When I smoke.** A new automation blueprint runs your own actions when a smoke starts and when it ends: a patio heater outdoors, music on the veranda, the purifier indoors. Set it up once per rule and pick where it applies (places, indoor or outdoor, at home or away, who, and any extra conditions). The end actions can wait a few minutes, wait until an air sensor (PM2.5, VOC, CO₂) is back under a value you choose, and wait until nobody else is still smoking. Import it from the README.
- `smoke_started`, `smoke_finished` and `binary_sensor.vitola_smoking` now say whether the smoke is at home (`is_home`).
- **Where was I?** Vitola can fill in where you smoked from your location. Turn on "Place from my location" in Settings (off by default). When you start a smoke, or log one, it looks up where your Home Assistant person was at that time and picks the saved place you were at (within 300 m), or a home place when you were home: the one you smoked at last. It's only a suggestion, marked "From your location": change it and it stays changed. In Log a smoke, changing the start time suggests again until you pick a place yourself. It needs a person linked to your user with a phone that reports its location; without one, or without history for that time, nothing changes. The location is read on your Home Assistant only; nothing is sent anywhere, and only the place you keep is saved.
- **Use my location** on a place: with the setting on, the place form fills the coordinates from where your person is now.
- **Humidor door.** Link a door or contact sensor in the humidor's form (optional). The Climate view says how often the door was opened in the period you picked and the longest opening ("The door was opened 14 times in the last 7 days. About 2 a day. Longest open: 6 min."), and marks each opening on the graphs, so you can see a humidity dip next to it. Door sensors keep no long-term statistics, so for 30 days and a year it uses the history Home Assistant still has (about 10 days by default) and says from when. New `binary_sensor.<humidor>_door_left_open`: on when the door has been open longer than the humidor's "Left open after" (default 5 minutes). The humidor card on dashboards and in the panel shows "Door open" while it is open.
- The **humidity alert** blueprint can also tell you when a door is left open: pick the humidors' "Door left open" entities under "Also when the door is left open" (empty by default). The all-clear, repeat and quiet hours work for the door too. Re-import the blueprint to get it.
- Fixed: with quiet hours on, a humidity alert that cleared during them was still sent when they ended, followed by "back in range". Now neither is sent; an alert sent before quiet hours still gets its all-clear afterwards.
- **Air quality during a smoke.** A place at home can now link a PM2.5, a VOC and a CO₂ sensor (any of them; Settings → Places, under Sensors). A smoke there saves them with the review's other conditions: the average over the whole smoke with its lowest and highest reading (the highest is the peak), or the reading when it was lit if there is no duration. Units stay as your sensor reports them. They show on the review page and in the review form, where you can change them or type them in yourself. No storage change: existing places simply have no air sensors linked.
- No storage change: humidors and places get their new fields when Vitola starts (offsets 0, no calibrations, no reminder, not running low, no door, no air sensors).

## 0.10.1

- Journal rows for smoking with others now show a photo: the evening's own photo, else one from a smoke that evening, else that cigar's photo, with a small people badge on the corner. Rows with no photo anywhere keep the people icon.

## 0.10.0

- **Swedish.** Vitola now speaks Swedish as well as English, and follows the language you picked in your Home Assistant profile: the panel, the dashboard cards and their editors, the print list, shared images, QR labels, error messages, entity names and states, the calendar, the tag-scan notification and Assist. Other languages fall back to English. Dates, numbers and money keep following your Home Assistant locale as before.
- What you typed stays as you typed it. The built-in flavor tags show in your language, but reviews keep storing the same tags, so a household where one person uses Swedish and another English counts the same flavors together.
- **Assist in Swedish.** Ask "Hur många cigarrer har jag?", "Var är mina Hemingways?" or "Jag röker en Padrón från skåpet". For the built-in agent, copy the Swedish sentences file from the README; agents that use an AI model need nothing new. Names match the same way as in English, with Swedish endings ("humidorn", "skåpet").
- Errors from Vitola's actions now use Home Assistant's own error translations, so they show in your language in automations and developer tools too.
- Not translated: CSV and export column names (a file format), and the four notification blueprints (Home Assistant can't translate blueprints; edit the messages in your automation).
- No storage change: updating from 0.9.0 needs nothing.

## 0.9.0

- **Sort the humidors.** The Humidors screen has a Sort choice: My order, Name or Size (capacity, largest first; humidors with no capacity last). In My order, "Reorder" lets you move humidors up and down. The choice is shared by the household, and the same order is used wherever you pick a humidor (adding a purchase, moving sticks, What should I smoke?, print and import).
- **Humidor photos.** The humidor form has a Photos section. The first photo shows on the humidor's card; tap it to see it full size.
- No storage change: updating from 0.8.0 needs nothing.

## 0.8.0

- **Stats.** A Stats tab with graphs, for the last 12 months, this year or all time. Collection: sticks, cigars and value at purchase price, by brand, country, wrapper, strength and shape. Smoking: smokes and average score per month, places, indoor or outdoor, pairings. Taste: your most-used flavors and average score by brand, wrapper and strength. Money: spend per month, average price per stick and best value (score against price). Aging: how long your stock has rested, and how score follows rest. Currencies are never added together; with more than one you pick which to see. Everything is worked out from what Vitola already holds; nothing is fetched from outside.
- **Aging goals and "ready to smoke".** A purchase can have a rest goal in days, weeks or months, counted from when it went into the humidor. New purchases take the cigar's default goal, else one set in Settings ("rest after shipping"). Each purchase with sticks left shows **fresh**, **resting** or **ready** on the cigar page and in humidor lists, with its ready date; the Humidors screen has a "Ready to smoke" filter. For automations, `event.vitola_activity` fires `ready_to_smoke` once when a goal is reached, and the new `sensor.vitola_ready_to_smoke` counts ready purchases. `vitola.add_purchase` takes `aging_goal` and `aging_goal_unit`; My Humidor's aging goal now imports; the stock CSV has the goal, ready date and state.
- **What should I smoke?** A button on the Humidors screen opens a picker. Answer what you like with taps (time you have, strength, which humidors, only ready to smoke, something you know you like or something new) and it suggests cigars from what is in stock, each with where the stick is, how long it has rested, your score and one line saying why ("Ready, rested 14 months · you scored it 91 · about 60 min"). Ready sticks and your best-scored cigars come first, and the oldest stock of a cigar is picked first; a cigar's last stick is left out unless you ask. "Surprise me" picks at random among what fits, "Another" shows the next ones, and "Smoke this" opens Log a smoke for that stick. When nothing fits, it says which answer ruled everything out. The new `vitola.suggest_smoke` action returns the same suggestions for automations, dashboards and voice.
- **Live smoke session.** "Start smoke" on a stick (or from Log a smoke) starts a timer; the stick leaves stock right away. A bar at the top of every screen shows the cigar and the time. Tap "Second third" and "Final third" as you go to note flavors, strength and body for the third just finished, add photos, and press Finish: the review is saved with the duration and the conditions over the smoke, and opens for the score and summary. Cancel puts the stick back. A smoke left running is closed after 4 hours into a review with no duration, never deleted. One running smoke per person. New: `binary_sensor.vitola_smoking`, the activity events `smoke_started` and `smoke_finished`, and the actions `vitola.start_smoke`, `vitola.finish_smoke` and `vitola.cancel_smoke`.
- **Humidor climate history.** "Climate" on a humidor shows its humidity and temperature over 24 hours, 7 days, 30 days or a year, with the target range behind the line and a marker where the humidification was last changed. Next to it, in words: how much of the time it was in range, the average, lowest and highest, and the largest swing in a day. The humidor's card shows the last 7 days in one line, and a cigar's page shows the average climate each purchase has rested in. It reads the history Home Assistant already keeps for the sensors you linked. New `sensor.<humidor>_humidity_in_range`.
- **Wishlist.** A Wishlist tab for cigars the household wants to try or buy again: each with a note, priority, link and how many you'd like, plus your own average score and how many are in stock. Add from a cigar's page, from a review you'd buy again, or on the tab (an existing cigar or a new one; Fill from link works there too). "Buy" opens Add purchase with the cigar and link filled in, and saving it ticks the entry off into "Bought", where it can be put back or deleted. New: `sensor.vitola_wishlist`, a `wishlist_added` activity event, and the actions `vitola.add_to_wishlist` and `vitola.remove_from_wishlist`. Imports never tick entries off.
- **Smoking with others.** On Log a smoke, "Smoking with others" turns the form into a gathering: place, time and conditions once for everyone, your own stick and review, then one line per person. Household members (Home Assistant users) each write their own review, on their own phone: an open gathering from the last day shows at the top of their Journal with "Add my smoke". Guests are remembered names only; a stick you hand a guest leaves stock as given away to them, and you can jot their score and a line, kept apart from every average. The Journal shows a gathering as one entry with everyone's sticks side by side (flavors compared when the cigar was the same) and filters by who you smoked with; the cigar page shows whose each review is and the average per person. Rename, merge or forget guests in Settings. Gatherings and guests are in the export, and the journal CSV gains who smoked it, the gathering and who else was there. An existing review can become a gathering too. New activity event `gathering_logged` (counts only, never names); `vitola.log_review` takes a `gathering_id`.
- **Stock count.** "Count" on a humidor walks you through it shelf by shelf on your phone: tick what is right, correct what is not, add a cigar you found. Nothing changes until you review the differences and say what happened to each: smoked without a review, given away, moved, lost or damaged (written off), or the quantity was wrong. Applying is all or nothing, a clean count is recorded too, and the latest count can be undone. A count can be left and picked up later, on another device too; if stock changes meanwhile it asks for those rows again. Written-off sticks show on the cigar page and count as bought, never as smoked. New `stock_counted` activity event and a `last_counted` attribute on the humidor's stick sensor.
- **Notifications and a calendar.** Four automation blueprints, imported with one click from the README: humidity alert (with an optional all-clear and repeat), humidification due (once, at an age you pick), low stock, and ready to smoke (optionally only for some humidors). Each sends to any notify entity, such as the Home Assistant app on your phone, and has optional quiet hours. New `calendar.vitola` shows ready-to-smoke dates and humidification due dates; each humidor has a "Change every (days)" setting (default 60), and a setting adds smokes from the journal (off by default). The humidity alert and humidification age entities now say which humidor they belong to, and the age sensor when the next change is due.
- **Assist and voice.** Ask your own Assist setup how many sticks you have (in all, in a humidor, of a cigar or brand), where a cigar is, how a humidor is doing, what you smoked last and what is running low, or tell it you are smoking one, which takes one stick out of stock. It never guesses: when a name fits more than one cigar or place it asks which and changes nothing. Agents that use an AI model get these as tools with no setup; for the built-in agent, copy the sentences file from the README into your config folder. Vitola makes no AI calls itself. English only for now.
- **Three more dashboard cards.** "Vitola last review" shows the newest review or the last few (yours or everyone's) with score, date, place and the summary's first line. "Vitola tonight's pick" shows one cigar from the picker for the filters you set in the card, the same all day, with Another and Smoke this. "Vitola smoke one" lists what is in stock with a Smoke button per row. Each has a visual editor; taps open the Vitola panel, and a stick leaves stock only when you save Log a smoke there.
- **Labels and tags.** Print QR labels for your humidors, shelves and boxes (Labels on a humidor's card, or Settings → Labels and tags), or link Home Assistant's NFC tags to them. Scanning one opens that place in Vitola after login; a box opens with "Log a smoke from this box" one tap away. Scanning never changes stock. A code holds only a link (the Home Assistant app's, or a web address you pick), never a password or token. A linked tag's scan fires "Tag scanned" on the activity event and, unless turned off, sends the scanning phone a notification that opens the page. Old labels for things since deleted open on a short note with a way onward.
- **Scan band.** In the new-cigar form, take or pick a photo of the band and Home Assistant's AI Task reads it: brand, line, vitola name, wrapper and country are filled in as suggestions marked "from scan", or a cigar you already have is offered instead. Nothing is saved until you save; the photo becomes the band photo. Needs an AI Task entity that accepts images (pick it in Settings → Band scan); without one the button doesn't show. The photo goes only to the AI service you set up, only when you press the button. New action `vitola.scan_band`.
- **Print list.** From the Humidors screen (or Settings → Export): what's in stock as a list for the humidor door (by humidor, shelf and compartment), a master list by brand, or a menu to hand to a guest. Pick humidors, columns, thumbnails, title and date; prices are off unless you turn them on, and totals never add different currencies together. Prints black on white on A4 or Letter with your browser's print dialog (or save as PDF there). The Home Assistant phone apps can't print, so there it saves or shares the list as a file to open in Safari or Chrome.
- **Share a review as an image.** "Share as image" on a review makes a square or story-sized picture on your phone (light or dark): the cigar, score, date, photo, top flavors, summary and drink. Where you smoked it, the weather and who smoked it stay off unless you tick them; prices, stores, humidors and coordinates are never on it, and the image has no metadata. Share it, save it, or press and hold to save it on iPhone. A cigar's page can share a card with its average score too. Nothing is uploaded anywhere.
- **Restore from a Vitola zip.** Settings → Export → "Restore from a Vitola zip" puts a whole export back, photos included, for moving to another Home Assistant or starting over. Only into an empty Vitola: it never merges. The file is checked in full before anything is written and every problem is listed; a preview then shows what will come in, which linked entities are not found here, and lets you tick which of the old users were you. Ids are kept, so printed labels and automations keep working. Exports from older versions are brought up to date on the way in.
- The Humidors screen and the cigar page have more on them: on a stick, "Start smoke" is now the main button, with "Smoke and review" next to it for a smoke that is already over.
- Fixed: a receipt or box photo sent with `vitola.add_purchase` was deleted a day later. New purchases keep theirs, and the update clears links to photos already gone.
- Storage 1.4, migrated automatically on first start. Going back to 0.7.0 afterwards is not supported, so make an export (Settings → Export) or a Home Assistant backup before updating.

## 0.7.0

- **Weather for smokes away from home.** Turn on "Weather away from home" in Vitola's settings, give an away place its coordinates, and an outdoor smoke there gets its temperature, humidity, dew point, wind, gusts and weather filled in from Open-Meteo for the hour it started. Off by default; while on, only the coordinates (rounded to about 1 km) and the date leave your Home Assistant. Weather data by Open-Meteo.com (CC BY 4.0).

## 0.6.0

- **Humidor card for dashboards.** Add "Vitola humidor" from the card picker: one humidor's live humidity (red when out of range) and temperature, its stick count, and the cigars on each shelf and compartment with counts and pictures. Tap a cigar to open it in Vitola. The card's editor picks the humidor and turns climate, shelves and pictures on or off.

## 0.5.0

- **Fill from link.** On Add purchase, paste a product link and press Fill from link. Vitola opens that one page and reads its public product details (name, brand, price, currency, pack size, picture), then suggests the store, the cigar (an existing one when it matches), packaging, sticks per pack and price, each with a tick box. Nothing is saved until you save the purchase; the store's picture is downloaded only if you tick it. Only public web pages are read, never an address on your own network. Many stores block automated requests; then it says so and you fill in by hand.
- Fixed: names with accents (Padrón, Año) never matched an existing cigar in an import; matching now ignores accents.

## 0.4.1

- **More shapes:** cigarillo, pyramid, salomon and cheroot.
- **Box-pressed** (a tick box on the cigar) and **cap** (plain, triple cap, pigtail, flag or sweet tip). The cigar page shows both; the stock CSV has them as columns.
- **Imports read factory names as shapes:** Laguito No. 1 → lancero, Julieta No. 2 → churchill, Prominente → double corona, Campana → belicoso, Cervantes → lonsdale, Piramides → pyramid, Toscano → cheroot. The name stays as the vitola name.
- Fixed: an import read "Petit Corona" and "Double Corona" as a plain corona.

## 0.4.0

- **Export.** Settings → Export: everything as one zip (`vitola.json` plus photos, or without photos), or stock and journal as CSV files for spreadsheets.
- **Import from My Humidor.** Settings → Import → From My Humidor: pick the files of a My Humidor backup (or a zip of them), check a preview (which humidor each box goes to, brand and line for each cigar name, which rows to bring), then import all at once. Rows that look already in Vitola start unticked. Existing humidors and cigars are never overwritten; only their empty fields are filled.
- **Undo an import** from Settings, as long as nothing it added has been used or changed since.
- Storage 1.3: a new `imports` list (migrated automatically).

## 0.3.2

- **Cigar photos.** A cigar's form (also when a new cigar is made in Add purchase or Log review) takes a band photo and any number of other photos. The cigar page shows them; the band, else the first photo, is the cigar's thumbnail in humidor lists and on journal rows that have no photo of their own.
- A new cigar made with a review or an order has its photos checked before anything is saved, so a bad photo no longer leaves half an order behind.

## 0.3.1

- **iPhone photos (HEIC) upload from any browser.** The server now reads HEIC/HEIF itself (new requirement `pillow-heif`); before, they failed unless the browser could convert them, which Chrome can't.
- **Edit a purchase.** Each purchase on a cigar's page has an Edit button: store (or a new one), order number, link, packaging, price, currency, dates, box code and date, gift from, notes. The stick count still follows the sticks.

## 0.3.0

First public release.

- **Compartments inside shelves.** A shelf can be split into named compartments (Upper → Left, Right). Sticks go on a shelf or into one of its compartments; a shelf or compartment that holds sticks cannot be removed.
- The per-humidor `sticks` sensor gains a per-compartment breakdown (`{shelf: {compartment: count}}`).
- `vitola.add_purchase` and `vitola.move` take a `compartment`.
- Screenshots and install instructions in the README.

## 0.2.1

- Add purchase takes a whole order: store, order number, dates and currency once, then one line per cigar, saved all or nothing.
- Sticks can be marked given away (and to whom) when the purchase is added, or later from a humidor.

## 0.2.0 — the journal

- Reviews: smoke and review from a humidor, review a stick already smoked, or log a cigar that was never in stock.
- Flavors by third from a flavor wheel, construction, pairing, score (100, 10 or 5-star scale), would buy again, favorites, photos.
- Conditions at the time of the smoke from Home Assistant: room sensors, the weather entity outdoors, and the humidor's humidity over the 7 days before.
- Photos stored outside `www/`, served only to signed-in users, saved without EXIF.
- `sensor.vitola_last_review`, the `review_logged` event and the `vitola.log_review` action.

## 0.1.0 — the organizer

- Humidors, stores, cigars, purchases and where every stick is (humidor, shelf).
- Move, smoke, give away and fix a count; each purchase's sticks always add up.
- Entities per humidor (sticks, humidity alert, humidification age) and for the collection (total sticks, distinct cigars, activity event, low stock).
- Actions `vitola.add_purchase`, `vitola.move`, `vitola.smoke`.
