# Changelog

Each version here is a GitHub release whose tag equals the `version` in `custom_components/vitola/manifest.json` (no leading `v`).

## 0.25.0

- **Cigars drawn to scale now look like cigars.** The drawing on the cigar page, in the cigar form, in "Compare sizes" and in "What should I smoke?" is filled with real-looking wrapper leaf in seven shades, from candela to oscuro, with rounder shading, a finer band and a foot that shows the filler. The sizes are as exact as before. The guest page has the new shading without the leaf; the print list is unchanged.
- **See a shelf side by side.** On the Humidors screen, tap "Side by side" next to a shelf's name and its cigars stand in a row, all at the same scale, with how many you have of each. Tap a cigar to open it, or "List" to go back. Vitola remembers your choice for each shelf in that browser.
- The leaf pictures were made with Google Gemini and come with Vitola (about 200 KB); nothing is fetched from the internet.
- No storage change since 0.24.0. Updating needs nothing else.

## 0.24.1

- **Graphs that count smokes or sticks have only whole numbers on their axis.** Smokes per month could read 0, 1, 1 when no month had more than one smoke, or 0, 3, 5 with the 3 drawn too low.
- No storage change since 0.24.0. Updating needs nothing else.

## 0.24.0

- **The guest page: tonight's cigars on a TV and on your guests' own phones.** Humidors → "Guest page", pick the humidors and how long, and start it. Guests scan the code and see the menu: no app, no account, no Home Assistant login. It follows your stock, so a cigar drops off the menu within seconds of its last stick being smoked.
- **"Help me choose"** on that page asks how long they have, how strong and what they are drinking, or surprises them. It is worked out on their phone and nothing is sent back.
- **On a TV:** open the short address the panel shows, and type the TV's code in Vitola. The large view has the QR code in the corner.
- **Guests only look, and only see the menu.** Never counts, prices, stores, places, dates, notes, reviews or names. "Our score" is off unless you switch it on, and a cigar marked "Not on the guest menu" stays off it.
- **It ends** when you end it, or by itself after 3, 6, 12 or 24 hours (12 unless you change it), and the link is dead from then on. It works only at home unless an admin allows the remote address in Settings. Many guest Wi-Fi networks can't reach Home Assistant, so try the link on yours first.
- **If you use your own proxy or tunnel,** make sure it passes on the visitor's address. Otherwise everyone looks as if they were at home, and a guest page meant for home only can be opened from the internet by whoever has the link. Settings now says so under "Allow the guest page on the remote address".
- **New card, Vitola guest menu** (`custom:vitola-menu-card`): the same menu on a tablet that is signed in to Home Assistant.
- **Two new kinds of drink for "What goes with a cigar": sour and alcohol-free cocktail.** A daiquiri, whiskey sour or margarita is now a sour, no longer a strong cocktail. "Virgin Mojito", "Mocktail" or "Alcohol-free gin and tonic" is an alcohol-free cocktail, and "Non-alcoholic IPA" an alcohol-free beer. Drinks already on your list keep their kind; change it in Settings → Drinks if you like.
- **Numbers, dates and times follow your Home Assistant profile.** Pick a 24-hour clock, a number format, a date format or the home's time zone in your profile, and Vitola's screens and cards now use it too, each person their own. Before, only the language counted. Pick a date format and full dates are in digits ("14/9/2025"); without one they stay as they were.
- **Decimals in your language:** humidity, temperature, scores and lengths had a decimal point in every language. Swedish, German, French, Dutch, Italian and Spain's Spanish now have a comma, such as "68,4 %" in German; Latin American Spanish keeps the point.
- **English percentages have no space, everywhere.** "More like this" and "Something like…" said "62 % alike", and a humidity pack was "Boveda 69 %"; now "62% alike" and "Boveda 69%". A supply you already saved keeps its name.
- **Storage changes** from 1.4 to 1.5, by itself on the first start: cigars get "Not on the guest menu". Make a backup before updating if you may want to go back to an older version.

