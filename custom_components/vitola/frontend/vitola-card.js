var p={"card-de":"77bd374f3dd7","card-en-GB":"56a3f5ce20d0","card-es":"37ff50ce8041","card-fr":"7d71330df3c1","card-it":"efd2e4869e43","card-nl":"3d0ee6df2a9e","card-sv":"97169444444d","panel-de":"7c7b4d9db07f","panel-en-GB":"9d54cae76c96","panel-es":"410d7510544f","panel-fr":"c3c31c14d0fc","panel-it":"b2acc4289719","panel-nl":"9c83c84a2731","panel-sv":"a78cb3690ad4"};await Promise.race([customElements.whenDefined("home-assistant"),new Promise(i=>setTimeout(i,1e4))]);var ht={not_loaded:"Vitola is not loaded",message:"{message}",invalid_value:"{error}",given_away_not_number:"Given away must be a number of sticks",no_humidor:"No humidor {id}",no_place:"No place {id}",no_store:"No store {id}",no_cigar:"No cigar {id}",no_purchase:"No purchase {id}",no_holding:"No holding {id}",no_review:"No review {id}",no_photo:"No photo {id}",no_import:"No import {id}",no_smoke_session:"No smoke session {id}",no_wishlist_entry:"No wishlist entry {id}",no_count:"No count {id}",no_gathering:"No gathering {id}",no_guest:"No guest {id}",no_record:"No record {id}",use_purchase_action:"Use the purchase action for that",use_review_action:"Use the review action for that",use_photo_action:"Use the photo action for that",quantity_follows_sticks:"Quantity follows the sticks; use adjust to correct a count",move_sticks_off:"Move the sticks off {spots} first",smoke_still_going:"A smoke of it is still going; finish or cancel it first",humidor_has_sticks:"Move or smoke the sticks in it first",delete_purchases_first:"Delete this cigar's purchases first",delete_reviews_first:"Delete this cigar's reviews first",place_reviews_one:"{count} review was smoked here",place_reviews_other:"{count} reviews were smoked here",place_gatherings_one:"{count} gathering was here",place_gatherings_other:"{count} gatherings were here",photo_other_record:"That photo belongs to another record",photo_twice:"The same photo is listed twice",stick_has_cigar:"A stick from stock already has its cigar",purchase_other_cigar:"That purchase is a different cigar",score_range:"Score must be between 0 and {scale}",humidity_min_above_max:"Target humidity min is above max",shelf_names_differ:"Shelf names must be different",no_shelf_named:"There is no shelf named {shelf}",compartment_names_differ:"Compartment names on {shelf} must be different",order_empty:"An order needs at least one cigar",placed_mismatch:"Placed {placed} sticks but the purchase is {quantity}",placed_given_mismatch:"Placed {placed} and gave away {gone} sticks but the purchase is {quantity}",order_line:"Cigar {number}: {error}",say_which_humidor:"Say which humidor the sticks go in",placement_min:"Each placement needs at least 1 stick",humidor_no_shelf_named:"{humidor} has no shelf named {shelf}",humidor_no_shelf:"{humidor} has no shelf {shelf}",compartment_needs_shelf:"A compartment needs a shelf",shelf_no_compartment:"{shelf} has no compartment named {compartment}",take_mismatch:"There are {there} sticks there, not {quantity}",unknown_reason:"Unknown reason {reason}",none_in_stock:"No {cigar} in stock",count_negative:"A count cannot be negative",delete_purchase_instead:"Delete the purchase instead",cant_undo:"Can't undo: {problems}",row_error:"{row}: {error}",backup_not_json:"{name} is not a JSON file",backup_two_backups:"These files come from two different backups",backup_foreign_file:"{name} is not part of a My Humidor backup",backup_no_metadata:"The backup's metadata file is missing (humidor-backup-metadata-\u2026.json)",backup_version:"Vitola reads My Humidor backups version 2, not {version}",backup_other_backup:"{name} comes from a different backup",backup_row_count:"The backup says {total} {kind} but the files hold {rows}",backup_row_no_name:"A row ({key}) has no cigar name",import_unknown:"Unknown import",import_expired:"This import has expired; start again",import_no_files:"No files were uploaded",import_unknown_rows:"Unknown rows: {rows}",import_nothing_ticked:"Nothing is ticked to import",import_say_cigar:"Say which cigar {key} is",import_needs_brand:"{key}: a new cigar needs a brand",import_none_left:"{name}: none left to import",import_say_box:"Say where the sticks of box {box} go",import_new_humidor_shelves:"A new humidor has no shelves yet",import_already_undone:"This import was already undone",upload_bad_name:"Unusable file name",upload_too_large:"The files are too large (1 GB at most)",upload_out_of_order:"Piece out of order",upload_no_file:"No file in the upload",unknown_photo_kind:"Unknown photo kind {kind}",restore_expired:"This restore has expired; start again",restore_no_file:"No file was uploaded",restore_one_zip:"Upload one zip only",restore_busy:"A restore is already running",cant_restore:"Can't restore: {problems}",restore_added_meanwhile:"Something was added while restoring: {reasons}",count_finished:"This count is already finished",count_humidor_gone:"That humidor is gone; discard this count",count_shelf_gone:"{humidor} has no shelf {shelf} any more; discard this count",count_already_open:"A count of {humidor} is already open; resume or discard it",count_no_row:"No row {id} in this count",count_spot_outside:"That spot is not part of this count",count_only_found_removed:"Only a found cigar can be removed; count it as 0 instead",not_a_date:"Not a date: {value}",count_moved_uncounted:"{cigar} moved to {spot}, but none were counted there; add them there as found",count_move_same:"{cigar} can't move to where it is",count_stale:"Stock changed since these rows were counted; count them again first",count_uncounted_one:"{count} row is not counted yet",count_uncounted_other:"{count} rows are not counted yet",count_row_error:"{where}: {error}",count_undo_not_applied:"Only an applied count can be undone",count_undo_not_latest:"Only the most recent count can be undone",smoke_already_going:"You already have a smoke going: {cigar}",no_smoke_going:"No smoke is going",several_smokes_going:"More than one smoke is going; say which (session_id)",smoke_in_future:"A smoke can't start in the future",pick_what_smoking:"Pick what you're smoking",unknown_setting:"Unknown setting {setting}",smoke_needs_start:"A smoke needs a start time",mark_third:"Mark the second or final third",smoke_humidor_gone:"The humidor it came from is gone, so it can't go back; finish the smoke instead",smoke_already_finished:"That smoke was already finished",say_who:"Say who: a Home Assistant user or a guest",unknown_user:"Unknown Home Assistant user",only_of_cigar_there:"There are only {n} of {cigar} there",member_own_review:"A household member writes their own review",person_line:"Person {number}: {error}",only_sticks_there:"There are only {n} sticks there",smoke_in_gathering:"That smoke is already part of a gathering",member_smoke_review:"A household member's smoke is their review",no_person:"No person {id} in that gathering",gathering_needs_time:"A gathering needs a time",guest_exists:"{name} is already a guest; merge them instead",pick_two_guests:"Pick two different guests",guest_smoked_cigar:"A guest smoked this cigar at a gathering",already_on_wishlist:"{cigar} is already on the wishlist",off_wishlist_first:"Take this cigar off the wishlist first",not_on_wishlist:"{cigar} is not on the wishlist",give_cigar:"Give a cigar or a new cigar",tag_id_needed:"A tag id is needed",band_scan_failed:"Couldn't read the band: {reason}",calibration_no_sensor:"{humidor} has no sensor linked for this",calibration_reference_needed:"Give the reference value",calibration_offset_needed:"Give an offset, or a reference and a reading",calibration_offset_too_large:"An offset of {offset} is more than {max}. Check the sensor and the test",calibration_not_found:"That calibration is no longer there",smoke_by_or_window:"Give a smoke-by date or a smoke-by window, not both",no_supply:"No supply {id}",take_at_least_one:"Take at least one",csv_one_file:"Send one CSV file",csv_too_big:"The file is too large ({mb} MB at most). Split it into smaller files",csv_not_text:"This doesn't look like a CSV file. Save the sheet as CSV and try again",csv_empty:"The file is empty",csv_no_rows:"The file has a header row but no rows",csv_too_wide:"The file has more than {max} columns",csv_too_many_rows:"The file has more than {max} rows. Split it into smaller files",csv_unreadable:"The file can't be read as CSV: {error}",csv_row_not_importable:"Row {line} can't be imported; untick it",blind_host_adds:"At a blind tasting the host hands out the numbers: ask them to add you",blind_stick_from_number:"At a blind tasting the stick comes from the number",blind_one_number:"One number per person at a blind tasting",not_blind:"This isn't a blind tasting",blind_no_number:"There is no number {number} at this blind tasting",blind_sticks_left:"Not enough sticks for #{number}: {n} left",blind_needs_numbers:"A blind tasting needs at least one number",blind_too_many:"A blind tasting has at most {max} numbers",blind_number_cigar:"#{number}: pick a stick or a cigar",blind_until_reveal:"A blind smoke keeps its cigar hidden until the host reveals it",blind_revealed:"This blind tasting is already revealed",blind_host_reveals:"Only the host can reveal a blind tasting",blind_reveal_first:"Reveal the blind tasting first",blind_cigar:"A blind tasting not yet revealed uses this cigar",blind_own_line:"At a blind tasting you are one of the people, with your number",read_only:"An admin has made you read-only in Vitola. You can still log and change your own smokes",not_your_review:"That review is someone else's. You can change only your own",not_your_smoke:"That smoke is someone else's. You can change only your own",admins_only:"Only a Home Assistant admin can choose who is read-only"};var gt={years_one:"{count} year",years_other:"{count} years",months_one:"{count} month",months_other:"{count} months",weeks_one:"{count} week",weeks_other:"{count} weeks",days_one:"{count} day",days_other:"{count} days",span_years_months:"{years} {months}",reason:"{parts}",rested:"rested {span}",since_today:"in the humidor since today",rested_cap:"Rested {span}",since_today_cap:"In the humidor since today",past:"Past its window, {rested}",closing:"Window closing in {left}, {rested}",closing_today:"Window closes today, {rested}",ready:"Ready, {rested}",resting:"Resting, {rested}, ready in {left}",fresh:"Fresh, {rested}",favorite:"a favorite",scored:"you scored it {score}",scored_average:"you scored it {score} on average ({count} smokes)",not_tried:"not tried yet",minutes:"about {minutes} min",minutes_own:"about {minutes} min by your smokes",last_one:"your last one",or:"{a} or {b}",answer_minutes:"under {minutes} min",strength_mild:"mild",strength_mild_medium:"mild-medium",strength_medium:"medium",strength_medium_full:"medium-full",strength_full:"full",answer_humidors:"in {humidors}",answer_liked:"something you know you like",answer_new:"something you haven't tried",answer_like:"like {cigar}",answer_ready:"only ready to smoke",answer_no_last:"without last sticks",would_fit_one:"{count} cigar would fit",would_fit_other:"{count} cigars would fit",blocked_last:"Counting last sticks, {fit}.",blocked:"Without \u201C{answer}\u201D, {fit}.",nothing_in_stock:"Nothing in stock to pick from.",nothing_fits:"Nothing fits. {blocked}",nothing_together:"Nothing fits these answers together. Try fewer of them."};var pt={unreadable:"Not an image Vitola can read. Use JPEG, PNG, WebP or HEIC."};var mt={days:{one:"{count} day",other:"{count} days"},weeks:{one:"{count} week",other:"{count} weeks"},months:{one:"{count} month",other:"{count} months"},years:{one:"{count} year",other:"{count} years"},yearsMonths:"{years} {months}",intoHumidorToday:"into the humidor today",rested:"rested {span}",boxAge:"box {span} old",readySince:"since {date} \xB7 {rested} (goal {goal})",readyOn:"ready on {date}, {left} left \xB7 {rested} of {goal}",unit:"Unit",unitDays:"days",unitWeeks:"weeks",unitMonths:"months",unitYears:"years",onADate:"on a date",smokeBy:"smoke by {date}",windowEnded:"window ended {date}"};var ft={notSetUp:"Vitola is not set up. Add it under Settings \u2192 Devices & services.",invalidConfig:"Invalid configuration",humidorGone:"That humidor is no longer in Vitola.",editorTitle:"Title (optional)",editorHumidor:"Humidor",editorHumidors:"Humidors (none ticked: all)",editorAllHumidors:"All humidors",editorShowPhotos:"Show cigar picture",editorShowPhotosMany:"Show cigar pictures",humidorPick:"Pick a humidor in the card's settings.",openVitola:"Open Vitola",humidity:"humidity",temperature:"temperature",sticks:"sticks",empty:"Empty",noShelf:"No shelf",humidorOnly:"The only humidor",humidorPickOption:"Pick a humidor",humidorTitlePlaceholder:"The humidor's name",humidorShowClimate:"Show humidity and temperature",humidorShowShelves:"Show shelves and cigars",humidorShowRatings:"Show published and your scores",humidorRows:"Cigars to show",humidorRowsAll:"All",humidorMore:{one:"and 1 more cigar",other:"and {count} more cigars"},nowVisibilityHint:"To show this card only while someone is smoking, use the card\u2019s Visibility tab: binary_sensor.vitola_smoking is on.",reviewTitle:"Last review",reviewTitleMany:"Last reviews",reviewNone:"No reviews yet.",reviewNoneMine:"You have no reviews yet.",reviewCount:"How many",reviewLastN:{one:"The last one",other:"The last {count}"},reviewOnlyMine:"Only my reviews (the signed-in user's)",pickTitle:"Tonight's pick",pickLooking:"Looking\u2026",pickNothingFits:"Nothing fits these filters.",pickNothingInStock:"Nothing in stock to pick from.",pickAnother:"Another",pickSmoke:"Smoke this",pickMinutes:"Time you have",pickAnyLength:"Any length",pickUnder45:"Under 45 min",pickAboutHour:"About an hour",pickStrength:"Strength (none ticked: any)",strengthMildMedium:"Mild\u2013medium",strengthMediumFull:"Medium\u2013full",pickMood:"In the mood for",pickAnything:"Anything",pickLiked:"Something I like",pickNew:"Something new",pickReadyOnly:"Only ready to smoke (sticks without a rest goal count as ready)",pickIncludeLast:"Include last sticks (a cigar you have only one of)",smokeTitle:"Smoke one",smokeNothing:"Nothing in stock.",smokeButton:"Smoke",smokeRows:"Rows",smokeOrder:"Order",smokeOrderRecent:"Smoked most lately first",smokeOrderName:"By name",orderRating:"Highest published rating first",wishlistTitle:"Wishlist",wishlistNothing:"Nothing on the wishlist.",wishlistHigh:"High priority",wishlistLow:"Low priority",wishlistInStock:{one:"{count} in stock",other:"{count} in stock"},wishlistNoneInStock:"none in stock",wishlistBuy:"Buy",wishlistOrderPriority:"Priority, then newest",wishlistOrderNewest:"Newest first",statsTitle:"Stats",statsPeriod:"Period",statsPeriod_12m:"Last 12 months",statsPeriod_year:"This year",statsPeriod_all:"All time",statsSticks:"sticks",statsCigars:"cigars",statsSmokes_12m:"smokes, 12 months",statsSmokes_year:"smokes this year",statsSmokes_all:"smokes",statsAverage:"average score",statsValue:"value",statsSmokeFirst:"Smoke these first",statsSmokeFirstNone:"Nothing needs smoking soon.",statsRunningOut:"Running out",statsRunningOutNone:"Nothing you like is running out.",statsMore:{one:"and {count} more",other:"and {count} more"},statsShowTiles:"Show the figures",statsShowSmokeFirst:"Show Smoke these first",statsShowRunningOut:"Show Running out",statsLines:"Lines in each list",nowTitle:"Now smoking",nowNothing:"Nothing lit.",nowLit:"lit {time}",nowThird:"{third} third",nowMinutes:"{minutes} min",nowHours:"{hours} h {minutes} min",nowOnlyMine:"Only my smoke (the signed-in user's)",listWishlistName:"Vitola wishlist",listWishlistText:"The cigars you want, with priority, published rating and stock, each with a Buy button.",listStatsName:"Vitola stats",listStatsText:"Sticks, cigars, smokes, average score and value, with Smoke these first and Running out.",listNowName:"Vitola now smoking",listNowText:"The smokes going now, with the time since lit and the third.",listHumidorName:"Vitola humidor",listHumidorText:"What's in a humidor: humidity, temperature, sticks and the cigars on each shelf.",listReviewName:"Vitola last review",listReviewText:"The newest review (or the last few): cigar, score, date, place and the first line of the summary.",listPickName:"Vitola tonight's pick",listPickText:"One cigar from your stock for tonight, with where it is and why; the same all day, with Another and Smoke this.",listSmokeName:"Vitola smoke one",listSmokeText:"A short list of what's in stock, each with a Smoke button that opens Log a smoke for that stick."};var _t={save:"Save",cancel:"Cancel",delete:"Delete",edit:"Edit",add:"Add",back:"Back",close:"Close",remove:"Remove",done:"Done",retry:"Try again",loading:"Loading\u2026",saving:"Saving\u2026",yes:"Yes",no:"No",none:"None",notSet:"Not set",unknownCigar:"Unknown cigar",sticks:{one:"{count} stick",other:"{count} sticks"},cigars:{one:"{count} cigar",other:"{count} cigars"},ring:"{gauge} ring",restingYears:"resting {count} years",restingMonths:"resting {count} months",restingWeeks:"resting {count} weeks",restingDays:{one:"resting 1 day",other:"resting {count} days"},restingToday:"resting since today",boxPressed:"box-pressed",badgePublished:"Published",badgeYours:"Yours",badgeMarkPublished:"P",badgeMarkYours:"Y",badgePoints:"points",badgeOf:"of {scale}",badgeAverage:{one:"Average of 1 smoke",other:"Average of {count} smokes"},publishedEarlier:"Earlier: {list}",publishedHistory:"Published ratings",thirdFirst:"First third",thirdSecond:"Second third",thirdFinal:"Final third",goneAllHumidors:"All humidors",goneJournal:"Journal",conditionTemperature:"Temperature",conditionHumidity:"Humidity",conditionDewPoint:"Dew point",conditionWindSpeed:"Wind",conditionWindGust:"Gusts",conditionCondition:"Weather",conditionPm25:"PM2.5",conditionVoc:"VOC",conditionCo2:"CO\u2082",conditionHumidorHumidity7d:"Humidor, 7 days before"};var yt={title:"Door",sensor:"Door sensor",leftOpenAfter:"Left open after (minutes)",help:'Link a door or contact sensor to see when the humidor was opened, next to its climate history. "Door left open" turns on when the door stays open this long.',opened:{one:"The door was opened once in {span}.",other:"The door was opened {count} times in {span}."},notOpened:"The door was not opened in {span}.",spanSince:"the time since {date}, when the door's history starts",perDay:"About {perDay} a day.",longest:"Longest open: {duration}.",marked:"Each opening is marked on the graphs.",seconds:"{n} s",minutes:"{n} min",hours:"{h} h {m} min",noHistory:"No history for the door sensor {entity} in this period yet.",graphOpen:"door open",cardOpen:"Door open"};var wt={"shape.cigarillo":"Cigarillo","shape.robusto":"Robusto","shape.toro":"Toro","shape.corona":"Corona","shape.petit_corona":"Petit corona","shape.corona_gorda":"Corona gorda","shape.churchill":"Churchill","shape.double_corona":"Double corona","shape.lancero":"Lancero","shape.lonsdale":"Lonsdale","shape.panatela":"Panatela","shape.gordo":"Gordo","shape.rothschild":"Rothschild","shape.belicoso":"Belicoso","shape.torpedo":"Torpedo","shape.pyramid":"Pyramid","shape.perfecto":"Perfecto","shape.salomon":"Salomon","shape.figurado":"Figurado","shape.culebra":"Culebra","shape.cheroot":"Cheroot","shape.other":"Other","cap.triple_cap":"Triple cap","cap.pigtail":"Pigtail","cap.flag":"Flag","cap.sweet_tip":"Sweet tip","strength.mild":"Mild","strength.mild_medium":"Mild medium","strength.medium":"Medium","strength.medium_full":"Medium full","strength.full":"Full","setting.indoor":"Indoor","setting.outdoor":"Outdoor","setting.covered_outdoor":"Covered outdoor","humidorType.cabinet":"Cabinet","humidorType.desktop":"Desktop","humidorType.tupperdor":"Tupperdor","humidorType.coolerdor":"Coolerdor","humidorType.walk_in":"Walk in","humidorType.other":"Other","humidification.none":"None","humidification.boveda_62":"Boveda 62","humidification.boveda_65":"Boveda 65","humidification.boveda_69":"Boveda 69","humidification.boveda_72":"Boveda 72","humidification.beads":"Beads","humidification.active":"Active","supplyKind.humidity_pack":"Humidity pack","supplyKind.beads":"Beads","supplyKind.butane":"Butane","supplyKind.matches":"Matches","supplyKind.cedar":"Cedar","supplyKind.other":"Other","packaging.single":"Single","packaging.pack":"Pack","packaging.box":"Box","packaging.sampler":"Sampler","packaging.gift":"Gift","storeKind.online":"Online","storeKind.brick_and_mortar":"Brick and mortar","storeKind.duty_free":"Duty free","storeKind.private":"Private","cut.straight":"Straight","cut.v_cut":"V-cut","cut.punch":"Punch","cut.none":"None","light.torch":"Torch","light.soft_flame":"Soft flame","light.cedar":"Cedar","light.matches":"Matches","burn.even":"Even","burn.some_correction":"Some correction","burn.canoe":"Canoe","burn.tunnel":"Tunnel","ashFirmness.flaky":"Flaky","ashFirmness.medium":"Medium","ashFirmness.firm":"Firm","buyAgain.yes":"Yes","buyAgain.maybe":"Maybe","buyAgain.no":"No","priority.low":"Low","priority.normal":"Normal","priority.high":"High","third.first":"First","third.second":"Second","third.final":"Final","agingState.fresh":"Fresh","agingState.resting":"Resting","agingState.ready":"Ready","agingState.closing":"Window closing","agingState.past":"Past its window","goalUnit.days":"Days","goalUnit.weeks":"Weeks","goalUnit.months":"Months","goalUnit.years":"Years","humidorSort.custom":"My order","humidorSort.name":"Name","humidorSort.size":"Size","weather.clear-night":"Clear night","weather.cloudy":"Cloudy","weather.exceptional":"Exceptional","weather.fog":"Fog","weather.hail":"Hail","weather.lightning":"Lightning","weather.lightning-rainy":"Thunderstorm","weather.partlycloudy":"Partly cloudy","weather.pouring":"Pouring","weather.rainy":"Rainy","weather.snowy":"Snowy","weather.snowy-rainy":"Sleet","weather.sunny":"Sunny","weather.windy":"Windy","weather.windy-variant":"Windy, cloudy"};var bt={group_earth:"Earth",group_spice:"Spice",group_sweet:"Sweet",group_nut:"Nut",group_fruit:"Fruit",group_roast:"Roast",group_cream:"Cream",group_floral_herbal:"Floral / herbal",group_mineral:"Mineral",group_mine:"Yours",soil:"soil",leather:"leather",cedar:"cedar",oak:"oak",hay:"hay",mushroom:"mushroom","black pepper":"black pepper","red pepper":"red pepper",cinnamon:"cinnamon",clove:"clove",nutmeg:"nutmeg","baking spice":"baking spice",cocoa:"cocoa",chocolate:"chocolate",caramel:"caramel",honey:"honey",molasses:"molasses",vanilla:"vanilla","brown sugar":"brown sugar",almond:"almond",cashew:"cashew",peanut:"peanut",walnut:"walnut","dried fruit":"dried fruit",raisin:"raisin",citrus:"citrus",cherry:"cherry",fig:"fig",coffee:"coffee",espresso:"espresso",toast:"toast",char:"char",cream:"cream",butter:"butter",floral:"floral",grass:"grass",tea:"tea",mint:"mint",salt:"salt",mineral:"mineral"};var vt={emptyTitle:"Start with a humidor",emptyText:"Add your humidor, link its humidity and temperature sensors, then add the cigars in it.",add:"Add humidor",summary:{one:"{sticks} sticks in {count} humidor",other:"{sticks} sticks in {count} humidors"},printList:"Print list",supplies:"Supplies",suppliesLow:{one:"Supplies ({count} low)",other:"Supplies ({count} low)"},pick:"What should I smoke?",filterLabel:"Show",all:"All",ready:"Ready to smoke",readyCount:"Ready to smoke ({count})",sortLabel:"Sort",sortAria:"Sort humidors",reorder:"Reorder",reorderHelp:"Move the humidors into the order you want them shown.",moveUp:"Move {name} up",moveDown:"Move {name} down",up:"Up",down:"Down",byRating:"By rating",unrated:{one:"{count} cigar in stock has no published rating.",other:"{count} cigars in stock have no published rating."},readyEmpty:"Nothing has reached its rest goal yet. Set a goal on a purchase (or a default on the cigar or in Settings) to see it here once it is ready.",readySince:"ready since {date}",goneTitle:"This humidor is no longer in Vitola",goneText:"It was deleted, so the label or tag points nowhere now.",archived:"Archived humidor",allHumidors:"All humidors",missingShelf:"{humidor} has no shelf called \u201C{shelf}\u201D any more; it was renamed or removed. Here is the whole humidor.",labels:"Labels",sticksStat:"sticks",humidityStat:"humidity \xB7 {min}\u2013{max}%",temperatureStat:"temperature",climate:"Climate",noShelf:"No shelf",shelf:"Shelf",emptyShelf:"Empty",addHere:"Add cigars here"};var kt={left:"About {span} left at your pace",none:"Not smoked from your humidors in the last 12 months, so no pace yet",smokeFirstTitle:"Smoke these first",smokeFirstEmpty:"Nothing is near the end of its window or rested far beyond your usual.",runningOutTitle:"Running out",runningOutEmpty:"Nothing you score high is running low.",sticksLeft:{one:"{count} left",other:"{count} left"},windowEnded:"Window ended {date}",smokeBy:"Smoke by {date}",restedBeyond:"Rested {rested}, you usually smoke it at {usual}",atPace:"about {span} at your pace",lowMark:"at its low-stock mark",youScore:"you score it {score}",more:{one:"{count} more",other:"{count} more"}};var xt={addPurchase:"Add purchase",editPurchase:"Edit purchase",editHumidor:"Edit humidor",addHumidor:"Add humidor",editCigar:"Edit cigar",climate:"Climate",addToWishlist:"Add to wishlist",settings:"Settings",import:"Import from My Humidor",importCsv:"Import from a CSV file",editPlace:"Edit place",addPlace:"Add place",review:"Review",editReview:"Edit review",logSmoke:"Log a smoke",pick:"What should I smoke?",smoke:"Smoke",print:"Print list",share:"Share as image",humidor:"Humidor",box:"Box",labels:"Labels and tags",count:"Stock count",countHistory:"Past counts",gathering:"Smoking with others",editGathering:"Edit gathering",addCigar:"Add a cigar",supplies:"Supplies",addSupply:"Add supply",editSupply:"Edit supply",reviewDeleted:"This review was deleted.",photoTooLarge:"The photo is too large"};var $t={addPhoto:"Add photo",removePhoto:"Remove photo",uploading:"Uploading\u2026",previous:"Previous photo",next:"Next photo",couldNotRead:"Could not read the photo"};var St=["sv","es","de","fr","nl","it","en-GB"];var Pi=globalThis,$=Pi.__vitolaI18n??={language:"en",texts:{}},Ct=(i,e)=>{for(let[t,r]of Object.entries(e))i[t]={...i[t],...r}};function re(i,e){let t=$.texts[i]??={areas:{},exceptions:{},strings:{}};Ct(t.areas,e.areas),Ct(t.strings,e.strings),Object.assign(t.exceptions,e.exceptions)}var Tt=new Map,Ii=i=>{let e=Tt.get(i);return e||Tt.set(i,e=new Intl.PluralRules(i)),e},At=i=>St.find(e=>e.toLowerCase()===i);function Mi(i){let e=(i||"en").toLowerCase().replace("_","-");return At(e)??At(e.split("-")[0])??"en"}var be;function Et(i){be=i}function M(i){return i?ve(i.locale?.language||i.language):void 0}function ve(i){let e=Mi(i);if(be)return be.use(e);$.language=e}var ke=()=>$.language;function Rt(i,e){let t=e.indexOf(".");if(!(t<0))return $.texts[i]?.areas[e.slice(0,t)]?.[e.slice(t+1)]}function Hi(i,e){return e?i.replace(/\{(\w+)\}/g,(t,r)=>{let n=e[r];return n==null?t:String(n)}):i}function Pt(i,e){let t=ke(),r=Rt(t,i),n=t;if(r===void 0&&t!=="en"&&(r=Rt("en",i),n="en"),r!==void 0){if(typeof r!="string"){let s=Number(e?.count??0),a=Ii(n).select(s);r=r[a]??r.other}return Hi(r,e)}}function o(i,e){return Pt(i,e)??i}var It=i=>i?i.replace(/_/g," ").replace(/^\w/,e=>e.toUpperCase()):"";function S(i,e){return e==null||e===""?"":Pt(`enum.${i}.${e}`)??It(String(e))}var Ni=4e3,Oi=15e3,Li=6e5,ne=class{constructor(e,t=Ni,r=Oi,n=Wi){this.loaded=new Set;this.busy=new Set;this.attempts=new Map;this.waits=new Map;this.wanted="en";this.fetch=e,this.patience=t,this.retry=r,this.changed=n}use(e){if(this.wanted=e,e==="en"||this.loaded.has(e)){this.apply(e);return}let t=this.waits.get(e);if(t)return t;if(this.attempts.has(e)){this.apply(e),this.busy.has(e)||this.start(e);return}let r,n=Promise.race([this.start(e),new Promise(s=>r=setTimeout(s,this.patience))]).then(()=>{clearTimeout(r),this.waits.delete(e),this.wanted===e&&this.apply(e)});return this.waits.set(e,n),n}async start(e){let t=(this.attempts.get(e)??0)+1;this.attempts.set(e,t),this.busy.add(e);try{re(e,await this.fetch(e,t))}catch(r){console.warn(`Vitola: couldn't load the "${e}" texts, showing English`,r),setTimeout(()=>{this.wanted===e?this.start(e):this.busy.delete(e)},Math.min(this.retry*2**(t-1),Li));return}this.busy.delete(e),this.loaded.add(e),!this.waits.has(e)&&this.wanted===e&&(this.apply(e),this.changed())}apply(e){$.language=$.texts[e]?e:"en"}};function Wi(){let i=e=>{for(let t of e.querySelectorAll("*"))t.localName.startsWith("vitola-")&&t.requestUpdate?.(),t.shadowRoot&&i(t.shadowRoot)};i(document)}var Mt=i=>async(e,t)=>{let r=`${i}-${e}`,n=t>1?`&try=${t}`:"";return(await import(new URL(`./languages/${r}.js?v=${p[r]}${n}`,import.meta.url).href)).default};re("en",{areas:{aging:mt,card:ft,common:_t,door:yt,enum:wt,flavor:bt,humidors:vt,pace:kt,panel:xt,photos:$t},exceptions:ht,strings:{photo:pt,picker:gt}});Et(new ne(Mt("card")));var Ht=document.documentElement,Nt=()=>{ve(Ht.lang)};new MutationObserver(Nt).observe(Ht,{attributeFilter:["lang"]});Nt();function f(i,e){customElements.get(i)||customElements.define(i,e)}var se=globalThis,oe=se.ShadowRoot&&(se.ShadyCSS===void 0||se.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,xe=Symbol(),Ot=new WeakMap,G=class{constructor(e,t,r){if(this._$cssResult$=!0,r!==xe)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(oe&&e===void 0){let r=t!==void 0&&t.length===1;r&&(e=Ot.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),r&&Ot.set(t,e))}return e}toString(){return this.cssText}},Lt=i=>new G(typeof i=="string"?i:i+"",void 0,xe),_=(i,...e)=>{let t=i.length===1?i[0]:e.reduce((r,n,s)=>r+(a=>{if(a._$cssResult$===!0)return a.cssText;if(typeof a=="number")return a;throw Error("Value passed to 'css' function must be a 'css' function result: "+a+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(n)+i[s+1],i[0]);return new G(t,i,xe)},Wt=(i,e)=>{if(oe)i.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of e){let r=document.createElement("style"),n=se.litNonce;n!==void 0&&r.setAttribute("nonce",n),r.textContent=t.cssText,i.appendChild(r)}},$e=oe?i=>i:i=>i instanceof CSSStyleSheet?(e=>{let t="";for(let r of e.cssRules)t+=r.cssText;return Lt(t)})(i):i;var{is:Di,defineProperty:Ui,getOwnPropertyDescriptor:Bi,getOwnPropertyNames:zi,getOwnPropertySymbols:Fi,getPrototypeOf:Vi}=Object,ae=globalThis,Dt=ae.trustedTypes,ji=Dt?Dt.emptyScript:"",Gi=ae.reactiveElementPolyfillSupport,K=(i,e)=>i,Se={toAttribute(i,e){switch(e){case Boolean:i=i?ji:null;break;case Object:case Array:i=i==null?i:JSON.stringify(i)}return i},fromAttribute(i,e){let t=i;switch(e){case Boolean:t=i!==null;break;case Number:t=i===null?null:Number(i);break;case Object:case Array:try{t=JSON.parse(i)}catch{t=null}}return t}},Bt=(i,e)=>!Di(i,e),Ut={attribute:!0,type:String,converter:Se,reflect:!1,useDefault:!1,hasChanged:Bt};Symbol.metadata??=Symbol("metadata"),ae.litPropertyMetadata??=new WeakMap;var E=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=Ut){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let r=Symbol(),n=this.getPropertyDescriptor(e,r,t);n!==void 0&&Ui(this.prototype,e,n)}}static getPropertyDescriptor(e,t,r){let{get:n,set:s}=Bi(this.prototype,e)??{get(){return this[t]},set(a){this[t]=a}};return{get:n,set(a){let u=n?.call(this);s?.call(this,a),this.requestUpdate(e,u,r)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??Ut}static _$Ei(){if(this.hasOwnProperty(K("elementProperties")))return;let e=Vi(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(K("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(K("properties"))){let t=this.properties,r=[...zi(t),...Fi(t)];for(let n of r)this.createProperty(n,t[n])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[r,n]of t)this.elementProperties.set(r,n)}this._$Eh=new Map;for(let[t,r]of this.elementProperties){let n=this._$Eu(t,r);n!==void 0&&this._$Eh.set(n,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let r=new Set(e.flat(1/0).reverse());for(let n of r)t.unshift($e(n))}else e!==void 0&&t.push($e(e));return t}static _$Eu(e,t){let r=t.attribute;return r===!1?void 0:typeof r=="string"?r:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let r of t.keys())this.hasOwnProperty(r)&&(e.set(r,this[r]),delete this[r]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Wt(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,r){this._$AK(e,r)}_$ET(e,t){let r=this.constructor.elementProperties.get(e),n=this.constructor._$Eu(e,r);if(n!==void 0&&r.reflect===!0){let s=(r.converter?.toAttribute!==void 0?r.converter:Se).toAttribute(t,r.type);this._$Em=e,s==null?this.removeAttribute(n):this.setAttribute(n,s),this._$Em=null}}_$AK(e,t){let r=this.constructor,n=r._$Eh.get(e);if(n!==void 0&&this._$Em!==n){let s=r.getPropertyOptions(n),a=typeof s.converter=="function"?{fromAttribute:s.converter}:s.converter?.fromAttribute!==void 0?s.converter:Se;this._$Em=n;let u=a.fromAttribute(t,s.type);this[n]=u??this._$Ej?.get(n)??u,this._$Em=null}}requestUpdate(e,t,r,n=!1,s){if(e!==void 0){let a=this.constructor;if(n===!1&&(s=this[e]),r??=a.getPropertyOptions(e),!((r.hasChanged??Bt)(s,t)||r.useDefault&&r.reflect&&s===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,r))))return;this.C(e,t,r)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:r,reflect:n,wrapped:s},a){r&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),s!==!0||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||r||(t=void 0),this._$AL.set(e,t)),n===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[n,s]of this._$Ep)this[n]=s;this._$Ep=void 0}let r=this.constructor.elementProperties;if(r.size>0)for(let[n,s]of r){let{wrapped:a}=s,u=this[n];a!==!0||this._$AL.has(n)||u===void 0||this.C(n,void 0,s,u)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(r=>r.hostUpdate?.()),this.update(t)):this._$EM()}catch(r){throw e=!1,this._$EM(),r}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(e){}firstUpdated(e){}};E.elementStyles=[],E.shadowRootOptions={mode:"open"},E[K("elementProperties")]=new Map,E[K("finalized")]=new Map,Gi?.({ReactiveElement:E}),(ae.reactiveElementVersions??=[]).push("2.1.2");var Ie=globalThis,zt=i=>i,le=Ie.trustedTypes,Ft=le?le.createPolicy("lit-html",{createHTML:i=>i}):void 0,Yt="$lit$",H=`lit$${Math.random().toFixed(9).slice(2)}$`,Jt="?"+H,Ki=`<${Jt}>`,W=document,Y=()=>W.createComment(""),J=i=>i===null||typeof i!="object"&&typeof i!="function",Me=Array.isArray,qi=i=>Me(i)||typeof i?.[Symbol.iterator]=="function",Ce=`[ 	
\f\r]`,q=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Vt=/-->/g,jt=/>/g,O=RegExp(`>|${Ce}(?:([^\\s"'>=/]+)(${Ce}*=${Ce}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Gt=/'/g,Kt=/"/g,Xt=/^(?:script|style|textarea|title)$/i,He=i=>(e,...t)=>({_$litType$:i,strings:e,values:t}),l=He(1),Sn=He(2),Cn=He(3),D=Symbol.for("lit-noChange"),h=Symbol.for("lit-nothing"),qt=new WeakMap,L=W.createTreeWalker(W,129);function Zt(i,e){if(!Me(i)||!i.hasOwnProperty("raw"))throw Error("invalid template strings array");return Ft!==void 0?Ft.createHTML(e):e}var Yi=(i,e)=>{let t=i.length-1,r=[],n,s=e===2?"<svg>":e===3?"<math>":"",a=q;for(let u=0;u<t;u++){let d=i[u],c,g,m=-1,x=0;for(;x<d.length&&(a.lastIndex=x,g=a.exec(d),g!==null);)x=a.lastIndex,a===q?g[1]==="!--"?a=Vt:g[1]!==void 0?a=jt:g[2]!==void 0?(Xt.test(g[2])&&(n=RegExp("</"+g[2],"g")),a=O):g[3]!==void 0&&(a=O):a===O?g[0]===">"?(a=n??q,m=-1):g[1]===void 0?m=-2:(m=a.lastIndex-g[2].length,c=g[1],a=g[3]===void 0?O:g[3]==='"'?Kt:Gt):a===Kt||a===Gt?a=O:a===Vt||a===jt?a=q:(a=O,n=void 0);let I=a===O&&i[u+1].startsWith("/>")?" ":"";s+=a===q?d+Ki:m>=0?(r.push(c),d.slice(0,m)+Yt+d.slice(m)+H+I):d+H+(m===-2?u:I)}return[Zt(i,s+(i[t]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),r]},X=class i{constructor({strings:e,_$litType$:t},r){let n;this.parts=[];let s=0,a=0,u=e.length-1,d=this.parts,[c,g]=Yi(e,t);if(this.el=i.createElement(c,r),L.currentNode=this.el.content,t===2||t===3){let m=this.el.content.firstChild;m.replaceWith(...m.childNodes)}for(;(n=L.nextNode())!==null&&d.length<u;){if(n.nodeType===1){if(n.hasAttributes())for(let m of n.getAttributeNames())if(m.endsWith(Yt)){let x=g[a++],I=n.getAttribute(m).split(H),ie=/([.?@])?(.*)/.exec(x);d.push({type:1,index:s,name:ie[2],strings:I,ctor:ie[1]==="."?Ae:ie[1]==="?"?Re:ie[1]==="@"?Ee:z}),n.removeAttribute(m)}else m.startsWith(H)&&(d.push({type:6,index:s}),n.removeAttribute(m));if(Xt.test(n.tagName)){let m=n.textContent.split(H),x=m.length-1;if(x>0){n.textContent=le?le.emptyScript:"";for(let I=0;I<x;I++)n.append(m[I],Y()),L.nextNode(),d.push({type:2,index:++s});n.append(m[x],Y())}}}else if(n.nodeType===8)if(n.data===Jt)d.push({type:2,index:s});else{let m=-1;for(;(m=n.data.indexOf(H,m+1))!==-1;)d.push({type:7,index:s}),m+=H.length-1}s++}}static createElement(e,t){let r=W.createElement("template");return r.innerHTML=e,r}};function B(i,e,t=i,r){if(e===D)return e;let n=r!==void 0?t._$Co?.[r]:t._$Cl,s=J(e)?void 0:e._$litDirective$;return n?.constructor!==s&&(n?._$AO?.(!1),s===void 0?n=void 0:(n=new s(i),n._$AT(i,t,r)),r!==void 0?(t._$Co??=[])[r]=n:t._$Cl=n),n!==void 0&&(e=B(i,n._$AS(i,e.values),n,r)),e}var Te=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:r}=this._$AD,n=(e?.creationScope??W).importNode(t,!0);L.currentNode=n;let s=L.nextNode(),a=0,u=0,d=r[0];for(;d!==void 0;){if(a===d.index){let c;d.type===2?c=new Z(s,s.nextSibling,this,e):d.type===1?c=new d.ctor(s,d.name,d.strings,this,e):d.type===6&&(c=new Pe(s,this,e)),this._$AV.push(c),d=r[++u]}a!==d?.index&&(s=L.nextNode(),a++)}return L.currentNode=W,n}p(e){let t=0;for(let r of this._$AV)r!==void 0&&(r.strings!==void 0?(r._$AI(e,r,t),t+=r.strings.length-2):r._$AI(e[t])),t++}},Z=class i{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,r,n){this.type=2,this._$AH=h,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=r,this.options=n,this._$Cv=n?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=B(this,e,t),J(e)?e===h||e==null||e===""?(this._$AH!==h&&this._$AR(),this._$AH=h):e!==this._$AH&&e!==D&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):qi(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==h&&J(this._$AH)?this._$AA.nextSibling.data=e:this.T(W.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:r}=e,n=typeof r=="number"?this._$AC(e):(r.el===void 0&&(r.el=X.createElement(Zt(r.h,r.h[0]),this.options)),r);if(this._$AH?._$AD===n)this._$AH.p(t);else{let s=new Te(n,this),a=s.u(this.options);s.p(t),this.T(a),this._$AH=s}}_$AC(e){let t=qt.get(e.strings);return t===void 0&&qt.set(e.strings,t=new X(e)),t}k(e){Me(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,r,n=0;for(let s of e)n===t.length?t.push(r=new i(this.O(Y()),this.O(Y()),this,this.options)):r=t[n],r._$AI(s),n++;n<t.length&&(this._$AR(r&&r._$AB.nextSibling,n),t.length=n)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let r=zt(e).nextSibling;zt(e).remove(),e=r}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},z=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,r,n,s){this.type=1,this._$AH=h,this._$AN=void 0,this.element=e,this.name=t,this._$AM=n,this.options=s,r.length>2||r[0]!==""||r[1]!==""?(this._$AH=Array(r.length-1).fill(new String),this.strings=r):this._$AH=h}_$AI(e,t=this,r,n){let s=this.strings,a=!1;if(s===void 0)e=B(this,e,t,0),a=!J(e)||e!==this._$AH&&e!==D,a&&(this._$AH=e);else{let u=e,d,c;for(e=s[0],d=0;d<s.length-1;d++)c=B(this,u[r+d],t,d),c===D&&(c=this._$AH[d]),a||=!J(c)||c!==this._$AH[d],c===h?e=h:e!==h&&(e+=(c??"")+s[d+1]),this._$AH[d]=c}a&&!n&&this.j(e)}j(e){e===h?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},Ae=class extends z{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===h?void 0:e}},Re=class extends z{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==h)}},Ee=class extends z{constructor(e,t,r,n,s){super(e,t,r,n,s),this.type=5}_$AI(e,t=this){if((e=B(this,e,t,0)??h)===D)return;let r=this._$AH,n=e===h&&r!==h||e.capture!==r.capture||e.once!==r.once||e.passive!==r.passive,s=e!==h&&(r===h||n);n&&this.element.removeEventListener(this.name,this,r),s&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},Pe=class{constructor(e,t,r){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=r}get _$AU(){return this._$AM._$AU}_$AI(e){B(this,e)}};var Ji=Ie.litHtmlPolyfillSupport;Ji?.(X,Z),(Ie.litHtmlVersions??=[]).push("3.3.3");var Qt=(i,e,t)=>{let r=t?.renderBefore??e,n=r._$litPart$;if(n===void 0){let s=t?.renderBefore??null;r._$litPart$=n=new Z(e.insertBefore(Y(),s),s,void 0,t??{})}return n._$AI(i),n};var Ne=globalThis,v=class extends E{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=Qt(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return D}};v._$litElement$=!0,v.finalized=!0,Ne.litElementHydrateSupport?.({LitElement:v});var Xi=Ne.litElementPolyfillSupport;Xi?.({LitElement:v});(Ne.litElementVersions??=[]).push("4.2.2");var Oe=i=>!!i?.read_only,ei=(i,e,t)=>!Oe(i)||e!=null&&e===t;var ti=(i,e)=>i.name.localeCompare(e.name,void 0,{sensitivity:"base",numeric:!0});function ii(i,e){let t=e.humidor_sort??"custom";return t==="name"?[...i].sort(ti):t==="size"?[...i].sort((r,n)=>{let s=r.capacity??null,a=n.capacity??null;return s!==a?s==null?1:a==null?-1:a-s:ti(r,n)}):Zi(i,e.humidor_order??[])}function Zi(i,e){let t=new Map(e.map((n,s)=>[n,s])),r=(n,s)=>t.get(n.id)??e.length+s;return i.map((n,s)=>({h:n,key:r(n,s)})).sort((n,s)=>n.key-s.key).map(({h:n})=>n)}function C(i){return i?.band_photo_id??i?.photo_ids?.[0]}var Le=8*1024*1024,P={data:i=>i.callWS({type:"vitola/data"}),subscribe:(i,e)=>i.connection.subscribeMessage(e,{type:"vitola/subscribe"}),create:(i,e,t)=>i.callWS({type:"vitola/create",record_type:e,values:t}),update:(i,e,t,r)=>i.callWS({type:"vitola/update",record_type:e,record_id:t,values:r}),remove:(i,e,t)=>i.callWS({type:"vitola/delete",record_type:e,record_id:t}),addPurchase:(i,e,t,r)=>i.callWS({type:"vitola/add_purchase",purchase:e,placements:t,...r?{new_cigar:r}:{}}),addOrder:(i,e)=>i.callWS({type:"vitola/add_order",lines:e}),move:(i,e,t,r,n,s)=>i.callWS({type:"vitola/move",holding_id:e,humidor_id:t,shelf:r,compartment:n,quantity:s}),takeOut:(i,e,t,r,n)=>i.callWS({type:"vitola/remove",holding_id:e,quantity:t,reason:r,...n?{to:n}:{}}),adjust:(i,e,t)=>i.callWS({type:"vitola/adjust",holding_id:e,quantity:t}),logReview:(i,e,t={})=>i.callWS({type:"vitola/log_review",review:e,...t}),conditions:(i,e)=>i.callWS({type:"vitola/conditions",...e}),where:(i,e)=>i.callWS({type:"vitola/where",...e?{started_at:e}:{}}),myLocation:i=>i.callWS({type:"vitola/my_location"}),smokeStart:(i,e)=>i.callWS({type:"vitola/smoke/start",...e}),smokeUpdate:(i,e,t)=>i.callWS({type:"vitola/smoke/update",session_id:e,values:t}),smokeMark:(i,e,t)=>i.callWS({type:"vitola/smoke/mark",session_id:e,third:t}),smokeFinish:(i,e,t)=>i.callWS({type:"vitola/smoke/finish",session_id:e,...t!=null?{duration_min:t}:{}}),smokeCancel:(i,e)=>i.callWS({type:"vitola/smoke/cancel",session_id:e}),settings:(i,e)=>i.callWS({type:"vitola/settings",values:e}),stats:(i,e)=>i.callWS({type:"vitola/stats",period:e}),statsCalendar:(i,e,t)=>i.callWS({type:"vitola/stats_calendar",period:e,...t!=null?{year:t}:{}}),tagLink:(i,e,t,r=!0)=>i.callWS({type:"vitola/tag_link",tag_id:e,target:t,open_on_phone:r}),readLink:(i,e)=>i.callWS({type:"vitola/read_link",url:e}),linkImage:(i,e)=>i.callWS({type:"vitola/link_image",url:e}),bandScanStatus:i=>i.callWS({type:"vitola/band_scan_status"}),scanBand:(i,e)=>i.callWS({type:"vitola/scan_band",photo_id:e}),importStart:i=>i.callWS({type:"vitola/import/start"}),importPreview:(i,e)=>i.callWS({type:"vitola/import/preview",session:e}),importCommit:(i,e,t)=>i.callWS({type:"vitola/import/commit",session:e,...t}),importCancel:(i,e)=>i.callWS({type:"vitola/import/cancel",session:e}),csvPreview:(i,e,t,r)=>i.callWS({type:"vitola/import/csv_preview",session:e,...t?{mapping:t}:{},options:r??{}}),csvCommit:(i,e,t)=>i.callWS({type:"vitola/import/csv_commit",session:e,...t}),importUndo:(i,e)=>i.callWS({type:"vitola/import/undo",import_id:e}),async importFile(i,e,t,r,n=t.name){for(let s=0;s<t.size||s===0;s+=Le){let a=t.slice(s,s+Le),u=`/api/vitola/import/${e}?name=${encodeURIComponent(n)}&offset=${s}`,d=await i.fetchWithAuth(u,{method:"POST",body:a});if(!d.ok){let c=await d.json().catch(()=>({}));throw ri(c,c.message||d.statusText)}if(r(Math.min(s+Le,t.size)),t.size===0)break}},async download(i,e){let{path:t}=await i.callWS({type:"auth/sign_path",path:`/api/vitola/export/${e}`,expires:60}),r=document.createElement("a");r.href=t,r.download="",document.body.appendChild(r),r.click(),r.remove()},async upload(i,e,t,r="photo.jpg"){let n=new FormData;n.append("file",e,r),n.append("kind",t);let s=await i.fetchWithAuth("/api/vitola/photos",{method:"POST",body:n});if(!s.ok){let a=await s.json().catch(()=>({}));throw ri(a,a.message||(s.status===413?o("panel.photoTooLarge"):s.statusText))}return s.json()}},de=class{constructor(e){this.data=e;this.humidors=new Map;this.stores=new Map;this.cigars=new Map;this.purchases=new Map;this.places=new Map;this.reviews=new Map;this.photos=new Map;this.holdings=new Map;e.humidors.forEach(t=>this.humidors.set(t.id,t)),e.stores.forEach(t=>this.stores.set(t.id,t)),e.cigars.forEach(t=>this.cigars.set(t.id,t)),e.purchases.forEach(t=>this.purchases.set(t.id,t)),e.places.forEach(t=>this.places.set(t.id,t)),e.reviews.forEach(t=>this.reviews.set(t.id,t)),e.photos.forEach(t=>this.photos.set(t.id,t)),e.holdings.forEach(t=>this.holdings.set(t.id,t))}get settings(){return this.data.settings}get readOnly(){return Oe(this.data.access)}canEditReview(e,t){return ei(this.data.access,e.smoked_by,t)}shownHumidors(){return ii(this.data.humidors.filter(e=>!e.archived),this.settings)}reviewsOf(e){return this.data.reviews.filter(t=>!e||t.cigar_id===e).sort((t,r)=>r.started_at.localeCompare(t.started_at))}averageScore(e){let t=e.filter(r=>r.score!=null&&r.cigar_id);return t.length?t.reduce((r,n)=>r+(n.score??0),0)/t.length:null}get flavorGroups(){let e=Object.entries(this.data.flavor_wheel),t=this.settings.custom_flavors;return t.length?[...e,["mine",t]]:e}cigarOf(e){let t=this.purchases.get(e.purchase_id);return t?this.cigars.get(t.cigar_id):void 0}holdingsIn(e){return this.data.holdings.filter(t=>t.humidor_id===e)}holdingsOf(e){return this.data.holdings.filter(t=>this.cigarOf(t)?.id===e)}stock(e){return this.holdingsOf(e).reduce((t,r)=>t+r.quantity,0)}sessionsFor(e){return(this.data.sessions??[]).filter(t=>t.smoked_by==null||t.smoked_by===e)}defaultPlace(e){let t=this.data.places.filter(u=>u.is_home),r=u=>t.find(d=>d.id===u.place_id),n=this.reviewsOf(),s=n.find(u=>u.smoked_by===e&&r(u)),a=n.find(u=>r(u));return s&&r(s)||a&&r(a)||t.find(u=>u.setting==="indoor")||t[0]}};function ri(i,e){let t=new Error(e);for(let r of["translation_domain","translation_key","translation_placeholders"])i?.[r]!==void 0&&(t[r]=i[r]);return t}function We(i,e){let t=e.indexOf(".");return t<0?$.texts[i]?.exceptions[e]:$.texts[i]?.strings[e.slice(0,t)]?.[e.slice(t+1)]}var Qi=i=>!!i&&typeof i=="object"&&typeof i.key=="string";function De(i){if(i==null)return"";if(Qi(i))return Ue(i);if(typeof i=="object"&&Array.isArray(i.items)){let e=i;return e.items.map(De).join(e.sep??"; ")}return String(i)}function Ue(i){let e=We(ke(),i.key)??We("en",i.key);if(e===void 0)return i.key;i.key.includes(".")||(e=e.replace(/\.$/,""));let t=i.params??{};return e.replace(/\{(\w+)\}/g,(r,n)=>n in t?De(t[n]):r)}function Q(i){if(i&&typeof i=="object"){let e=i;if(e.translation_domain==="vitola"&&e.translation_key&&We("en",e.translation_key)!==void 0)return Ue({key:e.translation_key,params:e.translation_placeholders});if("message"in e)return String(e.message)}return String(i)}var ce=i=>De(i);var ue="/vitola";function Be(i){switch(i.view){case"humidors":return"";case"cigar":return`/cigar/${i.id}`;case"purchase":return i.wishlistId?`/purchase/wishlist/${i.wishlistId}`:i.cigarId?`/purchase/cigar/${i.cigarId}`:i.humidorId?`/purchase/humidor/${i.humidorId}`:"/purchase";case"purchase-edit":return`/purchase/${i.id}/edit`;case"humidor-form":return i.id?`/humidor/${i.id}`:"/humidor/new";case"climate":return`/humidor/${i.id}/climate`;case"cigar-form":return`/cigar/${i.id}/edit`;case"compare":return`/cigar/${i.cigarId}/compare`;case"journal":return"/journal";case"stats":return"/stats";case"year":return`/stats/year${i.year?`/${i.year}`:""}${i.year&&i.share?"/share":""}`;case"wishlist":return"/wishlist";case"wishlist-add":return"/wishlist/add";case"settings":return"/settings";case"import":return"/settings/import";case"import-csv":return"/settings/import-csv";case"place-form":return i.id?`/place/${i.id}`:"/place/new";case"review":return`/review/${i.id}`;case"pick":return"/pick";case"smoke":return`/smoke/${i.id}`;case"print":return"/print";case"share":return i.reviewId?`/review/${i.reviewId}/share`:`/cigar/${i.cigarId}/share`;case"count":return`/count/${i.id}`;case"count-history":return`/counts/${i.humidorId}`;case"gathering":return`/gathering/${i.id}`;case"gathering-form":return`/gathering/${i.id}/edit`;case"supplies":return"/supplies";case"supply-form":return i.id?`/supplies/${i.id}`:"/supplies/new";case"blind-form":return"/blind/new";case"review-form":return i.id?`/review/${i.id}/edit`:i.gatheringId?`/review/new/gathering/${i.gatheringId}`:i.holdingId?`/review/new/holding/${i.holdingId}`:i.purchaseId?`/review/new/purchase/${i.purchaseId}${i.humidorId?`/${i.humidorId}`:""}`:i.cigarId?`/review/new/cigar/${i.cigarId}`:"/review/new";case"humidor":return`/humidors/${i.id}${i.shelf!=null?`/shelf/${encodeURIComponent(i.shelf)}`:""}`;case"box":return`/box/${i.id}${i.smoke?"/smoke":""}`;case"labels":return i.humidorId?`/labels/humidor/${i.humidorId}`:"/labels"}}function y(i,e,t=!1){let r=ue+Be(e);t?history.replaceState(history.state,"",r):history.pushState({vitola:!0},"",r),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:t}}))}var k=i=>i?[i.brand,i.line,i.vitola_name].filter(Boolean).join(" "):o("common.unknownCigar"),he=(i,e)=>(e?.published_rating??-1)-(i?.published_rating??-1);var ni=(i,e)=>{let t=10**e;return Math.round(i*t)/t};function si(i,e,t){if(e==null)return"";try{return new Intl.NumberFormat(i.locale?.language||i.language,{style:"currency",currency:t||i.config.currency||"USD"}).format(e)}catch{return`${e} ${t??""}`.trim()}}function ge(i,e){return e?new Date(e+"T00:00:00").toLocaleDateString(i.locale?.language||i.language,{year:"numeric",month:"short",day:"numeric"}):""}var pe=()=>{let i=new Date,e=t=>String(t).padStart(2,"0");return`${i.getFullYear()}-${e(i.getMonth()+1)}-${e(i.getDate())}`};var er={temperature:"common.conditionTemperature",humidity:"common.conditionHumidity",dew_point:"common.conditionDewPoint",wind_speed:"common.conditionWindSpeed",wind_gust:"common.conditionWindGust",condition:"common.conditionCondition",pm25:"common.conditionPm25",voc:"common.conditionVoc",co2:"common.conditionCo2",humidor_humidity_7d:"common.conditionHumidorHumidity7d"},as=Object.keys(er);var oi=_`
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
`;var tr=24*3600,ir=12*3600*1e3,ze=new Map;function ai(i,e,t){let r=`/api/vitola/photos/${e}${t==="thumb"?"/thumb":""}`,n=ze.get(r);if(n&&Date.now()-n.at<ir)return n.url;let s=i.callWS({type:"auth/sign_path",path:r,expires:tr}).then(a=>a.path);return s.catch(()=>ze.delete(r)),ze.set(r,{at:Date.now(),url:s}),s}var rr=/image\/avif/i,nr=15*1024*1024;async function sr(i){if(!rr.test(i.type)&&i.size<=nr)return i;try{return await or(i)}catch{return i}}async function or(i){let e=await createImageBitmap(i),t=Math.min(1,3e3/Math.max(e.width,e.height)),r=document.createElement("canvas");return r.width=Math.round(e.width*t),r.height=Math.round(e.height*t),r.getContext("2d").drawImage(e,0,0,r.width,r.height),new Promise((n,s)=>r.toBlob(a=>a?n(a):s(new Error(o("photos.couldNotRead"))),"image/jpeg",.9))}var Fe=class extends v{constructor(){super(...arguments);this.size="thumb";this._src="";this._full="";this._loaded=""}static{this.properties={hass:{attribute:!1},photoId:{attribute:!1},size:{},_src:{state:!0},_full:{state:!0}}}willUpdate(){this.photoId&&this._loaded!==this.photoId&&(this._loaded=this.photoId,this._src="",ai(this.hass,this.photoId,this.size).then(t=>this._src=t).catch(()=>{}))}async open(){this._full=await ai(this.hass,this.photoId,"full")}render(){return l`
      ${this._src?l`<img src=${this._src} alt="" loading="lazy" @click=${this.open} />`:l`<div class="blank"></div>`}
      ${this._full?l`<div class="lightbox" @click=${()=>this._full=""}><img src=${this._full} alt="" /></div>`:h}
    `}static{this.styles=_`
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
  `}};f("vitola-photo",Fe);var Ve=class extends v{constructor(){super(...arguments);this.photoIds=[];this._at=0}static{this.properties={hass:{attribute:!1},photoIds:{attribute:!1},_at:{state:!0}}}get strip(){return this.renderRoot.querySelector(".strip")}scrolled(){let t=this.strip;t?.clientWidth&&(this._at=Math.round(Math.abs(t.scrollLeft)/t.clientWidth))}step(t){let r=this.strip;r?.scrollBy({left:t*r.clientWidth,behavior:"smooth"})}render(){let t=this.photoIds;if(!t.length)return h;let r=t.length>1;return l`
      <div class="strip" @scroll=${this.scrolled}>
        ${t.map(n=>l`<vitola-photo size="full" .hass=${this.hass} .photoId=${n}></vitola-photo>`)}
      </div>
      ${r?l`<span class="count" aria-hidden="true">${this._at+1} / ${t.length}</span>
            ${this._at>0?l`<button class="step back" aria-label=${o("photos.previous")} @click=${()=>this.step(-1)}>‹</button>`:h}
            ${this._at<t.length-1?l`<button class="step on" aria-label=${o("photos.next")} @click=${()=>this.step(1)}>›</button>`:h}`:h}
      <div class="corner"><slot name="corner"></slot></div>
    `}static{this.styles=_`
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
  `}};f("vitola-hero",Ve);var je=class extends v{constructor(){super(...arguments);this.photoIds=[];this.kind="smoke";this.editable=!1;this.max=0;this.addLabel="";this._busy=0;this._error=""}static{this.properties={hass:{attribute:!1},photoIds:{attribute:!1},kind:{},editable:{type:Boolean},max:{type:Number},addLabel:{},_busy:{state:!0},_error:{state:!0}}}emit(t){this.photoIds=t,this.dispatchEvent(new CustomEvent("photos-changed",{detail:t}))}async picked(t){let r=t.target,n=[...r.files??[]];this.max&&(n=n.slice(0,Math.max(0,this.max-this.photoIds.length))),r.value="",this._error="";for(let s of n){this._busy++;try{let a=await P.upload(this.hass,await sr(s),this.kind,s.name);this.emit([...this.photoIds,a.id])}catch(a){this._error=Q(a)}finally{this._busy--}}}render(){return!this.editable&&!this.photoIds.length?h:l`
      <div class="grid">
        ${this.photoIds.map(t=>l`<div class="cell">
            <vitola-photo .hass=${this.hass} .photoId=${t}></vitola-photo>
            ${this.editable?l`<button class="remove" aria-label=${o("photos.removePhoto")} @click=${()=>this.emit(this.photoIds.filter(r=>r!==t))}>✕</button>`:h}
          </div>`)}
        ${this._busy?l`<div class="cell busy muted">${o("photos.uploading")}</div>`:h}
        ${this.editable&&!(this.max&&this.photoIds.length+this._busy>=this.max)?l`<label class="cell add">
              <input type="file" accept="image/*" ?multiple=${this.max!==1} @change=${this.picked} />
              <svg viewBox="0 0 24 24"><path d="M4,4H7L9,2H15L17,4H20A2,2 0 0,1 22,6V18A2,2 0 0,1 20,20H4A2,2 0 0,1 2,18V6A2,2 0 0,1 4,4M12,7A5,5 0 0,0 7,12A5,5 0 0,0 12,17A5,5 0 0,0 17,12A5,5 0 0,0 12,7M12,9A3,3 0 0,1 15,12A3,3 0 0,1 12,15A3,3 0 0,1 9,12A3,3 0 0,1 12,9Z" /></svg>
              <span>${this.addLabel||o("photos.addPhoto")}</span>
            </label>`:h}
      </div>
      ${this._error?l`<div class="error-box">${this._error}</div>`:h}
    `}static{this.styles=[oi,_`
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
    `]}};f("vitola-photos",je);var me=new Set,ee,F="",U,li,te=i=>i?.code==="not_loaded"||i?.code==="unknown_command"?o("card.notSetUp"):Q(i);async function di(i){try{ee=new de(await P.data(i)),F=""}catch(e){await M(i),F=te(e)}me.forEach(e=>e(ee,F))}function fe(i,e){return me.add(e),(ee||F)&&e(ee,F),U||(U=P.subscribe(i,()=>{window.clearTimeout(li),li=window.setTimeout(()=>di(i),200)}),U.catch(()=>U=void 0),di(i)),()=>{me.delete(e),!me.size&&U&&(U.then(t=>t()).catch(()=>{}),U=void 0,ee=void 0,F="")}}function Ge(i,e,t){let r=(n,s)=>{n.preventDefault(),y(i,s)};return l`<div class="head">
    ${t?l`<a class="title" href=${ue+Be(t)} @click=${n=>r(n,t)}>${e}</a>`:l`<div class="title">${e}</div>`}
    <a class="open" href=${ue} title=${o("card.openVitola")} @click=${n=>r(n,{view:"humidors"})}>Vitola</a>
  </div>`}var Ke=_`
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
`,w=class extends v{constructor(){super(...arguments);this._error=""}static{this.properties={hass:{attribute:!1},_config:{state:!0},_index:{state:!0},_error:{state:!0}}}titleRoute(t){}setConfig(t){if(!t)throw new Error(o("card.invalidConfig"));this._config={show_photos:!0,...this.defaults(),...t}}getGridOptions(){return{columns:6,min_columns:4,rows:"auto"}}connectedCallback(){super.connectedCallback(),this.hass&&this.start()}disconnectedCallback(){super.disconnectedCallback(),this._detach?.(),this._detach=void 0}scheduleUpdate(){let t=M(this.hass);return t?t.then(()=>super.scheduleUpdate()):super.scheduleUpdate()}updated(t){t.has("hass")&&this.hass&&!this._detach&&this.start()}start(){this._detach||(this._detach=fe(this.hass,(t,r)=>{this._index=t,this._error=r,t&&this.indexChanged()}))}indexChanged(){}thumb(t){return this._config.show_photos===!1?h:t?l`<vitola-photo class="thumb" .hass=${this.hass} .photoId=${t}></vitola-photo>`:l`<span class="thumb blank"></span>`}render(){if(!this._config)return h;let t=this._error?l`<div class="muted">${this._error}</div>`:this._index?this.body(this._index):l`<div class="muted">${o("common.loading")}</div>`;return l`<ha-card>
      ${Ge(this,this._config.title||this.defaultTitle(),this._index&&this.titleRoute(this._index))}
      ${t}
    </ha-card>`}static{this.styles=[Ke,_`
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
  `]}},b=class extends v{constructor(){super(...arguments);this._error=""}static{this.properties={hass:{attribute:!1},_config:{state:!0},_index:{state:!0},_error:{state:!0}}}setConfig(t){this._config=t}disconnectedCallback(){super.disconnectedCallback(),this._detach?.(),this._detach=void 0}scheduleUpdate(){let t=M(this.hass);return t?t.then(()=>super.scheduleUpdate()):super.scheduleUpdate()}updated(){this.hass&&!this._detach&&(this._detach=fe(this.hass,(t,r)=>{this._index=t,this._error=r}))}change(t){let r={...this._config,...t};for(let[n,s]of Object.entries(t))(s===void 0||s===""||Array.isArray(s)&&!s.length)&&delete r[n];this._config=r,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:r},bubbles:!0,composed:!0}))}humidors(){return this._index?.shownHumidors()??[]}text(t,r,n){return l`<label class="field">
      ${r}
      <input
        .value=${this._config[t]??""}
        placeholder=${n}
        @input=${s=>this.change({[t]:s.target.value||void 0})}
      />
    </label>`}check(t,r,n=!0){let s=this._config[t];return l`<label class="check">
      <input
        type="checkbox"
        .checked=${s??n}
        @change=${a=>this.change({[t]:a.target.checked})}
      />
      ${r}
    </label>`}select(t,r,n,s){let a=this._config[t]??s,u=a==null||n.some(([d])=>d===a)?n:[...n,[a,String(a)]];return l`<label class="field">
      ${r}
      <select @change=${d=>this.change({[t]:u[d.target.selectedIndex][0]})}>
        ${u.map(([d,c])=>l`<option ?selected=${d===a}>${c}</option>`)}
      </select>
    </label>`}ticks(t,r,n){let s=this._config[t]??[];return l`<div class="field">
      ${r}
      <div class="ticks">
        ${n.map(([a,u])=>l`<label class="check">
            <input
              type="checkbox"
              .checked=${s.includes(a)}
              @change=${d=>this.change({[t]:d.target.checked?[...s,a]:s.filter(c=>c!==a)})}
            />
            ${u}
          </label>`)}
      </div>
    </div>`}render(){return this._config?this._error?l`<p>${this._error}</p>`:this.fields(this._index):h}static{this.styles=_`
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
  `}};function N(i,e,t,r=!0){let n=window;if(n.customCards=n.customCards||[],!n.customCards.some(s=>s.type===i)){let s=()=>{let a=document.querySelector("home-assistant")?.hass;a&&M(a)};n.customCards.push({type:i,get name(){return s(),o(e)},get description(){return s(),o(t)},preview:r,documentationURL:"https://github.com/viktr68/ha-vitola"})}}function ar(i,e){let t=Number(i.score_scale)||100,r=ni(e*t/100,t===100?0:1);return[String(r),t===100?o("common.badgePoints"):o("common.badgeOf",{scale:t})]}function T(i,e){let t=e.cigar?.published_rating,r=e.yours;if(t==null&&r==null)return h;let n=t==null?"":[o("common.badgePublished"),e.cigar?.published_rating_source,e.cigar?.published_rating_year].filter(Boolean).join(" \xB7 ");return l`<span class="badges">
    ${t!=null?l`<span class="badge small pub" title=${n} aria-label=${`${n} ${t}`}
          ><b>${t}</b><i aria-hidden="true">${o("common.badgeMarkPublished")}</i></span
        >`:h}
    ${r!=null?(()=>{let[s]=ar(i,r),a=o("common.badgeYours");return l`<span class="badge small mine" title=${a} aria-label=${`${a} ${s}`}
            ><b>${s}</b><i aria-hidden="true">${o("common.badgeMarkYours")}</i></span
          >`})():h}
  </span>`}var A=_`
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
`;var ci=10,qe=class extends w{static getConfigElement(){return document.createElement("vitola-last-review-card-editor")}static getStubConfig(){return{}}defaults(){return{count:1}}titleRoute(e){let t=this.reviews(e);return this.count===1&&t.length?{view:"review",id:t[0].id}:{view:"journal"}}defaultTitle(){return this.count>1?o("card.reviewTitleMany"):o("card.reviewTitle")}get count(){return Math.max(1,Math.min(ci,Math.round(Number(this._config.count))||1))}getCardSize(){return 1+this.count}reviews(e){let t=this.hass.user?.id;return e.reviewsOf().filter(r=>r.cigar_id).filter(r=>!this._config.only_mine||(r.smoked_by??r.created_by)===t).slice(0,this.count)}body(e){let t=this.reviews(e);return t.length?t.map(r=>this.row(e,r)):l`<div class="muted">${this._config.only_mine?o("card.reviewNoneMine"):o("card.reviewNone")}</div>`}row(e,t){let r=e.cigars.get(t.cigar_id??""),n=()=>y(this,{view:"review",id:t.id}),s=this.hass.locale?.language||this.hass.language,a=new Date(t.started_at).toLocaleDateString(s,{year:"numeric",month:"short",day:"numeric"}),u=t.place_id?e.places.get(t.place_id)?.name:void 0,d=t.summary.trim().split(`
`)[0];return l`<div
      class="line tap"
      role="button"
      tabindex="0"
      @click=${n}
      @keydown=${c=>c.key==="Enter"&&n()}
    >
      ${this.thumb(t.photo_ids[0]??C(r))}
      <div class="grow">
        <div class="name">${k(r)}</div>
        <div class="muted one">${[a,u].filter(Boolean).join(" \xB7 ")}</div>
        ${d?l`<div class="one">${d}</div>`:h}
      </div>
      ${T(e.settings,{yours:t.score})}
    </div>`}static{this.styles=[w.styles,A]}};f("vitola-last-review-card",qe);var Ye=class extends b{fields(){return l`
      ${this.text("title",o("card.editorTitle"),o("card.reviewTitle"))}
      ${this.select("count",o("card.reviewCount"),[1,2,3,5,ci].map(e=>[e,o("card.reviewLastN",{count:e})]),1)}
      ${this.check("only_mine",o("card.reviewOnlyMine"),!1)}
      ${this.check("show_photos",o("card.editorShowPhotosMany"))}
    `}};f("vitola-last-review-card-editor",Ye);var lr=14,ui=30,dr=864e5,R=i=>new Date(i+"T00:00:00"),_e=i=>`${i.getFullYear()}-${String(i.getMonth()+1).padStart(2,"0")}-${String(i.getDate()).padStart(2,"0")}`,Je=(i,e)=>Math.round((e.getTime()-i.getTime())/dr),gi=()=>R(_e(new Date));function pi(i,e,t){if(t==="days"||t==="weeks"){let u=new Date(i);return u.setDate(u.getDate()+e*(t==="weeks"?7:1)),u}let r=i.getMonth()+e*(t==="years"?12:1),n=i.getFullYear()+Math.floor(r/12),s=r%12,a=new Date(n,s+1,0).getDate();return new Date(n,s,Math.min(i.getDate(),a))}var j=i=>i.into_humidor_on||i.received_on||i.ordered_on||i.created_at.slice(0,10);function Xe(i){return i.aging_goal?_e(pi(R(j(i)),i.aging_goal,i.aging_goal_unit||"months")):null}function cr(i){if(i.smoke_by)return i.smoke_by;if(!i.smoke_window)return null;let e=Xe(i)??j(i);return _e(pi(R(e),i.smoke_window,i.smoke_window_unit||"years"))}function ur(i,e=gi()){let t=R(_e(e)),r=cr(i);if(!r)return null;if(t>R(r))return"past";let n=Je(R(Xe(i)??j(i)),R(r)),s=n>=3*ui?ui:Math.floor(Math.max(0,n)/3);return Je(t,R(r))<=s?"closing":null}function ye(i){let e=ur(i);if(e)return e;let t=Xe(i);if(!t)return null;let r=gi();return r>=R(t)?"ready":Je(R(j(i)),r)<lr?"fresh":"resting"}var hi={days:"aging.days",weeks:"aging.weeks",months:"aging.months",years:"aging.years"};function V(i,e){if(hi[e])return o(hi[e],{count:i});let t=e.replace(/s$/,"");return`${i} ${i===1?t:e}`}function we(i){if(i>=365){let e=Math.floor(i/365),t=Math.floor((i-e*365)/30.44);return t?o("aging.yearsMonths",{years:V(e,"years"),months:V(t,"months")}):V(e,"years")}return i>=60?V(Math.floor(i/30.44),"months"):i>=14?V(Math.floor(i/7),"weeks"):V(i,"days")}function mi(i){return i?l`<span class="aging ${i}">${S("agingState",i)}</span>`:h}function fi(i){for(let e of["past","closing","ready","resting","fresh"])if(i.includes(e))return e;return null}var hr=5,gr=()=>[["mild",S("strength","mild")],["mild_medium",o("card.strengthMildMedium")],["medium",S("strength","medium")],["medium_full",o("card.strengthMediumFull")],["full",S("strength","full")]];function pr(i){let e=2166136261;for(let t=0;t<i.length;t++)e=Math.imul(e^i.charCodeAt(t),16777619);return e>>>0}var Ze=class extends w{constructor(){super(...arguments);this._askError="";this._step=0;this._ask=0}static{this.properties={_result:{state:!0},_askError:{state:!0},_step:{state:!0}}}static getConfigElement(){return document.createElement("vitola-pick-card-editor")}static getStubConfig(){return{}}defaults(){return{}}titleRoute(){return{view:"pick"}}defaultTitle(){return o("card.pickTitle")}getCardSize(){return 4}setConfig(t){super.setConfig(t),this._step=this.savedStep(),this._index&&this.ask()}indexChanged(){this.ask()}filters(){let t=this._config;return{minutes:t.minutes??null,strength:t.strength??[],humidors:(t.humidors??[]).filter(r=>this._index?.humidors.has(r)),ready_only:!!t.ready_only,preference:t.preference??null,include_last:!!t.include_last}}async ask(){let t=++this._ask;try{let r=await this.hass.callWS({type:"vitola/suggest",...this.filters(),limit:50});if(t!==this._ask)return;this._result=r,this._askError=""}catch(r){t===this._ask&&(this._askError=te(r))}}get key(){let{type:t,title:r,show_photos:n,...s}=this._config;return`vitola-pick-card:${JSON.stringify(s)}`}savedStep(){try{let t=JSON.parse(localStorage.getItem(this.key)||"null");return t?.day===pe()&&Number(t.step)||0}catch{return 0}}another(){this._step+=1;try{localStorage.setItem(this.key,JSON.stringify({day:pe(),step:this._step}))}catch{}}body(t){if(this._askError)return l`<div class="muted">${this._askError}</div>`;let r=this._result;if(!r)return l`<div class="muted">${o("card.pickLooking")}</div>`;let n=r.suggestions;if(!n.length)return l`<div class="muted">${r.in_stock?ce(r.message)||o("card.pickNothingFits"):o("card.pickNothingInStock")}</div>`;let s=pr(`${pe()}|${this.key}`)%Math.min(hr,n.length),a=n[(s+this._step)%n.length],u=t.cigars.get(a.cigar_id),d=[a.humidor,a.shelf,a.compartment].filter(Boolean).join(" \xB7 "),c=()=>y(this,{view:"cigar",id:a.cigar_id}),g=T(t.settings,{cigar:u,yours:a.average_score});return l`<div
        class="line tap pick"
        role="button"
        tabindex="0"
        @click=${c}
        @keydown=${m=>m.key==="Enter"&&c()}
      >
        ${this.thumb(a.photo_id)}
        <div class="grow">
          <div class="name">${u?k(u):a.cigar}</div>
          <div class="muted one">${d}</div>
          ${a.aging_state?l`<div>${mi(a.aging_state)}</div>`:h}
          ${g===h?h:l`<div class="scores">${g}</div>`}
        </div>
      </div>
      <div class="why">${ce(a.reason)}</div>
      <div class="buttons">
        ${n.length>1?l`<button @click=${()=>this.another()}>${o("card.pickAnother")}</button>`:h}
        <button class="primary" @click=${()=>y(this,{view:"review-form",holdingId:a.holding_id})}>
          ${o("card.pickSmoke")}
        </button>
      </div>`}static{this.styles=[w.styles,A,_`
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
      .aging {
        margin-top: 4px;
      }
      .why {
        margin: 2px 2px 10px;
      }
      .buttons {
        display: flex;
        justify-content: flex-end;
        gap: 8px;
      }
    `]}};f("vitola-pick-card",Ze);var Qe=class extends b{fields(){let e=this.humidors();return l`
      ${this.text("title",o("card.editorTitle"),o("card.pickTitle"))}
      ${e.length>1?this.ticks("humidors",o("card.editorHumidors"),e.map(t=>[t.id,t.name])):h}
      ${this.select("minutes",o("card.pickMinutes"),[[void 0,o("card.pickAnyLength")],[45,o("card.pickUnder45")],[75,o("card.pickAboutHour")]])}
      ${this.ticks("strength",o("card.pickStrength"),gr())}
      ${this.select("preference",o("card.pickMood"),[[void 0,o("card.pickAnything")],["liked",o("card.pickLiked")],["new",o("card.pickNew")]])}
      ${this.check("ready_only",o("card.pickReadyOnly"),!1)}
      ${this.check("include_last",o("card.pickIncludeLast"),!1)}
      ${this.check("show_photos",o("card.editorShowPhotos"))}
    `}};f("vitola-pick-card-editor",Qe);var mr=["past","closing","ready",null,"resting","fresh"],fr=864e5,et=class extends w{static getConfigElement(){return document.createElement("vitola-smoke-card-editor")}static getStubConfig(){return{}}defaults(){return{rows:5,sort:"recent"}}titleRoute(){return{view:"humidors"}}defaultTitle(){return o("card.smokeTitle")}get rowCount(){return Math.max(1,Math.min(20,Math.round(Number(this._config.rows))||5))}getCardSize(){return 1+this.rowCount}rows(e){let t=this._config.humidor,r=new Date(Date.now()-90*fr).toISOString(),n=c=>{let g=e.purchases.get(c.purchase_id),m=[e.humidors.get(c.humidor_id)?.name,c.shelf,c.compartment,c.id].join("\0");return[mr.indexOf(g?ye(g):null),g?j(g):"",m]},s=(c,g)=>{let[m,x]=[n(c),n(g)];return m[0]-x[0]||m[1].localeCompare(x[1])||m[2].localeCompare(x[2])},a=new Map;for(let c of e.data.holdings){if(c.quantity<=0||(t?c.humidor_id!==t:e.humidors.get(c.humidor_id)?.archived))continue;let g=e.cigarOf(c);if(!g)continue;let m=a.get(g.id);m?(m.count+=c.quantity,s(c,m.holding)<0&&(m.holding=c)):a.set(g.id,{cigarId:g.id,name:k(g),count:c.quantity,holding:c,recent:0,last:""})}for(let c of e.data.reviews){let g=a.get(c.cigar_id??"");g&&(c.started_at>=r&&(g.recent+=1),c.started_at>g.last&&(g.last=c.started_at))}let u=(c,g)=>c.name.localeCompare(g.name)||c.cigarId.localeCompare(g.cigarId),d=this._config.sort==="name"?u:this._config.sort==="rating"?(c,g)=>he(e.cigars.get(c.cigarId),e.cigars.get(g.cigarId))||u(c,g):(c,g)=>g.recent-c.recent||g.last.localeCompare(c.last)||u(c,g);return[...a.values()].sort(d).slice(0,this.rowCount)}body(e){if(this._config.humidor&&!e.humidors.has(this._config.humidor))return l`<div class="muted">${o("card.humidorGone")}</div>`;let t=this.rows(e);if(!t.length)return l`<div class="muted">${o("card.smokeNothing")}</div>`;let r=!this._config.humidor&&e.data.humidors.filter(n=>!n.archived).length>1;return t.map(n=>{let s=()=>y(this,{view:"cigar",id:n.cigarId}),a=n.holding,u=[r?e.humidors.get(a.humidor_id)?.name:"",a.shelf,a.compartment].filter(Boolean).join(" \xB7 ");return l`<div class="line">
        ${this.thumb(C(e.cigars.get(n.cigarId)))}
        <div
          class="grow tap"
          role="button"
          tabindex="0"
          @click=${s}
          @keydown=${d=>d.key==="Enter"&&s()}
        >
          <div class="name">${n.name}</div>
          <div class="muted one">${o("common.sticks",{count:n.count})}${u?` \xB7 ${u}`:""}</div>
        </div>
        ${T(e.settings,{cigar:e.cigars.get(n.cigarId),yours:e.averageScore(e.reviewsOf(n.cigarId))})}
        <button @click=${()=>y(this,{view:"review-form",holdingId:a.id})}>${o("card.smokeButton")}</button>
      </div>`})}static{this.styles=[w.styles,A,_`
      .tap {
        border-radius: 6px;
        padding: 2px;
      }
    `]}};f("vitola-smoke-card",et);var tt=class extends b{fields(){let e=this.humidors();return l`
      ${this.text("title",o("card.editorTitle"),o("card.smokeTitle"))}
      ${this.select("humidor",o("card.editorHumidor"),[[void 0,o("card.editorAllHumidors")],...e.map(t=>[t.id,t.name])])}
      ${this.select("rows",o("card.smokeRows"),[3,5,8,10].map(t=>[t,String(t)]),5)}
      ${this.select("sort",o("card.smokeOrder"),[["recent",o("card.smokeOrderRecent")],["name",o("card.smokeOrderName")],["rating",o("card.orderRating")]],"recent")}
      ${this.check("show_photos",o("card.editorShowPhotosMany"))}
    `}};f("vitola-smoke-card-editor",tt);var _i=i=>i.data.wishlist??[];var yi={high:0,normal:1,low:2},it=class extends w{static getConfigElement(){return document.createElement("vitola-wishlist-card-editor")}static getStubConfig(){return{}}defaults(){return{rows:5,sort:"priority"}}defaultTitle(){return o("card.wishlistTitle")}titleRoute(){return{view:"wishlist"}}get rowCount(){return Math.max(1,Math.min(20,Math.round(Number(this._config.rows))||5))}getCardSize(){return 1+this.rowCount}entries(e){let t=(s,a)=>a.created_at.localeCompare(s.created_at),r=(s,a)=>yi[s.priority]-yi[a.priority]||t(s,a),n=this._config.sort==="newest"?t:this._config.sort==="rating"?(s,a)=>he(e.cigars.get(s.cigar_id),e.cigars.get(a.cigar_id))||r(s,a):r;return _i(e).filter(s=>!s.bought_on&&e.cigars.has(s.cigar_id)).sort(n).slice(0,this.rowCount)}body(e){let t=this.entries(e);return t.length?t.map(r=>{let n=e.cigars.get(r.cigar_id),s=e.stock(n.id),a=()=>y(this,{view:"cigar",id:n.id}),u=[r.priority==="high"?o("card.wishlistHigh"):r.priority==="low"?o("card.wishlistLow"):"",s?o("card.wishlistInStock",{count:s}):o("card.wishlistNoneInStock")].filter(Boolean),d=T(e.settings,{cigar:n,yours:e.averageScore(e.reviewsOf(n.id))});return l`<div class="line">
        ${this.thumb(C(n))}
        <div
          class="grow tap"
          role="button"
          tabindex="0"
          @click=${a}
          @keydown=${c=>c.key==="Enter"&&a()}
        >
          <div class="name">${k(n)}</div>
          <div class="muted one">${u.join(" \xB7 ")}</div>
          ${d===h?h:l`<div class="meta">${d}</div>`}
        </div>
        ${e.readOnly?h:l`<button @click=${()=>y(this,{view:"purchase",wishlistId:r.id})}>${o("card.wishlistBuy")}</button>`}
      </div>`}):l`<div class="muted">${o("card.wishlistNothing")}</div>`}static{this.styles=[w.styles,A,_`
      .tap {
        border-radius: 6px;
        padding: 2px;
      }
      .meta {
        margin-top: 4px;
      }
    `]}};f("vitola-wishlist-card",it);var rt=class extends b{fields(){return l`
      ${this.text("title",o("card.editorTitle"),o("card.wishlistTitle"))}
      ${this.select("rows",o("card.smokeRows"),[3,5,8,10].map(e=>[e,String(e)]),5)}
      ${this.select("sort",o("card.smokeOrder"),[["priority",o("card.wishlistOrderPriority")],["rating",o("card.orderRating")],["newest",o("card.wishlistOrderNewest")]],"priority")}
      ${this.check("show_photos",o("card.editorShowPhotosMany"))}
    `}};f("vitola-wishlist-card-editor",rt);function nt(i,e){let t=String(e===100?Math.round(i):Math.round(i*10)/10);return e===5?`${t} \u2605`:t}function wi(i,e){let t=o("pace.sticksLeft",{count:e.sticks});return e.kind==="past"?`${o("pace.windowEnded",{date:ge(i,e.smoke_by)})} \xB7 ${t}`:e.kind==="closing"?`${o("pace.smokeBy",{date:ge(i,e.smoke_by)})} \xB7 ${t}`:`${o("pace.restedBeyond",{rested:we(e.rested_days),usual:we(e.usual_days??0)})} \xB7 ${t}`}function bi(i,e){let t=o("pace.sticksLeft",{count:i.sticks}),r=i.days_left!=null?o("pace.atPace",{span:we(Math.max(1,i.days_left))}):o("pace.lowMark");return`${t}, ${r} \xB7 ${o("pace.youScore",{score:nt(i.average_score,e)})}`}var vi=["12m","year","all"],st=class extends w{constructor(){super(...arguments);this._statsError="";this._request=0}static{this.properties={...w.properties,_stats:{state:!0},_statsError:{state:!0}}}static getConfigElement(){return document.createElement("vitola-stats-card-editor")}static getStubConfig(){return{}}defaults(){return{period:"12m",show_tiles:!0,show_smoke_first:!0,show_running_out:!0,lines:3}}defaultTitle(){return o("card.statsTitle")}titleRoute(){return{view:"stats"}}get period(){return vi.includes(this._config.period)?this._config.period:"12m"}get lineCount(){return Math.max(1,Math.min(5,Math.round(Number(this._config.lines))||3))}getCardSize(){let t=(this._config.show_smoke_first!==!1?1:0)+(this._config.show_running_out!==!1?1:0);return 1+(this._config.show_tiles!==!1?2:0)+t*(1+this.lineCount)}indexChanged(){this.ask()}updated(t){super.updated(t),t.has("_config")&&this._index&&this._asked!==this.period&&this.ask()}async ask(){let t=++this._request,r=this.period;this._asked=r;try{let n=await P.stats(this.hass,r);if(t!==this._request)return;this._stats=n,this._statsError=""}catch(n){if(t!==this._request)return;this._statsError=te(n)}}body(t){if(this._statsError)return l`<div class="muted">${this._statsError}</div>`;let r=this._stats;if(!r)return l`<div class="muted">${o("common.loading")}</div>`;let n=this._config;return l`
      ${n.show_tiles!==!1?this.tiles(r):h}
      ${n.show_smoke_first!==!1?this.list(o("card.statsSmokeFirst"),r.attention.smoke_first.items.map(s=>[s.cigar_id,wi(this.hass,s)]),r.attention.smoke_first.total,o("card.statsSmokeFirstNone"),t):h}
      ${n.show_running_out!==!1?this.list(o("card.statsRunningOut"),r.attention.running_out.items.map(s=>[s.cigar_id,bi(s,r.score_scale)]),r.attention.running_out.total,o("card.statsRunningOutNone"),t):h}
    `}tiles(t){let r=t.collection.value[0],n=t.smoking.average_score,s=[[String(t.collection.sticks),o("card.statsSticks")],[String(t.collection.cigars),o("card.statsCigars")],[String(t.smoking.smokes),o(`card.statsSmokes_${this.period}`)],[n==null?"\u2013":nt(n,t.score_scale),o("card.statsAverage")]];r&&s.push([this.whole(r.amount,r.currency),o("card.statsValue")]);let a=()=>y(this,{view:"stats"});return l`<div
      class="tiles tap"
      role="button"
      tabindex="0"
      @click=${a}
      @keydown=${u=>u.key==="Enter"&&a()}
    >
      ${s.map(([u,d])=>l`<div class="tile"><span class="value">${u}</span><span class="muted">${d}</span></div>`)}
    </div>`}whole(t,r){try{return new Intl.NumberFormat(this.hass.locale?.language||this.hass.language,{style:"currency",currency:r,maximumFractionDigits:0}).format(t)}catch{return si(this.hass,Math.round(t),r)}}list(t,r,n,s,a){let u=r.slice(0,this.lineCount);return l`<div class="sub">${t}</div>
      ${u.length?u.map(([d,c])=>{let g=()=>y(this,{view:"cigar",id:d});return l`<div
              class="line tap"
              role="button"
              tabindex="0"
              @click=${g}
              @keydown=${m=>m.key==="Enter"&&g()}
            >
              <div class="grow">
                <div class="name">${k(a.cigars.get(d))}</div>
                <div class="muted one">${c}</div>
              </div>
            </div>`}):l`<div class="muted">${s}</div>`}
      ${n>u.length?l`<div class="muted more">${o("card.statsMore",{count:n-u.length})}</div>`:h}`}static{this.styles=[w.styles,_`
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
    `]}};f("vitola-stats-card",st);var ot=class extends b{fields(){return l`
      ${this.text("title",o("card.editorTitle"),o("card.statsTitle"))}
      ${this.select("period",o("card.statsPeriod"),vi.map(e=>[e,o(`card.statsPeriod_${e}`)]),"12m")}
      ${this.check("show_tiles",o("card.statsShowTiles"))}
      ${this.check("show_smoke_first",o("card.statsShowSmokeFirst"))}
      ${this.check("show_running_out",o("card.statsShowRunningOut"))}
      ${this.select("lines",o("card.statsLines"),[1,2,3,4,5].map(e=>[e,String(e)]),3)}
    `}};f("vitola-stats-card-editor",ot);var _r=i=>i.thirds_at.final?"final":i.thirds_at.second?"second":"first";function yr(i){let e=Math.max(0,Math.floor(i/6e4));return e<60?o("card.nowMinutes",{minutes:e}):o("card.nowHours",{hours:Math.floor(e/60),minutes:e%60})}function wr(i,e){return e?Object.values(i.states).find(r=>r.entity_id.startsWith("person.")&&r.attributes.user_id===e)?.attributes.friendly_name??"":""}var at=class extends w{static getConfigElement(){return document.createElement("vitola-now-smoking-card-editor")}static getStubConfig(){return{}}defaults(){return{only_mine:!1}}defaultTitle(){return o("card.nowTitle")}getCardSize(){return 2}connectedCallback(){super.connectedCallback(),this._tick=window.setInterval(()=>this.requestUpdate(),3e4)}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this._tick)}sessions(e){return[...this._config.only_mine?e.sessionsFor(this.hass.user?.id):e.data.sessions??[]].sort((r,n)=>r.started_at.localeCompare(n.started_at))}titleRoute(e){let t=this.sessions(e);return t.length===1?{view:"smoke",id:t[0].id}:{view:"journal"}}body(e){let t=this.sessions(e);if(!t.length)return l`<div class="muted">${o("card.nowNothing")}</div>`;let r=new Set(t.map(a=>a.smoked_by??"")).size>1,n=Date.now(),s=this.hass.locale?.language||this.hass.language;return t.map(a=>{let u=()=>y(this,{view:"smoke",id:a.id}),d=new Date(a.started_at),c=[r?wr(this.hass,a.smoked_by):"",o("card.nowLit",{time:d.toLocaleTimeString(s,{hour:"numeric",minute:"2-digit"})}),o("card.nowThird",{third:S("third",_r(a))})].filter(Boolean);return l`<div
        class="line tap"
        role="button"
        tabindex="0"
        @click=${u}
        @keydown=${g=>g.key==="Enter"&&u()}
      >
        ${this.thumb(C(e.cigars.get(a.cigar_id)))}
        <div class="grow">
          <div class="name">${k(e.cigars.get(a.cigar_id))}</div>
          <div class="muted one">${c.join(" \xB7 ")}</div>
        </div>
        <span class="score">${yr(n-d.getTime())}</span>
      </div>`})}static{this.styles=[w.styles,_`
      .tap {
        border-radius: 6px;
      }
      .score {
        font-size: 16px;
      }
    `]}};f("vitola-now-smoking-card",at);var lt=class extends b{fields(){return l`
      ${this.text("title",o("card.editorTitle"),o("card.nowTitle"))}
      ${this.check("only_mine",o("card.nowOnlyMine"),!1)}
      ${this.check("show_photos",o("card.editorShowPhotos"))}
      <p class="hint">${o("card.nowVisibilityHint")}</p>
    `}};f("vitola-now-smoking-card-editor",lt);function ki(i,e){return!!e.door_entity&&i[e.door_entity]?.state==="on"}function dt(i,e,t){let r=parseFloat(i??"");if(isNaN(r))return r;let n=Math.round((r+(e??0))*100)/100;return t?Math.min(Math.max(n,0),100):n}var xi=(i,e)=>e&&i?.compartments?.[e]||[];var $i=i=>[...i.values()].sort((e,t)=>e.name.localeCompare(t.name));function Si(i,e){let t=new Map;for(let r of[...e.shelves,""]){let n=new Map([["",new Map]]);for(let s of xi(e,r))n.set(s,new Map);t.set(r,n)}for(let r of i.holdingsIn(e.id)){let n=i.cigarOf(r);if(!n)continue;let s=t.get(r.shelf??"")??t.get(""),a=s.get(r.compartment??"")??s.get(""),u=a.get(n.id)??{cigarId:n.id,name:k(n),count:0,aging:null};u.count+=r.quantity;let d=i.purchases.get(r.purchase_id);u.aging=fi([u.aging,d?ye(d):null]),a.set(n.id,u)}return[...t.entries()].filter(([r,n])=>r!==""||n.get("").size).map(([r,n])=>({name:r,loose:$i(n.get("")),compartments:[...n.entries()].filter(([s])=>s!=="").map(([s,a])=>({name:s,lines:$i(a)}))}))}var Ci=(i,e)=>i.holdingsIn(e.id).reduce((t,r)=>t+r.quantity,0);function Ti(i,e){if(!e.humidity_entity)return null;let t=dt(i[e.humidity_entity]?.state,e.humidity_offset,!0);return{value:t,out:!isNaN(t)&&(t<e.target_humidity_min||t>e.target_humidity_max)}}function Ai(i,e){if(!e.temperature_entity)return null;let t=i[e.temperature_entity];return{value:dt(t?.state,e.temperature_offset,!1),unit:t?.attributes.unit_of_measurement??""}}function Ri(i,e){let t=i.data.humidors.filter(r=>!r.archived);return e.humidor?i.humidors.get(e.humidor):t.length===1?t[0]:void 0}var ct=class extends v{constructor(){super(...arguments);this._error="";this._left=1/0}static{this.properties={hass:{attribute:!1},_config:{state:!0},_index:{state:!0},_error:{state:!0}}}static getConfigElement(){return document.createElement("vitola-humidor-card-editor")}static async getStubConfig(t){try{let n=(await P.data(t)).humidors.find(s=>!s.archived);return n?{humidor:n.id}:{}}catch{return{}}}setConfig(t){if(!t)throw new Error(o("card.invalidConfig"));this._config={show_shelves:!0,show_climate:!0,show_photos:!0,...t}}getCardSize(){let t=this._index&&Ri(this._index,this._config);return!t||this._config.show_shelves===!1?2:2+Math.ceil(new Set(this._index.holdingsIn(t.id).map(r=>r.purchase_id)).size/2)+t.shelves.length}getGridOptions(){return{columns:6,min_columns:4,rows:"auto"}}connectedCallback(){super.connectedCallback(),this.hass&&this.start()}disconnectedCallback(){super.disconnectedCallback(),this._detach?.(),this._detach=void 0}scheduleUpdate(){let t=M(this.hass);return t?t.then(()=>super.scheduleUpdate()):super.scheduleUpdate()}updated(t){t.has("hass")&&this.hass&&!this._detach&&this.start()}start(){this._detach||(this._detach=fe(this.hass,(t,r)=>{this._index=t,this._error=r}))}open(t){y(this,{view:"cigar",id:t})}render(){if(!this._config)return h;if(this._error)return l`<ha-card><div class="pad muted">${this._error}</div></ha-card>`;if(!this._index)return l`<ha-card><div class="pad muted">${o("common.loading")}</div></ha-card>`;let t=Ri(this._index,this._config);if(!t)return l`<ha-card><div class="pad muted">
        ${this._config.humidor?o("card.humidorGone"):o("card.humidorPick")}
      </div></ha-card>`;let r=Ci(this._index,t),n=this._config.show_climate!==!1?Ti(this.hass.states,t):null,s=this._config.show_climate!==!1?Ai(this.hass.states,t):null,a=this._config.show_climate!==!1&&ki(this.hass.states,t);return l`<ha-card>
      ${Ge(this,this._config.title||t.name,{view:"humidor",id:t.id})}
      <div class="stats">
        ${n?l`<div class="stat">
              <span class="value ${n.out&&r>0?"bad":""}">${isNaN(n.value)?"\u2014":`${Math.round(n.value)}%`}</span>
              <span class="muted">${o("card.humidity")}</span>
            </div>`:h}
        ${s?l`<div class="stat">
              <span class="value">${isNaN(s.value)?"\u2014":`${Math.round(s.value*10)/10}${s.unit}`}</span>
              <span class="muted">${o("card.temperature")}</span>
            </div>`:h}
        <div class="stat">
          <span class="value">${r}${t.capacity?l`<small> / ${t.capacity}</small>`:h}</span>
          <span class="muted">${o("card.sticks")}</span>
        </div>
        ${a?l`<span class="door-open">${o("door.cardOpen")}</span>`:h}
      </div>
      ${this._config.show_shelves===!1?h:this.renderShelves(t)}
    </ha-card>`}renderShelves(t){let r=Si(this._index,t);if(!r.some(d=>d.loose.length||d.compartments.some(c=>c.lines.length)))return l`<div class="pad muted">${o("card.empty")}</div>`;let n=r.reduce((d,c)=>d+c.loose.length+c.compartments.reduce((g,m)=>g+m.lines.length,0),0),s=Math.round(Number(this._config.rows));this._left=s>=1?Math.min(s,50):1/0;let a=this._left;return l`<div class="shelves">
      ${r.map(d=>this._left<=0?h:l`
          ${t.shelves.length?l`<div class="shelf">${d.name||o("card.noShelf")}</div>`:h}
          ${d.loose.length||!d.compartments.length?this.renderLines(d.loose):h}
          ${d.compartments.map(c=>this._left<=0?h:l`<div class="compartment">
                  <div class="sub">${c.name}</div>
                  ${this.renderLines(c.lines)}
                </div>`)}
        `)}
      ${n>a?l`<a
            class="more"
            href="#"
            @click=${d=>{d.preventDefault(),y(this,{view:"humidor",id:t.id})}}
            >${o("card.humidorMore",{count:n-a})}</a
          >`:h}
    </div>`}renderLines(t){if(!t.length)return l`<div class="muted empty">${o("card.empty")}</div>`;let r=t.slice(0,Math.max(0,this._left));this._left-=r.length;let n=this._config.show_ratings===!0,s=this._config.show_photos!==!1,a=d=>s?C(this._index.cigars.get(d.cigarId)):void 0,u=r.some(a);return r.map(d=>l`<div
        class="line"
        role="button"
        tabindex="0"
        @click=${()=>this.open(d.cigarId)}
        @keydown=${c=>c.key==="Enter"&&this.open(d.cigarId)}
      >
        ${u?a(d)?l`<vitola-photo class="thumb" .hass=${this.hass} .photoId=${a(d)}></vitola-photo>`:l`<span class="thumb"></span>`:h}
        <span class="name">${d.name}</span>${n?T(this._index.settings,{cigar:this._index.cigars.get(d.cigarId),yours:this._index.averageScore(this._index.reviewsOf(d.cigarId))}):h}<span class="count">${d.count}</span>
      </div>`)}static{this.styles=[Ke,A,_`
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
  `]}};f("vitola-humidor-card",ct);var ut=class extends b{fields(){let e=this.humidors();return l`
      ${this.select("humidor",o("card.editorHumidor"),[[void 0,e.length===1?o("card.humidorOnly"):o("card.humidorPickOption")],...e.map(t=>[t.id,t.name])])}
      ${this.text("title",o("card.editorTitle"),o("card.humidorTitlePlaceholder"))}
      ${this.check("show_climate",o("card.humidorShowClimate"))}
      ${this.check("show_shelves",o("card.humidorShowShelves"))}
      ${this.check("show_photos",o("card.editorShowPhotosMany"))}
      ${this.check("show_ratings",o("card.humidorShowRatings"),!1)}
      ${this.select("rows",o("card.humidorRows"),[[void 0,o("card.humidorRowsAll")],...[5,10,15,20,30].map(t=>[t,String(t)])])}
    `}};f("vitola-humidor-card-editor",ut);N("vitola-humidor-card","card.listHumidorName","card.listHumidorText",!1);N("vitola-last-review-card","card.listReviewName","card.listReviewText");N("vitola-pick-card","card.listPickName","card.listPickText");N("vitola-smoke-card","card.listSmokeName","card.listSmokeText");N("vitola-wishlist-card","card.listWishlistName","card.listWishlistText");N("vitola-stats-card","card.listStatsName","card.listStatsText");N("vitola-now-smoking-card","card.listNowName","card.listNowText");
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
*/
