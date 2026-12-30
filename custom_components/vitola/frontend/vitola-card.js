var m={"card-de":"04e6ab16140b","card-en-GB":"c5216132676e","card-es":"ef00c88e34b9","card-fr":"831e67a3be61","card-it":"b369d81af6b5","card-nl":"cab6e94428f6","card-sv":"74fe95d7a7c5","panel-de":"3a232763852f","panel-en-GB":"e0c158987ce9","panel-es":"f62a92ebd0c7","panel-fr":"9347553acf19","panel-it":"1e1a51758616","panel-nl":"675ced460e3d","panel-sv":"af1853264b6a"};await Promise.race([customElements.whenDefined("home-assistant"),new Promise(i=>setTimeout(i,1e4))]);var hi={not_loaded:"Vitola is not loaded",message:"{message}",invalid_value:"{error}",given_away_not_number:"Given away must be a number of sticks",no_humidor:"No humidor {id}",no_place:"No place {id}",no_store:"No store {id}",no_cigar:"No cigar {id}",no_purchase:"No purchase {id}",no_holding:"No holding {id}",no_review:"No review {id}",no_photo:"No photo {id}",no_import:"No import {id}",no_smoke_session:"No smoke session {id}",no_wishlist_entry:"No wishlist entry {id}",no_count:"No count {id}",no_gathering:"No gathering {id}",no_guest:"No guest {id}",no_record:"No record {id}",use_purchase_action:"Use the purchase action for that",use_review_action:"Use the review action for that",use_photo_action:"Use the photo action for that",quantity_follows_sticks:"Quantity follows the sticks; use adjust to correct a count",move_sticks_off:"Move the sticks off {spots} first",smoke_still_going:"A smoke of it is still going; finish or cancel it first",humidor_has_sticks:"Move or smoke the sticks in it first",delete_purchases_first:"Delete this cigar's purchases first",delete_reviews_first:"Delete this cigar's reviews first",place_reviews_one:"{count} review was smoked here",place_reviews_other:"{count} reviews were smoked here",place_gatherings_one:"{count} gathering was here",place_gatherings_other:"{count} gatherings were here",photo_other_record:"That photo belongs to another record",photo_twice:"The same photo is listed twice",stick_has_cigar:"A stick from stock already has its cigar",purchase_other_cigar:"That purchase is a different cigar",score_range:"Score must be between 0 and {scale}",humidity_min_above_max:"Target humidity min is above max",shelf_names_differ:"Shelf names must be different",no_shelf_named:"There is no shelf named {shelf}",compartment_names_differ:"Compartment names on {shelf} must be different",order_empty:"An order needs at least one cigar",placed_mismatch:"Placed {placed} sticks but the purchase is {quantity}",placed_given_mismatch:"Placed {placed} and gave away {gone} sticks but the purchase is {quantity}",order_line:"Cigar {number}: {error}",say_which_humidor:"Say which humidor the sticks go in",placement_min:"Each placement needs at least 1 stick",humidor_no_shelf_named:"{humidor} has no shelf named {shelf}",humidor_no_shelf:"{humidor} has no shelf {shelf}",compartment_needs_shelf:"A compartment needs a shelf",shelf_no_compartment:"{shelf} has no compartment named {compartment}",only_box_boxed:"Only a purchase packed as a box can be kept in its box",box_whole_spot:"In one spot, the sticks of a purchase are all in the box or all loose. To take out some, move them to another shelf or compartment",take_mismatch:"There are {there} sticks there, not {quantity}",unknown_reason:"Unknown reason {reason}",none_in_stock:"No {cigar} in stock",count_negative:"A count cannot be negative",delete_purchase_instead:"Delete the purchase instead",cant_undo:"Can't undo: {problems}",row_error:"{row}: {error}",backup_not_json:"{name} is not a JSON file",backup_two_backups:"These files come from two different backups",backup_foreign_file:"{name} is not part of a My Humidor backup",backup_no_metadata:"The backup's metadata file is missing (humidor-backup-metadata-\u2026.json)",backup_version:"Vitola reads My Humidor backups version 2, not {version}",backup_other_backup:"{name} comes from a different backup",backup_row_count:"The backup says {total} {kind} but the files hold {rows}",backup_row_no_name:"A row ({key}) has no cigar name",import_unknown:"Unknown import",import_expired:"This import has expired; start again",import_no_files:"No files were uploaded",import_unknown_rows:"Unknown rows: {rows}",import_nothing_ticked:"Nothing is ticked to import",import_say_cigar:"Say which cigar {key} is",import_needs_brand:"{key}: a new cigar needs a brand",import_none_left:"{name}: none left to import",import_say_box:"Say where the sticks of box {box} go",import_new_humidor_shelves:"A new humidor has no shelves yet",import_already_undone:"This import was already undone",upload_bad_name:"Unusable file name",upload_too_large:"The files are too large (1 GB at most)",upload_out_of_order:"Piece out of order",upload_no_file:"No file in the upload",unknown_photo_kind:"Unknown photo kind {kind}",restore_expired:"This restore has expired; start again",restore_no_file:"No file was uploaded",restore_one_zip:"Upload one zip only",restore_busy:"A restore is already running",cant_restore:"Can't restore: {problems}",restore_added_meanwhile:"Something was added while restoring: {reasons}",count_finished:"This count is already finished",count_humidor_gone:"That humidor is gone; discard this count",count_shelf_gone:"{humidor} has no shelf {shelf} any more; discard this count",count_already_open:"A count of {humidor} is already open; resume or discard it",count_no_row:"No row {id} in this count",count_spot_outside:"That spot is not part of this count",count_only_found_removed:"Only a found cigar can be removed; count it as 0 instead",not_a_date:"Not a date: {value}",count_moved_uncounted:"{cigar} moved to {spot}, but none were counted there; add them there as found",count_move_same:"{cigar} can't move to where it is",count_stale:"Stock changed since these rows were counted; count them again first",count_uncounted_one:"{count} row is not counted yet",count_uncounted_other:"{count} rows are not counted yet",count_row_error:"{where}: {error}",count_undo_not_applied:"Only an applied count can be undone",count_undo_not_latest:"Only the most recent count can be undone",smoke_already_going:"You already have a smoke going: {cigar}",no_smoke_going:"No smoke is going",several_smokes_going:"More than one smoke is going; say which (session_id)",smoke_in_future:"A smoke can't start in the future",pick_what_smoking:"Pick what you're smoking",unknown_setting:"Unknown setting {setting}",smoke_needs_start:"A smoke needs a start time",mark_third:"Mark the second or final third",smoke_humidor_gone:"The humidor it came from is gone, so it can't go back; finish the smoke instead",smoke_already_finished:"That smoke was already finished",say_who:"Say who: a Home Assistant user or a guest",unknown_user:"Unknown Home Assistant user",only_of_cigar_there:"There are only {n} of {cigar} there",member_own_review:"A household member writes their own review",person_line:"Person {number}: {error}",only_sticks_there:"There are only {n} sticks there",smoke_in_gathering:"That smoke is already part of a gathering",member_smoke_review:"A household member's smoke is their review",no_person:"No person {id} in that gathering",gathering_needs_time:"A gathering needs a time",guest_exists:"{name} is already a guest; merge them instead",pick_two_guests:"Pick two different guests",guest_smoked_cigar:"A guest smoked this cigar at a gathering",already_on_wishlist:"{cigar} is already on the wishlist",off_wishlist_first:"Take this cigar off the wishlist first",not_on_wishlist:"{cigar} is not on the wishlist",give_cigar:"Give a cigar or a new cigar",tag_id_needed:"A tag id is needed",band_scan_failed:"Couldn't read the band: {reason}",calibration_no_sensor:"{humidor} has no sensor linked for this",calibration_reference_needed:"Give the reference value",calibration_offset_needed:"Give an offset, or a reference and a reading",calibration_offset_too_large:"An offset of {offset} is more than {max}. Check the sensor and the test",calibration_not_found:"That calibration is no longer there",smoke_by_or_window:"Give a smoke-by date or a smoke-by window, not both",no_supply:"No supply {id}",take_at_least_one:"Take at least one",csv_one_file:"Send one CSV file",csv_too_big:"The file is too large ({mb} MB at most). Split it into smaller files",csv_not_text:"This doesn't look like a CSV file. Save the sheet as CSV and try again",csv_empty:"The file is empty",csv_no_rows:"The file has a header row but no rows",csv_too_wide:"The file has more than {max} columns",csv_too_many_rows:"The file has more than {max} rows. Split it into smaller files",csv_unreadable:"The file can't be read as CSV: {error}",csv_row_not_importable:"Row {line} can't be imported; untick it",blind_host_adds:"At a blind tasting the host hands out the numbers: ask them to add you",blind_stick_from_number:"At a blind tasting the stick comes from the number",blind_one_number:"One number per person at a blind tasting",not_blind:"This isn't a blind tasting",blind_no_number:"There is no number {number} at this blind tasting",blind_sticks_left:"Not enough sticks for #{number}: {n} left",blind_needs_numbers:"A blind tasting needs at least one number",blind_too_many:"A blind tasting has at most {max} numbers",blind_number_cigar:"#{number}: pick a stick or a cigar",blind_until_reveal:"A blind smoke keeps its cigar hidden until the host reveals it",blind_revealed:"This blind tasting is already revealed",blind_host_reveals:"Only the host can reveal a blind tasting",blind_reveal_first:"Reveal the blind tasting first",blind_cigar:"A blind tasting not yet revealed uses this cigar",blind_own_line:"At a blind tasting you are one of the people, with your number",read_only:"An admin has made you read-only in Vitola. You can still log and change your own smokes",not_your_review:"That review is someone else's. You can change only your own",not_your_smoke:"That smoke is someone else's. You can change only your own",admins_only:"Only a Home Assistant admin can choose who is read-only",pause_length:"A pause lasts at least 1 hour and at most 60 days",no_drink:"No drink {id}",drink_exists:"{name} is already on the list; merge the two instead",pick_two_drinks:"Pick two different drinks",guest_hours:"A guest page lasts 3, 6, 12 or 24 hours",guest_remote_off:"A guest page can use the remote address only once an admin has allowed it in Settings",guest_no_remote:"Home Assistant has no remote address",guest_not_running:"No guest page is running",guest_no_screen:"No screen is showing that code. Codes last 10 minutes; type the one on the screen now",guest_no_humidors:"Pick at least one humidor"};var gi={years_one:"{count} year",years_other:"{count} years",months_one:"{count} month",months_other:"{count} months",weeks_one:"{count} week",weeks_other:"{count} weeks",days_one:"{count} day",days_other:"{count} days",span_years_months:"{years} {months}",reason:"{parts}",rested:"rested {span}",since_today:"in the humidor since today",rested_cap:"Rested {span}",since_today_cap:"In the humidor since today",past:"Past its window, {rested}",closing:"Window closing in {left}, {rested}",closing_today:"Window closes today, {rested}",ready:"Ready, {rested}",resting:"Resting, {rested}, ready in {left}",fresh:"Fresh, {rested}",favorite:"a favorite",scored:"you scored it {score}",scored_average:"you scored it {score} on average ({count} smokes)",not_tried:"not tried yet",minutes:"about {minutes} min",minutes_own:"about {minutes} min by your smokes",last_one:"your last one",or:"{a} or {b}",answer_minutes:"under {minutes} min",strength_mild:"mild",strength_mild_medium:"mild-medium",strength_medium:"medium",strength_medium_full:"medium-full",strength_full:"full",answer_humidors:"in {humidors}",answer_liked:"something you know you like",answer_new:"something you haven't tried",answer_like:"like {cigar}",answer_ready:"only ready to smoke",answer_no_last:"without last sticks",would_fit_one:"{count} cigar would fit",would_fit_other:"{count} cigars would fit",blocked_last:"Counting last sticks, {fit}.",blocked:"Without \u201C{answer}\u201D, {fit}.",nothing_in_stock:"Nothing in stock to pick from.",nothing_fits:"Nothing fits. {blocked}",nothing_together:"Nothing fits these answers together. Try fewer of them."};var pi={unreadable:"Not an image Vitola can read. Use JPEG, PNG, WebP or HEIC."};var mi={white_rum:"white rum",aged_rum:"aged rum",bourbon:"bourbon",rye:"rye whiskey",scotch:"Scotch or malt whisky",peated_whisky:"peated whisky",irish_whiskey:"Irish whiskey",cognac:"cognac or brandy",aged_tequila:"aged tequila or mezcal",gin:"gin",port:"port",sherry:"sherry",red_wine:"red wine",white_wine:"white wine",sparkling_wine:"sparkling wine",dessert_wine:"dessert wine",lager:"lager",ale:"ale",stout:"stout or porter",ipa:"IPA",strong_cocktail:"strong cocktail",sour:"sour",long_drink:"long drink",espresso:"espresso",coffee:"coffee",coffee_milk:"coffee with milk",black_tea:"black tea",smoked_tea:"smoked tea",green_tea:"green tea",mate:"mate",hot_chocolate:"hot chocolate",cola:"cola",root_beer:"root beer",ginger_beer:"ginger beer",alcohol_free_beer:"alcohol-free beer",alcohol_free_cocktail:"alcohol-free cocktail",sparkling_water:"sparkling water",other:"other",family_spirits:"spirits",family_wine:"wine",family_beer:"beer",family_cocktails:"cocktails",family_no_alcohol:"without alcohol"};var fi={title:"Tonight's cigars"};var _i={days:{one:"{count} day",other:"{count} days"},weeks:{one:"{count} week",other:"{count} weeks"},months:{one:"{count} month",other:"{count} months"},years:{one:"{count} year",other:"{count} years"},yearsMonths:"{years} {months}",intoHumidorToday:"into the humidor today",rested:"rested {span}",boxAge:"box {span} old",readySince:"since {date} \xB7 {rested} (goal {goal})",readyOn:"ready on {date}, {left} left \xB7 {rested} of {goal}",unit:"Unit",unitDays:"days",unitWeeks:"weeks",unitMonths:"months",unitYears:"years",onADate:"on a date",smokeBy:"smoke by {date}",windowEnded:"window ended {date}"};var wi={notSetUp:"Vitola is not set up. Add it under Settings \u2192 Devices & services.",invalidConfig:"Invalid configuration",humidorGone:"That humidor is no longer in Vitola.",editorTitle:"Title (optional)",editorHumidor:"Humidor",editorHumidors:"Humidors (none ticked: all)",editorAllHumidors:"All humidors",editorShow:"Show",showPhoto:"Cigar picture",showPhotos:"Cigar pictures",showLink:"Vitola link",showScores:"Scores",scores_both:"Published and yours",scores_published:"Published only",scores_yours:"Yours only",scores_none:"None",showWhere:"Where it is",showWhy:"Why this one",showPairing:"What goes with it",pairingOne:"With: {a}",pairingTwo:"With: {a} or {b}",showButton:"{name} button",showShelves:"Shelves and cigars",showFold:"Fold shelves by their name",showBox:"In its box",showAging:"Ready and resting badges",showInRange:"7 days in range",humidorInRange:"7 days: {percent}% in range",showScore:"Score",showDate:"Date",showPlace:"Place",showSummary:"Summary",showCount:"Stick count",showPriority:"Priority",showStock:"In stock",showLit:"Time lit",showThird:"Third",humidorPick:"Pick a humidor in the card's settings.",openVitola:"Open Vitola",humidity:"humidity",temperature:"temperature",sticks:"sticks",empty:"Empty",noMatch:"No cigar here matches.",noShelf:"No shelf",humidorOnly:"The only humidor",humidorPickOption:"Pick a humidor",humidorTitlePlaceholder:"The humidor's name",humidorRows:"Cigars to show",humidorRowsAll:"All",humidorMore:{one:"and 1 more cigar",other:"and {count} more cigars"},nowVisibilityHint:"To show this card only while someone is smoking, use the card\u2019s Visibility tab: binary_sensor.vitola_smoking is on.",reviewTitle:"Last review",reviewTitleMany:"Last reviews",reviewNone:"No reviews yet.",reviewNoneMine:"You have no reviews yet.",reviewCount:"How many",reviewLastN:{one:"The last one",other:"The last {count}"},reviewOnlyMine:"Only my reviews (the signed-in user's)",pickTitle:"Tonight's pick",pickLooking:"Looking\u2026",pickNothingFits:"Nothing fits these filters.",pickNothingInStock:"Nothing in stock to pick from.",pickAnother:"Another",pickSmoke:"Smoke this",pickMinutes:"Time you have",pickAnyLength:"Any length",pickUnder45:"Under 45 min",pickAboutHour:"About an hour",pickStrength:"Strength (none ticked: any)",strengthMildMedium:"Mild\u2013medium",strengthMediumFull:"Medium\u2013full",pickMood:"In the mood for",pickAnything:"Anything",pickLiked:"Something I like",pickNew:"Something new",pickReadyOnly:"Only ready to smoke (sticks without a rest goal count as ready)",pickIncludeLast:"Include last sticks (a cigar you have only one of)",smokeTitle:"Smoke one",smokeNothing:"Nothing in stock.",smokeButton:"Smoke",smokeRows:"Rows",smokeOrder:"Order",smokeOrderRecent:"Smoked most lately first",smokeOrderName:"By name",orderRating:"Highest published rating first",wishlistTitle:"Wishlist",wishlistNothing:"Nothing on the wishlist.",wishlistHigh:"High priority",wishlistLow:"Low priority",wishlistInStock:{one:"{count} in stock",other:"{count} in stock"},wishlistNoneInStock:"none in stock",wishlistBuy:"Buy",wishlistOrderPriority:"Priority, then newest",wishlistOrderNewest:"Newest first",statsTitle:"Stats",statsPeriod:"Period",statsPeriod_12m:"Last 12 months",statsPeriod_year:"This year",statsPeriod_all:"All time",statsSticks:"sticks",statsCigars:"cigars",statsSmokes_12m:"smokes, 12 months",statsSmokes_year:"smokes this year",statsSmokes_all:"smokes",statsAverage:"average score",statsValue:"value",statsSmokeFirst:"Smoke these first",statsSmokeFirstNone:"Nothing needs smoking soon.",statsRunningOut:"Running out",statsRunningOutNone:"Nothing you like is running out.",statsMore:{one:"and {count} more",other:"and {count} more"},statsLines:"Lines in each list",nowTitle:"Now smoking",nowNothing:"Nothing lit.",nowLit:"lit {time}",nowThird:"{third} third",nowMinutes:"{minutes} min",nowHours:"{hours} h {minutes} min",nowOnlyMine:"Only my smoke (the signed-in user's)",listWishlistName:"Vitola wishlist",listWishlistText:"The cigars you want, with priority, published rating and stock, each with a Buy button.",listStatsName:"Vitola stats",listStatsText:"Sticks, cigars, smokes, average score and value, with Smoke these first and Running out.",listNowName:"Vitola now smoking",listNowText:"The smokes going now, with the time since lit and the third.",listHumidorName:"Vitola humidor",listHumidorText:"What's in a humidor: humidity, temperature, sticks and the cigars on each shelf.",listReviewName:"Vitola last review",listReviewText:"The newest review (or the last few): cigar, score, date, place and the first line of the summary.",listPickName:"Vitola tonight's pick",listPickText:"One cigar from your stock for tonight, with where it is and why; the same all day, with Another and Smoke this.",listSmokeName:"Vitola smoke one",listSmokeText:"A short list of what's in stock, each with a Smoke button that opens Log a smoke for that stick.",listMenuName:"Vitola guest menu",listMenuText:"Tonight's cigars as your guests see them, for a tablet that is signed in to Home Assistant.",menuNothing:"Nothing on the menu right now.",menuMinSticks:"Leave out cigars with fewer sticks than",menuScore:"Our score"};var yi={save:"Save",cancel:"Cancel",delete:"Delete",edit:"Edit",add:"Add",back:"Back",close:"Close",remove:"Remove",done:"Done",retry:"Try again",loading:"Loading\u2026",saving:"Saving\u2026",yes:"Yes",no:"No",none:"None",notSet:"Not set",unknownCigar:"Unknown cigar",sticks:{one:"{count} stick",other:"{count} sticks"},cigars:{one:"{count} cigar",other:"{count} cigars"},ring:"{gauge} ring",restingYears:"resting {count} years",restingMonths:"resting {count} months",restingWeeks:"resting {count} weeks",restingDays:{one:"resting 1 day",other:"resting {count} days"},restingToday:"resting since today",boxPressed:"box-pressed",badgePublished:"Published",badgeYours:"Yours",badgeMarkPublished:"P",badgeMarkYours:"Y",badgePoints:"points",badgeOf:"of {scale}",badgeAverage:{one:"Average of 1 smoke",other:"Average of {count} smokes"},publishedEarlier:"Earlier: {list}",publishedHistory:"Published ratings",thirdFirst:"First third",thirdSecond:"Second third",thirdFinal:"Final third",goneAllHumidors:"All humidors",goneJournal:"Journal",conditionTemperature:"Temperature",conditionHumidity:"Humidity",conditionDewPoint:"Dew point",conditionWindSpeed:"Wind",conditionWindGust:"Gusts",conditionCondition:"Weather",conditionPm25:"PM2.5",conditionVoc:"VOC",conditionCo2:"CO\u2082",conditionHumidorHumidity7d:"Humidor, 7 days before"};var bi={title:"Door",sensor:"Door sensor",leftOpenAfter:"Left open after (minutes)",help:'Link a door or contact sensor to see when the humidor was opened, next to its climate history. "Door left open" turns on when the door stays open this long.',opened:{one:"The door was opened once in {span}.",other:"The door was opened {count} times in {span}."},notOpened:"The door was not opened in {span}.",spanSince:"the time since {date}, when the door's history starts",perDay:"About {perDay} a day.",longest:"Longest open: {duration}.",marked:"Each opening is marked on the graphs.",seconds:"{n} s",minutes:"{n} min",hours:"{h} h {m} min",noHistory:"No history for the door sensor {entity} in this period yet.",graphOpen:"door open",cardOpen:"Door open"};var vi={"shape.cigarillo":"Cigarillo","shape.robusto":"Robusto","shape.toro":"Toro","shape.corona":"Corona","shape.petit_corona":"Petit corona","shape.corona_gorda":"Corona gorda","shape.churchill":"Churchill","shape.double_corona":"Double corona","shape.lancero":"Lancero","shape.lonsdale":"Lonsdale","shape.panatela":"Panatela","shape.gordo":"Gordo","shape.rothschild":"Rothschild","shape.belicoso":"Belicoso","shape.torpedo":"Torpedo","shape.pyramid":"Pyramid","shape.perfecto":"Perfecto","shape.salomon":"Salomon","shape.figurado":"Figurado","shape.culebra":"Culebra","shape.cheroot":"Cheroot","shape.other":"Other","cap.triple_cap":"Triple cap","cap.pigtail":"Pigtail","cap.flag":"Flag","cap.sweet_tip":"Sweet tip","strength.mild":"Mild","strength.mild_medium":"Mild medium","strength.medium":"Medium","strength.medium_full":"Medium full","strength.full":"Full","setting.indoor":"Indoor","setting.outdoor":"Outdoor","setting.covered_outdoor":"Covered outdoor","humidorType.cabinet":"Cabinet","humidorType.desktop":"Desktop","humidorType.tupperdor":"Tupperdor","humidorType.coolerdor":"Coolerdor","humidorType.walk_in":"Walk in","humidorType.other":"Other","humidification.none":"None","humidification.boveda_62":"Boveda 62","humidification.boveda_65":"Boveda 65","humidification.boveda_69":"Boveda 69","humidification.boveda_72":"Boveda 72","humidification.beads":"Beads","humidification.active":"Active","supplyKind.humidity_pack":"Humidity pack","supplyKind.beads":"Beads","supplyKind.butane":"Butane","supplyKind.matches":"Matches","supplyKind.cedar":"Cedar","supplyKind.other":"Other","packaging.single":"Single","packaging.pack":"Pack","packaging.box":"Box","packaging.sampler":"Sampler","packaging.gift":"Gift","storeKind.online":"Online","storeKind.brick_and_mortar":"Brick and mortar","storeKind.duty_free":"Duty free","storeKind.private":"Private","cut.straight":"Straight","cut.v_cut":"V-cut","cut.punch":"Punch","cut.none":"None","light.torch":"Torch","light.soft_flame":"Soft flame","light.cedar":"Cedar","light.matches":"Matches","burn.even":"Even","burn.some_correction":"Some correction","burn.canoe":"Canoe","burn.tunnel":"Tunnel","ashFirmness.flaky":"Flaky","ashFirmness.medium":"Medium","ashFirmness.firm":"Firm","buyAgain.yes":"Yes","buyAgain.maybe":"Maybe","buyAgain.no":"No","priority.low":"Low","priority.normal":"Normal","priority.high":"High","third.first":"First","third.second":"Second","third.final":"Final","agingState.fresh":"Fresh","agingState.resting":"Resting","agingState.ready":"Ready","agingState.closing":"Window closing","agingState.past":"Past its window","goalUnit.days":"Days","goalUnit.weeks":"Weeks","goalUnit.months":"Months","goalUnit.years":"Years","humidorSort.custom":"My order","humidorSort.name":"Name","humidorSort.size":"Size","pauseReason.seasoning":"Seasoning","pauseReason.calibrating":"Calibrating","pauseReason.cleaning":"Cleaning","pauseReason.other":"Other","weather.clear-night":"Clear night","weather.cloudy":"Cloudy","weather.exceptional":"Exceptional","weather.fog":"Fog","weather.hail":"Hail","weather.lightning":"Lightning","weather.lightning-rainy":"Thunderstorm","weather.partlycloudy":"Partly cloudy","weather.pouring":"Pouring","weather.rainy":"Rainy","weather.snowy":"Snowy","weather.snowy-rainy":"Sleet","weather.sunny":"Sunny","weather.windy":"Windy","weather.windy-variant":"Windy, cloudy"};var ki={group_earth:"Earth",group_spice:"Spice",group_sweet:"Sweet",group_nut:"Nut",group_fruit:"Fruit",group_roast:"Roast",group_cream:"Cream",group_floral_herbal:"Floral / herbal",group_mineral:"Mineral",group_mine:"Yours",soil:"soil",leather:"leather",cedar:"cedar",oak:"oak",hay:"hay",mushroom:"mushroom","black pepper":"black pepper","red pepper":"red pepper",cinnamon:"cinnamon",clove:"clove",nutmeg:"nutmeg","baking spice":"baking spice",cocoa:"cocoa",chocolate:"chocolate",caramel:"caramel",honey:"honey",molasses:"molasses",vanilla:"vanilla","brown sugar":"brown sugar",almond:"almond",cashew:"cashew",peanut:"peanut",walnut:"walnut","dried fruit":"dried fruit",raisin:"raisin",citrus:"citrus",cherry:"cherry",fig:"fig",coffee:"coffee",espresso:"espresso",toast:"toast",char:"char",cream:"cream",butter:"butter",floral:"floral",grass:"grass",tea:"tea",mint:"mint",salt:"salt",mineral:"mineral"};var xi={ring:"{gauge} ring",ourScore:"Our score {score}",published:"Published rating",goesWith:"Goes with: {drinks}",whyMinutes:"about {minutes} min",whyDrink:"goes with {drink}",time:"How long do you have?",timeShort:"Under 45 min",timeHour:"About an hour",timeLong:"90 min or more",strength:"How strong?",drink:"What are you drinking?",strength_mild:"Mild",strength_mild_medium:"Mild medium",strength_medium:"Medium",strength_medium_full:"Medium full",strength_full:"Full"};var $i={emptyTitle:"Start with a humidor",emptyText:"Add your humidor, link its humidity and temperature sensors, then add the cigars in it.",add:"Add humidor",summary:{one:"{sticks} sticks in {count} humidor",other:"{sticks} sticks in {count} humidors"},printList:"Print list",supplies:"Supplies",suppliesLow:{one:"Supplies ({count} low)",other:"Supplies ({count} low)"},pick:"What should I smoke?",filterLabel:"Show",all:"All",ready:"Ready to smoke",readyCount:"Ready to smoke ({count})",sortLabel:"Sort",sortAria:"Sort humidors",reorder:"Reorder",reorderHelp:"Move the humidors into the order you want them shown.",moveUp:"Move {name} up",moveDown:"Move {name} down",up:"Up",down:"Down",byRating:"By rating",unrated:{one:"{count} cigar in stock has no published rating.",other:"{count} cigars in stock have no published rating."},readyEmpty:"Nothing has reached its rest goal yet. Set a goal on a purchase (or a default on the cigar or in Settings) to see it here once it is ready.",readySince:"ready since {date}",goneTitle:"This humidor is no longer in Vitola",goneText:"It was deleted, so the label or tag points nowhere now.",archived:"Archived humidor",allHumidors:"All humidors",missingShelf:"{humidor} has no shelf called \u201C{shelf}\u201D any more; it was renamed or removed. Here is the whole humidor.",labels:"Labels",sticksStat:"sticks",humidityStat:"humidity \xB7 {min}\u2013{max}%",temperatureStat:"temperature",climate:"Climate",noShelf:"No shelf",box:"Box \xB7 {count} of {size}",boxes:"{boxes} boxes \xB7 {count} of {size}",shelf:"Shelf",emptyShelf:"Empty",search:"Find a cigar",foldAll:"Fold all",unfoldAll:"Unfold all",noMatch:"No cigar in stock matches.",cigars:"Cigars",addHere:"Add cigars here"};var Si={left:"About {span} left at your pace",none:"Not smoked from your humidors in the last 12 months, so no pace yet",smokeFirstTitle:"Smoke these first",smokeFirstEmpty:"Nothing is near the end of its window or rested far beyond your usual.",runningOutTitle:"Running out",runningOutEmpty:"Nothing you score high is running low.",sticksLeft:{one:"{count} left",other:"{count} left"},windowEnded:"Window ended {date}",smokeBy:"Smoke by {date}",restedBeyond:"Rested {rested}, you usually smoke it at {usual}",atPace:"about {span} at your pace",lowMark:"at its low-stock mark",youScore:"you score it {score}",more:{one:"{count} more",other:"{count} more"}};var Ci={addPurchase:"Add purchase",editPurchase:"Edit purchase",editHumidor:"Edit humidor",addHumidor:"Add humidor",editCigar:"Edit cigar",climate:"Climate",addToWishlist:"Add to wishlist",settings:"Settings",import:"Import from My Humidor",importCsv:"Import from a CSV file",editPlace:"Edit place",addPlace:"Add place",review:"Review",editReview:"Edit review",logSmoke:"Log a smoke",pick:"What should I smoke?",smoke:"Smoke",print:"Print list",share:"Share as image",humidor:"Humidor",box:"Box",labels:"Labels and tags",count:"Stock count",countHistory:"Past counts",gathering:"Smoking with others",editGathering:"Edit gathering",addCigar:"Add a cigar",supplies:"Supplies",addSupply:"Add supply",editSupply:"Edit supply",reviewDeleted:"This review was deleted.",photoTooLarge:"The photo is too large"};var Ti={pause:"Pause alerts",intro:"The humidity alert stays off until then, and that time is left out of the humidor's figures.",why:"Why",howLong:"How long",hours:"Hours",days:"Days",until:"Until",go:"Pause",change:"Change",resume:"Resume now",line:"Alerts paused until {until} \xB7 {reason}",leftOutDays:{one:"{count} day paused ({reasons}) is left out.",other:"{count} days paused ({reasons}) are left out."},leftOutHours:{one:"{count} hour paused ({reasons}) is left out.",other:"{count} hours paused ({reasons}) are left out."},leftOutShort:"paused time left out",allPaused:"Alerts were paused the whole time, so there is nothing to judge.",steadyDays:{one:"Inside your target for the last day without a break.",other:"Inside your target for the last {count} days without a break."},steadyHours:{one:"Inside your target for the last hour without a break.",other:"Inside your target for the last {count} hours without a break."},inSeasoning:"seasoning",inCalibrating:"calibrating",inCleaning:"cleaning",inOther:"other reason",graph:"paused: {reason}",duringTest:"Pause alerts while the sensor is in the test",startTest:"Start the test",testHelp:"Alerts stay off for 2 days at most. Once you save the calibration, the pause ends 2 hours later, when the sensor has settled in the humidor."};var Ai={addPhoto:"Add photo",removePhoto:"Remove photo",uploading:"Uploading\u2026",previous:"Previous photo",next:"Next photo",couldNotRead:"Could not read the photo"};var Pi=["sv","es","de","fr","nl","it","en-GB"];var xn=globalThis,M=xn.__vitolaI18n??={language:"en",texts:{}},Ri=(i,e)=>{for(let[t,r]of Object.entries(e))i[t]={...i[t],...r}};function Ae(i,e){let t=M.texts[i]??={areas:{},exceptions:{},strings:{}};Ri(t.areas,e.areas),Ri(t.strings,e.strings),Object.assign(t.exceptions,e.exceptions)}var Ei=new Map,$n=i=>{let e=Ei.get(i);return e||Ei.set(i,e=new Intl.PluralRules(i)),e},Mi=i=>Pi.find(e=>e.toLowerCase()===i);function Sn(i){let e=(i||"en").toLowerCase().replace("_","-");return Mi(e)??Mi(e.split("-")[0])??"en"}var ct;function Hi(i){ct=i}function z(i){return i?ut(i.locale?.language||i.language):void 0}function ut(i){let e=Sn(i);if(ct)return ct.use(e);M.language=e}var G=()=>M.language;function Ii(i,e){let t=e.indexOf(".");if(!(t<0))return M.texts[i]?.areas[e.slice(0,t)]?.[e.slice(t+1)]}function Cn(i,e){return e?i.replace(/\{(\w+)\}/g,(t,r)=>{let n=e[r];return n==null?t:String(n)}):i}function ht(i,e){let t=G(),r=Ii(t,i),n=t;if(r===void 0&&t!=="en"&&(r=Ii("en",i),n="en"),r!==void 0){if(typeof r!="string"){let s=Number(e?.count??0),o=$n(n).select(s);r=r[o]??r.other}return Cn(r,e)}}function a(i,e){return ht(i,e)??i}function Oi(i,e){return ht(i,e)}var Ni=i=>i?i.replace(/_/g," ").replace(/^\w/,e=>e.toUpperCase()):"";function E(i,e){return e==null||e===""?"":ht(`enum.${i}.${e}`)??Ni(String(e))}var Tn=4e3,An=15e3,Pn=6e5,Pe=class{constructor(e,t=Tn,r=An,n=Rn){this.loaded=new Set;this.busy=new Set;this.attempts=new Map;this.waits=new Map;this.wanted="en";this.fetch=e,this.patience=t,this.retry=r,this.changed=n}use(e){if(this.wanted=e,e==="en"||this.loaded.has(e)){this.apply(e);return}let t=this.waits.get(e);if(t)return t;if(this.attempts.has(e)){this.apply(e),this.busy.has(e)||this.start(e);return}let r,n=Promise.race([this.start(e),new Promise(s=>r=setTimeout(s,this.patience))]).then(()=>{clearTimeout(r),this.waits.delete(e),this.wanted===e&&this.apply(e)});return this.waits.set(e,n),n}async start(e){let t=(this.attempts.get(e)??0)+1;this.attempts.set(e,t),this.busy.add(e);try{Ae(e,await this.fetch(e,t))}catch(r){console.warn(`Vitola: couldn't load the "${e}" texts, showing English`,r),setTimeout(()=>{this.wanted===e?this.start(e):this.busy.delete(e)},Math.min(this.retry*2**(t-1),Pn));return}this.busy.delete(e),this.loaded.add(e),!this.waits.has(e)&&this.wanted===e&&(this.apply(e),this.changed())}apply(e){M.language=M.texts[e]?e:"en"}};function Rn(){let i=e=>{for(let t of e.querySelectorAll("*"))t.localName.startsWith("vitola-")&&t.requestUpdate?.(),t.shadowRoot&&i(t.shadowRoot)};i(document)}var Li=i=>async(e,t)=>{let r=`${i}-${e}`,n=t>1?`&try=${t}`:"";return(await import(new URL(`./languages/${r}.js?v=${m[r]}${n}`,import.meta.url).href)).default};Ae("en",{areas:{aging:_i,card:wi,common:yi,door:bi,enum:vi,flavor:ki,guestMenu:xi,humidors:$i,pace:Si,panel:Ci,pause:Ti,photos:Ai},exceptions:hi,strings:{drink:mi,guest:fi,photo:pi,picker:gi}});Hi(new Pe(Li("card")));var Di=document.documentElement,Wi=()=>{ut(Di.lang)};new MutationObserver(Wi).observe(Di,{attributeFilter:["lang"]});Wi();function k(i,e){customElements.get(i)||customElements.define(i,e)}var Re=globalThis,Ee=Re.ShadowRoot&&(Re.ShadyCSS===void 0||Re.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,gt=Symbol(),Bi=new WeakMap,he=class{constructor(e,t,r){if(this._$cssResult$=!0,r!==gt)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(Ee&&e===void 0){let r=t!==void 0&&t.length===1;r&&(e=Bi.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),r&&Bi.set(t,e))}return e}toString(){return this.cssText}},Me=i=>new he(typeof i=="string"?i:i+"",void 0,gt),v=(i,...e)=>{let t=i.length===1?i[0]:e.reduce((r,n,s)=>r+(o=>{if(o._$cssResult$===!0)return o.cssText;if(typeof o=="number")return o;throw Error("Value passed to 'css' function must be a 'css' function result: "+o+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(n)+i[s+1],i[0]);return new he(t,i,gt)},Ui=(i,e)=>{if(Ee)i.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of e){let r=document.createElement("style"),n=Re.litNonce;n!==void 0&&r.setAttribute("nonce",n),r.textContent=t.cssText,i.appendChild(r)}},pt=Ee?i=>i:i=>i instanceof CSSStyleSheet?(e=>{let t="";for(let r of e.cssRules)t+=r.cssText;return Me(t)})(i):i;var{is:En,defineProperty:Mn,getOwnPropertyDescriptor:In,getOwnPropertyNames:Hn,getOwnPropertySymbols:On,getPrototypeOf:Nn}=Object,Ie=globalThis,zi=Ie.trustedTypes,Ln=zi?zi.emptyScript:"",Dn=Ie.reactiveElementPolyfillSupport,ge=(i,e)=>i,mt={toAttribute(i,e){switch(e){case Boolean:i=i?Ln:null;break;case Object:case Array:i=i==null?i:JSON.stringify(i)}return i},fromAttribute(i,e){let t=i;switch(e){case Boolean:t=i!==null;break;case Number:t=i===null?null:Number(i);break;case Object:case Array:try{t=JSON.parse(i)}catch{t=null}}return t}},ji=(i,e)=>!En(i,e),Fi={attribute:!0,type:String,converter:mt,reflect:!1,useDefault:!1,hasChanged:ji};Symbol.metadata??=Symbol("metadata"),Ie.litPropertyMetadata??=new WeakMap;var D=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=Fi){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let r=Symbol(),n=this.getPropertyDescriptor(e,r,t);n!==void 0&&Mn(this.prototype,e,n)}}static getPropertyDescriptor(e,t,r){let{get:n,set:s}=In(this.prototype,e)??{get(){return this[t]},set(o){this[t]=o}};return{get:n,set(o){let l=n?.call(this);s?.call(this,o),this.requestUpdate(e,l,r)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??Fi}static _$Ei(){if(this.hasOwnProperty(ge("elementProperties")))return;let e=Nn(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(ge("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(ge("properties"))){let t=this.properties,r=[...Hn(t),...On(t)];for(let n of r)this.createProperty(n,t[n])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[r,n]of t)this.elementProperties.set(r,n)}this._$Eh=new Map;for(let[t,r]of this.elementProperties){let n=this._$Eu(t,r);n!==void 0&&this._$Eh.set(n,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let r=new Set(e.flat(1/0).reverse());for(let n of r)t.unshift(pt(n))}else e!==void 0&&t.push(pt(e));return t}static _$Eu(e,t){let r=t.attribute;return r===!1?void 0:typeof r=="string"?r:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let r of t.keys())this.hasOwnProperty(r)&&(e.set(r,this[r]),delete this[r]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Ui(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,r){this._$AK(e,r)}_$ET(e,t){let r=this.constructor.elementProperties.get(e),n=this.constructor._$Eu(e,r);if(n!==void 0&&r.reflect===!0){let s=(r.converter?.toAttribute!==void 0?r.converter:mt).toAttribute(t,r.type);this._$Em=e,s==null?this.removeAttribute(n):this.setAttribute(n,s),this._$Em=null}}_$AK(e,t){let r=this.constructor,n=r._$Eh.get(e);if(n!==void 0&&this._$Em!==n){let s=r.getPropertyOptions(n),o=typeof s.converter=="function"?{fromAttribute:s.converter}:s.converter?.fromAttribute!==void 0?s.converter:mt;this._$Em=n;let l=o.fromAttribute(t,s.type);this[n]=l??this._$Ej?.get(n)??l,this._$Em=null}}requestUpdate(e,t,r,n=!1,s){if(e!==void 0){let o=this.constructor;if(n===!1&&(s=this[e]),r??=o.getPropertyOptions(e),!((r.hasChanged??ji)(s,t)||r.useDefault&&r.reflect&&s===this._$Ej?.get(e)&&!this.hasAttribute(o._$Eu(e,r))))return;this.C(e,t,r)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:r,reflect:n,wrapped:s},o){r&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,o??t??this[e]),s!==!0||o!==void 0)||(this._$AL.has(e)||(this.hasUpdated||r||(t=void 0),this._$AL.set(e,t)),n===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[n,s]of this._$Ep)this[n]=s;this._$Ep=void 0}let r=this.constructor.elementProperties;if(r.size>0)for(let[n,s]of r){let{wrapped:o}=s,l=this[n];o!==!0||this._$AL.has(n)||l===void 0||this.C(n,void 0,s,l)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(r=>r.hostUpdate?.()),this.update(t)):this._$EM()}catch(r){throw e=!1,this._$EM(),r}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(e){}firstUpdated(e){}};D.elementStyles=[],D.shadowRootOptions={mode:"open"},D[ge("elementProperties")]=new Map,D[ge("finalized")]=new Map,Dn?.({ReactiveElement:D}),(Ie.reactiveElementVersions??=[]).push("2.1.2");var _t=globalThis,Vi=i=>i,He=_t.trustedTypes,Gi=He?He.createPolicy("lit-html",{createHTML:i=>i}):void 0,wt="$lit$",W=`lit$${Math.random().toFixed(9).slice(2)}$`,yt="?"+W,Wn=`<${yt}>`,Y=document,me=()=>Y.createComment(""),fe=i=>i===null||typeof i!="object"&&typeof i!="function",bt=Array.isArray,Zi=i=>bt(i)||typeof i?.[Symbol.iterator]=="function",ft=`[ 	
\f\r]`,pe=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Ki=/-->/g,qi=/>/g,K=RegExp(`>|${ft}(?:([^\\s"'>=/]+)(${ft}*=${ft}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Yi=/'/g,Ji=/"/g,Qi=/^(?:script|style|textarea|title)$/i,vt=i=>(e,...t)=>({_$litType$:i,strings:e,values:t}),c=vt(1),Ko=vt(2),qo=vt(3),I=Symbol.for("lit-noChange"),h=Symbol.for("lit-nothing"),Xi=new WeakMap,q=Y.createTreeWalker(Y,129);function er(i,e){if(!bt(i)||!i.hasOwnProperty("raw"))throw Error("invalid template strings array");return Gi!==void 0?Gi.createHTML(e):e}var tr=(i,e)=>{let t=i.length-1,r=[],n,s=e===2?"<svg>":e===3?"<math>":"",o=pe;for(let l=0;l<t;l++){let d=i[l],u,g,p=-1,y=0;for(;y<d.length&&(o.lastIndex=y,g=o.exec(d),g!==null);)y=o.lastIndex,o===pe?g[1]==="!--"?o=Ki:g[1]!==void 0?o=qi:g[2]!==void 0?(Qi.test(g[2])&&(n=RegExp("</"+g[2],"g")),o=K):g[3]!==void 0&&(o=K):o===K?g[0]===">"?(o=n??pe,p=-1):g[1]===void 0?p=-2:(p=o.lastIndex-g[2].length,u=g[1],o=g[3]===void 0?K:g[3]==='"'?Ji:Yi):o===Ji||o===Yi?o=K:o===Ki||o===qi?o=pe:(o=K,n=void 0);let f=o===K&&i[l+1].startsWith("/>")?" ":"";s+=o===pe?d+Wn:p>=0?(r.push(u),d.slice(0,p)+wt+d.slice(p)+W+f):d+W+(p===-2?l:f)}return[er(i,s+(i[t]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),r]},_e=class i{constructor({strings:e,_$litType$:t},r){let n;this.parts=[];let s=0,o=0,l=e.length-1,d=this.parts,[u,g]=tr(e,t);if(this.el=i.createElement(u,r),q.currentNode=this.el.content,t===2||t===3){let p=this.el.content.firstChild;p.replaceWith(...p.childNodes)}for(;(n=q.nextNode())!==null&&d.length<l;){if(n.nodeType===1){if(n.hasAttributes())for(let p of n.getAttributeNames())if(p.endsWith(wt)){let y=g[o++],f=n.getAttribute(p).split(W),w=/([.?@])?(.*)/.exec(y);d.push({type:1,index:s,name:w[2],strings:f,ctor:w[1]==="."?Ne:w[1]==="?"?Le:w[1]==="@"?De:X}),n.removeAttribute(p)}else p.startsWith(W)&&(d.push({type:6,index:s}),n.removeAttribute(p));if(Qi.test(n.tagName)){let p=n.textContent.split(W),y=p.length-1;if(y>0){n.textContent=He?He.emptyScript:"";for(let f=0;f<y;f++)n.append(p[f],me()),q.nextNode(),d.push({type:2,index:++s});n.append(p[y],me())}}}else if(n.nodeType===8)if(n.data===yt)d.push({type:2,index:s});else{let p=-1;for(;(p=n.data.indexOf(W,p+1))!==-1;)d.push({type:7,index:s}),p+=W.length-1}s++}}static createElement(e,t){let r=Y.createElement("template");return r.innerHTML=e,r}};function J(i,e,t=i,r){if(e===I)return e;let n=r!==void 0?t._$Co?.[r]:t._$Cl,s=fe(e)?void 0:e._$litDirective$;return n?.constructor!==s&&(n?._$AO?.(!1),s===void 0?n=void 0:(n=new s(i),n._$AT(i,t,r)),r!==void 0?(t._$Co??=[])[r]=n:t._$Cl=n),n!==void 0&&(e=J(i,n._$AS(i,e.values),n,r)),e}var Oe=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:r}=this._$AD,n=(e?.creationScope??Y).importNode(t,!0);q.currentNode=n;let s=q.nextNode(),o=0,l=0,d=r[0];for(;d!==void 0;){if(o===d.index){let u;d.type===2?u=new ie(s,s.nextSibling,this,e):d.type===1?u=new d.ctor(s,d.name,d.strings,this,e):d.type===6&&(u=new We(s,this,e)),this._$AV.push(u),d=r[++l]}o!==d?.index&&(s=q.nextNode(),o++)}return q.currentNode=Y,n}p(e){let t=0;for(let r of this._$AV)r!==void 0&&(r.strings!==void 0?(r._$AI(e,r,t),t+=r.strings.length-2):r._$AI(e[t])),t++}},ie=class i{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,r,n){this.type=2,this._$AH=h,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=r,this.options=n,this._$Cv=n?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=J(this,e,t),fe(e)?e===h||e==null||e===""?(this._$AH!==h&&this._$AR(),this._$AH=h):e!==this._$AH&&e!==I&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):Zi(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==h&&fe(this._$AH)?this._$AA.nextSibling.data=e:this.T(Y.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:r}=e,n=typeof r=="number"?this._$AC(e):(r.el===void 0&&(r.el=_e.createElement(er(r.h,r.h[0]),this.options)),r);if(this._$AH?._$AD===n)this._$AH.p(t);else{let s=new Oe(n,this),o=s.u(this.options);s.p(t),this.T(o),this._$AH=s}}_$AC(e){let t=Xi.get(e.strings);return t===void 0&&Xi.set(e.strings,t=new _e(e)),t}k(e){bt(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,r,n=0;for(let s of e)n===t.length?t.push(r=new i(this.O(me()),this.O(me()),this,this.options)):r=t[n],r._$AI(s),n++;n<t.length&&(this._$AR(r&&r._$AB.nextSibling,n),t.length=n)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let r=Vi(e).nextSibling;Vi(e).remove(),e=r}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},X=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,r,n,s){this.type=1,this._$AH=h,this._$AN=void 0,this.element=e,this.name=t,this._$AM=n,this.options=s,r.length>2||r[0]!==""||r[1]!==""?(this._$AH=Array(r.length-1).fill(new String),this.strings=r):this._$AH=h}_$AI(e,t=this,r,n){let s=this.strings,o=!1;if(s===void 0)e=J(this,e,t,0),o=!fe(e)||e!==this._$AH&&e!==I,o&&(this._$AH=e);else{let l=e,d,u;for(e=s[0],d=0;d<s.length-1;d++)u=J(this,l[r+d],t,d),u===I&&(u=this._$AH[d]),o||=!fe(u)||u!==this._$AH[d],u===h?e=h:e!==h&&(e+=(u??"")+s[d+1]),this._$AH[d]=u}o&&!n&&this.j(e)}j(e){e===h?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},Ne=class extends X{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===h?void 0:e}},Le=class extends X{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==h)}},De=class extends X{constructor(e,t,r,n,s){super(e,t,r,n,s),this.type=5}_$AI(e,t=this){if((e=J(this,e,t,0)??h)===I)return;let r=this._$AH,n=e===h&&r!==h||e.capture!==r.capture||e.once!==r.once||e.passive!==r.passive,s=e!==h&&(r===h||n);n&&this.element.removeEventListener(this.name,this,r),s&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},We=class{constructor(e,t,r){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=r}get _$AU(){return this._$AM._$AU}_$AI(e){J(this,e)}},ir={M:wt,P:W,A:yt,C:1,L:tr,R:Oe,D:Zi,V:J,I:ie,H:X,N:Le,U:De,B:Ne,F:We},Bn=_t.litHtmlPolyfillSupport;Bn?.(_e,ie),(_t.litHtmlVersions??=[]).push("3.3.3");var rr=(i,e,t)=>{let r=t?.renderBefore??e,n=r._$litPart$;if(n===void 0){let s=t?.renderBefore??null;r._$litPart$=n=new ie(e.insertBefore(me(),s),s,void 0,t??{})}return n._$AI(i),n};var kt=globalThis,A=class extends D{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=rr(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return I}};A._$litElement$=!0,A.finalized=!0,kt.litElementHydrateSupport?.({LitElement:A});var Un=kt.litElementPolyfillSupport;Un?.({LitElement:A});(kt.litElementVersions??=[]).push("4.2.2");var xt=i=>!!i?.read_only,nr=(i,e,t)=>!xt(i)||e!=null&&e===t;var sr=(i,e)=>i.name.localeCompare(e.name,void 0,{sensitivity:"base",numeric:!0});function or(i,e){let t=e.humidor_sort??"custom";return t==="name"?[...i].sort(sr):t==="size"?[...i].sort((r,n)=>{let s=r.capacity??null,o=n.capacity??null;return s!==o?s==null?1:o==null?-1:o-s:sr(r,n)}):zn(i,e.humidor_order??[])}function zn(i,e){let t=new Map(e.map((n,s)=>[n,s])),r=(n,s)=>t.get(n.id)??e.length+s;return i.map((n,s)=>({h:n,key:r(n,s)})).sort((n,s)=>n.key-s.key).map(({h:n})=>n)}function O(i){return i?.band_photo_id??i?.photo_ids?.[0]}var $t=8*1024*1024,B={data:i=>i.callWS({type:"vitola/data"}),subscribe:(i,e)=>i.connection.subscribeMessage(e,{type:"vitola/subscribe"}),create:(i,e,t)=>i.callWS({type:"vitola/create",record_type:e,values:t}),update:(i,e,t,r)=>i.callWS({type:"vitola/update",record_type:e,record_id:t,values:r}),remove:(i,e,t)=>i.callWS({type:"vitola/delete",record_type:e,record_id:t}),addPurchase:(i,e,t,r)=>i.callWS({type:"vitola/add_purchase",purchase:e,placements:t,...r?{new_cigar:r}:{}}),addOrder:(i,e)=>i.callWS({type:"vitola/add_order",lines:e}),move:(i,e,t,r,n,s,o)=>i.callWS({type:"vitola/move",holding_id:e,humidor_id:t,shelf:r,compartment:n,quantity:s,boxed:o}),takeOut:(i,e,t,r,n)=>i.callWS({type:"vitola/remove",holding_id:e,quantity:t,reason:r,...n?{to:n}:{}}),adjust:(i,e,t)=>i.callWS({type:"vitola/adjust",holding_id:e,quantity:t}),logReview:(i,e,t={})=>i.callWS({type:"vitola/log_review",review:e,...t}),conditions:(i,e)=>i.callWS({type:"vitola/conditions",...e}),where:(i,e)=>i.callWS({type:"vitola/where",...e?{started_at:e}:{}}),myLocation:i=>i.callWS({type:"vitola/my_location"}),smokeStart:(i,e)=>i.callWS({type:"vitola/smoke/start",...e}),smokeUpdate:(i,e,t)=>i.callWS({type:"vitola/smoke/update",session_id:e,values:t}),smokeMark:(i,e,t)=>i.callWS({type:"vitola/smoke/mark",session_id:e,third:t}),smokeFinish:(i,e,t)=>i.callWS({type:"vitola/smoke/finish",session_id:e,...t!=null?{duration_min:t}:{}}),smokeCancel:(i,e)=>i.callWS({type:"vitola/smoke/cancel",session_id:e}),settings:(i,e)=>i.callWS({type:"vitola/settings",values:e}),stats:(i,e)=>i.callWS({type:"vitola/stats",period:e}),statsCalendar:(i,e,t)=>i.callWS({type:"vitola/stats_calendar",period:e,...t!=null?{year:t}:{}}),tagLink:(i,e,t,r=!0)=>i.callWS({type:"vitola/tag_link",tag_id:e,target:t,open_on_phone:r}),readLink:(i,e)=>i.callWS({type:"vitola/read_link",url:e}),linkImage:(i,e)=>i.callWS({type:"vitola/link_image",url:e}),bandScanStatus:i=>i.callWS({type:"vitola/band_scan_status"}),scanBand:(i,e)=>i.callWS({type:"vitola/scan_band",photo_id:e}),importStart:i=>i.callWS({type:"vitola/import/start"}),importPreview:(i,e)=>i.callWS({type:"vitola/import/preview",session:e}),importCommit:(i,e,t)=>i.callWS({type:"vitola/import/commit",session:e,...t}),importCancel:(i,e)=>i.callWS({type:"vitola/import/cancel",session:e}),csvPreview:(i,e,t,r)=>i.callWS({type:"vitola/import/csv_preview",session:e,...t?{mapping:t}:{},options:r??{}}),csvCommit:(i,e,t)=>i.callWS({type:"vitola/import/csv_commit",session:e,...t}),importUndo:(i,e)=>i.callWS({type:"vitola/import/undo",import_id:e}),async importFile(i,e,t,r,n=t.name){for(let s=0;s<t.size||s===0;s+=$t){let o=t.slice(s,s+$t),l=`/api/vitola/import/${e}?name=${encodeURIComponent(n)}&offset=${s}`,d=await i.fetchWithAuth(l,{method:"POST",body:o});if(!d.ok){let u=await d.json().catch(()=>({}));throw ar(u,u.message||d.statusText)}if(r(Math.min(s+$t,t.size)),t.size===0)break}},async download(i,e){let{path:t}=await i.callWS({type:"auth/sign_path",path:`/api/vitola/export/${e}`,expires:60}),r=document.createElement("a");r.href=t,r.download="",document.body.appendChild(r),r.click(),r.remove()},async upload(i,e,t,r="photo.jpg"){let n=new FormData;n.append("file",e,r),n.append("kind",t);let s=await i.fetchWithAuth("/api/vitola/photos",{method:"POST",body:n});if(!s.ok){let o=await s.json().catch(()=>({}));throw ar(o,o.message||(s.status===413?a("panel.photoTooLarge"):s.statusText))}return s.json()}},Be=class{constructor(e){this.data=e;this.humidors=new Map;this.stores=new Map;this.cigars=new Map;this.purchases=new Map;this.places=new Map;this.reviews=new Map;this.photos=new Map;this.holdings=new Map;e.humidors.forEach(t=>this.humidors.set(t.id,t)),e.stores.forEach(t=>this.stores.set(t.id,t)),e.cigars.forEach(t=>this.cigars.set(t.id,t)),e.purchases.forEach(t=>this.purchases.set(t.id,t)),e.places.forEach(t=>this.places.set(t.id,t)),e.reviews.forEach(t=>this.reviews.set(t.id,t)),e.photos.forEach(t=>this.photos.set(t.id,t)),e.holdings.forEach(t=>this.holdings.set(t.id,t))}get settings(){return this.data.settings}get readOnly(){return xt(this.data.access)}canEditReview(e,t){return nr(this.data.access,e.smoked_by,t)}shownHumidors(){return or(this.data.humidors.filter(e=>!e.archived),this.settings)}reviewsOf(e){return this.data.reviews.filter(t=>!e||t.cigar_id===e).sort((t,r)=>r.started_at.localeCompare(t.started_at))}averageScore(e){let t=e.filter(r=>r.score!=null&&r.cigar_id);return t.length?t.reduce((r,n)=>r+(n.score??0),0)/t.length:null}get flavorGroups(){let e=Object.entries(this.data.flavor_wheel),t=this.settings.custom_flavors;return t.length?[...e,["mine",t]]:e}cigarOf(e){let t=this.purchases.get(e.purchase_id);return t?this.cigars.get(t.cigar_id):void 0}holdingsIn(e){return this.data.holdings.filter(t=>t.humidor_id===e)}holdingsOf(e){return this.data.holdings.filter(t=>this.cigarOf(t)?.id===e)}stock(e){return this.holdingsOf(e).reduce((t,r)=>t+r.quantity,0)}sessionsFor(e){return(this.data.sessions??[]).filter(t=>t.smoked_by==null||t.smoked_by===e)}defaultPlace(e){let t=this.data.places.filter(l=>l.is_home),r=l=>t.find(d=>d.id===l.place_id),n=this.reviewsOf(),s=n.find(l=>l.smoked_by===e&&r(l)),o=n.find(l=>r(l));return s&&r(s)||o&&r(o)||t.find(l=>l.setting==="indoor")||t[0]}};function ar(i,e){let t=new Error(e);for(let r of["translation_domain","translation_key","translation_placeholders"])i?.[r]!==void 0&&(t[r]=i[r]);return t}function St(i,e){let t=e.indexOf(".");return t<0?M.texts[i]?.exceptions[e]:M.texts[i]?.strings[e.slice(0,t)]?.[e.slice(t+1)]}var Ue=i=>!!i&&typeof i=="object"&&typeof i.key=="string";function Ct(i){if(i==null)return"";if(Ue(i))return F(i);if(typeof i=="object"&&Array.isArray(i.items)){let e=i;return e.items.map(Ct).join(e.sep??"; ")}return String(i)}function F(i){let e=St(G(),i.key)??St("en",i.key);if(e===void 0)return i.key;i.key.includes(".")||(e=e.replace(/\.$/,""));let t=i.params??{};return e.replace(/\{(\w+)\}/g,(r,n)=>n in t?Ct(t[n]):r)}function we(i){if(i&&typeof i=="object"){let e=i;if(e.translation_domain==="vitola"&&e.translation_key&&St("en",e.translation_key)!==void 0)return F({key:e.translation_key,params:e.translation_placeholders});if("message"in e)return String(e.message)}return String(i)}var ye=i=>Ct(i);function Tt(i){let e=Ue(i)?i.params?.parts:void 0;if(!Ue(i)||!Array.isArray(e?.items))return ye(i);let t=e.items.filter(r=>!(Ue(r)&&r.key.startsWith("picker.scored")));return F({...i,params:{...i.params,parts:{...e,items:t}}})}var R=i=>i?[i.brand,i.line,i.vitola_name].filter(Boolean).join(" "):a("common.unknownCigar"),ze=(i,e)=>(e?.published_rating??-1)-(i?.published_rating??-1);var lr=(i,e)=>{let t=10**e;return Math.round(i*t)/t};function dr(i,e,t){if(e==null)return"";try{return new Intl.NumberFormat(i.locale?.language||i.language,{style:"currency",currency:t||i.config.currency||"USD"}).format(e)}catch{return`${e} ${t??""}`.trim()}}function Fe(i,e){return e?new Date(e+"T00:00:00").toLocaleDateString(i.locale?.language||i.language,{year:"numeric",month:"short",day:"numeric"}):""}var je=()=>{let i=new Date,e=t=>String(t).padStart(2,"0");return`${i.getFullYear()}-${e(i.getMonth()+1)}-${e(i.getDate())}`};var Fn={temperature:"common.conditionTemperature",humidity:"common.conditionHumidity",dew_point:"common.conditionDewPoint",wind_speed:"common.conditionWindSpeed",wind_gust:"common.conditionWindGust",condition:"common.conditionCondition",pm25:"common.conditionPm25",voc:"common.conditionVoc",co2:"common.conditionCo2",humidor_humidity_7d:"common.conditionHumidorHumidity7d"},Ta=Object.keys(Fn);var jn=()=>new Intl.NumberFormat(G(),{style:"percent"}).formatToParts(0).filter(i=>i.type==="literal"||i.type==="percentSign").map(i=>i.value).join(""),cr=i=>i==="%"?jn():i.startsWith("\xB0")?i:` ${i}`;var Vn=14,ur=30,Gn=864e5,N=i=>new Date(i+"T00:00:00"),Ve=i=>`${i.getFullYear()}-${String(i.getMonth()+1).padStart(2,"0")}-${String(i.getDate()).padStart(2,"0")}`,At=(i,e)=>Math.round((e.getTime()-i.getTime())/Gn),gr=()=>N(Ve(new Date));function pr(i,e,t){if(t==="days"||t==="weeks"){let l=new Date(i);return l.setDate(l.getDate()+e*(t==="weeks"?7:1)),l}let r=i.getMonth()+e*(t==="years"?12:1),n=i.getFullYear()+Math.floor(r/12),s=r%12,o=new Date(n,s+1,0).getDate();return new Date(n,s,Math.min(i.getDate(),o))}var ne=i=>i.into_humidor_on||i.received_on||i.ordered_on||i.created_at.slice(0,10);function Pt(i){return i.aging_goal?Ve(pr(N(ne(i)),i.aging_goal,i.aging_goal_unit||"months")):null}function Kn(i){if(i.smoke_by)return i.smoke_by;if(!i.smoke_window)return null;let e=Pt(i)??ne(i);return Ve(pr(N(e),i.smoke_window,i.smoke_window_unit||"years"))}function qn(i,e=gr()){let t=N(Ve(e)),r=Kn(i);if(!r)return null;if(t>N(r))return"past";let n=At(N(Pt(i)??ne(i)),N(r)),s=n>=3*ur?ur:Math.floor(Math.max(0,n)/3);return At(t,N(r))<=s?"closing":null}function Ge(i){let e=qn(i);if(e)return e;let t=Pt(i);if(!t)return null;let r=gr();return r>=N(t)?"ready":At(N(ne(i)),r)<Vn?"fresh":"resting"}var hr={days:"aging.days",weeks:"aging.weeks",months:"aging.months",years:"aging.years"};function re(i,e){if(hr[e])return a(hr[e],{count:i});let t=e.replace(/s$/,"");return`${i} ${i===1?t:e}`}function Ke(i){if(i>=365){let e=Math.floor(i/365),t=Math.floor((i-e*365)/30.44);return t?a("aging.yearsMonths",{years:re(e,"years"),months:re(t,"months")}):re(e,"years")}return i>=60?re(Math.floor(i/30.44),"months"):i>=14?re(Math.floor(i/7),"weeks"):re(i,"days")}function mr(i){return i?c`<span class="aging ${i}">${E("agingState",i)}</span>`:h}function fr(i){for(let e of["past","closing","ready","resting","fresh"])if(i.includes(e))return e;return null}var Rt=["both","published","yours","none"];function be(i,e="both"){return Rt.includes(i.scores)?i.scores:e}var qe=i=>i==="both"||i==="published",se=i=>i==="both"||i==="yours",x=i=>i!==!1;function Et(i){return be(i,i.show_ratings===!0?"both":"none")}function Ye(i){return{humidity:x(i.show_humidity??i.show_climate),temperature:x(i.show_temperature??i.show_climate)}}var ve=["sticks","cigars","smokes","average","value"];function ke(i){return ve.filter(e=>x(i[`show_${e}`]??i.show_tiles))}var Je="/vitola";function Mt(i){switch(i.view){case"humidors":return"";case"cigar":return`/cigar/${i.id}`;case"purchase":return i.wishlistId?`/purchase/wishlist/${i.wishlistId}`:i.cigarId?`/purchase/cigar/${i.cigarId}`:i.humidorId?`/purchase/humidor/${i.humidorId}`:"/purchase";case"purchase-edit":return`/purchase/${i.id}/edit`;case"humidor-form":return i.id?`/humidor/${i.id}`:"/humidor/new";case"climate":return`/humidor/${i.id}/climate`;case"cigar-form":return`/cigar/${i.id}/edit`;case"compare":return`/cigar/${i.cigarId}/compare`;case"journal":return"/journal";case"stats":return"/stats";case"year":return`/stats/year${i.year?`/${i.year}`:""}${i.year&&i.share?"/share":""}`;case"wishlist":return"/wishlist";case"wishlist-add":return"/wishlist/add";case"settings":return"/settings";case"import":return"/settings/import";case"import-csv":return"/settings/import-csv";case"place-form":return i.id?`/place/${i.id}`:"/place/new";case"review":return`/review/${i.id}`;case"pick":return"/pick";case"smoke":return`/smoke/${i.id}`;case"print":return"/print";case"guest":return"/guest";case"share":return i.reviewId?`/review/${i.reviewId}/share`:`/cigar/${i.cigarId}/share`;case"count":return`/count/${i.id}`;case"count-history":return`/counts/${i.humidorId}`;case"gathering":return`/gathering/${i.id}`;case"gathering-form":return`/gathering/${i.id}/edit`;case"supplies":return"/supplies";case"supply-form":return i.id?`/supplies/${i.id}`:"/supplies/new";case"blind-form":return"/blind/new";case"review-form":return i.id?`/review/${i.id}/edit`:i.gatheringId?`/review/new/gathering/${i.gatheringId}`:i.holdingId?`/review/new/holding/${i.holdingId}`:i.purchaseId?`/review/new/purchase/${i.purchaseId}${i.humidorId?`/${i.humidorId}`:""}`:i.cigarId?`/review/new/cigar/${i.cigarId}`:"/review/new";case"humidor":return`/humidors/${i.id}${i.shelf!=null?`/shelf/${encodeURIComponent(i.shelf)}`:""}`;case"box":return`/box/${i.id}${i.smoke?"/smoke":""}`;case"labels":return i.humidorId?`/labels/humidor/${i.humidorId}`:"/labels"}}function S(i,e,t=!1){let r=Je+Mt(e);t?history.replaceState(history.state,"",r):history.pushState({vitola:!0},"",r),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:t}}))}var _r=v`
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
`;var Yn=24*3600,Jn=12*3600*1e3,It=new Map;function wr(i,e,t){let r=`/api/vitola/photos/${e}${t==="thumb"?"/thumb":""}`,n=It.get(r);if(n&&Date.now()-n.at<Jn)return n.url;let s=i.callWS({type:"auth/sign_path",path:r,expires:Yn}).then(o=>o.path);return s.catch(()=>It.delete(r)),It.set(r,{at:Date.now(),url:s}),s}var Xn=/image\/avif/i,Zn=15*1024*1024;async function Qn(i){if(!Xn.test(i.type)&&i.size<=Zn)return i;try{return await es(i)}catch{return i}}async function es(i){let e=await createImageBitmap(i),t=Math.min(1,3e3/Math.max(e.width,e.height)),r=document.createElement("canvas");return r.width=Math.round(e.width*t),r.height=Math.round(e.height*t),r.getContext("2d").drawImage(e,0,0,r.width,r.height),new Promise((n,s)=>r.toBlob(o=>o?n(o):s(new Error(a("photos.couldNotRead"))),"image/jpeg",.9))}var yr="600px",br=new WeakMap,Xe;function ts(i,e){if(typeof IntersectionObserver>"u")return e();Xe??=new IntersectionObserver(t=>{for(let r of t)r.isIntersecting&&(Xe.unobserve(r.target),br.get(r.target)?.())},{rootMargin:yr,scrollMargin:yr}),br.set(i,e),Xe.observe(i)}var Ht=class extends A{constructor(){super(...arguments);this.size="thumb";this._src="";this._full="";this._near=!1;this._loaded=""}static{this.properties={hass:{attribute:!1},photoId:{attribute:!1},size:{},_src:{state:!0},_full:{state:!0},_near:{state:!0}}}connectedCallback(){super.connectedCallback(),this._near||ts(this,()=>this._near=!0)}disconnectedCallback(){super.disconnectedCallback(),Xe?.unobserve(this)}willUpdate(){this._near&&this.photoId&&this._loaded!==this.photoId&&(this._loaded=this.photoId,this._src="",wr(this.hass,this.photoId,this.size).then(t=>this._src=t).catch(()=>{}))}async open(){this._full=await wr(this.hass,this.photoId,"full")}render(){return c`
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
  `}};k("vitola-photo",Ht);var Ot=class extends A{constructor(){super(...arguments);this.photoIds=[];this._at=0}static{this.properties={hass:{attribute:!1},photoIds:{attribute:!1},_at:{state:!0}}}get strip(){return this.renderRoot.querySelector(".strip")}scrolled(){let t=this.strip;t?.clientWidth&&(this._at=Math.round(Math.abs(t.scrollLeft)/t.clientWidth))}step(t){let r=this.strip;r?.scrollBy({left:t*r.clientWidth,behavior:"smooth"})}render(){let t=this.photoIds;if(!t.length)return h;let r=t.length>1;return c`
      <div class="strip" @scroll=${this.scrolled}>
        ${t.map(n=>c`<vitola-photo size="full" .hass=${this.hass} .photoId=${n}></vitola-photo>`)}
      </div>
      ${r?c`<span class="count" aria-hidden="true">${this._at+1} / ${t.length}</span>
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
  `}};k("vitola-hero",Ot);var Nt=class extends A{constructor(){super(...arguments);this.photoIds=[];this.kind="smoke";this.editable=!1;this.max=0;this.addLabel="";this._busy=0;this._error=""}static{this.properties={hass:{attribute:!1},photoIds:{attribute:!1},kind:{},editable:{type:Boolean},max:{type:Number},addLabel:{},_busy:{state:!0},_error:{state:!0}}}emit(t){this.photoIds=t,this.dispatchEvent(new CustomEvent("photos-changed",{detail:t}))}async picked(t){let r=t.target,n=[...r.files??[]];this.max&&(n=n.slice(0,Math.max(0,this.max-this.photoIds.length))),r.value="",this._error="";for(let s of n){this._busy++;try{let o=await B.upload(this.hass,await Qn(s),this.kind,s.name);this.emit([...this.photoIds,o.id])}catch(o){this._error=we(o)}finally{this._busy--}}}render(){return!this.editable&&!this.photoIds.length?h:c`
      <div class="grid">
        ${this.photoIds.map(t=>c`<div class="cell">
            <vitola-photo .hass=${this.hass} .photoId=${t}></vitola-photo>
            ${this.editable?c`<button class="remove" aria-label=${a("photos.removePhoto")} @click=${()=>this.emit(this.photoIds.filter(r=>r!==t))}>✕</button>`:h}
          </div>`)}
        ${this._busy?c`<div class="cell busy muted">${a("photos.uploading")}</div>`:h}
        ${this.editable&&!(this.max&&this.photoIds.length+this._busy>=this.max)?c`<label class="cell add">
              <input type="file" accept="image/*" ?multiple=${this.max!==1} @change=${this.picked} />
              <svg viewBox="0 0 24 24"><path d="M4,4H7L9,2H15L17,4H20A2,2 0 0,1 22,6V18A2,2 0 0,1 20,20H4A2,2 0 0,1 2,18V6A2,2 0 0,1 4,4M12,7A5,5 0 0,0 7,12A5,5 0 0,0 12,17A5,5 0 0,0 17,12A5,5 0 0,0 12,7M12,9A3,3 0 0,1 15,12A3,3 0 0,1 12,15A3,3 0 0,1 9,12A3,3 0 0,1 12,9Z" /></svg>
              <span>${this.addLabel||a("photos.addPhoto")}</span>
            </label>`:h}
      </div>
      ${this._error?c`<div class="error-box">${this._error}</div>`:h}
    `}static{this.styles=[_r,v`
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
    `]}};k("vitola-photos",Nt);function is(i,e){let t=Number(i.score_scale)||100,r=lr(e*t/100,t===100?0:1);return[String(r),t===100?a("common.badgePoints"):a("common.badgeOf",{scale:t})]}function oe(i,e){let t=e.cigar?.published_rating,r=e.yours;if(t==null&&r==null)return h;let n=t==null?"":[a("common.badgePublished"),e.cigar?.published_rating_source,e.cigar?.published_rating_year].filter(Boolean).join(" \xB7 ");return c`<span class="badges">
    ${t!=null?c`<span class="badge small pub" title=${n} aria-label=${`${n} ${t}`}
          ><b>${t}</b><i aria-hidden="true">${a("common.badgeMarkPublished")}</i></span
        >`:h}
    ${r!=null?(()=>{let[s]=is(i,r),o=a("common.badgeYours");return c`<span class="badge small mine" title=${o} aria-label=${`${o} ${s}`}
            ><b>${s}</b><i aria-hidden="true">${a("common.badgeMarkYours")}</i></span
          >`})():h}
  </span>`}var L=v`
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
`;var Ze=new Set,xe,ae="",Z,vr,Q=i=>i?.code==="not_loaded"||i?.code==="unknown_command"?a("card.notSetUp"):we(i);async function kr(i){try{xe=new Be(await B.data(i)),ae=""}catch(e){await z(i),ae=Q(e)}Ze.forEach(e=>e(xe,ae))}function Qe(i,e){return Ze.add(e),(xe||ae)&&e(xe,ae),Z||(Z=B.subscribe(i,()=>{window.clearTimeout(vr),vr=window.setTimeout(()=>kr(i),200)}),Z.catch(()=>Z=void 0),kr(i)),()=>{Ze.delete(e),!Ze.size&&Z&&(Z.then(t=>t()).catch(()=>{}),Z=void 0,xe=void 0,ae="")}}function Lt(i,e,t,r=!0){let n=(s,o)=>{s.preventDefault(),S(i,o)};return c`<div class="head">
    ${t?c`<a class="title" href=${Je+Mt(t)} @click=${s=>n(s,t)}>${e}</a>`:c`<div class="title">${e}</div>`}
    ${r?c`<a class="open" href=${Je} title=${a("card.openVitola")} @click=${s=>n(s,{view:"humidors"})}>Vitola</a>`:h}
  </div>`}var Dt=v`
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
`,Wt=v`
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
`,$=class extends A{constructor(){super(...arguments);this._error=""}static{this.properties={hass:{attribute:!1},_config:{state:!0},_index:{state:!0},_error:{state:!0}}}titleRoute(t){}setConfig(t){if(!t)throw new Error(a("card.invalidConfig"));this._config={show_photos:!0,...this.defaults(),...t}}getGridOptions(){return{columns:6,min_columns:4,rows:"auto"}}connectedCallback(){super.connectedCallback(),this.hass&&this.start()}disconnectedCallback(){super.disconnectedCallback(),this._detach?.(),this._detach=void 0}scheduleUpdate(){let t=z(this.hass);return t?t.then(()=>super.scheduleUpdate()):super.scheduleUpdate()}updated(t){t.has("hass")&&this.hass&&!this._detach&&this.start()}start(){this._detach||(this._detach=Qe(this.hass,(t,r)=>{this._index=t,this._error=r,t&&this.indexChanged()}))}indexChanged(){}thumb(t){return this._config.show_photos===!1?h:t?c`<vitola-photo class="thumb" .hass=${this.hass} .photoId=${t}></vitola-photo>`:c`<span class="thumb blank"></span>`}badges(t,r,n){let s=be(this._config);return oe(t.settings,{cigar:qe(s)?r:void 0,yours:se(s)?n:null})}render(){if(!this._config)return h;let t=this._error?c`<div class="muted">${this._error}</div>`:this._index?this.body(this._index):c`<div class="muted">${a("common.loading")}</div>`;return c`<ha-card>
      ${Lt(this,this._config.title||this.defaultTitle(),this._index&&this.titleRoute(this._index),x(this._config.show_link))}
      ${t}
    </ha-card>`}static{this.styles=[Dt,Wt,v`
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
  `]}},T=class extends A{constructor(){super(...arguments);this._error=""}static{this.properties={hass:{attribute:!1},_config:{state:!0},_index:{state:!0},_error:{state:!0}}}setConfig(t){this._config=t}disconnectedCallback(){super.disconnectedCallback(),this._detach?.(),this._detach=void 0}scheduleUpdate(){let t=z(this.hass);return t?t.then(()=>super.scheduleUpdate()):super.scheduleUpdate()}updated(){this.hass&&!this._detach&&(this._detach=Qe(this.hass,(t,r)=>{this._index=t,this._error=r}))}change(t){let r={...this._config,...t};for(let[n,s]of Object.entries(t))(s===void 0||s===""||Array.isArray(s)&&!s.length)&&delete r[n];this._config=r,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:r},bubbles:!0,composed:!0}))}humidors(){return this._index?.shownHumidors()??[]}text(t,r,n){return c`<label class="field">
      ${r}
      <input
        .value=${this._config[t]??""}
        placeholder=${n}
        @input=${s=>this.change({[t]:s.target.value||void 0})}
      />
    </label>`}check(t,r,n=!0){let s=this._config[t];return c`<label class="check">
      <input
        type="checkbox"
        .checked=${s??n}
        @change=${o=>this.change({[t]:o.target.checked})}
      />
      ${r}
    </label>`}select(t,r,n,s){let o=this._config[t]??s,l=o==null||n.some(([d])=>d===o)?n:[...n,[o,String(o)]];return c`<label class="field">
      ${r}
      <select @change=${d=>this.change({[t]:l[d.target.selectedIndex][0]})}>
        ${l.map(([d,u])=>c`<option ?selected=${d===o}>${u}</option>`)}
      </select>
    </label>`}shows(...t){return c`<div class="field">
      ${a("card.editorShow")}
      <div class="ticks">${t}</div>
    </div>`}linkCheck(){return this.check("show_link",a("card.showLink"))}scoresField(t="both"){return this.select("scores",a("card.showScores"),Rt.map(r=>[r,a(`card.scores_${r}`)]),t)}ticks(t,r,n){let s=this._config[t]??[];return c`<div class="field">
      ${r}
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
  `}},$e=i=>i.charAt(0).toLocaleUpperCase()+i.slice(1);function U(i,e,t,r=!0){let n=window;if(n.customCards=n.customCards||[],!n.customCards.some(s=>s.type===i)){let s=()=>{let o=document.querySelector("home-assistant")?.hass;o&&z(o)};n.customCards.push({type:i,get name(){return s(),a(e)},get description(){return s(),a(t)},preview:r,documentationURL:"https://github.com/viktr68/ha-vitola"})}}var et=(i,e)=>c`<input
  class="find"
  type="search"
  .value=${i}
  placeholder=${a("humidors.search")}
  aria-label=${a("humidors.search")}
  @input=${t=>e(t.target.value)}
/>`,tt=v`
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
`;var Bt=(i,e)=>`${i}|${e}`,xr=i=>`vitola.folded.${i??"anyone"}`;function Ut(i){try{let e=JSON.parse(localStorage.getItem(xr(i))??"[]");return new Set(Array.isArray(e)?e.filter(t=>typeof t=="string"):[])}catch{return new Set}}function $r(i,e){try{localStorage.setItem(xr(e),JSON.stringify([...i]))}catch{}}function Sr(i,e){let t=new Set(i);return t.delete(e)||t.add(e),t}var it=i=>[i.loose,...i.compartments.map(e=>e.lines)].flat().reduce((e,t)=>e+t.count,0);function Cr(i){let e=Math.round(Number(i));return e>=1?Math.min(e,50):1/0}function Tr(i,e,t=()=>!1){let r=e,n=0,s=l=>{let d=l.slice(0,r);return r-=d.length,n+=l.length-d.length,d},o=[];for(let l of i){let d=r>0,u=it(l);if(d&&u&&t(l.name)){o.push({...l,sticks:u,folded:!0});continue}let g=s(l.loose),p=l.compartments.flatMap(y=>{let f=r>0,w=s(y.lines);return f?[{...y,lines:w}]:[]});d&&o.push({...l,sticks:u,loose:g,compartments:p})}return{shelves:o,more:n}}var Ar=i=>i.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();function rt(i){let e=Ar(i).split(/\s+/).filter(Boolean);return e.length?t=>{if(!t)return!1;let r=Ar([t.brand,t.line,t.vitola_name,t.wrapper,t.country_of_origin,...t.tags??[]].join(" "));return e.every(n=>r.includes(n))}:null}function Pr(i,e){return i.map(t=>({...t,loose:t.loose.filter(e),compartments:t.compartments.map(r=>({...r,lines:r.lines.filter(e)})).filter(r=>r.lines.length)})).filter(t=>t.loose.length||t.compartments.length)}var Rr={history:(i,e,t,r=!0)=>i.callWS({type:"vitola/climate/history",humidor_id:e,period:t,series:r}),purchases:(i,e)=>i.callWS({type:"vitola/climate/purchases",cigar_id:e})};function Er(i,e,t=1){if(i==null||isNaN(i))return"\u2014";let r=10**t,n=Math.round(i*r)/r;return e?`${n}${cr(e)}`:String(n)}var Mr=10,zt=class extends ${static getConfigElement(){return document.createElement("vitola-last-review-card-editor")}static getStubConfig(){return{show_link:!1}}defaults(){return{count:1}}titleRoute(e){let t=this.reviews(e);return this.count===1&&t.length?{view:"review",id:t[0].id}:{view:"journal"}}defaultTitle(){return this.count>1?a("card.reviewTitleMany"):a("card.reviewTitle")}get count(){return Math.max(1,Math.min(Mr,Math.round(Number(this._config.count))||1))}getCardSize(){return 1+this.count}reviews(e){let t=this.hass.user?.id;return e.reviewsOf().filter(r=>r.cigar_id).filter(r=>!this._config.only_mine||(r.smoked_by??r.created_by)===t).slice(0,this.count)}body(e){let t=this.reviews(e);return t.length?t.map(r=>this.row(e,r)):c`<div class="muted">${this._config.only_mine?a("card.reviewNoneMine"):a("card.reviewNone")}</div>`}row(e,t){let r=e.cigars.get(t.cigar_id??""),n=()=>S(this,{view:"review",id:t.id}),s=this.hass.locale?.language||this.hass.language,o=new Date(t.started_at).toLocaleDateString(s,{year:"numeric",month:"short",day:"numeric"}),l=t.place_id?e.places.get(t.place_id)?.name:void 0,d=x(this._config.show_summary)?t.summary.trim().split(`
`)[0]:"",u=[x(this._config.show_date)?o:"",x(this._config.show_place)?l:""].filter(Boolean);return c`<div
      class="line tap"
      role="button"
      tabindex="0"
      @click=${n}
      @keydown=${g=>g.key==="Enter"&&n()}
    >
      ${this.thumb(t.photo_ids[0]??O(r))}
      <div class="grow">
        <div class="name">${R(r)}</div>
        ${u.length?c`<div class="muted one">${u.join(" \xB7 ")}</div>`:h}
        ${d?c`<div class="one">${d}</div>`:h}
      </div>
      ${x(this._config.show_score)?oe(e.settings,{yours:t.score}):h}
    </div>`}static{this.styles=[$.styles,L]}};k("vitola-last-review-card",zt);var Ft=class extends T{fields(){return c`
      ${this.text("title",a("card.editorTitle"),a("card.reviewTitle"))}
      ${this.select("count",a("card.reviewCount"),[1,2,3,5,Mr].map(e=>[e,a("card.reviewLastN",{count:e})]),1)}
      ${this.check("only_mine",a("card.reviewOnlyMine"),!1)}
      ${this.shows(this.check("show_photos",a("card.showPhotos")),this.check("show_score",a("card.showScore")),this.check("show_date",a("card.showDate")),this.check("show_place",a("card.showPlace")),this.check("show_summary",a("card.showSummary")),this.linkCheck())}
    `}};k("vitola-last-review-card-editor",Ft);function rs(i,e){let t=i.pack_size||Math.max(i.quantity,e),r=Math.max(1,Math.ceil(e/t));return{boxes:r,size:r*t}}function le(i,e){if(!i.boxed||!e)return"";let{boxes:t,size:r}=rs(e,i.quantity);return a(t>1?"humidors.boxes":"humidors.box",{boxes:t,count:i.quantity,size:r})}var Ir={lookUp:(i,e)=>i.callWS({type:"vitola/drinks/look_up",name:e}),answer:(i,e,t)=>i.callWS({type:"vitola/drinks/answer",name:e,kind:t}),update:(i,e,t)=>i.callWS({type:"vitola/drinks/update",drink_id:e,values:t}),merge:(i,e,t)=>i.callWS({type:"vitola/drinks/merge",source_id:e,target_id:t}),remove:(i,e)=>i.callWS({type:"vitola/drinks/remove",drink_id:e}),suggest:(i,e)=>i.callWS({type:"vitola/pairing/suggest",cigar_id:e})};var Hr=i=>F({key:`drink.${i}`});function Or(i){let[e,...t]=i;if(!e)return[];let r=e.alcohol&&t.find(n=>!n.alcohol)||t[0];return r?[e.kind,r.kind]:[e.kind]}var ns=5,ss=()=>[["mild",E("strength","mild")],["mild_medium",a("card.strengthMildMedium")],["medium",E("strength","medium")],["medium_full",a("card.strengthMediumFull")],["full",E("strength","full")]];function os(i){let e=2166136261;for(let t=0;t<i.length;t++)e=Math.imul(e^i.charCodeAt(t),16777619);return e>>>0}var jt=class extends ${constructor(){super(...arguments);this._pairing={cigar:"",kinds:[]};this._askError="";this._step=0;this._ask=0}static{this.properties={_result:{state:!0},_askError:{state:!0},_step:{state:!0},_pairing:{state:!0}}}static getConfigElement(){return document.createElement("vitola-pick-card-editor")}static getStubConfig(){return{show_link:!1,show_box:!0}}defaults(){return{}}titleRoute(){return{view:"pick"}}defaultTitle(){return a("card.pickTitle")}getCardSize(){return 4}setConfig(t){super.setConfig(t),this._step=this.savedStep(),this._index&&this.ask()}indexChanged(){this.ask()}filters(){let t=this._config;return{minutes:t.minutes??null,strength:t.strength??[],humidors:(t.humidors??[]).filter(r=>this._index?.humidors.has(r)),ready_only:!!t.ready_only,preference:t.preference??null,include_last:!!t.include_last}}get shown(){let t=this._result?.suggestions??[];if(!t.length)return;let r=os(`${je()}|${this.key}`)%Math.min(ns,t.length);return t[(r+this._step)%t.length]}updated(t){super.updated(t);let r=this._config?.show_pairing===!0?this.shown?.cigar_id:void 0;r&&(r!==this._pairing.cigar||t.has("_result"))&&this.askPairing(r)}async askPairing(t){t!==this._pairing.cigar&&(this._pairing={cigar:t,kinds:[]});try{let r=await Ir.suggest(this.hass,t),n=Or(r.suggestions);this._pairing.cigar===t&&n.join()!==this._pairing.kinds.join()&&(this._pairing={cigar:t,kinds:n})}catch{}}pairingLine(t){let[r,n]=this._pairing.cigar===t?this._pairing.kinds.map(Hr):[];return!r||this._config.show_pairing!==!0?h:c`<div class="why">${n?a("card.pairingTwo",{a:r,b:n}):a("card.pairingOne",{a:r})}</div>`}async ask(){let t=++this._ask;try{let r=await this.hass.callWS({type:"vitola/suggest",...this.filters(),limit:50});if(t!==this._ask)return;this._result=r,this._askError=""}catch(r){t===this._ask&&(this._askError=Q(r))}}get key(){let{type:t,title:r,show_photos:n,show_link:s,show_where:o,show_box:l,show_why:d,show_another:u,show_pairing:g,scores:p,...y}=this._config;return`vitola-pick-card:${JSON.stringify(y)}`}savedStep(){try{let t=JSON.parse(localStorage.getItem(this.key)||"null");return t?.day===je()&&Number(t.step)||0}catch{return 0}}another(){this._step+=1;try{localStorage.setItem(this.key,JSON.stringify({day:je(),step:this._step}))}catch{}}body(t){if(this._askError)return c`<div class="muted">${this._askError}</div>`;let r=this._result;if(!r)return c`<div class="muted">${a("card.pickLooking")}</div>`;let n=r.suggestions;if(!n.length)return c`<div class="muted">${r.in_stock?ye(r.message)||a("card.pickNothingFits"):a("card.pickNothingInStock")}</div>`;let s=this.shown,o=t.cigars.get(s.cigar_id),l=[s.humidor,s.shelf,s.compartment].filter(Boolean).join(" \xB7 "),d=this._config.show_box===!0?t.holdings.get(s.holding_id):void 0,u=d?le(d,t.purchases.get(d.purchase_id)):"",g=()=>S(this,{view:"cigar",id:s.cigar_id}),p=this.badges(t,o,s.average_score),y=se(be(this._config))?Tt(s.reason):ye(s.reason),f=n.length>1&&x(this._config.show_another);return c`<div
        class="line tap pick"
        role="button"
        tabindex="0"
        @click=${g}
        @keydown=${w=>w.key==="Enter"&&g()}
      >
        ${this.thumb(s.photo_id)}
        <div class="grow">
          <div class="name">${o?R(o):s.cigar}</div>
          ${x(this._config.show_where)?c`<div class="muted one">${l}</div>`:h}
          ${u?c`<div class="muted one">${u}</div>`:h}
          ${p===h?h:c`<div class="scores">${p}</div>`}
        </div>
      </div>
      ${x(this._config.show_why)?c`<div class="why">${y}</div>`:h}
      ${this.pairingLine(s.cigar_id)}
      <div class="buttons">
        ${f?c`<button @click=${()=>this.another()}>${a("card.pickAnother")}</button>`:h}
        <button class="primary" @click=${()=>S(this,{view:"review-form",holdingId:s.holding_id})}>
          ${a("card.pickSmoke")}
        </button>
      </div>`}static{this.styles=[$.styles,L,v`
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
    `]}};k("vitola-pick-card",jt);var Vt=class extends T{fields(){let e=this.humidors();return c`
      ${this.text("title",a("card.editorTitle"),a("card.pickTitle"))}
      ${e.length>1?this.ticks("humidors",a("card.editorHumidors"),e.map(t=>[t.id,t.name])):h}
      ${this.select("minutes",a("card.pickMinutes"),[[void 0,a("card.pickAnyLength")],[45,a("card.pickUnder45")],[75,a("card.pickAboutHour")]])}
      ${this.ticks("strength",a("card.pickStrength"),ss())}
      ${this.select("preference",a("card.pickMood"),[[void 0,a("card.pickAnything")],["liked",a("card.pickLiked")],["new",a("card.pickNew")]])}
      ${this.check("ready_only",a("card.pickReadyOnly"),!1)}
      ${this.check("include_last",a("card.pickIncludeLast"),!1)}
      ${this.scoresField()}
      ${this.shows(this.check("show_photos",a("card.showPhoto")),this.check("show_where",a("card.showWhere")),this.check("show_box",a("card.showBox"),!1),this.check("show_why",a("card.showWhy")),this.check("show_pairing",a("card.showPairing"),!1),this.check("show_another",a("card.showButton",{name:a("card.pickAnother")})),this.linkCheck())}
    `}};k("vitola-pick-card-editor",Vt);var Nr=["past","closing","ready",null,"resting","fresh"],Lr=(i,e)=>Nr.indexOf(i.state)-Nr.indexOf(e.state)||i.since.localeCompare(e.since)||Number(i.boxed)-Number(e.boxed)||i.where.localeCompare(e.where);var as=864e5,ls=20,Gt=class extends ${constructor(){super(...arguments);this._q=""}static{this.properties={_q:{state:!0}}}static getConfigElement(){return document.createElement("vitola-smoke-card-editor")}static getStubConfig(){return{show_link:!1,scores:"none",show_box:!0}}defaults(){return{rows:5,sort:"recent"}}titleRoute(){return{view:"humidors"}}defaultTitle(){return a("card.smokeTitle")}get rowCount(){return Math.max(1,Math.min(20,Math.round(Number(this._config.rows))||5))}getCardSize(){return 1+this.rowCount}rows(t){let r=this._config.humidor,n=new Date(Date.now()-90*as).toISOString(),s=u=>{let g=t.purchases.get(u.purchase_id);return{state:g?Ge(g):null,since:g?ne(g):"",boxed:!!u.boxed,where:[t.humidors.get(u.humidor_id)?.name,u.shelf,u.compartment,u.id].join("\0")}},o=new Map;for(let u of t.data.holdings){if(u.quantity<=0||(r?u.humidor_id!==r:t.humidors.get(u.humidor_id)?.archived))continue;let g=t.cigarOf(u);if(!g)continue;let p=o.get(g.id);p?(p.count+=u.quantity,Lr(s(u),s(p.holding))<0&&(p.holding=u)):o.set(g.id,{cigarId:g.id,name:R(g),count:u.quantity,holding:u,recent:0,last:""})}for(let u of t.data.reviews){let g=o.get(u.cigar_id??"");g&&(u.started_at>=n&&(g.recent+=1),u.started_at>g.last&&(g.last=u.started_at))}let l=(u,g)=>u.name.localeCompare(g.name)||u.cigarId.localeCompare(g.cigarId),d=this._config.sort==="name"?l:this._config.sort==="rating"?(u,g)=>ze(t.cigars.get(u.cigarId),t.cigars.get(g.cigarId))||l(u,g):(u,g)=>g.recent-u.recent||g.last.localeCompare(u.last)||l(u,g);return[...o.values()].sort(d)}body(t){if(this._config.humidor&&!t.humidors.has(this._config.humidor))return c`<div class="muted">${a("card.humidorGone")}</div>`;let r=this.rows(t);if(!r.length)return c`<div class="muted">${a("card.smokeNothing")}</div>`;if(this._config.show_search!==!0)return this.renderRows(t,r.slice(0,this.rowCount));let n=rt(this._q),s=n?r.filter(l=>n(t.cigars.get(l.cigarId))):r,o=s.slice(0,n?ls:this.rowCount);return c`${et(this._q,l=>this._q=l)}
      ${o.length?this.renderRows(t,o):c`<div class="muted">${a("humidors.noMatch")}</div>`}
      ${n&&s.length>o.length?c`<div class="muted">${a("card.statsMore",{count:s.length-o.length})}</div>`:h}`}renderRows(t,r){let n=!this._config.humidor&&t.data.humidors.filter(s=>!s.archived).length>1;return r.map(s=>{let o=()=>S(this,{view:"cigar",id:s.cigarId}),l=s.holding,d=x(this._config.show_where)?[n?t.humidors.get(l.humidor_id)?.name:"",l.shelf,l.compartment].filter(Boolean).join(" \xB7 "):"",u=[x(this._config.show_count)?a("common.sticks",{count:s.count}):"",d].filter(Boolean),g=this._config.show_box===!0?le(l,t.purchases.get(l.purchase_id)):"";return c`<div class="line">
        ${this.thumb(O(t.cigars.get(s.cigarId)))}
        <div
          class="grow tap"
          role="button"
          tabindex="0"
          @click=${o}
          @keydown=${p=>p.key==="Enter"&&o()}
        >
          <div class="name">${s.name}</div>
          ${u.length?c`<div class="muted one">${u.join(" \xB7 ")}</div>`:h}
          ${g?c`<div class="muted one">${g}</div>`:h}
        </div>
        ${this.badges(t,t.cigars.get(s.cigarId),t.averageScore(t.reviewsOf(s.cigarId)))}
        <button @click=${()=>S(this,{view:"review-form",holdingId:l.id})}>${a("card.smokeButton")}</button>
      </div>`})}static{this.styles=[$.styles,L,tt,v`
      .tap {
        border-radius: 6px;
        padding: 2px;
      }
    `]}};k("vitola-smoke-card",Gt);var Kt=class extends T{fields(){let e=this.humidors();return c`
      ${this.text("title",a("card.editorTitle"),a("card.smokeTitle"))}
      ${this.select("humidor",a("card.editorHumidor"),[[void 0,a("card.editorAllHumidors")],...e.map(t=>[t.id,t.name])])}
      ${this.select("rows",a("card.smokeRows"),[3,5,8,10].map(t=>[t,String(t)]),5)}
      ${this.select("sort",a("card.smokeOrder"),[["recent",a("card.smokeOrderRecent")],["name",a("card.smokeOrderName")],["rating",a("card.orderRating")]],"recent")}
      ${this.scoresField()}
      ${this.shows(this.check("show_photos",a("card.showPhotos")),this.check("show_count",a("card.showCount")),this.check("show_where",a("card.showWhere")),this.check("show_box",a("card.showBox"),!1),this.check("show_search",a("humidors.search"),!1),this.linkCheck())}
    `}};k("vitola-smoke-card-editor",Kt);var Dr=i=>i.data.wishlist??[];var Wr={high:0,normal:1,low:2},qt=class extends ${static getConfigElement(){return document.createElement("vitola-wishlist-card-editor")}static getStubConfig(){return{show_link:!1}}defaults(){return{rows:5,sort:"priority"}}defaultTitle(){return a("card.wishlistTitle")}titleRoute(){return{view:"wishlist"}}get rowCount(){return Math.max(1,Math.min(20,Math.round(Number(this._config.rows))||5))}getCardSize(){return 1+this.rowCount}entries(e){let t=(s,o)=>o.created_at.localeCompare(s.created_at),r=(s,o)=>Wr[s.priority]-Wr[o.priority]||t(s,o),n=this._config.sort==="newest"?t:this._config.sort==="rating"?(s,o)=>ze(e.cigars.get(s.cigar_id),e.cigars.get(o.cigar_id))||r(s,o):r;return Dr(e).filter(s=>!s.bought_on&&e.cigars.has(s.cigar_id)).sort(n).slice(0,this.rowCount)}body(e){let t=this.entries(e);return t.length?t.map(r=>{let n=e.cigars.get(r.cigar_id),s=e.stock(n.id),o=()=>S(this,{view:"cigar",id:n.id}),l=r.priority==="high"?a("card.wishlistHigh"):r.priority==="low"?a("card.wishlistLow"):"",d=[x(this._config.show_priority)?l:"",x(this._config.show_stock)?s?a("card.wishlistInStock",{count:s}):a("card.wishlistNoneInStock"):""].filter(Boolean),u=this.badges(e,n,e.averageScore(e.reviewsOf(n.id)));return c`<div class="line">
        ${this.thumb(O(n))}
        <div
          class="grow tap"
          role="button"
          tabindex="0"
          @click=${o}
          @keydown=${g=>g.key==="Enter"&&o()}
        >
          <div class="name">${R(n)}</div>
          ${d.length?c`<div class="muted one">${d.join(" \xB7 ")}</div>`:h}
          ${u===h?h:c`<div class="meta">${u}</div>`}
        </div>
        ${e.readOnly||!x(this._config.show_buy)?h:c`<button @click=${()=>S(this,{view:"purchase",wishlistId:r.id})}>${a("card.wishlistBuy")}</button>`}
      </div>`}):c`<div class="muted">${a("card.wishlistNothing")}</div>`}static{this.styles=[$.styles,L,v`
      .tap {
        border-radius: 6px;
        padding: 2px;
      }
      .meta {
        margin-top: 4px;
      }
    `]}};k("vitola-wishlist-card",qt);var Yt=class extends T{fields(){return c`
      ${this.text("title",a("card.editorTitle"),a("card.wishlistTitle"))}
      ${this.select("rows",a("card.smokeRows"),[3,5,8,10].map(e=>[e,String(e)]),5)}
      ${this.select("sort",a("card.smokeOrder"),[["priority",a("card.wishlistOrderPriority")],["rating",a("card.orderRating")],["newest",a("card.wishlistOrderNewest")]],"priority")}
      ${this.scoresField()}
      ${this.shows(this.check("show_photos",a("card.showPhotos")),this.check("show_priority",a("card.showPriority")),this.check("show_stock",a("card.showStock")),this.check("show_buy",a("card.showButton",{name:a("card.wishlistBuy")})),this.linkCheck())}
    `}};k("vitola-wishlist-card-editor",Yt);function Jt(i,e){let t=String(e===100?Math.round(i):Math.round(i*10)/10);return e===5?`${t} \u2605`:t}function Br(i,e){let t=a("pace.sticksLeft",{count:e.sticks});return e.kind==="past"?`${a("pace.windowEnded",{date:Fe(i,e.smoke_by)})} \xB7 ${t}`:e.kind==="closing"?`${a("pace.smokeBy",{date:Fe(i,e.smoke_by)})} \xB7 ${t}`:`${a("pace.restedBeyond",{rested:Ke(e.rested_days),usual:Ke(e.usual_days??0)})} \xB7 ${t}`}function Ur(i,e){let t=a("pace.sticksLeft",{count:i.sticks}),r=i.days_left!=null?a("pace.atPace",{span:Ke(Math.max(1,i.days_left))}):a("pace.lowMark");return`${t}, ${r} \xB7 ${a("pace.youScore",{score:Jt(i.average_score,e)})}`}var zr=["12m","year","all"],Xt=class extends ${constructor(){super(...arguments);this._statsError="";this._request=0}static{this.properties={...$.properties,_stats:{state:!0},_statsError:{state:!0}}}static getConfigElement(){return document.createElement("vitola-stats-card-editor")}static getStubConfig(){return{show_link:!1,show_value:!1}}defaults(){return{period:"12m",show_smoke_first:!0,show_running_out:!0,lines:3}}defaultTitle(){return a("card.statsTitle")}titleRoute(){return{view:"stats"}}get period(){return zr.includes(this._config.period)?this._config.period:"12m"}get lineCount(){return Math.max(1,Math.min(5,Math.round(Number(this._config.lines))||3))}getCardSize(){let t=(this._config.show_smoke_first!==!1?1:0)+(this._config.show_running_out!==!1?1:0);return 1+(ke(this._config).length?2:0)+t*(1+this.lineCount)}indexChanged(){this.ask()}updated(t){super.updated(t),t.has("_config")&&this._index&&this._asked!==this.period&&this.ask()}async ask(){let t=++this._request,r=this.period;this._asked=r;try{let n=await B.stats(this.hass,r);if(t!==this._request)return;this._stats=n,this._statsError=""}catch(n){if(t!==this._request)return;this._statsError=Q(n)}}body(t){if(this._statsError)return c`<div class="muted">${this._statsError}</div>`;let r=this._stats;if(!r)return c`<div class="muted">${a("common.loading")}</div>`;let n=this._config;return c`
      ${this.tiles(r)}
      ${n.show_smoke_first!==!1?this.list(a("card.statsSmokeFirst"),r.attention.smoke_first.items.map(s=>[s.cigar_id,Br(this.hass,s)]),r.attention.smoke_first.total,a("card.statsSmokeFirstNone"),t):h}
      ${n.show_running_out!==!1?this.list(a("card.statsRunningOut"),r.attention.running_out.items.map(s=>[s.cigar_id,Ur(s,r.score_scale)]),r.attention.running_out.total,a("card.statsRunningOutNone"),t):h}
    `}tiles(t){let r=t.collection.value[0],n=t.smoking.average_score,s={sticks:[String(t.collection.sticks),a("card.statsSticks")],cigars:[String(t.collection.cigars),a("card.statsCigars")],smokes:[String(t.smoking.smokes),a(`card.statsSmokes_${this.period}`)],average:[n==null?"\u2013":Jt(n,t.score_scale),a("card.statsAverage")],value:r?[this.whole(r.amount,r.currency),a("card.statsValue")]:void 0},o=ke(this._config).map(d=>s[d]).filter(d=>!!d);if(!o.length)return h;let l=()=>S(this,{view:"stats"});return c`<div
      class="tiles tap"
      role="button"
      tabindex="0"
      @click=${l}
      @keydown=${d=>d.key==="Enter"&&l()}
    >
      ${o.map(([d,u])=>c`<div class="tile"><span class="value">${d}</span><span class="muted">${u}</span></div>`)}
    </div>`}whole(t,r){try{return new Intl.NumberFormat(this.hass.locale?.language||this.hass.language,{style:"currency",currency:r,maximumFractionDigits:0}).format(t)}catch{return dr(this.hass,Math.round(t),r)}}list(t,r,n,s,o){let l=r.slice(0,this.lineCount);return c`<div class="sub">${t}</div>
      ${l.length?l.map(([d,u])=>{let g=()=>S(this,{view:"cigar",id:d});return c`<div
              class="line tap"
              role="button"
              tabindex="0"
              @click=${g}
              @keydown=${p=>p.key==="Enter"&&g()}
            >
              <div class="grow">
                <div class="name">${R(o.cigars.get(d))}</div>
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
    `]}};k("vitola-stats-card",Xt);var ds={sticks:"card.statsSticks",cigars:"card.statsCigars",smokes:"card.statsSmokes_all",average:"card.statsAverage",value:"card.statsValue"},Zt=class extends T{change(e){if(ve.some(t=>`show_${t}`in e)){let t=ke(this._config);e={...Object.fromEntries(ve.map(n=>[`show_${n}`,t.includes(n)])),...e,show_tiles:void 0}}super.change(e)}fields(){let e=ke(this._config);return c`
      ${this.text("title",a("card.editorTitle"),a("card.statsTitle"))}
      ${this.select("period",a("card.statsPeriod"),zr.map(t=>[t,a(`card.statsPeriod_${t}`)]),"12m")}
      ${this.shows(ve.map(t=>this.check(`show_${t}`,$e(a(ds[t])),e.includes(t))),this.check("show_smoke_first",a("card.statsSmokeFirst")),this.check("show_running_out",a("card.statsRunningOut")),this.linkCheck())}
      ${this.select("lines",a("card.statsLines"),[1,2,3,4,5].map(t=>[t,String(t)]),3)}
    `}};k("vitola-stats-card-editor",Zt);var cs=i=>i.thirds_at.final?"final":i.thirds_at.second?"second":"first";function us(i){let e=Math.max(0,Math.floor(i/6e4));return e<60?a("card.nowMinutes",{minutes:e}):a("card.nowHours",{hours:Math.floor(e/60),minutes:e%60})}function hs(i,e){return e?Object.values(i.states).find(r=>r.entity_id.startsWith("person.")&&r.attributes.user_id===e)?.attributes.friendly_name??"":""}var Qt=class extends ${static getConfigElement(){return document.createElement("vitola-now-smoking-card-editor")}static getStubConfig(){return{show_link:!1}}defaults(){return{only_mine:!1}}defaultTitle(){return a("card.nowTitle")}getCardSize(){return 2}connectedCallback(){super.connectedCallback(),this._tick=window.setInterval(()=>this.requestUpdate(),3e4)}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this._tick)}sessions(e){return[...this._config.only_mine?e.sessionsFor(this.hass.user?.id):e.data.sessions??[]].sort((r,n)=>r.started_at.localeCompare(n.started_at))}titleRoute(e){let t=this.sessions(e);return t.length===1?{view:"smoke",id:t[0].id}:{view:"journal"}}body(e){let t=this.sessions(e);if(!t.length)return c`<div class="muted">${a("card.nowNothing")}</div>`;let r=new Set(t.map(o=>o.smoked_by??"")).size>1,n=Date.now(),s=this.hass.locale?.language||this.hass.language;return t.map(o=>{let l=()=>S(this,{view:"smoke",id:o.id}),d=new Date(o.started_at),u=[r?hs(this.hass,o.smoked_by):"",x(this._config.show_lit)?a("card.nowLit",{time:d.toLocaleTimeString(s,{hour:"numeric",minute:"2-digit"})}):"",x(this._config.show_third)?a("card.nowThird",{third:E("third",cs(o))}):""].filter(Boolean);return c`<div
        class="line tap"
        role="button"
        tabindex="0"
        @click=${l}
        @keydown=${g=>g.key==="Enter"&&l()}
      >
        ${this.thumb(O(e.cigars.get(o.cigar_id)))}
        <div class="grow">
          <div class="name">${R(e.cigars.get(o.cigar_id))}</div>
          ${u.length?c`<div class="muted one">${u.join(" \xB7 ")}</div>`:h}
        </div>
        <span class="score">${us(n-d.getTime())}</span>
      </div>`})}static{this.styles=[$.styles,v`
      .tap {
        border-radius: 6px;
      }
      .score {
        font-size: 16px;
      }
    `]}};k("vitola-now-smoking-card",Qt);var ei=class extends T{fields(){return c`
      ${this.text("title",a("card.editorTitle"),a("card.nowTitle"))}
      ${this.check("only_mine",a("card.nowOnlyMine"),!1)}
      ${this.shows(this.check("show_photos",a("card.showPhoto")),this.check("show_lit",a("card.showLit")),this.check("show_third",a("card.showThird")),this.linkCheck())}
      <p class="hint">${a("card.nowVisibilityHint")}</p>
    `}};k("vitola-now-smoking-card-editor",ei);var nt={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},st=i=>(...e)=>({_$litDirective$:i,values:e}),de=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,r){this._$Ct=e,this._$AM=t,this._$Ci=r}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}};var{I:gs}=ir,Fr=i=>i;var jr=()=>document.createComment(""),ce=(i,e,t)=>{let r=i._$AA.parentNode,n=e===void 0?i._$AB:e._$AA;if(t===void 0){let s=r.insertBefore(jr(),n),o=r.insertBefore(jr(),n);t=new gs(s,o,i,i.options)}else{let s=t._$AB.nextSibling,o=t._$AM,l=o!==i;if(l){let d;t._$AQ?.(i),t._$AM=i,t._$AP!==void 0&&(d=i._$AU)!==o._$AU&&t._$AP(d)}if(s!==n||l){let d=t._$AA;for(;d!==s;){let u=Fr(d).nextSibling;Fr(r).insertBefore(d,n),d=u}}}return t},j=(i,e,t=i)=>(i._$AI(e,t),i),ps={},Vr=(i,e=ps)=>i._$AH=e,Gr=i=>i._$AH,ot=i=>{i._$AR(),i._$AA.remove()};var Kr=(i,e,t)=>{let r=new Map;for(let n=e;n<=t;n++)r.set(i[n],n);return r},qr=st(class extends de{constructor(i){if(super(i),i.type!==nt.CHILD)throw Error("repeat() can only be used in text expressions")}dt(i,e,t){let r;t===void 0?t=e:e!==void 0&&(r=e);let n=[],s=[],o=0;for(let l of i)n[o]=r?r(l,o):o,s[o]=t(l,o),o++;return{values:s,keys:n}}render(i,e,t){return this.dt(i,e,t).values}update(i,[e,t,r]){let n=Gr(i),{values:s,keys:o}=this.dt(e,t,r);if(!Array.isArray(n))return this.ut=o,s;let l=this.ut??=[],d=[],u,g,p=0,y=n.length-1,f=0,w=s.length-1;for(;p<=y&&f<=w;)if(n[p]===null)p++;else if(n[y]===null)y--;else if(l[p]===o[f])d[f]=j(n[p],s[f]),p++,f++;else if(l[y]===o[w])d[w]=j(n[y],s[w]),y--,w--;else if(l[p]===o[w])d[w]=j(n[p],s[w]),ce(i,d[w+1],n[p]),p++,w--;else if(l[y]===o[f])d[f]=j(n[y],s[f]),ce(i,n[p],n[y]),y--,f++;else if(u===void 0&&(u=Kr(o,f,w),g=Kr(l,p,y)),u.has(l[p]))if(u.has(l[y])){let P=g.get(o[f]),ee=P!==void 0?n[P]:null;if(ee===null){let ue=ce(i,n[p]);j(ue,s[f]),d[f]=ue}else d[f]=j(ee,s[f]),ce(i,n[p],ee),n[P]=null;f++}else ot(n[y]),y--;else ot(n[p]),p++;for(;f<=w;){let P=ce(i,d[w+1]);j(P,s[f]),d[f++]=P}for(;p<=y;){let P=n[p++];P!==null&&ot(P)}return this.ut=o,Vr(i,d),I}});var Yr="vitola",Se=i=>`${Yr}/guest_page/${i}`,Jr={status:i=>i.callWS({type:Se("status")}),start:(i,e,t,r)=>i.callWS({type:Se("start"),options:e,hours:t,remote:r}),end:i=>i.callWS({type:Se("end")}),letIn:(i,e)=>i.callWS({type:Se("let_in"),short:e}),view:(i,e,t)=>i.callWS({type:Se("view"),options:e,language:t}),async links(i){let e=await i.fetchWithAuth(`/api/${Yr}/guest_link`);if(e.status===404)return null;if(!e.ok)throw new Error(e.statusText||String(e.status));let t=await e.json(),r=(i.auth?.data?.hassUrl||window.location.origin).replace(/\/+$/,""),n=s=>s.startsWith("/")?r+s:s;return{link:n(t.link),large:n(t.large),tv:n(t.tv)}}};var Ce=class extends de{constructor(e){if(super(e),this.it=h,e.type!==nt.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(e){if(e===h||e==null)return this._t=void 0,this.it=e;if(e===I)return e;if(typeof e!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(e===this.it)return this._t;this.it=e;let t=[e];return t.raw=t,this._t={_$litType$:this.constructor.resultType,strings:t,values:[]}}};Ce.directiveName="unsafeHTML",Ce.resultType=1;var Xr=st(Ce);var ti={neutral:3,groups:["light","light","medium","medium","medium","dark","dark"],words:[{shade:6,words:["double maduro","oscuro"]},{shade:0,words:["candela","double claro","claro claro","jade"]},{shade:4,words:["colorado maduro"]},{shade:2,words:["colorado claro"]},{shade:5,words:["broadleaf","san andres","maduro"]},{shade:3,words:["colorado"]},{shade:1,words:["claro","connecticut","shade"]},{shade:2,words:["natural","cameroon"]},{shade:3,words:["habano","corojo","criollo","sumatra","rosado"]}]};var tn=203.2,Zr=1.5,fs=6.5,_s=610,ws=150,rn=i=>i*25.4/64;function nn(i){let e=i?.length_mm,t=i?.ring_gauge;return typeof e=="number"&&typeof t=="number"&&Number.isFinite(e)&&Number.isFinite(t)&&e>0&&t>0&&e<=_s&&t<=ws}function sn(i){return Math.max(tn,...i.filter(nn).map(e=>e.length_mm))}function ys(i){switch(i){case"belicoso":case"torpedo":case"pyramid":case"figurado":case"perfecto":case"salomon":case"culebra":case"cheroot":return i;default:return"parejo"}}var V=(i,e,t)=>Math.min(t,Math.max(e,i)),ii=i=>1-Math.cos(V(i,0,1)*Math.PI/2),ri=(i,e,t)=>e*Math.pow(Math.max(0,1-Math.pow(V(i,0,1),t)),1/t);function bs(i){let e=i.length_mm,t=rn(i.ring_gauge)/2,r=ys(i.shape),n=i.box_pressed?4.5:2,s=(o,l,d=ii)=>{let u=Math.min(l,o/2);return{start:e-o,at:(g,p)=>g<=e-o?p:g>=e-u?ri((g-(e-u))/u,u,2):p-(p-u)*d((g-(e-o))/(o-u))}};switch(r){case"belicoso":case"torpedo":case"figurado":{let[o,l]={belicoso:[Math.min(1.9*t,.25*e),.34],torpedo:[Math.min(3.4*t,.3*e),.14],figurado:[Math.min(2.6*t,.28*e),.26]}[r],d=s(o,l*t);return{kind:r,length:e,radius:t,headStart:d.start,footEnd:0,openFoot:!0,openHead:!1,radiusAt:u=>d.at(u,t)}}case"pyramid":{let o=s(.62*e,.2*t,l=>.8*l+.2*ii(l));return{kind:r,length:e,radius:t,headStart:o.start,footEnd:0,openFoot:!0,openHead:!1,radiusAt:l=>o.at(l,t)}}case"perfecto":case"salomon":{let o=r==="perfecto",l=(o?.17:.13)*e,d=(o?.3:.14)*t,u=s((o?.2:.25)*e,(o?.15:.1)*t),g=o?.5:.38,p=f=>{let w=V((f-l)/(u.start-l),0,1),P=w<g?w/g:(1-w)/(1-g);return t*(.9+.1*Math.sin(P*Math.PI/2))},y=f=>{let w=p(l);return!o&&f<d?ri((d-f)/d,d,2):d+(w-d)*(1-ii((l-f)/l))};return{kind:r,length:e,radius:t,headStart:u.start,footEnd:l,openFoot:o,openHead:!1,radiusAt:f=>f<l?y(f):u.at(f,p(f))}}case"cheroot":return{kind:r,length:e,radius:t,headStart:e,footEnd:0,openFoot:!0,openHead:!0,radiusAt:o=>t*(1-.15*V(o/e,0,1))};default:{let o=Math.min(.62*t,e/4);return{kind:r,length:e,radius:t,headStart:e-o,footEnd:0,openFoot:!0,openHead:!1,radiusAt:l=>l<=e-o?t:ri((l-(e-o))/o,t,n)}}}}function at(i,e,t=140){let r=[];for(let n=0;n<=t;n++)r.push(i+(e-i)*(1-Math.cos(Math.PI*n/t))/2);return r}var _=i=>(Math.round(i*100)/100).toString();function Te(i,e=0,t=i.length,r=1){let n=at(e,t,t-e<i.length/3?40:140),s=n.map(l=>`${_(l)},${_(-i.radiusAt(l)*r)}`),o=n.reverse().map(l=>`${_(l)},${_(i.radiusAt(l)*r)}`);return`M${s.join("L")}L${o.join("L")}Z`}function Qr(i,e,t,r,n){let s=at(e,t,100),o=s.map(d=>`${_(d)},${_(i.radiusAt(d)*r)}`),l=s.reverse().map(d=>`${_(d)},${_(i.radiusAt(d)*n)}`);return`M${o.join("L")}L${l.join("L")}Z`}function vs(i,e,t,r){return"M"+at(e,t,80).map(n=>`${_(n)},${_(i.radiusAt(n)*r)}`).join("L")}function ks(i){let e=2*i.radius,t=V(.45*e,6,13),r=i.kind==="parejo"||i.kind==="culebra"||i.kind==="cheroot"?i.length-Math.max(i.length-i.headStart+.9*i.radius,14):i.kind==="pyramid"?.72*i.length:i.headStart-3,n=r-t;return n<Math.max(i.footEnd,.3*i.length)?null:[n,r]}var xs=["#7d8c4a","#cfa66b","#b07a44","#8d5a2f","#6c4126","#4b2d1b","#2f1d13"],$s=ti.neutral,Ss=ti.words.map(({shade:i,words:e})=>[new RegExp(`\\b(${e.join("|")})\\b`),i]);function Cs(i){let e=(i??"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase();for(let[t,r]of Ss)if(t.test(e))return{index:r,known:!0};return{index:$s,known:!1}}function en(i){let[e,t,r]=[1,3,5].map(l=>parseInt(i.slice(l,l+2),16)),n=.299*e+.587*t+.114*r,o=Math.round(255-(255-n)*.55).toString(16).padStart(2,"0");return`#${o}${o}${o}`}var Ts={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},As=i=>i.replace(/[&<>"']/g,e=>Ts[e]);function Ps(i,e){let t=rn(i.ring_gauge)/2,r=t+4;return{x:-Zr,y:-r,width:e+Zr+fs,height:r+t+1.5}}function on(i,e={}){if(!nn(i))return"";let t=e.palette==="print",r=Math.max(e.frame??tn,i.length_mm),n=bs(i),s=n.length,o=n.radius,l=xs[Cs(i.wrapper).index],d=t?en(l):l,u=t?"#000":"currentColor",g=t?1:.6,p=V(.06*o,.25,.5),y=Ps(i,r),f=[],w=(b,C)=>f.push(`<path d="${b}" style="${C}"/>`);w(Te(n),`fill:${d}`);let P=Math.min(.6,s/20),ee=n.openHead?s-.6:s-.4;if(w(Qr(n,P,ee,-.68,-.28),`fill:#fff;fill-opacity:${t?.35:.17}`),w(Qr(n,P,ee,.5,.96),`fill:#000;fill-opacity:${t?.08:.16}`),n.kind==="culebra"){let b=5*o;for(let C=0;C<3;C++){let H=at(.5,n.headStart,120).map(dt=>`${_(dt)},${_(n.radiusAt(dt)*.92*Math.sin(2*Math.PI*dt/b+2*Math.PI*C/3))}`);w("M"+H.join("L"),`fill:none;stroke:#000;stroke-opacity:0.28;stroke-width:${_(p*1.4)}`)}}if(i.box_pressed)for(let b of[-.56,.56])w(vs(n,Math.max(n.footEnd,.8),n.headStart,b),`fill:none;stroke:#000;stroke-opacity:0.3;stroke-width:${_(p)}`);let ue=ks(n);if(ue){let[b,C]=ue,H=C-b;w(Te(n,b,C,1.01),t?"fill:#fff;stroke:#000;stroke-width:0.3":"fill:#c9a227;stroke:#8a6a17;stroke-width:0.3"),w(Te(n,b+H*.32,C-H*.32,1.01),t?"fill:#555":"fill:#8f1f1f")}if(i.cap==="sweet_tip"&&!n.openHead&&w(Te(n,Math.max(s-Math.max(s-n.headStart,7),0),s),`fill:${t?"#ccc":"#e0a83a"};fill-opacity:${t?.9:.6}`),i.cap==="triple_cap"&&!n.openHead)for(let b=0;b<3;b++){let C=n.headStart-b*V(.16*o,.9,1.8)+.2,H=n.radiusAt(C);w(`M${_(C)},${_(-H)}Q${_(C+.3*H)},0 ${_(C)},${_(H)}`,`fill:none;stroke:#000;stroke-opacity:0.38;stroke-width:${_(p)}`)}if(w(Te(n),`fill:none;stroke:${u};stroke-opacity:${g};stroke-width:${_(p)};stroke-linejoin:round`),n.openFoot){let b=n.radiusAt(0);f.push(`<ellipse cx="0" cy="0" rx="${_(Math.min(.16*b,1.4))}" ry="${_(b)}" style="fill:${d};stroke:${u};stroke-opacity:${g};stroke-width:${_(p)}"/>`),f.push(`<ellipse cx="0" cy="0" rx="${_(Math.min(.16*b,1.4))}" ry="${_(b)}" style="fill:#fff;fill-opacity:0.25"/>`)}if(n.openHead){let b=n.radiusAt(s);f.push(`<ellipse cx="${_(s)}" cy="0" rx="${_(Math.min(.16*b,1.4))}" ry="${_(b)}" style="fill:${d};stroke:${u};stroke-opacity:${g};stroke-width:${_(p)}"/>`)}let bn=t?en(l):l,te=V(o/9,.6,1.2),ui=(b,C)=>{w(b,`fill:none;stroke:${u};stroke-opacity:${g};stroke-width:${_(C+2*p)};stroke-linecap:round`),w(b,`fill:none;stroke:${bn};stroke-width:${_(C)};stroke-linecap:round`)};if(i.cap==="pigtail"&&!n.openHead){let b=(C,H)=>`${_(s+C*te)},${_(H*te)}`;ui(`M${_(s-.3)},0C${b(1.6,0)} ${b(3,-1.8)} ${b(2.1,-3)}C${b(1.3,-4)} ${b(.2,-2.6)} ${b(1.4,-1.7)}C${b(2.6,-.9)} ${b(3.8,-1.8)} ${b(4.6,-3.2)}`,.8*te)}if(i.cap==="flag"&&!n.openHead){let b=n.headStart-.5*o;ui(`M${_(b)},${_(-n.radiusAt(b)-.2)}C${_(s-.3*o)},${_(-o*1.05)} ${_(s+.2)},${_(-.75*o)} ${_(s+1.4*te)},${_(-2.6*te-.55*o)}`,1.3*te)}let vn=e.label?`role="img" aria-label="${As(e.label)}"`:'aria-hidden="true"';return`<svg xmlns="http://www.w3.org/2000/svg" class="cigar-svg" viewBox="${_(y.x)} ${_(y.y)} ${_(y.width)} ${_(y.height)}" ${vn}>${f.join("")}</svg>`}var an=`
.brand { font-size: .8rem; letter-spacing: .12em; text-transform: uppercase; color: var(--soft); }
.cigar { font-size: 1.2rem; line-height: 1.3; }
.facts { font-style: italic; font-size: .95rem; color: var(--soft); }
.goes { font-size: .95rem; margin-top: .2rem; }
.scores { font-size: .95rem; margin-top: .2rem; color: var(--gold); }
.drawing { max-width: 22rem; margin: .4rem 0 .1rem; }
.drawing svg { display: block; width: 100%; height: auto; }
`,Rs=i=>i.replace(/ style="([^"]*)"/g,(e,t)=>t.split(";").filter(Boolean).map(r=>` ${r.slice(0,r.indexOf(":"))}="${r.slice(r.indexOf(":")+1)}"`).join("")),ni=(i,e)=>Math.round(i*10**e)/10**e;function Es(i,e){let{length_mm:t,ring_gauge:r}=i;return[t==null?"":e?`${ni(t/25.4,2)}\u2033`:`${ni(t,0)} mm`,r==null?"":a("guestMenu.ring",{gauge:r})].filter(Boolean).join(" \xD7 ")}var Ms=i=>i?Oi(`guestMenu.strength_${i}`)??"":"";function Is(i,e){let t=ni(i*Number(e)/100,e==="100"?0:1);return e==="5"?`${t} \u2605`:String(t)}function Hs(i,e){let t=i.published;return[i.score==null?"":a("guestMenu.ourScore",{score:Is(i.score,e.score_scale)}),t?[`${t.source||a("guestMenu.published")} ${t.score}`,t.year?`(${t.year})`:""].filter(Boolean).join(" "):""].filter(Boolean).join(" \xB7 ")}function ln(i,e){let t=[Es(i,e.inches),i.wrapper,Ms(i.strength),i.country].filter(Boolean).join(" \xB7 "),r=on(i,{frame:sn(e.entries)}),n=Hs(i,e);return c`<p class="brand">${i.brand}</p>
    ${i.cigar?c`<p class="cigar">${i.cigar}</p>`:h}
    ${t?c`<p class="facts">${t}</p>`:h}
    ${r?c`<div class="drawing">${Xr(Rs(r))}</div>`:h}
    ${i.goes_with.length?c`<p class="goes">${a("guestMenu.goesWith",{drinks:i.goes_with.join(", ")})}</p>`:h}
    ${n?c`<p class="scores">${n}</p>`:h}`}var dn=()=>F({key:"guest.title"}),si=class extends ${constructor(){super(...arguments);this._askError="";this._ask=0}static{this.properties={_menu:{state:!0},_askError:{state:!0}}}static getConfigElement(){return document.createElement("vitola-menu-card-editor")}static getStubConfig(){return{show_link:!1}}defaults(){return{}}defaultTitle(){return dn()}titleRoute(t){return t.readOnly?void 0:{view:"guest"}}getCardSize(){return 8}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}setConfig(t){super.setConfig(t),this._index&&this.ask()}indexChanged(){this.ask()}async ask(){let t=++this._ask,r=this._config,n=(r.humidors??[]).filter(o=>this._index?.humidors.has(o)),s={humidor_ids:n.length?n:null,min_sticks:r.min_sticks??1,show_score:r.show_score===!0};try{let o=await Jr.view(this.hass,s,G());if(t!==this._ask)return;this._menu=o,this._askError=""}catch(o){t===this._ask&&(this._askError=Q(o))}}body(t){if(this._askError)return c`<div class="muted">${this._askError}</div>`;let r=this._menu;return r?r.entries.length?c`<div class="entries">
      ${qr(r.entries,n=>n.id,n=>c`<div class="entry">
          ${this._config.show_photos!==!1&&n.photo_id?c`<vitola-photo class="picture" .hass=${this.hass} .photoId=${n.photo_id}></vitola-photo>`:h}
          <div class="grow">${ln(n,r)}</div>
        </div>`)}
    </div>`:c`<div class="muted">${a("card.menuNothing")}</div>`:c`<div class="muted">${a("common.loading")}</div>`}static{this.styles=[$.styles,Me(an),v`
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
    `]}};k("vitola-menu-card",si);var oi=class extends T{fields(){let e=this.humidors();return c`
      ${this.text("title",a("card.editorTitle"),dn())}
      ${e.length>1?this.ticks("humidors",a("card.editorHumidors"),e.map(t=>[t.id,t.name])):h}
      ${this.select("min_sticks",a("card.menuMinSticks"),[1,2,3,5,10].map(t=>[t,String(t)]),1)}
      ${this.shows(this.check("show_photos",a("card.showPhoto")),this.check("show_score",a("card.menuScore"),!1),this.linkCheck())}
    `}};k("vitola-menu-card-editor",oi);function cn(i,e){return!!e.door_entity&&i[e.door_entity]?.state==="on"}function ai(i,e,t){let r=parseFloat(i??"");if(isNaN(r))return r;let n=Math.round((r+(e??0))*100)/100;return t?Math.min(Math.max(n,0),100):n}var un=36e5;var Vc=1440*un;function lt(i,e=Date.now()){let t=i.pauses?.[i.pauses.length-1];return t&&new Date(t.from).getTime()<=e&&e<new Date(t.until).getTime()?t:null}function hn(i){let e=i.pauses?.[i.pauses.length-1];return e?`${i.pauses.length} ${e.until} ${e.ended??""}`:""}function Os(i,e,t=Date.now()){let r=new Date(e),n={hour:"numeric",minute:"2-digit"},s=r.toDateString()===new Date(t).toDateString()?{}:r.getTime()-t<144*un?{weekday:"short"}:{month:"short",day:"numeric"};return r.toLocaleString(i.locale?.language||i.language,{...s,...n})}var gn=(i,e,t=Date.now())=>a("pause.line",{until:Os(i,e.until,t),reason:E("pauseReason",e.reason)});var pn=(i,e)=>e&&i?.compartments?.[e]||[];var mn=i=>[...i.values()].sort((e,t)=>e.name.localeCompare(t.name)||+!!e.box-+!!t.box);function fn(i,e){let t=new Map;for(let r of[...e.shelves,""]){let n=new Map([["",new Map]]);for(let s of pn(e,r))n.set(s,new Map);t.set(r,n)}for(let r of i.holdingsIn(e.id)){let n=i.cigarOf(r);if(!n)continue;let s=t.get(r.shelf??"")??t.get(""),o=s.get(r.compartment??"")??s.get(""),l=i.purchases.get(r.purchase_id),d=le(r,l),u=d?`box ${r.id}`:n.id,g=o.get(u)??{cigarId:n.id,name:R(n),count:0,aging:null,...d?{box:d}:{}};g.count+=r.quantity,g.aging=fr([g.aging,l?Ge(l):null]),o.set(u,g)}return[...t.entries()].filter(([r,n])=>r!==""||n.get("").size).map(([r,n])=>({name:r,loose:mn(n.get("")),compartments:[...n.entries()].filter(([s])=>s!=="").map(([s,o])=>({name:s,lines:mn(o)}))}))}var _n=(i,e)=>i.holdingsIn(e.id).reduce((t,r)=>t+r.quantity,0);function wn(i,e){if(!e.humidity_entity)return null;let t=ai(i[e.humidity_entity]?.state,e.humidity_offset,!0);return{value:t,out:!isNaN(t)&&!lt(e)&&(t<e.target_humidity_min||t>e.target_humidity_max)}}function yn(i,e){if(!e.temperature_entity)return null;let t=i[e.temperature_entity];return{value:ai(t?.state,e.temperature_offset,!1),unit:t?.attributes.unit_of_measurement??""}}function li(i,e){let t=i.data.humidors.filter(r=>!r.archived);return e.humidor?i.humidors.get(e.humidor):t.length===1?t[0]:void 0}var di=class extends A{constructor(){super(...arguments);this._error="";this._q="";this._folded=null}static{this.properties={hass:{attribute:!1},_config:{state:!0},_index:{state:!0},_error:{state:!0},_range:{state:!0},_q:{state:!0},_folded:{state:!0}}}static getConfigElement(){return document.createElement("vitola-humidor-card-editor")}static async getStubConfig(t){try{let n=(await B.data(t)).humidors.find(s=>!s.archived);return n?{humidor:n.id,show_link:!1}:{show_link:!1}}catch{return{show_link:!1}}}setConfig(t){if(!t)throw new Error(a("card.invalidConfig"));this._config={show_shelves:!0,show_photos:!0,...t}}getCardSize(){let t=this._index&&li(this._index,this._config);return!t||this._config.show_shelves===!1?2:2+Math.ceil(new Set(this._index.holdingsIn(t.id).map(r=>r.purchase_id)).size/2)+t.shelves.length}getGridOptions(){return{columns:6,min_columns:4,rows:"auto"}}connectedCallback(){super.connectedCallback(),this.hass&&this.start()}disconnectedCallback(){super.disconnectedCallback(),this._detach?.(),this._detach=void 0,this._folded=null}scheduleUpdate(){let t=z(this.hass);return t?t.then(()=>super.scheduleUpdate()):super.scheduleUpdate()}updated(t){t.has("hass")&&this.hass&&!this._detach&&this.start()}start(){this._detach||(this._detach=Qe(this.hass,(t,r)=>{this._index=t,this._error=r}))}willUpdate(){this._config?.show_fold===!0&&!this._folded&&this.hass&&(this._folded=Ut(this.hass.user?.id)),this._config?.show_in_range===!0&&this._index&&this.hass&&this.askRange(this._index)}askRange(t){let r=li(t,this._config);if(!r?.humidity_entity)return;let n=Math.floor(Date.now()/36e5),s=[r.id,r.humidity_entity,r.target_humidity_min,r.target_humidity_max,r.calibrations?.length??0,hn(r),n].join("|");if(this._range?.key===s)return;let o=this._range?.humidorId===r.id?this._range.percent:null;this._range={key:s,humidorId:r.id,percent:o,paused:!1},Rr.history(this.hass,r.id,"7d",!1).then(l=>{this._range?.key===s&&(this._range={key:s,humidorId:r.id,percent:l.humidity?.figures?.in_range??null,paused:!!l.paused})}).catch(()=>{})}open(t){S(this,{view:"cigar",id:t})}render(){if(!this._config)return h;if(this._error)return c`<ha-card><div class="pad muted">${this._error}</div></ha-card>`;if(!this._index)return c`<ha-card><div class="pad muted">${a("common.loading")}</div></ha-card>`;let t=li(this._index,this._config);if(!t)return c`<ha-card><div class="pad muted">
        ${this._config.humidor?a("card.humidorGone"):a("card.humidorPick")}
      </div></ha-card>`;let r=_n(this._index,t),n=Ye(this._config),s=n.humidity?wn(this.hass.states,t):null,o=n.temperature?yn(this.hass.states,t):null,l=(n.humidity||n.temperature)&&cn(this.hass.states,t),d=x(this._config.show_sticks),u=this._config.show_in_range===!0&&this._range?.humidorId===t.id?this._range.percent:null,g=n.humidity&&t.humidity_entity?lt(t):null;return c`<ha-card>
      ${Lt(this,this._config.title||t.name,{view:"humidor",id:t.id},x(this._config.show_link))}
      ${s||o||d||l?c`<div class="stats">
        ${s?c`<div class="stat">
              <span class="value ${s.out&&r>0?"bad":""}">${isNaN(s.value)?"\u2014":Er(s.value,"%",0)}</span>
              <span class="muted">${a("card.humidity")}</span>
            </div>`:h}
        ${o?c`<div class="stat">
              <span class="value">${isNaN(o.value)?"\u2014":`${Math.round(o.value*10)/10}${o.unit}`}</span>
              <span class="muted">${a("card.temperature")}</span>
            </div>`:h}
        ${d?c`<div class="stat">
              <span class="value">${r}${t.capacity?c`<small> / ${t.capacity}</small>`:h}</span>
              <span class="muted">${a("card.sticks")}</span>
            </div>`:h}
        ${l?c`<span class="door-open">${a("door.cardOpen")}</span>`:h}
      </div>`:h}
      ${g?c`<a class="paused" href="#" @click=${p=>{p.preventDefault(),S(this,{view:"climate",id:t.id})}}>${gn(this.hass,g)}</a>`:h}
      ${u!=null?c`<div class="muted range">${a("card.humidorInRange",{percent:Math.round(u)})}${this._range?.paused?` \xB7 ${a("pause.leftOutShort")}`:""}</div>`:h}
      ${this.renderShelves(t)}
    </ha-card>`}renderShelves(t){let r=this._index,n=fn(r,t);if(!n.some(it))return this._config.show_shelves===!1?h:c`<div class="pad muted">${a("card.empty")}</div>`;if(this._config.show_search!==!0)return this.renderList(t,n);let s=rt(this._q);return c`${et(this._q,o=>this._q=o)}
      ${s?this.renderFound(t,Pr(n,o=>s(r.cigars.get(o.cigarId)))):this.renderList(t,n)}`}renderFound(t,r){return r.length?c`<div class="shelves">${r.map(n=>this.renderShelf(t,n,!1))}</div>`:c`<div class="pad muted">${a("card.noMatch")}</div>`}renderList(t,r){if(this._config.show_shelves===!1)return h;let n=this._config.show_fold===!0&&t.shelves.length>0,{shelves:s,more:o}=Tr(r,Cr(this._config.rows),l=>n&&!!this._folded?.has(Bt(t.id,l)));return c`<div class="shelves">
      ${s.map(l=>this.renderShelf(t,l,n))}
      ${o?c`<a
            class="more"
            href="#"
            @click=${l=>{l.preventDefault(),S(this,{view:"humidor",id:t.id})}}
            >${a("card.humidorMore",{count:o})}</a
          >`:h}
    </div>`}renderShelf(t,r,n){let s=r.name||a("card.noShelf"),o=t.shelves.length?n&&r.sticks?c`<button class="shelf fold" type="button" aria-expanded=${String(!r.folded)} @click=${()=>this.toggleFold(Bt(t.id,r.name))}>
            <span class="chevron" aria-hidden="true"></span>
            <span class="fold-name">${s}</span>
            ${r.folded?c`<span class="folded-count">${a("common.sticks",{count:r.sticks})}</span>`:h}
          </button>`:c`<div class="shelf">${s}</div>`:h;return r.folded?o:c`${o} ${r.loose.length||!r.compartments.length?this.renderLines(r.loose):h}
    ${r.compartments.map(l=>c`<div class="compartment">
        <div class="sub">${l.name}</div>
        ${this.renderLines(l.lines)}
      </div>`)}`}toggleFold(t){let r=this.hass.user?.id;this._folded=Sr(this._folded??new Set,t);let n=Ut(r);this._folded.has(t)?n.add(t):n.delete(t),$r(n,r)}renderLines(t){if(!t.length)return c`<div class="muted empty">${a("card.empty")}</div>`;let r=Et(this._config),n=this._config.show_aging===!0,s=this._config.show_photos!==!1,o=d=>s?O(this._index.cigars.get(d.cigarId)):void 0,l=t.some(o);return t.map(d=>c`<div
        class="line"
        role="button"
        tabindex="0"
        @click=${()=>this.open(d.cigarId)}
        @keydown=${u=>u.key==="Enter"&&this.open(d.cigarId)}
      >
        ${l?o(d)?c`<vitola-photo class="thumb" .hass=${this.hass} .photoId=${o(d)}></vitola-photo>`:c`<span class="thumb"></span>`:h}
        <span class="name">${d.name}${d.box?c`<span class="box">${d.box}</span>`:h}</span>${n?mr(d.aging):h}${oe(this._index.settings,{cigar:qe(r)?this._index.cigars.get(d.cigarId):void 0,yours:se(r)?this._index.averageScore(this._index.reviewsOf(d.cigarId)):null})}<span class="count">${d.count}</span>
      </div>`)}static{this.styles=[Dt,L,Wt,tt,v`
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
  `]}};k("vitola-humidor-card",di);var ci=class extends T{change(e){if("scores"in e&&(e={...e,show_ratings:void 0}),"show_humidity"in e||"show_temperature"in e){let t=Ye(this._config);e={show_humidity:t.humidity,show_temperature:t.temperature,...e,show_climate:void 0}}super.change(e)}fields(){let e=this.humidors(),t=Ye(this._config);return c`
      ${this.select("humidor",a("card.editorHumidor"),[[void 0,e.length===1?a("card.humidorOnly"):a("card.humidorPickOption")],...e.map(r=>[r.id,r.name])])}
      ${this.text("title",a("card.editorTitle"),a("card.humidorTitlePlaceholder"))}
      ${this.scoresField(Et(this._config))}
      ${this.shows(this.check("show_humidity",$e(a("card.humidity")),t.humidity),this.check("show_temperature",$e(a("card.temperature")),t.temperature),this.check("show_sticks",a("card.showCount")),this.check("show_in_range",a("card.showInRange"),!1),this.check("show_shelves",a("card.showShelves")),this.check("show_fold",a("card.showFold"),!1),this.check("show_search",a("humidors.search"),!1),this.check("show_photos",a("card.showPhotos")),this.check("show_aging",a("card.showAging"),!1),this.linkCheck())}
      ${this.select("rows",a("card.humidorRows"),[[void 0,a("card.humidorRowsAll")],...[5,10,15,20,30].map(r=>[r,String(r)])])}
    `}};k("vitola-humidor-card-editor",ci);U("vitola-humidor-card","card.listHumidorName","card.listHumidorText",!1);U("vitola-last-review-card","card.listReviewName","card.listReviewText");U("vitola-pick-card","card.listPickName","card.listPickText");U("vitola-smoke-card","card.listSmokeName","card.listSmokeText");U("vitola-wishlist-card","card.listWishlistName","card.listWishlistText");U("vitola-stats-card","card.listStatsName","card.listStatsText");U("vitola-now-smoking-card","card.listNowName","card.listNowText");U("vitola-menu-card","card.listMenuName","card.listMenuText");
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