## 0.23.0

- **Pause a humidor's alerts.** Seasoning a new humidor, testing the hygrometer or cleaning? Tap "Pause alerts" on the humidor and say why and for how long (1 hour to 60 days). The humidity alert stays off until then and comes back by itself; "Resume now" ends it early. A door left open is still told.
- **That time doesn't count.** The paused stretch is left out of time in range, the average, lowest and highest, "running low", the climate a purchase rested in and the humidity on a new review. The graph still shows it, shaded and named.
- **While a humidor is being seasoned,** its Climate screen says how long it has stayed inside your target without a break.
- **Calibrate** offers to pause the alerts while the sensor is in the test, and ends the pause 2 hours after you save.
- **For automations:** the actions `vitola.pause_alerts`, `vitola.resume_alerts` and `vitola.suggest_pairing`, the events `alerts_paused` and `alerts_resumed` on the activity event, and `paused`, `paused_until` and `pause_reason` on the humidity alert. Assist says when alerts are paused.
- **If you use the Humidity alert blueprint, re-import it.** Otherwise pausing a humidor that is out of range sends "back in range" when you have that message turned on.
- **Recovery: how fast the humidity is back after the door closes.** For a humidor with a door sensor and a humidity sensor, the Climate screen says, for example, "Back to normal about 25 min after the door closes (12 visits; typical dip 5%)", and when that is clearly slower or faster than a month ago. Tap an opening on the graph to see what that visit did. Visits that can't be measured fairly are left out, and it says how many and why. It needs 5 measured visits; the comparison needs about a month.
- **New sensor** `sensor.<humidor>_recovery_time` (minutes) for those humidors, for your own graphs and automations. Vitola sends no alert about it.
- **Percentages are written the language's way:** "68 %" with a space in Swedish, Spanish, German and French, everywhere in the panel and on the cards.
- **Swedish:** a humidity pack is now called "fuktpåse" everywhere.
- **What goes with a cigar.** Each cigar's page has a new card, "Goes with": three kinds of drink and why each one fits, from the cigar's strength, its reviewed flavors and its wrapper. One is always without alcohol. Kinds you have scored well with that cigar, or cigars like it, come first. The guide ships with Vitola: nothing is fetched, no AI.
- **Your drinks have kinds.** Vitola tells from the words that "Bourbon, neat" is a bourbon, and asks once when it can't tell. Settings → Drinks has them all, also from older smokes: sort them, rename, merge two spellings or remove.
- **The drink field** suggests the drinks you have used before, most used first, and the kinds that go with the cigar. A live smoke has the field too.
- **"Suggest drinks with alcohol"** in Settings → Drinks: turn it off and every suggestion is without alcohol, for the whole household.
- **Stats** counts pairings by kind of drink, with the average score, and shows how each kind scored by the cigar's strength and by light, medium and dark wrappers.
- **Tonight's pick** can say what to drink with it: switch on "What goes with it" in the card's "Show" section.
- **The journal CSV** has a new column, `pairing_kind`, which the import reads back.
- No storage change. Updating needs nothing, except re-importing the Humidity alert blueprint if you use it.

## 0.22.0

- **Cigar lengths in inches or millimeters, your choice.** Settings → "Cigar length" has three choices: same as Home Assistant (the default, as before), millimeters or inches. So a metric Home Assistant can show cigars in inches and keep its temperatures in °C. It applies to everyone, everywhere a cigar's length is shown or typed. Nothing stored changes.
- **Fixed:** a length typed in eighths of an inch, such as 5.125, no longer turns into 5.126.
- **Fixed:** the cigar found by "Fill from link" shows its length in inches when the rest of Vitola does; it was always in mm.
- No storage change; updating needs nothing.

## 0.21.0

