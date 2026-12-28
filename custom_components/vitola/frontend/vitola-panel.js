var Bc=Object.defineProperty;var Wc=(o,r)=>{for(var e in r)Bc(o,e,{get:r[e],enumerable:!0})};var v={"card-de":"39f389dbf71a","card-en-GB":"56a3f5ce20d0","card-es":"1963d3a602a9","card-fr":"3e4441d779a7","card-it":"c6743394e3e2","card-nl":"69aab784a4f2","card-sv":"17bd18ae3c46","panel-de":"fe30b172c721","panel-en-GB":"9d54cae76c96","panel-es":"f357242d6c1f","panel-fr":"4fc46ffa6f15","panel-it":"b1a2fe8634b8","panel-nl":"a61709ce5ab0","panel-sv":"198b99dd1635"};var Is={};Wc(Is,{bandscan:()=>id,calendar:()=>Uc,collection:()=>Kc,count:()=>Xc,exceptions:()=>jc,flavor:()=>ad,import:()=>Qc,like:()=>od,link:()=>sd,list:()=>Gc,notification:()=>qc,photo:()=>rd,picker:()=>ed,places:()=>nd,record:()=>Vc,records:()=>Yc,restore:()=>Zc,stats:()=>td,undo:()=>Jc});var jc={not_loaded:"Vitola is not loaded",message:"{message}",invalid_value:"{error}",given_away_not_number:"Given away must be a number of sticks",no_humidor:"No humidor {id}",no_place:"No place {id}",no_store:"No store {id}",no_cigar:"No cigar {id}",no_purchase:"No purchase {id}",no_holding:"No holding {id}",no_review:"No review {id}",no_photo:"No photo {id}",no_import:"No import {id}",no_smoke_session:"No smoke session {id}",no_wishlist_entry:"No wishlist entry {id}",no_count:"No count {id}",no_gathering:"No gathering {id}",no_guest:"No guest {id}",no_record:"No record {id}",use_purchase_action:"Use the purchase action for that",use_review_action:"Use the review action for that",use_photo_action:"Use the photo action for that",quantity_follows_sticks:"Quantity follows the sticks; use adjust to correct a count",move_sticks_off:"Move the sticks off {spots} first",smoke_still_going:"A smoke of it is still going; finish or cancel it first",humidor_has_sticks:"Move or smoke the sticks in it first",delete_purchases_first:"Delete this cigar's purchases first",delete_reviews_first:"Delete this cigar's reviews first",place_reviews_one:"{count} review was smoked here",place_reviews_other:"{count} reviews were smoked here",place_gatherings_one:"{count} gathering was here",place_gatherings_other:"{count} gatherings were here",photo_other_record:"That photo belongs to another record",photo_twice:"The same photo is listed twice",stick_has_cigar:"A stick from stock already has its cigar",purchase_other_cigar:"That purchase is a different cigar",score_range:"Score must be between 0 and {scale}",humidity_min_above_max:"Target humidity min is above max",shelf_names_differ:"Shelf names must be different",no_shelf_named:"There is no shelf named {shelf}",compartment_names_differ:"Compartment names on {shelf} must be different",order_empty:"An order needs at least one cigar",placed_mismatch:"Placed {placed} sticks but the purchase is {quantity}",placed_given_mismatch:"Placed {placed} and gave away {gone} sticks but the purchase is {quantity}",order_line:"Cigar {number}: {error}",say_which_humidor:"Say which humidor the sticks go in",placement_min:"Each placement needs at least 1 stick",humidor_no_shelf_named:"{humidor} has no shelf named {shelf}",humidor_no_shelf:"{humidor} has no shelf {shelf}",compartment_needs_shelf:"A compartment needs a shelf",shelf_no_compartment:"{shelf} has no compartment named {compartment}",take_mismatch:"There are {there} sticks there, not {quantity}",unknown_reason:"Unknown reason {reason}",none_in_stock:"No {cigar} in stock",count_negative:"A count cannot be negative",delete_purchase_instead:"Delete the purchase instead",cant_undo:"Can't undo: {problems}",row_error:"{row}: {error}",backup_not_json:"{name} is not a JSON file",backup_two_backups:"These files come from two different backups",backup_foreign_file:"{name} is not part of a My Humidor backup",backup_no_metadata:"The backup's metadata file is missing (humidor-backup-metadata-\u2026.json)",backup_version:"Vitola reads My Humidor backups version 2, not {version}",backup_other_backup:"{name} comes from a different backup",backup_row_count:"The backup says {total} {kind} but the files hold {rows}",backup_row_no_name:"A row ({key}) has no cigar name",import_unknown:"Unknown import",import_expired:"This import has expired; start again",import_no_files:"No files were uploaded",import_unknown_rows:"Unknown rows: {rows}",import_nothing_ticked:"Nothing is ticked to import",import_say_cigar:"Say which cigar {key} is",import_needs_brand:"{key}: a new cigar needs a brand",import_none_left:"{name}: none left to import",import_say_box:"Say where the sticks of box {box} go",import_new_humidor_shelves:"A new humidor has no shelves yet",import_already_undone:"This import was already undone",upload_bad_name:"Unusable file name",upload_too_large:"The files are too large (1 GB at most)",upload_out_of_order:"Piece out of order",upload_no_file:"No file in the upload",unknown_photo_kind:"Unknown photo kind {kind}",restore_expired:"This restore has expired; start again",restore_no_file:"No file was uploaded",restore_one_zip:"Upload one zip only",restore_busy:"A restore is already running",cant_restore:"Can't restore: {problems}",restore_added_meanwhile:"Something was added while restoring: {reasons}",count_finished:"This count is already finished",count_humidor_gone:"That humidor is gone; discard this count",count_shelf_gone:"{humidor} has no shelf {shelf} any more; discard this count",count_already_open:"A count of {humidor} is already open; resume or discard it",count_no_row:"No row {id} in this count",count_spot_outside:"That spot is not part of this count",count_only_found_removed:"Only a found cigar can be removed; count it as 0 instead",not_a_date:"Not a date: {value}",count_moved_uncounted:"{cigar} moved to {spot}, but none were counted there; add them there as found",count_move_same:"{cigar} can't move to where it is",count_stale:"Stock changed since these rows were counted; count them again first",count_uncounted_one:"{count} row is not counted yet",count_uncounted_other:"{count} rows are not counted yet",count_row_error:"{where}: {error}",count_undo_not_applied:"Only an applied count can be undone",count_undo_not_latest:"Only the most recent count can be undone",smoke_already_going:"You already have a smoke going: {cigar}",no_smoke_going:"No smoke is going",several_smokes_going:"More than one smoke is going; say which (session_id)",smoke_in_future:"A smoke can't start in the future",pick_what_smoking:"Pick what you're smoking",unknown_setting:"Unknown setting {setting}",smoke_needs_start:"A smoke needs a start time",mark_third:"Mark the second or final third",smoke_humidor_gone:"The humidor it came from is gone, so it can't go back; finish the smoke instead",smoke_already_finished:"That smoke was already finished",say_who:"Say who: a Home Assistant user or a guest",unknown_user:"Unknown Home Assistant user",only_of_cigar_there:"There are only {n} of {cigar} there",member_own_review:"A household member writes their own review",person_line:"Person {number}: {error}",only_sticks_there:"There are only {n} sticks there",smoke_in_gathering:"That smoke is already part of a gathering",member_smoke_review:"A household member's smoke is their review",no_person:"No person {id} in that gathering",gathering_needs_time:"A gathering needs a time",guest_exists:"{name} is already a guest; merge them instead",pick_two_guests:"Pick two different guests",guest_smoked_cigar:"A guest smoked this cigar at a gathering",already_on_wishlist:"{cigar} is already on the wishlist",off_wishlist_first:"Take this cigar off the wishlist first",not_on_wishlist:"{cigar} is not on the wishlist",give_cigar:"Give a cigar or a new cigar",tag_id_needed:"A tag id is needed",band_scan_failed:"Couldn't read the band: {reason}",calibration_no_sensor:"{humidor} has no sensor linked for this",calibration_reference_needed:"Give the reference value",calibration_offset_needed:"Give an offset, or a reference and a reading",calibration_offset_too_large:"An offset of {offset} is more than {max}. Check the sensor and the test",calibration_not_found:"That calibration is no longer there",smoke_by_or_window:"Give a smoke-by date or a smoke-by window, not both",no_supply:"No supply {id}",take_at_least_one:"Take at least one",csv_one_file:"Send one CSV file",csv_too_big:"The file is too large ({mb} MB at most). Split it into smaller files",csv_not_text:"This doesn't look like a CSV file. Save the sheet as CSV and try again",csv_empty:"The file is empty",csv_no_rows:"The file has a header row but no rows",csv_too_wide:"The file has more than {max} columns",csv_too_many_rows:"The file has more than {max} rows. Split it into smaller files",csv_unreadable:"The file can't be read as CSV: {error}",csv_row_not_importable:"Row {line} can't be imported; untick it",blind_host_adds:"At a blind tasting the host hands out the numbers: ask them to add you",blind_stick_from_number:"At a blind tasting the stick comes from the number",blind_one_number:"One number per person at a blind tasting",not_blind:"This isn't a blind tasting",blind_no_number:"There is no number {number} at this blind tasting",blind_sticks_left:"Not enough sticks for #{number}: {n} left",blind_needs_numbers:"A blind tasting needs at least one number",blind_too_many:"A blind tasting has at most {max} numbers",blind_number_cigar:"#{number}: pick a stick or a cigar",blind_until_reveal:"A blind smoke keeps its cigar hidden until the host reveals it",blind_revealed:"This blind tasting is already revealed",blind_host_reveals:"Only the host can reveal a blind tasting",blind_reveal_first:"Reveal the blind tasting first",blind_cigar:"A blind tasting not yet revealed uses this cigar",blind_own_line:"At a blind tasting you are one of the people, with your number",read_only:"An admin has made you read-only in Vitola. You can still log and change your own smokes",not_your_review:"That review is someone else's. You can change only your own",not_your_smoke:"That smoke is someone else's. You can change only your own",admins_only:"Only a Home Assistant admin can choose who is read-only"},Uc={ready:"{cigar} ready to smoke",ready_description:"{sticks} rested {goal}.",smoke_by:"{cigar}: smoke by",smoke_by_description:"{sticks} left.",sticks_one:"{count} stick",sticks_other:"{count} sticks",goal_days_one:"{count} day",goal_days_other:"{count} days",goal_weeks_one:"{count} week",goal_weeks_other:"{count} weeks",goal_months_one:"{count} month",goal_months_other:"{count} months",humidification:"Change humidification: {humidor}",humidification_description:"Last changed {changed_on}; changed every {days} days.",smoked:"Smoked {cigar}{score}",calibration:"Calibrate hygrometer: {humidor}",calibration_description:"Last calibrated {calibrated_on}; calibrated {every}.",calibration_never:"Not calibrated in Vitola yet; calibrated {every}.",calibration_every_one:"every month",calibration_every_other:"every {count} months"};var qc={tag_title:"Vitola",tag_open:"Open {name} in Vitola"};var Gc={sentence:"{items}."};var Vc={humidors:"humidor",places:"place",stores:"store",cigars:"cigar",purchases:"purchase",holdings:"holding",reviews:"review",photos:"photo",imports:"import",sessions:"smoke session",wishlist:"wishlist entry",counts:"count",gatherings:"gathering",guests:"guest",supplies:"supply"};var Kc={humidors:"humidors",places:"places",stores:"stores",cigars:"cigars",purchases:"purchases",holdings:"holdings",reviews:"reviews",photos:"photos",imports:"imports",sessions:"sessions",wishlist:"wishlist",counts:"counts",gatherings:"gatherings",guests:"guests",supplies:"supplies"};var Yc={humidors_one:"{count} humidor",places_one:"{count} place",stores_one:"{count} store",cigars_one:"{count} cigar",purchases_one:"{count} purchase",holdings_one:"{count} holding",reviews_one:"{count} review",photos_one:"{count} photo",imports_one:"{count} import",sessions_one:"{count} smoke session",wishlist_one:"{count} wishlist entry",counts_one:"{count} count",gatherings_one:"{count} gathering",guests_one:"{count} guest",supplies_one:"{count} supply",humidors_other:"{count} humidors",places_other:"{count} places",stores_other:"{count} stores",cigars_other:"{count} cigars",purchases_other:"{count} purchases",holdings_other:"{count} holdings",reviews_other:"{count} reviews",photos_other:"{count} photos",imports_other:"{count} imports",sessions_other:"{count} smoke sessions",wishlist_other:"{count} wishlist entries",counts_other:"{count} counts",gatherings_other:"{count} gatherings",guests_other:"{count} guests",supplies_other:"{count} supplies"};var Jc={review_of:"the review of {cigar}",edited:"{what} was edited",sticks_used:"sticks of {cigar} were smoked or given away",sticks_moved:"sticks of {cigar} were moved",added_since:"{cigar} has purchases or reviews added since",on_wishlist:"{cigar} is on the wishlist",smoke_going:"a smoke of {cigar} is still going",guest_smoked:"a guest smoked {cigar} at a gathering",humidor_sticks_added:"{humidor} holds sticks added since",purchase_deleted:"a purchase it changed was deleted",purchase_changed:"{cigar} was smoked, given away or changed since",a_purchase:"a purchase",spot_changed:"sticks of {cigar} at {spot} changed since",humidor_deleted:"a humidor it moved sticks from was deleted",store_used:"{store} has purchases added since",place_used:"{place} has smokes added since"};var Qc={backup_files:"The backup has {expected} {kind} {files} but {picked}. Pick every file of the backup.",files_one:"file",files_other:"files",picked_one:"{count} was picked",picked_other:"{count} were picked"};var Zc={label:"{what} {name}",places_changed:"places added or changed",settings_changed:"settings changed",settings:"Settings",not_empty:"Restore only goes into an empty Vitola. This one has {reasons}.",unsafe_name:"a file name that isn't usable",unsafe_absolute:"an absolute path",unsafe_outside:"a path that leads out of the zip's folder",unsafe_link:"a symbolic link",unsafe_encrypted:"an encrypted file",not_zip:"This is not a zip file. Pick the zip Vitola's export made.",too_many_files:"The zip holds {count} files; a Vitola export holds at most {max}.",unsafe_entry:"{name} in the zip is {reason}.",twice:"{name} is in the zip twice.",unknown_folder:"{name} is a folder a Vitola export doesn't have.",too_large:"{name} is larger than {mb} MB.",unknown_file:"{name} is not a file a Vitola export holds.",too_large_total:"The zip unpacks to more than {gb} GB.",no_json:"There is no {name}: this is not a zip Vitola's export made.",json_unreadable:"{name} is damaged: it is not readable JSON.",damaged_file:"{name} is damaged or larger than it says.",photo_unreadable:"{name} (or its thumbnail) is not an image Vitola can read.",not_export:"{name} is not a Vitola export.",no_schema:"{name} has no schema version Vitola knows.",newer:"This export was made by a newer Vitola{made_by}, schema {schema}; this one has {current}. Update Vitola here first, then restore.",schema_unreadable:"Schema {schema} is not one Vitola can read.",no_records:"{name} holds no records.",settings_damaged:"The settings in the file are damaged.",unknown_collection:"The file holds {name}, which this Vitola doesn't have.",collection_damaged:"The {what} in the file are damaged.",no_id:"A {what} in the file has no id.",duplicate_id:"Two {what} in the file have the id {id}.",link_cleared:"{record}: link to a deleted {what}",missing_link:"{record} points at {what} {id}, which isn't in the file.",missing_nested_link:"{record} ({field}) points at {what} {id}, which isn't in the file.",record_error:"{record}: {error}",bad_holding:"A holding of {quantity} sticks isn't possible.",photo_two_records:"Photo {id} belongs to two records.",photo_bad_name:"Photo {id} has an unusable file name {name}.",purchases_damaged:"The purchases in the file are damaged ({error}).",sticks_dont_add_up:"The sticks of {cigar} (purchase {purchase}) don't add up to the {quantity} bought.",settings_error:"Settings: {error}",settings_link_missing:"{where}: {what} {id} isn't in the file",settings_link_shelf:"{where}: {humidor} has no shelf {shelf}",migrate_failed:"The file could not be brought up to date ({error}).",records_damaged:"The records in the file are damaged ({error}).",more:"\u2026and {count} more."};var Xc={outside_shelves:"outside any shelf",spot:"{shelf} / {compartment}",row_label:"{cigar} ({spot})",no_sticks_to_take:"there aren't {n} sticks there to take",pick_purchase:"pick the purchase",purchase_other_cigar:"that purchase is a different cigar",reason_min:"each reason needs at least 1 stick",moved_in:"{moved_in} moved here from elsewhere in this count, so {should} should be here, but {counted} were counted",misfit_missing:"{action} doesn't fit missing sticks",misfit_extra:"{action} doesn't fit extra sticks",cover_missing_one:"{count} missing stick, but the reasons cover {total}",cover_missing_other:"{count} missing sticks, but the reasons cover {total}",cover_extra_one:"{count} extra stick, but the reasons cover {total}",cover_extra_other:"{count} extra sticks, but the reasons cover {total}",ends_uncounted:"{cigar} would end up at {spot}, which wasn't counted",ends_at:"{row} would end at {got}, not the {counted} counted",unknown_reason:"unknown reason {reason}",pick_source:"pick where they came from",source_in_count:"that place is part of this count; say the sticks moved from there instead",other_cigar:"those sticks are a different cigar",only_there:"there are only {n} sticks there",say_marked:"say whether it was marked smoked, given away or written off",take_back:"only {n} of that purchase can be taken back from {what}",from_smoked:"smoked",from_given_away:"given away",from_written_off:"written off",wouldnt_add_up:"the sticks of {cigar} wouldn't add up"};var ed={years_one:"{count} year",years_other:"{count} years",months_one:"{count} month",months_other:"{count} months",weeks_one:"{count} week",weeks_other:"{count} weeks",days_one:"{count} day",days_other:"{count} days",span_years_months:"{years} {months}",reason:"{parts}",rested:"rested {span}",since_today:"in the humidor since today",rested_cap:"Rested {span}",since_today_cap:"In the humidor since today",past:"Past its window, {rested}",closing:"Window closing in {left}, {rested}",closing_today:"Window closes today, {rested}",ready:"Ready, {rested}",resting:"Resting, {rested}, ready in {left}",fresh:"Fresh, {rested}",favorite:"a favorite",scored:"you scored it {score}",scored_average:"you scored it {score} on average ({count} smokes)",not_tried:"not tried yet",minutes:"about {minutes} min",minutes_own:"about {minutes} min by your smokes",last_one:"your last one",or:"{a} or {b}",answer_minutes:"under {minutes} min",strength_mild:"mild",strength_mild_medium:"mild-medium",strength_medium:"medium",strength_medium_full:"medium-full",strength_full:"full",answer_humidors:"in {humidors}",answer_liked:"something you know you like",answer_new:"something you haven't tried",answer_like:"like {cigar}",answer_ready:"only ready to smoke",answer_no_last:"without last sticks",would_fit_one:"{count} cigar would fit",would_fit_other:"{count} cigars would fit",blocked_last:"Counting last sticks, {fit}.",blocked:"Without \u201C{answer}\u201D, {fit}.",nothing_in_stock:"Nothing in stock to pick from.",nothing_fits:"Nothing fits. {blocked}",nothing_together:"Nothing fits these answers together. Try fewer of them."};var td={rest_under_1m:"< 1 month",rest_1_3m:"1\u20133 months",rest_3_6m:"3\u20136 months",rest_6_12m:"6\u201312 months",rest_1_2y:"1\u20132 years",rest_2y_plus:"2+ years"};var id={bad_answer:"the answer was not in the expected form.",no_band:"no band was found in the photo.",nothing_read:"nothing on it could be read.",no_ai_task:"AI Task is not set up in Home Assistant.",not_ai_task_entity:"{entity_id} is not an AI Task entity that reads images.",no_entity:"no AI Task entity that reads images is set up.",no_photo:"no photo given.",timeout:"the AI service took too long.",ai_error:"the AI service gave an error."};var sd={private_address:"That link points to a private or local address; Vitola only reads public web pages.",local_address:"That link points to a local address; Vitola only reads public web pages.",not_web_link:"Use a web link starting with http:// or https://",web_ports:"Vitola only reads pages on the normal web ports",credentials:"Links with a user name or password are not read",refused:"The store didn't let Vitola read that page. Fill it in by hand.",http_error:"The page answered with error {status}.",not_page:"That link is not a web page.",not_picture:"That is not a picture.",picture_too_large:"The picture is too large.",unreachable:"Couldn't reach that page.",redirects:"The link redirects too many times.",nothing_readable:"That page has nothing Vitola can read. Fill it in by hand."};var rd={unreadable:"Not an image Vitola can read. Use JPEG, PNG, WebP or HEIC."};var nd={home_indoor:"Home (indoor)",home_outdoor:"Home (outdoor)"};var od={why:"{percent} % alike: {parts}",why_only:"{percent} % alike",and:"{a} and {b}",similar:"similar {flavors}",similar_groups:"similar {flavors}",same_wrapper:"same wrapper",same_strength:"also {strength}",same_country:"also from {country}",same_shape:"same shape",similar_size:"similar size"};var ad={group_earth:"earth",group_spice:"spice",group_sweet:"sweet",group_nut:"nut",group_fruit:"fruit",group_roast:"roast",group_cream:"cream",group_floral_herbal:"floral / herbal",group_mineral:"mineral",soil:"soil",leather:"leather",cedar:"cedar",oak:"oak",hay:"hay",mushroom:"mushroom",black_pepper:"black pepper",red_pepper:"red pepper",cinnamon:"cinnamon",clove:"clove",nutmeg:"nutmeg",baking_spice:"baking spice",cocoa:"cocoa",chocolate:"chocolate",caramel:"caramel",honey:"honey",molasses:"molasses",vanilla:"vanilla",brown_sugar:"brown sugar",almond:"almond",cashew:"cashew",peanut:"peanut",walnut:"walnut",dried_fruit:"dried fruit",raisin:"raisin",citrus:"citrus",cherry:"cherry",fig:"fig",coffee:"coffee",espresso:"espresso",toast:"toast",char:"char",cream:"cream",butter:"butter",floral:"floral",grass:"grass",tea:"tea",mint:"mint",salt:"salt",mineral:"mineral"};var zn={save:"Save",cancel:"Cancel",delete:"Delete",edit:"Edit",add:"Add",back:"Back",close:"Close",remove:"Remove",done:"Done",retry:"Try again",loading:"Loading\u2026",saving:"Saving\u2026",yes:"Yes",no:"No",none:"None",notSet:"Not set",unknownCigar:"Unknown cigar",sticks:{one:"{count} stick",other:"{count} sticks"},cigars:{one:"{count} cigar",other:"{count} cigars"},ring:"{gauge} ring",restingYears:"resting {count} years",restingMonths:"resting {count} months",restingWeeks:"resting {count} weeks",restingDays:{one:"resting 1 day",other:"resting {count} days"},restingToday:"resting since today",boxPressed:"box-pressed",badgePublished:"Published",badgeYours:"Yours",badgeMarkPublished:"P",badgeMarkYours:"Y",badgePoints:"points",badgeOf:"of {scale}",badgeAverage:{one:"Average of 1 smoke",other:"Average of {count} smokes"},publishedEarlier:"Earlier: {list}",publishedHistory:"Published ratings",thirdFirst:"First third",thirdSecond:"Second third",thirdFinal:"Final third",goneAllHumidors:"All humidors",goneJournal:"Journal",conditionTemperature:"Temperature",conditionHumidity:"Humidity",conditionDewPoint:"Dew point",conditionWindSpeed:"Wind",conditionWindGust:"Gusts",conditionCondition:"Weather",conditionPm25:"PM2.5",conditionVoc:"VOC",conditionCo2:"CO\u2082",conditionHumidorHumidity7d:"Humidor, 7 days before"};var jn={"shape.cigarillo":"Cigarillo","shape.robusto":"Robusto","shape.toro":"Toro","shape.corona":"Corona","shape.petit_corona":"Petit corona","shape.corona_gorda":"Corona gorda","shape.churchill":"Churchill","shape.double_corona":"Double corona","shape.lancero":"Lancero","shape.lonsdale":"Lonsdale","shape.panatela":"Panatela","shape.gordo":"Gordo","shape.rothschild":"Rothschild","shape.belicoso":"Belicoso","shape.torpedo":"Torpedo","shape.pyramid":"Pyramid","shape.perfecto":"Perfecto","shape.salomon":"Salomon","shape.figurado":"Figurado","shape.culebra":"Culebra","shape.cheroot":"Cheroot","shape.other":"Other","cap.triple_cap":"Triple cap","cap.pigtail":"Pigtail","cap.flag":"Flag","cap.sweet_tip":"Sweet tip","strength.mild":"Mild","strength.mild_medium":"Mild medium","strength.medium":"Medium","strength.medium_full":"Medium full","strength.full":"Full","setting.indoor":"Indoor","setting.outdoor":"Outdoor","setting.covered_outdoor":"Covered outdoor","humidorType.cabinet":"Cabinet","humidorType.desktop":"Desktop","humidorType.tupperdor":"Tupperdor","humidorType.coolerdor":"Coolerdor","humidorType.walk_in":"Walk in","humidorType.other":"Other","humidification.none":"None","humidification.boveda_62":"Boveda 62","humidification.boveda_65":"Boveda 65","humidification.boveda_69":"Boveda 69","humidification.boveda_72":"Boveda 72","humidification.beads":"Beads","humidification.active":"Active","supplyKind.humidity_pack":"Humidity pack","supplyKind.beads":"Beads","supplyKind.butane":"Butane","supplyKind.matches":"Matches","supplyKind.cedar":"Cedar","supplyKind.other":"Other","packaging.single":"Single","packaging.pack":"Pack","packaging.box":"Box","packaging.sampler":"Sampler","packaging.gift":"Gift","storeKind.online":"Online","storeKind.brick_and_mortar":"Brick and mortar","storeKind.duty_free":"Duty free","storeKind.private":"Private","cut.straight":"Straight","cut.v_cut":"V-cut","cut.punch":"Punch","cut.none":"None","light.torch":"Torch","light.soft_flame":"Soft flame","light.cedar":"Cedar","light.matches":"Matches","burn.even":"Even","burn.some_correction":"Some correction","burn.canoe":"Canoe","burn.tunnel":"Tunnel","ashFirmness.flaky":"Flaky","ashFirmness.medium":"Medium","ashFirmness.firm":"Firm","buyAgain.yes":"Yes","buyAgain.maybe":"Maybe","buyAgain.no":"No","priority.low":"Low","priority.normal":"Normal","priority.high":"High","third.first":"First","third.second":"Second","third.final":"Final","agingState.fresh":"Fresh","agingState.resting":"Resting","agingState.ready":"Ready","agingState.closing":"Window closing","agingState.past":"Past its window","goalUnit.days":"Days","goalUnit.weeks":"Weeks","goalUnit.months":"Months","goalUnit.years":"Years","humidorSort.custom":"My order","humidorSort.name":"Name","humidorSort.size":"Size","weather.clear-night":"Clear night","weather.cloudy":"Cloudy","weather.exceptional":"Exceptional","weather.fog":"Fog","weather.hail":"Hail","weather.lightning":"Lightning","weather.lightning-rainy":"Thunderstorm","weather.partlycloudy":"Partly cloudy","weather.pouring":"Pouring","weather.rainy":"Rainy","weather.snowy":"Snowy","weather.snowy-rainy":"Sleet","weather.sunny":"Sunny","weather.windy":"Windy","weather.windy-variant":"Windy, cloudy"};var Un={group_earth:"Earth",group_spice:"Spice",group_sweet:"Sweet",group_nut:"Nut",group_fruit:"Fruit",group_roast:"Roast",group_cream:"Cream",group_floral_herbal:"Floral / herbal",group_mineral:"Mineral",group_mine:"Yours",soil:"soil",leather:"leather",cedar:"cedar",oak:"oak",hay:"hay",mushroom:"mushroom","black pepper":"black pepper","red pepper":"red pepper",cinnamon:"cinnamon",clove:"clove",nutmeg:"nutmeg","baking spice":"baking spice",cocoa:"cocoa",chocolate:"chocolate",caramel:"caramel",honey:"honey",molasses:"molasses",vanilla:"vanilla","brown sugar":"brown sugar",almond:"almond",cashew:"cashew",peanut:"peanut",walnut:"walnut","dried fruit":"dried fruit",raisin:"raisin",citrus:"citrus",cherry:"cherry",fig:"fig",coffee:"coffee",espresso:"espresso",toast:"toast",char:"char",cream:"cream",butter:"butter",floral:"floral",grass:"grass",tea:"tea",mint:"mint",salt:"salt",mineral:"mineral"};var qn={emptyTitle:"Start with a humidor",emptyText:"Add your humidor, link its humidity and temperature sensors, then add the cigars in it.",add:"Add humidor",summary:{one:"{sticks} sticks in {count} humidor",other:"{sticks} sticks in {count} humidors"},printList:"Print list",supplies:"Supplies",suppliesLow:{one:"Supplies ({count} low)",other:"Supplies ({count} low)"},pick:"What should I smoke?",filterLabel:"Show",all:"All",ready:"Ready to smoke",readyCount:"Ready to smoke ({count})",sortLabel:"Sort",sortAria:"Sort humidors",reorder:"Reorder",reorderHelp:"Move the humidors into the order you want them shown.",moveUp:"Move {name} up",moveDown:"Move {name} down",up:"Up",down:"Down",byRating:"By rating",unrated:{one:"{count} cigar in stock has no published rating.",other:"{count} cigars in stock have no published rating."},readyEmpty:"Nothing has reached its rest goal yet. Set a goal on a purchase (or a default on the cigar or in Settings) to see it here once it is ready.",readySince:"ready since {date}",goneTitle:"This humidor is no longer in Vitola",goneText:"It was deleted, so the label or tag points nowhere now.",archived:"Archived humidor",allHumidors:"All humidors",missingShelf:"{humidor} has no shelf called \u201C{shelf}\u201D any more; it was renamed or removed. Here is the whole humidor.",labels:"Labels",sticksStat:"sticks",humidityStat:"humidity \xB7 {min}\u2013{max}%",temperatureStat:"temperature",climate:"Climate",noShelf:"No shelf",shelf:"Shelf",emptyShelf:"Empty",addHere:"Add cigars here"};var Gn={name:"Name *",namePlaceholder:"Cabinet",nameMissing:"Give it a name.",type:"Type",capacity:"Capacity (sticks)",optional:"Optional",photos:"Photos",photosHelp:"The first photo is shown on the humidor's card.",climate:"Climate",humiditySensor:"Humidity sensor",temperatureSensor:"Temperature sensor",targetMin:"Target min %",targetMax:"Target max %",alertAfter:"Alert after (minutes)",alertHelp:"The humidity alert turns on when humidity stays outside the target range this long.",shelves:"Shelves",shelfName:"Shelf name",compartmentName:"Compartment name",moveUp:"Move up",removeShelf:"Remove shelf",removeCompartment:"Remove compartment",addCompartment:"Add compartment",addShelf:"Add shelf",humidification:"Humidification",kind:"Kind",lastChanged:"Last changed",changedToday:"Changed today",changeEvery:"Change every (days)",takePacks:"Take the packs from Supplies",takeCount:"Packs",takeFrom:"From",takeLeft:"{left} left",takeHelp:"Taken when you save.",takeMore:"Only {left} left: saving leaves none.",takeNone:"None left: the count stays at 0.",notes:"Notes",confirmDelete:"Delete {name}?"};var Vn={period24h:"24 h",period7d:"7 days",period30d:"30 days",period1y:"1 year",last24h:"the last 24 hours",last7d:"the last 7 days",last30d:"the last 30 days",last1y:"the last year",inRange:"In range {percent}% of the time.",inRangeSince:"In range {percent}% of the time since {date}, when its history starts.",figures:"Average {average}, lowest {min}, highest {max}.",figuresSince:"Since {date}, when its history starts: average {average}, lowest {min}, highest {max}.",swingAt:"Largest swing within a day: {value}, at {time}.",swingOn:"Largest swing within a day: {value}, on {date}.",cardInRange:"7 days: {percent}% in range",cardRange:"7 days: {range}",noHistory:"No history for {entity} in this period.",noHistoryYet:"No history for {entity} in this period yet.",noStatistics:"{entity} keeps no long-term statistics (it has no state class), so only recent history can be shown: pick 24 hours or 7 days.",deleted:"This humidor was deleted.",noSensor:"Link a humidity or temperature sensor to this humidor to see its history.",noRecorder:"Home Assistant's recorder is not running, so there is no history to show. The live readings on the humidor's card still work.",humidificationChanged:"Humidification last changed {date}.",humidificationChangedMarked:"Humidification last changed {date} (the dashed line).",statisticsHourly:"Hourly averages from Home Assistant's long-term statistics; the shaded area is the lowest to highest reading. Time in range counts hours whose average was in range.",statisticsDaily:"Daily averages from Home Assistant's long-term statistics; the shaded area is the lowest to highest reading. Time in range counts hours whose average was in range.",runningLowShort:"Humidification looks like it is running low.",runningLow:"Humidification looks like it is running low: the daily average has fallen about {rate} a week over {days} days, to {latest} (the target starts at {min}).",runningLowMaybe:'A door opened often, a heat wave or a humidor still seasoning can look the same. Changing the packs or beads (and setting "Last changed" on the humidor) clears it.',humidity:"Humidity",temperature:"Temperature",graphLabelTarget:"Target {min}\u2013{max}% shaded. Tap for a reading.",graphLabel:"Tap for a reading.",markerHumidification:"Humidification"};var Kn={title:"Calibration",humidity:"Humidity",temperature:"Temperature",notCorrected:"{what}: not corrected.",corrected:"{what}: corrected by {offset} since {date}.",correctedAlways:"{what}: corrected by {offset}.",appCorrects:"If your sensor's own app already corrects it (SwitchBot, for example), leave this at 0, or you will correct it twice.",bovedaBetter:"A Boveda pack near your target is a better reference than salt (75%): a cheap sensor's error changes along its range.",calibrate:"Calibrate",which:"What to calibrate",test:"Test",kindSalt:"Salt (75%)",kindBoveda:"Boveda {percent}%",kindReference:"Reference hygrometer",kindManual:"Type an offset",kindThermometer:"Reference thermometer",kindTemperature:"Temperature",howSalt:"Put the sensor in a sealed bag or box with a little damp salt (salt with a few drops of water, not dissolved) for 24 hours. Then press Read now.",howBoveda:"Put the sensor in a sealed bag with a fresh {percent}% Boveda pack for 24 hours. Then press Read now.",howReference:"Put the sensor next to your reference hygrometer for 2 hours. Type what the reference reads, then press Read now.",howThermometer:"Put the sensor next to a reference thermometer for 2 hours. Type what the thermometer reads, then press Read now.",howManual:"Type how much to add to every reading; a minus number takes away.",duringTest:"While the test runs, the sensor reads the test, not the humidor: the humidity alert may go off.",reference:"Reference reads",readNow:"Read now",reading:"Reading\u2026",readHistory:{one:"The sensor read {value}, its average over the last minute.",other:"The sensor read {value}, its average over the last {count} minutes."},readCurrent:"The sensor reads {value} now (there is no history to average).",noReading:"The sensor has no reading right now.",offset:"Offset",offsetHelp:"Added to every reading from now on. Suggested: reference \u2212 reading; you can change it.",farOff:"The sensor reads {offset} away from the reference. Is it broken, or still in the test bag? Save this offset anyway?",save:"Save calibration",history:"Calibrations",entry:"{date} \xB7 {kind} \xB7 {offset}",entryNumbers:"reference {reference}, read {reading}",removeLatest:"Remove",confirmRemove:"Remove the calibration of {date}? The one before it applies again from then on.",reminder:"Remind me to calibrate",reminderEvery:"Every (months)",reminderHelp:"Adds \u201CCalibrate hygrometer\u201D to the Vitola calendar."};var Yn={title:"Door",sensor:"Door sensor",leftOpenAfter:"Left open after (minutes)",help:'Link a door or contact sensor to see when the humidor was opened, next to its climate history. "Door left open" turns on when the door stays open this long.',opened:{one:"The door was opened once in {span}.",other:"The door was opened {count} times in {span}."},notOpened:"The door was not opened in {span}.",spanSince:"the time since {date}, when the door's history starts",perDay:"About {perDay} a day.",longest:"Longest open: {duration}.",marked:"Each opening is marked on the graphs.",seconds:"{n} s",minutes:"{n} min",hours:"{h} h {m} min",noHistory:"No history for the door sensor {entity} in this period yet.",graphOpen:"door open",cardOpen:"Door open"};var Jn={goneTitle:"This box is no longer in Vitola",goneText:"Its purchase was deleted, so the label points nowhere now.",code:"code {code}",boxDate:"box date {date}",received:"received {date}",noneLeft:"No sticks left from this box ({smoked} smoked).",noneLeftGiven:"No sticks left from this box ({smoked} smoked, {given} given away).",pickAnother:"Pick another stick of this cigar below, or one from your humidors.",logSmoke:"Log a smoke from this box"};var Qn={notSetUp:"Vitola is not set up. Add it under Settings \u2192 Devices & services.",invalidConfig:"Invalid configuration",humidorGone:"That humidor is no longer in Vitola.",editorTitle:"Title (optional)",editorHumidor:"Humidor",editorHumidors:"Humidors (none ticked: all)",editorAllHumidors:"All humidors",editorShow:"Show",showPhoto:"Cigar picture",showPhotos:"Cigar pictures",showLink:"Vitola link",showScores:"Scores",scores_both:"Published and yours",scores_published:"Published only",scores_yours:"Yours only",scores_none:"None",showWhere:"Where it is",showWhy:"Why this one",showButton:"{name} button",showShelves:"Shelves and cigars",showAging:"Ready and resting badges",showInRange:"7 days in range",humidorInRange:"7 days: {percent}% in range",showScore:"Score",showDate:"Date",showPlace:"Place",showSummary:"Summary",showCount:"Stick count",showPriority:"Priority",showStock:"In stock",showLit:"Time lit",showThird:"Third",humidorPick:"Pick a humidor in the card's settings.",openVitola:"Open Vitola",humidity:"humidity",temperature:"temperature",sticks:"sticks",empty:"Empty",noShelf:"No shelf",humidorOnly:"The only humidor",humidorPickOption:"Pick a humidor",humidorTitlePlaceholder:"The humidor's name",humidorRows:"Cigars to show",humidorRowsAll:"All",humidorMore:{one:"and 1 more cigar",other:"and {count} more cigars"},nowVisibilityHint:"To show this card only while someone is smoking, use the card\u2019s Visibility tab: binary_sensor.vitola_smoking is on.",reviewTitle:"Last review",reviewTitleMany:"Last reviews",reviewNone:"No reviews yet.",reviewNoneMine:"You have no reviews yet.",reviewCount:"How many",reviewLastN:{one:"The last one",other:"The last {count}"},reviewOnlyMine:"Only my reviews (the signed-in user's)",pickTitle:"Tonight's pick",pickLooking:"Looking\u2026",pickNothingFits:"Nothing fits these filters.",pickNothingInStock:"Nothing in stock to pick from.",pickAnother:"Another",pickSmoke:"Smoke this",pickMinutes:"Time you have",pickAnyLength:"Any length",pickUnder45:"Under 45 min",pickAboutHour:"About an hour",pickStrength:"Strength (none ticked: any)",strengthMildMedium:"Mild\u2013medium",strengthMediumFull:"Medium\u2013full",pickMood:"In the mood for",pickAnything:"Anything",pickLiked:"Something I like",pickNew:"Something new",pickReadyOnly:"Only ready to smoke (sticks without a rest goal count as ready)",pickIncludeLast:"Include last sticks (a cigar you have only one of)",smokeTitle:"Smoke one",smokeNothing:"Nothing in stock.",smokeButton:"Smoke",smokeRows:"Rows",smokeOrder:"Order",smokeOrderRecent:"Smoked most lately first",smokeOrderName:"By name",orderRating:"Highest published rating first",wishlistTitle:"Wishlist",wishlistNothing:"Nothing on the wishlist.",wishlistHigh:"High priority",wishlistLow:"Low priority",wishlistInStock:{one:"{count} in stock",other:"{count} in stock"},wishlistNoneInStock:"none in stock",wishlistBuy:"Buy",wishlistOrderPriority:"Priority, then newest",wishlistOrderNewest:"Newest first",statsTitle:"Stats",statsPeriod:"Period",statsPeriod_12m:"Last 12 months",statsPeriod_year:"This year",statsPeriod_all:"All time",statsSticks:"sticks",statsCigars:"cigars",statsSmokes_12m:"smokes, 12 months",statsSmokes_year:"smokes this year",statsSmokes_all:"smokes",statsAverage:"average score",statsValue:"value",statsSmokeFirst:"Smoke these first",statsSmokeFirstNone:"Nothing needs smoking soon.",statsRunningOut:"Running out",statsRunningOutNone:"Nothing you like is running out.",statsMore:{one:"and {count} more",other:"and {count} more"},statsLines:"Lines in each list",nowTitle:"Now smoking",nowNothing:"Nothing lit.",nowLit:"lit {time}",nowThird:"{third} third",nowMinutes:"{minutes} min",nowHours:"{hours} h {minutes} min",nowOnlyMine:"Only my smoke (the signed-in user's)",listWishlistName:"Vitola wishlist",listWishlistText:"The cigars you want, with priority, published rating and stock, each with a Buy button.",listStatsName:"Vitola stats",listStatsText:"Sticks, cigars, smokes, average score and value, with Smoke these first and Running out.",listNowName:"Vitola now smoking",listNowText:"The smokes going now, with the time since lit and the third.",listHumidorName:"Vitola humidor",listHumidorText:"What's in a humidor: humidity, temperature, sticks and the cigars on each shelf.",listReviewName:"Vitola last review",listReviewText:"The newest review (or the last few): cigar, score, date, place and the first line of the summary.",listPickName:"Vitola tonight's pick",listPickText:"One cigar from your stock for tonight, with where it is and why; the same all day, with Another and Smoke this.",listSmokeName:"Vitola smoke one",listSmokeText:"A short list of what's in stock, each with a Smoke button that opens Log a smoke for that stick."};var Zn={goneTitle:"This cigar was deleted",goneText:"It is no longer in Vitola, so this link points nowhere now.",specShape:"Shape",specCap:"Cap",specSize:"Size",specWrapper:"Wrapper",specBinder:"Binder",specFiller:"Filler",specOrigin:"Origin",specStrength:"Strength",inStock:"{count} in stock",low:"low",oneTakenOut:"One taken out of stock.",reviewIt:"Review it",whereItIs:"Where it is",addMore:"Add more",noneLeft:"None left.",purchases:"Purchases",eachPrice:"{price} each",smokedCount:{one:"{count} smoked",other:"{count} smoked"},writtenOffCount:{one:"{count} written off",other:"{count} written off"},givenAway:{one:"{count} given away",other:"{count} given away"},givenAwayTo:{one:"{count} given away (to {names})",other:"{count} given away (to {names})"},orderNumber:"order {number}",oneOrder:"one order",orderWithOthers:{one:"{order}, with {count} other cigar",other:"{order}, with {count} other cigars"},boxCode:"box {code}",restGoal:"rest goal {goal}",link:"link",restedIn:"Rested in {humidor} at {values} on average",restedInSince:"Rested in {humidor} at {values} on average since {date}, when its history starts",aHumidor:"a humidor",valuesAnd:"{first} and {second}",deletePurchase:"Delete purchase",deleteCigar:"Delete cigar",confirmDeletePurchase:"Delete this purchase? Its {count} sticks and their counts are removed too.",confirmDeleteCigar:"Delete this cigar?",startSmoke:"Start smoke",smokeAndReview:"Smoke and review",confirm:"Confirm",smokeOne:"Smoke one",move:"Move",giveAway:"Give away",fixCount:"Fix count",smokeGoing:"You have a smoke going: {name}.",openIt:"Open it",where:"Where",startHint:"The timer starts now and one stick comes out of stock. Cancel puts it back.",start:"Start",toHumidor:"To humidor",moveCount:"Move {count}",giveTo:"To",giveToPlaceholder:"Who got them (optional)",giveAwayCount:"Give away {count}",actualCount:"Actual count here",countHint:"For a hand count. The purchase's total changes to match; nothing is marked smoked.",setTo:"Set to {count}",howMany:"How many (of {max})",reviews:"Reviews",averageScore:"average {score}",share:"Share",logOne:"Log one",notSmokedYet:'Not smoked yet. "Smoke and review" logs one and takes the stick out of stock.',byPerson:"By person",reviewCount:{one:"{count} review",other:"{count} reviews"},guestVerdicts:"Guests' verdicts",guestVerdictsHint:"Jotted at gatherings; not in any average.",noteQuote:"\u201C{note}\u201D"};var Xn={deleted:"This cigar was deleted.",needsBrand:"A cigar needs a brand.",fromScan:"from scan",brand:"Brand *",line:"Line",vitolaName:"Vitola name",shape:"Shape",lengthInches:"Length (inches)",lengthMm:"Length (mm)",ringGauge:"Ring gauge",cap:"Cap",capPlain:"Plain",boxPressed:"Box-pressed",wrapper:"Wrapper",binder:"Binder",filler:"Filler",fillerPlaceholder:"Nicaragua, Dominican Republic",country:"Country of origin",strength:"Strength",lowStock:"Low-stock warning at",lowStockOff:"Off",publishedRating:"Published rating",publishedScore:"Score",publishedSource:"Rated by",publishedYear:"Year rated",publishedHint:"A magazine's score, such as Cigar Aficionado's, 0\u2013100; add a row each time it's rated again. Kept apart from your own scores.",addRating:"Add another rating",removeRating:"Remove this rating",restGoal:"Rest goal for new purchases",restGoalDefault:"Settings' default",smokeWithin:"Smoke within, after ready",band:"Band",addBand:"Add band",photos:"Photos",notes:"Notes"};var eo={noHumidor:"Add a humidor first, so the sticks have somewhere to go.",addHumidor:"Add humidor",deleted:"This purchase was deleted.",whereFrom:"Where from",store:"Store",storeFromLink:"{name} (from link)",storeNewFromLink:"New: {domain} (from link)",newStore:"New store\u2026",orderNumber:"Order number",storeName:"Store name",kind:"Kind",ordered:"Ordered",received:"Received",intoHumidor:"Into humidor",currency:"Currency",addAnother:"+ Add another cigar",saveOrder:"Save order",savePurchase:"Save purchase",cigar:"Cigar",cigarN:"Cigar {n}",productLink:"Product link",cigarRequired:"Cigar *",pickCigar:"Pick a cigar",newCigar:"New cigar\u2026",what:"What",packaging:"Packaging",packsPack:"Packs",packsBox:"Boxes",packsSampler:"Samplers",sticksPerPack:"Sticks per pack",sticksPerBox:"Sticks per box",sticksPerSampler:"Sticks per sampler",sticksRequired:"Sticks *",giftFrom:"Gift from",price:"Price",boxCode:"Box code",boxDate:"Box date",restGoal:"Rest goal",perStick:"{price} per stick",readyHint:"Ready to smoke on {date} ({goal})",smokeBy:"Smoke by",smokeWithin:"Smoke within, after ready",smokeByHint:"Smoke by {date}",putThemIn:"Put them in",placed:"{placed} of {quantity} placed",split:"Split",giveSomeAway:"Give some away",notes:"Notes",where:"Where",humidor:"Humidor",givenAway:"Given away",to:"To",toPlaceholder:"Who got them",sticks:"Sticks",editCount:{one:"{count} sticks. To correct the count, fix it on the stick in its humidor.",other:"{count} sticks. To correct the count, fix it on the stick in its humidor."},editOrderNote:"Changes here apply to this cigar only, not the rest of its order.",lineError:"Cigar {n}: {error}",pickOrNew:"Pick a cigar or add a new one.",newNeedsBrand:"The new cigar needs a brand.",howManySticks:"How many sticks?",newStoreNeedsName:"The new store needs a name.",linkPlaceholder:"https://\u2026 (optional)",reading:"Reading\u2026",fillFromLink:"Fill from link",fillFromLinkHint:"Vitola opens this one page and reads its public product details.",pasteHttps:"Paste a link starting with https://",pictureFailed:"The picture couldn't be fetched: {error}",foundOn:"Found on {domain}: \u201C{name}\u201D. Tick what to use:",foundStore:"Store:",foundNew:"(new)",foundCigar:"Cigar:",foundAlready:"(already in Vitola)",foundNewCigar:"New cigar:",foundNoDetails:"No cigar details on that page.",packOf:"{packaging} of {size}",foundPrice:"Price:",useStorePicture:"Use the store's picture as a cigar photo",useStorePictureNewOnly:"Use the store's picture as a cigar photo (only for a new cigar)",dismiss:"Dismiss",fetchingPicture:"Fetching picture\u2026",useThese:"Use these",foundHint:"The form is only filled in; nothing is saved until you save.",foundHintPurchase:"The form is only filled in; nothing is saved until you save the purchase."};var to={yourEntity:"your AI Task entity",uploadFailed:"Couldn't upload the photo: {error}",readFailed:"Couldn't read the band: {error}",noAnswer:"no answer in time.",notice:"Scan band sends this band photo to {entity}, the AI service set up in Home Assistant. It may be a cloud service. Vitola itself sends it nowhere else, and fills in suggestions you can change before saving.",takeOrPick:"Take or pick a photo",notNow:"Not now",uploading:"Uploading the photo\u2026",reading:"Reading the band\u2026",scanBand:"Scan band",scanHint:"Fills in what the band shows",errorKept:"The form is as it was; the photo is kept as the band photo.",alreadyIn:"Already in your collection:",closeMatch:"(close match)",useThisCigar:"Use this cigar",orKeep:"Or keep filling in a new cigar below.",fromScanHint:"Fields marked \u201Cfrom scan\u201D are suggestions. Check them before saving.",title:"Band scan",showToggle:"Show Scan band when adding a new cigar",entity:"AI Task entity",haDefault:"Home Assistant's default",missing:"{entity} (missing)",needsEntity:"Needs an AI Task entity that accepts images, set up in Home Assistant from an AI integration (Settings \u2192 Devices & services).",entityMissing:"The picked AI Task entity is gone or unavailable. Pick another one.",pickEntity:"Pick which AI Task entity reads bands, or set a preferred one in Settings \u2192 System \u2192 AI.",privacy:"Only when you press Scan band: the band photo goes to the AI service you set up in Home Assistant, which may be a cloud service, and it suggests the brand, line, vitola name, wrapper and country printed on it. Vitola itself ships no AI and sends the photo nowhere else. Nothing is saved until you save the cigar."};var io={addPhoto:"Add photo",removePhoto:"Remove photo",uploading:"Uploading\u2026",previous:"Previous photo",next:"Next photo",couldNotRead:"Could not read the photo"};var so={days:{one:"{count} day",other:"{count} days"},weeks:{one:"{count} week",other:"{count} weeks"},months:{one:"{count} month",other:"{count} months"},years:{one:"{count} year",other:"{count} years"},yearsMonths:"{years} {months}",intoHumidorToday:"into the humidor today",rested:"rested {span}",boxAge:"box {span} old",readySince:"since {date} \xB7 {rested} (goal {goal})",readyOn:"ready on {date}, {left} left \xB7 {rested} of {goal}",unit:"Unit",unitDays:"days",unitWeeks:"weeks",unitMonths:"months",unitYears:"years",onADate:"on a date",smokeBy:"smoke by {date}",windowEnded:"window ended {date}"};var ro={you:"you",sort:"Sort",sortPriority:"Priority",sortNewest:"Date added",sortBrand:"Brand",sortRating:"Published rating",emptyTitle:"Nothing on the wishlist",emptyText:"Keep cigars you want to try or buy again here. Add one from its page, from a review you'd buy again, or here. Buying it ticks it off.",addCigar:"Add a cigar",boughtCount:"Bought ({count})",priorityHigh:"High priority",priorityLow:"Low priority",inStock:"{count} in stock",noneInStock:"none in stock",want:"want {count}",added:"Added {date}",addedBy:"Added {date} by {who}",link:"link",buy:"Buy",note:"Note",notePlaceholder:"Why, or who recommended it",priority:"Priority",productLink:"Product link",howMany:"How many you'd like",optional:"Optional",removeFromWishlist:"Remove from wishlist",boughtOn:"Bought {date}",putBack:"Put back",confirmDelete:"Delete {name} from the wishlist?",cigar:"Cigar *",pickCigar:"Pick a cigar",onWishlistOption:"{name} (on the wishlist)",newCigar:"New cigar\u2026",alreadyOn:"Already on the wishlist; saving changes its entry.",addToWishlist:"Add to wishlist",pickOrNew:"Pick a cigar or add a new one.",newNeedsBrand:"The new cigar needs a brand.",onTheWishlist:"On the wishlist"};var no={thisAddress:"This address",internalUrl:"Home Assistant's internal URL",externalUrl:"Home Assistant's external URL"};var oo={deleted:"This review was deleted.",duration:"{minutes} min",from:"From",draw1:"Tight",draw2:"Firm",draw3:"Just right",draw4:"Easy",draw5:"Loose",ashHeld:"held {hold}",smokedBy:"Smoked by {name}",buyAgainYes:"Buy again: yes",buyAgainMaybe:"Buy again: maybe",buyAgainNo:"Buy again: no",buyAgainOther:"Buy again: {value}",autoClosed:"This smoke was left running, so Vitola closed it.",autoClosedLink:"Add how long it lasted",autoClosedAfter:".",strength:"strength {level}",body:"body {level}",strength1:"mild",strength2:"mild\u2013medium",strength3:"medium",strength4:"medium\u2013full",strength5:"full",body1:"light",body2:"light\u2013medium",body3:"medium",body4:"medium\u2013full",body5:"full",thirdFrom:"from {time}",typed:"(typed)",share:"Share as image",withOthers:"with {names}"};var ao={goneTitle:"Those sticks are gone",goneText:"They were smoked, given away or moved since this link was made. Pick a cigar from your humidors.",autoClosed:"This smoke was still going after {hours} hours, so Vitola closed it. Fill in how many minutes it lasted.",whenWhere:"When and where",started:"Started",minutes:"Minutes",place:"Place",newPlace:"New place\u2026",occasion:"Occasion",occasionPlaceholder:"After dinner",conditions:"Conditions",reading:"Reading\u2026",fillFromHa:"Fill from Home Assistant",byThird:"By third",overall:"Overall",wouldBuyAgain:"Would buy again",favorite:"Favorite",aroma:"Aroma",retrohale:"Retrohale",finish:"Finish",summary:"Summary",photos:"Photos",pairing:"Pairing and prep",drink:"Drink",pairingNotes:"Pairing notes",cut:"Cut",light:"Light",construction:"Construction",draw:"Draw",burn:"Burn",ash:"Ash",ashColor:"Ash color",ashColorPlaceholder:"Light gray",ashHeld:"Ash held",ashHeldPlaceholder:"1 inch",wrapper:"Wrapper",wrapperPlaceholder:"Oily, no cracks",draw1:"Tight",draw2:"Firm",draw3:"Right",draw4:"Easy",draw5:"Loose",drinkCoffee:"Coffee",drinkEspresso:"Espresso",drinkWhisky:"Whisky",drinkBourbon:"Bourbon",drinkRum:"Rum",drinkCognac:"Cognac",drinkPort:"Port",drinkBeer:"Beer",drinkWine:"Wine",drinkTea:"Tea",drinkWater:"Water",drinkSoda:"Soda",saveEveryone:"Save for everyone",saveTakeStock:"Save and take from stock",saveReview:"Save review",partOf:"Part of {title}: place, time and conditions are filled from it.",smokingWithOthers:"Smoking with others\u2026",with:"With",justMe:"Just me",withHint:"Place, time and conditions below are entered once for everyone. Household members add their own scores; for a guest you can jot theirs.",alreadyTaken:"Already taken out of stock.",notFromYourHumidors:"Not from your humidors; stock is not changed.",goneShort:"Those sticks are gone. Go back and pick another.",holdingNote:"{where} \xB7 one stick comes out of stock when you save.",whatSmoking:"What are you smoking?",pickCigar:"Pick a cigar",fromMyHumidors:"From my humidors",notFromMyHumidors:"Not from my humidors",newCigar:"New cigar\u2026",oneStickOut:"One stick comes out of stock when you save.",stockUnchanged:"Stock is not changed.",smokeGoing:"You have a smoke going: {cigar}.",openIt:"Open it",lightingNow:"Lighting it now?",startSmoke:"Start smoke",errPick:"Pick what you're smoking.",errBrand:"The new cigar needs a brand.",errScore:"The score goes from 0 to {scale}.",errWhen:"When did you light it?",noPlace:"Pick a place to fill these from Home Assistant.",weatherBefore:"Weather data by ",weatherAfter:" (CC BY 4.0).",indoorsAway:"Indoors away from home nothing is filled in; type what you know.",turnOnWeather:`Turn on "Weather away from home" in Vitola's settings to fill this in from Open-Meteo, or type what you know.`,addCoordinates:"Add coordinates to {place} to fill in the weather, or type what you know.",noOpenMeteo:"Open-Meteo had no weather for that time; type what you know.",linkSensors:"Link sensors to {place} to fill these in.",linkSensorsOutdoor:"Link sensors to {place}, or pick a weather entity in settings, to fill these in.",recorderOff:"The recorder is off, so only a smoke happening now can be filled.",confirmDelete:"Delete this review and its photos? The stick stays smoked.",tapHint:"Tap a flavor once, twice or three times for how strong it is.",strength:"Strength",body:"Body",notes:"Notes",strength1:"Mild",strength2:"Mild\u2013med",strength3:"Medium",strength4:"Med\u2013full",strength5:"Full",body1:"Light",body2:"Light\u2013med",body3:"Medium",body4:"Med\u2013full",body5:"Full"};var lo={emptyTitle:"No smokes yet",emptyText:"Log a smoke from a stick in your humidor, or one you had somewhere else.",logSmoke:"Log a smoke",search:"Search cigars, notes, drinks",allPlaces:"All places",anyScore:"Any score",newest:"Newest",best:"Best",favorites:"Favorites",smokes:{one:"{count} smoke",other:"{count} smokes"},average:"average {score}",withLabel:"With",withAnyone:"With anyone"};var co={elapsedMin:"{minutes} min",elapsedHours:"{hours} h {minutes} min",confirmCancel:"Cancel this smoke? Nothing is saved to the journal.",confirmCancelStock:"Cancel this smoke? Nothing is saved to the journal. The stick goes back in the humidor.",overTitle:"This smoke is over",overText:"It was finished or cancelled, maybe on another device.",toJournal:"Go to the journal",clockLabel:"Time since it was lit",lit:"Lit {time}",change:"Change",finish:"Finish",notesAsYouGo:"Notes as you go",photos:"Photos",footnote:"Finish saves it to the journal straight away and opens the review for the rest. Left running, it is closed after {hours} hours.",cancelSmoke:"Cancel smoke",litAt:"Lit at",place:"Place"};var ho={someone:"Someone",you:"{name} (you)",guest:"Guest",namesAnd:"{first} and {last}",atPlace:"At {place}",titleDefault:"Smoking with others, {when}",with:"With {names}",errWho:"Say who it is.",errWhoN:"Person {n}: say who it is.",errName:"Type the guest's name.",errNameN:"Person {n}: type the guest's name.",errScore:"The score goes from 0 to {scale}.",errScoreN:"Person {n}: the score goes from 0 to {scale}.",addPerson:"+ Add a person",who:"Who",whoPick:"Who?",household:"Household",guests:"Guests",newGuest:"New guest\u2026",removePerson:"Remove this person",guestNamePlaceholder:"Guest's name",whatSmoked:"What they smoked",addThemselves:"They'll add their smoke themselves",broughtOwn:"Brought their own",fromHumidorsGiven:"From my humidors (given to them)",fromHumidors:"From my humidors",notFromHumidors:"Not from my humidors",whatSmokedOptional:"What they smoked (optional)",stickGiven:"One stick leaves stock as given to them.",stickMember:"One stick leaves stock; they add their scores and notes.",score:"Score",theirScore:"Their score",verdictOptional:"Their verdict, in a line (optional)",verdict:"Their verdict, in a line",deleted:"This gathering was deleted.",title:"Title",titlePlaceholder:"Friday on the veranda",started:"Started",place:"Place",notes:"Notes",followHint:"Each smoke here that still has the old place or time follows a change; ones changed on their own keep theirs.",photos:"Photos",whoWasThere:"Who was there",addPeople:"Add people",smokes:{one:"{count} smoke",other:"{count} smokes"},noSmokeYet:"no smoke yet",reviewStays:"Their review stays in the journal, no longer part of this gathering.",cigarNotNoted:"cigar not noted",cigarNotNotedCap:"Cigar not noted",fromMyHumidor:"from my humidor",broughtOwnLower:"brought their own",stickStays:"The stick stays given away to them.",confirmRemove:"Take {who} off this gathering?",errWhen:"When was it?",confirmDelete:"Delete this gathering and its photos? Everyone's reviews stay in the journal, and given-away sticks stay given away.",addMySmoke:"Add my smoke",sticks:"Sticks",hasntAdded:"Hasn't added a smoke yet.",noHouseholdSmokes:"No household smokes yet.",guestsHint:"Their verdicts as jotted down; not reviews, and not in any average.",compared:"{cigar}, compared",intensity:"{n} of 3",notNoted:"not noted",noFlavors:"No flavors noted yet.",guestsIntro:"Names of people you smoked with, so you can pick them again. Names only: they stay on this Home Assistant and are never sent anywhere.",guestsNone:'None yet. Add one with "Smoking with others" when you log a smoke.',times:{one:"{count} time",other:"{count} times"},name:"Name",rename:"Rename",samePersonAs:"Same person as",samePersonAsPick:"Same person as\u2026",merge:"Merge",confirmForget:"Forget {name}? The name goes from every gathering and give-away; the sticks stay recorded as an unnamed guest.",forgetName:"Forget name"};var uo={startTitle:"Blind tasting",startLink:"Start a blind tasting",intro:"The cigars are hidden: everyone scores a number, and you reveal what each one was at the end.",titlePlaceholder:"Club night, blind",numbers:"Numbers",numbersHint:"Each number is one cigar. Several people can get the same number.",number:"#{number}",cigarOf:"Cigar for #{number}",pickCigar:"Pick a cigar\u2026",addNumber:"+ Add a number",removeNumber:"Remove #{number}",tasters:{one:"{count} person tastes it",other:"{count} people taste it"},short:{one:"Only {count} stick there",other:"Only {count} sticks there"},stockHint:"Sticks from your humidors leave stock now, one per person. Anyone who looks in the humidor or at the stock can see which cigars went; Vitola keeps which number is which.",whoTastes:"Who tastes what",yourNumber:"Your number",notTasting:"Not tasting",whichNumber:"Which number",hostKnows:"You picked the cigars, so you know them: only you see which number is which until you reveal.",start:"Start the tasting",errNumber:"Pick a cigar for #{number}.",tasting:"Blind tasting",tastingOpen:"Blind tasting, not revealed yet",notRevealed:"Not revealed yet",revealedAt:"Revealed {when}",onlyYou:"Only you see this",revealHint:"Reveal when everyone has scored. It fills in the cigar on everyone's review and can't be undone.",reveal:"Reveal",confirmReveal:"Reveal the cigars to everyone? This can't be undone.",waitForHost:"The host reveals the cigars when everyone has scored.",scoreMine:"Score my #{number}",scoreIt:"Score #{number}",yourNumberIs:"Blind tasting: you have #{number}",hiddenName:"#{number}, blind",chip:"Blind #{number}",formHint:"A blind tasting: the cigar stays hidden until the host reveals it.",nobody:"Nobody has this number.",scored:"Scored",notScored:"Not scored yet",guest:"guest",knew:"Knew it (the host)",youGaveUsually:"You gave it {score}; you usually give it {usual}",usually:"Usually gives it {usual}",statsTitle:"Blind and known",statsSub:"Cigars tasted blind: the blind average against every other score of it.",statsBlind:"Blind",statsKnown:"Known"};var po={timeShort:"Under 45 min",timeHour:"About an hour",timeLong:"90 min or more",strengthMild:"Mild",strengthMildMedium:"Mild\u2013med",strengthMedium:"Medium",strengthMediumFull:"Med\u2013full",strengthFull:"Full",prefLiked:"Something I like",prefNew:"Something new",howLong:"How long do you have?",strength:"Strength",humidors:"Humidors",mood:"In the mood for",readyOnly:"Only ready to smoke",readyHint:"Sticks without a rest goal count as ready.",includeLast:"Include last sticks",includeLastHint:"A cigar you have only one of.",clear:"Clear answers",surprise:"Surprise me",looking:"Looking\u2026",surprisePick:"Surprise pick",fit:{one:"1 cigar fits",other:"{count} cigars fit"},ofTotal:"of {total}",anotherSurprise:"Another surprise",startOver:"Start over",another:"Another",nothingInStock:"Nothing in stock to pick from.",addPurchase:"Add purchase",drop:"Drop \u201C{text}\u201D",sticksLeft:{one:"{count} stick left",other:"{count} sticks left"},here:"({count} here)",lastSmoked:"last smoked {date}",cigarPage:"Cigar page",smokeThis:"Smoke this"};var mo={inHumidor:"In the humidor",outsideShelf:"Outside any shelf",shelfScope:"Shelf {shelf}",wholeHumidor:"Whole humidor",today:"today",actionSmoked:"Smoked",actionGivenAway:"Given away",actionMoved:"Moved",actionWrittenOff:"Lost or damaged",actionMovedHere:"Moved here",actionStillHere:"Still here",actionQuantity:"Bought more",reasonLost:"Lost",reasonDamaged:"Damaged",reasonUnknown:"Unknown",reasonLostInline:"lost",reasonDamagedInline:"damaged",reasonUnknownInline:"unknown",pastCounts:"Past counts",found:"found",rowsChecked:{one:"{count} row checked",other:"{count} rows checked"},openSince:"Count open since {ago}",lastCounted:"Last counted {ago}",lastCountedShelf:"Last counted {ago} ({shelf})",neverCounted:"Never counted",resumeCount:"Resume count",count:"Count",startIntro:"Count what's really there, shelf by shelf. Nothing changes until you apply it.",openProgress:"{done} of {total} counted",openNotice:"A count is open ({scope}, started {ago}).",resume:"Resume",noCounts:"No counts yet.",undone:"Undone",offChip:"{count} off",allMatched:"All matched",undoCount:"Undo this count",undoConfirm:"Undo this count? Every stick it changed goes back to how it was before.",movedInThisCount:"{count} moved here in this count",partSmoked:"{sticks} smoked without a review",partSmokedOn:"{sticks} smoked without a review, {on}",partGivenAway:"{sticks} given away",partGivenAwayTo:"{sticks} given away to {to}",partWrittenOff:"{sticks} written off ({reason})",partMoved:"{sticks} moved to {where}",anotherHumidor:"another humidor",partMovedHere:"{sticks} moved here from {where}",elsewhere:"elsewhere",partStillHereSmoked:"{sticks} still here, no longer smoked",partStillHereGivenAway:"{sticks} still here, no longer given away",partStillHereWrittenOff:"{sticks} still here, no longer lost or damaged",partStillHere:"{sticks} still here, no longer ",partQuantity:"{sticks} more than the purchase said; quantity raised",backToHumidors:"Back to humidors",finished:"This count is finished.",humidorGone:"The humidor of this count is gone.",discard:"Discard count",discardConfirm:"Discard this count? Nothing in stock has changed.",leaveForLater:"Leave for later",changedTitle:"Stock changed since you started",changedText:"These were smoked, moved or added while the count was open. Count them again before applying.",countAgain:"Count these again",stepOf:"{n} of {total}",rowsCounted:"{done} of {total} rows counted",nothingListed:"Vitola lists nothing here. Anything you find, add below.",allCorrect:"All correct here",addFound:"Add a found cigar",next:"Next",review:"Review",expected:"expected {expected}",correct:"Correct",counted:"Counted",oneFewer:"One fewer",oneMore:"One more",findCigar:"Find a cigar",elsewhereCount:"{count} elsewhere",noneInStock:"none in stock",notInVitola:"Not in Vitola?",addPurchase:"Add purchase",putItOn:"\u2014 put it on {spot}; the count will ask for it again.",started:"started {ago}",rowsTotal:{one:"{count} rows",other:"{count} rows"},differences:{one:"{count} difference",other:"{count} differences"},uncounted:{one:"{count} row isn't counted yet.",other:"{count} rows aren't counted yet."},goThere:"Go there",everythingMatches:"Everything matches",matchesText:"Vitola agrees with your hand count. Saving records the count.",explainedTitle:"Explained by moves in this count",movedHere:"{count} moved here",applyCount:"Apply count",saveCount:"Save count",expectedCounted:"expected {expected}, counted {counted}",missing:"{count} missing",extra:"{count} extra",whatHappened:"What happened to them?",whereFrom:"Where did they come from?",reasonsCover:"Reasons cover {total} of {count}.",split:"Split over another reason",sticksLabel:"Sticks",stickUnit:{one:"stick",other:"sticks"},smokedOn:"Smoked on (optional)",smokedNote:"Counts as smoked; no review is made.",givenTo:"To (optional)",givenOn:"On (optional)",noticedOn:"Noticed on (optional)",writtenOffNote:"Written off: still bought and paid for, never counted as smoked.",purchase:"Purchase",quantityNote:"Its quantity goes up. The total paid stays, so the price per stick falls.",bought:"{count} bought",inThisCount:"{where} (in this count)",movedTo:"Moved to",pickWhere:"Pick where",countThereToo:"Count them there too; that row needs no reason then.",there:"{count} there",noStockElsewhere:'This cigar has no stock anywhere else. Pick "Still here" or "Bought more".',cameFrom:"Came from",shortInCount:"{spot} ({count} short in this count)",noTakeBack:"No stick of this cigar is marked smoked, given away or written off that could be taken back.",markedAs:"It was marked as",takeBackOption:"{label} ({count})",pickOne:"Pick one.",reviewStays:"A smoke that has a review stays smoked.",doneApplied:"Count applied",doneSaved:"Count saved",doneFixed:{one:"{rows}, {count} difference put right.",other:"{rows}, {count} differences put right."},doneMatched:"{rows}, everything matched.",doneMatches:"{name} now matches your hand count."};var go={scale100:"100 points",scale10:"10 points",scale5:"5 stars",importUndoConfirm:"Remove everything this import added?",importTitle:"Import",importFrom:"From My Humidor",importFromCsv:"From a CSV file",importText:"Adds cigars, stock and reviews from a CSV file (a spreadsheet, another app, or Vitola's own export) or a My Humidor backup. Nothing already in Vitola is overwritten.",importSourceCsv:"CSV file",importSourceMyHumidor:"My Humidor",importCounts:"{cigars} cigars, {sticks} sticks, {reviews} reviews",undone:"Undone",undo:"Undo",scoreTitle:"Score",scoreText:"Changing the scale converts every score; nothing is lost.",restTitle:"Rest after shipping",restGoal:"Default rest goal",restText:'New purchases get this rest goal unless their cigar has its own. Each purchase shows fresh, resting or ready, and Home Assistant gets a "ready to smoke" event when the goal is reached.',smokeByTitle:"Smoke by",smokeWithin:"Default time to smoke within, after ready",smokeByText:'New purchases get this window unless their cigar has its own. Near its end a purchase shows "window closing", then "past its window", and Home Assistant gets a "window closing" event. Pace and Stats help you smoke them in time.',weatherHomeTitle:"Weather at home",weatherEntity:"Weather entity",weatherHomeText:"Used for outdoor smokes at home: temperature, humidity, wind, gusts and the weather at the time.",weatherAwayTitle:"Weather away from home",weatherAwayCheck:"Look up the weather for outdoor smokes away from home",weatherAwayText:"Sends the place's coordinates (rounded to about 1 km) and the time of the smoke to Open-Meteo (open-meteo.com), a free weather service, which returns the temperature, humidity, wind and weather for that hour. Only for away places with coordinates; nothing is sent while this is off. Weather data by Open-Meteo.com, CC BY 4.0.",calendarTitle:"Calendar",calendarCheck:"Show smokes on the Vitola calendar",calendarText:"The Vitola calendar always shows when purchases are ready to smoke and when humidification is due. With this on, it also shows each smoke from the journal, with its score. Anyone who can see the calendar sees them.",labelsTitle:"Labels and tags",suppliesTitle:"Supplies",suppliesText:"Humidity packs, beads, butane and the rest, counted, with a warning when one runs low.",open:"Open",labelsText:"Print QR labels for humidors, shelves and boxes, and link Home Assistant's NFC tags to them.",placesTitle:"Places",addPlace:"Add place",placeSensors:{one:"{count} sensor",other:"{count} sensors"},placeHome:"home",placeAway:"away",exportTitle:"Export",exportText:"Everything as one zip (to keep or move to another Home Assistant), or as spreadsheets.",exportZip:"Everything with photos",exportNoPhotos:"Without photos",exportStock:"Stock (CSV)",exportJournal:"Journal (CSV)",printList:"Print list",flavorsTitle:"Your flavors",flavorsText:'Added to the flavor wheel under "Yours".',removeFlavor:"Remove {tag}",flavorPlaceholder:"e.g. barnyard"};var fo={noneLeft:"None left",alreadyStock:"{cigar} already has sticks in Vitola",alreadyReview:"A review of this cigar on the same day is already in Vitola",fillShape:"shape {value}",fillVitolaName:"vitola name {value}",fillLength:"length {value}",fillRing:"ring {value}",fillStrength:"strength {value}",fillPhoto:"a photo",fillCapacity:"capacity {value}",fillsIn:"Fills in: {list}",nothingChanges:"Nothing on it changes.",sending:"Sending the backup\u2026 {pct}%",pickTitle:"Pick the backup",pickBefore:"In My Humidor, make a backup with photos and save it to Files. Then pick",pickAll:"all",pickMiddle:"its files here: the metadata file and every chunk file",pickAfter:", or a zip of them.",pickNote:"Nothing is saved until you check the preview and press Import. Cigars, reviews and humidors already in Vitola are never overwritten: only fields that are empty get filled in.",chooseFiles:"Choose files",humidorsTitle:"Humidors",humidorsText:"Each My Humidor box is its own humidor. Send it to a new one or to one you already have.",boxSize:{one:"{count} sticks",other:"{count} sticks"},goesTo:"Goes to",newHumidor:"New humidor \u201C{name}\u201D",shelf:"Shelf",noShelf:"No shelf",cigarsTitle:"Cigars",cigarsText:"My Humidor keeps the name as one text. Check the brand and line, or pick the cigar if it is already in Vitola.",cigar:"Cigar",newCigar:"New cigar",brand:"Brand",line:"Line",vitolaName:"Vitola name",shape:"Shape",ring:"ring {value}",tickSome:"Tick some stock or smokes below.",stockTitle:"Stock",rows:{one:"{count} rows",other:"{count} rows"},stockText:"The count is what is left now; My Humidor doesn't keep how many were bought. Prices are per stick.",currency:"Currency",restGoal:"rest goal {goal}",smokeWithin:"smoke within {span}",photo:"photo",smokesTitle:"Smokes",reviewsCount:{one:"{count} reviews",other:"{count} reviews"},smokesText:"Scores move from 5 stars to 100 points. The other ratings are kept as text in the summary.",adds:"Adds {cigars}, {purchases} ({sticks}) and {reviews}.",newCigars:{one:"{count} new cigar",other:"{count} new cigars"},purchases:{one:"{count} purchase",other:"{count} purchases"},reviews:{one:"{count} review",other:"{count} reviews"},undoHint:"You can undo it from Settings until any of it is used.",importing:"Importing\u2026",import:"Import",needBrand:"Every new cigar needs a brand.",imported:"Imported",humidors:{one:"{count} humidor",other:"{count} humidors"},cigars:{one:"{count} cigar",other:"{count} cigars"},sticksAll:{one:"{count} sticks",other:"{count} sticks"},photos:{one:"{count} photo",other:"{count} photos"},done:"{cigars}, {purchases} ({sticks}), {reviews} and {photos}",fieldsFilled:{one:"; {count} empty field filled",other:"; {count} empty fields filled"},photosSkipped:{one:"{count} photo could not be read and was left out.",other:"{count} photos could not be read and were left out."},undoImport:"Undo import",goToHumidors:"Go to humidors"};var vo={pickTitle:"Pick the CSV file",pickText:"A stock list or a smoking journal from a spreadsheet, another app, or Vitola's own export. One file at a time: stock or journal. Next you check which column is which.",pickExcel:"From Excel or Numbers, save the sheet as CSV first (comma or semicolon both work).",chooseFile:"Choose file",tooBig:"The file is too large ({mb} MB at most). Split it into smaller files.",reading:"Reading the file\u2026",rereading:"Reading the file again\u2026",fileTitle:"The file",fileFacts:{one:"{count} row \xB7 {delimiter} \xB7 {encoding}",other:"{count} rows \xB7 {delimiter} \xB7 {encoding}"},comma:"comma-separated",semicolon:"semicolon-separated",tab:"tab-separated",kind:"What it holds",kindStock:"Stock (sticks you have)",kindJournal:"Journal (smokes)",decimal:"Decimals",decimalDot:"12.50",decimalComma:"12,50",dateOrder:"Dates",ymd:"Year-month-day",dmy:"Day.month.year",mdy:"Month/day/year",lengthUnit:"Length in",lengthAuto:"Guess per value",inches:"Inches",mm:"Millimetres",scoreScale:"Scores out of",scaleAuto:"Guess from the file",goalUnit:"Rest goal in",days:"Days",weeks:"Weeks",months:"Months",columnsTitle:"Columns",columnsTextStock:"Which column holds what, guessed from the headings. Only brand is needed; with no count column each row is one stick.",columnsTextJournal:"Which column holds what, guessed from the headings. Only brand is needed.",example:"e.g. {value}",humidorsTextOne:"The file doesn't say where the sticks are. Pick a humidor, or make a new one.",humidorsText:"Each humidor named in the file goes to one you have or a new one. A row's shelf is used when the humidor has a shelf by that name.",newHumidor:"New humidor",humidorName:"Name",defaultHumidor:"Imported",otherShelf:"Shelf for the other rows",newShelves:"Gets the shelves {list}.",shelvesNotThere:"Not shelves of this humidor: {list}. Those rows go to the shelf above.",needHumidorName:"A new humidor needs a name.",cigarsText:"Rows with the same brand, line and vitola name are one cigar. One you already have is picked; check the rest.",fillWrapper:"wrapper {value}",fillCountry:"country {value}",fillPublished:"published rating {value}",tickSome:"Tick some rows below.",tickAll:"Tick all",untickAll:"Untick all",stockText:"Each row becomes a purchase of its sticks. Rows for a cigar you already have sticks of start unticked.",journalText:"Each row becomes a review, not taken from stock. A smoke with no time is set at noon.",rowName:"Row {line}: {name}",score:"{score} points",dropped:"{field} \u201C{value}\u201D",leftOut:"Left out, couldn't read: {list}",moreRows:{one:"\u2026and {count} more row, imported as ticked.",other:"\u2026and {count} more rows, imported as ticked."},error_no_brand:"No brand",error_none_left:"None left",error_bad_quantity:"The count isn't a whole number",addsStock:"Adds {cigars}, {purchases} ({sticks}).",addsJournal:"Adds {cigars} and {reviews}.",newStores:"New stores: {list}.",newPlaces:"New places: {list}.",doneStock:"{cigars} and {purchases} ({sticks})",doneJournal:"{cigars} and {reviews}",goToJournal:"Go to the journal",field_name:"Cigar name (brand and line together)",field_brand:"Brand",field_line:"Line",field_vitola_name:"Vitola name",field_shape:"Shape",field_size:"Size (length \xD7 ring)",field_length:"Length",field_ring:"Ring gauge",field_wrapper:"Wrapper",field_country:"Country",field_strength:"Strength",field_published_rating:"Published rating",field_quantity:"Sticks",field_price_each:"Price per stick",field_price_total:"Price, total",field_currency:"Currency",field_bought_on:"Bought on",field_into_humidor_on:"Into humidor on",field_store:"Store",field_humidor:"Humidor",field_shelf:"Shelf",field_box_code:"Box code",field_box_date:"Box date",field_aging_goal:"Rest goal",field_aging_goal_unit:"Rest goal unit",field_smoke_by:"Smoke by (date)",field_smoke_window:"Smoke within",field_smoke_window_unit:"Smoke within unit",field_notes:"Notes",field_smoked_at:"Smoked on",field_score:"Score",field_score_scale:"Score scale",field_duration:"Minutes",field_drink:"Drink",field_place:"Place",field_would_buy_again:"Would buy again",field_favorite:"Favorite",field_first_third:"First third",field_second_third:"Second third",field_final_third:"Final third"};var _o={sizeSmall:"Small 40\xD725 mm",sizeMedium:"Medium 60\xD735 mm",sizeLarge:"Large 90\xD750 mm",styleApp:"Home Assistant app",styleWeb:"Web address",tagsError:"Couldn't read Home Assistant's tags: {error}",printTitle:"Vitola labels",copyFailed:"Couldn't copy; select the link and copy it by hand.",qrTitle:"QR labels",qrText:"Stick a label on a humidor, a shelf or a box. Scanning it with a phone opens that place in Vitola; it never changes your stock. A label holds only a link (no password, no token), and opening it still needs your Home Assistant login.",codeOpens:"The code opens",appText:"The Home Assistant app on the phone, at home or away. Works on iPhone and Android wherever the app is set up (with several servers, the app asks which). A phone without the app can't open it.",address:"Address",webText:"Opens in any browser or camera app, but only where that address works: an address inside your home only at home. Use the external URL (or the app) for labels you scan away from home.",size:"Size",whatToLabel:"What to label",none:"None",all:"All",addHumidorFirst:"Add a humidor first.",count:{one:"{count} label",other:"{count} labels"},print:"Print",previewText:"Tap a label to see it large, save it as an image or copy its link. Print uses the browser's print dialog; cut along the dashed lines.",theHumidor:"The humidor",shelf:"Shelf: {shelf}",box:"Box: {name}",cigar:"Cigar: {name}",deletedWord:"deleted",deleted:"(deleted)",thisCodeOpens:"This code opens:",saveImage:"Save image",copied:"Copied",copyLink:"Copy link",nfcWrite:"The link can also be written onto an NFC tag with any NFC writer app.",nfcTitle:"NFC tags",noTagIntegration:"Home Assistant's Tags integration isn't loaded here, so NFC tags can't be linked. It comes with Home Assistant's default setup.",nfcText:"Write a tag with the Home Assistant app (Settings \u2192 Tags \u2192 Add tag \u2192 Write), then link it here. When it is scanned, Vitola fires \u201CTag scanned\u201D on its Activity event (for automations) and, if you leave it on, sends the phone that scanned it a notification that opens the page. A scan alone never opens a page: that's up to the phone, see the README.",loadingTags:"Loading tags\u2026",noTags:"No tags yet.",notLinked:"Not linked",notify:"Send the phone that scans it a notification that opens the page"};var bo={name:"Name *",namePlaceholder:"Veranda",atHome:"At home",sensors:"Sensors",sensorsText:"Read for the time of each smoke here.",sensorsIndoor:"Indoors only these are used.",sensorsOutdoor:"Outdoors these take precedence over the weather entity set in Vitola's settings.",location:"Location",locationText:`Optional. With "Weather away from home" turned on in Vitola's settings, outdoor smokes here get the weather from Open-Meteo for these coordinates. In a map app, press and hold the spot to copy them.`,latitude:"Latitude",longitude:"Longitude",notes:"Notes",usedBy:{one:"{count} reviews were smoked here",other:"{count} reviews were smoked here"},add:"Add place",needName:"Give it a name.",deleteConfirm:"Delete {name}?"};var yo={tapColumn:"Tap a column to see it",tapPoint:"Tap a point to see it",tapDot:"Tap a dot to see it",tapDotValue:"Tap a dot to see it; further up and left is better value",period12m:"Last 12 months",publishedTitle:"You and the published ratings",publishedSub:"A magazine's score against your average for the cigar in this period, the biggest difference first.",publishedUnder:"On average you score them {points} points under the ratings.",publishedOver:"On average you score them {points} points over the ratings.",publishedSame:"On average you score them the same as the ratings.",publishedRating:"Published",publishedYours:"Yours",periodYear:"This year",periodAll:"All time",groupBrand:"Brand",groupCountry:"Country",groupWrapper:"Wrapper",groupStrength:"Strength",groupShape:"Shape",rest0Short:"<1m",rest1Short:"1\u20133m",rest2Short:"3\u20136m",rest3Short:"6\u201312m",rest4Short:"1\u20132y",rest5Short:"2y+",rest0:"< 1 month",rest1:"1\u20133 months",rest2:"3\u20136 months",rest3:"6\u201312 months",rest4:"1\u20132 years",rest5:"2+ years",years:"{count} years",months:"{count} months",weeks:"{count} weeks",days:{one:"{count} day",other:"{count} days"},daysShort:"{count} d",smokes:{one:"{count} smoke",other:"{count} smokes"},readout:"{when}: {value}",nothingYet:"Nothing yet.",showFewer:"Show fewer",showAll:"Show all {count}",emptyTitle:"Nothing to count yet",emptyText:"Stats fill in as you add purchases and log smokes.",goToHumidors:"Go to humidors",currency:"Currency",collection:"Collection",collectionSub:"In your humidors now, at purchase price",tileSticks:"Sticks",tileCigars:"Cigars",tileValue:"Value",tileValueSticks:"Value, {sticks}",unpricedSticks:{one:"{count} stick without a price.",other:"{count} sticks without a price."},valueIn:"Value ({currency})",noSticks:"No sticks in your humidors.",noScores:"no scores",average:"average {score}",smoking:"Smoking",tileSmokes:"Smokes",tileAverageScore:"Average score",tileFromHumidors:"From your humidors",tileElsewhere:"Elsewhere",smokesPerMonth:"Smokes per month",smokesPerYear:"Smokes per year",scorePerMonth:"Average score per month",scorePerYear:"Average score per year",places:"Places",removedPlace:"Removed place",noPlace:"No place",indoorOutdoor:"Indoor or outdoor",pairings:"Pairings",noSmokes:"No smokes in this period.",taste:"Taste",flavorsTitle:"Flavors you noted most",flavorsSub:"In {smokes} with flavors",noFlavors:"No flavors noted in this period.",scoreBy:"Average score by",noScored:"No scored smokes in this period.",money:"Money",atPurchasePrice:"At purchase price",atPurchasePriceIn:"At purchase price, in {currency}",tileSpent:"Spent",tileSticksBought:"Sticks bought",tilePerStick:"Per stick",spendPerMonth:"Spend per month",spendPerYear:"Spend per year",noPriced:"No priced purchases in this period.",unpricedPurchases:{one:"{count} purchase without a price left out.",other:"{count} purchases without a price left out."},bestValue:"Best value",bestValueSub:"Average score against price per stick; the list is ranked by score for the money.",bestDot:"{cigar}: {score} at {price}",bestValueEmpty:"Score a smoke of a cigar you paid for to see it here.",noScoredSmokes:"no scored smokes",averageFrom:"average {score} from {smokes}",aging:"Aging",restedTitle:"How long your sticks have rested",median:"Half have rested {median} or more; the oldest {oldest}.",scoreByRest:"Score by rest when smoked",scoreByRestSub:"Smokes from your humidors, by how long the stick had rested",eachSmoke:"Each smoke: score against days rested",afterDays:"{cigar}: {score} after {days}",noScoredFromHumidors:"No scored smokes from your humidors in this period."};var wo={left:"About {span} left at your pace",none:"Not smoked from your humidors in the last 12 months, so no pace yet",smokeFirstTitle:"Smoke these first",smokeFirstEmpty:"Nothing is near the end of its window or rested far beyond your usual.",runningOutTitle:"Running out",runningOutEmpty:"Nothing you score high is running low.",sticksLeft:{one:"{count} left",other:"{count} left"},windowEnded:"Window ended {date}",smokeBy:"Smoke by {date}",restedBeyond:"Rested {rested}, you usually smoke it at {usual}",atPace:"about {span} at your pace",lowMark:"at its low-stock mark",youScore:"you score it {score}",more:{one:"{count} more",other:"{count} more"}};var $o={title:"Restore from a Vitola zip",restored:"Restored {when}.",restoredFrom:"Restored {when} from an export made {exported}.",restoredBy:"Restored {when} by Vitola {version}.",restoredFromBy:"Restored {when} from an export made {exported} by Vitola {version}.",notEmpty:"Restore only goes into an empty Vitola, so nothing here is overwritten. This one has {reasons}. On a new Home Assistant it is empty until you add something; to start over, delete those first.",pickText:"Bring back a zip made by Export: moving to a new Home Assistant, or starting over. You see what's in it before anything is saved, and then everything goes in at once, or nothing.",pickZip:"Pick the zip",migrated:"Made by an older Vitola (schema {schema}); it is brought up to date on the way in.",smokesClosed:{one:"{count} smoke still going when the zip was made will be saved as a review, closed the way Vitola closes one left running.",other:"{count} smokes still going when the zip was made will be saved as reviews, closed the way Vitola closes one left running."},photosDropped:{one:"{count} photo isn't in the zip (an export without photos?), so it is left out.",other:"{count} photos aren't in the zip (an export without photos?), so they are left out."},thumbnailsMade:{one:"{count} missing thumbnail will be made again.",other:"{count} missing thumbnails will be made again."},filesIgnored:{one:"{count} file in the zip belong to nothing and are skipped.",other:"{count} files in the zip belong to nothing and are skipped."},photosAttached:{one:"{count} receipt or box photo that an older Vitola left loose will be kept with its purchase.",other:"{count} receipt or box photos that an older Vitola left loose will be kept with their purchases."},linkCleared:"{link} is cleared.",settingsLinkGone:"{link}: the link is kept and shows as gone until you link the tag again.",exported:"Exported {when}.",exportedBy:"Exported {when} by Vitola {version}.",anExport:"An export.",anExportBy:"An export by Vitola {version}.",sticksInStock:{one:"{count} sticks in stock",other:"{count} sticks in stock"},yourSettings:"your settings",notFoundTitle:"Not found here, check them",notFoundText:"These sensors and entities are kept as they were, but this Home Assistant has none by that name. Pick the right ones afterwards.",peopleTitle:"People from the other Home Assistant",peopleText:"Reviews and records made by users who aren't on this Home Assistant show as by an unknown person. Tick the ones that were you to make them yours.",personWasMe:{one:"Person {n} with {count} record was me",other:"Person {n} with {count} records was me"},thePersonWasMe:{one:"The person with {count} record was me",other:"The person with {count} records was me"},noUndo:"Nothing is saved until you press Restore. There's no undo: to go back, start over with an empty Vitola.",restoring:"Restoring\u2026",restore:"Restore",sending:"Sending the zip\u2026 {pct}%",checking:"Checking every record and photo\u2026",refused:"This zip can't be restored. Nothing was saved.",pickAnother:"Pick another zip",done:"Restored. Everything from the zip is in Vitola now."};var ko={groupingLocation:"Where it is",groupingBrand:"By brand",groupingMenu:"Menu",helpLocation:"By humidor, shelf and compartment: a list for the humidor door.",helpBrand:"Every cigar by brand, wherever it sits: a collector's master list.",helpMenu:"Brand, cigar, size, strength and your score, to hand to a guest. No prices, counts or places.",titleLocation:"What's in the humidor",titleBrand:"Collection",titleMenu:"Cigar menu",colCigar:"Cigar",colSize:"Size",colWrapper:"Wrapper",colStrength:"Strength",colCount:"Count",colLocation:"Location",colDateIn:"In since",colRested:"Rested",colPrice:"Per stick",colScore:"My score",style:"Style",humidors:"Humidors",columns:"Columns",thumbnails:"Thumbnails",prices:"Prices (per stick, and the value in the totals)",heading:"Heading",title:"Title",dateLine:"Today's date under the title",print:"Print",shareFile:"Share file\u2026",saveFile:"Save as file",appIos:"The Home Assistant app can't print. Share or save the file and open it in Safari (or Files) to print it or save it as a PDF; or open Vitola in your phone's browser and print from there.",appAndroid:"The Home Assistant app can't print. Save the file and open it in Chrome to print it or save it as a PDF; or open Vitola in your phone's browser and print from there.",browserHint:"Your browser's print dialog can also save it as a PDF; pick A4 or Letter there.",madeHere:"Made on this device; Vitola sends it nowhere.",preview:"Print preview",noShelf:"No shelf",otherBrand:"Other",cigarKinds:{one:"{count} cigar",other:"{count} cigars"},noPrices:"No prices",unpriced:{one:"{count} stick without a price",other:"{count} sticks without a price"},empty:"Nothing in stock.",restedYears:{one:"{count} year",other:"{count} years"},restedMonths:{one:"{count} month",other:"{count} months"},restedWeeks:{one:"{count} week",other:"{count} weeks"},restedDays:{one:"{count} day",other:"{count} days"}};var xo={shapeSquare:"Square",shapeStory:"Tall (story)",styleLight:"Light",styleDark:"Dark",weatherPartlycloudy:"Partly cloudy",weatherClearNight:"Clear night",weatherLightningRainy:"Thunderstorm",weatherSnowyRainy:"Sleet",weatherWindy:"Windy",weatherWindyVariant:"Windy, cloudy",smokedBy:"Smoked by {name}",averageOf:"average of {count}",strength:"{strength} strength",pairing:"With {drink}",imageFailed:"Could not make the image",photoFailed:"The photo couldn't be loaded, so the card is laid out without it.",shareFailed:"Sharing didn't work here ({error}). Save the image instead.",reviewDeleted:"This review was deleted.",cigarDeleted:"This cigar was deleted.",previewAlt:"The image that will be shared",making:"Making the image\u2026",share:"Share\u2026",saveImage:"Save image",madeHere:"Made on this device; Vitola sends it nowhere.",holdToSave:"You can also press and hold the picture above to save it to Photos.",shape:"Shape",style:"Style",photo:"Photo",usePhoto:"Use this photo",noPhoto:"No photo",alsoShow:"Also show",alsoShowHelp:"Off unless you tick them: this picture leaves your home.",where:"Where",weather:"Weather",smoker:"Who smoked it",nothingToAdd:"Nothing else to add for this smoke.",never:"Never on the card: coordinates, humidor names, prices, stores, and notes other than the summary."};var So={heading:"Your year",shareHeading:"Share your year",statsLink:"Your year in cigars",statsLinkText:"Your {year}: smokes, favorites and new finds.",noneTitle:"Nothing to look back on yet",noneText:"Your year shows the smokes you logged in a calendar year. This year opens on 1 December; earlier years once they have a smoke of yours.",noSmokes:"You logged no smokes in {year}.",title:"Your {year}",shareButton:"Share as image",tileSmokes:{one:"smoke",other:"smokes"},tileHours:{one:"hour smoked",other:"hours smoked"},tileNewBrands:{one:"new brand",other:"new brands"},tileNewCountries:{one:"new country",other:"new countries"},untimed:{one:"{count} smoke had no time, so it isn't in the hours.",other:"{count} smokes had no time, so they aren't in the hours."},noTimes:"None of this year's smokes have a time, so there are no hours to add up.",highlights:"Highlights",topScored:"Top-scored cigar",mostSmoked:"Most smoked",longestRested:"Longest rested",favoritePlace:"Favorite place",busiestMonth:"Busiest month",newBrands:"New brands",newCountries:"New countries",cigarScore:"{cigar} \xB7 {score}",cigarTimes:{one:"{cigar} \xB7 once",other:"{cigar} \xB7 {count} times"},cigarRested:"{cigar} \xB7 {rest}",placeSmokes:{one:"{place} \xB7 {count} smoke",other:"{place} \xB7 {count} smokes"},monthSmokes:{one:"{month} \xB7 {count} smoke",other:"{month} \xB7 {count} smokes"},perMonth:"Smokes per month",monthReadout:"{month}: {smokes}",smokes:{one:"{count} smoke",other:"{count} smokes"},topFlavors:"Top flavors",flavorsSub:"How many smokes had each flavor, in any third.",withOthers:"With others",togetherText:"{smokes} with others, at {gatherings}.",gatherings:{one:"{count} gathering",other:"{count} gatherings"},togetherSmokes:{one:"{count} smoke with others",other:"{count} smokes with others"},smokedWith:"Smoked with",someone:"Someone",guest:"Guest",cardKicker:"My year in cigars",cardKickerName:"{name}'s year in cigars",previewAlt:"Your {year} as a picture",alsoShowHelp:"Off each time you open this. Only what you tick goes on the picture.",tickPlace:"Favorite place",tickPeople:"Who you smoked with",tickName:"Your name",never:"Never on the picture: prices, stores, humidors, where places are, or notes."};var To={addPurchase:"Add purchase",editPurchase:"Edit purchase",editHumidor:"Edit humidor",addHumidor:"Add humidor",editCigar:"Edit cigar",climate:"Climate",addToWishlist:"Add to wishlist",settings:"Settings",import:"Import from My Humidor",importCsv:"Import from a CSV file",editPlace:"Edit place",addPlace:"Add place",review:"Review",editReview:"Edit review",logSmoke:"Log a smoke",pick:"What should I smoke?",smoke:"Smoke",print:"Print list",share:"Share as image",humidor:"Humidor",box:"Box",labels:"Labels and tags",count:"Stock count",countHistory:"Past counts",gathering:"Smoking with others",editGathering:"Edit gathering",addCigar:"Add a cigar",supplies:"Supplies",addSupply:"Add supply",editSupply:"Edit supply",reviewDeleted:"This review was deleted.",photoTooLarge:"The photo is too large"};var Co={emptyTitle:"No supplies yet",emptyText:"Keep count of humidity packs, beads, butane and the rest. Give one a low-stock level and Vitola tells you when it runs low; changing a humidor's packs can take them from here.",add:"Add supply",lowCount:{one:"{count} running low",other:"{count} running low"},noneLow:"Nothing is running low",low:"low",less:"One less {name}",more:"One more {name}",help:"Tap a supply to change it. When a humidor's packs are changed, its form offers to take them from here.",rh:"{rh} % RH",unitPack:{one:"{count} pack",other:"{count} packs"},unitJar:{one:"{count} jar",other:"{count} jars"},unitCan:{one:"{count} can",other:"{count} cans"},unitBox:{one:"{count} box",other:"{count} boxes"},unitSheet:{one:"{count} sheet",other:"{count} sheets"},unitPiece:{one:"{count} piece",other:"{count} pieces"},kind:"Kind",rhLabel:"RH %",size:"Size",sizePlaceholder:"60 g",name:"Name *",namePlaceholder:"Distilled water",packName:"Boveda {rh} %",nameMissing:"Give it a name.",notANumber:"Counts are whole numbers.",count:"How many",unit:"Unit",threshold:"Low-stock warning at",optional:"Optional",thresholdHelp:"Vitola tells you when this many or fewer are left. Leave it empty to never be told.",note:"Note",confirmDelete:"Delete {name}?",gone:"This supply was deleted."};var Io={humidors:"Humidors",journal:"Journal",wishlist:"Wishlist",stats:"Stats",settings:"Settings"};var Po={settingsTitle:"Place from my location",settingsCheck:"Suggest where I smoke from my location",settingsText:"When you start or log a smoke, Vitola reads where your person was at that time from Home Assistant's history and suggests the saved place you were at (within 300 m), or a home place when you were home. It needs a person linked to your user with a phone that reports its location. Nothing leaves your Home Assistant, and only the place you keep is saved.",fromLocation:"From your location",useMyLocation:"Use my location",noLocation:"Home Assistant has no location for you right now."};var Eo={tapSpoke:"Tap a flavor group to see it",yourPalate:"Your palate",noneYours:"None of your reviews in this period has flavors yet.",fromSmokes:{one:"From {count} smoke of yours with flavors.",other:"From {count} smokes of yours with flavors."},weighting:"Flavors count by their intensity in each third; 1.5\xD7 in smokes you scored above your average, half in those below.",topFlavors:"Your top flavors",smokes:{one:"{count} smoke",other:"{count} smokes"},showAll:"Show all {count}",showFewer:"Show fewer",ownTagsNote:"Tags you added yourself count in the top flavors, not on the radar.",cigarProfile:"Flavor profile",everyone:"Everyone",mine:"Mine",noneMine:"None of your reviews of this cigar has flavors yet.",cigarFromSmokes:{one:"From {count} smoke with flavors.",other:"From {count} smokes with flavors."},cigarWeighting:"Flavors count by their intensity in each third.",compareWith:"Compare with\u2026",stopComparing:"Stop comparing"};var Ho={title:"More like this",howAlike:"Alike by flavor profile (60 %) and by wrapper, strength, country, shape and size (40 %); by those alone for cigars without reviewed flavors.",nothingAlike:"Nothing in stock is much like this one.",askPicker:"More in What should I smoke?",question:"Something like\u2026",anyCigar:"Any cigar",questionHint:"Most alike first. Never the cigar itself."};var Lo={open:"Compare by rest",sub:{one:"{count} smoke, shortest rest first",other:"{count} smokes, shortest rest first"},whose:"Whose smokes",mine:"Yours",everyone:"Everyone",tooFew:"Nothing to compare yet: this needs two smokes of this cigar.",tooFewMine:"Comparing needs two of your smokes of this cigar. Pick Everyone to see the household's.",restUnknown:"Rest unknown",restUnknownWhy:"not from a purchase",sameDay:"smoked the day it came in",chartTitle:"Score against rest",chartHint:"Tap a dot to see it",chartNeeds:"The chart shows once three smokes have a score and a known rest.",dot:"{rest} \xB7 {score} \xB7 {date}",score:"Score",noScore:"No score",smokedBy:"Smoked by",openReview:"Open this review"};var Mo={hint:"Add a length and ring gauge to see it drawn to scale.",compare:"Compare sizes",compareWith:"Compare with",pickCigar:"Pick a cigar",aria:"Cigar drawn to scale, {length} long, ring gauge {ring}",ariaShape:"{shape} drawn to scale, {length} long, ring gauge {ring}",inches:{one:"{count} inch",other:"{count} inches"},millimetres:{one:"{count} millimetre",other:"{count} millimetres"},silhouette:"Silhouette"};var Ro={title:"Smoking calendar",legend:"smokes a day; tap a day to see them",dayTitle:"{date}: {smokes}"};var Ao={note:"You can look around and log your own smokes. An admin has made you read-only for the rest.",form:"An admin has made you read-only, so this can't be changed here. You can still log your own smokes.",settingsTitle:"Who can edit",settingsText:"Everyone can edit by default. A read-only user sees everything and logs their own smokes (the stick they smoke still leaves stock), but can't change humidors, cigars, purchases, the wishlist or settings.",readOnly:"Read-only",admin:"Admin \xB7 can always edit",readOnlyAria:"{name} is read-only"};var No={common:zn,enum:jn,flavor:Un,humidors:qn,humidorForm:Gn,climate:Vn,calibration:Kn,door:Yn,box:Jn,card:Qn,cigar:Zn,cigarForm:Xn,purchase:eo,bandScan:to,photos:io,aging:so,wishlist:ro,links:no,review:oo,reviewForm:ao,journal:lo,smoke:co,gathering:ho,blind:uo,pick:po,count:mo,settings:go,importer:fo,csvImport:vo,labels:_o,place:bo,stats:yo,pace:wo,restore:$o,print:ko,share:xo,year:So,panel:To,nav:Io,where:Po,palate:Eo,like:Ho,compare:Lo,scale:Mo,smokeCalendar:Ro,supplies:Co,access:Ao};var Oo=["sv","es","de","fr","nl","it","en-GB"];var ld=globalThis,Se=ld.__vitolaI18n??={language:"en",texts:{}},Fo=(o,r)=>{for(let[e,t]of Object.entries(r))o[e]={...o[e],...t}};function wi(o,r){let e=Se.texts[o]??={areas:{},exceptions:{},strings:{}};Fo(e.areas,r.areas),Fo(e.strings,r.strings),Object.assign(e.exceptions,r.exceptions)}var Do=new Map,cd=o=>{let r=Do.get(o);return r||Do.set(o,r=new Intl.PluralRules(o)),r},Bo=o=>Oo.find(r=>r.toLowerCase()===o);function dd(o){let r=(o||"en").toLowerCase().replace("_","-");return Bo(r)??Bo(r.split("-")[0])??"en"}var Ps;function zo(o){Ps=o}function $i(o){return o?hd(o.locale?.language||o.language):void 0}function hd(o){let r=dd(o);if(Ps)return Ps.use(r);Se.language=r}var Re=()=>Se.language;function Wo(o,r){let e=r.indexOf(".");if(!(e<0))return Se.texts[o]?.areas[r.slice(0,e)]?.[r.slice(e+1)]}function ud(o,r){return r?o.replace(/\{(\w+)\}/g,(e,t)=>{let s=r[t];return s==null?e:String(s)}):o}function ei(o,r){let e=Re(),t=Wo(e,o),s=e;if(t===void 0&&e!=="en"&&(t=Wo("en",o),s="en"),t!==void 0){if(typeof t!="string"){let n=Number(r?.count??0),a=cd(s).select(n);t=t[a]??t.other}return ud(t,r)}}function i(o,r){return ei(o,r)??o}function Es(o,r){return ei(o,r)}var Et=o=>o?o.replace(/_/g," ").replace(/^\w/,r=>r.toUpperCase()):"";function P(o,r){return r==null||r===""?"":ei(`enum.${o}.${r}`)??Et(String(r))}var se=o=>ei(`flavor.${o}`)??o,ti=o=>ei(`flavor.group_${o}`)??Et(o.split("_").join(" / "));var pd=4e3,md=15e3,gd=6e5,ki=class{constructor(r,e=pd,t=md,s=fd){this.loaded=new Set;this.busy=new Set;this.attempts=new Map;this.waits=new Map;this.wanted="en";this.fetch=r,this.patience=e,this.retry=t,this.changed=s}use(r){if(this.wanted=r,r==="en"||this.loaded.has(r)){this.apply(r);return}let e=this.waits.get(r);if(e)return e;if(this.attempts.has(r)){this.apply(r),this.busy.has(r)||this.start(r);return}let t,s=Promise.race([this.start(r),new Promise(n=>t=setTimeout(n,this.patience))]).then(()=>{clearTimeout(t),this.waits.delete(r),this.wanted===r&&this.apply(r)});return this.waits.set(r,s),s}async start(r){let e=(this.attempts.get(r)??0)+1;this.attempts.set(r,e),this.busy.add(r);try{wi(r,await this.fetch(r,e))}catch(t){console.warn(`Vitola: couldn't load the "${r}" texts, showing English`,t),setTimeout(()=>{this.wanted===r?this.start(r):this.busy.delete(r)},Math.min(this.retry*2**(e-1),gd));return}this.busy.delete(r),this.loaded.add(r),!this.waits.has(r)&&this.wanted===r&&(this.apply(r),this.changed())}apply(r){Se.language=Se.texts[r]?r:"en"}};function fd(){let o=r=>{for(let e of r.querySelectorAll("*"))e.localName.startsWith("vitola-")&&e.requestUpdate?.(),e.shadowRoot&&o(e.shadowRoot)};o(document)}var jo=o=>async(r,e)=>{let t=`${o}-${r}`,s=e>1?`&try=${e}`:"";return(await import(new URL(`./languages/${t}.js?v=${v[t]}${s}`,import.meta.url).href)).default};var{exceptions:vd,..._d}=Is;wi("en",{areas:No,exceptions:vd,strings:_d});zo(new ki(jo("panel")));function x(o,r){customElements.get(o)||customElements.define(o,r)}var xi=globalThis,Si=xi.ShadowRoot&&(xi.ShadyCSS===void 0||xi.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Hs=Symbol(),Uo=new WeakMap,ii=class{constructor(r,e,t){if(this._$cssResult$=!0,t!==Hs)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=r,this.t=e}get styleSheet(){let r=this.o,e=this.t;if(Si&&r===void 0){let t=e!==void 0&&e.length===1;t&&(r=Uo.get(e)),r===void 0&&((this.o=r=new CSSStyleSheet).replaceSync(this.cssText),t&&Uo.set(e,r))}return r}toString(){return this.cssText}},qo=o=>new ii(typeof o=="string"?o:o+"",void 0,Hs),$=(o,...r)=>{let e=o.length===1?o[0]:r.reduce((t,s,n)=>t+(a=>{if(a._$cssResult$===!0)return a.cssText;if(typeof a=="number")return a;throw Error("Value passed to 'css' function must be a 'css' function result: "+a+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+o[n+1],o[0]);return new ii(e,o,Hs)},Go=(o,r)=>{if(Si)o.adoptedStyleSheets=r.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of r){let t=document.createElement("style"),s=xi.litNonce;s!==void 0&&t.setAttribute("nonce",s),t.textContent=e.cssText,o.appendChild(t)}},Ls=Si?o=>o:o=>o instanceof CSSStyleSheet?(r=>{let e="";for(let t of r.cssRules)e+=t.cssText;return qo(e)})(o):o;var{is:bd,defineProperty:yd,getOwnPropertyDescriptor:wd,getOwnPropertyNames:$d,getOwnPropertySymbols:kd,getPrototypeOf:xd}=Object,Ti=globalThis,Vo=Ti.trustedTypes,Sd=Vo?Vo.emptyScript:"",Td=Ti.reactiveElementPolyfillSupport,si=(o,r)=>o,Ms={toAttribute(o,r){switch(r){case Boolean:o=o?Sd:null;break;case Object:case Array:o=o==null?o:JSON.stringify(o)}return o},fromAttribute(o,r){let e=o;switch(r){case Boolean:e=o!==null;break;case Number:e=o===null?null:Number(o);break;case Object:case Array:try{e=JSON.parse(o)}catch{e=null}}return e}},Yo=(o,r)=>!bd(o,r),Ko={attribute:!0,type:String,converter:Ms,reflect:!1,useDefault:!1,hasChanged:Yo};Symbol.metadata??=Symbol("metadata"),Ti.litPropertyMetadata??=new WeakMap;var Ue=class extends HTMLElement{static addInitializer(r){this._$Ei(),(this.l??=[]).push(r)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(r,e=Ko){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(r)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(r,e),!e.noAccessor){let t=Symbol(),s=this.getPropertyDescriptor(r,t,e);s!==void 0&&yd(this.prototype,r,s)}}static getPropertyDescriptor(r,e,t){let{get:s,set:n}=wd(this.prototype,r)??{get(){return this[e]},set(a){this[e]=a}};return{get:s,set(a){let d=s?.call(this);n?.call(this,a),this.requestUpdate(r,d,t)},configurable:!0,enumerable:!0}}static getPropertyOptions(r){return this.elementProperties.get(r)??Ko}static _$Ei(){if(this.hasOwnProperty(si("elementProperties")))return;let r=xd(this);r.finalize(),r.l!==void 0&&(this.l=[...r.l]),this.elementProperties=new Map(r.elementProperties)}static finalize(){if(this.hasOwnProperty(si("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(si("properties"))){let e=this.properties,t=[...$d(e),...kd(e)];for(let s of t)this.createProperty(s,e[s])}let r=this[Symbol.metadata];if(r!==null){let e=litPropertyMetadata.get(r);if(e!==void 0)for(let[t,s]of e)this.elementProperties.set(t,s)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let s=this._$Eu(e,t);s!==void 0&&this._$Eh.set(s,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(r){let e=[];if(Array.isArray(r)){let t=new Set(r.flat(1/0).reverse());for(let s of t)e.unshift(Ls(s))}else r!==void 0&&e.push(Ls(r));return e}static _$Eu(r,e){let t=e.attribute;return t===!1?void 0:typeof t=="string"?t:typeof r=="string"?r.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(r=>this.enableUpdating=r),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(r=>r(this))}addController(r){(this._$EO??=new Set).add(r),this.renderRoot!==void 0&&this.isConnected&&r.hostConnected?.()}removeController(r){this._$EO?.delete(r)}_$E_(){let r=new Map,e=this.constructor.elementProperties;for(let t of e.keys())this.hasOwnProperty(t)&&(r.set(t,this[t]),delete this[t]);r.size>0&&(this._$Ep=r)}createRenderRoot(){let r=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Go(r,this.constructor.elementStyles),r}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(r=>r.hostConnected?.())}enableUpdating(r){}disconnectedCallback(){this._$EO?.forEach(r=>r.hostDisconnected?.())}attributeChangedCallback(r,e,t){this._$AK(r,t)}_$ET(r,e){let t=this.constructor.elementProperties.get(r),s=this.constructor._$Eu(r,t);if(s!==void 0&&t.reflect===!0){let n=(t.converter?.toAttribute!==void 0?t.converter:Ms).toAttribute(e,t.type);this._$Em=r,n==null?this.removeAttribute(s):this.setAttribute(s,n),this._$Em=null}}_$AK(r,e){let t=this.constructor,s=t._$Eh.get(r);if(s!==void 0&&this._$Em!==s){let n=t.getPropertyOptions(s),a=typeof n.converter=="function"?{fromAttribute:n.converter}:n.converter?.fromAttribute!==void 0?n.converter:Ms;this._$Em=s;let d=a.fromAttribute(e,n.type);this[s]=d??this._$Ej?.get(s)??d,this._$Em=null}}requestUpdate(r,e,t,s=!1,n){if(r!==void 0){let a=this.constructor;if(s===!1&&(n=this[r]),t??=a.getPropertyOptions(r),!((t.hasChanged??Yo)(n,e)||t.useDefault&&t.reflect&&n===this._$Ej?.get(r)&&!this.hasAttribute(a._$Eu(r,t))))return;this.C(r,e,t)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(r,e,{useDefault:t,reflect:s,wrapped:n},a){t&&!(this._$Ej??=new Map).has(r)&&(this._$Ej.set(r,a??e??this[r]),n!==!0||a!==void 0)||(this._$AL.has(r)||(this.hasUpdated||t||(e=void 0),this._$AL.set(r,e)),s===!0&&this._$Em!==r&&(this._$Eq??=new Set).add(r))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let r=this.scheduleUpdate();return r!=null&&await r,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[s,n]of this._$Ep)this[s]=n;this._$Ep=void 0}let t=this.constructor.elementProperties;if(t.size>0)for(let[s,n]of t){let{wrapped:a}=n,d=this[s];a!==!0||this._$AL.has(s)||d===void 0||this.C(s,void 0,n,d)}}let r=!1,e=this._$AL;try{r=this.shouldUpdate(e),r?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(t){throw r=!1,this._$EM(),t}r&&this._$AE(e)}willUpdate(r){}_$AE(r){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(r)),this.updated(r)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(r){return!0}update(r){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(r){}firstUpdated(r){}};Ue.elementStyles=[],Ue.shadowRootOptions={mode:"open"},Ue[si("elementProperties")]=new Map,Ue[si("finalized")]=new Map,Td?.({ReactiveElement:Ue}),(Ti.reactiveElementVersions??=[]).push("2.1.2");var As=globalThis,Jo=o=>o,Ci=As.trustedTypes,Qo=Ci?Ci.createPolicy("lit-html",{createHTML:o=>o}):void 0,Ns="$lit$",qe=`lit$${Math.random().toFixed(9).slice(2)}$`,Os="?"+qe,Cd=`<${Os}>`,wt=document,ni=()=>wt.createComment(""),oi=o=>o===null||typeof o!="object"&&typeof o!="function",Fs=Array.isArray,sa=o=>Fs(o)||typeof o?.[Symbol.iterator]=="function",Rs=`[ 	
\f\r]`,ri=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Zo=/-->/g,Xo=/>/g,bt=RegExp(`>|${Rs}(?:([^\\s"'>=/]+)(${Rs}*=${Rs}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),ea=/'/g,ta=/"/g,ra=/^(?:script|style|textarea|title)$/i,Ds=o=>(r,...e)=>({_$litType$:o,strings:r,values:e}),l=Ds(1),q=Ds(2),bf=Ds(3),Ge=Symbol.for("lit-noChange"),u=Symbol.for("lit-nothing"),ia=new WeakMap,yt=wt.createTreeWalker(wt,129);function na(o,r){if(!Fs(o)||!o.hasOwnProperty("raw"))throw Error("invalid template strings array");return Qo!==void 0?Qo.createHTML(r):r}var oa=(o,r)=>{let e=o.length-1,t=[],s,n=r===2?"<svg>":r===3?"<math>":"",a=ri;for(let d=0;d<e;d++){let c=o[d],h,p,m=-1,g=0;for(;g<c.length&&(a.lastIndex=g,p=a.exec(c),p!==null);)g=a.lastIndex,a===ri?p[1]==="!--"?a=Zo:p[1]!==void 0?a=Xo:p[2]!==void 0?(ra.test(p[2])&&(s=RegExp("</"+p[2],"g")),a=bt):p[3]!==void 0&&(a=bt):a===bt?p[0]===">"?(a=s??ri,m=-1):p[1]===void 0?m=-2:(m=a.lastIndex-p[2].length,h=p[1],a=p[3]===void 0?bt:p[3]==='"'?ta:ea):a===ta||a===ea?a=bt:a===Zo||a===Xo?a=ri:(a=bt,s=void 0);let f=a===bt&&o[d+1].startsWith("/>")?" ":"";n+=a===ri?c+Cd:m>=0?(t.push(h),c.slice(0,m)+Ns+c.slice(m)+qe+f):c+qe+(m===-2?d:f)}return[na(o,n+(o[e]||"<?>")+(r===2?"</svg>":r===3?"</math>":"")),t]},ai=class o{constructor({strings:r,_$litType$:e},t){let s;this.parts=[];let n=0,a=0,d=r.length-1,c=this.parts,[h,p]=oa(r,e);if(this.el=o.createElement(h,t),yt.currentNode=this.el.content,e===2||e===3){let m=this.el.content.firstChild;m.replaceWith(...m.childNodes)}for(;(s=yt.nextNode())!==null&&c.length<d;){if(s.nodeType===1){if(s.hasAttributes())for(let m of s.getAttributeNames())if(m.endsWith(Ns)){let g=p[a++],f=s.getAttribute(m).split(qe),y=/([.?@])?(.*)/.exec(g);c.push({type:1,index:n,name:y[2],strings:f,ctor:y[1]==="."?Pi:y[1]==="?"?Ei:y[1]==="@"?Hi:kt}),s.removeAttribute(m)}else m.startsWith(qe)&&(c.push({type:6,index:n}),s.removeAttribute(m));if(ra.test(s.tagName)){let m=s.textContent.split(qe),g=m.length-1;if(g>0){s.textContent=Ci?Ci.emptyScript:"";for(let f=0;f<g;f++)s.append(m[f],ni()),yt.nextNode(),c.push({type:2,index:++n});s.append(m[g],ni())}}}else if(s.nodeType===8)if(s.data===Os)c.push({type:2,index:n});else{let m=-1;for(;(m=s.data.indexOf(qe,m+1))!==-1;)c.push({type:7,index:n}),m+=qe.length-1}n++}}static createElement(r,e){let t=wt.createElement("template");return t.innerHTML=r,t}};function $t(o,r,e=o,t){if(r===Ge)return r;let s=t!==void 0?e._$Co?.[t]:e._$Cl,n=oi(r)?void 0:r._$litDirective$;return s?.constructor!==n&&(s?._$AO?.(!1),n===void 0?s=void 0:(s=new n(o),s._$AT(o,e,t)),t!==void 0?(e._$Co??=[])[t]=s:e._$Cl=s),s!==void 0&&(r=$t(o,s._$AS(o,r.values),s,t)),r}var Ii=class{constructor(r,e){this._$AV=[],this._$AN=void 0,this._$AD=r,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(r){let{el:{content:e},parts:t}=this._$AD,s=(r?.creationScope??wt).importNode(e,!0);yt.currentNode=s;let n=yt.nextNode(),a=0,d=0,c=t[0];for(;c!==void 0;){if(a===c.index){let h;c.type===2?h=new Ht(n,n.nextSibling,this,r):c.type===1?h=new c.ctor(n,c.name,c.strings,this,r):c.type===6&&(h=new Li(n,this,r)),this._$AV.push(h),c=t[++d]}a!==c?.index&&(n=yt.nextNode(),a++)}return yt.currentNode=wt,s}p(r){let e=0;for(let t of this._$AV)t!==void 0&&(t.strings!==void 0?(t._$AI(r,t,e),e+=t.strings.length-2):t._$AI(r[e])),e++}},Ht=class o{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(r,e,t,s){this.type=2,this._$AH=u,this._$AN=void 0,this._$AA=r,this._$AB=e,this._$AM=t,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let r=this._$AA.parentNode,e=this._$AM;return e!==void 0&&r?.nodeType===11&&(r=e.parentNode),r}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(r,e=this){r=$t(this,r,e),oi(r)?r===u||r==null||r===""?(this._$AH!==u&&this._$AR(),this._$AH=u):r!==this._$AH&&r!==Ge&&this._(r):r._$litType$!==void 0?this.$(r):r.nodeType!==void 0?this.T(r):sa(r)?this.k(r):this._(r)}O(r){return this._$AA.parentNode.insertBefore(r,this._$AB)}T(r){this._$AH!==r&&(this._$AR(),this._$AH=this.O(r))}_(r){this._$AH!==u&&oi(this._$AH)?this._$AA.nextSibling.data=r:this.T(wt.createTextNode(r)),this._$AH=r}$(r){let{values:e,_$litType$:t}=r,s=typeof t=="number"?this._$AC(r):(t.el===void 0&&(t.el=ai.createElement(na(t.h,t.h[0]),this.options)),t);if(this._$AH?._$AD===s)this._$AH.p(e);else{let n=new Ii(s,this),a=n.u(this.options);n.p(e),this.T(a),this._$AH=n}}_$AC(r){let e=ia.get(r.strings);return e===void 0&&ia.set(r.strings,e=new ai(r)),e}k(r){Fs(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,t,s=0;for(let n of r)s===e.length?e.push(t=new o(this.O(ni()),this.O(ni()),this,this.options)):t=e[s],t._$AI(n),s++;s<e.length&&(this._$AR(t&&t._$AB.nextSibling,s),e.length=s)}_$AR(r=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);r!==this._$AB;){let t=Jo(r).nextSibling;Jo(r).remove(),r=t}}setConnected(r){this._$AM===void 0&&(this._$Cv=r,this._$AP?.(r))}},kt=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(r,e,t,s,n){this.type=1,this._$AH=u,this._$AN=void 0,this.element=r,this.name=e,this._$AM=s,this.options=n,t.length>2||t[0]!==""||t[1]!==""?(this._$AH=Array(t.length-1).fill(new String),this.strings=t):this._$AH=u}_$AI(r,e=this,t,s){let n=this.strings,a=!1;if(n===void 0)r=$t(this,r,e,0),a=!oi(r)||r!==this._$AH&&r!==Ge,a&&(this._$AH=r);else{let d=r,c,h;for(r=n[0],c=0;c<n.length-1;c++)h=$t(this,d[t+c],e,c),h===Ge&&(h=this._$AH[c]),a||=!oi(h)||h!==this._$AH[c],h===u?r=u:r!==u&&(r+=(h??"")+n[c+1]),this._$AH[c]=h}a&&!s&&this.j(r)}j(r){r===u?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,r??"")}},Pi=class extends kt{constructor(){super(...arguments),this.type=3}j(r){this.element[this.name]=r===u?void 0:r}},Ei=class extends kt{constructor(){super(...arguments),this.type=4}j(r){this.element.toggleAttribute(this.name,!!r&&r!==u)}},Hi=class extends kt{constructor(r,e,t,s,n){super(r,e,t,s,n),this.type=5}_$AI(r,e=this){if((r=$t(this,r,e,0)??u)===Ge)return;let t=this._$AH,s=r===u&&t!==u||r.capture!==t.capture||r.once!==t.once||r.passive!==t.passive,n=r!==u&&(t===u||s);s&&this.element.removeEventListener(this.name,this,t),n&&this.element.addEventListener(this.name,this,r),this._$AH=r}handleEvent(r){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,r):this._$AH.handleEvent(r)}},Li=class{constructor(r,e,t){this.element=r,this.type=6,this._$AN=void 0,this._$AM=e,this.options=t}get _$AU(){return this._$AM._$AU}_$AI(r){$t(this,r)}},aa={M:Ns,P:qe,A:Os,C:1,L:oa,R:Ii,D:sa,V:$t,I:Ht,H:kt,N:Ei,U:Hi,B:Pi,F:Li},Id=As.litHtmlPolyfillSupport;Id?.(ai,Ht),(As.litHtmlVersions??=[]).push("3.3.3");var la=(o,r,e)=>{let t=e?.renderBefore??r,s=t._$litPart$;if(s===void 0){let n=e?.renderBefore??null;t._$litPart$=s=new Ht(r.insertBefore(ni(),n),n,void 0,e??{})}return s._$AI(o),s};var Bs=globalThis,k=class extends Ue{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let r=super.createRenderRoot();return this.renderOptions.renderBefore??=r.firstChild,r}update(r){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(r),this._$Do=la(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return Ge}};k._$litElement$=!0,k.finalized=!0,Bs.litElementHydrateSupport?.({LitElement:k});var Pd=Bs.litElementPolyfillSupport;Pd?.({LitElement:k});(Bs.litElementVersions??=[]).push("4.2.2");var ca={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Mi=o=>(...r)=>({_$litDirective$:o,values:r}),Lt=class{constructor(r){}get _$AU(){return this._$AM._$AU}_$AT(r,e,t){this._$Ct=r,this._$AM=e,this._$Ci=t}_$AS(r,e){return this.update(r,e)}update(r,e){return this.render(...e)}};var{I:Df}=aa;var Ed={},da=(o,r=Ed)=>o._$AH=r;var xt=Mi(class extends Lt{constructor(){super(...arguments),this.key=u}render(o,r){return this.key=o,r}update(o,[r,e]){return r!==this.key&&(da(o),this.key=r),e}});function Ws(o,r){let e=r.indexOf(".");return e<0?Se.texts[o]?.exceptions[r]:Se.texts[o]?.strings[r.slice(0,e)]?.[r.slice(e+1)]}var Ri=o=>!!o&&typeof o=="object"&&typeof o.key=="string";function zs(o){if(o==null)return"";if(Ri(o))return Ai(o);if(typeof o=="object"&&Array.isArray(o.items)){let r=o;return r.items.map(zs).join(r.sep??"; ")}return String(o)}function Ai(o){let r=Ws(Re(),o.key)??Ws("en",o.key);if(r===void 0)return o.key;o.key.includes(".")||(r=r.replace(/\.$/,""));let e=o.params??{};return r.replace(/\{(\w+)\}/g,(t,s)=>s in e?zs(e[s]):t)}function w(o){if(o&&typeof o=="object"){let r=o;if(r.translation_domain==="vitola"&&r.translation_key&&Ws("en",r.translation_key)!==void 0)return Ai({key:r.translation_key,params:r.translation_placeholders});if("message"in r)return String(r.message)}return String(o)}var le=o=>zs(o);function js(o){let r=Ri(o)?o.params?.parts:void 0;if(!Ri(o)||!Array.isArray(r?.items))return le(o);let e=r.items.filter(t=>!(Ri(t)&&t.key.startsWith("picker.scored")));return Ai({...o,params:{...o.params,parts:{...r,items:e}}})}var b=o=>o?[o.brand,o.line,o.vitola_name].filter(Boolean).join(" "):i("common.unknownCigar"),Oi=(o,r)=>(r?.published_rating??-1)-(o?.published_rating??-1),Mt=o=>o.config.unit_system.length==="mi";function Ve(o,r){return r==null?"":Mt(o)?`${Y(r/25.4,2)}\u2033`:`${Y(r,0)} mm`}function me(o,r){return[Ve(o,r.length_mm),r.ring_gauge?i("common.ring",{gauge:r.ring_gauge}):""].filter(Boolean).join(" \xD7 ")}var Y=(o,r)=>{let e=10**r;return Math.round(o*e)/e};function li(o){return o.into_humidor_on||o.received_on||o.ordered_on||o.created_at.slice(0,10)}function ha(o){let r=new Date(li(o)+"T00:00:00"),e=Math.max(0,Math.floor((Date.now()-r.getTime())/864e5));return e>=365*2?i("common.restingYears",{count:Math.floor(e/365)}):e>=60?i("common.restingMonths",{count:Math.floor(e/30.44)}):e>=14?i("common.restingWeeks",{count:Math.floor(e/7)}):e===0?i("common.restingToday"):i("common.restingDays",{count:e})}function re(o,r,e){if(r==null)return"";try{return new Intl.NumberFormat(o.locale?.language||o.language,{style:"currency",currency:e||o.config.currency||"USD"}).format(r)}catch{return`${r} ${e??""}`.trim()}}function z(o,r){return r?new Date(r+"T00:00:00").toLocaleDateString(o.locale?.language||o.language,{year:"numeric",month:"short",day:"numeric"}):""}var Rt=()=>{let o=new Date,r=e=>String(e).padStart(2,"0");return`${o.getFullYear()}-${r(o.getMonth()+1)}-${r(o.getDate())}`},ua=o=>{try{return new URL(o).hostname.replace(/^www\./,"").toLowerCase()||null}catch{return null}};function J(o,r){if(r==null)return"";let e=Number(o.score_scale),t=Y(r*e/100,e===100?0:1);return e===5?`${t} \u2605`:String(t)}var it=(o,r)=>r==null?null:Y(r*Number(o.score_scale)/100,1),pa=(o,r)=>r==null?null:r*100/Number(o.score_scale),Ni=o=>String(o).padStart(2,"0");function Ae(o){let r=o?new Date(o):new Date;return`${r.getFullYear()}-${Ni(r.getMonth()+1)}-${Ni(r.getDate())}T${Ni(r.getHours())}:${Ni(r.getMinutes())}`}var Ne=o=>new Date(o).toISOString();function ce(o,r){return r?new Date(r).toLocaleString(o.locale?.language||o.language,{year:"numeric",month:"short",day:"numeric",hour:"numeric",minute:"2-digit"}):""}var Us={temperature:"common.conditionTemperature",humidity:"common.conditionHumidity",dew_point:"common.conditionDewPoint",wind_speed:"common.conditionWindSpeed",wind_gust:"common.conditionWindGust",condition:"common.conditionCondition",pm25:"common.conditionPm25",voc:"common.conditionVoc",co2:"common.conditionCo2",humidor_humidity_7d:"common.conditionHumidorHumidity7d"},At=Object.keys(Us),Nt=o=>Us[o]?i(Us[o]):Et(o);function Te(o,r){if(r.value==null||r.value==="")return"";if(o==="condition")return P("weather",String(r.value));let e=r.unit?r.unit==="%"||r.unit.startsWith("\xB0")?r.unit:` ${r.unit}`:"",t=`${r.value}${e}`;return r.min!=null&&r.max!=null&&r.min!==r.max&&(t+=` (${r.min}\u2013${r.max})`),t}var Fi=()=>l`<p class="muted read-only-note">${i("access.note")}</p>`,Ot=()=>l`<div class="card"><p class="muted">${i("access.form")}</p></div>`;var qs=o=>!!o?.read_only,ma=(o,r,e)=>!qs(o)||r!=null&&r===e;var ga=(o,r)=>o.name.localeCompare(r.name,void 0,{sensitivity:"base",numeric:!0});function Di(o,r){let e=r.humidor_sort??"custom";return e==="name"?[...o].sort(ga):e==="size"?[...o].sort((t,s)=>{let n=t.capacity??null,a=s.capacity??null;return n!==a?n==null?1:a==null?-1:a-n:ga(t,s)}):Hd(o,r.humidor_order??[])}function Hd(o,r){let e=new Map(r.map((s,n)=>[s,n])),t=(s,n)=>e.get(s.id)??r.length+n;return o.map((s,n)=>({h:s,key:t(s,n)})).sort((s,n)=>s.key-n.key).map(({h:s})=>s)}function fa(o,r,e){let t=o.map(a=>a.id),s=t.indexOf(r),n=s+e;return s<0||n<0||n>=t.length||([t[s],t[n]]=[t[n],t[s]]),t}function de(o){return o?.band_photo_id??o?.photo_ids?.[0]}var ve=["first","second","final"],Gs=8*1024*1024,E={data:o=>o.callWS({type:"vitola/data"}),subscribe:(o,r)=>o.connection.subscribeMessage(r,{type:"vitola/subscribe"}),create:(o,r,e)=>o.callWS({type:"vitola/create",record_type:r,values:e}),update:(o,r,e,t)=>o.callWS({type:"vitola/update",record_type:r,record_id:e,values:t}),remove:(o,r,e)=>o.callWS({type:"vitola/delete",record_type:r,record_id:e}),addPurchase:(o,r,e,t)=>o.callWS({type:"vitola/add_purchase",purchase:r,placements:e,...t?{new_cigar:t}:{}}),addOrder:(o,r)=>o.callWS({type:"vitola/add_order",lines:r}),move:(o,r,e,t,s,n)=>o.callWS({type:"vitola/move",holding_id:r,humidor_id:e,shelf:t,compartment:s,quantity:n}),takeOut:(o,r,e,t,s)=>o.callWS({type:"vitola/remove",holding_id:r,quantity:e,reason:t,...s?{to:s}:{}}),adjust:(o,r,e)=>o.callWS({type:"vitola/adjust",holding_id:r,quantity:e}),logReview:(o,r,e={})=>o.callWS({type:"vitola/log_review",review:r,...e}),conditions:(o,r)=>o.callWS({type:"vitola/conditions",...r}),where:(o,r)=>o.callWS({type:"vitola/where",...r?{started_at:r}:{}}),myLocation:o=>o.callWS({type:"vitola/my_location"}),smokeStart:(o,r)=>o.callWS({type:"vitola/smoke/start",...r}),smokeUpdate:(o,r,e)=>o.callWS({type:"vitola/smoke/update",session_id:r,values:e}),smokeMark:(o,r,e)=>o.callWS({type:"vitola/smoke/mark",session_id:r,third:e}),smokeFinish:(o,r,e)=>o.callWS({type:"vitola/smoke/finish",session_id:r,...e!=null?{duration_min:e}:{}}),smokeCancel:(o,r)=>o.callWS({type:"vitola/smoke/cancel",session_id:r}),settings:(o,r)=>o.callWS({type:"vitola/settings",values:r}),stats:(o,r)=>o.callWS({type:"vitola/stats",period:r}),statsCalendar:(o,r,e)=>o.callWS({type:"vitola/stats_calendar",period:r,...e!=null?{year:e}:{}}),tagLink:(o,r,e,t=!0)=>o.callWS({type:"vitola/tag_link",tag_id:r,target:e,open_on_phone:t}),readLink:(o,r)=>o.callWS({type:"vitola/read_link",url:r}),linkImage:(o,r)=>o.callWS({type:"vitola/link_image",url:r}),bandScanStatus:o=>o.callWS({type:"vitola/band_scan_status"}),scanBand:(o,r)=>o.callWS({type:"vitola/scan_band",photo_id:r}),importStart:o=>o.callWS({type:"vitola/import/start"}),importPreview:(o,r)=>o.callWS({type:"vitola/import/preview",session:r}),importCommit:(o,r,e)=>o.callWS({type:"vitola/import/commit",session:r,...e}),importCancel:(o,r)=>o.callWS({type:"vitola/import/cancel",session:r}),csvPreview:(o,r,e,t)=>o.callWS({type:"vitola/import/csv_preview",session:r,...e?{mapping:e}:{},options:t??{}}),csvCommit:(o,r,e)=>o.callWS({type:"vitola/import/csv_commit",session:r,...e}),importUndo:(o,r)=>o.callWS({type:"vitola/import/undo",import_id:r}),async importFile(o,r,e,t,s=e.name){for(let n=0;n<e.size||n===0;n+=Gs){let a=e.slice(n,n+Gs),d=`/api/vitola/import/${r}?name=${encodeURIComponent(s)}&offset=${n}`,c=await o.fetchWithAuth(d,{method:"POST",body:a});if(!c.ok){let h=await c.json().catch(()=>({}));throw va(h,h.message||c.statusText)}if(t(Math.min(n+Gs,e.size)),e.size===0)break}},async download(o,r){let{path:e}=await o.callWS({type:"auth/sign_path",path:`/api/vitola/export/${r}`,expires:60}),t=document.createElement("a");t.href=e,t.download="",document.body.appendChild(t),t.click(),t.remove()},async upload(o,r,e,t="photo.jpg"){let s=new FormData;s.append("file",r,t),s.append("kind",e);let n=await o.fetchWithAuth("/api/vitola/photos",{method:"POST",body:s});if(!n.ok){let a=await n.json().catch(()=>({}));throw va(a,a.message||(n.status===413?i("panel.photoTooLarge"):n.statusText))}return n.json()}},Bi=class{constructor(r){this.data=r;this.humidors=new Map;this.stores=new Map;this.cigars=new Map;this.purchases=new Map;this.places=new Map;this.reviews=new Map;this.photos=new Map;this.holdings=new Map;r.humidors.forEach(e=>this.humidors.set(e.id,e)),r.stores.forEach(e=>this.stores.set(e.id,e)),r.cigars.forEach(e=>this.cigars.set(e.id,e)),r.purchases.forEach(e=>this.purchases.set(e.id,e)),r.places.forEach(e=>this.places.set(e.id,e)),r.reviews.forEach(e=>this.reviews.set(e.id,e)),r.photos.forEach(e=>this.photos.set(e.id,e)),r.holdings.forEach(e=>this.holdings.set(e.id,e))}get settings(){return this.data.settings}get readOnly(){return qs(this.data.access)}canEditReview(r,e){return ma(this.data.access,r.smoked_by,e)}shownHumidors(){return Di(this.data.humidors.filter(r=>!r.archived),this.settings)}reviewsOf(r){return this.data.reviews.filter(e=>!r||e.cigar_id===r).sort((e,t)=>t.started_at.localeCompare(e.started_at))}averageScore(r){let e=r.filter(t=>t.score!=null&&t.cigar_id);return e.length?e.reduce((t,s)=>t+(s.score??0),0)/e.length:null}get flavorGroups(){let r=Object.entries(this.data.flavor_wheel),e=this.settings.custom_flavors;return e.length?[...r,["mine",e]]:r}cigarOf(r){let e=this.purchases.get(r.purchase_id);return e?this.cigars.get(e.cigar_id):void 0}holdingsIn(r){return this.data.holdings.filter(e=>e.humidor_id===r)}holdingsOf(r){return this.data.holdings.filter(e=>this.cigarOf(e)?.id===r)}stock(r){return this.holdingsOf(r).reduce((e,t)=>e+t.quantity,0)}sessionsFor(r){return(this.data.sessions??[]).filter(e=>e.smoked_by==null||e.smoked_by===r)}defaultPlace(r){let e=this.data.places.filter(d=>d.is_home),t=d=>e.find(c=>c.id===d.place_id),s=this.reviewsOf(),n=s.find(d=>d.smoked_by===r&&t(d)),a=s.find(d=>t(d));return n&&t(n)||a&&t(a)||e.find(d=>d.setting==="indoor")||e[0]}};function va(o,r){let e=new Error(r);for(let t of["translation_domain","translation_key","translation_placeholders"])o?.[t]!==void 0&&(e[t]=o[t]);return e}var Vs="/vitola";function Ks(o){switch(o.view){case"humidors":return"";case"cigar":return`/cigar/${o.id}`;case"purchase":return o.wishlistId?`/purchase/wishlist/${o.wishlistId}`:o.cigarId?`/purchase/cigar/${o.cigarId}`:o.humidorId?`/purchase/humidor/${o.humidorId}`:"/purchase";case"purchase-edit":return`/purchase/${o.id}/edit`;case"humidor-form":return o.id?`/humidor/${o.id}`:"/humidor/new";case"climate":return`/humidor/${o.id}/climate`;case"cigar-form":return`/cigar/${o.id}/edit`;case"compare":return`/cigar/${o.cigarId}/compare`;case"journal":return"/journal";case"stats":return"/stats";case"year":return`/stats/year${o.year?`/${o.year}`:""}${o.year&&o.share?"/share":""}`;case"wishlist":return"/wishlist";case"wishlist-add":return"/wishlist/add";case"settings":return"/settings";case"import":return"/settings/import";case"import-csv":return"/settings/import-csv";case"place-form":return o.id?`/place/${o.id}`:"/place/new";case"review":return`/review/${o.id}`;case"pick":return"/pick";case"smoke":return`/smoke/${o.id}`;case"print":return"/print";case"share":return o.reviewId?`/review/${o.reviewId}/share`:`/cigar/${o.cigarId}/share`;case"count":return`/count/${o.id}`;case"count-history":return`/counts/${o.humidorId}`;case"gathering":return`/gathering/${o.id}`;case"gathering-form":return`/gathering/${o.id}/edit`;case"supplies":return"/supplies";case"supply-form":return o.id?`/supplies/${o.id}`:"/supplies/new";case"blind-form":return"/blind/new";case"review-form":return o.id?`/review/${o.id}/edit`:o.gatheringId?`/review/new/gathering/${o.gatheringId}`:o.holdingId?`/review/new/holding/${o.holdingId}`:o.purchaseId?`/review/new/purchase/${o.purchaseId}${o.humidorId?`/${o.humidorId}`:""}`:o.cigarId?`/review/new/cigar/${o.cigarId}`:"/review/new";case"humidor":return`/humidors/${o.id}${o.shelf!=null?`/shelf/${encodeURIComponent(o.shelf)}`:""}`;case"box":return`/box/${o.id}${o.smoke?"/smoke":""}`;case"labels":return o.humidorId?`/labels/humidor/${o.humidorId}`:"/labels"}}function _a(o){let r=o.split("/").filter(Boolean);if(r[0]==="cigar"&&r[1])return r[2]==="share"?{view:"share",cigarId:r[1]}:r[2]==="compare"?{view:"compare",cigarId:r[1]}:r[2]==="edit"?{view:"cigar-form",id:r[1]}:{view:"cigar",id:r[1]};if(r[0]==="purchase")return r[1]==="cigar"&&r[2]?{view:"purchase",cigarId:r[2]}:r[1]==="wishlist"&&r[2]?{view:"purchase",wishlistId:r[2]}:r[1]==="humidor"&&r[2]?{view:"purchase",humidorId:r[2]}:r[1]&&r[2]==="edit"?{view:"purchase-edit",id:r[1]}:{view:"purchase"};if(r[0]==="journal")return{view:"journal"};if(r[0]==="stats"&&r[1]==="year"){let e=Number(r[2])||void 0;return{view:"year",year:e,share:!!e&&r[3]==="share"}}if(r[0]==="stats")return{view:"stats"};if(r[0]==="pick")return{view:"pick"};if(r[0]==="smoke"&&r[1])return{view:"smoke",id:r[1]};if(r[0]==="wishlist")return r[1]==="add"?{view:"wishlist-add"}:{view:"wishlist"};if(r[0]==="print")return{view:"print"};if(r[0]==="supplies")return r[1]?r[1]==="new"?{view:"supply-form"}:{view:"supply-form",id:r[1]}:{view:"supplies"};if(r[0]==="count"&&r[1])return{view:"count",id:r[1]};if(r[0]==="counts"&&r[1])return{view:"count-history",humidorId:r[1]};if(r[0]==="settings")return r[1]==="import"?{view:"import"}:r[1]==="import-csv"?{view:"import-csv"}:{view:"settings"};if(r[0]==="place"&&r[1])return r[1]==="new"?{view:"place-form"}:{view:"place-form",id:r[1]};if(r[0]==="review"&&r[1]==="new")return r[2]==="holding"&&r[3]?{view:"review-form",holdingId:r[3]}:r[2]==="purchase"&&r[3]?{view:"review-form",purchaseId:r[3],humidorId:r[4]}:r[2]==="cigar"&&r[3]?{view:"review-form",cigarId:r[3]}:r[2]==="gathering"&&r[3]?{view:"review-form",gatheringId:r[3]}:{view:"review-form"};if(r[0]==="review"&&r[1])return r[2]==="share"?{view:"share",reviewId:r[1]}:r[2]==="edit"?{view:"review-form",id:r[1]}:{view:"review",id:r[1]};if(r[0]==="humidor"&&r[1]&&r[2]==="climate")return{view:"climate",id:r[1]};if(r[0]==="humidors"&&r[1]){let e=r[2]==="shelf"&&r[3]!=null?Ld(r[3]):void 0;return e!=null?{view:"humidor",id:r[1],shelf:e}:{view:"humidor",id:r[1]}}return r[0]==="box"&&r[1]?r[2]==="smoke"?{view:"box",id:r[1],smoke:!0}:{view:"box",id:r[1]}:r[0]==="labels"?r[1]==="humidor"&&r[2]?{view:"labels",humidorId:r[2]}:{view:"labels"}:r[0]==="blind"&&r[1]==="new"?{view:"blind-form"}:r[0]==="gathering"&&r[1]?r[2]==="edit"?{view:"gathering-form",id:r[1]}:{view:"gathering",id:r[1]}:r[0]==="humidor"&&r[1]?r[1]==="new"?{view:"humidor-form"}:{view:"humidor-form",id:r[1]}:{view:"humidors"}}function Ld(o){try{return decodeURIComponent(o)}catch{return o}}function _(o,r,e=!1){let t=Vs+Ks(r);e?history.replaceState(history.state,"",t):history.pushState({vitola:!0},"",t),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:e}}))}function V(o){history.state?.vitola?history.back():_(o,{view:"humidors"},!0)}function st(o,r,e){return l`<div class="card gone">
    <h2>${r}</h2>
    <p class="muted">${e}</p>
    <div class="row wrap">
      <button class="primary" @click=${()=>_(o,{view:"humidors"},!0)}>${i("common.goneAllHumidors")}</button>
      <button @click=${()=>_(o,{view:"journal"},!0)}>${i("common.goneJournal")}</button>
    </div>
  </div>`}var ba="",Ft=(o,r)=>`${o}${ba}${r}`;function Md(o){let[r="",e=""]=o.split(ba);return{shelf:r,compartment:e}}var ci=(o,r)=>r&&o?.compartments?.[r]||[],_e=(o,r)=>[o,o?r:null].filter(Boolean).join(" \xB7 ");function Wi(o,r,e){if(!o?.shelves.length)return u;let t=Ft(r.shelf,r.shelf?r.compartment:"");return l`<label class="field">
    ${i("humidors.shelf")}
    <select @change=${s=>e(Md(s.target.value))}>
      <option value=${Ft("","")} ?selected=${!r.shelf}>${i("humidors.noShelf")}</option>
      ${o.shelves.map(s=>l`<option value=${Ft(s,"")} ?selected=${t===Ft(s,"")}>${s}</option>
          ${ci(o,s).map(n=>l`<option value=${Ft(s,n)} ?selected=${t===Ft(s,n)}>${s} › ${n}</option>`)}`)}
    </select>
  </label>`}var ya=["24h","7d","30d","1y"],Dt={history:(o,r,e,t=!0)=>o.callWS({type:"vitola/climate/history",humidor_id:r,period:e,series:t}),purchases:(o,r)=>o.callWS({type:"vitola/climate/purchases",cigar_id:r})},Rd={"24h":"climate.period24h","7d":"climate.period7d","30d":"climate.period30d","1y":"climate.period1y"},wa=o=>i(Rd[o]);function ji(o,r=!1){let e=o.humidification_low;return e?r?i("climate.runningLow",{rate:Z(-e.slope*7,"%"),days:e.days,latest:Z(e.latest,"%"),min:Z(o.target_humidity_min,"%")}):i("climate.runningLowShort"):""}function Z(o,r,e=1){if(o==null||isNaN(o))return"\u2014";let t=10**e,s=Math.round(o*t)/t;return r?r==="%"||r.startsWith("\xB0")?`${s}${r}`:`${s} ${r}`:String(s)}var $a=o=>o.locale?.language||o.language;function zi(o,r){return new Date(r).toLocaleDateString($a(o),{month:"short",day:"numeric"})}function Ad(o,r){return new Date(r).toLocaleTimeString($a(o),{hour:"numeric",minute:"2-digit"})}function Ys(o,r,e=2){return o?new Date(o).getTime()-new Date(r).getTime()>e*36e5:!1}function ka(o,r,e,t){let s=e.figures;if(!s)return"";let n=e.unit,a=Ys(s.data_from,r.start),d=zi(o,s.data_from),c={average:Z(s.average,n),min:Z(s.min,n),max:Z(s.max,n)},h=[];if(t==="humidity"&&s.in_range!=null){let p=Math.round(s.in_range);h.push(a?i("climate.inRangeSince",{percent:p,date:d}):i("climate.inRange",{percent:p})),h.push(i("climate.figures",c))}else h.push(a?i("climate.figuresSince",{...c,date:d}):i("climate.figures",c));if(s.swing&&s.swing.value>0){let p=Z(s.swing.value,n);h.push(r.period==="24h"?i("climate.swingAt",{value:p,time:Ad(o,s.swing.at)}):i("climate.swingOn",{value:p,date:zi(o,s.swing.at)}))}return h.join(" ")}function xa(o){let r=o.humidity?.figures;if(!r)return"";if(r.in_range!=null)return i("climate.cardInRange",{percent:Math.round(r.in_range)});let e=o.humidity.unit;return i("climate.cardRange",{range:`${Z(r.min,e,0)}\u2013${Z(r.max,e,0)}`})}function Sa(o,r){switch(o.status){case"no_statistics":return r==="24h"||r==="7d"?i("climate.noHistory",{entity:o.entity_id}):i("climate.noStatistics",{entity:o.entity_id});case"no_data":return i("climate.noHistoryYet",{entity:o.entity_id});default:return""}}var Ia=["days","weeks","months"],Js=["days","weeks","months","years"],Nd=14,Ta=30,Od=864e5,be=o=>new Date(o+"T00:00:00"),Ui=o=>`${o.getFullYear()}-${String(o.getMonth()+1).padStart(2,"0")}-${String(o.getDate()).padStart(2,"0")}`,Bt=(o,r)=>Math.round((r.getTime()-o.getTime())/Od),Qs=()=>be(Ui(new Date));function qi(o,r,e){if(e==="days"||e==="weeks"){let d=new Date(o);return d.setDate(d.getDate()+r*(e==="weeks"?7:1)),d}let t=o.getMonth()+r*(e==="years"?12:1),s=o.getFullYear()+Math.floor(t/12),n=t%12,a=new Date(s,n+1,0).getDate();return new Date(s,n,Math.min(o.getDate(),a))}var St=o=>o.into_humidor_on||o.received_on||o.ordered_on||o.created_at.slice(0,10);function Ke(o){return o.aging_goal?Ui(qi(be(St(o)),o.aging_goal,o.aging_goal_unit||"months")):null}function Oe(o){if(o.smoke_by)return o.smoke_by;if(!o.smoke_window)return null;let r=Ke(o)??St(o);return Ui(qi(be(r),o.smoke_window,o.smoke_window_unit||"years"))}function Pa(o,r=Qs()){let e=be(Ui(r)),t=Oe(o);if(!t)return null;if(e>be(t))return"past";let s=Bt(be(Ke(o)??St(o)),be(t)),n=s>=3*Ta?Ta:Math.floor(Math.max(0,s)/3);return Bt(e,be(t))<=n?"closing":null}function he(o){let r=Pa(o);if(r)return r;let e=Ke(o);if(!e)return null;let t=Qs();return t>=be(e)?"ready":Bt(be(St(o)),t)<Nd?"fresh":"resting"}var Ca={days:"aging.days",weeks:"aging.weeks",months:"aging.months",years:"aging.years"},Ea={days:"aging.unitDays",weeks:"aging.unitWeeks",months:"aging.unitMonths",years:"aging.unitYears"};function oe(o,r){if(Ca[r])return i(Ca[r],{count:o});let e=r.replace(/s$/,"");return`${o} ${o===1?e:r}`}function $e(o){if(o>=365){let r=Math.floor(o/365),e=Math.floor((o-r*365)/30.44);return e?i("aging.yearsMonths",{years:oe(r,"years"),months:oe(e,"months")}):oe(r,"years")}return o>=60?oe(Math.floor(o/30.44),"months"):o>=14?oe(Math.floor(o/7),"weeks"):oe(o,"days")}function Ha(o,r){return o?.aging_goal?{aging_goal:o.aging_goal,aging_goal_unit:o.aging_goal_unit??"months"}:r.default_aging_goal?{aging_goal:r.default_aging_goal,aging_goal_unit:r.default_aging_goal_unit??"weeks"}:{aging_goal:null,aging_goal_unit:"months"}}function La(o,r){return o?.smoke_window?{smoke_by:null,smoke_window:o.smoke_window,smoke_window_unit:o.smoke_window_unit??"years"}:r.default_smoke_window?{smoke_by:null,smoke_window:r.default_smoke_window,smoke_window_unit:r.default_smoke_window_unit??"years"}:{smoke_by:null,smoke_window:null,smoke_window_unit:"years"}}function Fd(o,r){let e=Oe(r);return e?` \xB7 ${i(Pa(r)==="past"?"aging.windowEnded":"aging.smokeBy",{date:z(o,e)})}`:""}function Gi(o,r){let e=Qs(),t=Math.max(0,Bt(be(St(r)),e)),s=t===0?i("aging.intoHumidorToday"):i("aging.rested",{span:$e(t)}),n=r.box_date?` \xB7 ${i("aging.boxAge",{span:$e(Math.max(0,Bt(be(r.box_date),e)))})}`:"",a=Ke(r),d=Fd(o,r);if(!a)return`${ha(r)}${n}${d}`;let c=oe(r.aging_goal,r.aging_goal_unit),h=Bt(e,be(a));return h<=0?i("aging.readySince",{date:z(o,a),rested:s,goal:c})+n+d:i("aging.readyOn",{date:z(o,a),left:$e(h),rested:s,goal:c})+n+d}function Ye(o){return o?l`<span class="aging ${o}">${P("agingState",o)}</span>`:u}function Vi(o){for(let r of["past","closing","ready","resting","fresh"])if(o.includes(r))return r;return null}var Ma=o=>o==="ready"||o==="closing"||o==="past";function rt(o,r,e,t=i("common.none")){return l`<label class="field goal">
    ${o}
    <span class="goal-row">
      <input
        type="number"
        inputmode="numeric"
        min="1"
        step="1"
        placeholder=${t}
        .value=${r.amount}
        @input=${s=>e(s.target.value,r.unit)}
      />
      <select
        aria-label=${i("aging.unit")}
        @change=${s=>e(r.amount,s.target.value)}
      >
        ${Ia.map(s=>l`<option value=${s} ?selected=${r.unit===s}>${i(Ea[s])}</option>`)}
      </select>
    </span>
  </label>`}function Fe(o,r){let e=parseInt(o,10);return{aging_goal:e>0?e:null,aging_goal_unit:Ia.includes(r)?r:"months"}}var nt=o=>({amount:o.smoke_window==null?"":String(o.smoke_window),unit:o.smoke_by?"date":o.smoke_window_unit||"years",date:o.smoke_by??""});function ot(o,r,e,t="",s=i("common.none")){let n=t?[...Js,"date"]:[...Js];return l`<label class="field goal">
    ${r.unit==="date"&&t?t:o}
    <span class="goal-row">
      ${r.unit==="date"?l`<input
            type="date"
            .value=${r.date}
            @input=${a=>e({...r,date:a.target.value})}
          />`:l`<input
            type="number"
            inputmode="numeric"
            min="1"
            step="1"
            placeholder=${s}
            .value=${r.amount}
            @input=${a=>e({...r,amount:a.target.value})}
          />`}
      <select
        aria-label=${i("aging.unit")}
        @change=${a=>e({...r,unit:a.target.value})}
      >
        ${n.map(a=>l`<option value=${a} ?selected=${r.unit===a}>
              ${a==="date"?i("aging.onADate"):i(Ea[a])}
            </option>`)}
      </select>
    </span>
  </label>`}function De(o){let r=Js.includes(o.unit)?o.unit:"years";if(o.unit==="date")return{smoke_by:o.date||null,smoke_window:null,smoke_window_unit:"years"};let e=parseInt(o.amount,10);return{smoke_by:null,smoke_window:e>0?e:null,smoke_window_unit:r}}var Ra=365,Dd=30,Bd=864e5,Aa=o=>`${o.getFullYear()}-${String(o.getMonth()+1).padStart(2,"0")}-${String(o.getDate()).padStart(2,"0")}`,Zs=o=>Math.round(new Date(o+"T00:00:00").getTime()/Bd);function Na(o,r,e=new Date){let t=Zs(Aa(e)),s=o.purchases.filter(p=>p.cigar_id===r),n=new Set(s.map(p=>p.id)),a=o.holdings.filter(p=>n.has(p.purchase_id)).reduce((p,m)=>p+m.quantity,0),d=Ra;if(s.length){let p=Math.min(...s.map(m=>Zs(St(m))));d=Math.min(Ra,Math.max(Dd,t-p))}let c=o.reviews.filter(p=>{if(p.cigar_id!==r||!p.purchase_id)return!1;let m=p.started_at||p.created_at;if(!m)return!1;let g=Zs(m.length===10?m:Aa(new Date(m)));return g>t-d&&g<=t}).length,h=c&&a?Math.round(a*d/c):null;return{sticks:a,smokes:c,spanDays:d,daysLeft:h}}function Oa(o){return o.sticks?o.daysLeft==null?i("pace.none"):i("pace.left",{span:$e(Math.max(1,o.daysLeft))}):""}function Fa(o,r){let e=Number(o.score_scale)||100,t=Y(r*e/100,e===100?0:1);return[String(t),e===100?i("common.badgePoints"):i("common.badgeOf",{scale:e})]}function Wt(o,r){let e=r.cigar?.published_rating,t=r.yours;if(e==null&&t==null)return u;let s=e==null?"":[i("common.badgePublished"),r.cigar?.published_rating_source,r.cigar?.published_rating_year].filter(Boolean).join(" \xB7 ");return l`<span class="badges">
    ${e!=null?l`<span class="badge small pub" title=${s} aria-label=${`${s} ${e}`}
          ><b>${e}</b><i aria-hidden="true">${i("common.badgeMarkPublished")}</i></span
        >`:u}
    ${t!=null?(()=>{let[n]=Fa(o,t),a=i("common.badgeYours");return l`<span class="badge small mine" title=${a} aria-label=${`${a} ${n}`}
            ><b>${n}</b><i aria-hidden="true">${i("common.badgeMarkYours")}</i></span
          >`})():u}
  </span>`}function Da(o){let r=o.published_ratings??[];if(r.length<2)return"";let e=o.published_rating_source??"",t=r.map((s,n)=>({r:s,i:n})).filter(({r:s})=>!(s.score===o.published_rating&&s.source===e&&s.year===o.published_rating_year)).sort((s,n)=>(n.r.year??0)-(s.r.year??0)||n.i-s.i).map(({r:s})=>[s.source&&s.source!==e?`${s.source} ${s.score}`:String(s.score),s.year].filter(n=>n!=null&&n!=="").join(" \xB7 "));return t.length?i("common.publishedEarlier",{list:t.join(", ")}):""}function Ba(o,r,e,t){let s=r.published_rating;if(s==null&&e==null)return u;let n=[r.published_rating_source,r.published_rating_year].filter(Boolean).join(" \xB7 ");return l`<div class="badges large">
    ${s!=null?l`<div class="badge-col">
          <span class="badge-label">${i("common.badgePublished")}</span>
          <span class="badge big pub"><b>${s}</b><span>${i("common.badgePoints")}</span></span>
          ${n?l`<span class="badge-sub">${n}</span>`:u}
        </div>`:u}
    ${e!=null?(()=>{let[a,d]=Fa(o,e);return l`<div class="badge-col">
            <span class="badge-label">${i("common.badgeYours")}</span>
            <span class="badge big mine"><b>${a}</b><span>${d}</span></span>
            <span class="badge-sub">${i("common.badgeAverage",{count:t})}</span>
          </div>`})():u}
  </div>`}var at=$`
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
`;var di=class extends Lt{constructor(r){if(super(r),this.it=u,r.type!==ca.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(r){if(r===u||r==null)return this._t=void 0,this.it=r;if(r===Ge)return r;if(typeof r!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(r===this.it)return this._t;this.it=r;let e=[r];return e.raw=e,this._t={_$litType$:this.constructor.resultType,strings:e,values:[]}}};di.directiveName="unsafeHTML",di.resultType=1;var Tt=Mi(di);var ja=o=>o*25.4/64;function ct(o){let r=o?.length_mm,e=o?.ring_gauge;return typeof r=="number"&&typeof e=="number"&&Number.isFinite(r)&&Number.isFinite(e)&&r>0&&e>0&&r<=610&&e<=150}function zt(o){return Math.max(203.2,...o.filter(ct).map(r=>r.length_mm))}function Wd(o){switch(o){case"belicoso":case"torpedo":case"pyramid":case"figurado":case"perfecto":case"salomon":case"culebra":case"cheroot":return o;default:return"parejo"}}var lt=(o,r,e)=>Math.min(e,Math.max(r,o)),Xs=o=>1-Math.cos(lt(o,0,1)*Math.PI/2),er=(o,r,e)=>r*Math.pow(Math.max(0,1-Math.pow(lt(o,0,1),e)),1/e);function zd(o){let r=o.length_mm,e=ja(o.ring_gauge)/2,t=Wd(o.shape),s=o.box_pressed?4.5:2,n=(a,d,c=Xs)=>{let h=Math.min(d,a/2);return{start:r-a,at:(p,m)=>p<=r-a?m:p>=r-h?er((p-(r-h))/h,h,2):m-(m-h)*c((p-(r-a))/(a-h))}};switch(t){case"belicoso":case"torpedo":case"figurado":{let[a,d]={belicoso:[Math.min(1.9*e,.25*r),.34],torpedo:[Math.min(3.4*e,.3*r),.14],figurado:[Math.min(2.6*e,.28*r),.26]}[t],c=n(a,d*e);return{kind:t,length:r,radius:e,headStart:c.start,footEnd:0,openFoot:!0,openHead:!1,radiusAt:h=>c.at(h,e)}}case"pyramid":{let a=n(.62*r,.2*e,d=>.8*d+.2*Xs(d));return{kind:t,length:r,radius:e,headStart:a.start,footEnd:0,openFoot:!0,openHead:!1,radiusAt:d=>a.at(d,e)}}case"perfecto":case"salomon":{let a=t==="perfecto",d=(a?.17:.13)*r,c=(a?.3:.14)*e,h=n((a?.2:.25)*r,(a?.15:.1)*e),p=a?.5:.38,m=f=>{let y=lt((f-d)/(h.start-d),0,1),R=y<p?y/p:(1-y)/(1-p);return e*(.9+.1*Math.sin(R*Math.PI/2))},g=f=>{let y=m(d);return!a&&f<c?er((c-f)/c,c,2):c+(y-c)*(1-Xs((d-f)/d))};return{kind:t,length:r,radius:e,headStart:h.start,footEnd:d,openFoot:a,openHead:!1,radiusAt:f=>f<d?g(f):h.at(f,m(f))}}case"cheroot":return{kind:t,length:r,radius:e,headStart:r,footEnd:0,openFoot:!0,openHead:!0,radiusAt:a=>e*(1-.15*lt(a/r,0,1))};default:{let a=Math.min(.62*e,r/4);return{kind:t,length:r,radius:e,headStart:r-a,footEnd:0,openFoot:!0,openHead:!1,radiusAt:d=>d<=r-a?e:er((d-(r-a))/a,e,s)}}}}function Ki(o,r,e=140){let t=[];for(let s=0;s<=e;s++)t.push(o+(r-o)*(1-Math.cos(Math.PI*s/e))/2);return t}var j=o=>(Math.round(o*100)/100).toString();function hi(o,r=0,e=o.length,t=1){let s=Ki(r,e,e-r<o.length/3?40:140),n=s.map(d=>`${j(d)},${j(-o.radiusAt(d)*t)}`),a=s.reverse().map(d=>`${j(d)},${j(o.radiusAt(d)*t)}`);return`M${n.join("L")}L${a.join("L")}Z`}function Wa(o,r,e,t,s){let n=Ki(r,e,100),a=n.map(c=>`${j(c)},${j(o.radiusAt(c)*t)}`),d=n.reverse().map(c=>`${j(c)},${j(o.radiusAt(c)*s)}`);return`M${a.join("L")}L${d.join("L")}Z`}function jd(o,r,e,t){return"M"+Ki(r,e,80).map(s=>`${j(s)},${j(o.radiusAt(s)*t)}`).join("L")}function Ud(o){let r=2*o.radius,e=lt(.45*r,6,13),t=o.kind==="parejo"||o.kind==="culebra"||o.kind==="cheroot"?o.length-Math.max(o.length-o.headStart+.9*o.radius,14):o.kind==="pyramid"?.72*o.length:o.headStart-3,s=t-e;return s<Math.max(o.footEnd,.3*o.length)?null:[s,t]}var qd=["#7d8c4a","#cfa66b","#b07a44","#8d5a2f","#6c4126","#4b2d1b","#2f1d13"],Gd=3,Vd=[[/\b(double maduro|oscuro)\b/,6],[/\b(candela|double claro|claro claro|jade)\b/,0],[/\bcolorado maduro\b/,4],[/\bcolorado claro\b/,2],[/\b(broadleaf|san andres|maduro)\b/,5],[/\bcolorado\b/,3],[/\b(claro|connecticut|shade)\b/,1],[/\b(natural|cameroon)\b/,2],[/\b(habano|corojo|criollo|sumatra|rosado)\b/,3]];function Kd(o){let r=(o??"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase();for(let[e,t]of Vd)if(e.test(r))return{index:t,known:!0};return{index:Gd,known:!1}}function za(o){let[r,e,t]=[1,3,5].map(d=>parseInt(o.slice(d,d+2),16)),s=.299*r+.587*e+.114*t,a=Math.round(255-(255-s)*.55).toString(16).padStart(2,"0");return`#${a}${a}${a}`}function Ua(o,r){let e=[],t=r?12.7:10;for(let s=0;s*t<=o+.01;s++){let n=s*t;r?e.push({x:n,major:s%2===0,label:s%2===0&&s>0?`${s/2}\u2033`:""}):e.push({x:n,major:s%5===0,label:s%5===0&&s>0?`${s} cm`:""})}return e}var Yd={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},Jd=o=>o.replace(/[&<>"']/g,r=>Yd[r]);function Qd(o,r){let e=ja(o.ring_gauge)/2,t=e+4;return{x:-1.5,y:-t,width:r+1.5+6.5,height:t+e+1.5}}function Yi(o,r={}){if(!ct(o))return"";let e=r.palette==="print",t=Math.max(r.frame??203.2,o.length_mm),s=zd(o),n=s.length,a=s.radius,d=qd[Kd(o.wrapper).index],c=e?za(d):d,h=e?"#000":"currentColor",p=e?1:.6,m=lt(.06*a,.25,.5),g=Qd(o,t),f=[],y=(A,S)=>f.push(`<path d="${A}" style="${S}"/>`);y(hi(s),`fill:${c}`);let R=Math.min(.6,n/20),M=s.openHead?n-.6:n-.4;if(y(Wa(s,R,M,-.68,-.28),`fill:#fff;fill-opacity:${e?.35:.17}`),y(Wa(s,R,M,.5,.96),`fill:#000;fill-opacity:${e?.08:.16}`),s.kind==="culebra"){let A=5*a;for(let S=0;S<3;S++){let H=Ki(.5,s.headStart,120).map(L=>`${j(L)},${j(s.radiusAt(L)*.92*Math.sin(2*Math.PI*L/A+2*Math.PI*S/3))}`);y("M"+H.join("L"),`fill:none;stroke:#000;stroke-opacity:0.28;stroke-width:${j(m*1.4)}`)}}if(o.box_pressed)for(let A of[-.56,.56])y(jd(s,Math.max(s.footEnd,.8),s.headStart,A),`fill:none;stroke:#000;stroke-opacity:0.3;stroke-width:${j(m)}`);let N=Ud(s);if(N){let[A,S]=N,H=S-A;y(hi(s,A,S,1.01),e?"fill:#fff;stroke:#000;stroke-width:0.3":"fill:#c9a227;stroke:#8a6a17;stroke-width:0.3"),y(hi(s,A+H*.32,S-H*.32,1.01),e?"fill:#555":"fill:#8f1f1f")}if(o.cap==="sweet_tip"&&!s.openHead&&y(hi(s,Math.max(n-Math.max(n-s.headStart,7),0),n),`fill:${e?"#ccc":"#e0a83a"};fill-opacity:${e?.9:.6}`),o.cap==="triple_cap"&&!s.openHead)for(let A=0;A<3;A++){let S=s.headStart-A*lt(.16*a,.9,1.8)+.2,H=s.radiusAt(S);y(`M${j(S)},${j(-H)}Q${j(S+.3*H)},0 ${j(S)},${j(H)}`,`fill:none;stroke:#000;stroke-opacity:0.38;stroke-width:${j(m)}`)}if(y(hi(s),`fill:none;stroke:${h};stroke-opacity:${p};stroke-width:${j(m)};stroke-linejoin:round`),s.openFoot){let A=s.radiusAt(0);f.push(`<ellipse cx="0" cy="0" rx="${j(Math.min(.16*A,1.4))}" ry="${j(A)}" style="fill:${c};stroke:${h};stroke-opacity:${p};stroke-width:${j(m)}"/>`),f.push(`<ellipse cx="0" cy="0" rx="${j(Math.min(.16*A,1.4))}" ry="${j(A)}" style="fill:#fff;fill-opacity:0.25"/>`)}if(s.openHead){let A=s.radiusAt(n);f.push(`<ellipse cx="${j(n)}" cy="0" rx="${j(Math.min(.16*A,1.4))}" ry="${j(A)}" style="fill:${c};stroke:${h};stroke-opacity:${p};stroke-width:${j(m)}"/>`)}let F=e?za(d):d,T=lt(a/9,.6,1.2),I=(A,S)=>{y(A,`fill:none;stroke:${h};stroke-opacity:${p};stroke-width:${j(S+2*m)};stroke-linecap:round`),y(A,`fill:none;stroke:${F};stroke-width:${j(S)};stroke-linecap:round`)};if(o.cap==="pigtail"&&!s.openHead){let A=(S,H)=>`${j(n+S*T)},${j(H*T)}`;I(`M${j(n-.3)},0C${A(1.6,0)} ${A(3,-1.8)} ${A(2.1,-3)}C${A(1.3,-4)} ${A(.2,-2.6)} ${A(1.4,-1.7)}C${A(2.6,-.9)} ${A(3.8,-1.8)} ${A(4.6,-3.2)}`,.8*T)}if(o.cap==="flag"&&!s.openHead){let A=s.headStart-.5*a;I(`M${j(A)},${j(-s.radiusAt(A)-.2)}C${j(n-.3*a)},${j(-a*1.05)} ${j(n+.2)},${j(-.75*a)} ${j(n+1.4*T)},${j(-2.6*T-.55*a)}`,1.3*T)}let O=r.label?`role="img" aria-label="${Jd(r.label)}"`:'aria-hidden="true"';return`<svg xmlns="http://www.w3.org/2000/svg" class="cigar-svg" viewBox="${j(g.x)} ${j(g.y)} ${j(g.width)} ${j(g.height)}" ${O}>${f.join("")}</svg>`}var C=$`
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
`;function eh(o,r){if(!ct(r))return"";let t={length:Mt(o)?i("scale.inches",{count:Y(r.length_mm/25.4,2)}):i("scale.millimetres",{count:Y(r.length_mm,0)}),ring:r.ring_gauge},s=r.shape?i("scale.ariaShape",{...t,shape:P("shape",r.shape)}):i("scale.aria",t),n=[r.box_pressed?i("common.boxPressed"):"",r.cap?P("cap",r.cap).toLocaleLowerCase():""];return[s,...n].filter(Boolean).join(", ")}var tr=class extends k{constructor(){super(...arguments);this.cigar=null;this.ruler=!1;this.hint=!1}static{this.properties={hass:{attribute:!1},cigar:{attribute:!1},frame:{attribute:!1},ruler:{type:Boolean},hint:{type:Boolean}}}render(){let e=this.cigar;if(!ct(e))return this.hint?l`<p class="muted hint">${i("scale.hint")}</p>`:u;let t=Math.max(this.frame??203.2,e.length_mm),s=t+1.5+6.5,n=Yi(e,{frame:t,label:eh(this.hass,e)});return l`<div class="drawing">
      ${Tt(n)}
      ${this.ruler?l`<div class="ruler" aria-hidden="true" style="margin-left:${1.5/s*100}%;width:${t/s*100}%">
            ${Ua(t,Mt(this.hass)).map(a=>l`<span class="tick ${a.major?"major":""}" style="left:${a.x/t*100}%"></span>${a.label?l`<span class="label ${a.x>t-12?"end":""}" style="left:${a.x/t*100}%">${a.label}</span>`:u}`)}
          </div>`:u}
    </div>`}static{this.styles=[C,$`
      :host {
        display: block;
        /* The outline and the ruler follow the theme's text colours; the wrapper is a real tobacco colour. */
        color: var(--primary-text-color);
      }
      .drawing {
        width: 100%;
        max-width: var(--vitola-drawing-width, 480px);
      }
      svg {
        display: block;
        width: 100%;
        height: auto;
        overflow: visible;
      }
      .ruler {
        position: relative;
        height: 20px;
        margin-top: 4px;
        border-top: 1px solid var(--secondary-text-color);
        color: var(--secondary-text-color);
        opacity: 0.8;
      }
      .tick {
        position: absolute;
        top: 0;
        height: 3px;
        border-left: 1px solid currentColor;
      }
      .tick.major {
        height: 6px;
      }
      .label {
        position: absolute;
        top: 6px;
        transform: translateX(-50%);
        font-size: 10px;
        line-height: 12px;
        white-space: nowrap;
      }
      .label.end {
        transform: translateX(-100%);
      }
      .hint {
        margin: 8px 0 0;
      }
    `]}};x("vitola-cigar-drawing",tr);var ir=class extends k{constructor(){super(...arguments);this._comparing=!1;this._other=""}static{this.properties={hass:{attribute:!1},index:{attribute:!1},cigarId:{attribute:!1},_comparing:{state:!0},_other:{state:!0}}}render(){let e=this.index.cigars.get(this.cigarId);if(!e)return u;if(!ct(e))return l`<vitola-cigar-drawing .hass=${this.hass} .cigar=${e} hint></vitola-cigar-drawing>`;let t=this.index.data.cigars.filter(c=>c.id!==e.id&&ct(c)).sort((c,h)=>b(c).localeCompare(b(h))),s=this._comparing?this.index.cigars.get(this._other):void 0,n=s&&ct(s)?[e,s]:[e],a=zt(n),d=n.length>1;return l`
      ${n.map((c,h)=>l`${d?l`<div class="name"><span>${b(c)}</span> <span class="muted">${me(this.hass,c)}</span></div>`:u}
          <vitola-cigar-drawing .hass=${this.hass} .cigar=${c} .frame=${a} ?ruler=${h===n.length-1}></vitola-cigar-drawing>`)}
      ${this._comparing?l`<div class="row compare">
            <label class="field grow">
              ${i("scale.compareWith")}
              <select @change=${c=>this._other=c.target.value}>
                <option value="" ?selected=${!this._other}>${i("scale.pickCigar")}</option>
                ${t.map(c=>l`<option value=${c.id} ?selected=${c.id===this._other}>${b(c)} · ${me(this.hass,c)}</option>`)}
              </select>
            </label>
            <button class="link" @click=${()=>(this._comparing=!1,this._other="")}>${i("common.close")}</button>
          </div>`:t.length?l`<button class="link open" @click=${()=>this._comparing=!0}>${i("scale.compare")}</button>`:u}
    `}static{this.styles=[C,$`
      :host {
        margin-top: 12px;
      }
      .name {
        margin: 10px 0 2px;
        font-size: 14px;
      }
      .name:first-child {
        margin-top: 0;
      }
      .compare {
        margin-top: 12px;
        align-items: flex-end;
      }
      .compare .field {
        margin-bottom: 0;
      }
      .open {
        margin-top: 4px;
        padding-left: 0;
      }
    `]}};x("vitola-cigar-scale",ir);var sr,G={users(o){return sr??=o.callWS({type:"vitola/users"}).then(r=>r.users).catch(r=>{throw sr=void 0,r}),sr},log:(o,r,e,t,s,n)=>o.callWS({type:"vitola/gathering/log",gathering:r,...e?{own:e}:{},...n?{blind:n}:{},people:t,fill_conditions:s}),reveal:(o,r)=>o.callWS({type:"vitola/gathering/reveal",gathering_id:r}),fromReview:(o,r)=>o.callWS({type:"vitola/gathering/from_review",review_id:r}),update:(o,r,e)=>o.callWS({type:"vitola/gathering/update",gathering_id:r,values:e}),remove:(o,r)=>o.callWS({type:"vitola/gathering/delete",gathering_id:r}),addPeople:(o,r,e)=>o.callWS({type:"vitola/gathering/add_people",gathering_id:r,people:e}),updatePerson:(o,r,e,t)=>o.callWS({type:"vitola/gathering/update_person",gathering_id:r,line_id:e,values:t}),removePerson:(o,r,e)=>o.callWS({type:"vitola/gathering/remove_person",gathering_id:r,line_id:e}),renameGuest:(o,r,e)=>o.callWS({type:"vitola/guest/rename",guest_id:r,name:e}),mergeGuest:(o,r,e)=>o.callWS({type:"vitola/guest/merge",guest_id:r,into_id:e}),forgetGuest:(o,r)=>o.callWS({type:"vitola/guest/delete",guest_id:r})},Be=o=>o.data.gatherings??[],jt=o=>[...o.data.guests??[]].sort((r,e)=>r.name.localeCompare(e.name)),ie=(o,r)=>r?Be(o).find(e=>e.id===r):void 0;function Ji(o,r){let e=r.people.map(t=>t.user_id);return o.data.reviews.filter(t=>t.gathering_id===r.id).sort((t,s)=>e.indexOf(t.smoked_by)-e.indexOf(s.smoked_by)||t.created_at.localeCompare(s.created_at))}function ae(o,r,e){if(!r)return"";let t=o.find(s=>s.id===r)?.name||i("gathering.someone");return r===e?i("gathering.you",{name:t}):t}function Je(o,r){return r&&o.data.guests?.find(e=>e.id===r)?.name||i("gathering.guest")}function We(o){return o.length<=1?o.join(""):i("gathering.namesAnd",{first:o.slice(0,-1).join(", "),last:o[o.length-1]})}function Ut(o,r,e,t){let s=new Set,n=[];for(let a of e.people){let d=a.user_id?"u:"+a.user_id:"g:"+(a.guest_id??a.id);s.has(d)||(s.add(d),n.push(a.user_id?ae(r,a.user_id,t):Je(o,a.guest_id)))}return n}function Ga(o,r,e,t){let s=ie(o,e.gathering_id);if(!s)return[];let n={...s,people:s.people.filter(a=>a.user_id!==e.smoked_by)};return Ut(o,r,n,t)}function Qi(o,r){return r.cigar_id?b(o.cigars.get(r.cigar_id)):r.cigar_text||""}function ke(o,r,e){if(e.title)return e.title;let t=e.place_id?r.places.get(e.place_id)?.name:void 0;return t?i("gathering.atPlace",{place:t}):i("gathering.titleDefault",{when:ce(o,e.started_at)})}function Va(o,r){if(!r)return[];let e=Date.now(),t=new Set(o.data.reviews.filter(s=>s.smoked_by===r&&s.gathering_id).map(s=>s.gathering_id));return Be(o).filter(s=>{let n=new Date(s.started_at).getTime();return!t.has(s.id)&&n<=e&&e-n<=24*3600*1e3})}function rr(o,r){return o.people.some(e=>(e.user_id?"u:"+e.user_id:"g:"+e.guest_id)===r)}var xe=o=>!!o.blind&&!o.cigar_id,Ce=o=>!!o?.blind&&!o.blind.revealed_at,Ka=(o,r)=>!!r&&o.created_by===r,Ie=o=>i("blind.number",{number:o});function Ya(o,r){return o.blind?.numbers.find(e=>e.number===r)?.cigar_id??void 0}function Zi(o,r){return xe(r)?i("blind.hiddenName",{number:r.blind.number}):b(o.cigars.get(r.cigar_id??""))}function Ja(o,r,e,t){let s=o.data.reviews.filter(n=>n.cigar_id===r&&n.smoked_by===e&&n.score!=null&&(!n.blind||n.blind.knew)&&(!t||n.gathering_id!==t));return s.length?s.reduce((n,a)=>n+(a.score??0),0)/s.length:null}function nr(o){let{humidor_humidity_7d:r,...e}=o;return e}var or=class extends k{constructor(){super(...arguments);this.userId=null;this._users=[]}static{this.properties={hass:{attribute:!1},userId:{attribute:!1},_users:{state:!0}}}connectedCallback(){super.connectedCallback(),G.users(this.hass).then(e=>this._users=e).catch(()=>{})}render(){return this.userId?ae(this._users,this.userId):u}static{this.styles=$`
    :host {
      display: inline;
    }
  `}};x("vitola-user-name",or);var ar=class extends k{constructor(){super(...arguments);this._users=[]}static{this.properties={hass:{attribute:!1},index:{attribute:!1},cigarId:{attribute:!1},_users:{state:!0}}}connectedCallback(){super.connectedCallback(),G.users(this.hass).then(e=>this._users=e).catch(()=>{})}render(){let e=this.index.settings,t=this.hass.user?.id,s=new Map;for(let d of this.index.reviewsOf(this.cigarId))d.score==null||!d.smoked_by||s.set(d.smoked_by,[...s.get(d.smoked_by)??[],d.score]);let n=Be(this.index).flatMap(d=>d.people.filter(c=>!c.user_id&&c.cigar_id===this.cigarId).map(c=>({g:d,p:c})));if(s.size<2&&!n.length)return u;let a=[...s.entries()].map(([d,c])=>({id:d,avg:c.reduce((h,p)=>h+p,0)/c.length,n:c.length})).sort((d,c)=>c.avg-d.avg);return l`<div class="card">
      ${a.length>1?l`<h3>${i("cigar.byPerson")}</h3>
            ${a.map(d=>l`<div class="line">
                <span class="grow">${ae(this._users,d.id,t)} <span class="muted">· ${i("cigar.reviewCount",{count:d.n})}</span></span>
                <span class="score">${J(e,d.avg)}</span>
              </div>`)}`:u}
      ${n.length?l`<h3>${i("cigar.guestVerdicts")}</h3>
            <p class="muted hint">${i("cigar.guestVerdictsHint")}</p>
            ${n.map(({g:d,p:c})=>l`<div class="line link" @click=${()=>_(this,{view:"gathering",id:d.id})}>
                <span class="grow">${Je(this.index,c.guest_id)} <span class="muted">· ${z(this.hass,d.started_at.slice(0,10))}</span>
                  ${c.note?l`<div class="muted clip">${i("cigar.noteQuote",{note:c.note})}</div>`:u}</span>
                ${c.score!=null?l`<span class="score guest">${J(e,c.score)}</span>`:u}
              </div>`)}`:u}
    </div>`}static{this.styles=[C,$`
      .card > h3:first-child {
        margin-top: 0;
      }
      .hint {
        margin-top: 0;
      }
      .line {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 6px 0;
      }
      .line.link {
        cursor: pointer;
      }
      .clip {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .score.guest {
        background: var(--secondary-background-color);
        color: var(--primary-text-color);
      }
    `]}};x("vitola-cigar-people",ar);var ue={top:10,right:10,bottom:22,left:36};function Qa(o){if(o<=0)return 1;let r=10**Math.floor(Math.log10(o));for(let e of[1,2,2.5,5,10])if(o<=e*r)return e*r;return 10*r}var Za=o=>Math.abs(o)>=1e4?`${Math.round(o/1e3)}k`:Math.abs(o)>=1e3?`${Math.round(o/100)/10}k`:String(Math.round(o*10)/10),lr=class extends k{constructor(){super(...arguments);this.kind="columns";this.points=[];this.dots=[];this.yFormat=Za;this.xFormat=Za;this.joined=!1;this.height=160;this._width=0;this._sel=null}static{this.properties={kind:{},points:{attribute:!1},dots:{attribute:!1},yMin:{attribute:!1},yMax:{attribute:!1},xLabel:{attribute:!1},yFormat:{attribute:!1},xFormat:{attribute:!1},hint:{},joined:{type:Boolean},height:{type:Number},_width:{state:!0},_sel:{state:!0}}}connectedCallback(){super.connectedCallback(),this._observer=new ResizeObserver(e=>{let t=Math.floor(e[0].contentRect.width);t&&t!==this._width&&(this._width=t)}),this._observer.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this._observer?.disconnect()}willUpdate(e){(e.has("points")||e.has("dots"))&&(this._sel=null)}pick(e){this._sel=this._sel===e?null:e}render(){let e=this._sel!=null?(this.kind==="dots"?this.dots[this._sel]?.text:this.points[this._sel]?.text)??"":this.hint??i("stats.tapColumn");return l`<div class="readout ${this._sel!=null?"on":""}" aria-live="polite">${e}</div>
      ${this._width?this.chart():l`<div style="height:${this.height}px"></div>`}`}chart(){let e=this._width,t=this.height,s=Math.max(10,e-ue.left-ue.right),n=t-ue.top-ue.bottom,a=this.kind==="dots"?this.dots.map(y=>y.y):this.points.map(y=>y.value).filter(y=>y!=null),d=this.yMin??0,c=this.yMax??Qa(Math.max(0,...a)),h=c-d||1,p=y=>ue.top+n-(Math.min(c,Math.max(d,y))-d)/h*n,m=[d,d+h/2,c],g=q`${m.map(y=>q`<line class="grid" x1=${ue.left} x2=${e-ue.right} y1=${p(y)} y2=${p(y)}></line>
        <text class="tick" x=${ue.left-6} y=${p(y)+4} text-anchor="end">${this.yFormat(y)}</text>`)}`,f;return this.kind==="dots"?f=this.dotMarks(s,p):f=this.seriesMarks(s,p,d),l`<svg width=${e} height=${t} viewBox="0 0 ${e} ${t}" role="img">
      ${g}${f}
    </svg>`}seriesMarks(e,t,s){let n=this.points.length||1,a=e/n,d=F=>ue.left+a*F+a/2,c=t(s),h=Math.max(1,Math.ceil(38*n/e)),p=this.points.flatMap((F,T)=>F.major?[T]:[]),m=F=>p.length?this.points[F].major||p.every(T=>Math.abs(T-F)>=h)&&(F-p[0])%h===0:(n-1-F)%h===0,g=this.points.map((F,T)=>m(T)?q`<text class="tick" x=${d(T)} y=${this.height-6} text-anchor="middle">${F.label}</text>`:u),f=this._sel,y=this.points.map((F,T)=>q`<rect class="hit" x=${ue.left+a*T} y=${ue.top} width=${a} height=${c-ue.top+4}
        @click=${()=>this.pick(T)}><title>${F.text}</title></rect>`);if(this.kind==="columns"){let F=Math.max(2,Math.min(28,a-2)),T=Math.min(4,F/2),I=this.points.map((O,A)=>{if(!O.value)return u;let S=t(O.value),H=d(A)-F/2,L=Math.max(2,c-S),D=Math.min(T,L),U=`M${H},${c}V${S+D}Q${H},${S} ${H+D},${S}H${H+F-D}Q${H+F},${S} ${H+F},${S+D}V${c}Z`;return q`<path class="mark ${f!=null&&f!==A?"dim":""}" d=${U}></path>`});return q`${I}<line class="axis" x1=${ue.left} x2=${ue.left+e} y1=${c} y2=${c}></line>${g}${y}`}let R=[],M="";this.points.forEach((F,T)=>{if(F.value==null){M&&R.push(M),M="";return}M+=`${M?"L":"M"}${d(T)},${t(F.value)}`}),M&&R.push(M);let N=this.points.map((F,T)=>F.value==null?u:q`<circle class="dot ${f===T?"on":""}" cx=${d(T)} cy=${t(F.value)} r=${f===T?6:4}></circle>`);return q`${R.map(F=>q`<path class="line" d=${F}></path>`)}${N}${g}${y}`}dotMarks(e,t){let s=this.dots.map(p=>p.x),n=Qa(Math.max(0,...s)),a=p=>ue.left+p/n*e,d=[0,n/2,n],c=this._sel,h=this.joined?[...this.dots].sort((p,m)=>p.x-m.x).map((p,m)=>`${m?"L":"M"}${a(p.x)},${t(p.y)}`).join(""):"";return q`
      ${h?q`<path class="line" d=${h}></path>`:u}
      ${d.map((p,m)=>q`<text class="tick" x=${a(p)} y=${this.height-6} text-anchor=${m===0?"start":m===2?"end":"middle"}>${this.xFormat(p)}</text>`)}
      ${this.dots.map((p,m)=>q`<circle class="dot ${c===m?"on":c!=null?"dim":""}" cx=${a(p.x)} cy=${t(p.y)} r=${c===m?7:5}></circle>`)}
      ${this.dots.map((p,m)=>q`<circle class="hit" cx=${a(p.x)} cy=${t(p.y)} r="14" @click=${()=>this.pick(m)}><title>${p.text}</title></circle>`)}`}static{this.styles=$`
    :host {
      display: block;
      margin: 4px 0 8px;
      -webkit-tap-highlight-color: transparent;
    }
    svg {
      display: block;
      overflow: visible;
    }
    .readout {
      font-size: 13px;
      min-height: 18px;
      color: var(--secondary-text-color);
      margin-bottom: 2px;
    }
    .readout.on {
      color: var(--primary-text-color);
      font-weight: 500;
    }
    .grid {
      stroke: var(--divider-color);
      stroke-width: 1;
      stroke-dasharray: 2 3;
    }
    .axis {
      stroke: var(--divider-color);
      stroke-width: 1;
    }
    .tick {
      fill: var(--secondary-text-color);
      font-size: 11px;
      font-family: inherit;
    }
    .mark {
      fill: var(--primary-color);
    }
    .mark.dim,
    .dot.dim {
      opacity: 0.45;
    }
    .line {
      fill: none;
      stroke: var(--primary-color);
      stroke-width: 2;
      stroke-linejoin: round;
      stroke-linecap: round;
    }
    .dot {
      fill: var(--primary-color);
      stroke: var(--ha-card-background, var(--card-background-color, #fff));
      stroke-width: 2;
    }
    .hit {
      fill: transparent;
      cursor: pointer;
    }
  `}};x("vitola-chart",lr);function Qe(o,r){let e=r??Math.max(0,...o.map(t=>t.value));return l`<div class="bars">
    ${o.map(t=>l`<div class="bar-row ${t.click?"link":""}" @click=${t.click??u}>
        <div class="bar-label">${t.label}</div>
        <div class="bar-text">${t.text}</div>
        <svg class="bar" width="100%" height="8" aria-hidden="true">
          <rect class="bar-bg" x="0" y="0" width="100%" height="8" rx="4"></rect>
          ${t.value>0?q`<rect class="bar-fill" x="0" y="0" width="${Math.max(2,e?t.value/e*100:0)}%" height="8" rx="4"></rect>`:u}
        </svg>
      </div>`)}
  </div>`}var dt=$`
  .bars {
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin: 6px 0 4px;
  }
  .bar-row {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    column-gap: 8px;
    row-gap: 3px;
    align-items: baseline;
    font-size: 14px;
  }
  .bar-row.link {
    cursor: pointer;
  }
  .bar-label {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .bar-text {
    color: var(--secondary-text-color);
    font-size: 13px;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }
  svg.bar {
    grid-column: 1 / -1;
    display: block;
  }
  .bar-bg {
    fill: var(--secondary-background-color, rgba(127, 127, 127, 0.15));
  }
  .bar-fill {
    fill: var(--primary-color);
  }
`;var Xi={mine:(o,r)=>o.callWS({type:"vitola/palate",period:r}),cigars:(o,r,e)=>o.callWS({type:"vitola/palate/cigars",cigar_ids:r,mine:e})},qt=o=>new Intl.NumberFormat(Re(),{style:"percent",maximumFractionDigits:0}).format(o);function es(o){let r=se(o.key);return r===o.key?o.label:r}var ts=o=>o.map(ti),is=o=>o.smoked_by??o.created_by,cr=o=>Object.values(o.thirds??{}).some(r=>(r?.flavors??[]).length>0);function ss(o,r){let e=new Set;for(let t of o.data.reviews)t.cigar_id&&cr(t)&&(r==null||is(t)===r)&&e.add(t.cigar_id);return e}var th=420,dr=class extends k{constructor(){super(...arguments);this.axes=[];this.series=[];this.format=e=>String(Math.round(e*100)/100);this._width=0;this._sel=null}static{this.properties={axes:{attribute:!1},series:{attribute:!1},format:{attribute:!1},hint:{},_width:{state:!0},_sel:{state:!0}}}connectedCallback(){super.connectedCallback(),this._observer=new ResizeObserver(e=>{let t=Math.floor(e[0].contentRect.width);t&&t!==this._width&&(this._width=t)}),this._observer.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this._observer?.disconnect()}willUpdate(e){(e.has("axes")||e.has("series"))&&(this._sel=null)}pick(e){this._sel=this._sel===e?null:e}readout(){let e=this._sel;if(e==null)return this.hint??i("palate.tapSpoke");let t=this.series.map(s=>this.series.length>1?`${s.name} ${this.format(s.values[e]??0)}`:this.format(s.values[e]??0));return`${this.axes[e]}: ${t.join(" \xB7 ")}`}render(){return l`<div class="readout ${this._sel!=null?"on":""}" aria-live="polite">${this.readout()}</div>
      ${this._width?this.chart():l`<div style="height:240px"></div>`}
      ${this.series.length>1?l`<div class="legend">
            ${this.series.map((e,t)=>l`<span class="key"
                ><svg width="22" height="10" aria-hidden="true">
                  <line class="swatch s${t}" x1="1" x2="21" y1="5" y2="5"></line></svg
                >${e.name}</span
              >`)}
          </div>`:u}`}chart(){let e=this.axes.length;if(!e)return u;let t=Math.min(this._width,th),s=Math.min(92,Math.max(64,t*.24)),n=Math.max(40,t/2-s),d=Math.round(2*n+2*34),c=t/2,h=d/2,p=Math.max(0,...this.series.flatMap(S=>S.values))||1,m=S=>-Math.PI/2+2*Math.PI*S/e,g=(S,H)=>[c+H*Math.cos(m(S)),h+H*Math.sin(m(S))],f=S=>Array.from({length:e},(H,L)=>g(L,S(L)).map(D=>D.toFixed(1)).join(",")).join(" "),y=[1/3,2/3,1].map(S=>q`<polygon class="ring" points=${f(()=>n*S)}></polygon>`),R=this.axes.map((S,H)=>{let[L,D]=g(H,n);return q`<line class="spoke" x1=${c} y1=${h} x2=${L} y2=${D}></line>`}),M=this._sel,N=this.axes.map((S,H)=>{let[L,D]=g(H,n+10),U=Math.cos(m(H)),W=Math.sin(m(H)),K=U>.3?"start":U<-.3?"end":"middle",ne=S.includes(" / ")?S.split(" / ").map((vt,_t,Cs)=>_t<Cs.length-1?`${vt} /`:vt):[S],pe=13,ft=D+(W>.3?10:W<-.3?-(ne.length-1)*pe-2:4-(ne.length-1)*pe/2);return q`<text class="label ${M===H?"on":""}" x=${L} y=${ft} text-anchor=${K}>
        ${ne.map((vt,_t)=>q`<tspan x=${L} dy=${_t?pe:0}>${vt}</tspan>`)}
      </text>`}),F=this.series.map((S,H)=>q`<polygon class="shape s${H}" points=${f(L=>n*(S.values[L]??0)/p)}></polygon>
        ${S.values.map((L,D)=>{if(!L)return u;let[U,W]=g(D,n*L/p);return q`<circle class="point s${H}" cx=${U} cy=${W} r=${M===D?4.5:3}></circle>`})}`),T=q`<text class="tick" x=${c+4} y=${h-n+12}>${this.format(p)}</text>`,I=Math.PI/e,O=this.axes.map((S,H)=>{let L=m(H)-I,D=m(H)+I,U=n+24,W=`M${c},${h}L${c+U*Math.cos(L)},${h+U*Math.sin(L)}A${U},${U} 0 0 1 ${c+U*Math.cos(D)},${h+U*Math.sin(D)}Z`;return q`<path class="hit" d=${W} @click=${()=>this.pick(H)}><title>${S}</title></path>`}),A=M!=null?(()=>{let[S,H]=g(M,n);return q`<line class="spoke on" x1=${c} y1=${h} x2=${S} y2=${H}></line>`})():u;return l`<svg width=${t} height=${d} viewBox="0 0 ${t} ${d}" role="img" aria-label=${this.axes.join(", ")}>
      ${y}${R}${A}${F}${N}${T}${O}
    </svg>`}static{this.styles=$`
    :host {
      display: block;
      margin: 4px 0 8px;
      -webkit-tap-highlight-color: transparent;
    }
    svg {
      display: block;
      margin: 0 auto;
      overflow: visible;
    }
    .readout {
      font-size: 13px;
      min-height: 18px;
      color: var(--secondary-text-color);
      margin-bottom: 2px;
    }
    .readout.on {
      color: var(--primary-text-color);
      font-weight: 500;
    }
    .ring {
      fill: none;
      stroke: var(--divider-color);
      stroke-width: 1;
      stroke-dasharray: 2 3;
    }
    .spoke {
      stroke: var(--divider-color);
      stroke-width: 1;
    }
    .spoke.on {
      stroke: var(--primary-text-color);
      opacity: 0.5;
    }
    .label {
      fill: var(--secondary-text-color);
      font-size: 12px;
      font-family: inherit;
    }
    .label.on {
      fill: var(--primary-text-color);
      font-weight: 500;
    }
    .tick {
      fill: var(--secondary-text-color);
      font-size: 10px;
      font-family: inherit;
    }
    .shape {
      stroke-width: 2;
      stroke-linejoin: round;
    }
    .shape.s0 {
      fill: var(--primary-color);
      fill-opacity: 0.22;
      stroke: var(--primary-color);
    }
    .shape.s1 {
      fill: var(--accent-color, #ff9800);
      fill-opacity: 0.12;
      stroke: var(--accent-color, #ff9800);
      stroke-dasharray: 5 4;
    }
    .point.s0 {
      fill: var(--primary-color);
    }
    .point.s1 {
      fill: var(--accent-color, #ff9800);
    }
    .hit {
      fill: transparent;
      cursor: pointer;
    }
    .legend {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 4px 16px;
      font-size: 13px;
      margin-top: 4px;
    }
    .key {
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }
    .swatch {
      stroke-width: 3;
      stroke-linecap: round;
    }
    .swatch.s0 {
      stroke: var(--primary-color);
    }
    .swatch.s1 {
      stroke: var(--accent-color, #ff9800);
      stroke-dasharray: 5 4;
      stroke-linecap: butt;
    }
  `}};x("vitola-radar",dr);function B(o,r,e,t={}){let s=t.label??(a=>Et(String(a))),n=t.clearable??!0;return l`<div class="segmented" role="group">
    ${o.map(a=>l`<button
        type="button"
        aria-pressed=${a===r?"true":"false"}
        @click=${()=>e(a===r&&n?null:a)}
      >
        ${s(a)}
      </button>`)}
  </div>`}var ih=5,hr=class extends k{constructor(){super(...arguments);this._whose="all";this._compareId="";this._profiles={};this._groups=[];this._error="";this._asked=0}static{this.properties={hass:{attribute:!1},index:{attribute:!1},cigarId:{attribute:!1},_whose:{state:!0},_compareId:{state:!0},_profiles:{state:!0},_groups:{state:!0},_error:{state:!0}}}willUpdate(e){e.has("cigarId")&&e.get("cigarId")!==void 0&&(this._compareId="",this._whose="all"),this._whose==="mine"&&!this.choices().both&&(this._whose="all"),this._compareId&&!this.candidates().some(t=>t.id===this._compareId)&&(this._compareId="")}updated(e){["index","cigarId","_whose","_compareId"].some(t=>e.has(t))&&this.load()}choices(){let e=this.hass.user?.id??null,t=this.index.reviewsOf(this.cigarId).filter(cr),s=t.some(a=>is(a)===e),n=t.some(a=>is(a)!==e);return{any:t.length>0,both:s&&n}}get mine(){return this._whose==="mine"}async load(){if(!this.choices().any)return;let e=[this.cigarId,...this._compareId?[this._compareId]:[]],t=++this._asked;try{let s=await Xi.cigars(this.hass,e,this.mine);if(t!==this._asked)return;this._profiles=s.cigars,this._groups=s.groups,this._error=""}catch(s){t===this._asked&&(this._error=w(s))}}candidates(){let e=ss(this.index,this.mine?this.hass.user?.id??null:void 0);return e.delete(this.cigarId),[...e].map(t=>({id:t,name:b(this.index.cigars.get(t))})).sort((t,s)=>t.name.localeCompare(s.name))}render(){let e=this.choices();if(!e.any)return u;let t=this._profiles[this.cigarId],s=this._compareId?this._profiles[this._compareId]:void 0;return l`<div class="card">
      <h3>${i("palate.cigarProfile")}</h3>
      ${e.both?l`<div class="pickers">
            ${B(["all","mine"],this._whose,n=>n&&(this._whose=n),{clearable:!1,label:n=>n==="mine"?i("palate.mine"):i("palate.everyone")})}
          </div>`:u}
      ${this._error?l`<div class="error-box">${this._error}</div>`:u}
      ${t?this.renderProfile(t,s):this._error?u:l`<p class="muted">${i("common.loading")}</p>`}
    </div>`}renderProfile(e,t){if(!e.reviews)return l`<p class="muted">${i("palate.noneMine")}</p>`;let n=[{name:b(this.index.cigars.get(this.cigarId)),values:e.vector}];t&&n.push({name:b(this.index.cigars.get(this._compareId)),values:t.vector});let a=n.some(c=>c.values.some(h=>h>0)),d=this.candidates();return l`<p class="muted sub">${this.mine?i("palate.fromSmokes",{count:e.reviews}):i("palate.cigarFromSmokes",{count:e.reviews})} ${i("palate.cigarWeighting")}</p>
      ${a?l`<vitola-radar .axes=${ts(this._groups)} .series=${n} .format=${qt}></vitola-radar>`:u}
      ${Qe(e.tags.slice(0,ih).map(c=>({label:es(c),value:c.share,text:`${qt(c.share)} \xB7 ${i("palate.smokes",{count:c.reviews})}`})))}
      ${e.other>0?l`<p class="muted note">${i("palate.ownTagsNote")}</p>`:u}
      ${d.length?l`<div class="compare">
            <select
              aria-label=${i("palate.compareWith")}
              .value=${this._compareId}
              @change=${c=>this._compareId=c.target.value}
            >
              <option value="" ?selected=${!this._compareId}>${i("palate.compareWith")}</option>
              ${d.map(c=>l`<option value=${c.id} ?selected=${c.id===this._compareId}>${c.name}</option>`)}
            </select>
            ${this._compareId?l`<button class="link" @click=${()=>this._compareId=""}>${i("palate.stopComparing")}</button>`:u}
          </div>`:u}`}static{this.styles=[C,dt,$`
      .sub {
        margin: 0 0 8px;
      }
      .pickers {
        margin: 4px 0 8px;
      }
      .note {
        font-size: 13px;
        margin: 8px 0 0;
      }
      .compare {
        display: flex;
        align-items: center;
        gap: 12px;
        margin-top: 12px;
      }
      .compare select {
        flex: 1;
        min-width: 0;
      }
      .compare button {
        white-space: nowrap;
      }
    `]}};x("vitola-cigar-palate",hr);function Xa(o){let r=ss(o);return[...o.cigars.values()].filter(e=>r.has(e.id)||e.wrapper||e.strength||e.country_of_origin).map(e=>({id:e.id,name:b(e)})).sort((e,t)=>e.name.localeCompare(t.name))}var rs="vitola-pick-like";function el(o,r){sessionStorage.setItem(rs,r),_(o,{view:"pick"})}var ur=class extends k{constructor(){super(...arguments);this.value=null}static{this.properties={index:{attribute:!1},value:{attribute:!1}}}choose(e){this.dispatchEvent(new CustomEvent("like-changed",{detail:e||null}))}render(){let e=Xa(this.index);return e.length?l`<h3>${i("like.question")}</h3>
      <select aria-label=${i("like.question")} @change=${t=>this.choose(t.target.value)}>
        <option value="" ?selected=${!this.value}>${i("like.anyCigar")}</option>
        ${e.map(t=>l`<option value=${t.id} ?selected=${t.id===this.value}>${t.name}</option>`)}
      </select>
      <span class="muted hint">${i("like.questionHint")}</span>`:u}static{this.styles=[C,$`
      select {
        width: 100%;
        min-height: 40px;
      }
      .hint {
        display: block;
        font-size: 13px;
        margin-top: 4px;
      }
    `]}};x("vitola-pick-like",ur);var sh=24*3600,rh=12*3600*1e3,pr=new Map;function Gt(o,r,e){let t=`/api/vitola/photos/${r}${e==="thumb"?"/thumb":""}`,s=pr.get(t);if(s&&Date.now()-s.at<rh)return s.url;let n=o.callWS({type:"auth/sign_path",path:t,expires:sh}).then(a=>a.path);return n.catch(()=>pr.delete(t)),pr.set(t,{at:Date.now(),url:n}),n}var nh=/image\/avif/i,oh=15*1024*1024;async function vr(o){if(!nh.test(o.type)&&o.size<=oh)return o;try{return await ah(o)}catch{return o}}async function ah(o){let r=await createImageBitmap(o),e=Math.min(1,3e3/Math.max(r.width,r.height)),t=document.createElement("canvas");return t.width=Math.round(r.width*e),t.height=Math.round(r.height*e),t.getContext("2d").drawImage(r,0,0,t.width,t.height),new Promise((s,n)=>t.toBlob(a=>a?s(a):n(new Error(i("photos.couldNotRead"))),"image/jpeg",.9))}var tl="600px",il=new WeakMap,ns;function lh(o,r){if(typeof IntersectionObserver>"u")return r();ns??=new IntersectionObserver(e=>{for(let t of e)t.isIntersecting&&(ns.unobserve(t.target),il.get(t.target)?.())},{rootMargin:tl,scrollMargin:tl}),il.set(o,r),ns.observe(o)}var mr=class extends k{constructor(){super(...arguments);this.size="thumb";this._src="";this._full="";this._near=!1;this._loaded=""}static{this.properties={hass:{attribute:!1},photoId:{attribute:!1},size:{},_src:{state:!0},_full:{state:!0},_near:{state:!0}}}connectedCallback(){super.connectedCallback(),this._near||lh(this,()=>this._near=!0)}disconnectedCallback(){super.disconnectedCallback(),ns?.unobserve(this)}willUpdate(){this._near&&this.photoId&&this._loaded!==this.photoId&&(this._loaded=this.photoId,this._src="",Gt(this.hass,this.photoId,this.size).then(e=>this._src=e).catch(()=>{}))}async open(){this._full=await Gt(this.hass,this.photoId,"full")}render(){return l`
      ${this._src?l`<img src=${this._src} alt="" loading="lazy" @click=${this.open} />`:l`<div class="blank"></div>`}
      ${this._full?l`<div class="lightbox" @click=${()=>this._full=""}><img src=${this._full} alt="" /></div>`:u}
    `}static{this.styles=$`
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
  `}};x("vitola-photo",mr);var gr=class extends k{constructor(){super(...arguments);this.photoIds=[];this._at=0}static{this.properties={hass:{attribute:!1},photoIds:{attribute:!1},_at:{state:!0}}}get strip(){return this.renderRoot.querySelector(".strip")}scrolled(){let e=this.strip;e?.clientWidth&&(this._at=Math.round(Math.abs(e.scrollLeft)/e.clientWidth))}step(e){let t=this.strip;t?.scrollBy({left:e*t.clientWidth,behavior:"smooth"})}render(){let e=this.photoIds;if(!e.length)return u;let t=e.length>1;return l`
      <div class="strip" @scroll=${this.scrolled}>
        ${e.map(s=>l`<vitola-photo size="full" .hass=${this.hass} .photoId=${s}></vitola-photo>`)}
      </div>
      ${t?l`<span class="count" aria-hidden="true">${this._at+1} / ${e.length}</span>
            ${this._at>0?l`<button class="step back" aria-label=${i("photos.previous")} @click=${()=>this.step(-1)}>‹</button>`:u}
            ${this._at<e.length-1?l`<button class="step on" aria-label=${i("photos.next")} @click=${()=>this.step(1)}>›</button>`:u}`:u}
      <div class="corner"><slot name="corner"></slot></div>
    `}static{this.styles=$`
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
  `}};x("vitola-hero",gr);var fr=class extends k{constructor(){super(...arguments);this.photoIds=[];this.kind="smoke";this.editable=!1;this.max=0;this.addLabel="";this._busy=0;this._error=""}static{this.properties={hass:{attribute:!1},photoIds:{attribute:!1},kind:{},editable:{type:Boolean},max:{type:Number},addLabel:{},_busy:{state:!0},_error:{state:!0}}}emit(e){this.photoIds=e,this.dispatchEvent(new CustomEvent("photos-changed",{detail:e}))}async picked(e){let t=e.target,s=[...t.files??[]];this.max&&(s=s.slice(0,Math.max(0,this.max-this.photoIds.length))),t.value="",this._error="";for(let n of s){this._busy++;try{let a=await E.upload(this.hass,await vr(n),this.kind,n.name);this.emit([...this.photoIds,a.id])}catch(a){this._error=w(a)}finally{this._busy--}}}render(){return!this.editable&&!this.photoIds.length?u:l`
      <div class="grid">
        ${this.photoIds.map(e=>l`<div class="cell">
            <vitola-photo .hass=${this.hass} .photoId=${e}></vitola-photo>
            ${this.editable?l`<button class="remove" aria-label=${i("photos.removePhoto")} @click=${()=>this.emit(this.photoIds.filter(t=>t!==e))}>✕</button>`:u}
          </div>`)}
        ${this._busy?l`<div class="cell busy muted">${i("photos.uploading")}</div>`:u}
        ${this.editable&&!(this.max&&this.photoIds.length+this._busy>=this.max)?l`<label class="cell add">
              <input type="file" accept="image/*" ?multiple=${this.max!==1} @change=${this.picked} />
              <svg viewBox="0 0 24 24"><path d="M4,4H7L9,2H15L17,4H20A2,2 0 0,1 22,6V18A2,2 0 0,1 20,20H4A2,2 0 0,1 2,18V6A2,2 0 0,1 4,4M12,7A5,5 0 0,0 7,12A5,5 0 0,0 12,17A5,5 0 0,0 17,12A5,5 0 0,0 12,7M12,9A3,3 0 0,1 15,12A3,3 0 0,1 12,15A3,3 0 0,1 9,12A3,3 0 0,1 12,9Z" /></svg>
              <span>${this.addLabel||i("photos.addPhoto")}</span>
            </label>`:u}
      </div>
      ${this._error?l`<div class="error-box">${this._error}</div>`:u}
    `}static{this.styles=[C,$`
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
    `]}};x("vitola-photos",fr);var ch=5,_r=class extends k{constructor(){super(...arguments);this._error="";this._asked=0}static{this.properties={hass:{attribute:!1},index:{attribute:!1},cigarId:{attribute:!1},_result:{state:!0},_error:{state:!0}}}updated(e){(e.has("index")||e.has("cigarId"))&&this.load()}async load(){let e=++this._asked;try{let t=await this.hass.callWS({type:"vitola/suggest",like_cigar_id:this.cigarId,limit:ch});if(e!==this._asked)return;this._result=t,this._error=""}catch(t){e===this._asked&&(this._error=w(t))}}render(){if(this._error)return l`<div class="card"><h3>${i("like.title")}</h3><div class="error-box">${this._error}</div></div>`;let e=this._result;return!e||!e.in_stock||!e.like?.comparable?u:l`<div class="card">
      <h3>${i("like.title")}</h3>
      ${e.suggestions.length?e.suggestions.map(t=>this.renderRow(t)):l`<p class="muted">${i("like.nothingAlike")}</p>`}
      <p class="muted note">${i("like.howAlike")}</p>
      <div class="actions">
        <button class="link" @click=${()=>el(this,this.cigarId)}>${i("like.askPicker")}</button>
      </div>
    </div>`}renderRow(e){let t=[e.humidor,e.shelf,e.compartment].filter(Boolean).join(" \xB7 "),s=()=>_(this,{view:"cigar",id:e.cigar_id}),n=this.index.cigars.get(e.cigar_id);return l`<div class="row like" role="button" tabindex="0" @click=${s} @keydown=${a=>a.key==="Enter"&&s()}>
      ${e.photo_id?l`<vitola-photo class="thumb" .hass=${this.hass} .photoId=${e.photo_id}></vitola-photo>`:l`<span class="thumb blank"></span>`}
      <div class="grow">
        <div class="name">${n?b(n):e.cigar}</div>
        ${e.like_reason?l`<div class="why">${le(e.like_reason)}</div>`:u}
        <div class="muted">${t}</div>
      </div>
    </div>`}static{this.styles=[C,$`
      .like {
        display: flex;
        gap: 12px;
        align-items: flex-start;
        padding: 8px 0;
        cursor: pointer;
        border-bottom: 1px solid var(--divider-color);
      }
      .like:last-of-type {
        border-bottom: none;
      }
      .thumb {
        width: 44px;
        height: 44px;
        flex: none;
        pointer-events: none;
        border-radius: 8px;
        overflow: hidden;
      }
      .thumb.blank {
        background: var(--secondary-background-color);
      }
      .name {
        font-weight: 500;
      }
      .why {
        margin: 2px 0;
      }
      .note {
        font-size: 13px;
        margin: 12px 0 0;
      }
      .actions {
        margin-top: 4px;
      }
    `]}};x("vitola-cigar-like",_r);var os=["high","normal","low"],ze={add:(o,r,e={})=>o.callWS({type:"vitola/wishlist/add",...r,values:e}),update:(o,r,e)=>o.callWS({type:"vitola/wishlist/update",entry_id:r,values:e}),remove:(o,r)=>o.callWS({type:"vitola/wishlist/remove",entry_id:r}),restore:(o,r)=>o.callWS({type:"vitola/wishlist/restore",entry_id:r})},br=o=>o.data.wishlist??[],ui=(o,r)=>br(o).find(e=>e.cigar_id===r&&!e.bought_on);var yr=class extends k{constructor(){super(...arguments);this.offer=!1;this._busy=!1;this._error=""}static{this.properties={hass:{attribute:!1},index:{attribute:!1},cigarId:{attribute:!1},offer:{type:Boolean},_busy:{state:!0},_error:{state:!0}}}async run(e){this._busy=!0,this._error="";try{await e()}catch(t){this._error=w(t)}finally{this._busy=!1}}render(){let e=ui(this.index,this.cigarId);if(this.index.readOnly&&!e)return u;let t=()=>_(this,{view:"wishlist"}),s=e?l`<span class="grow">
            <span class="heart on" aria-hidden="true">♥</span>
            <a href="#" class="plain" @click=${n=>(n.preventDefault(),t())}>${i("wishlist.onTheWishlist")}</a>
          </span>
          ${this.offer||this.index.readOnly?u:l`<button class="link" ?disabled=${this._busy} @click=${()=>this.run(()=>ze.remove(this.hass,e.id))}>
                ${i("common.remove")}
              </button>`}`:l`<span class="grow"></span>
          <button ?disabled=${this._busy} @click=${()=>this.run(()=>ze.add(this.hass,{cigar_id:this.cigarId}))}>
            <span class="heart" aria-hidden="true">♡</span> ${i("wishlist.addToWishlist")}
          </button>`;return l`<div class="row">${s}</div>
      ${this._error?l`<div class="error-box">${this._error}</div>`:u}`}static{this.styles=[C,$`
      .heart {
        color: var(--error-color, #db4437);
      }
      .heart.on {
        margin-right: 4px;
      }
      a.plain {
        text-decoration: none;
      }
    `]}};x("vitola-wishlist-toggle",yr);var wr=class extends k{constructor(){super(...arguments);this._open=null;this._error="";this._busy=!1;this._moveTo={humidorId:"",shelf:"",compartment:"",quantity:1};this._giveTo="";this._confirmSmoke=null;this._smoked=null;this._startPlace="";this._ratings=!1;this._startFromLocation=!1;this._rested=[];this._restedKey="";this.deleteCigar=()=>{confirm(i("cigar.confirmDeleteCigar"))&&this.run(async()=>{await E.remove(this.hass,"cigar",this.cigarId),V(this)})}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},cigarId:{attribute:!1},_open:{state:!0},_error:{state:!0},_busy:{state:!0},_moveTo:{state:!0},_giveTo:{state:!0},_confirmSmoke:{state:!0},_smoked:{state:!0},_rested:{state:!0},_startPlace:{state:!0},_ratings:{state:!0},_startFromLocation:{state:!0}}}willUpdate(e){if(!e.has("index")&&!e.has("cigarId"))return;let t=this.index.data.purchases.filter(d=>d.cigar_id===this.cigarId),s=new Set(t.map(d=>d.id)),n=JSON.stringify([this.cigarId,t.map(d=>[d.id,d.into_humidor_on,d.received_on]),this.index.data.holdings.filter(d=>s.has(d.purchase_id)).map(d=>d.humidor_id),this.index.data.humidors.map(d=>[d.id,d.humidity_entity,d.temperature_entity,d.calibrations?.length??0])]);if(n===this._restedKey)return;this._restedKey=n;let a=this.cigarId;Dt.purchases(this.hass,a).then(d=>{a===this.cigarId&&(this._rested=d.purchases)}).catch(()=>this._rested=[])}renderRested(e){return this._rested.filter(t=>t.purchase_id===e).map(t=>{let s=[t.humidity,t.temperature].filter(h=>h&&h.status==="ok"&&h.average!=null);if(!s.length)return u;let n=this.index.humidors.get(t.humidor_id),a=s.map(h=>h.data_from).sort().pop(),d=s.map(h=>Z(h.average,h.unit)),c={humidor:n?.name??i("cigar.aHumidor"),values:d.length>1?i("cigar.valuesAnd",{first:d[0],second:d[1]}):d[0],date:zi(this.hass,a)};return l`<div class="muted rested">
          ${Ys(a,t.since,24)?i("cigar.restedInSince",c):i("cigar.restedIn",c)}
        </div>`})}async run(e){this._busy=!0,this._error="";try{await e(),this._open=null}catch(t){this._error=w(t)}finally{this._busy=!1}}render(){let e=this.index.cigars.get(this.cigarId);if(!e)return st(this,i("cigar.goneTitle"),i("cigar.goneText"));let t=this.index.holdingsOf(e.id),s=t.reduce((h,p)=>h+p.quantity,0),n=new Set(t.map(h=>h.purchase_id)),a=Vi([...n].map(h=>he(this.index.purchases.get(h)))),d=this.index.data.purchases.filter(h=>h.cigar_id===e.id).sort((h,p)=>(p.received_on??p.created_at).localeCompare(h.received_on??h.created_at)),c=[[i("cigar.specShape"),[P("shape",e.shape),e.box_pressed?i("common.boxPressed"):""].filter(Boolean).join(", ")],[i("cigar.specCap"),P("cap",e.cap)],[i("cigar.specSize"),me(this.hass,e)],[i("cigar.specWrapper"),e.wrapper],[i("cigar.specBinder"),e.binder],[i("cigar.specFiller"),e.filler.join(", ")],[i("cigar.specOrigin"),e.country_of_origin],[i("cigar.specStrength"),P("strength",e.strength)]].filter(([,h])=>h);return l`
      <div class="card">
        ${e.photo_ids.length?l`<vitola-hero .hass=${this.hass} .photoIds=${e.photo_ids}></vitola-hero>`:u}
        <div class="row">
          ${e.band_photo_id?l`<vitola-photo class="band" .hass=${this.hass} .photoId=${e.band_photo_id}></vitola-photo>`:u}
          <div class="grow">
            <h2>${b(e)}</h2>
            <span class="muted">${i("cigar.inStock",{count:s})}${e.low_stock_threshold!=null&&s<=e.low_stock_threshold?l` · <span class="bad">${i("cigar.low")}</span>`:u}</span>
            ${Ye(a)}
            ${s?l`<div class="muted">${Oa(Na(this.index.data,e.id))}</div>`:u}
          </div>
          ${this.index.readOnly?u:l`<button class="link" @click=${()=>_(this,{view:"cigar-form",id:e.id})}>${i("common.edit")}</button>`}
        </div>
        ${this.renderScores(e)}
        ${c.length?l`<dl>${c.map(([h,p])=>l`<dt>${h}</dt><dd>${p}</dd>`)}</dl>`:u}
        <vitola-cigar-scale .hass=${this.hass} .index=${this.index} .cigarId=${e.id}></vitola-cigar-scale>
        ${e.notes?l`<p class="notes">${e.notes}</p>`:u}
        <vitola-wishlist-toggle class="wish" .hass=${this.hass} .index=${this.index} .cigarId=${e.id}></vitola-wishlist-toggle>
      </div>

      ${this._error?l`<div class="error-box">${this._error}</div>`:u}
      ${this._smoked?l`<div class="card row smoked">
            <span class="grow">${i("cigar.oneTakenOut")}</span>
            <button class="primary" @click=${()=>_(this,{view:"review-form",purchaseId:this._smoked.purchaseId,humidorId:this._smoked.humidorId})}>
              ${i("cigar.reviewIt")}
            </button>
          </div>`:u}

      <div class="card">
        <div class="row">
          <h3 class="grow">${i("cigar.whereItIs")}</h3>
          ${this.index.readOnly?u:l`<button class="link" @click=${()=>_(this,{view:"purchase",cigarId:e.id})}>${i("cigar.addMore")}</button>`}
        </div>
        ${t.length?t.map(h=>this.renderHolding(h)):l`<p class="muted">${i("cigar.noneLeft")}</p>`}
      </div>

      ${this.renderReviews(e.id)}
      <vitola-cigar-people .hass=${this.hass} .index=${this.index} .cigarId=${e.id}></vitola-cigar-people>
      <vitola-cigar-palate .hass=${this.hass} .index=${this.index} .cigarId=${e.id}></vitola-cigar-palate>
      <vitola-cigar-like .hass=${this.hass} .index=${this.index} .cigarId=${e.id}></vitola-cigar-like>

      <div class="card">
        <h3>${i("cigar.purchases")}</h3>
        ${d.map(h=>{let p=h.store_id?this.index.stores.get(h.store_id):void 0,m=h.price_total!=null?h.price_total/h.quantity:null;return l`<div class="purchase">
            <div class="row">
              <span class="grow">
                ${h.quantity} × ${P("packaging",h.packaging)}${p?l` · ${p.name}`:u}
                ${n.has(h.id)?Ye(he(h)):u}
              </span>
              <span>${re(this.hass,h.price_total,h.currency)}</span>
            </div>
            <div class="muted">
              ${z(this.hass,h.received_on??h.ordered_on??h.created_at.slice(0,10))}
              ${m!=null?l` · ${i("cigar.eachPrice",{price:re(this.hass,m,h.currency)})}`:u}
              ${h.smoked_count?l` · ${i("cigar.smokedCount",{count:h.smoked_count})}`:u}
              ${h.given_away_count?l` · ${dh(h)}`:u}
              ${h.written_off_count?l` · ${i("cigar.writtenOffCount",{count:h.written_off_count})}`:u}
              ${h.order_id?l` · ${hh(this.index,h)}`:u}
              ${h.box_code?l` · ${i("cigar.boxCode",{code:h.box_code})}`:u}
              ${h.aging_goal?l` · ${i("cigar.restGoal",{goal:oe(h.aging_goal,h.aging_goal_unit)})}`:u}
              ${h.product_url?l` · <a href=${h.product_url} target="_blank" rel="noreferrer">${i("cigar.link")}</a>`:u}
            </div>
            ${this.renderRested(h.id)}
            ${this.index.readOnly?u:l`<div class="actions small">
                  <button class="link" @click=${()=>_(this,{view:"purchase-edit",id:h.id})}>${i("common.edit")}</button>
                  <button class="link danger" ?disabled=${this._busy} @click=${()=>this.deletePurchase(h.id,h.quantity)}>
                    ${i("cigar.deletePurchase")}
                  </button>
                </div>`}
          </div>`})}
      </div>
      ${!d.length&&!this.index.reviewsOf(e.id).length&&!this.index.readOnly?l`<div class="actions">
            <button class="danger" @click=${this.deleteCigar}>${i("cigar.deleteCigar")}</button>
          </div>`:u}
    `}renderHolding(e){let t=this.index.humidors.get(e.humidor_id),s=this.index.purchases.get(e.purchase_id),n=this._open?.holdingId===e.id?this._open.action:null;return l`<div class="holding">
      <div class="row">
        <div class="grow">
          <div>${t?.name??"?"}${e.shelf?l` · ${_e(e.shelf,e.compartment)}`:u}</div>
          <div class="muted">${Ye(he(s))} ${Gi(this.hass,s)}</div>
        </div>
        <span class="count">${e.quantity}</span>
      </div>
      <div class="row wrap buttons">
        <button class="primary" ?disabled=${this._busy} @click=${()=>this.toggle(e,"start")}>${i("cigar.startSmoke")}</button>
        <button ?disabled=${this._busy} @click=${()=>_(this,{view:"review-form",holdingId:e.id})}>
          ${i("cigar.smokeAndReview")}
        </button>
        <button class="smoke-one" ?disabled=${this._busy} @click=${()=>this.smoke(e)}>
          ${this._confirmSmoke===e.id?i("cigar.confirm"):i("cigar.smokeOne")}
        </button>
        ${this.index.readOnly?u:l`<button ?disabled=${this._busy} @click=${()=>this.toggle(e,"move")}>${i("cigar.move")}</button>
              <button ?disabled=${this._busy} @click=${()=>this.toggle(e,"give")}>${i("cigar.giveAway")}</button>
              <button ?disabled=${this._busy} @click=${()=>this.toggle(e,"count")}>${i("cigar.fixCount")}</button>`}
      </div>
      ${n==="start"?this.renderStart(e):u}
      ${n==="move"?this.renderMove(e):u}
      ${n==="give"?this.renderGive(e):u}
      ${n==="count"?this.renderCount(e):u}
    </div>`}smoke(e){if(window.clearTimeout(this._confirmTimer),this._confirmSmoke!==e.id){this._confirmSmoke=e.id,this._confirmTimer=window.setTimeout(()=>this._confirmSmoke=null,4e3);return}this._confirmSmoke=null,this.run(async()=>{await E.takeOut(this.hass,e.id,1,"smoked"),this._smoked={purchaseId:e.purchase_id,humidorId:e.humidor_id}})}renderScores(e){let t=this.index.reviewsOf(e.id),s=this.index.averageScore(t),n=t.filter(c=>c.score!=null&&c.cigar_id).length,a=Da(e),d=[...e.published_ratings??[]].map((c,h)=>({r:c,i:h})).sort((c,h)=>(h.r.year??0)-(c.r.year??0)||h.i-c.i);return l`${Ba(this.index.settings,e,s,n)}
      ${a?l`<button class="link earlier" aria-expanded=${this._ratings?"true":"false"} @click=${()=>this._ratings=!this._ratings}>
            ${a}
          </button>`:u}
      ${a&&this._ratings?l`<table class="ratings">
            <caption class="muted">${i("common.publishedHistory")}</caption>
            <tbody>
              ${d.map(({r:c})=>l`<tr><td>${c.score}</td><td>${c.source}</td><td>${c.year??""}</td></tr>`)}
            </tbody>
          </table>`:u}`}renderReviews(e){let t=this.index.reviewsOf(e),s=this.index.averageScore(t),n=this.index.settings;return l`<div class="card">
      <div class="row title-row">
        <h3 class="grow">
          ${i("cigar.reviews")}${s!=null?l` <span class="muted normal">· ${i("cigar.averageScore",{score:J(n,s)})}</span>`:u}
        </h3>
        ${t.length?l`<button class="link" @click=${()=>_(this,{view:"share",cigarId:e})}>${i("cigar.share")}</button>`:u}
        ${t.length>=2?l`<button class="link" @click=${()=>_(this,{view:"compare",cigarId:e})}>${i("compare.open")}</button>`:u}
        <button class="link" @click=${()=>_(this,{view:"review-form",cigarId:e})}>${i("cigar.logOne")}</button>
      </div>
      ${t.length?t.map(a=>l`<div class="review" @click=${()=>_(this,{view:"review",id:a.id})}>
              <div class="grow">
                <div>${a.favorite?l`<span class="star">★</span> `:u}${z(this.hass,a.started_at.slice(0,10))}${a.place_id?l` · ${this.index.places.get(a.place_id)?.name??""}`:u}${a.smoked_by?l` · <vitola-user-name .hass=${this.hass} .userId=${a.smoked_by}></vitola-user-name>`:u}</div>
                ${a.summary?l`<div class="muted clip">${a.summary}</div>`:u}
              </div>
              ${a.score!=null?l`<span class="score">${J(n,a.score)}</span>`:u}
            </div>`):l`<p class="muted">${i("cigar.notSmokedYet")}</p>`}
    </div>`}moveTarget(e){let t=this.index.humidors.get(e.humidor_id),s=(t?.shelves??[]).flatMap(c=>[{shelf:c,compartment:""},...ci(t,c).map(h=>({shelf:c,compartment:h}))]),n=c=>c.shelf===(e.shelf??"")&&c.compartment===(e.compartment??""),a=s.find(c=>c.shelf===e.shelf&&!n(c))??s.find(c=>!n(c));if(a)return{humidorId:e.humidor_id,...a};let d=this.index.data.humidors.find(c=>!c.archived&&c.id!==e.humidor_id);return d?{humidorId:d.id,shelf:"",compartment:""}:{humidorId:e.humidor_id,shelf:"",compartment:""}}toggle(e,t){if(this._open?.holdingId===e.id&&this._open.action===t){this._open=null;return}this._open={holdingId:e.id,action:t};let s=t==="move"?this.moveTarget(e):{humidorId:e.humidor_id,shelf:e.shelf??"",compartment:e.compartment??""};this._moveTo={...s,quantity:t==="give"?1:e.quantity},this._giveTo="",this._startPlace=this.index.defaultPlace(this.hass.user?.id)?.id??"",this._startFromLocation=!1,t==="start"&&this.index.settings.use_location&&this.suggestStartPlace(e.id)}async suggestStartPlace(e){let t=this._startPlace;try{let s=await E.where(this.hass);if(!(this._open?.holdingId===e&&this._open.action==="start")||this._startPlace!==t||!s.place_id||!this.index.places.has(s.place_id))return;this._startPlace=s.place_id,this._startFromLocation=!0}catch{}}renderStart(e){let t=this.index.sessionsFor(this.hass.user?.id).find(s=>s.smoked_by===this.hass.user?.id);return t?l`<div class="drawer row">
        <span class="grow">${i("cigar.smokeGoing",{name:b(this.index.cigars.get(t.cigar_id))})}</span>
        <button class="primary" @click=${()=>_(this,{view:"smoke",id:t.id})}>${i("cigar.openIt")}</button>
      </div>`:l`<div class="drawer fields">
      <label class="field">
        ${i("cigar.where")}
        <select
          @change=${s=>{this._startPlace=s.target.value,this._startFromLocation=!1}}
        >
          <option value="" ?selected=${!this._startPlace}>${i("common.notSet")}</option>
          ${this.index.data.places.map(s=>l`<option value=${s.id} ?selected=${s.id===this._startPlace}>${s.name}</option>`)}
        </select>
        ${this._startFromLocation?l`<span class="muted">${i("where.fromLocation")}</span>`:u}
      </label>
      <p class="muted wide">${i("cigar.startHint")}</p>
      <div class="actions wide">
        <button
          class="primary"
          ?disabled=${this._busy}
          @click=${()=>this.run(async()=>{let s=await E.smokeStart(this.hass,{holding_id:e.id,place_id:this._startPlace||null});_(this,{view:"smoke",id:s.id})})}
        >
          ${i("cigar.start")}
        </button>
      </div>
    </div>`}renderMove(e){let t=this.index.humidors.get(this._moveTo.humidorId);return l`<div class="drawer fields">
      <label class="field">
        ${i("cigar.toHumidor")}
        <select @change=${s=>this._moveTo={...this._moveTo,humidorId:s.target.value,shelf:"",compartment:""}}>
          ${this.index.shownHumidors().map(s=>l`<option value=${s.id} ?selected=${s.id===this._moveTo.humidorId}>${s.name}</option>`)}
        </select>
      </label>
      ${Wi(t,this._moveTo,s=>this._moveTo={...this._moveTo,...s})}
      ${this.quantityField(e.quantity)}
      <div class="actions wide">
        <button
          class="primary"
          ?disabled=${this._busy}
          @click=${()=>this.run(()=>E.move(this.hass,e.id,this._moveTo.humidorId,this._moveTo.shelf||null,this._moveTo.shelf&&this._moveTo.compartment||null,this._moveTo.quantity))}
        >
          ${i("cigar.moveCount",{count:this._moveTo.quantity})}
        </button>
      </div>
    </div>`}renderGive(e){return l`<div class="drawer fields">
      ${this.quantityField(e.quantity)}
      <label class="field">
        ${i("cigar.giveTo")}
        <input
          placeholder=${i("cigar.giveToPlaceholder")}
          .value=${this._giveTo}
          @input=${t=>this._giveTo=t.target.value}
        />
      </label>
      <div class="actions wide">
        <button
          class="primary"
          ?disabled=${this._busy}
          @click=${()=>this.run(()=>E.takeOut(this.hass,e.id,this._moveTo.quantity,"given_away",this._giveTo.trim()))}
        >
          ${i("cigar.giveAwayCount",{count:this._moveTo.quantity})}
        </button>
      </div>
    </div>`}renderCount(e){return l`<div class="drawer fields">
      <label class="field">
        ${i("cigar.actualCount")}
        <input
          type="number"
          inputmode="numeric"
          min="0"
          .value=${String(this._moveTo.quantity)}
          @input=${t=>this._moveTo={...this._moveTo,quantity:parseInt(t.target.value,10)||0}}
        />
      </label>
      <p class="muted wide">${i("cigar.countHint")}</p>
      <div class="actions wide">
        <button class="primary" ?disabled=${this._busy} @click=${()=>this.run(()=>E.adjust(this.hass,e.id,this._moveTo.quantity))}>
          ${i("cigar.setTo",{count:this._moveTo.quantity})}
        </button>
      </div>
    </div>`}quantityField(e){return l`<label class="field">
      ${i("cigar.howMany",{max:e})}
      <input
        type="number"
        inputmode="numeric"
        min="1"
        max=${e}
        .value=${String(this._moveTo.quantity)}
        @input=${t=>this._moveTo={...this._moveTo,quantity:parseInt(t.target.value,10)||1}}
      />
    </label>`}deletePurchase(e,t){confirm(i("cigar.confirmDeletePurchase",{count:t}))&&this.run(()=>E.remove(this.hass,"purchase",e))}static{this.styles=[C,at,$`
      .earlier {
        display: block;
        margin: -8px 0 12px;
        text-align: left;
        font-size: 13px;
      }
      .ratings {
        margin: 0 0 16px;
        border-collapse: collapse;
        font-size: 14px;
      }
      .ratings caption {
        text-align: left;
        font-size: 12px;
        padding-bottom: 4px;
      }
      .ratings td {
        padding: 2px 16px 2px 0;
      }
      dl {
        display: grid;
        grid-template-columns: max-content 1fr;
        gap: 4px 16px;
        margin: 12px 0 0;
      }
      dt {
        color: var(--secondary-text-color);
      }
      dd {
        margin: 0;
      }
      .notes {
        white-space: pre-wrap;
      }
      .band {
        width: 64px;
        height: 64px;
        flex: none;
      }
      .wish {
        display: block;
        margin-top: 12px;
      }
      h3 {
        margin-top: 0;
      }
      .holding,
      .purchase,
      .review {
        padding: 10px 0;
        border-bottom: 1px solid var(--divider-color);
      }
      .holding:last-child,
      .purchase:last-child,
      .review:last-child {
        border-bottom: none;
      }
      .review {
        display: flex;
        align-items: center;
        gap: 8px;
        cursor: pointer;
      }
      .clip {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .normal {
        text-transform: none;
        letter-spacing: 0;
        font-weight: 400;
      }
      .smoked {
        background: var(--secondary-background-color);
      }
      .count {
        font-size: 22px;
      }
      .buttons {
        margin-top: 8px;
      }
      /* "Smoke one" and "Confirm" keep one width, so the second tap lands. */
      .buttons .smoke-one {
        min-width: 112px;
      }
      .drawer {
        margin-top: 12px;
        padding: 12px;
        border-radius: 8px;
        background: var(--secondary-background-color);
      }
      .drawer .actions {
        margin-top: 0;
      }
      .actions.small {
        margin-top: 4px;
        justify-content: flex-start;
      }
    `]}};function dh(o){let r=[...new Set((o.given_away??[]).map(t=>t.to).filter(Boolean))],e=o.given_away_count;return r.length?i("cigar.givenAwayTo",{count:e,names:r.join(", ")}):i("cigar.givenAway",{count:e})}function hh(o,r){let e=o.data.purchases.filter(s=>s.order_id===r.order_id&&s.id!==r.id).length,t=r.order_number?i("cigar.orderNumber",{number:r.order_number}):i("cigar.oneOrder");return e?i("cigar.orderWithOthers",{order:t,count:e}):t}x("vitola-cigar-view",wr);function as(o,r){return o.data.holdings.filter(e=>e.purchase_id===r&&e.quantity>0).sort((e,t)=>(o.humidors.get(e.humidor_id)?.name??"").localeCompare(o.humidors.get(t.humidor_id)?.name??"")||(e.shelf??"").localeCompare(t.shelf??""))[0]}var $r=class extends k{constructor(){super(...arguments);this.smoke=!1}static{this.properties={hass:{attribute:!1},index:{attribute:!1},purchaseId:{attribute:!1},smoke:{type:Boolean}}}render(){let e=this.index.purchases.get(this.purchaseId);if(!e)return st(this,i("box.goneTitle"),i("box.goneText"));let t=this.index.cigars.get(e.cigar_id),s=this.index.data.holdings.filter(c=>c.purchase_id===e.id),n=s.reduce((c,h)=>c+h.quantity,0),a=as(this.index,e.id),d=[P("packaging",e.packaging),e.box_code?i("box.code",{code:e.box_code}):"",e.box_date?i("box.boxDate",{date:z(this.hass,e.box_date)}):"",e.received_on?i("box.received",{date:z(this.hass,e.received_on)}):""].filter(Boolean);return l`
      <div class="card">
        <h2>${b(t)}</h2>
        <span class="muted">${d.join(" \xB7 ")}</span>
        ${n?l`<div class="spots">
              ${s.map(c=>l`<div class="row">
                  <span class="grow">${this.index.humidors.get(c.humidor_id)?.name??"?"}${c.shelf?` \xB7 ${_e(c.shelf,c.compartment)}`:""}</span>
                  <span class="count">${c.quantity}</span>
                </div>`)}
            </div>`:l`<p class="muted">
              ${e.given_away_count?i("box.noneLeftGiven",{smoked:e.smoked_count,given:e.given_away_count}):i("box.noneLeft",{smoked:e.smoked_count})}
              ${this.smoke?i("box.pickAnother"):""}
            </p>`}
        ${a?l`<div class="row wrap">
              <button class="primary" @click=${()=>_(this,{view:"review-form",holdingId:a.id})}>${i("box.logSmoke")}</button>
            </div>`:u}
      </div>
      <vitola-cigar-view .hass=${this.hass} .index=${this.index} .cigarId=${e.cigar_id}></vitola-cigar-view>
    `}static{this.styles=[C,$`
      .spots {
        margin: 12px 0;
      }
      .spots .row {
        padding: 6px 0;
        border-bottom: 1px solid var(--divider-color);
      }
      .count {
        font-weight: 500;
      }
    `]}};x("vitola-box-view",$r);var sl="vitola-band-scan-notice-seen",uh=6e4;function ph(){try{return localStorage.getItem(sl)==="1"}catch{return!1}}var kr=class extends k{constructor(){super(...arguments);this._step="idle";this._error="";this.picked=async e=>{let t=e.target,s=t.files?.[0];if(t.value="",!s)return;try{localStorage.setItem(sl,"1")}catch{}this._error="",this._result=void 0,this._step="uploading";let n;try{n=(await E.upload(this.hass,await vr(s),"band",s.name)).id}catch(a){this._error=i("bandScan.uploadFailed",{error:w(a)}),this._step="idle";return}this.send("band-photo",n),this._step="reading";try{let a=await Promise.race([E.scanBand(this.hass,n),new Promise((d,c)=>setTimeout(()=>c(new Error(i("bandScan.readFailed",{error:i("bandScan.noAnswer")}))),uh))]);this._result=a,this.send("band-scanned",a)}catch(a){let d=w(a),c=i("bandScan.readFailed",{error:""}).trim();this._error=d.startsWith(c)||d.startsWith("Couldn't read the band")?d:i("bandScan.readFailed",{error:d})}finally{this._step="idle"}}}static{this.properties={hass:{attribute:!1},_status:{state:!0},_step:{state:!0},_error:{state:!0},_result:{state:!0}}}connectedCallback(){super.connectedCallback(),E.bandScanStatus(this.hass).then(e=>this._status=e).catch(()=>this._status=void 0)}get entityName(){let e=this._status;return e?.entities.find(t=>t.entity_id===e.entity_id)?.name||e?.entity_id||i("bandScan.yourEntity")}send(e,t,s=!1){this.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:s,composed:s}))}picker(e,t=!1){return l`<label class="button ${t?"primary":""}">
      <input type="file" accept="image/*" @change=${this.picked} />
      ${e}
    </label>`}render(){if(!this._status?.available)return u;let e=this._step==="uploading"||this._step==="reading";return l`<div class="scan">
      ${this._step==="notice"?l`<div class="notice">
            <p>${i("bandScan.notice",{entity:this.entityName})}</p>
            <div class="row">
              ${this.picker(i("bandScan.takeOrPick"),!0)}
              <button class="link" @click=${()=>this._step="idle"}>${i("bandScan.notNow")}</button>
            </div>
          </div>`:e?l`<div class="progress" role="status">
              <span class="spinner"></span>
              ${this._step==="uploading"?i("bandScan.uploading"):i("bandScan.reading")}
            </div>`:ph()?l`<div class="row">${this.picker(i("bandScan.scanBand"))}<span class="muted">${i("bandScan.scanHint")}</span></div>`:l`<div class="row">
                <button @click=${()=>this._step="notice"}>${i("bandScan.scanBand")}</button>
                <span class="muted">${i("bandScan.scanHint")}</span>
              </div>`}
      ${this._error?l`<div class="error-box">${this._error} ${i("bandScan.errorKept")}</div>`:u}
      ${this._result&&!e?this.renderResult(this._result):u}
    </div>`}renderResult(e){let t=Object.keys(e.suggestions).length;return l`<div class="result">
      ${e.matches.length?l`<p>${i("bandScan.alreadyIn")}</p>
            ${e.matches.map(s=>l`<div class="row match">
                <span class="grow">${s.label}${s.exact?"":l` <span class="muted">${i("bandScan.closeMatch")}</span>`}</span>
                <button @click=${()=>this.send("use-cigar",s.cigar_id,!0)}>${i("bandScan.useThisCigar")}</button>
              </div>`)}
            <p class="muted">${i("bandScan.orKeep")}</p>`:u}
      ${t?l`<p class="muted">${i("bandScan.fromScanHint")}</p>`:u}
    </div>`}static{this.styles=[C,$`
      .scan {
        margin-bottom: 12px;
      }
      .row {
        display: flex;
        align-items: center;
        gap: 12px;
        flex-wrap: wrap;
      }
      label.button {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-height: 40px;
        padding: 0 16px;
        border-radius: 8px;
        border: 1px solid var(--primary-color);
        color: var(--primary-color);
        cursor: pointer;
        font: inherit;
      }
      label.button.primary {
        background: var(--primary-color);
        color: var(--text-primary-color, #fff);
      }
      label.button input {
        display: none;
      }
      .notice,
      .result {
        border: 1px solid var(--divider-color);
        border-radius: 8px;
        padding: 12px;
        margin-top: 8px;
      }
      .notice p,
      .result p {
        margin: 0 0 8px;
      }
      .match {
        padding: 4px 0;
      }
      .progress {
        display: flex;
        align-items: center;
        gap: 10px;
        min-height: 40px;
      }
      .spinner {
        width: 18px;
        height: 18px;
        border: 2px solid var(--divider-color);
        border-top-color: var(--primary-color);
        border-radius: 50%;
        animation: spin 0.8s linear infinite;
      }
      @keyframes spin {
        to {
          transform: rotate(360deg);
        }
      }
      .error-box {
        margin-top: 8px;
      }
    `]}};x("vitola-band-scan",kr);var pi=["cigarillo","robusto","toro","corona","petit_corona","corona_gorda","churchill","double_corona","lancero","lonsdale","panatela","gordo","rothschild","belicoso","torpedo","pyramid","perfecto","salomon","figurado","culebra","cheroot","other"],mh=["triple_cap","pigtail","flag","sweet_tip"],gh=["mild","mild_medium","medium","medium_full","full"],nl=["Cigar Aficionado","Cigar Journal","Cigar Snob","halfwheel"],rl=nl[0],xr=class extends k{constructor(){super(...arguments);this.values={};this.scan=!1;this._fromScan=new Set}static{this.properties={hass:{attribute:!1},values:{attribute:!1},scan:{type:Boolean},_fromScan:{state:!0}}}set(e,t){this._fromScan.has(e)&&(this._fromScan=new Set([...this._fromScan].filter(s=>s!==e))),this.values={...this.values,[e]:t},this.dispatchEvent(new Event("change"))}applyScan(e){let t=new Set(this._fromScan),s={...this.values};for(let[n,a]of Object.entries(e.suggestions)){let d=n;!a||s[d]!=null&&s[d]!==""||(s[d]=a,t.add(d))}this._fromScan=t,this.values=s,this.dispatchEvent(new Event("change"))}mark(e){return this._fromScan.has(e)?l` <span class="from-scan">${i("cigarForm.fromScan")}</span>`:u}text(e,t,s="",n=!1){return l`<label class="field ${n?"wide":""}">
      ${t}${this.mark(e)}
      <input
        .value=${this.values[e]??""}
        placeholder=${s}
        @input=${a=>this.set(e,a.target.value)}
      />
    </label>`}select(e,t,s,n="\u2014"){let a=this.values[e]??"";return l`<label class="field">
      ${t}${this.mark(e)}
      <select @change=${d=>this.set(e,d.target.value||null)}>
        <option value="" ?selected=${!a}>${n}</option>
        ${s.map(d=>l`<option value=${d} ?selected=${d===a}>${P(e,d)}</option>`)}
      </select>
    </label>`}render(){let e=Mt(this.hass),t=this.values.length_mm,s=t==null?"":String(e?Y(t/25.4,3):Y(t,1));return l`${this.scan?l`<vitola-band-scan
            .hass=${this.hass}
            @band-photo=${n=>this.set("band_photo_id",n.detail)}
            @band-scanned=${n=>this.applyScan(n.detail)}
          ></vitola-band-scan>`:u}
      <div class="fields">
      ${this.text("brand",i("cigarForm.brand"),"Padr\xF3n")} ${this.text("line",i("cigarForm.line"),"1964 Anniversary")}
      ${this.text("vitola_name",i("cigarForm.vitolaName"),"Exclusivo")} ${this.select("shape",i("cigarForm.shape"),pi)}
      <label class="field">
        ${e?i("cigarForm.lengthInches"):i("cigarForm.lengthMm")}
        <input
          type="number"
          inputmode="decimal"
          step="any"
          min="0"
          .value=${s}
          @input=${n=>{let a=n.target.value,d=parseFloat(a);this.set("length_mm",a===""||isNaN(d)?null:Y(e?d*25.4:d,1))}}
        />
      </label>
      <label class="field">
        ${i("cigarForm.ringGauge")}
        <input
          type="number"
          inputmode="numeric"
          min="1"
          .value=${this.values.ring_gauge==null?"":String(this.values.ring_gauge)}
          @input=${n=>{let a=parseInt(n.target.value,10);this.set("ring_gauge",isNaN(a)?null:a)}}
        />
      </label>
      ${this.select("cap",i("cigarForm.cap"),mh,i("cigarForm.capPlain"))}
      <label class="check">
        <input
          type="checkbox"
          .checked=${this.values.box_pressed??!1}
          @change=${n=>this.set("box_pressed",n.target.checked)}
        />
        ${i("cigarForm.boxPressed")}
      </label>
      <vitola-cigar-drawing class="wide preview" .hass=${this.hass} .cigar=${this.values} ruler hint></vitola-cigar-drawing>
      ${this.text("wrapper",i("cigarForm.wrapper"),"Habano, Ecuador")} ${this.text("binder",i("cigarForm.binder"))}
      <label class="field">
        ${i("cigarForm.filler")}
        <input
          .value=${(this.values.filler??[]).join(", ")}
          placeholder=${i("cigarForm.fillerPlaceholder")}
          @change=${n=>this.set("filler",n.target.value.split(",").map(a=>a.trim()).filter(Boolean))}
        />
      </label>
      ${this.text("country_of_origin",i("cigarForm.country"),"Nicaragua")}
      ${this.select("strength",i("cigarForm.strength"),gh)}
      <label class="field">
        ${i("cigarForm.lowStock")}
        <input
          type="number"
          inputmode="numeric"
          min="0"
          placeholder=${i("cigarForm.lowStockOff")}
          .value=${this.values.low_stock_threshold==null?"":String(this.values.low_stock_threshold)}
          @input=${n=>{let a=parseInt(n.target.value,10);this.set("low_stock_threshold",isNaN(a)?null:a)}}
        />
      </label>
      ${this.renderRating()}
      ${rt(i("cigarForm.restGoal"),{amount:this.values.aging_goal==null?"":String(this.values.aging_goal),unit:this.values.aging_goal_unit??"months"},(n,a)=>{let d=Fe(n,a);this.values={...this.values,...d},this.dispatchEvent(new Event("change"))},i("cigarForm.restGoalDefault"))}
      ${ot(i("cigarForm.smokeWithin"),nt(this.values),n=>{let{smoke_window:a,smoke_window_unit:d}=De(n);this.values={...this.values,smoke_window:a,smoke_window_unit:d},this.dispatchEvent(new Event("change"))},"",i("cigarForm.restGoalDefault"))}
      <div class="field">
        ${i("cigarForm.band")}
        <vitola-photos
          class="band"
          .hass=${this.hass}
          .photoIds=${this.values.band_photo_id?[this.values.band_photo_id]:[]}
          kind="band"
          max="1"
          addLabel=${i("cigarForm.addBand")}
          editable
          @photos-changed=${n=>this.set("band_photo_id",n.detail[0]??null)}
        ></vitola-photos>
      </div>
      <div class="field wide">
        ${i("cigarForm.photos")}
        <vitola-photos
          .hass=${this.hass}
          .photoIds=${this.values.photo_ids??[]}
          kind="cigar"
          editable
          @photos-changed=${n=>this.set("photo_ids",n.detail)}
        ></vitola-photos>
      </div>
      <label class="field wide">
        ${i("cigarForm.notes")}
        <textarea
          .value=${this.values.notes??""}
          @input=${n=>this.set("notes",n.target.value)}
        ></textarea>
      </label>
    </div>`}ratingRows(){let e=this.values.published_ratings??[];return e.length?e:[{score:null,source:"",year:null}]}setRating(e,t){let s=this.ratingRows().map((n,a)=>a===e?{...n,...t}:n);this.set("published_ratings",s)}renderRating(){let e=(s,n,a)=>{let d=Number(s);return s.trim()===""||!Number.isInteger(d)||d<n||d>a?null:d},t=this.ratingRows();return l`<div class="wide ratings">
      <span class="ratings-title">${i("cigarForm.publishedRating")}</span>
      <p class="muted hint">${i("cigarForm.publishedHint")}</p>
      ${t.map((s,n)=>l`<div class="rating-row">
          <label class="field">
            ${i("cigarForm.publishedScore")}
            <input
              type="number"
              inputmode="numeric"
              min="0"
              max="100"
              step="1"
              placeholder="0–100"
              .value=${s.score==null?"":String(s.score)}
              @input=${a=>{let d=e(a.target.value,0,100),c=this.ratingRows()[n];this.setRating(n,{score:d,source:d!=null&&!c.source?rl:c.source})}}
            />
          </label>
          <label class="field">
            ${i("cigarForm.publishedSource")}
            <input
              list="vitola-rating-sources"
              .value=${s.source??""}
              placeholder=${rl}
              @input=${a=>this.setRating(n,{source:a.target.value})}
            />
          </label>
          <label class="field">
            ${i("cigarForm.publishedYear")}
            <input
              type="number"
              inputmode="numeric"
              min="1900"
              max="2100"
              .value=${s.year==null?"":String(s.year)}
              @input=${a=>this.setRating(n,{year:e(a.target.value,1900,2100)})}
            />
          </label>
          ${t.length>1?l`<button
                type="button"
                class="remove"
                title=${i("cigarForm.removeRating")}
                aria-label=${i("cigarForm.removeRating")}
                @click=${a=>{a.preventDefault(),this.set("published_ratings",t.filter((d,c)=>c!==n))}}
              >×</button>`:l`<span class="remove-space"></span>`}
        </div>`)}
      <datalist id="vitola-rating-sources">${nl.map(s=>l`<option value=${s}></option>`)}</datalist>
      <div>
        <button
          type="button"
          class="add-rating"
          @click=${()=>this.set("published_ratings",[...t,{score:null,source:"",year:null}])}
        >+ ${i("cigarForm.addRating")}</button>
      </div>
    </div>`}static{this.styles=[C,$`
      .check {
        display: flex;
        align-items: center;
        gap: 8px;
        align-self: end;
        min-height: 40px;
        margin-bottom: 12px;
      }
      .check input {
        width: 20px;
        height: 20px;
      }
      .preview {
        margin-bottom: 12px;
      }
      .hint {
        margin: -6px 0 12px;
        font-size: 13px;
      }
      .ratings {
        display: flex;
        flex-direction: column;
        margin-bottom: 12px;
      }
      .ratings-title {
        font-size: 13px;
        color: var(--secondary-text-color);
      }
      .ratings .hint {
        margin: 2px 0 8px;
      }
      .rating-row {
        display: grid;
        grid-template-columns: minmax(70px, 1fr) minmax(120px, 2fr) minmax(70px, 1fr) 36px;
        gap: 0 12px;
        align-items: end;
      }
      .rating-row .field {
        min-width: 0;
      }
      .rating-row input {
        width: 100%;
        box-sizing: border-box;
      }
      .remove {
        min-width: 36px;
        height: 36px;
        padding: 0;
        margin-bottom: 12px;
        font-size: 18px;
        line-height: 1;
      }
      .add-rating {
        margin-top: 2px;
      }
      vitola-photos.band {
        max-width: 120px;
      }
      .from-scan {
        align-self: flex-start;
        width: fit-content;
        font-size: 11px;
        padding: 1px 6px;
        border-radius: 8px;
        background: var(--primary-color);
        color: var(--text-primary-color, #fff);
        vertical-align: middle;
      }
    `]}};x("vitola-cigar-fields",xr);var Sr=class extends k{constructor(){super(...arguments);this._error="";this._busy=!1;this.save=async()=>{if(!this._values?.brand?.trim())return void(this._error=i("cigarForm.needsBrand"));this._busy=!0,this._error="";try{let{created_by:e,...t}=this._values;await E.update(this.hass,"cigar",this.cigarId,t),V(this)}catch(e){this._error=w(e)}finally{this._busy=!1}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},cigarId:{attribute:!1},_values:{state:!0},_error:{state:!0},_busy:{state:!0}}}connectedCallback(){if(super.connectedCallback(),this._values)return;let e=this.index.cigars.get(this.cigarId);if(e){let{id:t,created_at:s,updated_at:n,...a}=e;this._values={...a}}}render(){return this._values?l`
      <div class="card">
        <vitola-cigar-fields
          .hass=${this.hass}
          .values=${this._values}
          @change=${e=>this._values=e.target.values}
        ></vitola-cigar-fields>
      </div>
      ${this._error?l`<div class="error-box">${this._error}</div>`:u}
      <div class="actions">
        <button @click=${()=>V(this)}>${i("common.cancel")}</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>${i("common.save")}</button>
      </div>
    `:l`<div class="card">${i("cigarForm.deleted")}</div>`}static{this.styles=[C]}};x("vitola-cigar-form",Sr);var fh=864e5,ol=o=>String(o).padStart(2,"0");function ls(o){let r=new Date(o);return Number.isNaN(r.getTime())?o.slice(0,10):`${r.getFullYear()}-${ol(r.getMonth()+1)}-${ol(r.getDate())}`}function al(o,r){let e=Date.UTC(+o.slice(0,4),+o.slice(5,7)-1,+o.slice(8,10)),t=Date.UTC(+r.slice(0,4),+r.slice(5,7)-1,+r.slice(8,10));return Math.max(0,Math.round((t-e)/fh))}var ll=o=>new Set(o.map(r=>r.smoked_by).filter(r=>!!r));function cl(o,r,e){return o.filter(s=>!e||s.smoked_by===e).map(s=>{let n=s.purchase_id?r(s.purchase_id):void 0,a=ls(s.started_at);return{review:s,restDays:n?al(li(n),a):null,boxDays:n?.box_date?al(n.box_date,a):null}}).sort((s,n)=>s.restDays==null!=(n.restDays==null)?s.restDays==null?1:-1:s.restDays!=null&&n.restDays!=null&&s.restDays!==n.restDays?s.restDays-n.restDays:s.review.started_at.localeCompare(n.review.started_at))}var dl=o=>o.filter(r=>r.restDays!=null&&r.review.score!=null);function hl(o,r=3){return[...o?.flavors??[]].sort((e,t)=>t.intensity-e.intensity).slice(0,r)}var ul=o=>(o??"").split(/\r?\n/).map(r=>r.trim()).find(Boolean)??"";var pl=[1,2,3,4,5],vh=["reviewForm.strength1","reviewForm.strength2","reviewForm.strength3","reviewForm.strength4","reviewForm.strength5"],_h=["reviewForm.body1","reviewForm.body2","reviewForm.body3","reviewForm.body4","reviewForm.body5"],je=o=>o==="first"?i("common.thirdFirst"):o==="second"?i("common.thirdSecond"):i("common.thirdFinal"),cs=()=>({flavors:[],strength:null,body:null,notes:""});function ds(o,r,e){let t=new Map(r.flavors.map(n=>[n.tag,n.intensity])),s=n=>{let a=((t.get(n)??0)+1)%4,d=r.flavors.filter(c=>c.tag!==n);a&&d.push({tag:n,intensity:a}),e({flavors:d})};return l`
    <p class="muted hint">${i("reviewForm.tapHint")}</p>
    ${o.flavorGroups.map(([n,a])=>l`<div class="group">
        <span class="group-name">${ti(n)}</span>
        <div class="flavors">
          ${a.map(d=>{let c=t.get(d)??0;return l`<button class="flavor level-${c}" aria-pressed=${c?"true":"false"} @click=${()=>s(d)}>
              ${se(d)}${c?l`<span class="dots">${"\u2022".repeat(c)}</span>`:u}
            </button>`})}
        </div>
      </div>`)}
    <div class="field-label">${i("reviewForm.strength")}</div>
    ${B(pl,r.strength,n=>e({strength:n}),{label:n=>i(vh[n-1])})}
    <div class="field-label">${i("reviewForm.body")}</div>
    ${B(pl,r.body,n=>e({body:n}),{label:n=>i(_h[n-1])})}
    <label class="field spaced">
      ${i("reviewForm.notes")}
      <textarea .value=${r.notes} @input=${n=>e({notes:n.target.value})}></textarea>
    </label>
  `}var hs=$`
  .field-label {
    font-size: 13px;
    color: var(--secondary-text-color);
    margin: 14px 0 6px;
  }
  .spaced {
    margin-top: 12px;
  }
  .hint {
    margin-top: 0;
  }
  .group {
    margin-bottom: 10px;
  }
  .group-name {
    display: block;
    font-size: 12px;
    color: var(--secondary-text-color);
    margin-bottom: 4px;
  }
  .flavors {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  .flavor {
    color: var(--primary-text-color);
    padding: 4px 12px;
    min-height: 32px;
    font-weight: 400;
  }
  .flavor.level-1 {
    background: rgba(var(--rgb-primary-color, 3, 169, 244), 0.2);
    border-color: var(--primary-color);
  }
  .flavor.level-2 {
    background: rgba(var(--rgb-primary-color, 3, 169, 244), 0.45);
    border-color: var(--primary-color);
  }
  .flavor.level-3 {
    background: var(--primary-color);
    border-color: var(--primary-color);
    color: var(--text-primary-color, #fff);
  }
  .dots {
    margin-left: 4px;
    letter-spacing: -1px;
  }
`;var bh=["review.draw1","review.draw2","review.draw3","review.draw4","review.draw5"],yh=["review.strength1","review.strength2","review.strength3","review.strength4","review.strength5"],wh=["review.body1","review.body2","review.body3","review.body4","review.body5"],ml=o=>o===0?i("compare.sameDay"):i("aging.rested",{span:$e(o)}),Tr=class extends k{constructor(){super(...arguments);this._whose="everyone";this._users=[]}static{this.properties={hass:{attribute:!1},index:{attribute:!1},cigarId:{attribute:!1},_whose:{state:!0},_users:{state:!0}}}connectedCallback(){super.connectedCallback(),G.users(this.hass).then(e=>this._users=e).catch(()=>{})}render(){let e=this.index.reviewsOf(this.cigarId),t=this.hass.user?.id,n=ll(e).size>1,a=n&&t?this._whose:"everyone",d=cl(e,c=>this.index.purchases.get(c),a==="mine"?t:null);return l`<div class="card">
      <h2>${i("compare.open")}</h2>
      ${d.length>=2?l`<p class="muted sub">${i("compare.sub",{count:d.length})}</p>`:u}
      ${n&&t?l`<div class="whose" role="group" aria-label=${i("compare.whose")}>
            ${B(["mine","everyone"],a,c=>this._whose=c??"everyone",{clearable:!1,label:c=>c==="mine"?i("compare.mine"):i("compare.everyone")})}
          </div>`:u}
      ${d.length<2?l`<p class="muted">${a==="mine"?i("compare.tooFewMine"):i("compare.tooFew")}</p>`:this.renderChart(d)}
    </div>
    ${d.length>=2?this.renderColumns(d,n&&a==="everyone"):u}`}renderChart(e){let t=this.index.settings,s=dl(e);if(s.length<3)return l`<p class="muted note">${i("compare.chartNeeds")}</p>`;let n=Number(t.score_scale)||100,a=n/10,d=s.map(p=>it(t,p.review.score)),c=Math.max(0,Math.floor((Math.min(...d)-a)/a)*a),h=s.map((p,m)=>({x:p.restDays,y:d[m],text:i("compare.dot",{rest:ml(p.restDays),score:J(t,p.review.score),date:z(this.hass,ls(p.review.started_at))})}));return l`<h3>${i("compare.chartTitle")}</h3>
      <vitola-chart
        kind="dots"
        joined
        .height=${140}
        hint=${i("compare.chartHint")}
        .dots=${h}
        .xFormat=${p=>i("stats.daysShort",{count:Math.round(p)})}
        .yMin=${c}
        .yMax=${n}
        .yFormat=${p=>String(Y(p,n===100?0:1))}
      ></vitola-chart>`}renderColumns(e,t){let s=this.index.settings,n=this.hass.user?.id,a=g=>l`<span class="label">${g}</span>`,d=[{cell:g=>this.renderHead(g)},{cell:g=>this.renderRest(g)},{label:i("compare.score"),cell:g=>g.review.score!=null?l`<span class="score">${J(s,g.review.score)}</span>`:l`<span class="muted">${i("compare.noScore")}</span>`},...t?[{label:i("compare.smokedBy"),cell:g=>g.review.smoked_by?ae(this._users,g.review.smoked_by,n):null}]:[],...ve.map(g=>({label:je(g),cell:f=>this.renderThird(f,g)})),{label:i("reviewForm.draw"),cell:g=>g.review.draw?i(bh[g.review.draw-1]):null},{label:i("reviewForm.burn"),cell:g=>g.review.burn?P("burn",g.review.burn):null},{label:i("reviewForm.summary"),cell:g=>{let f=ul(g.review.summary);return f?l`<span class="summary">${f}</span>`:null}}],c=e.map(g=>d.map(f=>f.cell(g))),h=d.map((g,f)=>c.some(y=>y[f]!=null)),p=h.filter(Boolean).length,m=Math.min(4,e.length);return l`<div class="columns" style="--rows:${p};--cols:${m}">
      ${c.map((g,f)=>l`<div class="col ${e[f].restDays==null?"unknown":""}">
          ${g.map((y,R)=>h[R]?l`<div class="cell">${d[R].label?a(d[R].label):u}${y??l`<span class="muted">—</span>`}</div>`:u)}
        </div>`)}
    </div>`}renderHead(e){let t=e.review;return l`<button class="head" title=${i("compare.openReview")} @click=${()=>_(this,{view:"review",id:t.id})}>
      ${t.favorite?l`<span class="star">★</span> `:u}${z(this.hass,ls(t.started_at))}
    </button>`}renderRest(e){return e.restDays==null?l`<div class="rest">${i("compare.restUnknown")}</div>
        <div class="muted small">${i("compare.restUnknownWhy")}</div>`:l`<div class="rest">${ml(e.restDays)}</div>
      ${e.boxDays!=null?l`<div class="muted small">${i("aging.boxAge",{span:$e(e.boxDays)})}</div>`:u}`}renderThird(e,t){let s=e.review.thirds?.[t],n=hl(s),a=[s?.strength?i("review.strength",{level:i(yh[s.strength-1])}):"",s?.body?i("review.body",{level:i(wh[s.body-1])}):""].filter(Boolean);return!n.length&&!a.length?null:l`${n.length?l`<div class="flavors">${n.map(d=>l`<span class="flavor level-${d.intensity}">${se(d.tag)}</span>`)}</div>`:u}
      ${a.length?l`<div class="muted small">${a.join(" \xB7 ")}</div>`:u}`}static{this.styles=[C,$`
      h2 {
        margin: 0 0 4px;
      }
      h3 {
        margin: 16px 0 4px;
      }
      .sub {
        margin: 0 0 8px;
      }
      .whose {
        margin: 8px 0 4px;
      }
      .note {
        margin-bottom: 0;
      }
      /* Columns scroll sideways; up to four share a wide screen. Rows line up (subgrid). */
      .columns {
        display: grid;
        grid-auto-flow: column;
        grid-template-rows: repeat(var(--rows), auto);
        grid-auto-columns: max(160px, calc((100% - (var(--cols) - 1) * 12px) / var(--cols)));
        column-gap: 12px;
        overflow-x: auto;
        scroll-snap-type: x mandatory;
        padding-bottom: 8px;
        -webkit-overflow-scrolling: touch;
      }
      .col {
        display: grid;
        grid-row: span var(--rows);
        grid-template-rows: subgrid;
        scroll-snap-align: start;
        background: var(--ha-card-background, var(--card-background-color));
        border-radius: var(--ha-card-border-radius, 12px);
        border: 1px solid var(--divider-color);
        overflow: hidden;
        min-width: 0;
      }
      .col.unknown {
        border-style: dashed;
      }
      .cell {
        padding: 8px 12px;
        border-top: 1px solid var(--divider-color);
        min-width: 0;
        overflow-wrap: anywhere;
      }
      .cell:first-child {
        border-top: none;
        padding: 0;
      }
      .head {
        width: 100%;
        border: none;
        border-radius: 0;
        text-align: left;
        font-weight: 500;
        padding: 10px 12px;
        background: var(--secondary-background-color);
        color: var(--primary-color);
        cursor: pointer;
      }
      .label {
        display: block;
        font-size: 12px;
        color: var(--secondary-text-color);
        margin-bottom: 2px;
      }
      .rest {
        font-weight: 500;
      }
      .small {
        font-size: 13px;
      }
      .summary {
        display: -webkit-box;
        -webkit-line-clamp: 4;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }
      .flavors {
        display: flex;
        flex-wrap: wrap;
        gap: 4px;
        margin-bottom: 2px;
      }
      .flavor {
        font-size: 12px;
        padding: 1px 8px;
        border-radius: 10px;
        background: var(--secondary-background-color);
      }
      .flavor.level-3 {
        background: var(--primary-color);
        color: var(--text-primary-color, #fff);
      }
      .flavor.level-2 {
        font-weight: 500;
      }
      .star {
        color: var(--warning-color, #ffa600);
      }
    `]}};x("vitola-compare-view",Tr);var vl=[62,65,69,72],$h=["salt_75",...vl.map(o=>`boveda_${o}`),"reference","manual"],kh=["temperature","manual_temperature"],xh=8,gl=o=>o==="salt_75"?75:o.startsWith("boveda_")?Number(o.slice(7)):null;function fl(o){return o==="salt_75"?i("calibration.kindSalt"):o.startsWith("boveda_")?i("calibration.kindBoveda",{percent:o.slice(7)}):o==="reference"?i("calibration.kindReference"):o==="temperature"?i("calibration.kindTemperature"):i("calibration.kindManual")}function Cr(o,r){let e=Z(Math.abs(o),r);return o<0?`\u2212${e}`:`+${e}`}var Ir=class extends k{constructor(){super(...arguments);this._open=!1;this._quantity="humidity";this._kind="boveda_69";this._reference="";this._reading=null;this._offset="";this._busy=!1;this._error="";this.read=async()=>{this._busy=!0,this._error="";try{this._reading=await this.hass.callWS({type:"vitola/calibration/reading",humidor_id:this.humidor.id,quantity:this._quantity}),this.suggest()}catch(e){this._error=w(e)}finally{this._busy=!1}};this.save=async()=>{let e=parseFloat(this._offset.replace(",","."));if(isNaN(e))return;let t=this.unit(this._quantity);if(this._quantity==="humidity"&&Math.abs(e)>xh&&!confirm(i("calibration.farOff",{offset:Cr(e,t)})))return;let s=this._kind==="manual_temperature"?"temperature":this._kind,n={type:"vitola/calibration/save",humidor_id:this.humidor.id,kind:s,offset:e};this.typedOffset||(this._reference!==""&&(n.reference=parseFloat(this._reference.replace(",","."))),this._reading?.reading!=null&&(n.reading=this._reading.reading)),this._busy=!0,this._error="";try{await this.hass.callWS({...n}),this._open=!1}catch(a){this._error=w(a)}finally{this._busy=!1}}}static{this.properties={hass:{attribute:!1},humidor:{attribute:!1},_open:{state:!0},_quantity:{state:!0},_kind:{state:!0},_reference:{state:!0},_reading:{state:!0},_offset:{state:!0},_busy:{state:!0},_error:{state:!0}}}unit(e){if(e==="humidity")return"%";let t=this.humidor.temperature_entity;return t&&this.hass.states[t]?.attributes.unit_of_measurement||null}quantities(){let e=[];return this.humidor.humidity_entity&&e.push("humidity"),this.humidor.temperature_entity&&e.push("temperature"),e}start(){let e=this.quantities()[0];this._open=!0,this.pickQuantity(e)}pickQuantity(e){this._quantity=e,this.pickKind(e==="humidity"?this.nearestBoveda():"temperature")}nearestBoveda(){let e=(this.humidor.target_humidity_min+this.humidor.target_humidity_max)/2;return`boveda_${vl.reduce((s,n)=>Math.abs(n-e)<Math.abs(s-e)?n:s)}`}pickKind(e){this._kind=e,this._reading=null,this._offset="",this._error="";let t=gl(e);this._reference=t==null?"":String(t)}get typedOffset(){return this._kind==="manual"||this._kind==="manual_temperature"}suggest(){let e=parseFloat(this._reference),t=this._reading?.reading;t==null||isNaN(e)||(this._offset=String(Math.round((e-t)*10)/10))}async removeEntry(e){if(confirm(i("calibration.confirmRemove",{date:this.when(e.on)})))try{await this.hass.callWS({type:"vitola/calibration/remove",humidor_id:this.humidor.id,on:e.on})}catch(t){this._error=w(t)}}async setReminder(e){try{await E.update(this.hass,"humidor",this.humidor.id,{calibration_reminder_months:e})}catch(t){this._error=w(t)}}when(e){return new Date(e).toLocaleDateString(this.hass.locale?.language||this.hass.language,{year:"numeric",month:"short",day:"numeric"})}status(e){let t=this.humidor,s=(e==="humidity"?t.humidity_offset:t.temperature_offset)??0,n=e==="humidity"?i("calibration.humidity"):i("calibration.temperature");if(!s)return i("calibration.notCorrected",{what:n});let a=[...t.calibrations??[]].reverse().find(c=>c.kind==="temperature"==(e==="temperature")),d=Cr(s,this.unit(e));return a?i("calibration.corrected",{what:n,offset:d,date:this.when(a.on)}):i("calibration.correctedAlways",{what:n,offset:d})}render(){let e=this.humidor,t=[...e.calibrations??[]].reverse(),s=e.calibration_reminder_months??null;return l`<div class="card">
      <h3>${i("calibration.title")}</h3>
      ${this.quantities().map(n=>l`<p class="status">${this.status(n)}</p>`)}
      ${this._open?this.renderFlow():l`<button @click=${()=>this.start()}>${i("calibration.calibrate")}</button>`}
      ${this._error?l`<div class="error-box">${this._error}</div>`:u}
      ${t.length?l`<h4>${i("calibration.history")}</h4>
            <ul>
              ${t.map((n,a)=>{let d=n.kind==="temperature"?"temperature":"humidity",c=this.unit(d),h=t.findIndex(p=>p.kind==="temperature"==(d==="temperature"))===a;return l`<li class="row">
                  <span class="grow">
                    ${i("calibration.entry",{date:this.when(n.on),kind:fl(n.kind),offset:Cr(n.offset,c)})}
                    ${n.reference!=null&&n.reading!=null?l`<span class="muted small">
                          (${i("calibration.entryNumbers",{reference:Z(n.reference,c),reading:Z(n.reading,c)})})</span
                        >`:u}
                  </span>
                  ${h?l`<button class="link danger" @click=${()=>this.removeEntry(n)}>${i("calibration.removeLatest")}</button>`:u}
                </li>`})}
            </ul>`:u}
      ${e.humidity_entity?l`<div class="row wrap reminder">
              <label class="check">
                <input type="checkbox" .checked=${s!=null} @change=${n=>this.setReminder(n.target.checked?6:null)} />
                ${i("calibration.reminder")}
              </label>
              ${s!=null?l`<label class="field every">
                    ${i("calibration.reminderEvery")}
                    <input
                      type="number"
                      min="1"
                      max="60"
                      .value=${String(s)}
                      @change=${n=>{let a=parseInt(n.target.value,10);a>=1&&a<=60&&this.setReminder(a)}}
                    />
                  </label>`:u}
            </div>
            ${s!=null?l`<p class="muted small">${i("calibration.reminderHelp")}</p>`:u}`:u}
    </div>`}renderFlow(){let e=this.quantities(),t=this._quantity==="humidity"?$h:kh,s=this.unit(this._quantity),n=gl(this._kind),a=this._kind==="reference"||this._kind==="temperature",d=this._kind==="salt_75"?i("calibration.howSalt"):n!=null?i("calibration.howBoveda",{percent:n}):this._kind==="reference"?i("calibration.howReference"):this._kind==="temperature"?i("calibration.howThermometer"):i("calibration.howManual"),c=this._reading;return l`<div class="flow">
      ${e.length>1?l`<div class="label">${i("calibration.which")}</div>
            ${B(e,this._quantity,h=>h&&this.pickQuantity(h),{clearable:!1,label:h=>h==="humidity"?i("calibration.humidity"):i("calibration.temperature")})}`:u}
      <label class="field">
        ${i("calibration.test")}
        <select @change=${h=>this.pickKind(h.target.value)}>
          ${t.map(h=>l`<option value=${h} ?selected=${h===this._kind}>
              ${h==="temperature"?i("calibration.kindThermometer"):fl(h)}
            </option>`)}
        </select>
      </label>
      <p class="note">${i("calibration.appCorrects")}</p>
      <p>${d}</p>
      ${this._quantity==="humidity"&&!this.typedOffset?l`<p class="muted small">${i("calibration.bovedaBetter")}</p>`:u}
      ${this.typedOffset?u:l`<p class="muted small">${i("calibration.duringTest")}</p>`}
      ${this.typedOffset?u:l`<div class="fields">
            ${a?l`<label class="field">
                  ${i("calibration.reference")}${s?` (${s})`:""}
                  <input
                    type="number"
                    inputmode="decimal"
                    step="0.1"
                    .value=${this._reference}
                    @input=${h=>{this._reference=h.target.value,this.suggest()}}
                  />
                </label>`:u}
            <div class="field">
              &nbsp;
              <button ?disabled=${this._busy||a&&this._reference===""} @click=${this.read}>
                ${this._busy?i("calibration.reading"):i("calibration.readNow")}
              </button>
            </div>
          </div>
          ${c?l`<p>
                ${c.reading==null?i("calibration.noReading"):c.source==="history"?i("calibration.readHistory",{value:Z(c.reading,s),count:c.minutes}):i("calibration.readCurrent",{value:Z(c.reading,s)})}
              </p>`:u}`}
      ${this.typedOffset||c?.reading!=null?l`<label class="field">
              ${i("calibration.offset")}${s?` (${s})`:""}
              <input
                type="number"
                inputmode="decimal"
                step="0.1"
                .value=${this._offset}
                @input=${h=>this._offset=h.target.value}
              />
            </label>
            <p class="muted small">${i("calibration.offsetHelp")}</p>`:u}
      <div class="actions">
        <span class="grow"></span>
        <button @click=${()=>this._open=!1}>${i("common.cancel")}</button>
        <button class="primary" ?disabled=${this._busy||isNaN(parseFloat(this._offset))} @click=${this.save}>
          ${i("calibration.save")}
        </button>
      </div>
    </div>`}static{this.styles=[C,$`
      h3 {
        margin-top: 0;
      }
      h4 {
        margin: 16px 0 4px;
      }
      .status {
        margin: 4px 0;
      }
      .flow {
        border-top: 1px solid var(--divider-color);
        margin-top: 8px;
        padding-top: 8px;
      }
      .label {
        margin: 8px 0 4px;
      }
      .note {
        font-weight: 500;
      }
      .small {
        font-size: 13px;
      }
      ul {
        list-style: none;
        margin: 0;
        padding: 0;
      }
      li {
        padding: 4px 0;
      }
      .reminder {
        margin-top: 12px;
        gap: 16px;
        align-items: end;
      }
      .every {
        max-width: 140px;
      }
      .check {
        display: flex;
        gap: 8px;
        align-items: center;
        min-height: 40px;
      }
      .check input {
        width: auto;
        margin: 0;
      }
      .actions .grow {
        flex: 1;
      }
    `]}};x("vitola-calibrate",Ir);var Ze=180,Q={left:40,right:10,top:10,bottom:24},_l={"24h":5*6e4,"7d":30*6e4,"30d":36e5,"1y":864e5};function Sh(o){let r=o/4;for(let e of[.2,.5,1,2,5,10,20,50])if(e>=r)return e;return 100}var Pr=class extends k{constructor(){super(...arguments);this.points=[];this.period="7d";this.start="";this.end="";this.unit=null;this.band=null;this.marker=null;this.openings=[];this.locale="en";this.color="var(--primary-color)";this.label="";this.heading="";this._width=0;this._picked=null}static{this.properties={points:{attribute:!1},period:{attribute:!1},start:{attribute:!1},end:{attribute:!1},unit:{attribute:!1},band:{attribute:!1},marker:{attribute:!1},openings:{attribute:!1},locale:{attribute:!1},color:{attribute:!1},label:{attribute:!1},heading:{attribute:!1},_width:{state:!0},_picked:{state:!0}}}connectedCallback(){super.connectedCallback(),this._observer=new ResizeObserver(e=>{let t=Math.floor(e[0].contentRect.width);t&&t!==this._width&&(this._width=t)}),this._observer.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this._observer?.disconnect()}willUpdate(e){(e.has("points")||e.has("period"))&&(this._picked=null)}render(){let e=this._width,t=new Date(this.start).getTime(),s=new Date(this.end).getTime();if(!e||!(s>t))return l`<div style="height:${Ze}px"></div>`;let n=this.points,a=e-Q.left-Q.right,d=Ze-Q.top-Q.bottom,c=1/0,h=-1/0;for(let[,,S,H]of n)c=Math.min(c,S),h=Math.max(h,H);if(this.band&&(c=Math.min(c,this.band.min),h=Math.max(h,this.band.max)),!isFinite(c))return u;h-c<1&&(c-=.5,h+=.5);let p=Sh(h-c);c=Math.floor(c/p)*p,h=Math.ceil(h/p)*p;let m=S=>Q.left+(S-t)/(s-t)*a,g=S=>Q.top+(1-(S-c)/(h-c))*d,f=_l[this.period]/2,y=[],R=[];for(let S of n)R.length&&S[0]-R[R.length-1][0]>_l[this.period]*2.5&&(y.push(R),R=[]),R.push(S);R.length&&y.push(R);let M=S=>S.map((H,L)=>`${L?"L":"M"}${m(H[0]+f).toFixed(1)},${g(H[1]).toFixed(1)}`).join("")+(S.length===1?"h2":""),N=S=>S.map((H,L)=>`${L?"L":"M"}${m(H[0]+f).toFixed(1)},${g(H[3]).toFixed(1)}`).join("")+[...S].reverse().map(H=>`L${m(H[0]+f).toFixed(1)},${g(H[2]).toFixed(1)}`).join("")+"Z",F=[];for(let S=c;S<=h+1e-9;S+=p)F.push(Math.round(S*100)/100);let T=this.xTicks(t,s),I=this.marker?new Date(this.marker+"T00:00:00").getTime():NaN,O=this._picked!=null?n[this._picked]:null,A=S=>this.openings.some(([H,L])=>H<S[0]+2*f&&L>S[0]);return l`
      <div class="readout" aria-live="polite">
        ${O?l`<span>${this.when(O[0]+f)}</span>
              <b>${Z(O[1],this.unit)}</b>
              ${O[2]!==O[3]?l`<span class="muted">${Z(O[2],this.unit)}–${Z(O[3],this.unit)}</span>`:u}
              ${A(O)?l`<span class="door-text">${i("door.graphOpen")}</span>`:u}`:l`<span class="muted">${this.label}</span>`}
      </div>
      <svg
        width=${e}
        height=${Ze}
        viewBox="0 0 ${e} ${Ze}"
        role="img"
        aria-label=${[this.heading,this.label].filter(Boolean).join(". ")}
        @pointerdown=${this.pick}
        @pointermove=${this.pick}
      >
        ${this.band?q`<rect class="band" x=${Q.left} width=${a}
              y=${g(this.band.max)} height=${Math.max(g(this.band.min)-g(this.band.max),0)}></rect>`:u}
        ${this.openings.map(([S,H])=>{let L=m(Math.max(S,t)),D=m(Math.min(H,s));return D<Q.left||L>e-Q.right?u:q`<rect class="door" x=${L} width=${Math.max(D-L,1.5)} y=${Q.top} height=${d}></rect>
            <rect class="door-tick" x=${L} width=${Math.max(D-L,1.5)} y=${Ze-Q.bottom-3} height="3"></rect>`})}
        ${F.map(S=>q`<line class="grid" x1=${Q.left} x2=${e-Q.right} y1=${g(S)} y2=${g(S)}></line>
            <text class="axis" x=${Q.left-6} y=${g(S)+4} text-anchor="end">${Z(S,this.unit,1)}</text>`)}
        ${T.map(([S,H])=>q`<line class="grid" x1=${m(S)} x2=${m(S)} y1=${Q.top} y2=${Ze-Q.bottom}></line>
            <text class="axis" x=${m(S)} y=${Ze-6} text-anchor="middle">${H}</text>`)}
        ${y.map(S=>q`<path class="envelope" style="fill:${this.color}" d=${N(S)}></path>
            <path class="line" style="stroke:${this.color}" d=${M(S)}></path>`)}
        ${I>=t&&I<=s?q`<line class="marker" x1=${m(I)} x2=${m(I)} y1=${Q.top} y2=${Ze-Q.bottom}></line>
              <text class="marker-text" x=${Math.min(m(I)+4,e-Q.right-4)} y=${Q.top+10}
                text-anchor=${m(I)>e-90?"end":"start"}>${i("climate.markerHumidification")}</text>`:u}
        ${O?q`<line class="pick" x1=${m(O[0]+f)} x2=${m(O[0]+f)} y1=${Q.top} y2=${Ze-Q.bottom}></line>
              <circle class="dot" style="fill:${this.color}" cx=${m(O[0]+f)} cy=${g(O[1])} r="4"></circle>`:u}
      </svg>
    `}pick(e){if(e.type==="pointermove"&&e.pointerType!=="mouse")return;let t=this.points;if(!t.length)return;let s=e.currentTarget.getBoundingClientRect(),n=new Date(this.start).getTime(),a=new Date(this.end).getTime(),d=n+(e.clientX-s.left-Q.left)/(s.width-Q.left-Q.right)*(a-n),c=0;for(let h=1;h<t.length;h++)Math.abs(t[h][0]-d)<Math.abs(t[c][0]-d)&&(c=h);this._picked=c}when(e){let t=new Date(e);return this.period==="1y"?t.toLocaleDateString(this.locale,{month:"short",day:"numeric"}):t.toLocaleString(this.locale,{weekday:this.period==="30d"?void 0:"short",month:this.period==="30d"?"short":void 0,day:this.period==="30d"?"numeric":void 0,hour:"numeric",minute:"2-digit"})}xTicks(e,t){let s=[],n=new Date(e),a=h=>p=>new Date(p).toLocaleString(this.locale,h),d,c;for(this.period==="24h"?(n.setMinutes(0,0,0),n.setHours(Math.ceil(n.getHours()/6)*6),d=a({hour:"numeric"}),c=h=>h.setHours(h.getHours()+6)):this.period==="7d"?(n.setHours(24,0,0,0),d=a({weekday:"short"}),c=h=>h.setDate(h.getDate()+1)):this.period==="30d"?(n.setHours(24,0,0,0),d=a({month:"short",day:"numeric"}),c=h=>h.setDate(h.getDate()+7)):(n.setHours(0,0,0,0),n.setDate(1),n.setMonth(n.getMonth()+1),d=a({month:"short"}),c=h=>h.setMonth(h.getMonth()+(this._width<500?2:1)));n.getTime()<t;c(n))n.getTime()>e&&s.push([n.getTime(),d(n.getTime())]);return s}static{this.styles=$`
    :host {
      display: block;
      touch-action: pan-y;
      user-select: none;
    }
    svg {
      display: block;
      overflow: visible;
    }
    .readout {
      display: flex;
      gap: 8px;
      align-items: baseline;
      min-height: 22px;
      font-size: 14px;
      color: var(--primary-text-color);
    }
    .muted {
      color: var(--secondary-text-color);
    }
    .band {
      fill: var(--success-color, #43a047);
      opacity: 0.14;
    }
    .grid {
      stroke: var(--divider-color);
      stroke-width: 1;
    }
    .axis {
      fill: var(--secondary-text-color);
      font-size: 11px;
    }
    .envelope {
      opacity: 0.16;
    }
    .line {
      fill: none;
      stroke-width: 2;
      stroke-linejoin: round;
      stroke-linecap: round;
    }
    .door {
      fill: var(--secondary-text-color);
      opacity: 0.14;
    }
    .door-tick {
      fill: var(--secondary-text-color);
      opacity: 0.8;
    }
    .door-text {
      color: var(--secondary-text-color);
      font-style: italic;
    }
    .marker {
      stroke: var(--secondary-text-color);
      stroke-dasharray: 4 3;
    }
    .marker-text {
      fill: var(--secondary-text-color);
      font-size: 11px;
    }
    .pick {
      stroke: var(--secondary-text-color);
      opacity: 0.6;
    }
    .dot {
      stroke: var(--card-background-color, #fff);
      stroke-width: 2;
    }
  `}};x("vitola-climate-graph",Pr);var Th={"24h":"climate.last24h","7d":"climate.last7d","30d":"climate.last30d","1y":"climate.last1y"};function Ch(o){if(o<60)return i("door.seconds",{n:Math.round(o)});let r=Math.round(o/60);return r<60?i("door.minutes",{n:r}):i("door.hours",{h:Math.floor(r/60),m:r%60})}function bl(o,r,e,t,s){let n=r.figures;if(!n)return i("door.noHistory",{entity:r.entity_id});let a=o.locale?.language||o.language,c=new Date(n.data_from).getTime()-new Date(t).getTime()>2*36e5?i("door.spanSince",{date:new Date(n.data_from).toLocaleDateString(a,{month:"short",day:"numeric"})}):i(Th[e]);if(!n.count)return i("door.notOpened",{span:c});let h=[i("door.opened",{count:n.count,span:c})];if(n.days>=2){let p=new Intl.NumberFormat(a,{maximumFractionDigits:n.count/n.days<10?1:0}).format(n.count/n.days);h.push(i("door.perDay",{perDay:p}))}return n.longest_seconds>0&&h.push(i("door.longest",{duration:Ch(n.longest_seconds)})),s&&h.push(i("door.marked")),h.join(" ")}function yl(o,r){return!!r.door_entity&&o[r.door_entity]?.state==="on"}var Er=class extends k{constructor(){super(...arguments);this._period="7d";this._climate=null;this._error="";this._loading=!1;this._loadedKey="";this._request=0}static{this.properties={hass:{attribute:!1},index:{attribute:!1},humidorId:{attribute:!1},_period:{state:!0},_climate:{state:!0},_error:{state:!0},_loading:{state:!0}}}willUpdate(e){let t=this.index?.humidors.get(this.humidorId),s=t?[t.id,this._period,t.humidity_entity,t.temperature_entity,t.target_humidity_min,t.target_humidity_max,t.humidification_changed_on,t.calibrations?.length??0,t.door_entity].join("|"):"";s&&s!==this._loadedKey&&(e.has("index")||e.has("_period")||e.has("humidorId"))&&(this._loadedKey=s,this.load())}async load(){let e=++this._request;this._loading=!0,this._error="";try{let t=await Dt.history(this.hass,this.humidorId,this._period);e===this._request&&(this._climate=t)}catch(t){e===this._request&&(this._error=w(t))}finally{e===this._request&&(this._loading=!1)}}render(){let e=this.index.humidors.get(this.humidorId);if(!e)return l`<div class="card">${i("climate.deleted")}</div>`;let t=this._climate?.period===this._period&&this._climate.humidor_id===e.id?this._climate:null;return l`
      <div class="card">
        <div class="row">
          <h2 class="grow">${e.name}</h2>
          ${this.index.readOnly?u:l`<button class="link" @click=${()=>_(this,{view:"humidor-form",id:e.id})}>${i("common.edit")}</button>`}
        </div>
        ${B(ya,this._period,s=>s&&(this._period=s),{clearable:!1,label:s=>wa(s)})}
        ${e.humidification_low?l`<p class="bad">${ji(e,!0)}</p>
              <p class="muted small">${i("climate.runningLowMaybe")}</p>`:u}
        ${this._error?l`<div class="error-box">${this._error}</div>`:u}
        ${t?this.renderClimate(t):l`<p class="muted">${this._loading?i("common.loading"):""}</p>`}
      </div>
      ${(e.humidity_entity||e.temperature_entity)&&!this.index.readOnly?l`<vitola-calibrate .hass=${this.hass} .humidor=${e}></vitola-calibrate>`:u}
    `}renderClimate(e){if(e.status==="no_sensor")return l`<p class="muted">${i("climate.noSensor")}</p>`;if(e.status==="no_recorder")return l`<p class="muted">${i("climate.noRecorder")}</p>`;let t=e.humidification_changed_on;return l`
      ${e.humidity?this.renderSensor(e,e.humidity,"humidity"):u}
      ${e.temperature?this.renderSensor(e,e.temperature,"temperature"):u}
      ${e.door?l`<h3>${i("door.title")}</h3>
            <p class="figure">
              ${bl(this.hass,e.door,e.period,e.start,[e.humidity,e.temperature].some(s=>s?.points?.length))}
            </p>`:u}
      ${t?l`<p class="muted small">
            ${new Date(t+"T00:00:00").getTime()>=new Date(e.start).getTime()?i("climate.humidificationChangedMarked",{date:z(this.hass,t)}):i("climate.humidificationChanged",{date:z(this.hass,t)})}
          </p>`:u}
      ${[e.humidity,e.temperature].some(s=>s?.source==="statistics"&&s.figures)?l`<p class="muted small">
            ${e.period==="1y"?i("climate.statisticsDaily"):i("climate.statisticsHourly")}
          </p>`:u}
    `}renderSensor(e,t,s){let n=s==="humidity"?i("climate.humidity"):i("climate.temperature");return!t.figures||!t.points?.length?l`<h3>${n}</h3>
        <p class="muted">${Sa(t,e.period)||i("climate.noHistoryYet",{entity:t.entity_id})}</p>`:l`
      <h3>${n}</h3>
      <vitola-climate-graph
        .points=${t.points}
        .period=${e.period}
        .start=${e.start}
        .end=${e.end}
        .unit=${t.unit}
        .band=${s==="humidity"?e.target:null}
        .marker=${s==="humidity"?e.humidification_changed_on:null}
        .openings=${e.door?.openings??[]}
        .locale=${this.hass.locale?.language||this.hass.language}
        .color=${s==="humidity"?"var(--primary-color)":"var(--warning-color, #ff9800)"}
        .label=${s==="humidity"?i("climate.graphLabelTarget",{min:e.target.min,max:e.target.max}):e.humidity?.points?.length?"":i("climate.graphLabel")}
        .heading=${n}
      ></vitola-climate-graph>
      <p class="figure">${ka(this.hass,e,t,s)}</p>
    `}static{this.styles=[C,$`
      .segmented {
        margin: 12px 0 4px;
      }
      .segmented {
        flex-wrap: nowrap;
      }
      .segmented button {
        flex: 1;
        min-height: 40px;
        padding: 6px 4px;
        white-space: nowrap;
      }
      .figure {
        margin: 8px 0 4px;
        line-height: 1.45;
      }
      .small {
        font-size: 13px;
      }
    `]}};x("vitola-climate-view",Er);var ye={start:(o,r,e)=>o.callWS({type:"vitola/count/start",humidor_id:r,shelf:e}),get:(o,r)=>o.callWS({type:"vitola/count/get",count_id:r}),set:(o,r,e,t)=>o.callWS({type:"vitola/count/set",count_id:r,rows:e,...t!=null?{step:t}:{}}),addRow:(o,r,e,t,s,n)=>o.callWS({type:"vitola/count/add_row",count_id:r,shelf:e,compartment:t,cigar_id:s,counted:n}),removeRow:(o,r,e)=>o.callWS({type:"vitola/count/remove_row",count_id:r,row_id:e}),refresh:(o,r)=>o.callWS({type:"vitola/count/refresh",count_id:r}),discard:(o,r)=>o.callWS({type:"vitola/count/discard",count_id:r}),apply:(o,r)=>o.callWS({type:"vitola/count/apply",count_id:r}),undo:(o,r)=>o.callWS({type:"vitola/count/undo",count_id:r})},us=(o,r)=>(o.data.counts??[]).filter(e=>e.humidor_id===r),ps=(o,r)=>us(o,r).find(e=>e.status==="open"),$l=(o,r)=>us(o,r).filter(e=>e.status==="applied").sort((e,t)=>(t.applied_at??"").localeCompare(e.applied_at??""))[0],kl=o=>(o.data.counts??[]).filter(r=>r.status==="applied").sort((r,e)=>(e.applied_at??"").localeCompare(r.applied_at??""))[0];function we(o,r,e){return o?r?`${o} \xB7 ${r}`:o:e&&!e.shelves.length?i("count.inHumidor"):i("count.outsideShelf")}var ht=o=>o.shelf?i("count.shelfScope",{shelf:o.shelf}):i("count.wholeHumidor");function ut(o,r){if(!r)return"";let e=Math.floor((Date.now()-new Date(r).getTime())/864e5),t=new Intl.RelativeTimeFormat(o.locale?.language||o.language,{numeric:"auto"});return e<1?i("count.today"):e<14?t.format(-e,"day"):e<60?t.format(-Math.floor(e/7),"week"):e<730?t.format(-Math.floor(e/30.44),"month"):t.format(-Math.floor(e/365),"year")}var xl=(o,r)=>o.shelf===r.shelf&&o.compartment===r.compartment;function Hr(o,r){let e=[],t=r.shelf?[r.shelf]:o.shelves;for(let s of t){let n=o.compartments?.[s]??[];(!n.length||r.rows.some(a=>a.shelf===s&&!a.compartment))&&e.push({shelf:s,compartment:null}),n.forEach(a=>e.push({shelf:s,compartment:a}))}r.shelf||e.push({shelf:null,compartment:null});for(let s of r.rows){let n={shelf:s.shelf,compartment:s.compartment};e.some(a=>xl(a,n))||e.push(n)}return e}var Lr=(o,r)=>o.rows.filter(e=>xl(e,r)),ms=(o,r,e)=>r===o.humidor_id&&(o.shelf==null||e===o.shelf);function gs(o){let r=new Map;for(let e of o.rows)if(!(e.counted==null||e.counted>=e.expected))for(let t of e.resolutions){if(t.action!=="moved"||t.humidor_id!==o.humidor_id)continue;let s=t.shelf||null,n=s&&t.compartment||null;if(!ms(o,o.humidor_id,s))continue;let a=o.rows.find(d=>d.cigar_id===e.cigar_id&&d.shelf===s&&d.compartment===n);a&&a!==e&&r.set(a.id,(r.get(a.id)??0)+(t.quantity||0))}return r}var Xe=(o,r)=>o.counted==null?0:o.counted-o.expected-(r.get(o.id)??0),mi=["smoked","given_away","moved","written_off"],gi=["moved_here","still_here","quantity"],wl={smoked:"count.actionSmoked",given_away:"count.actionGivenAway",moved:"count.actionMoved",written_off:"count.actionWrittenOff",moved_here:"count.actionMovedHere",still_here:"count.actionStillHere",quantity:"count.actionQuantity"},Mr=o=>o in wl?i(wl[o]):o;function Sl(o){return o==="lost"?i("count.reasonLost"):o==="damaged"?i("count.reasonDamaged"):o==="unknown"?i("count.reasonUnknown"):o}function Tl(o){return o==="lost"?i("count.reasonLostInline"):o==="damaged"?i("count.reasonDamagedInline"):o==="unknown"?i("count.reasonUnknownInline"):o}function fi(o,r,e){return o.holdingsOf(e).filter(t=>!ms(r,t.humidor_id,t.shelf)).sort((t,s)=>s.quantity-t.quantity)}var Vt=(o,r)=>o.data.purchases.filter(e=>e.cigar_id===r).sort((e,t)=>(t.received_on??t.created_at).localeCompare(e.received_on??e.created_at));function Kt(o,r,e){return e==="smoked"?r.smoked_count-o.data.reviews.filter(t=>t.purchase_id===r.id).length:e==="given_away"?r.given_away_count:r.written_off_count??0}function Cl(o,r,e,t){if(t<0)return[{action:"smoked",quantity:-t}];if(t===0)return[];let s=fi(o,r,e.cigar_id)[0];if(s)return[{action:"moved_here",quantity:t,holding_id:s.id}];let n=Object.keys(e.holdings).map(a=>o.holdings.get(a)?.purchase_id).find(Boolean);return[{action:"quantity",quantity:t,purchase_id:n??Vt(o,e.cigar_id)[0]?.id??null}]}function fs(o,r){if(r===0)return!0;let e=r<0?mi:gi;return o.resolutions.length>0&&o.resolutions.every(t=>e.includes(t.action)&&t.quantity>=1)&&o.resolutions.reduce((t,s)=>t+s.quantity,0)===Math.abs(r)}var Rr=class extends k{constructor(){super(...arguments);this._error="";this._busy=!1}static{this.properties={hass:{attribute:!1},index:{attribute:!1},humidorId:{attribute:!1},_error:{state:!0},_busy:{state:!0}}}render(){let e=this.index.humidors.get(this.humidorId),t=ps(this.index,this.humidorId),s=us(this.index,this.humidorId).filter(a=>a.status!=="open").sort((a,d)=>(d.applied_at??"").localeCompare(a.applied_at??"")),n=kl(this.index);return l`
      <div class="row summary">
        <span class="grow muted">${e?.name??s[0]?.humidor_name??""}</span>
      </div>
      ${this._error?l`<div class="error-box">${this._error}</div>`:u}
      ${t&&!this.index.readOnly?l`<div class="card row">
            <span class="grow">${i("count.openNotice",{scope:ht(t),ago:ut(this.hass,t.started_at)})}</span>
            <button class="primary" @click=${()=>_(this,{view:"count",id:t.id})}>${i("count.resume")}</button>
          </div>`:u}
      ${s.length?s.map(a=>this.renderCount(a,a.id===n?.id)):l`<p class="muted">${i("count.noCounts")}</p>`}
    `}renderCount(e,t){return l`<div class="card ${e.status==="undone"?"undone":""}">
      <div class="row">
        <div class="grow">
          <h2>${ce(this.hass,e.applied_at)}</h2>
          <div class="muted">
            ${ht(e)} · ${i("count.rowsChecked",{count:e.rows_checked})}
            ${e.applied_by_name?l` · ${e.applied_by_name}`:u}
          </div>
        </div>
        ${e.status==="undone"?l`<span class="chip">${i("count.undone")}</span>`:l`<span class="chip">${e.differences.length?i("count.offChip",{count:e.differences.length}):i("count.allMatched")}</span>`}
      </div>
      ${e.differences.map(s=>this.renderDifference(s))}
      ${t&&!this.index.readOnly?l`<div class="actions">
            <button class="danger" ?disabled=${this._busy} @click=${()=>this.undo(e)}>${i("count.undoCount")}</button>
          </div>`:u}
    </div>`}renderDifference(e){let t=this.index.humidors.get(this.humidorId);return l`<div class="diff">
      <div class="row">
        <span class="grow">${e.cigar}</span>
        <span class="muted">${e.expected} → ${e.counted}</span>
      </div>
      <div class="muted">
        ${we(e.shelf,e.compartment,t)}${e.found?` \xB7 ${i("count.found")}`:""}${e.moved_in?` \xB7 ${i("count.movedInThisCount",{count:e.moved_in})}`:""}
      </div>
      ${e.resolutions.length?l`<ul>
            ${e.resolutions.map(s=>l`<li>${this.partText(s)}</li>`)}
          </ul>`:u}
    </div>`}partText(e){let t=i("common.sticks",{count:e.quantity});switch(e.action){case"smoked":return e.on?i("count.partSmokedOn",{sticks:t,on:e.on}):i("count.partSmoked",{sticks:t});case"given_away":return e.to?i("count.partGivenAwayTo",{sticks:t,to:e.to}):i("count.partGivenAway",{sticks:t});case"written_off":return i("count.partWrittenOff",{sticks:t,reason:Tl(e.reason??"unknown")});case"moved":return i("count.partMoved",{sticks:t,where:`${e.humidor??i("count.anotherHumidor")}${e.shelf?` \xB7 ${we(e.shelf,e.compartment??null)}`:""}`});case"moved_here":{let s=e.from_spot;return i("count.partMovedHere",{sticks:t,where:s?`${s.humidor??""}${s.shelf?` \xB7 ${we(s.shelf,s.compartment)}`:""}`:i("count.elsewhere")})}case"still_here":return e.from==="smoked"?i("count.partStillHereSmoked",{sticks:t}):e.from==="given_away"?i("count.partStillHereGivenAway",{sticks:t}):e.from==="written_off"?i("count.partStillHereWrittenOff",{sticks:t}):i("count.partStillHere",{sticks:t});case"quantity":return i("count.partQuantity",{sticks:t})}return t}async undo(e){if(confirm(i("count.undoConfirm"))){this._busy=!0,this._error="";try{await ye.undo(this.hass,e.id)}catch(t){this._error=w(t)}finally{this._busy=!1}}}static{this.styles=[C,$`
      .summary {
        margin: 0 4px 8px;
      }
      .undone {
        opacity: 0.6;
      }
      .diff {
        padding: 10px 0;
        border-top: 1px solid var(--divider-color);
        margin-top: 10px;
      }
      ul {
        margin: 4px 0 0;
        padding-left: 20px;
        font-size: 14px;
      }
    `]}};x("vitola-count-history",Rr);var vs=l`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z" /></svg>`,Ar=class extends k{constructor(){super(...arguments);this._step=0;this._error="";this._busy=!1;this._finder=!1;this._query="";this._seq=0;this._loaded="";this.recount=async()=>{let e=this._view;if(!e)return;let t=e.changed;if(this._busy=!0,await this.call(()=>ye.refresh(this.hass,e.count.id))){let s=this._view.count,a=this.steps(s).findIndex(d=>t.some(c=>c.shelf===d.shelf&&c.compartment===d.compartment));a>=0&&this.goTo(a)}this._busy=!1};this.apply=async()=>{let e=this._view;if(e){this._busy=!0,this._error="";try{this._done=await ye.apply(this.hass,e.count.id)}catch(t){this._error=w(t),await this.fetch(!1)}finally{this._busy=!1}}};this.discard=async()=>{let e=this._view;if(!(!e||!confirm(i("count.discardConfirm"))))try{await ye.discard(this.hass,e.count.id),_(this,{view:"humidors"},!0)}catch(t){this._error=w(t)}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},countId:{attribute:!1},_view:{state:!0},_step:{state:!0},_error:{state:!0},_busy:{state:!0},_finder:{state:!0},_query:{state:!0},_done:{state:!0}}}willUpdate(e){e.has("countId")&&this.countId!==this._loaded?(this._loaded=this.countId,this._view=void 0,this._done=void 0,this.fetch(!0)):e.has("index")&&this._view&&!this._done&&this.fetch(!1)}async fetch(e){await this.call(()=>ye.get(this.hass,this.countId),e)}async call(e,t=!1){let s=++this._seq;try{let n=await e();return s===this._seq&&(this._view=n,t&&(this._step=Math.min(n.count.step,this.steps(n.count).length))),this._error="",!0}catch(n){return this._error=w(n),s===this._seq&&n?.code==="not_found"&&(this._view=void 0),!1}}get humidor(){return this._view?this.index.humidors.get(this._view.count.humidor_id):void 0}steps(e){let t=this.index.humidors.get(e.humidor_id);return t?Hr(t,e):[]}edit(e){let t=this._view;if(!t)return;let s=t.count.rows.map(n=>{let a=e.find(d=>d.row.id===n.id);return a?{...n,..."counted"in a?{counted:a.counted??null}:{},...a.resolutions?{resolutions:a.resolutions}:{}}:n});this._view={...t,count:{...t.count,rows:s}},this.call(()=>ye.set(this.hass,t.count.id,e.map(({row:n,...a})=>({id:n.id,...a}))))}setCount(e,t){this.edit([{row:e,counted:Math.max(0,t)}])}goTo(e){let t=this._view;t&&(this._step=e,this._finder=!1,window.scrollTo?.({top:0}),this.call(()=>ye.set(this.hass,t.count.id,[],e)))}render(){if(this._done)return this.renderDone(this._done);let e=this._view;if(!e)return this._error?l`<div class="error-box">${this._error}</div>
            <button @click=${()=>_(this,{view:"humidors"},!0)}>${i("count.backToHumidors")}</button>`:l`<p class="muted">${i("common.loading")}</p>`;let t=e.count;if(t.status!=="open")return l`<div class="card">
        <p>${i("count.finished")}</p>
        <button @click=${()=>_(this,{view:"count-history",humidorId:t.humidor_id})}>${i("count.pastCounts")}</button>
      </div>`;let s=this.humidor;if(!s)return l`<div class="card">
        <p>${i("count.humidorGone")}</p>
        <button class="danger" @click=${this.discard}>${i("count.discard")}</button>
      </div>`;let n=Hr(s,t),a=Math.min(this._step,n.length);return l`
      ${this._error?l`<div class="error-box">${this._error}</div>`:u}
      ${e.changed.length?this.renderChanged(e.changed,s):u}
      ${a<n.length?this.renderStep(t,s,n,a):this.renderReview(t,s,n)}
      <div class="leave">
        <button class="link" @click=${()=>_(this,{view:"humidors"})}>${i("count.leaveForLater")}</button>
        <button class="link danger" @click=${this.discard}>${i("count.discard")}</button>
      </div>
    `}renderChanged(e,t){return l`<div class="card warn" role="alert">
      <h2>${i("count.changedTitle")}</h2>
      <p class="muted">${i("count.changedText")}</p>
      <ul>
        ${e.map(s=>l`<li>${s.cigar} · ${we(s.shelf,s.compartment,t)}: ${s.before} → ${s.after}</li>`)}
      </ul>
      <button class="primary" ?disabled=${this._busy} @click=${this.recount}>${i("count.countAgain")}</button>
    </div>`}renderStep(e,t,s,n){let a=s[n],d=Lr(e,a).sort((p,m)=>b(this.index.cigars.get(p.cigar_id)).localeCompare(b(this.index.cigars.get(m.cigar_id)))),c=d.filter(p=>p.counted==null),h=e.rows.filter(p=>p.counted!=null).length;return l`
      <div class="card head">
        <div class="row">
          <div class="grow">
            <div class="muted">${t.name} · ${ht(e)}</div>
            <h2>${we(a.shelf,a.compartment,t)}</h2>
          </div>
          <span class="chip">${i("count.stepOf",{n:n+1,total:s.length})}</span>
        </div>
        <div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax=${s.length} aria-valuenow=${n+1}>
          <span style="width:${(n+1)/s.length*100}%"></span>
        </div>
        <div class="muted small">${i("count.rowsCounted",{done:h,total:e.rows.length})}</div>
      </div>
      <div class="card">
        ${d.length?d.map(p=>this.renderRow(p)):l`<p class="muted">${i("count.nothingListed")}</p>`}
        <div class="spot-actions">
          ${c.length?l`<button class="primary wide" @click=${()=>this.edit(c.map(p=>({row:p,counted:p.expected})))}>
                ${vs} ${i("count.allCorrect")}
              </button>`:u}
          <button class="wide" @click=${()=>this._finder=!this._finder} aria-expanded=${this._finder?"true":"false"}>
            ${i("count.addFound")}
          </button>
        </div>
        ${this._finder?this.renderFinder(e,a):u}
      </div>
      <div class="bottom">
        <button ?disabled=${n===0} @click=${()=>this.goTo(n-1)}>${i("common.back")}</button>
        <button class="primary" @click=${()=>this.goTo(n+1)}>
          ${n+1<s.length?i("count.next"):i("count.review")}
        </button>
      </div>
    `}renderRow(e){let t=this.index.cigars.get(e.cigar_id),s=de(t),n=e.counted!=null&&e.counted===e.expected,a=e.counted!=null?e.counted-e.expected:0,d=e.counted??e.expected;return l`<div class="crow ${e.counted==null?"":n?"is-ok":"is-diff"}">
      <div class="row">
        ${s?l`<vitola-photo class="thumb" .hass=${this.hass} .photoId=${s}></vitola-photo>`:l`<span class="thumb blank"></span>`}
        <div class="grow">
          <div class="name">${b(t)}${e.found?l` <span class="chip">${i("count.found")}</span>`:u}</div>
          <div class="muted">
            ${t&&me(this.hass,t)?l`${me(this.hass,t)} · `:u}${i("count.expected",{expected:e.expected})}
            ${e.counted!=null&&!n?l` · <span class="bad">${a>0?"+":"\u2212"}${Math.abs(a)}</span>`:u}
          </div>
        </div>
        ${e.found&&!e.expected?l`<button class="link" aria-label=${i("common.remove")} @click=${()=>this.removeRow(e)}>${i("common.remove")}</button>`:u}
      </div>
      <div class="controls">
        <button
          class="tick"
          aria-pressed=${n?"true":"false"}
          @click=${()=>this.edit([{row:e,counted:n?null:e.expected}])}
        >
          ${vs} ${i("count.correct")}
        </button>
        <div class="stepper" role="group" aria-label=${i("count.counted")}>
          <button aria-label=${i("count.oneFewer")} ?disabled=${d<=0} @click=${()=>this.setCount(e,d-1)}>−</button>
          <input
            type="number"
            inputmode="numeric"
            min="0"
            aria-label=${i("count.counted")}
            .value=${e.counted==null?"":String(e.counted)}
            placeholder=${String(e.expected)}
            @change=${c=>{let h=c.target.value;this.edit([{row:e,counted:h===""?null:Math.max(0,parseInt(h,10)||0)}])}}
          />
          <button aria-label=${i("count.oneMore")} @click=${()=>this.setCount(e,d+1)}>+</button>
        </div>
      </div>
    </div>`}async removeRow(e){let t=this._view;t&&await this.call(()=>ye.removeRow(this.hass,t.count.id,e.id))}renderFinder(e,t){let s=this._query.trim().toLowerCase(),n=new Set(Lr(e,t).map(d=>d.cigar_id)),a=this.index.data.cigars.filter(d=>!n.has(d.id)).map(d=>({c:d,elsewhere:fi(this.index,e,d.id).reduce((c,h)=>c+h.quantity,0)})).filter(({c:d})=>!s||b(d).toLowerCase().includes(s)).sort((d,c)=>+(c.elsewhere>0)-+(d.elsewhere>0)||b(d.c).localeCompare(b(c.c))).slice(0,30);return l`<div class="finder">
      <input
        type="search"
        placeholder=${i("count.findCigar")}
        aria-label=${i("count.findCigar")}
        .value=${this._query}
        @input=${d=>this._query=d.target.value}
      />
      ${a.map(({c:d,elsewhere:c})=>l`<button class="pick" @click=${()=>this.addFound(t,d.id)}>
          <span class="grow">${b(d)}</span>
          <span class="muted">${c?i("count.elsewhereCount",{count:c}):i("count.noneInStock")}</span>
        </button>`)}
      <p class="muted">
        ${i("count.notInVitola")}
        <button class="link" @click=${()=>_(this,{view:"purchase",humidorId:e.humidor_id})}>${i("count.addPurchase")}</button>
        ${i("count.putItOn",{spot:we(t.shelf,t.compartment,this.humidor)})}
      </p>
    </div>`}async addFound(e,t){let s=this._view;s&&(this._finder=!1,this._query="",await this.call(()=>ye.addRow(this.hass,s.count.id,e.shelf,e.compartment,t,1)))}updated(){let e=this._view;if(!e||e.count.status!=="open"||this._done)return;let t=this.steps(e.count);if(this._step<t.length)return;let s=gs(e.count),n=e.count.rows.filter(a=>a.counted!=null).map(a=>({row:a,n:Xe(a,s)})).filter(({row:a,n:d})=>d!==0&&!fs(a,d)).map(({row:a,n:d})=>this.kindFits(a,d)?a.resolutions.length===1?{row:a,resolutions:[{...a.resolutions[0],quantity:Math.abs(d)}]}:null:{row:a,resolutions:Cl(this.index,e.count,a,d)}).filter(a=>a!==null);n.length&&this.edit(n)}kindFits(e,t){let s=t<0?mi:gi;return e.resolutions.length>0&&e.resolutions.every(n=>s.includes(n.action))}renderReview(e,t,s){let n=gs(e),a=e.rows.filter(f=>f.counted==null),d=f=>s.findIndex(y=>y.shelf===f.shelf&&y.compartment===f.compartment),c=e.rows.filter(f=>f.counted!=null&&Xe(f,n)!==0).sort((f,y)=>d(f)-d(y)),h=e.rows.filter(f=>f.counted!=null&&f.counted!==f.expected).length,p=e.rows.filter(f=>f.counted!=null&&Xe(f,n)===0&&(n.get(f.id)??0)>0),m=!a.length&&c.every(f=>fs(f,Xe(f,n)))&&!this._view?.changed.length,g=s.findIndex(f=>a.some(y=>y.shelf===f.shelf&&y.compartment===f.compartment));return l`
      <div class="card head">
        <div class="muted">${t.name} · ${ht(e)} · ${i("count.started",{ago:ut(this.hass,e.started_at)})}</div>
        <h2>${i("count.review")}</h2>
        <div class="muted">${i("count.rowsTotal",{count:e.rows.length})} · ${i("count.differences",{count:h})}</div>
      </div>
      ${a.length?l`<div class="card warn">
            ${i("count.uncounted",{count:a.length})}
            <button class="link" @click=${()=>this.goTo(Math.max(0,g))}>${i("count.goThere")}</button>
          </div>`:u}
      ${!c.length&&!a.length?l`<div class="card ok-card">
            <h2>${vs} ${i("count.everythingMatches")}</h2>
            <p class="muted">${i("count.matchesText")}</p>
          </div>`:u}
      ${c.map(f=>this.renderDiff(e,t,f,Xe(f,n),n.get(f.id)??0))}
      ${p.length?l`<div class="card">
            <h3>${i("count.explainedTitle")}</h3>
            ${p.map(f=>l`<div class="muted">
                ${b(this.index.cigars.get(f.cigar_id))} · ${we(f.shelf,f.compartment,t)}: ${i("count.movedHere",{count:n.get(f.id)})}
              </div>`)}
          </div>`:u}
      <div class="bottom">
        <button @click=${()=>this.goTo(Math.max(0,s.length-1))}>${i("common.back")}</button>
        <button class="primary" ?disabled=${!m||this._busy} @click=${this.apply}>
          ${c.length?i("count.applyCount"):i("count.saveCount")}
        </button>
      </div>
    `}renderDiff(e,t,s,n,a){let d=this.index.cigars.get(s.cigar_id),c=s.resolutions,h=c.reduce((g,f)=>g+f.quantity,0),p=fs(s,n),m=g=>this.edit([{row:s,resolutions:g}]);return l`<div class="card diff">
      <div class="row">
        <div class="grow">
          <div class="name">${b(d)}</div>
          <div class="muted">
            ${we(s.shelf,s.compartment,t)} · ${i("count.expectedCounted",{expected:s.expected,counted:s.counted})}
            ${a?l` · ${i("count.movedHere",{count:a})}`:u}
          </div>
        </div>
        <span class="chip ${n<0?"minus":"plus"}">${n<0?i("count.missing",{count:Math.abs(n)}):i("count.extra",{count:Math.abs(n)})}</span>
      </div>
      <h3>${n<0?i("count.whatHappened"):i("count.whereFrom")}</h3>
      ${c.map((g,f)=>this.renderPart(e,s,n,g,f,m))}
      ${p?u:l`<div class="bad small">${i("count.reasonsCover",{total:h,count:Math.abs(n)})}</div>`}
      ${Math.abs(n)>1&&c.length<Math.abs(n)?l`<button class="link" @click=${()=>m(this.split(c,n))}>${i("count.split")}</button>`:u}
    </div>`}split(e,t){let s=e.map(h=>({...h})),n=s.reduce((h,p)=>p.quantity>h.quantity?p:h,s[0]);n&&n.quantity>1&&(n.quantity-=1);let a=new Set(s.map(h=>h.action)),d=t<0?mi:gi,c=d.find(h=>!a.has(h))??d[0];return[...s,{action:c,quantity:n&&n.quantity>=1?1:Math.abs(t)}]}renderPart(e,t,s,n,a,d){let c=t.resolutions,h=m=>d(c.map((g,f)=>f===a?{...g,...m}:g)),p=s<0?mi:gi;return l`<div class="part">
      ${c.length>1?l`<div class="row">
            <div class="stepper small" role="group" aria-label=${i("count.sticksLabel")}>
              <button aria-label=${i("count.oneFewer")} ?disabled=${n.quantity<=1} @click=${()=>h({quantity:n.quantity-1})}>−</button>
              <span class="qty">${n.quantity}</span>
              <button aria-label=${i("count.oneMore")} @click=${()=>h({quantity:n.quantity+1})}>+</button>
            </div>
            <span class="grow muted">${i("count.stickUnit",{count:n.quantity})}</span>
            <button class="link" @click=${()=>d(c.filter((m,g)=>g!==a))}>${i("common.remove")}</button>
          </div>`:u}
      ${B(p,n.action,m=>m&&h(this.fresh(e,t,m,n.quantity)),{clearable:!1,label:m=>Mr(m)})}
      ${this.renderDetails(e,t,n,h,d,a)}
    </div>`}fresh(e,t,s,n){let a={action:s,quantity:n};if(s==="moved_here"&&(a.holding_id=fi(this.index,e,t.cigar_id)[0]?.id??null),s==="quantity"){let d=Object.keys(t.holdings).map(c=>this.index.holdings.get(c)?.purchase_id).find(Boolean);a.purchase_id=d??Vt(this.index,t.cigar_id)[0]?.id??null}if(s==="still_here"){let d=Vt(this.index,t.cigar_id).find(c=>["smoked","given_away","written_off"].some(h=>Kt(this.index,c,h)>0));a.purchase_id=d?.id??null,a.from=d?["smoked","given_away","written_off"].find(c=>Kt(this.index,d,c)>0)??null:null}if(s==="written_off"&&(a.reason="unknown"),s==="moved"){let d=this.index.data.humidors.find(c=>c.id!==e.humidor_id&&!c.archived);a.humidor_id=d?.id??e.humidor_id}return a}renderDetails(e,t,s,n,a,d){let c=h=>l`<label class="field">
      ${h}
      <input type="date" .value=${s.on??""} @change=${p=>n({on:p.target.value||null})} />
    </label>`;switch(s.action){case"smoked":return l`<div class="fields">${c(i("count.smokedOn"))}</div>
          <div class="muted small">${i("count.smokedNote")}</div>`;case"given_away":return l`<div class="fields">
          <label class="field">
            ${i("count.givenTo")}
            <input .value=${s.to??""} @change=${h=>n({to:h.target.value})} />
          </label>
          ${c(i("count.givenOn"))}
        </div>`;case"written_off":return l`${B(["lost","damaged","unknown"],s.reason??"unknown",h=>h&&n({reason:h}),{clearable:!1,label:h=>Sl(h)})}
          <div class="fields">${c(i("count.noticedOn"))}</div>
          <div class="muted small">${i("count.writtenOffNote")}</div>`;case"moved":return this.renderMoveTo(e,t,s,n);case"moved_here":return this.renderMoveFrom(e,t,s,n,a,d);case"still_here":return this.renderStillHere(t,s,n);case"quantity":{let h=Vt(this.index,t.cigar_id);return l`<label class="field">
            ${i("count.purchase")}
            <select @change=${p=>n({purchase_id:p.target.value})}>
              ${h.map(p=>l`<option value=${p.id} ?selected=${p.id===s.purchase_id}>${this.purchaseText(p.id)}</option>`)}
            </select>
          </label>
          <div class="muted small">${i("count.quantityNote")}</div>`}}}purchaseText(e){let t=this.index.purchases.get(e);if(!t)return"";let s=t.store_id?this.index.stores.get(t.store_id)?.name:"",n=t.received_on??t.ordered_on??t.created_at.slice(0,10);return[i("count.bought",{count:t.quantity}),z(this.hass,n),s].filter(Boolean).join(" \xB7 ")}renderMoveTo(e,t,s,n){let a=[];for(let h of this.index.data.humidors.filter(p=>!p.archived||p.id===e.humidor_id)){let p=(m,g)=>{if(h.id===e.humidor_id&&m===t.shelf&&g===t.compartment)return;let f=ms(e,h.id,m),y=`${h.name}${m?` \xB7 ${we(m,g)}`:""}`;a.push({value:JSON.stringify([h.id,m,g]),text:f?i("count.inThisCount",{where:y}):y,inCount:f})};p(null,null);for(let m of h.shelves){p(m,null);for(let g of h.compartments?.[m]??[])p(m,g)}}let d=JSON.stringify([s.humidor_id??null,s.shelf||null,s.shelf&&s.compartment||null]),c=a.find(h=>h.value===d);return l`<label class="field">
        ${i("count.movedTo")}
        <select
          @change=${h=>{let[p,m,g]=JSON.parse(h.target.value);n({humidor_id:p,shelf:m,compartment:g})}}
        >
          ${c?u:l`<option selected disabled value="">${i("count.pickWhere")}</option>`}
          ${a.map(h=>l`<option value=${h.value} ?selected=${h.value===d}>${h.text}</option>`)}
        </select>
      </label>
      ${c?.inCount?l`<div class="muted small">${i("count.countThereToo")}</div>`:u}`}renderMoveFrom(e,t,s,n,a,d){let c=gs(e),h=fi(this.index,e,t.cigar_id),p=e.rows.filter(g=>g.id!==t.id&&g.cigar_id===t.cigar_id&&Xe(g,c)<0),m=g=>{let f=this.index.holdings.get(g);return f?`${this.index.humidors.get(f.humidor_id)?.name??""}${f.shelf?` \xB7 ${we(f.shelf,f.compartment??null)}`:""} \xB7 ${i("count.there",{count:f.quantity})}`:""};return!h.length&&!p.length?l`<div class="muted small">${i("count.noStockElsewhere")}</div>`:l`<label class="field">
      ${i("count.cameFrom")}
      <select
        @change=${g=>{let f=g.target.value;if(f.startsWith("row:")){let y=e.rows.find(F=>F.id===f.slice(4)),R=-Xe(y,c),M=Math.min(s.quantity,R),N=[{action:"moved",quantity:M,humidor_id:e.humidor_id,shelf:t.shelf,compartment:t.compartment}];R>M&&N.push({action:"smoked",quantity:R-M}),this.edit([{row:y,resolutions:N},{row:t,resolutions:t.resolutions.filter((F,T)=>T!==d)}])}else n({holding_id:f})}}
      >
        ${s.holding_id?u:l`<option selected disabled value="">${i("count.pickWhere")}</option>`}
        ${p.map(g=>l`<option value=${`row:${g.id}`}>
            ${i("count.shortInCount",{spot:we(g.shelf,g.compartment,this.humidor),count:-Xe(g,c)})}
          </option>`)}
        ${h.map(g=>l`<option value=${g.id} ?selected=${g.id===s.holding_id}>${m(g.id)}</option>`)}
      </select>
    </label>`}renderStillHere(e,t,s){let n=["smoked","given_away","written_off"],a=Vt(this.index,e.cigar_id).filter(h=>n.some(p=>Kt(this.index,h,p)>0));if(!a.length)return l`<div class="muted small">${i("count.noTakeBack")}</div>`;let d=this.index.purchases.get(t.purchase_id??"")??a[0],c=n.filter(h=>Kt(this.index,d,h)>0);return l`<label class="field">
        ${i("count.purchase")}
        <select @change=${h=>s({purchase_id:h.target.value,from:null})}>
          ${a.map(h=>l`<option value=${h.id} ?selected=${h.id===d.id}>${this.purchaseText(h.id)}</option>`)}
        </select>
      </label>
      <div class="muted small">${i("count.markedAs")}</div>
      ${B(c,t.from??null,h=>s({purchase_id:d.id,from:h}),{clearable:!1,label:h=>i("count.takeBackOption",{label:Mr(h),count:Kt(this.index,d,h)})})}
      ${t.from==null?l`<div class="bad small">${i("count.pickOne")}</div>`:u}
      <div class="muted small">${i("count.reviewStays")}</div>`}renderDone(e){let t=e.differences.length;return l`<div class="card ok-card">
      <h2>${vs} ${t?i("count.doneApplied"):i("count.doneSaved")}</h2>
      <p>
        ${t?i("count.doneFixed",{rows:i("count.rowsChecked",{count:e.rows_checked}),count:t}):i("count.doneMatched",{rows:i("count.rowsChecked",{count:e.rows_checked})})}
        ${i("count.doneMatches",{name:e.humidor_name})}
      </p>
      <div class="actions">
        <button @click=${()=>_(this,{view:"count-history",humidorId:e.humidor_id},!0)}>${i("count.pastCounts")}</button>
        <button class="primary" @click=${()=>_(this,{view:"humidors"},!0)}>${i("common.done")}</button>
      </div>
    </div>`}static{this.styles=[C,$`
      .head h2 {
        margin: 2px 0 8px;
      }
      .progress {
        height: 6px;
        border-radius: 3px;
        background: var(--divider-color);
        overflow: hidden;
        margin-bottom: 6px;
      }
      .progress span {
        display: block;
        height: 100%;
        background: var(--primary-color);
        transition: width 0.2s;
      }
      .small {
        font-size: 13px;
      }
      svg {
        width: 20px;
        height: 20px;
        fill: currentColor;
        vertical-align: -4px;
      }
      .crow {
        padding: 12px 0;
        border-bottom: 1px solid var(--divider-color);
      }
      .crow:last-of-type {
        border-bottom: none;
      }
      .name {
        font-weight: 500;
      }
      .thumb {
        width: 44px;
        height: 44px;
        flex: none;
        border-radius: 6px;
      }
      .thumb.blank {
        background: var(--secondary-background-color);
      }
      .controls {
        display: flex;
        gap: 10px;
        margin-top: 10px;
      }
      .tick {
        flex: 1;
        min-height: 48px;
        font-size: 16px;
        border-radius: 24px;
        color: var(--primary-text-color);
      }
      .tick[aria-pressed="true"] {
        background: var(--success-color, #43a047);
        border-color: var(--success-color, #43a047);
        color: #fff;
      }
      .is-diff .tick {
        border-color: var(--warning-color, #ffa600);
      }
      .stepper {
        display: flex;
        align-items: center;
        border: 1px solid var(--divider-color);
        border-radius: 24px;
        overflow: hidden;
      }
      .stepper button {
        border: none;
        border-radius: 0;
        width: 48px;
        min-height: 48px;
        font-size: 22px;
        padding: 0;
        color: var(--primary-text-color);
      }
      .stepper input {
        width: 52px;
        border: none;
        border-radius: 0;
        text-align: center;
        background: transparent;
        padding: 0;
        min-height: 48px;
        -moz-appearance: textfield;
      }
      .stepper input::-webkit-inner-spin-button,
      .stepper input::-webkit-outer-spin-button {
        -webkit-appearance: none;
      }
      .is-diff .stepper {
        border-color: var(--warning-color, #ffa600);
      }
      .stepper.small button {
        width: 40px;
        min-height: 36px;
      }
      .qty {
        min-width: 28px;
        text-align: center;
        font-weight: 500;
      }
      .spot-actions {
        display: flex;
        flex-direction: column;
        gap: 8px;
        margin-top: 12px;
      }
      .wide {
        min-height: 48px;
        font-size: 15px;
      }
      .finder {
        display: flex;
        flex-direction: column;
        gap: 6px;
        margin-top: 12px;
      }
      .pick {
        display: flex;
        gap: 8px;
        align-items: center;
        text-align: left;
        min-height: 48px;
        color: var(--primary-text-color);
        border-radius: 12px;
      }
      .bottom {
        position: sticky;
        bottom: 0;
        z-index: 1;
        display: flex;
        gap: 12px;
        padding: 12px 0 calc(12px + env(safe-area-inset-bottom));
        background: var(--primary-background-color);
      }
      .bottom button {
        flex: 1;
        min-height: 52px;
        font-size: 16px;
        border-radius: 26px;
      }
      .leave {
        display: flex;
        justify-content: space-between;
        margin-top: 8px;
      }
      .warn {
        border-color: var(--warning-color, #ffa600);
      }
      .warn ul {
        padding-left: 20px;
        margin: 8px 0 12px;
      }
      .ok-card h2 {
        color: var(--success-color, #43a047);
      }
      .diff h3 {
        margin-top: 12px;
      }
      .chip.minus {
        background: rgba(219, 68, 55, 0.15);
        color: var(--error-color, #db4437);
      }
      .chip.plus {
        background: rgba(255, 166, 0, 0.18);
        color: var(--primary-text-color);
      }
      .part {
        display: flex;
        flex-direction: column;
        gap: 8px;
        padding: 10px 0;
        border-top: 1px dashed var(--divider-color);
      }
      h3 + .part {
        border-top: none;
      }
      .part .field {
        margin-bottom: 0;
      }
    `]}};x("vitola-count-view",Ar);var Or=()=>({who:"",name:"",what:"",text:"",score:"",note:""});function Yt(o,r){let e=[];for(let[t,s]of o.entries()){let n=o.length>1?t+1:0;if(!s.who)return{people:e,error:n?i("gathering.errWhoN",{n}):i("gathering.errWho")};if(s.who==="new"&&!s.name.trim())return{people:e,error:n?i("gathering.errNameN",{n}):i("gathering.errName")};let a={};if(s.who.startsWith("u:")?a.user_id=s.who.slice(2):s.who.startsWith("g:")?a.guest_id=s.who.slice(2):a.guest_name=s.name.trim(),s.what.startsWith("h:")&&(a.holding_id=s.what.slice(2)),s.what.startsWith("c:")&&(a.cigar_id=s.what.slice(2)),s.what.startsWith("n:")&&(a.number=Number(s.what.slice(2))),!a.user_id){if((s.what==="own"||!s.what)&&s.text.trim()&&(a.cigar_text=s.text.trim()),s.score.trim()!==""){let d=Number(s.score);if(Number.isNaN(d)||d<0||d>r)return{people:e,error:n?i("gathering.errScoreN",{n,scale:r}):i("gathering.errScore",{scale:r})};a.score=d}s.note.trim()&&(a.note=s.note.trim())}e.push(a)}return{people:e,error:null}}var Nr=class extends k{constructor(){super(...arguments);this.users=[];this.lines=[];this.taken=[];this.numbers=[]}static{this.properties={hass:{attribute:!1},index:{attribute:!1},users:{attribute:!1},lines:{attribute:!1},me:{attribute:!1},taken:{attribute:!1},numbers:{attribute:!1}}}emit(e){this.lines=e,this.dispatchEvent(new CustomEvent("lines-changed",{detail:e}))}change(e,t){this.emit(this.lines.map((s,n)=>n===e?{...s,...t}:s))}render(){return l`
      ${this.lines.map((e,t)=>this.renderLine(e,t))}
      <button class="add" @click=${()=>this.emit([...this.lines,Or()])}>${i("gathering.addPerson")}</button>
    `}left(e,t){let s=this.index.holdings.get(e);if(!s)return 0;let n=this.taken.filter(a=>a===e).length+this.lines.filter((a,d)=>d!==t&&a.what==="h:"+e).length;return s.quantity-n}renderLine(e,t){let s=e.who.startsWith("u:"),n=e.who&&!s,a=this.users.filter(p=>p.id!==this.me),d=[...this.index.data.holdings].filter(p=>this.left(p.id,t)>0||e.what==="h:"+p.id).sort((p,m)=>b(this.index.cigarOf(p)).localeCompare(b(this.index.cigarOf(m)))),c=[...this.index.data.cigars].sort((p,m)=>b(p).localeCompare(b(m))),h=Number(this.index.settings.score_scale);return l`<div class="person">
      <div class="row">
        <select
          class="grow"
          aria-label=${i("gathering.who")}
          @change=${p=>{let m=p.target.value,g=m.startsWith("u:")&&e.what==="own"?"":e.what;this.change(t,{who:m,what:g})}}
        >
          <option value="" ?selected=${!e.who} disabled>${i("gathering.whoPick")}</option>
          ${a.length?l`<optgroup label=${i("gathering.household")}>
                ${a.map(p=>l`<option value=${"u:"+p.id} ?selected=${e.who==="u:"+p.id}>${p.name}</option>`)}
              </optgroup>`:u}
          <optgroup label=${i("gathering.guests")}>
            ${jt(this.index).map(p=>l`<option value=${"g:"+p.id} ?selected=${e.who==="g:"+p.id}>${p.name}</option>`)}
            <option value="new" ?selected=${e.who==="new"}>${i("gathering.newGuest")}</option>
          </optgroup>
        </select>
        <button class="link danger" aria-label=${i("gathering.removePerson")} @click=${()=>this.emit(this.lines.filter((p,m)=>m!==t))}>✕</button>
      </div>
      ${e.who==="new"?l`<input class="spaced" placeholder=${i("gathering.guestNamePlaceholder")} autocomplete="off" .value=${e.name} @input=${p=>this.change(t,{name:p.target.value})} />`:u}
      ${e.who&&this.numbers.length?l`<select class="spaced" aria-label=${i("blind.whichNumber")} @change=${p=>this.change(t,{what:p.target.value})}>
            <option value="" ?selected=${!e.what}>${i("blind.notTasting")}</option>
            ${this.numbers.map(p=>l`<option value=${"n:"+p} ?selected=${e.what==="n:"+p}>${Ie(p)}</option>`)}
          </select>`:u}
      ${e.who&&!this.numbers.length?l`<select class="spaced" aria-label=${i("gathering.whatSmoked")} @change=${p=>this.change(t,{what:p.target.value})}>
            ${s?l`<option value="" ?selected=${!e.what}>${i("gathering.addThemselves")}</option>`:l`<option value="own" ?selected=${e.what==="own"||!e.what}>${i("gathering.broughtOwn")}</option>`}
            ${d.length?l`<optgroup label=${n?i("gathering.fromHumidorsGiven"):i("gathering.fromHumidors")}>
                  ${d.map(p=>{let g=[this.index.humidors.get(p.humidor_id)?.name,_e(p.shelf,p.compartment)].filter(Boolean).join(" \xB7 ");return l`<option value=${"h:"+p.id} ?selected=${e.what==="h:"+p.id}>
                      ${b(this.index.cigarOf(p))} — ${g} (${this.left(p.id,t)})
                    </option>`})}
                </optgroup>`:u}
            <optgroup label=${i("gathering.notFromHumidors")}>
              ${c.map(p=>l`<option value=${"c:"+p.id} ?selected=${e.what==="c:"+p.id}>${b(p)}</option>`)}
            </optgroup>
          </select>`:u}
      ${n&&!this.numbers.length&&(e.what==="own"||!e.what)?l`<input class="spaced" placeholder=${i("gathering.whatSmokedOptional")} .value=${e.text} @input=${p=>this.change(t,{text:p.target.value})} />`:u}
      ${e.what.startsWith("h:")?l`<div class="muted small">${n?i("gathering.stickGiven"):i("gathering.stickMember")}</div>`:u}
      ${n?l`<div class="row verdict">
            <input
              class="score-in"
              type="number"
              inputmode="decimal"
              min="0"
              max=${h}
              step=${h===100?1:.5}
              placeholder=${i("gathering.score")}
              aria-label=${i("gathering.theirScore")}
              .value=${e.score}
              @input=${p=>this.change(t,{score:p.target.value})}
            />
            <input class="grow" placeholder=${i("gathering.verdictOptional")} .value=${e.note} @input=${p=>this.change(t,{note:p.target.value})} />
          </div>`:u}
    </div>`}static{this.styles=[C,$`
      .person {
        border-top: 1px solid var(--divider-color);
        padding: 12px 0;
      }
      .person:first-child {
        border-top: none;
        padding-top: 0;
      }
      .spaced {
        margin-top: 8px;
      }
      .verdict {
        margin-top: 8px;
      }
      input.score-in {
        width: 84px;
        flex: none;
      }
      .small {
        font-size: 13px;
        margin-top: 4px;
      }
      .add {
        margin-top: 4px;
      }
    `]}};x("vitola-gathering-people",Nr);var Ih=["indoor","outdoor","covered_outdoor"],Fr=class extends k{constructor(){super(...arguments);this._title="";this._notes="";this._place=null;this._setting=null;this._started="";this._photos=[];this._people=[];this._users=[];this._error="";this._busy=!1;this.save=()=>this.run(async()=>{if(!this._started)throw new Error(i("gathering.errWhen"));let{people:e,error:t}=Yt(this._people.filter(s=>s.who||s.name),Number(this.index.settings.score_scale));if(t)throw new Error(t);await G.update(this.hass,this.gatheringId,{title:this._title,notes:this._notes,place_id:this._place,setting:this._setting,started_at:Ne(this._started),photo_ids:this._photos}),e.length&&await G.addPeople(this.hass,this.gatheringId,e),this._people=[],_(this,{view:"gathering",id:this.gatheringId},!0)});this.deleteGathering=()=>{if(confirm(i("gathering.confirmDelete")))return this.run(async()=>{await G.remove(this.hass,this.gatheringId),_(this,{view:"journal"},!0)})}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},gatheringId:{attribute:!1},_title:{state:!0},_notes:{state:!0},_place:{state:!0},_setting:{state:!0},_started:{state:!0},_photos:{state:!0},_people:{state:!0},_users:{state:!0},_error:{state:!0},_busy:{state:!0}}}connectedCallback(){super.connectedCallback(),G.users(this.hass).then(t=>this._users=t).catch(()=>{});let e=ie(this.index,this.gatheringId);e&&(this._title=e.title,this._notes=e.notes,this._place=e.place_id,this._setting=e.setting,this._started=Ae(e.started_at),this._photos=[...e.photo_ids])}render(){let e=ie(this.index,this.gatheringId);return e?l`
      <div class="card">
        <div class="fields">
          <label class="field wide">
            ${i("gathering.title")}
            <input .value=${this._title} placeholder=${i("gathering.titlePlaceholder")} @input=${t=>this._title=t.target.value} />
          </label>
          <label class="field started">
            ${i("gathering.started")}
            <input type="datetime-local" .value=${this._started} @change=${t=>this._started=t.target.value} />
          </label>
          <label class="field">
            ${i("gathering.place")}
            <select @change=${t=>{let s=t.target.value||null;this._place=s,s&&(this._setting=this.index.places.get(s).setting)}}>
              <option value="" ?selected=${!this._place}>${i("common.notSet")}</option>
              ${this.index.data.places.map(t=>l`<option value=${t.id} ?selected=${t.id===this._place}>${t.name}</option>`)}
            </select>
          </label>
        </div>
        ${B(Ih,this._setting,t=>this._setting=t,{label:t=>P("setting",t)})}
        <label class="field spaced">
          ${i("gathering.notes")}
          <textarea .value=${this._notes} @input=${t=>this._notes=t.target.value}></textarea>
        </label>
        <p class="muted hint">${i("gathering.followHint")}</p>
      </div>

      <div class="card">
        <h3>${i("gathering.photos")}</h3>
        <vitola-photos .hass=${this.hass} .photoIds=${this._photos} kind="smoke" editable @photos-changed=${t=>this._photos=t.detail}></vitola-photos>
      </div>

      <div class="card">
        <h3>${i("gathering.whoWasThere")}</h3>
        ${e.people.map(t=>this.renderPerson(t))}
        <h3>${i("gathering.addPeople")}</h3>
        <vitola-gathering-people
          .hass=${this.hass}
          .index=${this.index}
          .users=${this._users.filter(t=>!e.people.some(s=>s.user_id===t.id))}
          .lines=${this._people}
          .numbers=${Ce(e)?e.blind.numbers.map(t=>t.number):[]}
          @lines-changed=${t=>this._people=t.detail}
        ></vitola-gathering-people>
      </div>

      ${this._error?l`<div class="error-box">${this._error}</div>`:u}
      <div class="actions">
        ${Ce(e)?u:l`<button class="danger" ?disabled=${this._busy} @click=${this.deleteGathering}>${i("common.delete")}</button>`}
        <span class="grow"></span>
        <button @click=${()=>V(this)}>${i("common.cancel")}</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>${i("common.save")}</button>
      </div>
    `:l`<div class="card">${i("gathering.deleted")}</div>`}renderPerson(e){let t=ie(this.index,this.gatheringId),s=Ce(t)&&!!e.number;if(e.user_id){let d=Ji(this.index,t).filter(c=>c.smoked_by===e.user_id).length;return l`<div class="line">
        <span class="grow">${ae(this._users,e.user_id,this.hass.user?.id)} <span class="muted">· ${e.number?Ie(e.number)+" \xB7 ":""}${d?i("gathering.smokes",{count:d}):i("gathering.noSmokeYet")}</span></span>
        ${s?u:l`<button class="link danger" ?disabled=${this._busy} @click=${()=>this.removePerson(e,d?i("gathering.reviewStays"):"")}>${i("common.remove")}</button>`}
      </div>`}let n=Number(this.index.settings.score_scale),a=it(this.index.settings,e.score??null);return l`<div class="line guest">
      <div class="row">
        <span class="grow">${Je(this.index,e.guest_id)} <span class="muted">· ${e.number?Ie(e.number)+(e.cigar_id?" \xB7 ":""):""}${Qi(this.index,e)||(e.number?"":i("gathering.cigarNotNoted"))}${e.purchase_id?", "+i("gathering.fromMyHumidor"):""}</span></span>
        ${s?u:l`<button class="link danger" ?disabled=${this._busy} @click=${()=>this.removePerson(e,e.purchase_id?i("gathering.stickStays"):"")}>${i("common.remove")}</button>`}
      </div>
      <div class="row">
        <input
          class="score-in"
          type="number"
          inputmode="decimal"
          min="0"
          max=${n}
          placeholder=${i("gathering.score")}
          aria-label=${i("gathering.theirScore")}
          .value=${a==null?"":String(a)}
          @change=${d=>{let c=d.target.value;this.updatePerson(e,{score:c===""?null:Number(c)})}}
        />
        ${!e.cigar_id&&!e.number?l`<input placeholder=${i("gathering.whatSmoked")} .value=${e.cigar_text??""} @change=${d=>this.updatePerson(e,{cigar_text:d.target.value})} />`:u}
      </div>
      <input class="note" placeholder=${i("gathering.verdict")} .value=${e.note??""} @change=${d=>this.updatePerson(e,{note:d.target.value})} />
    </div>`}async run(e){this._error="",this._busy=!0;try{await e()}catch(t){this._error=w(t)}finally{this._busy=!1}}updatePerson(e,t){return this.run(()=>G.updatePerson(this.hass,this.gatheringId,e.id,t))}removePerson(e,t){let s=e.user_id?ae(this._users,e.user_id):Je(this.index,e.guest_id);if(confirm(i("gathering.confirmRemove",{who:s})+(t?" "+t:"")))return this.run(()=>G.removePerson(this.hass,this.gatheringId,e.id))}static{this.styles=[C,$`
      .card > h3:first-child {
        margin-top: 0;
      }
      .spaced {
        margin-top: 12px;
      }
      .started {
        grid-column: span 2;
      }
      @media (max-width: 450px) {
        .started {
          grid-column: 1 / -1;
        }
      }
      .hint {
        margin: 0;
      }
      .line {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 8px 0;
        border-bottom: 1px solid var(--divider-color);
      }
      .line.guest {
        display: flex;
        flex-direction: column;
        align-items: stretch;
      }
      input.score-in {
        width: 84px;
        flex: none;
      }
      .actions .grow {
        flex: 1;
      }
    `]}};x("vitola-gathering-form",Fr);var Dr=class extends k{constructor(){super(...arguments);this._users=[];this._error="";this._busy=!1}static{this.properties={hass:{attribute:!1},index:{attribute:!1},gatheringId:{attribute:!1},_users:{state:!0},_error:{state:!0},_busy:{state:!0}}}connectedCallback(){super.connectedCallback(),G.users(this.hass).then(e=>this._users=e).catch(()=>{})}render(){let e=ie(this.index,this.gatheringId);if(!e)return l`<div class="card">${i("gathering.deleted")}</div>`;let t=this.hass.user?.id,s=e.place_id?this.index.places.get(e.place_id):void 0,n=Ji(this.index,e),a=n.some(g=>g.smoked_by===t),d=n.filter(g=>!g.blind),c=e.people.filter(g=>g.user_id&&!g.number&&!n.some(f=>f.smoked_by===g.user_id)),h=e.people.filter(g=>!g.user_id&&!g.number),p=n.find(g=>g.smoked_by===t&&xe(g)&&g.score==null),m=Object.entries(e.conditions).filter(([g,f])=>At.includes(g)&&Te(g,f));return l`
      <div class="card">
        <h2>${ke(this.hass,this.index,e)}</h2>
        <div class="muted">${[ce(this.hass,e.started_at),s?.name,e.setting&&s?.setting!==e.setting?P("setting",e.setting).toLowerCase():""].filter(Boolean).join(" \xB7 ")}</div>
        <div class="muted">${i("gathering.with",{names:We(Ut(this.index,this._users,e,t))})}</div>
        ${e.blind?l`<div class="row wrap blind-state">
              <span class="chip">${i("blind.tasting")}</span>
              <span class="muted">${e.blind.revealed_at?i("blind.revealedAt",{when:ce(this.hass,e.blind.revealed_at)}):i("blind.notRevealed")}</span>
            </div>`:u}
        ${e.notes?l`<p class="notes">${e.notes}</p>`:u}
        ${m.length?l`<div class="conditions">${m.map(([g,f])=>l`<span class="chip">${Nt(g)} ${Te(g,f)}</span>`)}</div>`:u}
      </div>

      ${p?l`<button class="primary wide" @click=${()=>_(this,{view:"review-form",id:p.id})}>${i("blind.scoreMine",{number:p.blind.number})}</button>`:!a&&!Ce(e)?l`<button class="primary wide" @click=${()=>_(this,{view:"review-form",gatheringId:e.id})}>${i("gathering.addMySmoke")}</button>`:u}

      ${e.blind?this.renderBlind(e,n):u}

      ${!e.blind||d.length||c.length?l`<div class="card">
        <h3>${i("gathering.sticks")}</h3>
        ${d.map(g=>this.renderReview(g))}
        ${c.map(g=>l`<div class="stick waiting">
            <div class="who">${ae(this._users,g.user_id,t)}</div>
            <div class="muted">${i("gathering.hasntAdded")}</div>
          </div>`)}
        ${!d.length&&!c.length?l`<p class="muted">${i("gathering.noHouseholdSmokes")}</p>`:u}
      </div>`:u}

      ${h.length?l`<div class="card">
            <h3>${i("gathering.guests")}</h3>
            <p class="muted hint">${i("gathering.guestsHint")}</p>
            ${h.map(g=>l`<div class="stick">
                <div class="grow">
                  <div class="who">${Je(this.index,g.guest_id)}</div>
                  <div class="muted">${Qi(this.index,g)||i("gathering.cigarNotNotedCap")}${g.purchase_id?" \xB7 "+i("gathering.fromMyHumidor"):g.cigar_id||g.cigar_text?" \xB7 "+i("gathering.broughtOwnLower"):""}</div>
                  ${g.note?l`<div class="muted clip">“${g.note}”</div>`:u}
                </div>
                ${g.score!=null?l`<span class="score guest">${J(this.index.settings,g.score)}</span>`:u}
              </div>`)}
          </div>`:u}

      ${this.renderCompare(n.filter(g=>!xe(g)))}

      ${e.photo_ids.length?l`<div class="card"><vitola-photos .hass=${this.hass} .photoIds=${e.photo_ids}></vitola-photos></div>`:u}

      ${this._error?l`<div class="error-box">${this._error}</div>`:u}
      ${this.index.readOnly?u:l`<div class="actions">
            <button class="primary" @click=${()=>_(this,{view:"gathering-form",id:e.id})}>${i("common.edit")}</button>
          </div>`}
    `}renderBlind(e,t){let s=this.hass.user?.id,n=Ce(e),a=Ka(e,s);return l`
      ${n&&a?l`<div class="card answer">
            <h3>${i("blind.onlyYou")}</h3>
            ${e.blind.numbers.map(d=>l`<div class="muted">${Ie(d.number)}: ${b(this.index.cigars.get(d.cigar_id??""))}${d.purchase_id?" \xB7 "+i("gathering.fromMyHumidor"):""}</div>`)}
            ${this.index.readOnly?u:l`<p class="muted hint">${i("blind.revealHint")}</p>
                  <button class="primary" ?disabled=${this._busy} @click=${()=>this.reveal(e)}>${i("blind.reveal")}</button>`}
          </div>`:n?l`<div class="card"><span class="muted">${i("blind.waitForHost")}</span></div>`:u}
      ${e.blind.numbers.map(d=>{let c=Ya(e,d.number),h=c?this.index.cigars.get(c):void 0,p=t.filter(g=>g.blind?.number===d.number),m=e.people.filter(g=>!g.user_id&&g.number===d.number);return l`<div class="card">
          <h3>${Ie(d.number)}</h3>
          ${!n&&c?l`<div class="revealed"><a class="plain" href="#" @click=${g=>{g.preventDefault(),_(this,{view:"cigar",id:c})}}>${b(h)}</a></div>`:u}
          ${p.map(g=>this.renderBlindSmoke(g,n,c))}
          ${m.map(g=>this.renderGuestVerdict(g,n&&!a))}
          ${!p.length&&!m.length?l`<p class="muted">${i("blind.nobody")}</p>`:u}
        </div>`})}
    `}renderBlindSmoke(e,t,s){let n=this.hass.user?.id,a=e.smoked_by===n,d=this.index.settings,c=!t||a,h=!t&&s?Ja(this.index,s,e.smoked_by,e.gathering_id??void 0):null,p=!t&&e.score!=null&&h!=null?a?i("blind.youGaveUsually",{score:J(d,e.score),usual:J(d,h)}):i("blind.usually",{usual:J(d,h)}):e.blind?.knew?i("blind.knew"):"";return l`<div class="stick" @click=${()=>_(this,{view:a&&t?"review-form":"review",id:e.id})}>
      <div class="grow">
        <div class="who">${ae(this._users,e.smoked_by,n)}</div>
        ${p?l`<div class="muted">${p}</div>`:u}
        ${c&&e.summary?l`<div class="muted clip">${e.summary}</div>`:u}
      </div>
      ${c?e.score!=null?l`<span class="score">${J(d,e.score)}</span>`:l`<span class="muted">–</span>`:l`<span class="muted">${e.score!=null?i("blind.scored"):i("blind.notScored")}</span>`}
    </div>`}renderGuestVerdict(e,t){return l`<div class="stick">
      <div class="grow">
        <div class="who">${Je(this.index,e.guest_id)} <span class="muted">· ${i("blind.guest")}</span></div>
        ${!t&&e.note?l`<div class="muted clip">“${e.note}”</div>`:u}
      </div>
      ${e.score!=null?t?l`<span class="muted">${i("blind.scored")}</span>`:l`<span class="score guest">${J(this.index.settings,e.score)}</span>`:u}
    </div>`}async reveal(e){if(confirm(i("blind.confirmReveal"))){this._error="",this._busy=!0;try{await G.reveal(this.hass,e.id)}catch(t){this._error=w(t)}finally{this._busy=!1}}}renderReview(e){let t=this.index.cigars.get(e.cigar_id??""),s=e.photo_ids[0]??de(t);return l`<div class="stick" @click=${()=>_(this,{view:"review",id:e.id})}>
      ${s?l`<vitola-photo class="thumb" .hass=${this.hass} .photoId=${s} @click=${n=>n.stopPropagation()}></vitola-photo>`:u}
      <div class="grow">
        <div class="who">${ae(this._users,e.smoked_by,this.hass.user?.id)}</div>
        <div class="muted">${b(t)}</div>
        ${e.summary?l`<div class="muted clip">${e.summary}</div>`:u}
      </div>
      ${e.score!=null?l`<span class="score">${J(this.index.settings,e.score)}</span>`:l`<span class="muted">–</span>`}
    </div>`}renderCompare(e){let t=new Map;for(let n of e)n.cigar_id&&t.set(n.cigar_id,[...t.get(n.cigar_id)??[],n]);let s=[...t.entries()].filter(([,n])=>n.length>1);return s.length?s.map(([n,a])=>{let d=ve.map(c=>{let h=[...new Set(a.flatMap(p=>p.thirds[c].flavors.map(m=>m.tag)))].sort();return{third:c,tags:h}}).filter(c=>c.tags.length);return l`<div class="card">
        <h3>${i("gathering.compared",{cigar:b(this.index.cigars.get(n))})}</h3>
        ${d.length?l`<div class="table-wrap"><table>
              <thead>
                <tr><th></th>${a.map(c=>l`<th>${ae(this._users,c.smoked_by)}</th>`)}</tr>
              </thead>
              <tbody>
                ${d.map(({third:c,tags:h})=>l`<tr class="third"><td colspan=${a.length+1}>${je(c)}</td></tr>
                    ${h.map(p=>l`<tr>
                        <td>${se(p)}</td>
                        ${a.map(m=>{let g=m.thirds[c].flavors.find(f=>f.tag===p)?.intensity??0;return l`<td class="dots" aria-label=${g?i("gathering.intensity",{n:g}):i("gathering.notNoted")}>${g?"\u25CF".repeat(g):"\xB7"}</td>`})}
                      </tr>`)}`)}
              </tbody>
            </table></div>`:l`<p class="muted">${i("gathering.noFlavors")}</p>`}
      </div>`}):u}static{this.styles=[C,$`
      .notes {
        white-space: pre-wrap;
      }
      .conditions {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        margin-top: 8px;
      }
      .card > h3:first-child {
        margin-top: 0;
      }
      .hint {
        margin-top: 0;
      }
      button.wide {
        width: 100%;
        margin-bottom: 12px;
        min-height: 44px;
      }
      .stick {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 8px 0;
        border-top: 1px solid var(--divider-color);
        cursor: pointer;
      }
      .stick:first-of-type {
        border-top: none;
      }
      .stick.waiting {
        display: block;
        cursor: default;
      }
      .thumb {
        width: 48px;
        height: 48px;
        flex: none;
      }
      .who {
        font-weight: 500;
      }
      .clip {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .score.guest {
        background: var(--secondary-background-color);
        color: var(--primary-text-color);
      }
      .blind-state {
        margin-top: 6px;
        gap: 8px;
        align-items: center;
      }
      .revealed {
        font-size: 18px;
        font-weight: 500;
        margin: -4px 0 4px;
      }
      .answer {
        border-left: 3px solid var(--primary-color);
      }
      .table-wrap {
        overflow-x: auto;
      }
      table {
        border-collapse: collapse;
        width: 100%;
        font-size: 14px;
      }
      th {
        text-align: center;
        font-weight: 500;
        padding: 4px 6px;
        white-space: nowrap;
      }
      td {
        padding: 3px 6px;
      }
      td.dots {
        text-align: center;
        color: var(--primary-color);
        letter-spacing: -1px;
      }
      tr.third td {
        color: var(--secondary-text-color);
        font-size: 12px;
        text-transform: uppercase;
        padding-top: 10px;
      }
    `]}};x("vitola-gathering-view",Dr);var Ph=["indoor","outdoor","covered_outdoor"],Br=class extends k{constructor(){super(...arguments);this._title="";this._place=null;this._setting=null;this._started=Ae(new Date().toISOString());this._numbers=["",""];this._mine="n:1";this._people=[];this._users=[];this._error="";this._busy=!1;this.save=async()=>{this._error="";let e=this.hass.user?.id,t=this._numbers.findIndex(c=>!c);if(t>=0)return void(this._error=i("blind.errNumber",{number:t+1}));if(!this._started)return void(this._error=i("gathering.errWhen"));let{people:s,error:n}=Yt(this._people,Number(this.index.settings.score_scale));if(n)return void(this._error=n);let a=e?[{user_id:e,...this._mine?{number:Number(this._mine.slice(2))}:{}}]:[],d=this._numbers.map(c=>c.startsWith("h:")?{holding_id:c.slice(2)}:{cigar_id:c.slice(2)});this._busy=!0;try{let c=await G.log(this.hass,{title:this._title,place_id:this._place,setting:this._setting,started_at:Ne(this._started)},void 0,[...a,...s],!0,d);_(this,{view:"gathering",id:c.id},!0)}catch(c){this._error=w(c)}finally{this._busy=!1}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_title:{state:!0},_place:{state:!0},_setting:{state:!0},_started:{state:!0},_numbers:{state:!0},_mine:{state:!0},_people:{state:!0},_users:{state:!0},_error:{state:!0},_busy:{state:!0}}}connectedCallback(){super.connectedCallback(),G.users(this.hass).then(t=>this._users=t).catch(()=>{});let e=this.index.defaultPlace(this.hass.user?.id);e&&(this._place=e.id,this._setting=e.setting)}takers(e){return[this._mine,...this._people.map(t=>t.what)].filter(t=>t==="n:"+e).length}render(){let e=this._numbers.map((t,s)=>s+1);return l`
      <div class="card">
        <p class="muted intro">${i("blind.intro")}</p>
        <div class="fields">
          <label class="field wide">
            ${i("gathering.title")}
            <input .value=${this._title} placeholder=${i("blind.titlePlaceholder")} @input=${t=>this._title=t.target.value} />
          </label>
          <label class="field started">
            ${i("gathering.started")}
            <input type="datetime-local" .value=${this._started} @change=${t=>this._started=t.target.value} />
          </label>
          <label class="field">
            ${i("gathering.place")}
            <select @change=${t=>{let s=t.target.value||null;this._place=s,s&&(this._setting=this.index.places.get(s).setting)}}>
              <option value="" ?selected=${!this._place}>${i("common.notSet")}</option>
              ${this.index.data.places.map(t=>l`<option value=${t.id} ?selected=${t.id===this._place}>${t.name}</option>`)}
            </select>
          </label>
        </div>
        ${B(Ph,this._setting,t=>this._setting=t,{label:t=>P("setting",t)})}
      </div>

      <div class="card">
        <h3>${i("blind.numbers")}</h3>
        <p class="muted hint">${i("blind.numbersHint")}</p>
        ${this._numbers.map((t,s)=>this.renderNumber(t,s))}
        <button class="add" ?disabled=${this._numbers.length>=20} @click=${()=>this._numbers=[...this._numbers,""]}>${i("blind.addNumber")}</button>
        <p class="muted hint small">${i("blind.stockHint")}</p>
      </div>

      <div class="card">
        <h3>${i("blind.whoTastes")}</h3>
        <label class="field">
          ${i("blind.yourNumber")}
          <select @change=${t=>this._mine=t.target.value}>
            <option value="" ?selected=${!this._mine}>${i("blind.notTasting")}</option>
            ${e.map(t=>l`<option value=${"n:"+t} ?selected=${this._mine==="n:"+t}>${Ie(t)}</option>`)}
          </select>
        </label>
        <p class="muted hint small">${i("blind.hostKnows")}</p>
        <vitola-gathering-people
          .hass=${this.hass}
          .index=${this.index}
          .users=${this._users}
          .me=${this.hass.user?.id}
          .numbers=${e}
          .lines=${this._people}
          @lines-changed=${t=>this._people=t.detail}
        ></vitola-gathering-people>
      </div>

      ${this._error?l`<div class="error-box">${this._error}</div>`:u}
      <div class="actions">
        <span class="grow"></span>
        <button @click=${()=>V(this)}>${i("common.cancel")}</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>${i("blind.start")}</button>
      </div>
    `}renderNumber(e,t){let s=t+1,n=[...this.index.data.holdings].sort((p,m)=>b(this.index.cigarOf(p)).localeCompare(b(this.index.cigarOf(m)))),a=[...this.index.data.cigars].sort((p,m)=>b(p).localeCompare(b(m))),d=this.takers(s),c=e.startsWith("h:")?this.index.holdings.get(e.slice(2)):void 0,h=c&&d>c.quantity;return l`<div class="number">
      <div class="row">
        <span class="tag">${Ie(s)}</span>
        <select class="grow" aria-label=${i("blind.cigarOf",{number:s})} @change=${p=>{let m=[...this._numbers];m[t]=p.target.value,this._numbers=m}}>
          <option value="" ?selected=${!e} disabled>${i("blind.pickCigar")}</option>
          ${n.length?l`<optgroup label=${i("gathering.fromHumidors")}>
                ${n.map(p=>{let g=[this.index.humidors.get(p.humidor_id)?.name,_e(p.shelf,p.compartment)].filter(Boolean).join(" \xB7 ");return l`<option value=${"h:"+p.id} ?selected=${e==="h:"+p.id}>${b(this.index.cigarOf(p))} — ${g} (${p.quantity})</option>`})}
              </optgroup>`:u}
          <optgroup label=${i("gathering.notFromHumidors")}>
            ${a.map(p=>l`<option value=${"c:"+p.id} ?selected=${e==="c:"+p.id}>${b(p)}</option>`)}
          </optgroup>
        </select>
        ${this._numbers.length>1?l`<button class="link danger" aria-label=${i("blind.removeNumber",{number:s})} @click=${()=>this.removeNumber(t)}>✕</button>`:u}
      </div>
      <div class="muted small ${h?"warn":""}">
        ${h?i("blind.short",{count:c.quantity}):i("blind.tasters",{count:d})}
      </div>
    </div>`}removeNumber(e){let t=e+1,s=n=>{if(!n.startsWith("n:"))return n;let a=Number(n.slice(2));return a===t?"":a>t?"n:"+(a-1):n};this._numbers=this._numbers.filter((n,a)=>a!==e),this._mine=s(this._mine),this._people=this._people.map(n=>({...n,what:s(n.what)}))}static{this.styles=[C,$`
      .card > h3:first-child {
        margin-top: 0;
      }
      .intro {
        margin-top: 0;
      }
      .hint {
        margin-top: 0;
      }
      .small {
        font-size: 13px;
      }
      .warn {
        color: var(--error-color);
      }
      .started {
        grid-column: span 2;
      }
      @media (max-width: 450px) {
        .started {
          grid-column: 1 / -1;
        }
      }
      .number {
        padding: 8px 0;
        border-bottom: 1px solid var(--divider-color);
      }
      .tag {
        font-weight: 600;
        min-width: 2.5em;
      }
      .add {
        margin: 8px 0;
      }
      .actions .grow {
        flex: 1;
      }
    `]}};x("vitola-blind-form",Br);var _s=["humidity_pack","beads","butane","matches","cedar","other"],pt={add:(o,r)=>o.callWS({type:"vitola/supplies/add",values:r}),update:(o,r,e)=>o.callWS({type:"vitola/supplies/update",supply_id:r,values:e}),remove:(o,r)=>o.callWS({type:"vitola/supplies/remove",supply_id:r}),adjust:(o,r,e)=>o.callWS({type:"vitola/supplies/adjust",supply_id:r,delta:e}),take:(o,r,e,t)=>o.callWS({type:"vitola/supplies/take",supply_id:r,quantity:e,...t?{humidor_id:t}:{}})},et=o=>o.data.supplies??[],vi=o=>o.low_stock_threshold!=null&&o.count<=o.low_stock_threshold;function Pl(o){let r=e=>{let t=_s.indexOf(e);return t<0?_s.length:t};return[...o].sort((e,t)=>r(e.kind)-r(t.kind)||(e.rh??0)-(t.rh??0)||e.name.localeCompare(t.name))}var Il={humidity_pack:"supplies.unitPack",beads:"supplies.unitJar",butane:"supplies.unitCan",matches:"supplies.unitBox",cedar:"supplies.unitSheet",other:"supplies.unitPiece"};function Ct(o,r=o.count){return o.unit.trim()?`${r} ${o.unit.trim()}`:i(Il[o.kind]??Il.other,{count:r})}function Eh(o){let r=/^boveda_(\d+)$/.exec(o??"");return r?Number(r[1]):null}function El(o,r){let e=Eh(r);return e==null?[]:et(o).filter(t=>t.kind==="humidity_pack"&&t.rh===e).sort((t,s)=>s.count-t.count||t.name.localeCompare(s.name))}var Hh=["cabinet","desktop","tupperdor","coolerdor","walk_in","other"],Lh=["door","opening","window"],Mh=["none","boveda_62","boveda_65","boveda_69","boveda_72","beads","active"],Hl=()=>({name:"",type:"cabinet",capacity:null,shelves:[],compartments:{},humidity_entity:null,temperature_entity:null,target_humidity_min:65,target_humidity_max:72,out_of_range_minutes:30,door_entity:null,door_open_minutes:5,humidification:"none",humidification_changed_on:null,humidification_interval_days:60,notes:"",photo_ids:[],archived:!1}),Wr=class extends k{constructor(){super(...arguments);this._error="";this._busy=!1;this._comps=[];this._take={on:!1,count:1,supplyId:""};this.addShelf=()=>{this._comps=[...this._comps,[]],this.set("shelves",[...this._v.shelves,""])};this.save=async()=>{let e=[],t={};this._v.shelves.forEach((n,a)=>{let d=n.trim();if(!d)return;e.push(d);let c=(this._comps[a]??[]).map(h=>h.trim()).filter(Boolean);c.length&&(t[d]=c)});let s={...this._v,shelves:e,compartments:t};if(!s.name.trim())return void(this._error=i("humidorForm.nameMissing"));this._busy=!0,this._error="";try{let n=this._take.on?this.takeOffer():void 0,a=this.humidorId;a?await E.update(this.hass,"humidor",a,s):a=(await E.create(this.hass,"humidor",s)).id,n&&await pt.take(this.hass,n.supply.id,this._take.count,a),V(this)}catch(n){this._error=w(n)}finally{this._busy=!1}};this.deleteHumidor=async()=>{if(!(!this.humidorId||!confirm(i("humidorForm.confirmDelete",{name:this._v.name})))){this._busy=!0;try{await E.remove(this.hass,"humidor",this.humidorId),V(this)}catch(e){this._error=w(e)}finally{this._busy=!1}}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},humidorId:{attribute:!1},_v:{state:!0},_error:{state:!0},_busy:{state:!0},_comps:{state:!0},_take:{state:!0}}}connectedCallback(){if(super.connectedCallback(),this._v)return;let e=this.humidorId?this.index.humidors.get(this.humidorId):void 0;if(e){let{id:t,created_at:s,updated_at:n,humidification_packs:a,...d}=e;this._take={...this._take,count:e.humidification_packs??1},this._v={...Hl(),...d,shelves:[...e.shelves],compartments:{...e.compartments??{}},photo_ids:[...e.photo_ids??[]]},this._comps=e.shelves.map(c=>[...e.compartments?.[c]??[]])}else this._v=Hl()}set(e,t){this._v={...this._v,[e]:t}}sensors(e){return Object.values(this.hass.states).filter(t=>t.entity_id.startsWith("sensor.")&&t.attributes.device_class===e).filter(t=>this.hass.entities?.[t.entity_id]?.platform!=="vitola").map(t=>({id:t.entity_id,name:t.attributes.friendly_name||t.entity_id})).sort((t,s)=>t.name.localeCompare(s.name))}entitySelect(e,t,s){let n=this._v[e],a=this.sensors(s);return n&&!a.some(d=>d.id===n)&&a.unshift({id:n,name:n}),l`<label class="field wide">
      ${t}
      <select @change=${d=>this.set(e,d.target.value||null)}>
        <option value="" ?selected=${!n}>${i("common.none")}</option>
        ${a.map(d=>l`<option value=${d.id} ?selected=${d.id===n}>${d.name}</option>`)}
      </select>
    </label>`}number(e,t,s=""){let n=this._v[e];return l`<label class="field">
      ${t}
      <input
        type="number"
        inputmode="decimal"
        min="0"
        placeholder=${s}
        .value=${n==null?"":String(n)}
        @input=${a=>{let d=a.target.value;this.set(e,d===""?e==="capacity"?null:0:Number(d))}}
      />
    </label>`}render(){let e=this._v,t=!!this.humidorId;return l`
      <div class="card">
        <div class="fields">
          <label class="field">
            ${i("humidorForm.name")}
            <input .value=${e.name} placeholder=${i("humidorForm.namePlaceholder")} @input=${s=>this.set("name",s.target.value)} />
          </label>
          <label class="field">
            ${i("humidorForm.type")}
            <select @change=${s=>this.set("type",s.target.value)}>
              ${Hh.map(s=>l`<option value=${s} ?selected=${s===e.type}>${P("humidorType",s)}</option>`)}
            </select>
          </label>
          ${this.number("capacity",i("humidorForm.capacity"),i("humidorForm.optional"))}
        </div>
      </div>

      <div class="card">
        <h3>${i("humidorForm.photos")}</h3>
        <vitola-photos
          .hass=${this.hass}
          .photoIds=${e.photo_ids}
          kind="humidor"
          editable
          @photos-changed=${s=>this.set("photo_ids",s.detail)}
        ></vitola-photos>
        <p class="muted">${i("humidorForm.photosHelp")}</p>
      </div>

      <div class="card">
        <h3>${i("humidorForm.climate")}</h3>
        <div class="fields">
          ${this.entitySelect("humidity_entity",i("humidorForm.humiditySensor"),"humidity")}
          ${this.entitySelect("temperature_entity",i("humidorForm.temperatureSensor"),"temperature")}
          ${this.number("target_humidity_min",i("humidorForm.targetMin"))} ${this.number("target_humidity_max",i("humidorForm.targetMax"))}
          ${this.number("out_of_range_minutes",i("humidorForm.alertAfter"))}
        </div>
        <p class="muted">${i("humidorForm.alertHelp")}</p>
      </div>

      ${this.renderDoor()}

      <div class="card">
        <h3>${i("humidorForm.shelves")}</h3>
        ${e.shelves.map((s,n)=>l`<div class="shelf">
            <div class="row">
              <input
                class="grow"
                .value=${s}
                placeholder=${i("humidorForm.shelfName")}
                @input=${a=>{let d=[...e.shelves];d[n]=a.target.value,this.set("shelves",d)}}
              />
              <button class="link" ?disabled=${n===0} aria-label=${i("humidorForm.moveUp")} @click=${()=>this.moveShelf(n,-1)}>↑</button>
              <button class="link danger" aria-label=${i("humidorForm.removeShelf")} @click=${()=>this.removeShelf(n)}>✕</button>
            </div>
            ${(this._comps[n]??[]).map((a,d)=>l`<div class="row compartment">
                <span class="muted" aria-hidden="true">›</span>
                <input
                  class="grow"
                  .value=${a}
                  placeholder=${i("humidorForm.compartmentName")}
                  @input=${c=>this.setComp(n,d,c.target.value)}
                />
                <button class="link" ?disabled=${d===0} aria-label=${i("humidorForm.moveUp")} @click=${()=>this.moveComp(n,d)}>↑</button>
                <button class="link danger" aria-label=${i("humidorForm.removeCompartment")} @click=${()=>this.removeComp(n,d)}>✕</button>
              </div>`)}
            <button class="link compartment-add" @click=${()=>this.addComp(n)}>${i("humidorForm.addCompartment")}</button>
          </div>`)}
        <button class="link" @click=${this.addShelf}>${i("humidorForm.addShelf")}</button>
      </div>

      <div class="card">
        <h3>${i("humidorForm.humidification")}</h3>
        <div class="fields">
          <label class="field">
            ${i("humidorForm.kind")}
            <select @change=${s=>this.set("humidification",s.target.value)}>
              ${Mh.map(s=>l`<option value=${s} ?selected=${s===e.humidification}>${P("humidification",s)}</option>`)}
            </select>
          </label>
          ${e.humidification!=="none"&&e.humidification!=="active"?l`<label class="field">
                ${i("humidorForm.lastChanged")}
                <input
                  type="date"
                  .value=${e.humidification_changed_on??""}
                  @input=${s=>this.set("humidification_changed_on",s.target.value||null)}
                />
              </label>
              <div class="field">
                &nbsp;
                <button @click=${()=>this.set("humidification_changed_on",Rt())}>${i("humidorForm.changedToday")}</button>
              </div>
              <label class="field">
                ${i("humidorForm.changeEvery")}
                <input
                  type="number"
                  min="1"
                  max="3650"
                  .value=${String(e.humidification_interval_days??60)}
                  @input=${s=>{let n=parseInt(s.target.value,10);n>=1&&this.set("humidification_interval_days",n)}}
                />
              </label>`:u}
        </div>
        ${this.renderTake()}
        <label class="field">
          ${i("humidorForm.notes")}
          <textarea .value=${e.notes} @input=${s=>this.set("notes",s.target.value)}></textarea>
        </label>
      </div>

      ${this._error?l`<div class="error-box">${this._error}</div>`:u}
      <div class="actions">
        ${t?l`<button class="danger" ?disabled=${this._busy} @click=${this.deleteHumidor}>${i("common.delete")}</button>`:u}
        <span class="grow"></span>
        <button @click=${()=>V(this)}>${i("common.cancel")}</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>${t?i("common.save"):i("humidors.add")}</button>
      </div>
    `}renderDoor(){let e=this._v.door_entity??null,t=Object.values(this.hass.states).filter(s=>s.entity_id.startsWith("binary_sensor.")&&Lh.includes(s.attributes.device_class)).map(s=>({id:s.entity_id,name:s.attributes.friendly_name||s.entity_id})).sort((s,n)=>s.name.localeCompare(n.name));return e&&!t.some(s=>s.id===e)&&t.unshift({id:e,name:e}),l`<div class="card">
      <h3>${i("door.title")}</h3>
      <div class="fields">
        <label class="field wide">
          ${i("door.sensor")}
          <select @change=${s=>this.set("door_entity",s.target.value||null)}>
            <option value="" ?selected=${!e}>${i("common.none")}</option>
            ${t.map(s=>l`<option value=${s.id} ?selected=${s.id===e}>${s.name}</option>`)}
          </select>
        </label>
        ${e?l`<label class="field">
              ${i("door.leftOpenAfter")}
              <input
                type="number"
                inputmode="numeric"
                min="1"
                max="1440"
                .value=${String(this._v.door_open_minutes??5)}
                @input=${s=>{let n=parseInt(s.target.value,10);n>=1&&this.set("door_open_minutes",Math.min(n,1440))}}
              />
            </label>`:u}
      </div>
      <p class="muted">${i("door.help")}</p>
    </div>`}takeOffer(){let e=this._v,t=this.humidorId?this.index.humidors.get(this.humidorId)?.humidification_changed_on:null;if(!e.humidification_changed_on||e.humidification_changed_on===t)return;let s=El(this.index,e.humidification);if(!s.length)return;let n=s.find(a=>a.id===this._take.supplyId)??s[0];return{packs:s,supply:n}}renderTake(){let e=this.takeOffer();if(!e)return u;let t=this._take;return l`<div class="take">
      <label class="check">
        <input type="checkbox" .checked=${t.on} @change=${s=>this._take={...t,on:s.target.checked}} />
        ${i("humidorForm.takePacks")}
      </label>
      <div class="fields">
        <label class="field">
          ${i("humidorForm.takeCount")}
          <input
            type="number"
            inputmode="numeric"
            min="1"
            .value=${String(t.count)}
            @input=${s=>{let n=parseInt(s.target.value,10);n>=1&&(this._take={...t,count:n,on:!0})}}
          />
        </label>
        <label class="field wide">
          ${i("humidorForm.takeFrom")}
          <select @change=${s=>this._take={...t,supplyId:s.target.value}}>
            ${e.packs.map(s=>l`<option value=${s.id} ?selected=${s.id===e.supply.id}>${s.name} (${i("humidorForm.takeLeft",{left:Ct(s)})})</option>`)}
          </select>
        </label>
      </div>
      <p class="muted">
        ${e.supply.count===0?i("humidorForm.takeNone"):t.count>e.supply.count?i("humidorForm.takeMore",{left:Ct(e.supply)}):i("humidorForm.takeHelp")}
      </p>
    </div>`}moveShelf(e,t){let s=[...this._v.shelves];[s[e+t],s[e]]=[s[e],s[e+t]];let n=[...this._comps];[n[e+t],n[e]]=[n[e]??[],n[e+t]??[]],this._comps=n,this.set("shelves",s)}removeShelf(e){this._comps=this._comps.filter((t,s)=>s!==e),this.set("shelves",this._v.shelves.filter((t,s)=>s!==e))}setComps(e,t){let s=[...this._comps];for(;s.length<=e;)s.push([]);s[e]=t,this._comps=s}addComp(e){this.setComps(e,[...this._comps[e]??[],""])}setComp(e,t,s){this.setComps(e,(this._comps[e]??[]).map((n,a)=>a===t?s:n))}moveComp(e,t){let s=[...this._comps[e]??[]];[s[t-1],s[t]]=[s[t],s[t-1]],this.setComps(e,s)}removeComp(e,t){this.setComps(e,(this._comps[e]??[]).filter((s,n)=>n!==t))}static{this.styles=[C,$`
      h3 {
        margin-top: 0;
      }
      .shelf {
        margin-bottom: 12px;
      }
      .shelf > .row {
        margin-bottom: 4px;
      }
      .compartment {
        margin-left: 16px;
      }
      .compartment-add {
        margin-left: 16px;
      }
      .actions .grow {
        flex: 1;
      }
      .take {
        border-top: 1px solid var(--divider-color);
        padding-top: 12px;
        margin-bottom: 12px;
      }
      .take .check {
        display: flex;
        align-items: center;
        gap: 8px;
        margin-bottom: 8px;
      }
      .take .check input {
        width: auto;
      }
    `]}};x("vitola-humidor-form",Wr);function zr(o,r,e){let t=parseFloat(o??"");if(isNaN(t))return t;let s=Math.round((t+(r??0))*100)/100;return e?Math.min(Math.max(s,0),100):s}var Ll=o=>[...o.values()].sort((r,e)=>r.name.localeCompare(e.name));function Ml(o,r){let e=new Map;for(let t of[...r.shelves,""]){let s=new Map([["",new Map]]);for(let n of ci(r,t))s.set(n,new Map);e.set(t,s)}for(let t of o.holdingsIn(r.id)){let s=o.cigarOf(t);if(!s)continue;let n=e.get(t.shelf??"")??e.get(""),a=n.get(t.compartment??"")??n.get(""),d=a.get(s.id)??{cigarId:s.id,name:b(s),count:0,aging:null};d.count+=t.quantity;let c=o.purchases.get(t.purchase_id);d.aging=Vi([d.aging,c?he(c):null]),a.set(s.id,d)}return[...e.entries()].filter(([t,s])=>t!==""||s.get("").size).map(([t,s])=>({name:t,loose:Ll(s.get("")),compartments:[...s.entries()].filter(([n])=>n!=="").map(([n,a])=>({name:n,lines:Ll(a)}))}))}var Rl=(o,r)=>o.holdingsIn(r.id).reduce((e,t)=>e+t.quantity,0);function Al(o,r){if(!r.humidity_entity)return null;let e=zr(o[r.humidity_entity]?.state,r.humidity_offset,!0);return{value:e,out:!isNaN(e)&&(e<r.target_humidity_min||e>r.target_humidity_max)}}function Nl(o,r){if(!r.temperature_entity)return null;let e=o[r.temperature_entity];return{value:zr(e?.state,r.temperature_offset,!1),unit:e?.attributes.unit_of_measurement??""}}var jr=class extends k{constructor(){super(...arguments);this._open=!1;this._busy=!1;this._error=""}static{this.properties={hass:{attribute:!1},index:{attribute:!1},humidor:{attribute:!1},_open:{state:!0},_busy:{state:!0},_error:{state:!0}}}render(){let e=this.humidor,t=ps(this.index,e.id),s=$l(this.index,e.id);return l`
      <div class="row bar">
        <span class="muted grow">
          ${t?i("count.openSince",{ago:ut(this.hass,t.started_at)}):s?s.shelf?i("count.lastCountedShelf",{ago:ut(this.hass,s.applied_at),shelf:s.shelf}):i("count.lastCounted",{ago:ut(this.hass,s.applied_at)}):i("count.neverCounted")}
        </span>
        ${t?l`<button class="primary" @click=${()=>_(this,{view:"count",id:t.id})}>${i("count.resumeCount")}</button>`:l`<button aria-expanded=${this._open?"true":"false"} @click=${()=>this._open=!this._open}>${i("count.count")}</button>`}
      </div>
      ${this._open&&!t?l`<div class="sheet" role="menu">
            <p class="muted">${i("count.startIntro")}</p>
            <button class="choice" role="menuitem" ?disabled=${this._busy} @click=${()=>this.start(null)}>
              ${i("count.wholeHumidor")}
            </button>
            ${e.shelves.map(n=>l`<button class="choice" role="menuitem" ?disabled=${this._busy} @click=${()=>this.start(n)}>
                ${i("count.shelfScope",{shelf:n})}
              </button>`)}
            ${s||this.index.data.counts?.some(n=>n.humidor_id===e.id&&n.status!=="open")?l`<button class="link" @click=${()=>_(this,{view:"count-history",humidorId:e.id})}>
                  ${i("count.pastCounts")}
                </button>`:u}
            ${this._error?l`<div class="error-box">${this._error}</div>`:u}
          </div>`:u}
      ${t?l`<div class="muted small">${ht(t)} · ${i("count.openProgress",{done:t.rows.filter(n=>n.counted!=null).length,total:t.rows.length})}</div>`:u}
    `}async start(e){this._busy=!0,this._error="";try{let{count:t}=await ye.start(this.hass,this.humidor.id,e);_(this,{view:"count",id:t.id})}catch(t){this._error=w(t)}finally{this._busy=!1}}static{this.styles=[C,$`
      .bar {
        margin-top: 8px;
      }
      .sheet {
        display: flex;
        flex-direction: column;
        gap: 8px;
        margin-top: 8px;
        padding: 12px;
        border-radius: 12px;
        background: var(--secondary-background-color);
      }
      .sheet p {
        margin: 0 0 4px;
      }
      .choice {
        min-height: 48px;
        text-align: left;
        color: var(--primary-text-color);
        background: var(--card-background-color);
        border-radius: 12px;
      }
      .sheet .link {
        align-self: flex-start;
      }
      .small {
        font-size: 13px;
        margin-top: 2px;
      }
    `]}};x("vitola-count-start",jr);var Ol=["past","closing","ready"],Ur=class extends k{constructor(){super(...arguments);this._climate=new Map;this._reordering=!1;this._pending=null;this._error="";this._mode="all"}static{this.properties={hass:{attribute:!1},index:{attribute:!1},humidorId:{attribute:!1},shelf:{attribute:!1},_climate:{state:!0},_mode:{state:!0},_reordering:{state:!0},_pending:{state:!0},_error:{state:!0}}}willUpdate(e){if(e.has("index")){this._pending=null;for(let t of this.index.data.humidors){if(t.archived||!t.humidity_entity)continue;let s=[t.humidity_entity,t.target_humidity_min,t.target_humidity_max,t.calibrations?.length??0].join("|");this._climate.get(t.id)?.key!==s&&(this._climate.set(t.id,{key:s,line:""}),Dt.history(this.hass,t.id,"7d",!1).then(n=>{this._climate=new Map(this._climate).set(t.id,{key:s,line:xa(n)})}).catch(()=>{}))}}}firstUpdated(){this.renderRoot.querySelector(".marked")?.scrollIntoView({block:"center"})}render(){if(this.humidorId)return this.renderOne(this.humidorId);let e={...this.index.settings,...this._pending},t=Di(this.index.data.humidors.filter(p=>!p.archived),e);if(!t.length)return l`<div class="card empty">
        <h2>${i("humidors.emptyTitle")}</h2>
        <p class="muted">${i("humidors.emptyText")}</p>
        ${this.index.readOnly?u:l`<button class="primary" @click=${()=>_(this,{view:"humidor-form"})}>${i("humidors.add")}</button>`}
      </div>`;let s=this.index.data.holdings.reduce((p,m)=>p+m.quantity,0),n=this.index.data.holdings.filter(p=>{let m=this.index.purchases.get(p.purchase_id);return m&&Ma(he(m))}),a=this.index.data.holdings.some(p=>{let m=this.index.purchases.get(p.purchase_id);return m?.aging_goal||m&&Oe(m)}),d=n.reduce((p,m)=>p+m.quantity,0),c=this.index.data.holdings.some(p=>p.quantity>0&&this.index.cigarOf(p)?.published_rating!=null),h=this._mode==="rating"&&!c?"all":this._mode;return l`
      <div class="row title-row summary">
        <span class="muted grow">${i("humidors.summary",{sticks:s,count:t.length})}</span>
        ${s?l`<button class="link" @click=${()=>_(this,{view:"print"})}>${i("humidors.printList")}</button>`:u}
        ${this.renderSuppliesLink()}
        ${this.index.readOnly?u:l`<button class="link" @click=${()=>_(this,{view:"humidor-form"})}>${i("humidors.add")}</button>`}
      </div>
      ${s?l`<button class="pick" @click=${()=>_(this,{view:"pick"})}>${i("humidors.pick")}</button>`:u}
      ${a||c||h==="ready"?l`<div class="segmented filter" role="group" aria-label=${i("humidors.filterLabel")}>
            <button aria-pressed=${String(h==="all")} @click=${()=>this._mode="all"}>${i("humidors.all")}</button>
            ${a||h==="ready"?l`<button aria-pressed=${String(h==="ready")} @click=${()=>this._mode="ready"}>
                  ${d?i("humidors.readyCount",{count:d}):i("humidors.ready")}
                </button>`:u}
            ${c?l`<button aria-pressed=${String(h==="rating")} @click=${()=>this._mode="rating"}>${i("humidors.byRating")}</button>`:u}
          </div>`:u}
      ${h!=="all"||this.index.readOnly?u:this.renderSort(t,e.humidor_sort??"custom")}
      ${this._error?l`<div class="error-box">${this._error}</div>`:u}
      ${h==="ready"?this.renderReady(n):h==="rating"?this.renderRated():this._reordering?this.renderReorder(t):t.map(p=>this.renderHumidor(p))}
    `}async saveOrder(e){this._error="",this._pending={...this._pending,...e};try{await E.settings(this.hass,e)}catch(t){this._pending=null,this._error=w(t)}}renderSort(e,t){if(e.length<2)return u;let s=["custom","name","size"].map(n=>[n,P("humidorSort",n)]);return l`<div class="row sort">
      <span class="muted">${i("humidors.sortLabel")}</span>
      <div class="segmented grow" role="group" aria-label=${i("humidors.sortAria")}>
        ${s.map(([n,a])=>l`<button
            type="button"
            aria-pressed=${String(t===n)}
            @click=${()=>{this._reordering=!1,t!==n&&this.saveOrder({humidor_sort:n})}}
          >
            ${a}
          </button>`)}
      </div>
      ${t==="custom"?l`<button class="link" @click=${()=>this._reordering=!this._reordering}>
            ${this._reordering?i("common.done"):i("humidors.reorder")}
          </button>`:u}
    </div>`}renderReorder(e){let t=(s,n)=>this.saveOrder({humidor_order:fa(e,s.id,n)});return l`<div class="card">
      <p class="muted">${i("humidors.reorderHelp")}</p>
      ${e.map((s,n)=>l`<div class="reorder-line">
          <span class="grow">${s.name}</span>
          <button
            type="button"
            class="link"
            aria-label=${i("humidors.moveUp",{name:s.name})}
            ?disabled=${n===0}
            @click=${()=>t(s,-1)}
          >
            ${i("humidors.up")}
          </button>
          <button
            type="button"
            class="link"
            aria-label=${i("humidors.moveDown",{name:s.name})}
            ?disabled=${n===e.length-1}
            @click=${()=>t(s,1)}
          >
            ${i("humidors.down")}
          </button>
        </div>`)}
      <div class="actions">
        <button class="primary" @click=${()=>this._reordering=!1}>${i("common.done")}</button>
      </div>
    </div>`}renderReady(e){if(!e.length)return l`<div class="card"><p class="muted">${i("humidors.readyEmpty")}</p></div>`;let t=e.map(n=>({h:n,p:this.index.purchases.get(n.purchase_id),cigar:this.index.cigarOf(n)})).sort((n,a)=>Ol.indexOf(he(n.p))-Ol.indexOf(he(a.p))||(Oe(n.p)??"").localeCompare(Oe(a.p)??"")||(Ke(n.p)??"").localeCompare(Ke(a.p)??"")||b(n.cigar).localeCompare(b(a.cigar))),s=t.some(({cigar:n})=>de(n));return l`<div class="card">
      ${t.map(({h:n,p:a,cigar:d})=>{let h=[this.index.humidors.get(n.humidor_id)?.name,n.shelf,n.compartment].filter(Boolean).join(" \xB7 "),p=de(d);return l`<div
          class="line"
          role="button"
          tabindex="0"
          @click=${()=>_(this,{view:"cigar",id:a.cigar_id})}
          @keydown=${m=>m.key==="Enter"&&_(this,{view:"cigar",id:a.cigar_id})}
        >
          ${s?p?l`<vitola-photo class="thumb" .hass=${this.hass} .photoId=${p}></vitola-photo>`:l`<span class="thumb"></span>`:u}
          <span class="grow">
            ${b(d)} ${he(a)==="ready"?u:Ye(he(a))}
            <span class="muted sub">${[h,Ke(a)?i("humidors.readySince",{date:z(this.hass,Ke(a))}):"",Oe(a)?i(he(a)==="past"?"aging.windowEnded":"aging.smokeBy",{date:z(this.hass,Oe(a))}):""].filter(Boolean).join(" \xB7 ")}</span>
          </span>
          ${this.badges(d)}
          <span class="count">${n.quantity}</span>
        </div>`})}
    </div>`}renderRated(){let e=new Map;for(let c of this.index.data.holdings){let h=this.index.cigarOf(c);if(!h||c.quantity<=0)continue;let p=e.get(h.id)??{cigar:h,sticks:0,where:[]};p.sticks+=c.quantity;let m=[this.index.humidors.get(c.humidor_id)?.name,c.shelf].filter(Boolean).join(" \xB7 ");m&&!p.where.includes(m)&&p.where.push(m),e.set(h.id,p)}let t=[...e.values()],s=t.filter(c=>c.cigar.published_rating!=null).sort((c,h)=>Oi(c.cigar,h.cigar)||b(c.cigar).localeCompare(b(h.cigar))),n=t.length-s.length,a=s.some(({cigar:c})=>de(c)),d=c=>_(this,{view:"cigar",id:c});return l`<div class="card">
      ${s.map(({cigar:c,sticks:h,where:p})=>{let m=de(c),g=p.length>2?[...p.slice(0,2),"\u2026"]:p;return l`<div
          class="line"
          role="button"
          tabindex="0"
          @click=${()=>d(c.id)}
          @keydown=${f=>f.key==="Enter"&&d(c.id)}
        >
          ${a?m?l`<vitola-photo class="thumb" .hass=${this.hass} .photoId=${m}></vitola-photo>`:l`<span class="thumb"></span>`:u}
          <span class="grow">
            ${b(c)}
            <span class="muted sub">${g.join(", ")}</span>
          </span>
          ${this.badges(c)}
          <span class="count">${h}</span>
        </div>`})}
      ${n?l`<p class="muted unrated">${i("humidors.unrated",{count:n})}</p>`:u}
    </div>`}renderOne(e){let t=this.index.humidors.get(e);if(!t)return st(this,i("humidors.goneTitle"),i("humidors.goneText"));let s=this.shelf!=null&&!t.shelves.includes(this.shelf);return l`
      <div class="row summary">
        <span class="muted grow">${t.archived?i("humidors.archived"):""}</span>
        <button class="link" @click=${()=>_(this,{view:"humidors"},!0)}>${i("humidors.allHumidors")}</button>
      </div>
      ${s?l`<div class="card notice">
            ${i("humidors.missingShelf",{humidor:t.name,shelf:this.shelf})}
          </div>`:u}
      ${this.renderHumidor(t)}
    `}renderSuppliesLink(){let e=et(this.index).filter(vi).length;return l`<button class="link" @click=${()=>_(this,{view:"supplies"})}>
      ${e?i("humidors.suppliesLow",{count:e}):i("humidors.supplies")}
    </button>`}renderHumidor(e){let t=Rl(this.index,e),s=e.photo_ids?.[0];return l`<div class="card">
      <div class="row">
        ${s?l`<vitola-photo class="cover" .hass=${this.hass} .photoId=${s}></vitola-photo>`:u}
        <div class="grow">
          <h2>${e.name}</h2>
          ${P("humidorType",e.type).toLowerCase()!==e.name.toLowerCase()?l`<span class="muted">${P("humidorType",e.type)}</span>`:u}
        </div>
        <button class="link" @click=${()=>_(this,{view:"labels",humidorId:e.id})}>${i("humidors.labels")}</button>
        ${this.index.readOnly?u:l`<button class="link" @click=${()=>_(this,{view:"humidor-form",id:e.id})}>${i("common.edit")}</button>`}
      </div>
      <div class="stats">
        ${this.renderHumidity(e)} ${this.renderTemperature(e)}
        <div class="stat">
          <span class="value">${t}${e.capacity?l`<small> / ${e.capacity}</small>`:u}</span>
          <span class="muted">${i("humidors.sticksStat")}</span>
        </div>
        ${yl(this.hass.states,e)?l`<span class="door-open">${i("door.cardOpen")}</span>`:u}
      </div>
      ${e.humidification_low?l`<p class="bad small low">${ji(e)}</p>`:u}
      ${e.humidity_entity||e.temperature_entity||e.door_entity?l`<div class="row climate">
            <span class="muted grow">${this._climate.get(e.id)?.line??""}</span>
            <button class="link" @click=${()=>_(this,{view:"climate",id:e.id})}>${i("humidors.climate")}</button>
          </div>`:u}
      ${this.index.readOnly?u:l`<vitola-count-start .hass=${this.hass} .index=${this.index} .humidor=${e}></vitola-count-start>`}
      ${Ml(this.index,e).map(n=>l`
          ${e.shelves.length?l`<h3 class=${this.humidorId&&this.shelf!=null&&n.name===this.shelf?"marked":""}>${n.name||i("humidors.noShelf")}</h3>`:u}
          ${n.loose.length||!n.compartments.length?this.renderLines(n.loose):u}
          ${n.compartments.map(a=>l`<div class="compartment">
              <h4>${a.name}</h4>
              ${this.renderLines(a.lines)}
            </div>`)}
        `)}
      ${this.index.readOnly?u:l`<div class="actions">
            <button @click=${()=>_(this,{view:"purchase",humidorId:e.id})}>${i("humidors.addHere")}</button>
          </div>`}
    </div>`}badges(e){return e?Wt(this.index.settings,{cigar:e,yours:this.index.averageScore(this.index.reviewsOf(e.id))}):u}renderLines(e){if(!e.length)return l`<div class="muted empty-shelf">${i("humidors.emptyShelf")}</div>`;let t=n=>de(this.index.cigars.get(n.cigarId)),s=e.some(t);return e.map(n=>l`<div
          class="line"
          role="button"
          tabindex="0"
          @click=${()=>_(this,{view:"cigar",id:n.cigarId})}
          @keydown=${a=>a.key==="Enter"&&_(this,{view:"cigar",id:n.cigarId})}
        >
          ${s?t(n)?l`<vitola-photo class="thumb" .hass=${this.hass} .photoId=${t(n)}></vitola-photo>`:l`<span class="thumb"></span>`:u}
          <span class="grow">${n.name} ${Ye(n.aging)}</span>${this.badges(this.index.cigars.get(n.cigarId))}<span class="count">${n.count}</span>
        </div>`)}renderHumidity(e){let t=Al(this.hass.states,e);if(!t)return u;let{value:s,out:n}=t;return l`<div class="stat">
      <span class="value ${n?"bad":""}">${isNaN(s)?"\u2014":`${Math.round(s)}%`}</span>
      <span class="muted">${i("humidors.humidityStat",{min:e.target_humidity_min,max:e.target_humidity_max})}</span>
    </div>`}renderTemperature(e){let t=Nl(this.hass.states,e);if(!t)return u;let{value:s,unit:n}=t;return l`<div class="stat">
      <span class="value">${isNaN(s)?"\u2014":`${Math.round(s*10)/10}${n}`}</span>
      <span class="muted">${i("humidors.temperatureStat")}</span>
    </div>`}static{this.styles=[C,at,$`
      .summary {
        margin: 0 4px 8px;
      }
      .low {
        margin: 4px 0;
      }
      .climate {
        margin: 0 0 4px;
        min-height: 32px;
      }
      .filter {
        margin: 0 4px 12px;
      }
      .sort {
        margin: 0 4px 12px;
        gap: 8px;
        flex-wrap: wrap;
      }
      .sort .segmented {
        flex: 1 1 auto;
      }
      .cover {
        width: 64px;
        height: 64px;
        flex: none;
      }
      .reorder-line {
        display: flex;
        align-items: center;
        gap: 4px;
        padding: 6px 4px;
        border-bottom: 1px solid var(--divider-color);
        min-height: 44px;
      }

      .pick {
        display: block;
        width: calc(100% - 8px);
        margin: 0 4px 12px;
        min-height: 44px;
      }
      .unrated {
        margin: 8px 2px 0;
        font-size: 13px;
      }
      .sub {
        display: block;
        font-size: 13px;
      }
      h3.marked {
        color: var(--primary-color);
        border-left: 4px solid var(--primary-color);
        padding-left: 8px;
      }
      .notice {
        color: var(--secondary-text-color);
      }
      .stats {
        display: flex;
        gap: 24px;
        flex-wrap: wrap;
        margin: 12px 0 4px;
      }
      .stat {
        display: flex;
        flex-direction: column;
      }
      .stat .value {
        font-size: 26px;
        font-weight: 400;
      }
      .stat small {
        font-size: 15px;
        color: var(--secondary-text-color);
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
      .line {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 10px 4px;
        border-bottom: 1px solid var(--divider-color);
        cursor: pointer;
      }
      .thumb {
        width: 36px;
        height: 36px;
        flex: none;
        pointer-events: none; /* a tap opens the cigar, not the photo */
      }
      .line:last-of-type {
        border-bottom: none;
      }
      .line:hover {
        background: var(--secondary-background-color);
      }
      .count {
        font-weight: 500;
        min-width: 2ch;
        text-align: right;
      }
      .empty-shelf {
        padding: 4px;
      }
      .compartment {
        margin-left: 12px;
        padding-left: 10px;
        border-left: 2px solid var(--divider-color);
      }
      h4 {
        margin: 8px 0 2px;
        font-size: 14px;
        font-weight: 500;
        color: var(--secondary-text-color);
      }
    `]}};x("vitola-humidors-view",Ur);function Fl(o,r){return new Intl.DateTimeFormat("en-CA",{timeZone:o.config.time_zone}).format(new Date(r))}var qr=class extends k{constructor(){super(...arguments);this._step="pick";this._error="";this._sent=0;this._total=0;this._cigars={};this._boxes={};this._ticks={};this._currency=""}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_step:{state:!0},_error:{state:!0},_sent:{state:!0},_total:{state:!0},_preview:{state:!0},_cigars:{state:!0},_boxes:{state:!0},_ticks:{state:!0},_currency:{state:!0},_result:{state:!0}}}disconnectedCallback(){super.disconnectedCallback(),this._session&&this._step!=="done"&&E.importCancel(this.hass,this._session).catch(()=>{})}async pick(e){let t=e.target,s=[...t.files??[]];if(t.value="",!!s.length){this._error="",this._step="upload",this._total=s.reduce((n,a)=>n+a.size,0),this._sent=0;try{this._session&&await E.importCancel(this.hass,this._session).catch(()=>{}),this._session=(await E.importStart(this.hass)).session;let n=0;for(let a of s)await E.importFile(this.hass,this._session,a,d=>this._sent=n+d),n+=a.size;this.start(await E.importPreview(this.hass,this._session))}catch(n){this._error=w(n),this._step="pick"}}}start(e){this._preview=e,this._currency=this.index.data.currency,this._cigars=Object.fromEntries(e.cigars.map(t=>[t.key,{cigarId:t.match,brand:t.brand,line:t.line,vitolaName:t.vitola_name,shape:t.shape}])),this._boxes=Object.fromEntries(e.boxes.map(t=>[t.key,{humidorId:t.match,shelf:null}])),this._ticks={},this._step="preview"}stockReason(e){if(e.quantity<1)return i("importer.noneLeft");let t=this._cigars[e.cigar]?.cigarId;return t&&this.index.stock(t)>0?i("importer.alreadyStock",{cigar:b(this.index.cigars.get(t))}):""}smokeReason(e){let t=this._cigars[e.cigar]?.cigarId;if(!t||!e.smoked_at)return"";let s=Fl(this.hass,e.smoked_at);return this.index.reviewsOf(t).some(a=>a.started_at&&Fl(this.hass,a.started_at)===s)?i("importer.alreadyReview"):""}ticked(e,t,s=!1){return s?!1:this._ticks[e]??!t}get chosen(){let e=this._preview,t=e.stock.filter(d=>this.ticked(d.key,this.stockReason(d),d.quantity<1)),s=e.smokes.filter(d=>this.ticked(d.key,this.smokeReason(d))),n=new Set([...t.map(d=>d.cigar),...s.map(d=>d.cigar)]),a=new Set(t.map(d=>d.box??""));return{stock:t,smokes:s,cigarKeys:n,boxKeys:a}}cigarFills(e,t){let s=this.index.cigars.get(t);if(!s)return[];let n=[];return!s.shape&&e.shape&&e.shape!=="other"&&n.push(i("importer.fillShape",{value:P("shape",e.shape)})),!s.vitola_name&&e.vitola_name&&n.push(i("importer.fillVitolaName",{value:e.vitola_name})),s.length_mm==null&&e.length_mm&&n.push(i("importer.fillLength",{value:Ve(this.hass,e.length_mm)})),s.ring_gauge==null&&e.ring_gauge&&n.push(i("importer.fillRing",{value:e.ring_gauge})),!s.strength&&e.strength&&n.push(i("importer.fillStrength",{value:P("strength",e.strength)})),!s.photo_ids.length&&!s.band_photo_id&&e.has_photo&&n.push(i("importer.fillPhoto")),n}async commit(){let{stock:e,smokes:t,cigarKeys:s,boxKeys:n}=this.chosen,a={currency:this._currency||null,boxes:Object.fromEntries([...n].map(d=>[d,{humidor_id:this._boxes[d]?.humidorId??null,shelf:this._boxes[d]?.shelf??null}])),cigars:Object.fromEntries([...s].map(d=>{let c=this._cigars[d];return[d,c.cigarId?{cigar_id:c.cigarId}:{brand:c.brand.trim(),line:c.line.trim(),vitola_name:c.vitolaName.trim(),shape:c.shape}]})),stock:e.map(d=>d.key),smokes:t.map(d=>d.key)};this._error="",this._step="saving";try{this._result=await E.importCommit(this.hass,this._session,a),this._step="done"}catch(d){this._error=w(d),this._step="preview"}}async undo(){if(this._result){this._error="";try{await E.importUndo(this.hass,this._result.id),_(this,{view:"settings"},!0)}catch(e){this._error=w(e)}}}render(){let e=this._error?l`<div class="error-box">${this._error}</div>`:u;switch(this._step){case"pick":return l`${e}${this.renderPick()}`;case"upload":{let t=this._total?Math.round(this._sent/this._total*100):0;return l`<div class="card"><p>${i("importer.sending",{pct:t})}</p><progress max="100" value=${t}></progress></div>`}case"preview":case"saving":return l`${e}${this.renderPreview()}`;case"done":return l`${e}${this.renderDone()}`}}renderPick(){return l`<div class="card">
      <h3>${i("importer.pickTitle")}</h3>
      <p>
        ${i("importer.pickBefore")}
        <strong>${i("importer.pickAll")}</strong> ${i("importer.pickMiddle")}
        (<code>humidor-backup-…json</code>)${i("importer.pickAfter")}
      </p>
      <p class="muted">${i("importer.pickNote")}</p>
      <label class="pick">
        <input type="file" multiple accept=".json,.zip,application/json,application/zip" @change=${this.pick} />
        <span class="button primary">${i("importer.chooseFiles")}</span>
      </label>
    </div>`}renderPreview(){let e=this._preview,{stock:t,smokes:s,cigarKeys:n,boxKeys:a}=this.chosen,d=[...n].filter(f=>!this._cigars[f].cigarId).length,c=t.reduce((f,y)=>f+y.quantity,0),h=[...n].some(f=>!this._cigars[f].cigarId&&!this._cigars[f].brand.trim()),p=this._step==="saving",m=this.index.shownHumidors(),g=[...this.index.cigars.values()].sort((f,y)=>b(f).localeCompare(b(y)));return l`
      ${a.size?l`<div class="card">
            <h3>${i("importer.humidorsTitle")}</h3>
            <p class="muted">${i("importer.humidorsText")}</p>
            ${e.boxes.filter(f=>a.has(f.key)).map(f=>{let y=this._boxes[f.key],R=y.humidorId?this.index.humidors.get(y.humidorId):void 0;return l`<div class="item">
                  <div class="row"><strong class="grow">${f.name}</strong><span class="muted">${f.size?i("importer.boxSize",{count:f.size}):""}</span></div>
                  <div class="fields">
                    <label class="field">
                      ${i("importer.goesTo")}
                      <select @change=${M=>this.setBox(f.key,{humidorId:M.target.value||null,shelf:null})}>
                        <option value="" ?selected=${!y.humidorId}>${i("importer.newHumidor",{name:f.name})}</option>
                        ${m.map(M=>l`<option value=${M.id} ?selected=${M.id===y.humidorId}>${M.name}</option>`)}
                      </select>
                    </label>
                    ${R?.shelves.length?l`<label class="field">
                          ${i("importer.shelf")}
                          <select @change=${M=>this.setBox(f.key,{...y,shelf:M.target.value||null})}>
                            <option value="" ?selected=${!y.shelf}>${i("importer.noShelf")}</option>
                            ${R.shelves.map(M=>l`<option value=${M} ?selected=${M===y.shelf}>${M}</option>`)}
                          </select>
                        </label>`:u}
                  </div>
                  ${R&&R.capacity==null&&f.size?l`<p class="muted fill">${i("importer.fillsIn",{list:i("importer.fillCapacity",{value:f.size})})}</p>`:u}
                </div>`})}
          </div>`:u}

      <div class="card">
        <h3>${i("importer.cigarsTitle")}</h3>
        <p class="muted">${i("importer.cigarsText")}</p>
        ${e.cigars.filter(f=>n.has(f.key)).map(f=>{let y=this._cigars[f.key],R=y.cigarId?this.cigarFills(f,y.cigarId):[];return l`<div class="item">
              <div class="row"><strong class="grow">${f.name}</strong></div>
              <div class="fields">
                <label class="field wide">
                  ${i("importer.cigar")}
                  <select @change=${M=>this.setCigar(f.key,{cigarId:M.target.value||null})}>
                    <option value="" ?selected=${!y.cigarId}>${i("importer.newCigar")}</option>
                    ${g.map(M=>l`<option value=${M.id} ?selected=${M.id===y.cigarId}>${b(M)}</option>`)}
                  </select>
                </label>
                ${y.cigarId?u:l`
                      ${this.text(f.key,"brand",i("importer.brand"))} ${this.text(f.key,"line",i("importer.line"))}
                      ${this.text(f.key,"vitolaName",i("importer.vitolaName"))}
                      <label class="field">
                        ${i("importer.shape")}
                        <select @change=${M=>this.setCigar(f.key,{shape:M.target.value||null})}>
                          <option value="" ?selected=${!y.shape}>—</option>
                          ${pi.map(M=>l`<option value=${M} ?selected=${M===y.shape}>${P("shape",M)}</option>`)}
                        </select>
                      </label>
                    `}
              </div>
              ${y.cigarId?l`<p class="muted fill">${R.length?i("importer.fillsIn",{list:R.join(", ")}):i("importer.nothingChanges")}</p>`:f.length_mm||f.ring_gauge?l`<p class="muted fill">${[f.length_mm?Ve(this.hass,f.length_mm):"",f.ring_gauge?i("importer.ring",{value:f.ring_gauge}):""].filter(Boolean).join(" \xD7 ")}</p>`:u}
            </div>`})}
        ${n.size?u:l`<p class="muted">${i("importer.tickSome")}</p>`}
      </div>

      <div class="card">
        <div class="row"><h3 class="grow">${i("importer.stockTitle")}</h3><span class="muted">${i("importer.rows",{count:e.stock.length})}</span></div>
        <p class="muted">${i("importer.stockText")}</p>
        <label class="field narrow">
          ${i("importer.currency")}
          <input .value=${this._currency} maxlength="3" @input=${f=>this._currency=f.target.value.toUpperCase()} />
        </label>
        ${e.stock.map(f=>{let y=this.stockReason(f),R=e.boxes.find(M=>M.key===f.box);return this.tickRow(f.key,y,f.quantity<1,l`
            <span class="grow">${f.name}</span>
            <span class="muted">${f.quantity} · ${R?.name??"\u2014"}${f.added_on?` \xB7 ${z(this.hass,f.added_on)}`:""}${f.price?` \xB7 ${re(this.hass,f.price,this._currency||null)}`:""}${f.aging_goal_months?` \xB7 ${i("importer.restGoal",{goal:oe(f.aging_goal_months,"months")})}`:""}${f.has_photo?` \xB7 ${i("importer.photo")}`:""}</span>
          `)})}
      </div>

      <div class="card">
        <div class="row"><h3 class="grow">${i("importer.smokesTitle")}</h3><span class="muted">${i("importer.reviewsCount",{count:e.smokes.length})}</span></div>
        <p class="muted">${i("importer.smokesText")}</p>
        ${e.smokes.map(f=>this.tickRow(f.key,this.smokeReason(f),!1,l`
            <span class="grow">${f.name}</span>
            <span class="muted">${f.smoked_on?z(this.hass,f.smoked_on):""}${f.score!=null?` \xB7 ${f.score}`:""}${f.photos?` \xB7 ${i("importer.photo")}`:""}</span>
          `))}
      </div>

      <div class="card summary">
        <p>
          ${i("importer.adds",{cigars:i("importer.newCigars",{count:d}),purchases:i("importer.purchases",{count:t.length}),sticks:i("common.sticks",{count:c}),reviews:i("importer.reviews",{count:s.length})})}
          ${i("importer.undoHint")}
        </p>
        <div class="actions">
          <button @click=${()=>_(this,{view:"settings"},!0)}>${i("common.cancel")}</button>
          <button class="primary" ?disabled=${p||h||!(t.length+s.length)} @click=${this.commit}>
            ${p?i("importer.importing"):i("importer.import")}
          </button>
        </div>
        ${h?l`<p class="bad">${i("importer.needBrand")}</p>`:u}
      </div>
    `}renderDone(){let e=this._result.counts;return l`<div class="card">
      <h3>${i("importer.imported")}</h3>
      <p>
        ${e.humidors?`${i("importer.humidors",{count:e.humidors})}, `:""}${i("importer.done",{cigars:i("importer.cigars",{count:e.cigars}),purchases:i("importer.purchases",{count:e.purchases}),sticks:i("importer.sticksAll",{count:e.sticks}),reviews:i("importer.reviews",{count:e.reviews}),photos:i("importer.photos",{count:e.photos})})}${e.fields_filled?i("importer.fieldsFilled",{count:e.fields_filled}):""}.
      </p>
      ${e.photos_skipped?l`<p class="muted">${i("importer.photosSkipped",{count:e.photos_skipped})}</p>`:u}
      <div class="actions">
        <button class="danger" @click=${this.undo}>${i("importer.undoImport")}</button>
        <button class="primary" @click=${()=>_(this,{view:"humidors"},!0)}>${i("importer.goToHumidors")}</button>
      </div>
    </div>`}tickRow(e,t,s,n){let a=this.ticked(e,t,s);return l`<label class="tick ${s?"off":""}">
      <input type="checkbox" .checked=${a} ?disabled=${s} @change=${d=>this._ticks={...this._ticks,[e]:d.target.checked}} />
      <span class="grow">
        <span class="row wrap">${n}</span>
        ${t?l`<span class="reason">${t}</span>`:u}
      </span>
    </label>`}text(e,t,s){return l`<label class="field">
      ${s}
      <input .value=${this._cigars[e][t]} @input=${n=>this.setCigar(e,{[t]:n.target.value})} />
    </label>`}setCigar(e,t){this._cigars={...this._cigars,[e]:{...this._cigars[e],...t}}}setBox(e,t){this._boxes={...this._boxes,[e]:t}}static{this.styles=[C,$`
      h3 {
        margin-top: 0;
      }
      .item {
        padding: 10px 0;
        border-bottom: 1px solid var(--divider-color);
      }
      .item:last-child {
        border-bottom: none;
      }
      .item .fields {
        margin-top: 8px;
      }
      .fill {
        margin: 0;
      }
      .narrow {
        max-width: 120px;
      }
      .tick {
        display: flex;
        align-items: flex-start;
        gap: 10px;
        padding: 8px 0;
        border-bottom: 1px solid var(--divider-color);
        cursor: pointer;
      }
      .tick:last-child {
        border-bottom: none;
      }
      .tick input {
        width: 20px;
        height: 20px;
        margin: 2px 0 0;
        flex: none;
      }
      .tick.off {
        opacity: 0.55;
        cursor: default;
      }
      .reason {
        display: block;
        font-size: 13px;
        color: var(--warning-color, #ffa600);
      }
      .pick input {
        position: absolute;
        width: 1px;
        height: 1px;
        opacity: 0;
      }
      .pick .button {
        display: inline-block;
        font-size: 14px;
        font-weight: 500;
        border-radius: 18px;
        padding: 8px 16px;
        cursor: pointer;
      }
      .button.primary {
        background: var(--primary-color);
        color: var(--text-primary-color, #fff);
      }
      progress {
        width: 100%;
      }
      .summary {
        position: sticky;
        bottom: 8px;
      }
      .summary p {
        margin-top: 0;
      }
    `]}};x("vitola-import-view",qr);var Dl=5,Gr=300;function Bl(o,r){return new Intl.DateTimeFormat("en-CA",{timeZone:o.config.time_zone}).format(new Date(r))}var Wl=o=>Es(`csvImport.field_${o}`)??o,Vr=class extends k{constructor(){super(...arguments);this._step="pick";this._error="";this._busy=!1;this._cigars={};this._boxes={};this._ticks={};this._currency="";this._asked=0}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_step:{state:!0},_error:{state:!0},_busy:{state:!0},_preview:{state:!0},_cigars:{state:!0},_boxes:{state:!0},_ticks:{state:!0},_currency:{state:!0},_result:{state:!0}}}disconnectedCallback(){super.disconnectedCallback(),this._session&&this._step!=="done"&&E.importCancel(this.hass,this._session).catch(()=>{})}async pick(e){let t=e.target,s=t.files?.[0];if(t.value="",!!s){if(this._error="",s.size>Dl*1024*1024){this._error=i("csvImport.tooBig",{mb:Dl});return}this._step="upload";try{this._session&&await E.importCancel(this.hass,this._session).catch(()=>{}),this._session=(await E.importStart(this.hass)).session,await E.importFile(this.hass,this._session,s,()=>{},"sheet.csv"),this._currency=this.index.data.currency,this.take(await E.csvPreview(this.hass,this._session)),this._step="preview"}catch(n){this._error=w(n),this._step="pick"}}}async refresh(e,t){if(!this._session)return;let s=++this._asked;this._busy=!0,this._error="";try{let n=await E.csvPreview(this.hass,this._session,e,t);s===this._asked&&this.take(n)}catch(n){s===this._asked&&(this._error=w(n))}finally{s===this._asked&&(this._busy=!1)}}take(e){this._preview=e;let t=this.index.shownHumidors();this._cigars=Object.fromEntries(e.cigars.map(s=>[s.key,this._cigars[s.key]??{cigarId:s.match,brand:s.brand,line:s.line,vitolaName:s.vitola_name,shape:s.shape}])),this._boxes=Object.fromEntries(e.boxes.map(s=>[s.key,this._boxes[s.key]??{humidorId:s.match??(s.key===""?t[0]?.id??null:null),shelf:null,name:s.name||i("csvImport.defaultHumidor")}]))}setOption(e,t){let s=this._preview;if(e==="kind"){this._ticks={},this.refresh(void 0,{kind:t});return}this.refresh(s.mapping,{...s.options,[e]:t})}setColumn(e,t){let s=this._preview,n={...s.mapping};if(t!==null)for(let a of Object.keys(n))n[a]===t&&(n[a]=null);n[e]=t,this.refresh(n,s.options)}reason(e){if(e.errors.length)return e.errors.map(a=>Es(`csvImport.error_${a}`)??a).join(" \xB7 ");let t=e.cigar?this._cigars[e.cigar]?.cigarId:null;if(!t)return"";if(this._preview.options.kind==="stock")return this.index.stock(t)>0?i("importer.alreadyStock",{cigar:b(this.index.cigars.get(t))}):"";if(!e.smoked_at)return"";let s=Bl(this.hass,e.smoked_at);return this.index.reviewsOf(t).some(a=>a.started_at&&Bl(this.hass,a.started_at)===s)?i("importer.alreadyReview"):""}ticked(e){return e.errors.length?!1:this._ticks[e.key]??!this.reason(e)}get chosen(){let e=this._preview.rows.filter(n=>this.ticked(n)),t=new Set(e.map(n=>n.cigar)),s=new Set(this._preview.options.kind==="stock"?e.map(n=>n.box??""):[]);return{rows:e,cigarKeys:t,boxKeys:s}}cigarFills(e,t){let s=this.index.cigars.get(t);if(!s)return[];let n=[];return!s.shape&&e.shape&&e.shape!=="other"&&n.push(i("importer.fillShape",{value:P("shape",e.shape)})),s.length_mm==null&&e.length_mm&&n.push(i("importer.fillLength",{value:Ve(this.hass,e.length_mm)})),s.ring_gauge==null&&e.ring_gauge&&n.push(i("importer.fillRing",{value:e.ring_gauge})),!s.strength&&e.strength&&n.push(i("importer.fillStrength",{value:P("strength",e.strength)})),!s.wrapper&&e.wrapper&&n.push(i("csvImport.fillWrapper",{value:e.wrapper})),!s.country_of_origin&&e.country&&n.push(i("csvImport.fillCountry",{value:e.country})),e.published_rating!=null&&!(s.published_ratings??[]).some(a=>a.score===e.published_rating)&&n.push(i("csvImport.fillPublished",{value:e.published_rating})),n}async commit(){let e=this._preview,{rows:t,cigarKeys:s,boxKeys:n}=this.chosen,a={mapping:e.mapping,options:e.options,currency:this._currency||null,boxes:Object.fromEntries([...n].map(d=>{let c=this._boxes[d];return[d,c.humidorId?{humidor_id:c.humidorId,shelf:c.shelf}:{humidor_id:null,shelf:null,name:c.name.trim()}]})),cigars:Object.fromEntries([...s].map(d=>{let c=this._cigars[d];return[d,c.cigarId?{cigar_id:c.cigarId}:{brand:c.brand.trim(),line:c.line.trim(),vitola_name:c.vitolaName.trim(),shape:c.shape}]})),rows:t.map(d=>d.key)};this._error="",this._step="saving";try{this._result=await E.csvCommit(this.hass,this._session,a),this._step="done"}catch(d){this._error=w(d),this._step="preview"}}async undo(){if(this._result){this._error="";try{await E.importUndo(this.hass,this._result.id),_(this,{view:"settings"},!0)}catch(e){this._error=w(e)}}}render(){let e=this._error?l`<div class="error-box">${this._error}</div>`:u;switch(this._step){case"pick":return l`${e}${this.renderPick()}`;case"upload":return l`<div class="card"><p>${i("csvImport.reading")}</p><progress></progress></div>`;case"preview":case"saving":return l`${e}${this.renderPreview()}`;case"done":return l`${e}${this.renderDone()}`}}renderPick(){return l`<div class="card">
      <h3>${i("csvImport.pickTitle")}</h3>
      <p>${i("csvImport.pickText")}</p>
      <p class="muted">${i("csvImport.pickExcel")}</p>
      <p class="muted">${i("importer.pickNote")}</p>
      <label class="pick">
        <input type="file" accept=".csv,.tsv,.txt,text/csv,text/plain,text/tab-separated-values" @change=${this.pick} />
        <span class="button primary">${i("csvImport.chooseFile")}</span>
      </label>
    </div>`}renderPreview(){let e=this._preview,{rows:t,cigarKeys:s,boxKeys:n}=this.chosen,a=e.options.kind==="stock",d=[...s].filter(g=>!this._cigars[g]?.cigarId).length,c=t.reduce((g,f)=>g+(f.quantity??0),0),h=[...s].some(g=>!this._cigars[g]?.cigarId&&!this._cigars[g]?.brand.trim()),p=[...n].some(g=>!this._boxes[g]?.humidorId&&!this._boxes[g]?.name.trim()),m=this._step==="saving";return l`
      ${this.renderFile()} ${this.renderColumns()} ${a&&n.size?this.renderHumidors(n):u}
      ${this.renderCigars(s)} ${this.renderRows()}

      <div class="card summary">
        ${a?l`<label class="field narrow">
              ${i("importer.currency")}
              <input .value=${this._currency} maxlength="3" @input=${g=>this._currency=g.target.value.toUpperCase()} />
            </label>`:u}
        <p>
          ${a?i("csvImport.addsStock",{cigars:i("importer.newCigars",{count:d}),purchases:i("importer.purchases",{count:t.length}),sticks:i("common.sticks",{count:c})}):i("csvImport.addsJournal",{cigars:i("importer.newCigars",{count:d}),reviews:i("importer.reviews",{count:t.length})})}
          ${a&&e.new_stores.length?i("csvImport.newStores",{list:e.new_stores.join(", ")}):""}
          ${!a&&e.new_places.length?i("csvImport.newPlaces",{list:e.new_places.join(", ")}):""}
          ${i("importer.undoHint")}
        </p>
        <div class="actions">
          <button @click=${()=>_(this,{view:"settings"},!0)}>${i("common.cancel")}</button>
          <button
            class="primary"
            ?disabled=${m||this._busy||h||p||!t.length}
            @click=${this.commit}
          >
            ${m?i("importer.importing"):i("importer.import")}
          </button>
        </div>
        ${h?l`<p class="bad">${i("importer.needBrand")}</p>`:u}
        ${p?l`<p class="bad">${i("csvImport.needHumidorName")}</p>`:u}
      </div>
    `}renderFile(){let e=this._preview,t=e.options,s=e.delimiter===";"?i("csvImport.semicolon"):e.delimiter==="	"?i("csvImport.tab"):i("csvImport.comma"),n=(a,d,c)=>l`<label class="field">
        ${d}
        <select ?disabled=${this._busy} @change=${h=>this.setOption(a,h.target.value)}>
          ${c.map(([h,p])=>l`<option value=${h} ?selected=${h===t[a]}>${p}</option>`)}
        </select>
      </label>`;return l`<div class="card">
      <h3>${i("csvImport.fileTitle")}</h3>
      <p class="muted">${i("csvImport.fileFacts",{count:e.rows.length,delimiter:s,encoding:e.encoding.toUpperCase()})}</p>
      <div class="fields">
        ${n("kind",i("csvImport.kind"),[["stock",i("csvImport.kindStock")],["journal",i("csvImport.kindJournal")]])}
        ${n("decimal",i("csvImport.decimal"),[[".",i("csvImport.decimalDot")],[",",i("csvImport.decimalComma")]])}
        ${n("date_order",i("csvImport.dateOrder"),[["ymd",i("csvImport.ymd")],["dmy",i("csvImport.dmy")],["mdy",i("csvImport.mdy")]])}
        ${n("length_unit",i("csvImport.lengthUnit"),[["auto",i("csvImport.lengthAuto")],["in",i("csvImport.inches")],["mm",i("csvImport.mm")]])}
        ${t.kind==="journal"?n("score_scale",i("csvImport.scoreScale"),[["auto",i("csvImport.scaleAuto")],["5",i("settings.scale5")],["10",i("settings.scale10")],["100",i("settings.scale100")]]):n("goal_unit",i("csvImport.goalUnit"),[["days",i("csvImport.days")],["weeks",i("csvImport.weeks")],["months",i("csvImport.months")]])}
      </div>
      ${this._busy?l`<p class="muted">${i("csvImport.rereading")}</p>`:u}
    </div>`}renderColumns(){let e=this._preview,t=s=>e.sample.map(n=>n[s]??"").find(n=>n)??"";return l`<div class="card">
      <h3>${i("csvImport.columnsTitle")}</h3>
      <p class="muted">${e.options.kind==="stock"?i("csvImport.columnsTextStock"):i("csvImport.columnsTextJournal")}</p>
      <div class="columns">
        ${e.fields.map(s=>{let n=e.mapping[s];return l`<label class="field">
            ${Wl(s)}
            <select ?disabled=${this._busy} @change=${a=>{let d=a.target.value;this.setColumn(s,d===""?null:Number(d))}}>
              <option value="" ?selected=${n==null}>—</option>
              ${e.headers.map((a,d)=>l`<option value=${d} ?selected=${d===n}>${a}</option>`)}
            </select>
            ${n!=null&&t(n)?l`<span class="muted sample">${i("csvImport.example",{value:t(n).slice(0,40)})}</span>`:u}
          </label>`})}
      </div>
    </div>`}renderHumidors(e){let t=this._preview,s=this.index.shownHumidors();return l`<div class="card">
      <h3>${i("importer.humidorsTitle")}</h3>
      <p class="muted">${t.mapping.humidor==null?i("csvImport.humidorsTextOne"):i("csvImport.humidorsText")}</p>
      ${t.boxes.filter(n=>e.has(n.key)).map(n=>{let a=this._boxes[n.key],d=a.humidorId?this.index.humidors.get(a.humidorId):void 0,c=d?n.shelves.filter(h=>!d.shelves.some(p=>p.toLowerCase()===h.toLowerCase())):[];return l`<div class="item">
            ${n.key?l`<div class="row"><strong class="grow">${n.name}</strong></div>`:u}
            <div class="fields">
              <label class="field">
                ${i("importer.goesTo")}
                <select @change=${h=>this.setBox(n.key,{...a,humidorId:h.target.value||null,shelf:null})}>
                  <option value="" ?selected=${!a.humidorId}>${i("csvImport.newHumidor")}</option>
                  ${s.map(h=>l`<option value=${h.id} ?selected=${h.id===a.humidorId}>${h.name}</option>`)}
                </select>
              </label>
              ${a.humidorId?d?.shelves.length?l`<label class="field">
                      ${n.shelves.length?i("csvImport.otherShelf"):i("importer.shelf")}
                      <select @change=${h=>this.setBox(n.key,{...a,shelf:h.target.value||null})}>
                        <option value="" ?selected=${!a.shelf}>${i("importer.noShelf")}</option>
                        ${d.shelves.map(h=>l`<option value=${h} ?selected=${h===a.shelf}>${h}</option>`)}
                      </select>
                    </label>`:u:l`<label class="field">
                    ${i("csvImport.humidorName")}
                    <input .value=${a.name} @input=${h=>this.setBox(n.key,{...a,name:h.target.value})} />
                  </label>`}
            </div>
            ${!a.humidorId&&n.shelves.length?l`<p class="muted fill">${i("csvImport.newShelves",{list:n.shelves.join(", ")})}</p>`:u}
            ${c.length?l`<p class="muted fill">${i("csvImport.shelvesNotThere",{list:c.join(", ")})}</p>`:u}
          </div>`})}
    </div>`}renderCigars(e){let t=this._preview,s=[...this.index.cigars.values()].sort((a,d)=>b(a).localeCompare(b(d))),n=t.cigars.filter(a=>e.has(a.key));return l`<div class="card">
      <h3>${i("importer.cigarsTitle")}</h3>
      <p class="muted">${i("csvImport.cigarsText")}</p>
      ${n.map(a=>{let d=this._cigars[a.key],c=d.cigarId?this.cigarFills(a,d.cigarId):[],h=[a.length_mm?Ve(this.hass,a.length_mm):"",a.ring_gauge?i("importer.ring",{value:a.ring_gauge}):""].filter(Boolean).join(" \xD7 ");return l`<div class="item">
          <div class="row"><strong class="grow">${a.name}</strong></div>
          <div class="fields">
            <label class="field wide">
              ${i("importer.cigar")}
              <select @change=${p=>this.setCigar(a.key,{cigarId:p.target.value||null})}>
                <option value="" ?selected=${!d.cigarId}>${i("importer.newCigar")}</option>
                ${s.map(p=>l`<option value=${p.id} ?selected=${p.id===d.cigarId}>${b(p)}</option>`)}
              </select>
            </label>
            ${d.cigarId?u:l`
                  ${this.text(a.key,"brand",i("importer.brand"))} ${this.text(a.key,"line",i("importer.line"))}
                  ${this.text(a.key,"vitolaName",i("importer.vitolaName"))}
                  <label class="field">
                    ${i("importer.shape")}
                    <select @change=${p=>this.setCigar(a.key,{shape:p.target.value||null})}>
                      <option value="" ?selected=${!d.shape}>—</option>
                      ${pi.map(p=>l`<option value=${p} ?selected=${p===d.shape}>${P("shape",p)}</option>`)}
                    </select>
                  </label>
                `}
          </div>
          ${d.cigarId?l`<p class="muted fill">${c.length?i("importer.fillsIn",{list:c.join(", ")}):i("importer.nothingChanges")}</p>`:h?l`<p class="muted fill">${h}</p>`:u}
        </div>`})}
      ${n.length?u:l`<p class="muted">${i("csvImport.tickSome")}</p>`}
    </div>`}renderRows(){let e=this._preview,t=e.options.kind==="stock",s=new Map(e.boxes.map(c=>[c.key,c])),n=e.rows.slice(0,Gr),a=e.rows.filter(c=>!c.errors.length),d=a.every(c=>this.ticked(c));return l`<div class="card">
      <div class="row">
        <h3 class="grow">${t?i("importer.stockTitle"):i("importer.smokesTitle")}</h3>
        <button class="link" @click=${()=>this._ticks=Object.fromEntries(a.map(c=>[c.key,!d]))}>
          ${d?i("csvImport.untickAll"):i("csvImport.tickAll")}
        </button>
      </div>
      <p class="muted">${t?i("csvImport.stockText"):i("csvImport.journalText")}</p>
      ${n.map(c=>{let h=c.cigar?e.cigars.find(g=>g.key===c.cigar)?.name??"":"\u2014",p=t?[i("common.sticks",{count:c.quantity??0}),c.box?s.get(c.box)?.name??"":"",c.shelf??"",c.bought_on?z(this.hass,c.bought_on):"",c.price_total!=null?re(this.hass,c.price_total,c.currency||this._currency||null):"",c.store??"",c.aging_goal?i("importer.restGoal",{goal:oe(c.aging_goal,c.aging_goal_unit??"months")}):"",c.smoke_window?i("importer.smokeWithin",{span:oe(c.smoke_window,c.smoke_window_unit??"years")}):c.smoke_by?i("aging.smokeBy",{date:z(this.hass,c.smoke_by)}):""]:[c.smoked_on?z(this.hass,c.smoked_on):"",c.score!=null?i("csvImport.score",{score:c.score}):"",c.place??""],m=c.dropped.map(g=>i("csvImport.dropped",{field:Wl(g.field),value:g.value})).join(", ");return this.tickRow(c,l`
          <span class="grow">${i("csvImport.rowName",{line:c.line,name:h})}</span>
          <span class="muted">${p.filter(Boolean).join(" \xB7 ")}</span>
        `,m?i("csvImport.leftOut",{list:m}):"")})}
      ${e.rows.length>Gr?l`<p class="muted">${i("csvImport.moreRows",{count:e.rows.length-Gr})}</p>`:u}
    </div>`}renderDone(){let e=this._result.counts;return l`<div class="card">
      <h3>${i("importer.imported")}</h3>
      <p>
        ${e.humidors?`${i("importer.humidors",{count:e.humidors})}, `:""}${e.reviews?i("csvImport.doneJournal",{cigars:i("importer.cigars",{count:e.cigars}),reviews:i("importer.reviews",{count:e.reviews})}):i("csvImport.doneStock",{cigars:i("importer.cigars",{count:e.cigars}),purchases:i("importer.purchases",{count:e.purchases}),sticks:i("importer.sticksAll",{count:e.sticks})})}${e.fields_filled?i("importer.fieldsFilled",{count:e.fields_filled}):""}.
      </p>
      <div class="actions">
        <button class="danger" @click=${this.undo}>${i("importer.undoImport")}</button>
        ${this._preview?.options.kind==="journal"?l`<button class="primary" @click=${()=>_(this,{view:"journal"},!0)}>${i("csvImport.goToJournal")}</button>`:l`<button class="primary" @click=${()=>_(this,{view:"humidors"},!0)}>${i("importer.goToHumidors")}</button>`}
      </div>
    </div>`}tickRow(e,t,s){let n=e.errors.length>0,a=this.ticked(e),d=this.reason(e);return l`<label class="tick ${n?"off":""}">
      <input
        type="checkbox"
        .checked=${a}
        ?disabled=${n}
        @change=${c=>this._ticks={...this._ticks,[e.key]:c.target.checked}}
      />
      <span class="grow">
        <span class="row wrap">${t}</span>
        ${d?l`<span class="reason">${d}</span>`:u}
        ${s?l`<span class="note">${s}</span>`:u}
      </span>
    </label>`}text(e,t,s){return l`<label class="field">
      ${s}
      <input .value=${this._cigars[e][t]} @input=${n=>this.setCigar(e,{[t]:n.target.value})} />
    </label>`}setCigar(e,t){this._cigars={...this._cigars,[e]:{...this._cigars[e],...t}}}setBox(e,t){this._boxes={...this._boxes,[e]:t}}static{this.styles=[C,$`
      h3 {
        margin-top: 0;
      }
      .columns {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
        gap: 10px 14px;
      }
      .sample {
        font-size: 12px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .item {
        padding: 10px 0;
        border-bottom: 1px solid var(--divider-color);
      }
      .item:last-child {
        border-bottom: none;
      }
      .item .fields {
        margin-top: 8px;
      }
      .fill {
        margin: 0;
      }
      .narrow {
        max-width: 120px;
      }
      .tick {
        display: flex;
        align-items: flex-start;
        gap: 10px;
        padding: 8px 0;
        border-bottom: 1px solid var(--divider-color);
        cursor: pointer;
      }
      .tick:last-child {
        border-bottom: none;
      }
      .tick input {
        width: 20px;
        height: 20px;
        margin: 2px 0 0;
        flex: none;
      }
      .tick.off {
        opacity: 0.55;
        cursor: default;
      }
      .reason {
        display: block;
        font-size: 13px;
        color: var(--warning-color, #ffa600);
      }
      .note {
        display: block;
        font-size: 13px;
        color: var(--secondary-text-color);
      }
      .pick input {
        position: absolute;
        width: 1px;
        height: 1px;
        opacity: 0;
      }
      .pick .button {
        display: inline-block;
        font-size: 14px;
        font-weight: 500;
        border-radius: 18px;
        padding: 8px 16px;
        cursor: pointer;
      }
      .button.primary {
        background: var(--primary-color);
        color: var(--text-primary-color, #fff);
      }
      progress {
        width: 100%;
      }
      .summary {
        position: sticky;
        bottom: 8px;
      }
      .summary p {
        margin-top: 0;
      }
    `]}};x("vitola-csv-import-view",Vr);function zl(o,r,e){return o.photo_ids[0]??r.find(t=>t.photo_ids.length)?.photo_ids[0]??r.map(t=>t.cigar_id?e(t.cigar_id):void 0).find(Boolean)}var jl=l`<svg viewBox="0 0 24 24"><path d="M16 17V19H2V17S2 13 9 13 16 17 16 17M12.5 7.5A3.5 3.5 0 1 0 9 11A3.5 3.5 0 0 0 12.5 7.5M15.94 13A5.32 5.32 0 0 1 18 17V19H22V17S22 13.37 15.94 13M15 4A3.39 3.39 0 0 0 13.07 4.59A5 5 0 0 1 13.07 10.41A3.39 3.39 0 0 0 15 11A3.5 3.5 0 0 0 15 4Z" /></svg>`,Kr=class extends k{constructor(){super(...arguments);this._q="";this._place="";this._min="";this._favorites=!1;this._sort="newest";this._with="";this._users=[]}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_q:{state:!0},_place:{state:!0},_min:{state:!0},_favorites:{state:!0},_sort:{state:!0},_with:{state:!0},_users:{state:!0}}}connectedCallback(){super.connectedCallback(),G.users(this.hass).then(e=>this._users=e).catch(()=>{})}filtered(){let e=this._q.trim().toLowerCase(),t=this._min===""?null:Number(this._min),s=this.index.reviewsOf().filter(n=>{if(this._favorites&&!n.favorite||this._place&&n.place_id!==this._place)return!1;if(this._with){let a=ie(this.index,n.gathering_id);if(!a||!rr(a,this._with))return!1}if(t!=null&&(it(this.index.settings,n.score)??-1)<t)return!1;if(e){let a=this.index.cigars.get(n.cigar_id??"");if(![b(a),a?.wrapper,n.summary,n.pairing_drink,...n.tags].join(" ").toLowerCase().includes(e))return!1}return!0});return this._sort==="score"&&s.sort((n,a)=>(a.score??-1)-(n.score??-1)),s}render(){if(!this.index.data.reviews.length&&!Be(this.index).length)return l`<div class="card empty">
        <h2>${i("journal.emptyTitle")}</h2>
        <p class="muted">${i("journal.emptyText")}</p>
        <button class="primary" @click=${()=>_(this,{view:"review-form"})}>${i("journal.logSmoke")}</button>
      </div>`;let t=this.filtered(),s=this.index.averageScore(t),n=Number(this.index.settings.score_scale),a=n===100?[95,90,85,80]:n===10?[9,8,7]:[4.5,4,3],d=Va(this.index,this.hass.user?.id),c=this.hass.user?.id,h=this.index.data.reviews.filter(p=>p.smoked_by===c&&xe(p)&&Ce(ie(this.index,p.gathering_id)));return l`
      ${h.map(p=>{let m=ie(this.index,p.gathering_id);return l`<div class="card open">
          <div class="grow">
            <div class="name">${ke(this.hass,this.index,m)}</div>
            <div class="muted">${i("blind.yourNumberIs",{number:p.blind.number})}</div>
          </div>
          <button class="primary" @click=${()=>_(this,{view:"review-form",id:p.id})}>${p.score==null?i("blind.scoreIt",{number:p.blind.number}):i("common.edit")}</button>
        </div>`})}
      ${d.map(p=>l`<div class="card open">
          <div class="grow">
            <div class="name">${ke(this.hass,this.index,p)}</div>
            <div class="muted">${i("gathering.with",{names:We(Ut(this.index,this._users,p))})}</div>
          </div>
          <button class="primary" @click=${()=>_(this,{view:"review-form",gatheringId:p.id})}>${i("gathering.addMySmoke")}</button>
        </div>`)}
      <div class="filters">
        <input type="search" placeholder=${i("journal.search")} .value=${this._q} @input=${p=>this._q=p.target.value} />
        <div class="filter-grid">
          <select @change=${p=>this._place=p.target.value}>
            <option value="">${i("journal.allPlaces")}</option>
            ${this.index.data.places.map(p=>l`<option value=${p.id} ?selected=${p.id===this._place}>${p.name}</option>`)}
          </select>
          <select @change=${p=>this._min=p.target.value}>
            <option value="">${i("journal.anyScore")}</option>
            ${a.map(p=>l`<option value=${p} ?selected=${String(p)===this._min}>${p}+</option>`)}
          </select>
          <select @change=${p=>this._sort=p.target.value}>
            <option value="newest" ?selected=${this._sort==="newest"}>${i("journal.newest")}</option>
            <option value="score" ?selected=${this._sort==="score"}>${i("journal.best")}</option>
          </select>
          ${this.withFilter()}
          <button class="fav" aria-pressed=${this._favorites?"true":"false"} @click=${()=>this._favorites=!this._favorites}>
            ${this._favorites?"\u2605":"\u2606"} ${i("journal.favorites")}
          </button>
        </div>
      </div>
      <div class="muted summary row">
        <span class="grow">${i("journal.smokes",{count:t.length})}${s!=null?l` · ${i("journal.average",{score:n===100?Math.round(s*n/100):Y(s*n/100,1)})}`:u}
      </span>
        ${this.index.readOnly?u:l`<button class="link" @click=${()=>_(this,{view:"blind-form"})}>${i("blind.startLink")}</button>`}
      </div>
      ${this.entries(t).map(p=>"people"in p?this.renderGathering(p):this.renderRow(p))}
    `}withFilter(){let e=this._users,t=jt(this.index);return Be(this.index).length?l`<select aria-label=${i("journal.withLabel")} @change=${s=>this._with=s.target.value}>
      <option value="">${i("journal.withAnyone")}</option>
      ${e.map(s=>l`<option value=${"u:"+s.id} ?selected=${this._with==="u:"+s.id}>${i("gathering.with",{names:s.name})}</option>`)}
      ${t.map(s=>l`<option value=${"g:"+s.id} ?selected=${this._with==="g:"+s.id}>${i("gathering.with",{names:s.name})}</option>`)}
    </select>`:u}entries(e){let t=[],s=new Set;for(let n of e){let a=ie(this.index,n.gathering_id);a?s.has(a.id)||(s.add(a.id),t.push(a)):t.push(n)}if(!this._q.trim()&&this._min===""&&!this._favorites)for(let n of Be(this.index)){if(s.has(n.id)||this._place&&n.place_id!==this._place||this._with&&!rr(n,this._with)||this.index.data.reviews.some(d=>d.gathering_id===n.id))continue;let a=t.findIndex(d=>("people"in d,d.started_at<n.started_at));t.splice(a<0?t.length:a,0,n)}return t}renderGathering(e){let t=e.place_id?this.index.places.get(e.place_id):void 0,s=this.index.data.reviews.filter(h=>h.gathering_id===e.id),n=Ce(e)?s.filter(h=>h.smoked_by===this.hass.user?.id):s,a=e.people.filter(h=>!h.user_id).length,d=s.length+a,c=zl(e,s,h=>de(this.index.cigars.get(h)));return l`<div class="card review gathering" @click=${()=>_(this,{view:"gathering",id:e.id})}>
      ${c?l`<div class="thumb-wrap">
            <vitola-photo class="thumb" .hass=${this.hass} .photoId=${c} @click=${h=>h.stopPropagation()}></vitola-photo>
            <span class="people-badge" aria-hidden="true">${jl}</span>
          </div>`:l`<div class="people-icon" aria-hidden="true">
            ${jl}
          </div>`}
      <div class="grow">
        <div class="name">${ke(this.hass,this.index,e)}</div>
        <div class="muted">${[z(this.hass,e.started_at.slice(0,10)),t?.name,i("common.sticks",{count:d})].filter(Boolean).join(" \xB7 ")}</div>
        <div class="muted clip">${i("gathering.with",{names:We(Ut(this.index,this._users,e))})}</div>
        ${e.blind?l`<div class="muted">${Ce(e)?i("blind.tastingOpen"):i("blind.tasting")}</div>`:u}
      </div>
      <div class="scores">
        ${n.filter(h=>h.score!=null).slice(0,3).map(h=>l`<span class="score small">${J(this.index.settings,h.score)}</span>`)}
      </div>
    </div>`}renderRow(e){let t=this.index.cigars.get(e.cigar_id??""),s=e.place_id?this.index.places.get(e.place_id):void 0,n=e.photo_ids[0]??(xe(e)?void 0:de(t));return l`<div class="card review" @click=${()=>_(this,{view:"review",id:e.id})}>
      ${n?l`<vitola-photo class="thumb" .hass=${this.hass} .photoId=${n} @click=${a=>a.stopPropagation()}></vitola-photo>`:u}
      <div class="grow">
        <div class="name">${e.favorite?l`<span class="star">★</span> `:u}${Zi(this.index,e)}${e.blind&&!xe(e)?l` <span class="chip small">${i("blind.chip",{number:e.blind.number})}</span>`:u}</div>
        <div class="muted">${[z(this.hass,e.started_at.slice(0,10)),s?.name].filter(Boolean).join(" \xB7 ")}</div>
        ${e.summary?l`<div class="muted clip">${e.summary}</div>`:u}
      </div>
      ${e.score!=null?l`<span class="score">${J(this.index.settings,e.score)}</span>`:u}
    </div>`}static{this.styles=[C,$`
      .filters {
        display: flex;
        flex-direction: column;
        gap: 8px;
        margin-bottom: 8px;
      }
      .filter-grid {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 8px;
      }
      @media (max-width: 600px) {
        .filter-grid {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
      }
      .fav {
        color: var(--primary-text-color);
      }
      .fav[aria-pressed="true"] {
        border-color: var(--warning-color, #ffa600);
      }
      .summary {
        margin: 4px 2px 10px;
      }
      .review {
        display: flex;
        align-items: center;
        gap: 12px;
        cursor: pointer;
        padding: 12px;
      }
      .thumb,
      .people-icon {
        width: 56px;
        height: 56px;
        flex: none;
      }
      .people-icon {
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 8px;
        background: var(--secondary-background-color);
        color: var(--primary-color);
      }
      .thumb-wrap {
        position: relative;
        flex: none;
      }
      .thumb-wrap .thumb {
        display: block;
      }
      .people-badge {
        position: absolute;
        right: -4px;
        bottom: -4px;
        width: 22px;
        height: 22px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        background: var(--primary-color);
        color: var(--text-primary-color, #fff);
        border: 2px solid var(--card-background-color, #fff);
        pointer-events: none;
      }
      .people-badge svg {
        width: 14px;
        height: 14px;
        fill: currentColor;
      }
      .people-icon svg {
        width: 30px;
        height: 30px;
        fill: currentColor;
      }
      .scores {
        display: flex;
        flex-direction: column;
        gap: 4px;
        align-items: flex-end;
      }
      .score.small {
        font-size: 13px;
      }
      .open {
        display: flex;
        align-items: center;
        gap: 12px;
        border-color: var(--primary-color);
      }
      .name {
        font-weight: 500;
      }
      .clip {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
    `]}};x("vitola-journal-view",Kr);var Rh={short:45,hour:75,long:null},Ah={short:"pick.timeShort",hour:"pick.timeHour",long:"pick.timeLong"},Nh=["mild","mild_medium","medium","medium_full","full"],Oh={mild:"pick.strengthMild",mild_medium:"pick.strengthMildMedium",medium:"pick.strengthMedium",medium_full:"pick.strengthMediumFull",full:"pick.strengthFull"},Fh={liked:"pick.prefLiked",new:"pick.prefNew"},Dh=3,Bh=50,Ul="vitola-pick",Jt=()=>({time:null,strength:[],humidors:[],ready_only:!1,preference:null,include_last:!1,like:null}),Yr=class extends k{constructor(){super(...arguments);this._answers=Jt();this._surprise=!1;this._page=0;this._busy=!1;this._error="";this._ask=0}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_answers:{state:!0},_result:{state:!0},_surprise:{state:!0},_page:{state:!0},_busy:{state:!0},_error:{state:!0}}}updated(e){e.has("index")&&e.get("index")&&this.fetch(!1)}connectedCallback(){super.connectedCallback();try{let t=JSON.parse(sessionStorage.getItem(Ul)||"null");t&&(this._answers={...Jt(),...t.answers},this._surprise=t.surprise,this._page=t.page)}catch{}let e=sessionStorage.getItem(rs);e&&(sessionStorage.removeItem(rs),this._answers={...Jt(),like:e},this._surprise=!1,this._page=0),this.fetch(!1)}save(){let e={answers:this._answers,surprise:this._surprise,page:this._page};sessionStorage.setItem(Ul,JSON.stringify(e))}async fetch(e=!0){let t=++this._ask,s=this._answers;this._busy=!0;try{let n=await this.hass.callWS({type:"vitola/suggest",minutes:s.time?Rh[s.time]:null,strength:s.strength,humidors:s.humidors.filter(a=>this.index.humidors.has(a)),ready_only:s.ready_only,preference:s.preference,include_last:s.include_last,like_cigar_id:s.like&&this.index.cigars.has(s.like)?s.like:null,surprise:this._surprise,limit:Bh});if(t!==this._ask)return;this._result=n,this._error="",(e||this._page*this.pageSize>=n.suggestions.length)&&(this._page=0)}catch(n){t===this._ask&&(this._error=w(n))}finally{t===this._ask&&(this._busy=!1),this.save()}}set(e){this._answers={...this._answers,...e},this._surprise=!1,this.fetch()}get pageSize(){return this._surprise?1:Dh}surprise(){this._surprise=!0,this.fetch()}another(){let e=this._result?.suggestions.length??0;this._page=(this._page+1)*this.pageSize>=e?0:this._page+1,this.save(),this.renderRoot.querySelector(".results")?.scrollIntoView({behavior:"smooth",block:"start"})}clear(e){let t=Jt();e==="include_last"?this.set({include_last:!0}):e==="minutes"?this.set({time:null}):e==="like"?this.set({like:null}):this.set({[e]:t[e]})}render(){return l`${this.renderQuestions()} ${this.renderResults()}`}renderQuestions(){let e=this._answers,t=this.index.shownHumidors(),s=(n,a)=>n.includes(a)?n.filter(d=>d!==a):[...n,a];return l`<div class="card questions">
      <h3>${i("pick.howLong")}</h3>
      ${B(["short","hour","long"],e.time,n=>this.set({time:n}),{label:n=>i(Ah[n])})}

      <h3>${i("pick.strength")}</h3>
      <div class="segmented" role="group" aria-label=${i("pick.strength")}>
        ${Nh.map(n=>l`<button
            type="button"
            aria-pressed=${String(e.strength.includes(n))}
            @click=${()=>this.set({strength:s(e.strength,n)})}
          >
            ${i(Oh[n])}
          </button>`)}
      </div>

      ${t.length>1?l`<h3>${i("pick.humidors")}</h3>
            <div class="segmented" role="group" aria-label=${i("pick.humidors")}>
              ${t.map(n=>l`<button
                  type="button"
                  aria-pressed=${String(e.humidors.includes(n.id))}
                  @click=${()=>this.set({humidors:s(e.humidors,n.id)})}
                >
                  ${n.name}
                </button>`)}
            </div>`:u}

      <h3>${i("pick.mood")}</h3>
      ${B(["liked","new"],e.preference,n=>this.set({preference:n}),{label:n=>i(Fh[n])})}

      <vitola-pick-like .index=${this.index} .value=${e.like} @like-changed=${n=>this.set({like:n.detail})}></vitola-pick-like>

      <label class="check">
        <input type="checkbox" .checked=${e.ready_only} @change=${n=>this.set({ready_only:n.target.checked})} />
        <span>${i("pick.readyOnly")} <span class="muted hint">${i("pick.readyHint")}</span></span>
      </label>
      <label class="check">
        <input type="checkbox" .checked=${e.include_last} @change=${n=>this.set({include_last:n.target.checked})} />
        <span>${i("pick.includeLast")} <span class="muted hint">${i("pick.includeLastHint")}</span></span>
      </label>

      <div class="actions">
        <button class="link" ?disabled=${!this.answered} @click=${()=>{this._answers=Jt(),this._surprise=!1,this.fetch()}}>
          ${i("pick.clear")}
        </button>
        <button class="primary" ?disabled=${!this._result?.total} @click=${()=>this.surprise()}>${i("pick.surprise")}</button>
      </div>
    </div>`}get answered(){let e=this._answers;return!!(e.time||e.strength.length||e.humidors.length||e.ready_only||e.preference||e.include_last||e.like)}renderResults(){if(this._error)return l`<div class="error-box">${this._error}</div>`;let e=this._result;if(!e)return l`<p class="muted results">${i("pick.looking")}</p>`;if(!e.suggestions.length)return this.renderNothing(e);let t=this._page*this.pageSize,s=e.suggestions.slice(t,t+this.pageSize),n=e.suggestions.length>this.pageSize,a=t+this.pageSize>=e.suggestions.length,d=zt(e.suggestions.map(c=>this.sizeOf(c)));return l`<div class="results ${this._busy?"busy":""}">
      <div class="row heading">
        <h3 class="grow">
          ${this._surprise?i("pick.surprisePick"):i("pick.fit",{count:e.total})}
        </h3>
        ${this._surprise?l`<span class="muted">${i("pick.ofTotal",{total:e.total})}</span>`:u}
      </div>
      ${s.map(c=>this.renderSuggestion(c,d))}
      ${n?l`<div class="actions another">
            <button @click=${()=>this.another()}>
              ${this._surprise?i("pick.anotherSurprise"):a?i("pick.startOver"):i("pick.another")}
            </button>
          </div>`:u}
    </div>`}renderNothing(e){return e.in_stock?l`<div class="card results">
      <p>${le(e.message)}</p>
      ${e.blocked_by.length?l`<div class="actions">
            ${e.blocked_by.map(t=>l`<button @click=${()=>this.clear(t.answer)}>
                ${t.answer==="include_last"?i("pick.includeLast"):i("pick.drop",{text:le(t.text)})}
              </button>`)}
          </div>`:l`<div class="actions">
            <button @click=${()=>{this._answers=Jt(),this.fetch()}}>${i("pick.clear")}</button>
          </div>`}
    </div>`:l`<div class="card results">
        <p>${i("pick.nothingInStock")}</p>
        ${this.index.readOnly?u:l`<div class="actions">
              <button class="primary" @click=${()=>_(this,{view:"purchase"})}>${i("pick.addPurchase")}</button>
            </div>`}
      </div>`}sizeOf(e){return this.index.cigars.get(e.cigar_id)??{length_mm:e.length_mm,ring_gauge:e.ring_gauge}}renderSuggestion(e,t){let s=[e.humidor,e.shelf,e.compartment].filter(Boolean).join(" \xB7 "),a=[[Ve(this.hass,e.length_mm),e.ring_gauge?i("common.ring",{gauge:e.ring_gauge}):""].filter(Boolean).join(" \xD7 "),P("strength",e.strength)].filter(Boolean).join(" \xB7 "),d=()=>_(this,{view:"cigar",id:e.cigar_id}),c=this.index.cigars.get(e.cigar_id);return l`<div class="card suggestion">
      <div class="top" role="button" tabindex="0" @click=${d} @keydown=${h=>h.key==="Enter"&&d()}>
        ${e.photo_id?l`<vitola-photo class="thumb" .hass=${this.hass} .photoId=${e.photo_id}></vitola-photo>`:l`<span class="thumb blank"></span>`}
        <div class="grow">
          <div class="name">${c?b(c):e.cigar}</div>
          ${a?l`<div class="muted">${a}</div>`:u}
          <div class="muted where">${s}</div>
        </div>
        ${Wt(this.index.settings,{cigar:c,yours:e.average_score})}
      </div>
      <vitola-cigar-drawing class="drawing" .hass=${this.hass} .cigar=${this.sizeOf(e)} .frame=${t}></vitola-cigar-drawing>
      ${e.like_reason?l`<p class="why like">${le(e.like_reason)}</p>`:u}
      <p class="why">${js(e.reason)}</p>
      <div class="facts muted">
        <span>${i("pick.sticksLeft",{count:e.sticks_left})}${e.sticks_here!==e.sticks_left?" "+i("pick.here",{count:e.sticks_here}):""}</span>
        ${e.last_smoked?l`<span>${i("pick.lastSmoked",{date:z(this.hass,e.last_smoked.slice(0,10))})}</span>`:u}
      </div>
      <div class="actions">
        <button class="link" @click=${d}>${i("pick.cigarPage")}</button>
        <button class="primary" @click=${()=>_(this,{view:"review-form",holdingId:e.holding_id})}>${i("pick.smokeThis")}</button>
      </div>
    </div>`}static{this.styles=[C,at,$`
      .questions h3:first-child {
        margin-top: 0;
      }
      .questions .segmented button {
        min-height: 40px;
      }
      .check {
        display: flex;
        align-items: flex-start;
        gap: 10px;
        margin-top: 14px;
        cursor: pointer;
      }
      .check input {
        width: 20px;
        height: 20px;
        margin: 1px 0 0;
        flex: none;
      }
      .hint {
        display: block;
        font-size: 13px;
      }
      .results {
        scroll-margin-top: calc(var(--header-height, 56px) + 8px);
      }
      .results.busy {
        opacity: 0.6;
      }
      .heading {
        margin: 0 4px;
      }
      .heading h3 {
        margin-top: 4px;
      }
      .suggestion .top {
        display: flex;
        gap: 12px;
        align-items: flex-start;
        cursor: pointer;
      }
      .thumb {
        width: 56px;
        height: 56px;
        flex: none;
        pointer-events: none;
        border-radius: 8px;
        overflow: hidden;
      }
      .thumb.blank {
        background: var(--secondary-background-color);
      }
      .name {
        font-size: 17px;
        font-weight: 500;
      }
      .where {
        margin-top: 2px;
      }
      .why {
        margin: 12px 0 8px;
      }
      .why.like {
        margin-bottom: 0;
        font-weight: 500;
      }
      .why.like + .why {
        margin-top: 4px;
      }
      .drawing {
        margin-top: 10px;
        --vitola-drawing-width: 260px;
      }
      .facts {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 4px 14px;
      }
      .suggestion .actions {
        margin-top: 12px;
      }
      .suggestion .actions button {
        min-height: 44px;
      }
      .another {
        justify-content: center;
        margin-top: 0;
      }
      .another button {
        min-width: 50%;
        min-height: 44px;
      }
    `]}};x("vitola-pick-view",Yr);function Wh(o){switch(o.target){case"humidor":return{view:"humidor",id:o.humidor_id??""};case"shelf":return{view:"humidor",id:o.humidor_id??"",shelf:o.shelf??""};case"cigar":return{view:"cigar",id:o.cigar_id??""};case"box":return{view:"box",id:o.purchase_id??""}}}function ql(o){return Vs+Ks(Wh(o))}function Pe(o){return[o.target,o.humidor_id,o.shelf,o.cigar_id,o.purchase_id].filter(r=>r!=null).join("|")}function Qt(o,r){switch(r.target){case"humidor":return o.humidors.get(r.humidor_id??"")?.name??null;case"shelf":{let e=o.humidors.get(r.humidor_id??"");return e&&r.shelf!=null&&e.shelves.includes(r.shelf)?`${e.name} \xB7 ${r.shelf}`:null}case"cigar":{let e=o.cigars.get(r.cigar_id??"");return e?b(e):null}case"box":{let e=o.purchases.get(r.purchase_id??"");return e?b(o.cigars.get(e.cigar_id)):null}}}function _i(o,r){if(r.target!=="box")return"";let e=o.purchases.get(r.purchase_id??"");return e?[e.box_code,e.box_date??e.received_on??e.ordered_on??""].filter(Boolean).join(" \xB7 "):""}function Jr(o){let r=o.auth?.data?.hassUrl||window.location.origin,e=[{label:i("links.thisAddress"),url:r},{label:i("links.internalUrl"),url:o.config.internal_url??""},{label:i("links.externalUrl"),url:o.config.external_url??""}],t=new Set;return e.map(s=>({...s,url:s.url.replace(/\/+$/,"")})).filter(s=>/^https?:\/\//i.test(s.url)&&!t.has(s.url)&&t.add(s.url))}function Gl(o,r,e){return r==="app"?`homeassistant://navigate${o}`:`${e.replace(/\/+$/,"")}${o}`}var zh={L:1,M:0,Q:3,H:2},Vl={L:[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],M:[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],Q:[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],H:[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]},Kl={L:[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],M:[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],Q:[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],H:[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]};function Yl(o){let r=(16*o+128)*o+64;if(o>=2){let e=Math.floor(o/7)+2;r-=(25*e-10)*e-55,o>=7&&(r-=36)}return r}function Jl(o,r){return Math.floor(Yl(o)/8)-Vl[r][o]*Kl[r][o]}function jh(o,r){let e=Jl(o,r)*8-4-(o<=9?8:16);return Math.floor(e/8)}function Qr(o,r){let e=0;for(let t=7;t>=0;t--)e=e<<1^(e>>>7)*285,e^=(r>>>t&1)*o;return e&255}function Uh(o){let r=new Array(o).fill(0);r[o-1]=1;let e=1;for(let t=0;t<o;t++){for(let s=0;s<r.length;s++)r[s]=Qr(r[s],e),s+1<r.length&&(r[s]^=r[s+1]);e=Qr(e,2)}return r}function qh(o,r){let e=r.map(()=>0);for(let t of o){let s=t^e.shift();e.push(0),r.forEach((n,a)=>e[a]^=Qr(n,s))}return e}function Gh(o,r,e){let t=Kl[e][r],s=Vl[e][r],n=Math.floor(Yl(r)/8),a=t-n%t,d=Math.floor(n/t),c=Uh(s),h=[];for(let m=0,g=0;m<t;m++){let f=o.slice(g,g+d-s+(m<a?0:1));g+=f.length;let y=f.concat(qh(f,c));m<a&&y.splice(d-s,0,-1),h.push(y)}let p=[];for(let m=0;m<h[0].length;m++)h.forEach((g,f)=>{(m!==d-s||f>=a)&&p.push(g[m])});return p}function Vh(o){if(o===1)return[];let r=Math.floor(o/7)+2,e=o===32?26:Math.ceil((o*4+4)/(r*2-2))*2,t=[6];for(let s=o*4+10;t.length<r;s-=e)t.splice(1,0,s);return t}var Zr=class{constructor(r){this.ver=r,this.size=r*4+17,this.dark=Array.from({length:this.size},()=>new Array(this.size).fill(!1)),this.fixed=Array.from({length:this.size},()=>new Array(this.size).fill(!1))}set(r,e,t){this.dark[e][r]=t,this.fixed[e][r]=!0}drawPatterns(){let{size:r}=this;for(let s=0;s<r;s++)this.set(6,s,s%2===0),this.set(s,6,s%2===0);this.finder(3,3),this.finder(r-4,3),this.finder(3,r-4);let e=Vh(this.ver),t=e.length;for(let s=0;s<t;s++)for(let n=0;n<t;n++)if(!(s===0&&n===0||s===0&&n===t-1||s===t-1&&n===0))for(let a=-2;a<=2;a++)for(let d=-2;d<=2;d++)this.set(e[s]+d,e[n]+a,Math.max(Math.abs(d),Math.abs(a))!==1);this.drawFormat("M",0),this.drawVersion()}finder(r,e){for(let t=-4;t<=4;t++)for(let s=-4;s<=4;s++){let n=Math.max(Math.abs(s),Math.abs(t)),a=r+s,d=e+t;a>=0&&a<this.size&&d>=0&&d<this.size&&this.set(a,d,n!==2&&n!==4)}}drawFormat(r,e){let t=zh[r]<<3|e,s=t;for(let d=0;d<10;d++)s=s<<1^(s>>>9)*1335;let n=(t<<10|s)^21522,a=d=>(n>>>d&1)!==0;for(let d=0;d<=5;d++)this.set(8,d,a(d));this.set(8,7,a(6)),this.set(8,8,a(7)),this.set(7,8,a(8));for(let d=9;d<15;d++)this.set(14-d,8,a(d));for(let d=0;d<8;d++)this.set(this.size-1-d,8,a(d));for(let d=8;d<15;d++)this.set(8,this.size-15+d,a(d));this.set(8,this.size-8,!0)}drawVersion(){if(this.ver<7)return;let r=this.ver;for(let t=0;t<12;t++)r=r<<1^(r>>>11)*7973;let e=this.ver<<12|r;for(let t=0;t<18;t++){let s=(e>>>t&1)!==0,n=this.size-11+t%3,a=Math.floor(t/3);this.set(n,a,s),this.set(a,n,s)}}drawCodewords(r){let e=0;for(let t=this.size-1;t>=1;t-=2){t===6&&(t=5);for(let s=0;s<this.size;s++)for(let n=0;n<2;n++){let a=t-n,c=(t+1&2)===0?this.size-1-s:s;!this.fixed[c][a]&&e<r.length*8&&(this.dark[c][a]=(r[e>>>3]>>>7-(e&7)&1)!==0,e++)}}}applyMask(r){for(let e=0;e<this.size;e++)for(let t=0;t<this.size;t++){if(this.fixed[e][t])continue;let s;switch(r){case 0:s=(t+e)%2===0;break;case 1:s=e%2===0;break;case 2:s=t%3===0;break;case 3:s=(t+e)%3===0;break;case 4:s=(Math.floor(t/3)+Math.floor(e/2))%2===0;break;case 5:s=t*e%2+t*e%3===0;break;case 6:s=(t*e%2+t*e%3)%2===0;break;default:s=((t+e)%2+t*e%3)%2===0;break}s&&(this.dark[e][t]=!this.dark[e][t])}}penalty(){let{size:r,dark:e}=this,t=0,s=c=>{for(let h=0;h<r;h++){let p=!1,m=0,g=[0,0,0,0,0,0,0];for(let f=0;f<r;f++)c(h,f)===p?(m++,m===5?t+=3:m>5&&t++):(this.addHistory(m,g),p||(t+=this.finderCount(g)*40),p=c(h,f),m=1);t+=this.finderTerminate(p,m,g)*40}};s((c,h)=>e[c][h]),s((c,h)=>e[h][c]);for(let c=0;c<r-1;c++)for(let h=0;h<r-1;h++){let p=e[c][h];p===e[c][h+1]&&p===e[c+1][h]&&p===e[c+1][h+1]&&(t+=3)}let n=0;for(let c of e)for(let h of c)h&&n++;let a=r*r,d=Math.ceil(Math.abs(n*20-a*10)/a)-1;return t+=d*10,t}addHistory(r,e){e[0]===0&&(r+=this.size),e.pop(),e.unshift(r)}finderCount(r){let e=r[1],t=e>0&&r[2]===e&&r[3]===e*3&&r[4]===e&&r[5]===e;return(t&&r[0]>=e*4&&r[6]>=e?1:0)+(t&&r[6]>=e*4&&r[0]>=e?1:0)}finderTerminate(r,e,t){return r&&(this.addHistory(e,t),e=0),e+=this.size,this.addHistory(e,t),this.finderCount(t)}};function Ql(o,r={}){let e=r.ecc??"M",t=Array.from(new TextEncoder().encode(o)),s=Math.max(1,r.minVersion??1);for(;s<=40&&t.length>jh(s,e);)s++;if(s>40)throw new Error("Text too long for a QR code");let n=[],a=(m,g)=>{for(let f=g-1;f>=0;f--)n.push(m>>>f&1)};a(4,4),a(t.length,s<=9?8:16),t.forEach(m=>a(m,8));let d=Jl(s,e)*8;a(0,Math.min(4,d-n.length)),a(0,(8-n.length%8)%8);for(let m=236;n.length<d;m^=253)a(m,8);let c=[];for(let m=0;m<n.length;m+=8)c.push(n.slice(m,m+8).reduce((g,f)=>g<<1|f,0));let h=new Zr(s);h.drawPatterns(),h.drawCodewords(Gh(c,s,e));let p=r.mask??-1;if(p<0){let m=1/0;for(let g=0;g<8;g++){h.applyMask(g),h.drawFormat(e,g);let f=h.penalty();f<m&&(m=f,p=g),h.applyMask(g)}}return h.applyMask(p),h.drawFormat(e,p),{version:s,ecc:e,mask:p,size:h.size,modules:h.dark}}function Zl(o,r={}){let e=r.border??4,t=o.size+e*2,s="";o.modules.forEach((a,d)=>a.forEach((c,h)=>{c&&(s+=`M${h+e},${d+e}h1v1h-1z`)}));let n=r.title?`<title>${Kh(r.title)}</title>`:"";return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${t} ${t}" shape-rendering="crispEdges">${n}<rect width="${t}" height="${t}" fill="#fff"/><path d="${s}" fill="#000"/></svg>`}function Kh(o){return o.replace(/[&<>"']/g,r=>`&#${r.charCodeAt(0)};`)}var Yh=["small","medium","large"],Xl={small:[40,25],medium:[60,35],large:[90,50]},Jh={small:"labels.sizeSmall",medium:"labels.sizeMedium",large:"labels.sizeLarge"},Qh=["app","web"],Zh={app:"labels.styleApp",web:"labels.styleWeb"},ec="vitola-labels";function Xh(){try{return{style:"app",base:"",size:"medium",...JSON.parse(localStorage.getItem(ec)??"{}")}}catch{return{style:"app",base:"",size:"medium"}}}function tn(o){return o.replace(/[&<>"']/g,r=>`&#${r.charCodeAt(0)};`)}function Xr(o){return`<div class="label"><div class="qr">${Zl(o.code,{title:o.name})}</div><div class="text"><div class="name">${tn(o.name)}</div>`+(o.detail?`<div class="detail">${tn(o.detail)}</div>`:"")+'<div class="mark">Vitola</div></div></div>'}function en(o,r=".sheet"){let[e,t]=Xl[o],s=o==="small"?2:2.5,n=t-s*2,a=o==="small"?2.6:o==="medium"?3.4:4.6;return`
    ${r} { display: grid; grid-template-columns: repeat(auto-fill, ${e}mm); gap: 0; background: #fff; color: #000; }
    ${r} .label { box-sizing: border-box; width: ${e}mm; height: ${t}mm; padding: ${s}mm; display: flex; gap: ${s}mm;
      align-items: stretch; border: 0.25mm dashed #000; margin: -0.125mm; background: #fff; color: #000;
      break-inside: avoid; page-break-inside: avoid; overflow: hidden; font-family: Helvetica, Arial, sans-serif; }
    ${r} .qr { flex: none; width: ${n}mm; height: ${n}mm; }
    ${r} .qr svg { display: block; width: 100%; height: 100%; }
    ${r} .text { flex: 1; min-width: 0; display: flex; flex-direction: column; }
    ${r} .name { font-size: ${a}mm; line-height: 1.15; font-weight: 700; overflow: hidden; overflow-wrap: anywhere;
      display: -webkit-box; -webkit-line-clamp: 4; -webkit-box-orient: vertical; }
    ${r} .detail { font-size: ${a*.75}mm; margin-top: 0.8mm; overflow-wrap: anywhere; }
    ${r} .mark { margin-top: auto; font-size: ${Math.max(2,a*.6)}mm; letter-spacing: 0.08em; text-transform: uppercase; }
  `}var sn=class extends k{constructor(){super(...arguments);this._prefs=Xh();this._picked=new Set;this._big=null;this._tags=null;this._error="";this._copied=!1}static{this.properties={hass:{attribute:!1},index:{attribute:!1},humidorId:{attribute:!1},_prefs:{state:!0},_picked:{state:!0},_big:{state:!0},_tags:{state:!0},_error:{state:!0},_copied:{state:!0}}}get tagLoaded(){return!!this.hass.config.components?.includes("tag")}connectedCallback(){super.connectedCallback(),this.humidorId&&this.targetsOf(this.humidorId).forEach(e=>e.target!=="box"&&this._picked.add(Pe(e))),this.tagLoaded&&this.loadTags()}async loadTags(){try{this._tags=await this.hass.callWS({type:"tag/list"})}catch(e){this._error=i("labels.tagsError",{error:w(e)}),this._tags=[]}}targetsOf(e){let t=this.index.humidors.get(e);if(!t)return[];let s=this.index.data.purchases.filter(n=>{let a=this.index.data.holdings.filter(d=>d.purchase_id===n.id&&d.quantity>0);return a.length&&a[0].humidor_id===t.id}).sort((n,a)=>b(this.index.cigars.get(n.cigar_id)).localeCompare(b(this.index.cigars.get(a.cigar_id))));return[{target:"humidor",humidor_id:t.id},...t.shelves.map(n=>({target:"shelf",humidor_id:t.id,shelf:n})),...s.map(n=>({target:"box",purchase_id:n.id}))]}get humidors(){return this.index.data.humidors.filter(e=>!e.archived||e.id===this.humidorId)}base(){let e=Jr(this.hass);return e.find(t=>t.url===this._prefs.base)?.url??e[0]?.url??window.location.origin}makeLabel(e){let t=Qt(this.index,e);if(t==null)return null;let s=Gl(ql(e),this._prefs.style,this.base());return{key:Pe(e),target:e,name:t,detail:_i(this.index,e),link:s,code:Ql(s)}}get labels(){return this.humidors.flatMap(e=>this.targetsOf(e.id)).filter(e=>this._picked.has(Pe(e))).map(e=>this.makeLabel(e)).filter(e=>e!=null)}setPrefs(e){this._prefs={...this._prefs,...e},localStorage.setItem(ec,JSON.stringify(this._prefs))}toggle(e,t){let s=new Set(this._picked);e.forEach(n=>t?s.add(n):s.delete(n)),this._picked=s}print(e){let t=document.createElement("iframe");t.setAttribute("aria-hidden","true"),t.style.cssText="position:fixed;right:0;bottom:0;width:0;height:0;border:0;",t.srcdoc=`<!DOCTYPE html><html><head><meta charset="utf-8"><title>${tn(i("labels.printTitle"))}</title><style>@page { margin: 10mm; } html, body { margin: 0; background: #fff; color: #000; }* { -webkit-print-color-adjust: exact; print-color-adjust: exact; }`+en(this._prefs.size)+`</style></head><body><div class="sheet">${e.map(Xr).join("")}</div></body></html>`,t.onload=()=>{t.contentWindow?.focus(),t.contentWindow?.print(),window.setTimeout(()=>t.remove(),6e4)},document.body.appendChild(t)}async saveImage(e){let[t,s]=Xl.large,n=12,a=document.createElement("canvas");a.width=t*n,a.height=s*n;let d=a.getContext("2d");d.fillStyle="#fff",d.fillRect(0,0,a.width,a.height);let c=3*n,h=Math.floor((a.height-c*2)/(e.code.size+8)),p=h*(e.code.size+8),m=Math.round((a.height-p)/2);d.fillStyle="#000",e.code.modules.forEach((N,F)=>N.forEach((T,I)=>T&&d.fillRect(c+(I+4)*h,m+(F+4)*h,h,h)));let g=c*2+p,f=a.width-g-c,y=c+5*n;d.font=`bold ${5*n}px Helvetica, Arial, sans-serif`;for(let N of eu(d,e.name,f).slice(0,4))d.fillText(N,g,y),y+=6*n;e.detail&&(d.font=`${3.6*n}px Helvetica, Arial, sans-serif`,d.fillText(e.detail,g,y,f)),d.font=`${3*n}px Helvetica, Arial, sans-serif`,d.fillText("VITOLA",g,a.height-c);let R=await new Promise(N=>a.toBlob(N,"image/png"));if(!R)return;let M=document.createElement("a");M.href=URL.createObjectURL(R),M.download=`vitola-${e.name.replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-|-$/g,"").toLowerCase()||"label"}.png`,document.body.appendChild(M),M.click(),M.remove(),window.setTimeout(()=>URL.revokeObjectURL(M.href),1e4)}async copy(e){try{await navigator.clipboard.writeText(e),this._copied=!0,window.setTimeout(()=>this._copied=!1,2e3)}catch{this._error=i("labels.copyFailed")}}render(){let e=this.labels;return l`
      ${this._error?l`<div class="error-box">${this._error}</div>`:u}
      <div class="card">
        <h2>${i("labels.qrTitle")}</h2>
        <p class="muted">${i("labels.qrText")}</p>
        <h3>${i("labels.codeOpens")}</h3>
        ${B(Qh,this._prefs.style,t=>t&&this.setPrefs({style:t}),{clearable:!1,label:t=>i(Zh[t])})}
        ${this._prefs.style==="app"?l`<p class="muted">${i("labels.appText")}</p>`:l`<div class="fields">
                <label class="field wide">
                  ${i("labels.address")}
                  <select @change=${t=>this.setPrefs({base:t.target.value})}>
                    ${Jr(this.hass).map(t=>l`<option value=${t.url} ?selected=${t.url===this.base()}>${t.label}: ${t.url}</option>`)}
                  </select>
                </label>
              </div>
              <p class="muted">${i("labels.webText")}</p>`}
        <h3>${i("labels.size")}</h3>
        ${B(Yh,this._prefs.size,t=>t&&this.setPrefs({size:t}),{clearable:!1,label:t=>i(Jh[t])})}
      </div>

      <div class="card">
        <div class="row">
          <h2 class="grow">${i("labels.whatToLabel")}</h2>
          <button class="link" @click=${()=>this._picked=new Set}>${i("labels.none")}</button>
        </div>
        ${this.humidors.length?this.humidors.map(t=>this.renderPicker(t.id)):l`<p class="muted">${i("labels.addHumidorFirst")}</p>`}
      </div>

      <div class="card">
        <div class="row">
          <h2 class="grow">${i("labels.count",{count:e.length})}</h2>
          <button class="primary" ?disabled=${!e.length} @click=${()=>this.print(e)}>${i("labels.print")}</button>
        </div>
        <p class="muted">${i("labels.previewText")}</p>
        <div class="preview">
          ${Tt(`<style>${en(this._prefs.size)}</style>`)}
          <div class="sheet">
            ${e.map(t=>l`<div class="pick" role="button" tabindex="0" @click=${()=>this._big=t} @keydown=${s=>s.key==="Enter"&&(this._big=t)}>
                ${Tt(Xr(t))}
              </div>`)}
          </div>
        </div>
      </div>

      ${this.index.readOnly?u:this.renderTags()} ${this._big?this.renderBig(this._big):u}
    `}renderPicker(e){let t=this.targetsOf(e),s=t.map(Pe),n=s.every(d=>this._picked.has(d)),a=this.index.humidors.get(e);return l`<div class="group">
      <div class="row">
        <h3 class="grow">${a.name}</h3>
        <button class="link" @click=${()=>this.toggle(s,!n)}>${n?i("labels.none"):i("labels.all")}</button>
      </div>
      ${t.map(d=>{let c=Pe(d),h=d.target==="humidor"?i("labels.theHumidor"):d.target==="shelf"?i("labels.shelf",{shelf:d.shelf}):i("labels.box",{name:`${Qt(this.index,d)}${_i(this.index,d)?` \xB7 ${_i(this.index,d)}`:""}`});return l`<label class="check">
          <input type="checkbox" .checked=${this._picked.has(c)} @change=${p=>this.toggle([c],p.target.checked)} />
          ${h}
        </label>`})}
    </div>`}renderBig(e){return l`<div class="overlay" @click=${t=>t.target===t.currentTarget&&(this._big=null)}>
      <div class="big card">
        <div class="big-label">
          ${Tt(`<style>${en("large",".big-label")}</style>`)}
          ${Tt(Xr(e))}
        </div>
        <p class="muted">${i("labels.thisCodeOpens")}</p>
        <code class="link-text">${e.link}</code>
        <div class="row wrap">
          <button class="primary" @click=${()=>this.saveImage(e)}>${i("labels.saveImage")}</button>
          <button @click=${()=>this.copy(e.link)}>${this._copied?i("labels.copied"):i("labels.copyLink")}</button>
          <span class="grow"></span>
          <button @click=${()=>this._big=null}>${i("common.close")}</button>
        </div>
        <p class="muted">${i("labels.nfcWrite")}</p>
      </div>
    </div>`}get tagTargets(){let e=Object.values(this.index.settings.tag_links??{}),t=[];for(let s of this.humidors)for(let n of this.targetsOf(s.id)){let a=Qt(this.index,n)??"",d=_i(this.index,n);t.push({key:Pe(n),target:n,text:n.target==="box"?i("labels.box",{name:`${a}${d?` \xB7 ${d}`:""}`}):a})}for(let s of e){let n={...s};delete n.open_on_phone,n.target==="box"&&!t.some(a=>a.key===Pe(n))&&t.push({key:Pe(n),target:n,text:i("labels.box",{name:Qt(this.index,n)??i("labels.deletedWord")})})}return[...this.index.data.cigars].sort((s,n)=>b(s).localeCompare(b(n))).forEach(s=>{let n={target:"cigar",cigar_id:s.id};t.push({key:Pe(n),target:n,text:i("labels.cigar",{name:b(s)})})}),t}async link(e,t,s){this._error="";try{let n=t?this.tagTargets.find(a=>a.key===t)?.target??null:null;await E.tagLink(this.hass,e,n,s)}catch(n){this._error=w(n)}}renderTags(){if(!this.tagLoaded)return l`<div class="card">
        <h2>${i("labels.nfcTitle")}</h2>
        <p class="muted">${i("labels.noTagIntegration")}</p>
      </div>`;let e=this.index.settings.tag_links??{},t=this._tags??[],s=this.tagTargets;return l`<div class="card">
      <h2>${i("labels.nfcTitle")}</h2>
      <p class="muted">${i("labels.nfcText")}</p>
      ${this._tags==null?l`<p class="muted">${i("labels.loadingTags")}</p>`:u}
      ${this._tags!=null&&!t.length?l`<p class="muted">${i("labels.noTags")}</p>`:u}
      ${t.map(n=>{let a=e[n.id],d=a?Pe(a):"",c=a&&Qt(this.index,a)==null;return l`<div class="tag">
          <div class="field">
            ${n.name||n.id}
            <select @change=${h=>this.link(n.id,h.target.value,a?.open_on_phone??!0)}>
              <option value="" ?selected=${!a}>${i("labels.notLinked")}</option>
              ${c&&!s.some(h=>h.key===d)?l`<option value=${d} selected>${i("labels.deleted")}</option>`:u}
              ${s.map(h=>l`<option value=${h.key} ?selected=${h.key===d}>${h.text}</option>`)}
            </select>
          </div>
          ${a?l`<label class="check">
                <input
                  type="checkbox"
                  .checked=${a.open_on_phone??!0}
                  @change=${h=>this.link(n.id,d,h.target.checked)}
                />
                ${i("labels.notify")}
              </label>`:u}
        </div>`})}
    </div>`}static{this.styles=[C,$`
      .group {
        margin-bottom: 8px;
      }
      .group h3 {
        margin: 12px 0 4px;
      }
      label.check {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 6px 0;
        font-size: 15px;
      }
      label.check input {
        width: 20px;
        height: 20px;
        flex: none;
      }
      .preview {
        overflow-x: auto;
        background: #fff;
        border-radius: 8px;
        padding: 8px;
      }
      .pick {
        cursor: pointer;
      }
      .tag {
        padding: 8px 0;
        border-bottom: 1px solid var(--divider-color);
      }
      .tag:last-child {
        border-bottom: none;
      }
      .overlay {
        position: fixed;
        inset: 0;
        z-index: 10;
        background: rgba(0, 0, 0, 0.6);
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 12px;
      }
      .big {
        max-width: 560px;
        width: 100%;
        max-height: 100%;
        overflow: auto;
      }
      .big-label {
        background: #fff;
        padding: 8px;
        border-radius: 8px;
        display: flex;
        justify-content: center;
        overflow: hidden;
        zoom: 1.5;
      }
      @media (max-width: 500px) {
        .big-label {
          zoom: 0.85;
        }
      }
      .link-text {
        display: block;
        font-size: 13px;
        overflow-wrap: anywhere;
        margin: 4px 0 12px;
        user-select: all;
      }
    `]}};x("vitola-labels-view",sn);function eu(o,r,e){let t=[],s="";for(let n of r.split(/\s+/)){let a=s?`${s} ${n}`:n;o.measureText(a).width>e&&s?(t.push(s),s=n):s=a}return s&&t.push(s),t}function mt(o,r,e,t,s){let n=Object.values(o.states).filter(a=>t(a.entity_id,a.attributes)).map(a=>({id:a.entity_id,name:a.attributes.friendly_name||a.entity_id})).sort((a,d)=>a.name.localeCompare(d.name));return e&&!n.some(a=>a.id===e)&&n.unshift({id:e,name:e}),l`<label class="field wide">
    ${r}
    <select @change=${a=>s(a.target.value||null)}>
      <option value="" ?selected=${!e}>${i("common.none")}</option>
      ${n.map(a=>l`<option value=${a.id} ?selected=${a.id===e}>${a.name}</option>`)}
    </select>
  </label>`}var Zt=(...o)=>(r,e)=>r.startsWith("sensor.")&&o.includes(e.device_class);var tu=["indoor","outdoor","covered_outdoor"],tc=()=>({name:"",setting:"indoor",is_home:!0,latitude:null,longitude:null,temperature_entity:null,humidity_entity:null,pm25_entity:null,voc_entity:null,co2_entity:null,notes:""}),rn=class extends k{constructor(){super(...arguments);this._error="";this._busy=!1;this._locating=!1;this._noLocation=!1;this.useMyLocation=async()=>{this._locating=!0,this._noLocation=!1;try{let e=await E.myLocation(this.hass);e.latitude==null||e.longitude==null?this._noLocation=!0:this._v={...this._v,latitude:e.latitude,longitude:e.longitude}}catch(e){this._error=w(e)}finally{this._locating=!1}};this.save=async()=>{if(!this._v.name.trim())return void(this._error=i("place.needName"));this._busy=!0,this._error="";try{this.placeId?await E.update(this.hass,"place",this.placeId,this._v):await E.create(this.hass,"place",this._v),V(this)}catch(e){this._error=w(e)}finally{this._busy=!1}};this.deletePlace=async()=>{if(!(!this.placeId||!confirm(i("place.deleteConfirm",{name:this._v.name})))){this._busy=!0;try{await E.remove(this.hass,"place",this.placeId),V(this)}catch(e){this._error=w(e)}finally{this._busy=!1}}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},placeId:{attribute:!1},_v:{state:!0},_error:{state:!0},_busy:{state:!0},_locating:{state:!0},_noLocation:{state:!0}}}connectedCallback(){if(super.connectedCallback(),this._v)return;let e=this.placeId?this.index.places.get(this.placeId):void 0;if(e){let{id:t,created_at:s,updated_at:n,...a}=e;this._v={...tc(),...a}}else this._v=tc()}set(e,t){this._v={...this._v,[e]:t}}coordinate(e,t){return l`<label class="field">
      ${t}
      <input
        type="number"
        inputmode="decimal"
        step="any"
        .value=${this._v[e]==null?"":String(this._v[e])}
        @input=${s=>{let n=s.target.value;this.set(e,n===""?null:Number(n))}}
      />
    </label>`}render(){let e=this._v,t=this.placeId?this.index.data.reviews.filter(s=>s.place_id===this.placeId).length:0;return l`
      <div class="card">
        <label class="field">
          ${i("place.name")}
          <input .value=${e.name} placeholder=${i("place.namePlaceholder")} @input=${s=>this.set("name",s.target.value)} />
        </label>
        ${B(tu,e.setting,s=>s&&this.set("setting",s),{clearable:!1,label:s=>P("setting",s)})}
        <label class="check">
          <input type="checkbox" .checked=${e.is_home} @change=${s=>this.set("is_home",s.target.checked)} />
          ${i("place.atHome")}
        </label>
      </div>

      ${e.is_home?l`<div class="card">
            <h3>${i("place.sensors")}</h3>
            <p class="muted">
              ${i("place.sensorsText")} ${e.setting==="indoor"?i("place.sensorsIndoor"):i("place.sensorsOutdoor")}
            </p>
            <div class="fields">
              ${mt(this.hass,i("common.conditionTemperature"),e.temperature_entity,Zt("temperature"),s=>this.set("temperature_entity",s))}
              ${mt(this.hass,i("common.conditionHumidity"),e.humidity_entity,Zt("humidity"),s=>this.set("humidity_entity",s))}
              ${mt(this.hass,i("common.conditionPm25"),e.pm25_entity,Zt("pm25"),s=>this.set("pm25_entity",s))}
              ${mt(this.hass,i("common.conditionVoc"),e.voc_entity,Zt("volatile_organic_compounds","volatile_organic_compounds_parts"),s=>this.set("voc_entity",s))}
              ${mt(this.hass,i("common.conditionCo2"),e.co2_entity,Zt("carbon_dioxide"),s=>this.set("co2_entity",s))}
            </div>
          </div>`:l`<div class="card">
            <h3>${i("place.location")}</h3>
            <p class="muted">${i("place.locationText")}</p>
            <div class="fields">${this.coordinate("latitude",i("place.latitude"))} ${this.coordinate("longitude",i("place.longitude"))}</div>
            ${this.index.settings.use_location?l`<div class="row locate">
                  <button ?disabled=${this._locating} @click=${this.useMyLocation}>${i("where.useMyLocation")}</button>
                  ${this._noLocation?l`<span class="muted">${i("where.noLocation")}</span>`:u}
                </div>`:u}
          </div>`}

      <div class="card">
        <label class="field">
          ${i("place.notes")}
          <textarea .value=${e.notes} @input=${s=>this.set("notes",s.target.value)}></textarea>
        </label>
      </div>

      ${this._error?l`<div class="error-box">${this._error}</div>`:u}
      <div class="actions">
        ${this.placeId?l`<button class="danger" ?disabled=${this._busy||t>0} title=${t?i("place.usedBy",{count:t}):""} @click=${this.deletePlace}>${i("common.delete")}</button>`:u}
        <span class="grow"></span>
        <button @click=${()=>V(this)}>${i("common.cancel")}</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>${this.placeId?i("common.save"):i("place.add")}</button>
      </div>
    `}static{this.styles=[C,$`
      h3 {
        margin-top: 0;
      }
      .check {
        display: flex;
        align-items: center;
        gap: 8px;
        margin-top: 14px;
      }
      .check input {
        width: 20px;
        height: 20px;
      }
      .locate {
        display: flex;
        align-items: center;
        gap: 12px;
        margin-top: 12px;
      }
      .actions .grow {
        flex: 1;
      }
    `]}};x("vitola-place-form",rn);var ys=["size","silhouette","wrapper","strength","count","location","date_in","rested","price","score"],on=["size","silhouette","wrapper","strength","score"],iu={size:"print.colSize",silhouette:"scale.silhouette",wrapper:"print.colWrapper",strength:"print.colStrength",count:"print.colCount",location:"print.colLocation",date_in:"print.colDateIn",rested:"print.colRested",price:"print.colPrice",score:"print.colScore"},an=o=>i(iu[o]),bi={humidors:null,grouping:"location",columns:["size","strength","count","rested"],prices:!1,photos:!1,title:"",dateLine:!0},su={location:"print.titleLocation",brand:"print.titleBrand",menu:"print.titleMenu"},ln=o=>i(su[o]);function ru(o){return(o.grouping==="menu"?on:ys).filter(e=>!o.columns.includes(e)&&e!=="price"?!1:e==="price"?o.prices&&o.grouping!=="menu":e==="location"?o.grouping==="brand":!0)}var nn=new Intl.Collator(void 0,{sensitivity:"base",numeric:!0}),ic=(o,r)=>nn.compare(o.name,r.name),bs=o=>i("common.sticks",{count:o}),rc=o=>i("print.cigarKinds",{count:o});function nu(o,r=Date.now()){let e=Math.max(0,Math.floor((r-new Date(o+"T00:00:00").getTime())/864e5));return e>=365*2?i("print.restedYears",{count:Math.floor(e/365)}):e>=60?i("print.restedMonths",{count:Math.floor(e/30.44)}):e>=14?i("print.restedWeeks",{count:Math.floor(e/7)}):i("print.restedDays",{count:e})}function sc(o,r){return!o||o.price_total==null||!o.quantity?null:{currency:o.currency||r,amount:o.price_total/o.quantity}}function nc(o,r,e,t=Date.now()){let s=ru(e),n=r.data.currency||o.config.currency||"USD",a=r.data.humidors.filter(T=>!T.archived&&(e.humidors==null||e.humidors.includes(T.id))).sort(ic),d=new Set(a.map(T=>T.id)),c=r.data.holdings.filter(T=>d.has(T.humidor_id)&&T.quantity>0),h=a.length>1,p=new Map,m=T=>(p.has(T)||p.set(T,J(r.settings,r.averageScore(r.reviewsOf(T)))),p.get(T)),g=T=>{let I=r.humidors.get(T.humidor_id);return[h?I?.name:"",_e(T.shelf,T.compartment)].filter(Boolean).join(" \xB7 ")||I?.name||""},f=(T,I,O)=>{let A=I.reduce((W,K)=>W+K.quantity,0),H=I.map(W=>r.purchases.get(W.purchase_id)).filter(W=>!!W).map(li).sort()[0]??"",L=new Map;for(let W of I){let K=sc(r.purchases.get(W.purchase_id),n);if(!K)continue;let ne=L.get(K.currency)??{amount:0,sticks:0};ne.amount+=K.amount*W.quantity,ne.sticks+=W.quantity,L.set(K.currency,ne)}let D=new Map;for(let W of I)D.set(g(W),(D.get(g(W))??0)+W.quantity);let U=[T.line,T.vitola_name].filter(Boolean).join(" ");return{cigarId:T.id,name:O?b(T):U||T.brand,size:[me(o,T),P("shape",T.shape),T.box_pressed?i("common.boxPressed"):""].filter(Boolean).join(", "),wrapper:T.wrapper,strength:P("strength",T.strength),count:A,location:[...D.entries()].map(([W,K])=>D.size>1?`${W} (${K})`:W).join("; "),dateIn:H?z(o,H):"",rested:H?nu(H,t):"",price:[...L.entries()].sort(([W],[K])=>W.localeCompare(K)).map(([W,K])=>re(o,K.amount/K.sticks,W)).join(" / "),score:m(T.id),photoId:T.band_photo_id??T.photo_ids?.[0]??null,silhouette:T}},y=(T,I)=>{let O=new Map;for(let A of T){let S=r.cigarOf(A);S&&O.set(S.id,[...O.get(S.id)??[],A])}return[...O.entries()].map(([A,S])=>f(r.cigars.get(A),S,I)).sort(ic)},R=[],M=T=>T.reduce((I,O)=>I+O.quantity,0);if(e.grouping==="location")for(let T of a){let I=c.filter(H=>H.humidor_id===T.id);if(!I.length)continue;R.push({level:1,title:T.name,note:bs(M(I)),rows:[]});let O=[];for(let H of T.shelves){O.push({shelf:H,compartment:""});for(let L of T.compartments?.[H]??[])O.push({shelf:H,compartment:L})}let A=new Set(O.map(H=>`${H.shelf}${H.compartment}`)),S=H=>{let L=`${H.shelf??""}${H.shelf?H.compartment??"":""}`;return A.has(L)?L:`${H.shelf&&A.has(`${H.shelf}`)?H.shelf:""}`};for(let H of[...O,{shelf:"",compartment:""}]){let L=`${H.shelf}${H.compartment}`,D=I.filter(W=>S(W)===L);if(!D.length)continue;let U=H.shelf?_e(H.shelf,H.compartment):T.shelves.length?i("print.noShelf"):"";U?R.push({level:2,title:U,note:bs(M(D)),rows:y(D,!0)}):R[R.length-1].rows.push(...y(D,!0))}}else{let T=new Map;for(let I of c){let O=r.cigarOf(I)?.brand.trim()||i("print.otherBrand"),A=[...T.keys()].find(S=>nn.compare(S,O)===0)??O;T.set(A,[...T.get(A)??[],I])}for(let[I,O]of[...T.entries()].sort(([A],[S])=>nn.compare(A,S))){let A=y(O,!1);R.push({level:1,title:I,note:e.grouping==="menu"?"":`${rc(A.length)}, ${bs(M(O))}`,rows:A})}}let N=new Map,F=0;for(let T of c){let I=sc(r.purchases.get(T.purchase_id),n);I?N.set(I.currency,(N.get(I.currency)??0)+I.amount*T.quantity):F+=T.quantity}return{title:e.title.trim()||ln(e.grouping),dateLine:e.dateLine?z(o,ou(t)):"",grouping:e.grouping,columns:s,groups:R,totals:{sticks:M(c),cigars:new Set(c.map(T=>r.cigarOf(T)?.id).filter(Boolean)).size,value:[...N.entries()].sort(([T],[I])=>T.localeCompare(I)).map(([T,I])=>({currency:T,amount:I})),unpriced:F}}}function ou(o){let r=new Date(o),e=t=>String(t).padStart(2,"0");return`${r.getFullYear()}-${e(r.getMonth()+1)}-${e(r.getDate())}`}var au={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},ee=o=>o.replace(/[&<>"']/g,r=>au[r]);function cn(o,r,e,t=Re()){let s=r.grouping==="menu",n=r.columns,a=!!e,d=n.includes("silhouette"),c=1+(a?1:0)+(s?1+(d?1:0):n.length),h=d?zt(r.groups.flatMap(I=>I.rows.map(O=>O.silhouette))):0,p=I=>`<td class="c-silhouette">${Yi(I.silhouette,{frame:h,palette:"print"})}</td>`,m=I=>{let O=I.photoId?e?.get(I.photoId):void 0;return`<td class="pic">${O?`<img src="${ee(O)}" alt="">`:""}</td>`},g=(I,O)=>{if(O==="silhouette")return p(I);let A=O==="count"?String(I.count):I[{date_in:"dateIn"}[O]??O];return`<td class="c-${O}">${ee(String(A??""))}</td>`},f=I=>{if(s){let O=n.filter(S=>S!=="score"&&S!=="silhouette").map(S=>I[S]).filter(Boolean),A=n.includes("score")&&I.score?I.score:"";return`<tr class="row">${a?m(I):""}<td class="name"><span class="item">${ee(I.name)}</span>${O.length?`<span class="sub">${ee(O.join(" \xB7 "))}</span>`:""}</td>${d?p(I):""}<td class="c-score">${ee(A)}</td></tr>`}return`<tr class="row">${a?m(I):""}<td class="name">${ee(I.name)}</td>${n.map(O=>g(I,O)).join("")}</tr>`},y=I=>`<tr class="h${I.level}"><td colspan="${c}"><span>${ee(I.title)}</span>${I.note?`<span class="note">${ee(I.note)}</span>`:""}</td></tr>`,R=[],M=[];for(let I of r.groups)M.push(y(I)),I.rows.length&&(R.push(`<tbody class="keep">${M.join("")}${f(I.rows[0])}</tbody>`),M=[],I.rows.length>1&&R.push(`<tbody>${I.rows.slice(1).map(f).join("")}</tbody>`));let N=r.totals,F=s?"":`<section class="totals"><span>${ee(bs(N.sticks))}</span><span>${ee(rc(N.cigars))}</span>${n.includes("price")?N.value.map(I=>`<span>${ee(re(o,I.amount,I.currency))}</span>`).join("")+(N.value.length?"":`<span>${ee(i("print.noPrices"))}</span>`)+(N.unpriced&&N.value.length?`<span class="note">${ee(i("print.unpriced",{count:N.unpriced}))}</span>`:""):""}</section>`,T=s?"":`<tr class="cols">${a?"<th></th>":""}<th>${ee(i("print.colCigar"))}</th>${n.map(I=>`<th class="c-${I}">${ee(an(I))}</th>`).join("")}</tr>`;return`<!DOCTYPE html>
<html lang="${ee(t)}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${ee(r.title)}</title>
<style>${lu}</style></head>
<body class="${s?"menu":"list"}${a?" photos":""}">
<table>
<thead><tr class="title"><th colspan="${c}"><span class="t">${ee(r.title)}</span>${r.dateLine?`<span class="d">${ee(r.dateLine)}</span>`:""}</th></tr>${T}</thead>
${R.join(`
`)||`<tbody><tr><td class="empty" colspan="${c}">${ee(i("print.empty"))}</td></tr></tbody>`}
</table>
${F}
</body></html>`}var lu=`
@page { margin: 14mm 12mm 16mm; @bottom-right { content: counter(page) " / " counter(pages); font: 8pt system-ui, sans-serif; color: #444; } }
* { box-sizing: border-box; }
html { background: #fff; color: #000; -webkit-text-size-adjust: 100%; }
body { margin: 0; font: 10pt/1.3 system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif; }
table { width: 100%; border-collapse: collapse; }
thead { display: table-header-group; }
tbody.keep, tr { break-inside: avoid; page-break-inside: avoid; }
th, td { text-align: left; vertical-align: top; padding: 3pt 5pt 3pt 0; }
tr.title th { padding: 0 0 6pt; border-bottom: 1.5pt solid #000; }
tr.title .t { font-size: 15pt; font-weight: 700; }
tr.title .d { float: right; font-size: 9pt; font-weight: 400; padding-top: 5pt; }
tr.cols th { font-size: 8pt; font-weight: 600; text-transform: uppercase; letter-spacing: .03em; color: #333; border-bottom: .75pt solid #000; padding-top: 5pt; }
tr.row td { border-bottom: .5pt solid #bbb; }
tr.h1 td { font-size: 12pt; font-weight: 700; padding-top: 12pt; border-bottom: 1pt solid #000; }
tr.h2 td { font-size: 10pt; font-weight: 600; padding-top: 8pt; border-bottom: .75pt solid #555; }
tr.h1 .note, tr.h2 .note { float: right; font-weight: 400; font-size: 9pt; }
td.name { font-weight: 500; min-width: 9em; }
.c-count, .c-price, .c-score, .c-rested { text-align: right; white-space: nowrap; }
.c-date_in { white-space: nowrap; }
td.pic { width: 24pt; padding-right: 6pt; }
td.pic img { width: 24pt; height: 24pt; object-fit: cover; display: block; border-radius: 2pt; }
.totals { display: flex; flex-wrap: wrap; gap: 4pt 16pt; margin-top: 10pt; padding-top: 6pt; border-top: 1.5pt solid #000; font-weight: 600; break-inside: avoid; }
.totals .note { font-weight: 400; }
td.c-silhouette { width: 38mm; vertical-align: middle; }
td.c-silhouette svg { display: block; width: 38mm; height: auto; }
td.empty { padding: 16pt 0; color: #444; }
body.menu { font-family: Georgia, "Times New Roman", serif; }
body.menu tr.title th { text-align: center; border-bottom: none; padding-bottom: 10pt; }
body.menu tr.title .t { font-size: 20pt; font-weight: 400; letter-spacing: .08em; text-transform: uppercase; display: block; }
body.menu tr.title .d { float: none; display: block; padding-top: 2pt; }
body.menu tr.h1 td { text-align: center; font-size: 11pt; font-weight: 400; letter-spacing: .12em; text-transform: uppercase; border-bottom: .5pt solid #000; padding-top: 14pt; }
body.menu td { padding-top: 5pt; padding-bottom: 5pt; }
body.menu tr.row td { border-bottom: none; }
body.menu .item { display: block; font-size: 11pt; }
body.menu .sub { display: block; font-size: 9pt; font-weight: 400; color: #333; font-style: italic; }
body.menu .c-score { font-size: 11pt; vertical-align: middle; }
@media screen {
  html { background: #fff; }
  body { padding: 16px; max-width: 900px; margin: 0 auto; }
}
`;var oc=["location","brand","menu"],cu={location:"print.groupingLocation",brand:"print.groupingBrand",menu:"print.groupingMenu"},du={location:"print.helpLocation",brand:"print.helpBrand",menu:"print.helpMenu"},ac=720;function hu(){let o=window;return o.externalApp?"android":o.webkit?.messageHandlers?.getExternalAuth?"ios":null}var dn=class extends k{constructor(){super(...arguments);this._o={...bi};this._doc="";this._busy=!1;this._error="";this._scale=1;this._height=400;this._built="";this._token=0;this.fit=()=>{let e=this.renderRoot.querySelector(".paper"),t=this.frame?.contentDocument;!e||!t?.documentElement||(this._scale=Math.min(1,e.clientWidth/ac),this._height=t.documentElement.scrollHeight)}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_o:{state:!0},_doc:{state:!0},_busy:{state:!0},_error:{state:!0},_scale:{state:!0},_height:{state:!0}}}get prefsKey(){return`vitola.print.${this.hass?.user?.id??"anyone"}`}connectedCallback(){super.connectedCallback();try{let e=JSON.parse(localStorage.getItem(this.prefsKey)??"null");e&&typeof e=="object"&&(this._o={...bi,...e,grouping:oc.includes(e.grouping)?e.grouping:bi.grouping,columns:Array.isArray(e.columns)?e.columns.filter(t=>ys.includes(t)):bi.columns,prices:e.prices===!0})}catch{}this._resize=new ResizeObserver(()=>this.fit())}disconnectedCallback(){super.disconnectedCallback(),this._resize?.disconnect()}firstUpdated(){let e=this.renderRoot.querySelector(".paper");e&&this._resize?.observe(e)}set(e){this._o={...this._o,...e},localStorage.setItem(this.prefsKey,JSON.stringify(this._o))}list(){return nc(this.hass,this.index,this._o)}updated(){let e=JSON.stringify([this._o,this.index.data.holdings.length,this.index.data.purchases.map(t=>t.updated_at).join()]);e!==this._built&&(this._built=e,this.rebuild())}async signedThumbs(e){let t=[...new Set(e.groups.flatMap(n=>n.rows.map(a=>a.photoId)).filter(n=>!!n))],s=new Map;return await Promise.all(t.map(async n=>{try{let a=new URL(await Gt(this.hass,n,"thumb"),location.origin).href,d=new Image;d.src=a,await d.decode(),s.set(n,a)}catch{}})),s}async rebuild(){let e=++this._token;this._busy=!0;try{let t=this.list(),s=this._o.photos?await this.signedThumbs(t):null;if(e!==this._token)return;this._doc=cn(this.hass,t,s,Re()),this._error=""}catch(t){this._error=w(t)}finally{e===this._token&&(this._busy=!1)}}get frame(){return this.renderRoot.querySelector("iframe")}async imagesReady(e){let t=[...e.images].filter(s=>!s.complete);t.length&&await Promise.race([Promise.all(t.map(s=>new Promise(n=>(s.onload=n,s.onerror=n)))),new Promise(s=>setTimeout(s,8e3))])}async print(){let e=this.frame?.contentWindow;e&&(await this.imagesReady(e.document),e.focus(),e.print())}async file(){let e=this.list(),t=null;if(this._o.photos){t=new Map;for(let[a,d]of await this.signedThumbs(e))try{t.set(a,await uu(d))}catch{}}let s=cn(this.hass,e,t,Re()),n=`${e.title.normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^A-Za-z0-9]+/g,"-").replace(/^-|-$/g,"")||"vitola"}.html`;return new File([s],n,{type:"text/html"})}async save(){this._error="";try{let e=await this.file(),t=URL.createObjectURL(e),s=document.createElement("a");s.href=t,s.download=e.name,document.body.appendChild(s),s.click(),s.remove(),setTimeout(()=>URL.revokeObjectURL(t),6e4)}catch(e){this._error=w(e)}}async share(){this._error="";try{let e=await this.file();await navigator.share({files:[e]})}catch(e){e?.name!=="AbortError"&&(this._error=w(e))}}get canShareFiles(){try{return typeof navigator.share=="function"&&!!navigator.canShare?.({files:[new File([""],"x.html",{type:"text/html"})]})}catch{return!1}}render(){let e=this._o,t=this.index.shownHumidors(),s=p=>e.humidors==null||e.humidors.includes(p),n=(p,m)=>{let g=t.map(f=>f.id).filter(f=>f===p?m:s(f));this.set({humidors:g.length===t.length?null:g})},a=e.grouping==="menu"?on:ys.filter(p=>p!=="price"&&!(p==="location"&&e.grouping==="location")),d=(p,m)=>this.set({columns:m?[...e.columns.filter(g=>g!==p),p]:e.columns.filter(g=>g!==p)}),c=hu(),h=(p,m,g,f=!1)=>l`<label class="check"><input type="checkbox" .checked=${p} ?disabled=${f} @change=${y=>m(y.target.checked)} />${g}</label>`;return l`
      ${this._error?l`<div class="error-box">${this._error}</div>`:u}
      <div class="card">
        <h3>${i("print.style")}</h3>
        ${B(oc,e.grouping,p=>p&&this.set({grouping:p}),{clearable:!1,label:p=>i(cu[p])})}
        <p class="muted">${i(du[e.grouping])}</p>

        ${t.length>1?l`<h3>${i("print.humidors")}</h3>
              <div class="checks">${t.map(p=>h(s(p.id),m=>n(p.id,m),p.name,s(p.id)&&e.humidors?.length===1))}</div>`:u}

        <h3>${i("print.columns")}</h3>
        <div class="checks">${a.map(p=>h(e.columns.includes(p),m=>d(p,m),an(p)))}</div>
        <div class="checks">
          ${h(e.photos,p=>this.set({photos:p}),i("print.thumbnails"))}
          ${e.grouping==="menu"?u:h(e.prices,p=>this.set({prices:p}),i("print.prices"))}
        </div>

        <h3>${i("print.heading")}</h3>
        <div class="fields">
          <label class="field wide">${i("print.title")}
            <input .value=${e.title} placeholder=${ln(e.grouping)} @change=${p=>this.set({title:p.target.value})} />
          </label>
        </div>
        ${h(e.dateLine,p=>this.set({dateLine:p}),i("print.dateLine"))}
      </div>

      <div class="card">
        <div class="actions first">
          ${c?u:l`<button class="primary" ?disabled=${this._busy||!this._doc} @click=${this.print}>${i("print.print")}</button>`}
          ${this.canShareFiles?l`<button class=${c?"primary":""} ?disabled=${this._busy} @click=${this.share}>${i("print.shareFile")}</button>`:u}
          <button class=${c&&!this.canShareFiles?"primary":""} ?disabled=${this._busy} @click=${this.save}>${i("print.saveFile")}</button>
        </div>
        <p class="muted">
          ${c?i(c==="ios"?"print.appIos":"print.appAndroid"):i("print.browserHint")}
          ${i("print.madeHere")}
        </p>
      </div>

      <div class="paper" style=${`height:${Math.ceil(this._height*this._scale)}px`}>
        <iframe
          title=${i("print.preview")}
          sandbox="allow-same-origin allow-modals"
          .srcdoc=${this._doc}
          style=${`width:${ac}px;height:${this._height}px;transform:scale(${this._scale})`}
          @load=${this.fit}
        ></iframe>
      </div>
    `}static{this.styles=[C,$`
      .card h3:first-child {
        margin-top: 0;
      }
      .checks {
        display: flex;
        flex-wrap: wrap;
        gap: 4px 16px;
      }
      .check {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 4px 0;
      }
      .check input {
        width: 20px;
        height: 20px;
        flex: none;
      }
      .actions.first {
        margin-top: 0;
        justify-content: flex-start;
      }
      .paper {
        position: relative;
        overflow: hidden;
        background: #fff;
        border-radius: 4px;
        box-shadow: 0 1px 6px rgba(0, 0, 0, 0.25);
      }
      iframe {
        border: none;
        display: block;
        transform-origin: 0 0;
        background: #fff;
      }
    `]}};x("vitola-print-view",dn);async function uu(o){let r=await fetch(o,{credentials:"same-origin"});if(!r.ok)throw new Error(r.statusText);let e=await createImageBitmap(await r.blob()),t=96,s=document.createElement("canvas");s.width=s.height=t;let n=Math.min(e.width,e.height);return s.getContext("2d").drawImage(e,(e.width-n)/2,(e.height-n)/2,n,n,0,0,t,t),s.toDataURL("image/jpeg",.8)}var pu=["single","pack","box","sampler","gift"],ws=["pack","box","sampler"],mu={pack:"purchase.packsPack",box:"purchase.packsBox",sampler:"purchase.packsSampler"},gu={pack:"purchase.sticksPerPack",box:"purchase.sticksPerBox",sampler:"purchase.sticksPerSampler"},fu=["online","brick_and_mortar","duty_free","private"],te="__new__",It="__auto__",gt="__given__",vu=1,ge=o=>parseInt(o,10)||0,hn=class extends k{constructor(){super(...arguments);this._lines=[];this._error="";this._busy=!1;this.addLine=()=>{this._lines=[...this._lines,this.newLine()],this.updateComplete.then(()=>{let e=this.renderRoot.querySelectorAll(".line");e[e.length-1]?.scrollIntoView({behavior:"smooth",block:"start"})})};this.save=async()=>{let e=this._order;if(this._error="",e.store===te&&!e.new_store_name.trim())return void(this._error=i("purchase.newStoreNeedsName"));let t=e.store===te||e.store===It?null:e.store,s=[];for(let[n,a]of this._lines.entries()){let d=this.toLine(a,n,t);if(typeof d=="string")return void(this._error=d);s.push(d)}this._busy=!0;try{if(e.store===te){let d=await E.create(this.hass,"store",{name:e.new_store_name,kind:e.new_store_kind,...e.new_store_website?{website:e.new_store_website}:{}});s.forEach(c=>c.purchase.store_id=d.id),this._order={...e,store:d.id}}let{purchases:n}=await E.addOrder(this.hass,s),a=new Set(n.map(d=>d.cigar_id));_(this,a.size===1?{view:"cigar",id:n[0].cigar_id}:{view:"humidors"},!0)}catch(n){this._error=w(n)}finally{this._busy=!1}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},cigarId:{attribute:!1},humidorId:{attribute:!1},wishlistId:{attribute:!1},_order:{state:!0},_lines:{state:!0},_error:{state:!0},_busy:{state:!0}}}connectedCallback(){if(super.connectedCallback(),this._order)return;this._order={store:It,new_store_name:"",new_store_kind:"brick_and_mortar",new_store_website:"",order_number:"",currency:this.index.data.currency||this.hass.config.currency||"USD",ordered_on:"",received_on:Rt(),into_humidor_on:Rt()};let e=this.wishlistId?this.index.data.wishlist?.find(t=>t.id===this.wishlistId):void 0;this._lines=[{...this.newLine(e?.cigar_id??this.cigarId??""),product_url:e?.product_url??""}]}defaultHumidor(){return this.humidorId??this.index.shownHumidors()[0]?.id??""}lineGoal(e){let t=e.cigar===te?e.newCigar:this.index.cigars.get(e.cigar),s=Ha(t,this.index.data.settings);return{aging_goal:s.aging_goal?String(s.aging_goal):"",aging_goal_unit:s.aging_goal_unit}}lineWindow(e){let t=e.cigar===te?e.newCigar:this.index.cigars.get(e.cigar);return{window:nt(La(t,this.index.data.settings))}}newLine(e=""){let t=e||(this.index.data.cigars.length?"":te);return{...this.lineGoal({cigar:t,newCigar:{}}),goalTyped:!1,...this.lineWindow({cigar:t,newCigar:{}}),windowTyped:!1,key:vu++,product_url:"",cigar:t,newCigar:{},packaging:"box",packs:"1",pack_size:"",quantity:"",quantityTyped:!1,price_total:"",box_code:"",box_date:"",gifted_by:"",notes:"",places:[{humidor_id:this.defaultHumidor(),shelf:"",compartment:"",quantity:"",to:""}]}}setOrder(e,t){this._order={...this._order,[e]:t}}setLine(e,t){this._lines=this._lines.map((s,n)=>{if(n!==e)return s;let a={...s,...t};if(("cigar"in t||"newCigar"in t)&&!a.goalTyped&&(a={...a,...this.lineGoal(a)}),("cigar"in t||"newCigar"in t)&&!a.windowTyped&&(a={...a,...this.lineWindow(a)}),("packs"in t||"pack_size"in t||"packaging"in t)&&!a.quantityTyped){let d=ge(a.pack_size);ws.includes(a.packaging)&&d&&(a.quantity=String((ge(a.packs)||1)*d))}return a.quantity!==s.quantity&&a.places.length===1&&(a={...a,places:[{...a.places[0],quantity:a.quantity}]}),a})}setPlace(e,t,s){let n=this._lines[e];this.setLine(e,{places:n.places.map((a,d)=>d===t?{...a,...s}:a)})}addPlace(e,t){let s=this._lines[e],n=s.places.reduce((h,p)=>h+ge(p.quantity),0),a=Math.max(0,ge(s.quantity)-n),d=s.places;if(t&&!a&&d.length===1){let h=ws.includes(s.packaging)?ge(s.pack_size):0,p=h&&h<ge(d[0].quantity)?h:1;ge(d[0].quantity)>p&&(d=[{...d[0],quantity:String(ge(d[0].quantity)-p)}],a=p)}let c=t?gt:s.places.find(h=>h.humidor_id!==gt)?.humidor_id??this.defaultHumidor();this.setLine(e,{places:[...d,{humidor_id:c,shelf:"",compartment:"",quantity:a?String(a):"",to:""}]})}removePlace(e,t){this.setLine(e,{places:this._lines[e].places.filter((s,n)=>n!==t)})}removeLine(e){this._lines=this._lines.filter((t,s)=>s!==e)}input(e,t,s,n="text",a={}){return l`<label class="field ${a.class??""}">
      ${s}
      <input
        type=${n}
        inputmode=${a.inputmode??(n==="number"?"decimal":"text")}
        placeholder=${a.placeholder??""}
        min=${a.min??""}
        step=${a.step??"any"}
        .value=${e}
        @input=${d=>t(d.target.value)}
      />
    </label>`}orderInput(e,t,s="text",n={}){return this.input(this._order[e],a=>this.setOrder(e,a),t,s,n)}lineInput(e,t,s,n="text",a={}){return this.input(this._lines[e][t],d=>this.setLine(e,{[t]:d}),s,n,a)}render(){let e=this._order;if(!this.index.shownHumidors().length)return l`<div class="card">
        <p>${i("purchase.noHumidor")}</p>
        <button class="primary" @click=${()=>_(this,{view:"humidor-form"})}>${i("purchase.addHumidor")}</button>
      </div>`;let s=this._lines.map(h=>ua(h.product_url)).find(Boolean),n=s?this.index.data.stores.find(h=>(h.website??"").replace(/^www\./,"")===s):void 0,a=this._lines.length>1,d=this._lines.reduce((h,p)=>h+(p.packaging==="gift"?0:parseFloat(p.price_total)||0),0),c=this._lines.reduce((h,p)=>h+ge(p.quantity),0);return l`
      <div class="card">
        <h3>${i("purchase.whereFrom")}</h3>
        <div class="fields">
          <label class="field">
            ${i("purchase.store")}
            <select @change=${h=>this.setOrder("store",h.target.value)}>
              <option value=${It} ?selected=${e.store===It}>
                ${s?n?i("purchase.storeFromLink",{name:n.name}):i("purchase.storeNewFromLink",{domain:s}):i("common.none")}
              </option>
              ${this.index.data.stores.map(h=>l`<option value=${h.id} ?selected=${e.store===h.id}>${h.name}</option>`)}
              <option value=${te} ?selected=${e.store===te}>${i("purchase.newStore")}</option>
            </select>
          </label>
          ${this.orderInput("order_number",i("purchase.orderNumber"))}
          ${e.store===te?l`${this.orderInput("new_store_name",i("purchase.storeName"))}
                <label class="field">
                  ${i("purchase.kind")}
                  <select @change=${h=>this.setOrder("new_store_kind",h.target.value)}>
                    ${fu.map(h=>l`<option value=${h} ?selected=${e.new_store_kind===h}>${P("storeKind",h)}</option>`)}
                  </select>
                </label>`:u}
          ${this.orderInput("ordered_on",i("purchase.ordered"),"date")} ${this.orderInput("received_on",i("purchase.received"),"date")}
          ${this.orderInput("into_humidor_on",i("purchase.intoHumidor"),"date")} ${this.orderInput("currency",i("purchase.currency"))}
        </div>
      </div>

      ${this._lines.map((h,p)=>this.renderLine(h,p,a))}

      <button class="add-line" @click=${this.addLine}>${i("purchase.addAnother")}</button>

      ${a?l`<div class="card summary row">
            <span class="grow">${i("common.cigars",{count:this._lines.length})} · ${i("common.sticks",{count:c})}</span>
            ${d?l`<strong>${re(this.hass,d,e.currency)}</strong>`:u}
          </div>`:u}
      ${this._error?l`<div class="error-box">${this._error}</div>`:u}
      <div class="actions">
        <button @click=${()=>V(this)}>${i("common.cancel")}</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>
          ${a?i("purchase.saveOrder"):i("purchase.savePurchase")}
        </button>
      </div>
    `}setLink(e,t){let s=this._lines[e].link??{busy:!1,error:"",ticks:{}};this._lines=this._lines.map((n,a)=>a===e?{...n,link:{...s,...t}}:n)}async readLink(e){let t=this._lines[e].product_url.trim();if(!/^https?:\/\//i.test(t))return this.setLink(e,{error:i("purchase.pasteHttps"),found:void 0});this.setLink(e,{busy:!0,error:"",found:void 0});try{let s=await E.readLink(this.hass,t),n=this._lines[e],a={store:this._order.store===It&&!!(s.store_id||s.store_name),cigar:!!(s.cigar_id||s.cigar.brand)&&(n.cigar===""||n.cigar===te),pack:!!s.packaging&&!n.quantityTyped,price:s.price!=null&&!n.price_total,image:!1};this.setLink(e,{busy:!1,found:s,ticks:a})}catch(s){this.setLink(e,{busy:!1,error:w(s)})}}async applyLink(e){let t=this._lines[e].link,s=t?.found;if(!t||!s)return;let n=t.ticks,a=this._lines[e],d={};if(n.cigar)if(s.cigar_id)d.cigar=s.cigar_id;else{let c={...a.newCigar};for(let[h,p]of Object.entries(s.cigar)){let m=h;p!=null&&p!==""&&(c[m]==null||c[m]==="")&&(c[m]=p)}d.cigar=te,d.newCigar=c}if(n.pack&&s.packaging&&(d.packaging=s.packaging,s.packaging==="single"?d.quantity="1":s.pack_size&&(d.pack_size=String(s.pack_size),d.packs=a.packs||"1")),n.price&&s.price!=null&&(d.price_total=String(s.price)),this.setLine(e,d),n.price&&s.currency&&s.currency!==this._order.currency&&(this._lines.some((h,p)=>p!==e&&h.price_total)||this.setOrder("currency",s.currency)),n.store&&this._order.store===It&&(s.store_id?this.setOrder("store",s.store_id):s.store_name&&(this._order={...this._order,store:te,new_store_name:s.store_name,new_store_kind:"online",new_store_website:s.facts.domain??""})),n.image&&s.image_url&&(d.cigar??a.cigar)===te){this.setLink(e,{busy:!0});try{let c=await E.linkImage(this.hass,s.image_url),h=this._lines[e];this.setLine(e,{newCigar:{...h.newCigar,photo_ids:[...h.newCigar.photo_ids??[],c.id]}}),this.setLink(e,{busy:!1,found:void 0})}catch(c){this.setLink(e,{busy:!1,error:i("purchase.pictureFailed",{error:w(c)}),found:void 0})}return}this.setLink(e,{found:void 0})}renderLink(e,t){let s=e.link,n=s?.found,a=l`<div class="wide row link-row">
      <button class="link" ?disabled=${!e.product_url.trim()||s?.busy} @click=${()=>this.readLink(t)}>
        ${s?.busy?i("purchase.reading"):i("purchase.fillFromLink")}
      </button>
      <span class="muted small">${i("purchase.fillFromLinkHint")}</span>
    </div>`;if(!n)return l`${a}${s?.error?l`<div class="wide error-box">${s.error}</div>`:u}`;let d=(f,y,R=!1)=>l`<label class="tick">
      <input
        type="checkbox"
        .checked=${s.ticks[f]&&!R}
        ?disabled=${R}
        @change=${M=>this.setLink(t,{ticks:{...s.ticks,[f]:M.target.checked}})}
      />
      <span>${y}</span>
    </label>`,c=n.cigar_id?this.index.cigars.get(n.cigar_id):void 0,h=n.store_id?this.index.stores.get(n.store_id)?.name:n.store_name,p=n.cigar,m=c?l`${i("purchase.foundCigar")} <strong>${b(c)}</strong> ${i("purchase.foundAlready")}`:l`${i("purchase.foundNewCigar")} <strong>${[p.brand,p.line].filter(Boolean).join(" ")}</strong>${p.shape?`, ${P("shape",p.shape)}`:""}${p.length_mm&&p.ring_gauge?`, ${p.length_mm} mm \xD7 ${p.ring_gauge}`:""}`,g=!n.cigar_id&&(s.ticks.cigar||e.cigar===te);return l`<div class="wide found">
      <div class="muted small">${i("purchase.foundOn",{domain:n.facts.domain,name:n.name||n.facts.product_name})}</div>
      ${h?d("store",l`${i("purchase.foundStore")} <strong>${h}</strong>${n.store_id?"":` ${i("purchase.foundNew")}`}`,this._order.store!==It):u}
      ${p.brand||c?d("cigar",m):u}
      ${n.packaging?d("pack",n.pack_size&&n.packaging!=="single"?i("purchase.packOf",{packaging:P("packaging",n.packaging),size:n.pack_size}):P("packaging",n.packaging)):u}
      ${n.price!=null?d("price",l`${i("purchase.foundPrice")} <strong>${re(this.hass,n.price,n.currency??this._order.currency)}</strong>`):u}
      ${n.image_url?d("image",g?i("purchase.useStorePicture"):i("purchase.useStorePictureNewOnly"),!g):u}
      <div class="row">
        <button class="link" @click=${()=>this.setLink(t,{found:void 0})}>${i("purchase.dismiss")}</button>
        <span class="grow"></span>
        <button class="primary" ?disabled=${s.busy} @click=${()=>this.applyLink(t)}>${s.busy?i("purchase.fetchingPicture"):i("purchase.useThese")}</button>
      </div>
      <div class="muted small">${i("purchase.foundHintPurchase")}</div>
    </div>`}renderLine(e,t,s){let n=[...this.index.data.cigars].sort((m,g)=>b(m).localeCompare(b(g))),a=ge(e.quantity),d=e.places.reduce((m,g)=>m+ge(g.quantity),0),c=parseFloat(e.price_total),h=ws.includes(e.packaging),p=e.places.some(m=>m.humidor_id===gt);return l`
      <div class="card line">
        <div class="row head">
          <h3 class="grow">${s?i("purchase.cigarN",{n:t+1}):i("purchase.cigar")}</h3>
          ${s?l`<button class="link danger" @click=${()=>this.removeLine(t)}>${i("common.remove")}</button>`:u}
        </div>
        <div class="fields">
          ${this.lineInput(t,"product_url",i("purchase.productLink"),"url",{class:"wide",placeholder:"https://\u2026",inputmode:"url"})}
          ${this.renderLink(e,t)}
          <label class="field wide">
            ${i("purchase.cigarRequired")}
            <select @change=${m=>this.setLine(t,{cigar:m.target.value})}>
              <option value="" ?selected=${e.cigar===""} disabled>${i("purchase.pickCigar")}</option>
              ${n.map(m=>l`<option value=${m.id} ?selected=${e.cigar===m.id}>${b(m)}</option>`)}
              <option value=${te} ?selected=${e.cigar===te}>${i("purchase.newCigar")}</option>
            </select>
          </label>
        </div>
        ${e.cigar===te?l`<vitola-cigar-fields
              scan
              .hass=${this.hass}
              .values=${e.newCigar}
              @use-cigar=${m=>this.setLine(t,{cigar:m.detail})}
              @change=${m=>this.setLine(t,{newCigar:m.target.values})}
            ></vitola-cigar-fields>`:u}

        <div class="fields">
          <label class="field">
            ${i("purchase.packaging")}
            <select @change=${m=>this.setLine(t,{packaging:m.target.value})}>
              ${pu.map(m=>l`<option value=${m} ?selected=${e.packaging===m}>${P("packaging",m)}</option>`)}
            </select>
          </label>
          ${h?l`${this.lineInput(t,"packs",i(mu[e.packaging]),"number",{min:"1",step:"1",inputmode:"numeric"})}
                ${this.lineInput(t,"pack_size",i(gu[e.packaging]),"number",{min:"1",step:"1",inputmode:"numeric"})}`:u}
          ${this.input(e.quantity,m=>this.setLine(t,{quantity:m,quantityTyped:m!==""}),i("purchase.sticksRequired"),"number",{min:"1",step:"1",inputmode:"numeric"})}
          ${e.packaging==="gift"?this.lineInput(t,"gifted_by",i("purchase.giftFrom")):this.lineInput(t,"price_total",i("purchase.price"),"number",{min:"0"})}
          ${e.packaging==="box"?l`${this.lineInput(t,"box_code",i("purchase.boxCode"))} ${this.lineInput(t,"box_date",i("purchase.boxDate"),"date")}`:u}
          ${rt(i("purchase.restGoal"),{amount:e.aging_goal,unit:e.aging_goal_unit},(m,g)=>this.setLine(t,{aging_goal:m,aging_goal_unit:g,goalTyped:!0}))}
          ${ot(i("purchase.smokeWithin"),e.window,m=>this.setLine(t,{window:m,windowTyped:!0}),i("purchase.smokeBy"))}
        </div>
        ${!isNaN(c)&&a?l`<div class="muted">${i("purchase.perStick",{price:re(this.hass,c/a,this._order.currency)})}</div>`:u}
        ${this.readyHint(e)}

        <h4>${i("purchase.putThemIn")}</h4>
        ${e.places.map((m,g)=>this.renderPlace(t,g,m,e.places.length))}
        <div class="row">
          <span class="grow muted ${a&&d!==a?"bad":""}">
            ${a?i("purchase.placed",{placed:d,quantity:a}):""}
          </span>
          <button class="link" @click=${()=>this.addPlace(t,!1)}>${i("purchase.split")}</button>
          ${p?u:l`<button class="link" @click=${()=>this.addPlace(t,!0)}>${i("purchase.giveSomeAway")}</button>`}
        </div>
        ${this.lineInput(t,"notes",i("purchase.notes"),"text",{class:"wide"})}
      </div>
    `}readyHint(e){let t=Fe(e.aging_goal,e.aging_goal_unit),s=this._order,n=s.into_humidor_on||s.received_on||s.ordered_on||Rt(),a=Oe({into_humidor_on:n,...t,...De(e.window)}),d=a?i("purchase.smokeByHint",{date:z(this.hass,a)}):"";if(!t.aging_goal)return d?l`<div class="muted">${d}</div>`:u;let c=qi(new Date(n+"T00:00:00"),t.aging_goal,t.aging_goal_unit),h=`${c.getFullYear()}-${String(c.getMonth()+1).padStart(2,"0")}-${String(c.getDate()).padStart(2,"0")}`;return l`<div class="muted">
      ${i("purchase.readyHint",{date:z(this.hass,h),goal:oe(t.aging_goal,t.aging_goal_unit)})}
      ${d?l`· ${d}`:u}
    </div>`}renderPlace(e,t,s,n){let a=this.index.shownHumidors(),d=this.index.humidors.get(s.humidor_id),c=s.humidor_id===gt,h=this._lines[e].places.some((p,m)=>m!==t&&p.humidor_id===gt);return l`<div class="placement">
      <label class="field">
        ${c?i("purchase.where"):i("purchase.humidor")}
        <select @change=${p=>this.setPlace(e,t,{humidor_id:p.target.value,shelf:"",compartment:""})}>
          ${a.map(p=>l`<option value=${p.id} ?selected=${p.id===s.humidor_id}>${p.name}</option>`)}
          ${h?u:l`<option value=${gt} ?selected=${c}>${i("purchase.givenAway")}</option>`}
        </select>
      </label>
      ${c?l`<label class="field">
            ${i("purchase.to")}
            <input
              placeholder=${i("purchase.toPlaceholder")}
              .value=${s.to}
              @input=${p=>this.setPlace(e,t,{to:p.target.value})}
            />
          </label>`:d?.shelves.length?Wi(d,s,p=>this.setPlace(e,t,p)):l`<span></span>`}
      <label class="field qty">
        ${i("purchase.sticks")}
        <input
          type="number"
          inputmode="numeric"
          min="1"
          .value=${s.quantity}
          @input=${p=>this.setPlace(e,t,{quantity:p.target.value})}
        />
      </label>
      ${n>1?l`<button class="link danger remove" aria-label=${i("common.remove")} @click=${()=>this.removePlace(e,t)}>✕</button>`:u}
    </div>`}toLine(e,t,s){let n=this._order,a=m=>this._lines.length>1?i("purchase.lineError",{n:t+1,error:m}):m;if(!e.cigar)return a(i("purchase.pickOrNew"));if(e.cigar===te&&!e.newCigar.brand?.trim())return a(i("purchase.newNeedsBrand"));let d=ge(e.quantity);if(d<1)return a(i("purchase.howManySticks"));let c=m=>m.trim()===""?null:Number(m),h=e.places.filter(m=>m.humidor_id!==gt).map(m=>({humidor_id:m.humidor_id,shelf:m.shelf||null,compartment:m.shelf&&m.compartment||null,quantity:ge(m.quantity)})),p=e.places.find(m=>m.humidor_id===gt);return{purchase:{cigar_id:e.cigar===te?"new":e.cigar,store_id:s,product_url:e.product_url.trim()||null,order_number:n.order_number,packaging:e.packaging,pack_size:ws.includes(e.packaging)?c(e.pack_size):null,quantity:d,price_total:e.packaging==="gift"?null:c(e.price_total),currency:n.currency.trim()||null,ordered_on:n.ordered_on||null,received_on:n.received_on||null,into_humidor_on:n.into_humidor_on||null,box_code:e.packaging==="box"?e.box_code:"",box_date:e.packaging==="box"&&e.box_date||null,gifted_by:e.packaging==="gift"?e.gifted_by:"",notes:e.notes,...Fe(e.aging_goal,e.aging_goal_unit),...De(e.window)},placements:h,...e.cigar===te?{new_cigar:e.newCigar}:{},...p?{given_away:{quantity:ge(p.quantity),to:p.to.trim()}}:{}}}static{this.styles=[C,$`
      .link-row {
        margin: -6px 0 10px;
        gap: 4px;
        flex-wrap: wrap;
      }
      .link-row .link {
        padding-left: 0;
      }
      .small {
        font-size: 13px;
      }
      .found {
        border: 1px solid var(--divider-color);
        border-radius: 8px;
        padding: 10px 12px;
        margin-bottom: 12px;
        display: flex;
        flex-direction: column;
        gap: 6px;
      }
      .found .tick {
        display: flex;
        align-items: flex-start;
        gap: 8px;
        cursor: pointer;
      }
      .found .tick input {
        width: 18px;
        height: 18px;
        margin: 1px 0 0;
        flex: none;
      }
      h3 {
        margin: 0 0 8px;
      }
      .head h3 {
        margin: 0;
      }
      .head {
        margin-bottom: 8px;
      }
      h4 {
        margin: 16px 0 4px;
      }
      .placement {
        display: grid;
        grid-template-columns: 1fr 1fr 80px auto;
        gap: 8px;
        align-items: end;
      }
      .remove {
        margin-bottom: 14px;
      }
      .add-line {
        width: 100%;
        margin-bottom: 16px;
      }
      .summary {
        align-items: center;
      }
      @media (max-width: 450px) {
        .placement {
          grid-template-columns: 1fr 1fr;
        }
      }
    `]}};x("vitola-purchase-form",hn);var _u=["single","pack","box","sampler","gift"],lc=["pack","box","sampler"],bu=["online","brick_and_mortar","duty_free","private"],yu={pack:"purchase.sticksPerPack",box:"purchase.sticksPerBox",sampler:"purchase.sticksPerSampler"},cc="",$s="__new__",tt=o=>o==null?"":String(o),un=class extends k{constructor(){super(...arguments);this._error="";this._busy=!1;this.save=async()=>{let e=this._f;if(this._error="",e.store===$s&&!e.new_store_name.trim())return void(this._error=i("purchase.newStoreNeedsName"));let t=n=>n.trim()===""?null:Number(n),s={order_number:e.order_number,product_url:e.product_url.trim()||null,packaging:e.packaging,pack_size:lc.includes(e.packaging)?t(e.pack_size):null,price_total:e.packaging==="gift"?null:t(e.price_total),currency:e.currency.trim()||null,ordered_on:e.ordered_on||null,received_on:e.received_on||null,into_humidor_on:e.into_humidor_on||null,box_code:e.packaging==="box"?e.box_code:"",box_date:e.packaging==="box"&&e.box_date||null,gifted_by:e.packaging==="gift"?e.gifted_by:"",notes:e.notes,...Fe(e.aging_goal,e.aging_goal_unit),...De(e.window)};this._busy=!0;try{let n=e.store||null;if(e.store===$s){let a=await E.create(this.hass,"store",{name:e.new_store_name,kind:e.new_store_kind});n=a.id,this._f={...e,store:a.id}}await E.update(this.hass,"purchase",this.purchaseId,{...s,store_id:n}),V(this)}catch(n){this._error=w(n)}finally{this._busy=!1}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},purchaseId:{attribute:!1},_f:{state:!0},_error:{state:!0},_busy:{state:!0}}}connectedCallback(){if(super.connectedCallback(),this._f)return;let e=this.index.purchases.get(this.purchaseId);e&&(this._f={store:e.store_id??cc,new_store_name:"",new_store_kind:"brick_and_mortar",order_number:e.order_number,product_url:tt(e.product_url),packaging:e.packaging,pack_size:tt(e.pack_size),price_total:tt(e.price_total),currency:tt(e.currency),ordered_on:tt(e.ordered_on),received_on:tt(e.received_on),into_humidor_on:tt(e.into_humidor_on),box_code:e.box_code,box_date:tt(e.box_date),gifted_by:e.gifted_by,notes:e.notes,aging_goal:tt(e.aging_goal),aging_goal_unit:e.aging_goal_unit||"months",window:nt(e)})}set(e,t){this._f={...this._f,[e]:t}}input(e,t,s="text",n={}){return l`<label class="field ${n.class??""}">
      ${t}
      <input
        type=${s}
        inputmode=${n.inputmode??(s==="number"?"decimal":"text")}
        placeholder=${n.placeholder??""}
        min=${n.min??""}
        step=${n.step??"any"}
        .value=${this._f[e]}
        @input=${a=>this.set(e,a.target.value)}
      />
    </label>`}select(e,t,s){return l`<label class="field">
      ${t}
      <select @change=${n=>this.set(e,n.target.value)}>
        ${s.map(([n,a])=>l`<option value=${n} ?selected=${this._f[e]===n}>${a}</option>`)}
      </select>
    </label>`}render(){let e=this.index.purchases.get(this.purchaseId),t=this._f;if(!e||!t)return l`<div class="card">${i("purchase.deleted")}</div>`;let s=this.index.cigars.get(e.cigar_id),n=lc.includes(t.packaging),a=parseFloat(t.price_total),d=[[cc,i("common.none")],...this.index.data.stores.map(c=>[c.id,c.name]),[$s,i("purchase.newStore")]];return l`
      <div class="card">
        <h3>${b(s)}</h3>
        <p class="muted">
          ${i("purchase.editCount",{count:e.quantity})}
          ${e.order_id?i("purchase.editOrderNote"):u}
        </p>
      </div>

      <div class="card">
        <h3>${i("purchase.whereFrom")}</h3>
        <div class="fields">
          ${this.select("store",i("purchase.store"),d)} ${this.input("order_number",i("purchase.orderNumber"))}
          ${t.store===$s?l`${this.input("new_store_name",i("purchase.storeName"))}
              ${this.select("new_store_kind",i("purchase.kind"),bu.map(c=>[c,P("storeKind",c)]))}`:u}
          ${this.input("product_url",i("purchase.productLink"),"url",{class:"wide",placeholder:"https://\u2026",inputmode:"url"})}
          ${this.input("ordered_on",i("purchase.ordered"),"date")} ${this.input("received_on",i("purchase.received"),"date")}
          ${this.input("into_humidor_on",i("purchase.intoHumidor"),"date")}
          ${rt(i("purchase.restGoal"),{amount:t.aging_goal,unit:t.aging_goal_unit},(c,h)=>{this._f={...this._f,aging_goal:c,aging_goal_unit:h}})}
          ${ot(i("purchase.smokeWithin"),t.window,c=>{this._f={...this._f,window:c}},i("purchase.smokeBy"))}
        </div>
        <div class="muted">${Ye(he(this.preview(e,t)))} ${Gi(this.hass,this.preview(e,t))}</div>
      </div>

      <div class="card">
        <h3>${i("purchase.what")}</h3>
        <div class="fields">
          ${this.select("packaging",i("purchase.packaging"),_u.map(c=>[c,P("packaging",c)]))}
          ${n?this.input("pack_size",i(yu[t.packaging]),"number",{min:"1",step:"1",inputmode:"numeric"}):u}
          ${t.packaging==="gift"?this.input("gifted_by",i("purchase.giftFrom")):l`${this.input("price_total",i("purchase.price"),"number",{min:"0"})} ${this.input("currency",i("purchase.currency"))}`}
          ${t.packaging==="box"?l`${this.input("box_code",i("purchase.boxCode"))} ${this.input("box_date",i("purchase.boxDate"),"date")}`:u}
        </div>
        ${t.packaging!=="gift"&&!isNaN(a)?l`<div class="muted">${i("purchase.perStick",{price:re(this.hass,a/e.quantity,t.currency||null)})}</div>`:u}
        <label class="field">
          ${i("purchase.notes")}
          <textarea .value=${t.notes} @input=${c=>this.set("notes",c.target.value)}></textarea>
        </label>
      </div>

      ${this._error?l`<div class="error-box">${this._error}</div>`:u}
      <div class="actions">
        <button @click=${()=>V(this)}>${i("common.cancel")}</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>${i("common.save")}</button>
      </div>
    `}preview(e,t){return{...e,ordered_on:t.ordered_on||null,received_on:t.received_on||null,into_humidor_on:t.into_humidor_on||null,box_date:t.packaging==="box"&&t.box_date||null,...Fe(t.aging_goal,t.aging_goal_unit),...De(t.window)}}static{this.styles=[C,$`
      h3 {
        margin: 0 0 8px;
      }
      textarea {
        margin-top: 4px;
      }
    `]}};x("vitola-purchase-edit-form",un);var wu=["indoor","outdoor","covered_outdoor"],pn=["pm25","voc","co2"],$u=["straight","v_cut","punch","none"],ku=["torch","soft_flame","cedar","matches"],xu=["even","some_correction","canoe","tunnel"],Su=["flaky","medium","firm"],Tu=["yes","maybe","no"],Cu=[1,2,3,4,5],Iu=["reviewForm.draw1","reviewForm.draw2","reviewForm.draw3","reviewForm.draw4","reviewForm.draw5"],Pu=["reviewForm.drinkCoffee","reviewForm.drinkEspresso","reviewForm.drinkWhisky","reviewForm.drinkBourbon","reviewForm.drinkRum","reviewForm.drinkCognac","reviewForm.drinkPort","reviewForm.drinkBeer","reviewForm.drinkWine","reviewForm.drinkTea","reviewForm.drinkWater","reviewForm.drinkSoda"],fe="new",dc=()=>({cigar_id:"",purchase_id:null,humidor_id:null,duration_min:null,place_id:null,setting:null,occasion:"",pairing_drink:"",pairing_notes:"",cut:null,light:null,draw:null,burn:null,ash_color:"",ash_firmness:null,ash_hold:"",wrapper_condition:"",thirds:{first:cs(),second:cs(),final:cs()},aroma:"",retrohale:"",finish:"",score:null,would_buy_again:null,favorite:!1,summary:"",conditions:{},photo_ids:[],tags:[],gathering_id:null}),mn=class extends k{constructor(){super(...arguments);this._source="";this._newCigar={};this._started="";this._score=null;this._third="first";this._fetching=!1;this._error="";this._busy=!1;this._startError="";this._fromLocation=!1;this._placePicked=!1;this._whereAsked=0;this._with=!1;this._people=[];this._users=[];this._fetched=!1;this._stored={score:null,shown:null};this._edited=new Set;this.startNow=async()=>{if(this._startError="",!this.cigarId&&this._source!==fe)return void(this._startError=i("reviewForm.errPick"));if(this._source===fe&&!this._newCigar.brand?.trim())return void(this._startError=i("reviewForm.errBrand"));this._busy=!0;try{let e=this.holdingId,t=await E.smokeStart(this.hass,{...e?{holding_id:e}:this._source===fe?{new_cigar:this._newCigar}:{cigar_id:this.cigarId},place_id:this._v.place_id,setting:this._v.setting});_(this,{view:"smoke",id:t.id},!0)}catch(e){this._startError=w(e)}finally{this._busy=!1}};this.save=async()=>{this._error="";let e=Number(this.index.settings.score_scale);if(this._score!=null&&(this._score<0||this._score>e))return void(this._error=i("reviewForm.errScore",{scale:e}));if(!this.editing&&!this.cigarId&&this._source!==fe)return void(this._error=i("reviewForm.errPick"));if(this._source===fe&&!this._newCigar.brand?.trim())return void(this._error=i("reviewForm.errBrand"));if(!this._started)return void(this._error=i("reviewForm.errWhen"));let{cigar_id:t,purchase_id:s,humidor_id:n,...a}=this._v,d={...a,started_at:Ne(this._started),score:this.editing&&this._score===this._stored.shown?this._stored.score:pa(this.index.settings,this._score)};this._busy=!0;try{let c;if(this.editing)c=await E.update(this.hass,"review",this.route.id,d);else{let h=this.holdingId;if(!h&&this._source!==fe&&Object.assign(d,{cigar_id:this.cigarId,purchase_id:s,humidor_id:n}),this._with)return void await this.saveGathering(d);this.route.gatheringId&&!this._edited.size&&!this._fetched&&(d.conditions={}),c=await E.logReview(this.hass,d,{holding_id:h,new_cigar:this._source===fe?this._newCigar:void 0,fill_conditions:!this._fetched})}_(this,{view:"review",id:c.id},!0)}catch(c){this._error=w(c)}finally{this._busy=!1}};this.deleteReview=async()=>{if(!(!this.route.id||!confirm(i("reviewForm.confirmDelete")))){this._busy=!0;try{await E.remove(this.hass,"review",this.route.id),_(this,{view:"journal"},!0)}catch(e){this._error=w(e)}finally{this._busy=!1}}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},route:{attribute:!1},_v:{state:!0},_source:{state:!0},_newCigar:{state:!0},_started:{state:!0},_score:{state:!0},_third:{state:!0},_fetching:{state:!0},_error:{state:!0},_busy:{state:!0},_startError:{state:!0},_fromLocation:{state:!0},_with:{state:!0},_people:{state:!0},_users:{state:!0}}}connectedCallback(){if(super.connectedCallback(),this._v)return;let e=this.route.id?this.index.reviews.get(this.route.id):void 0;if(e){let{id:a,created_at:d,updated_at:c,created_by:h,smoked_by:p,started_at:m,live:g,...f}=e;this._v=structuredClone({...dc(),...f}),this._started=Ae(m),this._score=it(this.index.settings,e.score),this._stored={score:e.score,shown:this._score},this._edited=new Set(Object.entries(e.conditions).filter(([,y])=>!y.source||y.source==="manual").map(([y])=>y)),this._fetched=!0;return}this._v=dc(),this._started=Ae(null),G.users(this.hass).then(a=>this._users=a).catch(()=>{});let t=ie(this.index,this.route.gatheringId);if(t){this._v={...this._v,gathering_id:t.id,place_id:t.place_id,setting:t.setting,conditions:nr(t.conditions)},this._started=Ae(t.started_at),this.index.data.holdings.length||(this._source=this.index.data.cigars.length?"":fe);return}let s=this.index.reviewsOf()[0],n=s?.place_id&&this.index.places.get(s.place_id)||this.index.data.places[0];if(n&&(this._v={...this._v,place_id:n.id,setting:n.setting}),this.route.purchaseId){let a=this.index.purchases.get(this.route.purchaseId);a&&(this._v={...this._v,cigar_id:a.cigar_id,purchase_id:a.id,humidor_id:this.route.humidorId??null})}else this.route.cigarId?this._v={...this._v,cigar_id:this.route.cigarId}:!this.route.holdingId&&!this.index.data.holdings.length&&(this._source=this.index.data.cigars.length?"":fe);this.fetchConditions(),this.suggestPlace()}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this._fetchTimer)}get editing(){return!!this.route.id}get holdingId(){return this.route.holdingId?this.route.holdingId:this._source.startsWith("h:")?this._source.slice(2):void 0}get cigarId(){let e=this.holdingId?this.index.holdings.get(this.holdingId):void 0;return e?this.index.purchases.get(e.purchase_id)?.cigar_id:this._source.startsWith("c:")?this._source.slice(2):this._v.cigar_id||void 0}set(e,t){this._v={...this._v,[e]:t}}setThird(e,t){this._v={...this._v,thirds:{...this._v.thirds,[e]:{...this._v.thirds[e],...t}}}}async suggestPlace(){if(this.editing||this._v.gathering_id||this._placePicked||!this.index.settings.use_location||!this._started)return;let e=++this._whereAsked;try{let t=await E.where(this.hass,Ne(this._started));if(e!==this._whereAsked||this._placePicked)return;let s=t.place_id?this.index.places.get(t.place_id):void 0;if(!s)return void(this._fromLocation=!1);let n=s.id!==this._v.place_id;this._v={...this._v,place_id:s.id,setting:s.setting},this._fromLocation=!0,n&&this.fetchConditions()}catch{}}fetchConditions(e=300){window.clearTimeout(this._fetchTimer),this._fetchTimer=window.setTimeout(()=>this.doFetch(),e)}async doFetch(){if(this._started){this._fetching=!0;try{let e=await E.conditions(this.hass,{place_id:this._v.place_id,started_at:Ne(this._started),holding_id:this.holdingId??null,humidor_id:this._v.humidor_id,setting:this._v.setting,duration_min:this._v.duration_min}),t={};for(let[s,n]of Object.entries(this._v.conditions))(this._edited.has(s)||this.editing&&!(s in e))&&(t[s]=n);for(let[s,n]of Object.entries(e))this._edited.has(s)||(t[s]=n);this.set("conditions",t),this._fetched=!0}catch(e){this._error=w(e)}finally{this._fetching=!1}}}conditionKeys(){let t=["temperature","humidity",...this._v.setting&&this._v.setting!=="indoor"?["wind_speed","condition"]:[]],s=this._v.place_id?this.index.places.get(this._v.place_id):void 0;if(s?.is_home)for(let n of pn)s[`${n}_entity`]&&t.push(n);for(let n of At)this._v.conditions[n]&&!t.includes(n)&&t.push(n);return t}defaultUnit(e){let t=this.hass.config.unit_system;if(e==="temperature"||e==="dew_point")return t.temperature;if(e==="humidity"||e==="humidor_humidity_7d")return"%";if(e==="wind_speed"||e==="wind_gust")return t.wind_speed??null;if(pn.includes(e)){let n=(this._v.place_id?this.index.places.get(this._v.place_id):void 0)?.[`${e}_entity`],a=n?this.hass.states[n]?.attributes.unit_of_measurement:void 0;if(a)return String(a);if(e==="pm25")return"\xB5g/m\xB3";if(e==="co2")return"ppm"}return null}editCondition(e,t){let s={...this._v.conditions};if(this._edited.add(e),t.trim()==="")delete s[e];else{let n=e==="condition"?t:Number(t);if(e!=="condition"&&Number.isNaN(n))return;s[e]={value:n,unit:s[e]?.unit??this.defaultUnit(e),source:"manual"}}this.set("conditions",s)}render(){if(this.route.holdingId&&!this._busy&&!this.index.holdings.has(this.route.holdingId))return st(this,i("reviewForm.goneTitle"),i("reviewForm.goneText"));let e=this.editing?this.index.reviews.get(this.route.id):void 0;if(e&&!this.index.canEditReview(e,this.hass.user?.id))return Ot();let t=this._v,s=t.place_id?this.index.places.get(t.place_id):void 0,n=this.index.settings,a=Number(n.score_scale),d=this.editing?this.index.reviews.get(this.route.id)?.live:null;return l`
      ${this.renderStick()}
      ${d?.auto_closed&&t.duration_min==null?l`<div class="card note">${i("reviewForm.autoClosed",{hours:Math.round(this.index.data.session_limit_min/60)})}</div>`:u}
      ${this.renderWith()}

      <div class="card">
        <h3>${i("reviewForm.whenWhere")}</h3>
        <div class="fields">
          <label class="field started">
            ${i("reviewForm.started")}
            <input
              type="datetime-local"
              .value=${this._started}
              @change=${c=>{this._started=c.target.value,this.fetchConditions(),this.suggestPlace()}}
            />
          </label>
          <label class="field">
            ${i("reviewForm.minutes")}
            <input
              type="number"
              inputmode="numeric"
              min="0"
              placeholder="75"
              .value=${t.duration_min==null?"":String(t.duration_min)}
              @input=${c=>{let h=c.target.value;this.set("duration_min",h===""?null:parseInt(h,10)),this.fetchConditions(600)}}
            />
          </label>
          <label class="field wide">
            ${i("reviewForm.place")}
            <select
              @change=${c=>{let h=c.target.value||null;if(h==="__new__")return _(this,{view:"place-form"});this._placePicked=!0,this._fromLocation=!1,this._v={...this._v,place_id:h,setting:h?this.index.places.get(h).setting:this._v.setting},this.fetchConditions()}}
            >
              <option value="" ?selected=${!t.place_id}>${i("common.notSet")}</option>
              ${this.index.data.places.map(c=>l`<option value=${c.id} ?selected=${c.id===t.place_id}>${c.name}</option>`)}
              ${this.index.readOnly?u:l`<option value="__new__">${i("reviewForm.newPlace")}</option>`}
            </select>
            ${this._fromLocation?l`<span class="muted">${i("where.fromLocation")}</span>`:u}
          </label>
        </div>
        ${B(wu,t.setting,c=>{this.set("setting",c),this.fetchConditions()},{label:c=>P("setting",c)})}
        <div class="fields spaced">
          <label class="field wide">
            ${i("reviewForm.occasion")}
            <input .value=${t.occasion} placeholder=${i("reviewForm.occasionPlaceholder")} @input=${c=>this.set("occasion",c.target.value)} />
          </label>
        </div>
      </div>

      <div class="card">
        <div class="row title-row">
          <h3 class="grow">${i("reviewForm.conditions")}</h3>
          ${this._fetching?l`<span class="muted">${i("reviewForm.reading")}</span>`:l`<button class="link" @click=${()=>{this._edited.clear(),this.fetchConditions(0)}}>${i("reviewForm.fillFromHa")}</button>`}
        </div>
        <div class="fields">
          ${this.conditionKeys().map(c=>{let h=t.conditions[c];return l`<label class="field">
              ${Nt(c)}${h?.unit&&c!=="condition"?l` (${h.unit})`:u}
              <input
                type=${c==="condition"?"text":"number"}
                inputmode=${c==="condition"?"text":"decimal"}
                step="any"
                .value=${h?.value==null?"":String(h.value)}
                @change=${p=>this.editCondition(c,p.target.value)}
              />
              ${h?.source&&h.source!=="manual"?l`<span class="source">${c==="humidor_humidity_7d"?Te(c,h)+" \xB7 ":h.min!=null&&h.max!=null&&h.min!==h.max?`${h.min}\u2013${h.max} \xB7 `:""}${h.source==="open-meteo"?"Open-Meteo":this.hass.states[h.source]?.attributes.friendly_name??h.source}</span>`:u}
            </label>`})}
        </div>
        ${this.conditionsNote(s)}
      </div>

      <div class="card">
        <h3>${i("reviewForm.byThird")}</h3>
        <div class="tabs" role="tablist">
          ${ve.map(c=>l`<button role="tab" aria-selected=${this._third===c?"true":"false"} @click=${()=>this._third=c}>
              ${P("third",c)}${t.thirds[c].flavors.length?l` <span class="chip">${t.thirds[c].flavors.length}</span>`:u}
            </button>`)}
        </div>
        ${this.renderThird(this._third)}
      </div>

      <div class="card">
        <h3>${i("reviewForm.overall")}</h3>
        <div class="score-row">
          <input
            type="range"
            min="0"
            max=${a}
            step=${a===100?1:.5}
            .value=${String(this._score??a*.8)}
            class=${this._score==null?"unset":""}
            @input=${c=>this._score=Number(c.target.value)}
          />
          <input
            class="score-box"
            type="number"
            inputmode="decimal"
            min="0"
            max=${a}
            step=${a===100?1:.5}
            placeholder="–"
            .value=${this._score==null?"":String(this._score)}
            @input=${c=>{let h=c.target.value;this._score=h===""?null:Number(h)}}
          />
          <span class="muted">/ ${a}</span>
        </div>
        <div class="field-label">${i("reviewForm.wouldBuyAgain")}</div>
        ${B(Tu,t.would_buy_again,c=>this.set("would_buy_again",c),{label:c=>P("buyAgain",c)})}
        <label class="check">
          <input type="checkbox" .checked=${t.favorite} @change=${c=>this.set("favorite",c.target.checked)} />
          ${i("reviewForm.favorite")}
        </label>
        <div class="fields">
          ${this.text("aroma",i("reviewForm.aroma"))} ${this.text("retrohale",i("reviewForm.retrohale"))} ${this.text("finish",i("reviewForm.finish"))}
          <label class="field wide">
            ${i("reviewForm.summary")}
            <textarea .value=${t.summary} @input=${c=>this.set("summary",c.target.value)}></textarea>
          </label>
        </div>
      </div>

      <div class="card">
        <h3>${i("reviewForm.photos")}</h3>
        <vitola-photos
          .hass=${this.hass}
          .photoIds=${t.photo_ids}
          kind="smoke"
          editable
          @photos-changed=${c=>this.set("photo_ids",c.detail)}
        ></vitola-photos>
      </div>

      <details class="card">
        <summary><h3>${i("reviewForm.pairing")}</h3></summary>
        <div class="fields">
          <label class="field">
            ${i("reviewForm.drink")}
            <input list="drinks" .value=${t.pairing_drink} @input=${c=>this.set("pairing_drink",c.target.value)} />
            <datalist id="drinks">${Pu.map(c=>l`<option value=${i(c)}></option>`)}</datalist>
          </label>
          ${this.text("pairing_notes",i("reviewForm.pairingNotes"))}
        </div>
        <div class="field-label">${i("reviewForm.cut")}</div>
        ${B($u,t.cut,c=>this.set("cut",c),{label:c=>P("cut",c)})}
        <div class="field-label">${i("reviewForm.light")}</div>
        ${B(ku,t.light,c=>this.set("light",c),{label:c=>P("light",c)})}
      </details>

      <details class="card">
        <summary><h3>${i("reviewForm.construction")}</h3></summary>
        <div class="field-label">${i("reviewForm.draw")}</div>
        ${B(Cu,t.draw,c=>this.set("draw",c),{label:c=>i(Iu[c-1])})}
        <div class="field-label">${i("reviewForm.burn")}</div>
        ${B(xu,t.burn,c=>this.set("burn",c),{label:c=>P("burn",c)})}
        <div class="field-label">${i("reviewForm.ash")}</div>
        ${B(Su,t.ash_firmness,c=>this.set("ash_firmness",c),{label:c=>P("ashFirmness",c)})}
        <div class="fields spaced">
          ${this.text("ash_color",i("reviewForm.ashColor"),i("reviewForm.ashColorPlaceholder"))} ${this.text("ash_hold",i("reviewForm.ashHeld"),i("reviewForm.ashHeldPlaceholder"))}
          ${this.text("wrapper_condition",i("reviewForm.wrapper"),i("reviewForm.wrapperPlaceholder"))}
        </div>
      </details>

      ${this._error?l`<div class="error-box">${this._error}</div>`:u}
      <div class="actions">
        ${this.editing?l`<button class="danger" ?disabled=${this._busy} @click=${this.deleteReview}>${i("common.delete")}</button><span class="grow"></span>`:u}
        <button @click=${()=>V(this)}>${i("common.cancel")}</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>${this.saveLabel()}</button>
      </div>
    `}saveLabel(){return this.editing?i("common.save"):this._with?i("reviewForm.saveEveryone"):this.holdingId?i("reviewForm.saveTakeStock"):i("reviewForm.saveReview")}renderWith(){let e=ie(this.index,this.route.gatheringId);return e?l`<div class="card"><span class="muted">${i("reviewForm.partOf",{title:ke(this.hass,this.index,e)})}</span></div>`:this.editing||this.index.readOnly?u:this._with?l`<div class="card">
      <div class="row">
        <h3 class="grow">${i("reviewForm.with")}</h3>
        <button class="link" @click=${()=>this._with=!1}>${i("reviewForm.justMe")}</button>
      </div>
      <p class="muted hint">${i("reviewForm.withHint")}</p>
      <vitola-gathering-people
        .hass=${this.hass}
        .index=${this.index}
        .users=${this._users}
        .me=${this.hass.user?.id}
        .lines=${this._people}
        .taken=${this.holdingId?[this.holdingId]:[]}
        @lines-changed=${t=>this._people=t.detail}
      ></vitola-gathering-people>
    </div>`:l`<button class="with" @click=${()=>{this._with=!0,this._people.length||(this._people=[Or()])}}>${i("reviewForm.smokingWithOthers")}</button>`}renderStick(){let e=this.editing?this.index.reviews.get(this.route.id):void 0;if(e&&xe(e))return l`<div class="card">
        <h2>${i("blind.hiddenName",{number:e.blind.number})}</h2>
        <span class="muted">${i("blind.formHint")}</span>
      </div>`;if(this.editing||this.route.purchaseId||this.route.cigarId){let n=this.index.cigars.get(this._v.cigar_id??"");return l`<div class="card">
        <h2>${b(n)}</h2>
        ${this.route.purchaseId?l`<span class="muted">${i("reviewForm.alreadyTaken")}</span>`:u}
        ${this.route.cigarId?l`<span class="muted">${i("reviewForm.notFromYourHumidors")}</span>`:u}
        ${this.route.cigarId?this.renderStartNow():u}
      </div>`}if(this.route.holdingId){let n=this.index.holdings.get(this.route.holdingId);return n?l`<div class="card">
        <h2>${b(this.index.cigarOf(n))}</h2>
        <span class="muted">${i("reviewForm.holdingNote",{where:this.holdingText(n.id,!1)})}</span>
        ${this.renderStartNow()}
      </div>`:l`<div class="card error-box">${i("reviewForm.goneShort")}</div>`}let t=[...this.index.data.holdings].sort((n,a)=>b(this.index.cigarOf(n)).localeCompare(b(this.index.cigarOf(a)))),s=[...this.index.data.cigars].sort((n,a)=>b(n).localeCompare(b(a)));return l`<div class="card">
      <h3>${i("reviewForm.whatSmoking")}</h3>
      <label class="field">
        <select
          @change=${n=>{this._source=n.target.value,this.fetchConditions()}}
        >
          <option value="" ?selected=${!this._source} disabled>${i("reviewForm.pickCigar")}</option>
          ${t.length?l`<optgroup label=${i("reviewForm.fromMyHumidors")}>
                ${t.map(n=>l`<option value=${"h:"+n.id} ?selected=${this._source==="h:"+n.id}>${this.holdingText(n.id,!0)}</option>`)}
              </optgroup>`:u}
          <optgroup label=${i("reviewForm.notFromMyHumidors")}>
            ${s.map(n=>l`<option value=${"c:"+n.id} ?selected=${this._source==="c:"+n.id}>${b(n)}</option>`)}
            <option value=${fe} ?selected=${this._source===fe}>${i("reviewForm.newCigar")}</option>
          </optgroup>
        </select>
      </label>
      ${this.holdingId?l`<span class="muted">${i("reviewForm.oneStickOut")}</span>`:u}
      ${this._source.startsWith("c:")?l`<span class="muted">${i("reviewForm.stockUnchanged")}</span>`:u}
      ${this._source===fe?l`<vitola-cigar-fields
            scan
            .hass=${this.hass}
            .values=${this._newCigar}
            @use-cigar=${n=>{this._source="c:"+n.detail,this.fetchConditions()}}
            @change=${n=>this._newCigar=n.target.values}
          ></vitola-cigar-fields>`:u}
      ${this.cigarId||this._source===fe?this.renderStartNow():u}
    </div>`}renderStartNow(){if(this.route.gatheringId||this._with)return u;let e=this.index.sessionsFor(this.hass.user?.id).find(t=>t.smoked_by===this.hass.user?.id);return e?l`<div class="row start-now">
        <span class="grow muted">${i("reviewForm.smokeGoing",{cigar:b(this.index.cigars.get(e.cigar_id))})}</span>
        <button @click=${()=>_(this,{view:"smoke",id:e.id})}>${i("reviewForm.openIt")}</button>
      </div>`:l`<div class="row start-now">
      <span class="grow muted">${i("reviewForm.lightingNow")}</span>
      <button ?disabled=${this._busy} @click=${this.startNow}>${i("reviewForm.startSmoke")}</button>
    </div>
    ${this._startError?l`<div class="error-box">${this._startError}</div>`:u}`}holdingText(e,t){let s=this.index.holdings.get(e),a=[this.index.humidors.get(s.humidor_id)?.name,_e(s.shelf,s.compartment)].filter(Boolean).join(" \xB7 ");return t?`${b(this.index.cigarOf(s))} \u2014 ${a} (${s.quantity})`:a}conditionsNote(e){if(!e)return l`<p class="muted">${i("reviewForm.noPlace")}</p>`;if(!e.is_home){let n=(this._v.setting??e.setting)!=="indoor";return Object.values(this._v.conditions).some(d=>d.source==="open-meteo")?l`<p class="muted">${i("reviewForm.weatherBefore")}<a href="https://open-meteo.com/" target="_blank" rel="noreferrer">Open-Meteo.com</a>${i("reviewForm.weatherAfter")}</p>`:n?this.index.settings.online_weather?e.latitude==null||e.longitude==null?l`<p class="muted">${i("reviewForm.addCoordinates",{place:e.name})}</p>`:this._fetched&&!this._fetching?l`<p class="muted">${i("reviewForm.noOpenMeteo")}</p>`:u:l`<p class="muted">${i("reviewForm.turnOnWeather")}</p>`:l`<p class="muted">${i("reviewForm.indoorsAway")}</p>`}let t=this._v.setting&&this._v.setting!=="indoor",s=[];return!e.temperature_entity&&!e.humidity_entity&&!pn.some(n=>e[`${n}_entity`])&&!(t&&this.index.settings.weather_entity)&&s.push(t?i("reviewForm.linkSensorsOutdoor",{place:e.name}):i("reviewForm.linkSensors",{place:e.name})),this.index.data.recorder||s.push(i("reviewForm.recorderOff")),s.length?l`<p class="muted">${s.join(" ")}</p>`:u}renderThird(e){return ds(this.index,this._v.thirds[e],t=>this.setThird(e,t))}text(e,t,s=""){return l`<label class="field">
      ${t}
      <input .value=${this._v[e]} placeholder=${s} @input=${n=>this.set(e,n.target.value)} />
    </label>`}async saveGathering(e){let{people:t,error:s}=Yt(this._people,Number(this.index.settings.score_scale));if(s)throw new Error(s);let{started_at:n,place_id:a,setting:d,conditions:c,occasion:h,...p}=e,m=this._fetched?nr(c):{},g=await G.log(this.hass,{started_at:n,place_id:a,setting:d,title:h,conditions:m},{review:{...p,occasion:h,...this._fetched?{conditions:c}:{}},holding_id:this.holdingId,new_cigar:this._source===fe?this._newCigar:void 0},t,!this._fetched);_(this,{view:"gathering",id:g.id},!0)}static{this.styles=[C,hs,$`
      h3 {
        margin-top: 0;
      }
      .started {
        grid-column: span 2;
      }
      .start-now {
        margin-top: 12px;
        padding-top: 12px;
        border-top: 1px solid var(--divider-color);
      }
      .note {
        border-color: var(--warning-color, #ffa600);
      }
      @media (max-width: 450px) {
        .started {
          grid-column: 1 / -1;
        }
      }
      .source {
        font-size: 12px;
        color: var(--secondary-text-color);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .score-row {
        display: flex;
        align-items: center;
        gap: 12px;
      }
      .score-row input[type="range"] {
        flex: 1;
        padding: 0;
        border: none;
        background: none;
        accent-color: var(--primary-color);
      }
      .score-row input.unset {
        opacity: 0.4;
      }
      .score-box {
        width: 80px;
        font-size: 22px;
        text-align: center;
      }
      .check {
        display: flex;
        align-items: center;
        gap: 8px;
        margin: 14px 0 12px;
      }
      .check input {
        width: 20px;
        height: 20px;
      }
      details summary {
        list-style: none;
        cursor: pointer;
      }
      details summary::-webkit-details-marker {
        display: none;
      }
      details summary h3::after {
        content: " ▸";
      }
      details[open] summary h3::after {
        content: " ▾";
      }
      details:not([open]) summary h3 {
        margin-bottom: 0;
      }
      .actions .grow {
        flex: 1;
      }
      button.with {
        width: 100%;
        margin-bottom: 12px;
      }
    `]}};x("vitola-review-form",mn);var Eu=["review.draw1","review.draw2","review.draw3","review.draw4","review.draw5"],Hu=["review.strength1","review.strength2","review.strength3","review.strength4","review.strength5"],Lu=["review.body1","review.body2","review.body3","review.body4","review.body5"];function Mu(o){return o==="yes"?i("review.buyAgainYes"):o==="maybe"?i("review.buyAgainMaybe"):o==="no"?i("review.buyAgainNo"):i("review.buyAgainOther",{value:o})}var gn=class extends k{constructor(){super(...arguments);this._error="";this._users=[];this.startGathering=async e=>{try{let t=await G.fromReview(this.hass,e.id);_(this,{view:"gathering-form",id:t.id})}catch(t){this._error=w(t)}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},reviewId:{attribute:!1},_error:{state:!0},_users:{state:!0}}}connectedCallback(){super.connectedCallback(),G.users(this.hass).then(e=>this._users=e).catch(()=>{})}render(){let e=this.index.reviews.get(this.reviewId);if(!e)return l`<div class="card">${i("review.deleted")}</div>`;let t=this.index.cigars.get(e.cigar_id??""),s=xe(e),n=e.place_id?this.index.places.get(e.place_id):void 0,a=e.humidor_id?this.index.humidors.get(e.humidor_id):void 0,d=this.index.settings,c=[ce(this.hass,e.started_at),e.duration_min?i("review.duration",{minutes:e.duration_min}):""],h=[n?.name,e.setting&&n?.setting!==e.setting?P("setting",e.setting).toLowerCase():""],p=[[i("reviewForm.occasion"),e.occasion],[i("reviewForm.drink"),[e.pairing_drink,e.pairing_notes].filter(Boolean).join(" \xB7 ")],[i("reviewForm.cut"),P("cut",e.cut)],[i("reviewForm.light"),P("light",e.light)],[i("review.from"),a?a.name:""],[i("reviewForm.aroma"),e.aroma],[i("reviewForm.retrohale"),e.retrohale],[i("reviewForm.finish"),e.finish]].filter(([,N])=>N),m=[[i("reviewForm.draw"),e.draw?i(Eu[e.draw-1]):""],[i("reviewForm.burn"),P("burn",e.burn)],[i("reviewForm.ash"),[P("ashFirmness",e.ash_firmness),e.ash_color,e.ash_hold?i("review.ashHeld",{hold:e.ash_hold}):""].filter(Boolean).join(", ")],[i("reviewForm.wrapper"),e.wrapper_condition]].filter(([,N])=>N),g=Object.entries(e.conditions).filter(([N,F])=>At.includes(N)&&Te(N,F)),f=this.index.canEditReview(e,this.hass.user?.id),[y,...R]=e.photo_ids,M=e.score!=null?l`<span class="score big" slot=${y?"corner":u}>${J(d,e.score)}</span>`:u;return l`
      <div class="card">
        ${y?l`<vitola-hero .hass=${this.hass} .photoIds=${[y]}>${M}</vitola-hero>`:u}
        <div class="row top">
          <div class="grow">
            <h2>${s||!e.cigar_id?i("blind.hiddenName",{number:e.blind?.number??0}):l`<a class="plain" href="#" @click=${N=>this.go(N,e.cigar_id)}>${b(t)}</a>`}</h2>
            ${s?l`<div class="muted">${i("blind.formHint")}</div>`:u}
            <div class="muted">${c.filter(Boolean).join(" \xB7 ")}</div>
            <div class="muted">${h.filter(Boolean).join(", ")}</div>
            ${e.smoked_by?l`<div class="muted">${i("review.smokedBy",{name:ae(this._users,e.smoked_by,this.hass.user?.id)})}</div>`:u}
            ${this.renderWith(e)}
          </div>
          ${y?u:M}
        </div>
        ${R.length?l`<vitola-photos class="more" .hass=${this.hass} .photoIds=${R}></vitola-photos>`:u}
        <div class="row wrap tags">
          ${f?l`<button class="link fav" aria-pressed=${e.favorite?"true":"false"} @click=${()=>this.toggleFavorite(e)}>
                <span class=${e.favorite?"star":"muted"}>${e.favorite?"\u2605":"\u2606"}</span> ${i("reviewForm.favorite")}
              </button>`:e.favorite?l`<span class="chip"><span class="star">★</span> ${i("reviewForm.favorite")}</span>`:u}
          ${e.blind&&!s?l`<span class="chip">${i("blind.chip",{number:e.blind.number})}</span>`:u}
          ${e.would_buy_again?l`<span class="chip">${Mu(e.would_buy_again)}</span>`:u}
          ${e.tags.map(N=>l`<span class="chip">${N}</span>`)}
        </div>
        ${e.summary?l`<p class="summary">${e.summary}</p>`:u}
        ${e.would_buy_again==="yes"&&e.cigar_id?l`<vitola-wishlist-toggle class="wish" offer .hass=${this.hass} .index=${this.index} .cigarId=${e.cigar_id}></vitola-wishlist-toggle>`:u}
      </div>

      ${this._error?l`<div class="error-box">${this._error}</div>`:u}
      ${e.live?.auto_closed&&e.duration_min==null&&f?l`<div class="card">${i("review.autoClosed")} <a href="#" @click=${N=>{N.preventDefault(),_(this,{view:"review-form",id:e.id})}}>${i("review.autoClosedLink")}</a>${i("review.autoClosedAfter")}</div>`:u}

      ${ve.some(N=>this.hasThird(e,N))?l`<div class="card">
            ${ve.filter(N=>this.hasThird(e,N)).map(N=>{let F=e.thirds[N],T=[F.strength?i("review.strength",{level:i(Hu[F.strength-1])}):"",F.body?i("review.body",{level:i(Lu[F.body-1])}):""],I=N==="second"?e.live?.second_at:N==="final"?e.live?.final_at:null;return l`<div class="third">
                <h3>${je(N)}${I?l` <span class="since">· ${i("review.thirdFrom",{time:new Date(I).toLocaleTimeString(this.hass.locale?.language||this.hass.language,{hour:"numeric",minute:"2-digit"})})}</span>`:u}</h3>
                <div class="flavors">
                  ${[...F.flavors].sort((O,A)=>A.intensity-O.intensity).map(O=>l`<span class="flavor level-${O.intensity}">${se(O.tag)}</span>`)}
                </div>
                ${T.some(Boolean)?l`<div class="muted">${T.filter(Boolean).join(" \xB7 ")}</div>`:u}
                ${F.notes?l`<p class="notes">${F.notes}</p>`:u}
              </div>`})}
          </div>`:u}

      ${p.length||m.length?l`<div class="card">
            ${p.length?l`<dl>${p.map(([N,F])=>l`<dt>${N}</dt><dd>${F}</dd>`)}</dl>`:u}
            ${m.length?l`<h3>${i("reviewForm.construction")}</h3>
                  <dl>${m.map(([N,F])=>l`<dt>${N}</dt><dd>${F}</dd>`)}</dl>`:u}
          </div>`:u}

      ${g.length?l`<div class="card">
            <h3>${i("reviewForm.conditions")}</h3>
            <dl>
              ${g.map(([N,F])=>l`<dt>${Nt(N)}</dt>
                  <dd>${Te(N,F)}${F.source==="manual"?l` <span class="muted">${i("review.typed")}</span>`:u}</dd>`)}
            </dl>
          </div>`:u}

      <div class="actions">
        ${s?u:l`<button class="link" @click=${()=>_(this,{view:"share",reviewId:e.id})}>${i("review.share")}</button>`}
        ${!e.gathering_id&&!this.index.readOnly?l`<button @click=${()=>this.startGathering(e)}>${i("reviewForm.smokingWithOthers")}</button>`:u}
        ${f?l`<button class="primary" @click=${()=>_(this,{view:"review-form",id:e.id})}>${i("common.edit")}</button>`:u}
      </div>
    `}renderWith(e){let t=ie(this.index,e.gathering_id);if(!t)return u;let s=Ga(this.index,this._users,e,this.hass.user?.id);return l`<div class="muted">
      <a href="#" @click=${n=>{n.preventDefault(),_(this,{view:"gathering",id:t.id})}}>${ke(this.hass,this.index,t)}</a>${s.length?l`, ${i("review.withOthers",{names:We(s)})}`:u}
    </div>`}hasThird(e,t){let s=e.thirds[t];return!!(s.flavors.length||s.strength||s.body||s.notes)}go(e,t){e.preventDefault(),_(this,{view:"cigar",id:t})}async toggleFavorite(e){try{await E.update(this.hass,"review",e.id,{favorite:!e.favorite})}catch(t){this._error=w(t)}}static{this.styles=[C,$`
      .since {
        text-transform: none;
        letter-spacing: 0;
        font-weight: 400;
      }
      .top {
        align-items: flex-start;
      }
      .card > h3:first-child {
        margin-top: 0;
      }
      .score.big {
        font-size: 24px;
        padding: 6px 12px;
        border-radius: 14px;
      }
      a.plain {
        color: inherit;
        text-decoration: none;
      }
      .tags {
        margin-top: 8px;
      }
      .more {
        display: block;
        margin-top: 10px;
      }
      vitola-hero .score {
        box-shadow: 0 0 0 2px rgba(0, 0, 0, 0.25);
      }
      .wish {
        display: block;
        margin-top: 12px;
        padding-top: 12px;
        border-top: 1px solid var(--divider-color);
      }
      .fav {
        color: var(--primary-text-color);
        padding-left: 0;
      }
      .summary,
      .notes {
        white-space: pre-wrap;
      }
      .third + .third {
        border-top: 1px solid var(--divider-color);
        margin-top: 12px;
      }
      .third h3 {
        margin-top: 12px;
      }
      .third:first-child h3 {
        margin-top: 0;
      }
      .flavors {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        margin-bottom: 6px;
      }
      .flavor {
        font-size: 13px;
        padding: 2px 10px;
        border-radius: 12px;
        border: 1px solid var(--primary-color);
      }
      .flavor.level-2 {
        background: rgba(var(--rgb-primary-color, 3, 169, 244), 0.35);
      }
      .flavor.level-3 {
        background: var(--primary-color);
        color: var(--text-primary-color, #fff);
      }
      dl {
        display: grid;
        grid-template-columns: max-content 1fr;
        gap: 4px 16px;
        margin: 0;
      }
      dt {
        color: var(--secondary-text-color);
      }
      dd {
        margin: 0;
      }
    `]}};x("vitola-review-view",gn);var fn="",vn=class extends k{constructor(){super(...arguments);this._error=""}static{this.properties={hass:{attribute:!1},settings:{attribute:!1},_status:{state:!0},_error:{state:!0}}}willUpdate(e){e.has("settings")&&E.bandScanStatus(this.hass).then(t=>this._status=t).catch(()=>this._status=void 0)}async save(e){this._error="";try{await E.settings(this.hass,e)}catch(t){this._error=w(t)}}needed(e){switch(e.reason){case"no_ai_task":case"no_entity":return i("bandScan.needsEntity");case"entity_missing":return i("bandScan.entityMissing");case"pick_entity":return i("bandScan.pickEntity");default:return""}}render(){let e=this.settings,t=this._status,s=e.band_scan??!0,n=t?.entities??[],a=e.band_scan_entity??fn,d=t?this.needed(t):"";return l`<div class="card">
      <h3>${i("bandScan.title")}</h3>
      <label class="check">
        <input
          type="checkbox"
          .checked=${s}
          @change=${c=>this.save({band_scan:c.target.checked})}
        />
        ${i("bandScan.showToggle")}
      </label>
      ${n.length?l`<div class="fields">
            <label class="field">
              ${i("bandScan.entity")}
              <select
                @change=${c=>this.save({band_scan_entity:c.target.value||null})}
              >
                <option value=${fn} ?selected=${a===fn}>${i("bandScan.haDefault")}</option>
                ${n.map(c=>l`<option value=${c.entity_id} ?selected=${a===c.entity_id}>${c.name}</option>`)}
                ${a&&!n.some(c=>c.entity_id===a)?l`<option value=${a} selected>${i("bandScan.missing",{entity:a})}</option>`:u}
              </select>
            </label>
          </div>`:u}
      ${s&&d?l`<p>${d}</p>`:u}
      <p class="muted">${i("bandScan.privacy")}</p>
      ${this._error?l`<div class="error-box">${this._error}</div>`:u}
    </div>`}static{this.styles=[C,$`
      :host {
        display: block;
      }
      h3 {
        margin-top: 0;
      }
      .check {
        display: flex;
        align-items: center;
        gap: 8px;
      }
      .check input {
        width: 20px;
        height: 20px;
        flex: none;
      }
    `]}};x("vitola-band-scan-settings",vn);var Pt={status:o=>o.callWS({type:"vitola/restore/status"}),start:o=>o.callWS({type:"vitola/restore/start"}),preview:(o,r)=>o.callWS({type:"vitola/restore/preview",session:r}),apply:(o,r,e)=>o.callWS({type:"vitola/restore/apply",session:r,mine:e}),cancel:(o,r)=>o.callWS({type:"vitola/restore/cancel",session:r})};var _n=class extends k{constructor(){super(...arguments);this._step="idle";this._sent=0;this._total=0;this._problems=[];this._mine={};this._error=""}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_status:{state:!0},_step:{state:!0},_sent:{state:!0},_total:{state:!0},_problems:{state:!0},_preview:{state:!0},_mine:{state:!0},_error:{state:!0}}}updated(e){e.has("index")&&this._step==="idle"&&this.loadStatus()}disconnectedCallback(){super.disconnectedCallback(),this._session&&this._step!=="done"&&Pt.cancel(this.hass,this._session).catch(()=>{})}async loadStatus(){try{this._status=await Pt.status(this.hass)}catch(e){this._error=w(e)}}async pick(e){let t=e.target,s=t.files?.[0];if(t.value="",!!s){this._error="",this._problems=[],this._step="upload",this._total=s.size,this._sent=0;try{this._session=(await Pt.start(this.hass)).session,await E.importFile(this.hass,this._session,s,a=>this._sent=a),this._step="checking";let n=await Pt.preview(this.hass,this._session);if(!n.ok){this._session=void 0,this._problems=n.problems,this._step="refused";return}this._preview=n.preview,this._mine={},this._step="preview"}catch(n){this._error=w(n),this._step="idle"}}}async restore(){if(!this._session)return;this._error="",this._step="restoring";let e=Object.entries(this._mine).filter(([,t])=>t).map(([t])=>t);try{await Pt.apply(this.hass,this._session,e),this._session=void 0,this._step="done",await this.loadStatus()}catch(t){this._session=void 0,this._error=w(t),this._step="idle",await this.loadStatus()}}async cancel(){this._session&&await Pt.cancel(this.hass,this._session).catch(()=>{}),this._session=void 0,this._step="idle",this._preview=void 0,this._problems=[],await this.loadStatus()}renderRestored(){let e=this._status?.restored;if(!e)return u;let t={when:ce(this.hass,e.restored_at),exported:e.exported_at?ce(this.hass,e.exported_at):"",version:e.vitola_version??""},s=e.exported_at?e.vitola_version?i("restore.restoredFromBy",t):i("restore.restoredFrom",t):e.vitola_version?i("restore.restoredBy",t):i("restore.restored",t);return l`<p class="muted">${s}</p>`}renderPick(){let e=this._status;return e?e.available?l`
      <p class="muted">${i("restore.pickText")}</p>
      <label class="file">
        <input type="file" accept=".zip,application/zip" @change=${this.pick} />
        <span class="button">${i("restore.pickZip")}</span>
      </label>
    `:l`<p class="muted">${i("restore.notEmpty",{reasons:e.reasons.map(le).join(", ")})}</p>`:u}renderPreview(e){let t=[],s=a=>t.push(l`<li>${a}</li>`);e.migrated&&s(i("restore.migrated",{schema:e.schema_version})),e.smokes_closed&&s(i("restore.smokesClosed",{count:e.smokes_closed})),e.photos_dropped&&s(i("restore.photosDropped",{count:e.photos_dropped})),e.thumbnails_made&&s(i("restore.thumbnailsMade",{count:e.thumbnails_made})),e.files_ignored&&s(i("restore.filesIgnored",{count:e.files_ignored})),e.photos_attached&&s(i("restore.photosAttached",{count:e.photos_attached}));for(let a of e.links_cleared)s(i("restore.linkCleared",{link:le(a)}));for(let a of e.settings_links_gone)s(i("restore.settingsLinkGone",{link:le(a)}));let n={when:e.exported_at?ce(this.hass,e.exported_at):"",version:e.vitola_version??""};return l`
      <p>
        ${e.exported_at?e.vitola_version?i("restore.exportedBy",n):i("restore.exported",n):e.vitola_version?i("restore.anExportBy",n):i("restore.anExport")}
      </p>
      <ul class="counts">
        ${e.count_text.map(a=>l`<li>${le(a)}</li>`)}
        <li>${i("restore.sticksInStock",{count:e.sticks})}</li>
        ${e.settings_changed?l`<li>${i("restore.yourSettings")}</li>`:u}
      </ul>
      ${t.length?l`<ul class="notes">${t}</ul>`:u}
      ${e.entities_not_found.length?l`<h4>${i("restore.notFoundTitle")}</h4>
            <p class="muted">${i("restore.notFoundText")}</p>
            <ul class="notes">
              ${e.entities_not_found.map(a=>l`<li>${le(a.where)}: <code>${a.entity_id}</code></li>`)}
            </ul>`:u}
      ${e.unknown_users.length?l`<h4>${i("restore.peopleTitle")}</h4>
            <p class="muted">${i("restore.peopleText")}</p>
            ${e.unknown_users.map((a,d)=>l`<label class="check">
                <input type="checkbox" .checked=${!!this._mine[a.user_id]}
                  @change=${c=>this._mine={...this._mine,[a.user_id]:c.target.checked}} />
                ${e.unknown_users.length>1?i("restore.personWasMe",{n:d+1,count:a.records}):i("restore.thePersonWasMe",{count:a.records})}${this.hass.user?` (${this.hass.user.name})`:""}
              </label>`)}`:u}
      <p class="muted">${i("restore.noUndo")}</p>
      <div class="row wrap">
        <button class="primary" ?disabled=${this._step==="restoring"} @click=${this.restore}>
          ${this._step==="restoring"?i("restore.restoring"):i("restore.restore")}
        </button>
        <button ?disabled=${this._step==="restoring"} @click=${this.cancel}>${i("common.cancel")}</button>
      </div>
    `}renderBody(){switch(this._step){case"idle":return this.renderPick();case"upload":{let e=this._total?Math.round(this._sent/this._total*100):0;return l`<p>${i("restore.sending",{pct:e})}</p><progress max="100" value=${e}></progress>`}case"checking":return l`<p>${i("restore.checking")}</p><progress></progress>`;case"refused":return l`<div class="error-box">
            <strong>${i("restore.refused")}</strong>
            <ul>${this._problems.map(e=>l`<li>${le(e)}</li>`)}</ul>
          </div>
          <button @click=${this.cancel}>${i("restore.pickAnother")}</button>`;case"preview":case"restoring":return this._preview?this.renderPreview(this._preview):u;case"done":return l`<p class="ok">${i("restore.done")}</p>`}}render(){return l`<div class="card">
      <h3>${i("restore.title")}</h3>
      ${this._error?l`<div class="error-box">${this._error}</div>`:u}
      ${this.renderRestored()} ${this.renderBody()}
    </div>`}static{this.styles=[C,$`
      h3 {
        margin-top: 0;
      }
      h4 {
        margin: 14px 0 4px;
      }
      progress {
        width: 100%;
      }
      ul {
        margin: 6px 0;
        padding-left: 20px;
      }
      ul.counts {
        list-style: none;
        padding: 0;
        display: flex;
        flex-wrap: wrap;
        gap: 4px 14px;
      }
      .notes li {
        margin: 4px 0;
      }
      code {
        word-break: break-all;
      }
      .error-box ul {
        margin-bottom: 0;
      }
      .error-box li {
        overflow-wrap: anywhere;
      }
      .check {
        display: flex;
        align-items: center;
        gap: 8px;
        margin: 6px 0;
      }
      .check input {
        width: 20px;
        height: 20px;
        flex: none;
      }
      .file input {
        position: absolute;
        width: 1px;
        height: 1px;
        opacity: 0;
      }
      .file .button {
        display: inline-block;
        font-size: 14px;
        font-weight: 500;
        border-radius: 18px;
        padding: 8px 16px;
        cursor: pointer;
        background: var(--primary-color);
        color: var(--text-primary-color, #fff);
      }
      .file input:focus-visible + .button {
        outline: 2px solid var(--primary-color);
        outline-offset: 2px;
      }
    `]}};x("vitola-restore-card",_n);var bn=class extends k{constructor(){super(...arguments);this._open="";this._name="";this._into="";this._error="";this._busy=!1}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_open:{state:!0},_name:{state:!0},_into:{state:!0},_error:{state:!0},_busy:{state:!0}}}render(){let e=jt(this.index);return l`<div class="card">
      <h3>${i("gathering.guests")}</h3>
      <p class="muted">${i("gathering.guestsIntro")}</p>
      ${e.length?e.map(t=>this.renderGuest(t,e)):l`<p class="muted">${i("gathering.guestsNone")}</p>`}
      ${this._error?l`<div class="error-box">${this._error}</div>`:u}
    </div>`}renderGuest(e,t){let s=Be(this.index).filter(a=>a.people.some(d=>d.guest_id===e.id)).length;if(this._open!==e.id)return l`<div class="line" @click=${()=>{this._open=e.id,this._name=e.name,this._into="",this._error=""}}>
        <span class="grow">${e.name}</span>
        <span class="muted">${i("gathering.times",{count:s})}</span>
      </div>`;let n=t.filter(a=>a.id!==e.id);return l`<div class="edit">
      <div class="row">
        <input class="grow" aria-label=${i("gathering.name")} .value=${this._name} @input=${a=>this._name=a.target.value} />
        <button ?disabled=${this._busy||!this._name.trim()||this._name.trim()===e.name} @click=${()=>this.run(()=>G.renameGuest(this.hass,e.id,this._name))}>${i("gathering.rename")}</button>
      </div>
      ${n.length?l`<div class="row">
            <select class="grow" aria-label=${i("gathering.samePersonAs")} @change=${a=>this._into=a.target.value}>
              <option value="" ?selected=${!this._into}>${i("gathering.samePersonAsPick")}</option>
              ${n.map(a=>l`<option value=${a.id} ?selected=${this._into===a.id}>${a.name}</option>`)}
            </select>
            <button ?disabled=${this._busy||!this._into} @click=${()=>this.run(()=>G.mergeGuest(this.hass,e.id,this._into))}>${i("gathering.merge")}</button>
          </div>`:u}
      <div class="row">
        <button class="danger" ?disabled=${this._busy} @click=${()=>{confirm(i("gathering.confirmForget",{name:e.name}))&&this.run(()=>G.forgetGuest(this.hass,e.id))}}>${i("gathering.forgetName")}</button>
        <span class="grow"></span>
        <button class="link" @click=${()=>this._open=""}>${i("common.done")}</button>
      </div>
    </div>`}async run(e){this._busy=!0,this._error="";try{await e(),this._open=""}catch(t){this._error=w(t)}finally{this._busy=!1}}static{this.styles=[C,$`
      .card > h3:first-child {
        margin-top: 0;
      }
      .line {
        display: flex;
        gap: 8px;
        padding: 10px 0;
        border-top: 1px solid var(--divider-color);
        cursor: pointer;
      }
      .edit {
        display: flex;
        flex-direction: column;
        gap: 8px;
        padding: 10px 0;
        border-top: 1px solid var(--divider-color);
      }
    `]}};x("vitola-guest-list",bn);var Ru=["100","10","5"],Au={100:"settings.scale100",10:"settings.scale10",5:"settings.scale5"},yn=class extends k{constructor(){super(...arguments);this._flavor="";this._error="";this._users=[];this.addFlavor=e=>{e.preventDefault();let t=this._flavor.trim().toLowerCase(),s=this.index.settings.custom_flavors,n=Object.values(this.index.data.flavor_wheel).flat();if(!t||s.includes(t)||n.includes(t)){this._flavor="";return}this._flavor="",this.save({custom_flavors:[...s,t]})}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_flavor:{state:!0},_error:{state:!0},_users:{state:!0}}}connectedCallback(){super.connectedCallback(),this.index?.data.access?.admin&&G.users(this.hass).then(e=>this._users=e).catch(()=>{})}async save(e){this._error="";try{await E.settings(this.hass,e)}catch(t){this._error=w(t)}}async download(e){this._error="";try{await E.download(this.hass,e)}catch(t){this._error=w(t)}}async undo(e){if(confirm(i("settings.importUndoConfirm"))){this._error="";try{await E.importUndo(this.hass,e)}catch(t){this._error=w(t)}}}renderImports(){let e=[...this.index.data.imports??[]].sort((t,s)=>s.created_at.localeCompare(t.created_at));return l`<div class="card">
      <div class="row title-row">
        <h3 class="grow">${i("settings.importTitle")}</h3>
        <button class="link" @click=${()=>_(this,{view:"import-csv"})}>${i("settings.importFromCsv")}</button>
        <button class="link" @click=${()=>_(this,{view:"import"})}>${i("settings.importFrom")}</button>
      </div>
      <p class="muted">${i("settings.importText")}</p>
      ${e.map(t=>{let s=t.counts;return l`<div class="line static">
          <span class="grow">
            ${ce(this.hass,t.created_at)}
            <span class="muted">· ${t.source==="csv"?i("settings.importSourceCsv"):i("settings.importSourceMyHumidor")}</span>
            <span class="muted">· ${i("settings.importCounts",{cigars:s.cigars,sticks:s.sticks,reviews:s.reviews})}</span>
          </span>
          ${t.undone_at?l`<span class="muted">${i("settings.undone")}</span>`:l`<button class="link danger" @click=${()=>this.undo(t.id)}>${i("settings.undo")}</button>`}
        </div>`})}
    </div>`}renderAccess(){if(!this.index.data.access?.admin)return u;let e=this.index.settings.read_only_users??[],t=(n,a)=>this.save({read_only_users:a?[...e.filter(d=>d!==n),n]:e.filter(d=>d!==n)}),s=[...this._users].sort((n,a)=>n.name.localeCompare(a.name));return l`<div class="card">
      <h3>${i("access.settingsTitle")}</h3>
      <p class="muted">${i("access.settingsText")}</p>
      ${s.map(n=>l`<div class="line static">
          <span class="grow">${n.name||n.id}</span>
          ${n.admin?l`<span class="muted">${i("access.admin")}</span>`:l`<label class="check">
                <input
                  type="checkbox"
                  aria-label=${i("access.readOnlyAria",{name:n.name||n.id})}
                  .checked=${e.includes(n.id)}
                  @change=${a=>t(n.id,a.target.checked)}
                />
                ${i("access.readOnly")}
              </label>`}
        </div>`)}
    </div>`}renderReadOnly(){return l`
      ${this._error?l`<div class="error-box">${this._error}</div>`:u}
      ${Fi()}
      ${this.renderExport()}
    `}renderExport(){return l`<div class="card">
      <h3>${i("settings.exportTitle")}</h3>
      <p class="muted">${i("settings.exportText")}</p>
      <div class="row wrap">
        <button @click=${()=>this.download("zip")}>${i("settings.exportZip")}</button>
        <button @click=${()=>this.download("zip-no-photos")}>${i("settings.exportNoPhotos")}</button>
        <button @click=${()=>this.download("stock.csv")}>${i("settings.exportStock")}</button>
        <button @click=${()=>this.download("journal.csv")}>${i("settings.exportJournal")}</button>
        <button @click=${()=>_(this,{view:"print"})}>${i("settings.printList")}</button>
      </div>
    </div>`}render(){if(this.index.readOnly)return this.renderReadOnly();let e=this.index.settings;return l`
      ${this._error?l`<div class="error-box">${this._error}</div>`:u}

      ${this.renderAccess()}

      <div class="card">
        <h3>${i("settings.scoreTitle")}</h3>
        ${B(Ru,e.score_scale,t=>t&&this.save({score_scale:t}),{clearable:!1,label:t=>i(Au[t])})}
        <p class="muted">${i("settings.scoreText")}</p>
      </div>

      <div class="card">
        <h3>${i("settings.restTitle")}</h3>
        <div class="fields">
          ${rt(i("settings.restGoal"),{amount:e.default_aging_goal==null?"":String(e.default_aging_goal),unit:e.default_aging_goal_unit??"weeks"},(t,s)=>{let n=Fe(t,s);this.save({default_aging_goal:n.aging_goal,default_aging_goal_unit:n.aging_goal_unit})})}
        </div>
        <p class="muted">${i("settings.restText")}</p>
      </div>

      <div class="card">
        <h3>${i("settings.smokeByTitle")}</h3>
        <div class="fields">
          ${ot(i("settings.smokeWithin"),nt({smoke_window:e.default_smoke_window,smoke_window_unit:e.default_smoke_window_unit}),t=>{let s=De(t);this.save({default_smoke_window:s.smoke_window,default_smoke_window_unit:s.smoke_window_unit})},"")}
        </div>
        <p class="muted">${i("settings.smokeByText")}</p>
      </div>

      <div class="card">
        <h3>${i("settings.weatherHomeTitle")}</h3>
        <div class="fields">
          ${mt(this.hass,i("settings.weatherEntity"),e.weather_entity,t=>t.startsWith("weather."),t=>this.save({weather_entity:t}))}
        </div>
        <p class="muted">${i("settings.weatherHomeText")}</p>
      </div>

      <div class="card">
        <h3>${i("settings.weatherAwayTitle")}</h3>
        <label class="check">
          <input
            type="checkbox"
            .checked=${!!e.online_weather}
            @change=${t=>this.save({online_weather:t.target.checked})}
          />
          ${i("settings.weatherAwayCheck")}
        </label>
        <p class="muted">${i("settings.weatherAwayText")}</p>
      </div>

      <div class="card">
        <h3>${i("where.settingsTitle")}</h3>
        <label class="check">
          <input
            type="checkbox"
            .checked=${!!e.use_location}
            @change=${t=>this.save({use_location:t.target.checked})}
          />
          ${i("where.settingsCheck")}
        </label>
        <p class="muted">${i("where.settingsText")}</p>
      </div>

      <vitola-band-scan-settings .hass=${this.hass} .settings=${e}></vitola-band-scan-settings>

      <div class="card">
        <h3>${i("settings.calendarTitle")}</h3>
        <label class="check">
          <input
            type="checkbox"
            .checked=${!!e.calendar_smokes}
            @change=${t=>this.save({calendar_smokes:t.target.checked})}
          />
          ${i("settings.calendarCheck")}
        </label>
        <p class="muted">${i("settings.calendarText")}</p>
      </div>

      <div class="card">
        <div class="row">
          <h3 class="grow">${i("settings.labelsTitle")}</h3>
          <button class="link" @click=${()=>_(this,{view:"labels"})}>${i("settings.open")}</button>
        </div>
        <p class="muted">${i("settings.labelsText")}</p>
      </div>

      <div class="card">
        <div class="row">
          <h3 class="grow">${i("settings.suppliesTitle")}</h3>
          <button class="link" @click=${()=>_(this,{view:"supplies"})}>${i("settings.open")}</button>
        </div>
        <p class="muted">${i("settings.suppliesText")}</p>
      </div>

      <div class="card">
        <div class="row">
          <h3 class="grow">${i("settings.placesTitle")}</h3>
          <button class="link" @click=${()=>_(this,{view:"place-form"})}>${i("settings.addPlace")}</button>
        </div>
        ${this.index.data.places.map(t=>{let s=[t.temperature_entity,t.humidity_entity,t.pm25_entity,t.voc_entity,t.co2_entity].filter(Boolean).length;return l`<div class="line" @click=${()=>_(this,{view:"place-form",id:t.id})}>
            <span class="grow">${t.name}</span>
            <span class="muted">${P("setting",t.setting)} · ${t.is_home?s?i("settings.placeSensors",{count:s}):i("settings.placeHome"):i("settings.placeAway")}</span>
          </div>`})}
      </div>

      <vitola-guest-list .hass=${this.hass} .index=${this.index}></vitola-guest-list>

      ${this.renderExport()}

      <vitola-restore-card .hass=${this.hass} .index=${this.index}></vitola-restore-card>

      ${this.renderImports()}

      <div class="card">
        <h3>${i("settings.flavorsTitle")}</h3>
        <p class="muted">${i("settings.flavorsText")}</p>
        <div class="row wrap chips">
          ${e.custom_flavors.map(t=>l`<span class="chip">${t}
              <button class="link x" aria-label=${i("settings.removeFlavor",{tag:t})} @click=${()=>this.save({custom_flavors:e.custom_flavors.filter(s=>s!==t)})}>✕</button>
            </span>`)}
        </div>
        <form class="row" @submit=${this.addFlavor}>
          <input class="grow" .value=${this._flavor} placeholder=${i("settings.flavorPlaceholder")} @input=${t=>this._flavor=t.target.value} />
          <button type="submit">${i("common.add")}</button>
        </form>
      </div>
    `}static{this.styles=[C,$`
      h3 {
        margin-top: 0;
      }
      .check {
        display: flex;
        align-items: center;
        gap: 8px;
      }
      .check input {
        width: 20px;
        height: 20px;
        flex: none;
      }
      .line {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 10px 0;
        border-bottom: 1px solid var(--divider-color);
        cursor: pointer;
      }
      .line.static {
        cursor: default;
      }
      .line:last-child {
        border-bottom: none;
      }
      .chips {
        margin-bottom: 10px;
      }
      .chip {
        font-size: 14px;
        padding: 2px 4px 2px 10px;
      }
      .x {
        padding: 0 4px;
        color: var(--secondary-text-color);
      }
    `]}};x("vitola-settings-view",yn);var hc=8,wn=class extends k{constructor(){super(...arguments);this.period="12m";this._groups=[];this._error="";this._all=!1;this._asked=0}static{this.properties={hass:{attribute:!1},index:{attribute:!1},period:{attribute:!1},_profile:{state:!0},_groups:{state:!0},_error:{state:!0},_all:{state:!0}}}updated(e){(e.has("index")||e.has("period"))&&this.load()}async load(){let e=++this._asked;try{let t=await Xi.mine(this.hass,this.period);if(e!==this._asked)return;this._profile=t.profile,this._groups=t.groups,this._error=""}catch(t){e===this._asked&&(this._error=w(t))}}render(){let e=this._profile;return l`<section class="card">
      <h2>${i("palate.yourPalate")}</h2>
      ${this._error?l`<div class="error-box">${this._error}</div>`:u}
      ${e?e.reviews?this.renderProfile(e):l`<p class="muted">${i("palate.noneYours")}</p>`:this._error?u:l`<p class="muted">${i("common.loading")}</p>`}
    </section>`}renderProfile(e){let t=e.vector.some(n=>n>0),s=e.tags.map(n=>({label:es(n),value:n.share,text:`${qt(n.share)} \xB7 ${i("palate.smokes",{count:n.reviews})}`}));return l`<p class="muted sub">${i("palate.fromSmokes",{count:e.reviews})} ${i("palate.weighting")}</p>
      ${t?l`<vitola-radar
            .axes=${ts(this._groups)}
            .series=${[{name:i("palate.yourPalate"),values:e.vector}]}
            .format=${qt}
          ></vitola-radar>`:u}
      <h3>${i("palate.topFlavors")}</h3>
      ${Qe(this._all?s:s.slice(0,hc))}
      ${s.length>hc?l`<button class="link more" @click=${()=>this._all=!this._all}>
            ${this._all?i("palate.showFewer"):i("palate.showAll",{count:s.length})}
          </button>`:u}
      ${e.other>0?l`<p class="muted note">${i("palate.ownTagsNote")}</p>`:u}`}static{this.styles=[C,dt,$`
      :host {
        display: block;
      }
      .sub {
        margin: 0 0 8px;
      }
      .more {
        margin-top: 4px;
      }
      .note {
        font-size: 13px;
        margin: 8px 0 0;
      }
    `]}};x("vitola-palate-stats",wn);function Nu(o,r){let e=String(r===100?Math.round(o):Math.round(o*10)/10);return r===5?`${e} \u2605`:e}function uc(o,r){let e=i("pace.sticksLeft",{count:r.sticks});return r.kind==="past"?`${i("pace.windowEnded",{date:z(o,r.smoke_by)})} \xB7 ${e}`:r.kind==="closing"?`${i("pace.smokeBy",{date:z(o,r.smoke_by)})} \xB7 ${e}`:`${i("pace.restedBeyond",{rested:$e(r.rested_days),usual:$e(r.usual_days??0)})} \xB7 ${e}`}function pc(o,r){let e=i("pace.sticksLeft",{count:o.sticks}),t=o.days_left!=null?i("pace.atPace",{span:$e(Math.max(1,o.days_left))}):i("pace.lowMark");return`${e}, ${t} \xB7 ${i("pace.youScore",{score:Nu(o.average_score,r)})}`}var $n=class extends k{static{this.properties={hass:{attribute:!1},index:{attribute:!1},stats:{attribute:!1}}}open(r){_(this,{view:"cigar",id:r})}line(r,e){return l`<div
      class="line"
      role="button"
      tabindex="0"
      @click=${()=>this.open(r)}
      @keydown=${t=>t.key==="Enter"&&this.open(r)}
    >
      <span class="name">${b(this.index.cigars.get(r))}</span>
      <span class="muted">${e}</span>
    </div>`}firstWhy(r){return uc(this.hass,r)}outWhy(r){return pc(r,this.stats.score_scale)}more(r,e){return e>r?l`<p class="muted more">${i("pace.more",{count:e-r})}</p>`:u}render(){let r=this.stats?.attention;if(!r)return u;let e=r.smoke_first,t=r.running_out;return l`<section class="card">
      <h2>${i("pace.smokeFirstTitle")}</h2>
      ${e.items.length?l`${e.items.map(s=>this.line(s.cigar_id,this.firstWhy(s)))} ${this.more(e.items.length,e.total)}`:l`<p class="muted">${i("pace.smokeFirstEmpty")}</p>`}
      <h2 class="second">${i("pace.runningOutTitle")}</h2>
      ${t.items.length?l`${t.items.map(s=>this.line(s.cigar_id,this.outWhy(s)))} ${this.more(t.items.length,t.total)}`:l`<p class="muted">${i("pace.runningOutEmpty")}</p>`}
    </section>`}static{this.styles=[C,$`
      .line {
        display: flex;
        flex-direction: column;
        gap: 2px;
        padding: 8px 4px;
        border-bottom: 1px solid var(--divider-color);
        cursor: pointer;
      }
      .line:last-of-type {
        border-bottom: none;
      }
      .line:hover {
        background: var(--secondary-background-color);
      }
      .second {
        margin-top: 16px;
      }
      .more {
        margin: 4px 0 0;
      }
    `]}};x("vitola-stats-attention",$n);var mc={monday:1,tuesday:2,wednesday:3,thursday:4,friday:5,saturday:6,sunday:7};function fc(o,r){if(o&&mc[o])return mc[o];try{let e=new Intl.Locale(r),t=(e.getWeekInfo?.()??e.weekInfo)?.firstDay;if(t&&t>=1&&t<=7)return t}catch{}return 1}var Ou=864e5,gc=o=>Date.UTC(+o.slice(0,4),+o.slice(5,7)-1,+o.slice(8,10)),Fu=o=>new Date(o).toISOString().slice(0,10),Du=o=>(new Date(o).getUTCDay()+6)%7+1;function vc(o,r,e){let t=gc(o),s=gc(r),n=(Du(t)-e+7)%7,a=[],d=[];for(let h=t,p=n;h<=s;h+=Ou,p++){let m=Fu(h),g=Math.floor(p/7);if(a.push({date:m,col:g,row:p%7}),h===t||m.endsWith("-01")){let f={col:g,year:+m.slice(0,4),month:+m.slice(5,7)},y=d[d.length-1];y&&g-y.col<3&&d.pop(),d.push(f)}}let c=Array.from({length:7},(h,p)=>(e-1+p)%7+1);return{days:a,weeks:a.length?a[a.length-1].col+1:0,months:d,rows:c}}var _c=o=>o>=3?3:o;var bc=30,kn=16,Bu=12,Wu=18,ks=12,zu=[0,1,2,3],xn=class extends k{constructor(){super(...arguments);this.period="12m";this._sel=null;this._error="";this._width=0;this._asked=0;this._scrolled=""}static{this.properties={hass:{attribute:!1},index:{attribute:!1},period:{},_year:{state:!0},_cal:{state:!0},_sel:{state:!0},_error:{state:!0},_width:{state:!0}}}connectedCallback(){super.connectedCallback(),this._observer=new ResizeObserver(e=>{let t=Math.floor(e[0].contentRect.width);t&&t!==this._width&&(this._width=t)}),this._observer.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this._observer?.disconnect()}willUpdate(e){e.has("period")&&(this._year=void 0)}updated(e){(e.has("index")||e.has("period")||e.has("_year"))&&this.load();let t=this._cal?`${this._cal.start}/${this._cal.end}`:"";if(t&&t!==this._scrolled){let s=this.renderRoot.querySelector(".scroll");s&&(s.scrollLeft=s.scrollWidth,this._scrolled=t)}}async load(){let e=++this._asked;try{let t=await E.statsCalendar(this.hass,this.period,this.period==="all"?this._year:void 0);if(e!==this._asked)return;this._sel&&!t.days[this._sel]&&(this._sel=null),this._cal=t,this._error=""}catch(t){e===this._asked&&(this._error=w(t))}}get locale(){return this.hass.locale?.language||this.hass.language}render(){let e=this._cal;return e?l`
      ${this._error?l`<div class="error-box">${this._error}</div>`:u}
      ${this.period==="all"&&e.years.length>1?l`<div class="years">
            ${B(e.years,e.year,t=>t&&(this._year=t),{clearable:!1,label:t=>String(t)})}
          </div>`:u}
      ${this.grid(e)}
      ${this.legend()} ${this._sel?this.dayList(this._sel,e.days[this._sel]??[]):u}
    `:this._error?l`<div class="error-box">${this._error}</div>`:u}grid(e){let t=fc(this.hass.locale?.first_weekday,this.locale),s=vc(e.start,e.end,t),n=Math.max(Bu,Math.min(Wu,Math.floor((this._width-bc)/Math.max(1,s.weeks)))),a=n>=16?4:n>=13?3:2,d=n-a,c=kn+7*n,h=g=>kn+g*n,p=(g,f)=>new Date(g,f-1,1).toLocaleDateString(this.locale,{month:"short"}),m=g=>new Date(2024,0,g).toLocaleDateString(this.locale,{weekday:"short"});return l`<div class="grid">
      <svg class="weekdays" width=${bc} height=${c} aria-hidden="true">
        ${s.rows.map((g,f)=>f%2===1?u:q`<text class="label" x="0" y=${h(f)+d-2}>${m(g)}</text>`)}
      </svg>
      <div class="scroll">
        <svg width=${s.weeks*n} height=${c} role="group" aria-label=${i("smokeCalendar.title")}>
          ${s.months.map(g=>q`<text class="label" x=${g.col*n} y=${kn-5}>${p(g.year,g.month)}</text>`)}
          ${s.days.map(g=>{let f=e.days[g.date]?.length??0,y=i("smokeCalendar.dayTitle",{date:z(this.hass,g.date),smokes:i("stats.smokes",{count:f})});return q`<rect
              class="day l${_c(f)} ${g.date===this._sel?"sel":""}"
              x=${g.col*n}
              y=${h(g.row)}
              width=${d}
              height=${d}
              rx="2"
              role=${f?"button":"img"}
              aria-label=${y}
              tabindex=${f?"0":"-1"}
              @click=${()=>this.pick(g.date,f)}
              @keydown=${R=>(R.key==="Enter"||R.key===" ")&&(R.preventDefault(),this.pick(g.date,f))}
            ><title>${y}</title></rect>`})}
        </svg>
      </div>
    </div>`}pick(e,t){this._sel=this._sel===e||!t?null:e}legend(){return l`<div class="legend muted">
      ${zu.map(e=>l`<span class="key"
          ><svg width=${ks} height=${ks} aria-hidden="true"><rect class="day l${e}" width=${ks} height=${ks} rx="2"></rect></svg
          >${e===3?"3+":e}</span
        >`)}
      <span>${i("smokeCalendar.legend")}</span>
    </div>`}dayList(e,t){let s=t.map(n=>this.index.reviews.get(n)).filter(n=>n!=null);return l`<div class="day-list">
      <h4>${z(this.hass,e)} · ${i("stats.smokes",{count:t.length})}</h4>
      ${s.map(n=>{let a=n.place_id?this.index.places.get(n.place_id)?.name:"",d=J(this.index.settings,n.score);return l`<button class="review" @click=${()=>_(this,{view:"review",id:n.id})}>
          <span class="name">${b(this.index.cigars.get(n.cigar_id??""))}</span>
          <span class="muted">${[d,a].filter(Boolean).join(" \xB7 ")}</span>
        </button>`})}
    </div>`}static{this.styles=[C,$`
      :host {
        display: block;
      }
      .years {
        margin: 4px 0 8px;
      }
      .grid {
        display: flex;
      }
      .weekdays {
        flex: none;
      }
      .scroll {
        flex: 1;
        min-width: 0;
        overflow-x: auto;
        overscroll-behavior-x: contain;
        padding-bottom: 4px;
      }
      svg {
        display: block;
      }
      .label {
        fill: var(--secondary-text-color);
        font-size: 10px;
      }
      .day {
        fill: var(--primary-color);
        stroke: none;
      }
      .day.l0 {
        fill: var(--divider-color);
        fill-opacity: 0.6;
      }
      .day.l1 {
        fill-opacity: 0.45;
      }
      .day.l2 {
        fill-opacity: 0.72;
      }
      .day.l3 {
        fill-opacity: 1;
      }
      rect[role="button"] {
        cursor: pointer;
      }
      .day.sel,
      rect[role="button"]:focus-visible {
        stroke: var(--primary-text-color);
        stroke-width: 1.5px;
        outline: none;
      }
      .legend {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 10px;
        font-size: 12px;
        margin-top: 4px;
      }
      .key {
        display: inline-flex;
        align-items: center;
        gap: 4px;
      }
      .day-list {
        margin-top: 8px;
        display: flex;
        flex-direction: column;
        gap: 4px;
      }
      .day-list h4 {
        margin: 0 0 2px;
        font-weight: 500;
      }
      .review {
        all: unset;
        cursor: pointer;
        display: flex;
        justify-content: space-between;
        gap: 12px;
        padding: 8px 10px;
        border-radius: 8px;
        background: var(--secondary-background-color);
      }
      .review:focus-visible {
        outline: 2px solid var(--primary-color);
      }
      .review .name {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .review .muted {
        white-space: nowrap;
      }
    `]}};x("vitola-smoke-calendar",xn);var yc={get:(o,r)=>o.callWS(r?{type:"vitola/year",year:r}:{type:"vitola/year"})};function wc(o,r,e=new Date){let t=new Set;for(let s of o){if((s.smoked_by||s.created_by)!==r||!s.started_at||s.blind&&!s.cigar_id)continue;let n=new Date(s.started_at).getFullYear();n<e.getFullYear()&&t.add(n)}return e.getMonth()===11&&t.add(e.getFullYear()),[...t].sort((s,n)=>n-s)}var ju=["12m","year","all"],Uu={"12m":"stats.period12m",year:"stats.periodYear",all:"stats.periodAll"},qu=["brand","country","wrapper","strength","shape"],$c={brand:"stats.groupBrand",country:"stats.groupCountry",wrapper:"stats.groupWrapper",strength:"stats.groupStrength",shape:"stats.groupShape"},Gu=["brand","wrapper","strength"],kc=["stats.rest0Short","stats.rest1Short","stats.rest2Short","stats.rest3Short","stats.rest4Short","stats.rest5Short"],xc=["stats.rest0","stats.rest1","stats.rest2","stats.rest3","stats.rest4","stats.rest5"],Sc=o=>kc[o]?i(kc[o]):"",Tc=(o,r)=>xc[o]?i(xc[o]):r,Cc=8,Sn=o=>i("common.sticks",{count:o}),Ee=o=>i("stats.smokes",{count:o});function Xt(o){return o>=730?i("stats.years",{count:Y(o/365.25,1)}):o>=60?i("stats.months",{count:Math.floor(o/30.44)}):o>=14?i("stats.weeks",{count:Math.floor(o/7)}):i("stats.days",{count:o})}var Tn=class extends k{constructor(){super(...arguments);this._period="12m";this._error="";this._currency="";this._group="brand";this._metric="sticks";this._scoreGroup="brand";this._open=new Set;this._asked=0}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_period:{state:!0},_stats:{state:!0},_error:{state:!0},_currency:{state:!0},_group:{state:!0},_metric:{state:!0},_scoreGroup:{state:!0},_open:{state:!0}}}updated(e){(e.has("index")||e.has("_period"))&&this.load()}async load(){let e=++this._asked;try{let t=await E.stats(this.hass,this._period);if(e!==this._asked)return;this._stats=t,this._error="",t.money.currencies.includes(this._currency)||(this._currency=t.money.currencies[0]??"")}catch(t){e===this._asked&&(this._error=w(t))}}score(e){if(e==null)return"\u2013";let t=this._stats?.score_scale??100,s=String(t===100?Math.round(e):Y(e,1));return t===5?`${s} \u2605`:s}money(e,t){return re(this.hass,e,t)}get locale(){return this.hass.locale?.language||this.hass.language}bucketNames(e,t=!1){if(!e.includes("-"))return{short:e,long:e,major:!1};let[s,n]=e.split("-").map(Number),a=new Date(s,n-1,1);return{short:t&&n===1?String(s):a.toLocaleDateString(this.locale,{month:"short"}),long:a.toLocaleDateString(this.locale,{month:"long",year:"numeric"}),major:t&&n===1}}groupLabel(e,t){return t?e==="strength"||e==="shape"?P(e,t):t:i("common.notSet")}toggle(e){let t=new Set(this._open);t.has(e)?t.delete(e):t.add(e),this._open=t}top(e,t,s){if(!t.length)return l`<p class="muted">${i("stats.nothingYet")}</p>`;let n=this._open.has(e);return l`${Qe(n?t:t.slice(0,Cc),s)}
    ${t.length>Cc?l`<button class="link more" @click=${()=>this.toggle(e)}>
          ${n?i("stats.showFewer"):i("stats.showAll",{count:t.length})}
        </button>`:u}`}render(){let e=this._stats;if(!e)return this._error?l`<div class="error-box">${this._error}</div>`:l`<p class="muted">${i("common.loading")}</p>`;if(e.empty)return l`<div class="card">
        <h2>${i("stats.emptyTitle")}</h2>
        <p class="muted">${i("stats.emptyText")}</p>
        <button class="primary" @click=${()=>_(this,{view:"humidors"},!0)}>${i("stats.goToHumidors")}</button>
      </div>`;let t=e.money.currencies,s=wc(this.index.data.reviews,this.hass.user?.id);return l`
      ${this._error?l`<div class="error-box">${this._error}</div>`:u}
      ${s.length?l`<button class="card year-link" @click=${()=>_(this,{view:"year",year:s[0]})}>
            <strong>${i("year.statsLink")}</strong>
            <span class="muted">${i("year.statsLinkText",{year:s[0]})}</span>
          </button>`:u}
      <div class="filters">
        ${B(ju,this._period,n=>n&&(this._period=n),{clearable:!1,label:n=>i(Uu[n])})}
        ${t.length>1?l`<div class="row currency">
              <span class="muted">${i("stats.currency")}</span>
              ${B(t,this._currency,n=>n&&(this._currency=n),{clearable:!1,label:n=>n})}
            </div>`:u}
      </div>
      <vitola-stats-attention .hass=${this.hass} .index=${this.index} .stats=${e}></vitola-stats-attention>
      ${this.renderCollection(e)} ${this.renderSmoking(e)} ${this.renderTaste(e)}
      <vitola-palate-stats .hass=${this.hass} .index=${this.index} .period=${this._period}></vitola-palate-stats>
      ${this.renderMoney(e)}
      ${this.renderAging(e)}
    `}tiles(e){return l`<div class="tiles">
      ${e.map(([t,s])=>l`<div class="tile"><div class="tile-value">${s}</div><div class="muted">${t}</div></div>`)}
    </div>`}renderCollection(e){let t=e.collection,s=this._currency,n=t.value.find(c=>c.currency===s),a=this._metric==="value"&&!!s,d=t.by[this._group].map(c=>{let h=c.value[s]??0;return{label:this.groupLabel(this._group,c.key),value:a?h:c.sticks,text:[Sn(c.sticks),h?this.money(h,s):""].filter(Boolean).join(" \xB7 ")}}).filter(c=>!a||c.value>0);return a&&d.sort((c,h)=>h.value-c.value),l`<section class="card">
      <h2>${i("stats.collection")}</h2>
      <p class="muted sub">${i("stats.collectionSub")}</p>
      ${this.tiles([[i("stats.tileSticks"),t.sticks],[i("stats.tileCigars"),t.cigars],...t.value.map(c=>[t.value.length>1?i("stats.tileValueSticks",{sticks:Sn(c.sticks)}):i("stats.tileValue"),this.money(c.amount,c.currency)])])}
      ${t.unpriced_sticks?l`<p class="muted">${i("stats.unpricedSticks",{count:t.unpriced_sticks})}</p>`:u}
      ${t.sticks?l`<div class="pickers">
              ${B(qu,this._group,c=>c&&(this._group=c),{clearable:!1,label:c=>i($c[c])})}
              ${n?B(["sticks","value"],this._metric,c=>c&&(this._metric=c),{clearable:!1,label:c=>c==="sticks"?i("stats.tileSticks"):i("stats.valueIn",{currency:s})}):u}
            </div>
            ${this.top(`by-${this._group}-${this._metric}`,d)}`:l`<p class="muted">${i("stats.noSticks")}</p>`}
    </section>`}renderSmoking(e){let t=e.smoking,s=e.buckets.map(c=>this.bucketNames(c,e.buckets.length>12)),n=t.series.map((c,h)=>({label:s[h].short,major:s[h].major,value:c.smokes,text:i("stats.readout",{when:s[h].long,value:Ee(c.smokes)})})),a=t.series.map((c,h)=>({label:s[h].short,major:s[h].major,value:c.average_score,text:i("stats.readout",{when:s[h].long,value:c.average_score==null?i("stats.noScores"):i("stats.average",{score:this.score(c.average_score)})})})),d=e.bucket==="year";return l`<section class="card">
      <h2>${i("stats.smoking")}</h2>
      ${this.tiles([[i("stats.tileSmokes"),t.smokes],[i("stats.tileAverageScore"),this.score(t.average_score)],...t.elsewhere?[[i("stats.tileFromHumidors"),t.from_stock],[i("stats.tileElsewhere"),t.elsewhere]]:[]])}
      ${t.smokes?l`
            <h3>${d?i("stats.smokesPerYear"):i("stats.smokesPerMonth")}</h3>
            <vitola-chart kind="columns" .points=${n} .yFormat=${c=>String(Math.round(c))}></vitola-chart>
            <h3>${i("smokeCalendar.title")}</h3>
            <vitola-smoke-calendar .hass=${this.hass} .index=${this.index} period=${this._period}></vitola-smoke-calendar>
            ${t.scored?l`<h3>${d?i("stats.scorePerYear"):i("stats.scorePerMonth")}</h3>${this.scoreLine(a)}`:u}
            <h3>${i("stats.places")}</h3>
            ${this.top("places",t.places.map(c=>({label:c.key?c.label||i("stats.removedPlace"):i("stats.noPlace"),value:c.smokes,text:Ee(c.smokes)})))}
            ${t.settings.some(c=>c.key)?l`<h3>${i("stats.indoorOutdoor")}</h3>
                  ${this.top("settings",t.settings.map(c=>({label:c.key?P("setting",c.key):i("common.notSet"),value:c.smokes,text:Ee(c.smokes)})))}`:u}
            <h3>${i("stats.pairings")}</h3>
            ${this.top("pairings",t.pairings.map(c=>({label:c.label,value:c.smokes,text:Ee(c.smokes)})))}
          `:l`<p class="muted">${i("stats.noSmokes")}</p>`}
    </section>`}scoreAxis(e){let t=this._stats.score_scale,s=t/10;return{yMin:e.length?Math.max(0,Math.floor((Math.min(...e)-s)/s)*s):0,yMax:t,yFormat:a=>String(Y(a,t===100?0:1))}}scoreLine(e,t=i("stats.tapPoint")){let s=this.scoreAxis(e.map(n=>n.value).filter(n=>n!=null));return l`<vitola-chart
      kind="line"
      hint=${t}
      .points=${e}
      .yMin=${s.yMin}
      .yMax=${s.yMax}
      .yFormat=${s.yFormat}
    ></vitola-chart>`}scoreDots(e,t,s){let n=this.scoreAxis(e.map(a=>a.y));return l`<vitola-chart
      kind="dots"
      hint=${t}
      .dots=${e}
      .xFormat=${s??(a=>String(Y(a,1)))}
      .yMin=${n.yMin}
      .yMax=${n.yMax}
      .yFormat=${n.yFormat}
    ></vitola-chart>`}renderTaste(e){let t=e.taste,s=e.score_scale,n=t.score_by[this._scoreGroup].filter(a=>a.average_score!=null).map(a=>({label:this.groupLabel(this._scoreGroup,a.key),value:a.average_score??0,text:`${this.score(a.average_score)} \xB7 ${Ee(a.smokes)}`}));return l`<section class="card">
      <h2>${i("stats.taste")}</h2>
      <h3>${i("stats.flavorsTitle")}</h3>
      ${t.flavors.length?l`<p class="muted sub">${i("stats.flavorsSub",{smokes:Ee(t.reviews_with_flavors)})}</p>
            ${this.top("flavors",t.flavors.map(a=>{let d=se(a.key);return{label:d===a.key?a.label:d,value:a.reviews,text:Ee(a.reviews)}}))}`:l`<p class="muted">${i("stats.noFlavors")}</p>`}
      <h3>${i("stats.scoreBy")}</h3>
      <div class="pickers">
        ${B(Gu,this._scoreGroup,a=>a&&(this._scoreGroup=a),{clearable:!1,label:a=>i($c[a])})}
      </div>
      ${n.length?this.top(`score-${this._scoreGroup}`,n,s):l`<p class="muted">${i("stats.noScored")}</p>`}
      ${t.blind?.length?l`<h3>${i("blind.statsTitle")}</h3>
            <p class="muted sub">${i("blind.statsSub")}</p>
            <table class="blind">
              <thead><tr><th></th><th>${i("blind.statsBlind")}</th><th>${i("blind.statsKnown")}</th></tr></thead>
              <tbody>
                ${t.blind.map(a=>l`<tr>
                    <td>${b(this.index.cigars.get(a.cigar_id))}</td>
                    <td>${this.score(a.blind_score)} <span class="muted">· ${Ee(a.blind_smokes)}</span></td>
                    <td>${a.known_score!=null?l`${this.score(a.known_score)} <span class="muted">· ${Ee(a.known_smokes)}</span>`:"\u2013"}</td>
                  </tr>`)}
              </tbody>
            </table>`:u}
      ${this.renderPublished(e)}
    </section>`}renderPublished(e){let t=e.taste.published;if(!t?.rows.length)return u;let s=t.average_gap,n=s==null?"":String(Math.round(Math.abs(s))),a=s==null?"":Math.round(s)===0?i("stats.publishedSame"):i(s<0?"stats.publishedUnder":"stats.publishedOver",{points:n});return l`<h3>${i("stats.publishedTitle")}</h3>
      <p class="muted sub">${i("stats.publishedSub")}${a?l` ${a}`:u}</p>
      <table class="blind">
        <thead><tr><th></th><th>${i("stats.publishedRating")}</th><th>${i("stats.publishedYours")}</th></tr></thead>
        <tbody>
          ${t.rows.map(d=>l`<tr>
              <td>${b(this.index.cigars.get(d.cigar_id))}</td>
              <td>${d.published} <span class="muted">${[d.source,d.year].filter(Boolean).join(" \xB7 ")}</span></td>
              <td>${this.score(d.average_score)} <span class="muted">· ${Ee(d.smokes)}</span></td>
            </tr>`)}
        </tbody>
      </table>`}renderMoney(e){let t=e.money,s=this._currency,n=t.per_currency.find(p=>p.currency===s),a=e.buckets.map(p=>this.bucketNames(p,e.buckets.length>12)),d=t.series[s],c=t.best_value.filter(p=>p.currency===s&&p.average_score!=null),h=e.bucket==="year";return l`<section class="card">
      <h2>${i("stats.money")}</h2>
      <p class="muted sub">${t.currencies.length>1?i("stats.atPurchasePriceIn",{currency:s}):i("stats.atPurchasePrice")}</p>
      ${n?l`${this.tiles([[i("stats.tileSpent"),this.money(n.spent,s)],[i("stats.tileSticksBought"),n.sticks],[i("stats.tilePerStick"),n.per_stick!=null?this.money(n.per_stick,s):"\u2013"]])}
            <h3>${h?i("stats.spendPerYear"):i("stats.spendPerMonth")}</h3>
            <vitola-chart
              kind="columns"
              .points=${d.map((p,m)=>({label:a[m].short,major:a[m].major,value:p,text:i("stats.readout",{when:a[m].long,value:this.money(p,s)})}))}
            ></vitola-chart>`:l`<p class="muted">${i("stats.noPriced")}</p>`}
      ${t.unpriced_purchases?l`<p class="muted">${i("stats.unpricedPurchases",{count:t.unpriced_purchases})}</p>`:u}
      <h3>${i("stats.bestValue")}</h3>
      ${c.length?l`<p class="muted sub">${i("stats.bestValueSub")}</p>
            ${c.length>1?this.scoreDots(c.map(p=>({x:p.price_per_stick,y:p.average_score,text:i("stats.bestDot",{cigar:b(this.index.cigars.get(p.cigar_id)),score:this.score(p.average_score),price:this.money(p.price_per_stick,s)})})),i("stats.tapDotValue")):u}
            ${this.top("best",c.map(p=>({label:b(this.index.cigars.get(p.cigar_id)),value:p.value??0,text:`${this.score(p.average_score)} \xB7 ${this.money(p.price_per_stick,s)}`,click:()=>_(this,{view:"cigar",id:p.cigar_id})})))}`:l`<p class="muted">${i("stats.bestValueEmpty")}</p>`}
    </section>`}renderAging(e){let t=e.aging,s=t.stock.map((d,c)=>({label:Sc(c),value:d.sticks,text:i("stats.readout",{when:Tc(c,d.label),value:Sn(d.sticks)})})),n=t.score_by_rest.some(d=>d.average_score!=null),a=t.score_by_rest.map((d,c)=>({label:Sc(c),value:d.average_score,text:i("stats.readout",{when:Tc(c,d.label),value:d.average_score==null?i("stats.noScoredSmokes"):i("stats.averageFrom",{score:this.score(d.average_score),smokes:Ee(d.smokes)})})}));return l`<section class="card">
      <h2>${i("stats.aging")}</h2>
      <h3>${i("stats.restedTitle")}</h3>
      ${e.collection.sticks?l`${t.median_days!=null?l`<p class="muted sub">
                  ${i("stats.median",{median:Xt(t.median_days),oldest:Xt(t.oldest_days??0)})}
                </p>`:u}
            <vitola-chart kind="columns" .points=${s} .yFormat=${d=>String(Math.round(d))}></vitola-chart>`:l`<p class="muted">${i("stats.noSticks")}</p>`}
      <h3>${i("stats.scoreByRest")}</h3>
      ${n?l`<p class="muted sub">${i("stats.scoreByRestSub")}</p>
            ${this.scoreLine(a)}
            ${t.points.length>=3?l`<h3>${i("stats.eachSmoke")}</h3>
                  ${this.scoreDots(t.points.map(d=>({x:d.days,y:d.score,text:i("stats.afterDays",{cigar:b(this.index.cigars.get(d.cigar_id)),score:this.score(d.score),days:Xt(d.days)})})),i("stats.tapDot"),d=>i("stats.daysShort",{count:Math.round(d)}))}`:u}`:l`<p class="muted">${i("stats.noScoredFromHumidors")}</p>`}
    </section>`}static{this.styles=[C,dt,$`
      table.blind {
        width: 100%;
        border-collapse: collapse;
        font-size: 14px;
      }
      table.blind th {
        text-align: left;
        font-weight: 500;
        padding: 4px 6px;
      }
      table.blind td {
        padding: 4px 6px;
        border-top: 1px solid var(--divider-color);
      }
      .filters {
        display: flex;
        flex-direction: column;
        gap: 8px;
        margin-bottom: 12px;
      }
      .currency {
        flex-wrap: wrap;
      }
      .sub {
        margin: 0 0 8px;
      }
      .tiles {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(130px, 1fr));
        gap: 8px;
        margin: 8px 0;
      }
      .tile {
        background: var(--secondary-background-color);
        border-radius: 8px;
        padding: 8px 10px;
        min-width: 0;
      }
      .tile-value {
        font-size: 20px;
        font-weight: 500;
        font-variant-numeric: tabular-nums;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .tile .muted {
        font-size: 12px;
      }
      .pickers {
        display: flex;
        flex-direction: column;
        gap: 6px;
        margin: 12px 0 8px;
      }
      .more {
        margin-top: 4px;
      }
      .year-link {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 2px;
        width: 100%;
        text-align: left;
        font: inherit;
        color: var(--primary-text-color);
        cursor: pointer;
        border-left: 4px solid var(--primary-color);
      }
    `]}};x("vitola-stats-view",Tn);var Cn={square:{w:1080,h:1080},story:{w:1080,h:1920}},In={light:{bg:"#f6f0e6",ink:"#2a1d14",soft:"#6d5848",accent:"#8a5226",accentInk:"#fff8ee",chip:"#e8dccb"},dark:{bg:"#17110e",ink:"#f4ead9",soft:"#c2ad95",accent:"#d39a5c",accentInk:"#1b130e",chip:"#2e231c"}},Vu='system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',He='Georgia, "Times New Roman", "Noto Serif", serif',X=(o,r=400,e=Vu)=>`${r} ${o}px ${e}`;function Ic(o,r,e){let t=[];for(let s of r.split(/\n+/)){let n=s.split(/\s+/).filter(Boolean),a="";for(let d of n){let c=a?`${a} ${d}`:d;a&&o(c)>e?(t.push(a),a=d):a=c}a&&t.push(a)}return t}function Ku(o,r,e,t){if(r.length<=e)return r;let s=r.slice(0,e),n=s[e-1].split(" ");for(;n.length>1&&o(`${n.join(" ")}\u2026`)>t;)n.pop();return s[e-1]=`${n.join(" ").replace(/[\s,;:.–—-]+$/,"")}\u2026`,s}function Le(o,r,e,t,s){let n=d=>o.measureText(d).width;for(let d=s.max;d>=s.min;d-=2){o.font=X(d,s.weight,s.family);let c=Ic(n,r,e);if(c.length<=t&&c.every(h=>n(h)<=e))return{size:d,lines:c}}o.font=X(s.min,s.weight,s.family);let a=Ku(n,Ic(n,r,e),t,e);return a=a.map(d=>{if(n(d)<=e)return d;let c=d;for(;c.length>1&&n(`${c}\u2026`)>e;)c=c.slice(0,-1);return`${c}\u2026`}),{size:s.min,lines:a}}function Yu(o,r,e,t,s,n){let a=Math.max(s/r.width,n/r.height),d=s/a,c=n/a;o.drawImage(r,(r.width-d)/2,(r.height-c)/2,d,c,e,t,s,n)}function yi(o,r,e,t,s,n){o.beginPath(),o.moveTo(r+n,e),o.arcTo(r+t,e,r+t,e+s,n),o.arcTo(r+t,e+s,r,e+s,n),o.arcTo(r,e+s,r,e,n),o.arcTo(r,e,r+t,e,n),o.closePath()}function Pc(o,r,e,t){let{w:s,h:n}=Cn[e];o.width=s,o.height=n;let a=o.getContext("2d"),d=In[t],c=e==="story",h=c?84:64,p=s-h*2,m=!c&&!!r.photo;a.fillStyle=d.bg,a.fillRect(0,0,s,n),a.textBaseline="alphabetic";let g=h;if(r.photo){let L=c?820:360;Yu(a,r.photo,0,0,s,L);let D=a.createLinearGradient(0,L-160,0,L);D.addColorStop(0,Ju(d.bg,0)),D.addColorStop(1,d.bg),a.fillStyle=D,a.fillRect(0,L-160,s,160),g=L+(c?20:4)}else c&&(g=220);let f=c?120:84,y=n-f,R=r.score?c?210:176:0,M=p-(R?R+28:0),N=Le(a,r.name,M,c?4:m?2:3,{max:c?88:r.photo?64:76,min:c?48:38,weight:600,family:He}),F=g;a.fillStyle=d.ink,a.font=X(N.size,600,He);let T=Math.round(N.size*1.14);for(let L of N.lines)g+=T,a.fillText(L,h,g-Math.round(N.size*.22));g+=6;let I=0;if(R){let L=s-h-R,D=F+4,U=c?190:160;a.fillStyle=d.accent,yi(a,L,D,R,U,28),a.fill(),a.fillStyle=d.accentInk,a.textAlign="center";let W=Le(a,r.score,R-24,1,{max:c?104:88,min:40,weight:700});a.font=X(W.size,700),a.fillText(r.score,L+R/2,D+U*.6),a.font=X(c?30:26,500),a.fillText(r.scale,L+R/2,D+U*.6+(c?50:42)),a.textAlign="left",r.scoreNote&&(a.fillStyle=d.soft,a.textAlign="center",a.font=X(c?26:22,400),a.fillText(r.scoreNote,L+R/2,D+U+(c?38:32)),a.textAlign="left"),I=D+U+(r.scoreNote?c?50:42:0)}let O=c?34:28,A=(L,D,U,W=400,K=1)=>{if(!L)return;let ne=g+D<I?M:p,pe=Le(a,L,ne,K,{max:D,min:Math.round(D*.8),weight:W});a.fillStyle=U,a.font=X(pe.size,W);for(let ft of pe.lines)g+=Math.round(pe.size*1.3),a.fillText(ft,h,g)};A(r.specs,O,d.soft,400,2);for(let L of r.meta)A(L,O,d.soft,400,1);if(g=Math.max(g,I),g+=c?28:18,r.flavors.length){let L=c?32:26,D=Math.round(L*1.7),U=12;a.font=X(L,500);let W=h,K=0;for(let ne of r.flavors){let pe=Math.min(a.measureText(ne).width+L*1.2,p);if(W>h&&W+pe>h+p&&(K++,W=h,K>=(m?1:2)))break;a.fillStyle=d.chip,yi(a,W,g+K*(D+U),pe,D,D/2),a.fill(),a.fillStyle=d.ink,a.fillText(ne,W+L*.6,g+K*(D+U)+D*.68,pe-L*1.2),W+=pe+U}g+=(Math.min(K,m?0:1)+1)*(D+U)+(c?20:10)}let S=c?32:26,H=r.pairing?Math.round(S*1.4)+12:0;if(r.summary){let L=c?42:32,D=1.38,U=y-H-g-10;a.font=X(L,400,He);let W=Math.max(0,Math.floor(U/(L*D)));if(W>0){let K=Le(a,r.summary,p,W,{max:L,min:L,family:He});a.fillStyle=d.ink,a.font=X(K.size,400,He);for(let ne of K.lines)g+=Math.round(K.size*D),a.fillText(ne,h,g)}}if(r.pairing){g=y-12;let L=Le(a,i("share.pairing",{drink:r.pairing}),p,1,{max:S,min:Math.round(S*.8),weight:500});a.fillStyle=d.soft,a.font=X(L.size,500),a.fillText(L.lines[0],h,g)}a.fillStyle=d.accent,a.fillRect(h,n-f+(c?34:24),56,4),a.font=X(c?34:28,600,He),a.fillStyle=d.soft,a.textAlign="right",a.fillText("Vitola",s-h,n-(c?52:34)),a.textAlign="left"}function Ju(o,r){let e=parseInt(o.slice(1),16);return`rgba(${e>>16&255},${e>>8&255},${e&255},${r})`}var xs=o=>new Promise((r,e)=>o.toBlob(t=>t?r(t):e(new Error(i("share.imageFailed"))),"image/jpeg",.92));function Ec(o,r){return`vitola-${[o.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,61).replace(/-[^-]*$|-$/,(t,s,n)=>n.length>60?"":t),r].filter(Boolean).join("-")}.jpg`}var Ss=o=>Math.round(o/6)/10;function Hc(o,r,e,t={flavors:6,people:3}){let s=[{value:String(o.smokes),label:i("year.tileSmokes",{count:o.smokes})}];if(o.minutes){let a=Ss(o.minutes);s.push({value:e.number(a),label:i("year.tileHours",{count:a})})}o.new_brands?.length&&s.push({value:String(o.new_brands.length),label:i("year.tileNewBrands",{count:o.new_brands.length})}),o.new_countries?.length&&s.push({value:String(o.new_countries.length),label:i("year.tileNewCountries",{count:o.new_countries.length})});let n=[];return o.top_scored&&n.push({label:i("year.topScored"),value:i("year.cigarScore",{cigar:e.cigar(o.top_scored.cigar_id),score:e.score(o.top_scored.score)})}),o.most_smoked&&n.push({label:i("year.mostSmoked"),value:i("year.cigarTimes",{cigar:e.cigar(o.most_smoked.cigar_id),count:o.most_smoked.smokes})}),o.busiest_month&&n.push({label:i("year.busiestMonth"),value:i("year.monthSmokes",{month:e.month(o.busiest_month.month),count:o.busiest_month.smokes})}),o.longest_rested&&n.push({label:i("year.longestRested"),value:i("year.cigarRested",{cigar:e.cigar(o.longest_rested.cigar_id),rest:e.days(o.longest_rested.days)})}),o.together&&n.push({label:i("year.withOthers"),value:i("year.togetherSmokes",{count:o.together.smokes})}),r.place&&o.favorite_place?.name&&n.push({label:i("year.favoritePlace"),value:o.favorite_place.name}),r.people&&o.together?.people.length&&n.push({label:i("year.smokedWith"),value:e.names(o.together.people.slice(0,t.people).map(e.person))}),{year:String(o.year??""),kicker:r.name?i("year.cardKickerName",{name:r.name}):i("year.cardKicker"),tiles:s,rows:n,flavors:(o.flavors??[]).slice(0,t.flavors).map(a=>e.flavor(a.key,a.label))}}function Lc(o,r,e,t){let{w:s,h:n}=Cn[e];o.width=s,o.height=n;let a=o.getContext("2d"),d=In[t],c=e==="story",h=c?84:64,p=s-h*2,m=c?120:84,g=n-m;a.fillStyle=d.bg,a.fillRect(0,0,s,n),a.textBaseline="alphabetic";let f=c?200:h,y=Le(a,r.kicker,p,1,{max:c?40:32,min:22,weight:600});a.fillStyle=d.soft,a.font=X(y.size,600),f+=y.size,a.fillText(y.lines[0]??"",h,f);let R=c?220:150;if(a.fillStyle=d.accent,a.font=X(R,700,He),f+=Math.round(R*.92),a.fillText(r.year,h-4,f),f+=c?60:36,r.tiles.length){let U=r.tiles.length,W=(p-16*(U-1))/U,K=c?200:150;r.tiles.forEach((ne,pe)=>{let ft=h+pe*(W+16);a.fillStyle=d.chip,yi(a,ft,f,W,K,22),a.fill();let vt=Le(a,ne.value,W-32,1,{max:c?88:66,min:36,weight:700});a.fillStyle=d.ink,a.font=X(vt.size,700),a.fillText(vt.lines[0],ft+18,f+(c?104:78));let _t=Le(a,ne.label,W-32,2,{max:c?30:24,min:c?22:18,weight:500});a.fillStyle=d.soft,a.font=X(_t.size,500),_t.lines.forEach((Cs,Dc)=>a.fillText(Cs,ft+18,f+(c?148:110)+Dc*Math.round(_t.size*1.15)))}),f+=K+(c?48:30)}let M=c?32:26,N=Math.round(M*1.7),F=r.flavors.length?N+(c?70:52):0,T=c?30:24,I=c?40:32,O=g-F-f,A=c?104:76,S=Math.max(0,Math.floor(O/A)),H=Math.min(S,r.rows.length),L=H?Math.min(c?150:96,Math.floor(O/H)):A;for(let D of r.rows.slice(0,S)){a.fillStyle=d.accent,a.fillRect(h,f+4,4,L-20);let U=Le(a,D.label,p-24,1,{max:T,min:Math.round(T*.8),weight:500});a.fillStyle=d.soft,a.font=X(U.size,500),a.fillText(U.lines[0],h+22,f+T);let W=Le(a,D.value,p-24,1,{max:I,min:Math.round(I*.75),weight:600,family:He});a.fillStyle=d.ink,a.font=X(W.size,600,He),a.fillText(W.lines[0],h+22,f+T+Math.round(I*1.15)),f+=L}if(r.flavors.length){f+=c?16:6,a.fillStyle=d.soft,a.font=X(T,500),a.fillText(i("year.topFlavors"),h,f+T),f+=T+14,a.font=X(M,500);let D=h;for(let U of r.flavors){let W=Math.min(a.measureText(U).width+M*1.2,p);if(D>h&&D+W>h+p)break;a.fillStyle=d.chip,yi(a,D,f,W,N,N/2),a.fill(),a.fillStyle=d.ink,a.fillText(U,D+M*.6,f+N*.68,W-M*1.2),D+=W+12}}a.fillStyle=d.accent,a.fillRect(h,n-m+(c?34:24),56,4),a.font=X(c?34:28,600,He),a.fillStyle=d.soft,a.textAlign="right",a.fillText("Vitola",s-h,n-(c?52:34)),a.textAlign="left"}var Mc=["square","story"],Rc=["light","dark"],Qu={square:"share.shapeSquare",story:"share.shapeStory"},Zu={light:"share.styleLight",dark:"share.styleDark"},Pn="vitola.share",En=class extends k{constructor(){super(...arguments);this.share=!1;this._error="";this._users=[];this._shape="square";this._style="light";this._place=!1;this._people=!1;this._name=!1;this._url="";this._busy=!1;this._asked=0;this._token=0;this._drawn="";this._canvas=document.createElement("canvas")}static{this.properties={hass:{attribute:!1},index:{attribute:!1},year:{attribute:!1},share:{attribute:!1},_data:{state:!0},_error:{state:!0},_users:{state:!0},_shape:{state:!0},_style:{state:!0},_place:{state:!0},_people:{state:!0},_name:{state:!0},_url:{state:!0},_file:{state:!0},_busy:{state:!0}}}connectedCallback(){super.connectedCallback();try{let e=JSON.parse(localStorage.getItem(Pn)??"{}");Mc.includes(e.shape)&&(this._shape=e.shape),Rc.includes(e.style)&&(this._style=e.style)}catch{}G.users(this.hass).then(e=>this._users=e,()=>{})}disconnectedCallback(){super.disconnectedCallback(),this._url&&URL.revokeObjectURL(this._url),this._url="",this._drawn=""}willUpdate(e){(e.has("share")||e.has("year"))&&(this._place=this._people=this._name=!1)}updated(e){if((e.has("index")||e.has("year"))&&this.load(),this.share&&this._data?.year){let t=JSON.stringify([this._data,this._shape,this._style,this._place,this._people,this._name,this._users.length,this.index.settings.score_scale]);t!==this._drawn&&(this._drawn=t,this.redraw())}}async load(){let e=++this._asked;try{let t=await yc.get(this.hass,this.year);if(e!==this._asked)return;this._data=t,this._error=""}catch(t){e===this._asked&&(this._error=w(t))}}get locale(){return this.hass.locale?.language||this.hass.language}score(e){let t=this._data?.score_scale??100,s=t===100?String(Math.round(e)):this.number(Y(e,1));return t===5?`${s} \u2605`:s}number(e){return new Intl.NumberFormat(this.locale,{maximumFractionDigits:1}).format(e)}month(e,t="long"){return new Date(2e3,e-1,1).toLocaleDateString(this.locale,{month:t})}person(e){return e.user_id?this._users.find(t=>t.id===e.user_id)?.name||i("year.someone"):e.guest_id&&this.index.data.guests?.find(t=>t.id===e.guest_id)?.name||i("year.guest")}ownName(){let e=this.hass.user?.id;if(!e)return null;let t=Object.values(this.hass.states).find(s=>s.entity_id.startsWith("person.")&&s.attributes.user_id===e);return t?.attributes.friendly_name?String(t.attributes.friendly_name):this.hass.user?.name||null}helpers(){return{cigar:e=>b(this.index.cigars.get(e)),score:e=>this.score(e),month:e=>this.month(e),days:Xt,person:e=>this.person(e),flavor:(e,t)=>{let s=se(e);return s===e?t:s},names:We,number:e=>this.number(e)}}go(e,t=this.share){_(this,{view:"year",year:e,share:t},!0)}async redraw(){let e=this._data;if(!e?.year)return;let t=++this._token;this._busy=!0;try{let s=Hc(e,{place:this._place,people:this._people,name:this._name?this.ownName():null},this.helpers());Lc(this._canvas,s,this._shape,this._style);let n=await xs(this._canvas);if(t!==this._token)return;this._url&&URL.revokeObjectURL(this._url),this._file=new File([n],`vitola-year-${e.year}.jpg`,{type:n.type}),this._url=URL.createObjectURL(n),this._error=""}catch(s){this._error=w(s)}finally{t===this._token&&(this._busy=!1)}}remember(e){e.shape&&(this._shape=e.shape),e.style&&(this._style=e.style);let t={};try{t=JSON.parse(localStorage.getItem(Pn)??"{}")}catch{}localStorage.setItem(Pn,JSON.stringify({...t,shape:this._shape,style:this._style}))}get canShare(){try{return!!this._file&&typeof navigator.share=="function"&&!!navigator.canShare?.({files:[this._file]})}catch{return!1}}async shareFile(){if(this._file)try{await navigator.share({files:[this._file]})}catch(e){e?.name!=="AbortError"&&(this._error=i("share.shareFailed",{error:w(e)}))}}render(){let e=this._data;return e?e.year?l`
      ${this._error?l`<div class="error-box">${this._error}</div>`:u}
      ${e.years.length>1||!e.years.includes(e.year)?l`<div class="filters">
            ${B(e.years.includes(e.year)?e.years:[e.year,...e.years],e.year,t=>t&&this.go(t),{clearable:!1,label:String})}
          </div>`:u}
      ${e.smokes?this.share?this.renderShare(e):this.renderYear(e):l`<div class="card"><p class="muted">${i("year.noSmokes",{year:e.year})}</p></div>`}
    `:l`<div class="card">
        <h2>${i("year.noneTitle")}</h2>
        <p class="muted">${i("year.noneText")}</p>
      </div>`:this._error?l`<div class="error-box">${this._error}</div>`:l`<p class="muted">${i("common.loading")}</p>`}tiles(e){return l`<div class="tiles">
      ${e.map(([t,s])=>l`<div class="tile"><div class="tile-value">${t}</div><div class="muted">${s}</div></div>`)}
    </div>`}highlight(e,t,s){return l`<div class="highlight">
      <div class="muted">${e}</div>
      ${s?l`<button class="link value" @click=${s}>${t}</button>`:l`<div class="value">${t}</div>`}
    </div>`}renderYear(e){let t=this.helpers(),s=[[String(e.smokes),i("year.tileSmokes",{count:e.smokes})]];e.minutes&&s.push([this.number(Ss(e.minutes)),i("year.tileHours",{count:Ss(e.minutes)})]),e.new_brands?.length&&s.push([String(e.new_brands.length),i("year.tileNewBrands",{count:e.new_brands.length})]),e.new_countries?.length&&s.push([String(e.new_countries.length),i("year.tileNewCountries",{count:e.new_countries.length})]);let n=(e.months??[]).map((c,h)=>({label:this.month(h+1,"short"),value:c,text:i("year.monthReadout",{month:this.month(h+1),smokes:i("year.smokes",{count:c})})})),a=c=>()=>_(this,{view:"review",id:c}),d=c=>()=>_(this,{view:"cigar",id:c});return l`
      <section class="card">
        <div class="hero">
          <h2>${i("year.title",{year:e.year})}</h2>
          <button class="primary" @click=${()=>this.go(e.year,!0)}>${i("year.shareButton")}</button>
        </div>
        ${this.tiles(s)}
        ${e.minutes&&e.untimed?l`<p class="muted sub">${i("year.untimed",{count:e.untimed})}</p>`:u}
        ${e.minutes?u:l`<p class="muted sub">${i("year.noTimes")}</p>`}
      </section>

      <section class="card">
        <h2>${i("year.highlights")}</h2>
        ${e.top_scored?this.highlight(i("year.topScored"),i("year.cigarScore",{cigar:t.cigar(e.top_scored.cigar_id),score:this.score(e.top_scored.score)}),a(e.top_scored.review_id)):u}
        ${e.most_smoked?this.highlight(i("year.mostSmoked"),i("year.cigarTimes",{cigar:t.cigar(e.most_smoked.cigar_id),count:e.most_smoked.smokes}),d(e.most_smoked.cigar_id)):u}
        ${e.longest_rested?this.highlight(i("year.longestRested"),i("year.cigarRested",{cigar:t.cigar(e.longest_rested.cigar_id),rest:Xt(e.longest_rested.days)}),a(e.longest_rested.review_id)):u}
        ${e.favorite_place?this.highlight(i("year.favoritePlace"),i("year.placeSmokes",{place:e.favorite_place.name,count:e.favorite_place.smokes})):u}
        ${e.busiest_month?this.highlight(i("year.busiestMonth"),i("year.monthSmokes",{month:this.month(e.busiest_month.month),count:e.busiest_month.smokes})):u}
        ${e.new_brands?.length?this.highlight(i("year.newBrands"),e.new_brands.join(", ")):u}
        ${e.new_countries?.length?this.highlight(i("year.newCountries"),e.new_countries.join(", ")):u}
      </section>

      <section class="card">
        <h2>${i("year.perMonth")}</h2>
        <vitola-chart kind="columns" .points=${n} .yFormat=${c=>String(Math.round(c))}></vitola-chart>
      </section>

      ${e.flavors?.length?l`<section class="card">
            <h2>${i("year.topFlavors")}</h2>
            <p class="muted sub">${i("year.flavorsSub")}</p>
            ${Qe(e.flavors.map(c=>({label:t.flavor(c.key,c.label),value:c.smokes,text:i("year.smokes",{count:c.smokes})})))}
          </section>`:u}

      ${e.together?l`<section class="card">
            <h2>${i("year.withOthers")}</h2>
            <p class="muted sub">${i("year.togetherText",{smokes:i("year.smokes",{count:e.together.smokes}),gatherings:i("year.gatherings",{count:e.together.gatherings})})}</p>
            ${e.together.people.length?Qe(e.together.people.map(c=>({label:this.person(c),value:c.smokes,text:i("year.smokes",{count:c.smokes})}))):u}
          </section>`:u}
    `}renderShare(e){let t=e.favorite_place?.name,s=e.together?.people.length?We(e.together.people.slice(0,3).map(d=>this.person(d))):"",n=this.ownName(),a=(d,c,h,p)=>l`<label class="check"><input type="checkbox" .checked=${d} @change=${m=>c(m.target.checked)} />
        <span>${h} <span class="muted">${p}</span></span></label>`;return l`
      <div class="preview ${this._shape}">
        ${this._url?l`<img src=${this._url} alt=${i("year.previewAlt",{year:e.year})} />`:l`<div class="blank muted">${i("share.making")}</div>`}
      </div>
      <div class="card">
        <div class="actions first">
          ${this.canShare?l`<button class="primary" ?disabled=${this._busy} @click=${this.shareFile}>${i("share.share")}</button>`:u}
          ${this._url&&this._file?l`<a class="button ${this.canShare?"":"primary"}" href=${this._url} download=${this._file.name}>${i("share.saveImage")}</a>`:u}
        </div>
        <p class="muted">
          ${i("share.madeHere")} ${/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1?i("share.holdToSave"):""}
        </p>
      </div>
      <div class="card">
        <h3>${i("share.shape")}</h3>
        ${B(Mc,this._shape,d=>d&&this.remember({shape:d}),{clearable:!1,label:d=>i(Qu[d])})}
        <h3>${i("share.style")}</h3>
        ${B(Rc,this._style,d=>d&&this.remember({style:d}),{clearable:!1,label:d=>i(Zu[d])})}
      </div>
      <div class="card">
        <h3>${i("share.alsoShow")}</h3>
        <p class="muted">${i("year.alsoShowHelp")}</p>
        ${t?a(this._place,d=>this._place=d,i("year.tickPlace"),`(${t})`):u}
        ${s?a(this._people,d=>this._people=d,i("year.tickPeople"),`(${s})`):u}
        ${n?a(this._name,d=>this._name=d,i("year.tickName"),`(${n})`):u}
        ${!t&&!s&&!n?l`<p class="muted">${i("share.nothingToAdd")}</p>`:u}
        <p class="muted">${i("year.never")}</p>
      </div>
    `}static{this.styles=[C,dt,$`
      .filters {
        margin-bottom: 12px;
      }
      .sub {
        margin: 0 0 8px;
      }
      .hero {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        flex-wrap: wrap;
      }
      .hero h2 {
        margin: 0;
      }
      .tiles {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(130px, 1fr));
        gap: 8px;
        margin: 12px 0 8px;
      }
      .tile {
        background: var(--secondary-background-color);
        border-radius: 8px;
        padding: 8px 10px;
        min-width: 0;
      }
      .tile-value {
        font-size: 24px;
        font-weight: 500;
        font-variant-numeric: tabular-nums;
      }
      .tile .muted {
        font-size: 12px;
      }
      .highlight {
        padding: 8px 0;
        border-top: 1px solid var(--divider-color);
      }
      .highlight:first-of-type {
        border-top: none;
      }
      .highlight .muted {
        font-size: 12px;
      }
      .highlight .value {
        font-size: 16px;
        text-align: left;
        padding: 2px 0 0;
      }
      .preview {
        display: flex;
        justify-content: center;
        margin-bottom: 12px;
      }
      .preview img,
      .preview .blank {
        width: 100%;
        max-width: 420px;
        aspect-ratio: 1;
        border-radius: 12px;
        box-shadow: 0 1px 6px rgba(0, 0, 0, 0.25);
        display: block;
        -webkit-touch-callout: default;
      }
      .preview.story img,
      .preview.story .blank {
        aspect-ratio: 9 / 16;
        max-width: 300px;
      }
      .preview .blank {
        display: flex;
        align-items: center;
        justify-content: center;
        background: var(--secondary-background-color);
      }
      .card h3:first-child {
        margin-top: 0;
      }
      .actions.first {
        margin-top: 0;
        justify-content: flex-start;
      }
      a.button {
        display: inline-flex;
        align-items: center;
        font-size: 14px;
        font-weight: 500;
        border-radius: 18px;
        padding: 8px 16px;
        min-height: 36px;
        box-sizing: border-box;
        border: 1px solid var(--divider-color);
        text-decoration: none;
        color: var(--primary-color);
      }
      a.button.primary {
        background: var(--primary-color);
        color: var(--text-primary-color, #fff);
        border-color: var(--primary-color);
      }
      .check {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 6px 0;
      }
      .check input {
        width: 20px;
        height: 20px;
        flex: none;
      }
    `]}};x("vitola-year-view",En);var Hn=class extends k{constructor(){super(...arguments);this._error="";this._pending=new Map}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_error:{state:!0},_pending:{state:!0}}}render(){let e=Pl(et(this.index));if(!e.length)return l`<div class="card empty">
        <h2>${i("supplies.emptyTitle")}</h2>
        <p class="muted">${i("supplies.emptyText")}</p>
        ${this.index.readOnly?u:l`<button class="primary" @click=${()=>_(this,{view:"supply-form"})}>${i("supplies.add")}</button>`}
      </div>`;let t=e.filter(s=>vi({...s,count:this.count(s)})).length;return l`
      <div class="row summary">
        <span class="muted grow">${t?i("supplies.lowCount",{count:t}):i("supplies.noneLow")}</span>
        ${this.index.readOnly?u:l`<button class="link" @click=${()=>_(this,{view:"supply-form"})}>${i("supplies.add")}</button>`}
      </div>
      ${this._error?l`<div class="error-box">${this._error}</div>`:u}
      <div class="card list">${e.map(s=>this.renderRow(s))}</div>
      <p class="muted help">${i("supplies.help")}</p>
    `}count(e){return this._pending.get(e.id)??e.count}renderRow(e){let t=this.count(e),s=vi({...e,count:t}),n=P("supplyKind",e.kind),a=[e.kind==="humidity_pack"&&e.rh!=null?i("supplies.rh",{rh:e.rh}):n.toLocaleLowerCase()===e.name.toLocaleLowerCase()?"":n,e.size].filter(Boolean),d=this.index.readOnly,c=()=>!d&&_(this,{view:"supply-form",id:e.id});return l`<div class="supply">
      <div
        class="grow what"
        role=${d?u:"button"}
        tabindex=${d?u:"0"}
        @click=${c}
        @keydown=${h=>h.key==="Enter"&&c()}
      >
        <span class="name">${e.name}</span>
        <span class="muted">${a.join(" \xB7 ")}${e.note?l` · ${e.note}`:u}</span>
      </div>
      <div class="count">
        <span class=${s?"bad":""}>${Ct(e,t)}</span>
        ${s?l`<span class="chip low">${i("supplies.low")}</span>`:u}
      </div>
      ${d?u:l`<button class="step" aria-label=${i("supplies.less",{name:e.name})} ?disabled=${t===0} @click=${()=>this.step(e,-1)}>−</button>
            <button class="step" aria-label=${i("supplies.more",{name:e.name})} @click=${()=>this.step(e,1)}>+</button>`}
    </div>`}async step(e,t){let s=Math.max(0,this.count(e)+t);this._pending=new Map(this._pending).set(e.id,s),this._error="";try{await pt.adjust(this.hass,e.id,t)}catch(n){this._error=w(n);let a=new Map(this._pending);a.delete(e.id),this._pending=a}}willUpdate(e){if(e.has("index")&&this._pending.size){let t=new Map(this._pending);for(let s of et(this.index))t.get(s.id)===s.count&&t.delete(s.id);this._pending=t}}static{this.styles=[C,$`
      .summary {
        margin: 0 2px 10px;
      }
      .list {
        padding: 4px 12px;
      }
      .supply {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 10px 0;
        border-bottom: 1px solid var(--divider-color);
      }
      .supply:last-child {
        border-bottom: none;
      }
      .what {
        cursor: pointer;
        display: flex;
        flex-direction: column;
      }
      .name {
        font-weight: 500;
      }
      .count {
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        gap: 2px;
        white-space: nowrap;
      }
      .chip.low {
        background: rgba(219, 68, 55, 0.12);
        color: var(--error-color, #db4437);
      }
      button.step {
        width: 44px;
        height: 44px;
        padding: 0;
        font-size: 20px;
        border-radius: 50%;
        flex: none;
      }
      .help {
        margin: 8px 2px;
      }
      .empty {
        text-align: center;
      }
    `]}};x("vitola-supplies-view",Hn);var Xu=[62,65,69,72,75,84],Ln=class extends k{constructor(){super(...arguments);this._error="";this._busy=!1;this.save=async()=>{this._error="";let e=this.values();if(e){this._busy=!0;try{this.supplyId?await pt.update(this.hass,this.supplyId,e):await pt.add(this.hass,e),V(this)}catch(t){this._error=w(t)}finally{this._busy=!1}}};this.deleteSupply=async()=>{if(!(!this.supplyId||!confirm(i("supplies.confirmDelete",{name:this._d.name})))){this._busy=!0;try{await pt.remove(this.hass,this.supplyId),V(this)}catch(e){this._error=w(e)}finally{this._busy=!1}}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},supplyId:{attribute:!1},_d:{state:!0},_error:{state:!0},_busy:{state:!0}}}connectedCallback(){if(super.connectedCallback(),this._d)return;let e=this.supplyId?et(this.index).find(t=>t.id===this.supplyId):void 0;this._d=e?{name:e.name,kind:e.kind,rh:e.rh==null?"":String(e.rh),size:e.size,count:String(e.count),unit:e.unit,threshold:e.low_stock_threshold==null?"":String(e.low_stock_threshold),note:e.note}:{name:"",kind:"humidity_pack",rh:"69",size:"",count:"0",unit:"",threshold:"",note:""}}set(e,t){this._d={...this._d,[e]:t}}defaultName(){let e=this._d;return e.kind==="other"?"":e.kind!=="humidity_pack"?P("supplyKind",e.kind):e.rh?[i("supplies.packName",{rh:e.rh}),e.size.trim()].filter(Boolean).join(" "):""}render(){if(!this._d)return u;if(this.supplyId&&!et(this.index).some(n=>n.id===this.supplyId))return l`<div class="card">${i("supplies.gone")}</div>`;let e=this._d,t=e.kind==="humidity_pack",s=n=>a=>this.set(n,a.target.value);return l`
      <div class="card">
        <div class="fields">
          <label class="field">
            ${i("supplies.kind")}
            <select @change=${n=>this.set("kind",n.target.value)}>
              ${_s.map(n=>l`<option value=${n} ?selected=${n===e.kind}>${P("supplyKind",n)}</option>`)}
            </select>
          </label>
          ${t?l`<label class="field">
                  ${i("supplies.rhLabel")}
                  <input type="number" inputmode="numeric" min="40" max="90" list="rh-choices" .value=${e.rh} @input=${s("rh")} />
                  <datalist id="rh-choices">${Xu.map(n=>l`<option value=${n}></option>`)}</datalist>
                </label>
                <label class="field">
                  ${i("supplies.size")}
                  <input .value=${e.size} placeholder=${i("supplies.sizePlaceholder")} @input=${s("size")} />
                </label>`:u}
          <label class="field wide">
            ${i("supplies.name")}
            <input .value=${e.name} placeholder=${this.defaultName()||i("supplies.namePlaceholder")} @input=${s("name")} />
          </label>
          <label class="field">
            ${i("supplies.count")}
            <input type="number" inputmode="numeric" min="0" .value=${e.count} @input=${s("count")} />
          </label>
          <label class="field">
            ${i("supplies.unit")}
            <input .value=${e.unit} placeholder=${Ct({count:2,unit:"",kind:e.kind}).replace(/^2\s*/,"")} @input=${s("unit")} />
          </label>
          <label class="field">
            ${i("supplies.threshold")}
            <input type="number" inputmode="numeric" min="0" placeholder=${i("supplies.optional")} .value=${e.threshold} @input=${s("threshold")} />
          </label>
        </div>
        <p class="muted">${i("supplies.thresholdHelp")}</p>
        <label class="field">
          ${i("supplies.note")}
          <textarea .value=${e.note} @input=${s("note")}></textarea>
        </label>
      </div>
      ${this._error?l`<div class="error-box">${this._error}</div>`:u}
      <div class="actions">
        ${this.supplyId?l`<button class="danger" ?disabled=${this._busy} @click=${this.deleteSupply}>${i("common.delete")}</button>`:u}
        <span class="grow"></span>
        <button @click=${()=>V(this)}>${i("common.cancel")}</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>${this.supplyId?i("common.save"):i("supplies.add")}</button>
      </div>
    `}values(){let e=this._d,t=e.name.trim()||this.defaultName();if(!t)return void(this._error=i("supplies.nameMissing"));let s=d=>d.trim()===""?null:Math.max(0,Math.round(Number(d))),n=s(e.count)??0,a=s(e.threshold);return Number.isNaN(n)||Number.isNaN(a)?void(this._error=i("supplies.notANumber")):{name:t,kind:e.kind,rh:e.kind==="humidity_pack"?s(e.rh):null,size:e.kind==="humidity_pack"?e.size.trim():"",count:n,unit:e.unit.trim(),low_stock_threshold:a,note:e.note.trim()}}static{this.styles=[C,$`
      .actions .grow {
        flex: 1;
      }
    `]}};x("vitola-supply-form",Ln);var ep=["indoor","outdoor","covered_outdoor"],tp=800,Mn=o=>String(o).padStart(2,"0");function ip(o){let r=Math.max(0,Math.floor(o/1e3));return`${Math.floor(r/3600)}:${Mn(Math.floor(r/60)%60)}:${Mn(r%60)}`}function sp(o){let r=Math.max(0,Math.floor(o/6e4));return r<60?i("smoke.elapsedMin",{minutes:r}):i("smoke.elapsedHours",{hours:Math.floor(r/60),minutes:Mn(r%60)})}function Rn(o){return o.thirds_at.final?"final":o.thirds_at.second?"second":"first"}var An=class extends k{constructor(){super(...arguments);this._tab="first";this._thirds=null;this._editing=!1;this._busy=!1;this._error="";this._dirty=!1;this._syncedAt="";this.finish=()=>this.run(async()=>{await this.saveThirds();let e=await E.smokeFinish(this.hass,this.sessionId);_(this,{view:"review-form",id:e.id},!0)});this.cancel=()=>{let e=this.session;confirm(e?.from_stock?i("smoke.confirmCancelStock"):i("smoke.confirmCancel"))&&this.run(async()=>{window.clearTimeout(this._saveTimer),this._dirty=!1,await E.smokeCancel(this.hass,this.sessionId),_(this,{view:"humidors"},!0)})}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},sessionId:{attribute:!1},_tab:{state:!0},_thirds:{state:!0},_editing:{state:!0},_busy:{state:!0},_error:{state:!0}}}connectedCallback(){super.connectedCallback(),this._tick=window.setInterval(()=>this.requestUpdate(),1e3);let e=this.session;e&&(this._tab=Rn(e))}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this._tick),this._dirty&&this.saveThirds()}get session(){return this.index.data.sessions.find(e=>e.id===this.sessionId)}willUpdate(){let e=this.session;e&&!this._dirty&&e.updated_at!==this._syncedAt&&(this._thirds=structuredClone(e.thirds),this._syncedAt=e.updated_at)}async run(e){this._busy=!0,this._error="";try{await e()}catch(t){this._error=w(t)}finally{this._busy=!1}}changeThird(e,t){this._thirds&&(this._thirds={...this._thirds,[e]:{...this._thirds[e],...t}},this._dirty=!0,window.clearTimeout(this._saveTimer),this._saveTimer=window.setTimeout(()=>this.saveThirds(),tp))}async saveThirds(){if(window.clearTimeout(this._saveTimer),!this._dirty||!this._thirds)return;let e=this._thirds;this._dirty=!1;try{let t=await E.smokeUpdate(this.hass,this.sessionId,{thirds:e});this._syncedAt=t.updated_at}catch(t){this._dirty=!0,this._error=w(t)}}mark(e){let t=e==="second"?"first":"second";this.run(async()=>{await this.saveThirds(),await E.smokeMark(this.hass,this.sessionId,e),this._tab=t})}saveSession(e){this.run(()=>E.smokeUpdate(this.hass,this.sessionId,e))}render(){let e=this.session;if(!e)return l`<div class="card">
        <h2>${i("smoke.overTitle")}</h2>
        <p class="muted">${i("smoke.overText")}</p>
        <button class="primary" @click=${()=>_(this,{view:"journal"},!0)}>${i("smoke.toJournal")}</button>
      </div>`;if(this.index.readOnly&&e.smoked_by!=null&&e.smoked_by!==this.hass.user?.id)return Ot();let t=new Date(e.started_at).getTime(),s=Date.now(),n=e.place_id?this.index.places.get(e.place_id):void 0,a=Rn(e),d=h=>h?new Date(h).toLocaleTimeString(this.hass.locale?.language||this.hass.language,{hour:"numeric",minute:"2-digit"}):"",c=Math.round(this.index.data.session_limit_min/60);return l`
      <div class="card live">
        <div class="clock" role="timer" aria-label=${i("smoke.clockLabel")}>${ip(s-t)}</div>
        <div class="now">${je(a)}</div>
        <div class="muted">
          ${i("smoke.lit",{time:d(e.started_at)})}${n?l` · ${n.name}`:u}${e.setting&&e.setting!==n?.setting?l` · ${P("setting",e.setting).toLowerCase()}`:u}
          <button class="link" @click=${()=>this._editing=!this._editing}>${this._editing?i("common.done"):i("smoke.change")}</button>
        </div>
        ${this._editing?this.renderEdit(e):u}
        <div class="marks">
          ${["second","final"].map(h=>e.thirds_at[h]?l`<button class="mark done" disabled>✓ ${P("third",h)} · ${d(e.thirds_at[h])}</button>`:l`<button class="mark" ?disabled=${this._busy} @click=${()=>this.mark(h)}>${je(h)}</button>`)}
        </div>
      </div>

      ${this._error?l`<div class="error-box">${this._error}</div>`:u}

      <div class="actions finish">
        <button class="primary big" ?disabled=${this._busy} @click=${this.finish}>${i("smoke.finish")}</button>
      </div>

      ${this._thirds?l`<div class="card">
            <h3>${i("smoke.notesAsYouGo")}</h3>
            <div class="tabs" role="tablist">
              ${ve.map(h=>l`<button role="tab" aria-selected=${this._tab===h?"true":"false"} @click=${()=>this._tab=h}>
                  ${P("third",h)}${this._thirds[h].flavors.length?l` <span class="chip">${this._thirds[h].flavors.length}</span>`:u}
                </button>`)}
            </div>
            ${ds(this.index,this._thirds[this._tab],h=>this.changeThird(this._tab,h))}
          </div>`:u}

      <div class="card">
        <h3>${i("smoke.photos")}</h3>
        <vitola-photos
          .hass=${this.hass}
          .photoIds=${e.photo_ids}
          kind="smoke"
          editable
          @photos-changed=${h=>this.saveSession({photo_ids:h.detail})}
        ></vitola-photos>
      </div>

      <p class="muted small">${i("smoke.footnote",{hours:c})}</p>
      <div class="actions">
        <button class="danger" ?disabled=${this._busy} @click=${this.cancel}>${i("smoke.cancelSmoke")}</button>
      </div>
    `}renderEdit(e){return l`<div class="edit">
      <div class="fields">
        <label class="field">
          ${i("smoke.litAt")}
          <input
            type="datetime-local"
            .value=${Ae(e.started_at)}
            @change=${t=>{let s=t.target.value;s&&this.saveSession({started_at:Ne(s)})}}
          />
        </label>
        <label class="field">
          ${i("smoke.place")}
          <select @change=${t=>this.saveSession({place_id:t.target.value||null})}>
            <option value="" ?selected=${!e.place_id}>${i("common.notSet")}</option>
            ${this.index.data.places.map(t=>l`<option value=${t.id} ?selected=${t.id===e.place_id}>${t.name}</option>`)}
          </select>
        </label>
      </div>
      ${B(ep,e.setting,t=>this.saveSession({setting:t}),{label:t=>P("setting",t)})}
    </div>`}static{this.styles=[C,hs,$`
      .live {
        text-align: center;
      }
      .clock {
        font-size: 56px;
        font-weight: 300;
        font-variant-numeric: tabular-nums;
        line-height: 1.1;
        margin: 8px 0 4px;
      }
      .now {
        font-size: 17px;
        margin-bottom: 4px;
      }
      .edit {
        text-align: left;
        margin-top: 12px;
      }
      .marks {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 8px;
        margin-top: 16px;
      }
      .mark {
        min-height: 56px;
        border-radius: 14px;
        font-size: 15px;
      }
      .mark.done {
        opacity: 1;
        color: var(--secondary-text-color);
        font-weight: 400;
      }
      .finish {
        margin: 0 0 12px;
      }
      .big {
        width: 100%;
        min-height: 56px;
        border-radius: 16px;
        font-size: 17px;
      }
      .small {
        font-size: 13px;
        margin: 4px 4px 0;
      }
    `]}};x("vitola-smoke-view",An);var Nn=class extends k{constructor(){super(...arguments);this.sessions=[]}static{this.properties={hass:{attribute:!1},index:{attribute:!1},sessions:{attribute:!1}}}connectedCallback(){super.connectedCallback(),this._tick=window.setInterval(()=>this.requestUpdate(),15e3)}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this._tick)}render(){return this.sessions.map(e=>l`<button class="bar" @click=${()=>_(this,{view:"smoke",id:e.id})}>
        <span class="dot" aria-hidden="true"></span>
        <span class="grow name">${b(this.index.cigars.get(e.cigar_id))}</span>
        <span class="time">${je(Rn(e))} · ${sp(Date.now()-new Date(e.started_at).getTime())}</span>
      </button>`)}static{this.styles=[C,$`
      .bar {
        display: flex;
        align-items: center;
        gap: 10px;
        width: 100%;
        min-height: 48px;
        margin-bottom: 12px;
        padding: 8px 14px;
        border-radius: 12px;
        border: none;
        background: var(--primary-color);
        color: var(--text-primary-color, #fff);
        text-align: left;
      }
      .name {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .time {
        font-weight: 400;
        white-space: nowrap;
        font-variant-numeric: tabular-nums;
      }
      .dot {
        width: 10px;
        height: 10px;
        border-radius: 50%;
        background: currentColor;
        animation: glow 2s ease-in-out infinite;
      }
      @keyframes glow {
        50% {
          opacity: 0.3;
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .dot {
          animation: none;
        }
      }
    `]}};x("vitola-smoke-bar",Nn);var Ts={high:0,normal:1,low:2};function rp(o,r){return r?o.user?.id===r?i("wishlist.you"):Object.values(o.states).find(t=>t.entity_id.startsWith("person.")&&t.attributes.user_id===r)?.attributes.friendly_name??"":""}var On=class extends k{constructor(){super(...arguments);this._sort="priority";this._editing=null;this._draft={note:"",priority:"normal",product_url:"",quantity:""};this._busy=!1;this._error=""}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_sort:{state:!0},_editing:{state:!0},_draft:{state:!0},_busy:{state:!0},_error:{state:!0}}}async run(e){this._busy=!0,this._error="";try{await e(),this._editing=null}catch(t){this._error=w(t)}finally{this._busy=!1}}sorted(e){let t=(a,d)=>d.created_at.localeCompare(a.created_at),s=a=>b(this.index.cigars.get(a.cigar_id)),n=[...e];if(this._sort==="priority")n.sort((a,d)=>Ts[a.priority]-Ts[d.priority]||t(a,d));else if(this._sort==="brand")n.sort((a,d)=>s(a).localeCompare(s(d)));else if(this._sort==="rating"){let a=d=>this.index.cigars.get(d.cigar_id);n.sort((d,c)=>Oi(a(d),a(c))||Ts[d.priority]-Ts[c.priority]||t(d,c))}else n.sort(t);return n}render(){let e=br(this.index).filter(n=>this.index.cigars.has(n.cigar_id)),t=this.sorted(e.filter(n=>!n.bought_on)),s=e.filter(n=>n.bought_on).sort((n,a)=>(a.bought_on??"").localeCompare(n.bought_on??""));return l`
      ${this._error?l`<div class="error-box">${this._error}</div>`:u}
      ${t.length?l`<div class="row bar">
              <span class="muted grow">${i("common.cigars",{count:t.length})}</span>
              <label class="muted sort">
                ${i("wishlist.sort")}
                <select @change=${n=>this._sort=n.target.value}>
                  <option value="priority" ?selected=${this._sort==="priority"}>${i("wishlist.sortPriority")}</option>
                  <option value="newest" ?selected=${this._sort==="newest"}>${i("wishlist.sortNewest")}</option>
                  <option value="brand" ?selected=${this._sort==="brand"}>${i("wishlist.sortBrand")}</option>
                  <option value="rating" ?selected=${this._sort==="rating"}>${i("wishlist.sortRating")}</option>
                </select>
              </label>
            </div>
            ${t.map(n=>this.renderEntry(n))}`:l`<div class="card empty">
            <h2>${i("wishlist.emptyTitle")}</h2>
            <p class="muted">${i("wishlist.emptyText")}</p>
            ${this.index.readOnly?u:l`<button class="primary" @click=${()=>_(this,{view:"wishlist-add"})}>${i("wishlist.addCigar")}</button>`}
          </div>`}
      ${s.length?l`<details class="card bought">
            <summary><h3>${i("wishlist.boughtCount",{count:s.length})}</h3></summary>
            ${s.map(n=>this.renderBought(n))}
          </details>`:u}
    `}renderEntry(e){let t=this.index.cigars.get(e.cigar_id),s=de(t),n=this.index.stock(t.id),a=this.index.averageScore(this.index.reviewsOf(t.id)),d=rp(this.hass,e.created_by),c=me(this.hass,t),h=this._editing===e.id;return l`<div class="card entry">
      <div class="row top">
        ${s?l`<vitola-photo class="thumb" .hass=${this.hass} .photoId=${s}></vitola-photo>`:l`<div class="thumb blank" aria-hidden="true"></div>`}
        <div class="grow">
          <div class="row top">
            <a href="#" class="name plain grow" @click=${p=>(p.preventDefault(),_(this,{view:"cigar",id:t.id}))}>
              ${b(t)}
            </a>
            ${Wt(this.index.settings,{cigar:t,yours:a})}
          </div>
          ${c||t.shape?l`<div class="muted">${[P("shape",t.shape),c].filter(Boolean).join(" \xB7 ")}</div>`:u}
          <div class="row wrap chips">
            ${e.priority!=="normal"?l`<span class="chip prio-${e.priority}">${e.priority==="high"?i("wishlist.priorityHigh"):i("wishlist.priorityLow")}</span>`:u}
            <span class="chip">${n?i("wishlist.inStock",{count:n}):i("wishlist.noneInStock")}</span>
            ${e.quantity?l`<span class="chip">${i("wishlist.want",{count:e.quantity})}</span>`:u}
          </div>
        </div>
      </div>
      ${e.note?l`<p class="note">${e.note}</p>`:u}
      <div class="muted small">
        ${d?i("wishlist.addedBy",{date:z(this.hass,e.created_at.slice(0,10)),who:d}):i("wishlist.added",{date:z(this.hass,e.created_at.slice(0,10))})}${e.product_url?l` · <a href=${e.product_url} target="_blank" rel="noreferrer">${i("wishlist.link")}</a>`:u}
      </div>
      ${this.index.readOnly?u:l`<div class="row buttons">
            <button class="primary" @click=${()=>_(this,{view:"purchase",wishlistId:e.id})}>${i("wishlist.buy")}</button>
            <button ?disabled=${this._busy} @click=${()=>this.edit(e)}>${h?i("common.close"):i("common.edit")}</button>
          </div>`}
      ${h?this.renderEdit(e):u}
    </div>`}edit(e){if(this._editing===e.id){this._editing=null;return}this._editing=e.id,this._draft={note:e.note,priority:e.priority,product_url:e.product_url??"",quantity:e.quantity?String(e.quantity):""}}renderEdit(e){let t=this._draft,s=n=>this._draft={...t,...n};return l`<div class="drawer fields">
      <label class="field wide">
        ${i("wishlist.note")}
        <textarea
          placeholder=${i("wishlist.notePlaceholder")}
          .value=${t.note}
          @input=${n=>s({note:n.target.value})}
        ></textarea>
      </label>
      <div class="field wide">
        ${i("wishlist.priority")}
        ${B(os,t.priority,n=>s({priority:n??"normal"}),{clearable:!1,label:n=>P("priority",n)})}
      </div>
      <label class="field wide">
        ${i("wishlist.productLink")}
        <input type="url" inputmode="url" placeholder="https://…" .value=${t.product_url} @input=${n=>s({product_url:n.target.value})} />
      </label>
      <label class="field">
        ${i("wishlist.howMany")}
        <input type="number" inputmode="numeric" min="1" .value=${t.quantity} @input=${n=>s({quantity:n.target.value})} />
      </label>
      <div class="actions wide">
        <button class="danger" ?disabled=${this._busy} @click=${()=>this.run(()=>ze.remove(this.hass,e.id))}>
          ${i("wishlist.removeFromWishlist")}
        </button>
        <button
          class="primary"
          ?disabled=${this._busy}
          @click=${()=>this.run(()=>ze.update(this.hass,e.id,{note:t.note,priority:t.priority,product_url:t.product_url.trim()||null,quantity:parseInt(t.quantity,10)||null}))}
        >
          ${i("common.save")}
        </button>
      </div>
    </div>`}renderBought(e){let t=this.index.cigars.get(e.cigar_id);return l`<div class="bought-row">
      <div class="grow">
        <a href="#" class="plain" @click=${s=>(s.preventDefault(),_(this,{view:"cigar",id:t.id}))}>${b(t)}</a>
        <div class="muted small">${i("wishlist.boughtOn",{date:z(this.hass,e.bought_on)})}${e.note?` \xB7 ${e.note}`:""}</div>
      </div>
      ${this.index.readOnly?u:l`<button class="link" ?disabled=${this._busy} @click=${()=>this.run(()=>ze.restore(this.hass,e.id))}>${i("wishlist.putBack")}</button>
            <button
              class="link danger"
              ?disabled=${this._busy}
              @click=${()=>confirm(i("wishlist.confirmDelete",{name:b(t)}))&&this.run(()=>ze.remove(this.hass,e.id))}
            >
              ${i("common.delete")}
            </button>`}
    </div>`}static{this.styles=[C,at,$`
      .bar {
        margin: 0 2px 10px;
      }
      .sort {
        display: flex;
        align-items: center;
        gap: 6px;
      }
      .sort select {
        width: auto;
        padding: 6px 8px;
      }
      .entry {
        padding: 12px;
      }
      .top {
        align-items: flex-start;
      }
      .thumb {
        width: 112px;
        height: 112px;
        flex: none;
        border-radius: 8px;
      }
      .thumb.blank {
        background: var(--secondary-background-color);
      }
      .name {
        font-weight: 500;
        display: block;
      }
      a.plain {
        color: var(--primary-text-color);
        text-decoration: none;
      }
      .chips {
        gap: 4px;
        margin-top: 4px;
      }
      .prio-high {
        background: var(--primary-color);
        color: var(--text-primary-color, #fff);
      }
      .note {
        white-space: pre-wrap;
        margin: 10px 0 4px;
      }
      .small {
        font-size: 13px;
      }
      .entry > .small {
        margin-top: 8px;
      }
      .buttons {
        margin-top: 10px;
      }
      .buttons .primary {
        flex: 1;
        min-height: 44px;
      }
      .buttons button {
        min-height: 44px;
      }
      .drawer {
        margin-top: 12px;
        padding: 12px;
        border-radius: 8px;
        background: var(--secondary-background-color);
      }
      .drawer .actions {
        margin-top: 0;
      }
      .bought summary {
        cursor: pointer;
        list-style: none;
      }
      .bought summary h3 {
        display: inline;
        margin: 0;
      }
      .bought-row {
        display: flex;
        align-items: center;
        gap: 4px;
        padding: 10px 0;
        border-bottom: 1px solid var(--divider-color);
      }
      .bought-row:last-child {
        border-bottom: none;
      }
      .empty {
        text-align: center;
      }
    `]}};x("vitola-wishlist-view",On);var Me="__new__",Fn=class extends k{constructor(){super(...arguments);this._cigar="";this._newCigar={};this._note="";this._priority="normal";this._url="";this._quantity="";this._useCigar=!0;this._usePicture=!1;this._reading=!1;this._linkError="";this._busy=!1;this._error="";this.save=async()=>{if(this._error="",!this._cigar)return void(this._error=i("wishlist.pickOrNew"));if(this._cigar===Me&&!this._newCigar.brand?.trim())return void(this._error=i("wishlist.newNeedsBrand"));let e={note:this._note,priority:this._priority,product_url:this._url.trim()||null,quantity:parseInt(this._quantity,10)||null};this._busy=!0;try{await ze.add(this.hass,this._cigar===Me?{new_cigar:this._newCigar}:{cigar_id:this._cigar},e),_(this,{view:"wishlist"},!0)}catch(t){this._error=w(t)}finally{this._busy=!1}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_cigar:{state:!0},_newCigar:{state:!0},_note:{state:!0},_priority:{state:!0},_url:{state:!0},_quantity:{state:!0},_found:{state:!0},_useCigar:{state:!0},_usePicture:{state:!0},_reading:{state:!0},_linkError:{state:!0},_busy:{state:!0},_error:{state:!0}}}connectedCallback(){super.connectedCallback(),!this._cigar&&!this.index.data.cigars.length&&(this._cigar=Me)}async readLink(){let e=this._url.trim();if(!/^https?:\/\//i.test(e)){this._linkError=i("purchase.pasteHttps");return}this._reading=!0,this._linkError="",this._found=void 0;try{let t=await E.readLink(this.hass,e);this._found=t,this._useCigar=!!(t.cigar_id||t.cigar.brand)&&(this._cigar===""||this._cigar===Me),this._usePicture=!1}catch(t){this._linkError=w(t)}finally{this._reading=!1}}async useFound(){let e=this._found;if(e){if(this._useCigar)if(e.cigar_id)this._cigar=e.cigar_id;else{let t={...this._newCigar};for(let[s,n]of Object.entries(e.cigar)){let a=s;n!=null&&n!==""&&(t[a]==null||t[a]==="")&&(t[a]=n)}this._cigar=Me,this._newCigar=t}if(this._usePicture&&e.image_url&&this._cigar===Me){this._reading=!0;try{let t=await E.linkImage(this.hass,e.image_url);this._newCigar={...this._newCigar,photo_ids:[...this._newCigar.photo_ids??[],t.id]}}catch(t){this._linkError=i("purchase.pictureFailed",{error:w(t)})}finally{this._reading=!1}}this._found=void 0}}renderFound(e){let t=e.cigar_id?this.index.cigars.get(e.cigar_id):void 0,s=e.cigar,n=!e.cigar_id&&(this._useCigar||this._cigar===Me),a=(d,c,h,p=!1)=>l`<label class="tick">
      <input type="checkbox" .checked=${d&&!p} ?disabled=${p} @change=${m=>c(m.target.checked)} />
      <span>${h}</span>
    </label>`;return l`<div class="wide found">
      <div class="muted small">${i("purchase.foundOn",{domain:e.facts.domain,name:e.name||e.facts.product_name})}</div>
      ${s.brand||t?a(this._useCigar,d=>this._useCigar=d,t?l`${i("purchase.foundCigar")} <strong>${b(t)}</strong> ${i("purchase.foundAlready")}`:l`${i("purchase.foundNewCigar")} <strong>${[s.brand,s.line].filter(Boolean).join(" ")}</strong>${s.shape?`, ${P("shape",s.shape)}`:""}${s.length_mm&&s.ring_gauge?`, ${s.length_mm} mm \xD7 ${s.ring_gauge}`:""}`):l`<div class="muted small">${i("purchase.foundNoDetails")}</div>`}
      ${e.image_url?a(this._usePicture,d=>this._usePicture=d,n?i("purchase.useStorePicture"):i("purchase.useStorePictureNewOnly"),!n):u}
      <div class="row">
        <button class="link" @click=${()=>this._found=void 0}>${i("purchase.dismiss")}</button>
        <span class="grow"></span>
        <button class="primary" ?disabled=${this._reading} @click=${()=>this.useFound()}>${this._reading?i("purchase.fetchingPicture"):i("purchase.useThese")}</button>
      </div>
      <div class="muted small">${i("purchase.foundHint")}</div>
    </div>`}render(){let e=[...this.index.data.cigars].sort((s,n)=>b(s).localeCompare(b(n))),t=this._cigar&&this._cigar!==Me?ui(this.index,this._cigar):void 0;return l`
      <div class="card">
        <div class="fields">
          <label class="field wide">
            ${i("wishlist.productLink")}
            <input type="url" inputmode="url" placeholder=${i("purchase.linkPlaceholder")} .value=${this._url} @input=${s=>this._url=s.target.value} />
          </label>
          <div class="wide row link-row">
            <button class="link" ?disabled=${!this._url.trim()||this._reading} @click=${()=>this.readLink()}>
              ${this._reading?i("purchase.reading"):i("purchase.fillFromLink")}
            </button>
            <span class="muted small">${i("purchase.fillFromLinkHint")}</span>
          </div>
          ${this._linkError?l`<div class="wide error-box">${this._linkError}</div>`:u}
          ${this._found?this.renderFound(this._found):u}
          <label class="field wide">
            ${i("wishlist.cigar")}
            <select @change=${s=>this._cigar=s.target.value}>
              <option value="" ?selected=${this._cigar===""} disabled>${i("wishlist.pickCigar")}</option>
              ${e.map(s=>l`<option value=${s.id} ?selected=${this._cigar===s.id}>
                  ${ui(this.index,s.id)?i("wishlist.onWishlistOption",{name:b(s)}):b(s)}
                </option>`)}
              <option value=${Me} ?selected=${this._cigar===Me}>${i("wishlist.newCigar")}</option>
            </select>
          </label>
          ${t?l`<div class="wide muted small">${i("wishlist.alreadyOn")}</div>`:u}
        </div>
        ${this._cigar===Me?l`<vitola-cigar-fields
              .hass=${this.hass}
              .values=${this._newCigar}
              scan
              @use-cigar=${s=>this._cigar=s.detail}
              @change=${s=>this._newCigar=s.target.values}
            ></vitola-cigar-fields>`:u}
      </div>

      <div class="card">
        <div class="fields">
          <label class="field wide">
            ${i("wishlist.note")}
            <textarea placeholder=${i("wishlist.notePlaceholder")} .value=${this._note} @input=${s=>this._note=s.target.value}></textarea>
          </label>
          <div class="field wide">
            ${i("wishlist.priority")}
            ${B(os,this._priority,s=>this._priority=s??"normal",{clearable:!1,label:s=>P("priority",s)})}
          </div>
          <label class="field">
            ${i("wishlist.howMany")}
            <input type="number" inputmode="numeric" min="1" placeholder=${i("wishlist.optional")} .value=${this._quantity} @input=${s=>this._quantity=s.target.value} />
          </label>
        </div>
      </div>

      ${this._error?l`<div class="error-box">${this._error}</div>`:u}
      <div class="actions">
        <button @click=${()=>V(this)}>${i("common.cancel")}</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>${i("wishlist.addToWishlist")}</button>
      </div>
    `}static{this.styles=[C,$`
      .small {
        font-size: 13px;
      }
      .link-row {
        margin: -6px 0 12px;
        gap: 4px;
        flex-wrap: wrap;
      }
      .found {
        display: flex;
        flex-direction: column;
        gap: 8px;
        padding: 12px;
        margin-bottom: 12px;
        border-radius: 8px;
        background: var(--secondary-background-color);
      }
      .tick {
        display: flex;
        gap: 8px;
        align-items: flex-start;
        color: var(--primary-text-color);
        font-size: 14px;
      }
      .tick input {
        width: auto;
        margin-top: 2px;
      }
    `]}};x("vitola-wishlist-add",Fn);var Ac=["square","story"],Nc=["light","dark"],np={square:"share.shapeSquare",story:"share.shapeStory"},op={light:"share.styleLight",dark:"share.styleDark"},Oc="vitola.share",ap={partlycloudy:"share.weatherPartlycloudy","clear-night":"share.weatherClearNight","lightning-rainy":"share.weatherLightningRainy","snowy-rainy":"share.weatherSnowyRainy",windy:"share.weatherWindy","windy-variant":"share.weatherWindyVariant"},Dn=new Map;function lp(o,r){let e=Dn.get(r);return e||(e=Gt(o,r,"full").then(async t=>{let s=await fetch(t,{credentials:"same-origin"});if(!s.ok)throw new Error(s.statusText);let n=await s.blob();if("createImageBitmap"in window)return createImageBitmap(n);let a=new Image;return a.src=URL.createObjectURL(n),await a.decode(),a}),e.catch(()=>Dn.delete(r)),Dn.set(r,e)),e}function Fc(o,r=6){let e=new Map;for(let t of o)for(let s of ve)for(let n of t.thirds[s]?.flavors??[])e.set(n.tag,(e.get(n.tag)??0)+n.intensity);return[...e.entries()].sort((t,s)=>s[1]-t[1]||t[0].localeCompare(s[0])).slice(0,r).map(([t])=>t)}var Bn=class extends k{constructor(){super(...arguments);this._shape="square";this._style="light";this._place=!1;this._conditions=!1;this._smoker=!1;this._url="";this._busy=!1;this._note="";this._error="";this._token=0;this._canvas=document.createElement("canvas");this._drawn="";this._for=""}static{this.properties={hass:{attribute:!1},index:{attribute:!1},reviewId:{attribute:!1},cigarId:{attribute:!1},_shape:{state:!0},_style:{state:!0},_photo:{state:!0},_place:{state:!0},_conditions:{state:!0},_smoker:{state:!0},_url:{state:!0},_file:{state:!0},_busy:{state:!0},_note:{state:!0},_error:{state:!0}}}connectedCallback(){super.connectedCallback();try{let e=JSON.parse(localStorage.getItem(Oc)??"{}");Ac.includes(e.shape)&&(this._shape=e.shape),Nc.includes(e.style)&&(this._style=e.style)}catch{}}disconnectedCallback(){super.disconnectedCallback(),this._url&&URL.revokeObjectURL(this._url),this._url="",this._drawn=""}get review(){return this.reviewId?this.index.reviews.get(this.reviewId):void 0}get cigar(){let e=this.review?.cigar_id??this.cigarId;return e?this.index.cigars.get(e):void 0}photoChoices(){let e=this.cigar,t=[...this.review?.photo_ids??[],...e?.photo_ids??[],e?.band_photo_id];return[...new Set(t.filter(s=>!!s&&this.index.photos.has(s)))]}smokerName(e){let t=e.smoked_by??e.created_by;if(!t)return null;let s=Object.values(this.hass.states).find(n=>n.entity_id.startsWith("person.")&&n.attributes.user_id===t);return s?.attributes.friendly_name?String(s.attributes.friendly_name):this.hass.user?.id===t?this.hass.user.name:null}conditionsText(e){let t=e.conditions??{},s=t.condition?ap[String(t.condition.value)]:void 0;return[t.condition&&(s?i(s):Te("condition",t.condition)),t.temperature&&Te("temperature",t.temperature)].filter(Boolean).join(", ")}scale(){let e=Number(this.index.settings.score_scale);return{scale:e===5?"\u2605 / 5":`/ ${e}`,score:t=>t==null?"":String(Y(t*e/100,e===100?0:1))}}content(e){let t=this.cigar,{scale:s,score:n}=this.scale(),a=t?[me(this.hass,t),[P("shape",t.shape),t.box_pressed?i("common.boxPressed"):""].filter(Boolean).join(", ")].filter(Boolean).join(" \xB7 "):"",d=this.review;if(d){let m=this._place&&d.place_id?this.index.places.get(d.place_id)?.name??"":"",g=this._smoker?this.smokerName(d):null;return{name:b(t),specs:a,score:n(d.score),scale:s,scoreNote:"",meta:[[z(this.hass,d.started_at.slice(0,10)),m].filter(Boolean).join(" \xB7 "),[this._conditions?this.conditionsText(d):"",g?i("share.smokedBy",{name:g}):""].filter(Boolean).join(" \xB7 ")].filter(Boolean),flavors:Fc([d]).map(se),summary:d.summary.trim(),pairing:d.pairing_drink.trim(),photo:e}}if(!t)return null;let c=this.index.reviewsOf(t.id),h=this.index.averageScore(c),p=c.filter(m=>m.score!=null).length;return{name:b(t),specs:a,score:n(h),scale:s,scoreNote:p?i("share.averageOf",{count:p}):"",meta:[[t.wrapper,t.country_of_origin,t.strength?i("share.strength",{strength:P("strength",t.strength)}):""].filter(Boolean).join(" \xB7 ")].filter(Boolean),flavors:Fc(c).map(se),summary:"",pairing:"",photo:e}}willUpdate(){let e=`${this.reviewId??""}|${this.cigarId??""}`;e!==this._for&&(this._for=e,this._place=this._conditions=this._smoker=!1,this._photo=void 0,this._note=""),this._photo===void 0&&this.index&&(this._photo=this.photoChoices()[0]??"")}updated(){let e=JSON.stringify([this.reviewId,this.cigarId,this._shape,this._style,this._photo,this._place,this._conditions,this._smoker,this.review?.updated_at,this.cigar?.updated_at,this.index.settings.score_scale]);e!==this._drawn&&(this._drawn=e,this.redraw())}async redraw(){let e=++this._token;this._busy=!0,this._note="";let t=null;if(this._photo)try{t=await lp(this.hass,this._photo)}catch{this._note=i("share.photoFailed")}if(e!==this._token)return;let s=this.content(t);if(s)try{Pc(this._canvas,s,this._shape,this._style);let n=await xs(this._canvas);if(e!==this._token)return;let a=this.review?.started_at.slice(0,10)??"";this._url&&URL.revokeObjectURL(this._url),this._file=new File([n],Ec(s.name,a),{type:n.type}),this._url=URL.createObjectURL(n),this._error=""}catch(n){this._error=w(n)}finally{e===this._token&&(this._busy=!1)}}remember(e){e.shape&&(this._shape=e.shape),e.style&&(this._style=e.style),localStorage.setItem(Oc,JSON.stringify({shape:this._shape,style:this._style}))}get canShare(){try{return!!this._file&&typeof navigator.share=="function"&&!!navigator.canShare?.({files:[this._file]})}catch{return!1}}async share(){if(this._file)try{await navigator.share({files:[this._file]})}catch(e){e?.name!=="AbortError"&&(this._error=i("share.shareFailed",{error:w(e)}))}}render(){let e=this.review;if(!this.cigar)return l`<div class="card">${i(this.reviewId?"share.reviewDeleted":"share.cigarDeleted")}</div>`;let t=this.photoChoices(),s=e?.place_id?this.index.places.get(e.place_id):void 0,n=e?this.conditionsText(e):"",a=e?this.smokerName(e):null,d=(c,h,p,m)=>l`<label class="check"><input type="checkbox" .checked=${c} @change=${g=>h(g.target.checked)} />
        <span>${p} <span class="muted">${m}</span></span></label>`;return l`
      ${this._error?l`<div class="error-box">${this._error}</div>`:u}
      <div class="preview ${this._shape}">
        ${this._url?l`<img src=${this._url} alt=${i("share.previewAlt")} />`:l`<div class="blank muted">${i("share.making")}</div>`}
      </div>
      ${this._note?l`<p class="muted center">${this._note}</p>`:u}

      <div class="card">
        <div class="actions first">
          ${this.canShare?l`<button class="primary" ?disabled=${this._busy} @click=${this.share}>${i("share.share")}</button>`:u}
          ${this._url&&this._file?l`<a class="button ${this.canShare?"":"primary"}" href=${this._url} download=${this._file.name}>${i("share.saveImage")}</a>`:u}
        </div>
        <p class="muted">
          ${i("share.madeHere")} ${/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1?i("share.holdToSave"):""}
        </p>
      </div>

      <div class="card">
        <h3>${i("share.shape")}</h3>
        ${B(Ac,this._shape,c=>c&&this.remember({shape:c}),{clearable:!1,label:c=>i(np[c])})}
        <h3>${i("share.style")}</h3>
        ${B(Nc,this._style,c=>c&&this.remember({style:c}),{clearable:!1,label:c=>i(op[c])})}
        ${t.length?l`<h3>${i("share.photo")}</h3>
              <div class="photos">
                ${t.map(c=>l`<button class="pick" aria-pressed=${this._photo===c?"true":"false"} aria-label=${i("share.usePhoto")} @click=${()=>this._photo=c}>
                    <vitola-photo .hass=${this.hass} .photoId=${c}></vitola-photo>
                  </button>`)}
                <button class="pick none" aria-pressed=${this._photo===""?"true":"false"} @click=${()=>this._photo=""}>${i("share.noPhoto")}</button>
              </div>`:u}
      </div>

      ${e?l`<div class="card">
            <h3>${i("share.alsoShow")}</h3>
            <p class="muted">${i("share.alsoShowHelp")}</p>
            ${s?d(this._place,c=>this._place=c,i("share.where"),`(${s.name})`):u}
            ${n?d(this._conditions,c=>this._conditions=c,i("share.weather"),`(${n})`):u}
            ${a?d(this._smoker,c=>this._smoker=c,i("share.smoker"),`(${a})`):u}
            ${!s&&!n&&!a?l`<p class="muted">${i("share.nothingToAdd")}</p>`:u}
            <p class="muted">
              ${i("share.never")}
            </p>
          </div>`:u}
    `}static{this.styles=[C,$`
      .preview {
        display: flex;
        justify-content: center;
        margin-bottom: 12px;
      }
      .preview img,
      .preview .blank {
        width: 100%;
        max-width: 420px;
        aspect-ratio: 1;
        border-radius: 12px;
        box-shadow: 0 1px 6px rgba(0, 0, 0, 0.25);
        display: block;
        /* Long-press on a phone offers to save or share the picture itself. */
        -webkit-touch-callout: default;
      }
      .preview.story img,
      .preview.story .blank {
        aspect-ratio: 9 / 16;
        max-width: 300px;
      }
      .preview .blank {
        display: flex;
        align-items: center;
        justify-content: center;
        background: var(--secondary-background-color);
      }
      .center {
        text-align: center;
      }
      .card h3:first-child {
        margin-top: 0;
      }
      .actions.first {
        margin-top: 0;
        justify-content: flex-start;
      }
      a.button {
        display: inline-flex;
        align-items: center;
        font-size: 14px;
        font-weight: 500;
        border-radius: 18px;
        padding: 8px 16px;
        min-height: 36px;
        box-sizing: border-box;
        border: 1px solid var(--divider-color);
        text-decoration: none;
        color: var(--primary-color);
      }
      a.button.primary {
        background: var(--primary-color);
        color: var(--text-primary-color, #fff);
        border-color: var(--primary-color);
      }
      .check {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 6px 0;
      }
      .check input {
        width: 20px;
        height: 20px;
        flex: none;
      }
      .photos {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }
      .pick {
        width: 64px;
        height: 64px;
        padding: 0;
        border-radius: 10px;
        border: 2px solid transparent;
        overflow: hidden;
      }
      .pick vitola-photo {
        width: 100%;
        height: 100%;
        pointer-events: none;
      }
      .pick[aria-pressed="true"] {
        border-color: var(--primary-color);
      }
      .pick.none {
        width: auto;
        padding: 0 12px;
        border: 1px solid var(--divider-color);
        color: var(--primary-text-color);
      }
      .pick.none[aria-pressed="true"] {
        border: 2px solid var(--primary-color);
      }
    `]}};x("vitola-share-view",Bn);var cp=new Set(["purchase","purchase-edit","humidor-form","cigar-form","wishlist-add","import","place-form","count","gathering-form","supply-form","import-csv","blind-form"]),Wn=class extends k{constructor(){super(...arguments);this.narrow=!1;this._error="";this._awaited=new Map}static{this.properties={hass:{attribute:!1},narrow:{type:Boolean},route:{attribute:!1},_index:{state:!0},_error:{state:!0}}}connectedCallback(){super.connectedCallback(),this.hass&&this.start()}disconnectedCallback(){super.disconnectedCallback(),this._unsub?.then(e=>e()).catch(()=>{}),this._unsub=void 0}scheduleUpdate(){let e=$i(this.hass);return e?e.then(()=>super.scheduleUpdate()):super.scheduleUpdate()}updated(e){e.has("hass")&&this.hass&&!this._unsub&&this.start()}start(){this._unsub||(this._unsub=E.subscribe(this.hass,()=>this.scheduleReload()),this._unsub.catch(e=>this._error=w(e)),this.load())}scheduleReload(){window.clearTimeout(this._reloadTimer),this._reloadTimer=window.setTimeout(()=>this.load(),150)}async load(){try{this._index=new Bi(await E.data(this.hass)),this._error=""}catch(e){await $i(this.hass),this._error=w(e)}}get current(){return _a(this.route?.path??"")}heading(e){switch(e.view){case"humidors":return"Vitola";case"cigar":return b(this._index?.cigars.get(e.id));case"compare":return b(this._index?.cigars.get(e.cigarId));case"purchase":return i("panel.addPurchase");case"purchase-edit":return i("panel.editPurchase");case"humidor-form":return e.id?i("panel.editHumidor"):i("panel.addHumidor");case"cigar-form":return i("panel.editCigar");case"climate":return i("panel.climate");case"journal":case"stats":case"wishlist":return"Vitola";case"wishlist-add":return i("panel.addToWishlist");case"settings":return i("panel.settings");case"import":return i("panel.import");case"import-csv":return i("panel.importCsv");case"place-form":return e.id?i("panel.editPlace"):i("panel.addPlace");case"review":{let t=this._index?.reviews.get(e.id);return t&&this._index?Zi(this._index,t):i("panel.review")}case"review-form":return e.id?i("panel.editReview"):i("panel.logSmoke");case"pick":return i("panel.pick");case"smoke":{let t=this._index?.data.sessions.find(s=>s.id===e.id);return t?b(this._index?.cigars.get(t.cigar_id)):i("panel.smoke")}case"print":return i("panel.print");case"share":return i("panel.share");case"year":return e.share?i("year.shareHeading"):i("year.heading");case"humidor":return this._index?.humidors.get(e.id)?.name??i("panel.humidor");case"box":return e.smoke&&this._index&&as(this._index,e.id)?i("panel.logSmoke"):i("panel.box");case"labels":return i("panel.labels");case"count":return i("panel.count");case"count-history":return i("panel.countHistory");case"gathering":{let t=this._index&&ie(this._index,e.id);return t?ke(this.hass,this._index,t):i("panel.gathering")}case"gathering-form":return i("panel.editGathering");case"supplies":return i("panel.supplies");case"supply-form":return e.id?i("panel.editSupply"):i("panel.addSupply");case"blind-form":return i("blind.startTitle")}}render(){let e=this.current,t=e.view==="humidors"||e.view==="journal"||e.view==="wishlist"||e.view==="stats";return l`
      <header>
        ${t?l`<ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>`:l`<button class="icon" aria-label=${i("common.back")} @click=${()=>V(this)}>
              <svg viewBox="0 0 24 24"><path d="M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z" /></svg>
            </button>`}
        <h1>${this.heading(e)}</h1>
        ${t?l`<button class="icon" aria-label=${i("nav.settings")} @click=${()=>_(this,{view:"settings"})}>
              <svg viewBox="0 0 24 24"><path d="M12,15.5A3.5,3.5 0 0,1 8.5,12A3.5,3.5 0 0,1 12,8.5A3.5,3.5 0 0,1 15.5,12A3.5,3.5 0 0,1 12,15.5M19.43,12.97C19.47,12.65 19.5,12.33 19.5,12C19.5,11.67 19.47,11.34 19.43,11L21.54,9.37C21.73,9.22 21.78,8.95 21.66,8.73L19.66,5.27C19.54,5.05 19.27,4.96 19.05,5.05L16.56,6.05C16.04,5.66 15.5,5.32 14.87,5.07L14.5,2.42C14.46,2.18 14.25,2 14,2H10C9.75,2 9.54,2.18 9.5,2.42L9.13,5.07C8.5,5.32 7.96,5.66 7.44,6.05L4.95,5.05C4.73,4.96 4.46,5.05 4.34,5.27L2.34,8.73C2.21,8.95 2.27,9.22 2.46,9.37L4.57,11C4.53,11.34 4.5,11.67 4.5,12C4.5,12.33 4.53,12.65 4.57,12.97L2.46,14.63C2.27,14.78 2.21,15.05 2.34,15.27L4.34,18.73C4.46,18.95 4.73,19.03 4.95,18.95L7.44,17.94C7.96,18.34 8.5,18.68 9.13,18.93L9.5,21.58C9.54,21.82 9.75,22 10,22H14C14.25,22 14.46,21.82 14.5,21.58L14.87,18.93C15.5,18.67 16.04,18.34 16.56,17.94L19.05,18.95C19.27,19.03 19.54,18.95 19.66,18.73L21.66,15.27C21.78,15.05 21.73,14.78 21.54,14.63L19.43,12.97Z" /></svg>
            </button>`:u}
      </header>
      ${t?l`<nav class="tabs" role="tablist">
            <button role="tab" aria-selected=${e.view==="humidors"?"true":"false"} @click=${()=>_(this,{view:"humidors"},!0)}>${i("nav.humidors")}</button>
            <button role="tab" aria-selected=${e.view==="journal"?"true":"false"} @click=${()=>_(this,{view:"journal"},!0)}>${i("nav.journal")}</button>
            <button role="tab" aria-selected=${e.view==="wishlist"?"true":"false"} @click=${()=>_(this,{view:"wishlist"},!0)}>${i("nav.wishlist")}</button>
            <button role="tab" aria-selected=${e.view==="stats"?"true":"false"} @click=${()=>_(this,{view:"stats"},!0)}>${i("nav.stats")}</button>
          </nav>`:u}
      <main>
        ${this._error?l`<div class="error-box">${this._error}</div>`:u}
        ${t&&this._index?.readOnly?Fi():u}
        ${this.renderSmokeBar(e)}
        ${this._index?this.renderView(e,this._index):this._error?u:l`<p class="muted">${i("common.loading")}</p>`}
      </main>
      ${this.renderFab(e)}
    `}renderSmokeBar(e){let t=this._index;if(!t)return u;let s=t.sessionsFor(this.hass.user?.id).filter(n=>e.view!=="smoke"||n.id!==e.id);return s.length?l`<vitola-smoke-bar .hass=${this.hass} .index=${t} .sessions=${s}></vitola-smoke-bar>`:u}renderFab(e){let t=this._index;if(!t)return u;let s=l`<svg viewBox="0 0 24 24"><path d="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z" /></svg>`;return e.view==="humidors"&&t.data.humidors.length&&!t.readOnly?l`<button class="fab primary" @click=${()=>_(this,{view:"purchase"})}>${s} ${i("panel.addPurchase")}</button>`:e.view==="journal"&&t.data.reviews.length?l`<button class="fab primary" @click=${()=>_(this,{view:"review-form"})}>${s} ${i("panel.logSmoke")}</button>`:e.view==="wishlist"&&t.data.wishlist?.some(n=>!n.bought_on)&&!t.readOnly?l`<button class="fab primary" @click=${()=>_(this,{view:"wishlist-add"})}>${s} ${i("panel.addCigar")}</button>`:u}arriving(e,t){if(t)return this._awaited.delete(e),!1;let s=this._awaited.get(e)??Date.now();return this._awaited.has(e)||(this._awaited.set(e,s),window.setTimeout(()=>this.requestUpdate(),3e3)),Date.now()-s<3e3}renderView(e,t){let s=l`<p class="muted">${i("common.loading")}</p>`;if(e.view==="smoke"&&this.arriving(`s:${e.id}`,t.data.sessions.some(n=>n.id===e.id)))return s;if(e.view==="review-form"&&e.id){let n=t.reviews.has(e.id);if(this.arriving(`r:${e.id}`,n))return s;if(!n)return l`<div class="card">${i("panel.reviewDeleted")}</div>`}if(e.view==="box"&&e.smoke||(this._boxSmoke=void 0),t.readOnly&&cp.has(e.view))return Ot();switch(e.view){case"humidors":return l`<vitola-humidors-view .hass=${this.hass} .index=${t}></vitola-humidors-view>`;case"cigar":return l`<vitola-cigar-view .hass=${this.hass} .index=${t} .cigarId=${e.id}></vitola-cigar-view>`;case"compare":return l`<vitola-compare-view .hass=${this.hass} .index=${t} .cigarId=${e.cigarId}></vitola-compare-view>`;case"purchase":return l`<vitola-purchase-form
          .hass=${this.hass}
          .index=${t}
          .cigarId=${e.cigarId}
          .humidorId=${e.humidorId}
          .wishlistId=${e.wishlistId}
        ></vitola-purchase-form>`;case"purchase-edit":return l`<vitola-purchase-edit-form .hass=${this.hass} .index=${t} .purchaseId=${e.id}></vitola-purchase-edit-form>`;case"humidor-form":return l`<vitola-humidor-form .hass=${this.hass} .index=${t} .humidorId=${e.id}></vitola-humidor-form>`;case"cigar-form":return l`<vitola-cigar-form .hass=${this.hass} .index=${t} .cigarId=${e.id}></vitola-cigar-form>`;case"climate":return l`<vitola-climate-view .hass=${this.hass} .index=${t} .humidorId=${e.id}></vitola-climate-view>`;case"journal":return l`<vitola-journal-view .hass=${this.hass} .index=${t}></vitola-journal-view>`;case"stats":return l`<vitola-stats-view .hass=${this.hass} .index=${t}></vitola-stats-view>`;case"year":return l`<vitola-year-view .hass=${this.hass} .index=${t} .year=${e.year} .share=${!!e.share}></vitola-year-view>`;case"wishlist":return l`<vitola-wishlist-view .hass=${this.hass} .index=${t}></vitola-wishlist-view>`;case"wishlist-add":return l`<vitola-wishlist-add .hass=${this.hass} .index=${t}></vitola-wishlist-add>`;case"import":return l`<vitola-import-view .hass=${this.hass} .index=${t}></vitola-import-view>`;case"import-csv":return l`<vitola-csv-import-view .hass=${this.hass} .index=${t}></vitola-csv-import-view>`;case"settings":return l`<vitola-settings-view .hass=${this.hass} .index=${t}></vitola-settings-view>`;case"place-form":return l`<vitola-place-form .hass=${this.hass} .index=${t} .placeId=${e.id}></vitola-place-form>`;case"pick":return l`<vitola-pick-view .hass=${this.hass} .index=${t}></vitola-pick-view>`;case"print":return l`<vitola-print-view .hass=${this.hass} .index=${t}></vitola-print-view>`;case"share":return l`<vitola-share-view .hass=${this.hass} .index=${t} .reviewId=${e.reviewId} .cigarId=${e.cigarId}></vitola-share-view>`;case"count":return l`<vitola-count-view .hass=${this.hass} .index=${t} .countId=${e.id}></vitola-count-view>`;case"count-history":return l`<vitola-count-history .hass=${this.hass} .index=${t} .humidorId=${e.humidorId}></vitola-count-history>`;case"review":return l`<vitola-review-view .hass=${this.hass} .index=${t} .reviewId=${e.id}></vitola-review-view>`;case"smoke":return xt(e.id,l`<vitola-smoke-view .hass=${this.hass} .index=${t} .sessionId=${e.id}></vitola-smoke-view>`);case"humidor":return l`<vitola-humidors-view .hass=${this.hass} .index=${t} .humidorId=${e.id} .shelf=${e.shelf}></vitola-humidors-view>`;case"box":{let n=this.route?.path??"";e.smoke&&this._boxSmoke?.path!==n&&(this._boxSmoke={path:n,holdingId:as(t,e.id)?.id});let a=e.smoke?this._boxSmoke?.holdingId:void 0;return a?xt(this.route?.path??"",l`<vitola-review-form .hass=${this.hass} .index=${t} .route=${{view:"review-form",holdingId:a}}></vitola-review-form>`):l`<vitola-box-view .hass=${this.hass} .index=${t} .purchaseId=${e.id} ?smoke=${!!e.smoke}></vitola-box-view>`}case"labels":return l`<vitola-labels-view .hass=${this.hass} .index=${t} .humidorId=${e.humidorId}></vitola-labels-view>`;case"gathering":return l`<vitola-gathering-view .hass=${this.hass} .index=${t} .gatheringId=${e.id}></vitola-gathering-view>`;case"gathering-form":return xt(this.route?.path??"",l`<vitola-gathering-form .hass=${this.hass} .index=${t} .gatheringId=${e.id}></vitola-gathering-form>`);case"supplies":return l`<vitola-supplies-view .hass=${this.hass} .index=${t}></vitola-supplies-view>`;case"supply-form":return xt(this.route?.path??"",l`<vitola-supply-form .hass=${this.hass} .index=${t} .supplyId=${e.id}></vitola-supply-form>`);case"blind-form":return xt(this.route?.path??"",l`<vitola-blind-form .hass=${this.hass} .index=${t}></vitola-blind-form>`);case"review-form":return xt(this.route?.path??"",l`<vitola-review-form .hass=${this.hass} .index=${t} .route=${e}></vitola-review-form>`)}}static{this.styles=[C,$`
      :host {
        min-height: 100vh;
        background: var(--primary-background-color);
      }
      header {
        position: sticky;
        top: 0;
        z-index: 2;
        display: flex;
        align-items: center;
        gap: 4px;
        height: var(--header-height, 56px);
        padding: 0 4px;
        padding-top: env(safe-area-inset-top);
        background: var(--app-header-background-color, var(--primary-color));
        color: var(--app-header-text-color, var(--text-primary-color));
        border-bottom: var(--app-header-border-bottom, none);
      }
      header h1 {
        flex: 1;
        font-size: 20px;
        font-weight: 400;
        margin: 0 0 0 8px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      button.icon {
        border: none;
        background: none;
        color: inherit;
        width: 48px;
        height: 48px;
        padding: 12px;
        border-radius: 50%;
      }
      svg {
        width: 24px;
        height: 24px;
        fill: currentColor;
        display: block;
      }
      nav.tabs {
        position: sticky;
        top: calc(var(--header-height, 56px) + env(safe-area-inset-top));
        z-index: 1;
        margin: 0;
        background: var(--primary-background-color);
      }
      nav.tabs button {
        height: 44px;
        padding: 0 8px; /* four tabs fit a phone in languages with long words */
        font-size: 15px;
      }
      main {
        padding: 12px 12px 96px;
        max-width: 720px;
        margin: 0 auto;
      }
      .fab {
        position: fixed;
        right: 16px;
        bottom: calc(16px + env(safe-area-inset-bottom));
        display: flex;
        align-items: center;
        gap: 6px;
        padding: 0 20px 0 14px;
        height: 56px;
        border-radius: 16px;
        font-size: 15px;
        box-shadow: 0 2px 6px rgba(0, 0, 0, 0.3);
      }
    `]}};x("vitola-panel",Wn);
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

lit-html/directives/keyed.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)
*/
