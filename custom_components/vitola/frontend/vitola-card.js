var p={"card-de":"04e6ab16140b","card-en-GB":"c5216132676e","card-es":"ef00c88e34b9","card-fr":"831e67a3be61","card-it":"b369d81af6b5","card-nl":"cab6e94428f6","card-sv":"74fe95d7a7c5","panel-de":"d7d0ea8611e5","panel-en-GB":"e0c158987ce9","panel-es":"63acae13b20e","panel-fr":"ec7555e4efea","panel-it":"8378f6f4fc7d","panel-nl":"2cb59cee2135","panel-sv":"fb048fec668c"};await Promise.race([customElements.whenDefined("home-assistant"),new Promise(r=>setTimeout(r,1e4))]);var Sr={not_loaded:"Vitola is not loaded",message:"{message}",invalid_value:"{error}",given_away_not_number:"Given away must be a number of sticks",no_humidor:"No humidor {id}",no_place:"No place {id}",no_store:"No store {id}",no_cigar:"No cigar {id}",no_purchase:"No purchase {id}",no_holding:"No holding {id}",no_review:"No review {id}",no_photo:"No photo {id}",no_import:"No import {id}",no_smoke_session:"No smoke session {id}",no_wishlist_entry:"No wishlist entry {id}",no_count:"No count {id}",no_gathering:"No gathering {id}",no_guest:"No guest {id}",no_record:"No record {id}",use_purchase_action:"Use the purchase action for that",use_review_action:"Use the review action for that",use_photo_action:"Use the photo action for that",quantity_follows_sticks:"Quantity follows the sticks; use adjust to correct a count",move_sticks_off:"Move the sticks off {spots} first",smoke_still_going:"A smoke of it is still going; finish or cancel it first",humidor_has_sticks:"Move or smoke the sticks in it first",delete_purchases_first:"Delete this cigar's purchases first",delete_reviews_first:"Delete this cigar's reviews first",place_reviews_one:"{count} review was smoked here",place_reviews_other:"{count} reviews were smoked here",place_gatherings_one:"{count} gathering was here",place_gatherings_other:"{count} gatherings were here",photo_other_record:"That photo belongs to another record",photo_twice:"The same photo is listed twice",stick_has_cigar:"A stick from stock already has its cigar",purchase_other_cigar:"That purchase is a different cigar",score_range:"Score must be between 0 and {scale}",humidity_min_above_max:"Target humidity min is above max",shelf_names_differ:"Shelf names must be different",no_shelf_named:"There is no shelf named {shelf}",compartment_names_differ:"Compartment names on {shelf} must be different",order_empty:"An order needs at least one cigar",placed_mismatch:"Placed {placed} sticks but the purchase is {quantity}",placed_given_mismatch:"Placed {placed} and gave away {gone} sticks but the purchase is {quantity}",order_line:"Cigar {number}: {error}",say_which_humidor:"Say which humidor the sticks go in",placement_min:"Each placement needs at least 1 stick",humidor_no_shelf_named:"{humidor} has no shelf named {shelf}",humidor_no_shelf:"{humidor} has no shelf {shelf}",compartment_needs_shelf:"A compartment needs a shelf",shelf_no_compartment:"{shelf} has no compartment named {compartment}",only_box_boxed:"Only a purchase packed as a box can be kept in its box",box_whole_spot:"In one spot, the sticks of a purchase are all in the box or all loose. To take out some, move them to another shelf or compartment",take_mismatch:"There are {there} sticks there, not {quantity}",unknown_reason:"Unknown reason {reason}",none_in_stock:"No {cigar} in stock",count_negative:"A count cannot be negative",delete_purchase_instead:"Delete the purchase instead",cant_undo:"Can't undo: {problems}",row_error:"{row}: {error}",backup_not_json:"{name} is not a JSON file",backup_two_backups:"These files come from two different backups",backup_foreign_file:"{name} is not part of a My Humidor backup",backup_no_metadata:"The backup's metadata file is missing (humidor-backup-metadata-\u2026.json)",backup_version:"Vitola reads My Humidor backups version 2, not {version}",backup_other_backup:"{name} comes from a different backup",backup_row_count:"The backup says {total} {kind} but the files hold {rows}",backup_row_no_name:"A row ({key}) has no cigar name",import_unknown:"Unknown import",import_expired:"This import has expired; start again",import_no_files:"No files were uploaded",import_unknown_rows:"Unknown rows: {rows}",import_nothing_ticked:"Nothing is ticked to import",import_say_cigar:"Say which cigar {key} is",import_needs_brand:"{key}: a new cigar needs a brand",import_none_left:"{name}: none left to import",import_say_box:"Say where the sticks of box {box} go",import_new_humidor_shelves:"A new humidor has no shelves yet",import_already_undone:"This import was already undone",upload_bad_name:"Unusable file name",upload_too_large:"The files are too large (1 GB at most)",upload_out_of_order:"Piece out of order",upload_no_file:"No file in the upload",unknown_photo_kind:"Unknown photo kind {kind}",restore_expired:"This restore has expired; start again",restore_no_file:"No file was uploaded",restore_one_zip:"Upload one zip only",restore_busy:"A restore is already running",cant_restore:"Can't restore: {problems}",restore_added_meanwhile:"Something was added while restoring: {reasons}",count_finished:"This count is already finished",count_humidor_gone:"That humidor is gone; discard this count",count_shelf_gone:"{humidor} has no shelf {shelf} any more; discard this count",count_already_open:"A count of {humidor} is already open; resume or discard it",count_no_row:"No row {id} in this count",count_spot_outside:"That spot is not part of this count",count_only_found_removed:"Only a found cigar can be removed; count it as 0 instead",not_a_date:"Not a date: {value}",count_moved_uncounted:"{cigar} moved to {spot}, but none were counted there; add them there as found",count_move_same:"{cigar} can't move to where it is",count_stale:"Stock changed since these rows were counted; count them again first",count_uncounted_one:"{count} row is not counted yet",count_uncounted_other:"{count} rows are not counted yet",count_row_error:"{where}: {error}",count_undo_not_applied:"Only an applied count can be undone",count_undo_not_latest:"Only the most recent count can be undone",smoke_already_going:"You already have a smoke going: {cigar}",no_smoke_going:"No smoke is going",several_smokes_going:"More than one smoke is going; say which (session_id)",smoke_in_future:"A smoke can't start in the future",pick_what_smoking:"Pick what you're smoking",unknown_setting:"Unknown setting {setting}",smoke_needs_start:"A smoke needs a start time",mark_third:"Mark the second or final third",smoke_humidor_gone:"The humidor it came from is gone, so it can't go back; finish the smoke instead",smoke_already_finished:"That smoke was already finished",say_who:"Say who: a Home Assistant user or a guest",unknown_user:"Unknown Home Assistant user",only_of_cigar_there:"There are only {n} of {cigar} there",member_own_review:"A household member writes their own review",person_line:"Person {number}: {error}",only_sticks_there:"There are only {n} sticks there",smoke_in_gathering:"That smoke is already part of a gathering",member_smoke_review:"A household member's smoke is their review",no_person:"No person {id} in that gathering",gathering_needs_time:"A gathering needs a time",guest_exists:"{name} is already a guest; merge them instead",pick_two_guests:"Pick two different guests",guest_smoked_cigar:"A guest smoked this cigar at a gathering",already_on_wishlist:"{cigar} is already on the wishlist",off_wishlist_first:"Take this cigar off the wishlist first",not_on_wishlist:"{cigar} is not on the wishlist",give_cigar:"Give a cigar or a new cigar",tag_id_needed:"A tag id is needed",band_scan_failed:"Couldn't read the band: {reason}",calibration_no_sensor:"{humidor} has no sensor linked for this",calibration_reference_needed:"Give the reference value",calibration_offset_needed:"Give an offset, or a reference and a reading",calibration_offset_too_large:"An offset of {offset} is more than {max}. Check the sensor and the test",calibration_not_found:"That calibration is no longer there",smoke_by_or_window:"Give a smoke-by date or a smoke-by window, not both",no_supply:"No supply {id}",take_at_least_one:"Take at least one",csv_one_file:"Send one CSV file",csv_too_big:"The file is too large ({mb} MB at most). Split it into smaller files",csv_not_text:"This doesn't look like a CSV file. Save the sheet as CSV and try again",csv_empty:"The file is empty",csv_no_rows:"The file has a header row but no rows",csv_too_wide:"The file has more than {max} columns",csv_too_many_rows:"The file has more than {max} rows. Split it into smaller files",csv_unreadable:"The file can't be read as CSV: {error}",csv_row_not_importable:"Row {line} can't be imported; untick it",blind_host_adds:"At a blind tasting the host hands out the numbers: ask them to add you",blind_stick_from_number:"At a blind tasting the stick comes from the number",blind_one_number:"One number per person at a blind tasting",not_blind:"This isn't a blind tasting",blind_no_number:"There is no number {number} at this blind tasting",blind_sticks_left:"Not enough sticks for #{number}: {n} left",blind_needs_numbers:"A blind tasting needs at least one number",blind_too_many:"A blind tasting has at most {max} numbers",blind_number_cigar:"#{number}: pick a stick or a cigar",blind_until_reveal:"A blind smoke keeps its cigar hidden until the host reveals it",blind_revealed:"This blind tasting is already revealed",blind_host_reveals:"Only the host can reveal a blind tasting",blind_reveal_first:"Reveal the blind tasting first",blind_cigar:"A blind tasting not yet revealed uses this cigar",blind_own_line:"At a blind tasting you are one of the people, with your number",read_only:"An admin has made you read-only in Vitola. You can still log and change your own smokes",not_your_review:"That review is someone else's. You can change only your own",not_your_smoke:"That smoke is someone else's. You can change only your own",admins_only:"Only a Home Assistant admin can choose who is read-only",pause_length:"A pause lasts at least 1 hour and at most 60 days",no_drink:"No drink {id}",drink_exists:"{name} is already on the list; merge the two instead",pick_two_drinks:"Pick two different drinks",guest_hours:"A guest page lasts 3, 6, 12 or 24 hours",guest_remote_off:"A guest page can use the remote address only once an admin has allowed it in Settings",guest_no_remote:"Home Assistant has no remote address",guest_not_running:"No guest page is running",guest_no_screen:"No screen is showing that code. Codes last 10 minutes; type the one on the screen now",guest_no_humidors:"Pick at least one humidor"};var Cr={years_one:"{count} year",years_other:"{count} years",months_one:"{count} month",months_other:"{count} months",weeks_one:"{count} week",weeks_other:"{count} weeks",days_one:"{count} day",days_other:"{count} days",span_years_months:"{years} {months}",reason:"{parts}",rested:"rested {span}",since_today:"in the humidor since today",rested_cap:"Rested {span}",since_today_cap:"In the humidor since today",past:"Past its window, {rested}",closing:"Window closing in {left}, {rested}",closing_today:"Window closes today, {rested}",ready:"Ready, {rested}",resting:"Resting, {rested}, ready in {left}",fresh:"Fresh, {rested}",favorite:"a favorite",scored:"you scored it {score}",scored_average:"you scored it {score} on average ({count} smokes)",not_tried:"not tried yet",minutes:"about {minutes} min",minutes_own:"about {minutes} min by your smokes",last_one:"your last one",or:"{a} or {b}",answer_minutes:"under {minutes} min",strength_mild:"mild",strength_mild_medium:"mild-medium",strength_medium:"medium",strength_medium_full:"medium-full",strength_full:"full",answer_humidors:"in {humidors}",answer_liked:"something you know you like",answer_new:"something you haven't tried",answer_like:"like {cigar}",answer_ready:"only ready to smoke",answer_no_last:"without last sticks",would_fit_one:"{count} cigar would fit",would_fit_other:"{count} cigars would fit",blocked_last:"Counting last sticks, {fit}.",blocked:"Without \u201C{answer}\u201D, {fit}.",nothing_in_stock:"Nothing in stock to pick from.",nothing_fits:"Nothing fits. {blocked}",nothing_together:"Nothing fits these answers together. Try fewer of them."};var Tr={unreadable:"Not an image Vitola can read. Use JPEG, PNG, WebP or HEIC."};var Pr={white_rum:"white rum",aged_rum:"aged rum",bourbon:"bourbon",rye:"rye whiskey",scotch:"Scotch or malt whisky",peated_whisky:"peated whisky",irish_whiskey:"Irish whiskey",cognac:"cognac or brandy",aged_tequila:"aged tequila or mezcal",gin:"gin",port:"port",sherry:"sherry",red_wine:"red wine",white_wine:"white wine",sparkling_wine:"sparkling wine",dessert_wine:"dessert wine",lager:"lager",ale:"ale",stout:"stout or porter",ipa:"IPA",strong_cocktail:"strong cocktail",sour:"sour",long_drink:"long drink",espresso:"espresso",coffee:"coffee",coffee_milk:"coffee with milk",black_tea:"black tea",smoked_tea:"smoked tea",green_tea:"green tea",mate:"mate",hot_chocolate:"hot chocolate",cola:"cola",root_beer:"root beer",ginger_beer:"ginger beer",alcohol_free_beer:"alcohol-free beer",alcohol_free_cocktail:"alcohol-free cocktail",sparkling_water:"sparkling water",other:"other",family_spirits:"spirits",family_wine:"wine",family_beer:"beer",family_cocktails:"cocktails",family_no_alcohol:"without alcohol"};var Ar={title:"Tonight's cigars"};var Rr={days:{one:"{count} day",other:"{count} days"},weeks:{one:"{count} week",other:"{count} weeks"},months:{one:"{count} month",other:"{count} months"},years:{one:"{count} year",other:"{count} years"},yearsMonths:"{years} {months}",intoHumidorToday:"into the humidor today",rested:"rested {span}",boxAge:"box {span} old",readySince:"since {date} \xB7 {rested} (goal {goal})",readyOn:"ready on {date}, {left} left \xB7 {rested} of {goal}",unit:"Unit",unitDays:"days",unitWeeks:"weeks",unitMonths:"months",unitYears:"years",onADate:"on a date",smokeBy:"smoke by {date}",windowEnded:"window ended {date}"};var Er={notSetUp:"Vitola is not set up. Add it under Settings \u2192 Devices & services.",invalidConfig:"Invalid configuration",humidorGone:"That humidor is no longer in Vitola.",editorTitle:"Title (optional)",editorHumidor:"Humidor",editorHumidors:"Humidors (none ticked: all)",editorAllHumidors:"All humidors",editorShow:"Show",showPhoto:"Cigar picture",showPhotos:"Cigar pictures",showLink:"Vitola link",showScores:"Scores",scores_both:"Published and yours",scores_published:"Published only",scores_yours:"Yours only",scores_none:"None",showWhere:"Where it is",showWhy:"Why this one",showPairing:"What goes with it",pairingOne:"With: {a}",pairingTwo:"With: {a} or {b}",showButton:"{name} button",showShelves:"Shelves and cigars",showFold:"Fold shelves by their name",showBox:"In its box",showAging:"Ready and resting badges",showInRange:"7 days in range",humidorInRange:"7 days: {percent}% in range",showScore:"Score",showDate:"Date",showPlace:"Place",showSummary:"Summary",showCount:"Stick count",showPriority:"Priority",showStock:"In stock",showLit:"Time lit",showThird:"Third",humidorPick:"Pick a humidor in the card's settings.",openVitola:"Open Vitola",humidity:"humidity",temperature:"temperature",sticks:"sticks",empty:"Empty",noMatch:"No cigar here matches.",noShelf:"No shelf",humidorOnly:"The only humidor",humidorPickOption:"Pick a humidor",humidorTitlePlaceholder:"The humidor's name",humidorRows:"Cigars to show",humidorRowsAll:"All",humidorMore:{one:"and 1 more cigar",other:"and {count} more cigars"},nowVisibilityHint:"To show this card only while someone is smoking, use the card\u2019s Visibility tab: binary_sensor.vitola_smoking is on.",reviewTitle:"Last review",reviewTitleMany:"Last reviews",reviewNone:"No reviews yet.",reviewNoneMine:"You have no reviews yet.",reviewCount:"How many",reviewLastN:{one:"The last one",other:"The last {count}"},reviewOnlyMine:"Only my reviews (the signed-in user's)",pickTitle:"Tonight's pick",pickLooking:"Looking\u2026",pickNothingFits:"Nothing fits these filters.",pickNothingInStock:"Nothing in stock to pick from.",pickAnother:"Another",pickSmoke:"Smoke this",pickMinutes:"Time you have",pickAnyLength:"Any length",pickUnder45:"Under 45 min",pickAboutHour:"About an hour",pickStrength:"Strength (none ticked: any)",strengthMildMedium:"Mild\u2013medium",strengthMediumFull:"Medium\u2013full",pickMood:"In the mood for",pickAnything:"Anything",pickLiked:"Something I like",pickNew:"Something new",pickReadyOnly:"Only ready to smoke (sticks without a rest goal count as ready)",pickIncludeLast:"Include last sticks (a cigar you have only one of)",smokeTitle:"Smoke one",smokeNothing:"Nothing in stock.",smokeButton:"Smoke",smokeRows:"Rows",smokeOrder:"Order",smokeOrderRecent:"Smoked most lately first",smokeOrderName:"By name",orderRating:"Highest published rating first",wishlistTitle:"Wishlist",wishlistNothing:"Nothing on the wishlist.",wishlistHigh:"High priority",wishlistLow:"Low priority",wishlistInStock:{one:"{count} in stock",other:"{count} in stock"},wishlistNoneInStock:"none in stock",wishlistBuy:"Buy",wishlistOrderPriority:"Priority, then newest",wishlistOrderNewest:"Newest first",statsTitle:"Stats",statsPeriod:"Period",statsPeriod_12m:"Last 12 months",statsPeriod_year:"This year",statsPeriod_all:"All time",statsSticks:"sticks",statsCigars:"cigars",statsSmokes_12m:"smokes, 12 months",statsSmokes_year:"smokes this year",statsSmokes_all:"smokes",statsAverage:"average score",statsValue:"value",statsSmokeFirst:"Smoke these first",statsSmokeFirstNone:"Nothing needs smoking soon.",statsRunningOut:"Running out",statsRunningOutNone:"Nothing you like is running out.",statsMore:{one:"and {count} more",other:"and {count} more"},statsLines:"Lines in each list",nowTitle:"Now smoking",nowNothing:"Nothing lit.",nowLit:"lit {time}",nowThird:"{third} third",nowMinutes:"{minutes} min",nowHours:"{hours} h {minutes} min",nowOnlyMine:"Only my smoke (the signed-in user's)",listWishlistName:"Vitola wishlist",listWishlistText:"The cigars you want, with priority, published rating and stock, each with a Buy button.",listStatsName:"Vitola stats",listStatsText:"Sticks, cigars, smokes, average score and value, with Smoke these first and Running out.",listNowName:"Vitola now smoking",listNowText:"The smokes going now, with the time since lit and the third.",listHumidorName:"Vitola humidor",listHumidorText:"What's in a humidor: humidity, temperature, sticks and the cigars on each shelf.",listReviewName:"Vitola last review",listReviewText:"The newest review (or the last few): cigar, score, date, place and the first line of the summary.",listPickName:"Vitola tonight's pick",listPickText:"One cigar from your stock for tonight, with where it is and why; the same all day, with Another and Smoke this.",listSmokeName:"Vitola smoke one",listSmokeText:"A short list of what's in stock, each with a Smoke button that opens Log a smoke for that stick.",listMenuName:"Vitola guest menu",listMenuText:"Tonight's cigars as your guests see them, for a tablet that is signed in to Home Assistant.",menuNothing:"Nothing on the menu right now.",menuMinSticks:"Leave out cigars with fewer sticks than",menuScore:"Our score"};var Mr={save:"Save",cancel:"Cancel",delete:"Delete",edit:"Edit",add:"Add",back:"Back",close:"Close",remove:"Remove",done:"Done",retry:"Try again",loading:"Loading\u2026",saving:"Saving\u2026",yes:"Yes",no:"No",none:"None",notSet:"Not set",unknownCigar:"Unknown cigar",sticks:{one:"{count} stick",other:"{count} sticks"},cigars:{one:"{count} cigar",other:"{count} cigars"},ring:"{gauge} ring",restingYears:"resting {count} years",restingMonths:"resting {count} months",restingWeeks:"resting {count} weeks",restingDays:{one:"resting 1 day",other:"resting {count} days"},restingToday:"resting since today",boxPressed:"box-pressed",badgePublished:"Published",badgeYours:"Yours",badgeMarkPublished:"P",badgeMarkYours:"Y",badgePoints:"points",badgeOf:"of {scale}",badgeAverage:{one:"Average of 1 smoke",other:"Average of {count} smokes"},publishedEarlier:"Earlier: {list}",publishedHistory:"Published ratings",thirdFirst:"First third",thirdSecond:"Second third",thirdFinal:"Final third",goneAllHumidors:"All humidors",goneJournal:"Journal",conditionTemperature:"Temperature",conditionHumidity:"Humidity",conditionDewPoint:"Dew point",conditionWindSpeed:"Wind",conditionWindGust:"Gusts",conditionCondition:"Weather",conditionPm25:"PM2.5",conditionVoc:"VOC",conditionCo2:"CO\u2082",conditionHumidorHumidity7d:"Humidor, 7 days before"};var Ir={title:"Door",sensor:"Door sensor",leftOpenAfter:"Left open after (minutes)",help:'Link a door or contact sensor to see when the humidor was opened, next to its climate history. "Door left open" turns on when the door stays open this long.',opened:{one:"The door was opened once in {span}.",other:"The door was opened {count} times in {span}."},notOpened:"The door was not opened in {span}.",spanSince:"the time since {date}, when the door's history starts",perDay:"About {perDay} a day.",longest:"Longest open: {duration}.",marked:"Each opening is marked on the graphs.",seconds:"{n} s",minutes:"{n} min",hours:"{h} h {m} min",noHistory:"No history for the door sensor {entity} in this period yet.",graphOpen:"door open",cardOpen:"Door open"};var Hr={"shape.cigarillo":"Cigarillo","shape.robusto":"Robusto","shape.toro":"Toro","shape.corona":"Corona","shape.petit_corona":"Petit corona","shape.corona_gorda":"Corona gorda","shape.churchill":"Churchill","shape.double_corona":"Double corona","shape.lancero":"Lancero","shape.lonsdale":"Lonsdale","shape.panatela":"Panatela","shape.gordo":"Gordo","shape.rothschild":"Rothschild","shape.belicoso":"Belicoso","shape.torpedo":"Torpedo","shape.pyramid":"Pyramid","shape.perfecto":"Perfecto","shape.salomon":"Salomon","shape.figurado":"Figurado","shape.culebra":"Culebra","shape.cheroot":"Cheroot","shape.other":"Other","cap.triple_cap":"Triple cap","cap.pigtail":"Pigtail","cap.flag":"Flag","cap.sweet_tip":"Sweet tip","strength.mild":"Mild","strength.mild_medium":"Mild medium","strength.medium":"Medium","strength.medium_full":"Medium full","strength.full":"Full","setting.indoor":"Indoor","setting.outdoor":"Outdoor","setting.covered_outdoor":"Covered outdoor","humidorType.cabinet":"Cabinet","humidorType.desktop":"Desktop","humidorType.tupperdor":"Tupperdor","humidorType.coolerdor":"Coolerdor","humidorType.walk_in":"Walk in","humidorType.other":"Other","humidification.none":"None","humidification.boveda_62":"Boveda 62","humidification.boveda_65":"Boveda 65","humidification.boveda_69":"Boveda 69","humidification.boveda_72":"Boveda 72","humidification.beads":"Beads","humidification.active":"Active","supplyKind.humidity_pack":"Humidity pack","supplyKind.beads":"Beads","supplyKind.butane":"Butane","supplyKind.matches":"Matches","supplyKind.cedar":"Cedar","supplyKind.other":"Other","packaging.single":"Single","packaging.pack":"Pack","packaging.box":"Box","packaging.sampler":"Sampler","packaging.gift":"Gift","storeKind.online":"Online","storeKind.brick_and_mortar":"Brick and mortar","storeKind.duty_free":"Duty free","storeKind.private":"Private","cut.straight":"Straight","cut.v_cut":"V-cut","cut.punch":"Punch","cut.none":"None","light.torch":"Torch","light.soft_flame":"Soft flame","light.cedar":"Cedar","light.matches":"Matches","burn.even":"Even","burn.some_correction":"Some correction","burn.canoe":"Canoe","burn.tunnel":"Tunnel","ashFirmness.flaky":"Flaky","ashFirmness.medium":"Medium","ashFirmness.firm":"Firm","buyAgain.yes":"Yes","buyAgain.maybe":"Maybe","buyAgain.no":"No","priority.low":"Low","priority.normal":"Normal","priority.high":"High","third.first":"First","third.second":"Second","third.final":"Final","agingState.fresh":"Fresh","agingState.resting":"Resting","agingState.ready":"Ready","agingState.closing":"Window closing","agingState.past":"Past its window","goalUnit.days":"Days","goalUnit.weeks":"Weeks","goalUnit.months":"Months","goalUnit.years":"Years","humidorSort.custom":"My order","humidorSort.name":"Name","humidorSort.size":"Size","pauseReason.seasoning":"Seasoning","pauseReason.calibrating":"Calibrating","pauseReason.cleaning":"Cleaning","pauseReason.other":"Other","weather.clear-night":"Clear night","weather.cloudy":"Cloudy","weather.exceptional":"Exceptional","weather.fog":"Fog","weather.hail":"Hail","weather.lightning":"Lightning","weather.lightning-rainy":"Thunderstorm","weather.partlycloudy":"Partly cloudy","weather.pouring":"Pouring","weather.rainy":"Rainy","weather.snowy":"Snowy","weather.snowy-rainy":"Sleet","weather.sunny":"Sunny","weather.windy":"Windy","weather.windy-variant":"Windy, cloudy"};var Or={group_earth:"Earth",group_spice:"Spice",group_sweet:"Sweet",group_nut:"Nut",group_fruit:"Fruit",group_roast:"Roast",group_cream:"Cream",group_floral_herbal:"Floral / herbal",group_mineral:"Mineral",group_mine:"Yours",soil:"soil",leather:"leather",cedar:"cedar",oak:"oak",hay:"hay",mushroom:"mushroom","black pepper":"black pepper","red pepper":"red pepper",cinnamon:"cinnamon",clove:"clove",nutmeg:"nutmeg","baking spice":"baking spice",cocoa:"cocoa",chocolate:"chocolate",caramel:"caramel",honey:"honey",molasses:"molasses",vanilla:"vanilla","brown sugar":"brown sugar",almond:"almond",cashew:"cashew",peanut:"peanut",walnut:"walnut","dried fruit":"dried fruit",raisin:"raisin",citrus:"citrus",cherry:"cherry",fig:"fig",coffee:"coffee",espresso:"espresso",toast:"toast",char:"char",cream:"cream",butter:"butter",floral:"floral",grass:"grass",tea:"tea",mint:"mint",salt:"salt",mineral:"mineral"};var Nr={ring:"{gauge} ring",ourScore:"Our score {score}",published:"Published rating",goesWith:"Goes with: {drinks}",whyMinutes:"about {minutes} min",whyDrink:"goes with {drink}",time:"How long do you have?",timeShort:"Under 45 min",timeHour:"About an hour",timeLong:"90 min or more",strength:"How strong?",drink:"What are you drinking?",strength_mild:"Mild",strength_mild_medium:"Mild medium",strength_medium:"Medium",strength_medium_full:"Medium full",strength_full:"Full"};var Lr={emptyTitle:"Start with a humidor",emptyText:"Add your humidor, link its humidity and temperature sensors, then add the cigars in it.",add:"Add humidor",summary:{one:"{sticks} sticks in {count} humidor",other:"{sticks} sticks in {count} humidors"},printList:"Print list",supplies:"Supplies",suppliesLow:{one:"Supplies ({count} low)",other:"Supplies ({count} low)"},pick:"What should I smoke?",filterLabel:"Show",all:"All",ready:"Ready to smoke",readyCount:"Ready to smoke ({count})",sortLabel:"Sort",sortAria:"Sort humidors",reorder:"Reorder",reorderHelp:"Move the humidors into the order you want them shown.",moveUp:"Move {name} up",moveDown:"Move {name} down",up:"Up",down:"Down",byRating:"By rating",unrated:{one:"{count} cigar in stock has no published rating.",other:"{count} cigars in stock have no published rating."},readyEmpty:"Nothing has reached its rest goal yet. Set a goal on a purchase (or a default on the cigar or in Settings) to see it here once it is ready.",readySince:"ready since {date}",goneTitle:"This humidor is no longer in Vitola",goneText:"It was deleted, so the label or tag points nowhere now.",archived:"Archived humidor",allHumidors:"All humidors",missingShelf:"{humidor} has no shelf called \u201C{shelf}\u201D any more; it was renamed or removed. Here is the whole humidor.",labels:"Labels",sticksStat:"sticks",humidityStat:"humidity \xB7 {min}\u2013{max}%",temperatureStat:"temperature",climate:"Climate",noShelf:"No shelf",box:"Box \xB7 {count} of {size}",boxes:"{boxes} boxes \xB7 {count} of {size}",shelf:"Shelf",emptyShelf:"Empty",search:"Find a cigar",foldAll:"Fold all",unfoldAll:"Unfold all",noMatch:"No cigar in stock matches.",cigars:"Cigars",addHere:"Add cigars here"};var Dr={left:"About {span} left at your pace",none:"Not smoked from your humidors in the last 12 months, so no pace yet",smokeFirstTitle:"Smoke these first",smokeFirstEmpty:"Nothing is near the end of its window or rested far beyond your usual.",runningOutTitle:"Running out",runningOutEmpty:"Nothing you score high is running low.",sticksLeft:{one:"{count} left",other:"{count} left"},windowEnded:"Window ended {date}",smokeBy:"Smoke by {date}",restedBeyond:"Rested {rested}, you usually smoke it at {usual}",atPace:"about {span} at your pace",lowMark:"at its low-stock mark",youScore:"you score it {score}",more:{one:"{count} more",other:"{count} more"}};var Wr={addPurchase:"Add purchase",editPurchase:"Edit purchase",editHumidor:"Edit humidor",addHumidor:"Add humidor",editCigar:"Edit cigar",climate:"Climate",addToWishlist:"Add to wishlist",settings:"Settings",import:"Import from My Humidor",importCsv:"Import from a CSV file",editPlace:"Edit place",addPlace:"Add place",review:"Review",editReview:"Edit review",logSmoke:"Log a smoke",pick:"What should I smoke?",smoke:"Smoke",print:"Print list",share:"Share as image",humidor:"Humidor",box:"Box",labels:"Labels and tags",count:"Stock count",countHistory:"Past counts",gathering:"Smoking with others",editGathering:"Edit gathering",addCigar:"Add a cigar",supplies:"Supplies",addSupply:"Add supply",editSupply:"Edit supply",reviewDeleted:"This review was deleted.",photoTooLarge:"The photo is too large"};var Ur={pause:"Pause alerts",intro:"The humidity alert stays off until then, and that time is left out of the humidor's figures.",why:"Why",howLong:"How long",hours:"Hours",days:"Days",until:"Until",go:"Pause",change:"Change",resume:"Resume now",line:"Alerts paused until {until} \xB7 {reason}",leftOutDays:{one:"{count} day paused ({reasons}) is left out.",other:"{count} days paused ({reasons}) are left out."},leftOutHours:{one:"{count} hour paused ({reasons}) is left out.",other:"{count} hours paused ({reasons}) are left out."},leftOutShort:"paused time left out",allPaused:"Alerts were paused the whole time, so there is nothing to judge.",steadyDays:{one:"Inside your target for the last day without a break.",other:"Inside your target for the last {count} days without a break."},steadyHours:{one:"Inside your target for the last hour without a break.",other:"Inside your target for the last {count} hours without a break."},inSeasoning:"seasoning",inCalibrating:"calibrating",inCleaning:"cleaning",inOther:"other reason",graph:"paused: {reason}",duringTest:"Pause alerts while the sensor is in the test",startTest:"Start the test",testHelp:"Alerts stay off for 2 days at most. Once you save the calibration, the pause ends 2 hours later, when the sensor has settled in the humidor."};var zr={addPhoto:"Add photo",removePhoto:"Remove photo",uploading:"Uploading\u2026",previous:"Previous photo",next:"Next photo",couldNotRead:"Could not read the photo"};var Fn=globalThis,A=Fn.__vitolaI18n??={language:"en",texts:{}},Br=(r,e)=>{for(let[t,i]of Object.entries(e))r[t]={...r[t],...i}};function Oe(r,e){let t=A.texts[r]??={areas:{},exceptions:{},strings:{}};Br(t.areas,e.areas),Br(t.strings,e.strings),Object.assign(t.exceptions,e.exceptions)}function yt(r){try{return Intl.getCanonicalLocales((r||"en").replace("_","-"))[0]??"en"}catch{return"en"}}var R=r=>({...r.locale,language:yt(r.locale?.language||r.language),home_zone:r.config?.time_zone});function bt(r){A.profile=r}var j=()=>A.profile??{language:A.language},Fr=new Map;function Vr(r,e,t,i){let n=`${r}|${e}|${JSON.stringify(t)}`,s=Fr.get(n);return s||Fr.set(n,s=i()),s}var Gr=(r,e)=>Vr("n",String(r),e,()=>new Intl.NumberFormat(r,e)),se=(r,e)=>Vr("d",r,e,()=>new Intl.DateTimeFormat(r,e)),jr={comma_decimal:["en-US","en"],decimal_comma:["de","es","it"],space_comma:["fr","sv","cs"],quote_decimal:["de-CH"],system:void 0,none:"en-US"};function Kr(r,e,t){let i=t.number_format??"language",n=Gr(i in jr?jr[i]:t.language,i==="none"?{...e,useGrouping:!1}:e);return r<0&&n.format(-r)===n.format(0)?n.format(0):n.format(r)}var C=(r,e=2,t=j())=>Kr(r,{maximumFractionDigits:e},t),Ne=(r,e,t,i=j())=>Kr(r,{style:"currency",currency:e,...t==null?{}:{minimumFractionDigits:t,maximumFractionDigits:t}},i),wt=()=>Gr(A.language,{style:"percent"}).formatToParts(0).filter(r=>r.type==="literal"||r.type==="percentSign").map(r=>r.value).join(""),qr=r=>r.time_zone==="server"?r.home_zone:void 0,jn=r=>new Date(r).getTime();function Vn(r,e=j()){let t=new Date(r);if(isNaN(t.getTime()))return NaN;let i=qr(e);if(!i)return Date.UTC(t.getFullYear(),t.getMonth(),t.getDate(),t.getHours(),t.getMinutes(),t.getSeconds(),t.getMilliseconds());let n={},s=se("en-US",{timeZone:i,hourCycle:"h23",year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",second:"numeric"});for(let{type:o,value:l}of s.formatToParts(t))n[o]=Number(l);return Date.UTC(n.year,n.month-1,n.day,n.hour,n.minute,n.second,t.getUTCMilliseconds())}function V(r,e=j()){let t=Vn(r,e);return isNaN(t)?"":new Date(t).toISOString().slice(0,10)}var oe=(r=j())=>V(Date.now(),r);function Gn(r){let e=r.time_format??"language";return e==="12"||e==="24"?e==="12":!!se(e==="system"?void 0:r.language,{hour:"numeric"}).resolvedOptions().hour12}function vt(r,e,t=j()){let i=jn(r);if(isNaN(i))return"";let n=(t.time_format??"language")==="language",s=!e.hour||n?{}:Gn(t)?{hourCycle:"h12"}:{hour:"2-digit",hourCycle:"h23"};return se(t.language,{...e,...s,timeZone:qr(t)}).format(i)}var Yr=(r,e=j())=>vt(r,{hour:"numeric",minute:"2-digit"},e);var _t={YYYY:["year","numeric"],YY:["year","2-digit"],MM:["month","2-digit"],M:["month","numeric"],DD:["day","2-digit"],D:["day","numeric"]};function Kn(r){let e=r?.match(/YYYY|YY|MM|M|DD|D|[-/. ]/g);if(!e||e.join("")!==r)return;let t=e.filter(i=>i in _t).map(i=>_t[i][0]);return t.length===3&&new Set(t).size===3?e:void 0}function qn(r,e){if(e.date_format==="custom")return Kn(e.date_format_custom)?.map(s=>{let o=_t[s];return o?se(e.language,{[o[0]]:o[1],timeZone:"UTC"}).formatToParts(r).find(l=>l.type===o[0])?.value??"":s}).join("");let t={DMY:["day","month","year"],MDY:["month","day","year"],YMD:["year","month","day"]}[e.date_format??""];if(!t)return;let i=se(e.language,{year:"numeric",month:"numeric",day:"numeric",timeZone:"UTC"}).formatToParts(r),n=i.find(s=>s.type==="literal")?.value??"/";return t.map(s=>i.find(o=>o.type===s)?.value??"").join(n)}function Zr(r,e=j()){let t=Date.parse(`${r}T12:00:00Z`);if(isNaN(t))return r;let i=e.date_format==="system"?void 0:e.language;return qn(t,e)??se(i,{year:"numeric",month:"short",day:"numeric",timeZone:"UTC"}).format(t)}var Jr=["sv","es","de","fr","nl","it","en-GB"];var Xr=new Map,Yn=r=>{let e=Xr.get(r);return e||Xr.set(r,e=new Intl.PluralRules(r)),e},Qr=r=>Jr.find(e=>e.toLowerCase()===r);function Zn(r){let e=(r||"en").toLowerCase().replace("_","-");return Qr(e)??Qr(e.split("-")[0])??"en"}var kt;function ti(r){kt=r}function G(r){if(!r)return;let e=xt(r.locale?.language||r.language);return bt(R(r)),e}function xt(r){let e=Zn(r);if(bt({language:yt(r)}),kt)return kt.use(e);A.language=e}var ye=()=>A.language;function ei(r,e){let t=e.indexOf(".");if(!(t<0))return A.texts[r]?.areas[e.slice(0,t)]?.[e.slice(t+1)]}var $t=(r,e)=>typeof e=="number"&&r!=="year"?C(e):String(e);function Jn(r,e){return e?r.replace(/\{(\w+)\}/g,(t,i)=>{let n=e[i];return n==null?t:$t(i,n)}):r}function St(r,e){let t=ye(),i=ei(t,r),n=t;if(i===void 0&&t!=="en"&&(i=ei("en",r),n="en"),i!==void 0){if(typeof i!="string"){let s=Number(e?.count??0),o=Yn(n).select(s);i=i[o]??i.other}return Jn(i,e)}}function a(r,e){return St(r,e)??r}function ri(r,e){return St(r,e)}var ii=r=>r?r.replace(/_/g," ").replace(/^\w/,e=>e.toUpperCase()):"";function H(r,e){return e==null||e===""?"":St(`enum.${r}.${e}`)??ii(String(e))}var Xn=4e3,Qn=15e3,es=6e5,Le=class{constructor(e,t=Xn,i=Qn,n=ts){this.loaded=new Set;this.busy=new Set;this.attempts=new Map;this.waits=new Map;this.wanted="en";this.fetch=e,this.patience=t,this.retry=i,this.changed=n}use(e){if(this.wanted=e,e==="en"||this.loaded.has(e)){this.apply(e);return}let t=this.waits.get(e);if(t)return t;if(this.attempts.has(e)){this.apply(e),this.busy.has(e)||this.start(e);return}let i,n=Promise.race([this.start(e),new Promise(s=>i=setTimeout(s,this.patience))]).then(()=>{clearTimeout(i),this.waits.delete(e),this.wanted===e&&this.apply(e)});return this.waits.set(e,n),n}async start(e){let t=(this.attempts.get(e)??0)+1;this.attempts.set(e,t),this.busy.add(e);try{Oe(e,await this.fetch(e,t))}catch(i){console.warn(`Vitola: couldn't load the "${e}" texts, showing English`,i),setTimeout(()=>{this.wanted===e?this.start(e):this.busy.delete(e)},Math.min(this.retry*2**(t-1),es));return}this.busy.delete(e),this.loaded.add(e),!this.waits.has(e)&&this.wanted===e&&(this.apply(e),this.changed())}apply(e){A.language=A.texts[e]?e:"en"}};function ts(){let r=e=>{for(let t of e.querySelectorAll("*"))t.localName.startsWith("vitola-")&&t.requestUpdate?.(),t.shadowRoot&&r(t.shadowRoot)};r(document)}var ni=r=>async(e,t)=>{let i=`${r}-${e}`,n=t>1?`&try=${t}`:"";return(await import(new URL(`./languages/${i}.js?v=${p[i]}${n}`,import.meta.url).href)).default};Oe("en",{areas:{aging:Rr,card:Er,common:Mr,door:Ir,enum:Hr,flavor:Or,guestMenu:Nr,humidors:Lr,pace:Dr,panel:Wr,pause:Ur,photos:zr},exceptions:Sr,strings:{drink:Pr,guest:Ar,photo:Tr,picker:Cr}});ti(new Le(ni("card")));var si=document.documentElement,oi=()=>{xt(si.lang)};new MutationObserver(oi).observe(si,{attributeFilter:["lang"]});oi();function k(r,e){customElements.get(r)||customElements.define(r,e)}var De=globalThis,We=De.ShadowRoot&&(De.ShadyCSS===void 0||De.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Ct=Symbol(),ai=new WeakMap,be=class{constructor(e,t,i){if(this._$cssResult$=!0,i!==Ct)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(We&&e===void 0){let i=t!==void 0&&t.length===1;i&&(e=ai.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),i&&ai.set(t,e))}return e}toString(){return this.cssText}},Ue=r=>new be(typeof r=="string"?r:r+"",void 0,Ct),v=(r,...e)=>{let t=r.length===1?r[0]:e.reduce((i,n,s)=>i+(o=>{if(o._$cssResult$===!0)return o.cssText;if(typeof o=="number")return o;throw Error("Value passed to 'css' function must be a 'css' function result: "+o+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(n)+r[s+1],r[0]);return new be(t,r,Ct)},li=(r,e)=>{if(We)r.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of e){let i=document.createElement("style"),n=De.litNonce;n!==void 0&&i.setAttribute("nonce",n),i.textContent=t.cssText,r.appendChild(i)}},Tt=We?r=>r:r=>r instanceof CSSStyleSheet?(e=>{let t="";for(let i of e.cssRules)t+=i.cssText;return Ue(t)})(r):r;var{is:rs,defineProperty:is,getOwnPropertyDescriptor:ns,getOwnPropertyNames:ss,getOwnPropertySymbols:os,getPrototypeOf:as}=Object,ze=globalThis,di=ze.trustedTypes,ls=di?di.emptyScript:"",ds=ze.reactiveElementPolyfillSupport,we=(r,e)=>r,Pt={toAttribute(r,e){switch(e){case Boolean:r=r?ls:null;break;case Object:case Array:r=r==null?r:JSON.stringify(r)}return r},fromAttribute(r,e){let t=r;switch(e){case Boolean:t=r!==null;break;case Number:t=r===null?null:Number(r);break;case Object:case Array:try{t=JSON.parse(r)}catch{t=null}}return t}},ui=(r,e)=>!rs(r,e),ci={attribute:!0,type:String,converter:Pt,reflect:!1,useDefault:!1,hasChanged:ui};Symbol.metadata??=Symbol("metadata"),ze.litPropertyMetadata??=new WeakMap;var U=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=ci){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let i=Symbol(),n=this.getPropertyDescriptor(e,i,t);n!==void 0&&is(this.prototype,e,n)}}static getPropertyDescriptor(e,t,i){let{get:n,set:s}=ns(this.prototype,e)??{get(){return this[t]},set(o){this[t]=o}};return{get:n,set(o){let l=n?.call(this);s?.call(this,o),this.requestUpdate(e,l,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??ci}static _$Ei(){if(this.hasOwnProperty(we("elementProperties")))return;let e=as(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(we("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(we("properties"))){let t=this.properties,i=[...ss(t),...os(t)];for(let n of i)this.createProperty(n,t[n])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[i,n]of t)this.elementProperties.set(i,n)}this._$Eh=new Map;for(let[t,i]of this.elementProperties){let n=this._$Eu(t,i);n!==void 0&&this._$Eh.set(n,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let i=new Set(e.flat(1/0).reverse());for(let n of i)t.unshift(Tt(n))}else e!==void 0&&t.push(Tt(e));return t}static _$Eu(e,t){let i=t.attribute;return i===!1?void 0:typeof i=="string"?i:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let i of t.keys())this.hasOwnProperty(i)&&(e.set(i,this[i]),delete this[i]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return li(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,i){this._$AK(e,i)}_$ET(e,t){let i=this.constructor.elementProperties.get(e),n=this.constructor._$Eu(e,i);if(n!==void 0&&i.reflect===!0){let s=(i.converter?.toAttribute!==void 0?i.converter:Pt).toAttribute(t,i.type);this._$Em=e,s==null?this.removeAttribute(n):this.setAttribute(n,s),this._$Em=null}}_$AK(e,t){let i=this.constructor,n=i._$Eh.get(e);if(n!==void 0&&this._$Em!==n){let s=i.getPropertyOptions(n),o=typeof s.converter=="function"?{fromAttribute:s.converter}:s.converter?.fromAttribute!==void 0?s.converter:Pt;this._$Em=n;let l=o.fromAttribute(t,s.type);this[n]=l??this._$Ej?.get(n)??l,this._$Em=null}}requestUpdate(e,t,i,n=!1,s){if(e!==void 0){let o=this.constructor;if(n===!1&&(s=this[e]),i??=o.getPropertyOptions(e),!((i.hasChanged??ui)(s,t)||i.useDefault&&i.reflect&&s===this._$Ej?.get(e)&&!this.hasAttribute(o._$Eu(e,i))))return;this.C(e,t,i)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:i,reflect:n,wrapped:s},o){i&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,o??t??this[e]),s!==!0||o!==void 0)||(this._$AL.has(e)||(this.hasUpdated||i||(t=void 0),this._$AL.set(e,t)),n===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[n,s]of this._$Ep)this[n]=s;this._$Ep=void 0}let i=this.constructor.elementProperties;if(i.size>0)for(let[n,s]of i){let{wrapped:o}=s,l=this[n];o!==!0||this._$AL.has(n)||l===void 0||this.C(n,void 0,s,l)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(i=>i.hostUpdate?.()),this.update(t)):this._$EM()}catch(i){throw e=!1,this._$EM(),i}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(e){}firstUpdated(e){}};U.elementStyles=[],U.shadowRootOptions={mode:"open"},U[we("elementProperties")]=new Map,U[we("finalized")]=new Map,ds?.({ReactiveElement:U}),(ze.reactiveElementVersions??=[]).push("2.1.2");var Rt=globalThis,hi=r=>r,Be=Rt.trustedTypes,gi=Be?Be.createPolicy("lit-html",{createHTML:r=>r}):void 0,Et="$lit$",z=`lit$${Math.random().toFixed(9).slice(2)}$`,Mt="?"+z,cs=`<${Mt}>`,X=document,ke=()=>X.createComment(""),xe=r=>r===null||typeof r!="object"&&typeof r!="function",It=Array.isArray,bi=r=>It(r)||typeof r?.[Symbol.iterator]=="function",At=`[ 	
\f\r]`,ve=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,mi=/-->/g,pi=/>/g,Z=RegExp(`>|${At}(?:([^\\s"'>=/]+)(${At}*=${At}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),fi=/'/g,_i=/"/g,wi=/^(?:script|style|textarea|title)$/i,Ht=r=>(e,...t)=>({_$litType$:r,strings:e,values:t}),c=Ht(1),ka=Ht(2),xa=Ht(3),O=Symbol.for("lit-noChange"),h=Symbol.for("lit-nothing"),yi=new WeakMap,J=X.createTreeWalker(X,129);function vi(r,e){if(!It(r)||!r.hasOwnProperty("raw"))throw Error("invalid template strings array");return gi!==void 0?gi.createHTML(e):e}var ki=(r,e)=>{let t=r.length-1,i=[],n,s=e===2?"<svg>":e===3?"<math>":"",o=ve;for(let l=0;l<t;l++){let d=r[l],u,g,m=-1,b=0;for(;b<d.length&&(o.lastIndex=b,g=o.exec(d),g!==null);)b=o.lastIndex,o===ve?g[1]==="!--"?o=mi:g[1]!==void 0?o=pi:g[2]!==void 0?(wi.test(g[2])&&(n=RegExp("</"+g[2],"g")),o=Z):g[3]!==void 0&&(o=Z):o===Z?g[0]===">"?(o=n??ve,m=-1):g[1]===void 0?m=-2:(m=o.lastIndex-g[2].length,u=g[1],o=g[3]===void 0?Z:g[3]==='"'?_i:fi):o===_i||o===fi?o=Z:o===mi||o===pi?o=ve:(o=Z,n=void 0);let f=o===Z&&r[l+1].startsWith("/>")?" ":"";s+=o===ve?d+cs:m>=0?(i.push(u),d.slice(0,m)+Et+d.slice(m)+z+f):d+z+(m===-2?l:f)}return[vi(r,s+(r[t]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),i]},$e=class r{constructor({strings:e,_$litType$:t},i){let n;this.parts=[];let s=0,o=0,l=e.length-1,d=this.parts,[u,g]=ki(e,t);if(this.el=r.createElement(u,i),J.currentNode=this.el.content,t===2||t===3){let m=this.el.content.firstChild;m.replaceWith(...m.childNodes)}for(;(n=J.nextNode())!==null&&d.length<l;){if(n.nodeType===1){if(n.hasAttributes())for(let m of n.getAttributeNames())if(m.endsWith(Et)){let b=g[o++],f=n.getAttribute(m).split(z),y=/([.?@])?(.*)/.exec(b);d.push({type:1,index:s,name:y[2],strings:f,ctor:y[1]==="."?je:y[1]==="?"?Ve:y[1]==="@"?Ge:ee}),n.removeAttribute(m)}else m.startsWith(z)&&(d.push({type:6,index:s}),n.removeAttribute(m));if(wi.test(n.tagName)){let m=n.textContent.split(z),b=m.length-1;if(b>0){n.textContent=Be?Be.emptyScript:"";for(let f=0;f<b;f++)n.append(m[f],ke()),J.nextNode(),d.push({type:2,index:++s});n.append(m[b],ke())}}}else if(n.nodeType===8)if(n.data===Mt)d.push({type:2,index:s});else{let m=-1;for(;(m=n.data.indexOf(z,m+1))!==-1;)d.push({type:7,index:s}),m+=z.length-1}s++}}static createElement(e,t){let i=X.createElement("template");return i.innerHTML=e,i}};function Q(r,e,t=r,i){if(e===O)return e;let n=i!==void 0?t._$Co?.[i]:t._$Cl,s=xe(e)?void 0:e._$litDirective$;return n?.constructor!==s&&(n?._$AO?.(!1),s===void 0?n=void 0:(n=new s(r),n._$AT(r,t,i)),i!==void 0?(t._$Co??=[])[i]=n:t._$Cl=n),n!==void 0&&(e=Q(r,n._$AS(r,e.values),n,i)),e}var Fe=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:i}=this._$AD,n=(e?.creationScope??X).importNode(t,!0);J.currentNode=n;let s=J.nextNode(),o=0,l=0,d=i[0];for(;d!==void 0;){if(o===d.index){let u;d.type===2?u=new ae(s,s.nextSibling,this,e):d.type===1?u=new d.ctor(s,d.name,d.strings,this,e):d.type===6&&(u=new Ke(s,this,e)),this._$AV.push(u),d=i[++l]}o!==d?.index&&(s=J.nextNode(),o++)}return J.currentNode=X,n}p(e){let t=0;for(let i of this._$AV)i!==void 0&&(i.strings!==void 0?(i._$AI(e,i,t),t+=i.strings.length-2):i._$AI(e[t])),t++}},ae=class r{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,i,n){this.type=2,this._$AH=h,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=i,this.options=n,this._$Cv=n?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=Q(this,e,t),xe(e)?e===h||e==null||e===""?(this._$AH!==h&&this._$AR(),this._$AH=h):e!==this._$AH&&e!==O&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):bi(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==h&&xe(this._$AH)?this._$AA.nextSibling.data=e:this.T(X.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:i}=e,n=typeof i=="number"?this._$AC(e):(i.el===void 0&&(i.el=$e.createElement(vi(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===n)this._$AH.p(t);else{let s=new Fe(n,this),o=s.u(this.options);s.p(t),this.T(o),this._$AH=s}}_$AC(e){let t=yi.get(e.strings);return t===void 0&&yi.set(e.strings,t=new $e(e)),t}k(e){It(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,i,n=0;for(let s of e)n===t.length?t.push(i=new r(this.O(ke()),this.O(ke()),this,this.options)):i=t[n],i._$AI(s),n++;n<t.length&&(this._$AR(i&&i._$AB.nextSibling,n),t.length=n)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let i=hi(e).nextSibling;hi(e).remove(),e=i}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},ee=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,i,n,s){this.type=1,this._$AH=h,this._$AN=void 0,this.element=e,this.name=t,this._$AM=n,this.options=s,i.length>2||i[0]!==""||i[1]!==""?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=h}_$AI(e,t=this,i,n){let s=this.strings,o=!1;if(s===void 0)e=Q(this,e,t,0),o=!xe(e)||e!==this._$AH&&e!==O,o&&(this._$AH=e);else{let l=e,d,u;for(e=s[0],d=0;d<s.length-1;d++)u=Q(this,l[i+d],t,d),u===O&&(u=this._$AH[d]),o||=!xe(u)||u!==this._$AH[d],u===h?e=h:e!==h&&(e+=(u??"")+s[d+1]),this._$AH[d]=u}o&&!n&&this.j(e)}j(e){e===h?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},je=class extends ee{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===h?void 0:e}},Ve=class extends ee{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==h)}},Ge=class extends ee{constructor(e,t,i,n,s){super(e,t,i,n,s),this.type=5}_$AI(e,t=this){if((e=Q(this,e,t,0)??h)===O)return;let i=this._$AH,n=e===h&&i!==h||e.capture!==i.capture||e.once!==i.once||e.passive!==i.passive,s=e!==h&&(i===h||n);n&&this.element.removeEventListener(this.name,this,i),s&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},Ke=class{constructor(e,t,i){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(e){Q(this,e)}},xi={M:Et,P:z,A:Mt,C:1,L:ki,R:Fe,D:bi,V:Q,I:ae,H:ee,N:Ve,U:Ge,B:je,F:Ke},us=Rt.litHtmlPolyfillSupport;us?.($e,ae),(Rt.litHtmlVersions??=[]).push("3.3.3");var $i=(r,e,t)=>{let i=t?.renderBefore??e,n=i._$litPart$;if(n===void 0){let s=t?.renderBefore??null;i._$litPart$=n=new ae(e.insertBefore(ke(),s),s,void 0,t??{})}return n._$AI(r),n};var Ot=globalThis,E=class extends U{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=$i(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return O}};E._$litElement$=!0,E.finalized=!0,Ot.litElementHydrateSupport?.({LitElement:E});var hs=Ot.litElementPolyfillSupport;hs?.({LitElement:E});(Ot.litElementVersions??=[]).push("4.2.2");var Nt=r=>!!r?.read_only,Si=(r,e,t)=>!Nt(r)||e!=null&&e===t;var Ci=(r,e)=>r.name.localeCompare(e.name,void 0,{sensitivity:"base",numeric:!0});function Ti(r,e){let t=e.humidor_sort??"custom";return t==="name"?[...r].sort(Ci):t==="size"?[...r].sort((i,n)=>{let s=i.capacity??null,o=n.capacity??null;return s!==o?s==null?1:o==null?-1:o-s:Ci(i,n)}):gs(r,e.humidor_order??[])}function gs(r,e){let t=new Map(e.map((n,s)=>[n,s])),i=(n,s)=>t.get(n.id)??e.length+s;return r.map((n,s)=>({h:n,key:i(n,s)})).sort((n,s)=>n.key-s.key).map(({h:n})=>n)}function L(r){return r?.band_photo_id??r?.photo_ids?.[0]}var Lt=8*1024*1024,B={data:r=>r.callWS({type:"vitola/data"}),subscribe:(r,e)=>r.connection.subscribeMessage(e,{type:"vitola/subscribe"}),create:(r,e,t)=>r.callWS({type:"vitola/create",record_type:e,values:t}),update:(r,e,t,i)=>r.callWS({type:"vitola/update",record_type:e,record_id:t,values:i}),remove:(r,e,t)=>r.callWS({type:"vitola/delete",record_type:e,record_id:t}),addPurchase:(r,e,t,i)=>r.callWS({type:"vitola/add_purchase",purchase:e,placements:t,...i?{new_cigar:i}:{}}),addOrder:(r,e)=>r.callWS({type:"vitola/add_order",lines:e}),move:(r,e,t,i,n,s,o)=>r.callWS({type:"vitola/move",holding_id:e,humidor_id:t,shelf:i,compartment:n,quantity:s,boxed:o}),takeOut:(r,e,t,i,n)=>r.callWS({type:"vitola/remove",holding_id:e,quantity:t,reason:i,...n?{to:n}:{}}),adjust:(r,e,t)=>r.callWS({type:"vitola/adjust",holding_id:e,quantity:t}),logReview:(r,e,t={})=>r.callWS({type:"vitola/log_review",review:e,...t}),conditions:(r,e)=>r.callWS({type:"vitola/conditions",...e}),where:(r,e)=>r.callWS({type:"vitola/where",...e?{started_at:e}:{}}),myLocation:r=>r.callWS({type:"vitola/my_location"}),smokeStart:(r,e)=>r.callWS({type:"vitola/smoke/start",...e}),smokeUpdate:(r,e,t)=>r.callWS({type:"vitola/smoke/update",session_id:e,values:t}),smokeMark:(r,e,t)=>r.callWS({type:"vitola/smoke/mark",session_id:e,third:t}),smokeFinish:(r,e,t)=>r.callWS({type:"vitola/smoke/finish",session_id:e,...t!=null?{duration_min:t}:{}}),smokeCancel:(r,e)=>r.callWS({type:"vitola/smoke/cancel",session_id:e}),settings:(r,e)=>r.callWS({type:"vitola/settings",values:e}),stats:(r,e)=>r.callWS({type:"vitola/stats",period:e}),statsCalendar:(r,e,t)=>r.callWS({type:"vitola/stats_calendar",period:e,...t!=null?{year:t}:{}}),tagLink:(r,e,t,i=!0)=>r.callWS({type:"vitola/tag_link",tag_id:e,target:t,open_on_phone:i}),readLink:(r,e)=>r.callWS({type:"vitola/read_link",url:e}),linkImage:(r,e)=>r.callWS({type:"vitola/link_image",url:e}),bandScanStatus:r=>r.callWS({type:"vitola/band_scan_status"}),scanBand:(r,e)=>r.callWS({type:"vitola/scan_band",photo_id:e}),importStart:r=>r.callWS({type:"vitola/import/start"}),importPreview:(r,e)=>r.callWS({type:"vitola/import/preview",session:e}),importCommit:(r,e,t)=>r.callWS({type:"vitola/import/commit",session:e,...t}),importCancel:(r,e)=>r.callWS({type:"vitola/import/cancel",session:e}),csvPreview:(r,e,t,i)=>r.callWS({type:"vitola/import/csv_preview",session:e,...t?{mapping:t}:{},options:i??{}}),csvCommit:(r,e,t)=>r.callWS({type:"vitola/import/csv_commit",session:e,...t}),importUndo:(r,e)=>r.callWS({type:"vitola/import/undo",import_id:e}),async importFile(r,e,t,i,n=t.name){for(let s=0;s<t.size||s===0;s+=Lt){let o=t.slice(s,s+Lt),l=`/api/vitola/import/${e}?name=${encodeURIComponent(n)}&offset=${s}`,d=await r.fetchWithAuth(l,{method:"POST",body:o});if(!d.ok){let u=await d.json().catch(()=>({}));throw Pi(u,u.message||d.statusText)}if(i(Math.min(s+Lt,t.size)),t.size===0)break}},async download(r,e){let{path:t}=await r.callWS({type:"auth/sign_path",path:`/api/vitola/export/${e}`,expires:60}),i=document.createElement("a");i.href=t,i.download="",document.body.appendChild(i),i.click(),i.remove()},async upload(r,e,t,i="photo.jpg"){let n=new FormData;n.append("file",e,i),n.append("kind",t);let s=await r.fetchWithAuth("/api/vitola/photos",{method:"POST",body:n});if(!s.ok){let o=await s.json().catch(()=>({}));throw Pi(o,o.message||(s.status===413?a("panel.photoTooLarge"):s.statusText))}return s.json()}},qe=class{constructor(e){this.data=e;this.humidors=new Map;this.stores=new Map;this.cigars=new Map;this.purchases=new Map;this.places=new Map;this.reviews=new Map;this.photos=new Map;this.holdings=new Map;e.humidors.forEach(t=>this.humidors.set(t.id,t)),e.stores.forEach(t=>this.stores.set(t.id,t)),e.cigars.forEach(t=>this.cigars.set(t.id,t)),e.purchases.forEach(t=>this.purchases.set(t.id,t)),e.places.forEach(t=>this.places.set(t.id,t)),e.reviews.forEach(t=>this.reviews.set(t.id,t)),e.photos.forEach(t=>this.photos.set(t.id,t)),e.holdings.forEach(t=>this.holdings.set(t.id,t))}get settings(){return this.data.settings}get readOnly(){return Nt(this.data.access)}canEditReview(e,t){return Si(this.data.access,e.smoked_by,t)}shownHumidors(){return Ti(this.data.humidors.filter(e=>!e.archived),this.settings)}reviewsOf(e){return this.data.reviews.filter(t=>!e||t.cigar_id===e).sort((t,i)=>i.started_at.localeCompare(t.started_at))}averageScore(e){let t=e.filter(i=>i.score!=null&&i.cigar_id);return t.length?t.reduce((i,n)=>i+(n.score??0),0)/t.length:null}get flavorGroups(){let e=Object.entries(this.data.flavor_wheel),t=this.settings.custom_flavors;return t.length?[...e,["mine",t]]:e}cigarOf(e){let t=this.purchases.get(e.purchase_id);return t?this.cigars.get(t.cigar_id):void 0}holdingsIn(e){return this.data.holdings.filter(t=>t.humidor_id===e)}holdingsOf(e){return this.data.holdings.filter(t=>this.cigarOf(t)?.id===e)}stock(e){return this.holdingsOf(e).reduce((t,i)=>t+i.quantity,0)}sessionsFor(e){return(this.data.sessions??[]).filter(t=>t.smoked_by==null||t.smoked_by===e)}defaultPlace(e){let t=this.data.places.filter(l=>l.is_home),i=l=>t.find(d=>d.id===l.place_id),n=this.reviewsOf(),s=n.find(l=>l.smoked_by===e&&i(l)),o=n.find(l=>i(l));return s&&i(s)||o&&i(o)||t.find(l=>l.setting==="indoor")||t[0]}};function Pi(r,e){let t=new Error(e);for(let i of["translation_domain","translation_key","translation_placeholders"])r?.[i]!==void 0&&(t[i]=r[i]);return t}function Dt(r,e){let t=e.indexOf(".");return t<0?A.texts[r]?.exceptions[e]:A.texts[r]?.strings[e.slice(0,t)]?.[e.slice(t+1)]}var Ye=r=>!!r&&typeof r=="object"&&typeof r.key=="string";function Wt(r){if(r==null)return"";if(Ye(r))return K(r);if(typeof r=="object"&&Array.isArray(r.items)){let e=r;return e.items.map(Wt).join(e.sep??"; ")}return typeof r=="number"?$t("",r):String(r)}function K(r){let e=Dt(ye(),r.key)??Dt("en",r.key);if(e===void 0)return r.key;r.key.includes(".")||(e=e.replace(/\.$/,""));let t=r.params??{};return e.replace(/\{(\w+)\}/g,(i,n)=>n in t?Wt(t[n]):i)}function Se(r){if(r&&typeof r=="object"){let e=r;if(e.translation_domain==="vitola"&&e.translation_key&&Dt("en",e.translation_key)!==void 0)return K({key:e.translation_key,params:e.translation_placeholders});if("message"in e)return String(e.message)}return String(r)}var Ce=r=>Wt(r);function Ut(r){let e=Ye(r)?r.params?.parts:void 0;if(!Ye(r)||!Array.isArray(e?.items))return Ce(r);let t=e.items.filter(i=>!(Ye(i)&&i.key.startsWith("picker.scored")));return K({...r,params:{...r.params,parts:{...e,items:t}}})}var I=r=>r?[r.brand,r.line,r.vitola_name].filter(Boolean).join(" "):a("common.unknownCigar"),Je=(r,e)=>(e?.published_rating??-1)-(r?.published_rating??-1);function Ai(r,e,t){if(e==null)return"";try{return Ne(e,t||r.config.currency||"USD",void 0,R(r))}catch{return`${C(e,2,R(r))} ${t??""}`.trim()}}var le=(r,e)=>e?Zr(e,R(r)):"";var Ze=(r,e)=>C(r,e===100?0:1),Xe=(r,e)=>e===5?`${Ze(r,e)} \u2605`:Ze(r,e);var ms={temperature:"common.conditionTemperature",humidity:"common.conditionHumidity",dew_point:"common.conditionDewPoint",wind_speed:"common.conditionWindSpeed",wind_gust:"common.conditionWindGust",condition:"common.conditionCondition",pm25:"common.conditionPm25",voc:"common.conditionVoc",co2:"common.conditionCo2",humidor_humidity_7d:"common.conditionHumidorHumidity7d"},al=Object.keys(ms);var Ri=r=>r==="%"?wt():r.startsWith("\xB0")?r:` ${r}`;var ps=14,Ei=30,fs=864e5,D=r=>new Date(r+"T00:00:00"),Bt=r=>`${r.getFullYear()}-${String(r.getMonth()+1).padStart(2,"0")}-${String(r.getDate()).padStart(2,"0")}`,zt=(r,e)=>Math.round((e.getTime()-r.getTime())/fs),Ii=()=>D(V(Date.now()));function Hi(r,e,t){if(t==="days"||t==="weeks"){let l=new Date(r);return l.setDate(l.getDate()+e*(t==="weeks"?7:1)),l}let i=r.getMonth()+e*(t==="years"?12:1),n=r.getFullYear()+Math.floor(i/12),s=i%12,o=new Date(n,s+1,0).getDate();return new Date(n,s,Math.min(r.getDate(),o))}var ce=r=>r.into_humidor_on||r.received_on||r.ordered_on||r.created_at.slice(0,10);function Ft(r){return r.aging_goal?Bt(Hi(D(ce(r)),r.aging_goal,r.aging_goal_unit||"months")):null}function _s(r){if(r.smoke_by)return r.smoke_by;if(!r.smoke_window)return null;let e=Ft(r)??ce(r);return Bt(Hi(D(e),r.smoke_window,r.smoke_window_unit||"years"))}function ys(r,e=Ii()){let t=D(Bt(e)),i=_s(r);if(!i)return null;if(t>D(i))return"past";let n=zt(D(Ft(r)??ce(r)),D(i)),s=n>=3*Ei?Ei:Math.floor(Math.max(0,n)/3);return zt(t,D(i))<=s?"closing":null}function Qe(r){let e=ys(r);if(e)return e;let t=Ft(r);if(!t)return null;let i=Ii();return i>=D(t)?"ready":zt(D(ce(r)),i)<ps?"fresh":"resting"}var Mi={days:"aging.days",weeks:"aging.weeks",months:"aging.months",years:"aging.years"};function de(r,e){if(Mi[e])return a(Mi[e],{count:r});let t=e.replace(/s$/,"");return`${r} ${r===1?t:e}`}function et(r){if(r>=365){let e=Math.floor(r/365),t=Math.floor((r-e*365)/30.44);return t?a("aging.yearsMonths",{years:de(e,"years"),months:de(t,"months")}):de(e,"years")}return r>=60?de(Math.floor(r/30.44),"months"):r>=14?de(Math.floor(r/7),"weeks"):de(r,"days")}function Oi(r){return r?c`<span class="aging ${r}">${H("agingState",r)}</span>`:h}function Ni(r){for(let e of["past","closing","ready","resting","fresh"])if(r.includes(e))return e;return null}var jt=["both","published","yours","none"];function Te(r,e="both"){return jt.includes(r.scores)?r.scores:e}var tt=r=>r==="both"||r==="published",ue=r=>r==="both"||r==="yours",x=r=>r!==!1;function Vt(r){return Te(r,r.show_ratings===!0?"both":"none")}function rt(r){return{humidity:x(r.show_humidity??r.show_climate),temperature:x(r.show_temperature??r.show_climate)}}var Pe=["sticks","cigars","smokes","average","value"];function Ae(r){return Pe.filter(e=>x(r[`show_${e}`]??r.show_tiles))}var it="/vitola";function Gt(r){switch(r.view){case"humidors":return"";case"cigar":return`/cigar/${r.id}`;case"purchase":return r.wishlistId?`/purchase/wishlist/${r.wishlistId}`:r.cigarId?`/purchase/cigar/${r.cigarId}`:r.humidorId?`/purchase/humidor/${r.humidorId}`:"/purchase";case"purchase-edit":return`/purchase/${r.id}/edit`;case"humidor-form":return r.id?`/humidor/${r.id}`:"/humidor/new";case"climate":return`/humidor/${r.id}/climate`;case"cigar-form":return`/cigar/${r.id}/edit`;case"compare":return`/cigar/${r.cigarId}/compare`;case"journal":return"/journal";case"stats":return"/stats";case"year":return`/stats/year${r.year?`/${r.year}`:""}${r.year&&r.share?"/share":""}`;case"wishlist":return"/wishlist";case"wishlist-add":return"/wishlist/add";case"settings":return"/settings";case"import":return"/settings/import";case"import-csv":return"/settings/import-csv";case"place-form":return r.id?`/place/${r.id}`:"/place/new";case"review":return`/review/${r.id}`;case"pick":return"/pick";case"smoke":return`/smoke/${r.id}`;case"print":return"/print";case"guest":return"/guest";case"share":return r.reviewId?`/review/${r.reviewId}/share`:`/cigar/${r.cigarId}/share`;case"count":return`/count/${r.id}`;case"count-history":return`/counts/${r.humidorId}`;case"gathering":return`/gathering/${r.id}`;case"gathering-form":return`/gathering/${r.id}/edit`;case"supplies":return"/supplies";case"supply-form":return r.id?`/supplies/${r.id}`:"/supplies/new";case"blind-form":return"/blind/new";case"review-form":return r.id?`/review/${r.id}/edit`:r.gatheringId?`/review/new/gathering/${r.gatheringId}`:r.holdingId?`/review/new/holding/${r.holdingId}`:r.purchaseId?`/review/new/purchase/${r.purchaseId}${r.humidorId?`/${r.humidorId}`:""}`:r.cigarId?`/review/new/cigar/${r.cigarId}`:"/review/new";case"humidor":return`/humidors/${r.id}${r.shelf!=null?`/shelf/${encodeURIComponent(r.shelf)}`:""}`;case"box":return`/box/${r.id}${r.smoke?"/smoke":""}`;case"labels":return r.humidorId?`/labels/humidor/${r.humidorId}`:"/labels"}}function S(r,e,t=!1){let i=it+Gt(e);t?history.replaceState(history.state,"",i):history.pushState({vitola:!0},"",i),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:t}}))}var Li=v`
  :host {
    display: block;
    color: var(--primary-text-color);
    font-family: var(--ha-font-family-body, var(--paper-font-body1_-_font-family, Roboto, sans-serif));
  }
  .card {
    background: var(--ha-card-background, var(--card-background-color));
    border-radius: var(--ha-card-border-radius, 12px);
    border: var(--ha-card-border-width, 1px) solid var(--ha-card-border-color, var(--divider-color));
    box-shadow: var(--ha-card-box-shadow, none);
    padding: 16px;
    margin-bottom: 12px;
  }
  /* A hero photo runs to the card's edges and takes its top corners. */
  .card > vitola-hero:first-child {
    margin: -16px -16px 14px;
    border-radius: calc(var(--ha-card-border-radius, 12px) - 1px) calc(var(--ha-card-border-radius, 12px) - 1px) 0 0;
  }
  h2 {
    font-size: 20px;
    font-weight: 500;
    margin: 0 0 4px;
  }
  h3 {
    font-size: 15px;
    font-weight: 500;
    margin: 16px 0 8px;
    color: var(--secondary-text-color);
    text-transform: uppercase;
    letter-spacing: 0.04em;
  }
  .muted {
    color: var(--secondary-text-color);
    font-size: 14px;
  }
  .read-only-note {
    margin: 0 4px 10px;
  }
  .row {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .grow {
    flex: 1;
    min-width: 0;
  }
  .wrap {
    flex-wrap: wrap;
  }
  /* A heading with links beside it: the links go below when a language's words don't fit on one line. */
  .title-row {
    flex-wrap: wrap;
    justify-content: flex-end;
  }
  .title-row > .grow {
    flex: 1 1 max-content;
  }
  .bad {
    color: var(--error-color, #db4437);
    font-weight: 500;
  }
  .ok {
    color: var(--success-color, #43a047);
  }
  .error-box {
    background: rgba(219, 68, 55, 0.12);
    color: var(--error-color, #db4437);
    border-radius: 8px;
    padding: 10px 12px;
    margin: 8px 0;
  }
  button {
    font: inherit;
    font-size: 14px;
    font-weight: 500;
    border-radius: 18px;
    padding: 8px 16px;
    min-height: 36px;
    cursor: pointer;
    border: 1px solid var(--divider-color);
    background: transparent;
    color: var(--primary-color);
  }
  button.primary {
    background: var(--primary-color);
    color: var(--text-primary-color, #fff);
    border-color: var(--primary-color);
  }
  button.danger {
    color: var(--error-color, #db4437);
  }
  button.link {
    border: none;
    padding: 4px 8px;
    min-height: 0;
  }
  button:disabled {
    opacity: 0.5;
    cursor: default;
  }
  .actions {
    display: flex;
    gap: 8px;
    justify-content: flex-end;
    flex-wrap: wrap;
    margin-top: 16px;
  }
  .field {
    display: flex;
    flex-direction: column;
    gap: 4px;
    font-size: 13px;
    color: var(--secondary-text-color);
    margin-bottom: 12px;
    min-width: 0;
  }
  .fields {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
    column-gap: 12px;
  }
  .fields .wide {
    grid-column: 1 / -1;
  }
  input,
  select,
  textarea {
    font: inherit;
    font-size: 16px; /* 16px stops iOS from zooming in on focus */
    color: var(--primary-text-color);
    background: var(--input-fill-color, var(--secondary-background-color));
    border: 1px solid var(--divider-color);
    border-radius: 8px;
    padding: 9px 10px;
    width: 100%;
    box-sizing: border-box;
  }
  input:focus,
  select:focus,
  textarea:focus {
    outline: 2px solid var(--primary-color);
    outline-offset: -1px;
  }
  textarea {
    min-height: 70px;
    resize: vertical;
  }
  .chip {
    display: inline-block;
    font-size: 12px;
    padding: 2px 8px;
    border-radius: 10px;
    background: var(--secondary-background-color);
    color: var(--secondary-text-color);
  }
  a {
    color: var(--primary-color);
  }
  /* A row of choices where one (or none) is picked. */
  .segmented {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  .segmented button {
    color: var(--primary-text-color);
    padding: 6px 12px;
  }
  .segmented button[aria-pressed="true"] {
    background: var(--primary-color);
    border-color: var(--primary-color);
    color: var(--text-primary-color, #fff);
  }
  .score {
    display: inline-block;
    min-width: 2.2em;
    text-align: center;
    font-weight: 500;
    padding: 2px 8px;
    border-radius: 12px;
    background: var(--primary-color);
    color: var(--text-primary-color, #fff);
  }
  .star {
    color: var(--warning-color, #ffa600);
  }
  .tabs {
    display: flex;
    gap: 4px;
    margin-bottom: 12px;
    border-bottom: 1px solid var(--divider-color);
  }
  .tabs button {
    border: none;
    border-radius: 0;
    border-bottom: 2px solid transparent;
    color: var(--secondary-text-color);
    flex: 1;
  }
  .tabs button[aria-selected="true"] {
    color: var(--primary-color);
    border-bottom-color: var(--primary-color);
  }
  /* Aging goals (SPEC §4a): a number and a unit in one field, and the state badge. */
  .fields .goal {
    grid-column: span 2; /* room for "months" next to the number at phone width */
  }
  .goal-row {
    display: flex;
    gap: 6px;
  }
  .goal-row input {
    flex: 1 1 0;
    min-width: 0;
  }
  .goal-row select {
    flex: 1.4 1 0;
    min-width: 0;
  }
  .aging {
    display: inline-block;
    font-size: 11px;
    font-weight: 500;
    line-height: 16px;
    padding: 1px 7px;
    border-radius: 9px;
    white-space: nowrap;
    vertical-align: middle;
    border: 1px solid currentColor;
  }
  .aging.fresh {
    color: var(--info-color, #039be5);
  }
  .aging.resting {
    color: var(--warning-color, #ffa600);
  }
  .aging.ready {
    color: var(--text-primary-color, #fff);
    background: var(--success-color, #43a047);
    border-color: var(--success-color, #43a047);
  }
  .aging.closing {
    color: var(--text-primary-color, #fff);
    background: var(--warning-color, #ffa600);
    border-color: var(--warning-color, #ffa600);
  }
  .aging.past {
    color: var(--text-primary-color, #fff);
    background: var(--error-color, #db4437);
    border-color: var(--error-color, #db4437);
  }
`;var bs=24*3600,ws=12*3600*1e3,Kt=new Map;function Di(r,e,t){let i=`/api/vitola/photos/${e}${t==="thumb"?"/thumb":""}`,n=Kt.get(i);if(n&&Date.now()-n.at<ws)return n.url;let s=r.callWS({type:"auth/sign_path",path:i,expires:bs}).then(o=>o.path);return s.catch(()=>Kt.delete(i)),Kt.set(i,{at:Date.now(),url:s}),s}var vs=/image\/avif/i,ks=15*1024*1024;async function xs(r){if(!vs.test(r.type)&&r.size<=ks)return r;try{return await $s(r)}catch{return r}}async function $s(r){let e=await createImageBitmap(r),t=Math.min(1,3e3/Math.max(e.width,e.height)),i=document.createElement("canvas");return i.width=Math.round(e.width*t),i.height=Math.round(e.height*t),i.getContext("2d").drawImage(e,0,0,i.width,i.height),new Promise((n,s)=>i.toBlob(o=>o?n(o):s(new Error(a("photos.couldNotRead"))),"image/jpeg",.9))}var Wi="600px",Ui=new WeakMap,nt;function Ss(r,e){if(typeof IntersectionObserver>"u")return e();nt??=new IntersectionObserver(t=>{for(let i of t)i.isIntersecting&&(nt.unobserve(i.target),Ui.get(i.target)?.())},{rootMargin:Wi,scrollMargin:Wi}),Ui.set(r,e),nt.observe(r)}var qt=class extends E{constructor(){super(...arguments);this.size="thumb";this._src="";this._full="";this._near=!1;this._loaded=""}static{this.properties={hass:{attribute:!1},photoId:{attribute:!1},size:{},_src:{state:!0},_full:{state:!0},_near:{state:!0}}}connectedCallback(){super.connectedCallback(),this._near||Ss(this,()=>this._near=!0)}disconnectedCallback(){super.disconnectedCallback(),nt?.unobserve(this)}willUpdate(){this._near&&this.photoId&&this._loaded!==this.photoId&&(this._loaded=this.photoId,this._src="",Di(this.hass,this.photoId,this.size).then(t=>this._src=t).catch(()=>{}))}async open(){this._full=await Di(this.hass,this.photoId,"full")}render(){return c`
      ${this._src?c`<img src=${this._src} alt="" loading="lazy" @click=${this.open} />`:c`<div class="blank"></div>`}
      ${this._full?c`<div class="lightbox" @click=${()=>this._full=""}><img src=${this._full} alt="" /></div>`:h}
    `}static{this.styles=v`
    :host {
      display: block;
    }
    img,
    .blank {
      width: 100%;
      height: 100%;
      object-fit: cover;
      border-radius: var(--vitola-photo-radius, 8px);
      display: block;
      cursor: zoom-in;
      background: var(--secondary-background-color);
    }
    .lightbox {
      position: fixed;
      inset: 0;
      z-index: 10;
      background: rgba(0, 0, 0, 0.9);
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: zoom-out;
    }
    .lightbox img {
      max-width: 100vw;
      max-height: 100vh;
      width: auto;
      height: auto;
      object-fit: contain;
      border-radius: 0;
      background: none;
    }
  `}};k("vitola-photo",qt);var Yt=class extends E{constructor(){super(...arguments);this.photoIds=[];this._at=0}static{this.properties={hass:{attribute:!1},photoIds:{attribute:!1},_at:{state:!0}}}get strip(){return this.renderRoot.querySelector(".strip")}scrolled(){let t=this.strip;t?.clientWidth&&(this._at=Math.round(Math.abs(t.scrollLeft)/t.clientWidth))}step(t){let i=this.strip;i?.scrollBy({left:t*i.clientWidth,behavior:"smooth"})}render(){let t=this.photoIds;if(!t.length)return h;let i=t.length>1;return c`
      <div class="strip" @scroll=${this.scrolled}>
        ${t.map(n=>c`<vitola-photo size="full" .hass=${this.hass} .photoId=${n}></vitola-photo>`)}
      </div>
      ${i?c`<span class="count" aria-hidden="true">${this._at+1} / ${t.length}</span>
            ${this._at>0?c`<button class="step back" aria-label=${a("photos.previous")} @click=${()=>this.step(-1)}>‹</button>`:h}
            ${this._at<t.length-1?c`<button class="step on" aria-label=${a("photos.next")} @click=${()=>this.step(1)}>›</button>`:h}`:h}
      <div class="corner"><slot name="corner"></slot></div>
    `}static{this.styles=v`
    :host {
      display: block;
      position: relative;
      overflow: hidden;
      --vitola-photo-radius: 0;
    }
    .strip {
      display: flex;
      overflow-x: auto;
      scroll-snap-type: x mandatory;
      scrollbar-width: none;
      aspect-ratio: 4 / 3;
      max-height: min(60vh, 440px);
      width: 100%;
    }
    .strip::-webkit-scrollbar {
      display: none;
    }
    vitola-photo {
      flex: 0 0 100%;
      height: 100%;
      scroll-snap-align: start;
    }
    .count,
    .step {
      position: absolute;
      background: rgba(0, 0, 0, 0.6);
      color: #fff;
    }
    .count {
      top: 10px;
      right: 10px;
      font-size: 12px;
      line-height: 20px;
      padding: 0 8px;
      border-radius: 10px;
      pointer-events: none;
    }
    .step {
      display: none;
      top: 50%;
      transform: translateY(-50%);
      width: 36px;
      height: 36px;
      padding: 0;
      border: none;
      border-radius: 50%;
      font: inherit;
      font-size: 22px;
      line-height: 1;
      cursor: pointer;
    }
    .back {
      left: 10px;
    }
    .on {
      right: 10px;
    }
    /* Arrows only where there is a pointer to hover with; a phone swipes. */
    @media (hover: hover) {
      .step {
        display: block;
      }
    }
    .corner {
      position: absolute;
      right: 12px;
      bottom: 12px;
    }
  `}};k("vitola-hero",Yt);var Zt=class extends E{constructor(){super(...arguments);this.photoIds=[];this.kind="smoke";this.editable=!1;this.max=0;this.addLabel="";this._busy=0;this._error=""}static{this.properties={hass:{attribute:!1},photoIds:{attribute:!1},kind:{},editable:{type:Boolean},max:{type:Number},addLabel:{},_busy:{state:!0},_error:{state:!0}}}emit(t){this.photoIds=t,this.dispatchEvent(new CustomEvent("photos-changed",{detail:t}))}async picked(t){let i=t.target,n=[...i.files??[]];this.max&&(n=n.slice(0,Math.max(0,this.max-this.photoIds.length))),i.value="",this._error="";for(let s of n){this._busy++;try{let o=await B.upload(this.hass,await xs(s),this.kind,s.name);this.emit([...this.photoIds,o.id])}catch(o){this._error=Se(o)}finally{this._busy--}}}render(){return!this.editable&&!this.photoIds.length?h:c`
      <div class="grid">
        ${this.photoIds.map(t=>c`<div class="cell">
            <vitola-photo .hass=${this.hass} .photoId=${t}></vitola-photo>
            ${this.editable?c`<button class="remove" aria-label=${a("photos.removePhoto")} @click=${()=>this.emit(this.photoIds.filter(i=>i!==t))}>✕</button>`:h}
          </div>`)}
        ${this._busy?c`<div class="cell busy muted">${a("photos.uploading")}</div>`:h}
        ${this.editable&&!(this.max&&this.photoIds.length+this._busy>=this.max)?c`<label class="cell add">
              <input type="file" accept="image/*" ?multiple=${this.max!==1} @change=${this.picked} />
              <svg viewBox="0 0 24 24"><path d="M4,4H7L9,2H15L17,4H20A2,2 0 0,1 22,6V18A2,2 0 0,1 20,20H4A2,2 0 0,1 2,18V6A2,2 0 0,1 4,4M12,7A5,5 0 0,0 7,12A5,5 0 0,0 12,17A5,5 0 0,0 17,12A5,5 0 0,0 12,7M12,9A3,3 0 0,1 15,12A3,3 0 0,1 12,15A3,3 0 0,1 9,12A3,3 0 0,1 12,9Z" /></svg>
              <span>${this.addLabel||a("photos.addPhoto")}</span>
            </label>`:h}
      </div>
      ${this._error?c`<div class="error-box">${this._error}</div>`:h}
    `}static{this.styles=[Li,v`
      .grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(96px, 1fr));
        gap: 8px;
      }
      .cell {
        position: relative;
        aspect-ratio: 1;
      }
      vitola-photo {
        height: 100%;
      }
      .remove {
        position: absolute;
        top: 4px;
        right: 4px;
        min-height: 0;
        width: 28px;
        height: 28px;
        padding: 0;
        border-radius: 50%;
        border: none;
        background: rgba(0, 0, 0, 0.6);
        color: #fff;
      }
      .add,
      .busy {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 4px;
        border: 1px dashed var(--divider-color);
        border-radius: 8px;
        color: var(--primary-color);
        font-size: 13px;
        cursor: pointer;
      }
      .add input {
        display: none;
      }
      .add svg {
        width: 28px;
        height: 28px;
        fill: currentColor;
      }
    `]}};k("vitola-photos",Zt);function Cs(r,e){let t=Number(r.score_scale)||100;return[Ze(e*t/100,t),t===100?a("common.badgePoints"):a("common.badgeOf",{scale:t})]}function he(r,e){let t=e.cigar?.published_rating,i=e.yours;if(t==null&&i==null)return h;let n=t==null?"":[a("common.badgePublished"),e.cigar?.published_rating_source,e.cigar?.published_rating_year].filter(Boolean).join(" \xB7 ");return c`<span class="badges">
    ${t!=null?c`<span class="badge small pub" title=${n} aria-label=${`${n} ${C(t)}`}
          ><b>${C(t)}</b><i aria-hidden="true">${a("common.badgeMarkPublished")}</i></span
        >`:h}
    ${i!=null?(()=>{let[s]=Cs(r,i),o=a("common.badgeYours");return c`<span class="badge small mine" title=${o} aria-label=${`${o} ${s}`}
            ><b>${s}</b><i aria-hidden="true">${a("common.badgeMarkYours")}</i></span
          >`})():h}
  </span>`}var W=v`
  .badges {
    display: inline-flex;
    gap: 6px;
    flex-shrink: 0;
    align-items: flex-start;
  }
  .badges.large {
    display: flex;
    gap: 20px;
    margin: 4px 0 16px;
  }
  .badge-col {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  .badge-label {
    font-size: 12px;
    font-weight: 500;
    color: var(--secondary-text-color);
  }
  .badge-sub {
    font-size: 12px;
    color: var(--secondary-text-color);
    white-space: nowrap;
  }
  .badge {
    box-sizing: border-box;
    display: inline-flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    line-height: 1;
    border-radius: 12px;
  }
  .badge.mine {
    background: var(--primary-color);
    color: var(--text-primary-color, #fff);
  }
  .badge.pub {
    border: 2px solid var(--secondary-text-color);
    color: var(--primary-text-color);
  }
  .badge.big {
    width: 84px;
    height: 84px;
  }
  .badge.big b {
    font-size: 34px;
    font-weight: 500;
  }
  .badge.big span {
    font-size: 13px;
    margin-top: 4px;
  }
  .badge.small {
    width: 38px;
    height: 38px;
    border-radius: 8px;
  }
  .badge.small b {
    font-size: 16px;
    font-weight: 500;
  }
  .badge.small i {
    font-style: normal;
    font-size: 10px;
    margin-top: 2px;
  }
`;var st=new Set,Re,ge="",te,zi,re=r=>r?.code==="not_loaded"||r?.code==="unknown_command"?a("card.notSetUp"):Se(r);async function Bi(r){try{Re=new qe(await B.data(r)),ge=""}catch(e){await G(r),ge=re(e)}st.forEach(e=>e(Re,ge))}function ot(r,e){return st.add(e),(Re||ge)&&e(Re,ge),te||(te=B.subscribe(r,()=>{window.clearTimeout(zi),zi=window.setTimeout(()=>Bi(r),200)}),te.catch(()=>te=void 0),Bi(r)),()=>{st.delete(e),!st.size&&te&&(te.then(t=>t()).catch(()=>{}),te=void 0,Re=void 0,ge="")}}function Jt(r,e,t,i=!0){let n=(s,o)=>{s.preventDefault(),S(r,o)};return c`<div class="head">
    ${t?c`<a class="title" href=${it+Gt(t)} @click=${s=>n(s,t)}>${e}</a>`:c`<div class="title">${e}</div>`}
    ${i?c`<a class="open" href=${it} title=${a("card.openVitola")} @click=${s=>n(s,{view:"humidors"})}>Vitola</a>`:h}
  </div>`}var Xt=v`
  .head {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .title {
    flex: 1;
    min-width: 0;
    font-size: 20px;
    line-height: 28px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    color: inherit;
    text-decoration: none;
  }
  a.title:hover {
    text-decoration: underline;
  }
  .open {
    flex: none;
    font-size: 13px;
    color: var(--primary-color);
    text-decoration: none;
    padding: 4px;
  }
`,Qt=v`
    .aging {
      display: inline-block;
      font-size: 11px;
      font-weight: 500;
      line-height: 16px;
      padding: 1px 7px;
      border-radius: 9px;
      white-space: nowrap;
      border: 1px solid currentColor;
    }
    .aging.fresh {
      color: var(--info-color, #039be5);
    }
    .aging.resting {
      color: var(--warning-color, #ffa600);
    }
    .aging.ready {
      color: var(--text-primary-color, #fff);
      background: var(--success-color, #43a047);
      border-color: var(--success-color, #43a047);
    }
    .aging.closing {
      color: var(--text-primary-color, #fff);
      background: var(--warning-color, #ffa600);
      border-color: var(--warning-color, #ffa600);
    }
    .aging.past {
      color: var(--text-primary-color, #fff);
      background: var(--error-color, #db4437);
      border-color: var(--error-color, #db4437);
    }
`,$=class extends E{constructor(){super(...arguments);this._error=""}static{this.properties={hass:{attribute:!1},_config:{state:!0},_index:{state:!0},_error:{state:!0}}}titleRoute(t){}setConfig(t){if(!t)throw new Error(a("card.invalidConfig"));this._config={show_photos:!0,...this.defaults(),...t}}getGridOptions(){return{columns:6,min_columns:4,rows:"auto"}}connectedCallback(){super.connectedCallback(),this.hass&&this.start()}disconnectedCallback(){super.disconnectedCallback(),this._detach?.(),this._detach=void 0}scheduleUpdate(){let t=G(this.hass);return t?t.then(()=>super.scheduleUpdate()):super.scheduleUpdate()}updated(t){t.has("hass")&&this.hass&&!this._detach&&this.start()}start(){this._detach||(this._detach=ot(this.hass,(t,i)=>{this._index=t,this._error=i,t&&this.indexChanged()}))}indexChanged(){}thumb(t){return this._config.show_photos===!1?h:t?c`<vitola-photo class="thumb" .hass=${this.hass} .photoId=${t}></vitola-photo>`:c`<span class="thumb blank"></span>`}badges(t,i,n){let s=Te(this._config);return he(t.settings,{cigar:tt(s)?i:void 0,yours:ue(s)?n:null})}render(){if(!this._config)return h;let t=this._error?c`<div class="muted">${this._error}</div>`:this._index?this.body(this._index):c`<div class="muted">${a("common.loading")}</div>`;return c`<ha-card>
      ${Jt(this,this._config.title||this.defaultTitle(),this._index&&this.titleRoute(this._index),x(this._config.show_link))}
      ${t}
    </ha-card>`}static{this.styles=[Xt,Qt,v`
    :host {
      display: block;
    }
    ha-card {
      padding: 12px 16px;
      height: 100%;
      box-sizing: border-box;
    }
    .head {
      margin-bottom: 4px;
    }
    .muted {
      color: var(--secondary-text-color);
      font-size: 14px;
    }
    .line {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 8px 2px;
      border-bottom: 1px solid var(--divider-color);
    }
    .line:last-child {
      border-bottom: none;
    }
    .tap {
      cursor: pointer;
    }
    .tap:hover {
      background: var(--secondary-background-color);
    }
    .grow {
      flex: 1;
      min-width: 0;
    }
    .name,
    .one {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .name {
      font-weight: 500;
    }
    .thumb {
      width: 40px;
      height: 40px;
      flex: none;
      pointer-events: none;
      border-radius: 6px;
      overflow: hidden;
    }
    .thumb.blank {
      background: var(--secondary-background-color);
    }
    .score {
      font-size: 18px;
      font-weight: 500;
      flex: none;
    }
    button {
      font: inherit;
      font-size: 14px;
      font-weight: 500;
      border-radius: 18px;
      padding: 6px 14px;
      min-height: 36px;
      cursor: pointer;
      border: 1px solid var(--divider-color);
      background: transparent;
      color: var(--primary-color);
      flex: none;
    }
    button.primary {
      background: var(--primary-color);
      color: var(--text-primary-color, #fff);
      border-color: var(--primary-color);
    }
  `]}},P=class extends E{constructor(){super(...arguments);this._error=""}static{this.properties={hass:{attribute:!1},_config:{state:!0},_index:{state:!0},_error:{state:!0}}}setConfig(t){this._config=t}disconnectedCallback(){super.disconnectedCallback(),this._detach?.(),this._detach=void 0}scheduleUpdate(){let t=G(this.hass);return t?t.then(()=>super.scheduleUpdate()):super.scheduleUpdate()}updated(){this.hass&&!this._detach&&(this._detach=ot(this.hass,(t,i)=>{this._index=t,this._error=i}))}change(t){let i={...this._config,...t};for(let[n,s]of Object.entries(t))(s===void 0||s===""||Array.isArray(s)&&!s.length)&&delete i[n];this._config=i,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:i},bubbles:!0,composed:!0}))}humidors(){return this._index?.shownHumidors()??[]}text(t,i,n){return c`<label class="field">
      ${i}
      <input
        .value=${this._config[t]??""}
        placeholder=${n}
        @input=${s=>this.change({[t]:s.target.value||void 0})}
      />
    </label>`}check(t,i,n=!0){let s=this._config[t];return c`<label class="check">
      <input
        type="checkbox"
        .checked=${s??n}
        @change=${o=>this.change({[t]:o.target.checked})}
      />
      ${i}
    </label>`}select(t,i,n,s){let o=this._config[t]??s,l=o==null||n.some(([d])=>d===o)?n:[...n,[o,String(o)]];return c`<label class="field">
      ${i}
      <select @change=${d=>this.change({[t]:l[d.target.selectedIndex][0]})}>
        ${l.map(([d,u])=>c`<option ?selected=${d===o}>${u}</option>`)}
      </select>
    </label>`}shows(...t){return c`<div class="field">
      ${a("card.editorShow")}
      <div class="ticks">${t}</div>
    </div>`}linkCheck(){return this.check("show_link",a("card.showLink"))}scoresField(t="both"){return this.select("scores",a("card.showScores"),jt.map(i=>[i,a(`card.scores_${i}`)]),t)}ticks(t,i,n){let s=this._config[t]??[];return c`<div class="field">
      ${i}
      <div class="ticks">
        ${n.map(([o,l])=>c`<label class="check">
            <input
              type="checkbox"
              .checked=${s.includes(o)}
              @change=${d=>this.change({[t]:d.target.checked?[...s,o]:s.filter(u=>u!==o)})}
            />
            ${l}
          </label>`)}
      </div>
    </div>`}render(){return this._config?this._error?c`<p>${this._error}</p>`:this.fields(this._index):h}static{this.styles=v`
    :host {
      display: block;
    }
    .hint {
      margin: 4px 0 8px;
      font-size: 13px;
      color: var(--secondary-text-color);
    }
    .field {
      display: flex;
      flex-direction: column;
      gap: 4px;
      margin-bottom: 12px;
      font-size: 13px;
      color: var(--secondary-text-color);
    }
    select,
    input:not([type]) {
      font: inherit;
      font-size: 16px;
      color: var(--primary-text-color);
      background: var(--input-fill-color, var(--secondary-background-color));
      border: 1px solid var(--divider-color);
      border-radius: 8px;
      padding: 9px 10px;
    }
    .check {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 8px;
      font-size: 14px;
      color: var(--primary-text-color);
    }
    .check input {
      width: 18px;
      height: 18px;
      margin: 0;
    }
    .ticks {
      display: flex;
      flex-wrap: wrap;
      gap: 0 16px;
      padding-top: 4px;
    }
  `}},Ee=r=>r.charAt(0).toLocaleUpperCase()+r.slice(1);function F(r,e,t,i=!0){let n=window;if(n.customCards=n.customCards||[],!n.customCards.some(s=>s.type===r)){let s=()=>{let o=document.querySelector("home-assistant")?.hass;o&&G(o)};n.customCards.push({type:r,get name(){return s(),a(e)},get description(){return s(),a(t)},preview:i,documentationURL:"https://github.com/viktr68/ha-vitola"})}}var at=(r,e)=>c`<input
  class="find"
  type="search"
  .value=${r}
  placeholder=${a("humidors.search")}
  aria-label=${a("humidors.search")}
  @input=${t=>e(t.target.value)}
/>`,lt=v`
  .find {
    display: block;
    width: 100%;
    box-sizing: border-box;
    margin: 6px 0;
    padding: 8px 10px;
    font: inherit;
    /* 16px: an iPhone zooms the page in on a smaller field. */
    font-size: 16px;
    color: var(--primary-text-color);
    background: var(--input-fill-color, var(--secondary-background-color));
    border: 1px solid var(--divider-color);
    border-radius: 8px;
  }
`;var er=(r,e)=>`${r}|${e}`,Fi=r=>`vitola.folded.${r??"anyone"}`;function tr(r){try{let e=JSON.parse(localStorage.getItem(Fi(r))??"[]");return new Set(Array.isArray(e)?e.filter(t=>typeof t=="string"):[])}catch{return new Set}}function ji(r,e){try{localStorage.setItem(Fi(e),JSON.stringify([...r]))}catch{}}function Vi(r,e){let t=new Set(r);return t.delete(e)||t.add(e),t}var dt=r=>[r.loose,...r.compartments.map(e=>e.lines)].flat().reduce((e,t)=>e+t.count,0);function Gi(r){let e=Math.round(Number(r));return e>=1?Math.min(e,50):1/0}function Ki(r,e,t=()=>!1){let i=e,n=0,s=l=>{let d=l.slice(0,i);return i-=d.length,n+=l.length-d.length,d},o=[];for(let l of r){let d=i>0,u=dt(l);if(d&&u&&t(l.name)){o.push({...l,sticks:u,folded:!0});continue}let g=s(l.loose),m=l.compartments.flatMap(b=>{let f=i>0,y=s(b.lines);return f?[{...b,lines:y}]:[]});d&&o.push({...l,sticks:u,loose:g,compartments:m})}return{shelves:o,more:n}}var qi=r=>r.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();function ct(r){let e=qi(r).split(/\s+/).filter(Boolean);return e.length?t=>{if(!t)return!1;let i=qi([t.brand,t.line,t.vitola_name,t.wrapper,t.country_of_origin,...t.tags??[]].join(" "));return e.every(n=>i.includes(n))}:null}function Yi(r,e){return r.map(t=>({...t,loose:t.loose.filter(e),compartments:t.compartments.map(i=>({...i,lines:i.lines.filter(e)})).filter(i=>i.lines.length)})).filter(t=>t.loose.length||t.compartments.length)}var Zi={history:(r,e,t,i=!0)=>r.callWS({type:"vitola/climate/history",humidor_id:e,period:t,series:i}),purchases:(r,e)=>r.callWS({type:"vitola/climate/purchases",cigar_id:e})};function rr(r,e,t=1){return r==null||isNaN(r)?"\u2014":`${C(r,t)}${e?Ri(e):""}`}var Ji=(r,e)=>Yr(e,R(r));var Xi=10,ir=class extends ${static getConfigElement(){return document.createElement("vitola-last-review-card-editor")}static getStubConfig(){return{show_link:!1}}defaults(){return{count:1}}titleRoute(e){let t=this.reviews(e);return this.count===1&&t.length?{view:"review",id:t[0].id}:{view:"journal"}}defaultTitle(){return this.count>1?a("card.reviewTitleMany"):a("card.reviewTitle")}get count(){return Math.max(1,Math.min(Xi,Math.round(Number(this._config.count))||1))}getCardSize(){return 1+this.count}reviews(e){let t=this.hass.user?.id;return e.reviewsOf().filter(i=>i.cigar_id).filter(i=>!this._config.only_mine||(i.smoked_by??i.created_by)===t).slice(0,this.count)}body(e){let t=this.reviews(e);return t.length?t.map(i=>this.row(e,i)):c`<div class="muted">${this._config.only_mine?a("card.reviewNoneMine"):a("card.reviewNone")}</div>`}row(e,t){let i=e.cigars.get(t.cigar_id??""),n=()=>S(this,{view:"review",id:t.id}),s=le(this.hass,V(t.started_at,R(this.hass))),o=t.place_id?e.places.get(t.place_id)?.name:void 0,l=x(this._config.show_summary)?t.summary.trim().split(`
`)[0]:"",d=[x(this._config.show_date)?s:"",x(this._config.show_place)?o:""].filter(Boolean);return c`<div
      class="line tap"
      role="button"
      tabindex="0"
      @click=${n}
      @keydown=${u=>u.key==="Enter"&&n()}
    >
      ${this.thumb(t.photo_ids[0]??L(i))}
      <div class="grow">
        <div class="name">${I(i)}</div>
        ${d.length?c`<div class="muted one">${d.join(" \xB7 ")}</div>`:h}
        ${l?c`<div class="one">${l}</div>`:h}
      </div>
      ${x(this._config.show_score)?he(e.settings,{yours:t.score}):h}
    </div>`}static{this.styles=[$.styles,W]}};k("vitola-last-review-card",ir);var nr=class extends P{fields(){return c`
      ${this.text("title",a("card.editorTitle"),a("card.reviewTitle"))}
      ${this.select("count",a("card.reviewCount"),[1,2,3,5,Xi].map(e=>[e,a("card.reviewLastN",{count:e})]),1)}
      ${this.check("only_mine",a("card.reviewOnlyMine"),!1)}
      ${this.shows(this.check("show_photos",a("card.showPhotos")),this.check("show_score",a("card.showScore")),this.check("show_date",a("card.showDate")),this.check("show_place",a("card.showPlace")),this.check("show_summary",a("card.showSummary")),this.linkCheck())}
    `}};k("vitola-last-review-card-editor",nr);function Ps(r,e){let t=r.pack_size||Math.max(r.quantity,e),i=Math.max(1,Math.ceil(e/t));return{boxes:i,size:i*t}}function me(r,e){if(!r.boxed||!e)return"";let{boxes:t,size:i}=Ps(e,r.quantity);return a(t>1?"humidors.boxes":"humidors.box",{boxes:t,count:r.quantity,size:i})}var Qi={lookUp:(r,e)=>r.callWS({type:"vitola/drinks/look_up",name:e}),answer:(r,e,t)=>r.callWS({type:"vitola/drinks/answer",name:e,kind:t}),update:(r,e,t)=>r.callWS({type:"vitola/drinks/update",drink_id:e,values:t}),merge:(r,e,t)=>r.callWS({type:"vitola/drinks/merge",source_id:e,target_id:t}),remove:(r,e)=>r.callWS({type:"vitola/drinks/remove",drink_id:e}),suggest:(r,e)=>r.callWS({type:"vitola/pairing/suggest",cigar_id:e})};var en=r=>K({key:`drink.${r}`});function tn(r){let[e,...t]=r;if(!e)return[];let i=e.alcohol&&t.find(n=>!n.alcohol)||t[0];return i?[e.kind,i.kind]:[e.kind]}var As=5,Rs=()=>[["mild",H("strength","mild")],["mild_medium",a("card.strengthMildMedium")],["medium",H("strength","medium")],["medium_full",a("card.strengthMediumFull")],["full",H("strength","full")]];function Es(r){let e=2166136261;for(let t=0;t<r.length;t++)e=Math.imul(e^r.charCodeAt(t),16777619);return e>>>0}var sr=class extends ${constructor(){super(...arguments);this._pairing={cigar:"",kinds:[]};this._askError="";this._step=0;this._ask=0}static{this.properties={_result:{state:!0},_askError:{state:!0},_step:{state:!0},_pairing:{state:!0}}}static getConfigElement(){return document.createElement("vitola-pick-card-editor")}static getStubConfig(){return{show_link:!1,show_box:!0}}defaults(){return{}}titleRoute(){return{view:"pick"}}defaultTitle(){return a("card.pickTitle")}getCardSize(){return 4}setConfig(t){super.setConfig(t),this._step=this.savedStep(),this._index&&this.ask()}indexChanged(){this.ask()}filters(){let t=this._config;return{minutes:t.minutes??null,strength:t.strength??[],humidors:(t.humidors??[]).filter(i=>this._index?.humidors.has(i)),ready_only:!!t.ready_only,preference:t.preference??null,include_last:!!t.include_last}}get shown(){let t=this._result?.suggestions??[];if(!t.length)return;let i=Es(`${oe()}|${this.key}`)%Math.min(As,t.length);return t[(i+this._step)%t.length]}updated(t){super.updated(t);let i=this._config?.show_pairing===!0?this.shown?.cigar_id:void 0;i&&(i!==this._pairing.cigar||t.has("_result"))&&this.askPairing(i)}async askPairing(t){t!==this._pairing.cigar&&(this._pairing={cigar:t,kinds:[]});try{let i=await Qi.suggest(this.hass,t),n=tn(i.suggestions);this._pairing.cigar===t&&n.join()!==this._pairing.kinds.join()&&(this._pairing={cigar:t,kinds:n})}catch{}}pairingLine(t){let[i,n]=this._pairing.cigar===t?this._pairing.kinds.map(en):[];return!i||this._config.show_pairing!==!0?h:c`<div class="why">${n?a("card.pairingTwo",{a:i,b:n}):a("card.pairingOne",{a:i})}</div>`}async ask(){let t=++this._ask;try{let i=await this.hass.callWS({type:"vitola/suggest",...this.filters(),limit:50});if(t!==this._ask)return;this._result=i,this._askError=""}catch(i){t===this._ask&&(this._askError=re(i))}}get key(){let{type:t,title:i,show_photos:n,show_link:s,show_where:o,show_box:l,show_why:d,show_another:u,show_pairing:g,scores:m,...b}=this._config;return`vitola-pick-card:${JSON.stringify(b)}`}savedStep(){try{let t=JSON.parse(localStorage.getItem(this.key)||"null");return t?.day===oe()&&Number(t.step)||0}catch{return 0}}another(){this._step+=1;try{localStorage.setItem(this.key,JSON.stringify({day:oe(),step:this._step}))}catch{}}body(t){if(this._askError)return c`<div class="muted">${this._askError}</div>`;let i=this._result;if(!i)return c`<div class="muted">${a("card.pickLooking")}</div>`;let n=i.suggestions;if(!n.length)return c`<div class="muted">${i.in_stock?Ce(i.message)||a("card.pickNothingFits"):a("card.pickNothingInStock")}</div>`;let s=this.shown,o=t.cigars.get(s.cigar_id),l=[s.humidor,s.shelf,s.compartment].filter(Boolean).join(" \xB7 "),d=this._config.show_box===!0?t.holdings.get(s.holding_id):void 0,u=d?me(d,t.purchases.get(d.purchase_id)):"",g=()=>S(this,{view:"cigar",id:s.cigar_id}),m=this.badges(t,o,s.average_score),b=ue(Te(this._config))?Ut(s.reason):Ce(s.reason),f=n.length>1&&x(this._config.show_another);return c`<div
        class="line tap pick"
        role="button"
        tabindex="0"
        @click=${g}
        @keydown=${y=>y.key==="Enter"&&g()}
      >
        ${this.thumb(s.photo_id)}
        <div class="grow">
          <div class="name">${o?I(o):s.cigar}</div>
          ${x(this._config.show_where)?c`<div class="muted one">${l}</div>`:h}
          ${u?c`<div class="muted one">${u}</div>`:h}
          ${m===h?h:c`<div class="scores">${m}</div>`}
        </div>
      </div>
      ${x(this._config.show_why)?c`<div class="why">${b}</div>`:h}
      ${this.pairingLine(s.cigar_id)}
      <div class="buttons">
        ${f?c`<button @click=${()=>this.another()}>${a("card.pickAnother")}</button>`:h}
        <button class="primary" @click=${()=>S(this,{view:"review-form",holdingId:s.holding_id})}>
          ${a("card.pickSmoke")}
        </button>
      </div>`}static{this.styles=[$.styles,W,v`
      .scores {
        margin-top: 6px;
      }
      .pick {
        border-bottom: none;
        align-items: flex-start;
      }
      .pick .thumb {
        width: 56px;
        height: 56px;
      }
      .pick .name {
        font-size: 16px;
        white-space: normal;
      }
      .why {
        margin: 2px 2px 2px;
      }
      .buttons {
        margin-top: 8px;
        display: flex;
        justify-content: flex-end;
        gap: 8px;
      }
    `]}};k("vitola-pick-card",sr);var or=class extends P{fields(){let e=this.humidors();return c`
      ${this.text("title",a("card.editorTitle"),a("card.pickTitle"))}
      ${e.length>1?this.ticks("humidors",a("card.editorHumidors"),e.map(t=>[t.id,t.name])):h}
      ${this.select("minutes",a("card.pickMinutes"),[[void 0,a("card.pickAnyLength")],[45,a("card.pickUnder45")],[75,a("card.pickAboutHour")]])}
      ${this.ticks("strength",a("card.pickStrength"),Rs())}
      ${this.select("preference",a("card.pickMood"),[[void 0,a("card.pickAnything")],["liked",a("card.pickLiked")],["new",a("card.pickNew")]])}
      ${this.check("ready_only",a("card.pickReadyOnly"),!1)}
      ${this.check("include_last",a("card.pickIncludeLast"),!1)}
      ${this.scoresField()}
      ${this.shows(this.check("show_photos",a("card.showPhoto")),this.check("show_where",a("card.showWhere")),this.check("show_box",a("card.showBox"),!1),this.check("show_why",a("card.showWhy")),this.check("show_pairing",a("card.showPairing"),!1),this.check("show_another",a("card.showButton",{name:a("card.pickAnother")})),this.linkCheck())}
    `}};k("vitola-pick-card-editor",or);var rn=["past","closing","ready",null,"resting","fresh"],nn=(r,e)=>rn.indexOf(r.state)-rn.indexOf(e.state)||r.since.localeCompare(e.since)||Number(r.boxed)-Number(e.boxed)||r.where.localeCompare(e.where);var Ms=864e5,Is=20,ar=class extends ${constructor(){super(...arguments);this._q=""}static{this.properties={_q:{state:!0}}}static getConfigElement(){return document.createElement("vitola-smoke-card-editor")}static getStubConfig(){return{show_link:!1,scores:"none",show_box:!0}}defaults(){return{rows:5,sort:"recent"}}titleRoute(){return{view:"humidors"}}defaultTitle(){return a("card.smokeTitle")}get rowCount(){return Math.max(1,Math.min(20,Math.round(Number(this._config.rows))||5))}getCardSize(){return 1+this.rowCount}rows(t){let i=this._config.humidor,n=new Date(Date.now()-90*Ms).toISOString(),s=u=>{let g=t.purchases.get(u.purchase_id);return{state:g?Qe(g):null,since:g?ce(g):"",boxed:!!u.boxed,where:[t.humidors.get(u.humidor_id)?.name,u.shelf,u.compartment,u.id].join("\0")}},o=new Map;for(let u of t.data.holdings){if(u.quantity<=0||(i?u.humidor_id!==i:t.humidors.get(u.humidor_id)?.archived))continue;let g=t.cigarOf(u);if(!g)continue;let m=o.get(g.id);m?(m.count+=u.quantity,nn(s(u),s(m.holding))<0&&(m.holding=u)):o.set(g.id,{cigarId:g.id,name:I(g),count:u.quantity,holding:u,recent:0,last:""})}for(let u of t.data.reviews){let g=o.get(u.cigar_id??"");g&&(u.started_at>=n&&(g.recent+=1),u.started_at>g.last&&(g.last=u.started_at))}let l=(u,g)=>u.name.localeCompare(g.name)||u.cigarId.localeCompare(g.cigarId),d=this._config.sort==="name"?l:this._config.sort==="rating"?(u,g)=>Je(t.cigars.get(u.cigarId),t.cigars.get(g.cigarId))||l(u,g):(u,g)=>g.recent-u.recent||g.last.localeCompare(u.last)||l(u,g);return[...o.values()].sort(d)}body(t){if(this._config.humidor&&!t.humidors.has(this._config.humidor))return c`<div class="muted">${a("card.humidorGone")}</div>`;let i=this.rows(t);if(!i.length)return c`<div class="muted">${a("card.smokeNothing")}</div>`;if(this._config.show_search!==!0)return this.renderRows(t,i.slice(0,this.rowCount));let n=ct(this._q),s=n?i.filter(l=>n(t.cigars.get(l.cigarId))):i,o=s.slice(0,n?Is:this.rowCount);return c`${at(this._q,l=>this._q=l)}
      ${o.length?this.renderRows(t,o):c`<div class="muted">${a("humidors.noMatch")}</div>`}
      ${n&&s.length>o.length?c`<div class="muted">${a("card.statsMore",{count:s.length-o.length})}</div>`:h}`}renderRows(t,i){let n=!this._config.humidor&&t.data.humidors.filter(s=>!s.archived).length>1;return i.map(s=>{let o=()=>S(this,{view:"cigar",id:s.cigarId}),l=s.holding,d=x(this._config.show_where)?[n?t.humidors.get(l.humidor_id)?.name:"",l.shelf,l.compartment].filter(Boolean).join(" \xB7 "):"",u=[x(this._config.show_count)?a("common.sticks",{count:s.count}):"",d].filter(Boolean),g=this._config.show_box===!0?me(l,t.purchases.get(l.purchase_id)):"";return c`<div class="line">
        ${this.thumb(L(t.cigars.get(s.cigarId)))}
        <div
          class="grow tap"
          role="button"
          tabindex="0"
          @click=${o}
          @keydown=${m=>m.key==="Enter"&&o()}
        >
          <div class="name">${s.name}</div>
          ${u.length?c`<div class="muted one">${u.join(" \xB7 ")}</div>`:h}
          ${g?c`<div class="muted one">${g}</div>`:h}
        </div>
        ${this.badges(t,t.cigars.get(s.cigarId),t.averageScore(t.reviewsOf(s.cigarId)))}
        <button @click=${()=>S(this,{view:"review-form",holdingId:l.id})}>${a("card.smokeButton")}</button>
      </div>`})}static{this.styles=[$.styles,W,lt,v`
      .tap {
        border-radius: 6px;
        padding: 2px;
      }
    `]}};k("vitola-smoke-card",ar);var lr=class extends P{fields(){let e=this.humidors();return c`
      ${this.text("title",a("card.editorTitle"),a("card.smokeTitle"))}
      ${this.select("humidor",a("card.editorHumidor"),[[void 0,a("card.editorAllHumidors")],...e.map(t=>[t.id,t.name])])}
      ${this.select("rows",a("card.smokeRows"),[3,5,8,10].map(t=>[t,String(t)]),5)}
      ${this.select("sort",a("card.smokeOrder"),[["recent",a("card.smokeOrderRecent")],["name",a("card.smokeOrderName")],["rating",a("card.orderRating")]],"recent")}
      ${this.scoresField()}
      ${this.shows(this.check("show_photos",a("card.showPhotos")),this.check("show_count",a("card.showCount")),this.check("show_where",a("card.showWhere")),this.check("show_box",a("card.showBox"),!1),this.check("show_search",a("humidors.search"),!1),this.linkCheck())}
    `}};k("vitola-smoke-card-editor",lr);var sn=r=>r.data.wishlist??[];var on={high:0,normal:1,low:2},dr=class extends ${static getConfigElement(){return document.createElement("vitola-wishlist-card-editor")}static getStubConfig(){return{show_link:!1}}defaults(){return{rows:5,sort:"priority"}}defaultTitle(){return a("card.wishlistTitle")}titleRoute(){return{view:"wishlist"}}get rowCount(){return Math.max(1,Math.min(20,Math.round(Number(this._config.rows))||5))}getCardSize(){return 1+this.rowCount}entries(e){let t=(s,o)=>o.created_at.localeCompare(s.created_at),i=(s,o)=>on[s.priority]-on[o.priority]||t(s,o),n=this._config.sort==="newest"?t:this._config.sort==="rating"?(s,o)=>Je(e.cigars.get(s.cigar_id),e.cigars.get(o.cigar_id))||i(s,o):i;return sn(e).filter(s=>!s.bought_on&&e.cigars.has(s.cigar_id)).sort(n).slice(0,this.rowCount)}body(e){let t=this.entries(e);return t.length?t.map(i=>{let n=e.cigars.get(i.cigar_id),s=e.stock(n.id),o=()=>S(this,{view:"cigar",id:n.id}),l=i.priority==="high"?a("card.wishlistHigh"):i.priority==="low"?a("card.wishlistLow"):"",d=[x(this._config.show_priority)?l:"",x(this._config.show_stock)?s?a("card.wishlistInStock",{count:s}):a("card.wishlistNoneInStock"):""].filter(Boolean),u=this.badges(e,n,e.averageScore(e.reviewsOf(n.id)));return c`<div class="line">
        ${this.thumb(L(n))}
        <div
          class="grow tap"
          role="button"
          tabindex="0"
          @click=${o}
          @keydown=${g=>g.key==="Enter"&&o()}
        >
          <div class="name">${I(n)}</div>
          ${d.length?c`<div class="muted one">${d.join(" \xB7 ")}</div>`:h}
          ${u===h?h:c`<div class="meta">${u}</div>`}
        </div>
        ${e.readOnly||!x(this._config.show_buy)?h:c`<button @click=${()=>S(this,{view:"purchase",wishlistId:i.id})}>${a("card.wishlistBuy")}</button>`}
      </div>`}):c`<div class="muted">${a("card.wishlistNothing")}</div>`}static{this.styles=[$.styles,W,v`
      .tap {
        border-radius: 6px;
        padding: 2px;
      }
      .meta {
        margin-top: 4px;
      }
    `]}};k("vitola-wishlist-card",dr);var cr=class extends P{fields(){return c`
      ${this.text("title",a("card.editorTitle"),a("card.wishlistTitle"))}
      ${this.select("rows",a("card.smokeRows"),[3,5,8,10].map(e=>[e,String(e)]),5)}
      ${this.select("sort",a("card.smokeOrder"),[["priority",a("card.wishlistOrderPriority")],["rating",a("card.orderRating")],["newest",a("card.wishlistOrderNewest")]],"priority")}
      ${this.scoresField()}
      ${this.shows(this.check("show_photos",a("card.showPhotos")),this.check("show_priority",a("card.showPriority")),this.check("show_stock",a("card.showStock")),this.check("show_buy",a("card.showButton",{name:a("card.wishlistBuy")})),this.linkCheck())}
    `}};k("vitola-wishlist-card-editor",cr);function an(r,e){let t=a("pace.sticksLeft",{count:e.sticks});return e.kind==="past"?`${a("pace.windowEnded",{date:le(r,e.smoke_by)})} \xB7 ${t}`:e.kind==="closing"?`${a("pace.smokeBy",{date:le(r,e.smoke_by)})} \xB7 ${t}`:`${a("pace.restedBeyond",{rested:et(e.rested_days),usual:et(e.usual_days??0)})} \xB7 ${t}`}function ln(r,e){let t=a("pace.sticksLeft",{count:r.sticks}),i=r.days_left!=null?a("pace.atPace",{span:et(Math.max(1,r.days_left))}):a("pace.lowMark");return`${t}, ${i} \xB7 ${a("pace.youScore",{score:Xe(r.average_score,e)})}`}var dn=["12m","year","all"],ur=class extends ${constructor(){super(...arguments);this._statsError="";this._request=0}static{this.properties={...$.properties,_stats:{state:!0},_statsError:{state:!0}}}static getConfigElement(){return document.createElement("vitola-stats-card-editor")}static getStubConfig(){return{show_link:!1,show_value:!1}}defaults(){return{period:"12m",show_smoke_first:!0,show_running_out:!0,lines:3}}defaultTitle(){return a("card.statsTitle")}titleRoute(){return{view:"stats"}}get period(){return dn.includes(this._config.period)?this._config.period:"12m"}get lineCount(){return Math.max(1,Math.min(5,Math.round(Number(this._config.lines))||3))}getCardSize(){let t=(this._config.show_smoke_first!==!1?1:0)+(this._config.show_running_out!==!1?1:0);return 1+(Ae(this._config).length?2:0)+t*(1+this.lineCount)}indexChanged(){this.ask()}updated(t){super.updated(t),t.has("_config")&&this._index&&this._asked!==this.period&&this.ask()}async ask(){let t=++this._request,i=this.period;this._asked=i;try{let n=await B.stats(this.hass,i);if(t!==this._request)return;this._stats=n,this._statsError=""}catch(n){if(t!==this._request)return;this._statsError=re(n)}}body(t){if(this._statsError)return c`<div class="muted">${this._statsError}</div>`;let i=this._stats;if(!i)return c`<div class="muted">${a("common.loading")}</div>`;let n=this._config;return c`
      ${this.tiles(i)}
      ${n.show_smoke_first!==!1?this.list(a("card.statsSmokeFirst"),i.attention.smoke_first.items.map(s=>[s.cigar_id,an(this.hass,s)]),i.attention.smoke_first.total,a("card.statsSmokeFirstNone"),t):h}
      ${n.show_running_out!==!1?this.list(a("card.statsRunningOut"),i.attention.running_out.items.map(s=>[s.cigar_id,ln(s,i.score_scale)]),i.attention.running_out.total,a("card.statsRunningOutNone"),t):h}
    `}tiles(t){let i=t.collection.value[0],n=t.smoking.average_score,s={sticks:[C(t.collection.sticks),a("card.statsSticks")],cigars:[C(t.collection.cigars),a("card.statsCigars")],smokes:[C(t.smoking.smokes),a(`card.statsSmokes_${this.period}`)],average:[n==null?"\u2013":Xe(n,t.score_scale),a("card.statsAverage")],value:i?[this.whole(i.amount,i.currency),a("card.statsValue")]:void 0},o=Ae(this._config).map(d=>s[d]).filter(d=>!!d);if(!o.length)return h;let l=()=>S(this,{view:"stats"});return c`<div
      class="tiles tap"
      role="button"
      tabindex="0"
      @click=${l}
      @keydown=${d=>d.key==="Enter"&&l()}
    >
      ${o.map(([d,u])=>c`<div class="tile"><span class="value">${d}</span><span class="muted">${u}</span></div>`)}
    </div>`}whole(t,i){try{return Ne(t,i,0,R(this.hass))}catch{return Ai(this.hass,Math.round(t),i)}}list(t,i,n,s,o){let l=i.slice(0,this.lineCount);return c`<div class="sub">${t}</div>
      ${l.length?l.map(([d,u])=>{let g=()=>S(this,{view:"cigar",id:d});return c`<div
              class="line tap"
              role="button"
              tabindex="0"
              @click=${g}
              @keydown=${m=>m.key==="Enter"&&g()}
            >
              <div class="grow">
                <div class="name">${I(o.cigars.get(d))}</div>
                <div class="muted one">${u}</div>
              </div>
            </div>`}):c`<div class="muted">${s}</div>`}
      ${n>l.length?c`<div class="muted more">${a("card.statsMore",{count:n-l.length})}</div>`:h}`}static{this.styles=[$.styles,v`
      .tiles {
        display: flex;
        flex-wrap: wrap;
        gap: 8px 20px;
        margin: 6px 0 4px;
        border-radius: 6px;
      }
      .tile {
        display: flex;
        flex-direction: column;
      }
      .value {
        font-size: 24px;
      }
      .sub {
        margin: 12px 0 0;
        font-size: 12px;
        font-weight: 500;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        color: var(--secondary-text-color);
      }
      .more {
        padding: 4px 2px 0;
        font-size: 13px;
      }
    `]}};k("vitola-stats-card",ur);var Hs={sticks:"card.statsSticks",cigars:"card.statsCigars",smokes:"card.statsSmokes_all",average:"card.statsAverage",value:"card.statsValue"},hr=class extends P{change(e){if(Pe.some(t=>`show_${t}`in e)){let t=Ae(this._config);e={...Object.fromEntries(Pe.map(n=>[`show_${n}`,t.includes(n)])),...e,show_tiles:void 0}}super.change(e)}fields(){let e=Ae(this._config);return c`
      ${this.text("title",a("card.editorTitle"),a("card.statsTitle"))}
      ${this.select("period",a("card.statsPeriod"),dn.map(t=>[t,a(`card.statsPeriod_${t}`)]),"12m")}
      ${this.shows(Pe.map(t=>this.check(`show_${t}`,Ee(a(Hs[t])),e.includes(t))),this.check("show_smoke_first",a("card.statsSmokeFirst")),this.check("show_running_out",a("card.statsRunningOut")),this.linkCheck())}
      ${this.select("lines",a("card.statsLines"),[1,2,3,4,5].map(t=>[t,String(t)]),3)}
    `}};k("vitola-stats-card-editor",hr);var Os=r=>r.thirds_at.final?"final":r.thirds_at.second?"second":"first";function Ns(r){let e=Math.max(0,Math.floor(r/6e4));return e<60?a("card.nowMinutes",{minutes:e}):a("card.nowHours",{hours:Math.floor(e/60),minutes:e%60})}function Ls(r,e){return e?Object.values(r.states).find(i=>i.entity_id.startsWith("person.")&&i.attributes.user_id===e)?.attributes.friendly_name??"":""}var gr=class extends ${static getConfigElement(){return document.createElement("vitola-now-smoking-card-editor")}static getStubConfig(){return{show_link:!1}}defaults(){return{only_mine:!1}}defaultTitle(){return a("card.nowTitle")}getCardSize(){return 2}connectedCallback(){super.connectedCallback(),this._tick=window.setInterval(()=>this.requestUpdate(),3e4)}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this._tick)}sessions(e){return[...this._config.only_mine?e.sessionsFor(this.hass.user?.id):e.data.sessions??[]].sort((i,n)=>i.started_at.localeCompare(n.started_at))}titleRoute(e){let t=this.sessions(e);return t.length===1?{view:"smoke",id:t[0].id}:{view:"journal"}}body(e){let t=this.sessions(e);if(!t.length)return c`<div class="muted">${a("card.nowNothing")}</div>`;let i=new Set(t.map(s=>s.smoked_by??"")).size>1,n=Date.now();return t.map(s=>{let o=()=>S(this,{view:"smoke",id:s.id}),l=[i?Ls(this.hass,s.smoked_by):"",x(this._config.show_lit)?a("card.nowLit",{time:Ji(this.hass,s.started_at)}):"",x(this._config.show_third)?a("card.nowThird",{third:H("third",Os(s))}):""].filter(Boolean);return c`<div
        class="line tap"
        role="button"
        tabindex="0"
        @click=${o}
        @keydown=${d=>d.key==="Enter"&&o()}
      >
        ${this.thumb(L(e.cigars.get(s.cigar_id)))}
        <div class="grow">
          <div class="name">${I(e.cigars.get(s.cigar_id))}</div>
          ${l.length?c`<div class="muted one">${l.join(" \xB7 ")}</div>`:h}
        </div>
        <span class="score">${Ns(n-new Date(s.started_at).getTime())}</span>
      </div>`})}static{this.styles=[$.styles,v`
      .tap {
        border-radius: 6px;
      }
      .score {
        font-size: 16px;
      }
    `]}};k("vitola-now-smoking-card",gr);var mr=class extends P{fields(){return c`
      ${this.text("title",a("card.editorTitle"),a("card.nowTitle"))}
      ${this.check("only_mine",a("card.nowOnlyMine"),!1)}
      ${this.shows(this.check("show_photos",a("card.showPhoto")),this.check("show_lit",a("card.showLit")),this.check("show_third",a("card.showThird")),this.linkCheck())}
      <p class="hint">${a("card.nowVisibilityHint")}</p>
    `}};k("vitola-now-smoking-card-editor",mr);var ut={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},ht=r=>(...e)=>({_$litDirective$:r,values:e}),pe=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,i){this._$Ct=e,this._$AM=t,this._$Ci=i}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}};var{I:Ds}=xi,cn=r=>r;var un=()=>document.createComment(""),fe=(r,e,t)=>{let i=r._$AA.parentNode,n=e===void 0?r._$AB:e._$AA;if(t===void 0){let s=i.insertBefore(un(),n),o=i.insertBefore(un(),n);t=new Ds(s,o,r,r.options)}else{let s=t._$AB.nextSibling,o=t._$AM,l=o!==r;if(l){let d;t._$AQ?.(r),t._$AM=r,t._$AP!==void 0&&(d=r._$AU)!==o._$AU&&t._$AP(d)}if(s!==n||l){let d=t._$AA;for(;d!==s;){let u=cn(d).nextSibling;cn(i).insertBefore(d,n),d=u}}}return t},q=(r,e,t=r)=>(r._$AI(e,t),r),Ws={},hn=(r,e=Ws)=>r._$AH=e,gn=r=>r._$AH,gt=r=>{r._$AR(),r._$AA.remove()};var mn=(r,e,t)=>{let i=new Map;for(let n=e;n<=t;n++)i.set(r[n],n);return i},pn=ht(class extends pe{constructor(r){if(super(r),r.type!==ut.CHILD)throw Error("repeat() can only be used in text expressions")}dt(r,e,t){let i;t===void 0?t=e:e!==void 0&&(i=e);let n=[],s=[],o=0;for(let l of r)n[o]=i?i(l,o):o,s[o]=t(l,o),o++;return{values:s,keys:n}}render(r,e,t){return this.dt(r,e,t).values}update(r,[e,t,i]){let n=gn(r),{values:s,keys:o}=this.dt(e,t,i);if(!Array.isArray(n))return this.ut=o,s;let l=this.ut??=[],d=[],u,g,m=0,b=n.length-1,f=0,y=s.length-1;for(;m<=b&&f<=y;)if(n[m]===null)m++;else if(n[b]===null)b--;else if(l[m]===o[f])d[f]=q(n[m],s[f]),m++,f++;else if(l[b]===o[y])d[y]=q(n[b],s[y]),b--,y--;else if(l[m]===o[y])d[y]=q(n[m],s[y]),fe(r,d[y+1],n[m]),m++,y--;else if(l[b]===o[f])d[f]=q(n[b],s[f]),fe(r,n[m],n[b]),b--,f++;else if(u===void 0&&(u=mn(o,f,y),g=mn(l,m,b)),u.has(l[m]))if(u.has(l[b])){let M=g.get(o[f]),ie=M!==void 0?n[M]:null;if(ie===null){let _e=fe(r,n[m]);q(_e,s[f]),d[f]=_e}else d[f]=q(ie,s[f]),fe(r,n[m],ie),n[M]=null;f++}else gt(n[b]),b--;else gt(n[m]),m++;for(;f<=y;){let M=fe(r,d[y+1]);q(M,s[f]),d[f++]=M}for(;m<=b;){let M=n[m++];M!==null&&gt(M)}return this.ut=o,hn(r,d),O}});var fn="vitola",Me=r=>`${fn}/guest_page/${r}`,_n={status:r=>r.callWS({type:Me("status")}),start:(r,e,t,i)=>r.callWS({type:Me("start"),options:e,hours:t,remote:i}),end:r=>r.callWS({type:Me("end")}),letIn:(r,e)=>r.callWS({type:Me("let_in"),short:e}),view:(r,e,t)=>r.callWS({type:Me("view"),options:e,language:t}),async links(r){let e=await r.fetchWithAuth(`/api/${fn}/guest_link`);if(e.status===404)return null;if(!e.ok)throw new Error(e.statusText||String(e.status));let t=await e.json(),i=(r.auth?.data?.hassUrl||window.location.origin).replace(/\/+$/,""),n=s=>s.startsWith("/")?i+s:s;return{link:n(t.link),large:n(t.large),tv:n(t.tv)}}};var Ie=class extends pe{constructor(e){if(super(e),this.it=h,e.type!==ut.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(e){if(e===h||e==null)return this._t=void 0,this.it=e;if(e===O)return e;if(typeof e!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(e===this.it)return this._t;this.it=e;let t=[e];return t.raw=t,this._t={_$litType$:this.constructor.resultType,strings:t,values:[]}}};Ie.directiveName="unsafeHTML",Ie.resultType=1;var yn=ht(Ie);var pr={neutral:3,groups:["light","light","medium","medium","medium","dark","dark"],words:[{shade:6,words:["double maduro","oscuro"]},{shade:0,words:["candela","double claro","claro claro","jade"]},{shade:4,words:["colorado maduro"]},{shade:2,words:["colorado claro"]},{shade:5,words:["broadleaf","san andres","maduro"]},{shade:3,words:["colorado"]},{shade:1,words:["claro","connecticut","shade"]},{shade:2,words:["natural","cameroon"]},{shade:3,words:["habano","corojo","criollo","sumatra","rosado"]}]};var kn=203.2,bn=1.5,zs=6.5,Bs=610,Fs=150,xn=r=>r*25.4/64;function $n(r){let e=r?.length_mm,t=r?.ring_gauge;return typeof e=="number"&&typeof t=="number"&&Number.isFinite(e)&&Number.isFinite(t)&&e>0&&t>0&&e<=Bs&&t<=Fs}function Sn(r){return Math.max(kn,...r.filter($n).map(e=>e.length_mm))}function js(r){switch(r){case"belicoso":case"torpedo":case"pyramid":case"figurado":case"perfecto":case"salomon":case"culebra":case"cheroot":return r;default:return"parejo"}}var Y=(r,e,t)=>Math.min(t,Math.max(e,r)),fr=r=>1-Math.cos(Y(r,0,1)*Math.PI/2),_r=(r,e,t)=>e*Math.pow(Math.max(0,1-Math.pow(Y(r,0,1),t)),1/t);function Vs(r){let e=r.length_mm,t=xn(r.ring_gauge)/2,i=js(r.shape),n=r.box_pressed?4.5:2,s=(o,l,d=fr)=>{let u=Math.min(l,o/2);return{start:e-o,at:(g,m)=>g<=e-o?m:g>=e-u?_r((g-(e-u))/u,u,2):m-(m-u)*d((g-(e-o))/(o-u))}};switch(i){case"belicoso":case"torpedo":case"figurado":{let[o,l]={belicoso:[Math.min(1.9*t,.25*e),.34],torpedo:[Math.min(3.4*t,.3*e),.14],figurado:[Math.min(2.6*t,.28*e),.26]}[i],d=s(o,l*t);return{kind:i,length:e,radius:t,headStart:d.start,footEnd:0,openFoot:!0,openHead:!1,radiusAt:u=>d.at(u,t)}}case"pyramid":{let o=s(.62*e,.2*t,l=>.8*l+.2*fr(l));return{kind:i,length:e,radius:t,headStart:o.start,footEnd:0,openFoot:!0,openHead:!1,radiusAt:l=>o.at(l,t)}}case"perfecto":case"salomon":{let o=i==="perfecto",l=(o?.17:.13)*e,d=(o?.3:.14)*t,u=s((o?.2:.25)*e,(o?.15:.1)*t),g=o?.5:.38,m=f=>{let y=Y((f-l)/(u.start-l),0,1),M=y<g?y/g:(1-y)/(1-g);return t*(.9+.1*Math.sin(M*Math.PI/2))},b=f=>{let y=m(l);return!o&&f<d?_r((d-f)/d,d,2):d+(y-d)*(1-fr((l-f)/l))};return{kind:i,length:e,radius:t,headStart:u.start,footEnd:l,openFoot:o,openHead:!1,radiusAt:f=>f<l?b(f):u.at(f,m(f))}}case"cheroot":return{kind:i,length:e,radius:t,headStart:e,footEnd:0,openFoot:!0,openHead:!0,radiusAt:o=>t*(1-.15*Y(o/e,0,1))};default:{let o=Math.min(.62*t,e/4);return{kind:i,length:e,radius:t,headStart:e-o,footEnd:0,openFoot:!0,openHead:!1,radiusAt:l=>l<=e-o?t:_r((l-(e-o))/o,t,n)}}}}function mt(r,e,t=140){let i=[];for(let n=0;n<=t;n++)i.push(r+(e-r)*(1-Math.cos(Math.PI*n/t))/2);return i}var _=r=>(Math.round(r*100)/100).toString();function He(r,e=0,t=r.length,i=1){let n=mt(e,t,t-e<r.length/3?40:140),s=n.map(l=>`${_(l)},${_(-r.radiusAt(l)*i)}`),o=n.reverse().map(l=>`${_(l)},${_(r.radiusAt(l)*i)}`);return`M${s.join("L")}L${o.join("L")}Z`}function wn(r,e,t,i,n){let s=mt(e,t,100),o=s.map(d=>`${_(d)},${_(r.radiusAt(d)*i)}`),l=s.reverse().map(d=>`${_(d)},${_(r.radiusAt(d)*n)}`);return`M${o.join("L")}L${l.join("L")}Z`}function Gs(r,e,t,i){return"M"+mt(e,t,80).map(n=>`${_(n)},${_(r.radiusAt(n)*i)}`).join("L")}function Ks(r){let e=2*r.radius,t=Y(.45*e,6,13),i=r.kind==="parejo"||r.kind==="culebra"||r.kind==="cheroot"?r.length-Math.max(r.length-r.headStart+.9*r.radius,14):r.kind==="pyramid"?.72*r.length:r.headStart-3,n=i-t;return n<Math.max(r.footEnd,.3*r.length)?null:[n,i]}var qs=["#7d8c4a","#cfa66b","#b07a44","#8d5a2f","#6c4126","#4b2d1b","#2f1d13"],Ys=pr.neutral,Zs=pr.words.map(({shade:r,words:e})=>[new RegExp(`\\b(${e.join("|")})\\b`),r]);function Js(r){let e=(r??"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase();for(let[t,i]of Zs)if(t.test(e))return{index:i,known:!0};return{index:Ys,known:!1}}function vn(r){let[e,t,i]=[1,3,5].map(l=>parseInt(r.slice(l,l+2),16)),n=.299*e+.587*t+.114*i,o=Math.round(255-(255-n)*.55).toString(16).padStart(2,"0");return`#${o}${o}${o}`}var Xs={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},Qs=r=>r.replace(/[&<>"']/g,e=>Xs[e]);function eo(r,e){let t=xn(r.ring_gauge)/2,i=t+4;return{x:-bn,y:-i,width:e+bn+zs,height:i+t+1.5}}function Cn(r,e={}){if(!$n(r))return"";let t=e.palette==="print",i=Math.max(e.frame??kn,r.length_mm),n=Vs(r),s=n.length,o=n.radius,l=qs[Js(r.wrapper).index],d=t?vn(l):l,u=t?"#000":"currentColor",g=t?1:.6,m=Y(.06*o,.25,.5),b=eo(r,i),f=[],y=(w,T)=>f.push(`<path d="${w}" style="${T}"/>`);y(He(n),`fill:${d}`);let M=Math.min(.6,s/20),ie=n.openHead?s-.6:s-.4;if(y(wn(n,M,ie,-.68,-.28),`fill:#fff;fill-opacity:${t?.35:.17}`),y(wn(n,M,ie,.5,.96),`fill:#000;fill-opacity:${t?.08:.16}`),n.kind==="culebra"){let w=5*o;for(let T=0;T<3;T++){let N=mt(.5,n.headStart,120).map(ft=>`${_(ft)},${_(n.radiusAt(ft)*.92*Math.sin(2*Math.PI*ft/w+2*Math.PI*T/3))}`);y("M"+N.join("L"),`fill:none;stroke:#000;stroke-opacity:0.28;stroke-width:${_(m*1.4)}`)}}if(r.box_pressed)for(let w of[-.56,.56])y(Gs(n,Math.max(n.footEnd,.8),n.headStart,w),`fill:none;stroke:#000;stroke-opacity:0.3;stroke-width:${_(m)}`);let _e=Ks(n);if(_e){let[w,T]=_e,N=T-w;y(He(n,w,T,1.01),t?"fill:#fff;stroke:#000;stroke-width:0.3":"fill:#c9a227;stroke:#8a6a17;stroke-width:0.3"),y(He(n,w+N*.32,T-N*.32,1.01),t?"fill:#555":"fill:#8f1f1f")}if(r.cap==="sweet_tip"&&!n.openHead&&y(He(n,Math.max(s-Math.max(s-n.headStart,7),0),s),`fill:${t?"#ccc":"#e0a83a"};fill-opacity:${t?.9:.6}`),r.cap==="triple_cap"&&!n.openHead)for(let w=0;w<3;w++){let T=n.headStart-w*Y(.16*o,.9,1.8)+.2,N=n.radiusAt(T);y(`M${_(T)},${_(-N)}Q${_(T+.3*N)},0 ${_(T)},${_(N)}`,`fill:none;stroke:#000;stroke-opacity:0.38;stroke-width:${_(m)}`)}if(y(He(n),`fill:none;stroke:${u};stroke-opacity:${g};stroke-width:${_(m)};stroke-linejoin:round`),n.openFoot){let w=n.radiusAt(0);f.push(`<ellipse cx="0" cy="0" rx="${_(Math.min(.16*w,1.4))}" ry="${_(w)}" style="fill:${d};stroke:${u};stroke-opacity:${g};stroke-width:${_(m)}"/>`),f.push(`<ellipse cx="0" cy="0" rx="${_(Math.min(.16*w,1.4))}" ry="${_(w)}" style="fill:#fff;fill-opacity:0.25"/>`)}if(n.openHead){let w=n.radiusAt(s);f.push(`<ellipse cx="${_(s)}" cy="0" rx="${_(Math.min(.16*w,1.4))}" ry="${_(w)}" style="fill:${d};stroke:${u};stroke-opacity:${g};stroke-width:${_(m)}"/>`)}let Un=t?vn(l):l,ne=Y(o/9,.6,1.2),$r=(w,T)=>{y(w,`fill:none;stroke:${u};stroke-opacity:${g};stroke-width:${_(T+2*m)};stroke-linecap:round`),y(w,`fill:none;stroke:${Un};stroke-width:${_(T)};stroke-linecap:round`)};if(r.cap==="pigtail"&&!n.openHead){let w=(T,N)=>`${_(s+T*ne)},${_(N*ne)}`;$r(`M${_(s-.3)},0C${w(1.6,0)} ${w(3,-1.8)} ${w(2.1,-3)}C${w(1.3,-4)} ${w(.2,-2.6)} ${w(1.4,-1.7)}C${w(2.6,-.9)} ${w(3.8,-1.8)} ${w(4.6,-3.2)}`,.8*ne)}if(r.cap==="flag"&&!n.openHead){let w=n.headStart-.5*o;$r(`M${_(w)},${_(-n.radiusAt(w)-.2)}C${_(s-.3*o)},${_(-o*1.05)} ${_(s+.2)},${_(-.75*o)} ${_(s+1.4*ne)},${_(-2.6*ne-.55*o)}`,1.3*ne)}let zn=e.label?`role="img" aria-label="${Qs(e.label)}"`:'aria-hidden="true"';return`<svg xmlns="http://www.w3.org/2000/svg" class="cigar-svg" viewBox="${_(b.x)} ${_(b.y)} ${_(b.width)} ${_(b.height)}" ${zn}>${f.join("")}</svg>`}var Tn=`
.brand { font-size: .8rem; letter-spacing: .12em; text-transform: uppercase; color: var(--soft); }
.cigar { font-size: 1.2rem; line-height: 1.3; }
.facts { font-style: italic; font-size: .95rem; color: var(--soft); }
.goes { font-size: .95rem; margin-top: .2rem; }
.scores { font-size: .95rem; margin-top: .2rem; color: var(--gold); }
.drawing { max-width: 22rem; margin: .4rem 0 .1rem; }
.drawing svg { display: block; width: 100%; height: auto; }
`,to=r=>r.replace(/ style="([^"]*)"/g,(e,t)=>t.split(";").filter(Boolean).map(i=>` ${i.slice(0,i.indexOf(":"))}="${i.slice(i.indexOf(":")+1)}"`).join(""));function ro(r,e){let{length_mm:t,ring_gauge:i}=r;return[t==null?"":e?`${C(t/25.4,2)}\u2033`:`${C(t,0)} mm`,i==null?"":a("guestMenu.ring",{gauge:i})].filter(Boolean).join(" \xD7 ")}var io=r=>r?ri(`guestMenu.strength_${r}`)??"":"";function no(r,e){let t=C(r*Number(e)/100,e==="100"?0:1);return e==="5"?`${t} \u2605`:t}function so(r,e){let t=r.published;return[r.score==null?"":a("guestMenu.ourScore",{score:no(r.score,e.score_scale)}),t?[`${t.source||a("guestMenu.published")} ${C(t.score)}`,t.year?`(${t.year})`:""].filter(Boolean).join(" "):""].filter(Boolean).join(" \xB7 ")}function Pn(r,e){let t=[ro(r,e.inches),r.wrapper,io(r.strength),r.country].filter(Boolean).join(" \xB7 "),i=Cn(r,{frame:Sn(e.entries)}),n=so(r,e);return c`<p class="brand">${r.brand}</p>
    ${r.cigar?c`<p class="cigar">${r.cigar}</p>`:h}
    ${t?c`<p class="facts">${t}</p>`:h}
    ${i?c`<div class="drawing">${yn(to(i))}</div>`:h}
    ${r.goes_with.length?c`<p class="goes">${a("guestMenu.goesWith",{drinks:r.goes_with.join(", ")})}</p>`:h}
    ${n?c`<p class="scores">${n}</p>`:h}`}var An=()=>K({key:"guest.title"}),yr=class extends ${constructor(){super(...arguments);this._askError="";this._ask=0}static{this.properties={_menu:{state:!0},_askError:{state:!0}}}static getConfigElement(){return document.createElement("vitola-menu-card-editor")}static getStubConfig(){return{show_link:!1}}defaults(){return{}}defaultTitle(){return An()}titleRoute(t){return t.readOnly?void 0:{view:"guest"}}getCardSize(){return 8}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}setConfig(t){super.setConfig(t),this._index&&this.ask()}indexChanged(){this.ask()}async ask(){let t=++this._ask,i=this._config,n=(i.humidors??[]).filter(o=>this._index?.humidors.has(o)),s={humidor_ids:n.length?n:null,min_sticks:i.min_sticks??1,show_score:i.show_score===!0};try{let o=await _n.view(this.hass,s,ye());if(t!==this._ask)return;this._menu=o,this._askError=""}catch(o){t===this._ask&&(this._askError=re(o))}}body(t){if(this._askError)return c`<div class="muted">${this._askError}</div>`;let i=this._menu;return i?i.entries.length?c`<div class="entries">
      ${pn(i.entries,n=>n.id,n=>c`<div class="entry">
          ${this._config.show_photos!==!1&&n.photo_id?c`<vitola-photo class="picture" .hass=${this.hass} .photoId=${n.photo_id}></vitola-photo>`:h}
          <div class="grow">${Pn(n,i)}</div>
        </div>`)}
    </div>`:c`<div class="muted">${a("card.menuNothing")}</div>`:c`<div class="muted">${a("common.loading")}</div>`}static{this.styles=[$.styles,Ue(Tn),v`
      :host {
        --soft: var(--secondary-text-color);
        --gold: var(--primary-text-color);
      }
      .entries {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
        column-gap: 24px;
      }
      .entry {
        display: flex;
        gap: 14px;
        padding: 12px 0;
        border-bottom: 1px solid var(--divider-color);
      }
      .entry p {
        margin: 0;
      }
      .picture {
        width: 72px;
        height: 72px;
        flex: none;
        pointer-events: none;
        border-radius: 6px;
        overflow: hidden;
      }
    `]}};k("vitola-menu-card",yr);var br=class extends P{fields(){let e=this.humidors();return c`
      ${this.text("title",a("card.editorTitle"),An())}
      ${e.length>1?this.ticks("humidors",a("card.editorHumidors"),e.map(t=>[t.id,t.name])):h}
      ${this.select("min_sticks",a("card.menuMinSticks"),[1,2,3,5,10].map(t=>[t,String(t)]),1)}
      ${this.shows(this.check("show_photos",a("card.showPhoto")),this.check("show_score",a("card.menuScore"),!1),this.linkCheck())}
    `}};k("vitola-menu-card-editor",br);function Rn(r,e){return!!e.door_entity&&r[e.door_entity]?.state==="on"}function wr(r,e,t){let i=parseFloat(r??"");if(isNaN(i))return i;let n=Math.round((i+(e??0))*100)/100;return t?Math.min(Math.max(n,0),100):n}var En=36e5;var Ou=1440*En;function pt(r,e=Date.now()){let t=r.pauses?.[r.pauses.length-1];return t&&new Date(t.from).getTime()<=e&&e<new Date(t.until).getTime()?t:null}function Mn(r){let e=r.pauses?.[r.pauses.length-1];return e?`${r.pauses.length} ${e.until} ${e.ended??""}`:""}function oo(r,e,t=Date.now()){let i=R(r),n=new Date(e),s={hour:"numeric",minute:"2-digit"},o=V(n,i)===V(t,i)?{}:n.getTime()-t<144*En?{weekday:"short"}:{month:"short",day:"numeric"};return vt(n,{...o,...s},i)}var In=(r,e,t=Date.now())=>a("pause.line",{until:oo(r,e.until,t),reason:H("pauseReason",e.reason)});var Hn=(r,e)=>e&&r?.compartments?.[e]||[];var On=r=>[...r.values()].sort((e,t)=>e.name.localeCompare(t.name)||+!!e.box-+!!t.box);function Nn(r,e){let t=new Map;for(let i of[...e.shelves,""]){let n=new Map([["",new Map]]);for(let s of Hn(e,i))n.set(s,new Map);t.set(i,n)}for(let i of r.holdingsIn(e.id)){let n=r.cigarOf(i);if(!n)continue;let s=t.get(i.shelf??"")??t.get(""),o=s.get(i.compartment??"")??s.get(""),l=r.purchases.get(i.purchase_id),d=me(i,l),u=d?`box ${i.id}`:n.id,g=o.get(u)??{cigarId:n.id,name:I(n),count:0,aging:null,...d?{box:d}:{}};g.count+=i.quantity,g.aging=Ni([g.aging,l?Qe(l):null]),o.set(u,g)}return[...t.entries()].filter(([i,n])=>i!==""||n.get("").size).map(([i,n])=>({name:i,loose:On(n.get("")),compartments:[...n.entries()].filter(([s])=>s!=="").map(([s,o])=>({name:s,lines:On(o)}))}))}var Ln=(r,e)=>r.holdingsIn(e.id).reduce((t,i)=>t+i.quantity,0);function Dn(r,e){if(!e.humidity_entity)return null;let t=wr(r[e.humidity_entity]?.state,e.humidity_offset,!0);return{value:t,out:!isNaN(t)&&!pt(e)&&(t<e.target_humidity_min||t>e.target_humidity_max)}}function Wn(r,e){if(!e.temperature_entity)return null;let t=r[e.temperature_entity];return{value:wr(t?.state,e.temperature_offset,!1),unit:t?.attributes.unit_of_measurement??""}}function vr(r,e){let t=r.data.humidors.filter(i=>!i.archived);return e.humidor?r.humidors.get(e.humidor):t.length===1?t[0]:void 0}var kr=class extends E{constructor(){super(...arguments);this._error="";this._q="";this._folded=null}static{this.properties={hass:{attribute:!1},_config:{state:!0},_index:{state:!0},_error:{state:!0},_range:{state:!0},_q:{state:!0},_folded:{state:!0}}}static getConfigElement(){return document.createElement("vitola-humidor-card-editor")}static async getStubConfig(t){try{let n=(await B.data(t)).humidors.find(s=>!s.archived);return n?{humidor:n.id,show_link:!1}:{show_link:!1}}catch{return{show_link:!1}}}setConfig(t){if(!t)throw new Error(a("card.invalidConfig"));this._config={show_shelves:!0,show_photos:!0,...t}}getCardSize(){let t=this._index&&vr(this._index,this._config);return!t||this._config.show_shelves===!1?2:2+Math.ceil(new Set(this._index.holdingsIn(t.id).map(i=>i.purchase_id)).size/2)+t.shelves.length}getGridOptions(){return{columns:6,min_columns:4,rows:"auto"}}connectedCallback(){super.connectedCallback(),this.hass&&this.start()}disconnectedCallback(){super.disconnectedCallback(),this._detach?.(),this._detach=void 0,this._folded=null}scheduleUpdate(){let t=G(this.hass);return t?t.then(()=>super.scheduleUpdate()):super.scheduleUpdate()}updated(t){t.has("hass")&&this.hass&&!this._detach&&this.start()}start(){this._detach||(this._detach=ot(this.hass,(t,i)=>{this._index=t,this._error=i}))}willUpdate(){this._config?.show_fold===!0&&!this._folded&&this.hass&&(this._folded=tr(this.hass.user?.id)),this._config?.show_in_range===!0&&this._index&&this.hass&&this.askRange(this._index)}askRange(t){let i=vr(t,this._config);if(!i?.humidity_entity)return;let n=Math.floor(Date.now()/36e5),s=[i.id,i.humidity_entity,i.target_humidity_min,i.target_humidity_max,i.calibrations?.length??0,Mn(i),n].join("|");if(this._range?.key===s)return;let o=this._range?.humidorId===i.id?this._range.percent:null;this._range={key:s,humidorId:i.id,percent:o,paused:!1},Zi.history(this.hass,i.id,"7d",!1).then(l=>{this._range?.key===s&&(this._range={key:s,humidorId:i.id,percent:l.humidity?.figures?.in_range??null,paused:!!l.paused})}).catch(()=>{})}open(t){S(this,{view:"cigar",id:t})}render(){if(!this._config)return h;if(this._error)return c`<ha-card><div class="pad muted">${this._error}</div></ha-card>`;if(!this._index)return c`<ha-card><div class="pad muted">${a("common.loading")}</div></ha-card>`;let t=vr(this._index,this._config);if(!t)return c`<ha-card><div class="pad muted">
        ${this._config.humidor?a("card.humidorGone"):a("card.humidorPick")}
      </div></ha-card>`;let i=Ln(this._index,t),n=rt(this._config),s=n.humidity?Dn(this.hass.states,t):null,o=n.temperature?Wn(this.hass.states,t):null,l=(n.humidity||n.temperature)&&Rn(this.hass.states,t),d=x(this._config.show_sticks),u=this._config.show_in_range===!0&&this._range?.humidorId===t.id?this._range.percent:null,g=n.humidity&&t.humidity_entity?pt(t):null;return c`<ha-card>
      ${Jt(this,this._config.title||t.name,{view:"humidor",id:t.id},x(this._config.show_link))}
      ${s||o||d||l?c`<div class="stats">
        ${s?c`<div class="stat">
              <span class="value ${s.out&&i>0?"bad":""}">${isNaN(s.value)?"\u2014":rr(s.value,"%",0)}</span>
              <span class="muted">${a("card.humidity")}</span>
            </div>`:h}
        ${o?c`<div class="stat">
              <span class="value">${isNaN(o.value)?"\u2014":rr(o.value,o.unit)}</span>
              <span class="muted">${a("card.temperature")}</span>
            </div>`:h}
        ${d?c`<div class="stat">
              <span class="value">${i}${t.capacity?c`<small> / ${t.capacity}</small>`:h}</span>
              <span class="muted">${a("card.sticks")}</span>
            </div>`:h}
        ${l?c`<span class="door-open">${a("door.cardOpen")}</span>`:h}
      </div>`:h}
      ${g?c`<a class="paused" href="#" @click=${m=>{m.preventDefault(),S(this,{view:"climate",id:t.id})}}>${In(this.hass,g)}</a>`:h}
      ${u!=null?c`<div class="muted range">${a("card.humidorInRange",{percent:Math.round(u)})}${this._range?.paused?` \xB7 ${a("pause.leftOutShort")}`:""}</div>`:h}
      ${this.renderShelves(t)}
    </ha-card>`}renderShelves(t){let i=this._index,n=Nn(i,t);if(!n.some(dt))return this._config.show_shelves===!1?h:c`<div class="pad muted">${a("card.empty")}</div>`;if(this._config.show_search!==!0)return this.renderList(t,n);let s=ct(this._q);return c`${at(this._q,o=>this._q=o)}
      ${s?this.renderFound(t,Yi(n,o=>s(i.cigars.get(o.cigarId)))):this.renderList(t,n)}`}renderFound(t,i){return i.length?c`<div class="shelves">${i.map(n=>this.renderShelf(t,n,!1))}</div>`:c`<div class="pad muted">${a("card.noMatch")}</div>`}renderList(t,i){if(this._config.show_shelves===!1)return h;let n=this._config.show_fold===!0&&t.shelves.length>0,{shelves:s,more:o}=Ki(i,Gi(this._config.rows),l=>n&&!!this._folded?.has(er(t.id,l)));return c`<div class="shelves">
      ${s.map(l=>this.renderShelf(t,l,n))}
      ${o?c`<a
            class="more"
            href="#"
            @click=${l=>{l.preventDefault(),S(this,{view:"humidor",id:t.id})}}
            >${a("card.humidorMore",{count:o})}</a
          >`:h}
    </div>`}renderShelf(t,i,n){let s=i.name||a("card.noShelf"),o=t.shelves.length?n&&i.sticks?c`<button class="shelf fold" type="button" aria-expanded=${String(!i.folded)} @click=${()=>this.toggleFold(er(t.id,i.name))}>
            <span class="chevron" aria-hidden="true"></span>
            <span class="fold-name">${s}</span>
            ${i.folded?c`<span class="folded-count">${a("common.sticks",{count:i.sticks})}</span>`:h}
          </button>`:c`<div class="shelf">${s}</div>`:h;return i.folded?o:c`${o} ${i.loose.length||!i.compartments.length?this.renderLines(i.loose):h}
    ${i.compartments.map(l=>c`<div class="compartment">
        <div class="sub">${l.name}</div>
        ${this.renderLines(l.lines)}
      </div>`)}`}toggleFold(t){let i=this.hass.user?.id;this._folded=Vi(this._folded??new Set,t);let n=tr(i);this._folded.has(t)?n.add(t):n.delete(t),ji(n,i)}renderLines(t){if(!t.length)return c`<div class="muted empty">${a("card.empty")}</div>`;let i=Vt(this._config),n=this._config.show_aging===!0,s=this._config.show_photos!==!1,o=d=>s?L(this._index.cigars.get(d.cigarId)):void 0,l=t.some(o);return t.map(d=>c`<div
        class="line"
        role="button"
        tabindex="0"
        @click=${()=>this.open(d.cigarId)}
        @keydown=${u=>u.key==="Enter"&&this.open(d.cigarId)}
      >
        ${l?o(d)?c`<vitola-photo class="thumb" .hass=${this.hass} .photoId=${o(d)}></vitola-photo>`:c`<span class="thumb"></span>`:h}
        <span class="name">${d.name}${d.box?c`<span class="box">${d.box}</span>`:h}</span>${n?Oi(d.aging):h}${he(this._index.settings,{cigar:tt(i)?this._index.cigars.get(d.cigarId):void 0,yours:ue(i)?this._index.averageScore(this._index.reviewsOf(d.cigarId)):null})}<span class="count">${d.count}</span>
      </div>`)}static{this.styles=[Xt,W,Qt,lt,v`
    .paused {
      display: block;
      margin: 0 0 4px;
      font-size: 14px;
      color: var(--primary-text-color);
      text-decoration: none;
    }
    .range {
      margin: 0 0 4px;
    }
    .aging {
      flex: none;
    }
    .more {
      display: block;
      padding: 8px 2px 2px;
      font-size: 14px;
      color: var(--primary-color);
      text-decoration: none;
    }
    :host {
      display: block;
    }
    ha-card {
      padding: 12px 16px 8px;
      height: 100%;
      box-sizing: border-box;
    }
    .pad {
      padding: 4px 0 8px;
    }
    .muted {
      color: var(--secondary-text-color);
      font-size: 14px;
    }
    .stats {
      display: flex;
      gap: 20px;
      flex-wrap: wrap;
      margin: 6px 0 4px;
    }
    .stat {
      display: flex;
      flex-direction: column;
    }
    .value {
      font-size: 24px;
    }
    .value small {
      font-size: 14px;
      color: var(--secondary-text-color);
    }
    .bad {
      color: var(--error-color, #db4437);
      font-weight: 500;
    }
    .door-open {
      align-self: center;
      padding: 2px 10px;
      border: 1px solid var(--warning-color, #ff9800);
      border-radius: 12px;
      color: var(--warning-color, #ff9800);
      font-size: 13px;
      white-space: nowrap;
    }
    .shelf {
      margin: 10px 0 2px;
      font-size: 12px;
      font-weight: 500;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: var(--secondary-text-color);
    }
    .fold {
      display: flex;
      align-items: center;
      gap: 8px;
      width: 100%;
      min-height: 40px;
      margin: 2px 0 0;
      padding: 0 2px;
      border: none;
      background: none;
      font-family: inherit;
      text-align: left;
      cursor: pointer;
    }
    .fold-name {
      flex: 1;
      min-width: 0;
    }
    .chevron {
      flex: none;
      width: 6px;
      height: 6px;
      margin: 0 2px;
      border-right: 2px solid currentColor;
      border-bottom: 2px solid currentColor;
      transform: rotate(-45deg);
    }
    [aria-expanded="true"] > .chevron {
      transform: translateY(-2px) rotate(45deg);
    }
    .folded-count {
      font-weight: 400;
      text-transform: none;
      letter-spacing: normal;
    }
    .compartment {
      margin-left: 10px;
      padding-left: 8px;
      border-left: 2px solid var(--divider-color);
    }
    .sub {
      font-size: 13px;
      color: var(--secondary-text-color);
      margin-top: 4px;
    }
    .line {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 6px 2px;
      border-bottom: 1px solid var(--divider-color);
      cursor: pointer;
    }
    .line:last-child {
      border-bottom: none;
    }
    .line:hover {
      background: var(--secondary-background-color);
    }
    .name {
      flex: 1;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .box {
      display: block;
      font-size: 12px;
      color: var(--secondary-text-color);
    }
    .count {
      font-weight: 500;
    }
    .thumb {
      width: 28px;
      height: 28px;
      flex: none;
      pointer-events: none;
    }
    .empty {
      padding: 2px;
      font-size: 13px;
    }
  `]}};k("vitola-humidor-card",kr);var xr=class extends P{change(e){if("scores"in e&&(e={...e,show_ratings:void 0}),"show_humidity"in e||"show_temperature"in e){let t=rt(this._config);e={show_humidity:t.humidity,show_temperature:t.temperature,...e,show_climate:void 0}}super.change(e)}fields(){let e=this.humidors(),t=rt(this._config);return c`
      ${this.select("humidor",a("card.editorHumidor"),[[void 0,e.length===1?a("card.humidorOnly"):a("card.humidorPickOption")],...e.map(i=>[i.id,i.name])])}
      ${this.text("title",a("card.editorTitle"),a("card.humidorTitlePlaceholder"))}
      ${this.scoresField(Vt(this._config))}
      ${this.shows(this.check("show_humidity",Ee(a("card.humidity")),t.humidity),this.check("show_temperature",Ee(a("card.temperature")),t.temperature),this.check("show_sticks",a("card.showCount")),this.check("show_in_range",a("card.showInRange"),!1),this.check("show_shelves",a("card.showShelves")),this.check("show_fold",a("card.showFold"),!1),this.check("show_search",a("humidors.search"),!1),this.check("show_photos",a("card.showPhotos")),this.check("show_aging",a("card.showAging"),!1),this.linkCheck())}
      ${this.select("rows",a("card.humidorRows"),[[void 0,a("card.humidorRowsAll")],...[5,10,15,20,30].map(i=>[i,String(i)])])}
    `}};k("vitola-humidor-card-editor",xr);F("vitola-humidor-card","card.listHumidorName","card.listHumidorText",!1);F("vitola-last-review-card","card.listReviewName","card.listReviewText");F("vitola-pick-card","card.listPickName","card.listPickText");F("vitola-smoke-card","card.listSmokeName","card.listSmokeText");F("vitola-wishlist-card","card.listWishlistName","card.listWishlistText");F("vitola-stats-card","card.listStatsName","card.listStatsText");F("vitola-now-smoking-card","card.listNowName","card.listNowText");F("vitola-menu-card","card.listMenuName","card.listMenuText");
/*! Bundled license information:

@lit/reactive-element/css-tag.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/reactive-element.js:
lit-html/lit-html.js:
lit-element/lit-element.js:
lit-html/directive.js:
lit-html/directives/repeat.js:
lit-html/directives/unsafe-html.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/is-server.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/directive-helpers.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)
*/