- **Find a cigar from a dashboard.** The humidor and Smoke one cards have a new switch, "Find a cigar", that adds a search box. On the humidor card it shows the shelf of every match, also with the shelves switched off; on Smoke one it reaches everything in stock, each with its Smoke button.
- **Fold shelves on the humidor card.** Switch on "Fold shelves by their name", then tap a shelf to fold it down to its stick count. It is folded on the Humidors page too, on that device.
- **"Box · 14 of 20" on Tonight's pick and Smoke one** when the stick to take is in its box. Cards you add from now on have it on; switch it on for the ones you have.
- **Your cards look as before.** Everything new is a switch in the card's "Show" section.
- **Fixed:** with equal rest, the Smoke one card now takes a loose stick before one in a box, as the rest of Vitola does.
- No storage change; updating needs nothing.

## 0.20.0

- **Find a cigar on the Humidors page.** With 10 or more different cigars, a search box shows only the ones that match, with the humidor and shelf they are on. It looks at brand, line, vitola, wrapper, country and tags, and "padron" finds Padrón.
- **Fold shelves.** Tap a shelf's name to fold it down to its stick count; "Fold all" does every shelf at once. Each device remembers what you folded.
- **Keep a box in the humidor.** A purchase packed as a box can stay in its box: tick "Keep in its box" when you add it, or tap "Put in its box" on the cigar page. It gets its own line on the shelf, such as "Box · 14 of 20", and moves as one. It is optional; everything you have now stays as it is.
- The `vitola.add_purchase` and `vitola.move` actions have an "In its box" field, and the stock CSV has an `in_box` column.
- Updating needs nothing.

## 0.19.1

- **Faster with a large collection.** With thousands of cigars, every change made all of Home Assistant wait while Vitola went through the collection again for each cigar. Low stock, ready to smoke, the calendar and "Smoke these first" on Stats now go through it once.
- **Pictures load as you scroll.** A long list no longer asks for every picture's link at once, only for those near the screen.
- The low-stock list on the total sticks sensor is no longer written to Home Assistant's history (the count still is), as with the other long lists.
- No storage change; updating needs nothing.

## 0.19.0

- **Pick what each dashboard card shows.** Every card's editor has a new "Show" section with a switch for each part of the card.
  - **Every card:** the "Vitola" link in the corner can be hidden (the title still opens Vitola).
  - **Scores:** published, yours, both or none, on the humidor, Tonight's pick, Smoke one and Wishlist cards.
  - **Humidor:** humidity, temperature and stick count each have a switch. New: the Ready and Resting badges on each line, and "7 days: 94% in range".
  - **Stats:** one switch per figure, so you can leave out the value.
  - **Tonight's pick:** where it is, the why line and the Another button. **Last review:** score, date, place and summary. **Smoke one:** stick count and where it is. **Wishlist:** priority, stock and the Buy button. **Now smoking:** the time lit and the third.
  - **Your cards stay as they are.** Nothing changes on a card until you change a switch. A card you add from now on starts with fewer parts switched on.
- **Less text.** Screens no longer say the same thing twice.
  - **Climate:** the target range and the period are each said once, and so is "Tap for a reading".
  - **Humidors:** the 7-day line shows only the time in range. The lowest and highest are under Climate.
  - **What should I smoke? and the Tonight's pick card:** your score is in its badge and "Ready" in the line below, not both in both.
  - **Reviews and cigar pages:** the line beside Add to wishlist is gone.
  - **Live smoke:** the time a third started is shown once.
  - **Stats:** "From your humidors" and "Elsewhere" show only when you have smoked one from elsewhere.
- No storage change; updating needs nothing.

## 0.18.0

- **French, Dutch, Italian and UK English.** The panel, the dashboard cards, the print list, shared images, entities and errors are now also in these languages. Vitola follows the language in your Home Assistant profile, so there is nothing to set.
  - **UK English** shows when your profile is set to English (GB): flavour, favourite, colour, ageing.
  - **Assist** still answers in English in French, Dutch and Italian, and the notification blueprints are still in English.
  - French, Dutch and Italian are new. If you smoke cigars in one of them and a word reads wrong, please open an issue.
- **Fixed: crowded headings on a phone.** In languages with longer words, some headings ran into the links beside them (a cigar's reviews, the conditions of a smoke, Import in Settings), and the line that counts your sticks was squeezed into a narrow column. The links now move to the next line when they don't fit.
- No storage change; updating needs nothing.

## 0.17.0

- **Spanish and German.** The panel, the dashboard cards, the print list, shared images, entities and errors are now also in Spanish and German. Vitola follows the language in your Home Assistant profile, so there is nothing to set.
  - **Spanish** is Latin American, and shows for both of Home Assistant's Spanish choices.
  - **Assist** still answers in English in both languages, and the notification blueprints are still in English.
  - Both are new. If you smoke cigars in Spanish or German and a word reads wrong, please open an issue.
- **Fixed: "Configuration error" on Vitola's dashboard cards.** Opening a dashboard directly could show the error on every Vitola card until you reloaded the page. The cards now wait until Home Assistant has started.
- **Smaller downloads.** Your browser fetches only the language you use, instead of all of them. If a language can't be fetched, Vitola shows English and tries again by itself.
- The panel's four tabs fit on a phone in every language.
- No storage change; updating needs nothing.

## 0.16.1

- **CSV import reads smoke-by back.** Vitola's stock CSV has carried each purchase's smoke-by date and window since they were added, but the import skipped them. It now reads all three columns (`smoke_by`, `smoke_window`, `smoke_window_unit`), so a stock CSV exported from Vitola comes back with the same windows. A row with a window keeps the window; a row with only a date keeps the date. Other spreadsheets can use the headings "Smoke by" and "Smoke within" ("Rök senast", "Rök inom").

## 0.16.0

- **Larger photos.**
  - **Cigar page:** the cigar's photos now run across the top of the page as one large photo. Swipe sideways for the rest (arrows on a computer); a counter shows where you are. They used to be small squares at the bottom.
  - **Review:** the first photo runs across the top with the score on it. Any other photos sit under the date and place.
  - **Wishlist:** each cigar's picture is twice the size, and the score badges sit beside the name.
  - A tap still opens the whole photo.

## 0.15.1

- **Wishlist card shows names again.** Since 0.15.0 the score badges could squeeze a cigar's name out of the card in a narrow column. The badges now sit on their own line under the name, priority and stock.
- **Badges on more cards.** Tonight's pick shows the published and your score under the cigar. Last reviews shows each smoke's score as a badge.
- **Humidor card:**
  - **Cigars to show** (`rows`): stops after that many cigars, with "and 24 more cigars" linking to the humidor's page.
  - **Show published and your scores** (`show_ratings`): badges on each line.
  - **Empty humidors:** an empty humidor's humidity is no longer shown in red.
- **Now smoking card:** its editor explains how to show it only while someone is smoking, using Home Assistant's own card visibility.
- **Published ratings in the cigar form** have their own full-width block: one rating per line, then an **Add another rating** button. They no longer wrap into the other fields.
- On the cigar page, the line under the Published badge ("Cigar Aficionado · 2007") stays on one line.

## 0.15.0

- **Score badges.** A cigar's scores now show as badges in your theme's colours. *Yours*, the household's average, is filled. *Published* is outlined, so the two never look like the same number. On the cigar page they're large and sit under the name. In lists they're small, marked P and Y: the humidors' All, Ready to smoke and By rating lists, the Wishlist screen and card, the Smoke one card and What should I smoke?. Your score follows your score scale ("points", "of 10", "of 5").
- **A history of published ratings.** A magazine can review a cigar again, and more than one magazine can rate it. Add a row for each with "Add another rating". The badge, sorting, Stats and the CSV export use the latest (the highest year, then the one entered last). The cigar page lists the earlier ones under the badge.
- The Wishlist screen's score is now the household's, as on the cigar page, instead of only yours.
- A CSV import adds its score to the cigar's history unless the cigar already has that score, and undoing the import takes it out again.
- No storage change: each cigar's single rating becomes a history of one when Vitola loads.

## 0.14.0

- **Published ratings.** A cigar can hold a magazine's score: the score (0–100), who rated it and the year. Typing a score fills in "Cigar Aficionado" as the source, which you can change (Cigar Journal, Cigar Snob, halfwheel or anything else). You type it in; Vitola never looks it up. It shows on the cigar page ("Cigar Aficionado 92 · 2025") and never counts in your averages, the picker, your palate, best value or Your year.
- **Sort by it.** The Wishlist sorts by published rating; the Humidors screen has a **By rating** list beside All and Ready to smoke (each rated cigar in stock, highest first, with where it is); the Smoke one card has a rating order.
- **Stats** gains "You and the published ratings" under Taste: the cigars you smoked in the period that have a rating, your average next to theirs, biggest difference first, and how far off you are on average once there are three.
- A CSV import reads a published-rating column ("published rating", "CA rating", "Cigar Aficionado"…) and fills it on a new cigar or an empty one. The stock CSV export gains the rating, its source and year.
- **Three more dashboard cards.** *Wishlist*: what you still want, with priority, published rating and stock, and a Buy button. *Stats*: sticks, cigars, smokes, average score and value for a period you pick, with Smoke these first and Running out. *Now smoking*: the smokes going now, how long since lit and which third.
- **Links on every card.** Each card's title now opens its own screen in the panel (the humidor's page, the review or the Journal, What should I smoke?, the Wishlist, Stats, the smoke), and every card has the "Vitola" link in its corner, as the humidor card did.
- No storage change: the rating fields are added, empty, when Vitola loads; updating needs nothing.

## 0.13.1

- Weather on a review now reads as words in English: "Partly cloudy" instead of "Partlycloudy", and "Thunderstorm", "Sleet" and "Windy, cloudy" instead of "Lightning rainy", "Snowy rainy" and "Windy variant", the same words the share card uses. Swedish was already right.
- The README has new screenshots, Stats included, and says what Vitola does today.

## 0.13.0

- **Blind tasting.** Journal → "Start a blind tasting": pick the cigars as numbers (#1, #2…), each a stick from your humidors or a cigar not from them, and give everyone a number, yourself included; several people can share one. Household members score their number on their own phone: their review shows "#2" and nothing that gives the cigar away. Guests' impressions are jotted per person as before. As host you picked the sticks, so you see which number is which (only you do) and your own review is marked as known. When everyone is done, press Reveal: the cigar fills in on every review and guest line, and the gathering shows each number, what it was, everyone's score, and "you usually give it…" from your other reviews of it. Until then the blind reviews count in no average, Stats, entity, Assist answer, calendar or event, and other people's scores stay hidden. Stats gains a small "Blind and known" table per cigar tasted blind.
- Sticks leave stock when the tasting starts. Anyone looking in the humidor or at the stock can see which cigars went; which number is which stays hidden. The "stick smoked", low-stock and "review logged" events for those sticks come at the reveal.
- Export and restore carry blind tastings as they are, revealed or not.
- **Supplies.** Keep count of humidity packs, beads, butane, matches, cedar and anything else: name, kind (RH and size for humidity packs), how many, a unit, a low-stock warning and a note, with − and + on each row. Find it on the Humidors screen ("Supplies") and in Settings. No prices, stores or reordering.
- **Packs for a humidor.** When you set a new "Last changed" date on a humidor that uses Boveda packs, its form offers to take the packs from Supplies (the ones with the same RH), as many as it took last time. Nothing is taken unless you tick it, and taking more than are left is never refused: it leaves none.
- **Low supplies tell you.** `low_stock` on `event.vitola_activity` now also fires for a supply, with `supply` (its name), `remaining`, `threshold` and `unit`; a cigar's keeps its fields. New `sensor.vitola_supplies_low` counts the supplies that are low and lists them. The *low stock* blueprint covers supplies too ("Boveda 69 %: only 2 packs left."), with a "Supplies too" switch to leave them out; re-import it to get this. Assist's "what's running low?" names low supplies after the cigars.
- Supplies are in the export and come back with a restore.
- **Import from a CSV file.** Settings → Import → "From a CSV file" takes a stock list or a smoking journal from a spreadsheet, another app or Vitola's own CSV export. Vitola guesses which column is which from the headings (English or Swedish), and you correct any of them. Comma, semicolon or tab, decimal commas, day-first or month-first dates, lengths in inches or millimetres, and scores out of 5, 10 or 100 are all read; each is detected and can be changed. The preview shows the cigars it will make or reuse, where the sticks go (one humidor you pick, or the humidors and shelves the file names), new stores and places, and every row with what it read. Rows that look already in Vitola start unticked, as with My Humidor. Nothing already in Vitola is overwritten: only empty fields are filled. Up to 5,000 rows or 5 MB per file. The import can be undone from Settings until any of it is used, and Settings now says where each import came from.
- Vitola's own stock and journal CSVs import back with their columns mapped, except a purchase's smoke-by date and window, which the import doesn't read yet. The zip is still the way to move everything, photos and all.
- No Cigarino preset: Cigarino describes no export file anywhere public, and presets are only built from real files. Map its columns by hand.
- **Who can edit.** An admin can make chosen Home Assistant users read-only in Vitola (Settings → Who can edit, one switch per user). A read-only user sees everything and still logs, edits and deletes their own smokes, live smokes included, and the stick they smoke still leaves stock. They can't change humidors, cigars, purchases, stock, places, stores, the wishlist, settings, labels, gatherings, imports or restores. The panel hides what they can't use and says so in one line. Admins can never be read-only. Nobody is read-only until an admin chooses, so nothing changes after updating.
- It is checked on the server for every panel command and every action: an action run by a read-only user is refused the same way, while automations and scripts (which run with no user) work as before. Assist's "smoke one" works for a read-only user.
- **Smoking calendar.** Stats has a calendar under Smokes per month: one square per day, darker the more you smoked that day (0, 1, 2, 3 or more), with the months above and the weekdays on the left. It follows the period you picked; for all time it shows one year at a time with a year picker. Tap a day to see that day's smokes (cigar, score, place) and open any of them. Weeks start on the day your Home Assistant profile says. On a phone it scrolls sideways and opens on the latest weeks. It counts the same smokes as the rest of Stats, the whole household's, on the day they started in Home Assistant's time zone.
- **Drawn to scale.** Every cigar with a length and ring gauge is drawn from the side, to scale: its shape (parejo, belicoso, torpedo, pyramid, perfecto, salomon, culebra, cheroot), box press, cap (pigtail, flag, triple cap, sweet tip), a wrapper shade read from the wrapper text (Claro to Oscuro) and a plain band. It shows on the cigar page with a small ruler in inches or centimetres, in the cigar form as you type the size, and small on What should I smoke? results. Drawings shown together share one scale, so sizes compare honestly.
- **Compare sizes** on the cigar page: pick another cigar and see both drawn one above the other.
- The print list has an optional **Silhouette** column (also in the menu style), in grey for paper.
- A cigar with no length or ring gauge isn't drawn (never guessed); its page says how to add them.
- No storage change: blind tastings, supplies and who is read-only are added when Vitola loads; updating needs nothing.

## 0.12.0

- **Your palate.** Stats has a new section that shows what your smokes taste like: a radar of the nine flavor groups (earth, spice, sweet and the rest) and your top flavors, for the period you picked. Each flavor counts by its intensity in each third, and counts more in smokes you scored above your own average (1.5×) and less in those below (half). Tags you added yourself count in the top flavors but stay off the radar.
- **A cigar's flavor profile.** Once a review of a cigar has flavors, its page shows the same radar from all its reviews, or only yours, with its top flavors. "Compare with…" puts another cigar you have reviewed on the same radar.
- **More like this.** A cigar page now lists up to five other cigars in stock that are most like it, with where the sticks are and why: "82 % alike: same wrapper, similar cedar and cocoa". How alike comes from the flavor profiles of your household's reviews (60 %) and the cigars' wrapper, strength, country, shape and size (40 %), or from those alone for cigars nobody has reviewed with flavors yet.
- **Something like…** in What should I smoke?: pick any cigar and the picker suggests what in stock is most like it, still with its usual rules (never the cigar itself, last sticks only when you ask, ready and oldest stock first). The `vitola.suggest_smoke` action takes it as `like_cigar_id`.
- Worked out from your own reviews when you open the screen; nothing is stored or fetched.
- **Compare by rest.** On a cigar's page with two or more reviews, "Compare by rest" puts its smokes side by side, ordered by how long the stick had rested when you smoked it (counted from when its purchase went into the humidor, as the aging goal is). Each column has the date, the rest and the box's age when the purchase has a box date, the score, per third the top flavors and strength and body, draw and burn, and the summary's first line; tap the date to open the review. Above the columns, a small chart of score against rest once three smokes have both. Smokes not from a purchase have unknown rest and come last. When more than one person has smoked the cigar, each column says who, and a Yours / Everyone choice narrows it down. Columns scroll sideways on a phone; a wide screen shows up to four. Read-only, no storage change.
- **Smoke by.** A purchase can have an end to its window as well as a rest goal: a date, or a time after it is ready ("within 2 years"). New purchases take the cigar's default window, else one set in Settings (unset by default). In the last 30 days a purchase shows **window closing**, and after the date **past its window**, wherever its state shows (cigar page, humidor lists, the purchase editor, What should I smoke?). Both still count as ready to smoke, and come first in the "Ready to smoke" list. `calendar.vitola` shows "<cigar>: smoke by" on the date, and `event.vitola_activity` fires `window_closing` once when a window starts closing. `vitola.add_purchase` takes `smoke_by` or `smoke_window` and `smoke_window_unit`; the stock CSV has the smoke-by date and window.
- **Pace.** The cigar page says how long its stock lasts at the rate your household smokes it from the humidors ("About 14 months left at your pace"), counted over the last 12 months, or since the box arrived when that is sooner. A cigar not smoked from stock in that time has no pace yet, and says so.
- **Smoke these first and Running out.** Two short lists at the top of Stats: purchases past or near the end of their window, or rested far longer than you usually smoke that cigar; and cigars you score high that will run out within about six months at your pace, or are at their low-stock mark. Each line says why.
- **What should I smoke?** puts sticks past or near the end of their window first, and says so ("Window closing in 10 days, rested 1 year 4 months"); `vitola.suggest_smoke` too.
- **Your year.** A "Your year in cigars" link on Stats opens a look back at one calendar year of your own smokes: how many and how many hours (and how many had no time), your top-scored and most-smoked cigar, the brands and countries you tried for the first time, your favorite place, the stick that had rested longest, your top flavors, your busiest month, and the smokes you had with others. Parts with nothing to show are left out. Pick the year at the top: this year is offered from 1 December, earlier years whenever you smoked in them.
- **Share your year as an image,** square or story, light or dark, made on your device like the review cards. Your favorite place, who you smoked with and your name go on it only if you tick them, each time; prices, stores, humidors, where places are and notes never do.
- Swedish: "Rök och skriv omdöme" and "Skriv ett omdöme" instead of "recensera", as in the rest of the app.
- No storage change: purchases, cigars and Settings get the new smoke-by fields when Vitola loads; everything else is worked out from your reviews when you open the screen.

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
