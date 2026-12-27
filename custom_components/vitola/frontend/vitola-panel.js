var cp=Object.defineProperty;var up=(n,a)=>{for(var e in a)cp(n,e,{get:a[e],enumerable:!0})};var ki={};up(ki,{exceptions_en:()=>hp,exceptions_es:()=>Qp,exceptions_sv:()=>Hp,strings_en_bandscan:()=>Sp,strings_en_calendar:()=>pp,strings_en_collection:()=>vp,strings_en_count:()=>wp,strings_en_flavor:()=>Ep,strings_en_import:()=>yp,strings_en_like:()=>Pp,strings_en_link:()=>Tp,strings_en_list:()=>gp,strings_en_notification:()=>mp,strings_en_photo:()=>Cp,strings_en_picker:()=>xp,strings_en_places:()=>Ip,strings_en_record:()=>fp,strings_en_records:()=>_p,strings_en_restore:()=>kp,strings_en_stats:()=>$p,strings_en_undo:()=>bp,strings_es_bandscan:()=>dm,strings_es_calendar:()=>Jp,strings_es_collection:()=>tm,strings_es_count:()=>nm,strings_es_flavor:()=>mm,strings_es_import:()=>sm,strings_es_like:()=>pm,strings_es_link:()=>cm,strings_es_list:()=>Xp,strings_es_notification:()=>Zp,strings_es_photo:()=>um,strings_es_picker:()=>om,strings_es_places:()=>hm,strings_es_record:()=>em,strings_es_records:()=>rm,strings_es_restore:()=>am,strings_es_stats:()=>lm,strings_es_undo:()=>im,strings_sv_bandscan:()=>zp,strings_sv_calendar:()=>Lp,strings_sv_collection:()=>Rp,strings_sv_count:()=>jp,strings_sv_flavor:()=>Yp,strings_sv_import:()=>Dp,strings_sv_like:()=>Kp,strings_sv_link:()=>Wp,strings_sv_list:()=>Mp,strings_sv_notification:()=>Ap,strings_sv_photo:()=>Up,strings_sv_picker:()=>qp,strings_sv_places:()=>Gp,strings_sv_record:()=>Np,strings_sv_records:()=>Fp,strings_sv_restore:()=>Bp,strings_sv_stats:()=>Vp,strings_sv_undo:()=>Op});var hp={not_loaded:"Vitola is not loaded",message:"{message}",invalid_value:"{error}",given_away_not_number:"Given away must be a number of sticks",no_humidor:"No humidor {id}",no_place:"No place {id}",no_store:"No store {id}",no_cigar:"No cigar {id}",no_purchase:"No purchase {id}",no_holding:"No holding {id}",no_review:"No review {id}",no_photo:"No photo {id}",no_import:"No import {id}",no_smoke_session:"No smoke session {id}",no_wishlist_entry:"No wishlist entry {id}",no_count:"No count {id}",no_gathering:"No gathering {id}",no_guest:"No guest {id}",no_record:"No record {id}",use_purchase_action:"Use the purchase action for that",use_review_action:"Use the review action for that",use_photo_action:"Use the photo action for that",quantity_follows_sticks:"Quantity follows the sticks; use adjust to correct a count",move_sticks_off:"Move the sticks off {spots} first",smoke_still_going:"A smoke of it is still going; finish or cancel it first",humidor_has_sticks:"Move or smoke the sticks in it first",delete_purchases_first:"Delete this cigar's purchases first",delete_reviews_first:"Delete this cigar's reviews first",place_reviews_one:"{count} review was smoked here",place_reviews_other:"{count} reviews were smoked here",place_gatherings_one:"{count} gathering was here",place_gatherings_other:"{count} gatherings were here",photo_other_record:"That photo belongs to another record",photo_twice:"The same photo is listed twice",stick_has_cigar:"A stick from stock already has its cigar",purchase_other_cigar:"That purchase is a different cigar",score_range:"Score must be between 0 and {scale}",humidity_min_above_max:"Target humidity min is above max",shelf_names_differ:"Shelf names must be different",no_shelf_named:"There is no shelf named {shelf}",compartment_names_differ:"Compartment names on {shelf} must be different",order_empty:"An order needs at least one cigar",placed_mismatch:"Placed {placed} sticks but the purchase is {quantity}",placed_given_mismatch:"Placed {placed} and gave away {gone} sticks but the purchase is {quantity}",order_line:"Cigar {number}: {error}",say_which_humidor:"Say which humidor the sticks go in",placement_min:"Each placement needs at least 1 stick",humidor_no_shelf_named:"{humidor} has no shelf named {shelf}",humidor_no_shelf:"{humidor} has no shelf {shelf}",compartment_needs_shelf:"A compartment needs a shelf",shelf_no_compartment:"{shelf} has no compartment named {compartment}",take_mismatch:"There are {there} sticks there, not {quantity}",unknown_reason:"Unknown reason {reason}",none_in_stock:"No {cigar} in stock",count_negative:"A count cannot be negative",delete_purchase_instead:"Delete the purchase instead",cant_undo:"Can't undo: {problems}",row_error:"{row}: {error}",backup_not_json:"{name} is not a JSON file",backup_two_backups:"These files come from two different backups",backup_foreign_file:"{name} is not part of a My Humidor backup",backup_no_metadata:"The backup's metadata file is missing (humidor-backup-metadata-\u2026.json)",backup_version:"Vitola reads My Humidor backups version 2, not {version}",backup_other_backup:"{name} comes from a different backup",backup_row_count:"The backup says {total} {kind} but the files hold {rows}",backup_row_no_name:"A row ({key}) has no cigar name",import_unknown:"Unknown import",import_expired:"This import has expired; start again",import_no_files:"No files were uploaded",import_unknown_rows:"Unknown rows: {rows}",import_nothing_ticked:"Nothing is ticked to import",import_say_cigar:"Say which cigar {key} is",import_needs_brand:"{key}: a new cigar needs a brand",import_none_left:"{name}: none left to import",import_say_box:"Say where the sticks of box {box} go",import_new_humidor_shelves:"A new humidor has no shelves yet",import_already_undone:"This import was already undone",upload_bad_name:"Unusable file name",upload_too_large:"The files are too large (1 GB at most)",upload_out_of_order:"Piece out of order",upload_no_file:"No file in the upload",unknown_photo_kind:"Unknown photo kind {kind}",restore_expired:"This restore has expired; start again",restore_no_file:"No file was uploaded",restore_one_zip:"Upload one zip only",restore_busy:"A restore is already running",cant_restore:"Can't restore: {problems}",restore_added_meanwhile:"Something was added while restoring: {reasons}",count_finished:"This count is already finished",count_humidor_gone:"That humidor is gone; discard this count",count_shelf_gone:"{humidor} has no shelf {shelf} any more; discard this count",count_already_open:"A count of {humidor} is already open; resume or discard it",count_no_row:"No row {id} in this count",count_spot_outside:"That spot is not part of this count",count_only_found_removed:"Only a found cigar can be removed; count it as 0 instead",not_a_date:"Not a date: {value}",count_moved_uncounted:"{cigar} moved to {spot}, but none were counted there; add them there as found",count_move_same:"{cigar} can't move to where it is",count_stale:"Stock changed since these rows were counted; count them again first",count_uncounted_one:"{count} row is not counted yet",count_uncounted_other:"{count} rows are not counted yet",count_row_error:"{where}: {error}",count_undo_not_applied:"Only an applied count can be undone",count_undo_not_latest:"Only the most recent count can be undone",smoke_already_going:"You already have a smoke going: {cigar}",no_smoke_going:"No smoke is going",several_smokes_going:"More than one smoke is going; say which (session_id)",smoke_in_future:"A smoke can't start in the future",pick_what_smoking:"Pick what you're smoking",unknown_setting:"Unknown setting {setting}",smoke_needs_start:"A smoke needs a start time",mark_third:"Mark the second or final third",smoke_humidor_gone:"The humidor it came from is gone, so it can't go back; finish the smoke instead",smoke_already_finished:"That smoke was already finished",say_who:"Say who: a Home Assistant user or a guest",unknown_user:"Unknown Home Assistant user",only_of_cigar_there:"There are only {n} of {cigar} there",member_own_review:"A household member writes their own review",person_line:"Person {number}: {error}",only_sticks_there:"There are only {n} sticks there",smoke_in_gathering:"That smoke is already part of a gathering",member_smoke_review:"A household member's smoke is their review",no_person:"No person {id} in that gathering",gathering_needs_time:"A gathering needs a time",guest_exists:"{name} is already a guest; merge them instead",pick_two_guests:"Pick two different guests",guest_smoked_cigar:"A guest smoked this cigar at a gathering",already_on_wishlist:"{cigar} is already on the wishlist",off_wishlist_first:"Take this cigar off the wishlist first",not_on_wishlist:"{cigar} is not on the wishlist",give_cigar:"Give a cigar or a new cigar",tag_id_needed:"A tag id is needed",band_scan_failed:"Couldn't read the band: {reason}",calibration_no_sensor:"{humidor} has no sensor linked for this",calibration_reference_needed:"Give the reference value",calibration_offset_needed:"Give an offset, or a reference and a reading",calibration_offset_too_large:"An offset of {offset} is more than {max}. Check the sensor and the test",calibration_not_found:"That calibration is no longer there",smoke_by_or_window:"Give a smoke-by date or a smoke-by window, not both",no_supply:"No supply {id}",take_at_least_one:"Take at least one",csv_one_file:"Send one CSV file",csv_too_big:"The file is too large ({mb} MB at most). Split it into smaller files",csv_not_text:"This doesn't look like a CSV file. Save the sheet as CSV and try again",csv_empty:"The file is empty",csv_no_rows:"The file has a header row but no rows",csv_too_wide:"The file has more than {max} columns",csv_too_many_rows:"The file has more than {max} rows. Split it into smaller files",csv_unreadable:"The file can't be read as CSV: {error}",csv_row_not_importable:"Row {line} can't be imported; untick it",blind_host_adds:"At a blind tasting the host hands out the numbers: ask them to add you",blind_stick_from_number:"At a blind tasting the stick comes from the number",blind_one_number:"One number per person at a blind tasting",not_blind:"This isn't a blind tasting",blind_no_number:"There is no number {number} at this blind tasting",blind_sticks_left:"Not enough sticks for #{number}: {n} left",blind_needs_numbers:"A blind tasting needs at least one number",blind_too_many:"A blind tasting has at most {max} numbers",blind_number_cigar:"#{number}: pick a stick or a cigar",blind_until_reveal:"A blind smoke keeps its cigar hidden until the host reveals it",blind_revealed:"This blind tasting is already revealed",blind_host_reveals:"Only the host can reveal a blind tasting",blind_reveal_first:"Reveal the blind tasting first",blind_cigar:"A blind tasting not yet revealed uses this cigar",blind_own_line:"At a blind tasting you are one of the people, with your number",read_only:"An admin has made you read-only in Vitola. You can still log and change your own smokes",not_your_review:"That review is someone else's. You can change only your own",not_your_smoke:"That smoke is someone else's. You can change only your own",admins_only:"Only a Home Assistant admin can choose who is read-only"},pp={ready:"{cigar} ready to smoke",ready_description:"{sticks} rested {goal}.",smoke_by:"{cigar}: smoke by",smoke_by_description:"{sticks} left.",sticks_one:"{count} stick",sticks_other:"{count} sticks",goal_days_one:"{count} day",goal_days_other:"{count} days",goal_weeks_one:"{count} week",goal_weeks_other:"{count} weeks",goal_months_one:"{count} month",goal_months_other:"{count} months",humidification:"Change humidification: {humidor}",humidification_description:"Last changed {changed_on}; changed every {days} days.",smoked:"Smoked {cigar}{score}",calibration:"Calibrate hygrometer: {humidor}",calibration_description:"Last calibrated {calibrated_on}; calibrated {every}.",calibration_never:"Not calibrated in Vitola yet; calibrated {every}.",calibration_every_one:"every month",calibration_every_other:"every {count} months"},mp={tag_title:"Vitola",tag_open:"Open {name} in Vitola"},gp={sentence:"{items}."},fp={humidors:"humidor",places:"place",stores:"store",cigars:"cigar",purchases:"purchase",holdings:"holding",reviews:"review",photos:"photo",imports:"import",sessions:"smoke session",wishlist:"wishlist entry",counts:"count",gatherings:"gathering",guests:"guest",supplies:"supply"},vp={humidors:"humidors",places:"places",stores:"stores",cigars:"cigars",purchases:"purchases",holdings:"holdings",reviews:"reviews",photos:"photos",imports:"imports",sessions:"sessions",wishlist:"wishlist",counts:"counts",gatherings:"gatherings",guests:"guests",supplies:"supplies"},_p={humidors_one:"{count} humidor",places_one:"{count} place",stores_one:"{count} store",cigars_one:"{count} cigar",purchases_one:"{count} purchase",holdings_one:"{count} holding",reviews_one:"{count} review",photos_one:"{count} photo",imports_one:"{count} import",sessions_one:"{count} smoke session",wishlist_one:"{count} wishlist entry",counts_one:"{count} count",gatherings_one:"{count} gathering",guests_one:"{count} guest",supplies_one:"{count} supply",humidors_other:"{count} humidors",places_other:"{count} places",stores_other:"{count} stores",cigars_other:"{count} cigars",purchases_other:"{count} purchases",holdings_other:"{count} holdings",reviews_other:"{count} reviews",photos_other:"{count} photos",imports_other:"{count} imports",sessions_other:"{count} smoke sessions",wishlist_other:"{count} wishlist entries",counts_other:"{count} counts",gatherings_other:"{count} gatherings",guests_other:"{count} guests",supplies_other:"{count} supplies"},bp={review_of:"the review of {cigar}",edited:"{what} was edited",sticks_used:"sticks of {cigar} were smoked or given away",sticks_moved:"sticks of {cigar} were moved",added_since:"{cigar} has purchases or reviews added since",on_wishlist:"{cigar} is on the wishlist",smoke_going:"a smoke of {cigar} is still going",guest_smoked:"a guest smoked {cigar} at a gathering",humidor_sticks_added:"{humidor} holds sticks added since",purchase_deleted:"a purchase it changed was deleted",purchase_changed:"{cigar} was smoked, given away or changed since",a_purchase:"a purchase",spot_changed:"sticks of {cigar} at {spot} changed since",humidor_deleted:"a humidor it moved sticks from was deleted",store_used:"{store} has purchases added since",place_used:"{place} has smokes added since"},yp={backup_files:"The backup has {expected} {kind} {files} but {picked}. Pick every file of the backup.",files_one:"file",files_other:"files",picked_one:"{count} was picked",picked_other:"{count} were picked"},kp={label:"{what} {name}",places_changed:"places added or changed",settings_changed:"settings changed",settings:"Settings",not_empty:"Restore only goes into an empty Vitola. This one has {reasons}.",unsafe_name:"a file name that isn't usable",unsafe_absolute:"an absolute path",unsafe_outside:"a path that leads out of the zip's folder",unsafe_link:"a symbolic link",unsafe_encrypted:"an encrypted file",not_zip:"This is not a zip file. Pick the zip Vitola's export made.",too_many_files:"The zip holds {count} files; a Vitola export holds at most {max}.",unsafe_entry:"{name} in the zip is {reason}.",twice:"{name} is in the zip twice.",unknown_folder:"{name} is a folder a Vitola export doesn't have.",too_large:"{name} is larger than {mb} MB.",unknown_file:"{name} is not a file a Vitola export holds.",too_large_total:"The zip unpacks to more than {gb} GB.",no_json:"There is no {name}: this is not a zip Vitola's export made.",json_unreadable:"{name} is damaged: it is not readable JSON.",damaged_file:"{name} is damaged or larger than it says.",photo_unreadable:"{name} (or its thumbnail) is not an image Vitola can read.",not_export:"{name} is not a Vitola export.",no_schema:"{name} has no schema version Vitola knows.",newer:"This export was made by a newer Vitola{made_by}, schema {schema}; this one has {current}. Update Vitola here first, then restore.",schema_unreadable:"Schema {schema} is not one Vitola can read.",no_records:"{name} holds no records.",settings_damaged:"The settings in the file are damaged.",unknown_collection:"The file holds {name}, which this Vitola doesn't have.",collection_damaged:"The {what} in the file are damaged.",no_id:"A {what} in the file has no id.",duplicate_id:"Two {what} in the file have the id {id}.",link_cleared:"{record}: link to a deleted {what}",missing_link:"{record} points at {what} {id}, which isn't in the file.",missing_nested_link:"{record} ({field}) points at {what} {id}, which isn't in the file.",record_error:"{record}: {error}",bad_holding:"A holding of {quantity} sticks isn't possible.",photo_two_records:"Photo {id} belongs to two records.",photo_bad_name:"Photo {id} has an unusable file name {name}.",purchases_damaged:"The purchases in the file are damaged ({error}).",sticks_dont_add_up:"The sticks of {cigar} (purchase {purchase}) don't add up to the {quantity} bought.",settings_error:"Settings: {error}",settings_link_missing:"{where}: {what} {id} isn't in the file",settings_link_shelf:"{where}: {humidor} has no shelf {shelf}",migrate_failed:"The file could not be brought up to date ({error}).",records_damaged:"The records in the file are damaged ({error}).",more:"\u2026and {count} more."},wp={outside_shelves:"outside any shelf",spot:"{shelf} / {compartment}",row_label:"{cigar} ({spot})",no_sticks_to_take:"there aren't {n} sticks there to take",pick_purchase:"pick the purchase",purchase_other_cigar:"that purchase is a different cigar",reason_min:"each reason needs at least 1 stick",moved_in:"{moved_in} moved here from elsewhere in this count, so {should} should be here, but {counted} were counted",misfit_missing:"{action} doesn't fit missing sticks",misfit_extra:"{action} doesn't fit extra sticks",cover_missing_one:"{count} missing stick, but the reasons cover {total}",cover_missing_other:"{count} missing sticks, but the reasons cover {total}",cover_extra_one:"{count} extra stick, but the reasons cover {total}",cover_extra_other:"{count} extra sticks, but the reasons cover {total}",ends_uncounted:"{cigar} would end up at {spot}, which wasn't counted",ends_at:"{row} would end at {got}, not the {counted} counted",unknown_reason:"unknown reason {reason}",pick_source:"pick where they came from",source_in_count:"that place is part of this count; say the sticks moved from there instead",other_cigar:"those sticks are a different cigar",only_there:"there are only {n} sticks there",say_marked:"say whether it was marked smoked, given away or written off",take_back:"only {n} of that purchase can be taken back from {what}",from_smoked:"smoked",from_given_away:"given away",from_written_off:"written off",wouldnt_add_up:"the sticks of {cigar} wouldn't add up"},xp={years_one:"{count} year",years_other:"{count} years",months_one:"{count} month",months_other:"{count} months",weeks_one:"{count} week",weeks_other:"{count} weeks",days_one:"{count} day",days_other:"{count} days",span_years_months:"{years} {months}",reason:"{parts}",rested:"rested {span}",since_today:"in the humidor since today",rested_cap:"Rested {span}",since_today_cap:"In the humidor since today",past:"Past its window, {rested}",closing:"Window closing in {left}, {rested}",closing_today:"Window closes today, {rested}",ready:"Ready, {rested}",resting:"Resting, {rested}, ready in {left}",fresh:"Fresh, {rested}",favorite:"a favorite",scored:"you scored it {score}",scored_average:"you scored it {score} on average ({count} smokes)",not_tried:"not tried yet",minutes:"about {minutes} min",minutes_own:"about {minutes} min by your smokes",last_one:"your last one",or:"{a} or {b}",answer_minutes:"under {minutes} min",strength_mild:"mild",strength_mild_medium:"mild-medium",strength_medium:"medium",strength_medium_full:"medium-full",strength_full:"full",answer_humidors:"in {humidors}",answer_liked:"something you know you like",answer_new:"something you haven't tried",answer_like:"like {cigar}",answer_ready:"only ready to smoke",answer_no_last:"without last sticks",would_fit_one:"{count} cigar would fit",would_fit_other:"{count} cigars would fit",blocked_last:"Counting last sticks, {fit}.",blocked:"Without \u201C{answer}\u201D, {fit}.",nothing_in_stock:"Nothing in stock to pick from.",nothing_fits:"Nothing fits. {blocked}",nothing_together:"Nothing fits these answers together. Try fewer of them."},$p={rest_under_1m:"< 1 month",rest_1_3m:"1\u20133 months",rest_3_6m:"3\u20136 months",rest_6_12m:"6\u201312 months",rest_1_2y:"1\u20132 years",rest_2y_plus:"2+ years"},Sp={bad_answer:"the answer was not in the expected form.",no_band:"no band was found in the photo.",nothing_read:"nothing on it could be read.",no_ai_task:"AI Task is not set up in Home Assistant.",not_ai_task_entity:"{entity_id} is not an AI Task entity that reads images.",no_entity:"no AI Task entity that reads images is set up.",no_photo:"no photo given.",timeout:"the AI service took too long.",ai_error:"the AI service gave an error."},Tp={private_address:"That link points to a private or local address; Vitola only reads public web pages.",local_address:"That link points to a local address; Vitola only reads public web pages.",not_web_link:"Use a web link starting with http:// or https://",web_ports:"Vitola only reads pages on the normal web ports",credentials:"Links with a user name or password are not read",refused:"The store didn't let Vitola read that page. Fill it in by hand.",http_error:"The page answered with error {status}.",not_page:"That link is not a web page.",not_picture:"That is not a picture.",picture_too_large:"The picture is too large.",unreachable:"Couldn't reach that page.",redirects:"The link redirects too many times.",nothing_readable:"That page has nothing Vitola can read. Fill it in by hand."},Cp={unreadable:"Not an image Vitola can read. Use JPEG, PNG, WebP or HEIC."},Ip={home_indoor:"Home (indoor)",home_outdoor:"Home (outdoor)"},Pp={why:"{percent} % alike: {parts}",why_only:"{percent} % alike",and:"{a} and {b}",similar:"similar {flavors}",similar_groups:"similar {flavors}",same_wrapper:"same wrapper",same_strength:"also {strength}",same_country:"also from {country}",same_shape:"same shape",similar_size:"similar size"},Ep={group_earth:"earth",group_spice:"spice",group_sweet:"sweet",group_nut:"nut",group_fruit:"fruit",group_roast:"roast",group_cream:"cream",group_floral_herbal:"floral / herbal",group_mineral:"mineral",soil:"soil",leather:"leather",cedar:"cedar",oak:"oak",hay:"hay",mushroom:"mushroom",black_pepper:"black pepper",red_pepper:"red pepper",cinnamon:"cinnamon",clove:"clove",nutmeg:"nutmeg",baking_spice:"baking spice",cocoa:"cocoa",chocolate:"chocolate",caramel:"caramel",honey:"honey",molasses:"molasses",vanilla:"vanilla",brown_sugar:"brown sugar",almond:"almond",cashew:"cashew",peanut:"peanut",walnut:"walnut",dried_fruit:"dried fruit",raisin:"raisin",citrus:"citrus",cherry:"cherry",fig:"fig",coffee:"coffee",espresso:"espresso",toast:"toast",char:"char",cream:"cream",butter:"butter",floral:"floral",grass:"grass",tea:"tea",mint:"mint",salt:"salt",mineral:"mineral"},Hp={not_loaded:"Vitola \xE4r inte inl\xE4st",message:"{message}",invalid_value:"Ogiltigt v\xE4rde: {error}",given_away_not_number:"Bortgivna m\xE5ste vara ett antal cigarrer",no_humidor:"Ingen humidor {id}",no_place:"Ingen plats {id}",no_store:"Ingen butik {id}",no_cigar:"Ingen cigarr {id}",no_purchase:"Inget k\xF6p {id}",no_holding:"Inget lager {id}",no_review:"Inget omd\xF6me {id}",no_photo:"Inget foto {id}",no_import:"Ingen import {id}",no_smoke_session:"Ingen p\xE5g\xE5ende cigarrstund {id}",no_wishlist_entry:"Ingen rad p\xE5 \xF6nskelistan {id}",no_count:"Ingen inventering {id}",no_gathering:"Inget s\xE4llskap {id}",no_guest:"Ingen g\xE4st {id}",no_record:"Ingen post {id}",use_purchase_action:"Anv\xE4nd \xE5tg\xE4rden f\xF6r k\xF6p till det",use_review_action:"Anv\xE4nd \xE5tg\xE4rden f\xF6r omd\xF6men till det",use_photo_action:"Anv\xE4nd \xE5tg\xE4rden f\xF6r foton till det",quantity_follows_sticks:"Antalet f\xF6ljer cigarrerna; justera f\xF6r att r\xE4tta ett antal",move_sticks_off:"Flytta f\xF6rst cigarrerna fr\xE5n {spots}",smoke_still_going:"En cigarrstund av den p\xE5g\xE5r fortfarande; avsluta eller avbryt den f\xF6rst",humidor_has_sticks:"Flytta eller r\xF6k cigarrerna i den f\xF6rst",delete_purchases_first:"Ta bort cigarrens k\xF6p f\xF6rst",delete_reviews_first:"Ta bort cigarrens omd\xF6men f\xF6rst",place_reviews_one:"{count} omd\xF6me fr\xE5n den h\xE4r platsen",place_reviews_other:"{count} omd\xF6men fr\xE5n den h\xE4r platsen",place_gatherings_one:"{count} s\xE4llskap var h\xE4r",place_gatherings_other:"{count} s\xE4llskap var h\xE4r",photo_other_record:"Fotot h\xF6r till en annan post",photo_twice:"Samma foto finns med tv\xE5 g\xE5nger",stick_has_cigar:"En cigarr fr\xE5n lagret har redan sin cigarr",purchase_other_cigar:"K\xF6pet g\xE4ller en annan cigarr",score_range:"Betyget m\xE5ste vara mellan 0 och {scale}",humidity_min_above_max:"L\xE4gsta m\xE5lfuktighet \xE4r h\xF6gre \xE4n h\xF6gsta",shelf_names_differ:"Hyllorna m\xE5ste ha olika namn",no_shelf_named:"Det finns ingen hylla som heter {shelf}",compartment_names_differ:"Facken p\xE5 {shelf} m\xE5ste ha olika namn",order_empty:"En best\xE4llning beh\xF6ver minst en cigarr",placed_mismatch:"{placed} cigarrer placerade men k\xF6pet \xE4r {quantity}",placed_given_mismatch:"{placed} cigarrer placerade och {gone} bortgivna men k\xF6pet \xE4r {quantity}",order_line:"Cigarr {number}: {error}",say_which_humidor:"V\xE4lj vilken humidor cigarrerna ska ligga i",placement_min:"Varje placering beh\xF6ver minst 1 cigarr",humidor_no_shelf_named:"{humidor} har ingen hylla som heter {shelf}",humidor_no_shelf:"{humidor} har ingen hylla {shelf}",compartment_needs_shelf:"Ett fack beh\xF6ver en hylla",shelf_no_compartment:"{shelf} har inget fack som heter {compartment}",take_mismatch:"D\xE4r finns {there} cigarrer, inte {quantity}",unknown_reason:"Ok\xE4nd orsak {reason}",none_in_stock:"Inga {cigar} i lager",count_negative:"Ett antal kan inte vara negativt",delete_purchase_instead:"Ta bort k\xF6pet i st\xE4llet",cant_undo:"Kan inte \xE5ngra: {problems}",row_error:"{row}: {error}",backup_not_json:"{name} \xE4r inte en JSON-fil",backup_two_backups:"Filerna kommer fr\xE5n tv\xE5 olika s\xE4kerhetskopior",backup_foreign_file:"{name} h\xF6r inte till en s\xE4kerhetskopia fr\xE5n My Humidor",backup_no_metadata:"S\xE4kerhetskopians metadatafil saknas (humidor-backup-metadata-\u2026.json)",backup_version:"Vitola l\xE4ser s\xE4kerhetskopior fr\xE5n My Humidor version 2, inte {version}",backup_other_backup:"{name} kommer fr\xE5n en annan s\xE4kerhetskopia",backup_row_count:"S\xE4kerhetskopian anger {total} {kind} men filerna inneh\xE5ller {rows}",backup_row_no_name:"En rad ({key}) saknar cigarrnamn",import_unknown:"Ok\xE4nd import",import_expired:"Importen har g\xE5tt ut; b\xF6rja om",import_no_files:"Inga filer laddades upp",import_unknown_rows:"Ok\xE4nda rader: {rows}",import_nothing_ticked:"Inget \xE4r markerat f\xF6r import",import_say_cigar:"V\xE4lj vilken cigarr {key} \xE4r",import_needs_brand:"{key}: en ny cigarr beh\xF6ver ett m\xE4rke",import_none_left:"{name}: inga kvar att importera",import_say_box:"V\xE4lj var cigarrerna i l\xE5da {box} ska ligga",import_new_humidor_shelves:"En ny humidor har inga hyllor \xE4n",import_already_undone:"Importen \xE4r redan \xE5ngrad",upload_bad_name:"Filnamnet g\xE5r inte att anv\xE4nda",upload_too_large:"Filerna \xE4r f\xF6r stora (h\xF6gst 1 GB)",upload_out_of_order:"En del kom i fel ordning",upload_no_file:"Ingen fil i uppladdningen",unknown_photo_kind:"Ok\xE4nd fototyp {kind}",restore_expired:"\xC5terst\xE4llningen har g\xE5tt ut; b\xF6rja om",restore_no_file:"Ingen fil laddades upp",restore_one_zip:"Ladda bara upp en zip-fil",restore_busy:"En \xE5terst\xE4llning p\xE5g\xE5r redan",cant_restore:"Kan inte \xE5terst\xE4lla: {problems}",restore_added_meanwhile:"N\xE5got lades till under \xE5terst\xE4llningen: {reasons}",count_finished:"Inventeringen \xE4r redan avslutad",count_humidor_gone:"Humidorn finns inte l\xE4ngre; sl\xE4ng inventeringen",count_shelf_gone:"{humidor} har inte l\xE4ngre n\xE5gon hylla {shelf}; sl\xE4ng inventeringen",count_already_open:"En inventering av {humidor} p\xE5g\xE5r redan; forts\xE4tt eller sl\xE4ng den",count_no_row:"Ingen rad {id} i inventeringen",count_spot_outside:"Den platsen ing\xE5r inte i inventeringen",count_only_found_removed:"Bara en hittad cigarr kan tas bort; r\xE4kna den som 0 i st\xE4llet",not_a_date:"Inte ett datum: {value}",count_moved_uncounted:"{cigar} flyttades till {spot}, men inga r\xE4knades d\xE4r; l\xE4gg till dem d\xE4r som hittade",count_move_same:"{cigar} kan inte flyttas dit den redan \xE4r",count_stale:"Lagret har \xE4ndrats sedan raderna r\xE4knades; r\xE4kna dem igen f\xF6rst",count_uncounted_one:"{count} rad \xE4r inte r\xE4knad \xE4n",count_uncounted_other:"{count} rader \xE4r inte r\xE4knade \xE4n",count_row_error:"{where}: {error}",count_undo_not_applied:"Bara en genomf\xF6rd inventering kan \xE5ngras",count_undo_not_latest:"Bara den senaste inventeringen kan \xE5ngras",smoke_already_going:"Du har redan en cigarrstund ig\xE5ng: {cigar}",no_smoke_going:"Ingen cigarrstund p\xE5g\xE5r",several_smokes_going:"Mer \xE4n en cigarrstund p\xE5g\xE5r; s\xE4g vilken (session_id)",smoke_in_future:"En cigarrstund kan inte b\xF6rja i framtiden",pick_what_smoking:"V\xE4lj vad du r\xF6ker",unknown_setting:"Ok\xE4nd milj\xF6 {setting}",smoke_needs_start:"En cigarrstund beh\xF6ver en starttid",mark_third:"Markera andra eller sista tredjedelen",smoke_humidor_gone:"Humidorn den kom fr\xE5n finns inte l\xE4ngre, s\xE5 den kan inte l\xE4ggas tillbaka; avsluta cigarrstunden i st\xE4llet",smoke_already_finished:"Cigarrstunden \xE4r redan avslutad",say_who:"S\xE4g vem: en anv\xE4ndare i Home Assistant eller en g\xE4st",unknown_user:"Ok\xE4nd anv\xE4ndare i Home Assistant",only_of_cigar_there:"D\xE4r finns bara {n} {cigar}",member_own_review:"Den som bor i hush\xE5llet skriver sitt eget omd\xF6me",person_line:"Person {number}: {error}",only_sticks_there:"D\xE4r finns bara {n} cigarrer",smoke_in_gathering:"Den cigarrstunden h\xF6r redan till ett s\xE4llskap",member_smoke_review:"N\xE4r n\xE5gon i hush\xE5llet r\xF6ker \xE4r det deras omd\xF6me",no_person:"Ingen person {id} i s\xE4llskapet",gathering_needs_time:"Ett s\xE4llskap beh\xF6ver en tid",guest_exists:"{name} \xE4r redan g\xE4st; sl\xE5 ihop dem i st\xE4llet",pick_two_guests:"V\xE4lj tv\xE5 olika g\xE4ster",guest_smoked_cigar:"En g\xE4st r\xF6kte den h\xE4r cigarren i ett s\xE4llskap",already_on_wishlist:"{cigar} finns redan p\xE5 \xF6nskelistan",off_wishlist_first:"Ta bort cigarren fr\xE5n \xF6nskelistan f\xF6rst",not_on_wishlist:"{cigar} finns inte p\xE5 \xF6nskelistan",give_cigar:"Ange en cigarr eller en ny cigarr",tag_id_needed:"Ett tagg-id beh\xF6vs",band_scan_failed:"Kunde inte l\xE4sa cigarrbandet: {reason}",calibration_no_sensor:"{humidor} har ingen sensor kopplad f\xF6r det h\xE4r",calibration_reference_needed:"Ange referensv\xE4rdet",calibration_offset_needed:"Ange en korrigering, eller en referens och en avl\xE4sning",calibration_offset_too_large:"En korrigering p\xE5 {offset} \xE4r mer \xE4n {max}. Kontrollera sensorn och testet",calibration_not_found:"Den kalibreringen finns inte l\xE4ngre",smoke_by_or_window:"Ange ett datum f\xF6r r\xF6k senast eller ett r\xF6kf\xF6nster, inte b\xE5da",no_supply:"Inget tillbeh\xF6r {id}",take_at_least_one:"Ta minst en",csv_one_file:"Skicka en CSV-fil",csv_too_big:"Filen \xE4r f\xF6r stor (h\xF6gst {mb} MB). Dela upp den i mindre filer",csv_not_text:"Det h\xE4r ser inte ut som en CSV-fil. Spara arket som CSV och f\xF6rs\xF6k igen",csv_empty:"Filen \xE4r tom",csv_no_rows:"Filen har en rubrikrad men inga rader",csv_too_wide:"Filen har fler \xE4n {max} kolumner",csv_too_many_rows:"Filen har fler \xE4n {max} rader. Dela upp den i mindre filer",csv_unreadable:"Filen g\xE5r inte att l\xE4sa som CSV: {error}",csv_row_not_importable:"Rad {line} g\xE5r inte att importera; bocka ur den",blind_host_adds:"P\xE5 en blindprovning delar v\xE4rden ut numren: be v\xE4rden l\xE4gga till dig",blind_stick_from_number:"P\xE5 en blindprovning kommer cigarren fr\xE5n numret",blind_one_number:"Ett nummer per person p\xE5 en blindprovning",not_blind:"Det h\xE4r \xE4r ingen blindprovning",blind_no_number:"Det finns inget nummer {number} p\xE5 den h\xE4r blindprovningen",blind_sticks_left:"Det r\xE4cker inte till #{number}: {n} cigarrer kvar",blind_needs_numbers:"En blindprovning beh\xF6ver minst ett nummer",blind_too_many:"En blindprovning har h\xF6gst {max} nummer",blind_number_cigar:"#{number}: v\xE4lj en cigarr ur humidorn eller en sort",blind_until_reveal:"En blind cigarrstund h\xE5ller cigarren dold tills v\xE4rden avsl\xF6jar den",blind_revealed:"Den h\xE4r blindprovningen \xE4r redan avsl\xF6jad",blind_host_reveals:"Bara v\xE4rden kan avsl\xF6ja en blindprovning",blind_reveal_first:"Avsl\xF6ja blindprovningen f\xF6rst",blind_cigar:"En blindprovning som inte \xE4r avsl\xF6jad anv\xE4nder den h\xE4r cigarren",blind_own_line:"P\xE5 en blindprovning \xE4r du en av deltagarna, med ditt nummer",read_only:"En administrat\xF6r har st\xE4llt in att du bara kan l\xE4sa i Vitola. Du kan fortfarande logga och \xE4ndra dina egna cigarrstunder",not_your_review:"Det omd\xF6met \xE4r n\xE5gon annans. Du kan bara \xE4ndra dina egna",not_your_smoke:"Den cigarrstunden \xE4r n\xE5gon annans. Du kan bara \xE4ndra dina egna",admins_only:"Bara en administrat\xF6r i Home Assistant kan v\xE4lja vem som bara f\xE5r l\xE4sa"},Lp={ready:"{cigar} mogen att r\xF6ka",ready_description:"{sticks} har lagrats {goal}.",sticks_one:"{count} cigarr",sticks_other:"{count} cigarrer",goal_days_one:"{count} dag",goal_days_other:"{count} dagar",goal_weeks_one:"{count} vecka",goal_weeks_other:"{count} veckor",goal_months_one:"{count} m\xE5nad",goal_months_other:"{count} m\xE5nader",humidification:"Byt befuktning: {humidor}",humidification_description:"Senast bytt {changed_on}; byts var {days}:e dag.",smoked:"R\xF6kte {cigar}{score}",calibration:"Kalibrera hygrometern: {humidor}",calibration_description:"Senast kalibrerad {calibrated_on}; kalibreras {every}.",calibration_never:"Inte kalibrerad i Vitola \xE4n; kalibreras {every}.",calibration_every_one:"varje m\xE5nad",calibration_every_other:"var {count}:e m\xE5nad",smoke_by:"{cigar}: r\xF6k senast",smoke_by_description:"{sticks} kvar."},Ap={tag_title:"Vitola",tag_open:"\xD6ppna {name} i Vitola"},Mp={sentence:"{items}."},Np={humidors:"humidor",places:"plats",stores:"butik",cigars:"cigarr",purchases:"k\xF6p",holdings:"lagerpost",reviews:"omd\xF6me",photos:"foto",imports:"import",sessions:"p\xE5g\xE5ende cigarrstund",wishlist:"rad p\xE5 \xF6nskelistan",counts:"inventering",gatherings:"s\xE4llskap",guests:"g\xE4st",supplies:"tillbeh\xF6r"},Rp={humidors:"humidorer",places:"platser",stores:"butiker",cigars:"cigarrer",purchases:"k\xF6p",holdings:"lagerposter",reviews:"omd\xF6men",photos:"foton",imports:"importer",sessions:"p\xE5g\xE5ende cigarrstunder",wishlist:"\xF6nskelista",counts:"inventeringar",gatherings:"s\xE4llskap",guests:"g\xE4ster",supplies:"tillbeh\xF6r"},Fp={humidors_one:"{count} humidor",places_one:"{count} plats",stores_one:"{count} butik",cigars_one:"{count} cigarr",purchases_one:"{count} k\xF6p",holdings_one:"{count} lagerpost",reviews_one:"{count} omd\xF6me",photos_one:"{count} foto",imports_one:"{count} import",sessions_one:"{count} p\xE5g\xE5ende cigarrstund",wishlist_one:"{count} rad p\xE5 \xF6nskelistan",counts_one:"{count} inventering",gatherings_one:"{count} s\xE4llskap",guests_one:"{count} g\xE4st",supplies_one:"{count} tillbeh\xF6r",humidors_other:"{count} humidorer",places_other:"{count} platser",stores_other:"{count} butiker",cigars_other:"{count} cigarrer",purchases_other:"{count} k\xF6p",holdings_other:"{count} lagerposter",reviews_other:"{count} omd\xF6men",photos_other:"{count} foton",imports_other:"{count} importer",sessions_other:"{count} p\xE5g\xE5ende cigarrstunder",wishlist_other:"{count} rader p\xE5 \xF6nskelistan",counts_other:"{count} inventeringar",gatherings_other:"{count} s\xE4llskap",guests_other:"{count} g\xE4ster",supplies_other:"{count} tillbeh\xF6r"},Op={review_of:"omd\xF6met av {cigar}",edited:"{what} har \xE4ndrats",sticks_used:"cigarrer av {cigar} har r\xF6kts eller getts bort",sticks_moved:"cigarrer av {cigar} har flyttats",added_since:"{cigar} har f\xE5tt nya k\xF6p eller omd\xF6men sedan dess",on_wishlist:"{cigar} finns p\xE5 \xF6nskelistan",smoke_going:"en cigarrstund av {cigar} p\xE5g\xE5r fortfarande",guest_smoked:"en g\xE4st r\xF6kte {cigar} i ett s\xE4llskap",humidor_sticks_added:"{humidor} har f\xE5tt nya cigarrer sedan dess",purchase_deleted:"ett k\xF6p som den \xE4ndrade har tagits bort",purchase_changed:"{cigar} har r\xF6kts, getts bort eller \xE4ndrats sedan dess",a_purchase:"ett k\xF6p",spot_changed:"cigarrer av {cigar} p\xE5 {spot} har \xE4ndrats sedan dess",humidor_deleted:"en humidor som den flyttade cigarrer fr\xE5n har tagits bort",store_used:"{store} har k\xF6p som lagts till sedan dess",place_used:"{place} har cigarrstunder som lagts till sedan dess"},Dp={backup_files:"S\xE4kerhetskopian har {expected} {files} av typen {kind} men {picked}. V\xE4lj alla filer i s\xE4kerhetskopian.",files_one:"fil",files_other:"filer",picked_one:"{count} valdes",picked_other:"{count} valdes"},Bp={label:"{what} {name}",places_changed:"platser tillagda eller \xE4ndrade",settings_changed:"\xE4ndrade inst\xE4llningar",settings:"Inst\xE4llningar",not_empty:"\xC5terst\xE4llning g\xE5r bara till en tom Vitola. Den h\xE4r har {reasons}.",unsafe_name:"ett filnamn som inte g\xE5r att anv\xE4nda",unsafe_absolute:"en absolut s\xF6kv\xE4g",unsafe_outside:"en s\xF6kv\xE4g som leder ut ur zip-filens mapp",unsafe_link:"en symbolisk l\xE4nk",unsafe_encrypted:"en krypterad fil",not_zip:"Det h\xE4r \xE4r ingen zip-fil. V\xE4lj zip-filen som Vitolas export gjorde.",too_many_files:"Zip-filen inneh\xE5ller {count} filer; en export fr\xE5n Vitola inneh\xE5ller h\xF6gst {max}.",unsafe_entry:"{name} i zip-filen \xE4r {reason}.",twice:"{name} finns tv\xE5 g\xE5nger i zip-filen.",unknown_folder:"{name} \xE4r en mapp som en export fr\xE5n Vitola inte har.",too_large:"{name} \xE4r st\xF6rre \xE4n {mb} MB.",unknown_file:"{name} \xE4r inte en fil som en export fr\xE5n Vitola inneh\xE5ller.",too_large_total:"Zip-filen packas upp till mer \xE4n {gb} GB.",no_json:"{name} saknas: det h\xE4r \xE4r ingen zip-fil fr\xE5n Vitolas export.",json_unreadable:"{name} \xE4r skadad: den \xE4r inte l\xE4sbar JSON.",damaged_file:"{name} \xE4r skadad eller st\xF6rre \xE4n den anger.",photo_unreadable:"{name} (eller dess miniatyr) \xE4r ingen bild som Vitola kan l\xE4sa.",not_export:"{name} \xE4r ingen export fr\xE5n Vitola.",no_schema:"{name} har ingen schemaversion som Vitola k\xE4nner till.",newer:"Exporten gjordes av en nyare Vitola{made_by}, schema {schema}; den h\xE4r har {current}. Uppdatera Vitola h\xE4r f\xF6rst och \xE5terst\xE4ll sedan.",schema_unreadable:"Schema {schema} kan Vitola inte l\xE4sa.",no_records:"{name} inneh\xE5ller inga poster.",settings_damaged:"Inst\xE4llningarna i filen \xE4r skadade.",unknown_collection:"Filen inneh\xE5ller {name}, som den h\xE4r Vitola inte har.",collection_damaged:"Filens {what} \xE4r skadade.",no_id:"Filen har en post utan id ({what}).",duplicate_id:"Tv\xE5 poster ({what}) i filen har id {id}.",link_cleared:"{record}: l\xE4nk till en borttagen post ({what})",missing_link:"{record} pekar p\xE5 {what} {id}, som inte finns i filen.",missing_nested_link:"{record} ({field}) pekar p\xE5 {what} {id}, som inte finns i filen.",record_error:"{record}: {error}",bad_holding:"Ett lager med {quantity} cigarrer \xE4r inte m\xF6jligt.",photo_two_records:"Foto {id} h\xF6r till tv\xE5 poster.",photo_bad_name:"Foto {id} har ett filnamn som inte g\xE5r att anv\xE4nda: {name}.",purchases_damaged:"K\xF6pen i filen \xE4r skadade ({error}).",sticks_dont_add_up:"Cigarrerna av {cigar} (k\xF6p {purchase}) g\xE5r inte ihop med de {quantity} som k\xF6ptes.",settings_error:"Inst\xE4llningar: {error}",settings_link_missing:"{where}: {what} {id} finns inte i filen",settings_link_shelf:"{where}: {humidor} har ingen hylla {shelf}",migrate_failed:"Filen kunde inte uppdateras ({error}).",records_damaged:"Posterna i filen \xE4r skadade ({error}).",more:"\u2026och {count} till."},jp={outside_shelves:"utanf\xF6r hyllorna",spot:"{shelf} / {compartment}",row_label:"{cigar} ({spot})",no_sticks_to_take:"det finns inte {n} cigarrer d\xE4r att ta",pick_purchase:"v\xE4lj k\xF6pet",purchase_other_cigar:"det k\xF6pet g\xE4ller en annan cigarr",reason_min:"varje orsak beh\xF6ver minst 1 cigarr",moved_in:"{moved_in} flyttades hit fr\xE5n en annan plats i inventeringen, s\xE5 {should} borde finnas h\xE4r, men {counted} r\xE4knades",misfit_missing:"{action} passar inte f\xF6r saknade cigarrer",misfit_extra:"{action} passar inte f\xF6r extra cigarrer",cover_missing_one:"{count} cigarr saknas, men orsakerna t\xE4cker {total}",cover_missing_other:"{count} cigarrer saknas, men orsakerna t\xE4cker {total}",cover_extra_one:"{count} cigarr f\xF6r mycket, men orsakerna t\xE4cker {total}",cover_extra_other:"{count} cigarrer f\xF6r mycket, men orsakerna t\xE4cker {total}",ends_uncounted:"{cigar} skulle hamna p\xE5 {spot}, som inte r\xE4knades",ends_at:"{row} skulle sluta p\xE5 {got}, inte de {counted} som r\xE4knades",unknown_reason:"ok\xE4nd orsak {reason}",pick_source:"v\xE4lj var de kom ifr\xE5n",source_in_count:"den platsen ing\xE5r i inventeringen; s\xE4g i st\xE4llet att cigarrerna flyttades d\xE4rifr\xE5n",other_cigar:"de cigarrerna \xE4r en annan cigarr",only_there:"det finns bara {n} cigarrer d\xE4r",say_marked:"s\xE4g om den var markerad som r\xF6kt, bortgiven eller avskriven",take_back:"bara {n} av det k\xF6pet kan tas tillbaka fr\xE5n {what}",from_smoked:"r\xF6kta",from_given_away:"bortgivna",from_written_off:"avskrivna",wouldnt_add_up:"cigarrerna av {cigar} skulle inte g\xE5 ihop"},qp={years_one:"{count} \xE5r",years_other:"{count} \xE5r",months_one:"{count} m\xE5nad",months_other:"{count} m\xE5nader",weeks_one:"{count} vecka",weeks_other:"{count} veckor",days_one:"{count} dag",days_other:"{count} dagar",span_years_months:"{years} {months}",reason:"{parts}",rested:"lagrad {span}",since_today:"i humidorn sedan i dag",rested_cap:"Lagrad {span}",since_today_cap:"I humidorn sedan i dag",ready:"Mogen, {rested}",resting:"Lagras, {rested}, mogen om {left}",fresh:"F\xE4rsk, {rested}",favorite:"en favorit",scored:"du gav den {score}",scored_average:"du gav den {score} i snitt ({count} cigarrstunder)",not_tried:"inte provad \xE4n",minutes:"cirka {minutes} min",minutes_own:"cirka {minutes} min enligt dina cigarrstunder",last_one:"din sista",or:"{a} eller {b}",answer_minutes:"under {minutes} min",strength_mild:"mild",strength_mild_medium:"mild\u2013medel",strength_medium:"medel",strength_medium_full:"medel\u2013kraftig",strength_full:"kraftig",answer_humidors:"i {humidors}",answer_liked:"n\xE5got du vet att du gillar",answer_new:"n\xE5got du inte har provat",answer_ready:"bara mogen att r\xF6ka",answer_no_last:"utan sista cigarrer",would_fit_one:"{count} cigarr skulle passa",would_fit_other:"{count} cigarrer skulle passa",blocked_last:"R\xE4knat med sista cigarrer: {fit}.",blocked:"Utan \u201D{answer}\u201D: {fit}.",nothing_in_stock:"Det finns inget i lager att v\xE4lja bland.",nothing_fits:"Inget passar. {blocked}",nothing_together:"Inget passar alla svaren tillsammans. Prova med f\xE4rre.",answer_like:"likt {cigar}",past:"R\xF6kf\xF6nstret har passerat, {rested}",closing:"R\xF6kf\xF6nstret st\xE4nger om {left}, {rested}",closing_today:"R\xF6kf\xF6nstret st\xE4nger i dag, {rested}"},Vp={rest_under_1m:"< 1 m\xE5nad",rest_1_3m:"1\u20133 m\xE5nader",rest_3_6m:"3\u20136 m\xE5nader",rest_6_12m:"6\u201312 m\xE5nader",rest_1_2y:"1\u20132 \xE5r",rest_2y_plus:"2+ \xE5r"},zp={bad_answer:"svaret hade inte v\xE4ntad form.",no_band:"inget cigarrband hittades p\xE5 fotot.",nothing_read:"inget p\xE5 den gick att l\xE4sa.",no_ai_task:"AI Task \xE4r inte konfigurerat i Home Assistant.",not_ai_task_entity:"{entity_id} \xE4r ingen AI Task-entitet som l\xE4ser bilder.",no_entity:"ingen AI Task-entitet som l\xE4ser bilder \xE4r konfigurerad.",no_photo:"inget foto angavs.",timeout:"AI-tj\xE4nsten tog f\xF6r l\xE5ng tid.",ai_error:"AI-tj\xE4nsten gav ett fel."},Wp={private_address:"L\xE4nken pekar p\xE5 en privat eller lokal adress; Vitola l\xE4ser bara publika webbsidor.",local_address:"L\xE4nken pekar p\xE5 en lokal adress; Vitola l\xE4ser bara publika webbsidor.",not_web_link:"Anv\xE4nd en webbl\xE4nk som b\xF6rjar med http:// eller https://",web_ports:"Vitola l\xE4ser bara sidor p\xE5 de vanliga webbportarna",credentials:"L\xE4nkar med anv\xE4ndarnamn eller l\xF6senord l\xE4ses inte",refused:"Butiken l\xE4t inte Vitola l\xE4sa sidan. Fyll i f\xF6r hand.",http_error:"Sidan svarade med fel {status}.",not_page:"L\xE4nken \xE4r ingen webbsida.",not_picture:"Det \xE4r ingen bild.",picture_too_large:"Bilden \xE4r f\xF6r stor.",unreachable:"Kunde inte n\xE5 sidan.",redirects:"L\xE4nken skickar vidare f\xF6r m\xE5nga g\xE5nger.",nothing_readable:"Sidan har inget som Vitola kan l\xE4sa. Fyll i f\xF6r hand."},Up={unreadable:"Ingen bild som Vitola kan l\xE4sa. Anv\xE4nd JPEG, PNG, WebP eller HEIC."},Gp={home_indoor:"Hemma (inomhus)",home_outdoor:"Hemma (utomhus)"},Kp={why:"{percent} % lik: {parts}",why_only:"{percent} % lik",and:"{a} och {b}",similar:"liknande {flavors}",similar_groups:"smakar ocks\xE5 {flavors}",same_wrapper:"samma t\xE4ckblad",same_strength:"ocks\xE5 {strength}",same_country:"ocks\xE5 fr\xE5n {country}",same_shape:"samma format",similar_size:"liknande storlek"},Yp={group_earth:"jordigt",group_spice:"kryddigt",group_sweet:"s\xF6tt",group_nut:"n\xF6tigt",group_fruit:"fruktigt",group_roast:"rostat",group_cream:"kr\xE4migt",group_floral_herbal:"blommigt/\xF6rtigt",group_mineral:"mineraliskt",soil:"jord",leather:"l\xE4der",cedar:"ceder",oak:"ek",hay:"h\xF6",mushroom:"svamp",black_pepper:"svartpeppar",red_pepper:"r\xF6d peppar",cinnamon:"kanel",clove:"kryddnejlika",nutmeg:"muskot",baking_spice:"bakkryddor",cocoa:"kakao",chocolate:"choklad",caramel:"kola",honey:"honung",molasses:"melass",vanilla:"vanilj",brown_sugar:"farinsocker",almond:"mandel",cashew:"cashew",peanut:"jordn\xF6t",walnut:"valn\xF6t",dried_fruit:"torkad frukt",raisin:"russin",citrus:"citrus",cherry:"k\xF6rsb\xE4r",fig:"fikon",coffee:"kaffe",espresso:"espresso",toast:"rostat br\xF6d",char:"br\xE4nt",cream:"gr\xE4dde",butter:"sm\xF6r",floral:"blommigt",grass:"gr\xE4s",tea:"te",mint:"mynta",salt:"salt",mineral:"mineral"},Qp={not_loaded:"Vitola no est\xE1 cargado",message:"{message}",invalid_value:"Valor no v\xE1lido: {error}",given_away_not_number:"Regalados debe ser un n\xFAmero de puros",no_humidor:"No existe el humidor {id}",no_place:"No existe el lugar {id}",no_store:"No existe la tienda {id}",no_cigar:"No existe el puro {id}",no_purchase:"No existe la compra {id}",no_holding:"No existe la existencia {id}",no_review:"No existe la rese\xF1a {id}",no_photo:"No existe la foto {id}",no_import:"No existe la importaci\xF3n {id}",no_smoke_session:"No existe la fumada en curso {id}",no_wishlist_entry:"No existe la entrada de la lista de deseos {id}",no_count:"No existe el inventario {id}",no_gathering:"No existe la reuni\xF3n {id}",no_guest:"No existe el invitado {id}",no_record:"No existe el registro {id}",use_purchase_action:"Usa la acci\xF3n de compras para eso",use_review_action:"Usa la acci\xF3n de rese\xF1as para eso",use_photo_action:"Usa la acci\xF3n de fotos para eso",quantity_follows_sticks:"La cantidad sigue a los puros; usa el ajuste para corregir una cantidad",move_sticks_off:"Primero saca los puros de {spots}",smoke_still_going:"Todav\xEDa hay una fumada en curso de \xE9l; term\xEDnala o canc\xE9lala primero",humidor_has_sticks:"Primero mueve o fuma los puros que tiene",delete_purchases_first:"Primero elimina las compras de este puro",delete_reviews_first:"Primero elimina las rese\xF1as de este puro",place_reviews_one:"{count} rese\xF1a es de una fumada aqu\xED",place_reviews_other:"{count} rese\xF1as son de fumadas aqu\xED",place_gatherings_one:"{count} reuni\xF3n fue aqu\xED",place_gatherings_other:"{count} reuniones fueron aqu\xED",photo_other_record:"Esa foto pertenece a otro registro",photo_twice:"La misma foto aparece dos veces",stick_has_cigar:"Un puro tomado de las existencias ya tiene definido qu\xE9 puro es",purchase_other_cigar:"Esa compra es de otro puro",score_range:"La puntuaci\xF3n debe estar entre 0 y {scale}",humidity_min_above_max:"El m\xEDnimo de humedad objetivo es mayor que el m\xE1ximo",shelf_names_differ:"Los nombres de los estantes deben ser distintos",no_shelf_named:"No hay ning\xFAn estante llamado {shelf}",compartment_names_differ:"Los nombres de los compartimentos de {shelf} deben ser distintos",order_empty:"Un pedido necesita al menos un puro",placed_mismatch:"Se colocaron {placed} puros, pero la compra es de {quantity}",placed_given_mismatch:"Se colocaron {placed} puros y se regalaron {gone}, pero la compra es de {quantity}",order_line:"Puro {number}: {error}",say_which_humidor:"Indica en qu\xE9 humidor van los puros",placement_min:"Cada ubicaci\xF3n necesita al menos 1 puro",humidor_no_shelf_named:"{humidor} no tiene ning\xFAn estante llamado {shelf}",humidor_no_shelf:"{humidor} no tiene el estante {shelf}",compartment_needs_shelf:"Un compartimento necesita un estante",shelf_no_compartment:"{shelf} no tiene ning\xFAn compartimento llamado {compartment}",take_mismatch:"Ah\xED hay {there} puros, no {quantity}",unknown_reason:"Motivo desconocido {reason}",none_in_stock:"No hay {cigar} en existencia",count_negative:"Una cantidad no puede ser negativa",delete_purchase_instead:"Mejor elimina la compra",cant_undo:"No se puede deshacer: {problems}",row_error:"{row}: {error}",backup_not_json:"{name} no es un archivo JSON",backup_two_backups:"Estos archivos vienen de dos copias de seguridad distintas",backup_foreign_file:"{name} no forma parte de una copia de seguridad de My Humidor",backup_no_metadata:"Falta el archivo de metadatos de la copia de seguridad (humidor-backup-metadata-\u2026.json)",backup_version:"Vitola lee copias de seguridad de My Humidor versi\xF3n 2, no {version}",backup_other_backup:"{name} viene de otra copia de seguridad",backup_row_count:"La copia de seguridad indica {total} {kind}, pero los archivos contienen {rows}",backup_row_no_name:"Una fila ({key}) no tiene nombre de puro",import_unknown:"Importaci\xF3n desconocida",import_expired:"Esta importaci\xF3n caduc\xF3; empieza de nuevo",import_no_files:"No se subi\xF3 ning\xFAn archivo",import_unknown_rows:"Filas desconocidas: {rows}",import_nothing_ticked:"No hay nada marcado para importar",import_say_cigar:"Indica qu\xE9 puro es {key}",import_needs_brand:"{key}: un puro nuevo necesita una marca",import_none_left:"{name}: no queda ninguno por importar",import_say_box:"Indica d\xF3nde van los puros de la caja {box}",import_new_humidor_shelves:"Un humidor nuevo todav\xEDa no tiene estantes",import_already_undone:"Esta importaci\xF3n ya se deshizo",upload_bad_name:"El nombre del archivo no se puede usar",upload_too_large:"Los archivos son demasiado grandes (1 GB como m\xE1ximo)",upload_out_of_order:"Una parte lleg\xF3 fuera de orden",upload_no_file:"No hay ning\xFAn archivo en la subida",unknown_photo_kind:"Tipo de foto desconocido {kind}",restore_expired:"Esta restauraci\xF3n caduc\xF3; empieza de nuevo",restore_no_file:"No se subi\xF3 ning\xFAn archivo",restore_one_zip:"Sube un solo archivo zip",restore_busy:"Ya hay una restauraci\xF3n en curso",cant_restore:"No se puede restaurar: {problems}",restore_added_meanwhile:"Se agreg\xF3 algo durante la restauraci\xF3n: {reasons}",count_finished:"Este inventario ya est\xE1 terminado",count_humidor_gone:"Ese humidor ya no existe; descarta este inventario",count_shelf_gone:"{humidor} ya no tiene el estante {shelf}; descarta este inventario",count_already_open:"Ya hay un inventario de {humidor} abierto; contin\xFAalo o desc\xE1rtalo",count_no_row:"No existe la fila {id} en este inventario",count_spot_outside:"Ese lugar no forma parte de este inventario",count_only_found_removed:"Solo se puede quitar un puro encontrado; cu\xE9ntalo como 0",not_a_date:"No es una fecha: {value}",count_moved_uncounted:"{cigar} se movi\xF3 a {spot}, pero ah\xED no se cont\xF3 ninguno; agr\xE9galos ah\xED como encontrados",count_move_same:"{cigar} no se puede mover a donde ya est\xE1",count_stale:"Las existencias cambiaron desde que se contaron estas filas; cu\xE9ntalas de nuevo primero",count_uncounted_one:"{count} fila todav\xEDa no est\xE1 contada",count_uncounted_other:"{count} filas todav\xEDa no est\xE1n contadas",count_row_error:"{where}: {error}",count_undo_not_applied:"Solo se puede deshacer un inventario aplicado",count_undo_not_latest:"Solo se puede deshacer el inventario m\xE1s reciente",smoke_already_going:"Ya tienes una fumada en curso: {cigar}",no_smoke_going:"No hay ninguna fumada en curso",several_smokes_going:"Hay m\xE1s de una fumada en curso; indica cu\xE1l (session_id)",smoke_in_future:"Una fumada no puede empezar en el futuro",pick_what_smoking:"Elige qu\xE9 est\xE1s fumando",unknown_setting:"Entorno desconocido {setting}",smoke_needs_start:"Una fumada necesita una hora de inicio",mark_third:"Marca el segundo o el \xFAltimo tercio",smoke_humidor_gone:"El humidor del que sali\xF3 ya no existe, as\xED que no se puede devolver; mejor termina la fumada",smoke_already_finished:"Esa fumada ya se termin\xF3",say_who:"Indica qui\xE9n: un usuario de Home Assistant o un invitado",unknown_user:"Usuario de Home Assistant desconocido",only_of_cigar_there:"Ah\xED solo hay {n} de {cigar}",member_own_review:"Un miembro del hogar escribe su propia rese\xF1a",person_line:"Persona {number}: {error}",only_sticks_there:"Ah\xED solo hay {n} puros",smoke_in_gathering:"Esa fumada ya forma parte de una reuni\xF3n",member_smoke_review:"La fumada de un miembro del hogar es su rese\xF1a",no_person:"No existe la persona {id} en esa reuni\xF3n",gathering_needs_time:"Una reuni\xF3n necesita una hora",guest_exists:"{name} ya es un invitado; mejor comb\xEDnalos",pick_two_guests:"Elige dos invitados distintos",guest_smoked_cigar:"Un invitado fum\xF3 este puro en una reuni\xF3n",already_on_wishlist:"{cigar} ya est\xE1 en la lista de deseos",off_wishlist_first:"Primero quita este puro de la lista de deseos",not_on_wishlist:"{cigar} no est\xE1 en la lista de deseos",give_cigar:"Indica un puro o un puro nuevo",tag_id_needed:"Se necesita el id de una etiqueta NFC",band_scan_failed:"No se pudo leer la anilla: {reason}",calibration_no_sensor:"{humidor} no tiene un sensor vinculado para esto",calibration_reference_needed:"Indica el valor de referencia",calibration_offset_needed:"Indica una correcci\xF3n, o una referencia y una lectura",calibration_offset_too_large:"Una correcci\xF3n de {offset} es m\xE1s que {max}. Revisa el sensor y la prueba",calibration_not_found:"Esa calibraci\xF3n ya no existe",smoke_by_or_window:"Indica una fecha de fumar antes de o una ventana para fumar, no ambas",no_supply:"No existe el insumo {id}",take_at_least_one:"Toma al menos uno",csv_one_file:"Env\xEDa un solo archivo CSV",csv_too_big:"El archivo es demasiado grande ({mb} MB como m\xE1ximo). Div\xEDdelo en archivos m\xE1s peque\xF1os",csv_not_text:"Esto no parece un archivo CSV. Guarda la hoja como CSV y vuelve a intentarlo",csv_empty:"El archivo est\xE1 vac\xEDo",csv_no_rows:"El archivo tiene una fila de encabezados pero ninguna fila de datos",csv_too_wide:"El archivo tiene m\xE1s de {max} columnas",csv_too_many_rows:"El archivo tiene m\xE1s de {max} filas. Div\xEDdelo en archivos m\xE1s peque\xF1os",csv_unreadable:"El archivo no se puede leer como CSV: {error}",csv_row_not_importable:"La fila {line} no se puede importar; desm\xE1rcala",blind_host_adds:"En una cata a ciegas el anfitri\xF3n reparte los n\xFAmeros: p\xEDdele que te agregue",blind_stick_from_number:"En una cata a ciegas el puro sale del n\xFAmero",blind_one_number:"Un n\xFAmero por persona en una cata a ciegas",not_blind:"Esto no es una cata a ciegas",blind_no_number:"No existe el n\xFAmero {number} en esta cata a ciegas",blind_sticks_left:"No hay suficientes puros para el #{number}: quedan {n}",blind_needs_numbers:"Una cata a ciegas necesita al menos un n\xFAmero",blind_too_many:"Una cata a ciegas tiene como m\xE1ximo {max} n\xFAmeros",blind_number_cigar:"#{number}: elige un puro de las existencias o un puro",blind_until_reveal:"Una fumada a ciegas mantiene oculto su puro hasta que el anfitri\xF3n lo revela",blind_revealed:"Esta cata a ciegas ya est\xE1 revelada",blind_host_reveals:"Solo el anfitri\xF3n puede revelar una cata a ciegas",blind_reveal_first:"Primero revela la cata a ciegas",blind_cigar:"Una cata a ciegas que a\xFAn no se ha revelado usa este puro",blind_own_line:"En una cata a ciegas eres una de las personas, con tu n\xFAmero",read_only:"Un administrador te dej\xF3 en solo lectura en Vitola. Todav\xEDa puedes registrar y cambiar tus propias fumadas",not_your_review:"Esa rese\xF1a es de otra persona. Solo puedes cambiar las tuyas",not_your_smoke:"Esa fumada es de otra persona. Solo puedes cambiar las tuyas",admins_only:"Solo un administrador de Home Assistant puede elegir qui\xE9n queda en solo lectura"},Jp={ready:"{cigar} listo para fumar",ready_description:"{sticks} con {goal} de reposo.",smoke_by:"{cigar}: fecha l\xEDmite para fumar",smoke_by_description:"{sticks} por fumar.",sticks_one:"{count} puro",sticks_other:"{count} puros",goal_days_one:"{count} d\xEDa",goal_days_other:"{count} d\xEDas",goal_weeks_one:"{count} semana",goal_weeks_other:"{count} semanas",goal_months_one:"{count} mes",goal_months_other:"{count} meses",humidification:"Cambiar humidificaci\xF3n: {humidor}",humidification_description:"\xDAltimo cambio: {changed_on}; se cambia cada {days} d\xEDas.",smoked:"Fumado: {cigar}{score}",calibration:"Calibrar higr\xF3metro: {humidor}",calibration_description:"\xDAltima calibraci\xF3n: {calibrated_on}; se calibra {every}.",calibration_never:"A\xFAn sin calibrar en Vitola; se calibra {every}.",calibration_every_one:"cada mes",calibration_every_other:"cada {count} meses"},Zp={tag_title:"Vitola",tag_open:"Abrir {name} en Vitola"},Xp={sentence:"{items}."},em={humidors:"humidor",places:"lugar",stores:"tienda",cigars:"puro",purchases:"compra",holdings:"existencia",reviews:"rese\xF1a",photos:"foto",imports:"importaci\xF3n",sessions:"fumada en curso",wishlist:"entrada de la lista de deseos",counts:"inventario",gatherings:"reuni\xF3n",guests:"invitado",supplies:"insumo"},tm={humidors:"humidores",places:"lugares",stores:"tiendas",cigars:"puros",purchases:"compras",holdings:"existencias",reviews:"rese\xF1as",photos:"fotos",imports:"importaciones",sessions:"fumadas en curso",wishlist:"lista de deseos",counts:"inventarios",gatherings:"reuniones",guests:"invitados",supplies:"insumos"},rm={humidors_one:"{count} humidor",places_one:"{count} lugar",stores_one:"{count} tienda",cigars_one:"{count} puro",purchases_one:"{count} compra",holdings_one:"{count} existencia",reviews_one:"{count} rese\xF1a",photos_one:"{count} foto",imports_one:"{count} importaci\xF3n",sessions_one:"{count} fumada en curso",wishlist_one:"{count} entrada de la lista de deseos",counts_one:"{count} inventario",gatherings_one:"{count} reuni\xF3n",guests_one:"{count} invitado",supplies_one:"{count} insumo",humidors_other:"{count} humidores",places_other:"{count} lugares",stores_other:"{count} tiendas",cigars_other:"{count} puros",purchases_other:"{count} compras",holdings_other:"{count} existencias",reviews_other:"{count} rese\xF1as",photos_other:"{count} fotos",imports_other:"{count} importaciones",sessions_other:"{count} fumadas en curso",wishlist_other:"{count} entradas de la lista de deseos",counts_other:"{count} inventarios",gatherings_other:"{count} reuniones",guests_other:"{count} invitados",supplies_other:"{count} insumos"},im={review_of:"la rese\xF1a de {cigar}",edited:"{what} se edit\xF3",sticks_used:"se fumaron o regalaron puros de {cigar}",sticks_moved:"se movieron puros de {cigar}",added_since:"{cigar} tiene compras o rese\xF1as agregadas despu\xE9s",on_wishlist:"{cigar} est\xE1 en la lista de deseos",smoke_going:"una fumada de {cigar} sigue en curso",guest_smoked:"un invitado fum\xF3 {cigar} en una reuni\xF3n",humidor_sticks_added:"{humidor} tiene puros agregados despu\xE9s",purchase_deleted:"se elimin\xF3 una compra que hab\xEDa modificado",purchase_changed:"{cigar} se fum\xF3, se regal\xF3 o cambi\xF3 despu\xE9s",a_purchase:"una compra",spot_changed:"los puros de {cigar} en {spot} cambiaron despu\xE9s",humidor_deleted:"se elimin\xF3 un humidor del que hab\xEDa movido puros",store_used:"{store} tiene compras agregadas despu\xE9s",place_used:"{place} tiene fumadas agregadas despu\xE9s"},sm={backup_files:"La copia de seguridad tiene {expected} {files} de tipo {kind}, pero {picked}. Elige todos los archivos de la copia de seguridad.",files_one:"archivo",files_other:"archivos",picked_one:"se eligi\xF3 {count}",picked_other:"se eligieron {count}"},am={label:"{what} {name}",places_changed:"lugares agregados o modificados",settings_changed:"configuraci\xF3n modificada",settings:"Configuraci\xF3n",not_empty:"La restauraci\xF3n solo se hace en un Vitola vac\xEDo. Este tiene {reasons}.",unsafe_name:"un nombre de archivo que no se puede usar",unsafe_absolute:"una ruta absoluta",unsafe_outside:"una ruta que sale de la carpeta del zip",unsafe_link:"un enlace simb\xF3lico",unsafe_encrypted:"un archivo cifrado",not_zip:"Esto no es un archivo zip. Elige el zip que gener\xF3 la exportaci\xF3n de Vitola.",too_many_files:"El zip contiene {count} archivos; una exportaci\xF3n de Vitola contiene como m\xE1ximo {max}.",unsafe_entry:"{name} en el zip es {reason}.",twice:"{name} est\xE1 dos veces en el zip.",unknown_folder:"{name} es una carpeta que una exportaci\xF3n de Vitola no tiene.",too_large:"{name} pesa m\xE1s de {mb} MB.",unknown_file:"{name} no es un archivo que contenga una exportaci\xF3n de Vitola.",too_large_total:"El zip descomprimido ocupa m\xE1s de {gb} GB.",no_json:"No hay {name}: este no es un zip generado por la exportaci\xF3n de Vitola.",json_unreadable:"{name} est\xE1 da\xF1ado: no es JSON legible.",damaged_file:"{name} est\xE1 da\xF1ado o es m\xE1s grande de lo que indica.",photo_unreadable:"{name} (o su miniatura) no es una imagen que Vitola pueda leer.",not_export:"{name} no es una exportaci\xF3n de Vitola.",no_schema:"{name} no tiene una versi\xF3n de esquema que Vitola conozca.",newer:"Esta exportaci\xF3n fue hecha por un Vitola m\xE1s nuevo{made_by}, esquema {schema}; este tiene {current}. Primero actualiza Vitola aqu\xED y luego restaura.",schema_unreadable:"El esquema {schema} no es uno que Vitola pueda leer.",no_records:"{name} no contiene registros.",settings_damaged:"La configuraci\xF3n en el archivo est\xE1 da\xF1ada.",unknown_collection:"El archivo contiene {name}, que este Vitola no tiene.",collection_damaged:"Los datos de {what} en el archivo est\xE1n da\xF1ados.",no_id:"Un registro del archivo no tiene id ({what}).",duplicate_id:"Dos registros de {what} en el archivo tienen el id {id}.",link_cleared:"{record}: enlace a un registro eliminado ({what})",missing_link:"{record} apunta a {what} {id}, que no est\xE1 en el archivo.",missing_nested_link:"{record} ({field}) apunta a {what} {id}, que no est\xE1 en el archivo.",record_error:"{record}: {error}",bad_holding:"Una existencia de {quantity} puros no es posible.",photo_two_records:"La foto {id} pertenece a dos registros.",photo_bad_name:"La foto {id} tiene un nombre de archivo que no se puede usar: {name}.",purchases_damaged:"Las compras en el archivo est\xE1n da\xF1adas ({error}).",sticks_dont_add_up:"Los puros de {cigar} (compra {purchase}) no suman los {quantity} comprados.",settings_error:"Configuraci\xF3n: {error}",settings_link_missing:"{where}: {what} {id} no est\xE1 en el archivo",settings_link_shelf:"{where}: {humidor} no tiene el estante {shelf}",migrate_failed:"No se pudo actualizar el archivo ({error}).",records_damaged:"Los registros en el archivo est\xE1n da\xF1ados ({error}).",more:"\u2026y {count} m\xE1s."},nm={outside_shelves:"fuera de los estantes",spot:"{shelf} / {compartment}",row_label:"{cigar} ({spot})",no_sticks_to_take:"no hay {n} puros ah\xED para tomar",pick_purchase:"elige la compra",purchase_other_cigar:"esa compra es de otro puro",reason_min:"cada motivo necesita al menos 1 puro",moved_in:"{moved_in} se movieron aqu\xED desde otra parte de este inventario, as\xED que deber\xEDa haber {should} aqu\xED, pero se contaron {counted}",misfit_missing:"{action} no corresponde a puros faltantes",misfit_extra:"{action} no corresponde a puros sobrantes",cover_missing_one:"{count} puro faltante, pero los motivos cubren {total}",cover_missing_other:"{count} puros faltantes, pero los motivos cubren {total}",cover_extra_one:"{count} puro sobrante, pero los motivos cubren {total}",cover_extra_other:"{count} puros sobrantes, pero los motivos cubren {total}",ends_uncounted:"{cigar} terminar\xEDa en {spot}, que no se cont\xF3",ends_at:"{row} terminar\xEDa con {got}, no con los {counted} contados",unknown_reason:"motivo desconocido {reason}",pick_source:"elige de d\xF3nde vinieron",source_in_count:"ese lugar es parte de este inventario; indica mejor que los puros se movieron desde ah\xED",other_cigar:"esos puros son otro puro",only_there:"solo hay {n} puros ah\xED",say_marked:"indica si se marc\xF3 como fumado, regalado o dado de baja",take_back:"solo se pueden recuperar {n} de esa compra de entre los {what}",from_smoked:"fumados",from_given_away:"regalados",from_written_off:"dados de baja",wouldnt_add_up:"los puros de {cigar} no cuadrar\xEDan"},om={years_one:"{count} a\xF1o",years_other:"{count} a\xF1os",months_one:"{count} mes",months_other:"{count} meses",weeks_one:"{count} semana",weeks_other:"{count} semanas",days_one:"{count} d\xEDa",days_other:"{count} d\xEDas",span_years_months:"{years} {months}",reason:"{parts}",rested:"{span} de reposo",since_today:"en el humidor desde hoy",rested_cap:"Reposo de {span}",since_today_cap:"En el humidor desde hoy",past:"Fuera de ventana, {rested}",closing:"La ventana cierra en {left}, {rested}",closing_today:"La ventana cierra hoy, {rested}",ready:"Listo, {rested}",resting:"En reposo, {rested}, listo en {left}",fresh:"Fresco, {rested}",favorite:"un favorito",scored:"le diste {score}",scored_average:"le diste {score} en promedio ({count} fumadas)",not_tried:"a\xFAn sin probar",minutes:"unos {minutes} min",minutes_own:"unos {minutes} min seg\xFAn tus fumadas",last_one:"tu \xFAltimo",or:"{a} o {b}",answer_minutes:"menos de {minutes} min",strength_mild:"suave",strength_mild_medium:"suave\u2013media",strength_medium:"media",strength_medium_full:"media\u2013fuerte",strength_full:"fuerte",answer_humidors:"en {humidors}",answer_liked:"algo que sabes que te gusta",answer_new:"algo que no has probado",answer_like:"parecido a {cigar}",answer_ready:"solo listos para fumar",answer_no_last:"sin \xFAltimos puros",would_fit_one:"{count} puro encajar\xEDa",would_fit_other:"{count} puros encajar\xEDan",blocked_last:"Contando los \xFAltimos puros, {fit}.",blocked:"Sin \u201C{answer}\u201D, {fit}.",nothing_in_stock:"No hay nada en existencia para elegir.",nothing_fits:"Nada encaja. {blocked}",nothing_together:"Nada encaja con todas estas respuestas juntas. Prueba con menos."},lm={rest_under_1m:"< 1 mes",rest_1_3m:"1\u20133 meses",rest_3_6m:"3\u20136 meses",rest_6_12m:"6\u201312 meses",rest_1_2y:"1\u20132 a\xF1os",rest_2y_plus:"2+ a\xF1os"},dm={bad_answer:"la respuesta no ten\xEDa el formato esperado.",no_band:"no se encontr\xF3 ninguna anilla en la foto.",nothing_read:"no se pudo leer nada en ella.",no_ai_task:"AI Task no est\xE1 configurado en Home Assistant.",not_ai_task_entity:"{entity_id} no es una entidad de AI Task que lea im\xE1genes.",no_entity:"no hay configurada ninguna entidad de AI Task que lea im\xE1genes.",no_photo:"no se proporcion\xF3 ninguna foto.",timeout:"el servicio de IA tard\xF3 demasiado.",ai_error:"el servicio de IA devolvi\xF3 un error."},cm={private_address:"Ese enlace apunta a una direcci\xF3n privada o local; Vitola solo lee p\xE1ginas web p\xFAblicas.",local_address:"Ese enlace apunta a una direcci\xF3n local; Vitola solo lee p\xE1ginas web p\xFAblicas.",not_web_link:"Usa un enlace web que empiece con http:// o https://",web_ports:"Vitola solo lee p\xE1ginas en los puertos web normales",credentials:"No se leen enlaces con nombre de usuario o contrase\xF1a",refused:"La tienda no permiti\xF3 que Vitola leyera esa p\xE1gina. Compl\xE9talo a mano.",http_error:"La p\xE1gina respondi\xF3 con el error {status}.",not_page:"Ese enlace no es una p\xE1gina web.",not_picture:"Eso no es una imagen.",picture_too_large:"La imagen es demasiado grande.",unreachable:"No se pudo acceder a esa p\xE1gina.",redirects:"El enlace redirige demasiadas veces.",nothing_readable:"Esa p\xE1gina no tiene nada que Vitola pueda leer. Compl\xE9talo a mano."},um={unreadable:"No es una imagen que Vitola pueda leer. Usa JPEG, PNG, WebP o HEIC."},hm={home_indoor:"Casa (interior)",home_outdoor:"Casa (exterior)"},pm={why:"{percent} % de parecido: {parts}",why_only:"{percent} % de parecido",and:"{a} y {b}",similar:"notas similares de {flavors}",similar_groups:"sabores similares ({flavors})",same_wrapper:"misma capa",same_strength:"tambi\xE9n {strength}",same_country:"tambi\xE9n de {country}",same_shape:"mismo formato",similar_size:"tama\xF1o similar"},mm={group_earth:"terroso",group_spice:"especiado",group_sweet:"dulce",group_nut:"frutos secos",group_fruit:"frutal",group_roast:"tostado",group_cream:"cremoso",group_floral_herbal:"floral / herbal",group_mineral:"mineral",soil:"tierra",leather:"cuero",cedar:"cedro",oak:"roble",hay:"heno",mushroom:"hongos",black_pepper:"pimienta negra",red_pepper:"pimienta roja",cinnamon:"canela",clove:"clavo",nutmeg:"nuez moscada",baking_spice:"especias dulces",cocoa:"cacao",chocolate:"chocolate",caramel:"caramelo",honey:"miel",molasses:"melaza",vanilla:"vainilla",brown_sugar:"az\xFAcar morena",almond:"almendra",cashew:"mara\xF1\xF3n",peanut:"man\xED",walnut:"nuez",dried_fruit:"fruta deshidratada",raisin:"pasa",citrus:"c\xEDtricos",cherry:"cereza",fig:"higo",coffee:"caf\xE9",espresso:"espresso",toast:"pan tostado",char:"carb\xF3n",cream:"crema",butter:"mantequilla",floral:"floral",grass:"hierba",tea:"t\xE9",mint:"menta",salt:"sal",mineral:"mineral"};var Oa={save:"Save",cancel:"Cancel",delete:"Delete",edit:"Edit",add:"Add",back:"Back",close:"Close",remove:"Remove",done:"Done",retry:"Try again",loading:"Loading\u2026",saving:"Saving\u2026",yes:"Yes",no:"No",none:"None",notSet:"Not set",unknownCigar:"Unknown cigar",sticks:{one:"{count} stick",other:"{count} sticks"},cigars:{one:"{count} cigar",other:"{count} cigars"},ring:"{gauge} ring",restingYears:"resting {count} years",restingMonths:"resting {count} months",restingWeeks:"resting {count} weeks",restingDays:{one:"resting 1 day",other:"resting {count} days"},restingToday:"resting since today",boxPressed:"box-pressed",badgePublished:"Published",badgeYours:"Yours",badgeMarkPublished:"P",badgeMarkYours:"Y",badgePoints:"points",badgeOf:"of {scale}",badgeAverage:{one:"Average of 1 smoke",other:"Average of {count} smokes"},publishedEarlier:"Earlier: {list}",publishedHistory:"Published ratings",thirdFirst:"First third",thirdSecond:"Second third",thirdFinal:"Final third",goneAllHumidors:"All humidors",goneJournal:"Journal",conditionTemperature:"Temperature",conditionHumidity:"Humidity",conditionDewPoint:"Dew point",conditionWindSpeed:"Wind",conditionWindGust:"Gusts",conditionCondition:"Weather",conditionPm25:"PM2.5",conditionVoc:"VOC",conditionCo2:"CO\u2082",conditionHumidorHumidity7d:"Humidor, 7 days before"};var Da={"shape.cigarillo":"Cigarillo","shape.robusto":"Robusto","shape.toro":"Toro","shape.corona":"Corona","shape.petit_corona":"Petit corona","shape.corona_gorda":"Corona gorda","shape.churchill":"Churchill","shape.double_corona":"Double corona","shape.lancero":"Lancero","shape.lonsdale":"Lonsdale","shape.panatela":"Panatela","shape.gordo":"Gordo","shape.rothschild":"Rothschild","shape.belicoso":"Belicoso","shape.torpedo":"Torpedo","shape.pyramid":"Pyramid","shape.perfecto":"Perfecto","shape.salomon":"Salomon","shape.figurado":"Figurado","shape.culebra":"Culebra","shape.cheroot":"Cheroot","shape.other":"Other","cap.triple_cap":"Triple cap","cap.pigtail":"Pigtail","cap.flag":"Flag","cap.sweet_tip":"Sweet tip","strength.mild":"Mild","strength.mild_medium":"Mild medium","strength.medium":"Medium","strength.medium_full":"Medium full","strength.full":"Full","setting.indoor":"Indoor","setting.outdoor":"Outdoor","setting.covered_outdoor":"Covered outdoor","humidorType.cabinet":"Cabinet","humidorType.desktop":"Desktop","humidorType.tupperdor":"Tupperdor","humidorType.coolerdor":"Coolerdor","humidorType.walk_in":"Walk in","humidorType.other":"Other","humidification.none":"None","humidification.boveda_62":"Boveda 62","humidification.boveda_65":"Boveda 65","humidification.boveda_69":"Boveda 69","humidification.boveda_72":"Boveda 72","humidification.beads":"Beads","humidification.active":"Active","supplyKind.humidity_pack":"Humidity pack","supplyKind.beads":"Beads","supplyKind.butane":"Butane","supplyKind.matches":"Matches","supplyKind.cedar":"Cedar","supplyKind.other":"Other","packaging.single":"Single","packaging.pack":"Pack","packaging.box":"Box","packaging.sampler":"Sampler","packaging.gift":"Gift","storeKind.online":"Online","storeKind.brick_and_mortar":"Brick and mortar","storeKind.duty_free":"Duty free","storeKind.private":"Private","cut.straight":"Straight","cut.v_cut":"V-cut","cut.punch":"Punch","cut.none":"None","light.torch":"Torch","light.soft_flame":"Soft flame","light.cedar":"Cedar","light.matches":"Matches","burn.even":"Even","burn.some_correction":"Some correction","burn.canoe":"Canoe","burn.tunnel":"Tunnel","ashFirmness.flaky":"Flaky","ashFirmness.medium":"Medium","ashFirmness.firm":"Firm","buyAgain.yes":"Yes","buyAgain.maybe":"Maybe","buyAgain.no":"No","priority.low":"Low","priority.normal":"Normal","priority.high":"High","third.first":"First","third.second":"Second","third.final":"Final","agingState.fresh":"Fresh","agingState.resting":"Resting","agingState.ready":"Ready","agingState.closing":"Window closing","agingState.past":"Past its window","goalUnit.days":"Days","goalUnit.weeks":"Weeks","goalUnit.months":"Months","goalUnit.years":"Years","humidorSort.custom":"My order","humidorSort.name":"Name","humidorSort.size":"Size","weather.clear-night":"Clear night","weather.cloudy":"Cloudy","weather.exceptional":"Exceptional","weather.fog":"Fog","weather.hail":"Hail","weather.lightning":"Lightning","weather.lightning-rainy":"Thunderstorm","weather.partlycloudy":"Partly cloudy","weather.pouring":"Pouring","weather.rainy":"Rainy","weather.snowy":"Snowy","weather.snowy-rainy":"Sleet","weather.sunny":"Sunny","weather.windy":"Windy","weather.windy-variant":"Windy, cloudy"};var Ba={group_earth:"Earth",group_spice:"Spice",group_sweet:"Sweet",group_nut:"Nut",group_fruit:"Fruit",group_roast:"Roast",group_cream:"Cream",group_floral_herbal:"Floral / herbal",group_mineral:"Mineral",group_mine:"Yours",soil:"soil",leather:"leather",cedar:"cedar",oak:"oak",hay:"hay",mushroom:"mushroom","black pepper":"black pepper","red pepper":"red pepper",cinnamon:"cinnamon",clove:"clove",nutmeg:"nutmeg","baking spice":"baking spice",cocoa:"cocoa",chocolate:"chocolate",caramel:"caramel",honey:"honey",molasses:"molasses",vanilla:"vanilla","brown sugar":"brown sugar",almond:"almond",cashew:"cashew",peanut:"peanut",walnut:"walnut","dried fruit":"dried fruit",raisin:"raisin",citrus:"citrus",cherry:"cherry",fig:"fig",coffee:"coffee",espresso:"espresso",toast:"toast",char:"char",cream:"cream",butter:"butter",floral:"floral",grass:"grass",tea:"tea",mint:"mint",salt:"salt",mineral:"mineral"};var ja={emptyTitle:"Start with a humidor",emptyText:"Add your humidor, link its humidity and temperature sensors, then add the cigars in it.",add:"Add humidor",summary:{one:"{sticks} sticks in {count} humidor",other:"{sticks} sticks in {count} humidors"},printList:"Print list",supplies:"Supplies",suppliesLow:{one:"Supplies ({count} low)",other:"Supplies ({count} low)"},pick:"What should I smoke?",filterLabel:"Show",all:"All",ready:"Ready to smoke",readyCount:"Ready to smoke ({count})",sortLabel:"Sort",sortAria:"Sort humidors",reorder:"Reorder",reorderHelp:"Move the humidors into the order you want them shown.",moveUp:"Move {name} up",moveDown:"Move {name} down",up:"Up",down:"Down",byRating:"By rating",unrated:{one:"{count} cigar in stock has no published rating.",other:"{count} cigars in stock have no published rating."},readyEmpty:"Nothing has reached its rest goal yet. Set a goal on a purchase (or a default on the cigar or in Settings) to see it here once it is ready.",readySince:"ready since {date}",goneTitle:"This humidor is no longer in Vitola",goneText:"It was deleted, so the label or tag points nowhere now.",archived:"Archived humidor",allHumidors:"All humidors",missingShelf:"{humidor} has no shelf called \u201C{shelf}\u201D any more; it was renamed or removed. Here is the whole humidor.",labels:"Labels",sticksStat:"sticks",humidityStat:"humidity \xB7 {min}\u2013{max}%",temperatureStat:"temperature",climate:"Climate",noShelf:"No shelf",shelf:"Shelf",emptyShelf:"Empty",addHere:"Add cigars here"};var qa={name:"Name *",namePlaceholder:"Cabinet",nameMissing:"Give it a name.",type:"Type",capacity:"Capacity (sticks)",optional:"Optional",photos:"Photos",photosHelp:"The first photo is shown on the humidor's card.",climate:"Climate",humiditySensor:"Humidity sensor",temperatureSensor:"Temperature sensor",targetMin:"Target min %",targetMax:"Target max %",alertAfter:"Alert after (minutes)",alertHelp:"The humidity alert turns on when humidity stays outside the target range this long.",shelves:"Shelves",shelfName:"Shelf name",compartmentName:"Compartment name",moveUp:"Move up",removeShelf:"Remove shelf",removeCompartment:"Remove compartment",addCompartment:"Add compartment",addShelf:"Add shelf",humidification:"Humidification",kind:"Kind",lastChanged:"Last changed",changedToday:"Changed today",changeEvery:"Change every (days)",takePacks:"Take the packs from Supplies",takeCount:"Packs",takeFrom:"From",takeLeft:"{left} left",takeHelp:"Taken when you save.",takeMore:"Only {left} left: saving leaves none.",takeNone:"None left: the count stays at 0.",notes:"Notes",confirmDelete:"Delete {name}?"};var Va={period24h:"24 h",period7d:"7 days",period30d:"30 days",period1y:"1 year",last24h:"the last 24 hours",last7d:"the last 7 days",last30d:"the last 30 days",last1y:"the last year",spanSince:"the time since {date}, when its history starts",inRange:"In range {percent}% of {span} (target {min}\u2013{max}%).",figures:"Average {average}, lowest {min}, highest {max}.",figuresOver:"Over {span}: average {average}, lowest {min}, highest {max}.",figuresSince:"Since {date}, when its history starts: average {average}, lowest {min}, highest {max}.",swingAt:"Largest swing within a day: {value}, at {time}.",swingOn:"Largest swing within a day: {value}, on {date}.",cardInRange:"7 days: {percent}% in range \xB7 {range}",cardRange:"7 days: {range}",noHistory:"No history for {entity} in this period.",noHistoryYet:"No history for {entity} in this period yet.",noStatistics:"{entity} keeps no long-term statistics (it has no state class), so only recent history can be shown: pick 24 hours or 7 days.",deleted:"This humidor was deleted.",noSensor:"Link a humidity or temperature sensor to this humidor to see its history.",noRecorder:"Home Assistant's recorder is not running, so there is no history to show. The live readings on the humidor's card still work.",humidificationChanged:"Humidification last changed {date}.",humidificationChangedMarked:"Humidification last changed {date} (the dashed line).",statisticsHourly:"Hourly averages from Home Assistant's long-term statistics; the shaded area is the lowest to highest reading. Time in range counts hours whose average was in range.",statisticsDaily:"Daily averages from Home Assistant's long-term statistics; the shaded area is the lowest to highest reading. Time in range counts hours whose average was in range.",runningLowShort:"Humidification looks like it is running low.",runningLow:"Humidification looks like it is running low: the daily average has fallen about {rate} a week over {days} days, to {latest} (the target starts at {min}).",runningLowMaybe:'A door opened often, a heat wave or a humidor still seasoning can look the same. Changing the packs or beads (and setting "Last changed" on the humidor) clears it.',humidity:"Humidity",temperature:"Temperature",graphLabelTarget:"Target {min}\u2013{max}% shaded. Tap for a reading.",graphLabel:"Tap for a reading.",markerHumidification:"Humidification"};var za={title:"Calibration",humidity:"Humidity",temperature:"Temperature",notCorrected:"{what}: not corrected.",corrected:"{what}: corrected by {offset} since {date}.",correctedAlways:"{what}: corrected by {offset}.",appCorrects:"If your sensor's own app already corrects it (SwitchBot, for example), leave this at 0, or you will correct it twice.",bovedaBetter:"A Boveda pack near your target is a better reference than salt (75%): a cheap sensor's error changes along its range.",calibrate:"Calibrate",which:"What to calibrate",test:"Test",kindSalt:"Salt (75%)",kindBoveda:"Boveda {percent}%",kindReference:"Reference hygrometer",kindManual:"Type an offset",kindThermometer:"Reference thermometer",kindTemperature:"Temperature",howSalt:"Put the sensor in a sealed bag or box with a little damp salt (salt with a few drops of water, not dissolved) for 24 hours. Then press Read now.",howBoveda:"Put the sensor in a sealed bag with a fresh {percent}% Boveda pack for 24 hours. Then press Read now.",howReference:"Put the sensor next to your reference hygrometer for 2 hours. Type what the reference reads, then press Read now.",howThermometer:"Put the sensor next to a reference thermometer for 2 hours. Type what the thermometer reads, then press Read now.",howManual:"Type how much to add to every reading; a minus number takes away.",duringTest:"While the test runs, the sensor reads the test, not the humidor: the humidity alert may go off.",reference:"Reference reads",readNow:"Read now",reading:"Reading\u2026",readHistory:{one:"The sensor read {value}, its average over the last minute.",other:"The sensor read {value}, its average over the last {count} minutes."},readCurrent:"The sensor reads {value} now (there is no history to average).",noReading:"The sensor has no reading right now.",offset:"Offset",offsetHelp:"Added to every reading from now on. Suggested: reference \u2212 reading; you can change it.",farOff:"The sensor reads {offset} away from the reference. Is it broken, or still in the test bag? Save this offset anyway?",save:"Save calibration",history:"Calibrations",entry:"{date} \xB7 {kind} \xB7 {offset}",entryNumbers:"reference {reference}, read {reading}",removeLatest:"Remove",confirmRemove:"Remove the calibration of {date}? The one before it applies again from then on.",reminder:"Remind me to calibrate",reminderEvery:"Every (months)",reminderHelp:"Adds \u201CCalibrate hygrometer\u201D to the Vitola calendar."};var Wa={title:"Door",sensor:"Door sensor",leftOpenAfter:"Left open after (minutes)",help:'Link a door or contact sensor to see when the humidor was opened, next to its climate history. "Door left open" turns on when the door stays open this long.',opened:{one:"The door was opened once in {span}.",other:"The door was opened {count} times in {span}."},notOpened:"The door was not opened in {span}.",spanSince:"the time since {date}, when the door's history starts",perDay:"About {perDay} a day.",longest:"Longest open: {duration}.",marked:"Each opening is marked on the graphs.",seconds:"{n} s",minutes:"{n} min",hours:"{h} h {m} min",noHistory:"No history for the door sensor {entity} in this period yet.",graphOpen:"door open",cardOpen:"Door open"};var Ua={goneTitle:"This box is no longer in Vitola",goneText:"Its purchase was deleted, so the label points nowhere now.",code:"code {code}",boxDate:"box date {date}",received:"received {date}",noneLeft:"No sticks left from this box ({smoked} smoked).",noneLeftGiven:"No sticks left from this box ({smoked} smoked, {given} given away).",pickAnother:"Pick another stick of this cigar below, or one from your humidors.",logSmoke:"Log a smoke from this box"};var Ga={notSetUp:"Vitola is not set up. Add it under Settings \u2192 Devices & services.",invalidConfig:"Invalid configuration",humidorGone:"That humidor is no longer in Vitola.",editorTitle:"Title (optional)",editorHumidor:"Humidor",editorHumidors:"Humidors (none ticked: all)",editorAllHumidors:"All humidors",editorShowPhotos:"Show cigar picture",editorShowPhotosMany:"Show cigar pictures",humidorPick:"Pick a humidor in the card's settings.",openVitola:"Open Vitola",humidity:"humidity",temperature:"temperature",sticks:"sticks",empty:"Empty",noShelf:"No shelf",humidorOnly:"The only humidor",humidorPickOption:"Pick a humidor",humidorTitlePlaceholder:"The humidor's name",humidorShowClimate:"Show humidity and temperature",humidorShowShelves:"Show shelves and cigars",humidorShowRatings:"Show published and your scores",humidorRows:"Cigars to show",humidorRowsAll:"All",humidorMore:{one:"and 1 more cigar",other:"and {count} more cigars"},nowVisibilityHint:"To show this card only while someone is smoking, use the card\u2019s Visibility tab: binary_sensor.vitola_smoking is on.",reviewTitle:"Last review",reviewTitleMany:"Last reviews",reviewNone:"No reviews yet.",reviewNoneMine:"You have no reviews yet.",reviewCount:"How many",reviewLastN:{one:"The last one",other:"The last {count}"},reviewOnlyMine:"Only my reviews (the signed-in user's)",pickTitle:"Tonight's pick",pickLooking:"Looking\u2026",pickNothingFits:"Nothing fits these filters.",pickNothingInStock:"Nothing in stock to pick from.",pickAnother:"Another",pickSmoke:"Smoke this",pickMinutes:"Time you have",pickAnyLength:"Any length",pickUnder45:"Under 45 min",pickAboutHour:"About an hour",pickStrength:"Strength (none ticked: any)",strengthMildMedium:"Mild\u2013medium",strengthMediumFull:"Medium\u2013full",pickMood:"In the mood for",pickAnything:"Anything",pickLiked:"Something I like",pickNew:"Something new",pickReadyOnly:"Only ready to smoke (sticks without a rest goal count as ready)",pickIncludeLast:"Include last sticks (a cigar you have only one of)",smokeTitle:"Smoke one",smokeNothing:"Nothing in stock.",smokeButton:"Smoke",smokeRows:"Rows",smokeOrder:"Order",smokeOrderRecent:"Smoked most lately first",smokeOrderName:"By name",orderRating:"Highest published rating first",wishlistTitle:"Wishlist",wishlistNothing:"Nothing on the wishlist.",wishlistHigh:"High priority",wishlistLow:"Low priority",wishlistInStock:{one:"{count} in stock",other:"{count} in stock"},wishlistNoneInStock:"none in stock",wishlistBuy:"Buy",wishlistOrderPriority:"Priority, then newest",wishlistOrderNewest:"Newest first",statsTitle:"Stats",statsPeriod:"Period",statsPeriod_12m:"Last 12 months",statsPeriod_year:"This year",statsPeriod_all:"All time",statsSticks:"sticks",statsCigars:"cigars",statsSmokes_12m:"smokes, 12 months",statsSmokes_year:"smokes this year",statsSmokes_all:"smokes",statsAverage:"average score",statsValue:"value",statsSmokeFirst:"Smoke these first",statsSmokeFirstNone:"Nothing needs smoking soon.",statsRunningOut:"Running out",statsRunningOutNone:"Nothing you like is running out.",statsMore:{one:"and {count} more",other:"and {count} more"},statsShowTiles:"Show the figures",statsShowSmokeFirst:"Show Smoke these first",statsShowRunningOut:"Show Running out",statsLines:"Lines in each list",nowTitle:"Now smoking",nowNothing:"Nothing lit.",nowLit:"lit {time}",nowThird:"{third} third",nowMinutes:"{minutes} min",nowHours:"{hours} h {minutes} min",nowOnlyMine:"Only my smoke (the signed-in user's)",listWishlistName:"Vitola wishlist",listWishlistText:"The cigars you want, with priority, published rating and stock, each with a Buy button.",listStatsName:"Vitola stats",listStatsText:"Sticks, cigars, smokes, average score and value, with Smoke these first and Running out.",listNowName:"Vitola now smoking",listNowText:"The smokes going now, with the time since lit and the third.",listHumidorName:"Vitola humidor",listHumidorText:"What's in a humidor: humidity, temperature, sticks and the cigars on each shelf.",listReviewName:"Vitola last review",listReviewText:"The newest review (or the last few): cigar, score, date, place and the first line of the summary.",listPickName:"Vitola tonight's pick",listPickText:"One cigar from your stock for tonight, with where it is and why; the same all day, with Another and Smoke this.",listSmokeName:"Vitola smoke one",listSmokeText:"A short list of what's in stock, each with a Smoke button that opens Log a smoke for that stick."};var Ka={goneTitle:"This cigar was deleted",goneText:"It is no longer in Vitola, so this link points nowhere now.",specShape:"Shape",specCap:"Cap",specSize:"Size",specWrapper:"Wrapper",specBinder:"Binder",specFiller:"Filler",specOrigin:"Origin",specStrength:"Strength",inStock:"{count} in stock",low:"low",oneTakenOut:"One taken out of stock.",reviewIt:"Review it",whereItIs:"Where it is",addMore:"Add more",noneLeft:"None left.",purchases:"Purchases",eachPrice:"{price} each",smokedCount:{one:"{count} smoked",other:"{count} smoked"},writtenOffCount:{one:"{count} written off",other:"{count} written off"},givenAway:{one:"{count} given away",other:"{count} given away"},givenAwayTo:{one:"{count} given away (to {names})",other:"{count} given away (to {names})"},orderNumber:"order {number}",oneOrder:"one order",orderWithOthers:{one:"{order}, with {count} other cigar",other:"{order}, with {count} other cigars"},boxCode:"box {code}",restGoal:"rest goal {goal}",link:"link",restedIn:"Rested in {humidor} at {values} on average",restedInSince:"Rested in {humidor} at {values} on average since {date}, when its history starts",aHumidor:"a humidor",valuesAnd:"{first} and {second}",deletePurchase:"Delete purchase",deleteCigar:"Delete cigar",confirmDeletePurchase:"Delete this purchase? Its {count} sticks and their counts are removed too.",confirmDeleteCigar:"Delete this cigar?",startSmoke:"Start smoke",smokeAndReview:"Smoke and review",confirm:"Confirm",smokeOne:"Smoke one",move:"Move",giveAway:"Give away",fixCount:"Fix count",smokeGoing:"You have a smoke going: {name}.",openIt:"Open it",where:"Where",startHint:"The timer starts now and one stick comes out of stock. Cancel puts it back.",start:"Start",toHumidor:"To humidor",moveCount:"Move {count}",giveTo:"To",giveToPlaceholder:"Who got them (optional)",giveAwayCount:"Give away {count}",actualCount:"Actual count here",countHint:"For a hand count. The purchase's total changes to match; nothing is marked smoked.",setTo:"Set to {count}",howMany:"How many (of {max})",reviews:"Reviews",averageScore:"average {score}",share:"Share",logOne:"Log one",notSmokedYet:'Not smoked yet. "Smoke and review" logs one and takes the stick out of stock.',byPerson:"By person",reviewCount:{one:"{count} review",other:"{count} reviews"},guestVerdicts:"Guests' verdicts",guestVerdictsHint:"Jotted at gatherings; not in any average.",noteQuote:"\u201C{note}\u201D"};var Ya={deleted:"This cigar was deleted.",needsBrand:"A cigar needs a brand.",fromScan:"from scan",brand:"Brand *",line:"Line",vitolaName:"Vitola name",shape:"Shape",lengthInches:"Length (inches)",lengthMm:"Length (mm)",ringGauge:"Ring gauge",cap:"Cap",capPlain:"Plain",boxPressed:"Box-pressed",wrapper:"Wrapper",binder:"Binder",filler:"Filler",fillerPlaceholder:"Nicaragua, Dominican Republic",country:"Country of origin",strength:"Strength",lowStock:"Low-stock warning at",lowStockOff:"Off",publishedRating:"Published rating",publishedScore:"Score",publishedSource:"Rated by",publishedYear:"Year rated",publishedHint:"A magazine's score, such as Cigar Aficionado's, 0\u2013100; add a row each time it's rated again. Kept apart from your own scores.",addRating:"Add another rating",removeRating:"Remove this rating",restGoal:"Rest goal for new purchases",restGoalDefault:"Settings' default",smokeWithin:"Smoke within, after ready",band:"Band",addBand:"Add band",photos:"Photos",notes:"Notes"};var Qa={noHumidor:"Add a humidor first, so the sticks have somewhere to go.",addHumidor:"Add humidor",deleted:"This purchase was deleted.",whereFrom:"Where from",store:"Store",storeFromLink:"{name} (from link)",storeNewFromLink:"New: {domain} (from link)",newStore:"New store\u2026",orderNumber:"Order number",storeName:"Store name",kind:"Kind",ordered:"Ordered",received:"Received",intoHumidor:"Into humidor",currency:"Currency",addAnother:"+ Add another cigar",saveOrder:"Save order",savePurchase:"Save purchase",cigar:"Cigar",cigarN:"Cigar {n}",productLink:"Product link",cigarRequired:"Cigar *",pickCigar:"Pick a cigar",newCigar:"New cigar\u2026",what:"What",packaging:"Packaging",packsPack:"Packs",packsBox:"Boxes",packsSampler:"Samplers",sticksPerPack:"Sticks per pack",sticksPerBox:"Sticks per box",sticksPerSampler:"Sticks per sampler",sticksRequired:"Sticks *",giftFrom:"Gift from",price:"Price",boxCode:"Box code",boxDate:"Box date",restGoal:"Rest goal",perStick:"{price} per stick",readyHint:"Ready to smoke on {date} ({goal})",smokeBy:"Smoke by",smokeWithin:"Smoke within, after ready",smokeByHint:"Smoke by {date}",putThemIn:"Put them in",placed:"{placed} of {quantity} placed",split:"Split",giveSomeAway:"Give some away",notes:"Notes",where:"Where",humidor:"Humidor",givenAway:"Given away",to:"To",toPlaceholder:"Who got them",sticks:"Sticks",editCount:{one:"{count} sticks. To correct the count, fix it on the stick in its humidor.",other:"{count} sticks. To correct the count, fix it on the stick in its humidor."},editOrderNote:"Changes here apply to this cigar only, not the rest of its order.",lineError:"Cigar {n}: {error}",pickOrNew:"Pick a cigar or add a new one.",newNeedsBrand:"The new cigar needs a brand.",howManySticks:"How many sticks?",newStoreNeedsName:"The new store needs a name.",linkPlaceholder:"https://\u2026 (optional)",reading:"Reading\u2026",fillFromLink:"Fill from link",fillFromLinkHint:"Vitola opens this one page and reads its public product details.",pasteHttps:"Paste a link starting with https://",pictureFailed:"The picture couldn't be fetched: {error}",foundOn:"Found on {domain}: \u201C{name}\u201D. Tick what to use:",foundStore:"Store:",foundNew:"(new)",foundCigar:"Cigar:",foundAlready:"(already in Vitola)",foundNewCigar:"New cigar:",foundNoDetails:"No cigar details on that page.",packOf:"{packaging} of {size}",foundPrice:"Price:",useStorePicture:"Use the store's picture as a cigar photo",useStorePictureNewOnly:"Use the store's picture as a cigar photo (only for a new cigar)",dismiss:"Dismiss",fetchingPicture:"Fetching picture\u2026",useThese:"Use these",foundHint:"The form is only filled in; nothing is saved until you save.",foundHintPurchase:"The form is only filled in; nothing is saved until you save the purchase."};var Ja={yourEntity:"your AI Task entity",uploadFailed:"Couldn't upload the photo: {error}",readFailed:"Couldn't read the band: {error}",noAnswer:"no answer in time.",notice:"Scan band sends this band photo to {entity}, the AI service set up in Home Assistant. It may be a cloud service. Vitola itself sends it nowhere else, and fills in suggestions you can change before saving.",takeOrPick:"Take or pick a photo",notNow:"Not now",uploading:"Uploading the photo\u2026",reading:"Reading the band\u2026",scanBand:"Scan band",scanHint:"Fills in what the band shows",errorKept:"The form is as it was; the photo is kept as the band photo.",alreadyIn:"Already in your collection:",closeMatch:"(close match)",useThisCigar:"Use this cigar",orKeep:"Or keep filling in a new cigar below.",fromScanHint:"Fields marked \u201Cfrom scan\u201D are suggestions. Check them before saving.",title:"Band scan",showToggle:"Show Scan band when adding a new cigar",entity:"AI Task entity",haDefault:"Home Assistant's default",missing:"{entity} (missing)",needsEntity:"Needs an AI Task entity that accepts images, set up in Home Assistant from an AI integration (Settings \u2192 Devices & services).",entityMissing:"The picked AI Task entity is gone or unavailable. Pick another one.",pickEntity:"Pick which AI Task entity reads bands, or set a preferred one in Settings \u2192 System \u2192 AI.",privacy:"Only when you press Scan band: the band photo goes to the AI service you set up in Home Assistant, which may be a cloud service, and it suggests the brand, line, vitola name, wrapper and country printed on it. Vitola itself ships no AI and sends the photo nowhere else. Nothing is saved until you save the cigar."};var Za={addPhoto:"Add photo",removePhoto:"Remove photo",uploading:"Uploading\u2026",previous:"Previous photo",next:"Next photo",couldNotRead:"Could not read the photo"};var Xa={days:{one:"{count} day",other:"{count} days"},weeks:{one:"{count} week",other:"{count} weeks"},months:{one:"{count} month",other:"{count} months"},years:{one:"{count} year",other:"{count} years"},yearsMonths:"{years} {months}",intoHumidorToday:"into the humidor today",rested:"rested {span}",boxAge:"box {span} old",readySince:"since {date} \xB7 {rested} (goal {goal})",readyOn:"ready on {date}, {left} left \xB7 {rested} of {goal}",unit:"Unit",unitDays:"days",unitWeeks:"weeks",unitMonths:"months",unitYears:"years",onADate:"on a date",smokeBy:"smoke by {date}",windowEnded:"window ended {date}"};var en={you:"you",sort:"Sort",sortPriority:"Priority",sortNewest:"Date added",sortBrand:"Brand",sortRating:"Published rating",emptyTitle:"Nothing on the wishlist",emptyText:"Keep cigars you want to try or buy again here. Add one from its page, from a review you'd buy again, or here. Buying it ticks it off.",addCigar:"Add a cigar",boughtCount:"Bought ({count})",priorityHigh:"High priority",priorityLow:"Low priority",inStock:"{count} in stock",noneInStock:"none in stock",want:"want {count}",added:"Added {date}",addedBy:"Added {date} by {who}",link:"link",buy:"Buy",note:"Note",notePlaceholder:"Why, or who recommended it",priority:"Priority",productLink:"Product link",howMany:"How many you'd like",optional:"Optional",removeFromWishlist:"Remove from wishlist",boughtOn:"Bought {date}",putBack:"Put back",confirmDelete:"Delete {name} from the wishlist?",cigar:"Cigar *",pickCigar:"Pick a cigar",onWishlistOption:"{name} (on the wishlist)",newCigar:"New cigar\u2026",alreadyOn:"Already on the wishlist; saving changes its entry.",addToWishlist:"Add to wishlist",pickOrNew:"Pick a cigar or add a new one.",newNeedsBrand:"The new cigar needs a brand.",onTheWishlist:"On the wishlist",offerBuyAgain:"You'd buy it again.",wantMore:"Want more of these?"};var tn={thisAddress:"This address",internalUrl:"Home Assistant's internal URL",externalUrl:"Home Assistant's external URL"};var rn={deleted:"This review was deleted.",duration:"{minutes} min",from:"From",draw1:"Tight",draw2:"Firm",draw3:"Just right",draw4:"Easy",draw5:"Loose",ashHeld:"held {hold}",smokedBy:"Smoked by {name}",buyAgainYes:"Buy again: yes",buyAgainMaybe:"Buy again: maybe",buyAgainNo:"Buy again: no",buyAgainOther:"Buy again: {value}",autoClosed:"This smoke was left running, so Vitola closed it.",autoClosedLink:"Add how long it lasted",autoClosedAfter:".",strength:"strength {level}",body:"body {level}",strength1:"mild",strength2:"mild\u2013medium",strength3:"medium",strength4:"medium\u2013full",strength5:"full",body1:"light",body2:"light\u2013medium",body3:"medium",body4:"medium\u2013full",body5:"full",thirdFrom:"from {time}",typed:"(typed)",share:"Share as image",withOthers:"with {names}"};var sn={goneTitle:"Those sticks are gone",goneText:"They were smoked, given away or moved since this link was made. Pick a cigar from your humidors.",autoClosed:"This smoke was still going after {hours} hours, so Vitola closed it. Fill in how many minutes it lasted.",whenWhere:"When and where",started:"Started",minutes:"Minutes",place:"Place",newPlace:"New place\u2026",occasion:"Occasion",occasionPlaceholder:"After dinner",conditions:"Conditions",reading:"Reading\u2026",fillFromHa:"Fill from Home Assistant",byThird:"By third",overall:"Overall",wouldBuyAgain:"Would buy again",favorite:"Favorite",aroma:"Aroma",retrohale:"Retrohale",finish:"Finish",summary:"Summary",photos:"Photos",pairing:"Pairing and prep",drink:"Drink",pairingNotes:"Pairing notes",cut:"Cut",light:"Light",construction:"Construction",draw:"Draw",burn:"Burn",ash:"Ash",ashColor:"Ash color",ashColorPlaceholder:"Light gray",ashHeld:"Ash held",ashHeldPlaceholder:"1 inch",wrapper:"Wrapper",wrapperPlaceholder:"Oily, no cracks",draw1:"Tight",draw2:"Firm",draw3:"Right",draw4:"Easy",draw5:"Loose",drinkCoffee:"Coffee",drinkEspresso:"Espresso",drinkWhisky:"Whisky",drinkBourbon:"Bourbon",drinkRum:"Rum",drinkCognac:"Cognac",drinkPort:"Port",drinkBeer:"Beer",drinkWine:"Wine",drinkTea:"Tea",drinkWater:"Water",drinkSoda:"Soda",saveEveryone:"Save for everyone",saveTakeStock:"Save and take from stock",saveReview:"Save review",partOf:"Part of {title}: place, time and conditions are filled from it.",smokingWithOthers:"Smoking with others\u2026",with:"With",justMe:"Just me",withHint:"Place, time and conditions below are entered once for everyone. Household members add their own scores; for a guest you can jot theirs.",alreadyTaken:"Already taken out of stock.",notFromYourHumidors:"Not from your humidors; stock is not changed.",goneShort:"Those sticks are gone. Go back and pick another.",holdingNote:"{where} \xB7 one stick comes out of stock when you save.",whatSmoking:"What are you smoking?",pickCigar:"Pick a cigar",fromMyHumidors:"From my humidors",notFromMyHumidors:"Not from my humidors",newCigar:"New cigar\u2026",oneStickOut:"One stick comes out of stock when you save.",stockUnchanged:"Stock is not changed.",smokeGoing:"You have a smoke going: {cigar}.",openIt:"Open it",lightingNow:"Lighting it now?",startSmoke:"Start smoke",errPick:"Pick what you're smoking.",errBrand:"The new cigar needs a brand.",errScore:"The score goes from 0 to {scale}.",errWhen:"When did you light it?",noPlace:"Pick a place to fill these from Home Assistant.",weatherBefore:"Weather data by ",weatherAfter:" (CC BY 4.0).",indoorsAway:"Indoors away from home nothing is filled in; type what you know.",turnOnWeather:`Turn on "Weather away from home" in Vitola's settings to fill this in from Open-Meteo, or type what you know.`,addCoordinates:"Add coordinates to {place} to fill in the weather, or type what you know.",noOpenMeteo:"Open-Meteo had no weather for that time; type what you know.",linkSensors:"Link sensors to {place} to fill these in.",linkSensorsOutdoor:"Link sensors to {place}, or pick a weather entity in settings, to fill these in.",recorderOff:"The recorder is off, so only a smoke happening now can be filled.",confirmDelete:"Delete this review and its photos? The stick stays smoked.",tapHint:"Tap a flavor once, twice or three times for how strong it is.",strength:"Strength",body:"Body",notes:"Notes",strength1:"Mild",strength2:"Mild\u2013med",strength3:"Medium",strength4:"Med\u2013full",strength5:"Full",body1:"Light",body2:"Light\u2013med",body3:"Medium",body4:"Med\u2013full",body5:"Full"};var an={emptyTitle:"No smokes yet",emptyText:"Log a smoke from a stick in your humidor, or one you had somewhere else.",logSmoke:"Log a smoke",search:"Search cigars, notes, drinks",allPlaces:"All places",anyScore:"Any score",newest:"Newest",best:"Best",favorites:"Favorites",smokes:{one:"{count} smoke",other:"{count} smokes"},average:"average {score}",withLabel:"With",withAnyone:"With anyone"};var nn={elapsedMin:"{minutes} min",elapsedHours:"{hours} h {minutes} min",confirmCancel:"Cancel this smoke? Nothing is saved to the journal.",confirmCancelStock:"Cancel this smoke? Nothing is saved to the journal. The stick goes back in the humidor.",overTitle:"This smoke is over",overText:"It was finished or cancelled, maybe on another device.",toJournal:"Go to the journal",clockLabel:"Time since it was lit",since:"since {time}",lit:"Lit {time}",change:"Change",finish:"Finish",notesAsYouGo:"Notes as you go",photos:"Photos",footnote:"Finish saves it to the journal straight away and opens the review for the rest. Left running, it is closed after {hours} hours.",cancelSmoke:"Cancel smoke",litAt:"Lit at",place:"Place"};var on={someone:"Someone",you:"{name} (you)",guest:"Guest",namesAnd:"{first} and {last}",atPlace:"At {place}",titleDefault:"Smoking with others, {when}",with:"With {names}",errWho:"Say who it is.",errWhoN:"Person {n}: say who it is.",errName:"Type the guest's name.",errNameN:"Person {n}: type the guest's name.",errScore:"The score goes from 0 to {scale}.",errScoreN:"Person {n}: the score goes from 0 to {scale}.",addPerson:"+ Add a person",who:"Who",whoPick:"Who?",household:"Household",guests:"Guests",newGuest:"New guest\u2026",removePerson:"Remove this person",guestNamePlaceholder:"Guest's name",whatSmoked:"What they smoked",addThemselves:"They'll add their smoke themselves",broughtOwn:"Brought their own",fromHumidorsGiven:"From my humidors (given to them)",fromHumidors:"From my humidors",notFromHumidors:"Not from my humidors",whatSmokedOptional:"What they smoked (optional)",stickGiven:"One stick leaves stock as given to them.",stickMember:"One stick leaves stock; they add their scores and notes.",score:"Score",theirScore:"Their score",verdictOptional:"Their verdict, in a line (optional)",verdict:"Their verdict, in a line",deleted:"This gathering was deleted.",title:"Title",titlePlaceholder:"Friday on the veranda",started:"Started",place:"Place",notes:"Notes",followHint:"Each smoke here that still has the old place or time follows a change; ones changed on their own keep theirs.",photos:"Photos",whoWasThere:"Who was there",addPeople:"Add people",smokes:{one:"{count} smoke",other:"{count} smokes"},noSmokeYet:"no smoke yet",reviewStays:"Their review stays in the journal, no longer part of this gathering.",cigarNotNoted:"cigar not noted",cigarNotNotedCap:"Cigar not noted",fromMyHumidor:"from my humidor",broughtOwnLower:"brought their own",stickStays:"The stick stays given away to them.",confirmRemove:"Take {who} off this gathering?",errWhen:"When was it?",confirmDelete:"Delete this gathering and its photos? Everyone's reviews stay in the journal, and given-away sticks stay given away.",addMySmoke:"Add my smoke",sticks:"Sticks",hasntAdded:"Hasn't added a smoke yet.",noHouseholdSmokes:"No household smokes yet.",guestsHint:"Their verdicts as jotted down; not reviews, and not in any average.",compared:"{cigar}, compared",intensity:"{n} of 3",notNoted:"not noted",noFlavors:"No flavors noted yet.",guestsIntro:"Names of people you smoked with, so you can pick them again. Names only: they stay on this Home Assistant and are never sent anywhere.",guestsNone:'None yet. Add one with "Smoking with others" when you log a smoke.',times:{one:"{count} time",other:"{count} times"},name:"Name",rename:"Rename",samePersonAs:"Same person as",samePersonAsPick:"Same person as\u2026",merge:"Merge",confirmForget:"Forget {name}? The name goes from every gathering and give-away; the sticks stay recorded as an unnamed guest.",forgetName:"Forget name"};var ln={startTitle:"Blind tasting",startLink:"Start a blind tasting",intro:"The cigars are hidden: everyone scores a number, and you reveal what each one was at the end.",titlePlaceholder:"Club night, blind",numbers:"Numbers",numbersHint:"Each number is one cigar. Several people can get the same number.",number:"#{number}",cigarOf:"Cigar for #{number}",pickCigar:"Pick a cigar\u2026",addNumber:"+ Add a number",removeNumber:"Remove #{number}",tasters:{one:"{count} person tastes it",other:"{count} people taste it"},short:{one:"Only {count} stick there",other:"Only {count} sticks there"},stockHint:"Sticks from your humidors leave stock now, one per person. Anyone who looks in the humidor or at the stock can see which cigars went; Vitola keeps which number is which.",whoTastes:"Who tastes what",yourNumber:"Your number",notTasting:"Not tasting",whichNumber:"Which number",hostKnows:"You picked the cigars, so you know them: only you see which number is which until you reveal.",start:"Start the tasting",errNumber:"Pick a cigar for #{number}.",tasting:"Blind tasting",tastingOpen:"Blind tasting, not revealed yet",notRevealed:"Not revealed yet",revealedAt:"Revealed {when}",onlyYou:"Only you see this",revealHint:"Reveal when everyone has scored. It fills in the cigar on everyone's review and can't be undone.",reveal:"Reveal",confirmReveal:"Reveal the cigars to everyone? This can't be undone.",waitForHost:"The host reveals the cigars when everyone has scored.",scoreMine:"Score my #{number}",scoreIt:"Score #{number}",yourNumberIs:"Blind tasting: you have #{number}",hiddenName:"#{number}, blind",chip:"Blind #{number}",formHint:"A blind tasting: the cigar stays hidden until the host reveals it.",nobody:"Nobody has this number.",scored:"Scored",notScored:"Not scored yet",guest:"guest",knew:"Knew it (the host)",youGaveUsually:"You gave it {score}; you usually give it {usual}",usually:"Usually gives it {usual}",statsTitle:"Blind and known",statsSub:"Cigars tasted blind: the blind average against every other score of it.",statsBlind:"Blind",statsKnown:"Known"};var dn={timeShort:"Under 45 min",timeHour:"About an hour",timeLong:"90 min or more",strengthMild:"Mild",strengthMildMedium:"Mild\u2013med",strengthMedium:"Medium",strengthMediumFull:"Med\u2013full",strengthFull:"Full",prefLiked:"Something I like",prefNew:"Something new",howLong:"How long do you have?",strength:"Strength",humidors:"Humidors",mood:"In the mood for",readyOnly:"Only ready to smoke",readyHint:"Sticks without a rest goal count as ready.",includeLast:"Include last sticks",includeLastHint:"A cigar you have only one of.",clear:"Clear answers",surprise:"Surprise me",looking:"Looking\u2026",surprisePick:"Surprise pick",fit:{one:"1 cigar fits",other:"{count} cigars fit"},ofTotal:"of {total}",anotherSurprise:"Another surprise",startOver:"Start over",another:"Another",nothingInStock:"Nothing in stock to pick from.",addPurchase:"Add purchase",drop:"Drop \u201C{text}\u201D",sticksLeft:{one:"{count} stick left",other:"{count} sticks left"},here:"({count} here)",lastSmoked:"last smoked {date}",cigarPage:"Cigar page",smokeThis:"Smoke this"};var cn={inHumidor:"In the humidor",outsideShelf:"Outside any shelf",shelfScope:"Shelf {shelf}",wholeHumidor:"Whole humidor",today:"today",actionSmoked:"Smoked",actionGivenAway:"Given away",actionMoved:"Moved",actionWrittenOff:"Lost or damaged",actionMovedHere:"Moved here",actionStillHere:"Still here",actionQuantity:"Bought more",reasonLost:"Lost",reasonDamaged:"Damaged",reasonUnknown:"Unknown",reasonLostInline:"lost",reasonDamagedInline:"damaged",reasonUnknownInline:"unknown",pastCounts:"Past counts",found:"found",rowsChecked:{one:"{count} row checked",other:"{count} rows checked"},openSince:"Count open since {ago}",lastCounted:"Last counted {ago}",lastCountedShelf:"Last counted {ago} ({shelf})",neverCounted:"Never counted",resumeCount:"Resume count",count:"Count",startIntro:"Count what's really there, shelf by shelf. Nothing changes until you apply it.",openProgress:"{done} of {total} counted",openNotice:"A count is open ({scope}, started {ago}).",resume:"Resume",noCounts:"No counts yet.",undone:"Undone",offChip:"{count} off",allMatched:"All matched",undoCount:"Undo this count",undoConfirm:"Undo this count? Every stick it changed goes back to how it was before.",movedInThisCount:"{count} moved here in this count",partSmoked:"{sticks} smoked without a review",partSmokedOn:"{sticks} smoked without a review, {on}",partGivenAway:"{sticks} given away",partGivenAwayTo:"{sticks} given away to {to}",partWrittenOff:"{sticks} written off ({reason})",partMoved:"{sticks} moved to {where}",anotherHumidor:"another humidor",partMovedHere:"{sticks} moved here from {where}",elsewhere:"elsewhere",partStillHereSmoked:"{sticks} still here, no longer smoked",partStillHereGivenAway:"{sticks} still here, no longer given away",partStillHereWrittenOff:"{sticks} still here, no longer lost or damaged",partStillHere:"{sticks} still here, no longer ",partQuantity:"{sticks} more than the purchase said; quantity raised",backToHumidors:"Back to humidors",finished:"This count is finished.",humidorGone:"The humidor of this count is gone.",discard:"Discard count",discardConfirm:"Discard this count? Nothing in stock has changed.",leaveForLater:"Leave for later",changedTitle:"Stock changed since you started",changedText:"These were smoked, moved or added while the count was open. Count them again before applying.",countAgain:"Count these again",stepOf:"{n} of {total}",rowsCounted:"{done} of {total} rows counted",nothingListed:"Vitola lists nothing here. Anything you find, add below.",allCorrect:"All correct here",addFound:"Add a found cigar",next:"Next",review:"Review",expected:"expected {expected}",correct:"Correct",counted:"Counted",oneFewer:"One fewer",oneMore:"One more",findCigar:"Find a cigar",elsewhereCount:"{count} elsewhere",noneInStock:"none in stock",notInVitola:"Not in Vitola?",addPurchase:"Add purchase",putItOn:"\u2014 put it on {spot}; the count will ask for it again.",started:"started {ago}",rowsTotal:{one:"{count} rows",other:"{count} rows"},differences:{one:"{count} difference",other:"{count} differences"},uncounted:{one:"{count} row isn't counted yet.",other:"{count} rows aren't counted yet."},goThere:"Go there",everythingMatches:"Everything matches",matchesText:"Vitola agrees with your hand count. Saving records the count.",explainedTitle:"Explained by moves in this count",movedHere:"{count} moved here",applyCount:"Apply count",saveCount:"Save count",expectedCounted:"expected {expected}, counted {counted}",missing:"{count} missing",extra:"{count} extra",whatHappened:"What happened to them?",whereFrom:"Where did they come from?",reasonsCover:"Reasons cover {total} of {count}.",split:"Split over another reason",sticksLabel:"Sticks",stickUnit:{one:"stick",other:"sticks"},smokedOn:"Smoked on (optional)",smokedNote:"Counts as smoked; no review is made.",givenTo:"To (optional)",givenOn:"On (optional)",noticedOn:"Noticed on (optional)",writtenOffNote:"Written off: still bought and paid for, never counted as smoked.",purchase:"Purchase",quantityNote:"Its quantity goes up. The total paid stays, so the price per stick falls.",bought:"{count} bought",inThisCount:"{where} (in this count)",movedTo:"Moved to",pickWhere:"Pick where",countThereToo:"Count them there too; that row needs no reason then.",there:"{count} there",noStockElsewhere:'This cigar has no stock anywhere else. Pick "Still here" or "Bought more".',cameFrom:"Came from",shortInCount:"{spot} ({count} short in this count)",noTakeBack:"No stick of this cigar is marked smoked, given away or written off that could be taken back.",markedAs:"It was marked as",takeBackOption:"{label} ({count})",pickOne:"Pick one.",reviewStays:"A smoke that has a review stays smoked.",doneApplied:"Count applied",doneSaved:"Count saved",doneFixed:{one:"{rows}, {count} difference put right.",other:"{rows}, {count} differences put right."},doneMatched:"{rows}, everything matched.",doneMatches:"{name} now matches your hand count."};var un={scale100:"100 points",scale10:"10 points",scale5:"5 stars",importUndoConfirm:"Remove everything this import added?",importTitle:"Import",importFrom:"From My Humidor",importFromCsv:"From a CSV file",importText:"Adds cigars, stock and reviews from a CSV file (a spreadsheet, another app, or Vitola's own export) or a My Humidor backup. Nothing already in Vitola is overwritten.",importSourceCsv:"CSV file",importSourceMyHumidor:"My Humidor",importCounts:"{cigars} cigars, {sticks} sticks, {reviews} reviews",undone:"Undone",undo:"Undo",scoreTitle:"Score",scoreText:"Changing the scale converts every score; nothing is lost.",restTitle:"Rest after shipping",restGoal:"Default rest goal",restText:'New purchases get this rest goal unless their cigar has its own. Each purchase shows fresh, resting or ready, and Home Assistant gets a "ready to smoke" event when the goal is reached.',smokeByTitle:"Smoke by",smokeWithin:"Default time to smoke within, after ready",smokeByText:'New purchases get this window unless their cigar has its own. Near its end a purchase shows "window closing", then "past its window", and Home Assistant gets a "window closing" event. Pace and Stats help you smoke them in time.',weatherHomeTitle:"Weather at home",weatherEntity:"Weather entity",weatherHomeText:"Used for outdoor smokes at home: temperature, humidity, wind, gusts and the weather at the time.",weatherAwayTitle:"Weather away from home",weatherAwayCheck:"Look up the weather for outdoor smokes away from home",weatherAwayText:"Sends the place's coordinates (rounded to about 1 km) and the time of the smoke to Open-Meteo (open-meteo.com), a free weather service, which returns the temperature, humidity, wind and weather for that hour. Only for away places with coordinates; nothing is sent while this is off. Weather data by Open-Meteo.com, CC BY 4.0.",calendarTitle:"Calendar",calendarCheck:"Show smokes on the Vitola calendar",calendarText:"The Vitola calendar always shows when purchases are ready to smoke and when humidification is due. With this on, it also shows each smoke from the journal, with its score. Anyone who can see the calendar sees them.",labelsTitle:"Labels and tags",suppliesTitle:"Supplies",suppliesText:"Humidity packs, beads, butane and the rest, counted, with a warning when one runs low.",open:"Open",labelsText:"Print QR labels for humidors, shelves and boxes, and link Home Assistant's NFC tags to them.",placesTitle:"Places",addPlace:"Add place",placeSensors:{one:"{count} sensor",other:"{count} sensors"},placeHome:"home",placeAway:"away",exportTitle:"Export",exportText:"Everything as one zip (to keep or move to another Home Assistant), or as spreadsheets.",exportZip:"Everything with photos",exportNoPhotos:"Without photos",exportStock:"Stock (CSV)",exportJournal:"Journal (CSV)",printList:"Print list",flavorsTitle:"Your flavors",flavorsText:'Added to the flavor wheel under "Yours".',removeFlavor:"Remove {tag}",flavorPlaceholder:"e.g. barnyard"};var hn={noneLeft:"None left",alreadyStock:"{cigar} already has sticks in Vitola",alreadyReview:"A review of this cigar on the same day is already in Vitola",fillShape:"shape {value}",fillVitolaName:"vitola name {value}",fillLength:"length {value}",fillRing:"ring {value}",fillStrength:"strength {value}",fillPhoto:"a photo",fillCapacity:"capacity {value}",fillsIn:"Fills in: {list}",nothingChanges:"Nothing on it changes.",sending:"Sending the backup\u2026 {pct}%",pickTitle:"Pick the backup",pickBefore:"In My Humidor, make a backup with photos and save it to Files. Then pick",pickAll:"all",pickMiddle:"its files here: the metadata file and every chunk file",pickAfter:", or a zip of them.",pickNote:"Nothing is saved until you check the preview and press Import. Cigars, reviews and humidors already in Vitola are never overwritten: only fields that are empty get filled in.",chooseFiles:"Choose files",humidorsTitle:"Humidors",humidorsText:"Each My Humidor box is its own humidor. Send it to a new one or to one you already have.",boxSize:{one:"{count} sticks",other:"{count} sticks"},goesTo:"Goes to",newHumidor:"New humidor \u201C{name}\u201D",shelf:"Shelf",noShelf:"No shelf",cigarsTitle:"Cigars",cigarsText:"My Humidor keeps the name as one text. Check the brand and line, or pick the cigar if it is already in Vitola.",cigar:"Cigar",newCigar:"New cigar",brand:"Brand",line:"Line",vitolaName:"Vitola name",shape:"Shape",ring:"ring {value}",tickSome:"Tick some stock or smokes below.",stockTitle:"Stock",rows:{one:"{count} rows",other:"{count} rows"},stockText:"The count is what is left now; My Humidor doesn't keep how many were bought. Prices are per stick.",currency:"Currency",restGoal:"rest goal {goal}",smokeWithin:"smoke within {span}",photo:"photo",smokesTitle:"Smokes",reviewsCount:{one:"{count} reviews",other:"{count} reviews"},smokesText:"Scores move from 5 stars to 100 points. The other ratings are kept as text in the summary.",adds:"Adds {cigars}, {purchases} ({sticks}) and {reviews}.",newCigars:{one:"{count} new cigar",other:"{count} new cigars"},purchases:{one:"{count} purchase",other:"{count} purchases"},reviews:{one:"{count} review",other:"{count} reviews"},undoHint:"You can undo it from Settings until any of it is used.",importing:"Importing\u2026",import:"Import",needBrand:"Every new cigar needs a brand.",imported:"Imported",humidors:{one:"{count} humidor",other:"{count} humidors"},cigars:{one:"{count} cigar",other:"{count} cigars"},sticksAll:{one:"{count} sticks",other:"{count} sticks"},photos:{one:"{count} photo",other:"{count} photos"},done:"{cigars}, {purchases} ({sticks}), {reviews} and {photos}",fieldsFilled:{one:"; {count} empty field filled",other:"; {count} empty fields filled"},photosSkipped:{one:"{count} photo could not be read and was left out.",other:"{count} photos could not be read and were left out."},undoImport:"Undo import",goToHumidors:"Go to humidors"};var pn={pickTitle:"Pick the CSV file",pickText:"A stock list or a smoking journal from a spreadsheet, another app, or Vitola's own export. One file at a time: stock or journal. Next you check which column is which.",pickExcel:"From Excel or Numbers, save the sheet as CSV first (comma or semicolon both work).",chooseFile:"Choose file",tooBig:"The file is too large ({mb} MB at most). Split it into smaller files.",reading:"Reading the file\u2026",rereading:"Reading the file again\u2026",fileTitle:"The file",fileFacts:{one:"{count} row \xB7 {delimiter} \xB7 {encoding}",other:"{count} rows \xB7 {delimiter} \xB7 {encoding}"},comma:"comma-separated",semicolon:"semicolon-separated",tab:"tab-separated",kind:"What it holds",kindStock:"Stock (sticks you have)",kindJournal:"Journal (smokes)",decimal:"Decimals",decimalDot:"12.50",decimalComma:"12,50",dateOrder:"Dates",ymd:"Year-month-day",dmy:"Day.month.year",mdy:"Month/day/year",lengthUnit:"Length in",lengthAuto:"Guess per value",inches:"Inches",mm:"Millimetres",scoreScale:"Scores out of",scaleAuto:"Guess from the file",goalUnit:"Rest goal in",days:"Days",weeks:"Weeks",months:"Months",columnsTitle:"Columns",columnsTextStock:"Which column holds what, guessed from the headings. Only brand is needed; with no count column each row is one stick.",columnsTextJournal:"Which column holds what, guessed from the headings. Only brand is needed.",example:"e.g. {value}",humidorsTextOne:"The file doesn't say where the sticks are. Pick a humidor, or make a new one.",humidorsText:"Each humidor named in the file goes to one you have or a new one. A row's shelf is used when the humidor has a shelf by that name.",newHumidor:"New humidor",humidorName:"Name",defaultHumidor:"Imported",otherShelf:"Shelf for the other rows",newShelves:"Gets the shelves {list}.",shelvesNotThere:"Not shelves of this humidor: {list}. Those rows go to the shelf above.",needHumidorName:"A new humidor needs a name.",cigarsText:"Rows with the same brand, line and vitola name are one cigar. One you already have is picked; check the rest.",fillWrapper:"wrapper {value}",fillCountry:"country {value}",fillPublished:"published rating {value}",tickSome:"Tick some rows below.",tickAll:"Tick all",untickAll:"Untick all",stockText:"Each row becomes a purchase of its sticks. Rows for a cigar you already have sticks of start unticked.",journalText:"Each row becomes a review, not taken from stock. A smoke with no time is set at noon.",rowName:"Row {line}: {name}",score:"{score} points",dropped:"{field} \u201C{value}\u201D",leftOut:"Left out, couldn't read: {list}",moreRows:{one:"\u2026and {count} more row, imported as ticked.",other:"\u2026and {count} more rows, imported as ticked."},error_no_brand:"No brand",error_none_left:"None left",error_bad_quantity:"The count isn't a whole number",addsStock:"Adds {cigars}, {purchases} ({sticks}).",addsJournal:"Adds {cigars} and {reviews}.",newStores:"New stores: {list}.",newPlaces:"New places: {list}.",doneStock:"{cigars} and {purchases} ({sticks})",doneJournal:"{cigars} and {reviews}",goToJournal:"Go to the journal",field_name:"Cigar name (brand and line together)",field_brand:"Brand",field_line:"Line",field_vitola_name:"Vitola name",field_shape:"Shape",field_size:"Size (length \xD7 ring)",field_length:"Length",field_ring:"Ring gauge",field_wrapper:"Wrapper",field_country:"Country",field_strength:"Strength",field_published_rating:"Published rating",field_quantity:"Sticks",field_price_each:"Price per stick",field_price_total:"Price, total",field_currency:"Currency",field_bought_on:"Bought on",field_into_humidor_on:"Into humidor on",field_store:"Store",field_humidor:"Humidor",field_shelf:"Shelf",field_box_code:"Box code",field_box_date:"Box date",field_aging_goal:"Rest goal",field_aging_goal_unit:"Rest goal unit",field_smoke_by:"Smoke by (date)",field_smoke_window:"Smoke within",field_smoke_window_unit:"Smoke within unit",field_notes:"Notes",field_smoked_at:"Smoked on",field_score:"Score",field_score_scale:"Score scale",field_duration:"Minutes",field_drink:"Drink",field_place:"Place",field_would_buy_again:"Would buy again",field_favorite:"Favorite",field_first_third:"First third",field_second_third:"Second third",field_final_third:"Final third"};var mn={sizeSmall:"Small 40\xD725 mm",sizeMedium:"Medium 60\xD735 mm",sizeLarge:"Large 90\xD750 mm",styleApp:"Home Assistant app",styleWeb:"Web address",tagsError:"Couldn't read Home Assistant's tags: {error}",printTitle:"Vitola labels",copyFailed:"Couldn't copy; select the link and copy it by hand.",qrTitle:"QR labels",qrText:"Stick a label on a humidor, a shelf or a box. Scanning it with a phone opens that place in Vitola; it never changes your stock. A label holds only a link (no password, no token), and opening it still needs your Home Assistant login.",codeOpens:"The code opens",appText:"The Home Assistant app on the phone, at home or away. Works on iPhone and Android wherever the app is set up (with several servers, the app asks which). A phone without the app can't open it.",address:"Address",webText:"Opens in any browser or camera app, but only where that address works: an address inside your home only at home. Use the external URL (or the app) for labels you scan away from home.",size:"Size",whatToLabel:"What to label",none:"None",all:"All",addHumidorFirst:"Add a humidor first.",count:{one:"{count} label",other:"{count} labels"},print:"Print",previewText:"Tap a label to see it large, save it as an image or copy its link. Print uses the browser's print dialog; cut along the dashed lines.",theHumidor:"The humidor",shelf:"Shelf: {shelf}",box:"Box: {name}",cigar:"Cigar: {name}",deletedWord:"deleted",deleted:"(deleted)",thisCodeOpens:"This code opens:",saveImage:"Save image",copied:"Copied",copyLink:"Copy link",nfcWrite:"The link can also be written onto an NFC tag with any NFC writer app.",nfcTitle:"NFC tags",noTagIntegration:"Home Assistant's Tags integration isn't loaded here, so NFC tags can't be linked. It comes with Home Assistant's default setup.",nfcText:"Write a tag with the Home Assistant app (Settings \u2192 Tags \u2192 Add tag \u2192 Write), then link it here. When it is scanned, Vitola fires \u201CTag scanned\u201D on its Activity event (for automations) and, if you leave it on, sends the phone that scanned it a notification that opens the page. A scan alone never opens a page: that's up to the phone, see the README.",loadingTags:"Loading tags\u2026",noTags:"No tags yet.",notLinked:"Not linked",notify:"Send the phone that scans it a notification that opens the page"};var gn={name:"Name *",namePlaceholder:"Veranda",atHome:"At home",sensors:"Sensors",sensorsText:"Read for the time of each smoke here.",sensorsIndoor:"Indoors only these are used.",sensorsOutdoor:"Outdoors these take precedence over the weather entity set in Vitola's settings.",location:"Location",locationText:`Optional. With "Weather away from home" turned on in Vitola's settings, outdoor smokes here get the weather from Open-Meteo for these coordinates. In a map app, press and hold the spot to copy them.`,latitude:"Latitude",longitude:"Longitude",notes:"Notes",usedBy:{one:"{count} reviews were smoked here",other:"{count} reviews were smoked here"},add:"Add place",needName:"Give it a name.",deleteConfirm:"Delete {name}?"};var fn={tapColumn:"Tap a column to see it",tapPoint:"Tap a point to see it",tapDot:"Tap a dot to see it",tapDotValue:"Tap a dot to see it; further up and left is better value",period12m:"Last 12 months",publishedTitle:"You and the published ratings",publishedSub:"A magazine's score against your average for the cigar in this period, the biggest difference first.",publishedUnder:"On average you score them {points} points under the ratings.",publishedOver:"On average you score them {points} points over the ratings.",publishedSame:"On average you score them the same as the ratings.",publishedRating:"Published",publishedYours:"Yours",periodYear:"This year",periodAll:"All time",groupBrand:"Brand",groupCountry:"Country",groupWrapper:"Wrapper",groupStrength:"Strength",groupShape:"Shape",rest0Short:"<1m",rest1Short:"1\u20133m",rest2Short:"3\u20136m",rest3Short:"6\u201312m",rest4Short:"1\u20132y",rest5Short:"2y+",rest0:"< 1 month",rest1:"1\u20133 months",rest2:"3\u20136 months",rest3:"6\u201312 months",rest4:"1\u20132 years",rest5:"2+ years",years:"{count} years",months:"{count} months",weeks:"{count} weeks",days:{one:"{count} day",other:"{count} days"},daysShort:"{count} d",smokes:{one:"{count} smoke",other:"{count} smokes"},readout:"{when}: {value}",nothingYet:"Nothing yet.",showFewer:"Show fewer",showAll:"Show all {count}",emptyTitle:"Nothing to count yet",emptyText:"Stats fill in as you add purchases and log smokes.",goToHumidors:"Go to humidors",currency:"Currency",collection:"Collection",collectionSub:"In your humidors now, at purchase price",tileSticks:"Sticks",tileCigars:"Cigars",tileValue:"Value",tileValueSticks:"Value, {sticks}",unpricedSticks:{one:"{count} stick without a price.",other:"{count} sticks without a price."},valueIn:"Value ({currency})",noSticks:"No sticks in your humidors.",noScores:"no scores",average:"average {score}",smoking:"Smoking",tileSmokes:"Smokes",tileAverageScore:"Average score",tileFromHumidors:"From your humidors",tileElsewhere:"Elsewhere",smokesPerMonth:"Smokes per month",smokesPerYear:"Smokes per year",scorePerMonth:"Average score per month",scorePerYear:"Average score per year",places:"Places",removedPlace:"Removed place",noPlace:"No place",indoorOutdoor:"Indoor or outdoor",pairings:"Pairings",noSmokes:"No smokes in this period.",taste:"Taste",flavorsTitle:"Flavors you noted most",flavorsSub:"In {smokes} with flavors",noFlavors:"No flavors noted in this period.",scoreBy:"Average score by",noScored:"No scored smokes in this period.",money:"Money",atPurchasePrice:"At purchase price",atPurchasePriceIn:"At purchase price, in {currency}",tileSpent:"Spent",tileSticksBought:"Sticks bought",tilePerStick:"Per stick",spendPerMonth:"Spend per month",spendPerYear:"Spend per year",noPriced:"No priced purchases in this period.",unpricedPurchases:{one:"{count} purchase without a price left out.",other:"{count} purchases without a price left out."},bestValue:"Best value",bestValueSub:"Average score against price per stick; the list is ranked by score for the money.",bestDot:"{cigar}: {score} at {price}",bestValueEmpty:"Score a smoke of a cigar you paid for to see it here.",noScoredSmokes:"no scored smokes",averageFrom:"average {score} from {smokes}",aging:"Aging",restedTitle:"How long your sticks have rested",median:"Half have rested {median} or more; the oldest {oldest}.",scoreByRest:"Score by rest when smoked",scoreByRestSub:"Smokes from your humidors, by how long the stick had rested",eachSmoke:"Each smoke: score against days rested",afterDays:"{cigar}: {score} after {days}",noScoredFromHumidors:"No scored smokes from your humidors in this period."};var vn={left:"About {span} left at your pace",none:"Not smoked from your humidors in the last 12 months, so no pace yet",smokeFirstTitle:"Smoke these first",smokeFirstEmpty:"Nothing is near the end of its window or rested far beyond your usual.",runningOutTitle:"Running out",runningOutEmpty:"Nothing you score high is running low.",sticksLeft:{one:"{count} left",other:"{count} left"},windowEnded:"Window ended {date}",smokeBy:"Smoke by {date}",restedBeyond:"Rested {rested}, you usually smoke it at {usual}",atPace:"about {span} at your pace",lowMark:"at its low-stock mark",youScore:"you score it {score}",more:{one:"{count} more",other:"{count} more"}};var _n={title:"Restore from a Vitola zip",restored:"Restored {when}.",restoredFrom:"Restored {when} from an export made {exported}.",restoredBy:"Restored {when} by Vitola {version}.",restoredFromBy:"Restored {when} from an export made {exported} by Vitola {version}.",notEmpty:"Restore only goes into an empty Vitola, so nothing here is overwritten. This one has {reasons}. On a new Home Assistant it is empty until you add something; to start over, delete those first.",pickText:"Bring back a zip made by Export: moving to a new Home Assistant, or starting over. You see what's in it before anything is saved, and then everything goes in at once, or nothing.",pickZip:"Pick the zip",migrated:"Made by an older Vitola (schema {schema}); it is brought up to date on the way in.",smokesClosed:{one:"{count} smoke still going when the zip was made will be saved as a review, closed the way Vitola closes one left running.",other:"{count} smokes still going when the zip was made will be saved as reviews, closed the way Vitola closes one left running."},photosDropped:{one:"{count} photo isn't in the zip (an export without photos?), so it is left out.",other:"{count} photos aren't in the zip (an export without photos?), so they are left out."},thumbnailsMade:{one:"{count} missing thumbnail will be made again.",other:"{count} missing thumbnails will be made again."},filesIgnored:{one:"{count} file in the zip belong to nothing and are skipped.",other:"{count} files in the zip belong to nothing and are skipped."},photosAttached:{one:"{count} receipt or box photo that an older Vitola left loose will be kept with its purchase.",other:"{count} receipt or box photos that an older Vitola left loose will be kept with their purchases."},linkCleared:"{link} is cleared.",settingsLinkGone:"{link}: the link is kept and shows as gone until you link the tag again.",exported:"Exported {when}.",exportedBy:"Exported {when} by Vitola {version}.",anExport:"An export.",anExportBy:"An export by Vitola {version}.",sticksInStock:{one:"{count} sticks in stock",other:"{count} sticks in stock"},yourSettings:"your settings",notFoundTitle:"Not found here, check them",notFoundText:"These sensors and entities are kept as they were, but this Home Assistant has none by that name. Pick the right ones afterwards.",peopleTitle:"People from the other Home Assistant",peopleText:"Reviews and records made by users who aren't on this Home Assistant show as by an unknown person. Tick the ones that were you to make them yours.",personWasMe:{one:"Person {n} with {count} record was me",other:"Person {n} with {count} records was me"},thePersonWasMe:{one:"The person with {count} record was me",other:"The person with {count} records was me"},noUndo:"Nothing is saved until you press Restore. There's no undo: to go back, start over with an empty Vitola.",restoring:"Restoring\u2026",restore:"Restore",sending:"Sending the zip\u2026 {pct}%",checking:"Checking every record and photo\u2026",refused:"This zip can't be restored. Nothing was saved.",pickAnother:"Pick another zip",done:"Restored. Everything from the zip is in Vitola now."};var bn={groupingLocation:"Where it is",groupingBrand:"By brand",groupingMenu:"Menu",helpLocation:"By humidor, shelf and compartment: a list for the humidor door.",helpBrand:"Every cigar by brand, wherever it sits: a collector's master list.",helpMenu:"Brand, cigar, size, strength and your score, to hand to a guest. No prices, counts or places.",titleLocation:"What's in the humidor",titleBrand:"Collection",titleMenu:"Cigar menu",colCigar:"Cigar",colSize:"Size",colWrapper:"Wrapper",colStrength:"Strength",colCount:"Count",colLocation:"Location",colDateIn:"In since",colRested:"Rested",colPrice:"Per stick",colScore:"My score",style:"Style",humidors:"Humidors",columns:"Columns",thumbnails:"Thumbnails",prices:"Prices (per stick, and the value in the totals)",heading:"Heading",title:"Title",dateLine:"Today's date under the title",print:"Print",shareFile:"Share file\u2026",saveFile:"Save as file",appIos:"The Home Assistant app can't print. Share or save the file and open it in Safari (or Files) to print it or save it as a PDF; or open Vitola in your phone's browser and print from there.",appAndroid:"The Home Assistant app can't print. Save the file and open it in Chrome to print it or save it as a PDF; or open Vitola in your phone's browser and print from there.",browserHint:"Your browser's print dialog can also save it as a PDF; pick A4 or Letter there.",madeHere:"Made on this device; Vitola sends it nowhere.",preview:"Print preview",noShelf:"No shelf",otherBrand:"Other",cigarKinds:{one:"{count} cigar",other:"{count} cigars"},noPrices:"No prices",unpriced:{one:"{count} stick without a price",other:"{count} sticks without a price"},empty:"Nothing in stock.",restedYears:{one:"{count} year",other:"{count} years"},restedMonths:{one:"{count} month",other:"{count} months"},restedWeeks:{one:"{count} week",other:"{count} weeks"},restedDays:{one:"{count} day",other:"{count} days"}};var yn={shapeSquare:"Square",shapeStory:"Tall (story)",styleLight:"Light",styleDark:"Dark",weatherPartlycloudy:"Partly cloudy",weatherClearNight:"Clear night",weatherLightningRainy:"Thunderstorm",weatherSnowyRainy:"Sleet",weatherWindy:"Windy",weatherWindyVariant:"Windy, cloudy",smokedBy:"Smoked by {name}",averageOf:"average of {count}",strength:"{strength} strength",pairing:"With {drink}",imageFailed:"Could not make the image",photoFailed:"The photo couldn't be loaded, so the card is laid out without it.",shareFailed:"Sharing didn't work here ({error}). Save the image instead.",reviewDeleted:"This review was deleted.",cigarDeleted:"This cigar was deleted.",previewAlt:"The image that will be shared",making:"Making the image\u2026",share:"Share\u2026",saveImage:"Save image",madeHere:"Made on this device; Vitola sends it nowhere.",holdToSave:"You can also press and hold the picture above to save it to Photos.",shape:"Shape",style:"Style",photo:"Photo",usePhoto:"Use this photo",noPhoto:"No photo",alsoShow:"Also show",alsoShowHelp:"Off unless you tick them: this picture leaves your home.",where:"Where",weather:"Weather",smoker:"Who smoked it",nothingToAdd:"Nothing else to add for this smoke.",never:"Never on the card: coordinates, humidor names, prices, stores, and notes other than the summary."};var kn={heading:"Your year",shareHeading:"Share your year",statsLink:"Your year in cigars",statsLinkText:"Your {year}: smokes, favorites and new finds.",noneTitle:"Nothing to look back on yet",noneText:"Your year shows the smokes you logged in a calendar year. This year opens on 1 December; earlier years once they have a smoke of yours.",noSmokes:"You logged no smokes in {year}.",title:"Your {year}",shareButton:"Share as image",tileSmokes:{one:"smoke",other:"smokes"},tileHours:{one:"hour smoked",other:"hours smoked"},tileNewBrands:{one:"new brand",other:"new brands"},tileNewCountries:{one:"new country",other:"new countries"},untimed:{one:"{count} smoke had no time, so it isn't in the hours.",other:"{count} smokes had no time, so they aren't in the hours."},noTimes:"None of this year's smokes have a time, so there are no hours to add up.",highlights:"Highlights",topScored:"Top-scored cigar",mostSmoked:"Most smoked",longestRested:"Longest rested",favoritePlace:"Favorite place",busiestMonth:"Busiest month",newBrands:"New brands",newCountries:"New countries",cigarScore:"{cigar} \xB7 {score}",cigarTimes:{one:"{cigar} \xB7 once",other:"{cigar} \xB7 {count} times"},cigarRested:"{cigar} \xB7 {rest}",placeSmokes:{one:"{place} \xB7 {count} smoke",other:"{place} \xB7 {count} smokes"},monthSmokes:{one:"{month} \xB7 {count} smoke",other:"{month} \xB7 {count} smokes"},perMonth:"Smokes per month",monthReadout:"{month}: {smokes}",smokes:{one:"{count} smoke",other:"{count} smokes"},topFlavors:"Top flavors",flavorsSub:"How many smokes had each flavor, in any third.",withOthers:"With others",togetherText:"{smokes} with others, at {gatherings}.",gatherings:{one:"{count} gathering",other:"{count} gatherings"},togetherSmokes:{one:"{count} smoke with others",other:"{count} smokes with others"},smokedWith:"Smoked with",someone:"Someone",guest:"Guest",cardKicker:"My year in cigars",cardKickerName:"{name}'s year in cigars",previewAlt:"Your {year} as a picture",alsoShowHelp:"Off each time you open this. Only what you tick goes on the picture.",tickPlace:"Favorite place",tickPeople:"Who you smoked with",tickName:"Your name",never:"Never on the picture: prices, stores, humidors, where places are, or notes."};var wn={addPurchase:"Add purchase",editPurchase:"Edit purchase",editHumidor:"Edit humidor",addHumidor:"Add humidor",editCigar:"Edit cigar",climate:"Climate",addToWishlist:"Add to wishlist",settings:"Settings",import:"Import from My Humidor",importCsv:"Import from a CSV file",editPlace:"Edit place",addPlace:"Add place",review:"Review",editReview:"Edit review",logSmoke:"Log a smoke",pick:"What should I smoke?",smoke:"Smoke",print:"Print list",share:"Share as image",humidor:"Humidor",box:"Box",labels:"Labels and tags",count:"Stock count",countHistory:"Past counts",gathering:"Smoking with others",editGathering:"Edit gathering",addCigar:"Add a cigar",supplies:"Supplies",addSupply:"Add supply",editSupply:"Edit supply",reviewDeleted:"This review was deleted.",photoTooLarge:"The photo is too large"};var xn={emptyTitle:"No supplies yet",emptyText:"Keep count of humidity packs, beads, butane and the rest. Give one a low-stock level and Vitola tells you when it runs low; changing a humidor's packs can take them from here.",add:"Add supply",lowCount:{one:"{count} running low",other:"{count} running low"},noneLow:"Nothing is running low",low:"low",less:"One less {name}",more:"One more {name}",help:"Tap a supply to change it. When a humidor's packs are changed, its form offers to take them from here.",rh:"{rh} % RH",unitPack:{one:"{count} pack",other:"{count} packs"},unitJar:{one:"{count} jar",other:"{count} jars"},unitCan:{one:"{count} can",other:"{count} cans"},unitBox:{one:"{count} box",other:"{count} boxes"},unitSheet:{one:"{count} sheet",other:"{count} sheets"},unitPiece:{one:"{count} piece",other:"{count} pieces"},kind:"Kind",rhLabel:"RH %",size:"Size",sizePlaceholder:"60 g",name:"Name *",namePlaceholder:"Distilled water",packName:"Boveda {rh} %",nameMissing:"Give it a name.",notANumber:"Counts are whole numbers.",count:"How many",unit:"Unit",threshold:"Low-stock warning at",optional:"Optional",thresholdHelp:"Vitola tells you when this many or fewer are left. Leave it empty to never be told.",note:"Note",confirmDelete:"Delete {name}?",gone:"This supply was deleted."};var $n={humidors:"Humidors",journal:"Journal",wishlist:"Wishlist",stats:"Stats",settings:"Settings"};var Sn={settingsTitle:"Place from my location",settingsCheck:"Suggest where I smoke from my location",settingsText:"When you start or log a smoke, Vitola reads where your person was at that time from Home Assistant's history and suggests the saved place you were at (within 300 m), or a home place when you were home. It needs a person linked to your user with a phone that reports its location. Nothing leaves your Home Assistant, and only the place you keep is saved.",fromLocation:"From your location",useMyLocation:"Use my location",noLocation:"Home Assistant has no location for you right now."};var Tn={tapSpoke:"Tap a flavor group to see it",yourPalate:"Your palate",noneYours:"None of your reviews in this period has flavors yet.",fromSmokes:{one:"From {count} smoke of yours with flavors.",other:"From {count} smokes of yours with flavors."},weighting:"Flavors count by their intensity in each third; 1.5\xD7 in smokes you scored above your average, half in those below.",topFlavors:"Your top flavors",smokes:{one:"{count} smoke",other:"{count} smokes"},showAll:"Show all {count}",showFewer:"Show fewer",ownTagsNote:"Tags you added yourself count in the top flavors, not on the radar.",cigarProfile:"Flavor profile",everyone:"Everyone",mine:"Mine",noneMine:"None of your reviews of this cigar has flavors yet.",cigarFromSmokes:{one:"From {count} smoke with flavors.",other:"From {count} smokes with flavors."},cigarWeighting:"Flavors count by their intensity in each third.",compareWith:"Compare with\u2026",stopComparing:"Stop comparing"};var Cn={title:"More like this",howAlike:"Alike by flavor profile (60 %) and by wrapper, strength, country, shape and size (40 %); by those alone for cigars without reviewed flavors.",nothingAlike:"Nothing in stock is much like this one.",askPicker:"More in What should I smoke?",question:"Something like\u2026",anyCigar:"Any cigar",questionHint:"Most alike first. Never the cigar itself."};var In={open:"Compare by rest",sub:{one:"{count} smoke, shortest rest first",other:"{count} smokes, shortest rest first"},whose:"Whose smokes",mine:"Yours",everyone:"Everyone",tooFew:"Nothing to compare yet: this needs two smokes of this cigar.",tooFewMine:"Comparing needs two of your smokes of this cigar. Pick Everyone to see the household's.",restUnknown:"Rest unknown",restUnknownWhy:"not from a purchase",sameDay:"smoked the day it came in",chartTitle:"Score against rest",chartHint:"Tap a dot to see it",chartNeeds:"The chart shows once three smokes have a score and a known rest.",dot:"{rest} \xB7 {score} \xB7 {date}",score:"Score",noScore:"No score",smokedBy:"Smoked by",openReview:"Open this review"};var Pn={hint:"Add a length and ring gauge to see it drawn to scale.",compare:"Compare sizes",compareWith:"Compare with",pickCigar:"Pick a cigar",aria:"Cigar drawn to scale, {length} long, ring gauge {ring}",ariaShape:"{shape} drawn to scale, {length} long, ring gauge {ring}",inches:{one:"{count} inch",other:"{count} inches"},millimetres:{one:"{count} millimetre",other:"{count} millimetres"},silhouette:"Silhouette"};var En={title:"Smoking calendar",legend:"smokes a day; tap a day to see them",dayTitle:"{date}: {smokes}"};var Hn={note:"You can look around and log your own smokes. An admin has made you read-only for the rest.",form:"An admin has made you read-only, so this can't be changed here. You can still log your own smokes.",settingsTitle:"Who can edit",settingsText:"Everyone can edit by default. A read-only user sees everything and logs their own smokes (the stick they smoke still leaves stock), but can't change humidors, cigars, purchases, the wishlist or settings.",readOnly:"Read-only",admin:"Admin \xB7 can always edit",readOnlyAria:"{name} is read-only"};var Ln={common:Oa,enum:Da,flavor:Ba,humidors:ja,humidorForm:qa,climate:Va,calibration:za,door:Wa,box:Ua,card:Ga,cigar:Ka,cigarForm:Ya,purchase:Qa,bandScan:Ja,photos:Za,aging:Xa,wishlist:en,links:tn,review:rn,reviewForm:sn,journal:an,smoke:nn,gathering:on,blind:ln,pick:dn,count:cn,settings:un,importer:hn,csvImport:pn,labels:mn,place:gn,stats:fn,pace:vn,restore:_n,print:bn,share:yn,year:kn,panel:wn,nav:$n,where:Sn,palate:Tn,like:Cn,compare:In,scale:Pn,smokeCalendar:En,supplies:xn,access:Hn};var It={};function wi(n,a){It[n]={...It[n],...a}}var Nn="__vitolaLanguage",Rn=globalThis,An=new Map,gm=n=>{let a=An.get(n);return a||An.set(n,a=new Intl.PluralRules(n)),a},Fn=()=>{let n=Rn[Nn]??"en";return It[n]?n:"en"};function fm(n){let a=(n||"en").toLowerCase().replace("_","-");if(It[a])return a;let e=a.split("-")[0];return It[e]?e:"en"}function xi(n){vm(n?.locale?.language||n?.language)}function vm(n){Rn[Nn]=fm(n)}var qe=()=>Fn();function Mn(n,a){let e=a.indexOf(".");if(!(e<0))return It[n]?.[a.slice(0,e)]?.[a.slice(e+1)]}function _m(n,a){return a?n.replace(/\{(\w+)\}/g,(e,t)=>{let i=a[t];return i==null?e:String(i)}):n}function Xt(n,a){let e=Fn(),t=Mn(e,n),i=e;if(t===void 0&&e!=="en"&&(t=Mn("en",n),i="en"),t!==void 0){if(typeof t!="string"){let s=Number(a?.count??0),o=gm(i).select(s);t=t[o]??t.other}return _m(t,a)}}function r(n,a){return Xt(n,a)??n}function $i(n,a){return Xt(n,a)}var Pt=n=>n?n.replace(/_/g," ").replace(/^\w/,a=>a.toUpperCase()):"";function I(n,a){return a==null||a===""?"":Xt(`enum.${n}.${a}`)??Pt(String(a))}var re=n=>Xt(`flavor.${n}`)??n,er=n=>Xt(`flavor.group_${n}`)??Pt(n.split("_").join(" / "));var Si={},Ti={};function On(n,a,e){Si[n]={...Si[n],...a},Ti[n]={...Ti[n],...e}}function Ci(n,a){let e=a.indexOf(".");return e<0?Si[n]?.[a]:Ti[n]?.[a.slice(0,e)]?.[a.slice(e+1)]}var bm=n=>!!n&&typeof n=="object"&&typeof n.key=="string";function Ii(n){if(n==null)return"";if(bm(n))return Pi(n);if(typeof n=="object"&&Array.isArray(n.items)){let a=n;return a.items.map(Ii).join(a.sep??"; ")}return String(n)}function Pi(n){let a=Ci(qe(),n.key)??Ci("en",n.key);if(a===void 0)return n.key;n.key.includes(".")||(a=a.replace(/\.$/,""));let e=n.params??{};return a.replace(/\{(\w+)\}/g,(t,i)=>i in e?Ii(e[i]):t)}function y(n){if(n&&typeof n=="object"){let a=n;if(a.translation_domain==="vitola"&&a.translation_key&&Ci("en",a.translation_key)!==void 0)return Pi({key:a.translation_key,params:a.translation_placeholders});if("message"in a)return String(a.message)}return String(n)}var oe=n=>Ii(n);var Dn={save:"Guardar",cancel:"Cancelar",delete:"Eliminar",edit:"Editar",add:"Agregar",back:"Atr\xE1s",close:"Cerrar",remove:"Quitar",done:"Listo",retry:"Reintentar",loading:"Cargando\u2026",saving:"Guardando\u2026",yes:"S\xED",no:"No",none:"Ninguno",notSet:"Sin definir",unknownCigar:"Puro desconocido",sticks:{one:"{count} puro",other:"{count} puros"},cigars:{one:"{count} puro",other:"{count} puros"},ring:"cepo {gauge}",restingYears:"{count} a\xF1os en reposo",restingMonths:"{count} meses en reposo",restingWeeks:"{count} semanas en reposo",restingDays:{one:"1 d\xEDa en reposo",other:"{count} d\xEDas en reposo"},restingToday:"en reposo desde hoy",boxPressed:"prensado",badgePublished:"Publicada",badgeYours:"Tuya",badgeMarkPublished:"P",badgeMarkYours:"T",badgePoints:"puntos",badgeOf:"de {scale}",badgeAverage:{one:"Promedio de 1 fumada",other:"Promedio de {count} fumadas"},publishedEarlier:"Anteriores: {list}",publishedHistory:"Calificaciones publicadas",thirdFirst:"Primer tercio",thirdSecond:"Segundo tercio",thirdFinal:"\xDAltimo tercio",goneAllHumidors:"Todos los humidores",goneJournal:"Diario",conditionTemperature:"Temperatura",conditionHumidity:"Humedad",conditionDewPoint:"Punto de roc\xEDo",conditionWindSpeed:"Viento",conditionWindGust:"R\xE1fagas",conditionCondition:"Tiempo",conditionPm25:"PM2.5",conditionVoc:"VOC",conditionCo2:"CO\u2082",conditionHumidorHumidity7d:"Humidor, 7 d\xEDas antes"},Bn=["no","badgeMarkPublished","conditionPm25","conditionVoc","conditionCo2"];var jn={"shape.cigarillo":"Purito","shape.robusto":"Robusto","shape.toro":"Toro","shape.corona":"Corona","shape.petit_corona":"Petit corona","shape.corona_gorda":"Corona gorda","shape.churchill":"Churchill","shape.double_corona":"Double corona","shape.lancero":"Lancero","shape.lonsdale":"Lonsdale","shape.panatela":"Panatela","shape.gordo":"Gordo","shape.rothschild":"Rothschild","shape.belicoso":"Belicoso","shape.torpedo":"Torpedo","shape.pyramid":"Pir\xE1mide","shape.perfecto":"Perfecto","shape.salomon":"Salomon","shape.figurado":"Figurado","shape.culebra":"Culebra","shape.cheroot":"Cheroot","shape.other":"Otro","cap.triple_cap":"Triple perilla","cap.pigtail":"Rabito","cap.flag":"Bandera","cap.sweet_tip":"Punta dulce","strength.mild":"Suave","strength.mild_medium":"Suave\u2013media","strength.medium":"Media","strength.medium_full":"Media\u2013fuerte","strength.full":"Fuerte","setting.indoor":"Interior","setting.outdoor":"Exterior","setting.covered_outdoor":"Exterior techado","humidorType.cabinet":"Gabinete","humidorType.desktop":"De mesa","humidorType.tupperdor":"Tupperdor","humidorType.coolerdor":"Coolerdor","humidorType.walk_in":"Walk-in","humidorType.other":"Otro","humidification.none":"Ninguna","humidification.boveda_62":"Boveda 62","humidification.boveda_65":"Boveda 65","humidification.boveda_69":"Boveda 69","humidification.boveda_72":"Boveda 72","humidification.beads":"Perlas","humidification.active":"Humidificador activo","supplyKind.humidity_pack":"Sobre de humedad","supplyKind.beads":"Perlas","supplyKind.butane":"Butano","supplyKind.matches":"F\xF3sforos","supplyKind.cedar":"Cedro","supplyKind.other":"Otro","packaging.single":"Suelto","packaging.pack":"Paquete","packaging.box":"Caja","packaging.sampler":"Muestrario","packaging.gift":"Regalo","storeKind.online":"En l\xEDnea","storeKind.brick_and_mortar":"Tienda f\xEDsica","storeKind.duty_free":"Duty free","storeKind.private":"Particular","cut.straight":"Recto","cut.v_cut":"En V","cut.punch":"Punch","cut.none":"Ninguno","light.torch":"Soplete","light.soft_flame":"Llama suave","light.cedar":"Cedro","light.matches":"F\xF3sforos","burn.even":"Pareja","burn.some_correction":"Algo de correcci\xF3n","burn.canoe":"Canoa","burn.tunnel":"T\xFAnel","ashFirmness.flaky":"Escamosa","ashFirmness.medium":"Media","ashFirmness.firm":"Firme","buyAgain.yes":"S\xED","buyAgain.maybe":"Tal vez","buyAgain.no":"No","priority.low":"Baja","priority.normal":"Normal","priority.high":"Alta","third.first":"Primero","third.second":"Segundo","third.final":"\xDAltimo","agingState.fresh":"Fresco","agingState.resting":"En reposo","agingState.ready":"Listo","agingState.closing":"Ventana por cerrar","agingState.past":"Fuera de ventana","goalUnit.days":"D\xEDas","goalUnit.weeks":"Semanas","goalUnit.months":"Meses","goalUnit.years":"A\xF1os","humidorSort.custom":"Mi orden","humidorSort.name":"Nombre","humidorSort.size":"Tama\xF1o","weather.clear-night":"Noche despejada","weather.cloudy":"Nublado","weather.exceptional":"Excepcional","weather.fog":"Niebla","weather.hail":"Granizo","weather.lightning":"Tormenta el\xE9ctrica","weather.lightning-rainy":"Tormenta con lluvia","weather.partlycloudy":"Parcialmente nublado","weather.pouring":"Lluvia intensa","weather.rainy":"Lluvia","weather.snowy":"Nieve","weather.snowy-rainy":"Aguanieve","weather.sunny":"Soleado","weather.windy":"Ventoso","weather.windy-variant":"Ventoso y nublado"},qn=["shape.robusto","shape.toro","shape.corona","shape.petit_corona","shape.corona_gorda","shape.churchill","shape.double_corona","shape.lancero","shape.lonsdale","shape.panatela","shape.gordo","shape.rothschild","shape.belicoso","shape.torpedo","shape.perfecto","shape.salomon","shape.figurado","shape.culebra","shape.cheroot","humidorType.tupperdor","humidorType.coolerdor","humidification.boveda_62","humidification.boveda_65","humidification.boveda_69","humidification.boveda_72","storeKind.duty_free","cut.punch","buyAgain.no","priority.normal"];var Vn={group_earth:"Terroso",group_spice:"Especiado",group_sweet:"Dulce",group_nut:"Frutos secos",group_fruit:"Frutal",group_roast:"Tostado",group_cream:"Cremoso",group_floral_herbal:"Floral / herbal",group_mineral:"Mineral",group_mine:"Tuyos",soil:"tierra",leather:"cuero",cedar:"cedro",oak:"roble",hay:"heno",mushroom:"hongos","black pepper":"pimienta negra","red pepper":"pimienta roja",cinnamon:"canela",clove:"clavo",nutmeg:"nuez moscada","baking spice":"especias dulces",cocoa:"cacao",chocolate:"chocolate",caramel:"caramelo",honey:"miel",molasses:"melaza",vanilla:"vainilla","brown sugar":"az\xFAcar morena",almond:"almendra",cashew:"mara\xF1\xF3n",peanut:"man\xED",walnut:"nuez","dried fruit":"fruta deshidratada",raisin:"pasa",citrus:"c\xEDtricos",cherry:"cereza",fig:"higo",coffee:"caf\xE9",espresso:"espresso",toast:"pan tostado",char:"carb\xF3n",cream:"crema",butter:"mantequilla",floral:"floral",grass:"hierba",tea:"t\xE9",mint:"menta",salt:"sal",mineral:"mineral"},zn=["group_floral_herbal","group_mineral","chocolate","espresso","floral","mineral"];var Wn={emptyTitle:"Empieza con un humidor",emptyText:"Agrega tu humidor, vincula sus sensores de humedad y temperatura, y luego agrega los puros que tiene.",add:"Agregar humidor",summary:{one:"{sticks} puros en {count} humidor",other:"{sticks} puros en {count} humidores"},printList:"Imprimir",supplies:"Insumos",suppliesLow:{one:"Insumos ({count} por agotarse)",other:"Insumos ({count} por agotarse)"},pick:"\xBFQu\xE9 deber\xEDa fumar?",filterLabel:"Mostrar",all:"Todos",ready:"Listos para fumar",readyCount:"Listos para fumar ({count})",sortLabel:"Ordenar",sortAria:"Ordenar humidores",reorder:"Reordenar",reorderHelp:"Mueve los humidores al orden en que quieres verlos.",moveUp:"Subir {name}",moveDown:"Bajar {name}",up:"Subir",down:"Bajar",byRating:"Por calificaci\xF3n",unrated:{one:"{count} puro en existencia no tiene calificaci\xF3n publicada.",other:"{count} puros en existencia no tienen calificaci\xF3n publicada."},readyEmpty:"Nada ha llegado a\xFAn a su meta de reposo. Define una meta en una compra (o una predeterminada en el puro o en Configuraci\xF3n) para verla aqu\xED cuando est\xE9 lista.",readySince:"listo desde el {date}",goneTitle:"Este humidor ya no est\xE1 en Vitola",goneText:"Fue eliminado, as\xED que la etiqueta o etiqueta NFC ya no lleva a ning\xFAn lado.",archived:"Humidor archivado",allHumidors:"Todos los humidores",missingShelf:"{humidor} ya no tiene un estante llamado \u201C{shelf}\u201D; se le cambi\xF3 el nombre o se quit\xF3. Aqu\xED est\xE1 el humidor completo.",labels:"Etiquetas",sticksStat:"puros",humidityStat:"humedad \xB7 {min}\u2013{max}%",temperatureStat:"temperatura",climate:"Clima",noShelf:"Sin estante",shelf:"Estante",emptyShelf:"Vac\xEDo",addHere:"Agregar puros aqu\xED"},Un=[];var Gn={name:"Nombre *",namePlaceholder:"Gabinete",nameMissing:"Ponle un nombre.",type:"Tipo",capacity:"Capacidad (puros)",optional:"Opcional",photos:"Fotos",photosHelp:"La primera foto se muestra en la tarjeta del humidor.",climate:"Clima",humiditySensor:"Sensor de humedad",temperatureSensor:"Sensor de temperatura",targetMin:"Objetivo m\xEDn. %",targetMax:"Objetivo m\xE1x. %",alertAfter:"Alertar despu\xE9s de (minutos)",alertHelp:"La alerta de humedad se activa cuando la humedad sigue fuera del rango objetivo este tiempo.",shelves:"Estantes",shelfName:"Nombre del estante",compartmentName:"Nombre del compartimento",moveUp:"Subir",removeShelf:"Quitar estante",removeCompartment:"Quitar compartimento",addCompartment:"Agregar compartimento",addShelf:"Agregar estante",humidification:"Humidificaci\xF3n",kind:"Clase",lastChanged:"\xDAltimo cambio",changedToday:"Cambiado hoy",changeEvery:"Cambiar cada (d\xEDas)",takePacks:"Tomar los sobres de Insumos",takeCount:"Sobres",takeFrom:"De",takeLeft:"quedan {left}",takeHelp:"Se toman al guardar.",takeMore:"Solo quedan {left}: al guardar no quedar\xE1 ninguno.",takeNone:"No queda ninguno: la cantidad se queda en 0.",notes:"Notas",confirmDelete:"\xBFEliminar {name}?"},Kn=[];var Yn={period24h:"24 h",period7d:"7 d\xEDas",period30d:"30 d\xEDas",period1y:"1 a\xF1o",last24h:"las \xFAltimas 24 horas",last7d:"los \xFAltimos 7 d\xEDas",last30d:"los \xFAltimos 30 d\xEDas",last1y:"el \xFAltimo a\xF1o",spanSince:"el tiempo desde el {date}, cuando empieza su historial",inRange:"En rango el {percent}% de {span} (objetivo {min}\u2013{max}%).",figures:"Promedio {average}, m\xEDnima {min}, m\xE1xima {max}.",figuresOver:"En {span}: promedio {average}, m\xEDnima {min}, m\xE1xima {max}.",figuresSince:"Desde el {date}, cuando empieza su historial: promedio {average}, m\xEDnima {min}, m\xE1xima {max}.",swingAt:"Mayor variaci\xF3n dentro de un d\xEDa: {value}, a las {time}.",swingOn:"Mayor variaci\xF3n dentro de un d\xEDa: {value}, el {date}.",cardInRange:"7 d\xEDas: {percent}% en rango \xB7 {range}",cardRange:"7 d\xEDas: {range}",noHistory:"No hay historial de {entity} en este periodo.",noHistoryYet:"A\xFAn no hay historial de {entity} en este periodo.",noStatistics:"{entity} no guarda estad\xEDsticas a largo plazo (no tiene clase de estado), as\xED que solo se puede mostrar el historial reciente: elige 24 horas o 7 d\xEDas.",deleted:"Este humidor fue eliminado.",noSensor:"Vincula un sensor de humedad o de temperatura a este humidor para ver su historial.",noRecorder:"El grabador de Home Assistant no est\xE1 en marcha, as\xED que no hay historial que mostrar. Las lecturas en vivo de la tarjeta del humidor siguen funcionando.",humidificationChanged:"\xDAltimo cambio de la humidificaci\xF3n: {date}.",humidificationChangedMarked:"\xDAltimo cambio de la humidificaci\xF3n: {date} (la l\xEDnea punteada).",statisticsHourly:"Promedios por hora de las estad\xEDsticas a largo plazo de Home Assistant; el \xE1rea sombreada va de la lectura m\xE1s baja a la m\xE1s alta. El tiempo en rango cuenta las horas cuyo promedio estuvo en rango.",statisticsDaily:"Promedios diarios de las estad\xEDsticas a largo plazo de Home Assistant; el \xE1rea sombreada va de la lectura m\xE1s baja a la m\xE1s alta. El tiempo en rango cuenta las horas cuyo promedio estuvo en rango.",runningLowShort:"La humidificaci\xF3n parece estar por agotarse.",runningLow:"La humidificaci\xF3n parece estar por agotarse: el promedio diario ha bajado unos {rate} por semana durante {days} d\xEDas, hasta {latest} (el objetivo empieza en {min}).",runningLowMaybe:'Una puerta que se abre seguido, una ola de calor o un humidor que a\xFAn se est\xE1 curando pueden verse igual. Cambiar los sobres o las perlas (y poner "\xDAltimo cambio" en el humidor) lo quita.',humidity:"Humedad",temperature:"Temperatura",graphLabelTarget:"Objetivo {min}\u2013{max}% sombreado. Toca para ver una lectura.",graphLabel:"Toca para ver una lectura.",markerHumidification:"Humidificaci\xF3n"},Qn=["period24h"];var Jn={title:"Calibraci\xF3n",humidity:"Humedad",temperature:"Temperatura",notCorrected:"{what}: sin correcci\xF3n.",corrected:"{what}: correcci\xF3n de {offset} desde el {date}.",correctedAlways:"{what}: correcci\xF3n de {offset}.",appCorrects:"Si la app de tu sensor ya lo corrige (SwitchBot, por ejemplo), deja esto en 0, o lo corregir\xE1s dos veces.",bovedaBetter:"Un sobre Boveda cercano a tu objetivo es mejor referencia que la sal (75%): el error de un sensor barato cambia a lo largo de su rango.",calibrate:"Calibrar",which:"Qu\xE9 calibrar",test:"Prueba",kindSalt:"Sal (75%)",kindBoveda:"Boveda {percent}%",kindReference:"Higr\xF3metro de referencia",kindManual:"Escribir una correcci\xF3n",kindThermometer:"Term\xF3metro de referencia",kindTemperature:"Temperatura",howSalt:"Pon el sensor en una bolsa o caja sellada con un poco de sal h\xFAmeda (sal con unas gotas de agua, sin disolver) durante 24 horas. Luego presiona Leer ahora.",howBoveda:"Pon el sensor en una bolsa sellada con un sobre Boveda nuevo de {percent}% durante 24 horas. Luego presiona Leer ahora.",howReference:"Pon el sensor junto a tu higr\xF3metro de referencia durante 2 horas. Escribe lo que marca la referencia y luego presiona Leer ahora.",howThermometer:"Pon el sensor junto a un term\xF3metro de referencia durante 2 horas. Escribe lo que marca el term\xF3metro y luego presiona Leer ahora.",howManual:"Escribe cu\xE1nto sumar a cada lectura; un n\xFAmero negativo resta.",duringTest:"Mientras dura la prueba, el sensor mide la prueba, no el humidor: la alerta de humedad puede activarse.",reference:"La referencia marca",readNow:"Leer ahora",reading:"Leyendo\u2026",readHistory:{one:"El sensor marc\xF3 {value}, su promedio del \xFAltimo minuto.",other:"El sensor marc\xF3 {value}, su promedio de los \xFAltimos {count} minutos."},readCurrent:"El sensor marca {value} ahora (no hay historial para promediar).",noReading:"El sensor no tiene lectura en este momento.",offset:"Correcci\xF3n",offsetHelp:"Se suma a cada lectura de ahora en adelante. Sugerida: referencia \u2212 lectura; puedes cambiarla.",farOff:"El sensor marca {offset} de diferencia con la referencia. \xBFEst\xE1 da\xF1ado, o sigue en la bolsa de prueba? \xBFGuardar esta correcci\xF3n de todos modos?",save:"Guardar calibraci\xF3n",history:"Calibraciones",entry:"{date} \xB7 {kind} \xB7 {offset}",entryNumbers:"referencia {reference}, lectura {reading}",removeLatest:"Quitar",confirmRemove:"\xBFQuitar la calibraci\xF3n del {date}? La anterior vuelve a aplicarse desde entonces.",reminder:"Recordarme calibrar",reminderEvery:"Cada (meses)",reminderHelp:"Agrega \u201CCalibrar higr\xF3metro\u201D al calendario de Vitola."},Zn=["kindBoveda","entry"];var Xn={title:"Puerta",sensor:"Sensor de puerta",leftOpenAfter:"Qued\xF3 abierta tras (minutos)",help:'Vincula un sensor de puerta o de contacto para ver cu\xE1ndo se abri\xF3 el humidor, junto a su historial de clima. "La puerta qued\xF3 abierta" se activa cuando la puerta sigue abierta este tiempo.',opened:{one:"La puerta se abri\xF3 una vez en {span}.",other:"La puerta se abri\xF3 {count} veces en {span}."},notOpened:"La puerta no se abri\xF3 en {span}.",spanSince:"el tiempo desde el {date}, cuando empieza el historial de la puerta",perDay:"Unas {perDay} veces al d\xEDa.",longest:"Mayor tiempo abierta: {duration}.",marked:"Cada apertura est\xE1 marcada en las gr\xE1ficas.",seconds:"{n} s",minutes:"{n} min",hours:"{h} h {m} min",noHistory:"A\xFAn no hay historial del sensor de puerta {entity} en este periodo.",graphOpen:"puerta abierta",cardOpen:"Puerta abierta"},eo=["seconds","minutes","hours"];var to={goneTitle:"Esta caja ya no est\xE1 en Vitola",goneText:"Su compra fue eliminada, as\xED que la etiqueta ya no lleva a ning\xFAn lado.",code:"c\xF3digo {code}",boxDate:"fecha de la caja {date}",received:"recibida el {date}",noneLeft:"No quedan puros de esta caja ({smoked} fumados).",noneLeftGiven:"No quedan puros de esta caja ({smoked} fumados, {given} regalados).",pickAnother:"Elige abajo otro puro igual, o uno de tus humidores.",logSmoke:"Registrar una fumada de esta caja"},ro=[];var io={notSetUp:"Vitola no est\xE1 configurado. Agr\xE9galo en Configuraci\xF3n \u2192 Dispositivos y servicios.",invalidConfig:"Configuraci\xF3n no v\xE1lida",humidorGone:"Ese humidor ya no est\xE1 en Vitola.",editorTitle:"T\xEDtulo (opcional)",editorHumidor:"Humidor",editorHumidors:"Humidores (ninguno marcado: todos)",editorAllHumidors:"Todos los humidores",editorShowPhotos:"Mostrar la foto del puro",editorShowPhotosMany:"Mostrar las fotos de los puros",humidorPick:"Elige un humidor en la configuraci\xF3n de la tarjeta.",openVitola:"Abrir Vitola",humidity:"humedad",temperature:"temperatura",sticks:"puros",empty:"Vac\xEDo",noShelf:"Sin estante",humidorOnly:"El \xFAnico humidor",humidorPickOption:"Elegir un humidor",humidorTitlePlaceholder:"El nombre del humidor",humidorShowClimate:"Mostrar humedad y temperatura",humidorShowShelves:"Mostrar estantes y puros",humidorShowRatings:"Mostrar calificaciones publicadas y tus puntuaciones",humidorRows:"Puros a mostrar",humidorRowsAll:"Todos",humidorMore:{one:"y 1 puro m\xE1s",other:"y {count} puros m\xE1s"},nowVisibilityHint:"Para mostrar esta tarjeta solo mientras alguien fuma, usa la pesta\xF1a Visibilidad de la tarjeta: binary_sensor.vitola_smoking est\xE1 encendido.",reviewTitle:"\xDAltima rese\xF1a",reviewTitleMany:"\xDAltimas rese\xF1as",reviewNone:"A\xFAn no hay rese\xF1as.",reviewNoneMine:"A\xFAn no tienes rese\xF1as.",reviewCount:"Cu\xE1ntas",reviewLastN:{one:"La \xFAltima",other:"Las \xFAltimas {count}"},reviewOnlyMine:"Solo mis rese\xF1as (las del usuario que inici\xF3 sesi\xF3n)",pickTitle:"La elecci\xF3n de esta noche",pickLooking:"Buscando\u2026",pickNothingFits:"Nada cumple con estos filtros.",pickNothingInStock:"No hay nada en existencia para elegir.",pickAnother:"Otro",pickSmoke:"Fumar este",pickMinutes:"Tiempo que tienes",pickAnyLength:"Cualquier duraci\xF3n",pickUnder45:"Menos de 45 min",pickAboutHour:"Alrededor de una hora",pickStrength:"Fortaleza (ninguna marcada: cualquiera)",strengthMildMedium:"Suave\u2013media",strengthMediumFull:"Media\u2013fuerte",pickMood:"Con ganas de",pickAnything:"Cualquier cosa",pickLiked:"Algo que me gusta",pickNew:"Algo nuevo",pickReadyOnly:"Solo listos para fumar (los puros sin meta de reposo cuentan como listos)",pickIncludeLast:"Incluir los \xFAltimos puros (un puro del que solo tienes uno)",smokeTitle:"Fumar uno",smokeNothing:"Nada en existencia.",smokeButton:"Fumar",smokeRows:"Filas",smokeOrder:"Orden",smokeOrderRecent:"Primero los fumados m\xE1s recientemente",smokeOrderName:"Por nombre",orderRating:"Primero la calificaci\xF3n publicada m\xE1s alta",wishlistTitle:"Lista de deseos",wishlistNothing:"No hay nada en la lista de deseos.",wishlistHigh:"Prioridad alta",wishlistLow:"Prioridad baja",wishlistInStock:{one:"{count} en existencia",other:"{count} en existencia"},wishlistNoneInStock:"ninguno en existencia",wishlistBuy:"Comprar",wishlistOrderPriority:"Por prioridad, luego los m\xE1s nuevos",wishlistOrderNewest:"Primero los m\xE1s nuevos",statsTitle:"Estad\xEDsticas",statsPeriod:"Periodo",statsPeriod_12m:"\xDAltimos 12 meses",statsPeriod_year:"Este a\xF1o",statsPeriod_all:"Todo el tiempo",statsSticks:"puros",statsCigars:"puros distintos",statsSmokes_12m:"fumadas, 12 meses",statsSmokes_year:"fumadas este a\xF1o",statsSmokes_all:"fumadas",statsAverage:"puntuaci\xF3n promedio",statsValue:"valor",statsSmokeFirst:"Fumar estos primero",statsSmokeFirstNone:"No hay nada que fumar pronto.",statsRunningOut:"Por agotarse",statsRunningOutNone:"Nada de lo que te gusta est\xE1 por agotarse.",statsMore:{one:"y {count} m\xE1s",other:"y {count} m\xE1s"},statsShowTiles:"Mostrar las cifras",statsShowSmokeFirst:"Mostrar Fumar estos primero",statsShowRunningOut:"Mostrar Por agotarse",statsLines:"L\xEDneas en cada lista",nowTitle:"Fumando ahora",nowNothing:"Nada encendido.",nowLit:"encendido {time}",nowThird:"Tercio: {third}",nowMinutes:"{minutes} min",nowHours:"{hours} h {minutes} min",nowOnlyMine:"Solo mi fumada (la del usuario que inici\xF3 sesi\xF3n)",listWishlistName:"Vitola: lista de deseos",listWishlistText:"Los puros que quieres, con prioridad, calificaci\xF3n publicada y existencias, cada uno con un bot\xF3n Comprar.",listStatsName:"Vitola: estad\xEDsticas",listStatsText:"Puros, puros distintos, fumadas, puntuaci\xF3n promedio y valor, con Fumar estos primero y Por agotarse.",listNowName:"Vitola: fumando ahora",listNowText:"Las fumadas en curso, con el tiempo desde el encendido y el tercio.",listHumidorName:"Vitola: humidor",listHumidorText:"Lo que hay en un humidor: humedad, temperatura, puros y los puros de cada estante.",listReviewName:"Vitola: \xFAltima rese\xF1a",listReviewText:"La rese\xF1a m\xE1s nueva (o las \xFAltimas): puro, puntuaci\xF3n, fecha, lugar y la primera l\xEDnea del resumen.",listPickName:"Vitola: la elecci\xF3n de esta noche",listPickText:"Un puro de tus existencias para esta noche, con d\xF3nde est\xE1 y por qu\xE9; el mismo todo el d\xEDa, con Otro y Fumar este.",listSmokeName:"Vitola: fumar uno",listSmokeText:"Una lista corta de lo que hay en existencia, cada puro con un bot\xF3n Fumar que abre Registrar una fumada para ese puro."},so=["editorHumidor","nowMinutes","nowHours"];var ao={goneTitle:"Este puro fue eliminado",goneText:"Ya no est\xE1 en Vitola, as\xED que este enlace ya no lleva a ning\xFAn lado.",specShape:"Formato",specCap:"Perilla",specSize:"Tama\xF1o",specWrapper:"Capa",specBinder:"Capote",specFiller:"Tripa",specOrigin:"Origen",specStrength:"Fortaleza",inStock:"{count} en existencia",low:"bajo",oneTakenOut:"Sali\xF3 uno de las existencias.",reviewIt:"Rese\xF1arlo",whereItIs:"D\xF3nde est\xE1",addMore:"Agregar m\xE1s",noneLeft:"No queda ninguno.",purchases:"Compras",eachPrice:"{price} cada uno",smokedCount:{one:"{count} fumado",other:"{count} fumados"},writtenOffCount:{one:"{count} dado de baja",other:"{count} dados de baja"},givenAway:{one:"{count} regalado",other:"{count} regalados"},givenAwayTo:{one:"{count} regalado (a {names})",other:"{count} regalados (a {names})"},orderNumber:"pedido {number}",oneOrder:"un pedido",orderWithOthers:{one:"{order}, con {count} puro m\xE1s",other:"{order}, con otros {count} puros"},boxCode:"caja {code}",restGoal:"meta de reposo {goal}",link:"enlace",restedIn:"Repos\xF3 en {humidor} a {values} en promedio",restedInSince:"Repos\xF3 en {humidor} a {values} en promedio desde el {date}, cuando empieza su historial",aHumidor:"un humidor",valuesAnd:"{first} y {second}",deletePurchase:"Eliminar compra",deleteCigar:"Eliminar puro",confirmDeletePurchase:"\xBFEliminar esta compra? Tambi\xE9n se eliminan sus {count} puros y sus conteos.",confirmDeleteCigar:"\xBFEliminar este puro?",startSmoke:"Empezar a fumar",smokeAndReview:"Fumar y rese\xF1ar",confirm:"Confirmar",smokeOne:"Fumar uno",move:"Mover",giveAway:"Regalar",fixCount:"Corregir cantidad",smokeGoing:"Tienes una fumada en curso: {name}.",openIt:"Abrirla",where:"D\xF3nde",startHint:"El cron\xF3metro empieza ahora y un puro sale de las existencias. Cancelar lo devuelve.",start:"Empezar",toHumidor:"Al humidor",moveCount:"Mover {count}",giveTo:"Para",giveToPlaceholder:"Qui\xE9n los recibi\xF3 (opcional)",giveAwayCount:"Regalar {count}",actualCount:"Cantidad real aqu\xED",countHint:"Para un conteo a mano. El total de la compra cambia para coincidir; nada se marca como fumado.",setTo:"Fijar en {count}",howMany:"Cu\xE1ntos (de {max})",reviews:"Rese\xF1as",averageScore:"promedio {score}",share:"Compartir",logOne:"Registrar una",notSmokedYet:'A\xFAn no fumado. "Fumar y rese\xF1ar" registra una fumada y saca el puro de las existencias.',byPerson:"Por persona",reviewCount:{one:"{count} rese\xF1a",other:"{count} rese\xF1as"},guestVerdicts:"Impresiones de invitados",guestVerdictsHint:"Anotadas en reuniones; no entran en ning\xFAn promedio.",noteQuote:"\u201C{note}\u201D"},no=["noteQuote"];var oo={deleted:"Este puro fue eliminado.",needsBrand:"Un puro necesita una marca.",fromScan:"del escaneo",brand:"Marca *",line:"L\xEDnea",vitolaName:"Nombre de vitola",shape:"Formato",lengthInches:"Largo (pulgadas)",lengthMm:"Largo (mm)",ringGauge:"Cepo",cap:"Perilla",capPlain:"Sencilla",boxPressed:"Prensado",wrapper:"Capa",binder:"Capote",filler:"Tripa",fillerPlaceholder:"Nicaragua, Rep\xFAblica Dominicana",country:"Pa\xEDs de origen",strength:"Fortaleza",lowStock:"Aviso de pocas existencias en",lowStockOff:"Desactivado",publishedRating:"Calificaci\xF3n publicada",publishedScore:"Puntuaci\xF3n",publishedSource:"Calificado por",publishedYear:"A\xF1o de la calificaci\xF3n",publishedHint:"La puntuaci\xF3n de una revista, como la de Cigar Aficionado, de 0 a 100; agrega una fila cada vez que lo califiquen de nuevo. Se guarda aparte de tus propias puntuaciones.",addRating:"Agregar otra calificaci\xF3n",removeRating:"Quitar esta calificaci\xF3n",restGoal:"Meta de reposo para compras nuevas",restGoalDefault:"La predeterminada de Configuraci\xF3n",smokeWithin:"Fumar en un plazo de, una vez listo",band:"Anilla",addBand:"Agregar anilla",photos:"Fotos",notes:"Notas"},lo=[];var co={noHumidor:"Agrega primero un humidor, para que los puros tengan d\xF3nde ir.",addHumidor:"Agregar humidor",deleted:"Esta compra fue eliminada.",whereFrom:"De d\xF3nde",store:"Tienda",storeFromLink:"{name} (del enlace)",storeNewFromLink:"Nueva: {domain} (del enlace)",newStore:"Nueva tienda\u2026",orderNumber:"N\xFAmero de pedido",storeName:"Nombre de la tienda",kind:"Tipo",ordered:"Pedido",received:"Recibido",intoHumidor:"Al humidor",currency:"Moneda",addAnother:"+ Agregar otro puro",saveOrder:"Guardar pedido",savePurchase:"Guardar compra",cigar:"Puro",cigarN:"Puro {n}",productLink:"Enlace del producto",cigarRequired:"Puro *",pickCigar:"Elige un puro",newCigar:"Nuevo puro\u2026",what:"Qu\xE9",packaging:"Presentaci\xF3n",packsPack:"Paquetes",packsBox:"Cajas",packsSampler:"Muestrarios",sticksPerPack:"Puros por paquete",sticksPerBox:"Puros por caja",sticksPerSampler:"Puros por muestrario",sticksRequired:"Puros *",giftFrom:"Regalo de",price:"Precio",boxCode:"C\xF3digo de la caja",boxDate:"Fecha de la caja",restGoal:"Meta de reposo",perStick:"{price} por puro",readyHint:"Listo para fumar el {date} ({goal})",smokeBy:"Fumar antes de",smokeWithin:"Fumar en un plazo de, una vez listo",smokeByHint:"Fumar antes del {date}",putThemIn:"Guardarlos en",placed:"{placed} de {quantity} ubicados",split:"Dividir",giveSomeAway:"Regalar algunos",notes:"Notas",where:"D\xF3nde",humidor:"Humidor",givenAway:"Regalado",to:"Para",toPlaceholder:"Qui\xE9n los recibi\xF3",sticks:"Puros",editCount:{one:"{count} puro. Para corregir la cantidad, c\xE1mbiala en el puro dentro de su humidor.",other:"{count} puros. Para corregir la cantidad, c\xE1mbiala en el puro dentro de su humidor."},editOrderNote:"Los cambios aqu\xED se aplican solo a este puro, no al resto de su pedido.",lineError:"Puro {n}: {error}",pickOrNew:"Elige un puro o agrega uno nuevo.",newNeedsBrand:"El nuevo puro necesita una marca.",howManySticks:"\xBFCu\xE1ntos puros?",newStoreNeedsName:"La nueva tienda necesita un nombre.",linkPlaceholder:"https://\u2026 (opcional)",reading:"Leyendo\u2026",fillFromLink:"Rellenar desde el enlace",fillFromLinkHint:"Vitola abre solo esta p\xE1gina y lee los datos p\xFAblicos del producto.",pasteHttps:"Pega un enlace que empiece con https://",pictureFailed:"No se pudo obtener la imagen: {error}",foundOn:"Encontrado en {domain}: \u201C{name}\u201D. Marca lo que quieras usar:",foundStore:"Tienda:",foundNew:"(nueva)",foundCigar:"Puro:",foundAlready:"(ya est\xE1 en Vitola)",foundNewCigar:"Nuevo puro:",foundNoDetails:"No hay datos de un puro en esa p\xE1gina.",packOf:"{packaging} de {size}",foundPrice:"Precio:",useStorePicture:"Usar la imagen de la tienda como foto del puro",useStorePictureNewOnly:"Usar la imagen de la tienda como foto del puro (solo para un puro nuevo)",dismiss:"Descartar",fetchingPicture:"Obteniendo la imagen\u2026",useThese:"Usar estos",foundHint:"Solo se rellena el formulario; no se guarda nada hasta que guardes.",foundHintPurchase:"Solo se rellena el formulario; no se guarda nada hasta que guardes la compra."},uo=["humidor"];var ho={yourEntity:"tu entidad de AI Task",uploadFailed:"No se pudo subir la foto: {error}",readFailed:"No se pudo leer la anilla: {error}",noAnswer:"no hubo respuesta a tiempo.",notice:"Escanear anilla env\xEDa esta foto de la anilla a {entity}, el servicio de IA configurado en Home Assistant. Puede ser un servicio en la nube. Vitola no la env\xEDa a ning\xFAn otro lugar, y completa sugerencias que puedes cambiar antes de guardar.",takeOrPick:"Tomar o elegir una foto",notNow:"Ahora no",uploading:"Subiendo la foto\u2026",reading:"Leyendo la anilla\u2026",scanBand:"Escanear anilla",scanHint:"Completa lo que muestra la anilla",errorKept:"El formulario qued\xF3 como estaba; la foto se conserva como foto de la anilla.",alreadyIn:"Ya est\xE1 en tu colecci\xF3n:",closeMatch:"(coincidencia cercana)",useThisCigar:"Usar este puro",orKeep:"O sigue completando un puro nuevo abajo.",fromScanHint:"Los campos marcados \u201Cdel escaneo\u201D son sugerencias. Rev\xEDsalos antes de guardar.",title:"Escanear anilla",showToggle:"Mostrar Escanear anilla al agregar un puro nuevo",entity:"Entidad de AI Task",haDefault:"La predeterminada de Home Assistant",missing:"{entity} (falta)",needsEntity:"Necesita una entidad de AI Task que acepte im\xE1genes, configurada en Home Assistant desde una integraci\xF3n de IA (Configuraci\xF3n \u2192 Dispositivos y servicios).",entityMissing:"La entidad de AI Task elegida ya no existe o no est\xE1 disponible. Elige otra.",pickEntity:"Elige qu\xE9 entidad de AI Task lee las anillas, o define una preferida en Configuraci\xF3n \u2192 Sistema \u2192 IA.",privacy:"Solo cuando presionas Escanear anilla: la foto de la anilla va al servicio de IA que configuraste en Home Assistant, que puede ser un servicio en la nube, y este sugiere la marca, la l\xEDnea, el nombre de vitola, la capa y el pa\xEDs impresos en ella. Vitola no incluye ninguna IA y no env\xEDa la foto a ning\xFAn otro lugar. No se guarda nada hasta que guardas el puro."},po=[];var mo={addPhoto:"Agregar foto",removePhoto:"Quitar foto",uploading:"Subiendo\u2026",previous:"Foto anterior",next:"Foto siguiente",couldNotRead:"No se pudo leer la foto"},go=[];var fo={days:{one:"{count} d\xEDa",other:"{count} d\xEDas"},weeks:{one:"{count} semana",other:"{count} semanas"},months:{one:"{count} mes",other:"{count} meses"},years:{one:"{count} a\xF1o",other:"{count} a\xF1os"},yearsMonths:"{years} {months}",intoHumidorToday:"entr\xF3 al humidor hoy",rested:"{span} de reposo",boxAge:"caja de {span}",readySince:"desde el {date} \xB7 {rested} (meta {goal})",readyOn:"listo el {date}, faltan {left} \xB7 {rested} de {goal}",unit:"Unidad",unitDays:"d\xEDas",unitWeeks:"semanas",unitMonths:"meses",unitYears:"a\xF1os",onADate:"en una fecha",smokeBy:"fumar antes del {date}",windowEnded:"la ventana cerr\xF3 el {date}"},vo=["yearsMonths"];var _o={you:"ti",sort:"Ordenar",sortPriority:"Prioridad",sortNewest:"Fecha en que se agreg\xF3",sortBrand:"Marca",sortRating:"Calificaci\xF3n publicada",emptyTitle:"No hay nada en la lista de deseos",emptyText:"Guarda aqu\xED los puros que quieres probar o volver a comprar. Agrega uno desde su p\xE1gina, desde una rese\xF1a de uno que volver\xEDas a comprar, o aqu\xED. Al comprarlo queda marcado como comprado.",addCigar:"Agregar un puro",boughtCount:"Comprados ({count})",priorityHigh:"Prioridad alta",priorityLow:"Prioridad baja",inStock:"{count} en existencia",noneInStock:"ninguno en existencia",want:"quiero {count}",added:"Agregado el {date}",addedBy:"Agregado el {date} por {who}",link:"enlace",buy:"Comprar",note:"Nota",notePlaceholder:"Por qu\xE9, o qui\xE9n lo recomend\xF3",priority:"Prioridad",productLink:"Enlace del producto",howMany:"Cu\xE1ntos te gustar\xEDa",optional:"Opcional",removeFromWishlist:"Quitar de la lista de deseos",boughtOn:"Comprado el {date}",putBack:"Volver a poner",confirmDelete:"\xBFEliminar {name} de la lista de deseos?",cigar:"Puro *",pickCigar:"Elige un puro",onWishlistOption:"{name} (en la lista de deseos)",newCigar:"Nuevo puro\u2026",alreadyOn:"Ya est\xE1 en la lista de deseos; al guardar se cambia su entrada.",addToWishlist:"Agregar a la lista de deseos",pickOrNew:"Elige un puro o agrega uno nuevo.",newNeedsBrand:"El nuevo puro necesita una marca.",onTheWishlist:"En la lista de deseos",offerBuyAgain:"Lo volver\xEDas a comprar.",wantMore:"\xBFQuieres m\xE1s de estos?"},bo=[];var yo={thisAddress:"Esta direcci\xF3n",internalUrl:"URL interna de Home Assistant",externalUrl:"URL externa de Home Assistant"},ko=[];var wo={deleted:"Esta rese\xF1a fue eliminada.",duration:"{minutes} min",from:"De",draw1:"Apretado",draw2:"Firme",draw3:"En su punto",draw4:"F\xE1cil",draw5:"Suelto",ashHeld:"aguant\xF3 {hold}",smokedBy:"Fumado por {name}",buyAgainYes:"Volver a comprar: s\xED",buyAgainMaybe:"Volver a comprar: tal vez",buyAgainNo:"Volver a comprar: no",buyAgainOther:"Volver a comprar: {value}",autoClosed:"Esta fumada qued\xF3 en curso, as\xED que Vitola la cerr\xF3.",autoClosedLink:"Agrega cu\xE1nto dur\xF3",autoClosedAfter:".",strength:"fortaleza {level}",body:"cuerpo {level}",strength1:"suave",strength2:"suave\u2013media",strength3:"media",strength4:"media\u2013fuerte",strength5:"fuerte",body1:"ligero",body2:"ligero\u2013medio",body3:"medio",body4:"medio\u2013completo",body5:"completo",thirdFrom:"desde las {time}",typed:"(escrito)",share:"Compartir como imagen",withOthers:"con {names}"},xo=["duration","autoClosedAfter"];var $o={goneTitle:"Esos puros ya no est\xE1n",goneText:"Se fumaron, se regalaron o se movieron desde que se cre\xF3 este enlace. Elige un puro de tus humidores.",autoClosed:"Esta fumada segu\xEDa en curso despu\xE9s de {hours} horas, as\xED que Vitola la cerr\xF3. Indica cu\xE1ntos minutos dur\xF3.",whenWhere:"Cu\xE1ndo y d\xF3nde",started:"Inicio",minutes:"Minutos",place:"Lugar",newPlace:"Nuevo lugar\u2026",occasion:"Ocasi\xF3n",occasionPlaceholder:"Despu\xE9s de cenar",conditions:"Condiciones",reading:"Leyendo\u2026",fillFromHa:"Rellenar desde Home Assistant",byThird:"Por tercio",overall:"En general",wouldBuyAgain:"Volver\xEDa a comprarlo",favorite:"Favorito",aroma:"Aroma",retrohale:"Retronasal",finish:"Final",summary:"Resumen",photos:"Fotos",pairing:"Maridaje y preparaci\xF3n",drink:"Bebida",pairingNotes:"Notas del maridaje",cut:"Corte",light:"Encendido",construction:"Construcci\xF3n",draw:"Tiro",burn:"Combusti\xF3n",ash:"Ceniza",ashColor:"Color de la ceniza",ashColorPlaceholder:"Gris claro",ashHeld:"La ceniza aguant\xF3",ashHeldPlaceholder:"1 pulgada",wrapper:"Capa",wrapperPlaceholder:"Aceitosa, sin grietas",draw1:"Apretado",draw2:"Firme",draw3:"Justo",draw4:"F\xE1cil",draw5:"Suelto",drinkCoffee:"Caf\xE9",drinkEspresso:"Espresso",drinkWhisky:"Whisky",drinkBourbon:"Bourbon",drinkRum:"Ron",drinkCognac:"Co\xF1ac",drinkPort:"Oporto",drinkBeer:"Cerveza",drinkWine:"Vino",drinkTea:"T\xE9",drinkWater:"Agua",drinkSoda:"Refresco",saveEveryone:"Guardar para todos",saveTakeStock:"Guardar y descontar de existencias",saveReview:"Guardar rese\xF1a",partOf:"Parte de {title}: el lugar, la hora y las condiciones se toman de ah\xED.",smokingWithOthers:"Fumar con otros\u2026",with:"Con",justMe:"Solo yo",withHint:"El lugar, la hora y las condiciones de abajo se ingresan una sola vez para todos. Los miembros del hogar agregan sus propias puntuaciones; las de un invitado puedes anotarlas t\xFA.",alreadyTaken:"Ya se descont\xF3 de existencias.",notFromYourHumidors:"No es de tus humidores; las existencias no cambian.",goneShort:"Esos puros ya no est\xE1n. Vuelve atr\xE1s y elige otro.",holdingNote:"{where} \xB7 un puro sale de existencias cuando guardas.",whatSmoking:"\xBFQu\xE9 est\xE1s fumando?",pickCigar:"Elige un puro",fromMyHumidors:"De mis humidores",notFromMyHumidors:"No es de mis humidores",newCigar:"Nuevo puro\u2026",oneStickOut:"Un puro sale de existencias cuando guardas.",stockUnchanged:"Las existencias no cambian.",smokeGoing:"Tienes una fumada en curso: {cigar}.",openIt:"Abrirla",lightingNow:"\xBFLo enciendes ahora?",startSmoke:"Empezar a fumar",errPick:"Elige lo que est\xE1s fumando.",errBrand:"El nuevo puro necesita una marca.",errScore:"La puntuaci\xF3n va de 0 a {scale}.",errWhen:"\xBFCu\xE1ndo lo encendiste?",noPlace:"Elige un lugar para rellenar esto desde Home Assistant.",weatherBefore:"Datos del tiempo de ",weatherAfter:" (CC BY 4.0).",indoorsAway:"En interior fuera de casa no se rellena nada; escribe lo que sepas.",turnOnWeather:'Activa "Tiempo fuera de casa" en la configuraci\xF3n de Vitola para rellenar esto desde Open-Meteo, o escribe lo que sepas.',addCoordinates:"Agrega coordenadas a {place} para rellenar el tiempo, o escribe lo que sepas.",noOpenMeteo:"Open-Meteo no ten\xEDa el tiempo de esa hora; escribe lo que sepas.",linkSensors:"Vincula sensores a {place} para rellenar esto.",linkSensorsOutdoor:"Vincula sensores a {place}, o elige una entidad del tiempo en la configuraci\xF3n, para rellenar esto.",recorderOff:"El grabador est\xE1 apagado, as\xED que solo se puede rellenar una fumada que est\xE1 ocurriendo ahora.",confirmDelete:"\xBFEliminar esta rese\xF1a y sus fotos? El puro sigue como fumado.",tapHint:"Toca un sabor una, dos o tres veces seg\xFAn qu\xE9 tan intenso es.",strength:"Fortaleza",body:"Cuerpo",notes:"Notas",strength1:"Suave",strength2:"Suave\u2013media",strength3:"Media",strength4:"Media\u2013fuerte",strength5:"Fuerte",body1:"Ligero",body2:"Ligero\u2013medio",body3:"Medio",body4:"Medio\u2013completo",body5:"Completo"},So=["aroma","weatherAfter","drinkEspresso","drinkWhisky","drinkBourbon"];var To={emptyTitle:"A\xFAn no hay fumadas",emptyText:"Registra una fumada con un puro de tu humidor, o con uno que fumaste en otro lado.",logSmoke:"Registrar una fumada",search:"Buscar puros, notas, bebidas",allPlaces:"Todos los lugares",anyScore:"Cualquier puntuaci\xF3n",newest:"M\xE1s recientes",best:"Mejores",favorites:"Favoritos",smokes:{one:"{count} fumada",other:"{count} fumadas"},average:"promedio {score}",withLabel:"Con",withAnyone:"Con cualquiera"},Co=[];var Io={elapsedMin:"{minutes} min",elapsedHours:"{hours} h {minutes} min",confirmCancel:"\xBFCancelar esta fumada? No se guarda nada en el diario.",confirmCancelStock:"\xBFCancelar esta fumada? No se guarda nada en el diario. El puro vuelve al humidor.",overTitle:"Esta fumada ya termin\xF3",overText:"Se termin\xF3 o se cancel\xF3, tal vez en otro dispositivo.",toJournal:"Ir al diario",clockLabel:"Tiempo desde que se encendi\xF3",since:"desde las {time}",lit:"Encendido a las {time}",change:"Cambiar",finish:"Terminar",notesAsYouGo:"Notas sobre la marcha",photos:"Fotos",footnote:"Terminar la guarda en el diario de inmediato y abre la rese\xF1a para completar el resto. Si queda en curso, se cierra despu\xE9s de {hours} horas.",cancelSmoke:"Cancelar fumada",litAt:"Hora de encendido",place:"Lugar"},Po=["elapsedMin","elapsedHours"];var Eo={someone:"Alguien",you:"{name} (t\xFA)",guest:"Invitado",namesAnd:"{first} y {last}",atPlace:"En {place}",titleDefault:"Reuni\xF3n, {when}",with:"Con {names}",errWho:"Indica qui\xE9n es.",errWhoN:"Persona {n}: indica qui\xE9n es.",errName:"Escribe el nombre del invitado.",errNameN:"Persona {n}: escribe el nombre del invitado.",errScore:"La puntuaci\xF3n va de 0 a {scale}.",errScoreN:"Persona {n}: la puntuaci\xF3n va de 0 a {scale}.",addPerson:"+ Agregar una persona",who:"Qui\xE9n",whoPick:"\xBFQui\xE9n?",household:"Hogar",guests:"Invitados",newGuest:"Nuevo invitado\u2026",removePerson:"Quitar a esta persona",guestNamePlaceholder:"Nombre del invitado",whatSmoked:"Qu\xE9 fum\xF3",addThemselves:"Agregar\xE1 su fumada por su cuenta",broughtOwn:"Trajo el suyo",fromHumidorsGiven:"De mis humidores (regalado)",fromHumidors:"De mis humidores",notFromHumidors:"No es de mis humidores",whatSmokedOptional:"Qu\xE9 fum\xF3 (opcional)",stickGiven:"Un puro sale de existencias como regalado a esa persona.",stickMember:"Un puro sale de existencias; esa persona agrega sus puntuaciones y notas.",score:"Puntuaci\xF3n",theirScore:"Su puntuaci\xF3n",verdictOptional:"Su impresi\xF3n, en una l\xEDnea (opcional)",verdict:"Su impresi\xF3n, en una l\xEDnea",deleted:"Esta reuni\xF3n fue eliminada.",title:"T\xEDtulo",titlePlaceholder:"Viernes en la terraza",started:"Inicio",place:"Lugar",notes:"Notas",followHint:"Cada fumada de aqu\xED que a\xFAn tiene el lugar o la hora anteriores sigue el cambio; las que se cambiaron por separado conservan los suyos.",photos:"Fotos",whoWasThere:"Qui\xE9nes estuvieron",addPeople:"Agregar personas",smokes:{one:"{count} fumada",other:"{count} fumadas"},noSmokeYet:"a\xFAn sin fumada",reviewStays:"Su rese\xF1a queda en el diario, pero ya no forma parte de esta reuni\xF3n.",cigarNotNoted:"puro sin anotar",cigarNotNotedCap:"Puro sin anotar",fromMyHumidor:"de mi humidor",broughtOwnLower:"trajo el suyo",stickStays:"El puro sigue como regalado a esa persona.",confirmRemove:"\xBFQuitar a {who} de esta reuni\xF3n?",errWhen:"\xBFCu\xE1ndo fue?",confirmDelete:"\xBFEliminar esta reuni\xF3n y sus fotos? Las rese\xF1as de todos quedan en el diario, y los puros regalados siguen como regalados.",addMySmoke:"Agregar mi fumada",sticks:"Puros",hasntAdded:"A\xFAn no ha agregado una fumada.",noHouseholdSmokes:"A\xFAn no hay fumadas del hogar.",guestsHint:"Sus impresiones tal como se anotaron; no son rese\xF1as y no entran en ning\xFAn promedio.",compared:"{cigar}, comparado",intensity:"{n} de 3",notNoted:"sin anotar",noFlavors:"A\xFAn no hay sabores anotados.",guestsIntro:"Nombres de personas con las que fumaste, para que puedas elegirlas de nuevo. Solo nombres: se quedan en este Home Assistant y nunca se env\xEDan a ning\xFAn lado.",guestsNone:'Ninguno a\xFAn. Agrega uno con "Reuni\xF3n" cuando registres una fumada.',times:{one:"{count} vez",other:"{count} veces"},name:"Nombre",rename:"Cambiar nombre",samePersonAs:"La misma persona que",samePersonAsPick:"La misma persona que\u2026",merge:"Combinar",confirmForget:"\xBFOlvidar a {name}? El nombre se quita de todas las reuniones y regalos; los puros quedan registrados a un invitado sin nombre.",forgetName:"Olvidar nombre"},Ho=[];var Lo={startTitle:"Cata a ciegas",startLink:"Empezar una cata a ciegas",intro:"Los puros est\xE1n ocultos: cada quien punt\xFAa un n\xFAmero, y al final revelas cu\xE1l era cada uno.",titlePlaceholder:"Noche de club, a ciegas",numbers:"N\xFAmeros",numbersHint:"Cada n\xFAmero es un puro. Varias personas pueden tener el mismo n\xFAmero.",number:"#{number}",cigarOf:"Puro del #{number}",pickCigar:"Elegir un puro\u2026",addNumber:"+ Agregar un n\xFAmero",removeNumber:"Quitar el #{number}",tasters:{one:"{count} persona lo cata",other:"{count} personas lo catan"},short:{one:"Solo hay {count} puro all\xED",other:"Solo hay {count} puros all\xED"},stockHint:"Los puros de tus humidores salen de las existencias ahora, uno por persona. Quien mire el humidor o las existencias puede ver qu\xE9 puros salieron; Vitola guarda qu\xE9 n\xFAmero es cu\xE1l.",whoTastes:"Qui\xE9n cata qu\xE9",yourNumber:"Tu n\xFAmero",notTasting:"No cata",whichNumber:"Qu\xE9 n\xFAmero",hostKnows:"T\xFA elegiste los puros, as\xED que los conoces: solo t\xFA ves qu\xE9 n\xFAmero es cu\xE1l hasta que los reveles.",start:"Empezar la cata",errNumber:"Elige un puro para el #{number}.",tasting:"Cata a ciegas",tastingOpen:"Cata a ciegas, a\xFAn sin revelar",notRevealed:"A\xFAn sin revelar",revealedAt:"Revelada {when}",onlyYou:"Solo t\xFA ves esto",revealHint:"Revela cuando todos hayan puntuado. Completa el puro en la rese\xF1a de cada quien y no se puede deshacer.",reveal:"Revelar",confirmReveal:"\xBFRevelar los puros a todos? Esto no se puede deshacer.",waitForHost:"El anfitri\xF3n revela los puros cuando todos hayan puntuado.",scoreMine:"Puntuar mi #{number}",scoreIt:"Puntuar el #{number}",yourNumberIs:"Cata a ciegas: tienes el #{number}",hiddenName:"#{number}, a ciegas",chip:"A ciegas #{number}",formHint:"Una cata a ciegas: el puro sigue oculto hasta que el anfitri\xF3n lo revele.",nobody:"Nadie tiene este n\xFAmero.",scored:"Puntuado",notScored:"A\xFAn sin puntuar",guest:"invitado",knew:"Lo conoc\xEDa (el anfitri\xF3n)",youGaveUsually:"Le diste {score}; normalmente le das {usual}",usually:"Normalmente le da {usual}",statsTitle:"A ciegas y conocidos",statsSub:"Puros catados a ciegas: el promedio a ciegas frente a todas sus dem\xE1s puntuaciones.",statsBlind:"A ciegas",statsKnown:"Conocido"},Ao=["number"];var Mo={timeShort:"Menos de 45 min",timeHour:"Alrededor de una hora",timeLong:"90 min o m\xE1s",strengthMild:"Suave",strengthMildMedium:"Suave\u2013media",strengthMedium:"Media",strengthMediumFull:"Media\u2013fuerte",strengthFull:"Fuerte",prefLiked:"Algo que me gusta",prefNew:"Algo nuevo",howLong:"\xBFCu\xE1nto tiempo tienes?",strength:"Fortaleza",humidors:"Humidores",mood:"Con ganas de",readyOnly:"Solo listos para fumar",readyHint:"Los puros sin meta de reposo cuentan como listos.",includeLast:"Incluir \xFAltimos puros",includeLastHint:"Un puro del que solo tienes uno.",clear:"Borrar respuestas",surprise:"Sorpr\xE9ndeme",looking:"Buscando\u2026",surprisePick:"Elecci\xF3n sorpresa",fit:{one:"1 puro encaja",other:"{count} puros encajan"},ofTotal:"de {total}",anotherSurprise:"Otra sorpresa",startOver:"Empezar de nuevo",another:"Otro",nothingInStock:"No hay nada en existencia para elegir.",addPurchase:"Agregar compra",drop:"Quitar \u201C{text}\u201D",sticksLeft:{one:"queda {count} puro",other:"quedan {count} puros"},here:"({count} aqu\xED)",lastSmoked:"fumado por \xFAltima vez el {date}",cigarPage:"P\xE1gina del puro",smokeThis:"Fumar este"},No=[];var Ro={inHumidor:"En el humidor",outsideShelf:"Fuera de los estantes",shelfScope:"Estante {shelf}",wholeHumidor:"Todo el humidor",today:"hoy",actionSmoked:"Fumado",actionGivenAway:"Regalado",actionMoved:"Movido",actionWrittenOff:"Perdido o da\xF1ado",actionMovedHere:"Movido aqu\xED",actionStillHere:"Sigue aqu\xED",actionQuantity:"Se compr\xF3 m\xE1s",reasonLost:"Perdido",reasonDamaged:"Da\xF1ado",reasonUnknown:"Desconocido",reasonLostInline:"perdido",reasonDamagedInline:"da\xF1ado",reasonUnknownInline:"desconocido",pastCounts:"Inventarios anteriores",found:"encontrado",rowsChecked:{one:"{count} fila revisada",other:"{count} filas revisadas"},openSince:"Inventario abierto desde {ago}",lastCounted:"\xDAltimo inventario: {ago}",lastCountedShelf:"\xDAltimo inventario: {ago} ({shelf})",neverCounted:"Nunca contado",resumeCount:"Continuar inventario",count:"Contar",startIntro:"Cuenta lo que hay de verdad, estante por estante. Nada cambia hasta que lo apliques.",openProgress:"{done} de {total} contadas",openNotice:"Hay un inventario abierto ({scope}, iniciado {ago}).",resume:"Continuar",noCounts:"A\xFAn no hay inventarios.",undone:"Deshecho",offChip:"{count} de diferencia",allMatched:"Todo coincidi\xF3",undoCount:"Deshacer este inventario",undoConfirm:"\xBFDeshacer este inventario? Cada puro que cambi\xF3 vuelve a como estaba antes.",movedInThisCount:"movido aqu\xED en este inventario: {count}",partSmoked:"Fumado sin rese\xF1a: {sticks}",partSmokedOn:"Fumado sin rese\xF1a, {on}: {sticks}",partGivenAway:"Regalado: {sticks}",partGivenAwayTo:"Regalado a {to}: {sticks}",partWrittenOff:"Dado de baja ({reason}): {sticks}",partMoved:"Movido a {where}: {sticks}",anotherHumidor:"otro humidor",partMovedHere:"Movido aqu\xED desde {where}: {sticks}",elsewhere:"otro lugar",partStillHereSmoked:"Sigue aqu\xED, ya no como fumado: {sticks}",partStillHereGivenAway:"Sigue aqu\xED, ya no como regalado: {sticks}",partStillHereWrittenOff:"Sigue aqu\xED, ya no como perdido o da\xF1ado: {sticks}",partStillHere:"Sigue aqu\xED: {sticks}",partQuantity:"{sticks} m\xE1s de lo que dec\xEDa la compra; cantidad aumentada",backToHumidors:"Volver a los humidores",finished:"Este inventario est\xE1 terminado.",humidorGone:"El humidor de este inventario ya no existe.",discard:"Descartar inventario",discardConfirm:"\xBFDescartar este inventario? Nada cambi\xF3 en las existencias.",leaveForLater:"Dejar para despu\xE9s",changedTitle:"Las existencias cambiaron desde que empezaste",changedText:"Estos se fumaron, movieron o agregaron mientras el inventario estaba abierto. Cu\xE9ntalos de nuevo antes de aplicar.",countAgain:"Contar estos de nuevo",stepOf:"{n} de {total}",rowsCounted:"{done} de {total} filas contadas",nothingListed:"Vitola no tiene nada registrado aqu\xED. Lo que encuentres, agr\xE9galo abajo.",allCorrect:"Todo correcto aqu\xED",addFound:"Agregar un puro encontrado",next:"Siguiente",review:"Revisar",expected:"se esperaban {expected}",correct:"Correcto",counted:"Contado",oneFewer:"Uno menos",oneMore:"Uno m\xE1s",findCigar:"Buscar un puro",elsewhereCount:"{count} en otro lugar",noneInStock:"ninguno en existencia",notInVitola:"\xBFNo est\xE1 en Vitola?",addPurchase:"Agregar compra",putItOn:"\u2014 ponlo en {spot}; el inventario lo pedir\xE1 de nuevo.",started:"iniciado {ago}",rowsTotal:{one:"{count} fila",other:"{count} filas"},differences:{one:"{count} diferencia",other:"{count} diferencias"},uncounted:{one:"Falta contar {count} fila.",other:"Falta contar {count} filas."},goThere:"Ir all\xED",everythingMatches:"Todo coincide",matchesText:"Vitola coincide con tu conteo a mano. Al guardar se registra el inventario.",explainedTitle:"Explicado por movimientos en este inventario",movedHere:"movido aqu\xED: {count}",applyCount:"Aplicar inventario",saveCount:"Guardar inventario",expectedCounted:"se esperaban {expected}, contado {counted}",missing:"faltante de {count}",extra:"sobrante de {count}",whatHappened:"\xBFQu\xE9 pas\xF3 con ellos?",whereFrom:"\xBFDe d\xF3nde salieron?",reasonsCover:"Los motivos cubren {total} de {count}.",split:"Repartir con otro motivo",sticksLabel:"Puros",stickUnit:{one:"puro",other:"puros"},smokedOn:"Fumado el (opcional)",smokedNote:"Cuenta como fumado; no se crea ninguna rese\xF1a.",givenTo:"Para (opcional)",givenOn:"El (opcional)",noticedOn:"Se not\xF3 el (opcional)",writtenOffNote:"Dado de baja: sigue comprado y pagado, nunca cuenta como fumado.",purchase:"Compra",quantityNote:"Su cantidad sube. El total pagado se mantiene, as\xED que el precio por puro baja.",bought:"compra de {count}",inThisCount:"{where} (en este inventario)",movedTo:"Movido a",pickWhere:"Elegir d\xF3nde",countThereToo:"Cu\xE9ntalos all\xED tambi\xE9n; as\xED esa fila no necesita motivo.",there:"{count} all\xED",noStockElsewhere:'Este puro no tiene existencias en ning\xFAn otro lugar. Elige "Sigue aqu\xED" o "Se compr\xF3 m\xE1s".',cameFrom:"Vino de",shortInCount:"{spot} (faltante de {count} en este inventario)",noTakeBack:"Ning\xFAn puro igual est\xE1 marcado como fumado, regalado o dado de baja que se pueda recuperar.",markedAs:"Estaba marcado como",takeBackOption:"{label} ({count})",pickOne:"Elige uno.",reviewStays:"Una fumada que tiene rese\xF1a sigue como fumada.",doneApplied:"Inventario aplicado",doneSaved:"Inventario guardado",doneFixed:{one:"{rows}, {count} diferencia corregida.",other:"{rows}, {count} diferencias corregidas."},doneMatched:"{rows}, todo coincidi\xF3.",doneMatches:"{name} ahora coincide con tu conteo a mano."},Fo=["takeBackOption"];var Oo={scale100:"100 puntos",scale10:"10 puntos",scale5:"5 estrellas",importUndoConfirm:"\xBFQuitar todo lo que agreg\xF3 esta importaci\xF3n?",importTitle:"Importar",importFrom:"Desde My Humidor",importFromCsv:"Desde un archivo CSV",importText:"Agrega puros, existencias y rese\xF1as desde un archivo CSV (una hoja de c\xE1lculo, otra app o la propia exportaci\xF3n de Vitola) o una copia de seguridad de My Humidor. No se sobrescribe nada de lo que ya est\xE1 en Vitola.",importSourceCsv:"Archivo CSV",importSourceMyHumidor:"My Humidor",importCounts:"{cigars} puros distintos, {sticks} puros, {reviews} rese\xF1as",undone:"Deshecho",undo:"Deshacer",scoreTitle:"Puntuaci\xF3n",scoreText:"Cambiar la escala convierte todas las puntuaciones; no se pierde nada.",restTitle:"Reposo despu\xE9s del env\xEDo",restGoal:"Meta de reposo predeterminada",restText:'Las compras nuevas reciben esta meta de reposo, salvo que su puro tenga la suya. Cada compra aparece como fresco, en reposo o listo, y Home Assistant recibe un evento "listo para fumar" cuando se alcanza la meta.',smokeByTitle:"Fumar antes de",smokeWithin:"Plazo predeterminado para fumar, una vez listo",smokeByText:'Las compras nuevas reciben esta ventana, salvo que su puro tenga la suya. Cerca del final, una compra aparece como "ventana por cerrar" y luego "fuera de ventana", y Home Assistant recibe un evento "ventana por cerrar". Ritmo y Estad\xEDsticas te ayudan a fumarlos a tiempo.',weatherHomeTitle:"Tiempo en casa",weatherEntity:"Entidad del tiempo",weatherHomeText:"Se usa para las fumadas en exterior en casa: temperatura, humedad, viento, r\xE1fagas y el tiempo en ese momento.",weatherAwayTitle:"Tiempo fuera de casa",weatherAwayCheck:"Consultar el tiempo para las fumadas en exterior fuera de casa",weatherAwayText:"Env\xEDa las coordenadas del lugar (redondeadas a cerca de 1 km) y la hora de la fumada a Open-Meteo (open-meteo.com), un servicio meteorol\xF3gico gratuito, que devuelve la temperatura, la humedad, el viento y el tiempo de esa hora. Solo para lugares fuera de casa con coordenadas; no se env\xEDa nada mientras esto est\xE9 desactivado. Datos del tiempo de Open-Meteo.com, CC BY 4.0.",calendarTitle:"Calendario",calendarCheck:"Mostrar las fumadas en el calendario de Vitola",calendarText:"El calendario de Vitola siempre muestra cu\xE1ndo las compras est\xE1n listas para fumar y cu\xE1ndo toca la humidificaci\xF3n. Con esto activado, tambi\xE9n muestra cada fumada del diario, con su puntuaci\xF3n. Cualquiera que pueda ver el calendario las ve.",labelsTitle:"Etiquetas y etiquetas NFC",suppliesTitle:"Insumos",suppliesText:"Sobres de humedad, perlas, butano y lo dem\xE1s, contados, con un aviso cuando alguno est\xE1 por agotarse.",open:"Abrir",labelsText:"Imprime etiquetas QR para humidores, estantes y cajas, y vinc\xFAlales las etiquetas NFC de Home Assistant.",placesTitle:"Lugares",addPlace:"Agregar lugar",placeSensors:{one:"{count} sensor",other:"{count} sensores"},placeHome:"en casa",placeAway:"fuera de casa",exportTitle:"Exportar",exportText:"Todo en un solo zip (para guardarlo o pasarlo a otro Home Assistant), o como hojas de c\xE1lculo.",exportZip:"Todo con fotos",exportNoPhotos:"Sin fotos",exportStock:"Existencias (CSV)",exportJournal:"Diario (CSV)",printList:"Imprimir lista",flavorsTitle:"Tus sabores",flavorsText:'Se agregan a la rueda de sabores en "Tuyos".',removeFlavor:"Quitar {tag}",flavorPlaceholder:"p. ej., establo"},Do=["importSourceMyHumidor"];var Bo={noneLeft:"No queda ninguno",alreadyStock:"{cigar} ya tiene puros en Vitola",alreadyReview:"Ya hay en Vitola una rese\xF1a de este puro del mismo d\xEDa",fillShape:"formato {value}",fillVitolaName:"nombre de vitola {value}",fillLength:"largo {value}",fillRing:"cepo {value}",fillStrength:"fortaleza {value}",fillPhoto:"una foto",fillCapacity:"capacidad {value}",fillsIn:"Completa: {list}",nothingChanges:"No cambia nada en \xE9l.",sending:"Enviando la copia de seguridad\u2026 {pct}%",pickTitle:"Elige la copia de seguridad",pickBefore:"En My Humidor, haz una copia de seguridad con fotos y gu\xE1rdala en Archivos. Luego elige",pickAll:"todos",pickMiddle:"sus archivos aqu\xED: el archivo de metadatos y cada archivo de fragmento",pickAfter:", o un zip con ellos.",pickNote:"No se guarda nada hasta que revises la vista previa y presiones Importar. Los puros, rese\xF1as y humidores que ya est\xE1n en Vitola nunca se sobrescriben: solo se completan los campos vac\xEDos.",chooseFiles:"Elegir archivos",humidorsTitle:"Humidores",humidorsText:"Cada caja de My Humidor es su propio humidor. Env\xEDala a uno nuevo o a uno que ya tengas.",boxSize:{one:"{count} puro",other:"{count} puros"},goesTo:"Va a",newHumidor:"Humidor nuevo \u201C{name}\u201D",shelf:"Estante",noShelf:"Sin estante",cigarsTitle:"Puros",cigarsText:"My Humidor guarda el nombre como un solo texto. Revisa la marca y la l\xEDnea, o elige el puro si ya est\xE1 en Vitola.",cigar:"Puro",newCigar:"Puro nuevo",brand:"Marca",line:"L\xEDnea",vitolaName:"Nombre de vitola",shape:"Formato",ring:"cepo {value}",tickSome:"Marca abajo algunas existencias o fumadas.",stockTitle:"Existencias",rows:{one:"{count} fila",other:"{count} filas"},stockText:"La cantidad es lo que queda ahora; My Humidor no guarda cu\xE1ntos se compraron. Los precios son por puro.",currency:"Moneda",restGoal:"meta de reposo {goal}",smokeWithin:"fumar dentro de {span}",photo:"foto",smokesTitle:"Fumadas",reviewsCount:{one:"{count} rese\xF1a",other:"{count} rese\xF1as"},smokesText:"Las puntuaciones pasan de 5 estrellas a 100 puntos. Las dem\xE1s valoraciones se guardan como texto en el resumen.",adds:"Agrega {cigars}, {purchases} ({sticks}) y {reviews}.",newCigars:{one:"{count} puro nuevo",other:"{count} puros nuevos"},purchases:{one:"{count} compra",other:"{count} compras"},reviews:{one:"{count} rese\xF1a",other:"{count} rese\xF1as"},undoHint:"Puedes deshacerla desde Configuraci\xF3n mientras no se haya usado nada de lo importado.",importing:"Importando\u2026",import:"Importar",needBrand:"Cada puro nuevo necesita una marca.",imported:"Importado",humidors:{one:"{count} humidor",other:"{count} humidores"},cigars:{one:"{count} puro",other:"{count} puros"},sticksAll:{one:"{count} puro",other:"{count} puros"},photos:{one:"{count} foto",other:"{count} fotos"},done:"{cigars}, {purchases} ({sticks}), {reviews} y {photos}",fieldsFilled:{one:"; {count} campo vac\xEDo completado",other:"; {count} campos vac\xEDos completados"},photosSkipped:{one:"{count} foto no se pudo leer y qued\xF3 fuera.",other:"{count} fotos no se pudieron leer y quedaron fuera."},undoImport:"Deshacer importaci\xF3n",goToHumidors:"Ir a los humidores"},jo=[];var qo={pickTitle:"Elige el archivo CSV",pickText:"Una lista de existencias o un diario de fumadas de una hoja de c\xE1lculo, de otra app o de la propia exportaci\xF3n de Vitola. Un archivo a la vez: existencias o diario. Despu\xE9s revisas qu\xE9 columna es cu\xE1l.",pickExcel:"Desde Excel o Numbers, primero guarda la hoja como CSV (sirven tanto la coma como el punto y coma).",chooseFile:"Elegir archivo",tooBig:"El archivo es demasiado grande ({mb} MB como m\xE1ximo). Div\xEDdelo en archivos m\xE1s peque\xF1os.",reading:"Leyendo el archivo\u2026",rereading:"Leyendo el archivo de nuevo\u2026",fileTitle:"El archivo",fileFacts:{one:"{count} fila \xB7 {delimiter} \xB7 {encoding}",other:"{count} filas \xB7 {delimiter} \xB7 {encoding}"},comma:"separado por comas",semicolon:"separado por punto y coma",tab:"separado por tabulaciones",kind:"Qu\xE9 contiene",kindStock:"Existencias (puros que tienes)",kindJournal:"Diario (fumadas)",decimal:"Decimales",decimalDot:"12.50",decimalComma:"12,50",dateOrder:"Fechas",ymd:"A\xF1o-mes-d\xEDa",dmy:"D\xEDa.mes.a\xF1o",mdy:"Mes/d\xEDa/a\xF1o",lengthUnit:"Largo en",lengthAuto:"Adivinar por valor",inches:"Pulgadas",mm:"Mil\xEDmetros",scoreScale:"Puntuaciones sobre",scaleAuto:"Adivinar por el archivo",goalUnit:"Meta de reposo en",days:"D\xEDas",weeks:"Semanas",months:"Meses",columnsTitle:"Columnas",columnsTextStock:"Qu\xE9 columna contiene qu\xE9, adivinado por los encabezados. Solo hace falta la marca; sin columna de cantidad, cada fila es un puro.",columnsTextJournal:"Qu\xE9 columna contiene qu\xE9, adivinado por los encabezados. Solo hace falta la marca.",example:"p. ej. {value}",humidorsTextOne:"El archivo no dice d\xF3nde est\xE1n los puros. Elige un humidor, o crea uno nuevo.",humidorsText:"Cada humidor nombrado en el archivo va a uno que tienes o a uno nuevo. El estante de una fila se usa cuando el humidor tiene un estante con ese nombre.",newHumidor:"Humidor nuevo",humidorName:"Nombre",defaultHumidor:"Importado",otherShelf:"Estante para las dem\xE1s filas",newShelves:"Recibe los estantes {list}.",shelvesNotThere:"No son estantes de este humidor: {list}. Esas filas van al estante de arriba.",needHumidorName:"Un humidor nuevo necesita un nombre.",cigarsText:"Las filas con la misma marca, l\xEDnea y nombre de vitola son un solo puro. Si ya tienes uno, queda elegido; revisa el resto.",fillWrapper:"capa {value}",fillCountry:"pa\xEDs {value}",fillPublished:"calificaci\xF3n publicada {value}",tickSome:"Marca algunas filas abajo.",tickAll:"Marcar todas",untickAll:"Desmarcar todas",stockText:"Cada fila se vuelve una compra de sus puros. Las filas de un puro del que ya tienes existencias empiezan desmarcadas.",journalText:"Cada fila se vuelve una rese\xF1a, sin descontar de las existencias. Una fumada sin hora queda al mediod\xEDa.",rowName:"Fila {line}: {name}",score:"{score} puntos",dropped:"{field} \u201C{value}\u201D",leftOut:"Se omiti\xF3, no se pudo leer: {list}",moreRows:{one:"\u2026y {count} fila m\xE1s, importada como marcada.",other:"\u2026y {count} filas m\xE1s, importadas como marcadas."},error_no_brand:"Sin marca",error_none_left:"No queda ninguno",error_bad_quantity:"La cantidad no es un n\xFAmero entero",addsStock:"Agrega {cigars}, {purchases} ({sticks}).",addsJournal:"Agrega {cigars} y {reviews}.",newStores:"Tiendas nuevas: {list}.",newPlaces:"Lugares nuevos: {list}.",doneStock:"{cigars} y {purchases} ({sticks})",doneJournal:"{cigars} y {reviews}",goToJournal:"Ir al diario",field_name:"Nombre del puro (marca y l\xEDnea juntas)",field_brand:"Marca",field_line:"L\xEDnea",field_vitola_name:"Nombre de vitola",field_shape:"Formato",field_size:"Tama\xF1o (largo \xD7 cepo)",field_length:"Largo",field_ring:"Cepo",field_wrapper:"Capa",field_country:"Pa\xEDs",field_strength:"Fortaleza",field_published_rating:"Calificaci\xF3n publicada",field_quantity:"Puros",field_price_each:"Precio por puro",field_price_total:"Precio total",field_currency:"Moneda",field_bought_on:"Fecha de compra",field_into_humidor_on:"Fecha de entrada al humidor",field_store:"Tienda",field_humidor:"Humidor",field_shelf:"Estante",field_box_code:"C\xF3digo de la caja",field_box_date:"Fecha de la caja",field_aging_goal:"Meta de reposo",field_aging_goal_unit:"Unidad de la meta de reposo",field_smoke_by:"Fumar antes de (fecha)",field_smoke_window:"Fumar en un plazo de",field_smoke_window_unit:"Unidad del plazo para fumar",field_notes:"Notas",field_smoked_at:"Fecha de la fumada",field_score:"Puntuaci\xF3n",field_score_scale:"Escala de puntuaci\xF3n",field_duration:"Minutos",field_drink:"Bebida",field_place:"Lugar",field_would_buy_again:"Volver a comprar",field_favorite:"Favorito",field_first_third:"Primer tercio",field_second_third:"Segundo tercio",field_final_third:"\xDAltimo tercio"},Vo=["decimalDot","decimalComma","dropped","field_humidor"];var zo={sizeSmall:"Peque\xF1a 40\xD725 mm",sizeMedium:"Mediana 60\xD735 mm",sizeLarge:"Grande 90\xD750 mm",styleApp:"Aplicaci\xF3n de Home Assistant",styleWeb:"Direcci\xF3n web",tagsError:"No se pudieron leer las etiquetas NFC de Home Assistant: {error}",printTitle:"Etiquetas de Vitola",copyFailed:"No se pudo copiar; selecciona el enlace y c\xF3pialo a mano.",qrTitle:"Etiquetas QR",qrText:"Pega una etiqueta en un humidor, un estante o una caja. Al escanearla con un tel\xE9fono se abre ese lugar en Vitola; nunca cambia tus existencias. Una etiqueta solo contiene un enlace (sin contrase\xF1a ni token), y para abrirlo igual hace falta tu inicio de sesi\xF3n de Home Assistant.",codeOpens:"El c\xF3digo abre",appText:"La aplicaci\xF3n de Home Assistant en el tel\xE9fono, en casa o fuera. Funciona en iPhone y Android donde la aplicaci\xF3n est\xE9 configurada (con varios servidores, la aplicaci\xF3n pregunta cu\xE1l). Un tel\xE9fono sin la aplicaci\xF3n no puede abrirlo.",address:"Direcci\xF3n",webText:"Se abre en cualquier navegador o aplicaci\xF3n de c\xE1mara, pero solo donde esa direcci\xF3n funciona: una direcci\xF3n interna de tu casa solo funciona en casa. Usa la URL externa (o la aplicaci\xF3n) para las etiquetas que escanees fuera de casa.",size:"Tama\xF1o",whatToLabel:"Qu\xE9 etiquetar",none:"Ninguno",all:"Todos",addHumidorFirst:"Primero agrega un humidor.",count:{one:"{count} etiqueta",other:"{count} etiquetas"},print:"Imprimir",previewText:"Toca una etiqueta para verla en grande, guardarla como imagen o copiar su enlace. Imprimir usa el cuadro de impresi\xF3n del navegador; corta por las l\xEDneas punteadas.",theHumidor:"El humidor",shelf:"Estante: {shelf}",box:"Caja: {name}",cigar:"Puro: {name}",deletedWord:"eliminado",deleted:"(eliminado)",thisCodeOpens:"Este c\xF3digo abre:",saveImage:"Guardar imagen",copied:"Copiado",copyLink:"Copiar enlace",nfcWrite:"El enlace tambi\xE9n se puede escribir en una etiqueta NFC con cualquier aplicaci\xF3n para escribir NFC.",nfcTitle:"Etiquetas NFC",noTagIntegration:"La integraci\xF3n Etiquetas de Home Assistant no est\xE1 cargada aqu\xED, as\xED que no se pueden vincular etiquetas NFC. Viene con la configuraci\xF3n predeterminada de Home Assistant.",nfcText:"Escribe una etiqueta NFC con la aplicaci\xF3n de Home Assistant (Configuraci\xF3n \u2192 Etiquetas \u2192 Agregar etiqueta \u2192 Escribir) y luego vinc\xFAlala aqu\xED. Cuando se escanea, Vitola emite \u201CEtiqueta NFC escaneada\u201D en su evento de actividad (para automatizaciones) y, si lo dejas activado, env\xEDa al tel\xE9fono que la escane\xF3 una notificaci\xF3n que abre la p\xE1gina. Un escaneo por s\xED solo nunca abre una p\xE1gina: eso depende del tel\xE9fono, consulta el README.",loadingTags:"Cargando etiquetas NFC\u2026",noTags:"A\xFAn no hay etiquetas NFC.",notLinked:"Sin vincular",notify:"Enviar al tel\xE9fono que la escanee una notificaci\xF3n que abre la p\xE1gina"},Wo=[];var Uo={name:"Nombre *",namePlaceholder:"La terraza",atHome:"En casa",sensors:"Sensores",sensorsText:"Se leen a la hora de cada fumada aqu\xED.",sensorsIndoor:"En interior solo se usan estos.",sensorsOutdoor:"En exterior tienen prioridad sobre la entidad del tiempo elegida en la configuraci\xF3n de Vitola.",location:"Ubicaci\xF3n",locationText:'Opcional. Con "Tiempo fuera de casa" activado en la configuraci\xF3n de Vitola, las fumadas en exterior aqu\xED reciben el tiempo de Open-Meteo para estas coordenadas. En una app de mapas, mant\xE9n presionado el punto para copiarlas.',latitude:"Latitud",longitude:"Longitud",notes:"Notas",usedBy:{one:"{count} rese\xF1a se fum\xF3 aqu\xED",other:"{count} rese\xF1as se fumaron aqu\xED"},add:"Agregar lugar",needName:"Ponle un nombre.",deleteConfirm:"\xBFEliminar {name}?"},Go=[];var Ko={tapColumn:"Toca una columna para verla",tapPoint:"Toca un punto para verlo",tapDot:"Toca un punto para verlo",tapDotValue:"Toca un punto para verlo; m\xE1s arriba y a la izquierda es mejor relaci\xF3n calidad-precio",period12m:"\xDAltimos 12 meses",publishedTitle:"T\xFA y las calificaciones publicadas",publishedSub:"La puntuaci\xF3n de una revista frente a tu promedio para el puro en este per\xEDodo, la mayor diferencia primero.",publishedUnder:"En promedio los punt\xFAas {points} puntos por debajo de las calificaciones.",publishedOver:"En promedio los punt\xFAas {points} puntos por encima de las calificaciones.",publishedSame:"En promedio los punt\xFAas igual que las calificaciones.",publishedRating:"Publicada",publishedYours:"Tuya",periodYear:"Este a\xF1o",periodAll:"Todo",groupBrand:"Marca",groupCountry:"Pa\xEDs",groupWrapper:"Capa",groupStrength:"Fortaleza",groupShape:"Formato",rest0Short:"<1 m",rest1Short:"1\u20133 m",rest2Short:"3\u20136 m",rest3Short:"6\u201312 m",rest4Short:"1\u20132 a",rest5Short:"2+ a",rest0:"< 1 mes",rest1:"1\u20133 meses",rest2:"3\u20136 meses",rest3:"6\u201312 meses",rest4:"1\u20132 a\xF1os",rest5:"2+ a\xF1os",years:"{count} a\xF1os",months:"{count} meses",weeks:"{count} semanas",days:{one:"{count} d\xEDa",other:"{count} d\xEDas"},daysShort:"{count} d",smokes:{one:"{count} fumada",other:"{count} fumadas"},readout:"{when}: {value}",nothingYet:"Nada todav\xEDa.",showFewer:"Mostrar menos",showAll:"Mostrar los {count}",emptyTitle:"Todav\xEDa no hay nada que contar",emptyText:"Las estad\xEDsticas se llenan a medida que agregas compras y registras fumadas.",goToHumidors:"Ir a los humidores",currency:"Moneda",collection:"Colecci\xF3n",collectionSub:"En tus humidores ahora, a precio de compra",tileSticks:"Puros",tileCigars:"Puros distintos",tileValue:"Valor",tileValueSticks:"Valor, {sticks}",unpricedSticks:{one:"{count} puro sin precio.",other:"{count} puros sin precio."},valueIn:"Valor ({currency})",noSticks:"No hay puros en tus humidores.",noScores:"sin puntuaciones",average:"promedio {score}",smoking:"Fumadas",tileSmokes:"Fumadas",tileAverageScore:"Puntuaci\xF3n promedio",tileFromHumidors:"De tus humidores",tileElsewhere:"De otro lado",smokesPerMonth:"Fumadas por mes",smokesPerYear:"Fumadas por a\xF1o",scorePerMonth:"Puntuaci\xF3n promedio por mes",scorePerYear:"Puntuaci\xF3n promedio por a\xF1o",places:"Lugares",removedPlace:"Lugar eliminado",noPlace:"Sin lugar",indoorOutdoor:"Interior o exterior",pairings:"Maridajes",noSmokes:"No hay fumadas en este per\xEDodo.",taste:"Gusto",flavorsTitle:"Los sabores que m\xE1s anotaste",flavorsSub:"En {smokes} con sabores",noFlavors:"No hay sabores anotados en este per\xEDodo.",scoreBy:"Puntuaci\xF3n promedio por",noScored:"No hay fumadas con puntuaci\xF3n en este per\xEDodo.",money:"Dinero",atPurchasePrice:"A precio de compra",atPurchasePriceIn:"A precio de compra, en {currency}",tileSpent:"Gastado",tileSticksBought:"Puros comprados",tilePerStick:"Por puro",spendPerMonth:"Gasto por mes",spendPerYear:"Gasto por a\xF1o",noPriced:"No hay compras con precio en este per\xEDodo.",unpricedPurchases:{one:"{count} compra sin precio qued\xF3 fuera.",other:"{count} compras sin precio quedaron fuera."},bestValue:"Mejor relaci\xF3n calidad-precio",bestValueSub:"Puntuaci\xF3n promedio frente al precio por puro; la lista se ordena por puntuaci\xF3n en relaci\xF3n con el precio.",bestDot:"{cigar}: {score} por {price}",bestValueEmpty:"Punt\xFAa una fumada de un puro que hayas pagado para verlo aqu\xED.",noScoredSmokes:"sin fumadas con puntuaci\xF3n",averageFrom:"promedio {score} de {smokes}",aging:"A\xF1ejamiento",restedTitle:"Cu\xE1nto han reposado tus puros",median:"La mitad ha reposado {median} o m\xE1s; el m\xE1s antiguo, {oldest}.",scoreByRest:"Puntuaci\xF3n seg\xFAn el reposo al fumar",scoreByRestSub:"Fumadas de tus humidores, seg\xFAn cu\xE1nto hab\xEDa reposado el puro",eachSmoke:"Cada fumada: puntuaci\xF3n frente a d\xEDas de reposo",afterDays:"{cigar}: {score} despu\xE9s de {days}",noScoredFromHumidors:"No hay fumadas con puntuaci\xF3n de tus humidores en este per\xEDodo."},Yo=["readout","daysShort"];var Qo={left:"Alcanza para aproximadamente {span} a tu ritmo",none:"No has fumado de tus humidores en los \xFAltimos 12 meses, as\xED que a\xFAn no hay ritmo",smokeFirstTitle:"Fuma estos primero",smokeFirstEmpty:"Nada est\xE1 cerca del final de su ventana ni lleva mucho m\xE1s reposo del que acostumbras.",runningOutTitle:"Por agotarse",runningOutEmpty:"Nada de lo que punt\xFAas alto est\xE1 por agotarse.",sticksLeft:{one:"queda {count}",other:"quedan {count}"},windowEnded:"La ventana termin\xF3 el {date}",smokeBy:"Fumar antes del {date}",restedBeyond:"{rested} de reposo; sueles fumarlo con {usual}",atPace:"aproximadamente {span} a tu ritmo",lowMark:"en su marca de pocas existencias",youScore:"le das {score}",more:{one:"{count} m\xE1s",other:"{count} m\xE1s"}},Jo=[];var Zo={title:"Restaurar desde un zip de Vitola",restored:"Restaurado el {when}.",restoredFrom:"Restaurado el {when} desde una exportaci\xF3n hecha el {exported}.",restoredBy:"Restaurado el {when} por Vitola {version}.",restoredFromBy:"Restaurado el {when} desde una exportaci\xF3n hecha el {exported} por Vitola {version}.",notEmpty:"La restauraci\xF3n solo se hace en un Vitola vac\xEDo, as\xED que aqu\xED no se sobrescribe nada. Este tiene {reasons}. En un Home Assistant nuevo est\xE1 vac\xEDo hasta que agregues algo; para empezar de cero, elimina eso primero.",pickText:"Recupera un zip hecho con Exportar: para mudarte a un Home Assistant nuevo o para empezar de cero. Ves lo que contiene antes de que se guarde algo, y luego entra todo de una vez, o nada.",pickZip:"Elegir el zip",migrated:"Hecho por un Vitola anterior (esquema {schema}); se actualiza al entrar.",smokesClosed:{one:"{count} fumada que segu\xEDa en curso cuando se hizo el zip se guardar\xE1 como rese\xF1a, cerrada como Vitola cierra una que qued\xF3 abierta.",other:"{count} fumadas que segu\xEDan en curso cuando se hizo el zip se guardar\xE1n como rese\xF1as, cerradas como Vitola cierra una que qued\xF3 abierta."},photosDropped:{one:"{count} foto no est\xE1 en el zip (\xBFuna exportaci\xF3n sin fotos?), as\xED que se omite.",other:"{count} fotos no est\xE1n en el zip (\xBFuna exportaci\xF3n sin fotos?), as\xED que se omiten."},thumbnailsMade:{one:"{count} miniatura faltante se volver\xE1 a crear.",other:"{count} miniaturas faltantes se volver\xE1n a crear."},filesIgnored:{one:"{count} archivo del zip no pertenece a nada y se omite.",other:"{count} archivos del zip no pertenecen a nada y se omiten."},photosAttached:{one:"{count} foto de recibo o de caja que un Vitola anterior dej\xF3 suelta se guardar\xE1 con su compra.",other:"{count} fotos de recibo o de caja que un Vitola anterior dej\xF3 sueltas se guardar\xE1n con sus compras."},linkCleared:"{link} se borra.",settingsLinkGone:"{link}: el v\xEDnculo se conserva y aparece como no encontrado hasta que vuelvas a vincular la etiqueta NFC.",exported:"Exportado el {when}.",exportedBy:"Exportado el {when} por Vitola {version}.",anExport:"Una exportaci\xF3n.",anExportBy:"Una exportaci\xF3n de Vitola {version}.",sticksInStock:{one:"{count} puro en existencia",other:"{count} puros en existencia"},yourSettings:"tu configuraci\xF3n",notFoundTitle:"No se encontraron aqu\xED, rev\xEDsalos",notFoundText:"Estos sensores y entidades se conservan como estaban, pero este Home Assistant no tiene ninguno con ese nombre. Elige los correctos despu\xE9s.",peopleTitle:"Personas del otro Home Assistant",peopleText:"Las rese\xF1as y los registros hechos por usuarios que no est\xE1n en este Home Assistant aparecen como de una persona desconocida. Marca los que eran tuyos para que pasen a ser tuyos.",personWasMe:{one:"La persona {n}, con {count} registro, era yo",other:"La persona {n}, con {count} registros, era yo"},thePersonWasMe:{one:"La persona con {count} registro era yo",other:"La persona con {count} registros era yo"},noUndo:"No se guarda nada hasta que presiones Restaurar. No se puede deshacer: para volver atr\xE1s, empieza de cero con un Vitola vac\xEDo.",restoring:"Restaurando\u2026",restore:"Restaurar",sending:"Enviando el zip\u2026 {pct}%",checking:"Revisando cada registro y cada foto\u2026",refused:"Este zip no se puede restaurar. No se guard\xF3 nada.",pickAnother:"Elegir otro zip",done:"Restaurado. Todo lo del zip ya est\xE1 en Vitola."},Xo=[];var el={groupingLocation:"D\xF3nde est\xE1",groupingBrand:"Por marca",groupingMenu:"Men\xFA",helpLocation:"Por humidor, estante y compartimento: una lista para la puerta del humidor.",helpBrand:"Todos los puros por marca, est\xE9n donde est\xE9n: la lista maestra de un coleccionista.",helpMenu:"Marca, puro, tama\xF1o, fortaleza y tu puntuaci\xF3n, para d\xE1rsela a un invitado. Sin precios, cantidades ni lugares.",titleLocation:"Qu\xE9 hay en el humidor",titleBrand:"Colecci\xF3n",titleMenu:"Men\xFA de puros",colCigar:"Puro",colSize:"Tama\xF1o",colWrapper:"Capa",colStrength:"Fortaleza",colCount:"Cantidad",colLocation:"Ubicaci\xF3n",colDateIn:"Desde",colRested:"Reposo",colPrice:"Por puro",colScore:"Mi puntuaci\xF3n",style:"Estilo",humidors:"Humidores",columns:"Columnas",thumbnails:"Miniaturas",prices:"Precios (por puro, y el valor en los totales)",heading:"Encabezado",title:"T\xEDtulo",dateLine:"La fecha de hoy debajo del t\xEDtulo",print:"Imprimir",shareFile:"Compartir archivo\u2026",saveFile:"Guardar como archivo",appIos:"La app de Home Assistant no puede imprimir. Comparte o guarda el archivo y \xE1brelo en Safari (o Archivos) para imprimirlo o guardarlo como PDF; o abre Vitola en el navegador de tu tel\xE9fono e imprime desde ah\xED.",appAndroid:"La app de Home Assistant no puede imprimir. Guarda el archivo y \xE1brelo en Chrome para imprimirlo o guardarlo como PDF; o abre Vitola en el navegador de tu tel\xE9fono e imprime desde ah\xED.",browserHint:"El cuadro de impresi\xF3n de tu navegador tambi\xE9n puede guardarlo como PDF; elige A4 o Carta ah\xED.",madeHere:"Hecho en este dispositivo; Vitola no lo env\xEDa a ning\xFAn lado.",preview:"Vista previa de impresi\xF3n",noShelf:"Sin estante",otherBrand:"Otra",cigarKinds:{one:"{count} puro distinto",other:"{count} puros distintos"},noPrices:"Sin precios",unpriced:{one:"{count} puro sin precio",other:"{count} puros sin precio"},empty:"No hay nada en existencia.",restedYears:{one:"{count} a\xF1o",other:"{count} a\xF1os"},restedMonths:{one:"{count} mes",other:"{count} meses"},restedWeeks:{one:"{count} semana",other:"{count} semanas"},restedDays:{one:"{count} d\xEDa",other:"{count} d\xEDas"}},tl=[];var rl={shapeSquare:"Cuadrada",shapeStory:"Vertical (historia)",styleLight:"Claro",styleDark:"Oscuro",weatherPartlycloudy:"Parcialmente nublado",weatherClearNight:"Noche despejada",weatherLightningRainy:"Tormenta con lluvia",weatherSnowyRainy:"Aguanieve",weatherWindy:"Ventoso",weatherWindyVariant:"Ventoso y nublado",smokedBy:"Fumado por {name}",averageOf:"promedio de {count}",strength:"Fortaleza: {strength}",pairing:"Con {drink}",imageFailed:"No se pudo crear la imagen",photoFailed:"No se pudo cargar la foto, as\xED que la tarjeta se arma sin ella.",shareFailed:"No se pudo compartir aqu\xED ({error}). Mejor guarda la imagen.",reviewDeleted:"Esta rese\xF1a fue eliminada.",cigarDeleted:"Este puro fue eliminado.",previewAlt:"La imagen que se va a compartir",making:"Creando la imagen\u2026",share:"Compartir\u2026",saveImage:"Guardar imagen",madeHere:"Hecha en este dispositivo; Vitola no la env\xEDa a ning\xFAn lado.",holdToSave:"Tambi\xE9n puedes mantener presionada la imagen de arriba para guardarla en Fotos.",shape:"Forma",style:"Estilo",photo:"Foto",usePhoto:"Usar esta foto",noPhoto:"Sin foto",alsoShow:"Mostrar tambi\xE9n",alsoShowHelp:"Desactivados salvo que los marques: esta imagen sale de tu casa.",where:"D\xF3nde",weather:"Tiempo",smoker:"Qui\xE9n lo fum\xF3",nothingToAdd:"No hay nada m\xE1s que agregar para esta fumada.",never:"Nunca en la tarjeta: coordenadas, nombres de humidores, precios, tiendas ni notas que no sean el resumen."},il=[];var sl={heading:"Tu a\xF1o",shareHeading:"Comparte tu a\xF1o",statsLink:"Tu a\xF1o en puros",statsLinkText:"Tu {year}: fumadas, favoritos y nuevos hallazgos.",noneTitle:"Todav\xEDa no hay nada que recordar",noneText:"Tu a\xF1o muestra las fumadas que registraste en un a\xF1o calendario. Este a\xF1o se abre el 1 de diciembre; los a\xF1os anteriores, en cuanto tengan una fumada tuya.",noSmokes:"No registraste fumadas en {year}.",title:"Tu {year}",shareButton:"Compartir como imagen",tileSmokes:{one:"fumada",other:"fumadas"},tileHours:{one:"hora fumando",other:"horas fumando"},tileNewBrands:{one:"marca nueva",other:"marcas nuevas"},tileNewCountries:{one:"pa\xEDs nuevo",other:"pa\xEDses nuevos"},untimed:{one:"{count} fumada no ten\xEDa duraci\xF3n, as\xED que no cuenta en las horas.",other:"{count} fumadas no ten\xEDan duraci\xF3n, as\xED que no cuentan en las horas."},noTimes:"Ninguna de las fumadas de este a\xF1o tiene duraci\xF3n, as\xED que no hay horas que sumar.",highlights:"Lo m\xE1s destacado",topScored:"Puro con mejor puntuaci\xF3n",mostSmoked:"El m\xE1s fumado",longestRested:"El de m\xE1s reposo",favoritePlace:"Lugar favorito",busiestMonth:"Mes con m\xE1s fumadas",newBrands:"Marcas nuevas",newCountries:"Pa\xEDses nuevos",cigarScore:"{cigar} \xB7 {score}",cigarTimes:{one:"{cigar} \xB7 una vez",other:"{cigar} \xB7 {count} veces"},cigarRested:"{cigar} \xB7 {rest}",placeSmokes:{one:"{place} \xB7 {count} fumada",other:"{place} \xB7 {count} fumadas"},monthSmokes:{one:"{month} \xB7 {count} fumada",other:"{month} \xB7 {count} fumadas"},perMonth:"Fumadas por mes",monthReadout:"{month}: {smokes}",smokes:{one:"{count} fumada",other:"{count} fumadas"},topFlavors:"Sabores principales",flavorsSub:"Cu\xE1ntas fumadas tuvieron cada sabor, en cualquier tercio.",withOthers:"Con otros",togetherText:"{smokes} con otros, en {gatherings}.",gatherings:{one:"{count} reuni\xF3n",other:"{count} reuniones"},togetherSmokes:{one:"{count} fumada con otros",other:"{count} fumadas con otros"},smokedWith:"Fumaste con",someone:"Alguien",guest:"Invitado",cardKicker:"Mi a\xF1o en puros",cardKickerName:"El a\xF1o en puros de {name}",previewAlt:"Tu {year} como imagen",alsoShowHelp:"Desactivado cada vez que abres esto. Solo lo que marques va en la imagen.",tickPlace:"Lugar favorito",tickPeople:"Con qui\xE9n fumaste",tickName:"Tu nombre",never:"Nunca en la imagen: precios, tiendas, humidores, d\xF3nde est\xE1n los lugares ni notas."},al=["cigarScore","cigarRested","monthReadout"];var nl={addPurchase:"Agregar compra",editPurchase:"Editar compra",editHumidor:"Editar humidor",addHumidor:"Agregar humidor",editCigar:"Editar puro",climate:"Clima",addToWishlist:"Agregar a la lista de deseos",settings:"Configuraci\xF3n",import:"Importar desde My Humidor",importCsv:"Importar desde un archivo CSV",editPlace:"Editar lugar",addPlace:"Agregar lugar",review:"Rese\xF1a",editReview:"Editar rese\xF1a",logSmoke:"Registrar una fumada",pick:"\xBFQu\xE9 deber\xEDa fumar?",smoke:"Fumada",print:"Imprimir lista",share:"Compartir como imagen",humidor:"Humidor",box:"Caja",labels:"Etiquetas y etiquetas NFC",count:"Inventario",countHistory:"Inventarios anteriores",gathering:"Reuni\xF3n",editGathering:"Editar reuni\xF3n",addCigar:"Agregar un puro",supplies:"Insumos",addSupply:"Agregar insumo",editSupply:"Editar insumo",reviewDeleted:"Esta rese\xF1a fue eliminada.",photoTooLarge:"La foto es demasiado grande"},ol=["humidor"];var ll={emptyTitle:"Todav\xEDa no hay insumos",emptyText:"Lleva la cuenta de sobres de humedad, perlas, butano y lo dem\xE1s. Dale a uno un nivel de pocas existencias y Vitola te avisa cuando est\xE9 por agotarse; al cambiar los sobres de un humidor se pueden tomar de aqu\xED.",add:"Agregar insumo",lowCount:{one:"{count} por agotarse",other:"{count} por agotarse"},noneLow:"Nada est\xE1 por agotarse",low:"por agotarse",less:"Uno menos: {name}",more:"Uno m\xE1s: {name}",help:"Toca un insumo para cambiarlo. Cuando se cambian los sobres de un humidor, su formulario ofrece tomarlos de aqu\xED.",rh:"{rh} % HR",unitPack:{one:"{count} paquete",other:"{count} paquetes"},unitJar:{one:"{count} frasco",other:"{count} frascos"},unitCan:{one:"{count} lata",other:"{count} latas"},unitBox:{one:"{count} caja",other:"{count} cajas"},unitSheet:{one:"{count} l\xE1mina",other:"{count} l\xE1minas"},unitPiece:{one:"{count} pieza",other:"{count} piezas"},kind:"Tipo",rhLabel:"HR %",size:"Tama\xF1o",sizePlaceholder:"60 g",name:"Nombre *",namePlaceholder:"Agua destilada",packName:"Boveda {rh} %",nameMissing:"Ponle un nombre.",notANumber:"Las cantidades son n\xFAmeros enteros.",count:"Cu\xE1ntos",unit:"Unidad",threshold:"Aviso de pocas existencias en",optional:"Opcional",thresholdHelp:"Vitola te avisa cuando queden estos o menos. D\xE9jalo vac\xEDo para que nunca te avise.",note:"Nota",confirmDelete:"\xBFEliminar {name}?",gone:"Este insumo fue eliminado."},dl=["sizePlaceholder","packName"];var cl={humidors:"Humidores",journal:"Diario",wishlist:"Deseos",stats:"Estad\xEDsticas",settings:"Configuraci\xF3n"},ul=[];var hl={settingsTitle:"Lugar seg\xFAn mi ubicaci\xF3n",settingsCheck:"Sugerir d\xF3nde fumo seg\xFAn mi ubicaci\xF3n",settingsText:"Cuando empiezas o registras una fumada, Vitola lee en el historial de Home Assistant d\xF3nde estaba tu persona a esa hora y sugiere el lugar guardado en el que estabas (a menos de 300 m), o un lugar de casa si estabas en casa. Necesita una persona vinculada a tu usuario con un tel\xE9fono que informe su ubicaci\xF3n. Nada sale de tu Home Assistant, y solo se guarda el lugar que conserves.",fromLocation:"Seg\xFAn tu ubicaci\xF3n",useMyLocation:"Usar mi ubicaci\xF3n",noLocation:"Home Assistant no tiene una ubicaci\xF3n tuya en este momento."},pl=[];var ml={tapSpoke:"Toca un grupo de sabores para verlo",yourPalate:"Tu paladar",noneYours:"Ninguna de tus rese\xF1as de este periodo tiene sabores a\xFAn.",fromSmokes:{one:"De {count} fumada tuya con sabores.",other:"De {count} fumadas tuyas con sabores."},weighting:"Los sabores cuentan seg\xFAn su intensidad en cada tercio; 1.5\xD7 en las fumadas que puntuaste por encima de tu promedio, la mitad en las que quedaron por debajo.",topFlavors:"Tus sabores principales",smokes:{one:"{count} fumada",other:"{count} fumadas"},showAll:"Mostrar los {count}",showFewer:"Mostrar menos",ownTagsNote:"Los sabores que agregaste t\xFA cuentan en los sabores principales, no en el radar.",cigarProfile:"Perfil de sabores",everyone:"Todos",mine:"M\xEDos",noneMine:"Ninguna de tus rese\xF1as de este puro tiene sabores a\xFAn.",cigarFromSmokes:{one:"De {count} fumada con sabores.",other:"De {count} fumadas con sabores."},cigarWeighting:"Los sabores cuentan seg\xFAn su intensidad en cada tercio.",compareWith:"Comparar con\u2026",stopComparing:"Dejar de comparar"},gl=[];var fl={title:"M\xE1s como este",howAlike:"Parecidos por perfil de sabores (60 %) y por capa, fortaleza, pa\xEDs, formato y tama\xF1o (40 %); solo por estos \xFAltimos en los puros sin sabores rese\xF1ados.",nothingAlike:"Nada en existencia se parece mucho a este.",askPicker:"M\xE1s en \xBFQu\xE9 deber\xEDa fumar?",question:"Algo parecido a\u2026",anyCigar:"Cualquier puro",questionHint:"Los m\xE1s parecidos primero. Nunca el mismo puro."},vl=[];var _l={open:"Comparar por reposo",sub:{one:"{count} fumada, primero el reposo m\xE1s corto",other:"{count} fumadas, primero el reposo m\xE1s corto"},whose:"Fumadas de qui\xE9n",mine:"Tuyas",everyone:"Todos",tooFew:"A\xFAn no hay nada que comparar: se necesitan dos fumadas de este puro.",tooFewMine:"Para comparar se necesitan dos fumadas tuyas de este puro. Elige Todos para ver las del hogar.",restUnknown:"Reposo desconocido",restUnknownWhy:"no viene de una compra",sameDay:"fumado el d\xEDa que lleg\xF3",chartTitle:"Puntuaci\xF3n frente a reposo",chartHint:"Toca un punto para verlo",chartNeeds:"La gr\xE1fica aparece cuando tres fumadas tienen puntuaci\xF3n y un reposo conocido.",dot:"{rest} \xB7 {score} \xB7 {date}",score:"Puntuaci\xF3n",noScore:"Sin puntuaci\xF3n",smokedBy:"Fumado por",openReview:"Abrir esta rese\xF1a"},bl=["dot"];var yl={hint:"Agrega un largo y un cepo para verlo dibujado a escala.",compare:"Comparar tama\xF1os",compareWith:"Comparar con",pickCigar:"Elige un puro",aria:"Puro dibujado a escala, {length} de largo, cepo {ring}",ariaShape:"{shape} dibujado a escala, {length} de largo, cepo {ring}",inches:{one:"{count} pulgada",other:"{count} pulgadas"},millimetres:{one:"{count} mil\xEDmetro",other:"{count} mil\xEDmetros"},silhouette:"Silueta"},kl=[];var wl={title:"Calendario de fumadas",legend:"fumadas por d\xEDa; toca un d\xEDa para verlas",dayTitle:"{date}: {smokes}"},xl=["dayTitle"];var $l={note:"Puedes mirar todo y registrar tus propias fumadas. Un administrador te dej\xF3 en solo lectura para lo dem\xE1s.",form:"Un administrador te dej\xF3 en solo lectura, as\xED que esto no se puede cambiar aqu\xED. A\xFAn puedes registrar tus propias fumadas.",settingsTitle:"Qui\xE9n puede editar",settingsText:"Todos pueden editar de forma predeterminada. Un usuario de solo lectura ve todo y registra sus propias fumadas (el puro que fuma igual sale de las existencias), pero no puede cambiar humidores, puros, compras, la lista de deseos ni la configuraci\xF3n.",readOnly:"Solo lectura",admin:"Administrador \xB7 siempre puede editar",readOnlyAria:"{name} es de solo lectura"},Sl=[];var Tl={common:Dn,enum:jn,flavor:Vn,humidors:Wn,humidorForm:Gn,climate:Yn,calibration:Jn,door:Xn,box:to,card:io,cigar:ao,cigarForm:oo,purchase:co,bandScan:ho,photos:mo,aging:fo,wishlist:_o,links:yo,review:wo,reviewForm:$o,journal:To,smoke:Io,gathering:Eo,blind:Lo,pick:Mo,count:Ro,settings:Oo,importer:Bo,csvImport:qo,labels:zo,place:Uo,stats:Ko,pace:Qo,restore:Zo,print:el,share:rl,year:sl,panel:nl,nav:cl,where:hl,palate:ml,like:fl,compare:_l,scale:yl,smokeCalendar:wl,supplies:ll,access:$l},Cl={common:Bn,enum:qn,flavor:zn,humidors:Un,humidorForm:Kn,climate:Qn,calibration:Zn,door:eo,box:ro,card:so,cigar:no,cigarForm:lo,purchase:uo,bandScan:po,photos:go,aging:vo,wishlist:bo,links:ko,review:xo,reviewForm:So,journal:Co,smoke:Po,gathering:Ho,blind:Ao,pick:No,count:Fo,settings:Do,importer:jo,csvImport:Vo,labels:Wo,place:Go,stats:Yo,pace:Jo,restore:Xo,print:tl,share:il,year:al,panel:ol,nav:ul,where:pl,palate:gl,like:vl,compare:bl,scale:kl,smokeCalendar:xl,supplies:dl,access:Sl};var Il={save:"Spara",cancel:"Avbryt",delete:"Ta bort",edit:"\xC4ndra",add:"L\xE4gg till",back:"Tillbaka",close:"St\xE4ng",remove:"Ta bort",done:"Klar",retry:"F\xF6rs\xF6k igen",loading:"Laddar\u2026",saving:"Sparar\u2026",yes:"Ja",no:"Nej",none:"Ingen",notSet:"Inte angivet",unknownCigar:"Ok\xE4nd cigarr",sticks:{one:"{count} cigarr",other:"{count} cigarrer"},cigars:{one:"{count} cigarr",other:"{count} cigarrer"},ring:"ringm\xE5tt {gauge}",restingYears:"lagrad {count} \xE5r",restingMonths:"lagrad {count} m\xE5nader",restingWeeks:"lagrad {count} veckor",restingDays:{one:"lagrad 1 dag",other:"lagrad {count} dagar"},restingToday:"lagras sedan i dag",boxPressed:"boxpressad",badgePublished:"Publicerat",badgeYours:"Ert",badgeMarkPublished:"P",badgeMarkYours:"E",badgePoints:"po\xE4ng",badgeOf:"av {scale}",badgeAverage:{one:"Snitt av 1 r\xF6kning",other:"Snitt av {count} r\xF6kningar"},publishedEarlier:"Tidigare: {list}",publishedHistory:"Publicerade betyg",thirdFirst:"F\xF6rsta tredjedelen",thirdSecond:"Andra tredjedelen",thirdFinal:"Sista tredjedelen",goneAllHumidors:"Alla humidorer",goneJournal:"R\xF6kdagbok",conditionTemperature:"Temperatur",conditionHumidity:"Luftfuktighet",conditionDewPoint:"Daggpunkt",conditionWindSpeed:"Vind",conditionWindGust:"Byar",conditionCondition:"V\xE4der",conditionPm25:"PM2.5",conditionVoc:"VOC",conditionCo2:"CO\u2082",conditionHumidorHumidity7d:"Humidorn, 7 dagar innan"},Pl=["conditionPm25","conditionVoc","conditionCo2","badgeMarkPublished"];var El={"shape.cigarillo":"Cigarill","shape.robusto":"Robusto","shape.toro":"Toro","shape.corona":"Corona","shape.petit_corona":"Petit corona","shape.corona_gorda":"Corona gorda","shape.churchill":"Churchill","shape.double_corona":"Double corona","shape.lancero":"Lancero","shape.lonsdale":"Lonsdale","shape.panatela":"Panatela","shape.gordo":"Gordo","shape.rothschild":"Rothschild","shape.belicoso":"Belicoso","shape.torpedo":"Torpedo","shape.pyramid":"Pyramid","shape.perfecto":"Perfecto","shape.salomon":"Salomon","shape.figurado":"Figurado","shape.culebra":"Culebra","shape.cheroot":"Cheroot","shape.other":"Annat","cap.triple_cap":"Trippelhuvud","cap.pigtail":"Grisknorr","cap.flag":"Flagga","cap.sweet_tip":"S\xF6tat huvud","strength.mild":"Mild","strength.mild_medium":"Mild\u2013medel","strength.medium":"Medel","strength.medium_full":"Medel\u2013kraftig","strength.full":"Kraftig","setting.indoor":"Inomhus","setting.outdoor":"Utomhus","setting.covered_outdoor":"Utomhus under tak","humidorType.cabinet":"Sk\xE5p","humidorType.desktop":"Bordshumidor","humidorType.tupperdor":"Tupperdor","humidorType.coolerdor":"Coolerdor","humidorType.walk_in":"Walk-in","humidorType.other":"Annan","humidification.none":"Ingen","humidification.boveda_62":"Boveda 62","humidification.boveda_65":"Boveda 65","humidification.boveda_69":"Boveda 69","humidification.boveda_72":"Boveda 72","humidification.beads":"Fuktp\xE4rlor","humidification.active":"Aktiv befuktare","supplyKind.humidity_pack":"Fuktpaket","supplyKind.beads":"Fuktp\xE4rlor","supplyKind.butane":"Butan","supplyKind.matches":"T\xE4ndstickor","supplyKind.cedar":"Cedersp\xE5n","supplyKind.other":"Annat","packaging.single":"Styck","packaging.pack":"Paket","packaging.box":"L\xE5da","packaging.sampler":"Provl\xE5da","packaging.gift":"G\xE5va","storeKind.online":"Webbutik","storeKind.brick_and_mortar":"Butik","storeKind.duty_free":"Taxfree","storeKind.private":"Privat","cut.straight":"Rakt","cut.v_cut":"V-snitt","cut.punch":"Punch","cut.none":"Inget","light.torch":"Jett\xE4ndare","light.soft_flame":"Mjuk l\xE5ga","light.cedar":"Cedersp\xE5n","light.matches":"T\xE4ndstickor","burn.even":"J\xE4mn","burn.some_correction":"Fick r\xE4ttas lite","burn.canoe":"Snedbr\xE4nning (kanot)","burn.tunnel":"Tunnel","ashFirmness.flaky":"Flagnande","ashFirmness.medium":"Medel","ashFirmness.firm":"Fast","buyAgain.yes":"Ja","buyAgain.maybe":"Kanske","buyAgain.no":"Nej","priority.low":"L\xE5g","priority.normal":"Normal","priority.high":"H\xF6g","third.first":"F\xF6rsta","third.second":"Andra","third.final":"Sista","agingState.fresh":"F\xE4rsk","agingState.resting":"Lagras","agingState.ready":"Mogen","agingState.closing":"R\xF6k snart","agingState.past":"F\xF6rbi f\xF6nstret","goalUnit.days":"Dagar","goalUnit.weeks":"Veckor","goalUnit.months":"M\xE5nader","goalUnit.years":"\xC5r","humidorSort.custom":"Min ordning","humidorSort.name":"Namn","humidorSort.size":"Storlek","weather.clear-night":"Klar natt","weather.cloudy":"Mulet","weather.exceptional":"Extremv\xE4der","weather.fog":"Dimma","weather.hail":"Hagel","weather.lightning":"\xC5ska","weather.lightning-rainy":"\xC5ska och regn","weather.partlycloudy":"Halvklart","weather.pouring":"\xD6sregn","weather.rainy":"Regn","weather.snowy":"Sn\xF6","weather.snowy-rainy":"Sn\xF6blandat regn","weather.sunny":"Soligt","weather.windy":"Bl\xE5sigt","weather.windy-variant":"Bl\xE5sigt och molnigt"},Hl=["shape.robusto","shape.toro","shape.corona","shape.petit_corona","shape.corona_gorda","shape.churchill","shape.double_corona","shape.lancero","shape.lonsdale","shape.panatela","shape.gordo","shape.rothschild","shape.belicoso","shape.torpedo","shape.pyramid","shape.perfecto","shape.salomon","shape.figurado","shape.culebra","shape.cheroot","strength.mild","humidorType.tupperdor","cut.punch","humidorType.coolerdor","humidification.boveda_62","humidification.boveda_65","humidification.boveda_69","humidification.boveda_72","priority.normal","burn.tunnel"];var Ll={group_earth:"Jordigt",group_spice:"Kryddigt",group_sweet:"S\xF6tt",group_nut:"N\xF6tigt",group_fruit:"Fruktigt",group_roast:"Rostat",group_cream:"Kr\xE4migt",group_floral_herbal:"Blommigt/\xF6rtigt",group_mineral:"Mineraliskt",group_mine:"Dina",soil:"jord",leather:"l\xE4der",cedar:"ceder",oak:"ek",hay:"h\xF6",mushroom:"svamp","black pepper":"svartpeppar","red pepper":"r\xF6d peppar",cinnamon:"kanel",clove:"kryddnejlika",nutmeg:"muskot","baking spice":"bakkryddor",cocoa:"kakao",chocolate:"choklad",caramel:"kola",honey:"honung",molasses:"melass",vanilla:"vanilj","brown sugar":"farinsocker",almond:"mandel",cashew:"cashew",peanut:"jordn\xF6t",walnut:"valn\xF6t","dried fruit":"torkad frukt",raisin:"russin",citrus:"citrus",cherry:"k\xF6rsb\xE4r",fig:"fikon",coffee:"kaffe",espresso:"espresso",toast:"rostat br\xF6d",char:"br\xE4nt",cream:"gr\xE4dde",butter:"sm\xF6r",floral:"blommigt",grass:"gr\xE4s",tea:"te",mint:"mynta",salt:"salt",mineral:"mineral"},Al=["cashew","citrus","espresso","salt","mineral"];var Ml={emptyTitle:"B\xF6rja med en humidor",emptyText:"L\xE4gg till din humidor, koppla dess sensorer f\xF6r luftfuktighet och temperatur och l\xE4gg sedan till cigarrerna i den.",add:"L\xE4gg till humidor",summary:{one:"{sticks} cigarrer i {count} humidor",other:"{sticks} cigarrer i {count} humidorer"},printList:"Skriv ut lista",supplies:"Tillbeh\xF6r",suppliesLow:{one:"Tillbeh\xF6r ({count} snart slut)",other:"Tillbeh\xF6r ({count} snart slut)"},pick:"Vad ska jag r\xF6ka?",filterLabel:"Visa",all:"Alla",ready:"Mogen att r\xF6ka",readyCount:"Mogen att r\xF6ka ({count})",sortLabel:"Sortera",sortAria:"Sortera humidorer",reorder:"\xC4ndra ordning",reorderHelp:"Flytta humidorerna till den ordning du vill visa dem i.",moveUp:"Flytta upp {name}",moveDown:"Flytta ner {name}",up:"Upp",down:"Ner",byRating:"Efter betyg",unrated:{one:"{count} cigarr i lager saknar publicerat betyg.",other:"{count} cigarrer i lager saknar publicerat betyg."},readyEmpty:"Inget har n\xE5tt sitt lagringsm\xE5l \xE4nnu. S\xE4tt ett m\xE5l p\xE5 ett k\xF6p (eller ett standardm\xE5l p\xE5 cigarren eller i Inst\xE4llningar) s\xE5 syns det h\xE4r n\xE4r det \xE4r moget.",readySince:"mogen sedan {date}",goneTitle:"Den h\xE4r humidorn finns inte l\xE4ngre i Vitola",goneText:"Den har tagits bort, s\xE5 etiketten eller taggen pekar ingenstans nu.",archived:"Arkiverad humidor",allHumidors:"Alla humidorer",missingShelf:"{humidor} har ingen hylla som heter \u201D{shelf}\u201D l\xE4ngre; den har bytt namn eller tagits bort. H\xE4r \xE4r hela humidorn.",labels:"Etiketter",sticksStat:"cigarrer",humidityStat:"luftfuktighet \xB7 {min}\u2013{max} %",temperatureStat:"temperatur",climate:"Klimat",noShelf:"Ingen hylla",shelf:"Hylla",emptyShelf:"Tom",addHere:"L\xE4gg till cigarrer h\xE4r"},Nl=[];var Rl={name:"Namn *",namePlaceholder:"Sk\xE5pet",nameMissing:"Ge den ett namn.",type:"Typ",capacity:"Kapacitet (cigarrer)",optional:"Valfritt",photos:"Foton",photosHelp:"Det f\xF6rsta fotot visas p\xE5 humidorns kort.",climate:"Klimat",humiditySensor:"Sensor f\xF6r luftfuktighet",temperatureSensor:"Sensor f\xF6r temperatur",targetMin:"M\xE5l l\xE4gst %",targetMax:"M\xE5l h\xF6gst %",alertAfter:"Larma efter (minuter)",alertHelp:"Larmet f\xF6r luftfuktighet sl\xE5r till n\xE4r luftfuktigheten ligger utanf\xF6r m\xE5lomr\xE5det s\xE5 h\xE4r l\xE4nge.",shelves:"Hyllor",shelfName:"Hyllans namn",compartmentName:"Fackets namn",moveUp:"Flytta upp",removeShelf:"Ta bort hylla",removeCompartment:"Ta bort fack",addCompartment:"L\xE4gg till fack",addShelf:"L\xE4gg till hylla",humidification:"Befuktning",kind:"Sort",lastChanged:"Senast bytt",changedToday:"Bytt i dag",changeEvery:"Byt efter (dagar)",takePacks:"Ta paketen fr\xE5n tillbeh\xF6ren",takeCount:"Paket",takeFrom:"Fr\xE5n",takeLeft:"{left} kvar",takeHelp:"Tas n\xE4r du sparar.",takeMore:"Bara {left} kvar: n\xE4r du sparar \xE4r det slut.",takeNone:"Inga kvar: antalet stannar p\xE5 0.",notes:"Anteckningar",confirmDelete:"Ta bort {name}?"},Fl=[];var Ol={period24h:"24 tim",period7d:"7 dagar",period30d:"30 dagar",period1y:"1 \xE5r",last24h:"de senaste 24 timmarna",last7d:"de senaste 7 dagarna",last30d:"de senaste 30 dagarna",last1y:"det senaste \xE5ret",spanSince:"tiden sedan {date}, d\xE5 historiken b\xF6rjar",inRange:"Inom m\xE5let {percent} % av {span} (m\xE5l {min}\u2013{max} %).",figures:"Medel {average}, l\xE4gst {min}, h\xF6gst {max}.",figuresOver:"Under {span}: medel {average}, l\xE4gst {min}, h\xF6gst {max}.",figuresSince:"Sedan {date}, d\xE5 historiken b\xF6rjar: medel {average}, l\xE4gst {min}, h\xF6gst {max}.",swingAt:"St\xF6rsta sv\xE4ngning inom ett dygn: {value}, kl. {time}.",swingOn:"St\xF6rsta sv\xE4ngning inom ett dygn: {value}, den {date}.",cardInRange:"7 dagar: {percent} % inom m\xE5let \xB7 {range}",cardRange:"7 dagar: {range}",noHistory:"Ingen historik f\xF6r {entity} under den h\xE4r perioden.",noHistoryYet:"Ingen historik f\xF6r {entity} under den h\xE4r perioden \xE4nnu.",noStatistics:"{entity} sparar ingen l\xE5ngtidsstatistik (den saknar tillst\xE5ndsklass), s\xE5 bara den senaste historiken kan visas: v\xE4lj 24 timmar eller 7 dagar.",deleted:"Den h\xE4r humidorn har tagits bort.",noSensor:"Koppla en sensor f\xF6r luftfuktighet eller temperatur till humidorn f\xF6r att se dess historik.",noRecorder:"Home Assistants inspelare (recorder) \xE4r inte ig\xE5ng, s\xE5 det finns ingen historik att visa. M\xE4tv\xE4rdena i realtid p\xE5 humidorns kort fungerar fortfarande.",humidificationChanged:"Befuktningen byttes senast {date}.",humidificationChangedMarked:"Befuktningen byttes senast {date} (den streckade linjen).",statisticsHourly:"Medelv\xE4rden per timme fr\xE5n Home Assistants l\xE5ngtidsstatistik; det skuggade f\xE4ltet g\xE5r fr\xE5n l\xE4gsta till h\xF6gsta m\xE4tv\xE4rde. Tid inom m\xE5let r\xE4knar timmar vars medelv\xE4rde l\xE5g inom m\xE5let.",statisticsDaily:"Medelv\xE4rden per dygn fr\xE5n Home Assistants l\xE5ngtidsstatistik; det skuggade f\xE4ltet g\xE5r fr\xE5n l\xE4gsta till h\xF6gsta m\xE4tv\xE4rde. Tid inom m\xE5let r\xE4knar timmar vars medelv\xE4rde l\xE5g inom m\xE5let.",runningLowShort:"Befuktningen ser ut att ta slut.",runningLow:"Befuktningen ser ut att ta slut: dygnsmedelv\xE4rdet har sjunkit ungef\xE4r {rate} i veckan under {days} dagar, till {latest} (m\xE5let b\xF6rjar p\xE5 {min}).",runningLowMaybe:'En d\xF6rr som \xF6ppnats ofta, en v\xE4rmeb\xF6lja eller en humidor som fortfarande s\xE4tter sig kan se likadan ut. Det f\xF6rsvinner n\xE4r du byter Bovedap\xE5sarna eller fuktp\xE4rlorna (och anger "Senast bytt" p\xE5 humidorn).',humidity:"Luftfuktighet",temperature:"Temperatur",graphLabelTarget:"M\xE5let {min}\u2013{max} % \xE4r skuggat. Tryck f\xF6r ett m\xE4tv\xE4rde.",graphLabel:"Tryck f\xF6r ett m\xE4tv\xE4rde.",markerHumidification:"Befuktning"},Dl=[];var Bl={title:"Kalibrering",humidity:"Luftfuktighet",temperature:"Temperatur",notCorrected:"{what}: inte korrigerad.",corrected:"{what}: korrigeras med {offset} sedan {date}.",correctedAlways:"{what}: korrigeras med {offset}.",appCorrects:"Om sensorns egen app redan korrigerar den (till exempel SwitchBot), l\xE5t det h\xE4r vara 0, annars korrigerar du den tv\xE5 g\xE5nger.",bovedaBetter:"Ett Boveda-paket n\xE4ra ditt m\xE5l \xE4r en b\xE4ttre referens \xE4n salt (75 %): en billig sensor kan fela olika mycket \xF6ver sitt omr\xE5de.",calibrate:"Kalibrera",which:"Vad du kalibrerar",test:"Test",kindSalt:"Salt (75 %)",kindBoveda:"Boveda {percent} %",kindReference:"Referenshygrometer",kindManual:"Skriv in en korrigering",kindThermometer:"Referenstermometer",kindTemperature:"Temperatur",howSalt:"L\xE4gg sensorn i en t\xE4t p\xE5se eller burk med lite fuktat salt (salt med n\xE5gra droppar vatten, inte uppl\xF6st) i 24 timmar. Tryck sedan p\xE5 L\xE4s av nu.",howBoveda:"L\xE4gg sensorn i en t\xE4t p\xE5se med ett nytt Boveda-paket p\xE5 {percent} % i 24 timmar. Tryck sedan p\xE5 L\xE4s av nu.",howReference:"St\xE4ll sensorn bredvid din referenshygrometer i 2 timmar. Skriv in vad referensen visar och tryck p\xE5 L\xE4s av nu.",howThermometer:"St\xE4ll sensorn bredvid en referenstermometer i 2 timmar. Skriv in vad termometern visar och tryck p\xE5 L\xE4s av nu.",howManual:"Skriv in hur mycket som ska l\xE4ggas till varje avl\xE4sning; ett minustal drar ifr\xE5n.",duringTest:"Medan testet p\xE5g\xE5r m\xE4ter sensorn testet, inte humidorn: fuktlarmet kan g\xE5.",reference:"Referensen visar",readNow:"L\xE4s av nu",reading:"L\xE4ser av\u2026",readHistory:{one:"Sensorn visade {value} i snitt den senaste minuten.",other:"Sensorn visade {value} i snitt de senaste {count} minuterna."},readCurrent:"Sensorn visar {value} nu (det finns ingen historik att ta snitt p\xE5).",noReading:"Sensorn har ingen avl\xE4sning just nu.",offset:"Korrigering",offsetHelp:"L\xE4ggs till varje avl\xE4sning fr\xE5n och med nu. F\xF6rslag: referens \u2212 avl\xE4sning; du kan \xE4ndra det.",farOff:"Sensorn visar {offset} fr\xE5n referensen. \xC4r den trasig, eller ligger den kvar i testp\xE5sen? Spara korrigeringen \xE4nd\xE5?",save:"Spara kalibreringen",history:"Kalibreringar",entry:"{date} \xB7 {kind} \xB7 {offset}",entryNumbers:"referens {reference}, avl\xE4st {reading}",removeLatest:"Ta bort",confirmRemove:"Ta bort kalibreringen fr\xE5n {date}? Den f\xF6re g\xE4ller d\xE5 igen fr\xE5n det datumet.",reminder:"P\xE5minn mig om att kalibrera",reminderEvery:"Var (m\xE5nader)",reminderHelp:"L\xE4gger till \u201DKalibrera hygrometern\u201D i Vitolas kalender."},jl=["test","entry"];var ql={title:"D\xF6rr",sensor:"D\xF6rrsensor",leftOpenAfter:"L\xE4mnad \xF6ppen efter (minuter)",help:"Koppla en d\xF6rr- eller kontaktsensor f\xF6r att se n\xE4r humidorn \xF6ppnades, bredvid klimathistoriken. \u201DD\xF6rr l\xE4mnad \xF6ppen\u201D sl\xE5s p\xE5 n\xE4r d\xF6rren st\xE5r \xF6ppen s\xE5 h\xE4r l\xE4nge.",opened:{one:"D\xF6rren \xF6ppnades en g\xE5ng under {span}.",other:"D\xF6rren \xF6ppnades {count} g\xE5nger under {span}."},notOpened:"D\xF6rren \xF6ppnades inte under {span}.",spanSince:"tiden sedan {date}, d\xE5 d\xF6rrens historik b\xF6rjar",perDay:"Ungef\xE4r {perDay} g\xE5nger om dagen.",longest:"L\xE4ngst \xF6ppen: {duration}.",marked:"Varje \xF6ppning \xE4r markerad i graferna.",seconds:"{n} s",minutes:"{n} min",hours:"{h} tim {m} min",noHistory:"Ingen historik f\xF6r d\xF6rrsensorn {entity} under den h\xE4r perioden \xE4nnu.",graphOpen:"d\xF6rren \xF6ppen",cardOpen:"D\xF6rr \xF6ppen"},Vl=["seconds","minutes"];var zl={goneTitle:"Den h\xE4r l\xE5dan finns inte l\xE4ngre i Vitola",goneText:"K\xF6pet har tagits bort, s\xE5 etiketten pekar ingenstans nu.",code:"kod {code}",boxDate:"l\xE5dans datum {date}",received:"mottagen {date}",noneLeft:"Inga cigarrer kvar i den h\xE4r l\xE5dan ({smoked} r\xF6kta).",noneLeftGiven:"Inga cigarrer kvar i den h\xE4r l\xE5dan ({smoked} r\xF6kta, {given} bortgivna).",pickAnother:"V\xE4lj en annan cigarr av samma sort nedan, eller en ur dina humidorer.",logSmoke:"Logga en cigarrstund ur den h\xE4r l\xE5dan"},Wl=[];var Ul={notSetUp:"Vitola \xE4r inte konfigurerad. L\xE4gg till den under Inst\xE4llningar \u2192 Enheter och tj\xE4nster.",invalidConfig:"Ogiltig konfiguration",humidorGone:"Den humidorn finns inte l\xE4ngre i Vitola.",editorTitle:"Rubrik (valfritt)",editorHumidor:"Humidor",editorHumidors:"Humidorer (ingen vald: alla)",editorAllHumidors:"Alla humidorer",editorShowPhotos:"Visa bild p\xE5 cigarren",editorShowPhotosMany:"Visa bilder p\xE5 cigarrerna",humidorPick:"V\xE4lj en humidor i kortets inst\xE4llningar.",openVitola:"\xD6ppna Vitola",humidity:"luftfuktighet",temperature:"temperatur",sticks:"cigarrer",empty:"Tom",noShelf:"Ingen hylla",humidorOnly:"Den enda humidorn",humidorPickOption:"V\xE4lj en humidor",humidorTitlePlaceholder:"Humidorns namn",humidorShowClimate:"Visa luftfuktighet och temperatur",humidorShowShelves:"Visa hyllor och cigarrer",humidorShowRatings:"Visa publicerade och era betyg",humidorRows:"Cigarrer att visa",humidorRowsAll:"Alla",humidorMore:{one:"och 1 cigarr till",other:"och {count} cigarrer till"},nowVisibilityHint:"Visa kortet bara n\xE4r n\xE5gon r\xF6ker: anv\xE4nd kortets flik Synlighet, d\xE4r binary_sensor.vitola_smoking \xE4r p\xE5.",reviewTitle:"Senaste omd\xF6me",reviewTitleMany:"Senaste omd\xF6men",reviewNone:"Inga omd\xF6men \xE4nnu.",reviewNoneMine:"Du har inga omd\xF6men \xE4nnu.",reviewCount:"Hur m\xE5nga",reviewLastN:{one:"Den senaste",other:"De {count} senaste"},reviewOnlyMine:"Bara mina omd\xF6men (den inloggade anv\xE4ndarens)",pickTitle:"Kv\xE4llens val",pickLooking:"Letar\u2026",pickNothingFits:"Inget passar de h\xE4r filtren.",pickNothingInStock:"Inget i lager att v\xE4lja bland.",pickAnother:"En annan",pickSmoke:"R\xF6k den h\xE4r",pickMinutes:"Tid du har",pickAnyLength:"Vilken l\xE4ngd som helst",pickUnder45:"Under 45 min",pickAboutHour:"Ungef\xE4r en timme",pickStrength:"Styrka (ingen vald: vilken som helst)",strengthMildMedium:"Mild\u2013medel",strengthMediumFull:"Medel\u2013kraftig",pickMood:"Sugen p\xE5",pickAnything:"Vad som helst",pickLiked:"N\xE5got jag gillar",pickNew:"N\xE5got nytt",pickReadyOnly:"Bara mogna att r\xF6ka (cigarrer utan lagringsm\xE5l r\xE4knas som mogna)",pickIncludeLast:"Ta med sista cigarrer (en sort du bara har en av)",smokeTitle:"Ta en cigarr",smokeNothing:"Inget i lager.",smokeButton:"R\xF6k",smokeRows:"Rader",smokeOrder:"Ordning",smokeOrderRecent:"Senast r\xF6kta f\xF6rst",smokeOrderName:"Efter namn",orderRating:"H\xF6gst publicerat betyg f\xF6rst",wishlistTitle:"\xD6nskelista",wishlistNothing:"Inget p\xE5 \xF6nskelistan.",wishlistHigh:"H\xF6g prioritet",wishlistLow:"L\xE5g prioritet",wishlistInStock:{one:"{count} i lager",other:"{count} i lager"},wishlistNoneInStock:"inga i lager",wishlistBuy:"K\xF6p",wishlistOrderPriority:"Prioritet, sedan nyast",wishlistOrderNewest:"Nyast f\xF6rst",statsTitle:"Statistik",statsPeriod:"Period",statsPeriod_12m:"Senaste 12 m\xE5naderna",statsPeriod_year:"I \xE5r",statsPeriod_all:"All tid",statsSticks:"cigarrer",statsCigars:"sorter",statsSmokes_12m:"r\xF6kta, 12 m\xE5nader",statsSmokes_year:"r\xF6kta i \xE5r",statsSmokes_all:"r\xF6kta",statsAverage:"snittbetyg",statsValue:"v\xE4rde",statsSmokeFirst:"R\xF6k de h\xE4r f\xF6rst",statsSmokeFirstNone:"Inget beh\xF6ver r\xF6kas snart.",statsRunningOut:"Snart slut",statsRunningOutNone:"Inget du gillar h\xE5ller p\xE5 att ta slut.",statsMore:{one:"och {count} till",other:"och {count} till"},statsShowTiles:"Visa siffrorna",statsShowSmokeFirst:"Visa R\xF6k de h\xE4r f\xF6rst",statsShowRunningOut:"Visa Snart slut",statsLines:"Rader i varje lista",nowTitle:"R\xF6ks nu",nowNothing:"Ingen cigarr t\xE4nd.",nowLit:"t\xE4nd {time}",nowThird:"{third} tredjedelen",nowMinutes:"{minutes} min",nowHours:"{hours} tim {minutes} min",nowOnlyMine:"Bara min cigarrstund (den inloggade anv\xE4ndarens)",listWishlistName:"Vitola \xF6nskelista",listWishlistText:"Cigarrerna ni vill ha, med prioritet, publicerat betyg och lager, var och en med en K\xF6p-knapp.",listStatsName:"Vitola statistik",listStatsText:"Cigarrer, sorter, r\xF6kta, snittbetyg och v\xE4rde, med R\xF6k de h\xE4r f\xF6rst och Snart slut.",listNowName:"Vitola r\xF6ks nu",listNowText:"Cigarrstunderna som p\xE5g\xE5r, med tiden sedan de t\xE4ndes och tredjedelen.",listHumidorName:"Vitola humidor",listHumidorText:"Vad som finns i en humidor: luftfuktighet, temperatur, antal cigarrer och cigarrerna p\xE5 varje hylla.",listReviewName:"Vitola senaste omd\xF6me",listReviewText:"Det senaste omd\xF6met (eller de senaste): cigarr, betyg, datum, plats och f\xF6rsta raden i sammanfattningen.",listPickName:"Vitola kv\xE4llens val",listPickText:"En cigarr ur ditt lager f\xF6r kv\xE4llen, med var den ligger och varf\xF6r; samma hela dagen, med En annan och R\xF6k den h\xE4r.",listSmokeName:"Vitola ta en cigarr",listSmokeText:"En kort lista \xF6ver vad som finns i lager, var och en med en R\xF6k-knapp som \xF6ppnar Logga en cigarrstund f\xF6r den cigarren."},Gl=["editorHumidor","listHumidorName","pickUnder45","statsPeriod","nowMinutes"];var Kl={goneTitle:"Den h\xE4r cigarren har tagits bort",goneText:"Den finns inte l\xE4ngre i Vitola, s\xE5 l\xE4nken leder ingenstans nu.",specShape:"Format",specCap:"Huvud",specSize:"Storlek",specWrapper:"T\xE4ckblad",specBinder:"Omblad",specFiller:"Inl\xE4gg",specOrigin:"Ursprungsland",specStrength:"Styrka",inStock:"{count} i lager",low:"l\xE5gt",oneTakenOut:"En tagen ur lagret.",reviewIt:"Skriv ett omd\xF6me",whereItIs:"Var den finns",addMore:"L\xE4gg till fler",noneLeft:"Inga kvar.",purchases:"K\xF6p",eachPrice:"{price} styck",smokedCount:{one:"{count} r\xF6kt",other:"{count} r\xF6kta"},writtenOffCount:{one:"{count} avskriven",other:"{count} avskrivna"},givenAway:{one:"{count} bortgiven",other:"{count} bortgivna"},givenAwayTo:{one:"{count} bortgiven (till {names})",other:"{count} bortgivna (till {names})"},orderNumber:"best\xE4llning {number}",oneOrder:"en best\xE4llning",orderWithOthers:{one:"{order}, med {count} annan cigarr",other:"{order}, med {count} andra cigarrer"},boxCode:"l\xE5da {code}",restGoal:"lagringsm\xE5l {goal}",link:"l\xE4nk",restedIn:"Lagrades i {humidor} vid {values} i snitt",restedInSince:"Lagrades i {humidor} vid {values} i snitt sedan {date}, d\xE5 historiken b\xF6rjar",aHumidor:"en humidor",valuesAnd:"{first} och {second}",deletePurchase:"Ta bort k\xF6p",deleteCigar:"Ta bort cigarr",confirmDeletePurchase:"Ta bort det h\xE4r k\xF6pet? Dess {count} cigarrer och deras antal tas ocks\xE5 bort.",confirmDeleteCigar:"Ta bort den h\xE4r cigarren?",startSmoke:"B\xF6rja r\xF6ka",smokeAndReview:"R\xF6k och skriv omd\xF6me",confirm:"Bekr\xE4fta",smokeOne:"Ta en cigarr",move:"Flytta",giveAway:"Ge bort",fixCount:"R\xE4tta antal",smokeGoing:"Du har en cigarrstund ig\xE5ng: {name}.",openIt:"\xD6ppna den",where:"Var",startHint:"Klockan startar nu och en cigarr tas ur lagret. Avbryt l\xE4gger tillbaka den.",start:"Starta",toHumidor:"Till humidor",moveCount:"Flytta {count}",giveTo:"Till",giveToPlaceholder:"Vem som fick dem (valfritt)",giveAwayCount:"Ge bort {count}",actualCount:"Faktiskt antal h\xE4r",countHint:"F\xF6r en handr\xE4kning. K\xF6pets totala antal \xE4ndras s\xE5 att det st\xE4mmer; inget markeras som r\xF6kt.",setTo:"S\xE4tt till {count}",howMany:"Hur m\xE5nga (av {max})",reviews:"Omd\xF6men",averageScore:"snitt {score}",share:"Dela",logOne:"Logga en",notSmokedYet:"Inte r\xF6kt \xE4n. \u201DR\xF6k och skriv omd\xF6me\u201D loggar en och tar cigarren ur lagret.",byPerson:"Per person",reviewCount:{one:"{count} omd\xF6me",other:"{count} omd\xF6men"},guestVerdicts:"G\xE4sternas intryck",guestVerdictsHint:"Antecknade vid s\xE4llskap; ing\xE5r inte i n\xE5got snitt.",noteQuote:"\u201D{note}\u201D"},Yl=[];var Ql={deleted:"Den h\xE4r cigarren har tagits bort.",needsBrand:"En cigarr beh\xF6ver ett m\xE4rke.",fromScan:"fr\xE5n skanning",brand:"M\xE4rke *",line:"Serie",vitolaName:"Vitolanamn",shape:"Format",lengthInches:"L\xE4ngd (tum)",lengthMm:"L\xE4ngd (mm)",ringGauge:"Ringm\xE5tt",cap:"Huvud",capPlain:"Vanligt",boxPressed:"Boxpressad",wrapper:"T\xE4ckblad",binder:"Omblad",filler:"Inl\xE4gg",fillerPlaceholder:"Nicaragua, Dominikanska republiken",country:"Ursprungsland",strength:"Styrka",lowStock:"Varna f\xF6r l\xE5gt lager vid",lowStockOff:"Av",publishedRating:"Publicerat betyg",publishedScore:"Po\xE4ng",publishedSource:"Betygsatt av",publishedYear:"\xC5r",publishedHint:"En tidnings betyg, till exempel Cigar Aficionados, 0\u2013100; l\xE4gg till en rad varje g\xE5ng den betygs\xE4tts igen. H\xE5lls skilt fr\xE5n era egna betyg.",addRating:"L\xE4gg till ett betyg till",removeRating:"Ta bort betyget",restGoal:"Lagringsm\xE5l f\xF6r nya k\xF6p",restGoalDefault:"Standard fr\xE5n inst\xE4llningarna",smokeWithin:"R\xF6k inom, r\xE4knat fr\xE5n mogen",band:"Cigarrband",addBand:"L\xE4gg till cigarrband",photos:"Foton",notes:"Anteckningar"},Jl=[];var Zl={noHumidor:"L\xE4gg till en humidor f\xF6rst, s\xE5 att cigarrerna har n\xE5gonstans att ta v\xE4gen.",addHumidor:"L\xE4gg till humidor",deleted:"Det h\xE4r k\xF6pet har tagits bort.",whereFrom:"Varifr\xE5n",store:"Butik",storeFromLink:"{name} (fr\xE5n l\xE4nken)",storeNewFromLink:"Ny: {domain} (fr\xE5n l\xE4nken)",newStore:"Ny butik\u2026",orderNumber:"Ordernummer",storeName:"Butikens namn",kind:"Typ",ordered:"Best\xE4lld",received:"Mottagen",intoHumidor:"In i humidorn",currency:"Valuta",addAnother:"+ L\xE4gg till en cigarr till",saveOrder:"Spara best\xE4llning",savePurchase:"Spara k\xF6p",cigar:"Cigarr",cigarN:"Cigarr {n}",productLink:"Produktl\xE4nk",cigarRequired:"Cigarr *",pickCigar:"V\xE4lj en cigarr",newCigar:"Ny cigarr\u2026",what:"Vad",packaging:"F\xF6rpackning",packsPack:"Paket",packsBox:"L\xE5dor",packsSampler:"Provl\xE5dor",sticksPerPack:"Cigarrer per paket",sticksPerBox:"Cigarrer per l\xE5da",sticksPerSampler:"Cigarrer per provl\xE5da",sticksRequired:"Cigarrer *",giftFrom:"G\xE5va fr\xE5n",price:"Pris",boxCode:"L\xE5dkod",boxDate:"L\xE5ddatum",restGoal:"Lagringsm\xE5l",perStick:"{price} per cigarr",readyHint:"Mogen att r\xF6ka {date} ({goal})",smokeBy:"R\xF6k senast",smokeWithin:"R\xF6k inom, r\xE4knat fr\xE5n mogen",smokeByHint:"R\xF6k senast {date}",putThemIn:"L\xE4gg dem i",placed:"{placed} av {quantity} placerade",split:"Dela upp",giveSomeAway:"Ge bort n\xE5gra",notes:"Anteckningar",where:"Var",humidor:"Humidor",givenAway:"Bortgivna",to:"Till",toPlaceholder:"Vem som fick dem",sticks:"Cigarrer",editCount:{one:"{count} cigarr. R\xE4tta antalet p\xE5 cigarren i dess humidor.",other:"{count} cigarrer. R\xE4tta antalet p\xE5 cigarren i dess humidor."},editOrderNote:"\xC4ndringar h\xE4r g\xE4ller bara den h\xE4r cigarren, inte resten av best\xE4llningen.",lineError:"Cigarr {n}: {error}",pickOrNew:"V\xE4lj en cigarr eller l\xE4gg till en ny.",newNeedsBrand:"Den nya cigarren beh\xF6ver ett m\xE4rke.",howManySticks:"Hur m\xE5nga cigarrer?",newStoreNeedsName:"Den nya butiken beh\xF6ver ett namn.",linkPlaceholder:"https://\u2026 (valfritt)",reading:"L\xE4ser\u2026",fillFromLink:"Fyll i fr\xE5n l\xE4nk",fillFromLinkHint:"Vitola \xF6ppnar just den h\xE4r sidan och l\xE4ser dess offentliga produktuppgifter.",pasteHttps:"Klistra in en l\xE4nk som b\xF6rjar med https://",pictureFailed:"Bilden kunde inte h\xE4mtas: {error}",foundOn:"Hittat p\xE5 {domain}: \u201D{name}\u201D. Bocka f\xF6r det du vill anv\xE4nda:",foundStore:"Butik:",foundNew:"(ny)",foundCigar:"Cigarr:",foundAlready:"(finns redan i Vitola)",foundNewCigar:"Ny cigarr:",foundNoDetails:"Inga cigarruppgifter p\xE5 den sidan.",packOf:"{packaging} med {size}",foundPrice:"Pris:",useStorePicture:"Anv\xE4nd butikens bild som cigarrfoto",useStorePictureNewOnly:"Anv\xE4nd butikens bild som cigarrfoto (bara f\xF6r en ny cigarr)",dismiss:"St\xE4ng",fetchingPicture:"H\xE4mtar bild\u2026",useThese:"Anv\xE4nd dessa",foundHint:"Formul\xE4ret fylls bara i; inget sparas f\xF6rr\xE4n du sparar.",foundHintPurchase:"Formul\xE4ret fylls bara i; inget sparas f\xF6rr\xE4n du sparar k\xF6pet."},Xl=["humidor"];var ed={yourEntity:"din AI Task-entitet",uploadFailed:"Kunde inte ladda upp fotot: {error}",readFailed:"Kunde inte l\xE4sa cigarrbandet: {error}",noAnswer:"inget svar i tid.",notice:"Skanna cigarrband skickar det h\xE4r fotot av cigarrbandet till {entity}, AI-tj\xE4nsten som \xE4r inst\xE4lld i Home Assistant. Det kan vara en molntj\xE4nst. Vitola sj\xE4lv skickar det ingen annanstans, och fyller i f\xF6rslag som du kan \xE4ndra innan du sparar.",takeOrPick:"Ta eller v\xE4lj ett foto",notNow:"Inte nu",uploading:"Laddar upp fotot\u2026",reading:"L\xE4ser cigarrbandet\u2026",scanBand:"Skanna cigarrband",scanHint:"Fyller i det som st\xE5r p\xE5 cigarrbandet",errorKept:"Formul\xE4ret \xE4r som det var; fotot sparas som bild p\xE5 cigarrbandet.",alreadyIn:"Finns redan i din samling:",closeMatch:"(n\xE4ra tr\xE4ff)",useThisCigar:"Anv\xE4nd den h\xE4r cigarren",orKeep:"Eller forts\xE4tt fylla i en ny cigarr nedan.",fromScanHint:"F\xE4lt m\xE4rkta \u201Dfr\xE5n skanning\u201D \xE4r f\xF6rslag. Kontrollera dem innan du sparar.",title:"Skanna cigarrband",showToggle:"Visa Skanna cigarrband n\xE4r du l\xE4gger till en ny cigarr",entity:"AI Task-entitet",haDefault:"Home Assistants standard",missing:"{entity} (saknas)",needsEntity:"Kr\xE4ver en AI Task-entitet som tar emot bilder, inst\xE4lld i Home Assistant fr\xE5n en AI-integration (Inst\xE4llningar \u2192 Enheter och tj\xE4nster).",entityMissing:"Den valda AI Task-entiteten finns inte l\xE4ngre eller \xE4r otillg\xE4nglig. V\xE4lj en annan.",pickEntity:"V\xE4lj vilken AI Task-entitet som l\xE4ser cigarrband, eller ange en f\xF6redragen i Inst\xE4llningar \u2192 System \u2192 AI.",privacy:"Bara n\xE4r du trycker p\xE5 Skanna cigarrband: fotot av cigarrbandet g\xE5r till AI-tj\xE4nsten du har st\xE4llt in i Home Assistant, som kan vara en molntj\xE4nst, och den f\xF6resl\xE5r m\xE4rke, serie, vitolanamn, t\xE4ckblad och land som st\xE5r tryckt p\xE5 det. Vitola sj\xE4lvt har ingen AI och skickar fotot ingen annanstans. Inget sparas f\xF6rr\xE4n du sparar cigarren."},td=[];var rd={addPhoto:"L\xE4gg till foto",removePhoto:"Ta bort foto",uploading:"Laddar upp\u2026",previous:"F\xF6reg\xE5ende foto",next:"N\xE4sta foto",couldNotRead:"Kunde inte l\xE4sa fotot"},id=[];var sd={days:{one:"{count} dag",other:"{count} dagar"},weeks:{one:"{count} vecka",other:"{count} veckor"},months:{one:"{count} m\xE5nad",other:"{count} m\xE5nader"},years:{one:"{count} \xE5r",other:"{count} \xE5r"},yearsMonths:"{years} {months}",intoHumidorToday:"in i humidorn i dag",rested:"lagrad {span}",boxAge:"l\xE5dan {span} gammal",readySince:"sedan {date} \xB7 {rested} (m\xE5l {goal})",readyOn:"mogen {date}, {left} kvar \xB7 {rested} av {goal}",unit:"Enhet",unitDays:"dagar",unitWeeks:"veckor",unitMonths:"m\xE5nader",unitYears:"\xE5r",onADate:"ett datum",smokeBy:"r\xF6k senast {date}",windowEnded:"f\xF6nstret st\xE4ngde {date}"},ad=["yearsMonths"];var nd={you:"dig",sort:"Sortera",sortPriority:"Prioritet",sortNewest:"Datum tillagd",sortBrand:"M\xE4rke",sortRating:"Publicerat betyg",emptyTitle:"Inget p\xE5 \xF6nskelistan",emptyText:"Spara cigarrer du vill prova eller k\xF6pa igen h\xE4r. L\xE4gg till en fr\xE5n dess sida, fr\xE5n ett omd\xF6me d\xE4r du skulle k\xF6pa igen, eller h\xE4r. N\xE4r du k\xF6per den bockas den av.",addCigar:"L\xE4gg till en cigarr",boughtCount:"K\xF6pta ({count})",priorityHigh:"H\xF6g prioritet",priorityLow:"L\xE5g prioritet",inStock:"{count} i lager",noneInStock:"inga i lager",want:"vill ha {count}",added:"Tillagd {date}",addedBy:"Tillagd {date} av {who}",link:"l\xE4nk",buy:"K\xF6p",note:"Anteckning",notePlaceholder:"Varf\xF6r, eller vem som tipsade om den",priority:"Prioritet",productLink:"Produktl\xE4nk",howMany:"Hur m\xE5nga du vill ha",optional:"Valfritt",removeFromWishlist:"Ta bort fr\xE5n \xF6nskelistan",boughtOn:"K\xF6pt {date}",putBack:"L\xE4gg tillbaka",confirmDelete:"Ta bort {name} fr\xE5n \xF6nskelistan?",cigar:"Cigarr *",pickCigar:"V\xE4lj en cigarr",onWishlistOption:"{name} (p\xE5 \xF6nskelistan)",newCigar:"Ny cigarr\u2026",alreadyOn:"Redan p\xE5 \xF6nskelistan; n\xE4r du sparar \xE4ndras den posten.",addToWishlist:"L\xE4gg till p\xE5 \xF6nskelistan",pickOrNew:"V\xE4lj en cigarr eller l\xE4gg till en ny.",newNeedsBrand:"Den nya cigarren beh\xF6ver ett m\xE4rke.",onTheWishlist:"P\xE5 \xF6nskelistan",offerBuyAgain:"Du skulle k\xF6pa den igen.",wantMore:"Vill du ha fler av dessa?"},od=[];var ld={thisAddress:"Den h\xE4r adressen",internalUrl:"Home Assistants interna URL",externalUrl:"Home Assistants externa URL"},dd=[];var cd={deleted:"Det h\xE4r omd\xF6met har tagits bort.",duration:"{minutes} min",from:"Fr\xE5n",draw1:"Tr\xF6gt",draw2:"Fast",draw3:"Precis lagom",draw4:"L\xE4tt",draw5:"L\xF6st",ashHeld:"h\xF6ll {hold}",smokedBy:"R\xF6kt av {name}",buyAgainYes:"K\xF6pa igen: ja",buyAgainMaybe:"K\xF6pa igen: kanske",buyAgainNo:"K\xF6pa igen: nej",buyAgainOther:"K\xF6pa igen: {value}",autoClosed:"Den h\xE4r cigarrstunden fick forts\xE4tta, s\xE5 Vitola avslutade den.",autoClosedLink:"L\xE4gg till hur l\xE4nge den varade",autoClosedAfter:".",strength:"styrka {level}",body:"kropp {level}",strength1:"mild",strength2:"mild\u2013medel",strength3:"medel",strength4:"medel\u2013kraftig",strength5:"kraftig",body1:"l\xE4tt",body2:"l\xE4tt\u2013medel",body3:"medel",body4:"medel\u2013fyllig",body5:"fyllig",thirdFrom:"fr\xE5n {time}",typed:"(inskrivet)",share:"Dela som bild",withOthers:"med {names}"},ud=["duration","strength1"];var hd={goneTitle:"De cigarrerna finns inte kvar",goneText:"De har r\xF6kts, getts bort eller flyttats sedan l\xE4nken skapades. V\xE4lj en cigarr ur dina humidorer.",autoClosed:"Den h\xE4r cigarrstunden p\xE5gick fortfarande efter {hours} timmar, s\xE5 Vitola avslutade den. Fyll i hur m\xE5nga minuter den varade.",whenWhere:"N\xE4r och var",started:"B\xF6rjade",minutes:"Minuter",place:"Plats",newPlace:"Ny plats\u2026",occasion:"Tillf\xE4lle",occasionPlaceholder:"Efter middagen",conditions:"F\xF6rh\xE5llanden",reading:"L\xE4ser\u2026",fillFromHa:"H\xE4mta fr\xE5n Home Assistant",byThird:"Per tredjedel",overall:"Helhet",wouldBuyAgain:"Skulle k\xF6pa igen",favorite:"Favorit",aroma:"Doft",retrohale:"Retrohale",finish:"Eftersmak",summary:"Sammanfattning",photos:"Foton",pairing:"Dryck och f\xF6rberedelse",drink:"Dryck",pairingNotes:"Anteckningar om drycken",cut:"Snitt",light:"T\xE4ndning",construction:"Konstruktion",draw:"Drag",burn:"Gl\xF6d",ash:"Aska",ashColor:"Askans f\xE4rg",ashColorPlaceholder:"Ljusgr\xE5",ashHeld:"Askan h\xF6ll",ashHeldPlaceholder:"2,5 cm",wrapper:"T\xE4ckblad",wrapperPlaceholder:"Oljigt, inga sprickor",draw1:"Tr\xF6gt",draw2:"Fast",draw3:"Lagom",draw4:"L\xE4tt",draw5:"L\xF6st",drinkCoffee:"Kaffe",drinkEspresso:"Espresso",drinkWhisky:"Whisky",drinkBourbon:"Bourbon",drinkRum:"Rom",drinkCognac:"Konjak",drinkPort:"Portvin",drinkBeer:"\xD6l",drinkWine:"Vin",drinkTea:"Te",drinkWater:"Vatten",drinkSoda:"L\xE4sk",saveEveryone:"Spara f\xF6r alla",saveTakeStock:"Spara och ta ur lagret",saveReview:"Spara omd\xF6me",partOf:"Del av {title}: plats, tid och f\xF6rh\xE5llanden h\xE4mtas d\xE4rifr\xE5n.",smokingWithOthers:"R\xF6ker med andra\u2026",with:"Med",justMe:"Bara jag",withHint:"Plats, tid och f\xF6rh\xE5llanden nedan fylls i en g\xE5ng f\xF6r alla. Hush\xE5llets medlemmar s\xE4tter sina egna betyg; f\xF6r en g\xE4st kan du skriva in deras.",alreadyTaken:"Redan tagen ur lagret.",notFromYourHumidors:"Inte fr\xE5n dina humidorer; lagret \xE4ndras inte.",goneShort:"De cigarrerna finns inte kvar. G\xE5 tillbaka och v\xE4lj en annan.",holdingNote:"{where} \xB7 en cigarr tas ur lagret n\xE4r du sparar.",whatSmoking:"Vad r\xF6ker du?",pickCigar:"V\xE4lj en cigarr",fromMyHumidors:"Fr\xE5n mina humidorer",notFromMyHumidors:"Inte fr\xE5n mina humidorer",newCigar:"Ny cigarr\u2026",oneStickOut:"En cigarr tas ur lagret n\xE4r du sparar.",stockUnchanged:"Lagret \xE4ndras inte.",smokeGoing:"Du har en cigarrstund ig\xE5ng: {cigar}.",openIt:"\xD6ppna den",lightingNow:"T\xE4nder du den nu?",startSmoke:"B\xF6rja r\xF6ka",errPick:"V\xE4lj vad du r\xF6ker.",errBrand:"Den nya cigarren beh\xF6ver ett m\xE4rke.",errScore:"Betyget g\xE5r fr\xE5n 0 till {scale}.",errWhen:"N\xE4r t\xE4nde du den?",noPlace:"V\xE4lj en plats f\xF6r att h\xE4mta dessa fr\xE5n Home Assistant.",weatherBefore:"V\xE4derdata fr\xE5n ",weatherAfter:" (CC BY 4.0).",indoorsAway:"Inomhus borta fylls inget i; skriv det du vet.",turnOnWeather:"Sl\xE5 p\xE5 \u201DV\xE4der borta\u201D i Vitolas inst\xE4llningar f\xF6r att h\xE4mta detta fr\xE5n Open-Meteo, eller skriv det du vet.",addCoordinates:"L\xE4gg till koordinater f\xF6r {place} f\xF6r att h\xE4mta v\xE4dret, eller skriv det du vet.",noOpenMeteo:"Open-Meteo hade inget v\xE4der f\xF6r den tiden; skriv det du vet.",linkSensors:"Koppla sensorer till {place} f\xF6r att fylla i dessa.",linkSensorsOutdoor:"Koppla sensorer till {place}, eller v\xE4lj en v\xE4derentitet i inst\xE4llningarna, f\xF6r att fylla i dessa.",recorderOff:"Recorder \xE4r avst\xE4ngd, s\xE5 bara en cigarrstund som p\xE5g\xE5r nu kan fyllas i.",confirmDelete:"Ta bort det h\xE4r omd\xF6met och dess foton? Cigarren r\xE4knas fortfarande som r\xF6kt.",tapHint:"Tryck p\xE5 en smak en, tv\xE5 eller tre g\xE5nger f\xF6r hur stark den \xE4r.",strength:"Styrka",body:"Kropp",notes:"Anteckningar",strength1:"Mild",strength2:"Mild\u2013medel",strength3:"Medel",strength4:"Medel\u2013kraftig",strength5:"Kraftig",body1:"L\xE4tt",body2:"L\xE4tt\u2013medel",body3:"Medel",body4:"Medel\u2013fyllig",body5:"Fyllig"},pd=["retrohale","weatherAfter","strength1","drinkEspresso","drinkWhisky","drinkBourbon"];var md={emptyTitle:"Inga cigarrstunder \xE4n",emptyText:"Logga en cigarrstund av en cigarr ur din humidor, eller en du r\xF6kte n\xE5gon annanstans.",logSmoke:"Logga en cigarrstund",search:"S\xF6k cigarrer, anteckningar, drycker",allPlaces:"Alla platser",anyScore:"Alla betyg",newest:"Senaste",best:"B\xE4sta",favorites:"Favoriter",smokes:{one:"{count} cigarrstund",other:"{count} cigarrstunder"},average:"snitt {score}",withLabel:"Med",withAnyone:"Med vem som helst"},gd=[];var fd={elapsedMin:"{minutes} min",elapsedHours:"{hours} tim {minutes} min",confirmCancel:"Avbryta den h\xE4r cigarrstunden? Inget sparas i dagboken.",confirmCancelStock:"Avbryta den h\xE4r cigarrstunden? Inget sparas i dagboken. Cigarren l\xE4ggs tillbaka i humidorn.",overTitle:"Den h\xE4r cigarrstunden \xE4r slut",overText:"Den avslutades eller avbr\xF6ts, kanske p\xE5 en annan enhet.",toJournal:"G\xE5 till dagboken",clockLabel:"Tid sedan den t\xE4ndes",since:"sedan {time}",lit:"T\xE4nd {time}",change:"\xC4ndra",finish:"Avsluta",notesAsYouGo:"Anteckningar under tiden",photos:"Foton",footnote:"Avsluta sparar den i dagboken direkt och \xF6ppnar omd\xF6met f\xF6r resten. F\xE5r den forts\xE4tta avslutas den efter {hours} timmar.",cancelSmoke:"Avbryt cigarrstunden",litAt:"T\xE4nd kl.",place:"Plats"},vd=["elapsedMin"];var _d={someone:"N\xE5gon",you:"{name} (du)",guest:"G\xE4st",namesAnd:"{first} och {last}",atPlace:"P\xE5 {place}",titleDefault:"R\xF6ker med andra, {when}",with:"Med {names}",errWho:"Ange vem det \xE4r.",errWhoN:"Person {n}: ange vem det \xE4r.",errName:"Skriv g\xE4stens namn.",errNameN:"Person {n}: skriv g\xE4stens namn.",errScore:"Betyget g\xE5r fr\xE5n 0 till {scale}.",errScoreN:"Person {n}: betyget g\xE5r fr\xE5n 0 till {scale}.",addPerson:"+ L\xE4gg till en person",who:"Vem",whoPick:"Vem?",household:"Hush\xE5llet",guests:"G\xE4ster",newGuest:"Ny g\xE4st\u2026",removePerson:"Ta bort den h\xE4r personen",guestNamePlaceholder:"G\xE4stens namn",whatSmoked:"Vad de r\xF6kte",addThemselves:"De l\xE4gger till sin cigarrstund sj\xE4lva",broughtOwn:"Tog med sin egen",fromHumidorsGiven:"Fr\xE5n mina humidorer (ges till dem)",fromHumidors:"Fr\xE5n mina humidorer",notFromHumidors:"Inte fr\xE5n mina humidorer",whatSmokedOptional:"Vad de r\xF6kte (valfritt)",stickGiven:"En cigarr l\xE4mnar lagret som given till dem.",stickMember:"En cigarr l\xE4mnar lagret; de l\xE4gger till sina betyg och anteckningar.",score:"Betyg",theirScore:"Deras betyg",verdictOptional:"Deras intryck, p\xE5 en rad (valfritt)",verdict:"Deras intryck, p\xE5 en rad",deleted:"Det h\xE4r s\xE4llskapet har tagits bort.",title:"Rubrik",titlePlaceholder:"Fredag p\xE5 verandan",started:"B\xF6rjade",place:"Plats",notes:"Anteckningar",followHint:"Varje cigarrstund h\xE4r som fortfarande har den gamla platsen eller tiden f\xF6ljer med en \xE4ndring; de som \xE4ndrats f\xF6r sig beh\xE5ller sina.",photos:"Foton",whoWasThere:"Vilka som var med",addPeople:"L\xE4gg till personer",smokes:{one:"{count} cigarrstund",other:"{count} cigarrstunder"},noSmokeYet:"ingen cigarrstund \xE4n",reviewStays:"Deras omd\xF6me finns kvar i dagboken, men h\xF6r inte l\xE4ngre till det h\xE4r s\xE4llskapet.",cigarNotNoted:"cigarr inte noterad",cigarNotNotedCap:"Cigarr inte noterad",fromMyHumidor:"fr\xE5n min humidor",broughtOwnLower:"tog med sin egen",stickStays:"Cigarren r\xE4knas fortfarande som given till dem.",confirmRemove:"Ta bort {who} fr\xE5n det h\xE4r s\xE4llskapet?",errWhen:"N\xE4r var det?",confirmDelete:"Ta bort det h\xE4r s\xE4llskapet och dess foton? Allas omd\xF6men finns kvar i dagboken, och bortgivna cigarrer f\xF6rblir bortgivna.",addMySmoke:"L\xE4gg till min cigarrstund",sticks:"Cigarrer",hasntAdded:"Har inte lagt till n\xE5gon cigarrstund \xE4n.",noHouseholdSmokes:"Inga cigarrstunder fr\xE5n hush\xE5llet \xE4n.",guestsHint:"Deras intryck som de skrevs ner; inte omd\xF6men, och inte med i n\xE5got snitt.",compared:"{cigar}, j\xE4mf\xF6rd",intensity:"{n} av 3",notNoted:"inte noterad",noFlavors:"Inga smaker noterade \xE4n.",guestsIntro:"Namn p\xE5 personer du har r\xF6kt med, s\xE5 att du kan v\xE4lja dem igen. Bara namn: de stannar i den h\xE4r Home Assistant och skickas aldrig n\xE5gonstans.",guestsNone:"Inga \xE4n. L\xE4gg till en med \u201DR\xF6ker med andra\u201D n\xE4r du loggar en cigarrstund.",times:{one:"{count} g\xE5ng",other:"{count} g\xE5nger"},name:"Namn",rename:"Byt namn",samePersonAs:"Samma person som",samePersonAsPick:"Samma person som\u2026",merge:"Sl\xE5 ihop",confirmForget:"Gl\xF6m {name}? Namnet tas bort fr\xE5n alla s\xE4llskap och g\xE5vor; cigarrerna finns kvar registrerade p\xE5 en namnl\xF6s g\xE4st.",forgetName:"Gl\xF6m namnet"},bd=[];var yd={startTitle:"Blindprovning",startLink:"Starta en blindprovning",intro:"Cigarrerna \xE4r dolda: alla s\xE4tter betyg p\xE5 ett nummer, och till sist avsl\xF6jar du vad varje nummer var.",titlePlaceholder:"Klubbkv\xE4ll, blint",numbers:"Nummer",numbersHint:"Varje nummer \xE4r en cigarr. Flera personer kan f\xE5 samma nummer.",number:"#{number}",cigarOf:"Cigarr till #{number}",pickCigar:"V\xE4lj en cigarr\u2026",addNumber:"+ L\xE4gg till ett nummer",removeNumber:"Ta bort #{number}",tasters:{one:"{count} person provar den",other:"{count} personer provar den"},short:{one:"Bara {count} cigarr d\xE4r",other:"Bara {count} cigarrer d\xE4r"},stockHint:"Cigarrer ur dina humidorer l\xE4mnar lagret nu, en per person. Den som tittar i humidorn eller p\xE5 lagret kan se vilka cigarrer som gick \xE5t; Vitola h\xE5ller reda p\xE5 vilket nummer som \xE4r vilket.",whoTastes:"Vem provar vad",yourNumber:"Ditt nummer",notTasting:"Provar inte",whichNumber:"Vilket nummer",hostKnows:"Du valde cigarrerna, s\xE5 du vet vilka de \xE4r: bara du ser vilket nummer som \xE4r vilket tills du avsl\xF6jar.",start:"Starta provningen",errNumber:"V\xE4lj en cigarr till #{number}.",tasting:"Blindprovning",tastingOpen:"Blindprovning, inte avsl\xF6jad \xE4n",notRevealed:"Inte avsl\xF6jad \xE4n",revealedAt:"Avsl\xF6jad {when}",onlyYou:"Bara du ser det h\xE4r",revealHint:"Avsl\xF6ja n\xE4r alla har satt betyg. D\xE5 fylls cigarren i p\xE5 allas omd\xF6men, och det g\xE5r inte att \xE5ngra.",reveal:"Avsl\xF6ja",confirmReveal:"Avsl\xF6ja cigarrerna f\xF6r alla? Det g\xE5r inte att \xE5ngra.",waitForHost:"V\xE4rden avsl\xF6jar cigarrerna n\xE4r alla har satt betyg.",scoreMine:"S\xE4tt betyg p\xE5 min #{number}",scoreIt:"S\xE4tt betyg p\xE5 #{number}",yourNumberIs:"Blindprovning: du har #{number}",hiddenName:"#{number}, blint",chip:"Blint #{number}",formHint:"En blindprovning: cigarren \xE4r dold tills v\xE4rden avsl\xF6jar den.",nobody:"Ingen har det h\xE4r numret.",scored:"Betyg satt",notScored:"Inget betyg \xE4n",guest:"g\xE4st",knew:"Visste vilken (v\xE4rden)",youGaveUsually:"Du gav den {score}; du brukar ge den {usual}",usually:"Brukar ge den {usual}",statsTitle:"Blint och k\xE4nt",statsSub:"Cigarrer provade blint: snittet blint mot alla andra betyg p\xE5 dem.",statsBlind:"Blint",statsKnown:"K\xE4nt"},kd=["number"];var wd={timeShort:"Under 45 min",timeHour:"Ungef\xE4r en timme",timeLong:"90 min eller mer",strengthMild:"Mild",strengthMildMedium:"Mild\u2013medel",strengthMedium:"Medel",strengthMediumFull:"Medel\u2013kraftig",strengthFull:"Kraftig",prefLiked:"N\xE5got jag gillar",prefNew:"N\xE5got nytt",howLong:"Hur l\xE5ng tid har du?",strength:"Styrka",humidors:"Humidorer",mood:"Sugen p\xE5",readyOnly:"Bara mogna att r\xF6ka",readyHint:"Cigarrer utan lagringsm\xE5l r\xE4knas som mogna.",includeLast:"Ta med sista cigarrer",includeLastHint:"En cigarr du bara har en av.",clear:"Rensa svaren",surprise:"\xD6verraska mig",looking:"Letar\u2026",surprisePick:"\xD6verraskning",fit:{one:"1 cigarr passar",other:"{count} cigarrer passar"},ofTotal:"av {total}",anotherSurprise:"En annan \xF6verraskning",startOver:"B\xF6rja om",another:"En annan",nothingInStock:"Inget i lagret att v\xE4lja bland.",addPurchase:"L\xE4gg till k\xF6p",drop:"Ta bort \u201D{text}\u201D",sticksLeft:{one:"{count} cigarr kvar",other:"{count} cigarrer kvar"},here:"({count} h\xE4r)",lastSmoked:"senast r\xF6kt {date}",cigarPage:"Cigarrsidan",smokeThis:"R\xF6k den h\xE4r"},xd=["timeShort","strengthMild"];var $d={inHumidor:"I humidorn",outsideShelf:"Utanf\xF6r hyllorna",shelfScope:"Hylla {shelf}",wholeHumidor:"Hela humidorn",today:"i dag",actionSmoked:"R\xF6kt",actionGivenAway:"Bortgiven",actionMoved:"Flyttad",actionWrittenOff:"Borttappad eller skadad",actionMovedHere:"Flyttad hit",actionStillHere:"Finns kvar",actionQuantity:"K\xF6pte fler",reasonLost:"Borttappad",reasonDamaged:"Skadad",reasonUnknown:"Ok\xE4nt",reasonLostInline:"borttappad",reasonDamagedInline:"skadad",reasonUnknownInline:"ok\xE4nt",pastCounts:"Tidigare inventeringar",found:"hittad",rowsChecked:{one:"{count} rad kontrollerad",other:"{count} rader kontrollerade"},openSince:"Inventering p\xE5g\xE5r sedan {ago}",lastCounted:"Senast inventerad {ago}",lastCountedShelf:"Senast inventerad {ago} ({shelf})",neverCounted:"Aldrig inventerad",resumeCount:"Forts\xE4tt inventering",count:"Inventera",startIntro:"R\xE4kna det som verkligen finns, hylla f\xF6r hylla. Inget \xE4ndras f\xF6rr\xE4n du verkst\xE4ller.",openProgress:"{done} av {total} r\xE4knade",openNotice:"En inventering p\xE5g\xE5r ({scope}, startad {ago}).",resume:"Forts\xE4tt",noCounts:"Inga inventeringar \xE4n.",undone:"\xC5ngrad",offChip:"{count} avviker",allMatched:"Allt st\xE4mde",undoCount:"\xC5ngra inventeringen",undoConfirm:"\xC5ngra inventeringen? Varje cigarr den \xE4ndrade blir som den var innan.",movedInThisCount:"{count} flyttade hit i den h\xE4r inventeringen",partSmoked:"{sticks} r\xF6kta utan omd\xF6me",partSmokedOn:"{sticks} r\xF6kta utan omd\xF6me, {on}",partGivenAway:"{sticks} bortgivna",partGivenAwayTo:"{sticks} givna till {to}",partWrittenOff:"{sticks} avskrivna ({reason})",partMoved:"{sticks} flyttade till {where}",anotherHumidor:"en annan humidor",partMovedHere:"{sticks} flyttade hit fr\xE5n {where}",elsewhere:"annat h\xE5ll",partStillHereSmoked:"{sticks} finns kvar, inte l\xE4ngre r\xF6kta",partStillHereGivenAway:"{sticks} finns kvar, inte l\xE4ngre bortgivna",partStillHereWrittenOff:"{sticks} finns kvar, inte l\xE4ngre borttappade eller skadade",partStillHere:"{sticks} finns kvar",partQuantity:"{sticks} fler \xE4n k\xF6pet angav; antalet h\xF6jt",backToHumidors:"Tillbaka till humidorerna",finished:"Den h\xE4r inventeringen \xE4r klar.",humidorGone:"Humidorn f\xF6r den h\xE4r inventeringen finns inte l\xE4ngre.",discard:"Sl\xE4ng inventeringen",discardConfirm:"Sl\xE4ng inventeringen? Inget i lagret har \xE4ndrats.",leaveForLater:"Forts\xE4tt senare",changedTitle:"Lagret har \xE4ndrats sedan du b\xF6rjade",changedText:"De h\xE4r har r\xF6kts, flyttats eller lagts till medan inventeringen p\xE5gick. R\xE4kna dem igen innan du verkst\xE4ller.",countAgain:"R\xE4kna dessa igen",stepOf:"{n} av {total}",rowsCounted:"{done} av {total} rader r\xE4knade",nothingListed:"Vitola har inget h\xE4r. L\xE4gg till det du hittar nedan.",allCorrect:"Allt st\xE4mmer h\xE4r",addFound:"L\xE4gg till en hittad cigarr",next:"N\xE4sta",review:"Granska",expected:"v\xE4ntat {expected}",correct:"St\xE4mmer",counted:"R\xE4knat",oneFewer:"En f\xE4rre",oneMore:"En till",findCigar:"S\xF6k en cigarr",elsewhereCount:"{count} p\xE5 annat h\xE5ll",noneInStock:"inga i lager",notInVitola:"Inte i Vitola?",addPurchase:"L\xE4gg till k\xF6p",putItOn:"\u2013 l\xE4gg den p\xE5 {spot}; inventeringen fr\xE5gar efter den igen.",started:"startad {ago}",rowsTotal:{one:"{count} rad",other:"{count} rader"},differences:{one:"{count} avvikelse",other:"{count} avvikelser"},uncounted:{one:"{count} rad \xE4r inte r\xE4knad \xE4n.",other:"{count} rader \xE4r inte r\xE4knade \xE4n."},goThere:"G\xE5 dit",everythingMatches:"Allt st\xE4mmer",matchesText:"Vitola st\xE4mmer med din r\xE4kning. Spara f\xF6r att registrera inventeringen.",explainedTitle:"F\xF6rklarat av flyttar i den h\xE4r inventeringen",movedHere:"{count} flyttade hit",applyCount:"Verkst\xE4ll inventeringen",saveCount:"Spara inventeringen",expectedCounted:"v\xE4ntat {expected}, r\xE4knat {counted}",missing:"{count} saknas",extra:"{count} extra",whatHappened:"Vad h\xE4nde med dem?",whereFrom:"Var kom de ifr\xE5n?",reasonsCover:"Orsakerna t\xE4cker {total} av {count}.",split:"Dela p\xE5 en orsak till",sticksLabel:"Cigarrer",stickUnit:{one:"cigarr",other:"cigarrer"},smokedOn:"R\xF6kt den (valfritt)",smokedNote:"R\xE4knas som r\xF6kt; inget omd\xF6me skapas.",givenTo:"Till (valfritt)",givenOn:"Den (valfritt)",noticedOn:"Uppt\xE4ckt den (valfritt)",writtenOffNote:"Avskriven: fortfarande k\xF6pt och betald, r\xE4knas aldrig som r\xF6kt.",purchase:"K\xF6p",quantityNote:"Antalet \xF6kar. Det totala priset st\xE5r kvar, s\xE5 priset per cigarr sjunker.",bought:"{count} k\xF6pta",inThisCount:"{where} (i den h\xE4r inventeringen)",movedTo:"Flyttad till",pickWhere:"V\xE4lj var",countThereToo:"R\xE4kna dem d\xE4r ocks\xE5; den raden beh\xF6ver d\xE5 ingen orsak.",there:"{count} d\xE4r",noStockElsewhere:"Den h\xE4r cigarren finns inte i lager n\xE5gon annanstans. V\xE4lj \u201DFinns kvar\u201D eller \u201DK\xF6pte fler\u201D.",cameFrom:"Kom fr\xE5n",shortInCount:"{spot} ({count} saknas i den h\xE4r inventeringen)",noTakeBack:"Ingen cigarr av den h\xE4r sorten \xE4r markerad som r\xF6kt, bortgiven eller avskriven och kan tas tillbaka.",markedAs:"Den var markerad som",takeBackOption:"{label} ({count})",pickOne:"V\xE4lj en.",reviewStays:"En cigarrstund som har ett omd\xF6me f\xF6rblir r\xF6kt.",doneApplied:"Inventeringen verkst\xE4lld",doneSaved:"Inventeringen sparad",doneFixed:{one:"{rows}, {count} avvikelse r\xE4ttad.",other:"{rows}, {count} avvikelser r\xE4ttade."},doneMatched:"{rows}, allt st\xE4mde.",doneMatches:"{name} st\xE4mmer nu med din r\xE4kning."},Sd=["extra","takeBackOption"];var Td={scale100:"100 po\xE4ng",scale10:"10 po\xE4ng",scale5:"5 stj\xE4rnor",importUndoConfirm:"Ta bort allt som den h\xE4r importen lade till?",importTitle:"Import",importFrom:"Fr\xE5n My Humidor",importFromCsv:"Fr\xE5n en CSV-fil",importText:"L\xE4gger till cigarrer, lager och omd\xF6men fr\xE5n en CSV-fil (ett kalkylark, en annan app eller Vitolas egen export) eller en s\xE4kerhetskopia fr\xE5n My Humidor. Inget som redan finns i Vitola skrivs \xF6ver.",importSourceCsv:"CSV-fil",importSourceMyHumidor:"My Humidor",importCounts:"{cigars} sorter, {sticks} cigarrer, {reviews} omd\xF6men",undone:"\xC5ngrad",undo:"\xC5ngra",scoreTitle:"Betyg",scoreText:"N\xE4r du byter skala r\xE4knas alla betyg om; inget g\xE5r f\xF6rlorat.",restTitle:"Lagring efter frakt",restGoal:"Standardm\xE5l f\xF6r lagring",restText:"Nya k\xF6p f\xE5r det h\xE4r lagringsm\xE5let om inte cigarren har ett eget. Varje k\xF6p visas som F\xE4rsk, Lagras eller Mogen, och Home Assistant f\xE5r en \u201Dmogen att r\xF6ka\u201D-h\xE4ndelse n\xE4r m\xE5let n\xE5s.",smokeByTitle:"R\xF6k senast",smokeWithin:"Standardtid att r\xF6ka inom, r\xE4knat fr\xE5n mogen",smokeByText:"Nya k\xF6p f\xE5r det h\xE4r f\xF6nstret om inte cigarren har ett eget. Mot slutet visar k\xF6pet \u201DR\xF6k snart\u201D och sedan \u201DF\xF6rbi f\xF6nstret\u201D, och Home Assistant f\xE5r h\xE4ndelsen \u201Dr\xF6kf\xF6nstret st\xE4nger\u201D. Takt och statistik hj\xE4lper dig att r\xF6ka dem i tid.",weatherHomeTitle:"V\xE4der hemma",weatherEntity:"V\xE4derentitet",weatherHomeText:"Anv\xE4nds f\xF6r cigarrstunder utomhus hemma: temperatur, luftfuktighet, vind, byar och v\xE4dret vid tillf\xE4llet.",weatherAwayTitle:"V\xE4der borta",weatherAwayCheck:"H\xE4mta v\xE4dret f\xF6r cigarrstunder utomhus borta",weatherAwayText:"Skickar platsens koordinater (avrundade till ungef\xE4r 1 km) och tiden f\xF6r cigarrstunden till Open-Meteo (open-meteo.com), en gratis v\xE4dertj\xE4nst, som svarar med temperatur, luftfuktighet, vind och v\xE4der f\xF6r den timmen. Bara f\xF6r platser borta som har koordinater; inget skickas n\xE4r detta \xE4r avst\xE4ngt. V\xE4derdata fr\xE5n Open-Meteo.com, CC BY 4.0.",calendarTitle:"Kalender",calendarCheck:"Visa cigarrstunder i Vitola-kalendern",calendarText:"Vitola-kalendern visar alltid n\xE4r k\xF6p \xE4r mogna att r\xF6ka och n\xE4r det \xE4r dags f\xF6r befuktning. Med detta p\xE5 visar den ocks\xE5 varje cigarrstund fr\xE5n dagboken, med sitt betyg. Alla som kan se kalendern ser dem.",labelsTitle:"Etiketter och taggar",suppliesTitle:"Tillbeh\xF6r",suppliesText:"Fuktpaket, fuktp\xE4rlor, butan och resten, r\xE4knade, med en varning n\xE4r n\xE5got h\xE5ller p\xE5 att ta slut.",open:"\xD6ppna",labelsText:"Skriv ut QR-etiketter f\xF6r humidorer, hyllor och l\xE5dor, och koppla Home Assistants NFC-taggar till dem.",placesTitle:"Platser",addPlace:"L\xE4gg till plats",placeSensors:{one:"{count} sensor",other:"{count} sensorer"},placeHome:"hemma",placeAway:"borta",exportTitle:"Export",exportText:"Allt i en zip-fil (att spara eller flytta till en annan Home Assistant), eller som kalkylblad.",exportZip:"Allt med foton",exportNoPhotos:"Utan foton",exportStock:"Lager (CSV)",exportJournal:"R\xF6kdagbok (CSV)",printList:"Skriv ut lista",flavorsTitle:"Dina smaker",flavorsText:"L\xE4ggs till i smakhjulet under \u201DDina\u201D.",removeFlavor:"Ta bort {tag}",flavorPlaceholder:"t.ex. stall"},Cd=["importTitle","exportTitle","importSourceMyHumidor"];var Id={noneLeft:"Inga kvar",alreadyStock:"{cigar} har redan cigarrer i Vitola",alreadyReview:"Ett omd\xF6me av den h\xE4r cigarren samma dag finns redan i Vitola",fillShape:"format {value}",fillVitolaName:"vitolanamn {value}",fillLength:"l\xE4ngd {value}",fillRing:"ringm\xE5tt {value}",fillStrength:"styrka {value}",fillPhoto:"ett foto",fillCapacity:"kapacitet {value}",fillsIn:"Fyller i: {list}",nothingChanges:"Inget p\xE5 den \xE4ndras.",sending:"Skickar s\xE4kerhetskopian\u2026 {pct}%",pickTitle:"V\xE4lj s\xE4kerhetskopian",pickBefore:"G\xF6r en s\xE4kerhetskopia med foton i My Humidor och spara den i Filer. V\xE4lj sedan",pickAll:"alla",pickMiddle:"dess filer h\xE4r: metadatafilen och varje delfil",pickAfter:", eller en zip-fil med dem.",pickNote:"Inget sparas f\xF6rr\xE4n du har granskat f\xF6rhandsvisningen och tryckt p\xE5 Importera. Cigarrer, omd\xF6men och humidorer som redan finns i Vitola skrivs aldrig \xF6ver: bara tomma f\xE4lt fylls i.",chooseFiles:"V\xE4lj filer",humidorsTitle:"Humidorer",humidorsText:"Varje l\xE5da i My Humidor blir en egen humidor. Skicka den till en ny eller till en du redan har.",boxSize:{one:"{count} cigarr",other:"{count} cigarrer"},goesTo:"Hamnar i",newHumidor:"Ny humidor \u201D{name}\u201D",shelf:"Hylla",noShelf:"Ingen hylla",cigarsTitle:"Cigarrer",cigarsText:"My Humidor sparar namnet som en enda text. Kontrollera m\xE4rke och serie, eller v\xE4lj cigarren om den redan finns i Vitola.",cigar:"Cigarr",newCigar:"Ny cigarr",brand:"M\xE4rke",line:"Serie",vitolaName:"Vitolanamn",shape:"Format",ring:"ringm\xE5tt {value}",tickSome:"Bocka f\xF6r lager eller cigarrstunder nedan.",stockTitle:"Lager",rows:{one:"{count} rad",other:"{count} rader"},stockText:"Antalet \xE4r det som finns kvar nu; My Humidor sparar inte hur m\xE5nga som k\xF6ptes. Priserna \xE4r per cigarr.",currency:"Valuta",restGoal:"lagringsm\xE5l {goal}",smokeWithin:"r\xF6k inom {span}",photo:"foto",smokesTitle:"Cigarrstunder",reviewsCount:{one:"{count} omd\xF6me",other:"{count} omd\xF6men"},smokesText:"Betygen r\xE4knas om fr\xE5n 5 stj\xE4rnor till 100 po\xE4ng. \xD6vriga bed\xF6mningar sparas som text i sammanfattningen.",adds:"L\xE4gger till {cigars}, {purchases} ({sticks}) och {reviews}.",newCigars:{one:"{count} ny cigarr",other:"{count} nya cigarrer"},purchases:{one:"{count} k\xF6p",other:"{count} k\xF6p"},reviews:{one:"{count} omd\xF6me",other:"{count} omd\xF6men"},undoHint:"Du kan \xE5ngra det under Inst\xE4llningar s\xE5 l\xE4nge inget av det har anv\xE4nts.",importing:"Importerar\u2026",import:"Importera",needBrand:"Varje ny cigarr beh\xF6ver ett m\xE4rke.",imported:"Importerat",humidors:{one:"{count} humidor",other:"{count} humidorer"},cigars:{one:"{count} cigarr",other:"{count} cigarrer"},sticksAll:{one:"{count} cigarr",other:"{count} cigarrer"},photos:{one:"{count} foto",other:"{count} foton"},done:"{cigars}, {purchases} ({sticks}), {reviews} och {photos}",fieldsFilled:{one:"; {count} tomt f\xE4lt ifyllt",other:"; {count} tomma f\xE4lt ifyllda"},photosSkipped:{one:"{count} foto kunde inte l\xE4sas och togs inte med.",other:"{count} foton kunde inte l\xE4sas och togs inte med."},undoImport:"\xC5ngra importen",goToHumidors:"G\xE5 till humidorerna"},Pd=[];var Ed={pickTitle:"V\xE4lj CSV-filen",pickText:"En lagerlista eller en r\xF6kdagbok fr\xE5n ett kalkylark, en annan app eller Vitolas egen export. En fil i taget: lager eller dagbok. Sedan kontrollerar du vilken kolumn som \xE4r vilken.",pickExcel:"Fr\xE5n Excel eller Numbers: spara arket som CSV f\xF6rst (komma eller semikolon fungerar b\xE5da).",chooseFile:"V\xE4lj fil",tooBig:"Filen \xE4r f\xF6r stor (h\xF6gst {mb} MB). Dela upp den i mindre filer.",reading:"L\xE4ser filen\u2026",rereading:"L\xE4ser filen igen\u2026",fileTitle:"Filen",fileFacts:{one:"{count} rad \xB7 {delimiter} \xB7 {encoding}",other:"{count} rader \xB7 {delimiter} \xB7 {encoding}"},comma:"kommaseparerad",semicolon:"semikolonseparerad",tab:"tabbseparerad",kind:"Vad den inneh\xE5ller",kindStock:"Lager (cigarrer du har)",kindJournal:"R\xF6kdagbok (cigarrstunder)",decimal:"Decimaler",decimalDot:"12.50 (punkt)",decimalComma:"12,50 (komma)",dateOrder:"Datum",ymd:"\xC5r-m\xE5nad-dag",dmy:"Dag.m\xE5nad.\xE5r",mdy:"M\xE5nad/dag/\xE5r",lengthUnit:"L\xE4ngd i",lengthAuto:"Gissa f\xF6r varje v\xE4rde",inches:"Tum",mm:"Millimeter",scoreScale:"Betyg av",scaleAuto:"Gissa fr\xE5n filen",goalUnit:"Lagringsm\xE5l i",days:"Dagar",weeks:"Veckor",months:"M\xE5nader",columnsTitle:"Kolumner",columnsTextStock:"Vilken kolumn som inneh\xE5ller vad, gissat fr\xE5n rubrikerna. Bara m\xE4rke beh\xF6vs; utan en kolumn f\xF6r antal \xE4r varje rad en cigarr.",columnsTextJournal:"Vilken kolumn som inneh\xE5ller vad, gissat fr\xE5n rubrikerna. Bara m\xE4rke beh\xF6vs.",example:"t.ex. {value}",humidorsTextOne:"Filen s\xE4ger inte var cigarrerna ligger. V\xE4lj en humidor eller skapa en ny.",humidorsText:"Varje humidor som filen n\xE4mner hamnar i en du har eller en ny. En rads hylla anv\xE4nds n\xE4r humidorn har en hylla med det namnet.",newHumidor:"Ny humidor",humidorName:"Namn",defaultHumidor:"Importerad",otherShelf:"Hylla f\xF6r \xF6vriga rader",newShelves:"F\xE5r hyllorna {list}.",shelvesNotThere:"Inte hyllor i den h\xE4r humidorn: {list}. De raderna hamnar p\xE5 hyllan ovan.",needHumidorName:"En ny humidor beh\xF6ver ett namn.",cigarsText:"Rader med samma m\xE4rke, serie och vitolanamn \xE4r en cigarr. En du redan har v\xE4ljs; kontrollera resten.",fillWrapper:"t\xE4ckblad {value}",fillCountry:"ursprungsland {value}",fillPublished:"publicerat betyg {value}",tickSome:"Bocka i n\xE5gra rader nedan.",tickAll:"Bocka i alla",untickAll:"Bocka ur alla",stockText:"Varje rad blir ett k\xF6p av sina cigarrer. Rader f\xF6r en cigarr du redan har i lager b\xF6rjar urbockade.",journalText:"Varje rad blir ett omd\xF6me, inte taget ur lagret. En cigarrstund utan klockslag s\xE4tts till klockan 12.",rowName:"Rad {line}: {name}",score:"{score} po\xE4ng",dropped:"{field} \u201D{value}\u201D",leftOut:"Utel\xE4mnat, gick inte att l\xE4sa: {list}",moreRows:{one:"\u2026och {count} rad till, importeras som ibockad.",other:"\u2026och {count} rader till, importeras som ibockade."},error_no_brand:"Inget m\xE4rke",error_none_left:"Inga kvar",error_bad_quantity:"Antalet \xE4r inte ett heltal",addsStock:"L\xE4gger till {cigars}, {purchases} ({sticks}).",addsJournal:"L\xE4gger till {cigars} och {reviews}.",newStores:"Nya butiker: {list}.",newPlaces:"Nya platser: {list}.",doneStock:"{cigars} och {purchases} ({sticks})",doneJournal:"{cigars} och {reviews}",goToJournal:"G\xE5 till r\xF6kdagboken",field_name:"Cigarrnamn (m\xE4rke och serie ihop)",field_brand:"M\xE4rke",field_line:"Serie",field_vitola_name:"Vitolanamn",field_shape:"Format",field_size:"Storlek (l\xE4ngd \xD7 ringm\xE5tt)",field_length:"L\xE4ngd",field_ring:"Ringm\xE5tt",field_wrapper:"T\xE4ckblad",field_country:"Ursprungsland",field_strength:"Styrka",field_published_rating:"Publicerat betyg",field_quantity:"Antal cigarrer",field_price_each:"Pris per cigarr",field_price_total:"Pris totalt",field_currency:"Valuta",field_bought_on:"K\xF6pt den",field_into_humidor_on:"In i humidorn den",field_store:"Butik",field_humidor:"Humidor",field_shelf:"Hylla",field_box_code:"L\xE5dkod",field_box_date:"L\xE5ddatum",field_aging_goal:"Lagringsm\xE5l",field_aging_goal_unit:"Enhet f\xF6r lagringsm\xE5l",field_smoke_by:"R\xF6k senast (datum)",field_smoke_window:"R\xF6k inom",field_smoke_window_unit:"Enhet f\xF6r r\xF6k inom",field_notes:"Anteckningar",field_smoked_at:"R\xF6kt den",field_score:"Betyg",field_score_scale:"Betygsskala",field_duration:"Minuter",field_drink:"Dryck till",field_place:"Plats",field_would_buy_again:"K\xF6pa igen",field_favorite:"Favorit",field_first_third:"F\xF6rsta tredjedelen",field_second_third:"Andra tredjedelen",field_final_third:"Sista tredjedelen"},Hd=["field_humidor"];var Ld={sizeSmall:"Liten 40\xD725 mm",sizeMedium:"Mellan 60\xD735 mm",sizeLarge:"Stor 90\xD750 mm",styleApp:"Home Assistant-appen",styleWeb:"Webbadress",tagsError:"Kunde inte l\xE4sa Home Assistants taggar: {error}",printTitle:"Vitola-etiketter",copyFailed:"Kunde inte kopiera; markera l\xE4nken och kopiera den f\xF6r hand.",qrTitle:"QR-etiketter",qrText:"S\xE4tt en etikett p\xE5 en humidor, en hylla eller en l\xE5da. N\xE4r du skannar den med en telefon \xF6ppnas den platsen i Vitola; den \xE4ndrar aldrig ditt lager. En etikett inneh\xE5ller bara en l\xE4nk (inget l\xF6senord, ingen token), och f\xF6r att \xF6ppna den kr\xE4vs fortfarande din inloggning i Home Assistant.",codeOpens:"Koden \xF6ppnar",appText:"Home Assistant-appen i telefonen, hemma eller borta. Fungerar p\xE5 iPhone och Android d\xE4r appen \xE4r inst\xE4lld (med flera servrar fr\xE5gar appen vilken). En telefon utan appen kan inte \xF6ppna den.",address:"Adress",webText:"\xD6ppnas i vilken webbl\xE4sare eller kameraapp som helst, men bara d\xE4r adressen fungerar: en adress inom ditt hem fungerar bara hemma. Anv\xE4nd den externa adressen (eller appen) f\xF6r etiketter du skannar borta.",size:"Storlek",whatToLabel:"Vad ska f\xE5 etikett",none:"Inga",all:"Alla",addHumidorFirst:"L\xE4gg till en humidor f\xF6rst.",count:{one:"{count} etikett",other:"{count} etiketter"},print:"Skriv ut",previewText:"Tryck p\xE5 en etikett f\xF6r att se den stort, spara den som bild eller kopiera l\xE4nken. Utskriften anv\xE4nder webbl\xE4sarens utskriftsdialog; klipp l\xE4ngs de streckade linjerna.",theHumidor:"Humidorn",shelf:"Hylla: {shelf}",box:"L\xE5da: {name}",cigar:"Cigarr: {name}",deletedWord:"borttagen",deleted:"(borttagen)",thisCodeOpens:"Den h\xE4r koden \xF6ppnar:",saveImage:"Spara bild",copied:"Kopierad",copyLink:"Kopiera l\xE4nk",nfcWrite:"L\xE4nken kan ocks\xE5 skrivas till en NFC-tagg med valfri app f\xF6r att skriva NFC.",nfcTitle:"NFC-taggar",noTagIntegration:"Home Assistants integration Taggar \xE4r inte laddad h\xE4r, s\xE5 NFC-taggar kan inte kopplas. Den ing\xE5r i Home Assistants standardinstallation.",nfcText:"Skriv en tagg med Home Assistant-appen (Inst\xE4llningar \u2192 Taggar \u2192 L\xE4gg till tagg \u2192 Skriv) och koppla den sedan h\xE4r. N\xE4r den skannas skickar Vitola \u201DTagg skannad\u201D p\xE5 sin aktivitetsh\xE4ndelse (f\xF6r automationer) och, om du l\xE5ter det vara p\xE5, en avisering till telefonen som skannade den som \xF6ppnar sidan. En skanning \xF6ppnar aldrig en sida av sig sj\xE4lv: det avg\xF6r telefonen, se README.",loadingTags:"L\xE4ser in taggar\u2026",noTags:"Inga taggar \xE4n.",notLinked:"Inte kopplad",notify:"Skicka en avisering som \xF6ppnar sidan till telefonen som skannar den"},Ad=[];var Md={name:"Namn *",namePlaceholder:"Altanen",atHome:"Hemma",sensors:"Sensorer",sensorsText:"L\xE4ses av vid tiden f\xF6r varje cigarrstund h\xE4r.",sensorsIndoor:"Inomhus anv\xE4nds bara dessa.",sensorsOutdoor:"Utomhus g\xE5r dessa f\xF6re v\xE4derentiteten i Vitolas inst\xE4llningar.",location:"Position",locationText:"Valfritt. Med \u201DV\xE4der borta\u201D p\xE5slaget i Vitolas inst\xE4llningar f\xE5r cigarrstunder utomhus h\xE4r v\xE4dret fr\xE5n Open-Meteo f\xF6r dessa koordinater. I en kartapp kan du h\xE5lla fingret p\xE5 platsen f\xF6r att kopiera dem.",latitude:"Latitud",longitude:"Longitud",notes:"Anteckningar",usedBy:{one:"{count} omd\xF6me fr\xE5n den h\xE4r platsen",other:"{count} omd\xF6men fr\xE5n den h\xE4r platsen"},add:"L\xE4gg till plats",needName:"Ge den ett namn.",deleteConfirm:"Ta bort {name}?"},Nd=[];var Rd={tapColumn:"Tryck p\xE5 en stapel f\xF6r att se den",tapPoint:"Tryck p\xE5 en punkt f\xF6r att se den",tapDot:"Tryck p\xE5 en prick f\xF6r att se den",tapDotValue:"Tryck p\xE5 en prick f\xF6r att se den; h\xF6gre upp och l\xE4ngre \xE5t v\xE4nster \xE4r mer prisv\xE4rt",period12m:"Senaste 12 m\xE5naderna",publishedTitle:"Ni och de publicerade betygen",publishedSub:"En tidnings betyg mot ert snitt f\xF6r cigarren under perioden, st\xF6rsta skillnaden f\xF6rst.",publishedUnder:"I snitt ger ni dem {points} po\xE4ng under betygen.",publishedOver:"I snitt ger ni dem {points} po\xE4ng \xF6ver betygen.",publishedSame:"I snitt ger ni dem samma som betygen.",publishedRating:"Publicerat",publishedYours:"Ert",periodYear:"I \xE5r",periodAll:"All tid",groupBrand:"M\xE4rke",groupCountry:"Land",groupWrapper:"T\xE4ckblad",groupStrength:"Styrka",groupShape:"Format",rest0Short:"<1 m\xE5n",rest1Short:"1\u20133 m\xE5n",rest2Short:"3\u20136 m\xE5n",rest3Short:"6\u201312 m\xE5n",rest4Short:"1\u20132 \xE5r",rest5Short:"2 \xE5r+",rest0:"< 1 m\xE5nad",rest1:"1\u20133 m\xE5nader",rest2:"3\u20136 m\xE5nader",rest3:"6\u201312 m\xE5nader",rest4:"1\u20132 \xE5r",rest5:"2+ \xE5r",years:"{count} \xE5r",months:"{count} m\xE5nader",weeks:"{count} veckor",days:{one:"{count} dag",other:"{count} dagar"},daysShort:"{count} d",smokes:{one:"{count} cigarrstund",other:"{count} cigarrstunder"},readout:"{when}: {value}",nothingYet:"Inget \xE4n.",showFewer:"Visa f\xE4rre",showAll:"Visa alla {count}",emptyTitle:"Inget att r\xE4kna \xE4n",emptyText:"Statistiken fylls i n\xE4r du l\xE4gger till k\xF6p och loggar cigarrstunder.",goToHumidors:"G\xE5 till humidorerna",currency:"Valuta",collection:"Samling",collectionSub:"I dina humidorer nu, till ink\xF6pspris",tileSticks:"Cigarrer",tileCigars:"Sorter",tileValue:"V\xE4rde",tileValueSticks:"V\xE4rde, {sticks}",unpricedSticks:{one:"{count} cigarr utan pris.",other:"{count} cigarrer utan pris."},valueIn:"V\xE4rde ({currency})",noSticks:"Inga cigarrer i dina humidorer.",noScores:"inga betyg",average:"snitt {score}",smoking:"Cigarrstund",tileSmokes:"Cigarrstunder",tileAverageScore:"Snittbetyg",tileFromHumidors:"Fr\xE5n dina humidorer",tileElsewhere:"Annat h\xE5ll",smokesPerMonth:"Cigarrstunder per m\xE5nad",smokesPerYear:"Cigarrstunder per \xE5r",scorePerMonth:"Snittbetyg per m\xE5nad",scorePerYear:"Snittbetyg per \xE5r",places:"Platser",removedPlace:"Borttagen plats",noPlace:"Ingen plats",indoorOutdoor:"Inomhus eller utomhus",pairings:"Dryckesval",noSmokes:"Inga cigarrstunder under perioden.",taste:"Smak",flavorsTitle:"Smaker du noterat oftast",flavorsSub:"I {smokes} med smaker",noFlavors:"Inga smaker noterade under perioden.",scoreBy:"Snittbetyg per",noScored:"Inga cigarrstunder med betyg under perioden.",money:"Pengar",atPurchasePrice:"Till ink\xF6pspris",atPurchasePriceIn:"Till ink\xF6pspris, i {currency}",tileSpent:"Spenderat",tileSticksBought:"K\xF6pta cigarrer",tilePerStick:"Per cigarr",spendPerMonth:"Utgifter per m\xE5nad",spendPerYear:"Utgifter per \xE5r",noPriced:"Inga k\xF6p med pris under perioden.",unpricedPurchases:{one:"{count} k\xF6p utan pris \xE4r inte medr\xE4knat.",other:"{count} k\xF6p utan pris \xE4r inte medr\xE4knade."},bestValue:"Mest prisv\xE4rt",bestValueSub:"Snittbetyg mot pris per cigarr; listan \xE4r sorterad efter betyg f\xF6r pengarna.",bestDot:"{cigar}: {score} f\xF6r {price}",bestValueEmpty:"S\xE4tt betyg p\xE5 en cigarrstund av en cigarr du har betalat f\xF6r s\xE5 syns den h\xE4r.",noScoredSmokes:"inga cigarrstunder med betyg",averageFrom:"snitt {score} fr\xE5n {smokes}",aging:"Lagring",restedTitle:"Hur l\xE4nge dina cigarrer har lagrats",median:"H\xE4lften har lagrats {median} eller mer; den \xE4ldsta {oldest}.",scoreByRest:"Betyg efter lagring",scoreByRestSub:"Cigarrstunder fr\xE5n dina humidorer, efter hur l\xE4nge cigarren hade lagrats",eachSmoke:"Varje cigarrstund: betyg mot dagar i lagring",afterDays:"{cigar}: {score} efter {days}",noScoredFromHumidors:"Inga cigarrstunder med betyg fr\xE5n dina humidorer under perioden."},Fd=["readout","daysShort"];var Od={left:"R\xE4cker cirka {span} i din takt",none:"Inte r\xF6kt ur dina humidorer de senaste 12 m\xE5naderna, s\xE5 ingen takt \xE4n",smokeFirstTitle:"R\xF6k de h\xE4r f\xF6rst",smokeFirstEmpty:"Inget n\xE4rmar sig slutet av sitt f\xF6nster eller har lagrats mycket l\xE4ngre \xE4n du brukar.",runningOutTitle:"Snart slut",runningOutEmpty:"Inget du ger h\xF6gt betyg b\xF6rjar ta slut.",sticksLeft:{one:"{count} kvar",other:"{count} kvar"},windowEnded:"F\xF6nstret st\xE4ngde {date}",smokeBy:"R\xF6k senast {date}",restedBeyond:"Lagrad {rested}, du brukar r\xF6ka den efter {usual}",atPace:"cirka {span} i din takt",lowMark:"vid sin gr\xE4ns f\xF6r l\xE5gt lager",youScore:"du ger den {score}",more:{one:"{count} till",other:"{count} till"}},Dd=[];var Bd={title:"\xC5terst\xE4ll fr\xE5n en Vitola-zip",restored:"\xC5terst\xE4lld {when}.",restoredFrom:"\xC5terst\xE4lld {when} fr\xE5n en export gjord {exported}.",restoredBy:"\xC5terst\xE4lld {when} av Vitola {version}.",restoredFromBy:"\xC5terst\xE4lld {when} fr\xE5n en export gjord {exported} av Vitola {version}.",notEmpty:"\xC5terst\xE4llning g\xE5r bara in i ett tomt Vitola, s\xE5 inget h\xE4r skrivs \xF6ver. Det h\xE4r har {reasons}. I en ny Home Assistant \xE4r det tomt tills du l\xE4gger till n\xE5got; f\xF6r att b\xF6rja om, ta bort det f\xF6rst.",pickText:"Ta tillbaka en zip-fil gjord med Export: n\xE4r du flyttar till en ny Home Assistant eller b\xF6rjar om. Du ser vad den inneh\xE5ller innan n\xE5got sparas, och sedan g\xE5r allt in p\xE5 en g\xE5ng, eller inget.",pickZip:"V\xE4lj zip-filen",migrated:"Gjord av ett \xE4ldre Vitola (schema {schema}); den uppdateras p\xE5 v\xE4gen in.",smokesClosed:{one:"{count} cigarrstund som p\xE5gick n\xE4r zip-filen gjordes sparas som ett omd\xF6me, avslutat p\xE5 samma s\xE4tt som Vitola avslutar en som l\xE4mnats ig\xE5ng.",other:"{count} cigarrstunder som p\xE5gick n\xE4r zip-filen gjordes sparas som omd\xF6men, avslutade p\xE5 samma s\xE4tt som Vitola avslutar en som l\xE4mnats ig\xE5ng."},photosDropped:{one:"{count} foto finns inte i zip-filen (en export utan foton?), s\xE5 det tas inte med.",other:"{count} foton finns inte i zip-filen (en export utan foton?), s\xE5 de tas inte med."},thumbnailsMade:{one:"{count} saknad miniatyr skapas p\xE5 nytt.",other:"{count} saknade miniatyrer skapas p\xE5 nytt."},filesIgnored:{one:"{count} fil i zip-filen h\xF6r inte till n\xE5got och hoppas \xF6ver.",other:"{count} filer i zip-filen h\xF6r inte till n\xE5got och hoppas \xF6ver."},photosAttached:{one:"{count} kvitto- eller l\xE5dfoto som ett \xE4ldre Vitola l\xE4mnade l\xF6st beh\xE5lls med sitt k\xF6p.",other:"{count} kvitto- eller l\xE5dfoton som ett \xE4ldre Vitola l\xE4mnade l\xF6sa beh\xE5lls med sina k\xF6p."},linkCleared:"{link} t\xF6ms.",settingsLinkGone:"{link}: kopplingen beh\xE5lls och visas som borta tills du kopplar taggen igen.",exported:"Exporterad {when}.",exportedBy:"Exporterad {when} av Vitola {version}.",anExport:"En export.",anExportBy:"En export av Vitola {version}.",sticksInStock:{one:"{count} cigarr i lager",other:"{count} cigarrer i lager"},yourSettings:"dina inst\xE4llningar",notFoundTitle:"Hittas inte h\xE4r, kontrollera dem",notFoundText:"De h\xE4r sensorerna och entiteterna beh\xE5lls som de var, men den h\xE4r Home Assistant har ingen med det namnet. V\xE4lj r\xE4tt efter\xE5t.",peopleTitle:"Personer fr\xE5n den andra Home Assistant",peopleText:"Omd\xF6men och poster gjorda av anv\xE4ndare som inte finns i den h\xE4r Home Assistant visas som gjorda av en ok\xE4nd person. Bocka f\xF6r de som var du f\xF6r att g\xF6ra dem till dina.",personWasMe:{one:"Person {n} med {count} post var jag",other:"Person {n} med {count} poster var jag"},thePersonWasMe:{one:"Personen med {count} post var jag",other:"Personen med {count} poster var jag"},noUndo:"Inget sparas f\xF6rr\xE4n du trycker p\xE5 \xC5terst\xE4ll. Det g\xE5r inte att \xE5ngra: f\xF6r att g\xE5 tillbaka, b\xF6rja om med ett tomt Vitola.",restoring:"\xC5terst\xE4ller\u2026",restore:"\xC5terst\xE4ll",sending:"Skickar zip-filen\u2026 {pct}%",checking:"Kontrollerar varje post och foto\u2026",refused:"Den h\xE4r zip-filen kan inte \xE5terst\xE4llas. Inget sparades.",pickAnother:"V\xE4lj en annan zip-fil",done:"\xC5terst\xE4llt. Allt fr\xE5n zip-filen finns nu i Vitola."},jd=[];var qd={groupingLocation:"Var den ligger",groupingBrand:"Per m\xE4rke",groupingMenu:"Meny",helpLocation:"Per humidor, hylla och fack: en lista f\xF6r humidord\xF6rren.",helpBrand:"Varje cigarr per m\xE4rke, var den \xE4n ligger: samlarens huvudlista.",helpMenu:"M\xE4rke, cigarr, storlek, styrka och ditt betyg, att ge till en g\xE4st. Inga priser, antal eller platser.",titleLocation:"Det h\xE4r finns i humidorn",titleBrand:"Samling",titleMenu:"Cigarrmeny",colCigar:"Cigarr",colSize:"Storlek",colWrapper:"T\xE4ckblad",colStrength:"Styrka",colCount:"Antal",colLocation:"Plats",colDateIn:"Inlagd",colRested:"Lagrad",colPrice:"Per cigarr",colScore:"Mitt betyg",style:"Stil",humidors:"Humidorer",columns:"Kolumner",thumbnails:"Miniatyrbilder",prices:"Priser (per cigarr, och v\xE4rdet i summeringen)",heading:"Rubrik",title:"Titel",dateLine:"Dagens datum under titeln",print:"Skriv ut",shareFile:"Dela fil\u2026",saveFile:"Spara som fil",appIos:"Home Assistant-appen kan inte skriva ut. Dela eller spara filen och \xF6ppna den i Safari (eller Filer) f\xF6r att skriva ut den eller spara den som PDF, eller \xF6ppna Vitola i telefonens webbl\xE4sare och skriv ut d\xE4rifr\xE5n.",appAndroid:"Home Assistant-appen kan inte skriva ut. Spara filen och \xF6ppna den i Chrome f\xF6r att skriva ut den eller spara den som PDF, eller \xF6ppna Vitola i telefonens webbl\xE4sare och skriv ut d\xE4rifr\xE5n.",browserHint:"Webbl\xE4sarens utskriftsdialog kan ocks\xE5 spara den som PDF; v\xE4lj A4 eller Letter d\xE4r.",madeHere:"Skapad p\xE5 den h\xE4r enheten; Vitola skickar den ingenstans.",preview:"F\xF6rhandsvisning",noShelf:"Ingen hylla",otherBrand:"\xD6vrigt",cigarKinds:{one:"{count} sort",other:"{count} sorter"},noPrices:"Inga priser",unpriced:{one:"{count} cigarr utan pris",other:"{count} cigarrer utan pris"},empty:"Inget i lager.",restedYears:{one:"{count} \xE5r",other:"{count} \xE5r"},restedMonths:{one:"{count} m\xE5nad",other:"{count} m\xE5nader"},restedWeeks:{one:"{count} vecka",other:"{count} veckor"},restedDays:{one:"{count} dag",other:"{count} dagar"}},Vd=[];var zd={shapeSquare:"Kvadrat",shapeStory:"H\xF6g (story)",styleLight:"Ljus",styleDark:"M\xF6rk",weatherPartlycloudy:"Halvklart",weatherClearNight:"Klar natt",weatherLightningRainy:"\xC5ska",weatherSnowyRainy:"Sn\xF6blandat regn",weatherWindy:"Bl\xE5sigt",weatherWindyVariant:"Bl\xE5sigt och molnigt",smokedBy:"R\xF6kt av {name}",averageOf:"snitt av {count}",strength:"Styrka: {strength}",pairing:"Med {drink}",imageFailed:"Det gick inte att skapa bilden",photoFailed:"Fotot kunde inte laddas, s\xE5 kortet g\xF6rs utan det.",shareFailed:"Det gick inte att dela h\xE4r ({error}). Spara bilden i st\xE4llet.",reviewDeleted:"Det h\xE4r omd\xF6met har tagits bort.",cigarDeleted:"Den h\xE4r cigarren har tagits bort.",previewAlt:"Bilden som delas",making:"Skapar bilden\u2026",share:"Dela\u2026",saveImage:"Spara bild",madeHere:"Skapad p\xE5 den h\xE4r enheten; Vitola skickar den ingenstans.",holdToSave:"Du kan ocks\xE5 h\xE5lla fingret p\xE5 bilden ovan f\xF6r att spara den i Bilder.",shape:"Form",style:"Stil",photo:"Foto",usePhoto:"Anv\xE4nd det h\xE4r fotot",noPhoto:"Inget foto",alsoShow:"Visa ocks\xE5",alsoShowHelp:"Av om du inte kryssar i dem: den h\xE4r bilden l\xE4mnar ditt hem.",where:"Var",weather:"V\xE4der",smoker:"Vem som r\xF6kte den",nothingToAdd:"Inget mer att l\xE4gga till f\xF6r den h\xE4r cigarrstunden.",never:"Aldrig p\xE5 kortet: koordinater, humidornamn, priser, butiker och andra anteckningar \xE4n sammanfattningen."},Wd=[];var Ud={heading:"Ditt \xE5r",shareHeading:"Dela ditt \xE5r",statsLink:"Ditt cigarr\xE5r",statsLinkText:"Ditt \xE5r {year}: cigarrstunder, favoriter och nya uppt\xE4ckter.",noneTitle:"Inget att se tillbaka p\xE5 \xE4n",noneText:"Ditt \xE5r visar cigarrstunderna du loggat under ett kalender\xE5r. \xC5rets \xF6ppnar den 1 december, tidigare \xE5r s\xE5 fort de har en cigarrstund av dig.",noSmokes:"Du loggade inga cigarrstunder under {year}.",title:"Ditt \xE5r {year}",shareButton:"Dela som bild",tileSmokes:{one:"cigarrstund",other:"cigarrstunder"},tileHours:{one:"timme r\xF6kt",other:"timmar r\xF6kta"},tileNewBrands:{one:"nytt m\xE4rke",other:"nya m\xE4rken"},tileNewCountries:{one:"nytt land",other:"nya l\xE4nder"},untimed:{one:"{count} cigarrstund saknar tid och r\xE4knas inte i timmarna.",other:"{count} cigarrstunder saknar tid och r\xE4knas inte i timmarna."},noTimes:"Ingen av \xE5rets cigarrstunder har en tid, s\xE5 det finns inga timmar att r\xE4kna ihop.",highlights:"H\xF6jdpunkter",topScored:"H\xF6gst betyg",mostSmoked:"Mest r\xF6kt",longestRested:"L\xE4ngst lagrad",favoritePlace:"Favoritplats",busiestMonth:"Flitigaste m\xE5naden",newBrands:"Nya m\xE4rken",newCountries:"Nya l\xE4nder",cigarScore:"{cigar} \xB7 {score}",cigarTimes:{one:"{cigar} \xB7 en g\xE5ng",other:"{cigar} \xB7 {count} g\xE5nger"},cigarRested:"{cigar} \xB7 {rest}",placeSmokes:{one:"{place} \xB7 {count} cigarrstund",other:"{place} \xB7 {count} cigarrstunder"},monthSmokes:{one:"{month} \xB7 {count} cigarrstund",other:"{month} \xB7 {count} cigarrstunder"},perMonth:"Cigarrstunder per m\xE5nad",monthReadout:"{month}: {smokes}",smokes:{one:"{count} cigarrstund",other:"{count} cigarrstunder"},topFlavors:"Vanligaste smakerna",flavorsSub:"Hur m\xE5nga cigarrstunder som hade varje smak, i n\xE5gon tredjedel.",withOthers:"S\xE4llskap",togetherText:"{smokes} i s\xE4llskap, vid {gatherings}.",gatherings:{one:"{count} tillf\xE4lle",other:"{count} tillf\xE4llen"},togetherSmokes:{one:"{count} cigarrstund i s\xE4llskap",other:"{count} cigarrstunder i s\xE4llskap"},smokedWith:"R\xF6kte med",someone:"N\xE5gon",guest:"G\xE4st",cardKicker:"Mitt cigarr\xE5r",cardKickerName:"Mitt cigarr\xE5r \xB7 {name}",previewAlt:"Ditt \xE5r {year} som bild",alsoShowHelp:"Av varje g\xE5ng du \xF6ppnar det h\xE4r. Bara det du kryssar i kommer med p\xE5 bilden.",tickPlace:"Favoritplats",tickPeople:"Vilka du r\xF6kte med",tickName:"Ditt namn",never:"Aldrig p\xE5 bilden: priser, butiker, humidorer, var platser ligger eller anteckningar."},Gd=["cigarScore","cigarRested","monthReadout"];var Kd={addPurchase:"L\xE4gg till k\xF6p",editPurchase:"\xC4ndra k\xF6p",editHumidor:"\xC4ndra humidor",addHumidor:"L\xE4gg till humidor",editCigar:"\xC4ndra cigarr",climate:"Klimat",addToWishlist:"L\xE4gg till i \xF6nskelistan",settings:"Inst\xE4llningar",import:"Importera fr\xE5n My Humidor",importCsv:"Importera fr\xE5n en CSV-fil",editPlace:"\xC4ndra plats",addPlace:"L\xE4gg till plats",review:"Omd\xF6me",editReview:"\xC4ndra omd\xF6me",logSmoke:"Logga en cigarrstund",pick:"Vad ska jag r\xF6ka?",smoke:"Cigarrstund",print:"Skriv ut lista",share:"Dela som bild",humidor:"Humidor",box:"L\xE5da",labels:"Etiketter och taggar",count:"Inventering",countHistory:"Tidigare inventeringar",gathering:"R\xF6ka med andra",editGathering:"\xC4ndra s\xE4llskap",addCigar:"L\xE4gg till en cigarr",supplies:"Tillbeh\xF6r",addSupply:"L\xE4gg till tillbeh\xF6r",editSupply:"\xC4ndra tillbeh\xF6r",reviewDeleted:"Det h\xE4r omd\xF6met har tagits bort.",photoTooLarge:"Fotot \xE4r f\xF6r stort"},Yd=["humidor"];var Qd={emptyTitle:"Inga tillbeh\xF6r \xE4n",emptyText:"H\xE5ll r\xE4kningen p\xE5 fuktpaket, fuktp\xE4rlor, butan och resten. Ge ett tillbeh\xF6r en niv\xE5 f\xF6r l\xE5gt lager s\xE5 s\xE4ger Vitola till n\xE4r det h\xE5ller p\xE5 att ta slut. N\xE4r du byter paket i en humidor kan du ta dem h\xE4rifr\xE5n.",add:"L\xE4gg till tillbeh\xF6r",lowCount:{one:"{count} h\xE5ller p\xE5 att ta slut",other:"{count} h\xE5ller p\xE5 att ta slut"},noneLow:"Inget h\xE5ller p\xE5 att ta slut",low:"snart slut",less:"En {name} mindre",more:"En {name} till",help:"Tryck p\xE5 ett tillbeh\xF6r f\xF6r att \xE4ndra det. N\xE4r du byter paket i en humidor erbjuder formul\xE4ret att ta dem h\xE4rifr\xE5n.",rh:"{rh} % RF",unitPack:{one:"{count} paket",other:"{count} paket"},unitJar:{one:"{count} burk",other:"{count} burkar"},unitCan:{one:"{count} flaska",other:"{count} flaskor"},unitBox:{one:"{count} ask",other:"{count} askar"},unitSheet:{one:"{count} ark",other:"{count} ark"},unitPiece:{one:"{count} st",other:"{count} st"},kind:"Sort",rhLabel:"RF %",size:"Storlek",sizePlaceholder:"60 g",name:"Namn *",namePlaceholder:"Destillerat vatten",packName:"Boveda {rh} %",nameMissing:"Ge den ett namn.",notANumber:"Antal \xE4r hela tal.",count:"Antal",unit:"Enhet",threshold:"Varna f\xF6r l\xE5gt lager vid",optional:"Valfritt",thresholdHelp:"Vitola s\xE4ger till n\xE4r s\xE5 h\xE4r m\xE5nga eller f\xE4rre \xE4r kvar. L\xE4mna tomt om du aldrig vill bli p\xE5mind.",note:"Anteckning",confirmDelete:"Ta bort {name}?",gone:"Tillbeh\xF6ret \xE4r borttaget."},Jd=["sizePlaceholder","packName"];var Zd={humidors:"Humidorer",journal:"R\xF6kdagbok",wishlist:"\xD6nskelista",stats:"Statistik",settings:"Inst\xE4llningar"},Xd=[];var ec={settingsTitle:"Plats fr\xE5n min position",settingsCheck:"F\xF6resl\xE5 var jag r\xF6ker utifr\xE5n min position",settingsText:"N\xE4r du b\xF6rjar r\xF6ka eller loggar en cigarrstund l\xE4ser Vitola var din person var vid den tiden ur Home Assistants historik och f\xF6resl\xE5r den sparade plats du var p\xE5 (inom 300 m), eller en plats hemma om du var hemma. Det kr\xE4ver en person kopplad till din anv\xE4ndare, med en telefon som rapporterar sin position. Inget l\xE4mnar din Home Assistant, och bara platsen du beh\xE5ller sparas.",fromLocation:"Fr\xE5n din position",useMyLocation:"Anv\xE4nd min position",noLocation:"Home Assistant har ingen position f\xF6r dig just nu."},tc=[];var rc={tapSpoke:"Tryck p\xE5 en smakgrupp f\xF6r att se den",yourPalate:"Din smakprofil",noneYours:"Inget av dina omd\xF6men under perioden har smaker \xE4n.",fromSmokes:{one:"Fr\xE5n {count} av dina cigarrstunder med smaker.",other:"Fr\xE5n {count} av dina cigarrstunder med smaker."},weighting:"Smakerna r\xE4knas efter hur starka de \xE4r i varje tredjedel: 1,5 g\xE5nger s\xE5 mycket i cigarrstunder du gav h\xF6gre betyg \xE4n ditt snitt, h\xE4lften s\xE5 mycket i dem under.",topFlavors:"Dina vanligaste smaker",smokes:{one:"{count} cigarrstund",other:"{count} cigarrstunder"},showAll:"Visa alla {count}",showFewer:"Visa f\xE4rre",ownTagsNote:"Taggar du lagt till sj\xE4lv r\xE4knas bland de vanligaste smakerna, men inte i diagrammet.",cigarProfile:"Smakprofil",everyone:"Alla",mine:"Mina",noneMine:"Inget av dina omd\xF6men av den h\xE4r cigarren har smaker \xE4n.",cigarFromSmokes:{one:"Fr\xE5n {count} cigarrstund med smaker.",other:"Fr\xE5n {count} cigarrstunder med smaker."},cigarWeighting:"Smakerna r\xE4knas efter hur starka de \xE4r i varje tredjedel.",compareWith:"J\xE4mf\xF6r med\u2026",stopComparing:"Sluta j\xE4mf\xF6ra"},ic=[];var sc={title:"Fler som den h\xE4r",howAlike:"Lika i smakprofil (60 %) och i t\xE4ckblad, styrka, land, format och storlek (40 %); bara i de senare f\xF6r cigarrer utan smaker i omd\xF6mena.",nothingAlike:"Inget i lagret liknar den h\xE4r s\xE4rskilt mycket.",askPicker:"Fler i Vad ska jag r\xF6ka?",question:"N\xE5got som liknar\u2026",anyCigar:"Vilken cigarr som helst",questionHint:"Mest lika f\xF6rst. Aldrig cigarren sj\xE4lv."},ac=[];var nc={open:"J\xE4mf\xF6r efter lagring",sub:{one:"{count} cigarrstund, kortast lagring f\xF6rst",other:"{count} cigarrstunder, kortast lagring f\xF6rst"},whose:"Vems cigarrstunder",mine:"Dina",everyone:"Alla",tooFew:"Inget att j\xE4mf\xF6ra \xE4n: det beh\xF6vs tv\xE5 cigarrstunder med den h\xE4r cigarren.",tooFewMine:"Det beh\xF6vs tv\xE5 av dina cigarrstunder med den h\xE4r cigarren f\xF6r att j\xE4mf\xF6ra. V\xE4lj Alla f\xF6r att se hush\xE5llets.",restUnknown:"Lagring ok\xE4nd",restUnknownWhy:"inte fr\xE5n ett k\xF6p",sameDay:"r\xF6kt samma dag som den kom in",chartTitle:"Betyg mot lagring",chartHint:"Tryck p\xE5 en prick f\xF6r att se den",chartNeeds:"Diagrammet visas n\xE4r tre cigarrstunder har betyg och k\xE4nd lagring.",dot:"{rest} \xB7 {score} \xB7 {date}",score:"Betyg",noScore:"Inget betyg",smokedBy:"R\xF6kt av",openReview:"\xD6ppna omd\xF6met"},oc=["dot"];var lc={hint:"Fyll i l\xE4ngd och ringm\xE5tt s\xE5 ritas cigarren i skala.",compare:"J\xE4mf\xF6r storlek",compareWith:"J\xE4mf\xF6r med",pickCigar:"V\xE4lj en cigarr",aria:"Cigarr ritad i skala, {length} l\xE5ng, ringm\xE5tt {ring}",ariaShape:"{shape} ritad i skala, {length} l\xE5ng, ringm\xE5tt {ring}",inches:{one:"{count} tum",other:"{count} tum"},millimetres:{one:"{count} millimeter",other:"{count} millimeter"},silhouette:"Siluett"},dc=[];var cc={title:"R\xF6kkalender",legend:"cigarrstunder per dag; tryck p\xE5 en dag f\xF6r att se dem",dayTitle:"{date}: {smokes}"},uc=["dayTitle"];var hc={note:"Du kan titta runt och logga dina egna cigarrstunder. En administrat\xF6r har st\xE4llt in att du bara kan l\xE4sa resten.",form:"En administrat\xF6r har st\xE4llt in att du bara kan l\xE4sa, s\xE5 det h\xE4r g\xE5r inte att \xE4ndra. Du kan fortfarande logga dina egna cigarrstunder.",settingsTitle:"Vem f\xE5r \xE4ndra",settingsText:"Alla f\xE5r \xE4ndra som standard. Den som bara f\xE5r l\xE4sa ser allt och loggar sina egna cigarrstunder (cigarren de r\xF6ker f\xF6rsvinner fortfarande ur lager), men kan inte \xE4ndra humidorer, cigarrer, k\xF6p, \xF6nskelistan eller inst\xE4llningar.",readOnly:"Bara l\xE4sa",admin:"Administrat\xF6r \xB7 f\xE5r alltid \xE4ndra",readOnlyAria:"{name} f\xE5r bara l\xE4sa"},pc=[];var mc={common:Il,enum:El,flavor:Ll,humidors:Ml,humidorForm:Rl,climate:Ol,calibration:Bl,door:ql,box:zl,card:Ul,cigar:Kl,cigarForm:Ql,purchase:Zl,bandScan:ed,photos:rd,aging:sd,wishlist:nd,links:ld,review:cd,reviewForm:hd,journal:md,smoke:fd,gathering:_d,blind:yd,pick:wd,count:$d,settings:Td,importer:Id,csvImport:Ed,labels:Ld,place:Md,stats:Rd,pace:Od,restore:Bd,print:qd,share:zd,year:Ud,panel:Kd,nav:Zd,where:ec,palate:rc,like:sc,compare:nc,scale:lc,smokeCalendar:cc,supplies:Qd,access:hc},gc={common:Pl,enum:Hl,flavor:Al,humidors:Nl,humidorForm:Fl,climate:Dl,calibration:jl,door:Vl,box:Wl,card:Gl,cigar:Yl,cigarForm:Jl,purchase:Xl,bandScan:td,photos:id,aging:ad,wishlist:od,links:dd,review:ud,reviewForm:pd,journal:gd,smoke:vd,gathering:bd,blind:kd,pick:xd,count:Sd,settings:Cd,importer:Pd,csvImport:Hd,labels:Ad,place:Nd,stats:Fd,pace:Dd,restore:jd,print:Vd,share:Wd,year:Gd,panel:Yd,nav:Xd,where:tc,palate:ic,like:ac,compare:oc,scale:dc,smokeCalendar:uc,supplies:Jd,access:pc};var Ei={sv:{name:"Swedish",areas:mc,same:gc},es:{name:"Spanish",areas:Tl,same:Cl}};wi("en",Ln);for(let[n,{areas:a}]of Object.entries(Ei))wi(n,a);for(let n of["en",...Object.keys(Ei)]){let a=ki,e={},t=`strings_${n}_`;for(let[i,s]of Object.entries(a))i.startsWith(t)&&(e[i.slice(t.length)]=s);On(n,a[`exceptions_${n}`],e)}function x(n,a){customElements.get(n)||customElements.define(n,a)}var yr=globalThis,kr=yr.ShadowRoot&&(yr.ShadyCSS===void 0||yr.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Hi=Symbol(),fc=new WeakMap,tr=class{constructor(a,e,t){if(this._$cssResult$=!0,t!==Hi)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=a,this.t=e}get styleSheet(){let a=this.o,e=this.t;if(kr&&a===void 0){let t=e!==void 0&&e.length===1;t&&(a=fc.get(e)),a===void 0&&((this.o=a=new CSSStyleSheet).replaceSync(this.cssText),t&&fc.set(e,a))}return a}toString(){return this.cssText}},vc=n=>new tr(typeof n=="string"?n:n+"",void 0,Hi),k=(n,...a)=>{let e=n.length===1?n[0]:a.reduce((t,i,s)=>t+(o=>{if(o._$cssResult$===!0)return o.cssText;if(typeof o=="number")return o;throw Error("Value passed to 'css' function must be a 'css' function result: "+o+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+n[s+1],n[0]);return new tr(e,n,Hi)},_c=(n,a)=>{if(kr)n.adoptedStyleSheets=a.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of a){let t=document.createElement("style"),i=yr.litNonce;i!==void 0&&t.setAttribute("nonce",i),t.textContent=e.cssText,n.appendChild(t)}},Li=kr?n=>n:n=>n instanceof CSSStyleSheet?(a=>{let e="";for(let t of a.cssRules)e+=t.cssText;return vc(e)})(n):n;var{is:ym,defineProperty:km,getOwnPropertyDescriptor:wm,getOwnPropertyNames:xm,getOwnPropertySymbols:$m,getPrototypeOf:Sm}=Object,wr=globalThis,bc=wr.trustedTypes,Tm=bc?bc.emptyScript:"",Cm=wr.reactiveElementPolyfillSupport,rr=(n,a)=>n,Ai={toAttribute(n,a){switch(a){case Boolean:n=n?Tm:null;break;case Object:case Array:n=n==null?n:JSON.stringify(n)}return n},fromAttribute(n,a){let e=n;switch(a){case Boolean:e=n!==null;break;case Number:e=n===null?null:Number(n);break;case Object:case Array:try{e=JSON.parse(n)}catch{e=null}}return e}},kc=(n,a)=>!ym(n,a),yc={attribute:!0,type:String,converter:Ai,reflect:!1,useDefault:!1,hasChanged:kc};Symbol.metadata??=Symbol("metadata"),wr.litPropertyMetadata??=new WeakMap;var Ve=class extends HTMLElement{static addInitializer(a){this._$Ei(),(this.l??=[]).push(a)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(a,e=yc){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(a)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(a,e),!e.noAccessor){let t=Symbol(),i=this.getPropertyDescriptor(a,t,e);i!==void 0&&km(this.prototype,a,i)}}static getPropertyDescriptor(a,e,t){let{get:i,set:s}=wm(this.prototype,a)??{get(){return this[e]},set(o){this[e]=o}};return{get:i,set(o){let c=i?.call(this);s?.call(this,o),this.requestUpdate(a,c,t)},configurable:!0,enumerable:!0}}static getPropertyOptions(a){return this.elementProperties.get(a)??yc}static _$Ei(){if(this.hasOwnProperty(rr("elementProperties")))return;let a=Sm(this);a.finalize(),a.l!==void 0&&(this.l=[...a.l]),this.elementProperties=new Map(a.elementProperties)}static finalize(){if(this.hasOwnProperty(rr("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(rr("properties"))){let e=this.properties,t=[...xm(e),...$m(e)];for(let i of t)this.createProperty(i,e[i])}let a=this[Symbol.metadata];if(a!==null){let e=litPropertyMetadata.get(a);if(e!==void 0)for(let[t,i]of e)this.elementProperties.set(t,i)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let i=this._$Eu(e,t);i!==void 0&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(a){let e=[];if(Array.isArray(a)){let t=new Set(a.flat(1/0).reverse());for(let i of t)e.unshift(Li(i))}else a!==void 0&&e.push(Li(a));return e}static _$Eu(a,e){let t=e.attribute;return t===!1?void 0:typeof t=="string"?t:typeof a=="string"?a.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(a=>this.enableUpdating=a),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(a=>a(this))}addController(a){(this._$EO??=new Set).add(a),this.renderRoot!==void 0&&this.isConnected&&a.hostConnected?.()}removeController(a){this._$EO?.delete(a)}_$E_(){let a=new Map,e=this.constructor.elementProperties;for(let t of e.keys())this.hasOwnProperty(t)&&(a.set(t,this[t]),delete this[t]);a.size>0&&(this._$Ep=a)}createRenderRoot(){let a=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return _c(a,this.constructor.elementStyles),a}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(a=>a.hostConnected?.())}enableUpdating(a){}disconnectedCallback(){this._$EO?.forEach(a=>a.hostDisconnected?.())}attributeChangedCallback(a,e,t){this._$AK(a,t)}_$ET(a,e){let t=this.constructor.elementProperties.get(a),i=this.constructor._$Eu(a,t);if(i!==void 0&&t.reflect===!0){let s=(t.converter?.toAttribute!==void 0?t.converter:Ai).toAttribute(e,t.type);this._$Em=a,s==null?this.removeAttribute(i):this.setAttribute(i,s),this._$Em=null}}_$AK(a,e){let t=this.constructor,i=t._$Eh.get(a);if(i!==void 0&&this._$Em!==i){let s=t.getPropertyOptions(i),o=typeof s.converter=="function"?{fromAttribute:s.converter}:s.converter?.fromAttribute!==void 0?s.converter:Ai;this._$Em=i;let c=o.fromAttribute(e,s.type);this[i]=c??this._$Ej?.get(i)??c,this._$Em=null}}requestUpdate(a,e,t,i=!1,s){if(a!==void 0){let o=this.constructor;if(i===!1&&(s=this[a]),t??=o.getPropertyOptions(a),!((t.hasChanged??kc)(s,e)||t.useDefault&&t.reflect&&s===this._$Ej?.get(a)&&!this.hasAttribute(o._$Eu(a,t))))return;this.C(a,e,t)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(a,e,{useDefault:t,reflect:i,wrapped:s},o){t&&!(this._$Ej??=new Map).has(a)&&(this._$Ej.set(a,o??e??this[a]),s!==!0||o!==void 0)||(this._$AL.has(a)||(this.hasUpdated||t||(e=void 0),this._$AL.set(a,e)),i===!0&&this._$Em!==a&&(this._$Eq??=new Set).add(a))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let a=this.scheduleUpdate();return a!=null&&await a,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,s]of this._$Ep)this[i]=s;this._$Ep=void 0}let t=this.constructor.elementProperties;if(t.size>0)for(let[i,s]of t){let{wrapped:o}=s,c=this[i];o!==!0||this._$AL.has(i)||c===void 0||this.C(i,void 0,s,c)}}let a=!1,e=this._$AL;try{a=this.shouldUpdate(e),a?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(t){throw a=!1,this._$EM(),t}a&&this._$AE(e)}willUpdate(a){}_$AE(a){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(a)),this.updated(a)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(a){return!0}update(a){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(a){}firstUpdated(a){}};Ve.elementStyles=[],Ve.shadowRootOptions={mode:"open"},Ve[rr("elementProperties")]=new Map,Ve[rr("finalized")]=new Map,Cm?.({ReactiveElement:Ve}),(wr.reactiveElementVersions??=[]).push("2.1.2");var Ni=globalThis,wc=n=>n,xr=Ni.trustedTypes,xc=xr?xr.createPolicy("lit-html",{createHTML:n=>n}):void 0,Ri="$lit$",ze=`lit$${Math.random().toFixed(9).slice(2)}$`,Fi="?"+ze,Im=`<${Fi}>`,bt=document,sr=()=>bt.createComment(""),ar=n=>n===null||typeof n!="object"&&typeof n!="function",Oi=Array.isArray,Pc=n=>Oi(n)||typeof n?.[Symbol.iterator]=="function",Mi=`[ 	
\f\r]`,ir=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,$c=/-->/g,Sc=/>/g,vt=RegExp(`>|${Mi}(?:([^\\s"'>=/]+)(${Mi}*=${Mi}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Tc=/'/g,Cc=/"/g,Ec=/^(?:script|style|textarea|title)$/i,Di=n=>(a,...e)=>({_$litType$:n,strings:a,values:e}),l=Di(1),z=Di(2),Vw=Di(3),We=Symbol.for("lit-noChange"),h=Symbol.for("lit-nothing"),Ic=new WeakMap,_t=bt.createTreeWalker(bt,129);function Hc(n,a){if(!Oi(n)||!n.hasOwnProperty("raw"))throw Error("invalid template strings array");return xc!==void 0?xc.createHTML(a):a}var Lc=(n,a)=>{let e=n.length-1,t=[],i,s=a===2?"<svg>":a===3?"<math>":"",o=ir;for(let c=0;c<e;c++){let d=n[c],u,p,m=-1,g=0;for(;g<d.length&&(o.lastIndex=g,p=o.exec(d),p!==null);)g=o.lastIndex,o===ir?p[1]==="!--"?o=$c:p[1]!==void 0?o=Sc:p[2]!==void 0?(Ec.test(p[2])&&(i=RegExp("</"+p[2],"g")),o=vt):p[3]!==void 0&&(o=vt):o===vt?p[0]===">"?(o=i??ir,m=-1):p[1]===void 0?m=-2:(m=o.lastIndex-p[2].length,u=p[1],o=p[3]===void 0?vt:p[3]==='"'?Cc:Tc):o===Cc||o===Tc?o=vt:o===$c||o===Sc?o=ir:(o=vt,i=void 0);let f=o===vt&&n[c+1].startsWith("/>")?" ":"";s+=o===ir?d+Im:m>=0?(t.push(u),d.slice(0,m)+Ri+d.slice(m)+ze+f):d+ze+(m===-2?c:f)}return[Hc(n,s+(n[e]||"<?>")+(a===2?"</svg>":a===3?"</math>":"")),t]},nr=class n{constructor({strings:a,_$litType$:e},t){let i;this.parts=[];let s=0,o=0,c=a.length-1,d=this.parts,[u,p]=Lc(a,e);if(this.el=n.createElement(u,t),_t.currentNode=this.el.content,e===2||e===3){let m=this.el.content.firstChild;m.replaceWith(...m.childNodes)}for(;(i=_t.nextNode())!==null&&d.length<c;){if(i.nodeType===1){if(i.hasAttributes())for(let m of i.getAttributeNames())if(m.endsWith(Ri)){let g=p[o++],f=i.getAttribute(m).split(ze),b=/([.?@])?(.*)/.exec(g);d.push({type:1,index:s,name:b[2],strings:f,ctor:b[1]==="."?Sr:b[1]==="?"?Tr:b[1]==="@"?Cr:kt}),i.removeAttribute(m)}else m.startsWith(ze)&&(d.push({type:6,index:s}),i.removeAttribute(m));if(Ec.test(i.tagName)){let m=i.textContent.split(ze),g=m.length-1;if(g>0){i.textContent=xr?xr.emptyScript:"";for(let f=0;f<g;f++)i.append(m[f],sr()),_t.nextNode(),d.push({type:2,index:++s});i.append(m[g],sr())}}}else if(i.nodeType===8)if(i.data===Fi)d.push({type:2,index:s});else{let m=-1;for(;(m=i.data.indexOf(ze,m+1))!==-1;)d.push({type:7,index:s}),m+=ze.length-1}s++}}static createElement(a,e){let t=bt.createElement("template");return t.innerHTML=a,t}};function yt(n,a,e=n,t){if(a===We)return a;let i=t!==void 0?e._$Co?.[t]:e._$Cl,s=ar(a)?void 0:a._$litDirective$;return i?.constructor!==s&&(i?._$AO?.(!1),s===void 0?i=void 0:(i=new s(n),i._$AT(n,e,t)),t!==void 0?(e._$Co??=[])[t]=i:e._$Cl=i),i!==void 0&&(a=yt(n,i._$AS(n,a.values),i,t)),a}var $r=class{constructor(a,e){this._$AV=[],this._$AN=void 0,this._$AD=a,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(a){let{el:{content:e},parts:t}=this._$AD,i=(a?.creationScope??bt).importNode(e,!0);_t.currentNode=i;let s=_t.nextNode(),o=0,c=0,d=t[0];for(;d!==void 0;){if(o===d.index){let u;d.type===2?u=new Et(s,s.nextSibling,this,a):d.type===1?u=new d.ctor(s,d.name,d.strings,this,a):d.type===6&&(u=new Ir(s,this,a)),this._$AV.push(u),d=t[++c]}o!==d?.index&&(s=_t.nextNode(),o++)}return _t.currentNode=bt,i}p(a){let e=0;for(let t of this._$AV)t!==void 0&&(t.strings!==void 0?(t._$AI(a,t,e),e+=t.strings.length-2):t._$AI(a[e])),e++}},Et=class n{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(a,e,t,i){this.type=2,this._$AH=h,this._$AN=void 0,this._$AA=a,this._$AB=e,this._$AM=t,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let a=this._$AA.parentNode,e=this._$AM;return e!==void 0&&a?.nodeType===11&&(a=e.parentNode),a}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(a,e=this){a=yt(this,a,e),ar(a)?a===h||a==null||a===""?(this._$AH!==h&&this._$AR(),this._$AH=h):a!==this._$AH&&a!==We&&this._(a):a._$litType$!==void 0?this.$(a):a.nodeType!==void 0?this.T(a):Pc(a)?this.k(a):this._(a)}O(a){return this._$AA.parentNode.insertBefore(a,this._$AB)}T(a){this._$AH!==a&&(this._$AR(),this._$AH=this.O(a))}_(a){this._$AH!==h&&ar(this._$AH)?this._$AA.nextSibling.data=a:this.T(bt.createTextNode(a)),this._$AH=a}$(a){let{values:e,_$litType$:t}=a,i=typeof t=="number"?this._$AC(a):(t.el===void 0&&(t.el=nr.createElement(Hc(t.h,t.h[0]),this.options)),t);if(this._$AH?._$AD===i)this._$AH.p(e);else{let s=new $r(i,this),o=s.u(this.options);s.p(e),this.T(o),this._$AH=s}}_$AC(a){let e=Ic.get(a.strings);return e===void 0&&Ic.set(a.strings,e=new nr(a)),e}k(a){Oi(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,t,i=0;for(let s of a)i===e.length?e.push(t=new n(this.O(sr()),this.O(sr()),this,this.options)):t=e[i],t._$AI(s),i++;i<e.length&&(this._$AR(t&&t._$AB.nextSibling,i),e.length=i)}_$AR(a=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);a!==this._$AB;){let t=wc(a).nextSibling;wc(a).remove(),a=t}}setConnected(a){this._$AM===void 0&&(this._$Cv=a,this._$AP?.(a))}},kt=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(a,e,t,i,s){this.type=1,this._$AH=h,this._$AN=void 0,this.element=a,this.name=e,this._$AM=i,this.options=s,t.length>2||t[0]!==""||t[1]!==""?(this._$AH=Array(t.length-1).fill(new String),this.strings=t):this._$AH=h}_$AI(a,e=this,t,i){let s=this.strings,o=!1;if(s===void 0)a=yt(this,a,e,0),o=!ar(a)||a!==this._$AH&&a!==We,o&&(this._$AH=a);else{let c=a,d,u;for(a=s[0],d=0;d<s.length-1;d++)u=yt(this,c[t+d],e,d),u===We&&(u=this._$AH[d]),o||=!ar(u)||u!==this._$AH[d],u===h?a=h:a!==h&&(a+=(u??"")+s[d+1]),this._$AH[d]=u}o&&!i&&this.j(a)}j(a){a===h?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,a??"")}},Sr=class extends kt{constructor(){super(...arguments),this.type=3}j(a){this.element[this.name]=a===h?void 0:a}},Tr=class extends kt{constructor(){super(...arguments),this.type=4}j(a){this.element.toggleAttribute(this.name,!!a&&a!==h)}},Cr=class extends kt{constructor(a,e,t,i,s){super(a,e,t,i,s),this.type=5}_$AI(a,e=this){if((a=yt(this,a,e,0)??h)===We)return;let t=this._$AH,i=a===h&&t!==h||a.capture!==t.capture||a.once!==t.once||a.passive!==t.passive,s=a!==h&&(t===h||i);i&&this.element.removeEventListener(this.name,this,t),s&&this.element.addEventListener(this.name,this,a),this._$AH=a}handleEvent(a){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,a):this._$AH.handleEvent(a)}},Ir=class{constructor(a,e,t){this.element=a,this.type=6,this._$AN=void 0,this._$AM=e,this.options=t}get _$AU(){return this._$AM._$AU}_$AI(a){yt(this,a)}},Ac={M:Ri,P:ze,A:Fi,C:1,L:Lc,R:$r,D:Pc,V:yt,I:Et,H:kt,N:Tr,U:Cr,B:Sr,F:Ir},Pm=Ni.litHtmlPolyfillSupport;Pm?.(nr,Et),(Ni.litHtmlVersions??=[]).push("3.3.3");var Mc=(n,a,e)=>{let t=e?.renderBefore??a,i=t._$litPart$;if(i===void 0){let s=e?.renderBefore??null;t._$litPart$=i=new Et(a.insertBefore(sr(),s),s,void 0,e??{})}return i._$AI(n),i};var Bi=globalThis,w=class extends Ve{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let a=super.createRenderRoot();return this.renderOptions.renderBefore??=a.firstChild,a}update(a){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(a),this._$Do=Mc(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return We}};w._$litElement$=!0,w.finalized=!0,Bi.litElementHydrateSupport?.({LitElement:w});var Em=Bi.litElementPolyfillSupport;Em?.({LitElement:w});(Bi.litElementVersions??=[]).push("4.2.2");var Nc={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Pr=n=>(...a)=>({_$litDirective$:n,values:a}),Ht=class{constructor(a){}get _$AU(){return this._$AM._$AU}_$AT(a,e,t){this._$Ct=a,this._$AM=e,this._$Ci=t}_$AS(a,e){return this.update(a,e)}update(a,e){return this.render(...e)}};var{I:sx}=Ac;var Hm={},Rc=(n,a=Hm)=>n._$AH=a;var wt=Pr(class extends Ht{constructor(){super(...arguments),this.key=h}render(n,a){return this.key=n,a}update(n,[a,e]){return a!==this.key&&(Rc(n),this.key=a),e}});var _=n=>n?[n.brand,n.line,n.vitola_name].filter(Boolean).join(" "):r("common.unknownCigar"),Hr=(n,a)=>(a?.published_rating??-1)-(n?.published_rating??-1),Lt=n=>n.config.unit_system.length==="mi";function Ue(n,a){return a==null?"":Lt(n)?`${K(a/25.4,2)}\u2033`:`${K(a,0)} mm`}function pe(n,a){return[Ue(n,a.length_mm),a.ring_gauge?r("common.ring",{gauge:a.ring_gauge}):""].filter(Boolean).join(" \xD7 ")}var K=(n,a)=>{let e=10**a;return Math.round(n*e)/e};function or(n){return n.into_humidor_on||n.received_on||n.ordered_on||n.created_at.slice(0,10)}function Fc(n){let a=new Date(or(n)+"T00:00:00"),e=Math.max(0,Math.floor((Date.now()-a.getTime())/864e5));return e>=365*2?r("common.restingYears",{count:Math.floor(e/365)}):e>=60?r("common.restingMonths",{count:Math.floor(e/30.44)}):e>=14?r("common.restingWeeks",{count:Math.floor(e/7)}):e===0?r("common.restingToday"):r("common.restingDays",{count:e})}function ie(n,a,e){if(a==null)return"";try{return new Intl.NumberFormat(n.locale?.language||n.language,{style:"currency",currency:e||n.config.currency||"USD"}).format(a)}catch{return`${a} ${e??""}`.trim()}}function j(n,a){return a?new Date(a+"T00:00:00").toLocaleDateString(n.locale?.language||n.language,{year:"numeric",month:"short",day:"numeric"}):""}var At=()=>{let n=new Date,a=e=>String(e).padStart(2,"0");return`${n.getFullYear()}-${a(n.getMonth()+1)}-${a(n.getDate())}`},Oc=n=>{try{return new URL(n).hostname.replace(/^www\./,"").toLowerCase()||null}catch{return null}};function Y(n,a){if(a==null)return"";let e=Number(n.score_scale),t=K(a*e/100,e===100?0:1);return e===5?`${t} \u2605`:String(t)}var et=(n,a)=>a==null?null:K(a*Number(n.score_scale)/100,1),Dc=(n,a)=>a==null?null:a*100/Number(n.score_scale),Er=n=>String(n).padStart(2,"0");function Ae(n){let a=n?new Date(n):new Date;return`${a.getFullYear()}-${Er(a.getMonth()+1)}-${Er(a.getDate())}T${Er(a.getHours())}:${Er(a.getMinutes())}`}var Me=n=>new Date(n).toISOString();function le(n,a){return a?new Date(a).toLocaleString(n.locale?.language||n.language,{year:"numeric",month:"short",day:"numeric",hour:"numeric",minute:"2-digit"}):""}var ji={temperature:"common.conditionTemperature",humidity:"common.conditionHumidity",dew_point:"common.conditionDewPoint",wind_speed:"common.conditionWindSpeed",wind_gust:"common.conditionWindGust",condition:"common.conditionCondition",pm25:"common.conditionPm25",voc:"common.conditionVoc",co2:"common.conditionCo2",humidor_humidity_7d:"common.conditionHumidorHumidity7d"},Mt=Object.keys(ji),Nt=n=>ji[n]?r(ji[n]):Pt(n);function $e(n,a){if(a.value==null||a.value==="")return"";if(n==="condition")return I("weather",String(a.value));let e=a.unit?a.unit==="%"||a.unit.startsWith("\xB0")?a.unit:` ${a.unit}`:"",t=`${a.value}${e}`;return a.min!=null&&a.max!=null&&a.min!==a.max&&(t+=` (${a.min}\u2013${a.max})`),t}var Lr=()=>l`<p class="muted read-only-note">${r("access.note")}</p>`,Rt=()=>l`<div class="card"><p class="muted">${r("access.form")}</p></div>`;var qi=n=>!!n?.read_only,Bc=(n,a,e)=>!qi(n)||a!=null&&a===e;var jc=(n,a)=>n.name.localeCompare(a.name,void 0,{sensitivity:"base",numeric:!0});function Ar(n,a){let e=a.humidor_sort??"custom";return e==="name"?[...n].sort(jc):e==="size"?[...n].sort((t,i)=>{let s=t.capacity??null,o=i.capacity??null;return s!==o?s==null?1:o==null?-1:o-s:jc(t,i)}):Lm(n,a.humidor_order??[])}function Lm(n,a){let e=new Map(a.map((i,s)=>[i,s])),t=(i,s)=>e.get(i.id)??a.length+s;return n.map((i,s)=>({h:i,key:t(i,s)})).sort((i,s)=>i.key-s.key).map(({h:i})=>i)}function qc(n,a,e){let t=n.map(o=>o.id),i=t.indexOf(a),s=i+e;return i<0||s<0||s>=t.length||([t[i],t[s]]=[t[s],t[i]]),t}function de(n){return n?.band_photo_id??n?.photo_ids?.[0]}var fe=["first","second","final"],Vi=8*1024*1024,P={data:n=>n.callWS({type:"vitola/data"}),subscribe:(n,a)=>n.connection.subscribeMessage(a,{type:"vitola/subscribe"}),create:(n,a,e)=>n.callWS({type:"vitola/create",record_type:a,values:e}),update:(n,a,e,t)=>n.callWS({type:"vitola/update",record_type:a,record_id:e,values:t}),remove:(n,a,e)=>n.callWS({type:"vitola/delete",record_type:a,record_id:e}),addPurchase:(n,a,e,t)=>n.callWS({type:"vitola/add_purchase",purchase:a,placements:e,...t?{new_cigar:t}:{}}),addOrder:(n,a)=>n.callWS({type:"vitola/add_order",lines:a}),move:(n,a,e,t,i,s)=>n.callWS({type:"vitola/move",holding_id:a,humidor_id:e,shelf:t,compartment:i,quantity:s}),takeOut:(n,a,e,t,i)=>n.callWS({type:"vitola/remove",holding_id:a,quantity:e,reason:t,...i?{to:i}:{}}),adjust:(n,a,e)=>n.callWS({type:"vitola/adjust",holding_id:a,quantity:e}),logReview:(n,a,e={})=>n.callWS({type:"vitola/log_review",review:a,...e}),conditions:(n,a)=>n.callWS({type:"vitola/conditions",...a}),where:(n,a)=>n.callWS({type:"vitola/where",...a?{started_at:a}:{}}),myLocation:n=>n.callWS({type:"vitola/my_location"}),smokeStart:(n,a)=>n.callWS({type:"vitola/smoke/start",...a}),smokeUpdate:(n,a,e)=>n.callWS({type:"vitola/smoke/update",session_id:a,values:e}),smokeMark:(n,a,e)=>n.callWS({type:"vitola/smoke/mark",session_id:a,third:e}),smokeFinish:(n,a,e)=>n.callWS({type:"vitola/smoke/finish",session_id:a,...e!=null?{duration_min:e}:{}}),smokeCancel:(n,a)=>n.callWS({type:"vitola/smoke/cancel",session_id:a}),settings:(n,a)=>n.callWS({type:"vitola/settings",values:a}),stats:(n,a)=>n.callWS({type:"vitola/stats",period:a}),statsCalendar:(n,a,e)=>n.callWS({type:"vitola/stats_calendar",period:a,...e!=null?{year:e}:{}}),tagLink:(n,a,e,t=!0)=>n.callWS({type:"vitola/tag_link",tag_id:a,target:e,open_on_phone:t}),readLink:(n,a)=>n.callWS({type:"vitola/read_link",url:a}),linkImage:(n,a)=>n.callWS({type:"vitola/link_image",url:a}),bandScanStatus:n=>n.callWS({type:"vitola/band_scan_status"}),scanBand:(n,a)=>n.callWS({type:"vitola/scan_band",photo_id:a}),importStart:n=>n.callWS({type:"vitola/import/start"}),importPreview:(n,a)=>n.callWS({type:"vitola/import/preview",session:a}),importCommit:(n,a,e)=>n.callWS({type:"vitola/import/commit",session:a,...e}),importCancel:(n,a)=>n.callWS({type:"vitola/import/cancel",session:a}),csvPreview:(n,a,e,t)=>n.callWS({type:"vitola/import/csv_preview",session:a,...e?{mapping:e}:{},options:t??{}}),csvCommit:(n,a,e)=>n.callWS({type:"vitola/import/csv_commit",session:a,...e}),importUndo:(n,a)=>n.callWS({type:"vitola/import/undo",import_id:a}),async importFile(n,a,e,t,i=e.name){for(let s=0;s<e.size||s===0;s+=Vi){let o=e.slice(s,s+Vi),c=`/api/vitola/import/${a}?name=${encodeURIComponent(i)}&offset=${s}`,d=await n.fetchWithAuth(c,{method:"POST",body:o});if(!d.ok){let u=await d.json().catch(()=>({}));throw Vc(u,u.message||d.statusText)}if(t(Math.min(s+Vi,e.size)),e.size===0)break}},async download(n,a){let{path:e}=await n.callWS({type:"auth/sign_path",path:`/api/vitola/export/${a}`,expires:60}),t=document.createElement("a");t.href=e,t.download="",document.body.appendChild(t),t.click(),t.remove()},async upload(n,a,e,t="photo.jpg"){let i=new FormData;i.append("file",a,t),i.append("kind",e);let s=await n.fetchWithAuth("/api/vitola/photos",{method:"POST",body:i});if(!s.ok){let o=await s.json().catch(()=>({}));throw Vc(o,o.message||(s.status===413?r("panel.photoTooLarge"):s.statusText))}return s.json()}},Mr=class{constructor(a){this.data=a;this.humidors=new Map;this.stores=new Map;this.cigars=new Map;this.purchases=new Map;this.places=new Map;this.reviews=new Map;this.photos=new Map;this.holdings=new Map;a.humidors.forEach(e=>this.humidors.set(e.id,e)),a.stores.forEach(e=>this.stores.set(e.id,e)),a.cigars.forEach(e=>this.cigars.set(e.id,e)),a.purchases.forEach(e=>this.purchases.set(e.id,e)),a.places.forEach(e=>this.places.set(e.id,e)),a.reviews.forEach(e=>this.reviews.set(e.id,e)),a.photos.forEach(e=>this.photos.set(e.id,e)),a.holdings.forEach(e=>this.holdings.set(e.id,e))}get settings(){return this.data.settings}get readOnly(){return qi(this.data.access)}canEditReview(a,e){return Bc(this.data.access,a.smoked_by,e)}shownHumidors(){return Ar(this.data.humidors.filter(a=>!a.archived),this.settings)}reviewsOf(a){return this.data.reviews.filter(e=>!a||e.cigar_id===a).sort((e,t)=>t.started_at.localeCompare(e.started_at))}averageScore(a){let e=a.filter(t=>t.score!=null&&t.cigar_id);return e.length?e.reduce((t,i)=>t+(i.score??0),0)/e.length:null}get flavorGroups(){let a=Object.entries(this.data.flavor_wheel),e=this.settings.custom_flavors;return e.length?[...a,["mine",e]]:a}cigarOf(a){let e=this.purchases.get(a.purchase_id);return e?this.cigars.get(e.cigar_id):void 0}holdingsIn(a){return this.data.holdings.filter(e=>e.humidor_id===a)}holdingsOf(a){return this.data.holdings.filter(e=>this.cigarOf(e)?.id===a)}stock(a){return this.holdingsOf(a).reduce((e,t)=>e+t.quantity,0)}sessionsFor(a){return(this.data.sessions??[]).filter(e=>e.smoked_by==null||e.smoked_by===a)}defaultPlace(a){let e=this.data.places.filter(c=>c.is_home),t=c=>e.find(d=>d.id===c.place_id),i=this.reviewsOf(),s=i.find(c=>c.smoked_by===a&&t(c)),o=i.find(c=>t(c));return s&&t(s)||o&&t(o)||e.find(c=>c.setting==="indoor")||e[0]}};function Vc(n,a){let e=new Error(a);for(let t of["translation_domain","translation_key","translation_placeholders"])n?.[t]!==void 0&&(e[t]=n[t]);return e}var zi="/vitola";function Wi(n){switch(n.view){case"humidors":return"";case"cigar":return`/cigar/${n.id}`;case"purchase":return n.wishlistId?`/purchase/wishlist/${n.wishlistId}`:n.cigarId?`/purchase/cigar/${n.cigarId}`:n.humidorId?`/purchase/humidor/${n.humidorId}`:"/purchase";case"purchase-edit":return`/purchase/${n.id}/edit`;case"humidor-form":return n.id?`/humidor/${n.id}`:"/humidor/new";case"climate":return`/humidor/${n.id}/climate`;case"cigar-form":return`/cigar/${n.id}/edit`;case"compare":return`/cigar/${n.cigarId}/compare`;case"journal":return"/journal";case"stats":return"/stats";case"year":return`/stats/year${n.year?`/${n.year}`:""}${n.year&&n.share?"/share":""}`;case"wishlist":return"/wishlist";case"wishlist-add":return"/wishlist/add";case"settings":return"/settings";case"import":return"/settings/import";case"import-csv":return"/settings/import-csv";case"place-form":return n.id?`/place/${n.id}`:"/place/new";case"review":return`/review/${n.id}`;case"pick":return"/pick";case"smoke":return`/smoke/${n.id}`;case"print":return"/print";case"share":return n.reviewId?`/review/${n.reviewId}/share`:`/cigar/${n.cigarId}/share`;case"count":return`/count/${n.id}`;case"count-history":return`/counts/${n.humidorId}`;case"gathering":return`/gathering/${n.id}`;case"gathering-form":return`/gathering/${n.id}/edit`;case"supplies":return"/supplies";case"supply-form":return n.id?`/supplies/${n.id}`:"/supplies/new";case"blind-form":return"/blind/new";case"review-form":return n.id?`/review/${n.id}/edit`:n.gatheringId?`/review/new/gathering/${n.gatheringId}`:n.holdingId?`/review/new/holding/${n.holdingId}`:n.purchaseId?`/review/new/purchase/${n.purchaseId}${n.humidorId?`/${n.humidorId}`:""}`:n.cigarId?`/review/new/cigar/${n.cigarId}`:"/review/new";case"humidor":return`/humidors/${n.id}${n.shelf!=null?`/shelf/${encodeURIComponent(n.shelf)}`:""}`;case"box":return`/box/${n.id}${n.smoke?"/smoke":""}`;case"labels":return n.humidorId?`/labels/humidor/${n.humidorId}`:"/labels"}}function zc(n){let a=n.split("/").filter(Boolean);if(a[0]==="cigar"&&a[1])return a[2]==="share"?{view:"share",cigarId:a[1]}:a[2]==="compare"?{view:"compare",cigarId:a[1]}:a[2]==="edit"?{view:"cigar-form",id:a[1]}:{view:"cigar",id:a[1]};if(a[0]==="purchase")return a[1]==="cigar"&&a[2]?{view:"purchase",cigarId:a[2]}:a[1]==="wishlist"&&a[2]?{view:"purchase",wishlistId:a[2]}:a[1]==="humidor"&&a[2]?{view:"purchase",humidorId:a[2]}:a[1]&&a[2]==="edit"?{view:"purchase-edit",id:a[1]}:{view:"purchase"};if(a[0]==="journal")return{view:"journal"};if(a[0]==="stats"&&a[1]==="year"){let e=Number(a[2])||void 0;return{view:"year",year:e,share:!!e&&a[3]==="share"}}if(a[0]==="stats")return{view:"stats"};if(a[0]==="pick")return{view:"pick"};if(a[0]==="smoke"&&a[1])return{view:"smoke",id:a[1]};if(a[0]==="wishlist")return a[1]==="add"?{view:"wishlist-add"}:{view:"wishlist"};if(a[0]==="print")return{view:"print"};if(a[0]==="supplies")return a[1]?a[1]==="new"?{view:"supply-form"}:{view:"supply-form",id:a[1]}:{view:"supplies"};if(a[0]==="count"&&a[1])return{view:"count",id:a[1]};if(a[0]==="counts"&&a[1])return{view:"count-history",humidorId:a[1]};if(a[0]==="settings")return a[1]==="import"?{view:"import"}:a[1]==="import-csv"?{view:"import-csv"}:{view:"settings"};if(a[0]==="place"&&a[1])return a[1]==="new"?{view:"place-form"}:{view:"place-form",id:a[1]};if(a[0]==="review"&&a[1]==="new")return a[2]==="holding"&&a[3]?{view:"review-form",holdingId:a[3]}:a[2]==="purchase"&&a[3]?{view:"review-form",purchaseId:a[3],humidorId:a[4]}:a[2]==="cigar"&&a[3]?{view:"review-form",cigarId:a[3]}:a[2]==="gathering"&&a[3]?{view:"review-form",gatheringId:a[3]}:{view:"review-form"};if(a[0]==="review"&&a[1])return a[2]==="share"?{view:"share",reviewId:a[1]}:a[2]==="edit"?{view:"review-form",id:a[1]}:{view:"review",id:a[1]};if(a[0]==="humidor"&&a[1]&&a[2]==="climate")return{view:"climate",id:a[1]};if(a[0]==="humidors"&&a[1]){let e=a[2]==="shelf"&&a[3]!=null?Am(a[3]):void 0;return e!=null?{view:"humidor",id:a[1],shelf:e}:{view:"humidor",id:a[1]}}return a[0]==="box"&&a[1]?a[2]==="smoke"?{view:"box",id:a[1],smoke:!0}:{view:"box",id:a[1]}:a[0]==="labels"?a[1]==="humidor"&&a[2]?{view:"labels",humidorId:a[2]}:{view:"labels"}:a[0]==="blind"&&a[1]==="new"?{view:"blind-form"}:a[0]==="gathering"&&a[1]?a[2]==="edit"?{view:"gathering-form",id:a[1]}:{view:"gathering",id:a[1]}:a[0]==="humidor"&&a[1]?a[1]==="new"?{view:"humidor-form"}:{view:"humidor-form",id:a[1]}:{view:"humidors"}}function Am(n){try{return decodeURIComponent(n)}catch{return n}}function v(n,a,e=!1){let t=zi+Wi(a);e?history.replaceState(history.state,"",t):history.pushState({vitola:!0},"",t),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:e}}))}function U(n){history.state?.vitola?history.back():v(n,{view:"humidors"},!0)}function tt(n,a,e){return l`<div class="card gone">
    <h2>${a}</h2>
    <p class="muted">${e}</p>
    <div class="row wrap">
      <button class="primary" @click=${()=>v(n,{view:"humidors"},!0)}>${r("common.goneAllHumidors")}</button>
      <button @click=${()=>v(n,{view:"journal"},!0)}>${r("common.goneJournal")}</button>
    </div>
  </div>`}var Wc="",Ft=(n,a)=>`${n}${Wc}${a}`;function Mm(n){let[a="",e=""]=n.split(Wc);return{shelf:a,compartment:e}}var lr=(n,a)=>a&&n?.compartments?.[a]||[],ve=(n,a)=>[n,n?a:null].filter(Boolean).join(" \xB7 ");function Nr(n,a,e){if(!n?.shelves.length)return h;let t=Ft(a.shelf,a.shelf?a.compartment:"");return l`<label class="field">
    ${r("humidors.shelf")}
    <select @change=${i=>e(Mm(i.target.value))}>
      <option value=${Ft("","")} ?selected=${!a.shelf}>${r("humidors.noShelf")}</option>
      ${n.shelves.map(i=>l`<option value=${Ft(i,"")} ?selected=${t===Ft(i,"")}>${i}</option>
          ${lr(n,i).map(s=>l`<option value=${Ft(i,s)} ?selected=${t===Ft(i,s)}>${i} › ${s}</option>`)}`)}
    </select>
  </label>`}var Uc=["24h","7d","30d","1y"],Ot={history:(n,a,e,t=!0)=>n.callWS({type:"vitola/climate/history",humidor_id:a,period:e,series:t}),purchases:(n,a)=>n.callWS({type:"vitola/climate/purchases",cigar_id:a})},Nm={"24h":"climate.period24h","7d":"climate.period7d","30d":"climate.period30d","1y":"climate.period1y"},Rm={"24h":"climate.last24h","7d":"climate.last7d","30d":"climate.last30d","1y":"climate.last1y"},Gc=n=>r(Nm[n]);function Fr(n,a=!1){let e=n.humidification_low;return e?a?r("climate.runningLow",{rate:J(-e.slope*7,"%"),days:e.days,latest:J(e.latest,"%"),min:J(n.target_humidity_min,"%")}):r("climate.runningLowShort"):""}function J(n,a,e=1){if(n==null||isNaN(n))return"\u2014";let t=10**e,i=Math.round(n*t)/t;return a?a==="%"||a.startsWith("\xB0")?`${i}${a}`:`${i} ${a}`:String(i)}var Kc=n=>n.locale?.language||n.language;function Rr(n,a){return new Date(a).toLocaleDateString(Kc(n),{month:"short",day:"numeric"})}function Fm(n,a){return new Date(a).toLocaleTimeString(Kc(n),{hour:"numeric",minute:"2-digit"})}function Ui(n,a,e=2){return n?new Date(n).getTime()-new Date(a).getTime()>e*36e5:!1}function Yc(n,a,e,t){let i=e.figures;if(!i)return"";let s=e.unit,o=Ui(i.data_from,a.start),c=Rr(n,i.data_from),d=o?r("climate.spanSince",{date:c}):r(Rm[a.period]),u={average:J(i.average,s),min:J(i.min,s),max:J(i.max,s)},p=[];if(t==="humidity"&&i.in_range!=null){let{min:m,max:g}=a.target;p.push(r("climate.inRange",{percent:Math.round(i.in_range),span:d,min:m,max:g})),p.push(r("climate.figures",u))}else p.push(o?r("climate.figuresSince",{...u,date:c}):r("climate.figuresOver",{...u,span:d}));if(i.swing&&i.swing.value>0){let m=J(i.swing.value,s);p.push(a.period==="24h"?r("climate.swingAt",{value:m,time:Fm(n,i.swing.at)}):r("climate.swingOn",{value:m,date:Rr(n,i.swing.at)}))}return p.join(" ")}function Qc(n){let a=n.humidity?.figures;if(!a)return"";let e=n.humidity.unit,t=`${J(a.min,e,0)}\u2013${J(a.max,e,0)}`;return a.in_range!=null?r("climate.cardInRange",{percent:Math.round(a.in_range),range:t}):r("climate.cardRange",{range:t})}function Jc(n,a){switch(n.status){case"no_statistics":return a==="24h"||a==="7d"?r("climate.noHistory",{entity:n.entity_id}):r("climate.noStatistics",{entity:n.entity_id});case"no_data":return r("climate.noHistoryYet",{entity:n.entity_id});default:return""}}var eu=["days","weeks","months"],Gi=["days","weeks","months","years"],Om=14,Zc=30,Dm=864e5,_e=n=>new Date(n+"T00:00:00"),Or=n=>`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`,Dt=(n,a)=>Math.round((a.getTime()-n.getTime())/Dm),Ki=()=>_e(Or(new Date));function Dr(n,a,e){if(e==="days"||e==="weeks"){let c=new Date(n);return c.setDate(c.getDate()+a*(e==="weeks"?7:1)),c}let t=n.getMonth()+a*(e==="years"?12:1),i=n.getFullYear()+Math.floor(t/12),s=t%12,o=new Date(i,s+1,0).getDate();return new Date(i,s,Math.min(n.getDate(),o))}var xt=n=>n.into_humidor_on||n.received_on||n.ordered_on||n.created_at.slice(0,10);function Ge(n){return n.aging_goal?Or(Dr(_e(xt(n)),n.aging_goal,n.aging_goal_unit||"months")):null}function Ne(n){if(n.smoke_by)return n.smoke_by;if(!n.smoke_window)return null;let a=Ge(n)??xt(n);return Or(Dr(_e(a),n.smoke_window,n.smoke_window_unit||"years"))}function tu(n,a=Ki()){let e=_e(Or(a)),t=Ne(n);if(!t)return null;if(e>_e(t))return"past";let i=Dt(_e(Ge(n)??xt(n)),_e(t)),s=i>=3*Zc?Zc:Math.floor(Math.max(0,i)/3);return Dt(e,_e(t))<=s?"closing":null}function ce(n){let a=tu(n);if(a)return a;let e=Ge(n);if(!e)return null;let t=Ki();return t>=_e(e)?"ready":Dt(_e(xt(n)),t)<Om?"fresh":"resting"}var Xc={days:"aging.days",weeks:"aging.weeks",months:"aging.months",years:"aging.years"},ru={days:"aging.unitDays",weeks:"aging.unitWeeks",months:"aging.unitMonths",years:"aging.unitYears"};function ae(n,a){if(Xc[a])return r(Xc[a],{count:n});let e=a.replace(/s$/,"");return`${n} ${n===1?e:a}`}function ke(n){if(n>=365){let a=Math.floor(n/365),e=Math.floor((n-a*365)/30.44);return e?r("aging.yearsMonths",{years:ae(a,"years"),months:ae(e,"months")}):ae(a,"years")}return n>=60?ae(Math.floor(n/30.44),"months"):n>=14?ae(Math.floor(n/7),"weeks"):ae(n,"days")}function iu(n,a){return n?.aging_goal?{aging_goal:n.aging_goal,aging_goal_unit:n.aging_goal_unit??"months"}:a.default_aging_goal?{aging_goal:a.default_aging_goal,aging_goal_unit:a.default_aging_goal_unit??"weeks"}:{aging_goal:null,aging_goal_unit:"months"}}function su(n,a){return n?.smoke_window?{smoke_by:null,smoke_window:n.smoke_window,smoke_window_unit:n.smoke_window_unit??"years"}:a.default_smoke_window?{smoke_by:null,smoke_window:a.default_smoke_window,smoke_window_unit:a.default_smoke_window_unit??"years"}:{smoke_by:null,smoke_window:null,smoke_window_unit:"years"}}function Bm(n,a){let e=Ne(a);return e?` \xB7 ${r(tu(a)==="past"?"aging.windowEnded":"aging.smokeBy",{date:j(n,e)})}`:""}function Br(n,a){let e=Ki(),t=Math.max(0,Dt(_e(xt(a)),e)),i=t===0?r("aging.intoHumidorToday"):r("aging.rested",{span:ke(t)}),s=a.box_date?` \xB7 ${r("aging.boxAge",{span:ke(Math.max(0,Dt(_e(a.box_date),e)))})}`:"",o=Ge(a),c=Bm(n,a);if(!o)return`${Fc(a)}${s}${c}`;let d=ae(a.aging_goal,a.aging_goal_unit),u=Dt(e,_e(o));return u<=0?r("aging.readySince",{date:j(n,o),rested:i,goal:d})+s+c:r("aging.readyOn",{date:j(n,o),left:ke(u),rested:i,goal:d})+s+c}function Se(n){return n?l`<span class="aging ${n}">${I("agingState",n)}</span>`:h}function jr(n){for(let a of["past","closing","ready","resting","fresh"])if(n.includes(a))return a;return null}var au=n=>n==="ready"||n==="closing"||n==="past";function rt(n,a,e,t=r("common.none")){return l`<label class="field goal">
    ${n}
    <span class="goal-row">
      <input
        type="number"
        inputmode="numeric"
        min="1"
        step="1"
        placeholder=${t}
        .value=${a.amount}
        @input=${i=>e(i.target.value,a.unit)}
      />
      <select
        aria-label=${r("aging.unit")}
        @change=${i=>e(a.amount,i.target.value)}
      >
        ${eu.map(i=>l`<option value=${i} ?selected=${a.unit===i}>${r(ru[i])}</option>`)}
      </select>
    </span>
  </label>`}function Re(n,a){let e=parseInt(n,10);return{aging_goal:e>0?e:null,aging_goal_unit:eu.includes(a)?a:"months"}}var it=n=>({amount:n.smoke_window==null?"":String(n.smoke_window),unit:n.smoke_by?"date":n.smoke_window_unit||"years",date:n.smoke_by??""});function st(n,a,e,t="",i=r("common.none")){let s=t?[...Gi,"date"]:[...Gi];return l`<label class="field goal">
    ${a.unit==="date"&&t?t:n}
    <span class="goal-row">
      ${a.unit==="date"?l`<input
            type="date"
            .value=${a.date}
            @input=${o=>e({...a,date:o.target.value})}
          />`:l`<input
            type="number"
            inputmode="numeric"
            min="1"
            step="1"
            placeholder=${i}
            .value=${a.amount}
            @input=${o=>e({...a,amount:o.target.value})}
          />`}
      <select
        aria-label=${r("aging.unit")}
        @change=${o=>e({...a,unit:o.target.value})}
      >
        ${s.map(o=>l`<option value=${o} ?selected=${a.unit===o}>
              ${o==="date"?r("aging.onADate"):r(ru[o])}
            </option>`)}
      </select>
    </span>
  </label>`}function Fe(n){let a=Gi.includes(n.unit)?n.unit:"years";if(n.unit==="date")return{smoke_by:n.date||null,smoke_window:null,smoke_window_unit:"years"};let e=parseInt(n.amount,10);return{smoke_by:null,smoke_window:e>0?e:null,smoke_window_unit:a}}var nu=365,jm=30,qm=864e5,ou=n=>`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`,Yi=n=>Math.round(new Date(n+"T00:00:00").getTime()/qm);function lu(n,a,e=new Date){let t=Yi(ou(e)),i=n.purchases.filter(p=>p.cigar_id===a),s=new Set(i.map(p=>p.id)),o=n.holdings.filter(p=>s.has(p.purchase_id)).reduce((p,m)=>p+m.quantity,0),c=nu;if(i.length){let p=Math.min(...i.map(m=>Yi(xt(m))));c=Math.min(nu,Math.max(jm,t-p))}let d=n.reviews.filter(p=>{if(p.cigar_id!==a||!p.purchase_id)return!1;let m=p.started_at||p.created_at;if(!m)return!1;let g=Yi(m.length===10?m:ou(new Date(m)));return g>t-c&&g<=t}).length,u=d&&o?Math.round(o*c/d):null;return{sticks:o,smokes:d,spanDays:c,daysLeft:u}}function du(n){return n.sticks?n.daysLeft==null?r("pace.none"):r("pace.left",{span:ke(Math.max(1,n.daysLeft))}):""}function cu(n,a){let e=Number(n.score_scale)||100,t=K(a*e/100,e===100?0:1);return[String(t),e===100?r("common.badgePoints"):r("common.badgeOf",{scale:e})]}function Bt(n,a){let e=a.cigar?.published_rating,t=a.yours;if(e==null&&t==null)return h;let i=e==null?"":[r("common.badgePublished"),a.cigar?.published_rating_source,a.cigar?.published_rating_year].filter(Boolean).join(" \xB7 ");return l`<span class="badges">
    ${e!=null?l`<span class="badge small pub" title=${i} aria-label=${`${i} ${e}`}
          ><b>${e}</b><i aria-hidden="true">${r("common.badgeMarkPublished")}</i></span
        >`:h}
    ${t!=null?(()=>{let[s]=cu(n,t),o=r("common.badgeYours");return l`<span class="badge small mine" title=${o} aria-label=${`${o} ${s}`}
            ><b>${s}</b><i aria-hidden="true">${r("common.badgeMarkYours")}</i></span
          >`})():h}
  </span>`}function uu(n){let a=n.published_ratings??[];if(a.length<2)return"";let e=n.published_rating_source??"",t=a.map((i,s)=>({r:i,i:s})).filter(({r:i})=>!(i.score===n.published_rating&&i.source===e&&i.year===n.published_rating_year)).sort((i,s)=>(s.r.year??0)-(i.r.year??0)||s.i-i.i).map(({r:i})=>[i.source&&i.source!==e?`${i.source} ${i.score}`:String(i.score),i.year].filter(s=>s!=null&&s!=="").join(" \xB7 "));return t.length?r("common.publishedEarlier",{list:t.join(", ")}):""}function hu(n,a,e,t){let i=a.published_rating;if(i==null&&e==null)return h;let s=[a.published_rating_source,a.published_rating_year].filter(Boolean).join(" \xB7 ");return l`<div class="badges large">
    ${i!=null?l`<div class="badge-col">
          <span class="badge-label">${r("common.badgePublished")}</span>
          <span class="badge big pub"><b>${i}</b><span>${r("common.badgePoints")}</span></span>
          ${s?l`<span class="badge-sub">${s}</span>`:h}
        </div>`:h}
    ${e!=null?(()=>{let[o,c]=cu(n,e);return l`<div class="badge-col">
            <span class="badge-label">${r("common.badgeYours")}</span>
            <span class="badge big mine"><b>${o}</b><span>${c}</span></span>
            <span class="badge-sub">${r("common.badgeAverage",{count:t})}</span>
          </div>`})():h}
  </div>`}var at=k`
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
`;var dr=class extends Ht{constructor(a){if(super(a),this.it=h,a.type!==Nc.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(a){if(a===h||a==null)return this._t=void 0,this.it=a;if(a===We)return a;if(typeof a!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(a===this.it)return this._t;this.it=a;let e=[a];return e.raw=e,this._t={_$litType$:this.constructor.resultType,strings:e,values:[]}}};dr.directiveName="unsafeHTML",dr.resultType=1;var $t=Pr(dr);var gu=n=>n*25.4/64;function ot(n){let a=n?.length_mm,e=n?.ring_gauge;return typeof a=="number"&&typeof e=="number"&&Number.isFinite(a)&&Number.isFinite(e)&&a>0&&e>0&&a<=610&&e<=150}function jt(n){return Math.max(203.2,...n.filter(ot).map(a=>a.length_mm))}function Vm(n){switch(n){case"belicoso":case"torpedo":case"pyramid":case"figurado":case"perfecto":case"salomon":case"culebra":case"cheroot":return n;default:return"parejo"}}var nt=(n,a,e)=>Math.min(e,Math.max(a,n)),Qi=n=>1-Math.cos(nt(n,0,1)*Math.PI/2),Ji=(n,a,e)=>a*Math.pow(Math.max(0,1-Math.pow(nt(n,0,1),e)),1/e);function zm(n){let a=n.length_mm,e=gu(n.ring_gauge)/2,t=Vm(n.shape),i=n.box_pressed?4.5:2,s=(o,c,d=Qi)=>{let u=Math.min(c,o/2);return{start:a-o,at:(p,m)=>p<=a-o?m:p>=a-u?Ji((p-(a-u))/u,u,2):m-(m-u)*d((p-(a-o))/(o-u))}};switch(t){case"belicoso":case"torpedo":case"figurado":{let[o,c]={belicoso:[Math.min(1.9*e,.25*a),.34],torpedo:[Math.min(3.4*e,.3*a),.14],figurado:[Math.min(2.6*e,.28*a),.26]}[t],d=s(o,c*e);return{kind:t,length:a,radius:e,headStart:d.start,footEnd:0,openFoot:!0,openHead:!1,radiusAt:u=>d.at(u,e)}}case"pyramid":{let o=s(.62*a,.2*e,c=>.8*c+.2*Qi(c));return{kind:t,length:a,radius:e,headStart:o.start,footEnd:0,openFoot:!0,openHead:!1,radiusAt:c=>o.at(c,e)}}case"perfecto":case"salomon":{let o=t==="perfecto",c=(o?.17:.13)*a,d=(o?.3:.14)*e,u=s((o?.2:.25)*a,(o?.15:.1)*e),p=o?.5:.38,m=f=>{let b=nt((f-c)/(u.start-c),0,1),A=b<p?b/p:(1-b)/(1-p);return e*(.9+.1*Math.sin(A*Math.PI/2))},g=f=>{let b=m(c);return!o&&f<d?Ji((d-f)/d,d,2):d+(b-d)*(1-Qi((c-f)/c))};return{kind:t,length:a,radius:e,headStart:u.start,footEnd:c,openFoot:o,openHead:!1,radiusAt:f=>f<c?g(f):u.at(f,m(f))}}case"cheroot":return{kind:t,length:a,radius:e,headStart:a,footEnd:0,openFoot:!0,openHead:!0,radiusAt:o=>e*(1-.15*nt(o/a,0,1))};default:{let o=Math.min(.62*e,a/4);return{kind:t,length:a,radius:e,headStart:a-o,footEnd:0,openFoot:!0,openHead:!1,radiusAt:c=>c<=a-o?e:Ji((c-(a-o))/o,e,i)}}}}function qr(n,a,e=140){let t=[];for(let i=0;i<=e;i++)t.push(n+(a-n)*(1-Math.cos(Math.PI*i/e))/2);return t}var q=n=>(Math.round(n*100)/100).toString();function cr(n,a=0,e=n.length,t=1){let i=qr(a,e,e-a<n.length/3?40:140),s=i.map(c=>`${q(c)},${q(-n.radiusAt(c)*t)}`),o=i.reverse().map(c=>`${q(c)},${q(n.radiusAt(c)*t)}`);return`M${s.join("L")}L${o.join("L")}Z`}function pu(n,a,e,t,i){let s=qr(a,e,100),o=s.map(d=>`${q(d)},${q(n.radiusAt(d)*t)}`),c=s.reverse().map(d=>`${q(d)},${q(n.radiusAt(d)*i)}`);return`M${o.join("L")}L${c.join("L")}Z`}function Wm(n,a,e,t){return"M"+qr(a,e,80).map(i=>`${q(i)},${q(n.radiusAt(i)*t)}`).join("L")}function Um(n){let a=2*n.radius,e=nt(.45*a,6,13),t=n.kind==="parejo"||n.kind==="culebra"||n.kind==="cheroot"?n.length-Math.max(n.length-n.headStart+.9*n.radius,14):n.kind==="pyramid"?.72*n.length:n.headStart-3,i=t-e;return i<Math.max(n.footEnd,.3*n.length)?null:[i,t]}var Gm=["#7d8c4a","#cfa66b","#b07a44","#8d5a2f","#6c4126","#4b2d1b","#2f1d13"],Km=3,Ym=[[/\b(double maduro|oscuro)\b/,6],[/\b(candela|double claro|claro claro|jade)\b/,0],[/\bcolorado maduro\b/,4],[/\bcolorado claro\b/,2],[/\b(broadleaf|san andres|maduro)\b/,5],[/\bcolorado\b/,3],[/\b(claro|connecticut|shade)\b/,1],[/\b(natural|cameroon)\b/,2],[/\b(habano|corojo|criollo|sumatra|rosado)\b/,3]];function Qm(n){let a=(n??"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase();for(let[e,t]of Ym)if(e.test(a))return{index:t,known:!0};return{index:Km,known:!1}}function mu(n){let[a,e,t]=[1,3,5].map(c=>parseInt(n.slice(c,c+2),16)),i=.299*a+.587*e+.114*t,o=Math.round(255-(255-i)*.55).toString(16).padStart(2,"0");return`#${o}${o}${o}`}function fu(n,a){let e=[],t=a?12.7:10;for(let i=0;i*t<=n+.01;i++){let s=i*t;a?e.push({x:s,major:i%2===0,label:i%2===0&&i>0?`${i/2}\u2033`:""}):e.push({x:s,major:i%5===0,label:i%5===0&&i>0?`${i} cm`:""})}return e}var Jm={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},Zm=n=>n.replace(/[&<>"']/g,a=>Jm[a]);function Xm(n,a){let e=gu(n.ring_gauge)/2,t=e+4;return{x:-1.5,y:-t,width:a+1.5+6.5,height:t+e+1.5}}function Vr(n,a={}){if(!ot(n))return"";let e=a.palette==="print",t=Math.max(a.frame??203.2,n.length_mm),i=zm(n),s=i.length,o=i.radius,c=Gm[Qm(n.wrapper).index],d=e?mu(c):c,u=e?"#000":"currentColor",p=e?1:.6,m=nt(.06*o,.25,.5),g=Xm(n,t),f=[],b=(M,$)=>f.push(`<path d="${M}" style="${$}"/>`);b(cr(i),`fill:${d}`);let A=Math.min(.6,s/20),L=i.openHead?s-.6:s-.4;if(b(pu(i,A,L,-.68,-.28),`fill:#fff;fill-opacity:${e?.35:.17}`),b(pu(i,A,L,.5,.96),`fill:#000;fill-opacity:${e?.08:.16}`),i.kind==="culebra"){let M=5*o;for(let $=0;$<3;$++){let E=qr(.5,i.headStart,120).map(H=>`${q(H)},${q(i.radiusAt(H)*.92*Math.sin(2*Math.PI*H/M+2*Math.PI*$/3))}`);b("M"+E.join("L"),`fill:none;stroke:#000;stroke-opacity:0.28;stroke-width:${q(m*1.4)}`)}}if(n.box_pressed)for(let M of[-.56,.56])b(Wm(i,Math.max(i.footEnd,.8),i.headStart,M),`fill:none;stroke:#000;stroke-opacity:0.3;stroke-width:${q(m)}`);let N=Um(i);if(N){let[M,$]=N,E=$-M;b(cr(i,M,$,1.01),e?"fill:#fff;stroke:#000;stroke-width:0.3":"fill:#c9a227;stroke:#8a6a17;stroke-width:0.3"),b(cr(i,M+E*.32,$-E*.32,1.01),e?"fill:#555":"fill:#8f1f1f")}if(n.cap==="sweet_tip"&&!i.openHead&&b(cr(i,Math.max(s-Math.max(s-i.headStart,7),0),s),`fill:${e?"#ccc":"#e0a83a"};fill-opacity:${e?.9:.6}`),n.cap==="triple_cap"&&!i.openHead)for(let M=0;M<3;M++){let $=i.headStart-M*nt(.16*o,.9,1.8)+.2,E=i.radiusAt($);b(`M${q($)},${q(-E)}Q${q($+.3*E)},0 ${q($)},${q(E)}`,`fill:none;stroke:#000;stroke-opacity:0.38;stroke-width:${q(m)}`)}if(b(cr(i),`fill:none;stroke:${u};stroke-opacity:${p};stroke-width:${q(m)};stroke-linejoin:round`),i.openFoot){let M=i.radiusAt(0);f.push(`<ellipse cx="0" cy="0" rx="${q(Math.min(.16*M,1.4))}" ry="${q(M)}" style="fill:${d};stroke:${u};stroke-opacity:${p};stroke-width:${q(m)}"/>`),f.push(`<ellipse cx="0" cy="0" rx="${q(Math.min(.16*M,1.4))}" ry="${q(M)}" style="fill:#fff;fill-opacity:0.25"/>`)}if(i.openHead){let M=i.radiusAt(s);f.push(`<ellipse cx="${q(s)}" cy="0" rx="${q(Math.min(.16*M,1.4))}" ry="${q(M)}" style="fill:${d};stroke:${u};stroke-opacity:${p};stroke-width:${q(m)}"/>`)}let F=e?mu(c):c,S=nt(o/9,.6,1.2),C=(M,$)=>{b(M,`fill:none;stroke:${u};stroke-opacity:${p};stroke-width:${q($+2*m)};stroke-linecap:round`),b(M,`fill:none;stroke:${F};stroke-width:${q($)};stroke-linecap:round`)};if(n.cap==="pigtail"&&!i.openHead){let M=($,E)=>`${q(s+$*S)},${q(E*S)}`;C(`M${q(s-.3)},0C${M(1.6,0)} ${M(3,-1.8)} ${M(2.1,-3)}C${M(1.3,-4)} ${M(.2,-2.6)} ${M(1.4,-1.7)}C${M(2.6,-.9)} ${M(3.8,-1.8)} ${M(4.6,-3.2)}`,.8*S)}if(n.cap==="flag"&&!i.openHead){let M=i.headStart-.5*o;C(`M${q(M)},${q(-i.radiusAt(M)-.2)}C${q(s-.3*o)},${q(-o*1.05)} ${q(s+.2)},${q(-.75*o)} ${q(s+1.4*S)},${q(-2.6*S-.55*o)}`,1.3*S)}let R=a.label?`role="img" aria-label="${Zm(a.label)}"`:'aria-hidden="true"';return`<svg xmlns="http://www.w3.org/2000/svg" class="cigar-svg" viewBox="${q(g.x)} ${q(g.y)} ${q(g.width)} ${q(g.height)}" ${R}>${f.join("")}</svg>`}var T=k`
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
`;function rg(n,a){if(!ot(a))return"";let t={length:Lt(n)?r("scale.inches",{count:K(a.length_mm/25.4,2)}):r("scale.millimetres",{count:K(a.length_mm,0)}),ring:a.ring_gauge},i=a.shape?r("scale.ariaShape",{...t,shape:I("shape",a.shape)}):r("scale.aria",t),s=[a.box_pressed?r("common.boxPressed"):"",a.cap?I("cap",a.cap).toLocaleLowerCase():""];return[i,...s].filter(Boolean).join(", ")}var Zi=class extends w{constructor(){super(...arguments);this.cigar=null;this.ruler=!1;this.hint=!1}static{this.properties={hass:{attribute:!1},cigar:{attribute:!1},frame:{attribute:!1},ruler:{type:Boolean},hint:{type:Boolean}}}render(){let e=this.cigar;if(!ot(e))return this.hint?l`<p class="muted hint">${r("scale.hint")}</p>`:h;let t=Math.max(this.frame??203.2,e.length_mm),i=t+1.5+6.5,s=Vr(e,{frame:t,label:rg(this.hass,e)});return l`<div class="drawing">
      ${$t(s)}
      ${this.ruler?l`<div class="ruler" aria-hidden="true" style="margin-left:${1.5/i*100}%;width:${t/i*100}%">
            ${fu(t,Lt(this.hass)).map(o=>l`<span class="tick ${o.major?"major":""}" style="left:${o.x/t*100}%"></span>${o.label?l`<span class="label ${o.x>t-12?"end":""}" style="left:${o.x/t*100}%">${o.label}</span>`:h}`)}
          </div>`:h}
    </div>`}static{this.styles=[T,k`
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
    `]}};x("vitola-cigar-drawing",Zi);var Xi=class extends w{constructor(){super(...arguments);this._comparing=!1;this._other=""}static{this.properties={hass:{attribute:!1},index:{attribute:!1},cigarId:{attribute:!1},_comparing:{state:!0},_other:{state:!0}}}render(){let e=this.index.cigars.get(this.cigarId);if(!e)return h;if(!ot(e))return l`<vitola-cigar-drawing .hass=${this.hass} .cigar=${e} hint></vitola-cigar-drawing>`;let t=this.index.data.cigars.filter(d=>d.id!==e.id&&ot(d)).sort((d,u)=>_(d).localeCompare(_(u))),i=this._comparing?this.index.cigars.get(this._other):void 0,s=i&&ot(i)?[e,i]:[e],o=jt(s),c=s.length>1;return l`
      ${s.map((d,u)=>l`${c?l`<div class="name"><span>${_(d)}</span> <span class="muted">${pe(this.hass,d)}</span></div>`:h}
          <vitola-cigar-drawing .hass=${this.hass} .cigar=${d} .frame=${o} ?ruler=${u===s.length-1}></vitola-cigar-drawing>`)}
      ${this._comparing?l`<div class="row compare">
            <label class="field grow">
              ${r("scale.compareWith")}
              <select @change=${d=>this._other=d.target.value}>
                <option value="" ?selected=${!this._other}>${r("scale.pickCigar")}</option>
                ${t.map(d=>l`<option value=${d.id} ?selected=${d.id===this._other}>${_(d)} · ${pe(this.hass,d)}</option>`)}
              </select>
            </label>
            <button class="link" @click=${()=>(this._comparing=!1,this._other="")}>${r("common.close")}</button>
          </div>`:t.length?l`<button class="link open" @click=${()=>this._comparing=!0}>${r("scale.compare")}</button>`:h}
    `}static{this.styles=[T,k`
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
    `]}};x("vitola-cigar-scale",Xi);var es,W={users(n){return es??=n.callWS({type:"vitola/users"}).then(a=>a.users).catch(a=>{throw es=void 0,a}),es},log:(n,a,e,t,i,s)=>n.callWS({type:"vitola/gathering/log",gathering:a,...e?{own:e}:{},...s?{blind:s}:{},people:t,fill_conditions:i}),reveal:(n,a)=>n.callWS({type:"vitola/gathering/reveal",gathering_id:a}),fromReview:(n,a)=>n.callWS({type:"vitola/gathering/from_review",review_id:a}),update:(n,a,e)=>n.callWS({type:"vitola/gathering/update",gathering_id:a,values:e}),remove:(n,a)=>n.callWS({type:"vitola/gathering/delete",gathering_id:a}),addPeople:(n,a,e)=>n.callWS({type:"vitola/gathering/add_people",gathering_id:a,people:e}),updatePerson:(n,a,e,t)=>n.callWS({type:"vitola/gathering/update_person",gathering_id:a,line_id:e,values:t}),removePerson:(n,a,e)=>n.callWS({type:"vitola/gathering/remove_person",gathering_id:a,line_id:e}),renameGuest:(n,a,e)=>n.callWS({type:"vitola/guest/rename",guest_id:a,name:e}),mergeGuest:(n,a,e)=>n.callWS({type:"vitola/guest/merge",guest_id:a,into_id:e}),forgetGuest:(n,a)=>n.callWS({type:"vitola/guest/delete",guest_id:a})},Oe=n=>n.data.gatherings??[],qt=n=>[...n.data.guests??[]].sort((a,e)=>a.name.localeCompare(e.name)),te=(n,a)=>a?Oe(n).find(e=>e.id===a):void 0;function zr(n,a){let e=a.people.map(t=>t.user_id);return n.data.reviews.filter(t=>t.gathering_id===a.id).sort((t,i)=>e.indexOf(t.smoked_by)-e.indexOf(i.smoked_by)||t.created_at.localeCompare(i.created_at))}function ne(n,a,e){if(!a)return"";let t=n.find(i=>i.id===a)?.name||r("gathering.someone");return a===e?r("gathering.you",{name:t}):t}function Ke(n,a){return a&&n.data.guests?.find(e=>e.id===a)?.name||r("gathering.guest")}function De(n){return n.length<=1?n.join(""):r("gathering.namesAnd",{first:n.slice(0,-1).join(", "),last:n[n.length-1]})}function Vt(n,a,e,t){let i=new Set,s=[];for(let o of e.people){let c=o.user_id?"u:"+o.user_id:"g:"+(o.guest_id??o.id);i.has(c)||(i.add(c),s.push(o.user_id?ne(a,o.user_id,t):Ke(n,o.guest_id)))}return s}function _u(n,a,e,t){let i=te(n,e.gathering_id);if(!i)return[];let s={...i,people:i.people.filter(o=>o.user_id!==e.smoked_by)};return Vt(n,a,s,t)}function Wr(n,a){return a.cigar_id?_(n.cigars.get(a.cigar_id)):a.cigar_text||""}function we(n,a,e){if(e.title)return e.title;let t=e.place_id?a.places.get(e.place_id)?.name:void 0;return t?r("gathering.atPlace",{place:t}):r("gathering.titleDefault",{when:le(n,e.started_at)})}function bu(n,a){if(!a)return[];let e=Date.now(),t=new Set(n.data.reviews.filter(i=>i.smoked_by===a&&i.gathering_id).map(i=>i.gathering_id));return Oe(n).filter(i=>{let s=new Date(i.started_at).getTime();return!t.has(i.id)&&s<=e&&e-s<=24*3600*1e3})}function ts(n,a){return n.people.some(e=>(e.user_id?"u:"+e.user_id:"g:"+e.guest_id)===a)}var xe=n=>!!n.blind&&!n.cigar_id,Te=n=>!!n?.blind&&!n.blind.revealed_at,yu=(n,a)=>!!a&&n.created_by===a,Ce=n=>r("blind.number",{number:n});function ku(n,a){return n.blind?.numbers.find(e=>e.number===a)?.cigar_id??void 0}function Ur(n,a){return xe(a)?r("blind.hiddenName",{number:a.blind.number}):_(n.cigars.get(a.cigar_id??""))}function wu(n,a,e,t){let i=n.data.reviews.filter(s=>s.cigar_id===a&&s.smoked_by===e&&s.score!=null&&(!s.blind||s.blind.knew)&&(!t||s.gathering_id!==t));return i.length?i.reduce((s,o)=>s+(o.score??0),0)/i.length:null}function rs(n){let{humidor_humidity_7d:a,...e}=n;return e}var is=class extends w{constructor(){super(...arguments);this.userId=null;this._users=[]}static{this.properties={hass:{attribute:!1},userId:{attribute:!1},_users:{state:!0}}}connectedCallback(){super.connectedCallback(),W.users(this.hass).then(e=>this._users=e).catch(()=>{})}render(){return this.userId?ne(this._users,this.userId):h}static{this.styles=k`
    :host {
      display: inline;
    }
  `}};x("vitola-user-name",is);var ss=class extends w{constructor(){super(...arguments);this._users=[]}static{this.properties={hass:{attribute:!1},index:{attribute:!1},cigarId:{attribute:!1},_users:{state:!0}}}connectedCallback(){super.connectedCallback(),W.users(this.hass).then(e=>this._users=e).catch(()=>{})}render(){let e=this.index.settings,t=this.hass.user?.id,i=new Map;for(let c of this.index.reviewsOf(this.cigarId))c.score==null||!c.smoked_by||i.set(c.smoked_by,[...i.get(c.smoked_by)??[],c.score]);let s=Oe(this.index).flatMap(c=>c.people.filter(d=>!d.user_id&&d.cigar_id===this.cigarId).map(d=>({g:c,p:d})));if(i.size<2&&!s.length)return h;let o=[...i.entries()].map(([c,d])=>({id:c,avg:d.reduce((u,p)=>u+p,0)/d.length,n:d.length})).sort((c,d)=>d.avg-c.avg);return l`<div class="card">
      ${o.length>1?l`<h3>${r("cigar.byPerson")}</h3>
            ${o.map(c=>l`<div class="line">
                <span class="grow">${ne(this._users,c.id,t)} <span class="muted">· ${r("cigar.reviewCount",{count:c.n})}</span></span>
                <span class="score">${Y(e,c.avg)}</span>
              </div>`)}`:h}
      ${s.length?l`<h3>${r("cigar.guestVerdicts")}</h3>
            <p class="muted hint">${r("cigar.guestVerdictsHint")}</p>
            ${s.map(({g:c,p:d})=>l`<div class="line link" @click=${()=>v(this,{view:"gathering",id:c.id})}>
                <span class="grow">${Ke(this.index,d.guest_id)} <span class="muted">· ${j(this.hass,c.started_at.slice(0,10))}</span>
                  ${d.note?l`<div class="muted clip">${r("cigar.noteQuote",{note:d.note})}</div>`:h}</span>
                ${d.score!=null?l`<span class="score guest">${Y(e,d.score)}</span>`:h}
              </div>`)}`:h}
    </div>`}static{this.styles=[T,k`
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
    `]}};x("vitola-cigar-people",ss);var ue={top:10,right:10,bottom:22,left:36};function xu(n){if(n<=0)return 1;let a=10**Math.floor(Math.log10(n));for(let e of[1,2,2.5,5,10])if(n<=e*a)return e*a;return 10*a}var $u=n=>Math.abs(n)>=1e4?`${Math.round(n/1e3)}k`:Math.abs(n)>=1e3?`${Math.round(n/100)/10}k`:String(Math.round(n*10)/10),as=class extends w{constructor(){super(...arguments);this.kind="columns";this.points=[];this.dots=[];this.yFormat=$u;this.xFormat=$u;this.joined=!1;this.height=160;this._width=0;this._sel=null}static{this.properties={kind:{},points:{attribute:!1},dots:{attribute:!1},yMin:{attribute:!1},yMax:{attribute:!1},xLabel:{attribute:!1},yFormat:{attribute:!1},xFormat:{attribute:!1},hint:{},joined:{type:Boolean},height:{type:Number},_width:{state:!0},_sel:{state:!0}}}connectedCallback(){super.connectedCallback(),this._observer=new ResizeObserver(e=>{let t=Math.floor(e[0].contentRect.width);t&&t!==this._width&&(this._width=t)}),this._observer.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this._observer?.disconnect()}willUpdate(e){(e.has("points")||e.has("dots"))&&(this._sel=null)}pick(e){this._sel=this._sel===e?null:e}render(){let e=this._sel!=null?(this.kind==="dots"?this.dots[this._sel]?.text:this.points[this._sel]?.text)??"":this.hint??r("stats.tapColumn");return l`<div class="readout ${this._sel!=null?"on":""}" aria-live="polite">${e}</div>
      ${this._width?this.chart():l`<div style="height:${this.height}px"></div>`}`}chart(){let e=this._width,t=this.height,i=Math.max(10,e-ue.left-ue.right),s=t-ue.top-ue.bottom,o=this.kind==="dots"?this.dots.map(b=>b.y):this.points.map(b=>b.value).filter(b=>b!=null),c=this.yMin??0,d=this.yMax??xu(Math.max(0,...o)),u=d-c||1,p=b=>ue.top+s-(Math.min(d,Math.max(c,b))-c)/u*s,m=[c,c+u/2,d],g=z`${m.map(b=>z`<line class="grid" x1=${ue.left} x2=${e-ue.right} y1=${p(b)} y2=${p(b)}></line>
        <text class="tick" x=${ue.left-6} y=${p(b)+4} text-anchor="end">${this.yFormat(b)}</text>`)}`,f;return this.kind==="dots"?f=this.dotMarks(i,p):f=this.seriesMarks(i,p,c),l`<svg width=${e} height=${t} viewBox="0 0 ${e} ${t}" role="img">
      ${g}${f}
    </svg>`}seriesMarks(e,t,i){let s=this.points.length||1,o=e/s,c=F=>ue.left+o*F+o/2,d=t(i),u=Math.max(1,Math.ceil(38*s/e)),p=this.points.flatMap((F,S)=>F.major?[S]:[]),m=F=>p.length?this.points[F].major||p.every(S=>Math.abs(S-F)>=u)&&(F-p[0])%u===0:(s-1-F)%u===0,g=this.points.map((F,S)=>m(S)?z`<text class="tick" x=${c(S)} y=${this.height-6} text-anchor="middle">${F.label}</text>`:h),f=this._sel,b=this.points.map((F,S)=>z`<rect class="hit" x=${ue.left+o*S} y=${ue.top} width=${o} height=${d-ue.top+4}
        @click=${()=>this.pick(S)}><title>${F.text}</title></rect>`);if(this.kind==="columns"){let F=Math.max(2,Math.min(28,o-2)),S=Math.min(4,F/2),C=this.points.map((R,M)=>{if(!R.value)return h;let $=t(R.value),E=c(M)-F/2,H=Math.max(2,d-$),O=Math.min(S,H),V=`M${E},${d}V${$+O}Q${E},${$} ${E+O},${$}H${E+F-O}Q${E+F},${$} ${E+F},${$+O}V${d}Z`;return z`<path class="mark ${f!=null&&f!==M?"dim":""}" d=${V}></path>`});return z`${C}<line class="axis" x1=${ue.left} x2=${ue.left+e} y1=${d} y2=${d}></line>${g}${b}`}let A=[],L="";this.points.forEach((F,S)=>{if(F.value==null){L&&A.push(L),L="";return}L+=`${L?"L":"M"}${c(S)},${t(F.value)}`}),L&&A.push(L);let N=this.points.map((F,S)=>F.value==null?h:z`<circle class="dot ${f===S?"on":""}" cx=${c(S)} cy=${t(F.value)} r=${f===S?6:4}></circle>`);return z`${A.map(F=>z`<path class="line" d=${F}></path>`)}${N}${g}${b}`}dotMarks(e,t){let i=this.dots.map(p=>p.x),s=xu(Math.max(0,...i)),o=p=>ue.left+p/s*e,c=[0,s/2,s],d=this._sel,u=this.joined?[...this.dots].sort((p,m)=>p.x-m.x).map((p,m)=>`${m?"L":"M"}${o(p.x)},${t(p.y)}`).join(""):"";return z`
      ${u?z`<path class="line" d=${u}></path>`:h}
      ${c.map((p,m)=>z`<text class="tick" x=${o(p)} y=${this.height-6} text-anchor=${m===0?"start":m===2?"end":"middle"}>${this.xFormat(p)}</text>`)}
      ${this.dots.map((p,m)=>z`<circle class="dot ${d===m?"on":d!=null?"dim":""}" cx=${o(p.x)} cy=${t(p.y)} r=${d===m?7:5}></circle>`)}
      ${this.dots.map((p,m)=>z`<circle class="hit" cx=${o(p.x)} cy=${t(p.y)} r="14" @click=${()=>this.pick(m)}><title>${p.text}</title></circle>`)}`}static{this.styles=k`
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
  `}};x("vitola-chart",as);function Ye(n,a){let e=a??Math.max(0,...n.map(t=>t.value));return l`<div class="bars">
    ${n.map(t=>l`<div class="bar-row ${t.click?"link":""}" @click=${t.click??h}>
        <div class="bar-label">${t.label}</div>
        <div class="bar-text">${t.text}</div>
        <svg class="bar" width="100%" height="8" aria-hidden="true">
          <rect class="bar-bg" x="0" y="0" width="100%" height="8" rx="4"></rect>
          ${t.value>0?z`<rect class="bar-fill" x="0" y="0" width="${Math.max(2,e?t.value/e*100:0)}%" height="8" rx="4"></rect>`:h}
        </svg>
      </div>`)}
  </div>`}var lt=k`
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
`;var Gr={mine:(n,a)=>n.callWS({type:"vitola/palate",period:a}),cigars:(n,a,e)=>n.callWS({type:"vitola/palate/cigars",cigar_ids:a,mine:e})},zt=n=>new Intl.NumberFormat(qe(),{style:"percent",maximumFractionDigits:0}).format(n);function Kr(n){let a=re(n.key);return a===n.key?n.label:a}var Yr=n=>n.map(er),Qr=n=>n.smoked_by??n.created_by,ns=n=>Object.values(n.thirds??{}).some(a=>(a?.flavors??[]).length>0);function Jr(n,a){let e=new Set;for(let t of n.data.reviews)t.cigar_id&&ns(t)&&(a==null||Qr(t)===a)&&e.add(t.cigar_id);return e}var ig=420,os=class extends w{constructor(){super(...arguments);this.axes=[];this.series=[];this.format=e=>String(Math.round(e*100)/100);this._width=0;this._sel=null}static{this.properties={axes:{attribute:!1},series:{attribute:!1},format:{attribute:!1},hint:{},_width:{state:!0},_sel:{state:!0}}}connectedCallback(){super.connectedCallback(),this._observer=new ResizeObserver(e=>{let t=Math.floor(e[0].contentRect.width);t&&t!==this._width&&(this._width=t)}),this._observer.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this._observer?.disconnect()}willUpdate(e){(e.has("axes")||e.has("series"))&&(this._sel=null)}pick(e){this._sel=this._sel===e?null:e}readout(){let e=this._sel;if(e==null)return this.hint??r("palate.tapSpoke");let t=this.series.map(i=>this.series.length>1?`${i.name} ${this.format(i.values[e]??0)}`:this.format(i.values[e]??0));return`${this.axes[e]}: ${t.join(" \xB7 ")}`}render(){return l`<div class="readout ${this._sel!=null?"on":""}" aria-live="polite">${this.readout()}</div>
      ${this._width?this.chart():l`<div style="height:240px"></div>`}
      ${this.series.length>1?l`<div class="legend">
            ${this.series.map((e,t)=>l`<span class="key"
                ><svg width="22" height="10" aria-hidden="true">
                  <line class="swatch s${t}" x1="1" x2="21" y1="5" y2="5"></line></svg
                >${e.name}</span
              >`)}
          </div>`:h}`}chart(){let e=this.axes.length;if(!e)return h;let t=Math.min(this._width,ig),i=Math.min(92,Math.max(64,t*.24)),s=Math.max(40,t/2-i),c=Math.round(2*s+2*34),d=t/2,u=c/2,p=Math.max(0,...this.series.flatMap($=>$.values))||1,m=$=>-Math.PI/2+2*Math.PI*$/e,g=($,E)=>[d+E*Math.cos(m($)),u+E*Math.sin(m($))],f=$=>Array.from({length:e},(E,H)=>g(H,$(H)).map(O=>O.toFixed(1)).join(",")).join(" "),b=[1/3,2/3,1].map($=>z`<polygon class="ring" points=${f(()=>s*$)}></polygon>`),A=this.axes.map(($,E)=>{let[H,O]=g(E,s);return z`<line class="spoke" x1=${d} y1=${u} x2=${H} y2=${O}></line>`}),L=this._sel,N=this.axes.map(($,E)=>{let[H,O]=g(E,s+10),V=Math.cos(m(E)),B=Math.sin(m(E)),G=V>.3?"start":V<-.3?"end":"middle",se=$.includes(" / ")?$.split(" / ").map((gt,ft,yi)=>ft<yi.length-1?`${gt} /`:gt):[$],he=13,mt=O+(B>.3?10:B<-.3?-(se.length-1)*he-2:4-(se.length-1)*he/2);return z`<text class="label ${L===E?"on":""}" x=${H} y=${mt} text-anchor=${G}>
        ${se.map((gt,ft)=>z`<tspan x=${H} dy=${ft?he:0}>${gt}</tspan>`)}
      </text>`}),F=this.series.map(($,E)=>z`<polygon class="shape s${E}" points=${f(H=>s*($.values[H]??0)/p)}></polygon>
        ${$.values.map((H,O)=>{if(!H)return h;let[V,B]=g(O,s*H/p);return z`<circle class="point s${E}" cx=${V} cy=${B} r=${L===O?4.5:3}></circle>`})}`),S=z`<text class="tick" x=${d+4} y=${u-s+12}>${this.format(p)}</text>`,C=Math.PI/e,R=this.axes.map(($,E)=>{let H=m(E)-C,O=m(E)+C,V=s+24,B=`M${d},${u}L${d+V*Math.cos(H)},${u+V*Math.sin(H)}A${V},${V} 0 0 1 ${d+V*Math.cos(O)},${u+V*Math.sin(O)}Z`;return z`<path class="hit" d=${B} @click=${()=>this.pick(E)}><title>${$}</title></path>`}),M=L!=null?(()=>{let[$,E]=g(L,s);return z`<line class="spoke on" x1=${d} y1=${u} x2=${$} y2=${E}></line>`})():h;return l`<svg width=${t} height=${c} viewBox="0 0 ${t} ${c}" role="img" aria-label=${this.axes.join(", ")}>
      ${b}${A}${M}${F}${N}${S}${R}
    </svg>`}static{this.styles=k`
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
  `}};x("vitola-radar",os);function D(n,a,e,t={}){let i=t.label??(o=>Pt(String(o))),s=t.clearable??!0;return l`<div class="segmented" role="group">
    ${n.map(o=>l`<button
        type="button"
        aria-pressed=${o===a?"true":"false"}
        @click=${()=>e(o===a&&s?null:o)}
      >
        ${i(o)}
      </button>`)}
  </div>`}var sg=5,ls=class extends w{constructor(){super(...arguments);this._whose="all";this._compareId="";this._profiles={};this._groups=[];this._error="";this._asked=0}static{this.properties={hass:{attribute:!1},index:{attribute:!1},cigarId:{attribute:!1},_whose:{state:!0},_compareId:{state:!0},_profiles:{state:!0},_groups:{state:!0},_error:{state:!0}}}willUpdate(e){e.has("cigarId")&&e.get("cigarId")!==void 0&&(this._compareId="",this._whose="all"),this._whose==="mine"&&!this.choices().both&&(this._whose="all"),this._compareId&&!this.candidates().some(t=>t.id===this._compareId)&&(this._compareId="")}updated(e){["index","cigarId","_whose","_compareId"].some(t=>e.has(t))&&this.load()}choices(){let e=this.hass.user?.id??null,t=this.index.reviewsOf(this.cigarId).filter(ns),i=t.some(o=>Qr(o)===e),s=t.some(o=>Qr(o)!==e);return{any:t.length>0,both:i&&s}}get mine(){return this._whose==="mine"}async load(){if(!this.choices().any)return;let e=[this.cigarId,...this._compareId?[this._compareId]:[]],t=++this._asked;try{let i=await Gr.cigars(this.hass,e,this.mine);if(t!==this._asked)return;this._profiles=i.cigars,this._groups=i.groups,this._error=""}catch(i){t===this._asked&&(this._error=y(i))}}candidates(){let e=Jr(this.index,this.mine?this.hass.user?.id??null:void 0);return e.delete(this.cigarId),[...e].map(t=>({id:t,name:_(this.index.cigars.get(t))})).sort((t,i)=>t.name.localeCompare(i.name))}render(){let e=this.choices();if(!e.any)return h;let t=this._profiles[this.cigarId],i=this._compareId?this._profiles[this._compareId]:void 0;return l`<div class="card">
      <h3>${r("palate.cigarProfile")}</h3>
      ${e.both?l`<div class="pickers">
            ${D(["all","mine"],this._whose,s=>s&&(this._whose=s),{clearable:!1,label:s=>s==="mine"?r("palate.mine"):r("palate.everyone")})}
          </div>`:h}
      ${this._error?l`<div class="error-box">${this._error}</div>`:h}
      ${t?this.renderProfile(t,i):this._error?h:l`<p class="muted">${r("common.loading")}</p>`}
    </div>`}renderProfile(e,t){if(!e.reviews)return l`<p class="muted">${r("palate.noneMine")}</p>`;let s=[{name:_(this.index.cigars.get(this.cigarId)),values:e.vector}];t&&s.push({name:_(this.index.cigars.get(this._compareId)),values:t.vector});let o=s.some(d=>d.values.some(u=>u>0)),c=this.candidates();return l`<p class="muted sub">${this.mine?r("palate.fromSmokes",{count:e.reviews}):r("palate.cigarFromSmokes",{count:e.reviews})} ${r("palate.cigarWeighting")}</p>
      ${o?l`<vitola-radar .axes=${Yr(this._groups)} .series=${s} .format=${zt}></vitola-radar>`:h}
      ${Ye(e.tags.slice(0,sg).map(d=>({label:Kr(d),value:d.share,text:`${zt(d.share)} \xB7 ${r("palate.smokes",{count:d.reviews})}`})))}
      ${e.other>0?l`<p class="muted note">${r("palate.ownTagsNote")}</p>`:h}
      ${c.length?l`<div class="compare">
            <select
              aria-label=${r("palate.compareWith")}
              .value=${this._compareId}
              @change=${d=>this._compareId=d.target.value}
            >
              <option value="" ?selected=${!this._compareId}>${r("palate.compareWith")}</option>
              ${c.map(d=>l`<option value=${d.id} ?selected=${d.id===this._compareId}>${d.name}</option>`)}
            </select>
            ${this._compareId?l`<button class="link" @click=${()=>this._compareId=""}>${r("palate.stopComparing")}</button>`:h}
          </div>`:h}`}static{this.styles=[T,lt,k`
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
    `]}};x("vitola-cigar-palate",ls);function Su(n){let a=Jr(n);return[...n.cigars.values()].filter(e=>a.has(e.id)||e.wrapper||e.strength||e.country_of_origin).map(e=>({id:e.id,name:_(e)})).sort((e,t)=>e.name.localeCompare(t.name))}var Zr="vitola-pick-like";function Tu(n,a){sessionStorage.setItem(Zr,a),v(n,{view:"pick"})}var ds=class extends w{constructor(){super(...arguments);this.value=null}static{this.properties={index:{attribute:!1},value:{attribute:!1}}}choose(e){this.dispatchEvent(new CustomEvent("like-changed",{detail:e||null}))}render(){let e=Su(this.index);return e.length?l`<h3>${r("like.question")}</h3>
      <select aria-label=${r("like.question")} @change=${t=>this.choose(t.target.value)}>
        <option value="" ?selected=${!this.value}>${r("like.anyCigar")}</option>
        ${e.map(t=>l`<option value=${t.id} ?selected=${t.id===this.value}>${t.name}</option>`)}
      </select>
      <span class="muted hint">${r("like.questionHint")}</span>`:h}static{this.styles=[T,k`
      select {
        width: 100%;
        min-height: 40px;
      }
      .hint {
        display: block;
        font-size: 13px;
        margin-top: 4px;
      }
    `]}};x("vitola-pick-like",ds);var ag=24*3600,ng=12*3600*1e3,cs=new Map;function Wt(n,a,e){let t=`/api/vitola/photos/${a}${e==="thumb"?"/thumb":""}`,i=cs.get(t);if(i&&Date.now()-i.at<ng)return i.url;let s=n.callWS({type:"auth/sign_path",path:t,expires:ag}).then(o=>o.path);return s.catch(()=>cs.delete(t)),cs.set(t,{at:Date.now(),url:s}),s}var og=/image\/avif/i,lg=15*1024*1024;async function ms(n){if(!og.test(n.type)&&n.size<=lg)return n;try{return await dg(n)}catch{return n}}async function dg(n){let a=await createImageBitmap(n),e=Math.min(1,3e3/Math.max(a.width,a.height)),t=document.createElement("canvas");return t.width=Math.round(a.width*e),t.height=Math.round(a.height*e),t.getContext("2d").drawImage(a,0,0,t.width,t.height),new Promise((i,s)=>t.toBlob(o=>o?i(o):s(new Error(r("photos.couldNotRead"))),"image/jpeg",.9))}var us=class extends w{constructor(){super(...arguments);this.size="thumb";this._src="";this._full="";this._loaded=""}static{this.properties={hass:{attribute:!1},photoId:{attribute:!1},size:{},_src:{state:!0},_full:{state:!0}}}willUpdate(){this.photoId&&this._loaded!==this.photoId&&(this._loaded=this.photoId,this._src="",Wt(this.hass,this.photoId,this.size).then(e=>this._src=e).catch(()=>{}))}async open(){this._full=await Wt(this.hass,this.photoId,"full")}render(){return l`
      ${this._src?l`<img src=${this._src} alt="" loading="lazy" @click=${this.open} />`:l`<div class="blank"></div>`}
      ${this._full?l`<div class="lightbox" @click=${()=>this._full=""}><img src=${this._full} alt="" /></div>`:h}
    `}static{this.styles=k`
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
  `}};x("vitola-photo",us);var hs=class extends w{constructor(){super(...arguments);this.photoIds=[];this._at=0}static{this.properties={hass:{attribute:!1},photoIds:{attribute:!1},_at:{state:!0}}}get strip(){return this.renderRoot.querySelector(".strip")}scrolled(){let e=this.strip;e?.clientWidth&&(this._at=Math.round(Math.abs(e.scrollLeft)/e.clientWidth))}step(e){let t=this.strip;t?.scrollBy({left:e*t.clientWidth,behavior:"smooth"})}render(){let e=this.photoIds;if(!e.length)return h;let t=e.length>1;return l`
      <div class="strip" @scroll=${this.scrolled}>
        ${e.map(i=>l`<vitola-photo size="full" .hass=${this.hass} .photoId=${i}></vitola-photo>`)}
      </div>
      ${t?l`<span class="count" aria-hidden="true">${this._at+1} / ${e.length}</span>
            ${this._at>0?l`<button class="step back" aria-label=${r("photos.previous")} @click=${()=>this.step(-1)}>‹</button>`:h}
            ${this._at<e.length-1?l`<button class="step on" aria-label=${r("photos.next")} @click=${()=>this.step(1)}>›</button>`:h}`:h}
      <div class="corner"><slot name="corner"></slot></div>
    `}static{this.styles=k`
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
  `}};x("vitola-hero",hs);var ps=class extends w{constructor(){super(...arguments);this.photoIds=[];this.kind="smoke";this.editable=!1;this.max=0;this.addLabel="";this._busy=0;this._error=""}static{this.properties={hass:{attribute:!1},photoIds:{attribute:!1},kind:{},editable:{type:Boolean},max:{type:Number},addLabel:{},_busy:{state:!0},_error:{state:!0}}}emit(e){this.photoIds=e,this.dispatchEvent(new CustomEvent("photos-changed",{detail:e}))}async picked(e){let t=e.target,i=[...t.files??[]];this.max&&(i=i.slice(0,Math.max(0,this.max-this.photoIds.length))),t.value="",this._error="";for(let s of i){this._busy++;try{let o=await P.upload(this.hass,await ms(s),this.kind,s.name);this.emit([...this.photoIds,o.id])}catch(o){this._error=y(o)}finally{this._busy--}}}render(){return!this.editable&&!this.photoIds.length?h:l`
      <div class="grid">
        ${this.photoIds.map(e=>l`<div class="cell">
            <vitola-photo .hass=${this.hass} .photoId=${e}></vitola-photo>
            ${this.editable?l`<button class="remove" aria-label=${r("photos.removePhoto")} @click=${()=>this.emit(this.photoIds.filter(t=>t!==e))}>✕</button>`:h}
          </div>`)}
        ${this._busy?l`<div class="cell busy muted">${r("photos.uploading")}</div>`:h}
        ${this.editable&&!(this.max&&this.photoIds.length+this._busy>=this.max)?l`<label class="cell add">
              <input type="file" accept="image/*" ?multiple=${this.max!==1} @change=${this.picked} />
              <svg viewBox="0 0 24 24"><path d="M4,4H7L9,2H15L17,4H20A2,2 0 0,1 22,6V18A2,2 0 0,1 20,20H4A2,2 0 0,1 2,18V6A2,2 0 0,1 4,4M12,7A5,5 0 0,0 7,12A5,5 0 0,0 12,17A5,5 0 0,0 17,12A5,5 0 0,0 12,7M12,9A3,3 0 0,1 15,12A3,3 0 0,1 12,15A3,3 0 0,1 9,12A3,3 0 0,1 12,9Z" /></svg>
              <span>${this.addLabel||r("photos.addPhoto")}</span>
            </label>`:h}
      </div>
      ${this._error?l`<div class="error-box">${this._error}</div>`:h}
    `}static{this.styles=[T,k`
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
    `]}};x("vitola-photos",ps);var cg=5,gs=class extends w{constructor(){super(...arguments);this._error="";this._asked=0}static{this.properties={hass:{attribute:!1},index:{attribute:!1},cigarId:{attribute:!1},_result:{state:!0},_error:{state:!0}}}updated(e){(e.has("index")||e.has("cigarId"))&&this.load()}async load(){let e=++this._asked;try{let t=await this.hass.callWS({type:"vitola/suggest",like_cigar_id:this.cigarId,limit:cg});if(e!==this._asked)return;this._result=t,this._error=""}catch(t){e===this._asked&&(this._error=y(t))}}render(){if(this._error)return l`<div class="card"><h3>${r("like.title")}</h3><div class="error-box">${this._error}</div></div>`;let e=this._result;return!e||!e.in_stock||!e.like?.comparable?h:l`<div class="card">
      <h3>${r("like.title")}</h3>
      ${e.suggestions.length?e.suggestions.map(t=>this.renderRow(t)):l`<p class="muted">${r("like.nothingAlike")}</p>`}
      <p class="muted note">${r("like.howAlike")}</p>
      <div class="actions">
        <button class="link" @click=${()=>Tu(this,this.cigarId)}>${r("like.askPicker")}</button>
      </div>
    </div>`}renderRow(e){let t=[e.humidor,e.shelf,e.compartment].filter(Boolean).join(" \xB7 "),i=()=>v(this,{view:"cigar",id:e.cigar_id}),s=this.index.cigars.get(e.cigar_id);return l`<div class="row like" role="button" tabindex="0" @click=${i} @keydown=${o=>o.key==="Enter"&&i()}>
      ${e.photo_id?l`<vitola-photo class="thumb" .hass=${this.hass} .photoId=${e.photo_id}></vitola-photo>`:l`<span class="thumb blank"></span>`}
      <div class="grow">
        <div class="name">${s?_(s):e.cigar}</div>
        ${e.like_reason?l`<div class="why">${oe(e.like_reason)}</div>`:h}
        <div class="muted">${t}</div>
      </div>
    </div>`}static{this.styles=[T,k`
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
    `]}};x("vitola-cigar-like",gs);var Xr=["high","normal","low"],Be={add:(n,a,e={})=>n.callWS({type:"vitola/wishlist/add",...a,values:e}),update:(n,a,e)=>n.callWS({type:"vitola/wishlist/update",entry_id:a,values:e}),remove:(n,a)=>n.callWS({type:"vitola/wishlist/remove",entry_id:a}),restore:(n,a)=>n.callWS({type:"vitola/wishlist/restore",entry_id:a})},fs=n=>n.data.wishlist??[],ur=(n,a)=>fs(n).find(e=>e.cigar_id===a&&!e.bought_on);var vs=class extends w{constructor(){super(...arguments);this.offer=!1;this._busy=!1;this._error=""}static{this.properties={hass:{attribute:!1},index:{attribute:!1},cigarId:{attribute:!1},offer:{type:Boolean},_busy:{state:!0},_error:{state:!0}}}async run(e){this._busy=!0,this._error="";try{await e()}catch(t){this._error=y(t)}finally{this._busy=!1}}render(){let e=ur(this.index,this.cigarId);if(this.index.readOnly&&!e)return h;let t=()=>v(this,{view:"wishlist"}),i=e?l`<span class="grow">
            <span class="heart on" aria-hidden="true">♥</span>
            <a href="#" class="plain" @click=${s=>(s.preventDefault(),t())}>${r("wishlist.onTheWishlist")}</a>
          </span>
          ${this.offer||this.index.readOnly?h:l`<button class="link" ?disabled=${this._busy} @click=${()=>this.run(()=>Be.remove(this.hass,e.id))}>
                ${r("common.remove")}
              </button>`}`:l`<span class="grow muted">${this.offer?r("wishlist.offerBuyAgain"):r("wishlist.wantMore")}</span>
          <button ?disabled=${this._busy} @click=${()=>this.run(()=>Be.add(this.hass,{cigar_id:this.cigarId}))}>
            <span class="heart" aria-hidden="true">♡</span> ${r("wishlist.addToWishlist")}
          </button>`;return l`<div class="row">${i}</div>
      ${this._error?l`<div class="error-box">${this._error}</div>`:h}`}static{this.styles=[T,k`
      .heart {
        color: var(--error-color, #db4437);
      }
      .heart.on {
        margin-right: 4px;
      }
      a.plain {
        text-decoration: none;
      }
    `]}};x("vitola-wishlist-toggle",vs);var _s=class extends w{constructor(){super(...arguments);this._open=null;this._error="";this._busy=!1;this._moveTo={humidorId:"",shelf:"",compartment:"",quantity:1};this._giveTo="";this._confirmSmoke=null;this._smoked=null;this._startPlace="";this._ratings=!1;this._startFromLocation=!1;this._rested=[];this._restedKey="";this.deleteCigar=()=>{confirm(r("cigar.confirmDeleteCigar"))&&this.run(async()=>{await P.remove(this.hass,"cigar",this.cigarId),U(this)})}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},cigarId:{attribute:!1},_open:{state:!0},_error:{state:!0},_busy:{state:!0},_moveTo:{state:!0},_giveTo:{state:!0},_confirmSmoke:{state:!0},_smoked:{state:!0},_rested:{state:!0},_startPlace:{state:!0},_ratings:{state:!0},_startFromLocation:{state:!0}}}willUpdate(e){if(!e.has("index")&&!e.has("cigarId"))return;let t=this.index.data.purchases.filter(c=>c.cigar_id===this.cigarId),i=new Set(t.map(c=>c.id)),s=JSON.stringify([this.cigarId,t.map(c=>[c.id,c.into_humidor_on,c.received_on]),this.index.data.holdings.filter(c=>i.has(c.purchase_id)).map(c=>c.humidor_id),this.index.data.humidors.map(c=>[c.id,c.humidity_entity,c.temperature_entity,c.calibrations?.length??0])]);if(s===this._restedKey)return;this._restedKey=s;let o=this.cigarId;Ot.purchases(this.hass,o).then(c=>{o===this.cigarId&&(this._rested=c.purchases)}).catch(()=>this._rested=[])}renderRested(e){return this._rested.filter(t=>t.purchase_id===e).map(t=>{let i=[t.humidity,t.temperature].filter(u=>u&&u.status==="ok"&&u.average!=null);if(!i.length)return h;let s=this.index.humidors.get(t.humidor_id),o=i.map(u=>u.data_from).sort().pop(),c=i.map(u=>J(u.average,u.unit)),d={humidor:s?.name??r("cigar.aHumidor"),values:c.length>1?r("cigar.valuesAnd",{first:c[0],second:c[1]}):c[0],date:Rr(this.hass,o)};return l`<div class="muted rested">
          ${Ui(o,t.since,24)?r("cigar.restedInSince",d):r("cigar.restedIn",d)}
        </div>`})}async run(e){this._busy=!0,this._error="";try{await e(),this._open=null}catch(t){this._error=y(t)}finally{this._busy=!1}}render(){let e=this.index.cigars.get(this.cigarId);if(!e)return tt(this,r("cigar.goneTitle"),r("cigar.goneText"));let t=this.index.holdingsOf(e.id),i=t.reduce((u,p)=>u+p.quantity,0),s=new Set(t.map(u=>u.purchase_id)),o=jr([...s].map(u=>ce(this.index.purchases.get(u)))),c=this.index.data.purchases.filter(u=>u.cigar_id===e.id).sort((u,p)=>(p.received_on??p.created_at).localeCompare(u.received_on??u.created_at)),d=[[r("cigar.specShape"),[I("shape",e.shape),e.box_pressed?r("common.boxPressed"):""].filter(Boolean).join(", ")],[r("cigar.specCap"),I("cap",e.cap)],[r("cigar.specSize"),pe(this.hass,e)],[r("cigar.specWrapper"),e.wrapper],[r("cigar.specBinder"),e.binder],[r("cigar.specFiller"),e.filler.join(", ")],[r("cigar.specOrigin"),e.country_of_origin],[r("cigar.specStrength"),I("strength",e.strength)]].filter(([,u])=>u);return l`
      <div class="card">
        ${e.photo_ids.length?l`<vitola-hero .hass=${this.hass} .photoIds=${e.photo_ids}></vitola-hero>`:h}
        <div class="row">
          ${e.band_photo_id?l`<vitola-photo class="band" .hass=${this.hass} .photoId=${e.band_photo_id}></vitola-photo>`:h}
          <div class="grow">
            <h2>${_(e)}</h2>
            <span class="muted">${r("cigar.inStock",{count:i})}${e.low_stock_threshold!=null&&i<=e.low_stock_threshold?l` · <span class="bad">${r("cigar.low")}</span>`:h}</span>
            ${Se(o)}
            ${i?l`<div class="muted">${du(lu(this.index.data,e.id))}</div>`:h}
          </div>
          ${this.index.readOnly?h:l`<button class="link" @click=${()=>v(this,{view:"cigar-form",id:e.id})}>${r("common.edit")}</button>`}
        </div>
        ${this.renderScores(e)}
        ${d.length?l`<dl>${d.map(([u,p])=>l`<dt>${u}</dt><dd>${p}</dd>`)}</dl>`:h}
        <vitola-cigar-scale .hass=${this.hass} .index=${this.index} .cigarId=${e.id}></vitola-cigar-scale>
        ${e.notes?l`<p class="notes">${e.notes}</p>`:h}
        <vitola-wishlist-toggle class="wish" .hass=${this.hass} .index=${this.index} .cigarId=${e.id}></vitola-wishlist-toggle>
      </div>

      ${this._error?l`<div class="error-box">${this._error}</div>`:h}
      ${this._smoked?l`<div class="card row smoked">
            <span class="grow">${r("cigar.oneTakenOut")}</span>
            <button class="primary" @click=${()=>v(this,{view:"review-form",purchaseId:this._smoked.purchaseId,humidorId:this._smoked.humidorId})}>
              ${r("cigar.reviewIt")}
            </button>
          </div>`:h}

      <div class="card">
        <div class="row">
          <h3 class="grow">${r("cigar.whereItIs")}</h3>
          ${this.index.readOnly?h:l`<button class="link" @click=${()=>v(this,{view:"purchase",cigarId:e.id})}>${r("cigar.addMore")}</button>`}
        </div>
        ${t.length?t.map(u=>this.renderHolding(u)):l`<p class="muted">${r("cigar.noneLeft")}</p>`}
      </div>

      ${this.renderReviews(e.id)}
      <vitola-cigar-people .hass=${this.hass} .index=${this.index} .cigarId=${e.id}></vitola-cigar-people>
      <vitola-cigar-palate .hass=${this.hass} .index=${this.index} .cigarId=${e.id}></vitola-cigar-palate>
      <vitola-cigar-like .hass=${this.hass} .index=${this.index} .cigarId=${e.id}></vitola-cigar-like>

      <div class="card">
        <h3>${r("cigar.purchases")}</h3>
        ${c.map(u=>{let p=u.store_id?this.index.stores.get(u.store_id):void 0,m=u.price_total!=null?u.price_total/u.quantity:null;return l`<div class="purchase">
            <div class="row">
              <span class="grow">
                ${u.quantity} × ${I("packaging",u.packaging)}${p?l` · ${p.name}`:h}
                ${s.has(u.id)?Se(ce(u)):h}
              </span>
              <span>${ie(this.hass,u.price_total,u.currency)}</span>
            </div>
            <div class="muted">
              ${j(this.hass,u.received_on??u.ordered_on??u.created_at.slice(0,10))}
              ${m!=null?l` · ${r("cigar.eachPrice",{price:ie(this.hass,m,u.currency)})}`:h}
              ${u.smoked_count?l` · ${r("cigar.smokedCount",{count:u.smoked_count})}`:h}
              ${u.given_away_count?l` · ${ug(u)}`:h}
              ${u.written_off_count?l` · ${r("cigar.writtenOffCount",{count:u.written_off_count})}`:h}
              ${u.order_id?l` · ${hg(this.index,u)}`:h}
              ${u.box_code?l` · ${r("cigar.boxCode",{code:u.box_code})}`:h}
              ${u.aging_goal?l` · ${r("cigar.restGoal",{goal:ae(u.aging_goal,u.aging_goal_unit)})}`:h}
              ${u.product_url?l` · <a href=${u.product_url} target="_blank" rel="noreferrer">${r("cigar.link")}</a>`:h}
            </div>
            ${this.renderRested(u.id)}
            ${this.index.readOnly?h:l`<div class="actions small">
                  <button class="link" @click=${()=>v(this,{view:"purchase-edit",id:u.id})}>${r("common.edit")}</button>
                  <button class="link danger" ?disabled=${this._busy} @click=${()=>this.deletePurchase(u.id,u.quantity)}>
                    ${r("cigar.deletePurchase")}
                  </button>
                </div>`}
          </div>`})}
      </div>
      ${!c.length&&!this.index.reviewsOf(e.id).length&&!this.index.readOnly?l`<div class="actions">
            <button class="danger" @click=${this.deleteCigar}>${r("cigar.deleteCigar")}</button>
          </div>`:h}
    `}renderHolding(e){let t=this.index.humidors.get(e.humidor_id),i=this.index.purchases.get(e.purchase_id),s=this._open?.holdingId===e.id?this._open.action:null;return l`<div class="holding">
      <div class="row">
        <div class="grow">
          <div>${t?.name??"?"}${e.shelf?l` · ${ve(e.shelf,e.compartment)}`:h}</div>
          <div class="muted">${Se(ce(i))} ${Br(this.hass,i)}</div>
        </div>
        <span class="count">${e.quantity}</span>
      </div>
      <div class="row wrap buttons">
        <button class="primary" ?disabled=${this._busy} @click=${()=>this.toggle(e,"start")}>${r("cigar.startSmoke")}</button>
        <button ?disabled=${this._busy} @click=${()=>v(this,{view:"review-form",holdingId:e.id})}>
          ${r("cigar.smokeAndReview")}
        </button>
        <button class="smoke-one" ?disabled=${this._busy} @click=${()=>this.smoke(e)}>
          ${this._confirmSmoke===e.id?r("cigar.confirm"):r("cigar.smokeOne")}
        </button>
        ${this.index.readOnly?h:l`<button ?disabled=${this._busy} @click=${()=>this.toggle(e,"move")}>${r("cigar.move")}</button>
              <button ?disabled=${this._busy} @click=${()=>this.toggle(e,"give")}>${r("cigar.giveAway")}</button>
              <button ?disabled=${this._busy} @click=${()=>this.toggle(e,"count")}>${r("cigar.fixCount")}</button>`}
      </div>
      ${s==="start"?this.renderStart(e):h}
      ${s==="move"?this.renderMove(e):h}
      ${s==="give"?this.renderGive(e):h}
      ${s==="count"?this.renderCount(e):h}
    </div>`}smoke(e){if(window.clearTimeout(this._confirmTimer),this._confirmSmoke!==e.id){this._confirmSmoke=e.id,this._confirmTimer=window.setTimeout(()=>this._confirmSmoke=null,4e3);return}this._confirmSmoke=null,this.run(async()=>{await P.takeOut(this.hass,e.id,1,"smoked"),this._smoked={purchaseId:e.purchase_id,humidorId:e.humidor_id}})}renderScores(e){let t=this.index.reviewsOf(e.id),i=this.index.averageScore(t),s=t.filter(d=>d.score!=null&&d.cigar_id).length,o=uu(e),c=[...e.published_ratings??[]].map((d,u)=>({r:d,i:u})).sort((d,u)=>(u.r.year??0)-(d.r.year??0)||u.i-d.i);return l`${hu(this.index.settings,e,i,s)}
      ${o?l`<button class="link earlier" aria-expanded=${this._ratings?"true":"false"} @click=${()=>this._ratings=!this._ratings}>
            ${o}
          </button>`:h}
      ${o&&this._ratings?l`<table class="ratings">
            <caption class="muted">${r("common.publishedHistory")}</caption>
            <tbody>
              ${c.map(({r:d})=>l`<tr><td>${d.score}</td><td>${d.source}</td><td>${d.year??""}</td></tr>`)}
            </tbody>
          </table>`:h}`}renderReviews(e){let t=this.index.reviewsOf(e),i=this.index.averageScore(t),s=this.index.settings;return l`<div class="card">
      <div class="row">
        <h3 class="grow">
          ${r("cigar.reviews")}${i!=null?l` <span class="muted normal">· ${r("cigar.averageScore",{score:Y(s,i)})}</span>`:h}
        </h3>
        ${t.length?l`<button class="link" @click=${()=>v(this,{view:"share",cigarId:e})}>${r("cigar.share")}</button>`:h}
        ${t.length>=2?l`<button class="link" @click=${()=>v(this,{view:"compare",cigarId:e})}>${r("compare.open")}</button>`:h}
        <button class="link" @click=${()=>v(this,{view:"review-form",cigarId:e})}>${r("cigar.logOne")}</button>
      </div>
      ${t.length?t.map(o=>l`<div class="review" @click=${()=>v(this,{view:"review",id:o.id})}>
              <div class="grow">
                <div>${o.favorite?l`<span class="star">★</span> `:h}${j(this.hass,o.started_at.slice(0,10))}${o.place_id?l` · ${this.index.places.get(o.place_id)?.name??""}`:h}${o.smoked_by?l` · <vitola-user-name .hass=${this.hass} .userId=${o.smoked_by}></vitola-user-name>`:h}</div>
                ${o.summary?l`<div class="muted clip">${o.summary}</div>`:h}
              </div>
              ${o.score!=null?l`<span class="score">${Y(s,o.score)}</span>`:h}
            </div>`):l`<p class="muted">${r("cigar.notSmokedYet")}</p>`}
    </div>`}moveTarget(e){let t=this.index.humidors.get(e.humidor_id),i=(t?.shelves??[]).flatMap(d=>[{shelf:d,compartment:""},...lr(t,d).map(u=>({shelf:d,compartment:u}))]),s=d=>d.shelf===(e.shelf??"")&&d.compartment===(e.compartment??""),o=i.find(d=>d.shelf===e.shelf&&!s(d))??i.find(d=>!s(d));if(o)return{humidorId:e.humidor_id,...o};let c=this.index.data.humidors.find(d=>!d.archived&&d.id!==e.humidor_id);return c?{humidorId:c.id,shelf:"",compartment:""}:{humidorId:e.humidor_id,shelf:"",compartment:""}}toggle(e,t){if(this._open?.holdingId===e.id&&this._open.action===t){this._open=null;return}this._open={holdingId:e.id,action:t};let i=t==="move"?this.moveTarget(e):{humidorId:e.humidor_id,shelf:e.shelf??"",compartment:e.compartment??""};this._moveTo={...i,quantity:t==="give"?1:e.quantity},this._giveTo="",this._startPlace=this.index.defaultPlace(this.hass.user?.id)?.id??"",this._startFromLocation=!1,t==="start"&&this.index.settings.use_location&&this.suggestStartPlace(e.id)}async suggestStartPlace(e){let t=this._startPlace;try{let i=await P.where(this.hass);if(!(this._open?.holdingId===e&&this._open.action==="start")||this._startPlace!==t||!i.place_id||!this.index.places.has(i.place_id))return;this._startPlace=i.place_id,this._startFromLocation=!0}catch{}}renderStart(e){let t=this.index.sessionsFor(this.hass.user?.id).find(i=>i.smoked_by===this.hass.user?.id);return t?l`<div class="drawer row">
        <span class="grow">${r("cigar.smokeGoing",{name:_(this.index.cigars.get(t.cigar_id))})}</span>
        <button class="primary" @click=${()=>v(this,{view:"smoke",id:t.id})}>${r("cigar.openIt")}</button>
      </div>`:l`<div class="drawer fields">
      <label class="field">
        ${r("cigar.where")}
        <select
          @change=${i=>{this._startPlace=i.target.value,this._startFromLocation=!1}}
        >
          <option value="" ?selected=${!this._startPlace}>${r("common.notSet")}</option>
          ${this.index.data.places.map(i=>l`<option value=${i.id} ?selected=${i.id===this._startPlace}>${i.name}</option>`)}
        </select>
        ${this._startFromLocation?l`<span class="muted">${r("where.fromLocation")}</span>`:h}
      </label>
      <p class="muted wide">${r("cigar.startHint")}</p>
      <div class="actions wide">
        <button
          class="primary"
          ?disabled=${this._busy}
          @click=${()=>this.run(async()=>{let i=await P.smokeStart(this.hass,{holding_id:e.id,place_id:this._startPlace||null});v(this,{view:"smoke",id:i.id})})}
        >
          ${r("cigar.start")}
        </button>
      </div>
    </div>`}renderMove(e){let t=this.index.humidors.get(this._moveTo.humidorId);return l`<div class="drawer fields">
      <label class="field">
        ${r("cigar.toHumidor")}
        <select @change=${i=>this._moveTo={...this._moveTo,humidorId:i.target.value,shelf:"",compartment:""}}>
          ${this.index.shownHumidors().map(i=>l`<option value=${i.id} ?selected=${i.id===this._moveTo.humidorId}>${i.name}</option>`)}
        </select>
      </label>
      ${Nr(t,this._moveTo,i=>this._moveTo={...this._moveTo,...i})}
      ${this.quantityField(e.quantity)}
      <div class="actions wide">
        <button
          class="primary"
          ?disabled=${this._busy}
          @click=${()=>this.run(()=>P.move(this.hass,e.id,this._moveTo.humidorId,this._moveTo.shelf||null,this._moveTo.shelf&&this._moveTo.compartment||null,this._moveTo.quantity))}
        >
          ${r("cigar.moveCount",{count:this._moveTo.quantity})}
        </button>
      </div>
    </div>`}renderGive(e){return l`<div class="drawer fields">
      ${this.quantityField(e.quantity)}
      <label class="field">
        ${r("cigar.giveTo")}
        <input
          placeholder=${r("cigar.giveToPlaceholder")}
          .value=${this._giveTo}
          @input=${t=>this._giveTo=t.target.value}
        />
      </label>
      <div class="actions wide">
        <button
          class="primary"
          ?disabled=${this._busy}
          @click=${()=>this.run(()=>P.takeOut(this.hass,e.id,this._moveTo.quantity,"given_away",this._giveTo.trim()))}
        >
          ${r("cigar.giveAwayCount",{count:this._moveTo.quantity})}
        </button>
      </div>
    </div>`}renderCount(e){return l`<div class="drawer fields">
      <label class="field">
        ${r("cigar.actualCount")}
        <input
          type="number"
          inputmode="numeric"
          min="0"
          .value=${String(this._moveTo.quantity)}
          @input=${t=>this._moveTo={...this._moveTo,quantity:parseInt(t.target.value,10)||0}}
        />
      </label>
      <p class="muted wide">${r("cigar.countHint")}</p>
      <div class="actions wide">
        <button class="primary" ?disabled=${this._busy} @click=${()=>this.run(()=>P.adjust(this.hass,e.id,this._moveTo.quantity))}>
          ${r("cigar.setTo",{count:this._moveTo.quantity})}
        </button>
      </div>
    </div>`}quantityField(e){return l`<label class="field">
      ${r("cigar.howMany",{max:e})}
      <input
        type="number"
        inputmode="numeric"
        min="1"
        max=${e}
        .value=${String(this._moveTo.quantity)}
        @input=${t=>this._moveTo={...this._moveTo,quantity:parseInt(t.target.value,10)||1}}
      />
    </label>`}deletePurchase(e,t){confirm(r("cigar.confirmDeletePurchase",{count:t}))&&this.run(()=>P.remove(this.hass,"purchase",e))}static{this.styles=[T,at,k`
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
    `]}};function ug(n){let a=[...new Set((n.given_away??[]).map(t=>t.to).filter(Boolean))],e=n.given_away_count;return a.length?r("cigar.givenAwayTo",{count:e,names:a.join(", ")}):r("cigar.givenAway",{count:e})}function hg(n,a){let e=n.data.purchases.filter(i=>i.order_id===a.order_id&&i.id!==a.id).length,t=a.order_number?r("cigar.orderNumber",{number:a.order_number}):r("cigar.oneOrder");return e?r("cigar.orderWithOthers",{order:t,count:e}):t}x("vitola-cigar-view",_s);function ei(n,a){return n.data.holdings.filter(e=>e.purchase_id===a&&e.quantity>0).sort((e,t)=>(n.humidors.get(e.humidor_id)?.name??"").localeCompare(n.humidors.get(t.humidor_id)?.name??"")||(e.shelf??"").localeCompare(t.shelf??""))[0]}var bs=class extends w{constructor(){super(...arguments);this.smoke=!1}static{this.properties={hass:{attribute:!1},index:{attribute:!1},purchaseId:{attribute:!1},smoke:{type:Boolean}}}render(){let e=this.index.purchases.get(this.purchaseId);if(!e)return tt(this,r("box.goneTitle"),r("box.goneText"));let t=this.index.cigars.get(e.cigar_id),i=this.index.data.holdings.filter(d=>d.purchase_id===e.id),s=i.reduce((d,u)=>d+u.quantity,0),o=ei(this.index,e.id),c=[I("packaging",e.packaging),e.box_code?r("box.code",{code:e.box_code}):"",e.box_date?r("box.boxDate",{date:j(this.hass,e.box_date)}):"",e.received_on?r("box.received",{date:j(this.hass,e.received_on)}):""].filter(Boolean);return l`
      <div class="card">
        <h2>${_(t)}</h2>
        <span class="muted">${c.join(" \xB7 ")}</span>
        ${s?l`<div class="spots">
              ${i.map(d=>l`<div class="row">
                  <span class="grow">${this.index.humidors.get(d.humidor_id)?.name??"?"}${d.shelf?` \xB7 ${ve(d.shelf,d.compartment)}`:""}</span>
                  <span class="count">${d.quantity}</span>
                </div>`)}
            </div>`:l`<p class="muted">
              ${e.given_away_count?r("box.noneLeftGiven",{smoked:e.smoked_count,given:e.given_away_count}):r("box.noneLeft",{smoked:e.smoked_count})}
              ${this.smoke?r("box.pickAnother"):""}
            </p>`}
        ${o?l`<div class="row wrap">
              <button class="primary" @click=${()=>v(this,{view:"review-form",holdingId:o.id})}>${r("box.logSmoke")}</button>
            </div>`:h}
      </div>
      <vitola-cigar-view .hass=${this.hass} .index=${this.index} .cigarId=${e.cigar_id}></vitola-cigar-view>
    `}static{this.styles=[T,k`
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
    `]}};x("vitola-box-view",bs);var Cu="vitola-band-scan-notice-seen",pg=6e4;function mg(){try{return localStorage.getItem(Cu)==="1"}catch{return!1}}var ys=class extends w{constructor(){super(...arguments);this._step="idle";this._error="";this.picked=async e=>{let t=e.target,i=t.files?.[0];if(t.value="",!i)return;try{localStorage.setItem(Cu,"1")}catch{}this._error="",this._result=void 0,this._step="uploading";let s;try{s=(await P.upload(this.hass,await ms(i),"band",i.name)).id}catch(o){this._error=r("bandScan.uploadFailed",{error:y(o)}),this._step="idle";return}this.send("band-photo",s),this._step="reading";try{let o=await Promise.race([P.scanBand(this.hass,s),new Promise((c,d)=>setTimeout(()=>d(new Error(r("bandScan.readFailed",{error:r("bandScan.noAnswer")}))),pg))]);this._result=o,this.send("band-scanned",o)}catch(o){let c=y(o),d=r("bandScan.readFailed",{error:""}).trim();this._error=c.startsWith(d)||c.startsWith("Couldn't read the band")?c:r("bandScan.readFailed",{error:c})}finally{this._step="idle"}}}static{this.properties={hass:{attribute:!1},_status:{state:!0},_step:{state:!0},_error:{state:!0},_result:{state:!0}}}connectedCallback(){super.connectedCallback(),P.bandScanStatus(this.hass).then(e=>this._status=e).catch(()=>this._status=void 0)}get entityName(){let e=this._status;return e?.entities.find(t=>t.entity_id===e.entity_id)?.name||e?.entity_id||r("bandScan.yourEntity")}send(e,t,i=!1){this.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:i,composed:i}))}picker(e,t=!1){return l`<label class="button ${t?"primary":""}">
      <input type="file" accept="image/*" @change=${this.picked} />
      ${e}
    </label>`}render(){if(!this._status?.available)return h;let e=this._step==="uploading"||this._step==="reading";return l`<div class="scan">
      ${this._step==="notice"?l`<div class="notice">
            <p>${r("bandScan.notice",{entity:this.entityName})}</p>
            <div class="row">
              ${this.picker(r("bandScan.takeOrPick"),!0)}
              <button class="link" @click=${()=>this._step="idle"}>${r("bandScan.notNow")}</button>
            </div>
          </div>`:e?l`<div class="progress" role="status">
              <span class="spinner"></span>
              ${this._step==="uploading"?r("bandScan.uploading"):r("bandScan.reading")}
            </div>`:mg()?l`<div class="row">${this.picker(r("bandScan.scanBand"))}<span class="muted">${r("bandScan.scanHint")}</span></div>`:l`<div class="row">
                <button @click=${()=>this._step="notice"}>${r("bandScan.scanBand")}</button>
                <span class="muted">${r("bandScan.scanHint")}</span>
              </div>`}
      ${this._error?l`<div class="error-box">${this._error} ${r("bandScan.errorKept")}</div>`:h}
      ${this._result&&!e?this.renderResult(this._result):h}
    </div>`}renderResult(e){let t=Object.keys(e.suggestions).length;return l`<div class="result">
      ${e.matches.length?l`<p>${r("bandScan.alreadyIn")}</p>
            ${e.matches.map(i=>l`<div class="row match">
                <span class="grow">${i.label}${i.exact?"":l` <span class="muted">${r("bandScan.closeMatch")}</span>`}</span>
                <button @click=${()=>this.send("use-cigar",i.cigar_id,!0)}>${r("bandScan.useThisCigar")}</button>
              </div>`)}
            <p class="muted">${r("bandScan.orKeep")}</p>`:h}
      ${t?l`<p class="muted">${r("bandScan.fromScanHint")}</p>`:h}
    </div>`}static{this.styles=[T,k`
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
    `]}};x("vitola-band-scan",ys);var hr=["cigarillo","robusto","toro","corona","petit_corona","corona_gorda","churchill","double_corona","lancero","lonsdale","panatela","gordo","rothschild","belicoso","torpedo","pyramid","perfecto","salomon","figurado","culebra","cheroot","other"],gg=["triple_cap","pigtail","flag","sweet_tip"],fg=["mild","mild_medium","medium","medium_full","full"],Pu=["Cigar Aficionado","Cigar Journal","Cigar Snob","halfwheel"],Iu=Pu[0],ks=class extends w{constructor(){super(...arguments);this.values={};this.scan=!1;this._fromScan=new Set}static{this.properties={hass:{attribute:!1},values:{attribute:!1},scan:{type:Boolean},_fromScan:{state:!0}}}set(e,t){this._fromScan.has(e)&&(this._fromScan=new Set([...this._fromScan].filter(i=>i!==e))),this.values={...this.values,[e]:t},this.dispatchEvent(new Event("change"))}applyScan(e){let t=new Set(this._fromScan),i={...this.values};for(let[s,o]of Object.entries(e.suggestions)){let c=s;!o||i[c]!=null&&i[c]!==""||(i[c]=o,t.add(c))}this._fromScan=t,this.values=i,this.dispatchEvent(new Event("change"))}mark(e){return this._fromScan.has(e)?l` <span class="from-scan">${r("cigarForm.fromScan")}</span>`:h}text(e,t,i="",s=!1){return l`<label class="field ${s?"wide":""}">
      ${t}${this.mark(e)}
      <input
        .value=${this.values[e]??""}
        placeholder=${i}
        @input=${o=>this.set(e,o.target.value)}
      />
    </label>`}select(e,t,i,s="\u2014"){let o=this.values[e]??"";return l`<label class="field">
      ${t}${this.mark(e)}
      <select @change=${c=>this.set(e,c.target.value||null)}>
        <option value="" ?selected=${!o}>${s}</option>
        ${i.map(c=>l`<option value=${c} ?selected=${c===o}>${I(e,c)}</option>`)}
      </select>
    </label>`}render(){let e=Lt(this.hass),t=this.values.length_mm,i=t==null?"":String(e?K(t/25.4,3):K(t,1));return l`${this.scan?l`<vitola-band-scan
            .hass=${this.hass}
            @band-photo=${s=>this.set("band_photo_id",s.detail)}
            @band-scanned=${s=>this.applyScan(s.detail)}
          ></vitola-band-scan>`:h}
      <div class="fields">
      ${this.text("brand",r("cigarForm.brand"),"Padr\xF3n")} ${this.text("line",r("cigarForm.line"),"1964 Anniversary")}
      ${this.text("vitola_name",r("cigarForm.vitolaName"),"Exclusivo")} ${this.select("shape",r("cigarForm.shape"),hr)}
      <label class="field">
        ${e?r("cigarForm.lengthInches"):r("cigarForm.lengthMm")}
        <input
          type="number"
          inputmode="decimal"
          step="any"
          min="0"
          .value=${i}
          @input=${s=>{let o=s.target.value,c=parseFloat(o);this.set("length_mm",o===""||isNaN(c)?null:K(e?c*25.4:c,1))}}
        />
      </label>
      <label class="field">
        ${r("cigarForm.ringGauge")}
        <input
          type="number"
          inputmode="numeric"
          min="1"
          .value=${this.values.ring_gauge==null?"":String(this.values.ring_gauge)}
          @input=${s=>{let o=parseInt(s.target.value,10);this.set("ring_gauge",isNaN(o)?null:o)}}
        />
      </label>
      ${this.select("cap",r("cigarForm.cap"),gg,r("cigarForm.capPlain"))}
      <label class="check">
        <input
          type="checkbox"
          .checked=${this.values.box_pressed??!1}
          @change=${s=>this.set("box_pressed",s.target.checked)}
        />
        ${r("cigarForm.boxPressed")}
      </label>
      <vitola-cigar-drawing class="wide preview" .hass=${this.hass} .cigar=${this.values} ruler hint></vitola-cigar-drawing>
      ${this.text("wrapper",r("cigarForm.wrapper"),"Habano, Ecuador")} ${this.text("binder",r("cigarForm.binder"))}
      <label class="field">
        ${r("cigarForm.filler")}
        <input
          .value=${(this.values.filler??[]).join(", ")}
          placeholder=${r("cigarForm.fillerPlaceholder")}
          @change=${s=>this.set("filler",s.target.value.split(",").map(o=>o.trim()).filter(Boolean))}
        />
      </label>
      ${this.text("country_of_origin",r("cigarForm.country"),"Nicaragua")}
      ${this.select("strength",r("cigarForm.strength"),fg)}
      <label class="field">
        ${r("cigarForm.lowStock")}
        <input
          type="number"
          inputmode="numeric"
          min="0"
          placeholder=${r("cigarForm.lowStockOff")}
          .value=${this.values.low_stock_threshold==null?"":String(this.values.low_stock_threshold)}
          @input=${s=>{let o=parseInt(s.target.value,10);this.set("low_stock_threshold",isNaN(o)?null:o)}}
        />
      </label>
      ${this.renderRating()}
      ${rt(r("cigarForm.restGoal"),{amount:this.values.aging_goal==null?"":String(this.values.aging_goal),unit:this.values.aging_goal_unit??"months"},(s,o)=>{let c=Re(s,o);this.values={...this.values,...c},this.dispatchEvent(new Event("change"))},r("cigarForm.restGoalDefault"))}
      ${st(r("cigarForm.smokeWithin"),it(this.values),s=>{let{smoke_window:o,smoke_window_unit:c}=Fe(s);this.values={...this.values,smoke_window:o,smoke_window_unit:c},this.dispatchEvent(new Event("change"))},"",r("cigarForm.restGoalDefault"))}
      <div class="field">
        ${r("cigarForm.band")}
        <vitola-photos
          class="band"
          .hass=${this.hass}
          .photoIds=${this.values.band_photo_id?[this.values.band_photo_id]:[]}
          kind="band"
          max="1"
          addLabel=${r("cigarForm.addBand")}
          editable
          @photos-changed=${s=>this.set("band_photo_id",s.detail[0]??null)}
        ></vitola-photos>
      </div>
      <div class="field wide">
        ${r("cigarForm.photos")}
        <vitola-photos
          .hass=${this.hass}
          .photoIds=${this.values.photo_ids??[]}
          kind="cigar"
          editable
          @photos-changed=${s=>this.set("photo_ids",s.detail)}
        ></vitola-photos>
      </div>
      <label class="field wide">
        ${r("cigarForm.notes")}
        <textarea
          .value=${this.values.notes??""}
          @input=${s=>this.set("notes",s.target.value)}
        ></textarea>
      </label>
    </div>`}ratingRows(){let e=this.values.published_ratings??[];return e.length?e:[{score:null,source:"",year:null}]}setRating(e,t){let i=this.ratingRows().map((s,o)=>o===e?{...s,...t}:s);this.set("published_ratings",i)}renderRating(){let e=(i,s,o)=>{let c=Number(i);return i.trim()===""||!Number.isInteger(c)||c<s||c>o?null:c},t=this.ratingRows();return l`<div class="wide ratings">
      <span class="ratings-title">${r("cigarForm.publishedRating")}</span>
      <p class="muted hint">${r("cigarForm.publishedHint")}</p>
      ${t.map((i,s)=>l`<div class="rating-row">
          <label class="field">
            ${r("cigarForm.publishedScore")}
            <input
              type="number"
              inputmode="numeric"
              min="0"
              max="100"
              step="1"
              placeholder="0–100"
              .value=${i.score==null?"":String(i.score)}
              @input=${o=>{let c=e(o.target.value,0,100),d=this.ratingRows()[s];this.setRating(s,{score:c,source:c!=null&&!d.source?Iu:d.source})}}
            />
          </label>
          <label class="field">
            ${r("cigarForm.publishedSource")}
            <input
              list="vitola-rating-sources"
              .value=${i.source??""}
              placeholder=${Iu}
              @input=${o=>this.setRating(s,{source:o.target.value})}
            />
          </label>
          <label class="field">
            ${r("cigarForm.publishedYear")}
            <input
              type="number"
              inputmode="numeric"
              min="1900"
              max="2100"
              .value=${i.year==null?"":String(i.year)}
              @input=${o=>this.setRating(s,{year:e(o.target.value,1900,2100)})}
            />
          </label>
          ${t.length>1?l`<button
                type="button"
                class="remove"
                title=${r("cigarForm.removeRating")}
                aria-label=${r("cigarForm.removeRating")}
                @click=${o=>{o.preventDefault(),this.set("published_ratings",t.filter((c,d)=>d!==s))}}
              >×</button>`:l`<span class="remove-space"></span>`}
        </div>`)}
      <datalist id="vitola-rating-sources">${Pu.map(i=>l`<option value=${i}></option>`)}</datalist>
      <div>
        <button
          type="button"
          class="add-rating"
          @click=${()=>this.set("published_ratings",[...t,{score:null,source:"",year:null}])}
        >+ ${r("cigarForm.addRating")}</button>
      </div>
    </div>`}static{this.styles=[T,k`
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
    `]}};x("vitola-cigar-fields",ks);var ws=class extends w{constructor(){super(...arguments);this._error="";this._busy=!1;this.save=async()=>{if(!this._values?.brand?.trim())return void(this._error=r("cigarForm.needsBrand"));this._busy=!0,this._error="";try{let{created_by:e,...t}=this._values;await P.update(this.hass,"cigar",this.cigarId,t),U(this)}catch(e){this._error=y(e)}finally{this._busy=!1}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},cigarId:{attribute:!1},_values:{state:!0},_error:{state:!0},_busy:{state:!0}}}connectedCallback(){if(super.connectedCallback(),this._values)return;let e=this.index.cigars.get(this.cigarId);if(e){let{id:t,created_at:i,updated_at:s,...o}=e;this._values={...o}}}render(){return this._values?l`
      <div class="card">
        <vitola-cigar-fields
          .hass=${this.hass}
          .values=${this._values}
          @change=${e=>this._values=e.target.values}
        ></vitola-cigar-fields>
      </div>
      ${this._error?l`<div class="error-box">${this._error}</div>`:h}
      <div class="actions">
        <button @click=${()=>U(this)}>${r("common.cancel")}</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>${r("common.save")}</button>
      </div>
    `:l`<div class="card">${r("cigarForm.deleted")}</div>`}static{this.styles=[T]}};x("vitola-cigar-form",ws);var vg=864e5,Eu=n=>String(n).padStart(2,"0");function ti(n){let a=new Date(n);return Number.isNaN(a.getTime())?n.slice(0,10):`${a.getFullYear()}-${Eu(a.getMonth()+1)}-${Eu(a.getDate())}`}function Hu(n,a){let e=Date.UTC(+n.slice(0,4),+n.slice(5,7)-1,+n.slice(8,10)),t=Date.UTC(+a.slice(0,4),+a.slice(5,7)-1,+a.slice(8,10));return Math.max(0,Math.round((t-e)/vg))}var Lu=n=>new Set(n.map(a=>a.smoked_by).filter(a=>!!a));function Au(n,a,e){return n.filter(i=>!e||i.smoked_by===e).map(i=>{let s=i.purchase_id?a(i.purchase_id):void 0,o=ti(i.started_at);return{review:i,restDays:s?Hu(or(s),o):null,boxDays:s?.box_date?Hu(s.box_date,o):null}}).sort((i,s)=>i.restDays==null!=(s.restDays==null)?i.restDays==null?1:-1:i.restDays!=null&&s.restDays!=null&&i.restDays!==s.restDays?i.restDays-s.restDays:i.review.started_at.localeCompare(s.review.started_at))}var Mu=n=>n.filter(a=>a.restDays!=null&&a.review.score!=null);function Nu(n,a=3){return[...n?.flavors??[]].sort((e,t)=>t.intensity-e.intensity).slice(0,a)}var Ru=n=>(n??"").split(/\r?\n/).map(a=>a.trim()).find(Boolean)??"";var Fu=[1,2,3,4,5],_g=["reviewForm.strength1","reviewForm.strength2","reviewForm.strength3","reviewForm.strength4","reviewForm.strength5"],bg=["reviewForm.body1","reviewForm.body2","reviewForm.body3","reviewForm.body4","reviewForm.body5"],je=n=>n==="first"?r("common.thirdFirst"):n==="second"?r("common.thirdSecond"):r("common.thirdFinal"),ri=()=>({flavors:[],strength:null,body:null,notes:""});function ii(n,a,e){let t=new Map(a.flavors.map(s=>[s.tag,s.intensity])),i=s=>{let o=((t.get(s)??0)+1)%4,c=a.flavors.filter(d=>d.tag!==s);o&&c.push({tag:s,intensity:o}),e({flavors:c})};return l`
    <p class="muted hint">${r("reviewForm.tapHint")}</p>
    ${n.flavorGroups.map(([s,o])=>l`<div class="group">
        <span class="group-name">${er(s)}</span>
        <div class="flavors">
          ${o.map(c=>{let d=t.get(c)??0;return l`<button class="flavor level-${d}" aria-pressed=${d?"true":"false"} @click=${()=>i(c)}>
              ${re(c)}${d?l`<span class="dots">${"\u2022".repeat(d)}</span>`:h}
            </button>`})}
        </div>
      </div>`)}
    <div class="field-label">${r("reviewForm.strength")}</div>
    ${D(Fu,a.strength,s=>e({strength:s}),{label:s=>r(_g[s-1])})}
    <div class="field-label">${r("reviewForm.body")}</div>
    ${D(Fu,a.body,s=>e({body:s}),{label:s=>r(bg[s-1])})}
    <label class="field spaced">
      ${r("reviewForm.notes")}
      <textarea .value=${a.notes} @input=${s=>e({notes:s.target.value})}></textarea>
    </label>
  `}var si=k`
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
`;var yg=["review.draw1","review.draw2","review.draw3","review.draw4","review.draw5"],kg=["review.strength1","review.strength2","review.strength3","review.strength4","review.strength5"],wg=["review.body1","review.body2","review.body3","review.body4","review.body5"],Ou=n=>n===0?r("compare.sameDay"):r("aging.rested",{span:ke(n)}),xs=class extends w{constructor(){super(...arguments);this._whose="everyone";this._users=[]}static{this.properties={hass:{attribute:!1},index:{attribute:!1},cigarId:{attribute:!1},_whose:{state:!0},_users:{state:!0}}}connectedCallback(){super.connectedCallback(),W.users(this.hass).then(e=>this._users=e).catch(()=>{})}render(){let e=this.index.reviewsOf(this.cigarId),t=this.hass.user?.id,s=Lu(e).size>1,o=s&&t?this._whose:"everyone",c=Au(e,d=>this.index.purchases.get(d),o==="mine"?t:null);return l`<div class="card">
      <h2>${r("compare.open")}</h2>
      ${c.length>=2?l`<p class="muted sub">${r("compare.sub",{count:c.length})}</p>`:h}
      ${s&&t?l`<div class="whose" role="group" aria-label=${r("compare.whose")}>
            ${D(["mine","everyone"],o,d=>this._whose=d??"everyone",{clearable:!1,label:d=>d==="mine"?r("compare.mine"):r("compare.everyone")})}
          </div>`:h}
      ${c.length<2?l`<p class="muted">${o==="mine"?r("compare.tooFewMine"):r("compare.tooFew")}</p>`:this.renderChart(c)}
    </div>
    ${c.length>=2?this.renderColumns(c,s&&o==="everyone"):h}`}renderChart(e){let t=this.index.settings,i=Mu(e);if(i.length<3)return l`<p class="muted note">${r("compare.chartNeeds")}</p>`;let s=Number(t.score_scale)||100,o=s/10,c=i.map(p=>et(t,p.review.score)),d=Math.max(0,Math.floor((Math.min(...c)-o)/o)*o),u=i.map((p,m)=>({x:p.restDays,y:c[m],text:r("compare.dot",{rest:Ou(p.restDays),score:Y(t,p.review.score),date:j(this.hass,ti(p.review.started_at))})}));return l`<h3>${r("compare.chartTitle")}</h3>
      <vitola-chart
        kind="dots"
        joined
        .height=${140}
        hint=${r("compare.chartHint")}
        .dots=${u}
        .xFormat=${p=>r("stats.daysShort",{count:Math.round(p)})}
        .yMin=${d}
        .yMax=${s}
        .yFormat=${p=>String(K(p,s===100?0:1))}
      ></vitola-chart>`}renderColumns(e,t){let i=this.index.settings,s=this.hass.user?.id,o=g=>l`<span class="label">${g}</span>`,c=[{cell:g=>this.renderHead(g)},{cell:g=>this.renderRest(g)},{label:r("compare.score"),cell:g=>g.review.score!=null?l`<span class="score">${Y(i,g.review.score)}</span>`:l`<span class="muted">${r("compare.noScore")}</span>`},...t?[{label:r("compare.smokedBy"),cell:g=>g.review.smoked_by?ne(this._users,g.review.smoked_by,s):null}]:[],...fe.map(g=>({label:je(g),cell:f=>this.renderThird(f,g)})),{label:r("reviewForm.draw"),cell:g=>g.review.draw?r(yg[g.review.draw-1]):null},{label:r("reviewForm.burn"),cell:g=>g.review.burn?I("burn",g.review.burn):null},{label:r("reviewForm.summary"),cell:g=>{let f=Ru(g.review.summary);return f?l`<span class="summary">${f}</span>`:null}}],d=e.map(g=>c.map(f=>f.cell(g))),u=c.map((g,f)=>d.some(b=>b[f]!=null)),p=u.filter(Boolean).length,m=Math.min(4,e.length);return l`<div class="columns" style="--rows:${p};--cols:${m}">
      ${d.map((g,f)=>l`<div class="col ${e[f].restDays==null?"unknown":""}">
          ${g.map((b,A)=>u[A]?l`<div class="cell">${c[A].label?o(c[A].label):h}${b??l`<span class="muted">—</span>`}</div>`:h)}
        </div>`)}
    </div>`}renderHead(e){let t=e.review;return l`<button class="head" title=${r("compare.openReview")} @click=${()=>v(this,{view:"review",id:t.id})}>
      ${t.favorite?l`<span class="star">★</span> `:h}${j(this.hass,ti(t.started_at))}
    </button>`}renderRest(e){return e.restDays==null?l`<div class="rest">${r("compare.restUnknown")}</div>
        <div class="muted small">${r("compare.restUnknownWhy")}</div>`:l`<div class="rest">${Ou(e.restDays)}</div>
      ${e.boxDays!=null?l`<div class="muted small">${r("aging.boxAge",{span:ke(e.boxDays)})}</div>`:h}`}renderThird(e,t){let i=e.review.thirds?.[t],s=Nu(i),o=[i?.strength?r("review.strength",{level:r(kg[i.strength-1])}):"",i?.body?r("review.body",{level:r(wg[i.body-1])}):""].filter(Boolean);return!s.length&&!o.length?null:l`${s.length?l`<div class="flavors">${s.map(c=>l`<span class="flavor level-${c.intensity}">${re(c.tag)}</span>`)}</div>`:h}
      ${o.length?l`<div class="muted small">${o.join(" \xB7 ")}</div>`:h}`}static{this.styles=[T,k`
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
    `]}};x("vitola-compare-view",xs);var ju=[62,65,69,72],xg=["salt_75",...ju.map(n=>`boveda_${n}`),"reference","manual"],$g=["temperature","manual_temperature"],Sg=8,Du=n=>n==="salt_75"?75:n.startsWith("boveda_")?Number(n.slice(7)):null;function Bu(n){return n==="salt_75"?r("calibration.kindSalt"):n.startsWith("boveda_")?r("calibration.kindBoveda",{percent:n.slice(7)}):n==="reference"?r("calibration.kindReference"):n==="temperature"?r("calibration.kindTemperature"):r("calibration.kindManual")}function $s(n,a){let e=J(Math.abs(n),a);return n<0?`\u2212${e}`:`+${e}`}var Ss=class extends w{constructor(){super(...arguments);this._open=!1;this._quantity="humidity";this._kind="boveda_69";this._reference="";this._reading=null;this._offset="";this._busy=!1;this._error="";this.read=async()=>{this._busy=!0,this._error="";try{this._reading=await this.hass.callWS({type:"vitola/calibration/reading",humidor_id:this.humidor.id,quantity:this._quantity}),this.suggest()}catch(e){this._error=y(e)}finally{this._busy=!1}};this.save=async()=>{let e=parseFloat(this._offset.replace(",","."));if(isNaN(e))return;let t=this.unit(this._quantity);if(this._quantity==="humidity"&&Math.abs(e)>Sg&&!confirm(r("calibration.farOff",{offset:$s(e,t)})))return;let i=this._kind==="manual_temperature"?"temperature":this._kind,s={type:"vitola/calibration/save",humidor_id:this.humidor.id,kind:i,offset:e};this.typedOffset||(this._reference!==""&&(s.reference=parseFloat(this._reference.replace(",","."))),this._reading?.reading!=null&&(s.reading=this._reading.reading)),this._busy=!0,this._error="";try{await this.hass.callWS({...s}),this._open=!1}catch(o){this._error=y(o)}finally{this._busy=!1}}}static{this.properties={hass:{attribute:!1},humidor:{attribute:!1},_open:{state:!0},_quantity:{state:!0},_kind:{state:!0},_reference:{state:!0},_reading:{state:!0},_offset:{state:!0},_busy:{state:!0},_error:{state:!0}}}unit(e){if(e==="humidity")return"%";let t=this.humidor.temperature_entity;return t&&this.hass.states[t]?.attributes.unit_of_measurement||null}quantities(){let e=[];return this.humidor.humidity_entity&&e.push("humidity"),this.humidor.temperature_entity&&e.push("temperature"),e}start(){let e=this.quantities()[0];this._open=!0,this.pickQuantity(e)}pickQuantity(e){this._quantity=e,this.pickKind(e==="humidity"?this.nearestBoveda():"temperature")}nearestBoveda(){let e=(this.humidor.target_humidity_min+this.humidor.target_humidity_max)/2;return`boveda_${ju.reduce((i,s)=>Math.abs(s-e)<Math.abs(i-e)?s:i)}`}pickKind(e){this._kind=e,this._reading=null,this._offset="",this._error="";let t=Du(e);this._reference=t==null?"":String(t)}get typedOffset(){return this._kind==="manual"||this._kind==="manual_temperature"}suggest(){let e=parseFloat(this._reference),t=this._reading?.reading;t==null||isNaN(e)||(this._offset=String(Math.round((e-t)*10)/10))}async removeEntry(e){if(confirm(r("calibration.confirmRemove",{date:this.when(e.on)})))try{await this.hass.callWS({type:"vitola/calibration/remove",humidor_id:this.humidor.id,on:e.on})}catch(t){this._error=y(t)}}async setReminder(e){try{await P.update(this.hass,"humidor",this.humidor.id,{calibration_reminder_months:e})}catch(t){this._error=y(t)}}when(e){return new Date(e).toLocaleDateString(this.hass.locale?.language||this.hass.language,{year:"numeric",month:"short",day:"numeric"})}status(e){let t=this.humidor,i=(e==="humidity"?t.humidity_offset:t.temperature_offset)??0,s=e==="humidity"?r("calibration.humidity"):r("calibration.temperature");if(!i)return r("calibration.notCorrected",{what:s});let o=[...t.calibrations??[]].reverse().find(d=>d.kind==="temperature"==(e==="temperature")),c=$s(i,this.unit(e));return o?r("calibration.corrected",{what:s,offset:c,date:this.when(o.on)}):r("calibration.correctedAlways",{what:s,offset:c})}render(){let e=this.humidor,t=[...e.calibrations??[]].reverse(),i=e.calibration_reminder_months??null;return l`<div class="card">
      <h3>${r("calibration.title")}</h3>
      ${this.quantities().map(s=>l`<p class="status">${this.status(s)}</p>`)}
      ${this._open?this.renderFlow():l`<button @click=${()=>this.start()}>${r("calibration.calibrate")}</button>`}
      ${this._error?l`<div class="error-box">${this._error}</div>`:h}
      ${t.length?l`<h4>${r("calibration.history")}</h4>
            <ul>
              ${t.map((s,o)=>{let c=s.kind==="temperature"?"temperature":"humidity",d=this.unit(c),u=t.findIndex(p=>p.kind==="temperature"==(c==="temperature"))===o;return l`<li class="row">
                  <span class="grow">
                    ${r("calibration.entry",{date:this.when(s.on),kind:Bu(s.kind),offset:$s(s.offset,d)})}
                    ${s.reference!=null&&s.reading!=null?l`<span class="muted small">
                          (${r("calibration.entryNumbers",{reference:J(s.reference,d),reading:J(s.reading,d)})})</span
                        >`:h}
                  </span>
                  ${u?l`<button class="link danger" @click=${()=>this.removeEntry(s)}>${r("calibration.removeLatest")}</button>`:h}
                </li>`})}
            </ul>`:h}
      ${e.humidity_entity?l`<div class="row wrap reminder">
              <label class="check">
                <input type="checkbox" .checked=${i!=null} @change=${s=>this.setReminder(s.target.checked?6:null)} />
                ${r("calibration.reminder")}
              </label>
              ${i!=null?l`<label class="field every">
                    ${r("calibration.reminderEvery")}
                    <input
                      type="number"
                      min="1"
                      max="60"
                      .value=${String(i)}
                      @change=${s=>{let o=parseInt(s.target.value,10);o>=1&&o<=60&&this.setReminder(o)}}
                    />
                  </label>`:h}
            </div>
            ${i!=null?l`<p class="muted small">${r("calibration.reminderHelp")}</p>`:h}`:h}
    </div>`}renderFlow(){let e=this.quantities(),t=this._quantity==="humidity"?xg:$g,i=this.unit(this._quantity),s=Du(this._kind),o=this._kind==="reference"||this._kind==="temperature",c=this._kind==="salt_75"?r("calibration.howSalt"):s!=null?r("calibration.howBoveda",{percent:s}):this._kind==="reference"?r("calibration.howReference"):this._kind==="temperature"?r("calibration.howThermometer"):r("calibration.howManual"),d=this._reading;return l`<div class="flow">
      ${e.length>1?l`<div class="label">${r("calibration.which")}</div>
            ${D(e,this._quantity,u=>u&&this.pickQuantity(u),{clearable:!1,label:u=>u==="humidity"?r("calibration.humidity"):r("calibration.temperature")})}`:h}
      <label class="field">
        ${r("calibration.test")}
        <select @change=${u=>this.pickKind(u.target.value)}>
          ${t.map(u=>l`<option value=${u} ?selected=${u===this._kind}>
              ${u==="temperature"?r("calibration.kindThermometer"):Bu(u)}
            </option>`)}
        </select>
      </label>
      <p class="note">${r("calibration.appCorrects")}</p>
      <p>${c}</p>
      ${this._quantity==="humidity"&&!this.typedOffset?l`<p class="muted small">${r("calibration.bovedaBetter")}</p>`:h}
      ${this.typedOffset?h:l`<p class="muted small">${r("calibration.duringTest")}</p>`}
      ${this.typedOffset?h:l`<div class="fields">
            ${o?l`<label class="field">
                  ${r("calibration.reference")}${i?` (${i})`:""}
                  <input
                    type="number"
                    inputmode="decimal"
                    step="0.1"
                    .value=${this._reference}
                    @input=${u=>{this._reference=u.target.value,this.suggest()}}
                  />
                </label>`:h}
            <div class="field">
              &nbsp;
              <button ?disabled=${this._busy||o&&this._reference===""} @click=${this.read}>
                ${this._busy?r("calibration.reading"):r("calibration.readNow")}
              </button>
            </div>
          </div>
          ${d?l`<p>
                ${d.reading==null?r("calibration.noReading"):d.source==="history"?r("calibration.readHistory",{value:J(d.reading,i),count:d.minutes}):r("calibration.readCurrent",{value:J(d.reading,i)})}
              </p>`:h}`}
      ${this.typedOffset||d?.reading!=null?l`<label class="field">
              ${r("calibration.offset")}${i?` (${i})`:""}
              <input
                type="number"
                inputmode="decimal"
                step="0.1"
                .value=${this._offset}
                @input=${u=>this._offset=u.target.value}
              />
            </label>
            <p class="muted small">${r("calibration.offsetHelp")}</p>`:h}
      <div class="actions">
        <span class="grow"></span>
        <button @click=${()=>this._open=!1}>${r("common.cancel")}</button>
        <button class="primary" ?disabled=${this._busy||isNaN(parseFloat(this._offset))} @click=${this.save}>
          ${r("calibration.save")}
        </button>
      </div>
    </div>`}static{this.styles=[T,k`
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
    `]}};x("vitola-calibrate",Ss);var Qe=180,Q={left:40,right:10,top:10,bottom:24},qu={"24h":5*6e4,"7d":30*6e4,"30d":36e5,"1y":864e5};function Tg(n){let a=n/4;for(let e of[.2,.5,1,2,5,10,20,50])if(e>=a)return e;return 100}var Ts=class extends w{constructor(){super(...arguments);this.points=[];this.period="7d";this.start="";this.end="";this.unit=null;this.band=null;this.marker=null;this.openings=[];this.locale="en";this.color="var(--primary-color)";this.label="";this._width=0;this._picked=null}static{this.properties={points:{attribute:!1},period:{attribute:!1},start:{attribute:!1},end:{attribute:!1},unit:{attribute:!1},band:{attribute:!1},marker:{attribute:!1},openings:{attribute:!1},locale:{attribute:!1},color:{attribute:!1},label:{attribute:!1},_width:{state:!0},_picked:{state:!0}}}connectedCallback(){super.connectedCallback(),this._observer=new ResizeObserver(e=>{let t=Math.floor(e[0].contentRect.width);t&&t!==this._width&&(this._width=t)}),this._observer.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this._observer?.disconnect()}willUpdate(e){(e.has("points")||e.has("period"))&&(this._picked=null)}render(){let e=this._width,t=new Date(this.start).getTime(),i=new Date(this.end).getTime();if(!e||!(i>t))return l`<div style="height:${Qe}px"></div>`;let s=this.points,o=e-Q.left-Q.right,c=Qe-Q.top-Q.bottom,d=1/0,u=-1/0;for(let[,,$,E]of s)d=Math.min(d,$),u=Math.max(u,E);if(this.band&&(d=Math.min(d,this.band.min),u=Math.max(u,this.band.max)),!isFinite(d))return h;u-d<1&&(d-=.5,u+=.5);let p=Tg(u-d);d=Math.floor(d/p)*p,u=Math.ceil(u/p)*p;let m=$=>Q.left+($-t)/(i-t)*o,g=$=>Q.top+(1-($-d)/(u-d))*c,f=qu[this.period]/2,b=[],A=[];for(let $ of s)A.length&&$[0]-A[A.length-1][0]>qu[this.period]*2.5&&(b.push(A),A=[]),A.push($);A.length&&b.push(A);let L=$=>$.map((E,H)=>`${H?"L":"M"}${m(E[0]+f).toFixed(1)},${g(E[1]).toFixed(1)}`).join("")+($.length===1?"h2":""),N=$=>$.map((E,H)=>`${H?"L":"M"}${m(E[0]+f).toFixed(1)},${g(E[3]).toFixed(1)}`).join("")+[...$].reverse().map(E=>`L${m(E[0]+f).toFixed(1)},${g(E[2]).toFixed(1)}`).join("")+"Z",F=[];for(let $=d;$<=u+1e-9;$+=p)F.push(Math.round($*100)/100);let S=this.xTicks(t,i),C=this.marker?new Date(this.marker+"T00:00:00").getTime():NaN,R=this._picked!=null?s[this._picked]:null,M=$=>this.openings.some(([E,H])=>E<$[0]+2*f&&H>$[0]);return l`
      <div class="readout" aria-live="polite">
        ${R?l`<span>${this.when(R[0]+f)}</span>
              <b>${J(R[1],this.unit)}</b>
              ${R[2]!==R[3]?l`<span class="muted">${J(R[2],this.unit)}–${J(R[3],this.unit)}</span>`:h}
              ${M(R)?l`<span class="door-text">${r("door.graphOpen")}</span>`:h}`:l`<span class="muted">${this.label}</span>`}
      </div>
      <svg
        width=${e}
        height=${Qe}
        viewBox="0 0 ${e} ${Qe}"
        role="img"
        aria-label=${this.label}
        @pointerdown=${this.pick}
        @pointermove=${this.pick}
      >
        ${this.band?z`<rect class="band" x=${Q.left} width=${o}
              y=${g(this.band.max)} height=${Math.max(g(this.band.min)-g(this.band.max),0)}></rect>`:h}
        ${this.openings.map(([$,E])=>{let H=m(Math.max($,t)),O=m(Math.min(E,i));return O<Q.left||H>e-Q.right?h:z`<rect class="door" x=${H} width=${Math.max(O-H,1.5)} y=${Q.top} height=${c}></rect>
            <rect class="door-tick" x=${H} width=${Math.max(O-H,1.5)} y=${Qe-Q.bottom-3} height="3"></rect>`})}
        ${F.map($=>z`<line class="grid" x1=${Q.left} x2=${e-Q.right} y1=${g($)} y2=${g($)}></line>
            <text class="axis" x=${Q.left-6} y=${g($)+4} text-anchor="end">${J($,this.unit,1)}</text>`)}
        ${S.map(([$,E])=>z`<line class="grid" x1=${m($)} x2=${m($)} y1=${Q.top} y2=${Qe-Q.bottom}></line>
            <text class="axis" x=${m($)} y=${Qe-6} text-anchor="middle">${E}</text>`)}
        ${b.map($=>z`<path class="envelope" style="fill:${this.color}" d=${N($)}></path>
            <path class="line" style="stroke:${this.color}" d=${L($)}></path>`)}
        ${C>=t&&C<=i?z`<line class="marker" x1=${m(C)} x2=${m(C)} y1=${Q.top} y2=${Qe-Q.bottom}></line>
              <text class="marker-text" x=${Math.min(m(C)+4,e-Q.right-4)} y=${Q.top+10}
                text-anchor=${m(C)>e-90?"end":"start"}>${r("climate.markerHumidification")}</text>`:h}
        ${R?z`<line class="pick" x1=${m(R[0]+f)} x2=${m(R[0]+f)} y1=${Q.top} y2=${Qe-Q.bottom}></line>
              <circle class="dot" style="fill:${this.color}" cx=${m(R[0]+f)} cy=${g(R[1])} r="4"></circle>`:h}
      </svg>
    `}pick(e){if(e.type==="pointermove"&&e.pointerType!=="mouse")return;let t=this.points;if(!t.length)return;let i=e.currentTarget.getBoundingClientRect(),s=new Date(this.start).getTime(),o=new Date(this.end).getTime(),c=s+(e.clientX-i.left-Q.left)/(i.width-Q.left-Q.right)*(o-s),d=0;for(let u=1;u<t.length;u++)Math.abs(t[u][0]-c)<Math.abs(t[d][0]-c)&&(d=u);this._picked=d}when(e){let t=new Date(e);return this.period==="1y"?t.toLocaleDateString(this.locale,{month:"short",day:"numeric"}):t.toLocaleString(this.locale,{weekday:this.period==="30d"?void 0:"short",month:this.period==="30d"?"short":void 0,day:this.period==="30d"?"numeric":void 0,hour:"numeric",minute:"2-digit"})}xTicks(e,t){let i=[],s=new Date(e),o=u=>p=>new Date(p).toLocaleString(this.locale,u),c,d;for(this.period==="24h"?(s.setMinutes(0,0,0),s.setHours(Math.ceil(s.getHours()/6)*6),c=o({hour:"numeric"}),d=u=>u.setHours(u.getHours()+6)):this.period==="7d"?(s.setHours(24,0,0,0),c=o({weekday:"short"}),d=u=>u.setDate(u.getDate()+1)):this.period==="30d"?(s.setHours(24,0,0,0),c=o({month:"short",day:"numeric"}),d=u=>u.setDate(u.getDate()+7)):(s.setHours(0,0,0,0),s.setDate(1),s.setMonth(s.getMonth()+1),c=o({month:"short"}),d=u=>u.setMonth(u.getMonth()+(this._width<500?2:1)));s.getTime()<t;d(s))s.getTime()>e&&i.push([s.getTime(),c(s.getTime())]);return i}static{this.styles=k`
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
  `}};x("vitola-climate-graph",Ts);var Cg={"24h":"climate.last24h","7d":"climate.last7d","30d":"climate.last30d","1y":"climate.last1y"};function Ig(n){if(n<60)return r("door.seconds",{n:Math.round(n)});let a=Math.round(n/60);return a<60?r("door.minutes",{n:a}):r("door.hours",{h:Math.floor(a/60),m:a%60})}function Vu(n,a,e,t,i){let s=a.figures;if(!s)return r("door.noHistory",{entity:a.entity_id});let o=n.locale?.language||n.language,d=new Date(s.data_from).getTime()-new Date(t).getTime()>2*36e5?r("door.spanSince",{date:new Date(s.data_from).toLocaleDateString(o,{month:"short",day:"numeric"})}):r(Cg[e]);if(!s.count)return r("door.notOpened",{span:d});let u=[r("door.opened",{count:s.count,span:d})];if(s.days>=2){let p=new Intl.NumberFormat(o,{maximumFractionDigits:s.count/s.days<10?1:0}).format(s.count/s.days);u.push(r("door.perDay",{perDay:p}))}return s.longest_seconds>0&&u.push(r("door.longest",{duration:Ig(s.longest_seconds)})),i&&u.push(r("door.marked")),u.join(" ")}function zu(n,a){return!!a.door_entity&&n[a.door_entity]?.state==="on"}var Cs=class extends w{constructor(){super(...arguments);this._period="7d";this._climate=null;this._error="";this._loading=!1;this._loadedKey="";this._request=0}static{this.properties={hass:{attribute:!1},index:{attribute:!1},humidorId:{attribute:!1},_period:{state:!0},_climate:{state:!0},_error:{state:!0},_loading:{state:!0}}}willUpdate(e){let t=this.index?.humidors.get(this.humidorId),i=t?[t.id,this._period,t.humidity_entity,t.temperature_entity,t.target_humidity_min,t.target_humidity_max,t.humidification_changed_on,t.calibrations?.length??0,t.door_entity].join("|"):"";i&&i!==this._loadedKey&&(e.has("index")||e.has("_period")||e.has("humidorId"))&&(this._loadedKey=i,this.load())}async load(){let e=++this._request;this._loading=!0,this._error="";try{let t=await Ot.history(this.hass,this.humidorId,this._period);e===this._request&&(this._climate=t)}catch(t){e===this._request&&(this._error=y(t))}finally{e===this._request&&(this._loading=!1)}}render(){let e=this.index.humidors.get(this.humidorId);if(!e)return l`<div class="card">${r("climate.deleted")}</div>`;let t=this._climate?.period===this._period&&this._climate.humidor_id===e.id?this._climate:null;return l`
      <div class="card">
        <div class="row">
          <h2 class="grow">${e.name}</h2>
          ${this.index.readOnly?h:l`<button class="link" @click=${()=>v(this,{view:"humidor-form",id:e.id})}>${r("common.edit")}</button>`}
        </div>
        ${D(Uc,this._period,i=>i&&(this._period=i),{clearable:!1,label:i=>Gc(i)})}
        ${e.humidification_low?l`<p class="bad">${Fr(e,!0)}</p>
              <p class="muted small">${r("climate.runningLowMaybe")}</p>`:h}
        ${this._error?l`<div class="error-box">${this._error}</div>`:h}
        ${t?this.renderClimate(t):l`<p class="muted">${this._loading?r("common.loading"):""}</p>`}
      </div>
      ${(e.humidity_entity||e.temperature_entity)&&!this.index.readOnly?l`<vitola-calibrate .hass=${this.hass} .humidor=${e}></vitola-calibrate>`:h}
    `}renderClimate(e){if(e.status==="no_sensor")return l`<p class="muted">${r("climate.noSensor")}</p>`;if(e.status==="no_recorder")return l`<p class="muted">${r("climate.noRecorder")}</p>`;let t=e.humidification_changed_on;return l`
      ${e.humidity?this.renderSensor(e,e.humidity,"humidity"):h}
      ${e.temperature?this.renderSensor(e,e.temperature,"temperature"):h}
      ${e.door?l`<h3>${r("door.title")}</h3>
            <p class="figure">
              ${Vu(this.hass,e.door,e.period,e.start,[e.humidity,e.temperature].some(i=>i?.points?.length))}
            </p>`:h}
      ${t?l`<p class="muted small">
            ${new Date(t+"T00:00:00").getTime()>=new Date(e.start).getTime()?r("climate.humidificationChangedMarked",{date:j(this.hass,t)}):r("climate.humidificationChanged",{date:j(this.hass,t)})}
          </p>`:h}
      ${[e.humidity,e.temperature].some(i=>i?.source==="statistics"&&i.figures)?l`<p class="muted small">
            ${e.period==="1y"?r("climate.statisticsDaily"):r("climate.statisticsHourly")}
          </p>`:h}
    `}renderSensor(e,t,i){let s=i==="humidity"?r("climate.humidity"):r("climate.temperature");return!t.figures||!t.points?.length?l`<h3>${s}</h3>
        <p class="muted">${Jc(t,e.period)||r("climate.noHistoryYet",{entity:t.entity_id})}</p>`:l`
      <h3>${s}</h3>
      <vitola-climate-graph
        .points=${t.points}
        .period=${e.period}
        .start=${e.start}
        .end=${e.end}
        .unit=${t.unit}
        .band=${i==="humidity"?e.target:null}
        .marker=${i==="humidity"?e.humidification_changed_on:null}
        .openings=${e.door?.openings??[]}
        .locale=${this.hass.locale?.language||this.hass.language}
        .color=${i==="humidity"?"var(--primary-color)":"var(--warning-color, #ff9800)"}
        .label=${i==="humidity"?r("climate.graphLabelTarget",{min:e.target.min,max:e.target.max}):r("climate.graphLabel")}
      ></vitola-climate-graph>
      <p class="figure">${Yc(this.hass,e,t,i)}</p>
    `}static{this.styles=[T,k`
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
    `]}};x("vitola-climate-view",Cs);var be={start:(n,a,e)=>n.callWS({type:"vitola/count/start",humidor_id:a,shelf:e}),get:(n,a)=>n.callWS({type:"vitola/count/get",count_id:a}),set:(n,a,e,t)=>n.callWS({type:"vitola/count/set",count_id:a,rows:e,...t!=null?{step:t}:{}}),addRow:(n,a,e,t,i,s)=>n.callWS({type:"vitola/count/add_row",count_id:a,shelf:e,compartment:t,cigar_id:i,counted:s}),removeRow:(n,a,e)=>n.callWS({type:"vitola/count/remove_row",count_id:a,row_id:e}),refresh:(n,a)=>n.callWS({type:"vitola/count/refresh",count_id:a}),discard:(n,a)=>n.callWS({type:"vitola/count/discard",count_id:a}),apply:(n,a)=>n.callWS({type:"vitola/count/apply",count_id:a}),undo:(n,a)=>n.callWS({type:"vitola/count/undo",count_id:a})},ai=(n,a)=>(n.data.counts??[]).filter(e=>e.humidor_id===a),ni=(n,a)=>ai(n,a).find(e=>e.status==="open"),Uu=(n,a)=>ai(n,a).filter(e=>e.status==="applied").sort((e,t)=>(t.applied_at??"").localeCompare(e.applied_at??""))[0],Gu=n=>(n.data.counts??[]).filter(a=>a.status==="applied").sort((a,e)=>(e.applied_at??"").localeCompare(a.applied_at??""))[0];function ye(n,a,e){return n?a?`${n} \xB7 ${a}`:n:e&&!e.shelves.length?r("count.inHumidor"):r("count.outsideShelf")}var dt=n=>n.shelf?r("count.shelfScope",{shelf:n.shelf}):r("count.wholeHumidor");function ct(n,a){if(!a)return"";let e=Math.floor((Date.now()-new Date(a).getTime())/864e5),t=new Intl.RelativeTimeFormat(n.locale?.language||n.language,{numeric:"auto"});return e<1?r("count.today"):e<14?t.format(-e,"day"):e<60?t.format(-Math.floor(e/7),"week"):e<730?t.format(-Math.floor(e/30.44),"month"):t.format(-Math.floor(e/365),"year")}var Ku=(n,a)=>n.shelf===a.shelf&&n.compartment===a.compartment;function Is(n,a){let e=[],t=a.shelf?[a.shelf]:n.shelves;for(let i of t){let s=n.compartments?.[i]??[];(!s.length||a.rows.some(o=>o.shelf===i&&!o.compartment))&&e.push({shelf:i,compartment:null}),s.forEach(o=>e.push({shelf:i,compartment:o}))}a.shelf||e.push({shelf:null,compartment:null});for(let i of a.rows){let s={shelf:i.shelf,compartment:i.compartment};e.some(o=>Ku(o,s))||e.push(s)}return e}var Ps=(n,a)=>n.rows.filter(e=>Ku(e,a)),oi=(n,a,e)=>a===n.humidor_id&&(n.shelf==null||e===n.shelf);function li(n){let a=new Map;for(let e of n.rows)if(!(e.counted==null||e.counted>=e.expected))for(let t of e.resolutions){if(t.action!=="moved"||t.humidor_id!==n.humidor_id)continue;let i=t.shelf||null,s=i&&t.compartment||null;if(!oi(n,n.humidor_id,i))continue;let o=n.rows.find(c=>c.cigar_id===e.cigar_id&&c.shelf===i&&c.compartment===s);o&&o!==e&&a.set(o.id,(a.get(o.id)??0)+(t.quantity||0))}return a}var Je=(n,a)=>n.counted==null?0:n.counted-n.expected-(a.get(n.id)??0),pr=["smoked","given_away","moved","written_off"],mr=["moved_here","still_here","quantity"],Wu={smoked:"count.actionSmoked",given_away:"count.actionGivenAway",moved:"count.actionMoved",written_off:"count.actionWrittenOff",moved_here:"count.actionMovedHere",still_here:"count.actionStillHere",quantity:"count.actionQuantity"},Es=n=>n in Wu?r(Wu[n]):n;function Yu(n){return n==="lost"?r("count.reasonLost"):n==="damaged"?r("count.reasonDamaged"):n==="unknown"?r("count.reasonUnknown"):n}function Qu(n){return n==="lost"?r("count.reasonLostInline"):n==="damaged"?r("count.reasonDamagedInline"):n==="unknown"?r("count.reasonUnknownInline"):n}function gr(n,a,e){return n.holdingsOf(e).filter(t=>!oi(a,t.humidor_id,t.shelf)).sort((t,i)=>i.quantity-t.quantity)}var Ut=(n,a)=>n.data.purchases.filter(e=>e.cigar_id===a).sort((e,t)=>(t.received_on??t.created_at).localeCompare(e.received_on??e.created_at));function Gt(n,a,e){return e==="smoked"?a.smoked_count-n.data.reviews.filter(t=>t.purchase_id===a.id).length:e==="given_away"?a.given_away_count:a.written_off_count??0}function Ju(n,a,e,t){if(t<0)return[{action:"smoked",quantity:-t}];if(t===0)return[];let i=gr(n,a,e.cigar_id)[0];if(i)return[{action:"moved_here",quantity:t,holding_id:i.id}];let s=Object.keys(e.holdings).map(o=>n.holdings.get(o)?.purchase_id).find(Boolean);return[{action:"quantity",quantity:t,purchase_id:s??Ut(n,e.cigar_id)[0]?.id??null}]}function di(n,a){if(a===0)return!0;let e=a<0?pr:mr;return n.resolutions.length>0&&n.resolutions.every(t=>e.includes(t.action)&&t.quantity>=1)&&n.resolutions.reduce((t,i)=>t+i.quantity,0)===Math.abs(a)}var Hs=class extends w{constructor(){super(...arguments);this._error="";this._busy=!1}static{this.properties={hass:{attribute:!1},index:{attribute:!1},humidorId:{attribute:!1},_error:{state:!0},_busy:{state:!0}}}render(){let e=this.index.humidors.get(this.humidorId),t=ni(this.index,this.humidorId),i=ai(this.index,this.humidorId).filter(o=>o.status!=="open").sort((o,c)=>(c.applied_at??"").localeCompare(o.applied_at??"")),s=Gu(this.index);return l`
      <div class="row summary">
        <span class="grow muted">${e?.name??i[0]?.humidor_name??""}</span>
      </div>
      ${this._error?l`<div class="error-box">${this._error}</div>`:h}
      ${t&&!this.index.readOnly?l`<div class="card row">
            <span class="grow">${r("count.openNotice",{scope:dt(t),ago:ct(this.hass,t.started_at)})}</span>
            <button class="primary" @click=${()=>v(this,{view:"count",id:t.id})}>${r("count.resume")}</button>
          </div>`:h}
      ${i.length?i.map(o=>this.renderCount(o,o.id===s?.id)):l`<p class="muted">${r("count.noCounts")}</p>`}
    `}renderCount(e,t){return l`<div class="card ${e.status==="undone"?"undone":""}">
      <div class="row">
        <div class="grow">
          <h2>${le(this.hass,e.applied_at)}</h2>
          <div class="muted">
            ${dt(e)} · ${r("count.rowsChecked",{count:e.rows_checked})}
            ${e.applied_by_name?l` · ${e.applied_by_name}`:h}
          </div>
        </div>
        ${e.status==="undone"?l`<span class="chip">${r("count.undone")}</span>`:l`<span class="chip">${e.differences.length?r("count.offChip",{count:e.differences.length}):r("count.allMatched")}</span>`}
      </div>
      ${e.differences.map(i=>this.renderDifference(i))}
      ${t&&!this.index.readOnly?l`<div class="actions">
            <button class="danger" ?disabled=${this._busy} @click=${()=>this.undo(e)}>${r("count.undoCount")}</button>
          </div>`:h}
    </div>`}renderDifference(e){let t=this.index.humidors.get(this.humidorId);return l`<div class="diff">
      <div class="row">
        <span class="grow">${e.cigar}</span>
        <span class="muted">${e.expected} → ${e.counted}</span>
      </div>
      <div class="muted">
        ${ye(e.shelf,e.compartment,t)}${e.found?` \xB7 ${r("count.found")}`:""}${e.moved_in?` \xB7 ${r("count.movedInThisCount",{count:e.moved_in})}`:""}
      </div>
      ${e.resolutions.length?l`<ul>
            ${e.resolutions.map(i=>l`<li>${this.partText(i)}</li>`)}
          </ul>`:h}
    </div>`}partText(e){let t=r("common.sticks",{count:e.quantity});switch(e.action){case"smoked":return e.on?r("count.partSmokedOn",{sticks:t,on:e.on}):r("count.partSmoked",{sticks:t});case"given_away":return e.to?r("count.partGivenAwayTo",{sticks:t,to:e.to}):r("count.partGivenAway",{sticks:t});case"written_off":return r("count.partWrittenOff",{sticks:t,reason:Qu(e.reason??"unknown")});case"moved":return r("count.partMoved",{sticks:t,where:`${e.humidor??r("count.anotherHumidor")}${e.shelf?` \xB7 ${ye(e.shelf,e.compartment??null)}`:""}`});case"moved_here":{let i=e.from_spot;return r("count.partMovedHere",{sticks:t,where:i?`${i.humidor??""}${i.shelf?` \xB7 ${ye(i.shelf,i.compartment)}`:""}`:r("count.elsewhere")})}case"still_here":return e.from==="smoked"?r("count.partStillHereSmoked",{sticks:t}):e.from==="given_away"?r("count.partStillHereGivenAway",{sticks:t}):e.from==="written_off"?r("count.partStillHereWrittenOff",{sticks:t}):r("count.partStillHere",{sticks:t});case"quantity":return r("count.partQuantity",{sticks:t})}return t}async undo(e){if(confirm(r("count.undoConfirm"))){this._busy=!0,this._error="";try{await be.undo(this.hass,e.id)}catch(t){this._error=y(t)}finally{this._busy=!1}}}static{this.styles=[T,k`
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
    `]}};x("vitola-count-history",Hs);var ci=l`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z" /></svg>`,Ls=class extends w{constructor(){super(...arguments);this._step=0;this._error="";this._busy=!1;this._finder=!1;this._query="";this._seq=0;this._loaded="";this.recount=async()=>{let e=this._view;if(!e)return;let t=e.changed;if(this._busy=!0,await this.call(()=>be.refresh(this.hass,e.count.id))){let i=this._view.count,o=this.steps(i).findIndex(c=>t.some(d=>d.shelf===c.shelf&&d.compartment===c.compartment));o>=0&&this.goTo(o)}this._busy=!1};this.apply=async()=>{let e=this._view;if(e){this._busy=!0,this._error="";try{this._done=await be.apply(this.hass,e.count.id)}catch(t){this._error=y(t),await this.fetch(!1)}finally{this._busy=!1}}};this.discard=async()=>{let e=this._view;if(!(!e||!confirm(r("count.discardConfirm"))))try{await be.discard(this.hass,e.count.id),v(this,{view:"humidors"},!0)}catch(t){this._error=y(t)}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},countId:{attribute:!1},_view:{state:!0},_step:{state:!0},_error:{state:!0},_busy:{state:!0},_finder:{state:!0},_query:{state:!0},_done:{state:!0}}}willUpdate(e){e.has("countId")&&this.countId!==this._loaded?(this._loaded=this.countId,this._view=void 0,this._done=void 0,this.fetch(!0)):e.has("index")&&this._view&&!this._done&&this.fetch(!1)}async fetch(e){await this.call(()=>be.get(this.hass,this.countId),e)}async call(e,t=!1){let i=++this._seq;try{let s=await e();return i===this._seq&&(this._view=s,t&&(this._step=Math.min(s.count.step,this.steps(s.count).length))),this._error="",!0}catch(s){return this._error=y(s),i===this._seq&&s?.code==="not_found"&&(this._view=void 0),!1}}get humidor(){return this._view?this.index.humidors.get(this._view.count.humidor_id):void 0}steps(e){let t=this.index.humidors.get(e.humidor_id);return t?Is(t,e):[]}edit(e){let t=this._view;if(!t)return;let i=t.count.rows.map(s=>{let o=e.find(c=>c.row.id===s.id);return o?{...s,..."counted"in o?{counted:o.counted??null}:{},...o.resolutions?{resolutions:o.resolutions}:{}}:s});this._view={...t,count:{...t.count,rows:i}},this.call(()=>be.set(this.hass,t.count.id,e.map(({row:s,...o})=>({id:s.id,...o}))))}setCount(e,t){this.edit([{row:e,counted:Math.max(0,t)}])}goTo(e){let t=this._view;t&&(this._step=e,this._finder=!1,window.scrollTo?.({top:0}),this.call(()=>be.set(this.hass,t.count.id,[],e)))}render(){if(this._done)return this.renderDone(this._done);let e=this._view;if(!e)return this._error?l`<div class="error-box">${this._error}</div>
            <button @click=${()=>v(this,{view:"humidors"},!0)}>${r("count.backToHumidors")}</button>`:l`<p class="muted">${r("common.loading")}</p>`;let t=e.count;if(t.status!=="open")return l`<div class="card">
        <p>${r("count.finished")}</p>
        <button @click=${()=>v(this,{view:"count-history",humidorId:t.humidor_id})}>${r("count.pastCounts")}</button>
      </div>`;let i=this.humidor;if(!i)return l`<div class="card">
        <p>${r("count.humidorGone")}</p>
        <button class="danger" @click=${this.discard}>${r("count.discard")}</button>
      </div>`;let s=Is(i,t),o=Math.min(this._step,s.length);return l`
      ${this._error?l`<div class="error-box">${this._error}</div>`:h}
      ${e.changed.length?this.renderChanged(e.changed,i):h}
      ${o<s.length?this.renderStep(t,i,s,o):this.renderReview(t,i,s)}
      <div class="leave">
        <button class="link" @click=${()=>v(this,{view:"humidors"})}>${r("count.leaveForLater")}</button>
        <button class="link danger" @click=${this.discard}>${r("count.discard")}</button>
      </div>
    `}renderChanged(e,t){return l`<div class="card warn" role="alert">
      <h2>${r("count.changedTitle")}</h2>
      <p class="muted">${r("count.changedText")}</p>
      <ul>
        ${e.map(i=>l`<li>${i.cigar} · ${ye(i.shelf,i.compartment,t)}: ${i.before} → ${i.after}</li>`)}
      </ul>
      <button class="primary" ?disabled=${this._busy} @click=${this.recount}>${r("count.countAgain")}</button>
    </div>`}renderStep(e,t,i,s){let o=i[s],c=Ps(e,o).sort((p,m)=>_(this.index.cigars.get(p.cigar_id)).localeCompare(_(this.index.cigars.get(m.cigar_id)))),d=c.filter(p=>p.counted==null),u=e.rows.filter(p=>p.counted!=null).length;return l`
      <div class="card head">
        <div class="row">
          <div class="grow">
            <div class="muted">${t.name} · ${dt(e)}</div>
            <h2>${ye(o.shelf,o.compartment,t)}</h2>
          </div>
          <span class="chip">${r("count.stepOf",{n:s+1,total:i.length})}</span>
        </div>
        <div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax=${i.length} aria-valuenow=${s+1}>
          <span style="width:${(s+1)/i.length*100}%"></span>
        </div>
        <div class="muted small">${r("count.rowsCounted",{done:u,total:e.rows.length})}</div>
      </div>
      <div class="card">
        ${c.length?c.map(p=>this.renderRow(p)):l`<p class="muted">${r("count.nothingListed")}</p>`}
        <div class="spot-actions">
          ${d.length?l`<button class="primary wide" @click=${()=>this.edit(d.map(p=>({row:p,counted:p.expected})))}>
                ${ci} ${r("count.allCorrect")}
              </button>`:h}
          <button class="wide" @click=${()=>this._finder=!this._finder} aria-expanded=${this._finder?"true":"false"}>
            ${r("count.addFound")}
          </button>
        </div>
        ${this._finder?this.renderFinder(e,o):h}
      </div>
      <div class="bottom">
        <button ?disabled=${s===0} @click=${()=>this.goTo(s-1)}>${r("common.back")}</button>
        <button class="primary" @click=${()=>this.goTo(s+1)}>
          ${s+1<i.length?r("count.next"):r("count.review")}
        </button>
      </div>
    `}renderRow(e){let t=this.index.cigars.get(e.cigar_id),i=de(t),s=e.counted!=null&&e.counted===e.expected,o=e.counted!=null?e.counted-e.expected:0,c=e.counted??e.expected;return l`<div class="crow ${e.counted==null?"":s?"is-ok":"is-diff"}">
      <div class="row">
        ${i?l`<vitola-photo class="thumb" .hass=${this.hass} .photoId=${i}></vitola-photo>`:l`<span class="thumb blank"></span>`}
        <div class="grow">
          <div class="name">${_(t)}${e.found?l` <span class="chip">${r("count.found")}</span>`:h}</div>
          <div class="muted">
            ${t&&pe(this.hass,t)?l`${pe(this.hass,t)} · `:h}${r("count.expected",{expected:e.expected})}
            ${e.counted!=null&&!s?l` · <span class="bad">${o>0?"+":"\u2212"}${Math.abs(o)}</span>`:h}
          </div>
        </div>
        ${e.found&&!e.expected?l`<button class="link" aria-label=${r("common.remove")} @click=${()=>this.removeRow(e)}>${r("common.remove")}</button>`:h}
      </div>
      <div class="controls">
        <button
          class="tick"
          aria-pressed=${s?"true":"false"}
          @click=${()=>this.edit([{row:e,counted:s?null:e.expected}])}
        >
          ${ci} ${r("count.correct")}
        </button>
        <div class="stepper" role="group" aria-label=${r("count.counted")}>
          <button aria-label=${r("count.oneFewer")} ?disabled=${c<=0} @click=${()=>this.setCount(e,c-1)}>−</button>
          <input
            type="number"
            inputmode="numeric"
            min="0"
            aria-label=${r("count.counted")}
            .value=${e.counted==null?"":String(e.counted)}
            placeholder=${String(e.expected)}
            @change=${d=>{let u=d.target.value;this.edit([{row:e,counted:u===""?null:Math.max(0,parseInt(u,10)||0)}])}}
          />
          <button aria-label=${r("count.oneMore")} @click=${()=>this.setCount(e,c+1)}>+</button>
        </div>
      </div>
    </div>`}async removeRow(e){let t=this._view;t&&await this.call(()=>be.removeRow(this.hass,t.count.id,e.id))}renderFinder(e,t){let i=this._query.trim().toLowerCase(),s=new Set(Ps(e,t).map(c=>c.cigar_id)),o=this.index.data.cigars.filter(c=>!s.has(c.id)).map(c=>({c,elsewhere:gr(this.index,e,c.id).reduce((d,u)=>d+u.quantity,0)})).filter(({c})=>!i||_(c).toLowerCase().includes(i)).sort((c,d)=>+(d.elsewhere>0)-+(c.elsewhere>0)||_(c.c).localeCompare(_(d.c))).slice(0,30);return l`<div class="finder">
      <input
        type="search"
        placeholder=${r("count.findCigar")}
        aria-label=${r("count.findCigar")}
        .value=${this._query}
        @input=${c=>this._query=c.target.value}
      />
      ${o.map(({c,elsewhere:d})=>l`<button class="pick" @click=${()=>this.addFound(t,c.id)}>
          <span class="grow">${_(c)}</span>
          <span class="muted">${d?r("count.elsewhereCount",{count:d}):r("count.noneInStock")}</span>
        </button>`)}
      <p class="muted">
        ${r("count.notInVitola")}
        <button class="link" @click=${()=>v(this,{view:"purchase",humidorId:e.humidor_id})}>${r("count.addPurchase")}</button>
        ${r("count.putItOn",{spot:ye(t.shelf,t.compartment,this.humidor)})}
      </p>
    </div>`}async addFound(e,t){let i=this._view;i&&(this._finder=!1,this._query="",await this.call(()=>be.addRow(this.hass,i.count.id,e.shelf,e.compartment,t,1)))}updated(){let e=this._view;if(!e||e.count.status!=="open"||this._done)return;let t=this.steps(e.count);if(this._step<t.length)return;let i=li(e.count),s=e.count.rows.filter(o=>o.counted!=null).map(o=>({row:o,n:Je(o,i)})).filter(({row:o,n:c})=>c!==0&&!di(o,c)).map(({row:o,n:c})=>this.kindFits(o,c)?o.resolutions.length===1?{row:o,resolutions:[{...o.resolutions[0],quantity:Math.abs(c)}]}:null:{row:o,resolutions:Ju(this.index,e.count,o,c)}).filter(o=>o!==null);s.length&&this.edit(s)}kindFits(e,t){let i=t<0?pr:mr;return e.resolutions.length>0&&e.resolutions.every(s=>i.includes(s.action))}renderReview(e,t,i){let s=li(e),o=e.rows.filter(f=>f.counted==null),c=f=>i.findIndex(b=>b.shelf===f.shelf&&b.compartment===f.compartment),d=e.rows.filter(f=>f.counted!=null&&Je(f,s)!==0).sort((f,b)=>c(f)-c(b)),u=e.rows.filter(f=>f.counted!=null&&f.counted!==f.expected).length,p=e.rows.filter(f=>f.counted!=null&&Je(f,s)===0&&(s.get(f.id)??0)>0),m=!o.length&&d.every(f=>di(f,Je(f,s)))&&!this._view?.changed.length,g=i.findIndex(f=>o.some(b=>b.shelf===f.shelf&&b.compartment===f.compartment));return l`
      <div class="card head">
        <div class="muted">${t.name} · ${dt(e)} · ${r("count.started",{ago:ct(this.hass,e.started_at)})}</div>
        <h2>${r("count.review")}</h2>
        <div class="muted">${r("count.rowsTotal",{count:e.rows.length})} · ${r("count.differences",{count:u})}</div>
      </div>
      ${o.length?l`<div class="card warn">
            ${r("count.uncounted",{count:o.length})}
            <button class="link" @click=${()=>this.goTo(Math.max(0,g))}>${r("count.goThere")}</button>
          </div>`:h}
      ${!d.length&&!o.length?l`<div class="card ok-card">
            <h2>${ci} ${r("count.everythingMatches")}</h2>
            <p class="muted">${r("count.matchesText")}</p>
          </div>`:h}
      ${d.map(f=>this.renderDiff(e,t,f,Je(f,s),s.get(f.id)??0))}
      ${p.length?l`<div class="card">
            <h3>${r("count.explainedTitle")}</h3>
            ${p.map(f=>l`<div class="muted">
                ${_(this.index.cigars.get(f.cigar_id))} · ${ye(f.shelf,f.compartment,t)}: ${r("count.movedHere",{count:s.get(f.id)})}
              </div>`)}
          </div>`:h}
      <div class="bottom">
        <button @click=${()=>this.goTo(Math.max(0,i.length-1))}>${r("common.back")}</button>
        <button class="primary" ?disabled=${!m||this._busy} @click=${this.apply}>
          ${d.length?r("count.applyCount"):r("count.saveCount")}
        </button>
      </div>
    `}renderDiff(e,t,i,s,o){let c=this.index.cigars.get(i.cigar_id),d=i.resolutions,u=d.reduce((g,f)=>g+f.quantity,0),p=di(i,s),m=g=>this.edit([{row:i,resolutions:g}]);return l`<div class="card diff">
      <div class="row">
        <div class="grow">
          <div class="name">${_(c)}</div>
          <div class="muted">
            ${ye(i.shelf,i.compartment,t)} · ${r("count.expectedCounted",{expected:i.expected,counted:i.counted})}
            ${o?l` · ${r("count.movedHere",{count:o})}`:h}
          </div>
        </div>
        <span class="chip ${s<0?"minus":"plus"}">${s<0?r("count.missing",{count:Math.abs(s)}):r("count.extra",{count:Math.abs(s)})}</span>
      </div>
      <h3>${s<0?r("count.whatHappened"):r("count.whereFrom")}</h3>
      ${d.map((g,f)=>this.renderPart(e,i,s,g,f,m))}
      ${p?h:l`<div class="bad small">${r("count.reasonsCover",{total:u,count:Math.abs(s)})}</div>`}
      ${Math.abs(s)>1&&d.length<Math.abs(s)?l`<button class="link" @click=${()=>m(this.split(d,s))}>${r("count.split")}</button>`:h}
    </div>`}split(e,t){let i=e.map(u=>({...u})),s=i.reduce((u,p)=>p.quantity>u.quantity?p:u,i[0]);s&&s.quantity>1&&(s.quantity-=1);let o=new Set(i.map(u=>u.action)),c=t<0?pr:mr,d=c.find(u=>!o.has(u))??c[0];return[...i,{action:d,quantity:s&&s.quantity>=1?1:Math.abs(t)}]}renderPart(e,t,i,s,o,c){let d=t.resolutions,u=m=>c(d.map((g,f)=>f===o?{...g,...m}:g)),p=i<0?pr:mr;return l`<div class="part">
      ${d.length>1?l`<div class="row">
            <div class="stepper small" role="group" aria-label=${r("count.sticksLabel")}>
              <button aria-label=${r("count.oneFewer")} ?disabled=${s.quantity<=1} @click=${()=>u({quantity:s.quantity-1})}>−</button>
              <span class="qty">${s.quantity}</span>
              <button aria-label=${r("count.oneMore")} @click=${()=>u({quantity:s.quantity+1})}>+</button>
            </div>
            <span class="grow muted">${r("count.stickUnit",{count:s.quantity})}</span>
            <button class="link" @click=${()=>c(d.filter((m,g)=>g!==o))}>${r("common.remove")}</button>
          </div>`:h}
      ${D(p,s.action,m=>m&&u(this.fresh(e,t,m,s.quantity)),{clearable:!1,label:m=>Es(m)})}
      ${this.renderDetails(e,t,s,u,c,o)}
    </div>`}fresh(e,t,i,s){let o={action:i,quantity:s};if(i==="moved_here"&&(o.holding_id=gr(this.index,e,t.cigar_id)[0]?.id??null),i==="quantity"){let c=Object.keys(t.holdings).map(d=>this.index.holdings.get(d)?.purchase_id).find(Boolean);o.purchase_id=c??Ut(this.index,t.cigar_id)[0]?.id??null}if(i==="still_here"){let c=Ut(this.index,t.cigar_id).find(d=>["smoked","given_away","written_off"].some(u=>Gt(this.index,d,u)>0));o.purchase_id=c?.id??null,o.from=c?["smoked","given_away","written_off"].find(d=>Gt(this.index,c,d)>0)??null:null}if(i==="written_off"&&(o.reason="unknown"),i==="moved"){let c=this.index.data.humidors.find(d=>d.id!==e.humidor_id&&!d.archived);o.humidor_id=c?.id??e.humidor_id}return o}renderDetails(e,t,i,s,o,c){let d=u=>l`<label class="field">
      ${u}
      <input type="date" .value=${i.on??""} @change=${p=>s({on:p.target.value||null})} />
    </label>`;switch(i.action){case"smoked":return l`<div class="fields">${d(r("count.smokedOn"))}</div>
          <div class="muted small">${r("count.smokedNote")}</div>`;case"given_away":return l`<div class="fields">
          <label class="field">
            ${r("count.givenTo")}
            <input .value=${i.to??""} @change=${u=>s({to:u.target.value})} />
          </label>
          ${d(r("count.givenOn"))}
        </div>`;case"written_off":return l`${D(["lost","damaged","unknown"],i.reason??"unknown",u=>u&&s({reason:u}),{clearable:!1,label:u=>Yu(u)})}
          <div class="fields">${d(r("count.noticedOn"))}</div>
          <div class="muted small">${r("count.writtenOffNote")}</div>`;case"moved":return this.renderMoveTo(e,t,i,s);case"moved_here":return this.renderMoveFrom(e,t,i,s,o,c);case"still_here":return this.renderStillHere(t,i,s);case"quantity":{let u=Ut(this.index,t.cigar_id);return l`<label class="field">
            ${r("count.purchase")}
            <select @change=${p=>s({purchase_id:p.target.value})}>
              ${u.map(p=>l`<option value=${p.id} ?selected=${p.id===i.purchase_id}>${this.purchaseText(p.id)}</option>`)}
            </select>
          </label>
          <div class="muted small">${r("count.quantityNote")}</div>`}}}purchaseText(e){let t=this.index.purchases.get(e);if(!t)return"";let i=t.store_id?this.index.stores.get(t.store_id)?.name:"",s=t.received_on??t.ordered_on??t.created_at.slice(0,10);return[r("count.bought",{count:t.quantity}),j(this.hass,s),i].filter(Boolean).join(" \xB7 ")}renderMoveTo(e,t,i,s){let o=[];for(let u of this.index.data.humidors.filter(p=>!p.archived||p.id===e.humidor_id)){let p=(m,g)=>{if(u.id===e.humidor_id&&m===t.shelf&&g===t.compartment)return;let f=oi(e,u.id,m),b=`${u.name}${m?` \xB7 ${ye(m,g)}`:""}`;o.push({value:JSON.stringify([u.id,m,g]),text:f?r("count.inThisCount",{where:b}):b,inCount:f})};p(null,null);for(let m of u.shelves){p(m,null);for(let g of u.compartments?.[m]??[])p(m,g)}}let c=JSON.stringify([i.humidor_id??null,i.shelf||null,i.shelf&&i.compartment||null]),d=o.find(u=>u.value===c);return l`<label class="field">
        ${r("count.movedTo")}
        <select
          @change=${u=>{let[p,m,g]=JSON.parse(u.target.value);s({humidor_id:p,shelf:m,compartment:g})}}
        >
          ${d?h:l`<option selected disabled value="">${r("count.pickWhere")}</option>`}
          ${o.map(u=>l`<option value=${u.value} ?selected=${u.value===c}>${u.text}</option>`)}
        </select>
      </label>
      ${d?.inCount?l`<div class="muted small">${r("count.countThereToo")}</div>`:h}`}renderMoveFrom(e,t,i,s,o,c){let d=li(e),u=gr(this.index,e,t.cigar_id),p=e.rows.filter(g=>g.id!==t.id&&g.cigar_id===t.cigar_id&&Je(g,d)<0),m=g=>{let f=this.index.holdings.get(g);return f?`${this.index.humidors.get(f.humidor_id)?.name??""}${f.shelf?` \xB7 ${ye(f.shelf,f.compartment??null)}`:""} \xB7 ${r("count.there",{count:f.quantity})}`:""};return!u.length&&!p.length?l`<div class="muted small">${r("count.noStockElsewhere")}</div>`:l`<label class="field">
      ${r("count.cameFrom")}
      <select
        @change=${g=>{let f=g.target.value;if(f.startsWith("row:")){let b=e.rows.find(F=>F.id===f.slice(4)),A=-Je(b,d),L=Math.min(i.quantity,A),N=[{action:"moved",quantity:L,humidor_id:e.humidor_id,shelf:t.shelf,compartment:t.compartment}];A>L&&N.push({action:"smoked",quantity:A-L}),this.edit([{row:b,resolutions:N},{row:t,resolutions:t.resolutions.filter((F,S)=>S!==c)}])}else s({holding_id:f})}}
      >
        ${i.holding_id?h:l`<option selected disabled value="">${r("count.pickWhere")}</option>`}
        ${p.map(g=>l`<option value=${`row:${g.id}`}>
            ${r("count.shortInCount",{spot:ye(g.shelf,g.compartment,this.humidor),count:-Je(g,d)})}
          </option>`)}
        ${u.map(g=>l`<option value=${g.id} ?selected=${g.id===i.holding_id}>${m(g.id)}</option>`)}
      </select>
    </label>`}renderStillHere(e,t,i){let s=["smoked","given_away","written_off"],o=Ut(this.index,e.cigar_id).filter(u=>s.some(p=>Gt(this.index,u,p)>0));if(!o.length)return l`<div class="muted small">${r("count.noTakeBack")}</div>`;let c=this.index.purchases.get(t.purchase_id??"")??o[0],d=s.filter(u=>Gt(this.index,c,u)>0);return l`<label class="field">
        ${r("count.purchase")}
        <select @change=${u=>i({purchase_id:u.target.value,from:null})}>
          ${o.map(u=>l`<option value=${u.id} ?selected=${u.id===c.id}>${this.purchaseText(u.id)}</option>`)}
        </select>
      </label>
      <div class="muted small">${r("count.markedAs")}</div>
      ${D(d,t.from??null,u=>i({purchase_id:c.id,from:u}),{clearable:!1,label:u=>r("count.takeBackOption",{label:Es(u),count:Gt(this.index,c,u)})})}
      ${t.from==null?l`<div class="bad small">${r("count.pickOne")}</div>`:h}
      <div class="muted small">${r("count.reviewStays")}</div>`}renderDone(e){let t=e.differences.length;return l`<div class="card ok-card">
      <h2>${ci} ${t?r("count.doneApplied"):r("count.doneSaved")}</h2>
      <p>
        ${t?r("count.doneFixed",{rows:r("count.rowsChecked",{count:e.rows_checked}),count:t}):r("count.doneMatched",{rows:r("count.rowsChecked",{count:e.rows_checked})})}
        ${r("count.doneMatches",{name:e.humidor_name})}
      </p>
      <div class="actions">
        <button @click=${()=>v(this,{view:"count-history",humidorId:e.humidor_id},!0)}>${r("count.pastCounts")}</button>
        <button class="primary" @click=${()=>v(this,{view:"humidors"},!0)}>${r("common.done")}</button>
      </div>
    </div>`}static{this.styles=[T,k`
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
    `]}};x("vitola-count-view",Ls);var Ms=()=>({who:"",name:"",what:"",text:"",score:"",note:""});function Kt(n,a){let e=[];for(let[t,i]of n.entries()){let s=n.length>1?t+1:0;if(!i.who)return{people:e,error:s?r("gathering.errWhoN",{n:s}):r("gathering.errWho")};if(i.who==="new"&&!i.name.trim())return{people:e,error:s?r("gathering.errNameN",{n:s}):r("gathering.errName")};let o={};if(i.who.startsWith("u:")?o.user_id=i.who.slice(2):i.who.startsWith("g:")?o.guest_id=i.who.slice(2):o.guest_name=i.name.trim(),i.what.startsWith("h:")&&(o.holding_id=i.what.slice(2)),i.what.startsWith("c:")&&(o.cigar_id=i.what.slice(2)),i.what.startsWith("n:")&&(o.number=Number(i.what.slice(2))),!o.user_id){if((i.what==="own"||!i.what)&&i.text.trim()&&(o.cigar_text=i.text.trim()),i.score.trim()!==""){let c=Number(i.score);if(Number.isNaN(c)||c<0||c>a)return{people:e,error:s?r("gathering.errScoreN",{n:s,scale:a}):r("gathering.errScore",{scale:a})};o.score=c}i.note.trim()&&(o.note=i.note.trim())}e.push(o)}return{people:e,error:null}}var As=class extends w{constructor(){super(...arguments);this.users=[];this.lines=[];this.taken=[];this.numbers=[]}static{this.properties={hass:{attribute:!1},index:{attribute:!1},users:{attribute:!1},lines:{attribute:!1},me:{attribute:!1},taken:{attribute:!1},numbers:{attribute:!1}}}emit(e){this.lines=e,this.dispatchEvent(new CustomEvent("lines-changed",{detail:e}))}change(e,t){this.emit(this.lines.map((i,s)=>s===e?{...i,...t}:i))}render(){return l`
      ${this.lines.map((e,t)=>this.renderLine(e,t))}
      <button class="add" @click=${()=>this.emit([...this.lines,Ms()])}>${r("gathering.addPerson")}</button>
    `}left(e,t){let i=this.index.holdings.get(e);if(!i)return 0;let s=this.taken.filter(o=>o===e).length+this.lines.filter((o,c)=>c!==t&&o.what==="h:"+e).length;return i.quantity-s}renderLine(e,t){let i=e.who.startsWith("u:"),s=e.who&&!i,o=this.users.filter(p=>p.id!==this.me),c=[...this.index.data.holdings].filter(p=>this.left(p.id,t)>0||e.what==="h:"+p.id).sort((p,m)=>_(this.index.cigarOf(p)).localeCompare(_(this.index.cigarOf(m)))),d=[...this.index.data.cigars].sort((p,m)=>_(p).localeCompare(_(m))),u=Number(this.index.settings.score_scale);return l`<div class="person">
      <div class="row">
        <select
          class="grow"
          aria-label=${r("gathering.who")}
          @change=${p=>{let m=p.target.value,g=m.startsWith("u:")&&e.what==="own"?"":e.what;this.change(t,{who:m,what:g})}}
        >
          <option value="" ?selected=${!e.who} disabled>${r("gathering.whoPick")}</option>
          ${o.length?l`<optgroup label=${r("gathering.household")}>
                ${o.map(p=>l`<option value=${"u:"+p.id} ?selected=${e.who==="u:"+p.id}>${p.name}</option>`)}
              </optgroup>`:h}
          <optgroup label=${r("gathering.guests")}>
            ${qt(this.index).map(p=>l`<option value=${"g:"+p.id} ?selected=${e.who==="g:"+p.id}>${p.name}</option>`)}
            <option value="new" ?selected=${e.who==="new"}>${r("gathering.newGuest")}</option>
          </optgroup>
        </select>
        <button class="link danger" aria-label=${r("gathering.removePerson")} @click=${()=>this.emit(this.lines.filter((p,m)=>m!==t))}>✕</button>
      </div>
      ${e.who==="new"?l`<input class="spaced" placeholder=${r("gathering.guestNamePlaceholder")} autocomplete="off" .value=${e.name} @input=${p=>this.change(t,{name:p.target.value})} />`:h}
      ${e.who&&this.numbers.length?l`<select class="spaced" aria-label=${r("blind.whichNumber")} @change=${p=>this.change(t,{what:p.target.value})}>
            <option value="" ?selected=${!e.what}>${r("blind.notTasting")}</option>
            ${this.numbers.map(p=>l`<option value=${"n:"+p} ?selected=${e.what==="n:"+p}>${Ce(p)}</option>`)}
          </select>`:h}
      ${e.who&&!this.numbers.length?l`<select class="spaced" aria-label=${r("gathering.whatSmoked")} @change=${p=>this.change(t,{what:p.target.value})}>
            ${i?l`<option value="" ?selected=${!e.what}>${r("gathering.addThemselves")}</option>`:l`<option value="own" ?selected=${e.what==="own"||!e.what}>${r("gathering.broughtOwn")}</option>`}
            ${c.length?l`<optgroup label=${s?r("gathering.fromHumidorsGiven"):r("gathering.fromHumidors")}>
                  ${c.map(p=>{let g=[this.index.humidors.get(p.humidor_id)?.name,ve(p.shelf,p.compartment)].filter(Boolean).join(" \xB7 ");return l`<option value=${"h:"+p.id} ?selected=${e.what==="h:"+p.id}>
                      ${_(this.index.cigarOf(p))} — ${g} (${this.left(p.id,t)})
                    </option>`})}
                </optgroup>`:h}
            <optgroup label=${r("gathering.notFromHumidors")}>
              ${d.map(p=>l`<option value=${"c:"+p.id} ?selected=${e.what==="c:"+p.id}>${_(p)}</option>`)}
            </optgroup>
          </select>`:h}
      ${s&&!this.numbers.length&&(e.what==="own"||!e.what)?l`<input class="spaced" placeholder=${r("gathering.whatSmokedOptional")} .value=${e.text} @input=${p=>this.change(t,{text:p.target.value})} />`:h}
      ${e.what.startsWith("h:")?l`<div class="muted small">${s?r("gathering.stickGiven"):r("gathering.stickMember")}</div>`:h}
      ${s?l`<div class="row verdict">
            <input
              class="score-in"
              type="number"
              inputmode="decimal"
              min="0"
              max=${u}
              step=${u===100?1:.5}
              placeholder=${r("gathering.score")}
              aria-label=${r("gathering.theirScore")}
              .value=${e.score}
              @input=${p=>this.change(t,{score:p.target.value})}
            />
            <input class="grow" placeholder=${r("gathering.verdictOptional")} .value=${e.note} @input=${p=>this.change(t,{note:p.target.value})} />
          </div>`:h}
    </div>`}static{this.styles=[T,k`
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
    `]}};x("vitola-gathering-people",As);var Pg=["indoor","outdoor","covered_outdoor"],Ns=class extends w{constructor(){super(...arguments);this._title="";this._notes="";this._place=null;this._setting=null;this._started="";this._photos=[];this._people=[];this._users=[];this._error="";this._busy=!1;this.save=()=>this.run(async()=>{if(!this._started)throw new Error(r("gathering.errWhen"));let{people:e,error:t}=Kt(this._people.filter(i=>i.who||i.name),Number(this.index.settings.score_scale));if(t)throw new Error(t);await W.update(this.hass,this.gatheringId,{title:this._title,notes:this._notes,place_id:this._place,setting:this._setting,started_at:Me(this._started),photo_ids:this._photos}),e.length&&await W.addPeople(this.hass,this.gatheringId,e),this._people=[],v(this,{view:"gathering",id:this.gatheringId},!0)});this.deleteGathering=()=>{if(confirm(r("gathering.confirmDelete")))return this.run(async()=>{await W.remove(this.hass,this.gatheringId),v(this,{view:"journal"},!0)})}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},gatheringId:{attribute:!1},_title:{state:!0},_notes:{state:!0},_place:{state:!0},_setting:{state:!0},_started:{state:!0},_photos:{state:!0},_people:{state:!0},_users:{state:!0},_error:{state:!0},_busy:{state:!0}}}connectedCallback(){super.connectedCallback(),W.users(this.hass).then(t=>this._users=t).catch(()=>{});let e=te(this.index,this.gatheringId);e&&(this._title=e.title,this._notes=e.notes,this._place=e.place_id,this._setting=e.setting,this._started=Ae(e.started_at),this._photos=[...e.photo_ids])}render(){let e=te(this.index,this.gatheringId);return e?l`
      <div class="card">
        <div class="fields">
          <label class="field wide">
            ${r("gathering.title")}
            <input .value=${this._title} placeholder=${r("gathering.titlePlaceholder")} @input=${t=>this._title=t.target.value} />
          </label>
          <label class="field started">
            ${r("gathering.started")}
            <input type="datetime-local" .value=${this._started} @change=${t=>this._started=t.target.value} />
          </label>
          <label class="field">
            ${r("gathering.place")}
            <select @change=${t=>{let i=t.target.value||null;this._place=i,i&&(this._setting=this.index.places.get(i).setting)}}>
              <option value="" ?selected=${!this._place}>${r("common.notSet")}</option>
              ${this.index.data.places.map(t=>l`<option value=${t.id} ?selected=${t.id===this._place}>${t.name}</option>`)}
            </select>
          </label>
        </div>
        ${D(Pg,this._setting,t=>this._setting=t,{label:t=>I("setting",t)})}
        <label class="field spaced">
          ${r("gathering.notes")}
          <textarea .value=${this._notes} @input=${t=>this._notes=t.target.value}></textarea>
        </label>
        <p class="muted hint">${r("gathering.followHint")}</p>
      </div>

      <div class="card">
        <h3>${r("gathering.photos")}</h3>
        <vitola-photos .hass=${this.hass} .photoIds=${this._photos} kind="smoke" editable @photos-changed=${t=>this._photos=t.detail}></vitola-photos>
      </div>

      <div class="card">
        <h3>${r("gathering.whoWasThere")}</h3>
        ${e.people.map(t=>this.renderPerson(t))}
        <h3>${r("gathering.addPeople")}</h3>
        <vitola-gathering-people
          .hass=${this.hass}
          .index=${this.index}
          .users=${this._users.filter(t=>!e.people.some(i=>i.user_id===t.id))}
          .lines=${this._people}
          .numbers=${Te(e)?e.blind.numbers.map(t=>t.number):[]}
          @lines-changed=${t=>this._people=t.detail}
        ></vitola-gathering-people>
      </div>

      ${this._error?l`<div class="error-box">${this._error}</div>`:h}
      <div class="actions">
        ${Te(e)?h:l`<button class="danger" ?disabled=${this._busy} @click=${this.deleteGathering}>${r("common.delete")}</button>`}
        <span class="grow"></span>
        <button @click=${()=>U(this)}>${r("common.cancel")}</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>${r("common.save")}</button>
      </div>
    `:l`<div class="card">${r("gathering.deleted")}</div>`}renderPerson(e){let t=te(this.index,this.gatheringId),i=Te(t)&&!!e.number;if(e.user_id){let c=zr(this.index,t).filter(d=>d.smoked_by===e.user_id).length;return l`<div class="line">
        <span class="grow">${ne(this._users,e.user_id,this.hass.user?.id)} <span class="muted">· ${e.number?Ce(e.number)+" \xB7 ":""}${c?r("gathering.smokes",{count:c}):r("gathering.noSmokeYet")}</span></span>
        ${i?h:l`<button class="link danger" ?disabled=${this._busy} @click=${()=>this.removePerson(e,c?r("gathering.reviewStays"):"")}>${r("common.remove")}</button>`}
      </div>`}let s=Number(this.index.settings.score_scale),o=et(this.index.settings,e.score??null);return l`<div class="line guest">
      <div class="row">
        <span class="grow">${Ke(this.index,e.guest_id)} <span class="muted">· ${e.number?Ce(e.number)+(e.cigar_id?" \xB7 ":""):""}${Wr(this.index,e)||(e.number?"":r("gathering.cigarNotNoted"))}${e.purchase_id?", "+r("gathering.fromMyHumidor"):""}</span></span>
        ${i?h:l`<button class="link danger" ?disabled=${this._busy} @click=${()=>this.removePerson(e,e.purchase_id?r("gathering.stickStays"):"")}>${r("common.remove")}</button>`}
      </div>
      <div class="row">
        <input
          class="score-in"
          type="number"
          inputmode="decimal"
          min="0"
          max=${s}
          placeholder=${r("gathering.score")}
          aria-label=${r("gathering.theirScore")}
          .value=${o==null?"":String(o)}
          @change=${c=>{let d=c.target.value;this.updatePerson(e,{score:d===""?null:Number(d)})}}
        />
        ${!e.cigar_id&&!e.number?l`<input placeholder=${r("gathering.whatSmoked")} .value=${e.cigar_text??""} @change=${c=>this.updatePerson(e,{cigar_text:c.target.value})} />`:h}
      </div>
      <input class="note" placeholder=${r("gathering.verdict")} .value=${e.note??""} @change=${c=>this.updatePerson(e,{note:c.target.value})} />
    </div>`}async run(e){this._error="",this._busy=!0;try{await e()}catch(t){this._error=y(t)}finally{this._busy=!1}}updatePerson(e,t){return this.run(()=>W.updatePerson(this.hass,this.gatheringId,e.id,t))}removePerson(e,t){let i=e.user_id?ne(this._users,e.user_id):Ke(this.index,e.guest_id);if(confirm(r("gathering.confirmRemove",{who:i})+(t?" "+t:"")))return this.run(()=>W.removePerson(this.hass,this.gatheringId,e.id))}static{this.styles=[T,k`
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
    `]}};x("vitola-gathering-form",Ns);var Rs=class extends w{constructor(){super(...arguments);this._users=[];this._error="";this._busy=!1}static{this.properties={hass:{attribute:!1},index:{attribute:!1},gatheringId:{attribute:!1},_users:{state:!0},_error:{state:!0},_busy:{state:!0}}}connectedCallback(){super.connectedCallback(),W.users(this.hass).then(e=>this._users=e).catch(()=>{})}render(){let e=te(this.index,this.gatheringId);if(!e)return l`<div class="card">${r("gathering.deleted")}</div>`;let t=this.hass.user?.id,i=e.place_id?this.index.places.get(e.place_id):void 0,s=zr(this.index,e),o=s.some(g=>g.smoked_by===t),c=s.filter(g=>!g.blind),d=e.people.filter(g=>g.user_id&&!g.number&&!s.some(f=>f.smoked_by===g.user_id)),u=e.people.filter(g=>!g.user_id&&!g.number),p=s.find(g=>g.smoked_by===t&&xe(g)&&g.score==null),m=Object.entries(e.conditions).filter(([g,f])=>Mt.includes(g)&&$e(g,f));return l`
      <div class="card">
        <h2>${we(this.hass,this.index,e)}</h2>
        <div class="muted">${[le(this.hass,e.started_at),i?.name,e.setting&&i?.setting!==e.setting?I("setting",e.setting).toLowerCase():""].filter(Boolean).join(" \xB7 ")}</div>
        <div class="muted">${r("gathering.with",{names:De(Vt(this.index,this._users,e,t))})}</div>
        ${e.blind?l`<div class="row wrap blind-state">
              <span class="chip">${r("blind.tasting")}</span>
              <span class="muted">${e.blind.revealed_at?r("blind.revealedAt",{when:le(this.hass,e.blind.revealed_at)}):r("blind.notRevealed")}</span>
            </div>`:h}
        ${e.notes?l`<p class="notes">${e.notes}</p>`:h}
        ${m.length?l`<div class="conditions">${m.map(([g,f])=>l`<span class="chip">${Nt(g)} ${$e(g,f)}</span>`)}</div>`:h}
      </div>

      ${p?l`<button class="primary wide" @click=${()=>v(this,{view:"review-form",id:p.id})}>${r("blind.scoreMine",{number:p.blind.number})}</button>`:!o&&!Te(e)?l`<button class="primary wide" @click=${()=>v(this,{view:"review-form",gatheringId:e.id})}>${r("gathering.addMySmoke")}</button>`:h}

      ${e.blind?this.renderBlind(e,s):h}

      ${!e.blind||c.length||d.length?l`<div class="card">
        <h3>${r("gathering.sticks")}</h3>
        ${c.map(g=>this.renderReview(g))}
        ${d.map(g=>l`<div class="stick waiting">
            <div class="who">${ne(this._users,g.user_id,t)}</div>
            <div class="muted">${r("gathering.hasntAdded")}</div>
          </div>`)}
        ${!c.length&&!d.length?l`<p class="muted">${r("gathering.noHouseholdSmokes")}</p>`:h}
      </div>`:h}

      ${u.length?l`<div class="card">
            <h3>${r("gathering.guests")}</h3>
            <p class="muted hint">${r("gathering.guestsHint")}</p>
            ${u.map(g=>l`<div class="stick">
                <div class="grow">
                  <div class="who">${Ke(this.index,g.guest_id)}</div>
                  <div class="muted">${Wr(this.index,g)||r("gathering.cigarNotNotedCap")}${g.purchase_id?" \xB7 "+r("gathering.fromMyHumidor"):g.cigar_id||g.cigar_text?" \xB7 "+r("gathering.broughtOwnLower"):""}</div>
                  ${g.note?l`<div class="muted clip">“${g.note}”</div>`:h}
                </div>
                ${g.score!=null?l`<span class="score guest">${Y(this.index.settings,g.score)}</span>`:h}
              </div>`)}
          </div>`:h}

      ${this.renderCompare(s.filter(g=>!xe(g)))}

      ${e.photo_ids.length?l`<div class="card"><vitola-photos .hass=${this.hass} .photoIds=${e.photo_ids}></vitola-photos></div>`:h}

      ${this._error?l`<div class="error-box">${this._error}</div>`:h}
      ${this.index.readOnly?h:l`<div class="actions">
            <button class="primary" @click=${()=>v(this,{view:"gathering-form",id:e.id})}>${r("common.edit")}</button>
          </div>`}
    `}renderBlind(e,t){let i=this.hass.user?.id,s=Te(e),o=yu(e,i);return l`
      ${s&&o?l`<div class="card answer">
            <h3>${r("blind.onlyYou")}</h3>
            ${e.blind.numbers.map(c=>l`<div class="muted">${Ce(c.number)}: ${_(this.index.cigars.get(c.cigar_id??""))}${c.purchase_id?" \xB7 "+r("gathering.fromMyHumidor"):""}</div>`)}
            ${this.index.readOnly?h:l`<p class="muted hint">${r("blind.revealHint")}</p>
                  <button class="primary" ?disabled=${this._busy} @click=${()=>this.reveal(e)}>${r("blind.reveal")}</button>`}
          </div>`:s?l`<div class="card"><span class="muted">${r("blind.waitForHost")}</span></div>`:h}
      ${e.blind.numbers.map(c=>{let d=ku(e,c.number),u=d?this.index.cigars.get(d):void 0,p=t.filter(g=>g.blind?.number===c.number),m=e.people.filter(g=>!g.user_id&&g.number===c.number);return l`<div class="card">
          <h3>${Ce(c.number)}</h3>
          ${!s&&d?l`<div class="revealed"><a class="plain" href="#" @click=${g=>{g.preventDefault(),v(this,{view:"cigar",id:d})}}>${_(u)}</a></div>`:h}
          ${p.map(g=>this.renderBlindSmoke(g,s,d))}
          ${m.map(g=>this.renderGuestVerdict(g,s&&!o))}
          ${!p.length&&!m.length?l`<p class="muted">${r("blind.nobody")}</p>`:h}
        </div>`})}
    `}renderBlindSmoke(e,t,i){let s=this.hass.user?.id,o=e.smoked_by===s,c=this.index.settings,d=!t||o,u=!t&&i?wu(this.index,i,e.smoked_by,e.gathering_id??void 0):null,p=!t&&e.score!=null&&u!=null?o?r("blind.youGaveUsually",{score:Y(c,e.score),usual:Y(c,u)}):r("blind.usually",{usual:Y(c,u)}):e.blind?.knew?r("blind.knew"):"";return l`<div class="stick" @click=${()=>v(this,{view:o&&t?"review-form":"review",id:e.id})}>
      <div class="grow">
        <div class="who">${ne(this._users,e.smoked_by,s)}</div>
        ${p?l`<div class="muted">${p}</div>`:h}
        ${d&&e.summary?l`<div class="muted clip">${e.summary}</div>`:h}
      </div>
      ${d?e.score!=null?l`<span class="score">${Y(c,e.score)}</span>`:l`<span class="muted">–</span>`:l`<span class="muted">${e.score!=null?r("blind.scored"):r("blind.notScored")}</span>`}
    </div>`}renderGuestVerdict(e,t){return l`<div class="stick">
      <div class="grow">
        <div class="who">${Ke(this.index,e.guest_id)} <span class="muted">· ${r("blind.guest")}</span></div>
        ${!t&&e.note?l`<div class="muted clip">“${e.note}”</div>`:h}
      </div>
      ${e.score!=null?t?l`<span class="muted">${r("blind.scored")}</span>`:l`<span class="score guest">${Y(this.index.settings,e.score)}</span>`:h}
    </div>`}async reveal(e){if(confirm(r("blind.confirmReveal"))){this._error="",this._busy=!0;try{await W.reveal(this.hass,e.id)}catch(t){this._error=y(t)}finally{this._busy=!1}}}renderReview(e){let t=this.index.cigars.get(e.cigar_id??""),i=e.photo_ids[0]??de(t);return l`<div class="stick" @click=${()=>v(this,{view:"review",id:e.id})}>
      ${i?l`<vitola-photo class="thumb" .hass=${this.hass} .photoId=${i} @click=${s=>s.stopPropagation()}></vitola-photo>`:h}
      <div class="grow">
        <div class="who">${ne(this._users,e.smoked_by,this.hass.user?.id)}</div>
        <div class="muted">${_(t)}</div>
        ${e.summary?l`<div class="muted clip">${e.summary}</div>`:h}
      </div>
      ${e.score!=null?l`<span class="score">${Y(this.index.settings,e.score)}</span>`:l`<span class="muted">–</span>`}
    </div>`}renderCompare(e){let t=new Map;for(let s of e)s.cigar_id&&t.set(s.cigar_id,[...t.get(s.cigar_id)??[],s]);let i=[...t.entries()].filter(([,s])=>s.length>1);return i.length?i.map(([s,o])=>{let c=fe.map(d=>{let u=[...new Set(o.flatMap(p=>p.thirds[d].flavors.map(m=>m.tag)))].sort();return{third:d,tags:u}}).filter(d=>d.tags.length);return l`<div class="card">
        <h3>${r("gathering.compared",{cigar:_(this.index.cigars.get(s))})}</h3>
        ${c.length?l`<div class="table-wrap"><table>
              <thead>
                <tr><th></th>${o.map(d=>l`<th>${ne(this._users,d.smoked_by)}</th>`)}</tr>
              </thead>
              <tbody>
                ${c.map(({third:d,tags:u})=>l`<tr class="third"><td colspan=${o.length+1}>${je(d)}</td></tr>
                    ${u.map(p=>l`<tr>
                        <td>${re(p)}</td>
                        ${o.map(m=>{let g=m.thirds[d].flavors.find(f=>f.tag===p)?.intensity??0;return l`<td class="dots" aria-label=${g?r("gathering.intensity",{n:g}):r("gathering.notNoted")}>${g?"\u25CF".repeat(g):"\xB7"}</td>`})}
                      </tr>`)}`)}
              </tbody>
            </table></div>`:l`<p class="muted">${r("gathering.noFlavors")}</p>`}
      </div>`}):h}static{this.styles=[T,k`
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
    `]}};x("vitola-gathering-view",Rs);var Eg=["indoor","outdoor","covered_outdoor"],Fs=class extends w{constructor(){super(...arguments);this._title="";this._place=null;this._setting=null;this._started=Ae(new Date().toISOString());this._numbers=["",""];this._mine="n:1";this._people=[];this._users=[];this._error="";this._busy=!1;this.save=async()=>{this._error="";let e=this.hass.user?.id,t=this._numbers.findIndex(d=>!d);if(t>=0)return void(this._error=r("blind.errNumber",{number:t+1}));if(!this._started)return void(this._error=r("gathering.errWhen"));let{people:i,error:s}=Kt(this._people,Number(this.index.settings.score_scale));if(s)return void(this._error=s);let o=e?[{user_id:e,...this._mine?{number:Number(this._mine.slice(2))}:{}}]:[],c=this._numbers.map(d=>d.startsWith("h:")?{holding_id:d.slice(2)}:{cigar_id:d.slice(2)});this._busy=!0;try{let d=await W.log(this.hass,{title:this._title,place_id:this._place,setting:this._setting,started_at:Me(this._started)},void 0,[...o,...i],!0,c);v(this,{view:"gathering",id:d.id},!0)}catch(d){this._error=y(d)}finally{this._busy=!1}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_title:{state:!0},_place:{state:!0},_setting:{state:!0},_started:{state:!0},_numbers:{state:!0},_mine:{state:!0},_people:{state:!0},_users:{state:!0},_error:{state:!0},_busy:{state:!0}}}connectedCallback(){super.connectedCallback(),W.users(this.hass).then(t=>this._users=t).catch(()=>{});let e=this.index.defaultPlace(this.hass.user?.id);e&&(this._place=e.id,this._setting=e.setting)}takers(e){return[this._mine,...this._people.map(t=>t.what)].filter(t=>t==="n:"+e).length}render(){let e=this._numbers.map((t,i)=>i+1);return l`
      <div class="card">
        <p class="muted intro">${r("blind.intro")}</p>
        <div class="fields">
          <label class="field wide">
            ${r("gathering.title")}
            <input .value=${this._title} placeholder=${r("blind.titlePlaceholder")} @input=${t=>this._title=t.target.value} />
          </label>
          <label class="field started">
            ${r("gathering.started")}
            <input type="datetime-local" .value=${this._started} @change=${t=>this._started=t.target.value} />
          </label>
          <label class="field">
            ${r("gathering.place")}
            <select @change=${t=>{let i=t.target.value||null;this._place=i,i&&(this._setting=this.index.places.get(i).setting)}}>
              <option value="" ?selected=${!this._place}>${r("common.notSet")}</option>
              ${this.index.data.places.map(t=>l`<option value=${t.id} ?selected=${t.id===this._place}>${t.name}</option>`)}
            </select>
          </label>
        </div>
        ${D(Eg,this._setting,t=>this._setting=t,{label:t=>I("setting",t)})}
      </div>

      <div class="card">
        <h3>${r("blind.numbers")}</h3>
        <p class="muted hint">${r("blind.numbersHint")}</p>
        ${this._numbers.map((t,i)=>this.renderNumber(t,i))}
        <button class="add" ?disabled=${this._numbers.length>=20} @click=${()=>this._numbers=[...this._numbers,""]}>${r("blind.addNumber")}</button>
        <p class="muted hint small">${r("blind.stockHint")}</p>
      </div>

      <div class="card">
        <h3>${r("blind.whoTastes")}</h3>
        <label class="field">
          ${r("blind.yourNumber")}
          <select @change=${t=>this._mine=t.target.value}>
            <option value="" ?selected=${!this._mine}>${r("blind.notTasting")}</option>
            ${e.map(t=>l`<option value=${"n:"+t} ?selected=${this._mine==="n:"+t}>${Ce(t)}</option>`)}
          </select>
        </label>
        <p class="muted hint small">${r("blind.hostKnows")}</p>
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

      ${this._error?l`<div class="error-box">${this._error}</div>`:h}
      <div class="actions">
        <span class="grow"></span>
        <button @click=${()=>U(this)}>${r("common.cancel")}</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>${r("blind.start")}</button>
      </div>
    `}renderNumber(e,t){let i=t+1,s=[...this.index.data.holdings].sort((p,m)=>_(this.index.cigarOf(p)).localeCompare(_(this.index.cigarOf(m)))),o=[...this.index.data.cigars].sort((p,m)=>_(p).localeCompare(_(m))),c=this.takers(i),d=e.startsWith("h:")?this.index.holdings.get(e.slice(2)):void 0,u=d&&c>d.quantity;return l`<div class="number">
      <div class="row">
        <span class="tag">${Ce(i)}</span>
        <select class="grow" aria-label=${r("blind.cigarOf",{number:i})} @change=${p=>{let m=[...this._numbers];m[t]=p.target.value,this._numbers=m}}>
          <option value="" ?selected=${!e} disabled>${r("blind.pickCigar")}</option>
          ${s.length?l`<optgroup label=${r("gathering.fromHumidors")}>
                ${s.map(p=>{let g=[this.index.humidors.get(p.humidor_id)?.name,ve(p.shelf,p.compartment)].filter(Boolean).join(" \xB7 ");return l`<option value=${"h:"+p.id} ?selected=${e==="h:"+p.id}>${_(this.index.cigarOf(p))} — ${g} (${p.quantity})</option>`})}
              </optgroup>`:h}
          <optgroup label=${r("gathering.notFromHumidors")}>
            ${o.map(p=>l`<option value=${"c:"+p.id} ?selected=${e==="c:"+p.id}>${_(p)}</option>`)}
          </optgroup>
        </select>
        ${this._numbers.length>1?l`<button class="link danger" aria-label=${r("blind.removeNumber",{number:i})} @click=${()=>this.removeNumber(t)}>✕</button>`:h}
      </div>
      <div class="muted small ${u?"warn":""}">
        ${u?r("blind.short",{count:d.quantity}):r("blind.tasters",{count:c})}
      </div>
    </div>`}removeNumber(e){let t=e+1,i=s=>{if(!s.startsWith("n:"))return s;let o=Number(s.slice(2));return o===t?"":o>t?"n:"+(o-1):s};this._numbers=this._numbers.filter((s,o)=>o!==e),this._mine=i(this._mine),this._people=this._people.map(s=>({...s,what:i(s.what)}))}static{this.styles=[T,k`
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
    `]}};x("vitola-blind-form",Fs);var ui=["humidity_pack","beads","butane","matches","cedar","other"],ut={add:(n,a)=>n.callWS({type:"vitola/supplies/add",values:a}),update:(n,a,e)=>n.callWS({type:"vitola/supplies/update",supply_id:a,values:e}),remove:(n,a)=>n.callWS({type:"vitola/supplies/remove",supply_id:a}),adjust:(n,a,e)=>n.callWS({type:"vitola/supplies/adjust",supply_id:a,delta:e}),take:(n,a,e,t)=>n.callWS({type:"vitola/supplies/take",supply_id:a,quantity:e,...t?{humidor_id:t}:{}})},Ze=n=>n.data.supplies??[],fr=n=>n.low_stock_threshold!=null&&n.count<=n.low_stock_threshold;function Xu(n){let a=e=>{let t=ui.indexOf(e);return t<0?ui.length:t};return[...n].sort((e,t)=>a(e.kind)-a(t.kind)||(e.rh??0)-(t.rh??0)||e.name.localeCompare(t.name))}var Zu={humidity_pack:"supplies.unitPack",beads:"supplies.unitJar",butane:"supplies.unitCan",matches:"supplies.unitBox",cedar:"supplies.unitSheet",other:"supplies.unitPiece"};function St(n,a=n.count){return n.unit.trim()?`${a} ${n.unit.trim()}`:r(Zu[n.kind]??Zu.other,{count:a})}function Hg(n){let a=/^boveda_(\d+)$/.exec(n??"");return a?Number(a[1]):null}function eh(n,a){let e=Hg(a);return e==null?[]:Ze(n).filter(t=>t.kind==="humidity_pack"&&t.rh===e).sort((t,i)=>i.count-t.count||t.name.localeCompare(i.name))}var Lg=["cabinet","desktop","tupperdor","coolerdor","walk_in","other"],Ag=["door","opening","window"],Mg=["none","boveda_62","boveda_65","boveda_69","boveda_72","beads","active"],th=()=>({name:"",type:"cabinet",capacity:null,shelves:[],compartments:{},humidity_entity:null,temperature_entity:null,target_humidity_min:65,target_humidity_max:72,out_of_range_minutes:30,door_entity:null,door_open_minutes:5,humidification:"none",humidification_changed_on:null,humidification_interval_days:60,notes:"",photo_ids:[],archived:!1}),Os=class extends w{constructor(){super(...arguments);this._error="";this._busy=!1;this._comps=[];this._take={on:!1,count:1,supplyId:""};this.addShelf=()=>{this._comps=[...this._comps,[]],this.set("shelves",[...this._v.shelves,""])};this.save=async()=>{let e=[],t={};this._v.shelves.forEach((s,o)=>{let c=s.trim();if(!c)return;e.push(c);let d=(this._comps[o]??[]).map(u=>u.trim()).filter(Boolean);d.length&&(t[c]=d)});let i={...this._v,shelves:e,compartments:t};if(!i.name.trim())return void(this._error=r("humidorForm.nameMissing"));this._busy=!0,this._error="";try{let s=this._take.on?this.takeOffer():void 0,o=this.humidorId;o?await P.update(this.hass,"humidor",o,i):o=(await P.create(this.hass,"humidor",i)).id,s&&await ut.take(this.hass,s.supply.id,this._take.count,o),U(this)}catch(s){this._error=y(s)}finally{this._busy=!1}};this.deleteHumidor=async()=>{if(!(!this.humidorId||!confirm(r("humidorForm.confirmDelete",{name:this._v.name})))){this._busy=!0;try{await P.remove(this.hass,"humidor",this.humidorId),U(this)}catch(e){this._error=y(e)}finally{this._busy=!1}}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},humidorId:{attribute:!1},_v:{state:!0},_error:{state:!0},_busy:{state:!0},_comps:{state:!0},_take:{state:!0}}}connectedCallback(){if(super.connectedCallback(),this._v)return;let e=this.humidorId?this.index.humidors.get(this.humidorId):void 0;if(e){let{id:t,created_at:i,updated_at:s,humidification_packs:o,...c}=e;this._take={...this._take,count:e.humidification_packs??1},this._v={...th(),...c,shelves:[...e.shelves],compartments:{...e.compartments??{}},photo_ids:[...e.photo_ids??[]]},this._comps=e.shelves.map(d=>[...e.compartments?.[d]??[]])}else this._v=th()}set(e,t){this._v={...this._v,[e]:t}}sensors(e){return Object.values(this.hass.states).filter(t=>t.entity_id.startsWith("sensor.")&&t.attributes.device_class===e).filter(t=>this.hass.entities?.[t.entity_id]?.platform!=="vitola").map(t=>({id:t.entity_id,name:t.attributes.friendly_name||t.entity_id})).sort((t,i)=>t.name.localeCompare(i.name))}entitySelect(e,t,i){let s=this._v[e],o=this.sensors(i);return s&&!o.some(c=>c.id===s)&&o.unshift({id:s,name:s}),l`<label class="field wide">
      ${t}
      <select @change=${c=>this.set(e,c.target.value||null)}>
        <option value="" ?selected=${!s}>${r("common.none")}</option>
        ${o.map(c=>l`<option value=${c.id} ?selected=${c.id===s}>${c.name}</option>`)}
      </select>
    </label>`}number(e,t,i=""){let s=this._v[e];return l`<label class="field">
      ${t}
      <input
        type="number"
        inputmode="decimal"
        min="0"
        placeholder=${i}
        .value=${s==null?"":String(s)}
        @input=${o=>{let c=o.target.value;this.set(e,c===""?e==="capacity"?null:0:Number(c))}}
      />
    </label>`}render(){let e=this._v,t=!!this.humidorId;return l`
      <div class="card">
        <div class="fields">
          <label class="field">
            ${r("humidorForm.name")}
            <input .value=${e.name} placeholder=${r("humidorForm.namePlaceholder")} @input=${i=>this.set("name",i.target.value)} />
          </label>
          <label class="field">
            ${r("humidorForm.type")}
            <select @change=${i=>this.set("type",i.target.value)}>
              ${Lg.map(i=>l`<option value=${i} ?selected=${i===e.type}>${I("humidorType",i)}</option>`)}
            </select>
          </label>
          ${this.number("capacity",r("humidorForm.capacity"),r("humidorForm.optional"))}
        </div>
      </div>

      <div class="card">
        <h3>${r("humidorForm.photos")}</h3>
        <vitola-photos
          .hass=${this.hass}
          .photoIds=${e.photo_ids}
          kind="humidor"
          editable
          @photos-changed=${i=>this.set("photo_ids",i.detail)}
        ></vitola-photos>
        <p class="muted">${r("humidorForm.photosHelp")}</p>
      </div>

      <div class="card">
        <h3>${r("humidorForm.climate")}</h3>
        <div class="fields">
          ${this.entitySelect("humidity_entity",r("humidorForm.humiditySensor"),"humidity")}
          ${this.entitySelect("temperature_entity",r("humidorForm.temperatureSensor"),"temperature")}
          ${this.number("target_humidity_min",r("humidorForm.targetMin"))} ${this.number("target_humidity_max",r("humidorForm.targetMax"))}
          ${this.number("out_of_range_minutes",r("humidorForm.alertAfter"))}
        </div>
        <p class="muted">${r("humidorForm.alertHelp")}</p>
      </div>

      ${this.renderDoor()}

      <div class="card">
        <h3>${r("humidorForm.shelves")}</h3>
        ${e.shelves.map((i,s)=>l`<div class="shelf">
            <div class="row">
              <input
                class="grow"
                .value=${i}
                placeholder=${r("humidorForm.shelfName")}
                @input=${o=>{let c=[...e.shelves];c[s]=o.target.value,this.set("shelves",c)}}
              />
              <button class="link" ?disabled=${s===0} aria-label=${r("humidorForm.moveUp")} @click=${()=>this.moveShelf(s,-1)}>↑</button>
              <button class="link danger" aria-label=${r("humidorForm.removeShelf")} @click=${()=>this.removeShelf(s)}>✕</button>
            </div>
            ${(this._comps[s]??[]).map((o,c)=>l`<div class="row compartment">
                <span class="muted" aria-hidden="true">›</span>
                <input
                  class="grow"
                  .value=${o}
                  placeholder=${r("humidorForm.compartmentName")}
                  @input=${d=>this.setComp(s,c,d.target.value)}
                />
                <button class="link" ?disabled=${c===0} aria-label=${r("humidorForm.moveUp")} @click=${()=>this.moveComp(s,c)}>↑</button>
                <button class="link danger" aria-label=${r("humidorForm.removeCompartment")} @click=${()=>this.removeComp(s,c)}>✕</button>
              </div>`)}
            <button class="link compartment-add" @click=${()=>this.addComp(s)}>${r("humidorForm.addCompartment")}</button>
          </div>`)}
        <button class="link" @click=${this.addShelf}>${r("humidorForm.addShelf")}</button>
      </div>

      <div class="card">
        <h3>${r("humidorForm.humidification")}</h3>
        <div class="fields">
          <label class="field">
            ${r("humidorForm.kind")}
            <select @change=${i=>this.set("humidification",i.target.value)}>
              ${Mg.map(i=>l`<option value=${i} ?selected=${i===e.humidification}>${I("humidification",i)}</option>`)}
            </select>
          </label>
          ${e.humidification!=="none"&&e.humidification!=="active"?l`<label class="field">
                ${r("humidorForm.lastChanged")}
                <input
                  type="date"
                  .value=${e.humidification_changed_on??""}
                  @input=${i=>this.set("humidification_changed_on",i.target.value||null)}
                />
              </label>
              <div class="field">
                &nbsp;
                <button @click=${()=>this.set("humidification_changed_on",At())}>${r("humidorForm.changedToday")}</button>
              </div>
              <label class="field">
                ${r("humidorForm.changeEvery")}
                <input
                  type="number"
                  min="1"
                  max="3650"
                  .value=${String(e.humidification_interval_days??60)}
                  @input=${i=>{let s=parseInt(i.target.value,10);s>=1&&this.set("humidification_interval_days",s)}}
                />
              </label>`:h}
        </div>
        ${this.renderTake()}
        <label class="field">
          ${r("humidorForm.notes")}
          <textarea .value=${e.notes} @input=${i=>this.set("notes",i.target.value)}></textarea>
        </label>
      </div>

      ${this._error?l`<div class="error-box">${this._error}</div>`:h}
      <div class="actions">
        ${t?l`<button class="danger" ?disabled=${this._busy} @click=${this.deleteHumidor}>${r("common.delete")}</button>`:h}
        <span class="grow"></span>
        <button @click=${()=>U(this)}>${r("common.cancel")}</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>${t?r("common.save"):r("humidors.add")}</button>
      </div>
    `}renderDoor(){let e=this._v.door_entity??null,t=Object.values(this.hass.states).filter(i=>i.entity_id.startsWith("binary_sensor.")&&Ag.includes(i.attributes.device_class)).map(i=>({id:i.entity_id,name:i.attributes.friendly_name||i.entity_id})).sort((i,s)=>i.name.localeCompare(s.name));return e&&!t.some(i=>i.id===e)&&t.unshift({id:e,name:e}),l`<div class="card">
      <h3>${r("door.title")}</h3>
      <div class="fields">
        <label class="field wide">
          ${r("door.sensor")}
          <select @change=${i=>this.set("door_entity",i.target.value||null)}>
            <option value="" ?selected=${!e}>${r("common.none")}</option>
            ${t.map(i=>l`<option value=${i.id} ?selected=${i.id===e}>${i.name}</option>`)}
          </select>
        </label>
        ${e?l`<label class="field">
              ${r("door.leftOpenAfter")}
              <input
                type="number"
                inputmode="numeric"
                min="1"
                max="1440"
                .value=${String(this._v.door_open_minutes??5)}
                @input=${i=>{let s=parseInt(i.target.value,10);s>=1&&this.set("door_open_minutes",Math.min(s,1440))}}
              />
            </label>`:h}
      </div>
      <p class="muted">${r("door.help")}</p>
    </div>`}takeOffer(){let e=this._v,t=this.humidorId?this.index.humidors.get(this.humidorId)?.humidification_changed_on:null;if(!e.humidification_changed_on||e.humidification_changed_on===t)return;let i=eh(this.index,e.humidification);if(!i.length)return;let s=i.find(o=>o.id===this._take.supplyId)??i[0];return{packs:i,supply:s}}renderTake(){let e=this.takeOffer();if(!e)return h;let t=this._take;return l`<div class="take">
      <label class="check">
        <input type="checkbox" .checked=${t.on} @change=${i=>this._take={...t,on:i.target.checked}} />
        ${r("humidorForm.takePacks")}
      </label>
      <div class="fields">
        <label class="field">
          ${r("humidorForm.takeCount")}
          <input
            type="number"
            inputmode="numeric"
            min="1"
            .value=${String(t.count)}
            @input=${i=>{let s=parseInt(i.target.value,10);s>=1&&(this._take={...t,count:s,on:!0})}}
          />
        </label>
        <label class="field wide">
          ${r("humidorForm.takeFrom")}
          <select @change=${i=>this._take={...t,supplyId:i.target.value}}>
            ${e.packs.map(i=>l`<option value=${i.id} ?selected=${i.id===e.supply.id}>${i.name} (${r("humidorForm.takeLeft",{left:St(i)})})</option>`)}
          </select>
        </label>
      </div>
      <p class="muted">
        ${e.supply.count===0?r("humidorForm.takeNone"):t.count>e.supply.count?r("humidorForm.takeMore",{left:St(e.supply)}):r("humidorForm.takeHelp")}
      </p>
    </div>`}moveShelf(e,t){let i=[...this._v.shelves];[i[e+t],i[e]]=[i[e],i[e+t]];let s=[...this._comps];[s[e+t],s[e]]=[s[e]??[],s[e+t]??[]],this._comps=s,this.set("shelves",i)}removeShelf(e){this._comps=this._comps.filter((t,i)=>i!==e),this.set("shelves",this._v.shelves.filter((t,i)=>i!==e))}setComps(e,t){let i=[...this._comps];for(;i.length<=e;)i.push([]);i[e]=t,this._comps=i}addComp(e){this.setComps(e,[...this._comps[e]??[],""])}setComp(e,t,i){this.setComps(e,(this._comps[e]??[]).map((s,o)=>o===t?i:s))}moveComp(e,t){let i=[...this._comps[e]??[]];[i[t-1],i[t]]=[i[t],i[t-1]],this.setComps(e,i)}removeComp(e,t){this.setComps(e,(this._comps[e]??[]).filter((i,s)=>s!==t))}static{this.styles=[T,k`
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
    `]}};x("vitola-humidor-form",Os);function Ds(n,a,e){let t=parseFloat(n??"");if(isNaN(t))return t;let i=Math.round((t+(a??0))*100)/100;return e?Math.min(Math.max(i,0),100):i}var rh=n=>[...n.values()].sort((a,e)=>a.name.localeCompare(e.name));function ih(n,a){let e=new Map;for(let t of[...a.shelves,""]){let i=new Map([["",new Map]]);for(let s of lr(a,t))i.set(s,new Map);e.set(t,i)}for(let t of n.holdingsIn(a.id)){let i=n.cigarOf(t);if(!i)continue;let s=e.get(t.shelf??"")??e.get(""),o=s.get(t.compartment??"")??s.get(""),c=o.get(i.id)??{cigarId:i.id,name:_(i),count:0,aging:null};c.count+=t.quantity;let d=n.purchases.get(t.purchase_id);c.aging=jr([c.aging,d?ce(d):null]),o.set(i.id,c)}return[...e.entries()].filter(([t,i])=>t!==""||i.get("").size).map(([t,i])=>({name:t,loose:rh(i.get("")),compartments:[...i.entries()].filter(([s])=>s!=="").map(([s,o])=>({name:s,lines:rh(o)}))}))}var sh=(n,a)=>n.holdingsIn(a.id).reduce((e,t)=>e+t.quantity,0);function ah(n,a){if(!a.humidity_entity)return null;let e=Ds(n[a.humidity_entity]?.state,a.humidity_offset,!0);return{value:e,out:!isNaN(e)&&(e<a.target_humidity_min||e>a.target_humidity_max)}}function nh(n,a){if(!a.temperature_entity)return null;let e=n[a.temperature_entity];return{value:Ds(e?.state,a.temperature_offset,!1),unit:e?.attributes.unit_of_measurement??""}}var Bs=class extends w{constructor(){super(...arguments);this._open=!1;this._busy=!1;this._error=""}static{this.properties={hass:{attribute:!1},index:{attribute:!1},humidor:{attribute:!1},_open:{state:!0},_busy:{state:!0},_error:{state:!0}}}render(){let e=this.humidor,t=ni(this.index,e.id),i=Uu(this.index,e.id);return l`
      <div class="row bar">
        <span class="muted grow">
          ${t?r("count.openSince",{ago:ct(this.hass,t.started_at)}):i?i.shelf?r("count.lastCountedShelf",{ago:ct(this.hass,i.applied_at),shelf:i.shelf}):r("count.lastCounted",{ago:ct(this.hass,i.applied_at)}):r("count.neverCounted")}
        </span>
        ${t?l`<button class="primary" @click=${()=>v(this,{view:"count",id:t.id})}>${r("count.resumeCount")}</button>`:l`<button aria-expanded=${this._open?"true":"false"} @click=${()=>this._open=!this._open}>${r("count.count")}</button>`}
      </div>
      ${this._open&&!t?l`<div class="sheet" role="menu">
            <p class="muted">${r("count.startIntro")}</p>
            <button class="choice" role="menuitem" ?disabled=${this._busy} @click=${()=>this.start(null)}>
              ${r("count.wholeHumidor")}
            </button>
            ${e.shelves.map(s=>l`<button class="choice" role="menuitem" ?disabled=${this._busy} @click=${()=>this.start(s)}>
                ${r("count.shelfScope",{shelf:s})}
              </button>`)}
            ${i||this.index.data.counts?.some(s=>s.humidor_id===e.id&&s.status!=="open")?l`<button class="link" @click=${()=>v(this,{view:"count-history",humidorId:e.id})}>
                  ${r("count.pastCounts")}
                </button>`:h}
            ${this._error?l`<div class="error-box">${this._error}</div>`:h}
          </div>`:h}
      ${t?l`<div class="muted small">${dt(t)} · ${r("count.openProgress",{done:t.rows.filter(s=>s.counted!=null).length,total:t.rows.length})}</div>`:h}
    `}async start(e){this._busy=!0,this._error="";try{let{count:t}=await be.start(this.hass,this.humidor.id,e);v(this,{view:"count",id:t.id})}catch(t){this._error=y(t)}finally{this._busy=!1}}static{this.styles=[T,k`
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
    `]}};x("vitola-count-start",Bs);var oh=["past","closing","ready"],js=class extends w{constructor(){super(...arguments);this._climate=new Map;this._reordering=!1;this._pending=null;this._error="";this._mode="all"}static{this.properties={hass:{attribute:!1},index:{attribute:!1},humidorId:{attribute:!1},shelf:{attribute:!1},_climate:{state:!0},_mode:{state:!0},_reordering:{state:!0},_pending:{state:!0},_error:{state:!0}}}willUpdate(e){if(e.has("index")){this._pending=null;for(let t of this.index.data.humidors){if(t.archived||!t.humidity_entity)continue;let i=[t.humidity_entity,t.target_humidity_min,t.target_humidity_max,t.calibrations?.length??0].join("|");this._climate.get(t.id)?.key!==i&&(this._climate.set(t.id,{key:i,line:""}),Ot.history(this.hass,t.id,"7d",!1).then(s=>{this._climate=new Map(this._climate).set(t.id,{key:i,line:Qc(s)})}).catch(()=>{}))}}}firstUpdated(){this.renderRoot.querySelector(".marked")?.scrollIntoView({block:"center"})}render(){if(this.humidorId)return this.renderOne(this.humidorId);let e={...this.index.settings,...this._pending},t=Ar(this.index.data.humidors.filter(p=>!p.archived),e);if(!t.length)return l`<div class="card empty">
        <h2>${r("humidors.emptyTitle")}</h2>
        <p class="muted">${r("humidors.emptyText")}</p>
        ${this.index.readOnly?h:l`<button class="primary" @click=${()=>v(this,{view:"humidor-form"})}>${r("humidors.add")}</button>`}
      </div>`;let i=this.index.data.holdings.reduce((p,m)=>p+m.quantity,0),s=this.index.data.holdings.filter(p=>{let m=this.index.purchases.get(p.purchase_id);return m&&au(ce(m))}),o=this.index.data.holdings.some(p=>{let m=this.index.purchases.get(p.purchase_id);return m?.aging_goal||m&&Ne(m)}),c=s.reduce((p,m)=>p+m.quantity,0),d=this.index.data.holdings.some(p=>p.quantity>0&&this.index.cigarOf(p)?.published_rating!=null),u=this._mode==="rating"&&!d?"all":this._mode;return l`
      <div class="row summary">
        <span class="muted grow">${r("humidors.summary",{sticks:i,count:t.length})}</span>
        ${i?l`<button class="link" @click=${()=>v(this,{view:"print"})}>${r("humidors.printList")}</button>`:h}
        ${this.renderSuppliesLink()}
        ${this.index.readOnly?h:l`<button class="link" @click=${()=>v(this,{view:"humidor-form"})}>${r("humidors.add")}</button>`}
      </div>
      ${i?l`<button class="pick" @click=${()=>v(this,{view:"pick"})}>${r("humidors.pick")}</button>`:h}
      ${o||d||u==="ready"?l`<div class="segmented filter" role="group" aria-label=${r("humidors.filterLabel")}>
            <button aria-pressed=${String(u==="all")} @click=${()=>this._mode="all"}>${r("humidors.all")}</button>
            ${o||u==="ready"?l`<button aria-pressed=${String(u==="ready")} @click=${()=>this._mode="ready"}>
                  ${c?r("humidors.readyCount",{count:c}):r("humidors.ready")}
                </button>`:h}
            ${d?l`<button aria-pressed=${String(u==="rating")} @click=${()=>this._mode="rating"}>${r("humidors.byRating")}</button>`:h}
          </div>`:h}
      ${u!=="all"||this.index.readOnly?h:this.renderSort(t,e.humidor_sort??"custom")}
      ${this._error?l`<div class="error-box">${this._error}</div>`:h}
      ${u==="ready"?this.renderReady(s):u==="rating"?this.renderRated():this._reordering?this.renderReorder(t):t.map(p=>this.renderHumidor(p))}
    `}async saveOrder(e){this._error="",this._pending={...this._pending,...e};try{await P.settings(this.hass,e)}catch(t){this._pending=null,this._error=y(t)}}renderSort(e,t){if(e.length<2)return h;let i=["custom","name","size"].map(s=>[s,I("humidorSort",s)]);return l`<div class="row sort">
      <span class="muted">${r("humidors.sortLabel")}</span>
      <div class="segmented grow" role="group" aria-label=${r("humidors.sortAria")}>
        ${i.map(([s,o])=>l`<button
            type="button"
            aria-pressed=${String(t===s)}
            @click=${()=>{this._reordering=!1,t!==s&&this.saveOrder({humidor_sort:s})}}
          >
            ${o}
          </button>`)}
      </div>
      ${t==="custom"?l`<button class="link" @click=${()=>this._reordering=!this._reordering}>
            ${this._reordering?r("common.done"):r("humidors.reorder")}
          </button>`:h}
    </div>`}renderReorder(e){let t=(i,s)=>this.saveOrder({humidor_order:qc(e,i.id,s)});return l`<div class="card">
      <p class="muted">${r("humidors.reorderHelp")}</p>
      ${e.map((i,s)=>l`<div class="reorder-line">
          <span class="grow">${i.name}</span>
          <button
            type="button"
            class="link"
            aria-label=${r("humidors.moveUp",{name:i.name})}
            ?disabled=${s===0}
            @click=${()=>t(i,-1)}
          >
            ${r("humidors.up")}
          </button>
          <button
            type="button"
            class="link"
            aria-label=${r("humidors.moveDown",{name:i.name})}
            ?disabled=${s===e.length-1}
            @click=${()=>t(i,1)}
          >
            ${r("humidors.down")}
          </button>
        </div>`)}
      <div class="actions">
        <button class="primary" @click=${()=>this._reordering=!1}>${r("common.done")}</button>
      </div>
    </div>`}renderReady(e){if(!e.length)return l`<div class="card"><p class="muted">${r("humidors.readyEmpty")}</p></div>`;let t=e.map(s=>({h:s,p:this.index.purchases.get(s.purchase_id),cigar:this.index.cigarOf(s)})).sort((s,o)=>oh.indexOf(ce(s.p))-oh.indexOf(ce(o.p))||(Ne(s.p)??"").localeCompare(Ne(o.p)??"")||(Ge(s.p)??"").localeCompare(Ge(o.p)??"")||_(s.cigar).localeCompare(_(o.cigar))),i=t.some(({cigar:s})=>de(s));return l`<div class="card">
      ${t.map(({h:s,p:o,cigar:c})=>{let u=[this.index.humidors.get(s.humidor_id)?.name,s.shelf,s.compartment].filter(Boolean).join(" \xB7 "),p=de(c);return l`<div
          class="line"
          role="button"
          tabindex="0"
          @click=${()=>v(this,{view:"cigar",id:o.cigar_id})}
          @keydown=${m=>m.key==="Enter"&&v(this,{view:"cigar",id:o.cigar_id})}
        >
          ${i?p?l`<vitola-photo class="thumb" .hass=${this.hass} .photoId=${p}></vitola-photo>`:l`<span class="thumb"></span>`:h}
          <span class="grow">
            ${_(c)} ${ce(o)==="ready"?h:Se(ce(o))}
            <span class="muted sub">${[u,Ge(o)?r("humidors.readySince",{date:j(this.hass,Ge(o))}):"",Ne(o)?r(ce(o)==="past"?"aging.windowEnded":"aging.smokeBy",{date:j(this.hass,Ne(o))}):""].filter(Boolean).join(" \xB7 ")}</span>
          </span>
          ${this.badges(c)}
          <span class="count">${s.quantity}</span>
        </div>`})}
    </div>`}renderRated(){let e=new Map;for(let d of this.index.data.holdings){let u=this.index.cigarOf(d);if(!u||d.quantity<=0)continue;let p=e.get(u.id)??{cigar:u,sticks:0,where:[]};p.sticks+=d.quantity;let m=[this.index.humidors.get(d.humidor_id)?.name,d.shelf].filter(Boolean).join(" \xB7 ");m&&!p.where.includes(m)&&p.where.push(m),e.set(u.id,p)}let t=[...e.values()],i=t.filter(d=>d.cigar.published_rating!=null).sort((d,u)=>Hr(d.cigar,u.cigar)||_(d.cigar).localeCompare(_(u.cigar))),s=t.length-i.length,o=i.some(({cigar:d})=>de(d)),c=d=>v(this,{view:"cigar",id:d});return l`<div class="card">
      ${i.map(({cigar:d,sticks:u,where:p})=>{let m=de(d),g=p.length>2?[...p.slice(0,2),"\u2026"]:p;return l`<div
          class="line"
          role="button"
          tabindex="0"
          @click=${()=>c(d.id)}
          @keydown=${f=>f.key==="Enter"&&c(d.id)}
        >
          ${o?m?l`<vitola-photo class="thumb" .hass=${this.hass} .photoId=${m}></vitola-photo>`:l`<span class="thumb"></span>`:h}
          <span class="grow">
            ${_(d)}
            <span class="muted sub">${g.join(", ")}</span>
          </span>
          ${this.badges(d)}
          <span class="count">${u}</span>
        </div>`})}
      ${s?l`<p class="muted unrated">${r("humidors.unrated",{count:s})}</p>`:h}
    </div>`}renderOne(e){let t=this.index.humidors.get(e);if(!t)return tt(this,r("humidors.goneTitle"),r("humidors.goneText"));let i=this.shelf!=null&&!t.shelves.includes(this.shelf);return l`
      <div class="row summary">
        <span class="muted grow">${t.archived?r("humidors.archived"):""}</span>
        <button class="link" @click=${()=>v(this,{view:"humidors"},!0)}>${r("humidors.allHumidors")}</button>
      </div>
      ${i?l`<div class="card notice">
            ${r("humidors.missingShelf",{humidor:t.name,shelf:this.shelf})}
          </div>`:h}
      ${this.renderHumidor(t)}
    `}renderSuppliesLink(){let e=Ze(this.index).filter(fr).length;return l`<button class="link" @click=${()=>v(this,{view:"supplies"})}>
      ${e?r("humidors.suppliesLow",{count:e}):r("humidors.supplies")}
    </button>`}renderHumidor(e){let t=sh(this.index,e),i=e.photo_ids?.[0];return l`<div class="card">
      <div class="row">
        ${i?l`<vitola-photo class="cover" .hass=${this.hass} .photoId=${i}></vitola-photo>`:h}
        <div class="grow">
          <h2>${e.name}</h2>
          ${I("humidorType",e.type).toLowerCase()!==e.name.toLowerCase()?l`<span class="muted">${I("humidorType",e.type)}</span>`:h}
        </div>
        <button class="link" @click=${()=>v(this,{view:"labels",humidorId:e.id})}>${r("humidors.labels")}</button>
        ${this.index.readOnly?h:l`<button class="link" @click=${()=>v(this,{view:"humidor-form",id:e.id})}>${r("common.edit")}</button>`}
      </div>
      <div class="stats">
        ${this.renderHumidity(e)} ${this.renderTemperature(e)}
        <div class="stat">
          <span class="value">${t}${e.capacity?l`<small> / ${e.capacity}</small>`:h}</span>
          <span class="muted">${r("humidors.sticksStat")}</span>
        </div>
        ${zu(this.hass.states,e)?l`<span class="door-open">${r("door.cardOpen")}</span>`:h}
      </div>
      ${e.humidification_low?l`<p class="bad small low">${Fr(e)}</p>`:h}
      ${e.humidity_entity||e.temperature_entity||e.door_entity?l`<div class="row climate">
            <span class="muted grow">${this._climate.get(e.id)?.line??""}</span>
            <button class="link" @click=${()=>v(this,{view:"climate",id:e.id})}>${r("humidors.climate")}</button>
          </div>`:h}
      ${this.index.readOnly?h:l`<vitola-count-start .hass=${this.hass} .index=${this.index} .humidor=${e}></vitola-count-start>`}
      ${ih(this.index,e).map(s=>l`
          ${e.shelves.length?l`<h3 class=${this.humidorId&&this.shelf!=null&&s.name===this.shelf?"marked":""}>${s.name||r("humidors.noShelf")}</h3>`:h}
          ${s.loose.length||!s.compartments.length?this.renderLines(s.loose):h}
          ${s.compartments.map(o=>l`<div class="compartment">
              <h4>${o.name}</h4>
              ${this.renderLines(o.lines)}
            </div>`)}
        `)}
      ${this.index.readOnly?h:l`<div class="actions">
            <button @click=${()=>v(this,{view:"purchase",humidorId:e.id})}>${r("humidors.addHere")}</button>
          </div>`}
    </div>`}badges(e){return e?Bt(this.index.settings,{cigar:e,yours:this.index.averageScore(this.index.reviewsOf(e.id))}):h}renderLines(e){if(!e.length)return l`<div class="muted empty-shelf">${r("humidors.emptyShelf")}</div>`;let t=s=>de(this.index.cigars.get(s.cigarId)),i=e.some(t);return e.map(s=>l`<div
          class="line"
          role="button"
          tabindex="0"
          @click=${()=>v(this,{view:"cigar",id:s.cigarId})}
          @keydown=${o=>o.key==="Enter"&&v(this,{view:"cigar",id:s.cigarId})}
        >
          ${i?t(s)?l`<vitola-photo class="thumb" .hass=${this.hass} .photoId=${t(s)}></vitola-photo>`:l`<span class="thumb"></span>`:h}
          <span class="grow">${s.name} ${Se(s.aging)}</span>${this.badges(this.index.cigars.get(s.cigarId))}<span class="count">${s.count}</span>
        </div>`)}renderHumidity(e){let t=ah(this.hass.states,e);if(!t)return h;let{value:i,out:s}=t;return l`<div class="stat">
      <span class="value ${s?"bad":""}">${isNaN(i)?"\u2014":`${Math.round(i)}%`}</span>
      <span class="muted">${r("humidors.humidityStat",{min:e.target_humidity_min,max:e.target_humidity_max})}</span>
    </div>`}renderTemperature(e){let t=nh(this.hass.states,e);if(!t)return h;let{value:i,unit:s}=t;return l`<div class="stat">
      <span class="value">${isNaN(i)?"\u2014":`${Math.round(i*10)/10}${s}`}</span>
      <span class="muted">${r("humidors.temperatureStat")}</span>
    </div>`}static{this.styles=[T,at,k`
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
    `]}};x("vitola-humidors-view",js);function lh(n,a){return new Intl.DateTimeFormat("en-CA",{timeZone:n.config.time_zone}).format(new Date(a))}var qs=class extends w{constructor(){super(...arguments);this._step="pick";this._error="";this._sent=0;this._total=0;this._cigars={};this._boxes={};this._ticks={};this._currency=""}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_step:{state:!0},_error:{state:!0},_sent:{state:!0},_total:{state:!0},_preview:{state:!0},_cigars:{state:!0},_boxes:{state:!0},_ticks:{state:!0},_currency:{state:!0},_result:{state:!0}}}disconnectedCallback(){super.disconnectedCallback(),this._session&&this._step!=="done"&&P.importCancel(this.hass,this._session).catch(()=>{})}async pick(e){let t=e.target,i=[...t.files??[]];if(t.value="",!!i.length){this._error="",this._step="upload",this._total=i.reduce((s,o)=>s+o.size,0),this._sent=0;try{this._session&&await P.importCancel(this.hass,this._session).catch(()=>{}),this._session=(await P.importStart(this.hass)).session;let s=0;for(let o of i)await P.importFile(this.hass,this._session,o,c=>this._sent=s+c),s+=o.size;this.start(await P.importPreview(this.hass,this._session))}catch(s){this._error=y(s),this._step="pick"}}}start(e){this._preview=e,this._currency=this.index.data.currency,this._cigars=Object.fromEntries(e.cigars.map(t=>[t.key,{cigarId:t.match,brand:t.brand,line:t.line,vitolaName:t.vitola_name,shape:t.shape}])),this._boxes=Object.fromEntries(e.boxes.map(t=>[t.key,{humidorId:t.match,shelf:null}])),this._ticks={},this._step="preview"}stockReason(e){if(e.quantity<1)return r("importer.noneLeft");let t=this._cigars[e.cigar]?.cigarId;return t&&this.index.stock(t)>0?r("importer.alreadyStock",{cigar:_(this.index.cigars.get(t))}):""}smokeReason(e){let t=this._cigars[e.cigar]?.cigarId;if(!t||!e.smoked_at)return"";let i=lh(this.hass,e.smoked_at);return this.index.reviewsOf(t).some(o=>o.started_at&&lh(this.hass,o.started_at)===i)?r("importer.alreadyReview"):""}ticked(e,t,i=!1){return i?!1:this._ticks[e]??!t}get chosen(){let e=this._preview,t=e.stock.filter(c=>this.ticked(c.key,this.stockReason(c),c.quantity<1)),i=e.smokes.filter(c=>this.ticked(c.key,this.smokeReason(c))),s=new Set([...t.map(c=>c.cigar),...i.map(c=>c.cigar)]),o=new Set(t.map(c=>c.box??""));return{stock:t,smokes:i,cigarKeys:s,boxKeys:o}}cigarFills(e,t){let i=this.index.cigars.get(t);if(!i)return[];let s=[];return!i.shape&&e.shape&&e.shape!=="other"&&s.push(r("importer.fillShape",{value:I("shape",e.shape)})),!i.vitola_name&&e.vitola_name&&s.push(r("importer.fillVitolaName",{value:e.vitola_name})),i.length_mm==null&&e.length_mm&&s.push(r("importer.fillLength",{value:Ue(this.hass,e.length_mm)})),i.ring_gauge==null&&e.ring_gauge&&s.push(r("importer.fillRing",{value:e.ring_gauge})),!i.strength&&e.strength&&s.push(r("importer.fillStrength",{value:I("strength",e.strength)})),!i.photo_ids.length&&!i.band_photo_id&&e.has_photo&&s.push(r("importer.fillPhoto")),s}async commit(){let{stock:e,smokes:t,cigarKeys:i,boxKeys:s}=this.chosen,o={currency:this._currency||null,boxes:Object.fromEntries([...s].map(c=>[c,{humidor_id:this._boxes[c]?.humidorId??null,shelf:this._boxes[c]?.shelf??null}])),cigars:Object.fromEntries([...i].map(c=>{let d=this._cigars[c];return[c,d.cigarId?{cigar_id:d.cigarId}:{brand:d.brand.trim(),line:d.line.trim(),vitola_name:d.vitolaName.trim(),shape:d.shape}]})),stock:e.map(c=>c.key),smokes:t.map(c=>c.key)};this._error="",this._step="saving";try{this._result=await P.importCommit(this.hass,this._session,o),this._step="done"}catch(c){this._error=y(c),this._step="preview"}}async undo(){if(this._result){this._error="";try{await P.importUndo(this.hass,this._result.id),v(this,{view:"settings"},!0)}catch(e){this._error=y(e)}}}render(){let e=this._error?l`<div class="error-box">${this._error}</div>`:h;switch(this._step){case"pick":return l`${e}${this.renderPick()}`;case"upload":{let t=this._total?Math.round(this._sent/this._total*100):0;return l`<div class="card"><p>${r("importer.sending",{pct:t})}</p><progress max="100" value=${t}></progress></div>`}case"preview":case"saving":return l`${e}${this.renderPreview()}`;case"done":return l`${e}${this.renderDone()}`}}renderPick(){return l`<div class="card">
      <h3>${r("importer.pickTitle")}</h3>
      <p>
        ${r("importer.pickBefore")}
        <strong>${r("importer.pickAll")}</strong> ${r("importer.pickMiddle")}
        (<code>humidor-backup-…json</code>)${r("importer.pickAfter")}
      </p>
      <p class="muted">${r("importer.pickNote")}</p>
      <label class="pick">
        <input type="file" multiple accept=".json,.zip,application/json,application/zip" @change=${this.pick} />
        <span class="button primary">${r("importer.chooseFiles")}</span>
      </label>
    </div>`}renderPreview(){let e=this._preview,{stock:t,smokes:i,cigarKeys:s,boxKeys:o}=this.chosen,c=[...s].filter(f=>!this._cigars[f].cigarId).length,d=t.reduce((f,b)=>f+b.quantity,0),u=[...s].some(f=>!this._cigars[f].cigarId&&!this._cigars[f].brand.trim()),p=this._step==="saving",m=this.index.shownHumidors(),g=[...this.index.cigars.values()].sort((f,b)=>_(f).localeCompare(_(b)));return l`
      ${o.size?l`<div class="card">
            <h3>${r("importer.humidorsTitle")}</h3>
            <p class="muted">${r("importer.humidorsText")}</p>
            ${e.boxes.filter(f=>o.has(f.key)).map(f=>{let b=this._boxes[f.key],A=b.humidorId?this.index.humidors.get(b.humidorId):void 0;return l`<div class="item">
                  <div class="row"><strong class="grow">${f.name}</strong><span class="muted">${f.size?r("importer.boxSize",{count:f.size}):""}</span></div>
                  <div class="fields">
                    <label class="field">
                      ${r("importer.goesTo")}
                      <select @change=${L=>this.setBox(f.key,{humidorId:L.target.value||null,shelf:null})}>
                        <option value="" ?selected=${!b.humidorId}>${r("importer.newHumidor",{name:f.name})}</option>
                        ${m.map(L=>l`<option value=${L.id} ?selected=${L.id===b.humidorId}>${L.name}</option>`)}
                      </select>
                    </label>
                    ${A?.shelves.length?l`<label class="field">
                          ${r("importer.shelf")}
                          <select @change=${L=>this.setBox(f.key,{...b,shelf:L.target.value||null})}>
                            <option value="" ?selected=${!b.shelf}>${r("importer.noShelf")}</option>
                            ${A.shelves.map(L=>l`<option value=${L} ?selected=${L===b.shelf}>${L}</option>`)}
                          </select>
                        </label>`:h}
                  </div>
                  ${A&&A.capacity==null&&f.size?l`<p class="muted fill">${r("importer.fillsIn",{list:r("importer.fillCapacity",{value:f.size})})}</p>`:h}
                </div>`})}
          </div>`:h}

      <div class="card">
        <h3>${r("importer.cigarsTitle")}</h3>
        <p class="muted">${r("importer.cigarsText")}</p>
        ${e.cigars.filter(f=>s.has(f.key)).map(f=>{let b=this._cigars[f.key],A=b.cigarId?this.cigarFills(f,b.cigarId):[];return l`<div class="item">
              <div class="row"><strong class="grow">${f.name}</strong></div>
              <div class="fields">
                <label class="field wide">
                  ${r("importer.cigar")}
                  <select @change=${L=>this.setCigar(f.key,{cigarId:L.target.value||null})}>
                    <option value="" ?selected=${!b.cigarId}>${r("importer.newCigar")}</option>
                    ${g.map(L=>l`<option value=${L.id} ?selected=${L.id===b.cigarId}>${_(L)}</option>`)}
                  </select>
                </label>
                ${b.cigarId?h:l`
                      ${this.text(f.key,"brand",r("importer.brand"))} ${this.text(f.key,"line",r("importer.line"))}
                      ${this.text(f.key,"vitolaName",r("importer.vitolaName"))}
                      <label class="field">
                        ${r("importer.shape")}
                        <select @change=${L=>this.setCigar(f.key,{shape:L.target.value||null})}>
                          <option value="" ?selected=${!b.shape}>—</option>
                          ${hr.map(L=>l`<option value=${L} ?selected=${L===b.shape}>${I("shape",L)}</option>`)}
                        </select>
                      </label>
                    `}
              </div>
              ${b.cigarId?l`<p class="muted fill">${A.length?r("importer.fillsIn",{list:A.join(", ")}):r("importer.nothingChanges")}</p>`:f.length_mm||f.ring_gauge?l`<p class="muted fill">${[f.length_mm?Ue(this.hass,f.length_mm):"",f.ring_gauge?r("importer.ring",{value:f.ring_gauge}):""].filter(Boolean).join(" \xD7 ")}</p>`:h}
            </div>`})}
        ${s.size?h:l`<p class="muted">${r("importer.tickSome")}</p>`}
      </div>

      <div class="card">
        <div class="row"><h3 class="grow">${r("importer.stockTitle")}</h3><span class="muted">${r("importer.rows",{count:e.stock.length})}</span></div>
        <p class="muted">${r("importer.stockText")}</p>
        <label class="field narrow">
          ${r("importer.currency")}
          <input .value=${this._currency} maxlength="3" @input=${f=>this._currency=f.target.value.toUpperCase()} />
        </label>
        ${e.stock.map(f=>{let b=this.stockReason(f),A=e.boxes.find(L=>L.key===f.box);return this.tickRow(f.key,b,f.quantity<1,l`
            <span class="grow">${f.name}</span>
            <span class="muted">${f.quantity} · ${A?.name??"\u2014"}${f.added_on?` \xB7 ${j(this.hass,f.added_on)}`:""}${f.price?` \xB7 ${ie(this.hass,f.price,this._currency||null)}`:""}${f.aging_goal_months?` \xB7 ${r("importer.restGoal",{goal:ae(f.aging_goal_months,"months")})}`:""}${f.has_photo?` \xB7 ${r("importer.photo")}`:""}</span>
          `)})}
      </div>

      <div class="card">
        <div class="row"><h3 class="grow">${r("importer.smokesTitle")}</h3><span class="muted">${r("importer.reviewsCount",{count:e.smokes.length})}</span></div>
        <p class="muted">${r("importer.smokesText")}</p>
        ${e.smokes.map(f=>this.tickRow(f.key,this.smokeReason(f),!1,l`
            <span class="grow">${f.name}</span>
            <span class="muted">${f.smoked_on?j(this.hass,f.smoked_on):""}${f.score!=null?` \xB7 ${f.score}`:""}${f.photos?` \xB7 ${r("importer.photo")}`:""}</span>
          `))}
      </div>

      <div class="card summary">
        <p>
          ${r("importer.adds",{cigars:r("importer.newCigars",{count:c}),purchases:r("importer.purchases",{count:t.length}),sticks:r("common.sticks",{count:d}),reviews:r("importer.reviews",{count:i.length})})}
          ${r("importer.undoHint")}
        </p>
        <div class="actions">
          <button @click=${()=>v(this,{view:"settings"},!0)}>${r("common.cancel")}</button>
          <button class="primary" ?disabled=${p||u||!(t.length+i.length)} @click=${this.commit}>
            ${p?r("importer.importing"):r("importer.import")}
          </button>
        </div>
        ${u?l`<p class="bad">${r("importer.needBrand")}</p>`:h}
      </div>
    `}renderDone(){let e=this._result.counts;return l`<div class="card">
      <h3>${r("importer.imported")}</h3>
      <p>
        ${e.humidors?`${r("importer.humidors",{count:e.humidors})}, `:""}${r("importer.done",{cigars:r("importer.cigars",{count:e.cigars}),purchases:r("importer.purchases",{count:e.purchases}),sticks:r("importer.sticksAll",{count:e.sticks}),reviews:r("importer.reviews",{count:e.reviews}),photos:r("importer.photos",{count:e.photos})})}${e.fields_filled?r("importer.fieldsFilled",{count:e.fields_filled}):""}.
      </p>
      ${e.photos_skipped?l`<p class="muted">${r("importer.photosSkipped",{count:e.photos_skipped})}</p>`:h}
      <div class="actions">
        <button class="danger" @click=${this.undo}>${r("importer.undoImport")}</button>
        <button class="primary" @click=${()=>v(this,{view:"humidors"},!0)}>${r("importer.goToHumidors")}</button>
      </div>
    </div>`}tickRow(e,t,i,s){let o=this.ticked(e,t,i);return l`<label class="tick ${i?"off":""}">
      <input type="checkbox" .checked=${o} ?disabled=${i} @change=${c=>this._ticks={...this._ticks,[e]:c.target.checked}} />
      <span class="grow">
        <span class="row wrap">${s}</span>
        ${t?l`<span class="reason">${t}</span>`:h}
      </span>
    </label>`}text(e,t,i){return l`<label class="field">
      ${i}
      <input .value=${this._cigars[e][t]} @input=${s=>this.setCigar(e,{[t]:s.target.value})} />
    </label>`}setCigar(e,t){this._cigars={...this._cigars,[e]:{...this._cigars[e],...t}}}setBox(e,t){this._boxes={...this._boxes,[e]:t}}static{this.styles=[T,k`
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
    `]}};x("vitola-import-view",qs);var dh=5,Vs=300;function ch(n,a){return new Intl.DateTimeFormat("en-CA",{timeZone:n.config.time_zone}).format(new Date(a))}var uh=n=>$i(`csvImport.field_${n}`)??n,zs=class extends w{constructor(){super(...arguments);this._step="pick";this._error="";this._busy=!1;this._cigars={};this._boxes={};this._ticks={};this._currency="";this._asked=0}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_step:{state:!0},_error:{state:!0},_busy:{state:!0},_preview:{state:!0},_cigars:{state:!0},_boxes:{state:!0},_ticks:{state:!0},_currency:{state:!0},_result:{state:!0}}}disconnectedCallback(){super.disconnectedCallback(),this._session&&this._step!=="done"&&P.importCancel(this.hass,this._session).catch(()=>{})}async pick(e){let t=e.target,i=t.files?.[0];if(t.value="",!!i){if(this._error="",i.size>dh*1024*1024){this._error=r("csvImport.tooBig",{mb:dh});return}this._step="upload";try{this._session&&await P.importCancel(this.hass,this._session).catch(()=>{}),this._session=(await P.importStart(this.hass)).session,await P.importFile(this.hass,this._session,i,()=>{},"sheet.csv"),this._currency=this.index.data.currency,this.take(await P.csvPreview(this.hass,this._session)),this._step="preview"}catch(s){this._error=y(s),this._step="pick"}}}async refresh(e,t){if(!this._session)return;let i=++this._asked;this._busy=!0,this._error="";try{let s=await P.csvPreview(this.hass,this._session,e,t);i===this._asked&&this.take(s)}catch(s){i===this._asked&&(this._error=y(s))}finally{i===this._asked&&(this._busy=!1)}}take(e){this._preview=e;let t=this.index.shownHumidors();this._cigars=Object.fromEntries(e.cigars.map(i=>[i.key,this._cigars[i.key]??{cigarId:i.match,brand:i.brand,line:i.line,vitolaName:i.vitola_name,shape:i.shape}])),this._boxes=Object.fromEntries(e.boxes.map(i=>[i.key,this._boxes[i.key]??{humidorId:i.match??(i.key===""?t[0]?.id??null:null),shelf:null,name:i.name||r("csvImport.defaultHumidor")}]))}setOption(e,t){let i=this._preview;if(e==="kind"){this._ticks={},this.refresh(void 0,{kind:t});return}this.refresh(i.mapping,{...i.options,[e]:t})}setColumn(e,t){let i=this._preview,s={...i.mapping};if(t!==null)for(let o of Object.keys(s))s[o]===t&&(s[o]=null);s[e]=t,this.refresh(s,i.options)}reason(e){if(e.errors.length)return e.errors.map(o=>$i(`csvImport.error_${o}`)??o).join(" \xB7 ");let t=e.cigar?this._cigars[e.cigar]?.cigarId:null;if(!t)return"";if(this._preview.options.kind==="stock")return this.index.stock(t)>0?r("importer.alreadyStock",{cigar:_(this.index.cigars.get(t))}):"";if(!e.smoked_at)return"";let i=ch(this.hass,e.smoked_at);return this.index.reviewsOf(t).some(o=>o.started_at&&ch(this.hass,o.started_at)===i)?r("importer.alreadyReview"):""}ticked(e){return e.errors.length?!1:this._ticks[e.key]??!this.reason(e)}get chosen(){let e=this._preview.rows.filter(s=>this.ticked(s)),t=new Set(e.map(s=>s.cigar)),i=new Set(this._preview.options.kind==="stock"?e.map(s=>s.box??""):[]);return{rows:e,cigarKeys:t,boxKeys:i}}cigarFills(e,t){let i=this.index.cigars.get(t);if(!i)return[];let s=[];return!i.shape&&e.shape&&e.shape!=="other"&&s.push(r("importer.fillShape",{value:I("shape",e.shape)})),i.length_mm==null&&e.length_mm&&s.push(r("importer.fillLength",{value:Ue(this.hass,e.length_mm)})),i.ring_gauge==null&&e.ring_gauge&&s.push(r("importer.fillRing",{value:e.ring_gauge})),!i.strength&&e.strength&&s.push(r("importer.fillStrength",{value:I("strength",e.strength)})),!i.wrapper&&e.wrapper&&s.push(r("csvImport.fillWrapper",{value:e.wrapper})),!i.country_of_origin&&e.country&&s.push(r("csvImport.fillCountry",{value:e.country})),e.published_rating!=null&&!(i.published_ratings??[]).some(o=>o.score===e.published_rating)&&s.push(r("csvImport.fillPublished",{value:e.published_rating})),s}async commit(){let e=this._preview,{rows:t,cigarKeys:i,boxKeys:s}=this.chosen,o={mapping:e.mapping,options:e.options,currency:this._currency||null,boxes:Object.fromEntries([...s].map(c=>{let d=this._boxes[c];return[c,d.humidorId?{humidor_id:d.humidorId,shelf:d.shelf}:{humidor_id:null,shelf:null,name:d.name.trim()}]})),cigars:Object.fromEntries([...i].map(c=>{let d=this._cigars[c];return[c,d.cigarId?{cigar_id:d.cigarId}:{brand:d.brand.trim(),line:d.line.trim(),vitola_name:d.vitolaName.trim(),shape:d.shape}]})),rows:t.map(c=>c.key)};this._error="",this._step="saving";try{this._result=await P.csvCommit(this.hass,this._session,o),this._step="done"}catch(c){this._error=y(c),this._step="preview"}}async undo(){if(this._result){this._error="";try{await P.importUndo(this.hass,this._result.id),v(this,{view:"settings"},!0)}catch(e){this._error=y(e)}}}render(){let e=this._error?l`<div class="error-box">${this._error}</div>`:h;switch(this._step){case"pick":return l`${e}${this.renderPick()}`;case"upload":return l`<div class="card"><p>${r("csvImport.reading")}</p><progress></progress></div>`;case"preview":case"saving":return l`${e}${this.renderPreview()}`;case"done":return l`${e}${this.renderDone()}`}}renderPick(){return l`<div class="card">
      <h3>${r("csvImport.pickTitle")}</h3>
      <p>${r("csvImport.pickText")}</p>
      <p class="muted">${r("csvImport.pickExcel")}</p>
      <p class="muted">${r("importer.pickNote")}</p>
      <label class="pick">
        <input type="file" accept=".csv,.tsv,.txt,text/csv,text/plain,text/tab-separated-values" @change=${this.pick} />
        <span class="button primary">${r("csvImport.chooseFile")}</span>
      </label>
    </div>`}renderPreview(){let e=this._preview,{rows:t,cigarKeys:i,boxKeys:s}=this.chosen,o=e.options.kind==="stock",c=[...i].filter(g=>!this._cigars[g]?.cigarId).length,d=t.reduce((g,f)=>g+(f.quantity??0),0),u=[...i].some(g=>!this._cigars[g]?.cigarId&&!this._cigars[g]?.brand.trim()),p=[...s].some(g=>!this._boxes[g]?.humidorId&&!this._boxes[g]?.name.trim()),m=this._step==="saving";return l`
      ${this.renderFile()} ${this.renderColumns()} ${o&&s.size?this.renderHumidors(s):h}
      ${this.renderCigars(i)} ${this.renderRows()}

      <div class="card summary">
        ${o?l`<label class="field narrow">
              ${r("importer.currency")}
              <input .value=${this._currency} maxlength="3" @input=${g=>this._currency=g.target.value.toUpperCase()} />
            </label>`:h}
        <p>
          ${o?r("csvImport.addsStock",{cigars:r("importer.newCigars",{count:c}),purchases:r("importer.purchases",{count:t.length}),sticks:r("common.sticks",{count:d})}):r("csvImport.addsJournal",{cigars:r("importer.newCigars",{count:c}),reviews:r("importer.reviews",{count:t.length})})}
          ${o&&e.new_stores.length?r("csvImport.newStores",{list:e.new_stores.join(", ")}):""}
          ${!o&&e.new_places.length?r("csvImport.newPlaces",{list:e.new_places.join(", ")}):""}
          ${r("importer.undoHint")}
        </p>
        <div class="actions">
          <button @click=${()=>v(this,{view:"settings"},!0)}>${r("common.cancel")}</button>
          <button
            class="primary"
            ?disabled=${m||this._busy||u||p||!t.length}
            @click=${this.commit}
          >
            ${m?r("importer.importing"):r("importer.import")}
          </button>
        </div>
        ${u?l`<p class="bad">${r("importer.needBrand")}</p>`:h}
        ${p?l`<p class="bad">${r("csvImport.needHumidorName")}</p>`:h}
      </div>
    `}renderFile(){let e=this._preview,t=e.options,i=e.delimiter===";"?r("csvImport.semicolon"):e.delimiter==="	"?r("csvImport.tab"):r("csvImport.comma"),s=(o,c,d)=>l`<label class="field">
        ${c}
        <select ?disabled=${this._busy} @change=${u=>this.setOption(o,u.target.value)}>
          ${d.map(([u,p])=>l`<option value=${u} ?selected=${u===t[o]}>${p}</option>`)}
        </select>
      </label>`;return l`<div class="card">
      <h3>${r("csvImport.fileTitle")}</h3>
      <p class="muted">${r("csvImport.fileFacts",{count:e.rows.length,delimiter:i,encoding:e.encoding.toUpperCase()})}</p>
      <div class="fields">
        ${s("kind",r("csvImport.kind"),[["stock",r("csvImport.kindStock")],["journal",r("csvImport.kindJournal")]])}
        ${s("decimal",r("csvImport.decimal"),[[".",r("csvImport.decimalDot")],[",",r("csvImport.decimalComma")]])}
        ${s("date_order",r("csvImport.dateOrder"),[["ymd",r("csvImport.ymd")],["dmy",r("csvImport.dmy")],["mdy",r("csvImport.mdy")]])}
        ${s("length_unit",r("csvImport.lengthUnit"),[["auto",r("csvImport.lengthAuto")],["in",r("csvImport.inches")],["mm",r("csvImport.mm")]])}
        ${t.kind==="journal"?s("score_scale",r("csvImport.scoreScale"),[["auto",r("csvImport.scaleAuto")],["5",r("settings.scale5")],["10",r("settings.scale10")],["100",r("settings.scale100")]]):s("goal_unit",r("csvImport.goalUnit"),[["days",r("csvImport.days")],["weeks",r("csvImport.weeks")],["months",r("csvImport.months")]])}
      </div>
      ${this._busy?l`<p class="muted">${r("csvImport.rereading")}</p>`:h}
    </div>`}renderColumns(){let e=this._preview,t=i=>e.sample.map(s=>s[i]??"").find(s=>s)??"";return l`<div class="card">
      <h3>${r("csvImport.columnsTitle")}</h3>
      <p class="muted">${e.options.kind==="stock"?r("csvImport.columnsTextStock"):r("csvImport.columnsTextJournal")}</p>
      <div class="columns">
        ${e.fields.map(i=>{let s=e.mapping[i];return l`<label class="field">
            ${uh(i)}
            <select ?disabled=${this._busy} @change=${o=>{let c=o.target.value;this.setColumn(i,c===""?null:Number(c))}}>
              <option value="" ?selected=${s==null}>—</option>
              ${e.headers.map((o,c)=>l`<option value=${c} ?selected=${c===s}>${o}</option>`)}
            </select>
            ${s!=null&&t(s)?l`<span class="muted sample">${r("csvImport.example",{value:t(s).slice(0,40)})}</span>`:h}
          </label>`})}
      </div>
    </div>`}renderHumidors(e){let t=this._preview,i=this.index.shownHumidors();return l`<div class="card">
      <h3>${r("importer.humidorsTitle")}</h3>
      <p class="muted">${t.mapping.humidor==null?r("csvImport.humidorsTextOne"):r("csvImport.humidorsText")}</p>
      ${t.boxes.filter(s=>e.has(s.key)).map(s=>{let o=this._boxes[s.key],c=o.humidorId?this.index.humidors.get(o.humidorId):void 0,d=c?s.shelves.filter(u=>!c.shelves.some(p=>p.toLowerCase()===u.toLowerCase())):[];return l`<div class="item">
            ${s.key?l`<div class="row"><strong class="grow">${s.name}</strong></div>`:h}
            <div class="fields">
              <label class="field">
                ${r("importer.goesTo")}
                <select @change=${u=>this.setBox(s.key,{...o,humidorId:u.target.value||null,shelf:null})}>
                  <option value="" ?selected=${!o.humidorId}>${r("csvImport.newHumidor")}</option>
                  ${i.map(u=>l`<option value=${u.id} ?selected=${u.id===o.humidorId}>${u.name}</option>`)}
                </select>
              </label>
              ${o.humidorId?c?.shelves.length?l`<label class="field">
                      ${s.shelves.length?r("csvImport.otherShelf"):r("importer.shelf")}
                      <select @change=${u=>this.setBox(s.key,{...o,shelf:u.target.value||null})}>
                        <option value="" ?selected=${!o.shelf}>${r("importer.noShelf")}</option>
                        ${c.shelves.map(u=>l`<option value=${u} ?selected=${u===o.shelf}>${u}</option>`)}
                      </select>
                    </label>`:h:l`<label class="field">
                    ${r("csvImport.humidorName")}
                    <input .value=${o.name} @input=${u=>this.setBox(s.key,{...o,name:u.target.value})} />
                  </label>`}
            </div>
            ${!o.humidorId&&s.shelves.length?l`<p class="muted fill">${r("csvImport.newShelves",{list:s.shelves.join(", ")})}</p>`:h}
            ${d.length?l`<p class="muted fill">${r("csvImport.shelvesNotThere",{list:d.join(", ")})}</p>`:h}
          </div>`})}
    </div>`}renderCigars(e){let t=this._preview,i=[...this.index.cigars.values()].sort((o,c)=>_(o).localeCompare(_(c))),s=t.cigars.filter(o=>e.has(o.key));return l`<div class="card">
      <h3>${r("importer.cigarsTitle")}</h3>
      <p class="muted">${r("csvImport.cigarsText")}</p>
      ${s.map(o=>{let c=this._cigars[o.key],d=c.cigarId?this.cigarFills(o,c.cigarId):[],u=[o.length_mm?Ue(this.hass,o.length_mm):"",o.ring_gauge?r("importer.ring",{value:o.ring_gauge}):""].filter(Boolean).join(" \xD7 ");return l`<div class="item">
          <div class="row"><strong class="grow">${o.name}</strong></div>
          <div class="fields">
            <label class="field wide">
              ${r("importer.cigar")}
              <select @change=${p=>this.setCigar(o.key,{cigarId:p.target.value||null})}>
                <option value="" ?selected=${!c.cigarId}>${r("importer.newCigar")}</option>
                ${i.map(p=>l`<option value=${p.id} ?selected=${p.id===c.cigarId}>${_(p)}</option>`)}
              </select>
            </label>
            ${c.cigarId?h:l`
                  ${this.text(o.key,"brand",r("importer.brand"))} ${this.text(o.key,"line",r("importer.line"))}
                  ${this.text(o.key,"vitolaName",r("importer.vitolaName"))}
                  <label class="field">
                    ${r("importer.shape")}
                    <select @change=${p=>this.setCigar(o.key,{shape:p.target.value||null})}>
                      <option value="" ?selected=${!c.shape}>—</option>
                      ${hr.map(p=>l`<option value=${p} ?selected=${p===c.shape}>${I("shape",p)}</option>`)}
                    </select>
                  </label>
                `}
          </div>
          ${c.cigarId?l`<p class="muted fill">${d.length?r("importer.fillsIn",{list:d.join(", ")}):r("importer.nothingChanges")}</p>`:u?l`<p class="muted fill">${u}</p>`:h}
        </div>`})}
      ${s.length?h:l`<p class="muted">${r("csvImport.tickSome")}</p>`}
    </div>`}renderRows(){let e=this._preview,t=e.options.kind==="stock",i=new Map(e.boxes.map(d=>[d.key,d])),s=e.rows.slice(0,Vs),o=e.rows.filter(d=>!d.errors.length),c=o.every(d=>this.ticked(d));return l`<div class="card">
      <div class="row">
        <h3 class="grow">${t?r("importer.stockTitle"):r("importer.smokesTitle")}</h3>
        <button class="link" @click=${()=>this._ticks=Object.fromEntries(o.map(d=>[d.key,!c]))}>
          ${c?r("csvImport.untickAll"):r("csvImport.tickAll")}
        </button>
      </div>
      <p class="muted">${t?r("csvImport.stockText"):r("csvImport.journalText")}</p>
      ${s.map(d=>{let u=d.cigar?e.cigars.find(g=>g.key===d.cigar)?.name??"":"\u2014",p=t?[r("common.sticks",{count:d.quantity??0}),d.box?i.get(d.box)?.name??"":"",d.shelf??"",d.bought_on?j(this.hass,d.bought_on):"",d.price_total!=null?ie(this.hass,d.price_total,d.currency||this._currency||null):"",d.store??"",d.aging_goal?r("importer.restGoal",{goal:ae(d.aging_goal,d.aging_goal_unit??"months")}):"",d.smoke_window?r("importer.smokeWithin",{span:ae(d.smoke_window,d.smoke_window_unit??"years")}):d.smoke_by?r("aging.smokeBy",{date:j(this.hass,d.smoke_by)}):""]:[d.smoked_on?j(this.hass,d.smoked_on):"",d.score!=null?r("csvImport.score",{score:d.score}):"",d.place??""],m=d.dropped.map(g=>r("csvImport.dropped",{field:uh(g.field),value:g.value})).join(", ");return this.tickRow(d,l`
          <span class="grow">${r("csvImport.rowName",{line:d.line,name:u})}</span>
          <span class="muted">${p.filter(Boolean).join(" \xB7 ")}</span>
        `,m?r("csvImport.leftOut",{list:m}):"")})}
      ${e.rows.length>Vs?l`<p class="muted">${r("csvImport.moreRows",{count:e.rows.length-Vs})}</p>`:h}
    </div>`}renderDone(){let e=this._result.counts;return l`<div class="card">
      <h3>${r("importer.imported")}</h3>
      <p>
        ${e.humidors?`${r("importer.humidors",{count:e.humidors})}, `:""}${e.reviews?r("csvImport.doneJournal",{cigars:r("importer.cigars",{count:e.cigars}),reviews:r("importer.reviews",{count:e.reviews})}):r("csvImport.doneStock",{cigars:r("importer.cigars",{count:e.cigars}),purchases:r("importer.purchases",{count:e.purchases}),sticks:r("importer.sticksAll",{count:e.sticks})})}${e.fields_filled?r("importer.fieldsFilled",{count:e.fields_filled}):""}.
      </p>
      <div class="actions">
        <button class="danger" @click=${this.undo}>${r("importer.undoImport")}</button>
        ${this._preview?.options.kind==="journal"?l`<button class="primary" @click=${()=>v(this,{view:"journal"},!0)}>${r("csvImport.goToJournal")}</button>`:l`<button class="primary" @click=${()=>v(this,{view:"humidors"},!0)}>${r("importer.goToHumidors")}</button>`}
      </div>
    </div>`}tickRow(e,t,i){let s=e.errors.length>0,o=this.ticked(e),c=this.reason(e);return l`<label class="tick ${s?"off":""}">
      <input
        type="checkbox"
        .checked=${o}
        ?disabled=${s}
        @change=${d=>this._ticks={...this._ticks,[e.key]:d.target.checked}}
      />
      <span class="grow">
        <span class="row wrap">${t}</span>
        ${c?l`<span class="reason">${c}</span>`:h}
        ${i?l`<span class="note">${i}</span>`:h}
      </span>
    </label>`}text(e,t,i){return l`<label class="field">
      ${i}
      <input .value=${this._cigars[e][t]} @input=${s=>this.setCigar(e,{[t]:s.target.value})} />
    </label>`}setCigar(e,t){this._cigars={...this._cigars,[e]:{...this._cigars[e],...t}}}setBox(e,t){this._boxes={...this._boxes,[e]:t}}static{this.styles=[T,k`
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
    `]}};x("vitola-csv-import-view",zs);function hh(n,a,e){return n.photo_ids[0]??a.find(t=>t.photo_ids.length)?.photo_ids[0]??a.map(t=>t.cigar_id?e(t.cigar_id):void 0).find(Boolean)}var ph=l`<svg viewBox="0 0 24 24"><path d="M16 17V19H2V17S2 13 9 13 16 17 16 17M12.5 7.5A3.5 3.5 0 1 0 9 11A3.5 3.5 0 0 0 12.5 7.5M15.94 13A5.32 5.32 0 0 1 18 17V19H22V17S22 13.37 15.94 13M15 4A3.39 3.39 0 0 0 13.07 4.59A5 5 0 0 1 13.07 10.41A3.39 3.39 0 0 0 15 11A3.5 3.5 0 0 0 15 4Z" /></svg>`,Ws=class extends w{constructor(){super(...arguments);this._q="";this._place="";this._min="";this._favorites=!1;this._sort="newest";this._with="";this._users=[]}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_q:{state:!0},_place:{state:!0},_min:{state:!0},_favorites:{state:!0},_sort:{state:!0},_with:{state:!0},_users:{state:!0}}}connectedCallback(){super.connectedCallback(),W.users(this.hass).then(e=>this._users=e).catch(()=>{})}filtered(){let e=this._q.trim().toLowerCase(),t=this._min===""?null:Number(this._min),i=this.index.reviewsOf().filter(s=>{if(this._favorites&&!s.favorite||this._place&&s.place_id!==this._place)return!1;if(this._with){let o=te(this.index,s.gathering_id);if(!o||!ts(o,this._with))return!1}if(t!=null&&(et(this.index.settings,s.score)??-1)<t)return!1;if(e){let o=this.index.cigars.get(s.cigar_id??"");if(![_(o),o?.wrapper,s.summary,s.pairing_drink,...s.tags].join(" ").toLowerCase().includes(e))return!1}return!0});return this._sort==="score"&&i.sort((s,o)=>(o.score??-1)-(s.score??-1)),i}render(){if(!this.index.data.reviews.length&&!Oe(this.index).length)return l`<div class="card empty">
        <h2>${r("journal.emptyTitle")}</h2>
        <p class="muted">${r("journal.emptyText")}</p>
        <button class="primary" @click=${()=>v(this,{view:"review-form"})}>${r("journal.logSmoke")}</button>
      </div>`;let t=this.filtered(),i=this.index.averageScore(t),s=Number(this.index.settings.score_scale),o=s===100?[95,90,85,80]:s===10?[9,8,7]:[4.5,4,3],c=bu(this.index,this.hass.user?.id),d=this.hass.user?.id,u=this.index.data.reviews.filter(p=>p.smoked_by===d&&xe(p)&&Te(te(this.index,p.gathering_id)));return l`
      ${u.map(p=>{let m=te(this.index,p.gathering_id);return l`<div class="card open">
          <div class="grow">
            <div class="name">${we(this.hass,this.index,m)}</div>
            <div class="muted">${r("blind.yourNumberIs",{number:p.blind.number})}</div>
          </div>
          <button class="primary" @click=${()=>v(this,{view:"review-form",id:p.id})}>${p.score==null?r("blind.scoreIt",{number:p.blind.number}):r("common.edit")}</button>
        </div>`})}
      ${c.map(p=>l`<div class="card open">
          <div class="grow">
            <div class="name">${we(this.hass,this.index,p)}</div>
            <div class="muted">${r("gathering.with",{names:De(Vt(this.index,this._users,p))})}</div>
          </div>
          <button class="primary" @click=${()=>v(this,{view:"review-form",gatheringId:p.id})}>${r("gathering.addMySmoke")}</button>
        </div>`)}
      <div class="filters">
        <input type="search" placeholder=${r("journal.search")} .value=${this._q} @input=${p=>this._q=p.target.value} />
        <div class="filter-grid">
          <select @change=${p=>this._place=p.target.value}>
            <option value="">${r("journal.allPlaces")}</option>
            ${this.index.data.places.map(p=>l`<option value=${p.id} ?selected=${p.id===this._place}>${p.name}</option>`)}
          </select>
          <select @change=${p=>this._min=p.target.value}>
            <option value="">${r("journal.anyScore")}</option>
            ${o.map(p=>l`<option value=${p} ?selected=${String(p)===this._min}>${p}+</option>`)}
          </select>
          <select @change=${p=>this._sort=p.target.value}>
            <option value="newest" ?selected=${this._sort==="newest"}>${r("journal.newest")}</option>
            <option value="score" ?selected=${this._sort==="score"}>${r("journal.best")}</option>
          </select>
          ${this.withFilter()}
          <button class="fav" aria-pressed=${this._favorites?"true":"false"} @click=${()=>this._favorites=!this._favorites}>
            ${this._favorites?"\u2605":"\u2606"} ${r("journal.favorites")}
          </button>
        </div>
      </div>
      <div class="muted summary row">
        <span class="grow">${r("journal.smokes",{count:t.length})}${i!=null?l` · ${r("journal.average",{score:s===100?Math.round(i*s/100):K(i*s/100,1)})}`:h}
      </span>
        ${this.index.readOnly?h:l`<button class="link" @click=${()=>v(this,{view:"blind-form"})}>${r("blind.startLink")}</button>`}
      </div>
      ${this.entries(t).map(p=>"people"in p?this.renderGathering(p):this.renderRow(p))}
    `}withFilter(){let e=this._users,t=qt(this.index);return Oe(this.index).length?l`<select aria-label=${r("journal.withLabel")} @change=${i=>this._with=i.target.value}>
      <option value="">${r("journal.withAnyone")}</option>
      ${e.map(i=>l`<option value=${"u:"+i.id} ?selected=${this._with==="u:"+i.id}>${r("gathering.with",{names:i.name})}</option>`)}
      ${t.map(i=>l`<option value=${"g:"+i.id} ?selected=${this._with==="g:"+i.id}>${r("gathering.with",{names:i.name})}</option>`)}
    </select>`:h}entries(e){let t=[],i=new Set;for(let s of e){let o=te(this.index,s.gathering_id);o?i.has(o.id)||(i.add(o.id),t.push(o)):t.push(s)}if(!this._q.trim()&&this._min===""&&!this._favorites)for(let s of Oe(this.index)){if(i.has(s.id)||this._place&&s.place_id!==this._place||this._with&&!ts(s,this._with)||this.index.data.reviews.some(c=>c.gathering_id===s.id))continue;let o=t.findIndex(c=>("people"in c,c.started_at<s.started_at));t.splice(o<0?t.length:o,0,s)}return t}renderGathering(e){let t=e.place_id?this.index.places.get(e.place_id):void 0,i=this.index.data.reviews.filter(u=>u.gathering_id===e.id),s=Te(e)?i.filter(u=>u.smoked_by===this.hass.user?.id):i,o=e.people.filter(u=>!u.user_id).length,c=i.length+o,d=hh(e,i,u=>de(this.index.cigars.get(u)));return l`<div class="card review gathering" @click=${()=>v(this,{view:"gathering",id:e.id})}>
      ${d?l`<div class="thumb-wrap">
            <vitola-photo class="thumb" .hass=${this.hass} .photoId=${d} @click=${u=>u.stopPropagation()}></vitola-photo>
            <span class="people-badge" aria-hidden="true">${ph}</span>
          </div>`:l`<div class="people-icon" aria-hidden="true">
            ${ph}
          </div>`}
      <div class="grow">
        <div class="name">${we(this.hass,this.index,e)}</div>
        <div class="muted">${[j(this.hass,e.started_at.slice(0,10)),t?.name,r("common.sticks",{count:c})].filter(Boolean).join(" \xB7 ")}</div>
        <div class="muted clip">${r("gathering.with",{names:De(Vt(this.index,this._users,e))})}</div>
        ${e.blind?l`<div class="muted">${Te(e)?r("blind.tastingOpen"):r("blind.tasting")}</div>`:h}
      </div>
      <div class="scores">
        ${s.filter(u=>u.score!=null).slice(0,3).map(u=>l`<span class="score small">${Y(this.index.settings,u.score)}</span>`)}
      </div>
    </div>`}renderRow(e){let t=this.index.cigars.get(e.cigar_id??""),i=e.place_id?this.index.places.get(e.place_id):void 0,s=e.photo_ids[0]??(xe(e)?void 0:de(t));return l`<div class="card review" @click=${()=>v(this,{view:"review",id:e.id})}>
      ${s?l`<vitola-photo class="thumb" .hass=${this.hass} .photoId=${s} @click=${o=>o.stopPropagation()}></vitola-photo>`:h}
      <div class="grow">
        <div class="name">${e.favorite?l`<span class="star">★</span> `:h}${Ur(this.index,e)}${e.blind&&!xe(e)?l` <span class="chip small">${r("blind.chip",{number:e.blind.number})}</span>`:h}</div>
        <div class="muted">${[j(this.hass,e.started_at.slice(0,10)),i?.name].filter(Boolean).join(" \xB7 ")}</div>
        ${e.summary?l`<div class="muted clip">${e.summary}</div>`:h}
      </div>
      ${e.score!=null?l`<span class="score">${Y(this.index.settings,e.score)}</span>`:h}
    </div>`}static{this.styles=[T,k`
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
    `]}};x("vitola-journal-view",Ws);var Ng={short:45,hour:75,long:null},Rg={short:"pick.timeShort",hour:"pick.timeHour",long:"pick.timeLong"},Fg=["mild","mild_medium","medium","medium_full","full"],Og={mild:"pick.strengthMild",mild_medium:"pick.strengthMildMedium",medium:"pick.strengthMedium",medium_full:"pick.strengthMediumFull",full:"pick.strengthFull"},Dg={liked:"pick.prefLiked",new:"pick.prefNew"},Bg=3,jg=50,mh="vitola-pick",Yt=()=>({time:null,strength:[],humidors:[],ready_only:!1,preference:null,include_last:!1,like:null}),Us=class extends w{constructor(){super(...arguments);this._answers=Yt();this._surprise=!1;this._page=0;this._busy=!1;this._error="";this._ask=0}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_answers:{state:!0},_result:{state:!0},_surprise:{state:!0},_page:{state:!0},_busy:{state:!0},_error:{state:!0}}}updated(e){e.has("index")&&e.get("index")&&this.fetch(!1)}connectedCallback(){super.connectedCallback();try{let t=JSON.parse(sessionStorage.getItem(mh)||"null");t&&(this._answers={...Yt(),...t.answers},this._surprise=t.surprise,this._page=t.page)}catch{}let e=sessionStorage.getItem(Zr);e&&(sessionStorage.removeItem(Zr),this._answers={...Yt(),like:e},this._surprise=!1,this._page=0),this.fetch(!1)}save(){let e={answers:this._answers,surprise:this._surprise,page:this._page};sessionStorage.setItem(mh,JSON.stringify(e))}async fetch(e=!0){let t=++this._ask,i=this._answers;this._busy=!0;try{let s=await this.hass.callWS({type:"vitola/suggest",minutes:i.time?Ng[i.time]:null,strength:i.strength,humidors:i.humidors.filter(o=>this.index.humidors.has(o)),ready_only:i.ready_only,preference:i.preference,include_last:i.include_last,like_cigar_id:i.like&&this.index.cigars.has(i.like)?i.like:null,surprise:this._surprise,limit:jg});if(t!==this._ask)return;this._result=s,this._error="",(e||this._page*this.pageSize>=s.suggestions.length)&&(this._page=0)}catch(s){t===this._ask&&(this._error=y(s))}finally{t===this._ask&&(this._busy=!1),this.save()}}set(e){this._answers={...this._answers,...e},this._surprise=!1,this.fetch()}get pageSize(){return this._surprise?1:Bg}surprise(){this._surprise=!0,this.fetch()}another(){let e=this._result?.suggestions.length??0;this._page=(this._page+1)*this.pageSize>=e?0:this._page+1,this.save(),this.renderRoot.querySelector(".results")?.scrollIntoView({behavior:"smooth",block:"start"})}clear(e){let t=Yt();e==="include_last"?this.set({include_last:!0}):e==="minutes"?this.set({time:null}):e==="like"?this.set({like:null}):this.set({[e]:t[e]})}render(){return l`${this.renderQuestions()} ${this.renderResults()}`}renderQuestions(){let e=this._answers,t=this.index.shownHumidors(),i=(s,o)=>s.includes(o)?s.filter(c=>c!==o):[...s,o];return l`<div class="card questions">
      <h3>${r("pick.howLong")}</h3>
      ${D(["short","hour","long"],e.time,s=>this.set({time:s}),{label:s=>r(Rg[s])})}

      <h3>${r("pick.strength")}</h3>
      <div class="segmented" role="group" aria-label=${r("pick.strength")}>
        ${Fg.map(s=>l`<button
            type="button"
            aria-pressed=${String(e.strength.includes(s))}
            @click=${()=>this.set({strength:i(e.strength,s)})}
          >
            ${r(Og[s])}
          </button>`)}
      </div>

      ${t.length>1?l`<h3>${r("pick.humidors")}</h3>
            <div class="segmented" role="group" aria-label=${r("pick.humidors")}>
              ${t.map(s=>l`<button
                  type="button"
                  aria-pressed=${String(e.humidors.includes(s.id))}
                  @click=${()=>this.set({humidors:i(e.humidors,s.id)})}
                >
                  ${s.name}
                </button>`)}
            </div>`:h}

      <h3>${r("pick.mood")}</h3>
      ${D(["liked","new"],e.preference,s=>this.set({preference:s}),{label:s=>r(Dg[s])})}

      <vitola-pick-like .index=${this.index} .value=${e.like} @like-changed=${s=>this.set({like:s.detail})}></vitola-pick-like>

      <label class="check">
        <input type="checkbox" .checked=${e.ready_only} @change=${s=>this.set({ready_only:s.target.checked})} />
        <span>${r("pick.readyOnly")} <span class="muted hint">${r("pick.readyHint")}</span></span>
      </label>
      <label class="check">
        <input type="checkbox" .checked=${e.include_last} @change=${s=>this.set({include_last:s.target.checked})} />
        <span>${r("pick.includeLast")} <span class="muted hint">${r("pick.includeLastHint")}</span></span>
      </label>

      <div class="actions">
        <button class="link" ?disabled=${!this.answered} @click=${()=>{this._answers=Yt(),this._surprise=!1,this.fetch()}}>
          ${r("pick.clear")}
        </button>
        <button class="primary" ?disabled=${!this._result?.total} @click=${()=>this.surprise()}>${r("pick.surprise")}</button>
      </div>
    </div>`}get answered(){let e=this._answers;return!!(e.time||e.strength.length||e.humidors.length||e.ready_only||e.preference||e.include_last||e.like)}renderResults(){if(this._error)return l`<div class="error-box">${this._error}</div>`;let e=this._result;if(!e)return l`<p class="muted results">${r("pick.looking")}</p>`;if(!e.suggestions.length)return this.renderNothing(e);let t=this._page*this.pageSize,i=e.suggestions.slice(t,t+this.pageSize),s=e.suggestions.length>this.pageSize,o=t+this.pageSize>=e.suggestions.length,c=jt(e.suggestions.map(d=>this.sizeOf(d)));return l`<div class="results ${this._busy?"busy":""}">
      <div class="row heading">
        <h3 class="grow">
          ${this._surprise?r("pick.surprisePick"):r("pick.fit",{count:e.total})}
        </h3>
        ${this._surprise?l`<span class="muted">${r("pick.ofTotal",{total:e.total})}</span>`:h}
      </div>
      ${i.map(d=>this.renderSuggestion(d,c))}
      ${s?l`<div class="actions another">
            <button @click=${()=>this.another()}>
              ${this._surprise?r("pick.anotherSurprise"):o?r("pick.startOver"):r("pick.another")}
            </button>
          </div>`:h}
    </div>`}renderNothing(e){return e.in_stock?l`<div class="card results">
      <p>${oe(e.message)}</p>
      ${e.blocked_by.length?l`<div class="actions">
            ${e.blocked_by.map(t=>l`<button @click=${()=>this.clear(t.answer)}>
                ${t.answer==="include_last"?r("pick.includeLast"):r("pick.drop",{text:oe(t.text)})}
              </button>`)}
          </div>`:l`<div class="actions">
            <button @click=${()=>{this._answers=Yt(),this.fetch()}}>${r("pick.clear")}</button>
          </div>`}
    </div>`:l`<div class="card results">
        <p>${r("pick.nothingInStock")}</p>
        ${this.index.readOnly?h:l`<div class="actions">
              <button class="primary" @click=${()=>v(this,{view:"purchase"})}>${r("pick.addPurchase")}</button>
            </div>`}
      </div>`}sizeOf(e){return this.index.cigars.get(e.cigar_id)??{length_mm:e.length_mm,ring_gauge:e.ring_gauge}}renderSuggestion(e,t){let i=[e.humidor,e.shelf,e.compartment].filter(Boolean).join(" \xB7 "),o=[[Ue(this.hass,e.length_mm),e.ring_gauge?r("common.ring",{gauge:e.ring_gauge}):""].filter(Boolean).join(" \xD7 "),I("strength",e.strength)].filter(Boolean).join(" \xB7 "),c=()=>v(this,{view:"cigar",id:e.cigar_id}),d=this.index.cigars.get(e.cigar_id);return l`<div class="card suggestion">
      <div class="top" role="button" tabindex="0" @click=${c} @keydown=${u=>u.key==="Enter"&&c()}>
        ${e.photo_id?l`<vitola-photo class="thumb" .hass=${this.hass} .photoId=${e.photo_id}></vitola-photo>`:l`<span class="thumb blank"></span>`}
        <div class="grow">
          <div class="name">${d?_(d):e.cigar}</div>
          ${o?l`<div class="muted">${o}</div>`:h}
          <div class="muted where">${i}</div>
        </div>
        ${Bt(this.index.settings,{cigar:d,yours:e.average_score})}
      </div>
      <vitola-cigar-drawing class="drawing" .hass=${this.hass} .cigar=${this.sizeOf(e)} .frame=${t}></vitola-cigar-drawing>
      ${e.like_reason?l`<p class="why like">${oe(e.like_reason)}</p>`:h}
      <p class="why">${oe(e.reason)}</p>
      <div class="facts muted">
        ${e.aging_state?l`<span>${Se(e.aging_state)}</span>`:h}
        <span>${r("pick.sticksLeft",{count:e.sticks_left})}${e.sticks_here!==e.sticks_left?" "+r("pick.here",{count:e.sticks_here}):""}</span>
        ${e.last_smoked?l`<span>${r("pick.lastSmoked",{date:j(this.hass,e.last_smoked.slice(0,10))})}</span>`:h}
      </div>
      <div class="actions">
        <button class="link" @click=${c}>${r("pick.cigarPage")}</button>
        <button class="primary" @click=${()=>v(this,{view:"review-form",holdingId:e.holding_id})}>${r("pick.smokeThis")}</button>
      </div>
    </div>`}static{this.styles=[T,at,k`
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
    `]}};x("vitola-pick-view",Us);function qg(n){switch(n.target){case"humidor":return{view:"humidor",id:n.humidor_id??""};case"shelf":return{view:"humidor",id:n.humidor_id??"",shelf:n.shelf??""};case"cigar":return{view:"cigar",id:n.cigar_id??""};case"box":return{view:"box",id:n.purchase_id??""}}}function gh(n){return zi+Wi(qg(n))}function Ie(n){return[n.target,n.humidor_id,n.shelf,n.cigar_id,n.purchase_id].filter(a=>a!=null).join("|")}function Qt(n,a){switch(a.target){case"humidor":return n.humidors.get(a.humidor_id??"")?.name??null;case"shelf":{let e=n.humidors.get(a.humidor_id??"");return e&&a.shelf!=null&&e.shelves.includes(a.shelf)?`${e.name} \xB7 ${a.shelf}`:null}case"cigar":{let e=n.cigars.get(a.cigar_id??"");return e?_(e):null}case"box":{let e=n.purchases.get(a.purchase_id??"");return e?_(n.cigars.get(e.cigar_id)):null}}}function vr(n,a){if(a.target!=="box")return"";let e=n.purchases.get(a.purchase_id??"");return e?[e.box_code,e.box_date??e.received_on??e.ordered_on??""].filter(Boolean).join(" \xB7 "):""}function Gs(n){let a=n.auth?.data?.hassUrl||window.location.origin,e=[{label:r("links.thisAddress"),url:a},{label:r("links.internalUrl"),url:n.config.internal_url??""},{label:r("links.externalUrl"),url:n.config.external_url??""}],t=new Set;return e.map(i=>({...i,url:i.url.replace(/\/+$/,"")})).filter(i=>/^https?:\/\//i.test(i.url)&&!t.has(i.url)&&t.add(i.url))}function fh(n,a,e){return a==="app"?`homeassistant://navigate${n}`:`${e.replace(/\/+$/,"")}${n}`}var Vg={L:1,M:0,Q:3,H:2},vh={L:[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],M:[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],Q:[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],H:[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]},_h={L:[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],M:[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],Q:[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],H:[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]};function bh(n){let a=(16*n+128)*n+64;if(n>=2){let e=Math.floor(n/7)+2;a-=(25*e-10)*e-55,n>=7&&(a-=36)}return a}function yh(n,a){return Math.floor(bh(n)/8)-vh[a][n]*_h[a][n]}function zg(n,a){let e=yh(n,a)*8-4-(n<=9?8:16);return Math.floor(e/8)}function Ks(n,a){let e=0;for(let t=7;t>=0;t--)e=e<<1^(e>>>7)*285,e^=(a>>>t&1)*n;return e&255}function Wg(n){let a=new Array(n).fill(0);a[n-1]=1;let e=1;for(let t=0;t<n;t++){for(let i=0;i<a.length;i++)a[i]=Ks(a[i],e),i+1<a.length&&(a[i]^=a[i+1]);e=Ks(e,2)}return a}function Ug(n,a){let e=a.map(()=>0);for(let t of n){let i=t^e.shift();e.push(0),a.forEach((s,o)=>e[o]^=Ks(s,i))}return e}function Gg(n,a,e){let t=_h[e][a],i=vh[e][a],s=Math.floor(bh(a)/8),o=t-s%t,c=Math.floor(s/t),d=Wg(i),u=[];for(let m=0,g=0;m<t;m++){let f=n.slice(g,g+c-i+(m<o?0:1));g+=f.length;let b=f.concat(Ug(f,d));m<o&&b.splice(c-i,0,-1),u.push(b)}let p=[];for(let m=0;m<u[0].length;m++)u.forEach((g,f)=>{(m!==c-i||f>=o)&&p.push(g[m])});return p}function Kg(n){if(n===1)return[];let a=Math.floor(n/7)+2,e=n===32?26:Math.ceil((n*4+4)/(a*2-2))*2,t=[6];for(let i=n*4+10;t.length<a;i-=e)t.splice(1,0,i);return t}var Ys=class{constructor(a){this.ver=a,this.size=a*4+17,this.dark=Array.from({length:this.size},()=>new Array(this.size).fill(!1)),this.fixed=Array.from({length:this.size},()=>new Array(this.size).fill(!1))}set(a,e,t){this.dark[e][a]=t,this.fixed[e][a]=!0}drawPatterns(){let{size:a}=this;for(let i=0;i<a;i++)this.set(6,i,i%2===0),this.set(i,6,i%2===0);this.finder(3,3),this.finder(a-4,3),this.finder(3,a-4);let e=Kg(this.ver),t=e.length;for(let i=0;i<t;i++)for(let s=0;s<t;s++)if(!(i===0&&s===0||i===0&&s===t-1||i===t-1&&s===0))for(let o=-2;o<=2;o++)for(let c=-2;c<=2;c++)this.set(e[i]+c,e[s]+o,Math.max(Math.abs(c),Math.abs(o))!==1);this.drawFormat("M",0),this.drawVersion()}finder(a,e){for(let t=-4;t<=4;t++)for(let i=-4;i<=4;i++){let s=Math.max(Math.abs(i),Math.abs(t)),o=a+i,c=e+t;o>=0&&o<this.size&&c>=0&&c<this.size&&this.set(o,c,s!==2&&s!==4)}}drawFormat(a,e){let t=Vg[a]<<3|e,i=t;for(let c=0;c<10;c++)i=i<<1^(i>>>9)*1335;let s=(t<<10|i)^21522,o=c=>(s>>>c&1)!==0;for(let c=0;c<=5;c++)this.set(8,c,o(c));this.set(8,7,o(6)),this.set(8,8,o(7)),this.set(7,8,o(8));for(let c=9;c<15;c++)this.set(14-c,8,o(c));for(let c=0;c<8;c++)this.set(this.size-1-c,8,o(c));for(let c=8;c<15;c++)this.set(8,this.size-15+c,o(c));this.set(8,this.size-8,!0)}drawVersion(){if(this.ver<7)return;let a=this.ver;for(let t=0;t<12;t++)a=a<<1^(a>>>11)*7973;let e=this.ver<<12|a;for(let t=0;t<18;t++){let i=(e>>>t&1)!==0,s=this.size-11+t%3,o=Math.floor(t/3);this.set(s,o,i),this.set(o,s,i)}}drawCodewords(a){let e=0;for(let t=this.size-1;t>=1;t-=2){t===6&&(t=5);for(let i=0;i<this.size;i++)for(let s=0;s<2;s++){let o=t-s,d=(t+1&2)===0?this.size-1-i:i;!this.fixed[d][o]&&e<a.length*8&&(this.dark[d][o]=(a[e>>>3]>>>7-(e&7)&1)!==0,e++)}}}applyMask(a){for(let e=0;e<this.size;e++)for(let t=0;t<this.size;t++){if(this.fixed[e][t])continue;let i;switch(a){case 0:i=(t+e)%2===0;break;case 1:i=e%2===0;break;case 2:i=t%3===0;break;case 3:i=(t+e)%3===0;break;case 4:i=(Math.floor(t/3)+Math.floor(e/2))%2===0;break;case 5:i=t*e%2+t*e%3===0;break;case 6:i=(t*e%2+t*e%3)%2===0;break;default:i=((t+e)%2+t*e%3)%2===0;break}i&&(this.dark[e][t]=!this.dark[e][t])}}penalty(){let{size:a,dark:e}=this,t=0,i=d=>{for(let u=0;u<a;u++){let p=!1,m=0,g=[0,0,0,0,0,0,0];for(let f=0;f<a;f++)d(u,f)===p?(m++,m===5?t+=3:m>5&&t++):(this.addHistory(m,g),p||(t+=this.finderCount(g)*40),p=d(u,f),m=1);t+=this.finderTerminate(p,m,g)*40}};i((d,u)=>e[d][u]),i((d,u)=>e[u][d]);for(let d=0;d<a-1;d++)for(let u=0;u<a-1;u++){let p=e[d][u];p===e[d][u+1]&&p===e[d+1][u]&&p===e[d+1][u+1]&&(t+=3)}let s=0;for(let d of e)for(let u of d)u&&s++;let o=a*a,c=Math.ceil(Math.abs(s*20-o*10)/o)-1;return t+=c*10,t}addHistory(a,e){e[0]===0&&(a+=this.size),e.pop(),e.unshift(a)}finderCount(a){let e=a[1],t=e>0&&a[2]===e&&a[3]===e*3&&a[4]===e&&a[5]===e;return(t&&a[0]>=e*4&&a[6]>=e?1:0)+(t&&a[6]>=e*4&&a[0]>=e?1:0)}finderTerminate(a,e,t){return a&&(this.addHistory(e,t),e=0),e+=this.size,this.addHistory(e,t),this.finderCount(t)}};function kh(n,a={}){let e=a.ecc??"M",t=Array.from(new TextEncoder().encode(n)),i=Math.max(1,a.minVersion??1);for(;i<=40&&t.length>zg(i,e);)i++;if(i>40)throw new Error("Text too long for a QR code");let s=[],o=(m,g)=>{for(let f=g-1;f>=0;f--)s.push(m>>>f&1)};o(4,4),o(t.length,i<=9?8:16),t.forEach(m=>o(m,8));let c=yh(i,e)*8;o(0,Math.min(4,c-s.length)),o(0,(8-s.length%8)%8);for(let m=236;s.length<c;m^=253)o(m,8);let d=[];for(let m=0;m<s.length;m+=8)d.push(s.slice(m,m+8).reduce((g,f)=>g<<1|f,0));let u=new Ys(i);u.drawPatterns(),u.drawCodewords(Gg(d,i,e));let p=a.mask??-1;if(p<0){let m=1/0;for(let g=0;g<8;g++){u.applyMask(g),u.drawFormat(e,g);let f=u.penalty();f<m&&(m=f,p=g),u.applyMask(g)}}return u.applyMask(p),u.drawFormat(e,p),{version:i,ecc:e,mask:p,size:u.size,modules:u.dark}}function wh(n,a={}){let e=a.border??4,t=n.size+e*2,i="";n.modules.forEach((o,c)=>o.forEach((d,u)=>{d&&(i+=`M${u+e},${c+e}h1v1h-1z`)}));let s=a.title?`<title>${Yg(a.title)}</title>`:"";return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${t} ${t}" shape-rendering="crispEdges">${s}<rect width="${t}" height="${t}" fill="#fff"/><path d="${i}" fill="#000"/></svg>`}function Yg(n){return n.replace(/[&<>"']/g,a=>`&#${a.charCodeAt(0)};`)}var Qg=["small","medium","large"],xh={small:[40,25],medium:[60,35],large:[90,50]},Jg={small:"labels.sizeSmall",medium:"labels.sizeMedium",large:"labels.sizeLarge"},Zg=["app","web"],Xg={app:"labels.styleApp",web:"labels.styleWeb"},$h="vitola-labels";function ef(){try{return{style:"app",base:"",size:"medium",...JSON.parse(localStorage.getItem($h)??"{}")}}catch{return{style:"app",base:"",size:"medium"}}}function Zs(n){return n.replace(/[&<>"']/g,a=>`&#${a.charCodeAt(0)};`)}function Qs(n){return`<div class="label"><div class="qr">${wh(n.code,{title:n.name})}</div><div class="text"><div class="name">${Zs(n.name)}</div>`+(n.detail?`<div class="detail">${Zs(n.detail)}</div>`:"")+'<div class="mark">Vitola</div></div></div>'}function Js(n,a=".sheet"){let[e,t]=xh[n],i=n==="small"?2:2.5,s=t-i*2,o=n==="small"?2.6:n==="medium"?3.4:4.6;return`
    ${a} { display: grid; grid-template-columns: repeat(auto-fill, ${e}mm); gap: 0; background: #fff; color: #000; }
    ${a} .label { box-sizing: border-box; width: ${e}mm; height: ${t}mm; padding: ${i}mm; display: flex; gap: ${i}mm;
      align-items: stretch; border: 0.25mm dashed #000; margin: -0.125mm; background: #fff; color: #000;
      break-inside: avoid; page-break-inside: avoid; overflow: hidden; font-family: Helvetica, Arial, sans-serif; }
    ${a} .qr { flex: none; width: ${s}mm; height: ${s}mm; }
    ${a} .qr svg { display: block; width: 100%; height: 100%; }
    ${a} .text { flex: 1; min-width: 0; display: flex; flex-direction: column; }
    ${a} .name { font-size: ${o}mm; line-height: 1.15; font-weight: 700; overflow: hidden; overflow-wrap: anywhere;
      display: -webkit-box; -webkit-line-clamp: 4; -webkit-box-orient: vertical; }
    ${a} .detail { font-size: ${o*.75}mm; margin-top: 0.8mm; overflow-wrap: anywhere; }
    ${a} .mark { margin-top: auto; font-size: ${Math.max(2,o*.6)}mm; letter-spacing: 0.08em; text-transform: uppercase; }
  `}var Xs=class extends w{constructor(){super(...arguments);this._prefs=ef();this._picked=new Set;this._big=null;this._tags=null;this._error="";this._copied=!1}static{this.properties={hass:{attribute:!1},index:{attribute:!1},humidorId:{attribute:!1},_prefs:{state:!0},_picked:{state:!0},_big:{state:!0},_tags:{state:!0},_error:{state:!0},_copied:{state:!0}}}get tagLoaded(){return!!this.hass.config.components?.includes("tag")}connectedCallback(){super.connectedCallback(),this.humidorId&&this.targetsOf(this.humidorId).forEach(e=>e.target!=="box"&&this._picked.add(Ie(e))),this.tagLoaded&&this.loadTags()}async loadTags(){try{this._tags=await this.hass.callWS({type:"tag/list"})}catch(e){this._error=r("labels.tagsError",{error:y(e)}),this._tags=[]}}targetsOf(e){let t=this.index.humidors.get(e);if(!t)return[];let i=this.index.data.purchases.filter(s=>{let o=this.index.data.holdings.filter(c=>c.purchase_id===s.id&&c.quantity>0);return o.length&&o[0].humidor_id===t.id}).sort((s,o)=>_(this.index.cigars.get(s.cigar_id)).localeCompare(_(this.index.cigars.get(o.cigar_id))));return[{target:"humidor",humidor_id:t.id},...t.shelves.map(s=>({target:"shelf",humidor_id:t.id,shelf:s})),...i.map(s=>({target:"box",purchase_id:s.id}))]}get humidors(){return this.index.data.humidors.filter(e=>!e.archived||e.id===this.humidorId)}base(){let e=Gs(this.hass);return e.find(t=>t.url===this._prefs.base)?.url??e[0]?.url??window.location.origin}makeLabel(e){let t=Qt(this.index,e);if(t==null)return null;let i=fh(gh(e),this._prefs.style,this.base());return{key:Ie(e),target:e,name:t,detail:vr(this.index,e),link:i,code:kh(i)}}get labels(){return this.humidors.flatMap(e=>this.targetsOf(e.id)).filter(e=>this._picked.has(Ie(e))).map(e=>this.makeLabel(e)).filter(e=>e!=null)}setPrefs(e){this._prefs={...this._prefs,...e},localStorage.setItem($h,JSON.stringify(this._prefs))}toggle(e,t){let i=new Set(this._picked);e.forEach(s=>t?i.add(s):i.delete(s)),this._picked=i}print(e){let t=document.createElement("iframe");t.setAttribute("aria-hidden","true"),t.style.cssText="position:fixed;right:0;bottom:0;width:0;height:0;border:0;",t.srcdoc=`<!DOCTYPE html><html><head><meta charset="utf-8"><title>${Zs(r("labels.printTitle"))}</title><style>@page { margin: 10mm; } html, body { margin: 0; background: #fff; color: #000; }* { -webkit-print-color-adjust: exact; print-color-adjust: exact; }`+Js(this._prefs.size)+`</style></head><body><div class="sheet">${e.map(Qs).join("")}</div></body></html>`,t.onload=()=>{t.contentWindow?.focus(),t.contentWindow?.print(),window.setTimeout(()=>t.remove(),6e4)},document.body.appendChild(t)}async saveImage(e){let[t,i]=xh.large,s=12,o=document.createElement("canvas");o.width=t*s,o.height=i*s;let c=o.getContext("2d");c.fillStyle="#fff",c.fillRect(0,0,o.width,o.height);let d=3*s,u=Math.floor((o.height-d*2)/(e.code.size+8)),p=u*(e.code.size+8),m=Math.round((o.height-p)/2);c.fillStyle="#000",e.code.modules.forEach((N,F)=>N.forEach((S,C)=>S&&c.fillRect(d+(C+4)*u,m+(F+4)*u,u,u)));let g=d*2+p,f=o.width-g-d,b=d+5*s;c.font=`bold ${5*s}px Helvetica, Arial, sans-serif`;for(let N of tf(c,e.name,f).slice(0,4))c.fillText(N,g,b),b+=6*s;e.detail&&(c.font=`${3.6*s}px Helvetica, Arial, sans-serif`,c.fillText(e.detail,g,b,f)),c.font=`${3*s}px Helvetica, Arial, sans-serif`,c.fillText("VITOLA",g,o.height-d);let A=await new Promise(N=>o.toBlob(N,"image/png"));if(!A)return;let L=document.createElement("a");L.href=URL.createObjectURL(A),L.download=`vitola-${e.name.replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-|-$/g,"").toLowerCase()||"label"}.png`,document.body.appendChild(L),L.click(),L.remove(),window.setTimeout(()=>URL.revokeObjectURL(L.href),1e4)}async copy(e){try{await navigator.clipboard.writeText(e),this._copied=!0,window.setTimeout(()=>this._copied=!1,2e3)}catch{this._error=r("labels.copyFailed")}}render(){let e=this.labels;return l`
      ${this._error?l`<div class="error-box">${this._error}</div>`:h}
      <div class="card">
        <h2>${r("labels.qrTitle")}</h2>
        <p class="muted">${r("labels.qrText")}</p>
        <h3>${r("labels.codeOpens")}</h3>
        ${D(Zg,this._prefs.style,t=>t&&this.setPrefs({style:t}),{clearable:!1,label:t=>r(Xg[t])})}
        ${this._prefs.style==="app"?l`<p class="muted">${r("labels.appText")}</p>`:l`<div class="fields">
                <label class="field wide">
                  ${r("labels.address")}
                  <select @change=${t=>this.setPrefs({base:t.target.value})}>
                    ${Gs(this.hass).map(t=>l`<option value=${t.url} ?selected=${t.url===this.base()}>${t.label}: ${t.url}</option>`)}
                  </select>
                </label>
              </div>
              <p class="muted">${r("labels.webText")}</p>`}
        <h3>${r("labels.size")}</h3>
        ${D(Qg,this._prefs.size,t=>t&&this.setPrefs({size:t}),{clearable:!1,label:t=>r(Jg[t])})}
      </div>

      <div class="card">
        <div class="row">
          <h2 class="grow">${r("labels.whatToLabel")}</h2>
          <button class="link" @click=${()=>this._picked=new Set}>${r("labels.none")}</button>
        </div>
        ${this.humidors.length?this.humidors.map(t=>this.renderPicker(t.id)):l`<p class="muted">${r("labels.addHumidorFirst")}</p>`}
      </div>

      <div class="card">
        <div class="row">
          <h2 class="grow">${r("labels.count",{count:e.length})}</h2>
          <button class="primary" ?disabled=${!e.length} @click=${()=>this.print(e)}>${r("labels.print")}</button>
        </div>
        <p class="muted">${r("labels.previewText")}</p>
        <div class="preview">
          ${$t(`<style>${Js(this._prefs.size)}</style>`)}
          <div class="sheet">
            ${e.map(t=>l`<div class="pick" role="button" tabindex="0" @click=${()=>this._big=t} @keydown=${i=>i.key==="Enter"&&(this._big=t)}>
                ${$t(Qs(t))}
              </div>`)}
          </div>
        </div>
      </div>

      ${this.index.readOnly?h:this.renderTags()} ${this._big?this.renderBig(this._big):h}
    `}renderPicker(e){let t=this.targetsOf(e),i=t.map(Ie),s=i.every(c=>this._picked.has(c)),o=this.index.humidors.get(e);return l`<div class="group">
      <div class="row">
        <h3 class="grow">${o.name}</h3>
        <button class="link" @click=${()=>this.toggle(i,!s)}>${s?r("labels.none"):r("labels.all")}</button>
      </div>
      ${t.map(c=>{let d=Ie(c),u=c.target==="humidor"?r("labels.theHumidor"):c.target==="shelf"?r("labels.shelf",{shelf:c.shelf}):r("labels.box",{name:`${Qt(this.index,c)}${vr(this.index,c)?` \xB7 ${vr(this.index,c)}`:""}`});return l`<label class="check">
          <input type="checkbox" .checked=${this._picked.has(d)} @change=${p=>this.toggle([d],p.target.checked)} />
          ${u}
        </label>`})}
    </div>`}renderBig(e){return l`<div class="overlay" @click=${t=>t.target===t.currentTarget&&(this._big=null)}>
      <div class="big card">
        <div class="big-label">
          ${$t(`<style>${Js("large",".big-label")}</style>`)}
          ${$t(Qs(e))}
        </div>
        <p class="muted">${r("labels.thisCodeOpens")}</p>
        <code class="link-text">${e.link}</code>
        <div class="row wrap">
          <button class="primary" @click=${()=>this.saveImage(e)}>${r("labels.saveImage")}</button>
          <button @click=${()=>this.copy(e.link)}>${this._copied?r("labels.copied"):r("labels.copyLink")}</button>
          <span class="grow"></span>
          <button @click=${()=>this._big=null}>${r("common.close")}</button>
        </div>
        <p class="muted">${r("labels.nfcWrite")}</p>
      </div>
    </div>`}get tagTargets(){let e=Object.values(this.index.settings.tag_links??{}),t=[];for(let i of this.humidors)for(let s of this.targetsOf(i.id)){let o=Qt(this.index,s)??"",c=vr(this.index,s);t.push({key:Ie(s),target:s,text:s.target==="box"?r("labels.box",{name:`${o}${c?` \xB7 ${c}`:""}`}):o})}for(let i of e){let s={...i};delete s.open_on_phone,s.target==="box"&&!t.some(o=>o.key===Ie(s))&&t.push({key:Ie(s),target:s,text:r("labels.box",{name:Qt(this.index,s)??r("labels.deletedWord")})})}return[...this.index.data.cigars].sort((i,s)=>_(i).localeCompare(_(s))).forEach(i=>{let s={target:"cigar",cigar_id:i.id};t.push({key:Ie(s),target:s,text:r("labels.cigar",{name:_(i)})})}),t}async link(e,t,i){this._error="";try{let s=t?this.tagTargets.find(o=>o.key===t)?.target??null:null;await P.tagLink(this.hass,e,s,i)}catch(s){this._error=y(s)}}renderTags(){if(!this.tagLoaded)return l`<div class="card">
        <h2>${r("labels.nfcTitle")}</h2>
        <p class="muted">${r("labels.noTagIntegration")}</p>
      </div>`;let e=this.index.settings.tag_links??{},t=this._tags??[],i=this.tagTargets;return l`<div class="card">
      <h2>${r("labels.nfcTitle")}</h2>
      <p class="muted">${r("labels.nfcText")}</p>
      ${this._tags==null?l`<p class="muted">${r("labels.loadingTags")}</p>`:h}
      ${this._tags!=null&&!t.length?l`<p class="muted">${r("labels.noTags")}</p>`:h}
      ${t.map(s=>{let o=e[s.id],c=o?Ie(o):"",d=o&&Qt(this.index,o)==null;return l`<div class="tag">
          <div class="field">
            ${s.name||s.id}
            <select @change=${u=>this.link(s.id,u.target.value,o?.open_on_phone??!0)}>
              <option value="" ?selected=${!o}>${r("labels.notLinked")}</option>
              ${d&&!i.some(u=>u.key===c)?l`<option value=${c} selected>${r("labels.deleted")}</option>`:h}
              ${i.map(u=>l`<option value=${u.key} ?selected=${u.key===c}>${u.text}</option>`)}
            </select>
          </div>
          ${o?l`<label class="check">
                <input
                  type="checkbox"
                  .checked=${o.open_on_phone??!0}
                  @change=${u=>this.link(s.id,c,u.target.checked)}
                />
                ${r("labels.notify")}
              </label>`:h}
        </div>`})}
    </div>`}static{this.styles=[T,k`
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
    `]}};x("vitola-labels-view",Xs);function tf(n,a,e){let t=[],i="";for(let s of a.split(/\s+/)){let o=i?`${i} ${s}`:s;n.measureText(o).width>e&&i?(t.push(i),i=s):i=o}return i&&t.push(i),t}function ht(n,a,e,t,i){let s=Object.values(n.states).filter(o=>t(o.entity_id,o.attributes)).map(o=>({id:o.entity_id,name:o.attributes.friendly_name||o.entity_id})).sort((o,c)=>o.name.localeCompare(c.name));return e&&!s.some(o=>o.id===e)&&s.unshift({id:e,name:e}),l`<label class="field wide">
    ${a}
    <select @change=${o=>i(o.target.value||null)}>
      <option value="" ?selected=${!e}>${r("common.none")}</option>
      ${s.map(o=>l`<option value=${o.id} ?selected=${o.id===e}>${o.name}</option>`)}
    </select>
  </label>`}var Jt=(...n)=>(a,e)=>a.startsWith("sensor.")&&n.includes(e.device_class);var rf=["indoor","outdoor","covered_outdoor"],Sh=()=>({name:"",setting:"indoor",is_home:!0,latitude:null,longitude:null,temperature_entity:null,humidity_entity:null,pm25_entity:null,voc_entity:null,co2_entity:null,notes:""}),ea=class extends w{constructor(){super(...arguments);this._error="";this._busy=!1;this._locating=!1;this._noLocation=!1;this.useMyLocation=async()=>{this._locating=!0,this._noLocation=!1;try{let e=await P.myLocation(this.hass);e.latitude==null||e.longitude==null?this._noLocation=!0:this._v={...this._v,latitude:e.latitude,longitude:e.longitude}}catch(e){this._error=y(e)}finally{this._locating=!1}};this.save=async()=>{if(!this._v.name.trim())return void(this._error=r("place.needName"));this._busy=!0,this._error="";try{this.placeId?await P.update(this.hass,"place",this.placeId,this._v):await P.create(this.hass,"place",this._v),U(this)}catch(e){this._error=y(e)}finally{this._busy=!1}};this.deletePlace=async()=>{if(!(!this.placeId||!confirm(r("place.deleteConfirm",{name:this._v.name})))){this._busy=!0;try{await P.remove(this.hass,"place",this.placeId),U(this)}catch(e){this._error=y(e)}finally{this._busy=!1}}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},placeId:{attribute:!1},_v:{state:!0},_error:{state:!0},_busy:{state:!0},_locating:{state:!0},_noLocation:{state:!0}}}connectedCallback(){if(super.connectedCallback(),this._v)return;let e=this.placeId?this.index.places.get(this.placeId):void 0;if(e){let{id:t,created_at:i,updated_at:s,...o}=e;this._v={...Sh(),...o}}else this._v=Sh()}set(e,t){this._v={...this._v,[e]:t}}coordinate(e,t){return l`<label class="field">
      ${t}
      <input
        type="number"
        inputmode="decimal"
        step="any"
        .value=${this._v[e]==null?"":String(this._v[e])}
        @input=${i=>{let s=i.target.value;this.set(e,s===""?null:Number(s))}}
      />
    </label>`}render(){let e=this._v,t=this.placeId?this.index.data.reviews.filter(i=>i.place_id===this.placeId).length:0;return l`
      <div class="card">
        <label class="field">
          ${r("place.name")}
          <input .value=${e.name} placeholder=${r("place.namePlaceholder")} @input=${i=>this.set("name",i.target.value)} />
        </label>
        ${D(rf,e.setting,i=>i&&this.set("setting",i),{clearable:!1,label:i=>I("setting",i)})}
        <label class="check">
          <input type="checkbox" .checked=${e.is_home} @change=${i=>this.set("is_home",i.target.checked)} />
          ${r("place.atHome")}
        </label>
      </div>

      ${e.is_home?l`<div class="card">
            <h3>${r("place.sensors")}</h3>
            <p class="muted">
              ${r("place.sensorsText")} ${e.setting==="indoor"?r("place.sensorsIndoor"):r("place.sensorsOutdoor")}
            </p>
            <div class="fields">
              ${ht(this.hass,r("common.conditionTemperature"),e.temperature_entity,Jt("temperature"),i=>this.set("temperature_entity",i))}
              ${ht(this.hass,r("common.conditionHumidity"),e.humidity_entity,Jt("humidity"),i=>this.set("humidity_entity",i))}
              ${ht(this.hass,r("common.conditionPm25"),e.pm25_entity,Jt("pm25"),i=>this.set("pm25_entity",i))}
              ${ht(this.hass,r("common.conditionVoc"),e.voc_entity,Jt("volatile_organic_compounds","volatile_organic_compounds_parts"),i=>this.set("voc_entity",i))}
              ${ht(this.hass,r("common.conditionCo2"),e.co2_entity,Jt("carbon_dioxide"),i=>this.set("co2_entity",i))}
            </div>
          </div>`:l`<div class="card">
            <h3>${r("place.location")}</h3>
            <p class="muted">${r("place.locationText")}</p>
            <div class="fields">${this.coordinate("latitude",r("place.latitude"))} ${this.coordinate("longitude",r("place.longitude"))}</div>
            ${this.index.settings.use_location?l`<div class="row locate">
                  <button ?disabled=${this._locating} @click=${this.useMyLocation}>${r("where.useMyLocation")}</button>
                  ${this._noLocation?l`<span class="muted">${r("where.noLocation")}</span>`:h}
                </div>`:h}
          </div>`}

      <div class="card">
        <label class="field">
          ${r("place.notes")}
          <textarea .value=${e.notes} @input=${i=>this.set("notes",i.target.value)}></textarea>
        </label>
      </div>

      ${this._error?l`<div class="error-box">${this._error}</div>`:h}
      <div class="actions">
        ${this.placeId?l`<button class="danger" ?disabled=${this._busy||t>0} title=${t?r("place.usedBy",{count:t}):""} @click=${this.deletePlace}>${r("common.delete")}</button>`:h}
        <span class="grow"></span>
        <button @click=${()=>U(this)}>${r("common.cancel")}</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>${this.placeId?r("common.save"):r("place.add")}</button>
      </div>
    `}static{this.styles=[T,k`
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
    `]}};x("vitola-place-form",ea);var pi=["size","silhouette","wrapper","strength","count","location","date_in","rested","price","score"],ra=["size","silhouette","wrapper","strength","score"],sf={size:"print.colSize",silhouette:"scale.silhouette",wrapper:"print.colWrapper",strength:"print.colStrength",count:"print.colCount",location:"print.colLocation",date_in:"print.colDateIn",rested:"print.colRested",price:"print.colPrice",score:"print.colScore"},ia=n=>r(sf[n]),_r={humidors:null,grouping:"location",columns:["size","strength","count","rested"],prices:!1,photos:!1,title:"",dateLine:!0},af={location:"print.titleLocation",brand:"print.titleBrand",menu:"print.titleMenu"},sa=n=>r(af[n]);function nf(n){return(n.grouping==="menu"?ra:pi).filter(e=>!n.columns.includes(e)&&e!=="price"?!1:e==="price"?n.prices&&n.grouping!=="menu":e==="location"?n.grouping==="brand":!0)}var ta=new Intl.Collator(void 0,{sensitivity:"base",numeric:!0}),Th=(n,a)=>ta.compare(n.name,a.name),hi=n=>r("common.sticks",{count:n}),Ih=n=>r("print.cigarKinds",{count:n});function of(n,a=Date.now()){let e=Math.max(0,Math.floor((a-new Date(n+"T00:00:00").getTime())/864e5));return e>=365*2?r("print.restedYears",{count:Math.floor(e/365)}):e>=60?r("print.restedMonths",{count:Math.floor(e/30.44)}):e>=14?r("print.restedWeeks",{count:Math.floor(e/7)}):r("print.restedDays",{count:e})}function Ch(n,a){return!n||n.price_total==null||!n.quantity?null:{currency:n.currency||a,amount:n.price_total/n.quantity}}function Ph(n,a,e,t=Date.now()){let i=nf(e),s=a.data.currency||n.config.currency||"USD",o=a.data.humidors.filter(S=>!S.archived&&(e.humidors==null||e.humidors.includes(S.id))).sort(Th),c=new Set(o.map(S=>S.id)),d=a.data.holdings.filter(S=>c.has(S.humidor_id)&&S.quantity>0),u=o.length>1,p=new Map,m=S=>(p.has(S)||p.set(S,Y(a.settings,a.averageScore(a.reviewsOf(S)))),p.get(S)),g=S=>{let C=a.humidors.get(S.humidor_id);return[u?C?.name:"",ve(S.shelf,S.compartment)].filter(Boolean).join(" \xB7 ")||C?.name||""},f=(S,C,R)=>{let M=C.reduce((B,G)=>B+G.quantity,0),E=C.map(B=>a.purchases.get(B.purchase_id)).filter(B=>!!B).map(or).sort()[0]??"",H=new Map;for(let B of C){let G=Ch(a.purchases.get(B.purchase_id),s);if(!G)continue;let se=H.get(G.currency)??{amount:0,sticks:0};se.amount+=G.amount*B.quantity,se.sticks+=B.quantity,H.set(G.currency,se)}let O=new Map;for(let B of C)O.set(g(B),(O.get(g(B))??0)+B.quantity);let V=[S.line,S.vitola_name].filter(Boolean).join(" ");return{cigarId:S.id,name:R?_(S):V||S.brand,size:[pe(n,S),I("shape",S.shape),S.box_pressed?r("common.boxPressed"):""].filter(Boolean).join(", "),wrapper:S.wrapper,strength:I("strength",S.strength),count:M,location:[...O.entries()].map(([B,G])=>O.size>1?`${B} (${G})`:B).join("; "),dateIn:E?j(n,E):"",rested:E?of(E,t):"",price:[...H.entries()].sort(([B],[G])=>B.localeCompare(G)).map(([B,G])=>ie(n,G.amount/G.sticks,B)).join(" / "),score:m(S.id),photoId:S.band_photo_id??S.photo_ids?.[0]??null,silhouette:S}},b=(S,C)=>{let R=new Map;for(let M of S){let $=a.cigarOf(M);$&&R.set($.id,[...R.get($.id)??[],M])}return[...R.entries()].map(([M,$])=>f(a.cigars.get(M),$,C)).sort(Th)},A=[],L=S=>S.reduce((C,R)=>C+R.quantity,0);if(e.grouping==="location")for(let S of o){let C=d.filter(E=>E.humidor_id===S.id);if(!C.length)continue;A.push({level:1,title:S.name,note:hi(L(C)),rows:[]});let R=[];for(let E of S.shelves){R.push({shelf:E,compartment:""});for(let H of S.compartments?.[E]??[])R.push({shelf:E,compartment:H})}let M=new Set(R.map(E=>`${E.shelf}${E.compartment}`)),$=E=>{let H=`${E.shelf??""}${E.shelf?E.compartment??"":""}`;return M.has(H)?H:`${E.shelf&&M.has(`${E.shelf}`)?E.shelf:""}`};for(let E of[...R,{shelf:"",compartment:""}]){let H=`${E.shelf}${E.compartment}`,O=C.filter(B=>$(B)===H);if(!O.length)continue;let V=E.shelf?ve(E.shelf,E.compartment):S.shelves.length?r("print.noShelf"):"";V?A.push({level:2,title:V,note:hi(L(O)),rows:b(O,!0)}):A[A.length-1].rows.push(...b(O,!0))}}else{let S=new Map;for(let C of d){let R=a.cigarOf(C)?.brand.trim()||r("print.otherBrand"),M=[...S.keys()].find($=>ta.compare($,R)===0)??R;S.set(M,[...S.get(M)??[],C])}for(let[C,R]of[...S.entries()].sort(([M],[$])=>ta.compare(M,$))){let M=b(R,!1);A.push({level:1,title:C,note:e.grouping==="menu"?"":`${Ih(M.length)}, ${hi(L(R))}`,rows:M})}}let N=new Map,F=0;for(let S of d){let C=Ch(a.purchases.get(S.purchase_id),s);C?N.set(C.currency,(N.get(C.currency)??0)+C.amount*S.quantity):F+=S.quantity}return{title:e.title.trim()||sa(e.grouping),dateLine:e.dateLine?j(n,lf(t)):"",grouping:e.grouping,columns:i,groups:A,totals:{sticks:L(d),cigars:new Set(d.map(S=>a.cigarOf(S)?.id).filter(Boolean)).size,value:[...N.entries()].sort(([S],[C])=>S.localeCompare(C)).map(([S,C])=>({currency:S,amount:C})),unpriced:F}}}function lf(n){let a=new Date(n),e=t=>String(t).padStart(2,"0");return`${a.getFullYear()}-${e(a.getMonth()+1)}-${e(a.getDate())}`}var df={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},X=n=>n.replace(/[&<>"']/g,a=>df[a]);function aa(n,a,e,t=qe()){let i=a.grouping==="menu",s=a.columns,o=!!e,c=s.includes("silhouette"),d=1+(o?1:0)+(i?1+(c?1:0):s.length),u=c?jt(a.groups.flatMap(C=>C.rows.map(R=>R.silhouette))):0,p=C=>`<td class="c-silhouette">${Vr(C.silhouette,{frame:u,palette:"print"})}</td>`,m=C=>{let R=C.photoId?e?.get(C.photoId):void 0;return`<td class="pic">${R?`<img src="${X(R)}" alt="">`:""}</td>`},g=(C,R)=>{if(R==="silhouette")return p(C);let M=R==="count"?String(C.count):C[{date_in:"dateIn"}[R]??R];return`<td class="c-${R}">${X(String(M??""))}</td>`},f=C=>{if(i){let R=s.filter($=>$!=="score"&&$!=="silhouette").map($=>C[$]).filter(Boolean),M=s.includes("score")&&C.score?C.score:"";return`<tr class="row">${o?m(C):""}<td class="name"><span class="item">${X(C.name)}</span>${R.length?`<span class="sub">${X(R.join(" \xB7 "))}</span>`:""}</td>${c?p(C):""}<td class="c-score">${X(M)}</td></tr>`}return`<tr class="row">${o?m(C):""}<td class="name">${X(C.name)}</td>${s.map(R=>g(C,R)).join("")}</tr>`},b=C=>`<tr class="h${C.level}"><td colspan="${d}"><span>${X(C.title)}</span>${C.note?`<span class="note">${X(C.note)}</span>`:""}</td></tr>`,A=[],L=[];for(let C of a.groups)L.push(b(C)),C.rows.length&&(A.push(`<tbody class="keep">${L.join("")}${f(C.rows[0])}</tbody>`),L=[],C.rows.length>1&&A.push(`<tbody>${C.rows.slice(1).map(f).join("")}</tbody>`));let N=a.totals,F=i?"":`<section class="totals"><span>${X(hi(N.sticks))}</span><span>${X(Ih(N.cigars))}</span>${s.includes("price")?N.value.map(C=>`<span>${X(ie(n,C.amount,C.currency))}</span>`).join("")+(N.value.length?"":`<span>${X(r("print.noPrices"))}</span>`)+(N.unpriced&&N.value.length?`<span class="note">${X(r("print.unpriced",{count:N.unpriced}))}</span>`:""):""}</section>`,S=i?"":`<tr class="cols">${o?"<th></th>":""}<th>${X(r("print.colCigar"))}</th>${s.map(C=>`<th class="c-${C}">${X(ia(C))}</th>`).join("")}</tr>`;return`<!DOCTYPE html>
<html lang="${X(t)}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${X(a.title)}</title>
<style>${cf}</style></head>
<body class="${i?"menu":"list"}${o?" photos":""}">
<table>
<thead><tr class="title"><th colspan="${d}"><span class="t">${X(a.title)}</span>${a.dateLine?`<span class="d">${X(a.dateLine)}</span>`:""}</th></tr>${S}</thead>
${A.join(`
`)||`<tbody><tr><td class="empty" colspan="${d}">${X(r("print.empty"))}</td></tr></tbody>`}
</table>
${F}
</body></html>`}var cf=`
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
`;var Eh=["location","brand","menu"],uf={location:"print.groupingLocation",brand:"print.groupingBrand",menu:"print.groupingMenu"},hf={location:"print.helpLocation",brand:"print.helpBrand",menu:"print.helpMenu"},Hh=720;function pf(){let n=window;return n.externalApp?"android":n.webkit?.messageHandlers?.getExternalAuth?"ios":null}var na=class extends w{constructor(){super(...arguments);this._o={..._r};this._doc="";this._busy=!1;this._error="";this._scale=1;this._height=400;this._built="";this._token=0;this.fit=()=>{let e=this.renderRoot.querySelector(".paper"),t=this.frame?.contentDocument;!e||!t?.documentElement||(this._scale=Math.min(1,e.clientWidth/Hh),this._height=t.documentElement.scrollHeight)}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_o:{state:!0},_doc:{state:!0},_busy:{state:!0},_error:{state:!0},_scale:{state:!0},_height:{state:!0}}}get prefsKey(){return`vitola.print.${this.hass?.user?.id??"anyone"}`}connectedCallback(){super.connectedCallback();try{let e=JSON.parse(localStorage.getItem(this.prefsKey)??"null");e&&typeof e=="object"&&(this._o={..._r,...e,grouping:Eh.includes(e.grouping)?e.grouping:_r.grouping,columns:Array.isArray(e.columns)?e.columns.filter(t=>pi.includes(t)):_r.columns,prices:e.prices===!0})}catch{}this._resize=new ResizeObserver(()=>this.fit())}disconnectedCallback(){super.disconnectedCallback(),this._resize?.disconnect()}firstUpdated(){let e=this.renderRoot.querySelector(".paper");e&&this._resize?.observe(e)}set(e){this._o={...this._o,...e},localStorage.setItem(this.prefsKey,JSON.stringify(this._o))}list(){return Ph(this.hass,this.index,this._o)}updated(){let e=JSON.stringify([this._o,this.index.data.holdings.length,this.index.data.purchases.map(t=>t.updated_at).join()]);e!==this._built&&(this._built=e,this.rebuild())}async signedThumbs(e){let t=[...new Set(e.groups.flatMap(s=>s.rows.map(o=>o.photoId)).filter(s=>!!s))],i=new Map;return await Promise.all(t.map(async s=>{try{let o=new URL(await Wt(this.hass,s,"thumb"),location.origin).href,c=new Image;c.src=o,await c.decode(),i.set(s,o)}catch{}})),i}async rebuild(){let e=++this._token;this._busy=!0;try{let t=this.list(),i=this._o.photos?await this.signedThumbs(t):null;if(e!==this._token)return;this._doc=aa(this.hass,t,i,qe()),this._error=""}catch(t){this._error=y(t)}finally{e===this._token&&(this._busy=!1)}}get frame(){return this.renderRoot.querySelector("iframe")}async imagesReady(e){let t=[...e.images].filter(i=>!i.complete);t.length&&await Promise.race([Promise.all(t.map(i=>new Promise(s=>(i.onload=s,i.onerror=s)))),new Promise(i=>setTimeout(i,8e3))])}async print(){let e=this.frame?.contentWindow;e&&(await this.imagesReady(e.document),e.focus(),e.print())}async file(){let e=this.list(),t=null;if(this._o.photos){t=new Map;for(let[o,c]of await this.signedThumbs(e))try{t.set(o,await mf(c))}catch{}}let i=aa(this.hass,e,t,qe()),s=`${e.title.normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^A-Za-z0-9]+/g,"-").replace(/^-|-$/g,"")||"vitola"}.html`;return new File([i],s,{type:"text/html"})}async save(){this._error="";try{let e=await this.file(),t=URL.createObjectURL(e),i=document.createElement("a");i.href=t,i.download=e.name,document.body.appendChild(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(t),6e4)}catch(e){this._error=y(e)}}async share(){this._error="";try{let e=await this.file();await navigator.share({files:[e]})}catch(e){e?.name!=="AbortError"&&(this._error=y(e))}}get canShareFiles(){try{return typeof navigator.share=="function"&&!!navigator.canShare?.({files:[new File([""],"x.html",{type:"text/html"})]})}catch{return!1}}render(){let e=this._o,t=this.index.shownHumidors(),i=p=>e.humidors==null||e.humidors.includes(p),s=(p,m)=>{let g=t.map(f=>f.id).filter(f=>f===p?m:i(f));this.set({humidors:g.length===t.length?null:g})},o=e.grouping==="menu"?ra:pi.filter(p=>p!=="price"&&!(p==="location"&&e.grouping==="location")),c=(p,m)=>this.set({columns:m?[...e.columns.filter(g=>g!==p),p]:e.columns.filter(g=>g!==p)}),d=pf(),u=(p,m,g,f=!1)=>l`<label class="check"><input type="checkbox" .checked=${p} ?disabled=${f} @change=${b=>m(b.target.checked)} />${g}</label>`;return l`
      ${this._error?l`<div class="error-box">${this._error}</div>`:h}
      <div class="card">
        <h3>${r("print.style")}</h3>
        ${D(Eh,e.grouping,p=>p&&this.set({grouping:p}),{clearable:!1,label:p=>r(uf[p])})}
        <p class="muted">${r(hf[e.grouping])}</p>

        ${t.length>1?l`<h3>${r("print.humidors")}</h3>
              <div class="checks">${t.map(p=>u(i(p.id),m=>s(p.id,m),p.name,i(p.id)&&e.humidors?.length===1))}</div>`:h}

        <h3>${r("print.columns")}</h3>
        <div class="checks">${o.map(p=>u(e.columns.includes(p),m=>c(p,m),ia(p)))}</div>
        <div class="checks">
          ${u(e.photos,p=>this.set({photos:p}),r("print.thumbnails"))}
          ${e.grouping==="menu"?h:u(e.prices,p=>this.set({prices:p}),r("print.prices"))}
        </div>

        <h3>${r("print.heading")}</h3>
        <div class="fields">
          <label class="field wide">${r("print.title")}
            <input .value=${e.title} placeholder=${sa(e.grouping)} @change=${p=>this.set({title:p.target.value})} />
          </label>
        </div>
        ${u(e.dateLine,p=>this.set({dateLine:p}),r("print.dateLine"))}
      </div>

      <div class="card">
        <div class="actions first">
          ${d?h:l`<button class="primary" ?disabled=${this._busy||!this._doc} @click=${this.print}>${r("print.print")}</button>`}
          ${this.canShareFiles?l`<button class=${d?"primary":""} ?disabled=${this._busy} @click=${this.share}>${r("print.shareFile")}</button>`:h}
          <button class=${d&&!this.canShareFiles?"primary":""} ?disabled=${this._busy} @click=${this.save}>${r("print.saveFile")}</button>
        </div>
        <p class="muted">
          ${d?r(d==="ios"?"print.appIos":"print.appAndroid"):r("print.browserHint")}
          ${r("print.madeHere")}
        </p>
      </div>

      <div class="paper" style=${`height:${Math.ceil(this._height*this._scale)}px`}>
        <iframe
          title=${r("print.preview")}
          sandbox="allow-same-origin allow-modals"
          .srcdoc=${this._doc}
          style=${`width:${Hh}px;height:${this._height}px;transform:scale(${this._scale})`}
          @load=${this.fit}
        ></iframe>
      </div>
    `}static{this.styles=[T,k`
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
    `]}};x("vitola-print-view",na);async function mf(n){let a=await fetch(n,{credentials:"same-origin"});if(!a.ok)throw new Error(a.statusText);let e=await createImageBitmap(await a.blob()),t=96,i=document.createElement("canvas");i.width=i.height=t;let s=Math.min(e.width,e.height);return i.getContext("2d").drawImage(e,(e.width-s)/2,(e.height-s)/2,s,s,0,0,t,t),i.toDataURL("image/jpeg",.8)}var gf=["single","pack","box","sampler","gift"],mi=["pack","box","sampler"],ff={pack:"purchase.packsPack",box:"purchase.packsBox",sampler:"purchase.packsSampler"},vf={pack:"purchase.sticksPerPack",box:"purchase.sticksPerBox",sampler:"purchase.sticksPerSampler"},_f=["online","brick_and_mortar","duty_free","private"],ee="__new__",Tt="__auto__",pt="__given__",bf=1,me=n=>parseInt(n,10)||0,oa=class extends w{constructor(){super(...arguments);this._lines=[];this._error="";this._busy=!1;this.addLine=()=>{this._lines=[...this._lines,this.newLine()],this.updateComplete.then(()=>{let e=this.renderRoot.querySelectorAll(".line");e[e.length-1]?.scrollIntoView({behavior:"smooth",block:"start"})})};this.save=async()=>{let e=this._order;if(this._error="",e.store===ee&&!e.new_store_name.trim())return void(this._error=r("purchase.newStoreNeedsName"));let t=e.store===ee||e.store===Tt?null:e.store,i=[];for(let[s,o]of this._lines.entries()){let c=this.toLine(o,s,t);if(typeof c=="string")return void(this._error=c);i.push(c)}this._busy=!0;try{if(e.store===ee){let c=await P.create(this.hass,"store",{name:e.new_store_name,kind:e.new_store_kind,...e.new_store_website?{website:e.new_store_website}:{}});i.forEach(d=>d.purchase.store_id=c.id),this._order={...e,store:c.id}}let{purchases:s}=await P.addOrder(this.hass,i),o=new Set(s.map(c=>c.cigar_id));v(this,o.size===1?{view:"cigar",id:s[0].cigar_id}:{view:"humidors"},!0)}catch(s){this._error=y(s)}finally{this._busy=!1}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},cigarId:{attribute:!1},humidorId:{attribute:!1},wishlistId:{attribute:!1},_order:{state:!0},_lines:{state:!0},_error:{state:!0},_busy:{state:!0}}}connectedCallback(){if(super.connectedCallback(),this._order)return;this._order={store:Tt,new_store_name:"",new_store_kind:"brick_and_mortar",new_store_website:"",order_number:"",currency:this.index.data.currency||this.hass.config.currency||"USD",ordered_on:"",received_on:At(),into_humidor_on:At()};let e=this.wishlistId?this.index.data.wishlist?.find(t=>t.id===this.wishlistId):void 0;this._lines=[{...this.newLine(e?.cigar_id??this.cigarId??""),product_url:e?.product_url??""}]}defaultHumidor(){return this.humidorId??this.index.shownHumidors()[0]?.id??""}lineGoal(e){let t=e.cigar===ee?e.newCigar:this.index.cigars.get(e.cigar),i=iu(t,this.index.data.settings);return{aging_goal:i.aging_goal?String(i.aging_goal):"",aging_goal_unit:i.aging_goal_unit}}lineWindow(e){let t=e.cigar===ee?e.newCigar:this.index.cigars.get(e.cigar);return{window:it(su(t,this.index.data.settings))}}newLine(e=""){let t=e||(this.index.data.cigars.length?"":ee);return{...this.lineGoal({cigar:t,newCigar:{}}),goalTyped:!1,...this.lineWindow({cigar:t,newCigar:{}}),windowTyped:!1,key:bf++,product_url:"",cigar:t,newCigar:{},packaging:"box",packs:"1",pack_size:"",quantity:"",quantityTyped:!1,price_total:"",box_code:"",box_date:"",gifted_by:"",notes:"",places:[{humidor_id:this.defaultHumidor(),shelf:"",compartment:"",quantity:"",to:""}]}}setOrder(e,t){this._order={...this._order,[e]:t}}setLine(e,t){this._lines=this._lines.map((i,s)=>{if(s!==e)return i;let o={...i,...t};if(("cigar"in t||"newCigar"in t)&&!o.goalTyped&&(o={...o,...this.lineGoal(o)}),("cigar"in t||"newCigar"in t)&&!o.windowTyped&&(o={...o,...this.lineWindow(o)}),("packs"in t||"pack_size"in t||"packaging"in t)&&!o.quantityTyped){let c=me(o.pack_size);mi.includes(o.packaging)&&c&&(o.quantity=String((me(o.packs)||1)*c))}return o.quantity!==i.quantity&&o.places.length===1&&(o={...o,places:[{...o.places[0],quantity:o.quantity}]}),o})}setPlace(e,t,i){let s=this._lines[e];this.setLine(e,{places:s.places.map((o,c)=>c===t?{...o,...i}:o)})}addPlace(e,t){let i=this._lines[e],s=i.places.reduce((u,p)=>u+me(p.quantity),0),o=Math.max(0,me(i.quantity)-s),c=i.places;if(t&&!o&&c.length===1){let u=mi.includes(i.packaging)?me(i.pack_size):0,p=u&&u<me(c[0].quantity)?u:1;me(c[0].quantity)>p&&(c=[{...c[0],quantity:String(me(c[0].quantity)-p)}],o=p)}let d=t?pt:i.places.find(u=>u.humidor_id!==pt)?.humidor_id??this.defaultHumidor();this.setLine(e,{places:[...c,{humidor_id:d,shelf:"",compartment:"",quantity:o?String(o):"",to:""}]})}removePlace(e,t){this.setLine(e,{places:this._lines[e].places.filter((i,s)=>s!==t)})}removeLine(e){this._lines=this._lines.filter((t,i)=>i!==e)}input(e,t,i,s="text",o={}){return l`<label class="field ${o.class??""}">
      ${i}
      <input
        type=${s}
        inputmode=${o.inputmode??(s==="number"?"decimal":"text")}
        placeholder=${o.placeholder??""}
        min=${o.min??""}
        step=${o.step??"any"}
        .value=${e}
        @input=${c=>t(c.target.value)}
      />
    </label>`}orderInput(e,t,i="text",s={}){return this.input(this._order[e],o=>this.setOrder(e,o),t,i,s)}lineInput(e,t,i,s="text",o={}){return this.input(this._lines[e][t],c=>this.setLine(e,{[t]:c}),i,s,o)}render(){let e=this._order;if(!this.index.shownHumidors().length)return l`<div class="card">
        <p>${r("purchase.noHumidor")}</p>
        <button class="primary" @click=${()=>v(this,{view:"humidor-form"})}>${r("purchase.addHumidor")}</button>
      </div>`;let i=this._lines.map(u=>Oc(u.product_url)).find(Boolean),s=i?this.index.data.stores.find(u=>(u.website??"").replace(/^www\./,"")===i):void 0,o=this._lines.length>1,c=this._lines.reduce((u,p)=>u+(p.packaging==="gift"?0:parseFloat(p.price_total)||0),0),d=this._lines.reduce((u,p)=>u+me(p.quantity),0);return l`
      <div class="card">
        <h3>${r("purchase.whereFrom")}</h3>
        <div class="fields">
          <label class="field">
            ${r("purchase.store")}
            <select @change=${u=>this.setOrder("store",u.target.value)}>
              <option value=${Tt} ?selected=${e.store===Tt}>
                ${i?s?r("purchase.storeFromLink",{name:s.name}):r("purchase.storeNewFromLink",{domain:i}):r("common.none")}
              </option>
              ${this.index.data.stores.map(u=>l`<option value=${u.id} ?selected=${e.store===u.id}>${u.name}</option>`)}
              <option value=${ee} ?selected=${e.store===ee}>${r("purchase.newStore")}</option>
            </select>
          </label>
          ${this.orderInput("order_number",r("purchase.orderNumber"))}
          ${e.store===ee?l`${this.orderInput("new_store_name",r("purchase.storeName"))}
                <label class="field">
                  ${r("purchase.kind")}
                  <select @change=${u=>this.setOrder("new_store_kind",u.target.value)}>
                    ${_f.map(u=>l`<option value=${u} ?selected=${e.new_store_kind===u}>${I("storeKind",u)}</option>`)}
                  </select>
                </label>`:h}
          ${this.orderInput("ordered_on",r("purchase.ordered"),"date")} ${this.orderInput("received_on",r("purchase.received"),"date")}
          ${this.orderInput("into_humidor_on",r("purchase.intoHumidor"),"date")} ${this.orderInput("currency",r("purchase.currency"))}
        </div>
      </div>

      ${this._lines.map((u,p)=>this.renderLine(u,p,o))}

      <button class="add-line" @click=${this.addLine}>${r("purchase.addAnother")}</button>

      ${o?l`<div class="card summary row">
            <span class="grow">${r("common.cigars",{count:this._lines.length})} · ${r("common.sticks",{count:d})}</span>
            ${c?l`<strong>${ie(this.hass,c,e.currency)}</strong>`:h}
          </div>`:h}
      ${this._error?l`<div class="error-box">${this._error}</div>`:h}
      <div class="actions">
        <button @click=${()=>U(this)}>${r("common.cancel")}</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>
          ${o?r("purchase.saveOrder"):r("purchase.savePurchase")}
        </button>
      </div>
    `}setLink(e,t){let i=this._lines[e].link??{busy:!1,error:"",ticks:{}};this._lines=this._lines.map((s,o)=>o===e?{...s,link:{...i,...t}}:s)}async readLink(e){let t=this._lines[e].product_url.trim();if(!/^https?:\/\//i.test(t))return this.setLink(e,{error:r("purchase.pasteHttps"),found:void 0});this.setLink(e,{busy:!0,error:"",found:void 0});try{let i=await P.readLink(this.hass,t),s=this._lines[e],o={store:this._order.store===Tt&&!!(i.store_id||i.store_name),cigar:!!(i.cigar_id||i.cigar.brand)&&(s.cigar===""||s.cigar===ee),pack:!!i.packaging&&!s.quantityTyped,price:i.price!=null&&!s.price_total,image:!1};this.setLink(e,{busy:!1,found:i,ticks:o})}catch(i){this.setLink(e,{busy:!1,error:y(i)})}}async applyLink(e){let t=this._lines[e].link,i=t?.found;if(!t||!i)return;let s=t.ticks,o=this._lines[e],c={};if(s.cigar)if(i.cigar_id)c.cigar=i.cigar_id;else{let d={...o.newCigar};for(let[u,p]of Object.entries(i.cigar)){let m=u;p!=null&&p!==""&&(d[m]==null||d[m]==="")&&(d[m]=p)}c.cigar=ee,c.newCigar=d}if(s.pack&&i.packaging&&(c.packaging=i.packaging,i.packaging==="single"?c.quantity="1":i.pack_size&&(c.pack_size=String(i.pack_size),c.packs=o.packs||"1")),s.price&&i.price!=null&&(c.price_total=String(i.price)),this.setLine(e,c),s.price&&i.currency&&i.currency!==this._order.currency&&(this._lines.some((u,p)=>p!==e&&u.price_total)||this.setOrder("currency",i.currency)),s.store&&this._order.store===Tt&&(i.store_id?this.setOrder("store",i.store_id):i.store_name&&(this._order={...this._order,store:ee,new_store_name:i.store_name,new_store_kind:"online",new_store_website:i.facts.domain??""})),s.image&&i.image_url&&(c.cigar??o.cigar)===ee){this.setLink(e,{busy:!0});try{let d=await P.linkImage(this.hass,i.image_url),u=this._lines[e];this.setLine(e,{newCigar:{...u.newCigar,photo_ids:[...u.newCigar.photo_ids??[],d.id]}}),this.setLink(e,{busy:!1,found:void 0})}catch(d){this.setLink(e,{busy:!1,error:r("purchase.pictureFailed",{error:y(d)}),found:void 0})}return}this.setLink(e,{found:void 0})}renderLink(e,t){let i=e.link,s=i?.found,o=l`<div class="wide row link-row">
      <button class="link" ?disabled=${!e.product_url.trim()||i?.busy} @click=${()=>this.readLink(t)}>
        ${i?.busy?r("purchase.reading"):r("purchase.fillFromLink")}
      </button>
      <span class="muted small">${r("purchase.fillFromLinkHint")}</span>
    </div>`;if(!s)return l`${o}${i?.error?l`<div class="wide error-box">${i.error}</div>`:h}`;let c=(f,b,A=!1)=>l`<label class="tick">
      <input
        type="checkbox"
        .checked=${i.ticks[f]&&!A}
        ?disabled=${A}
        @change=${L=>this.setLink(t,{ticks:{...i.ticks,[f]:L.target.checked}})}
      />
      <span>${b}</span>
    </label>`,d=s.cigar_id?this.index.cigars.get(s.cigar_id):void 0,u=s.store_id?this.index.stores.get(s.store_id)?.name:s.store_name,p=s.cigar,m=d?l`${r("purchase.foundCigar")} <strong>${_(d)}</strong> ${r("purchase.foundAlready")}`:l`${r("purchase.foundNewCigar")} <strong>${[p.brand,p.line].filter(Boolean).join(" ")}</strong>${p.shape?`, ${I("shape",p.shape)}`:""}${p.length_mm&&p.ring_gauge?`, ${p.length_mm} mm \xD7 ${p.ring_gauge}`:""}`,g=!s.cigar_id&&(i.ticks.cigar||e.cigar===ee);return l`<div class="wide found">
      <div class="muted small">${r("purchase.foundOn",{domain:s.facts.domain,name:s.name||s.facts.product_name})}</div>
      ${u?c("store",l`${r("purchase.foundStore")} <strong>${u}</strong>${s.store_id?"":` ${r("purchase.foundNew")}`}`,this._order.store!==Tt):h}
      ${p.brand||d?c("cigar",m):h}
      ${s.packaging?c("pack",s.pack_size&&s.packaging!=="single"?r("purchase.packOf",{packaging:I("packaging",s.packaging),size:s.pack_size}):I("packaging",s.packaging)):h}
      ${s.price!=null?c("price",l`${r("purchase.foundPrice")} <strong>${ie(this.hass,s.price,s.currency??this._order.currency)}</strong>`):h}
      ${s.image_url?c("image",g?r("purchase.useStorePicture"):r("purchase.useStorePictureNewOnly"),!g):h}
      <div class="row">
        <button class="link" @click=${()=>this.setLink(t,{found:void 0})}>${r("purchase.dismiss")}</button>
        <span class="grow"></span>
        <button class="primary" ?disabled=${i.busy} @click=${()=>this.applyLink(t)}>${i.busy?r("purchase.fetchingPicture"):r("purchase.useThese")}</button>
      </div>
      <div class="muted small">${r("purchase.foundHintPurchase")}</div>
    </div>`}renderLine(e,t,i){let s=[...this.index.data.cigars].sort((m,g)=>_(m).localeCompare(_(g))),o=me(e.quantity),c=e.places.reduce((m,g)=>m+me(g.quantity),0),d=parseFloat(e.price_total),u=mi.includes(e.packaging),p=e.places.some(m=>m.humidor_id===pt);return l`
      <div class="card line">
        <div class="row head">
          <h3 class="grow">${i?r("purchase.cigarN",{n:t+1}):r("purchase.cigar")}</h3>
          ${i?l`<button class="link danger" @click=${()=>this.removeLine(t)}>${r("common.remove")}</button>`:h}
        </div>
        <div class="fields">
          ${this.lineInput(t,"product_url",r("purchase.productLink"),"url",{class:"wide",placeholder:"https://\u2026",inputmode:"url"})}
          ${this.renderLink(e,t)}
          <label class="field wide">
            ${r("purchase.cigarRequired")}
            <select @change=${m=>this.setLine(t,{cigar:m.target.value})}>
              <option value="" ?selected=${e.cigar===""} disabled>${r("purchase.pickCigar")}</option>
              ${s.map(m=>l`<option value=${m.id} ?selected=${e.cigar===m.id}>${_(m)}</option>`)}
              <option value=${ee} ?selected=${e.cigar===ee}>${r("purchase.newCigar")}</option>
            </select>
          </label>
        </div>
        ${e.cigar===ee?l`<vitola-cigar-fields
              scan
              .hass=${this.hass}
              .values=${e.newCigar}
              @use-cigar=${m=>this.setLine(t,{cigar:m.detail})}
              @change=${m=>this.setLine(t,{newCigar:m.target.values})}
            ></vitola-cigar-fields>`:h}

        <div class="fields">
          <label class="field">
            ${r("purchase.packaging")}
            <select @change=${m=>this.setLine(t,{packaging:m.target.value})}>
              ${gf.map(m=>l`<option value=${m} ?selected=${e.packaging===m}>${I("packaging",m)}</option>`)}
            </select>
          </label>
          ${u?l`${this.lineInput(t,"packs",r(ff[e.packaging]),"number",{min:"1",step:"1",inputmode:"numeric"})}
                ${this.lineInput(t,"pack_size",r(vf[e.packaging]),"number",{min:"1",step:"1",inputmode:"numeric"})}`:h}
          ${this.input(e.quantity,m=>this.setLine(t,{quantity:m,quantityTyped:m!==""}),r("purchase.sticksRequired"),"number",{min:"1",step:"1",inputmode:"numeric"})}
          ${e.packaging==="gift"?this.lineInput(t,"gifted_by",r("purchase.giftFrom")):this.lineInput(t,"price_total",r("purchase.price"),"number",{min:"0"})}
          ${e.packaging==="box"?l`${this.lineInput(t,"box_code",r("purchase.boxCode"))} ${this.lineInput(t,"box_date",r("purchase.boxDate"),"date")}`:h}
          ${rt(r("purchase.restGoal"),{amount:e.aging_goal,unit:e.aging_goal_unit},(m,g)=>this.setLine(t,{aging_goal:m,aging_goal_unit:g,goalTyped:!0}))}
          ${st(r("purchase.smokeWithin"),e.window,m=>this.setLine(t,{window:m,windowTyped:!0}),r("purchase.smokeBy"))}
        </div>
        ${!isNaN(d)&&o?l`<div class="muted">${r("purchase.perStick",{price:ie(this.hass,d/o,this._order.currency)})}</div>`:h}
        ${this.readyHint(e)}

        <h4>${r("purchase.putThemIn")}</h4>
        ${e.places.map((m,g)=>this.renderPlace(t,g,m,e.places.length))}
        <div class="row">
          <span class="grow muted ${o&&c!==o?"bad":""}">
            ${o?r("purchase.placed",{placed:c,quantity:o}):""}
          </span>
          <button class="link" @click=${()=>this.addPlace(t,!1)}>${r("purchase.split")}</button>
          ${p?h:l`<button class="link" @click=${()=>this.addPlace(t,!0)}>${r("purchase.giveSomeAway")}</button>`}
        </div>
        ${this.lineInput(t,"notes",r("purchase.notes"),"text",{class:"wide"})}
      </div>
    `}readyHint(e){let t=Re(e.aging_goal,e.aging_goal_unit),i=this._order,s=i.into_humidor_on||i.received_on||i.ordered_on||At(),o=Ne({into_humidor_on:s,...t,...Fe(e.window)}),c=o?r("purchase.smokeByHint",{date:j(this.hass,o)}):"";if(!t.aging_goal)return c?l`<div class="muted">${c}</div>`:h;let d=Dr(new Date(s+"T00:00:00"),t.aging_goal,t.aging_goal_unit),u=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;return l`<div class="muted">
      ${r("purchase.readyHint",{date:j(this.hass,u),goal:ae(t.aging_goal,t.aging_goal_unit)})}
      ${c?l`· ${c}`:h}
    </div>`}renderPlace(e,t,i,s){let o=this.index.shownHumidors(),c=this.index.humidors.get(i.humidor_id),d=i.humidor_id===pt,u=this._lines[e].places.some((p,m)=>m!==t&&p.humidor_id===pt);return l`<div class="placement">
      <label class="field">
        ${d?r("purchase.where"):r("purchase.humidor")}
        <select @change=${p=>this.setPlace(e,t,{humidor_id:p.target.value,shelf:"",compartment:""})}>
          ${o.map(p=>l`<option value=${p.id} ?selected=${p.id===i.humidor_id}>${p.name}</option>`)}
          ${u?h:l`<option value=${pt} ?selected=${d}>${r("purchase.givenAway")}</option>`}
        </select>
      </label>
      ${d?l`<label class="field">
            ${r("purchase.to")}
            <input
              placeholder=${r("purchase.toPlaceholder")}
              .value=${i.to}
              @input=${p=>this.setPlace(e,t,{to:p.target.value})}
            />
          </label>`:c?.shelves.length?Nr(c,i,p=>this.setPlace(e,t,p)):l`<span></span>`}
      <label class="field qty">
        ${r("purchase.sticks")}
        <input
          type="number"
          inputmode="numeric"
          min="1"
          .value=${i.quantity}
          @input=${p=>this.setPlace(e,t,{quantity:p.target.value})}
        />
      </label>
      ${s>1?l`<button class="link danger remove" aria-label=${r("common.remove")} @click=${()=>this.removePlace(e,t)}>✕</button>`:h}
    </div>`}toLine(e,t,i){let s=this._order,o=m=>this._lines.length>1?r("purchase.lineError",{n:t+1,error:m}):m;if(!e.cigar)return o(r("purchase.pickOrNew"));if(e.cigar===ee&&!e.newCigar.brand?.trim())return o(r("purchase.newNeedsBrand"));let c=me(e.quantity);if(c<1)return o(r("purchase.howManySticks"));let d=m=>m.trim()===""?null:Number(m),u=e.places.filter(m=>m.humidor_id!==pt).map(m=>({humidor_id:m.humidor_id,shelf:m.shelf||null,compartment:m.shelf&&m.compartment||null,quantity:me(m.quantity)})),p=e.places.find(m=>m.humidor_id===pt);return{purchase:{cigar_id:e.cigar===ee?"new":e.cigar,store_id:i,product_url:e.product_url.trim()||null,order_number:s.order_number,packaging:e.packaging,pack_size:mi.includes(e.packaging)?d(e.pack_size):null,quantity:c,price_total:e.packaging==="gift"?null:d(e.price_total),currency:s.currency.trim()||null,ordered_on:s.ordered_on||null,received_on:s.received_on||null,into_humidor_on:s.into_humidor_on||null,box_code:e.packaging==="box"?e.box_code:"",box_date:e.packaging==="box"&&e.box_date||null,gifted_by:e.packaging==="gift"?e.gifted_by:"",notes:e.notes,...Re(e.aging_goal,e.aging_goal_unit),...Fe(e.window)},placements:u,...e.cigar===ee?{new_cigar:e.newCigar}:{},...p?{given_away:{quantity:me(p.quantity),to:p.to.trim()}}:{}}}static{this.styles=[T,k`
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
    `]}};x("vitola-purchase-form",oa);var yf=["single","pack","box","sampler","gift"],Lh=["pack","box","sampler"],kf=["online","brick_and_mortar","duty_free","private"],wf={pack:"purchase.sticksPerPack",box:"purchase.sticksPerBox",sampler:"purchase.sticksPerSampler"},Ah="",gi="__new__",Xe=n=>n==null?"":String(n),la=class extends w{constructor(){super(...arguments);this._error="";this._busy=!1;this.save=async()=>{let e=this._f;if(this._error="",e.store===gi&&!e.new_store_name.trim())return void(this._error=r("purchase.newStoreNeedsName"));let t=s=>s.trim()===""?null:Number(s),i={order_number:e.order_number,product_url:e.product_url.trim()||null,packaging:e.packaging,pack_size:Lh.includes(e.packaging)?t(e.pack_size):null,price_total:e.packaging==="gift"?null:t(e.price_total),currency:e.currency.trim()||null,ordered_on:e.ordered_on||null,received_on:e.received_on||null,into_humidor_on:e.into_humidor_on||null,box_code:e.packaging==="box"?e.box_code:"",box_date:e.packaging==="box"&&e.box_date||null,gifted_by:e.packaging==="gift"?e.gifted_by:"",notes:e.notes,...Re(e.aging_goal,e.aging_goal_unit),...Fe(e.window)};this._busy=!0;try{let s=e.store||null;if(e.store===gi){let o=await P.create(this.hass,"store",{name:e.new_store_name,kind:e.new_store_kind});s=o.id,this._f={...e,store:o.id}}await P.update(this.hass,"purchase",this.purchaseId,{...i,store_id:s}),U(this)}catch(s){this._error=y(s)}finally{this._busy=!1}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},purchaseId:{attribute:!1},_f:{state:!0},_error:{state:!0},_busy:{state:!0}}}connectedCallback(){if(super.connectedCallback(),this._f)return;let e=this.index.purchases.get(this.purchaseId);e&&(this._f={store:e.store_id??Ah,new_store_name:"",new_store_kind:"brick_and_mortar",order_number:e.order_number,product_url:Xe(e.product_url),packaging:e.packaging,pack_size:Xe(e.pack_size),price_total:Xe(e.price_total),currency:Xe(e.currency),ordered_on:Xe(e.ordered_on),received_on:Xe(e.received_on),into_humidor_on:Xe(e.into_humidor_on),box_code:e.box_code,box_date:Xe(e.box_date),gifted_by:e.gifted_by,notes:e.notes,aging_goal:Xe(e.aging_goal),aging_goal_unit:e.aging_goal_unit||"months",window:it(e)})}set(e,t){this._f={...this._f,[e]:t}}input(e,t,i="text",s={}){return l`<label class="field ${s.class??""}">
      ${t}
      <input
        type=${i}
        inputmode=${s.inputmode??(i==="number"?"decimal":"text")}
        placeholder=${s.placeholder??""}
        min=${s.min??""}
        step=${s.step??"any"}
        .value=${this._f[e]}
        @input=${o=>this.set(e,o.target.value)}
      />
    </label>`}select(e,t,i){return l`<label class="field">
      ${t}
      <select @change=${s=>this.set(e,s.target.value)}>
        ${i.map(([s,o])=>l`<option value=${s} ?selected=${this._f[e]===s}>${o}</option>`)}
      </select>
    </label>`}render(){let e=this.index.purchases.get(this.purchaseId),t=this._f;if(!e||!t)return l`<div class="card">${r("purchase.deleted")}</div>`;let i=this.index.cigars.get(e.cigar_id),s=Lh.includes(t.packaging),o=parseFloat(t.price_total),c=[[Ah,r("common.none")],...this.index.data.stores.map(d=>[d.id,d.name]),[gi,r("purchase.newStore")]];return l`
      <div class="card">
        <h3>${_(i)}</h3>
        <p class="muted">
          ${r("purchase.editCount",{count:e.quantity})}
          ${e.order_id?r("purchase.editOrderNote"):h}
        </p>
      </div>

      <div class="card">
        <h3>${r("purchase.whereFrom")}</h3>
        <div class="fields">
          ${this.select("store",r("purchase.store"),c)} ${this.input("order_number",r("purchase.orderNumber"))}
          ${t.store===gi?l`${this.input("new_store_name",r("purchase.storeName"))}
              ${this.select("new_store_kind",r("purchase.kind"),kf.map(d=>[d,I("storeKind",d)]))}`:h}
          ${this.input("product_url",r("purchase.productLink"),"url",{class:"wide",placeholder:"https://\u2026",inputmode:"url"})}
          ${this.input("ordered_on",r("purchase.ordered"),"date")} ${this.input("received_on",r("purchase.received"),"date")}
          ${this.input("into_humidor_on",r("purchase.intoHumidor"),"date")}
          ${rt(r("purchase.restGoal"),{amount:t.aging_goal,unit:t.aging_goal_unit},(d,u)=>{this._f={...this._f,aging_goal:d,aging_goal_unit:u}})}
          ${st(r("purchase.smokeWithin"),t.window,d=>{this._f={...this._f,window:d}},r("purchase.smokeBy"))}
        </div>
        <div class="muted">${Se(ce(this.preview(e,t)))} ${Br(this.hass,this.preview(e,t))}</div>
      </div>

      <div class="card">
        <h3>${r("purchase.what")}</h3>
        <div class="fields">
          ${this.select("packaging",r("purchase.packaging"),yf.map(d=>[d,I("packaging",d)]))}
          ${s?this.input("pack_size",r(wf[t.packaging]),"number",{min:"1",step:"1",inputmode:"numeric"}):h}
          ${t.packaging==="gift"?this.input("gifted_by",r("purchase.giftFrom")):l`${this.input("price_total",r("purchase.price"),"number",{min:"0"})} ${this.input("currency",r("purchase.currency"))}`}
          ${t.packaging==="box"?l`${this.input("box_code",r("purchase.boxCode"))} ${this.input("box_date",r("purchase.boxDate"),"date")}`:h}
        </div>
        ${t.packaging!=="gift"&&!isNaN(o)?l`<div class="muted">${r("purchase.perStick",{price:ie(this.hass,o/e.quantity,t.currency||null)})}</div>`:h}
        <label class="field">
          ${r("purchase.notes")}
          <textarea .value=${t.notes} @input=${d=>this.set("notes",d.target.value)}></textarea>
        </label>
      </div>

      ${this._error?l`<div class="error-box">${this._error}</div>`:h}
      <div class="actions">
        <button @click=${()=>U(this)}>${r("common.cancel")}</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>${r("common.save")}</button>
      </div>
    `}preview(e,t){return{...e,ordered_on:t.ordered_on||null,received_on:t.received_on||null,into_humidor_on:t.into_humidor_on||null,box_date:t.packaging==="box"&&t.box_date||null,...Re(t.aging_goal,t.aging_goal_unit),...Fe(t.window)}}static{this.styles=[T,k`
      h3 {
        margin: 0 0 8px;
      }
      textarea {
        margin-top: 4px;
      }
    `]}};x("vitola-purchase-edit-form",la);var xf=["indoor","outdoor","covered_outdoor"],da=["pm25","voc","co2"],$f=["straight","v_cut","punch","none"],Sf=["torch","soft_flame","cedar","matches"],Tf=["even","some_correction","canoe","tunnel"],Cf=["flaky","medium","firm"],If=["yes","maybe","no"],Pf=[1,2,3,4,5],Ef=["reviewForm.draw1","reviewForm.draw2","reviewForm.draw3","reviewForm.draw4","reviewForm.draw5"],Hf=["reviewForm.drinkCoffee","reviewForm.drinkEspresso","reviewForm.drinkWhisky","reviewForm.drinkBourbon","reviewForm.drinkRum","reviewForm.drinkCognac","reviewForm.drinkPort","reviewForm.drinkBeer","reviewForm.drinkWine","reviewForm.drinkTea","reviewForm.drinkWater","reviewForm.drinkSoda"],ge="new",Mh=()=>({cigar_id:"",purchase_id:null,humidor_id:null,duration_min:null,place_id:null,setting:null,occasion:"",pairing_drink:"",pairing_notes:"",cut:null,light:null,draw:null,burn:null,ash_color:"",ash_firmness:null,ash_hold:"",wrapper_condition:"",thirds:{first:ri(),second:ri(),final:ri()},aroma:"",retrohale:"",finish:"",score:null,would_buy_again:null,favorite:!1,summary:"",conditions:{},photo_ids:[],tags:[],gathering_id:null}),ca=class extends w{constructor(){super(...arguments);this._source="";this._newCigar={};this._started="";this._score=null;this._third="first";this._fetching=!1;this._error="";this._busy=!1;this._startError="";this._fromLocation=!1;this._placePicked=!1;this._whereAsked=0;this._with=!1;this._people=[];this._users=[];this._fetched=!1;this._stored={score:null,shown:null};this._edited=new Set;this.startNow=async()=>{if(this._startError="",!this.cigarId&&this._source!==ge)return void(this._startError=r("reviewForm.errPick"));if(this._source===ge&&!this._newCigar.brand?.trim())return void(this._startError=r("reviewForm.errBrand"));this._busy=!0;try{let e=this.holdingId,t=await P.smokeStart(this.hass,{...e?{holding_id:e}:this._source===ge?{new_cigar:this._newCigar}:{cigar_id:this.cigarId},place_id:this._v.place_id,setting:this._v.setting});v(this,{view:"smoke",id:t.id},!0)}catch(e){this._startError=y(e)}finally{this._busy=!1}};this.save=async()=>{this._error="";let e=Number(this.index.settings.score_scale);if(this._score!=null&&(this._score<0||this._score>e))return void(this._error=r("reviewForm.errScore",{scale:e}));if(!this.editing&&!this.cigarId&&this._source!==ge)return void(this._error=r("reviewForm.errPick"));if(this._source===ge&&!this._newCigar.brand?.trim())return void(this._error=r("reviewForm.errBrand"));if(!this._started)return void(this._error=r("reviewForm.errWhen"));let{cigar_id:t,purchase_id:i,humidor_id:s,...o}=this._v,c={...o,started_at:Me(this._started),score:this.editing&&this._score===this._stored.shown?this._stored.score:Dc(this.index.settings,this._score)};this._busy=!0;try{let d;if(this.editing)d=await P.update(this.hass,"review",this.route.id,c);else{let u=this.holdingId;if(!u&&this._source!==ge&&Object.assign(c,{cigar_id:this.cigarId,purchase_id:i,humidor_id:s}),this._with)return void await this.saveGathering(c);this.route.gatheringId&&!this._edited.size&&!this._fetched&&(c.conditions={}),d=await P.logReview(this.hass,c,{holding_id:u,new_cigar:this._source===ge?this._newCigar:void 0,fill_conditions:!this._fetched})}v(this,{view:"review",id:d.id},!0)}catch(d){this._error=y(d)}finally{this._busy=!1}};this.deleteReview=async()=>{if(!(!this.route.id||!confirm(r("reviewForm.confirmDelete")))){this._busy=!0;try{await P.remove(this.hass,"review",this.route.id),v(this,{view:"journal"},!0)}catch(e){this._error=y(e)}finally{this._busy=!1}}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},route:{attribute:!1},_v:{state:!0},_source:{state:!0},_newCigar:{state:!0},_started:{state:!0},_score:{state:!0},_third:{state:!0},_fetching:{state:!0},_error:{state:!0},_busy:{state:!0},_startError:{state:!0},_fromLocation:{state:!0},_with:{state:!0},_people:{state:!0},_users:{state:!0}}}connectedCallback(){if(super.connectedCallback(),this._v)return;let e=this.route.id?this.index.reviews.get(this.route.id):void 0;if(e){let{id:o,created_at:c,updated_at:d,created_by:u,smoked_by:p,started_at:m,live:g,...f}=e;this._v=structuredClone({...Mh(),...f}),this._started=Ae(m),this._score=et(this.index.settings,e.score),this._stored={score:e.score,shown:this._score},this._edited=new Set(Object.entries(e.conditions).filter(([,b])=>!b.source||b.source==="manual").map(([b])=>b)),this._fetched=!0;return}this._v=Mh(),this._started=Ae(null),W.users(this.hass).then(o=>this._users=o).catch(()=>{});let t=te(this.index,this.route.gatheringId);if(t){this._v={...this._v,gathering_id:t.id,place_id:t.place_id,setting:t.setting,conditions:rs(t.conditions)},this._started=Ae(t.started_at),this.index.data.holdings.length||(this._source=this.index.data.cigars.length?"":ge);return}let i=this.index.reviewsOf()[0],s=i?.place_id&&this.index.places.get(i.place_id)||this.index.data.places[0];if(s&&(this._v={...this._v,place_id:s.id,setting:s.setting}),this.route.purchaseId){let o=this.index.purchases.get(this.route.purchaseId);o&&(this._v={...this._v,cigar_id:o.cigar_id,purchase_id:o.id,humidor_id:this.route.humidorId??null})}else this.route.cigarId?this._v={...this._v,cigar_id:this.route.cigarId}:!this.route.holdingId&&!this.index.data.holdings.length&&(this._source=this.index.data.cigars.length?"":ge);this.fetchConditions(),this.suggestPlace()}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this._fetchTimer)}get editing(){return!!this.route.id}get holdingId(){return this.route.holdingId?this.route.holdingId:this._source.startsWith("h:")?this._source.slice(2):void 0}get cigarId(){let e=this.holdingId?this.index.holdings.get(this.holdingId):void 0;return e?this.index.purchases.get(e.purchase_id)?.cigar_id:this._source.startsWith("c:")?this._source.slice(2):this._v.cigar_id||void 0}set(e,t){this._v={...this._v,[e]:t}}setThird(e,t){this._v={...this._v,thirds:{...this._v.thirds,[e]:{...this._v.thirds[e],...t}}}}async suggestPlace(){if(this.editing||this._v.gathering_id||this._placePicked||!this.index.settings.use_location||!this._started)return;let e=++this._whereAsked;try{let t=await P.where(this.hass,Me(this._started));if(e!==this._whereAsked||this._placePicked)return;let i=t.place_id?this.index.places.get(t.place_id):void 0;if(!i)return void(this._fromLocation=!1);let s=i.id!==this._v.place_id;this._v={...this._v,place_id:i.id,setting:i.setting},this._fromLocation=!0,s&&this.fetchConditions()}catch{}}fetchConditions(e=300){window.clearTimeout(this._fetchTimer),this._fetchTimer=window.setTimeout(()=>this.doFetch(),e)}async doFetch(){if(this._started){this._fetching=!0;try{let e=await P.conditions(this.hass,{place_id:this._v.place_id,started_at:Me(this._started),holding_id:this.holdingId??null,humidor_id:this._v.humidor_id,setting:this._v.setting,duration_min:this._v.duration_min}),t={};for(let[i,s]of Object.entries(this._v.conditions))(this._edited.has(i)||this.editing&&!(i in e))&&(t[i]=s);for(let[i,s]of Object.entries(e))this._edited.has(i)||(t[i]=s);this.set("conditions",t),this._fetched=!0}catch(e){this._error=y(e)}finally{this._fetching=!1}}}conditionKeys(){let t=["temperature","humidity",...this._v.setting&&this._v.setting!=="indoor"?["wind_speed","condition"]:[]],i=this._v.place_id?this.index.places.get(this._v.place_id):void 0;if(i?.is_home)for(let s of da)i[`${s}_entity`]&&t.push(s);for(let s of Mt)this._v.conditions[s]&&!t.includes(s)&&t.push(s);return t}defaultUnit(e){let t=this.hass.config.unit_system;if(e==="temperature"||e==="dew_point")return t.temperature;if(e==="humidity"||e==="humidor_humidity_7d")return"%";if(e==="wind_speed"||e==="wind_gust")return t.wind_speed??null;if(da.includes(e)){let s=(this._v.place_id?this.index.places.get(this._v.place_id):void 0)?.[`${e}_entity`],o=s?this.hass.states[s]?.attributes.unit_of_measurement:void 0;if(o)return String(o);if(e==="pm25")return"\xB5g/m\xB3";if(e==="co2")return"ppm"}return null}editCondition(e,t){let i={...this._v.conditions};if(this._edited.add(e),t.trim()==="")delete i[e];else{let s=e==="condition"?t:Number(t);if(e!=="condition"&&Number.isNaN(s))return;i[e]={value:s,unit:i[e]?.unit??this.defaultUnit(e),source:"manual"}}this.set("conditions",i)}render(){if(this.route.holdingId&&!this._busy&&!this.index.holdings.has(this.route.holdingId))return tt(this,r("reviewForm.goneTitle"),r("reviewForm.goneText"));let e=this.editing?this.index.reviews.get(this.route.id):void 0;if(e&&!this.index.canEditReview(e,this.hass.user?.id))return Rt();let t=this._v,i=t.place_id?this.index.places.get(t.place_id):void 0,s=this.index.settings,o=Number(s.score_scale),c=this.editing?this.index.reviews.get(this.route.id)?.live:null;return l`
      ${this.renderStick()}
      ${c?.auto_closed&&t.duration_min==null?l`<div class="card note">${r("reviewForm.autoClosed",{hours:Math.round(this.index.data.session_limit_min/60)})}</div>`:h}
      ${this.renderWith()}

      <div class="card">
        <h3>${r("reviewForm.whenWhere")}</h3>
        <div class="fields">
          <label class="field started">
            ${r("reviewForm.started")}
            <input
              type="datetime-local"
              .value=${this._started}
              @change=${d=>{this._started=d.target.value,this.fetchConditions(),this.suggestPlace()}}
            />
          </label>
          <label class="field">
            ${r("reviewForm.minutes")}
            <input
              type="number"
              inputmode="numeric"
              min="0"
              placeholder="75"
              .value=${t.duration_min==null?"":String(t.duration_min)}
              @input=${d=>{let u=d.target.value;this.set("duration_min",u===""?null:parseInt(u,10)),this.fetchConditions(600)}}
            />
          </label>
          <label class="field wide">
            ${r("reviewForm.place")}
            <select
              @change=${d=>{let u=d.target.value||null;if(u==="__new__")return v(this,{view:"place-form"});this._placePicked=!0,this._fromLocation=!1,this._v={...this._v,place_id:u,setting:u?this.index.places.get(u).setting:this._v.setting},this.fetchConditions()}}
            >
              <option value="" ?selected=${!t.place_id}>${r("common.notSet")}</option>
              ${this.index.data.places.map(d=>l`<option value=${d.id} ?selected=${d.id===t.place_id}>${d.name}</option>`)}
              ${this.index.readOnly?h:l`<option value="__new__">${r("reviewForm.newPlace")}</option>`}
            </select>
            ${this._fromLocation?l`<span class="muted">${r("where.fromLocation")}</span>`:h}
          </label>
        </div>
        ${D(xf,t.setting,d=>{this.set("setting",d),this.fetchConditions()},{label:d=>I("setting",d)})}
        <div class="fields spaced">
          <label class="field wide">
            ${r("reviewForm.occasion")}
            <input .value=${t.occasion} placeholder=${r("reviewForm.occasionPlaceholder")} @input=${d=>this.set("occasion",d.target.value)} />
          </label>
        </div>
      </div>

      <div class="card">
        <div class="row">
          <h3 class="grow">${r("reviewForm.conditions")}</h3>
          ${this._fetching?l`<span class="muted">${r("reviewForm.reading")}</span>`:l`<button class="link" @click=${()=>{this._edited.clear(),this.fetchConditions(0)}}>${r("reviewForm.fillFromHa")}</button>`}
        </div>
        <div class="fields">
          ${this.conditionKeys().map(d=>{let u=t.conditions[d];return l`<label class="field">
              ${Nt(d)}${u?.unit&&d!=="condition"?l` (${u.unit})`:h}
              <input
                type=${d==="condition"?"text":"number"}
                inputmode=${d==="condition"?"text":"decimal"}
                step="any"
                .value=${u?.value==null?"":String(u.value)}
                @change=${p=>this.editCondition(d,p.target.value)}
              />
              ${u?.source&&u.source!=="manual"?l`<span class="source">${d==="humidor_humidity_7d"?$e(d,u)+" \xB7 ":u.min!=null&&u.max!=null&&u.min!==u.max?`${u.min}\u2013${u.max} \xB7 `:""}${u.source==="open-meteo"?"Open-Meteo":this.hass.states[u.source]?.attributes.friendly_name??u.source}</span>`:h}
            </label>`})}
        </div>
        ${this.conditionsNote(i)}
      </div>

      <div class="card">
        <h3>${r("reviewForm.byThird")}</h3>
        <div class="tabs" role="tablist">
          ${fe.map(d=>l`<button role="tab" aria-selected=${this._third===d?"true":"false"} @click=${()=>this._third=d}>
              ${I("third",d)}${t.thirds[d].flavors.length?l` <span class="chip">${t.thirds[d].flavors.length}</span>`:h}
            </button>`)}
        </div>
        ${this.renderThird(this._third)}
      </div>

      <div class="card">
        <h3>${r("reviewForm.overall")}</h3>
        <div class="score-row">
          <input
            type="range"
            min="0"
            max=${o}
            step=${o===100?1:.5}
            .value=${String(this._score??o*.8)}
            class=${this._score==null?"unset":""}
            @input=${d=>this._score=Number(d.target.value)}
          />
          <input
            class="score-box"
            type="number"
            inputmode="decimal"
            min="0"
            max=${o}
            step=${o===100?1:.5}
            placeholder="–"
            .value=${this._score==null?"":String(this._score)}
            @input=${d=>{let u=d.target.value;this._score=u===""?null:Number(u)}}
          />
          <span class="muted">/ ${o}</span>
        </div>
        <div class="field-label">${r("reviewForm.wouldBuyAgain")}</div>
        ${D(If,t.would_buy_again,d=>this.set("would_buy_again",d),{label:d=>I("buyAgain",d)})}
        <label class="check">
          <input type="checkbox" .checked=${t.favorite} @change=${d=>this.set("favorite",d.target.checked)} />
          ${r("reviewForm.favorite")}
        </label>
        <div class="fields">
          ${this.text("aroma",r("reviewForm.aroma"))} ${this.text("retrohale",r("reviewForm.retrohale"))} ${this.text("finish",r("reviewForm.finish"))}
          <label class="field wide">
            ${r("reviewForm.summary")}
            <textarea .value=${t.summary} @input=${d=>this.set("summary",d.target.value)}></textarea>
          </label>
        </div>
      </div>

      <div class="card">
        <h3>${r("reviewForm.photos")}</h3>
        <vitola-photos
          .hass=${this.hass}
          .photoIds=${t.photo_ids}
          kind="smoke"
          editable
          @photos-changed=${d=>this.set("photo_ids",d.detail)}
        ></vitola-photos>
      </div>

      <details class="card">
        <summary><h3>${r("reviewForm.pairing")}</h3></summary>
        <div class="fields">
          <label class="field">
            ${r("reviewForm.drink")}
            <input list="drinks" .value=${t.pairing_drink} @input=${d=>this.set("pairing_drink",d.target.value)} />
            <datalist id="drinks">${Hf.map(d=>l`<option value=${r(d)}></option>`)}</datalist>
          </label>
          ${this.text("pairing_notes",r("reviewForm.pairingNotes"))}
        </div>
        <div class="field-label">${r("reviewForm.cut")}</div>
        ${D($f,t.cut,d=>this.set("cut",d),{label:d=>I("cut",d)})}
        <div class="field-label">${r("reviewForm.light")}</div>
        ${D(Sf,t.light,d=>this.set("light",d),{label:d=>I("light",d)})}
      </details>

      <details class="card">
        <summary><h3>${r("reviewForm.construction")}</h3></summary>
        <div class="field-label">${r("reviewForm.draw")}</div>
        ${D(Pf,t.draw,d=>this.set("draw",d),{label:d=>r(Ef[d-1])})}
        <div class="field-label">${r("reviewForm.burn")}</div>
        ${D(Tf,t.burn,d=>this.set("burn",d),{label:d=>I("burn",d)})}
        <div class="field-label">${r("reviewForm.ash")}</div>
        ${D(Cf,t.ash_firmness,d=>this.set("ash_firmness",d),{label:d=>I("ashFirmness",d)})}
        <div class="fields spaced">
          ${this.text("ash_color",r("reviewForm.ashColor"),r("reviewForm.ashColorPlaceholder"))} ${this.text("ash_hold",r("reviewForm.ashHeld"),r("reviewForm.ashHeldPlaceholder"))}
          ${this.text("wrapper_condition",r("reviewForm.wrapper"),r("reviewForm.wrapperPlaceholder"))}
        </div>
      </details>

      ${this._error?l`<div class="error-box">${this._error}</div>`:h}
      <div class="actions">
        ${this.editing?l`<button class="danger" ?disabled=${this._busy} @click=${this.deleteReview}>${r("common.delete")}</button><span class="grow"></span>`:h}
        <button @click=${()=>U(this)}>${r("common.cancel")}</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>${this.saveLabel()}</button>
      </div>
    `}saveLabel(){return this.editing?r("common.save"):this._with?r("reviewForm.saveEveryone"):this.holdingId?r("reviewForm.saveTakeStock"):r("reviewForm.saveReview")}renderWith(){let e=te(this.index,this.route.gatheringId);return e?l`<div class="card"><span class="muted">${r("reviewForm.partOf",{title:we(this.hass,this.index,e)})}</span></div>`:this.editing||this.index.readOnly?h:this._with?l`<div class="card">
      <div class="row">
        <h3 class="grow">${r("reviewForm.with")}</h3>
        <button class="link" @click=${()=>this._with=!1}>${r("reviewForm.justMe")}</button>
      </div>
      <p class="muted hint">${r("reviewForm.withHint")}</p>
      <vitola-gathering-people
        .hass=${this.hass}
        .index=${this.index}
        .users=${this._users}
        .me=${this.hass.user?.id}
        .lines=${this._people}
        .taken=${this.holdingId?[this.holdingId]:[]}
        @lines-changed=${t=>this._people=t.detail}
      ></vitola-gathering-people>
    </div>`:l`<button class="with" @click=${()=>{this._with=!0,this._people.length||(this._people=[Ms()])}}>${r("reviewForm.smokingWithOthers")}</button>`}renderStick(){let e=this.editing?this.index.reviews.get(this.route.id):void 0;if(e&&xe(e))return l`<div class="card">
        <h2>${r("blind.hiddenName",{number:e.blind.number})}</h2>
        <span class="muted">${r("blind.formHint")}</span>
      </div>`;if(this.editing||this.route.purchaseId||this.route.cigarId){let s=this.index.cigars.get(this._v.cigar_id??"");return l`<div class="card">
        <h2>${_(s)}</h2>
        ${this.route.purchaseId?l`<span class="muted">${r("reviewForm.alreadyTaken")}</span>`:h}
        ${this.route.cigarId?l`<span class="muted">${r("reviewForm.notFromYourHumidors")}</span>`:h}
        ${this.route.cigarId?this.renderStartNow():h}
      </div>`}if(this.route.holdingId){let s=this.index.holdings.get(this.route.holdingId);return s?l`<div class="card">
        <h2>${_(this.index.cigarOf(s))}</h2>
        <span class="muted">${r("reviewForm.holdingNote",{where:this.holdingText(s.id,!1)})}</span>
        ${this.renderStartNow()}
      </div>`:l`<div class="card error-box">${r("reviewForm.goneShort")}</div>`}let t=[...this.index.data.holdings].sort((s,o)=>_(this.index.cigarOf(s)).localeCompare(_(this.index.cigarOf(o)))),i=[...this.index.data.cigars].sort((s,o)=>_(s).localeCompare(_(o)));return l`<div class="card">
      <h3>${r("reviewForm.whatSmoking")}</h3>
      <label class="field">
        <select
          @change=${s=>{this._source=s.target.value,this.fetchConditions()}}
        >
          <option value="" ?selected=${!this._source} disabled>${r("reviewForm.pickCigar")}</option>
          ${t.length?l`<optgroup label=${r("reviewForm.fromMyHumidors")}>
                ${t.map(s=>l`<option value=${"h:"+s.id} ?selected=${this._source==="h:"+s.id}>${this.holdingText(s.id,!0)}</option>`)}
              </optgroup>`:h}
          <optgroup label=${r("reviewForm.notFromMyHumidors")}>
            ${i.map(s=>l`<option value=${"c:"+s.id} ?selected=${this._source==="c:"+s.id}>${_(s)}</option>`)}
            <option value=${ge} ?selected=${this._source===ge}>${r("reviewForm.newCigar")}</option>
          </optgroup>
        </select>
      </label>
      ${this.holdingId?l`<span class="muted">${r("reviewForm.oneStickOut")}</span>`:h}
      ${this._source.startsWith("c:")?l`<span class="muted">${r("reviewForm.stockUnchanged")}</span>`:h}
      ${this._source===ge?l`<vitola-cigar-fields
            scan
            .hass=${this.hass}
            .values=${this._newCigar}
            @use-cigar=${s=>{this._source="c:"+s.detail,this.fetchConditions()}}
            @change=${s=>this._newCigar=s.target.values}
          ></vitola-cigar-fields>`:h}
      ${this.cigarId||this._source===ge?this.renderStartNow():h}
    </div>`}renderStartNow(){if(this.route.gatheringId||this._with)return h;let e=this.index.sessionsFor(this.hass.user?.id).find(t=>t.smoked_by===this.hass.user?.id);return e?l`<div class="row start-now">
        <span class="grow muted">${r("reviewForm.smokeGoing",{cigar:_(this.index.cigars.get(e.cigar_id))})}</span>
        <button @click=${()=>v(this,{view:"smoke",id:e.id})}>${r("reviewForm.openIt")}</button>
      </div>`:l`<div class="row start-now">
      <span class="grow muted">${r("reviewForm.lightingNow")}</span>
      <button ?disabled=${this._busy} @click=${this.startNow}>${r("reviewForm.startSmoke")}</button>
    </div>
    ${this._startError?l`<div class="error-box">${this._startError}</div>`:h}`}holdingText(e,t){let i=this.index.holdings.get(e),o=[this.index.humidors.get(i.humidor_id)?.name,ve(i.shelf,i.compartment)].filter(Boolean).join(" \xB7 ");return t?`${_(this.index.cigarOf(i))} \u2014 ${o} (${i.quantity})`:o}conditionsNote(e){if(!e)return l`<p class="muted">${r("reviewForm.noPlace")}</p>`;if(!e.is_home){let s=(this._v.setting??e.setting)!=="indoor";return Object.values(this._v.conditions).some(c=>c.source==="open-meteo")?l`<p class="muted">${r("reviewForm.weatherBefore")}<a href="https://open-meteo.com/" target="_blank" rel="noreferrer">Open-Meteo.com</a>${r("reviewForm.weatherAfter")}</p>`:s?this.index.settings.online_weather?e.latitude==null||e.longitude==null?l`<p class="muted">${r("reviewForm.addCoordinates",{place:e.name})}</p>`:this._fetched&&!this._fetching?l`<p class="muted">${r("reviewForm.noOpenMeteo")}</p>`:h:l`<p class="muted">${r("reviewForm.turnOnWeather")}</p>`:l`<p class="muted">${r("reviewForm.indoorsAway")}</p>`}let t=this._v.setting&&this._v.setting!=="indoor",i=[];return!e.temperature_entity&&!e.humidity_entity&&!da.some(s=>e[`${s}_entity`])&&!(t&&this.index.settings.weather_entity)&&i.push(t?r("reviewForm.linkSensorsOutdoor",{place:e.name}):r("reviewForm.linkSensors",{place:e.name})),this.index.data.recorder||i.push(r("reviewForm.recorderOff")),i.length?l`<p class="muted">${i.join(" ")}</p>`:h}renderThird(e){return ii(this.index,this._v.thirds[e],t=>this.setThird(e,t))}text(e,t,i=""){return l`<label class="field">
      ${t}
      <input .value=${this._v[e]} placeholder=${i} @input=${s=>this.set(e,s.target.value)} />
    </label>`}async saveGathering(e){let{people:t,error:i}=Kt(this._people,Number(this.index.settings.score_scale));if(i)throw new Error(i);let{started_at:s,place_id:o,setting:c,conditions:d,occasion:u,...p}=e,m=this._fetched?rs(d):{},g=await W.log(this.hass,{started_at:s,place_id:o,setting:c,title:u,conditions:m},{review:{...p,occasion:u,...this._fetched?{conditions:d}:{}},holding_id:this.holdingId,new_cigar:this._source===ge?this._newCigar:void 0},t,!this._fetched);v(this,{view:"gathering",id:g.id},!0)}static{this.styles=[T,si,k`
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
    `]}};x("vitola-review-form",ca);var Lf=["review.draw1","review.draw2","review.draw3","review.draw4","review.draw5"],Af=["review.strength1","review.strength2","review.strength3","review.strength4","review.strength5"],Mf=["review.body1","review.body2","review.body3","review.body4","review.body5"];function Nf(n){return n==="yes"?r("review.buyAgainYes"):n==="maybe"?r("review.buyAgainMaybe"):n==="no"?r("review.buyAgainNo"):r("review.buyAgainOther",{value:n})}var ua=class extends w{constructor(){super(...arguments);this._error="";this._users=[];this.startGathering=async e=>{try{let t=await W.fromReview(this.hass,e.id);v(this,{view:"gathering-form",id:t.id})}catch(t){this._error=y(t)}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},reviewId:{attribute:!1},_error:{state:!0},_users:{state:!0}}}connectedCallback(){super.connectedCallback(),W.users(this.hass).then(e=>this._users=e).catch(()=>{})}render(){let e=this.index.reviews.get(this.reviewId);if(!e)return l`<div class="card">${r("review.deleted")}</div>`;let t=this.index.cigars.get(e.cigar_id??""),i=xe(e),s=e.place_id?this.index.places.get(e.place_id):void 0,o=e.humidor_id?this.index.humidors.get(e.humidor_id):void 0,c=this.index.settings,d=[le(this.hass,e.started_at),e.duration_min?r("review.duration",{minutes:e.duration_min}):""],u=[s?.name,e.setting&&s?.setting!==e.setting?I("setting",e.setting).toLowerCase():""],p=[[r("reviewForm.occasion"),e.occasion],[r("reviewForm.drink"),[e.pairing_drink,e.pairing_notes].filter(Boolean).join(" \xB7 ")],[r("reviewForm.cut"),I("cut",e.cut)],[r("reviewForm.light"),I("light",e.light)],[r("review.from"),o?o.name:""],[r("reviewForm.aroma"),e.aroma],[r("reviewForm.retrohale"),e.retrohale],[r("reviewForm.finish"),e.finish]].filter(([,N])=>N),m=[[r("reviewForm.draw"),e.draw?r(Lf[e.draw-1]):""],[r("reviewForm.burn"),I("burn",e.burn)],[r("reviewForm.ash"),[I("ashFirmness",e.ash_firmness),e.ash_color,e.ash_hold?r("review.ashHeld",{hold:e.ash_hold}):""].filter(Boolean).join(", ")],[r("reviewForm.wrapper"),e.wrapper_condition]].filter(([,N])=>N),g=Object.entries(e.conditions).filter(([N,F])=>Mt.includes(N)&&$e(N,F)),f=this.index.canEditReview(e,this.hass.user?.id),[b,...A]=e.photo_ids,L=e.score!=null?l`<span class="score big" slot=${b?"corner":h}>${Y(c,e.score)}</span>`:h;return l`
      <div class="card">
        ${b?l`<vitola-hero .hass=${this.hass} .photoIds=${[b]}>${L}</vitola-hero>`:h}
        <div class="row top">
          <div class="grow">
            <h2>${i||!e.cigar_id?r("blind.hiddenName",{number:e.blind?.number??0}):l`<a class="plain" href="#" @click=${N=>this.go(N,e.cigar_id)}>${_(t)}</a>`}</h2>
            ${i?l`<div class="muted">${r("blind.formHint")}</div>`:h}
            <div class="muted">${d.filter(Boolean).join(" \xB7 ")}</div>
            <div class="muted">${u.filter(Boolean).join(", ")}</div>
            ${e.smoked_by?l`<div class="muted">${r("review.smokedBy",{name:ne(this._users,e.smoked_by,this.hass.user?.id)})}</div>`:h}
            ${this.renderWith(e)}
          </div>
          ${b?h:L}
        </div>
        ${A.length?l`<vitola-photos class="more" .hass=${this.hass} .photoIds=${A}></vitola-photos>`:h}
        <div class="row wrap tags">
          ${f?l`<button class="link fav" aria-pressed=${e.favorite?"true":"false"} @click=${()=>this.toggleFavorite(e)}>
                <span class=${e.favorite?"star":"muted"}>${e.favorite?"\u2605":"\u2606"}</span> ${r("reviewForm.favorite")}
              </button>`:e.favorite?l`<span class="chip"><span class="star">★</span> ${r("reviewForm.favorite")}</span>`:h}
          ${e.blind&&!i?l`<span class="chip">${r("blind.chip",{number:e.blind.number})}</span>`:h}
          ${e.would_buy_again?l`<span class="chip">${Nf(e.would_buy_again)}</span>`:h}
          ${e.tags.map(N=>l`<span class="chip">${N}</span>`)}
        </div>
        ${e.summary?l`<p class="summary">${e.summary}</p>`:h}
        ${e.would_buy_again==="yes"&&e.cigar_id?l`<vitola-wishlist-toggle class="wish" offer .hass=${this.hass} .index=${this.index} .cigarId=${e.cigar_id}></vitola-wishlist-toggle>`:h}
      </div>

      ${this._error?l`<div class="error-box">${this._error}</div>`:h}
      ${e.live?.auto_closed&&e.duration_min==null&&f?l`<div class="card">${r("review.autoClosed")} <a href="#" @click=${N=>{N.preventDefault(),v(this,{view:"review-form",id:e.id})}}>${r("review.autoClosedLink")}</a>${r("review.autoClosedAfter")}</div>`:h}

      ${fe.some(N=>this.hasThird(e,N))?l`<div class="card">
            ${fe.filter(N=>this.hasThird(e,N)).map(N=>{let F=e.thirds[N],S=[F.strength?r("review.strength",{level:r(Af[F.strength-1])}):"",F.body?r("review.body",{level:r(Mf[F.body-1])}):""],C=N==="second"?e.live?.second_at:N==="final"?e.live?.final_at:null;return l`<div class="third">
                <h3>${je(N)}${C?l` <span class="since">· ${r("review.thirdFrom",{time:new Date(C).toLocaleTimeString(this.hass.locale?.language||this.hass.language,{hour:"numeric",minute:"2-digit"})})}</span>`:h}</h3>
                <div class="flavors">
                  ${[...F.flavors].sort((R,M)=>M.intensity-R.intensity).map(R=>l`<span class="flavor level-${R.intensity}">${re(R.tag)}</span>`)}
                </div>
                ${S.some(Boolean)?l`<div class="muted">${S.filter(Boolean).join(" \xB7 ")}</div>`:h}
                ${F.notes?l`<p class="notes">${F.notes}</p>`:h}
              </div>`})}
          </div>`:h}

      ${p.length||m.length?l`<div class="card">
            ${p.length?l`<dl>${p.map(([N,F])=>l`<dt>${N}</dt><dd>${F}</dd>`)}</dl>`:h}
            ${m.length?l`<h3>${r("reviewForm.construction")}</h3>
                  <dl>${m.map(([N,F])=>l`<dt>${N}</dt><dd>${F}</dd>`)}</dl>`:h}
          </div>`:h}

      ${g.length?l`<div class="card">
            <h3>${r("reviewForm.conditions")}</h3>
            <dl>
              ${g.map(([N,F])=>l`<dt>${Nt(N)}</dt>
                  <dd>${$e(N,F)}${F.source==="manual"?l` <span class="muted">${r("review.typed")}</span>`:h}</dd>`)}
            </dl>
          </div>`:h}

      <div class="actions">
        ${i?h:l`<button class="link" @click=${()=>v(this,{view:"share",reviewId:e.id})}>${r("review.share")}</button>`}
        ${!e.gathering_id&&!this.index.readOnly?l`<button @click=${()=>this.startGathering(e)}>${r("reviewForm.smokingWithOthers")}</button>`:h}
        ${f?l`<button class="primary" @click=${()=>v(this,{view:"review-form",id:e.id})}>${r("common.edit")}</button>`:h}
      </div>
    `}renderWith(e){let t=te(this.index,e.gathering_id);if(!t)return h;let i=_u(this.index,this._users,e,this.hass.user?.id);return l`<div class="muted">
      <a href="#" @click=${s=>{s.preventDefault(),v(this,{view:"gathering",id:t.id})}}>${we(this.hass,this.index,t)}</a>${i.length?l`, ${r("review.withOthers",{names:De(i)})}`:h}
    </div>`}hasThird(e,t){let i=e.thirds[t];return!!(i.flavors.length||i.strength||i.body||i.notes)}go(e,t){e.preventDefault(),v(this,{view:"cigar",id:t})}async toggleFavorite(e){try{await P.update(this.hass,"review",e.id,{favorite:!e.favorite})}catch(t){this._error=y(t)}}static{this.styles=[T,k`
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
    `]}};x("vitola-review-view",ua);var ha="",pa=class extends w{constructor(){super(...arguments);this._error=""}static{this.properties={hass:{attribute:!1},settings:{attribute:!1},_status:{state:!0},_error:{state:!0}}}willUpdate(e){e.has("settings")&&P.bandScanStatus(this.hass).then(t=>this._status=t).catch(()=>this._status=void 0)}async save(e){this._error="";try{await P.settings(this.hass,e)}catch(t){this._error=y(t)}}needed(e){switch(e.reason){case"no_ai_task":case"no_entity":return r("bandScan.needsEntity");case"entity_missing":return r("bandScan.entityMissing");case"pick_entity":return r("bandScan.pickEntity");default:return""}}render(){let e=this.settings,t=this._status,i=e.band_scan??!0,s=t?.entities??[],o=e.band_scan_entity??ha,c=t?this.needed(t):"";return l`<div class="card">
      <h3>${r("bandScan.title")}</h3>
      <label class="check">
        <input
          type="checkbox"
          .checked=${i}
          @change=${d=>this.save({band_scan:d.target.checked})}
        />
        ${r("bandScan.showToggle")}
      </label>
      ${s.length?l`<div class="fields">
            <label class="field">
              ${r("bandScan.entity")}
              <select
                @change=${d=>this.save({band_scan_entity:d.target.value||null})}
              >
                <option value=${ha} ?selected=${o===ha}>${r("bandScan.haDefault")}</option>
                ${s.map(d=>l`<option value=${d.entity_id} ?selected=${o===d.entity_id}>${d.name}</option>`)}
                ${o&&!s.some(d=>d.entity_id===o)?l`<option value=${o} selected>${r("bandScan.missing",{entity:o})}</option>`:h}
              </select>
            </label>
          </div>`:h}
      ${i&&c?l`<p>${c}</p>`:h}
      <p class="muted">${r("bandScan.privacy")}</p>
      ${this._error?l`<div class="error-box">${this._error}</div>`:h}
    </div>`}static{this.styles=[T,k`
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
    `]}};x("vitola-band-scan-settings",pa);var Ct={status:n=>n.callWS({type:"vitola/restore/status"}),start:n=>n.callWS({type:"vitola/restore/start"}),preview:(n,a)=>n.callWS({type:"vitola/restore/preview",session:a}),apply:(n,a,e)=>n.callWS({type:"vitola/restore/apply",session:a,mine:e}),cancel:(n,a)=>n.callWS({type:"vitola/restore/cancel",session:a})};var ma=class extends w{constructor(){super(...arguments);this._step="idle";this._sent=0;this._total=0;this._problems=[];this._mine={};this._error=""}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_status:{state:!0},_step:{state:!0},_sent:{state:!0},_total:{state:!0},_problems:{state:!0},_preview:{state:!0},_mine:{state:!0},_error:{state:!0}}}updated(e){e.has("index")&&this._step==="idle"&&this.loadStatus()}disconnectedCallback(){super.disconnectedCallback(),this._session&&this._step!=="done"&&Ct.cancel(this.hass,this._session).catch(()=>{})}async loadStatus(){try{this._status=await Ct.status(this.hass)}catch(e){this._error=y(e)}}async pick(e){let t=e.target,i=t.files?.[0];if(t.value="",!!i){this._error="",this._problems=[],this._step="upload",this._total=i.size,this._sent=0;try{this._session=(await Ct.start(this.hass)).session,await P.importFile(this.hass,this._session,i,o=>this._sent=o),this._step="checking";let s=await Ct.preview(this.hass,this._session);if(!s.ok){this._session=void 0,this._problems=s.problems,this._step="refused";return}this._preview=s.preview,this._mine={},this._step="preview"}catch(s){this._error=y(s),this._step="idle"}}}async restore(){if(!this._session)return;this._error="",this._step="restoring";let e=Object.entries(this._mine).filter(([,t])=>t).map(([t])=>t);try{await Ct.apply(this.hass,this._session,e),this._session=void 0,this._step="done",await this.loadStatus()}catch(t){this._session=void 0,this._error=y(t),this._step="idle",await this.loadStatus()}}async cancel(){this._session&&await Ct.cancel(this.hass,this._session).catch(()=>{}),this._session=void 0,this._step="idle",this._preview=void 0,this._problems=[],await this.loadStatus()}renderRestored(){let e=this._status?.restored;if(!e)return h;let t={when:le(this.hass,e.restored_at),exported:e.exported_at?le(this.hass,e.exported_at):"",version:e.vitola_version??""},i=e.exported_at?e.vitola_version?r("restore.restoredFromBy",t):r("restore.restoredFrom",t):e.vitola_version?r("restore.restoredBy",t):r("restore.restored",t);return l`<p class="muted">${i}</p>`}renderPick(){let e=this._status;return e?e.available?l`
      <p class="muted">${r("restore.pickText")}</p>
      <label class="file">
        <input type="file" accept=".zip,application/zip" @change=${this.pick} />
        <span class="button">${r("restore.pickZip")}</span>
      </label>
    `:l`<p class="muted">${r("restore.notEmpty",{reasons:e.reasons.map(oe).join(", ")})}</p>`:h}renderPreview(e){let t=[],i=o=>t.push(l`<li>${o}</li>`);e.migrated&&i(r("restore.migrated",{schema:e.schema_version})),e.smokes_closed&&i(r("restore.smokesClosed",{count:e.smokes_closed})),e.photos_dropped&&i(r("restore.photosDropped",{count:e.photos_dropped})),e.thumbnails_made&&i(r("restore.thumbnailsMade",{count:e.thumbnails_made})),e.files_ignored&&i(r("restore.filesIgnored",{count:e.files_ignored})),e.photos_attached&&i(r("restore.photosAttached",{count:e.photos_attached}));for(let o of e.links_cleared)i(r("restore.linkCleared",{link:oe(o)}));for(let o of e.settings_links_gone)i(r("restore.settingsLinkGone",{link:oe(o)}));let s={when:e.exported_at?le(this.hass,e.exported_at):"",version:e.vitola_version??""};return l`
      <p>
        ${e.exported_at?e.vitola_version?r("restore.exportedBy",s):r("restore.exported",s):e.vitola_version?r("restore.anExportBy",s):r("restore.anExport")}
      </p>
      <ul class="counts">
        ${e.count_text.map(o=>l`<li>${oe(o)}</li>`)}
        <li>${r("restore.sticksInStock",{count:e.sticks})}</li>
        ${e.settings_changed?l`<li>${r("restore.yourSettings")}</li>`:h}
      </ul>
      ${t.length?l`<ul class="notes">${t}</ul>`:h}
      ${e.entities_not_found.length?l`<h4>${r("restore.notFoundTitle")}</h4>
            <p class="muted">${r("restore.notFoundText")}</p>
            <ul class="notes">
              ${e.entities_not_found.map(o=>l`<li>${oe(o.where)}: <code>${o.entity_id}</code></li>`)}
            </ul>`:h}
      ${e.unknown_users.length?l`<h4>${r("restore.peopleTitle")}</h4>
            <p class="muted">${r("restore.peopleText")}</p>
            ${e.unknown_users.map((o,c)=>l`<label class="check">
                <input type="checkbox" .checked=${!!this._mine[o.user_id]}
                  @change=${d=>this._mine={...this._mine,[o.user_id]:d.target.checked}} />
                ${e.unknown_users.length>1?r("restore.personWasMe",{n:c+1,count:o.records}):r("restore.thePersonWasMe",{count:o.records})}${this.hass.user?` (${this.hass.user.name})`:""}
              </label>`)}`:h}
      <p class="muted">${r("restore.noUndo")}</p>
      <div class="row wrap">
        <button class="primary" ?disabled=${this._step==="restoring"} @click=${this.restore}>
          ${this._step==="restoring"?r("restore.restoring"):r("restore.restore")}
        </button>
        <button ?disabled=${this._step==="restoring"} @click=${this.cancel}>${r("common.cancel")}</button>
      </div>
    `}renderBody(){switch(this._step){case"idle":return this.renderPick();case"upload":{let e=this._total?Math.round(this._sent/this._total*100):0;return l`<p>${r("restore.sending",{pct:e})}</p><progress max="100" value=${e}></progress>`}case"checking":return l`<p>${r("restore.checking")}</p><progress></progress>`;case"refused":return l`<div class="error-box">
            <strong>${r("restore.refused")}</strong>
            <ul>${this._problems.map(e=>l`<li>${oe(e)}</li>`)}</ul>
          </div>
          <button @click=${this.cancel}>${r("restore.pickAnother")}</button>`;case"preview":case"restoring":return this._preview?this.renderPreview(this._preview):h;case"done":return l`<p class="ok">${r("restore.done")}</p>`}}render(){return l`<div class="card">
      <h3>${r("restore.title")}</h3>
      ${this._error?l`<div class="error-box">${this._error}</div>`:h}
      ${this.renderRestored()} ${this.renderBody()}
    </div>`}static{this.styles=[T,k`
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
    `]}};x("vitola-restore-card",ma);var ga=class extends w{constructor(){super(...arguments);this._open="";this._name="";this._into="";this._error="";this._busy=!1}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_open:{state:!0},_name:{state:!0},_into:{state:!0},_error:{state:!0},_busy:{state:!0}}}render(){let e=qt(this.index);return l`<div class="card">
      <h3>${r("gathering.guests")}</h3>
      <p class="muted">${r("gathering.guestsIntro")}</p>
      ${e.length?e.map(t=>this.renderGuest(t,e)):l`<p class="muted">${r("gathering.guestsNone")}</p>`}
      ${this._error?l`<div class="error-box">${this._error}</div>`:h}
    </div>`}renderGuest(e,t){let i=Oe(this.index).filter(o=>o.people.some(c=>c.guest_id===e.id)).length;if(this._open!==e.id)return l`<div class="line" @click=${()=>{this._open=e.id,this._name=e.name,this._into="",this._error=""}}>
        <span class="grow">${e.name}</span>
        <span class="muted">${r("gathering.times",{count:i})}</span>
      </div>`;let s=t.filter(o=>o.id!==e.id);return l`<div class="edit">
      <div class="row">
        <input class="grow" aria-label=${r("gathering.name")} .value=${this._name} @input=${o=>this._name=o.target.value} />
        <button ?disabled=${this._busy||!this._name.trim()||this._name.trim()===e.name} @click=${()=>this.run(()=>W.renameGuest(this.hass,e.id,this._name))}>${r("gathering.rename")}</button>
      </div>
      ${s.length?l`<div class="row">
            <select class="grow" aria-label=${r("gathering.samePersonAs")} @change=${o=>this._into=o.target.value}>
              <option value="" ?selected=${!this._into}>${r("gathering.samePersonAsPick")}</option>
              ${s.map(o=>l`<option value=${o.id} ?selected=${this._into===o.id}>${o.name}</option>`)}
            </select>
            <button ?disabled=${this._busy||!this._into} @click=${()=>this.run(()=>W.mergeGuest(this.hass,e.id,this._into))}>${r("gathering.merge")}</button>
          </div>`:h}
      <div class="row">
        <button class="danger" ?disabled=${this._busy} @click=${()=>{confirm(r("gathering.confirmForget",{name:e.name}))&&this.run(()=>W.forgetGuest(this.hass,e.id))}}>${r("gathering.forgetName")}</button>
        <span class="grow"></span>
        <button class="link" @click=${()=>this._open=""}>${r("common.done")}</button>
      </div>
    </div>`}async run(e){this._busy=!0,this._error="";try{await e(),this._open=""}catch(t){this._error=y(t)}finally{this._busy=!1}}static{this.styles=[T,k`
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
    `]}};x("vitola-guest-list",ga);var Rf=["100","10","5"],Ff={100:"settings.scale100",10:"settings.scale10",5:"settings.scale5"},fa=class extends w{constructor(){super(...arguments);this._flavor="";this._error="";this._users=[];this.addFlavor=e=>{e.preventDefault();let t=this._flavor.trim().toLowerCase(),i=this.index.settings.custom_flavors,s=Object.values(this.index.data.flavor_wheel).flat();if(!t||i.includes(t)||s.includes(t)){this._flavor="";return}this._flavor="",this.save({custom_flavors:[...i,t]})}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_flavor:{state:!0},_error:{state:!0},_users:{state:!0}}}connectedCallback(){super.connectedCallback(),this.index?.data.access?.admin&&W.users(this.hass).then(e=>this._users=e).catch(()=>{})}async save(e){this._error="";try{await P.settings(this.hass,e)}catch(t){this._error=y(t)}}async download(e){this._error="";try{await P.download(this.hass,e)}catch(t){this._error=y(t)}}async undo(e){if(confirm(r("settings.importUndoConfirm"))){this._error="";try{await P.importUndo(this.hass,e)}catch(t){this._error=y(t)}}}renderImports(){let e=[...this.index.data.imports??[]].sort((t,i)=>i.created_at.localeCompare(t.created_at));return l`<div class="card">
      <div class="row">
        <h3 class="grow">${r("settings.importTitle")}</h3>
        <button class="link" @click=${()=>v(this,{view:"import-csv"})}>${r("settings.importFromCsv")}</button>
        <button class="link" @click=${()=>v(this,{view:"import"})}>${r("settings.importFrom")}</button>
      </div>
      <p class="muted">${r("settings.importText")}</p>
      ${e.map(t=>{let i=t.counts;return l`<div class="line static">
          <span class="grow">
            ${le(this.hass,t.created_at)}
            <span class="muted">· ${t.source==="csv"?r("settings.importSourceCsv"):r("settings.importSourceMyHumidor")}</span>
            <span class="muted">· ${r("settings.importCounts",{cigars:i.cigars,sticks:i.sticks,reviews:i.reviews})}</span>
          </span>
          ${t.undone_at?l`<span class="muted">${r("settings.undone")}</span>`:l`<button class="link danger" @click=${()=>this.undo(t.id)}>${r("settings.undo")}</button>`}
        </div>`})}
    </div>`}renderAccess(){if(!this.index.data.access?.admin)return h;let e=this.index.settings.read_only_users??[],t=(s,o)=>this.save({read_only_users:o?[...e.filter(c=>c!==s),s]:e.filter(c=>c!==s)}),i=[...this._users].sort((s,o)=>s.name.localeCompare(o.name));return l`<div class="card">
      <h3>${r("access.settingsTitle")}</h3>
      <p class="muted">${r("access.settingsText")}</p>
      ${i.map(s=>l`<div class="line static">
          <span class="grow">${s.name||s.id}</span>
          ${s.admin?l`<span class="muted">${r("access.admin")}</span>`:l`<label class="check">
                <input
                  type="checkbox"
                  aria-label=${r("access.readOnlyAria",{name:s.name||s.id})}
                  .checked=${e.includes(s.id)}
                  @change=${o=>t(s.id,o.target.checked)}
                />
                ${r("access.readOnly")}
              </label>`}
        </div>`)}
    </div>`}renderReadOnly(){return l`
      ${this._error?l`<div class="error-box">${this._error}</div>`:h}
      ${Lr()}
      ${this.renderExport()}
    `}renderExport(){return l`<div class="card">
      <h3>${r("settings.exportTitle")}</h3>
      <p class="muted">${r("settings.exportText")}</p>
      <div class="row wrap">
        <button @click=${()=>this.download("zip")}>${r("settings.exportZip")}</button>
        <button @click=${()=>this.download("zip-no-photos")}>${r("settings.exportNoPhotos")}</button>
        <button @click=${()=>this.download("stock.csv")}>${r("settings.exportStock")}</button>
        <button @click=${()=>this.download("journal.csv")}>${r("settings.exportJournal")}</button>
        <button @click=${()=>v(this,{view:"print"})}>${r("settings.printList")}</button>
      </div>
    </div>`}render(){if(this.index.readOnly)return this.renderReadOnly();let e=this.index.settings;return l`
      ${this._error?l`<div class="error-box">${this._error}</div>`:h}

      ${this.renderAccess()}

      <div class="card">
        <h3>${r("settings.scoreTitle")}</h3>
        ${D(Rf,e.score_scale,t=>t&&this.save({score_scale:t}),{clearable:!1,label:t=>r(Ff[t])})}
        <p class="muted">${r("settings.scoreText")}</p>
      </div>

      <div class="card">
        <h3>${r("settings.restTitle")}</h3>
        <div class="fields">
          ${rt(r("settings.restGoal"),{amount:e.default_aging_goal==null?"":String(e.default_aging_goal),unit:e.default_aging_goal_unit??"weeks"},(t,i)=>{let s=Re(t,i);this.save({default_aging_goal:s.aging_goal,default_aging_goal_unit:s.aging_goal_unit})})}
        </div>
        <p class="muted">${r("settings.restText")}</p>
      </div>

      <div class="card">
        <h3>${r("settings.smokeByTitle")}</h3>
        <div class="fields">
          ${st(r("settings.smokeWithin"),it({smoke_window:e.default_smoke_window,smoke_window_unit:e.default_smoke_window_unit}),t=>{let i=Fe(t);this.save({default_smoke_window:i.smoke_window,default_smoke_window_unit:i.smoke_window_unit})},"")}
        </div>
        <p class="muted">${r("settings.smokeByText")}</p>
      </div>

      <div class="card">
        <h3>${r("settings.weatherHomeTitle")}</h3>
        <div class="fields">
          ${ht(this.hass,r("settings.weatherEntity"),e.weather_entity,t=>t.startsWith("weather."),t=>this.save({weather_entity:t}))}
        </div>
        <p class="muted">${r("settings.weatherHomeText")}</p>
      </div>

      <div class="card">
        <h3>${r("settings.weatherAwayTitle")}</h3>
        <label class="check">
          <input
            type="checkbox"
            .checked=${!!e.online_weather}
            @change=${t=>this.save({online_weather:t.target.checked})}
          />
          ${r("settings.weatherAwayCheck")}
        </label>
        <p class="muted">${r("settings.weatherAwayText")}</p>
      </div>

      <div class="card">
        <h3>${r("where.settingsTitle")}</h3>
        <label class="check">
          <input
            type="checkbox"
            .checked=${!!e.use_location}
            @change=${t=>this.save({use_location:t.target.checked})}
          />
          ${r("where.settingsCheck")}
        </label>
        <p class="muted">${r("where.settingsText")}</p>
      </div>

      <vitola-band-scan-settings .hass=${this.hass} .settings=${e}></vitola-band-scan-settings>

      <div class="card">
        <h3>${r("settings.calendarTitle")}</h3>
        <label class="check">
          <input
            type="checkbox"
            .checked=${!!e.calendar_smokes}
            @change=${t=>this.save({calendar_smokes:t.target.checked})}
          />
          ${r("settings.calendarCheck")}
        </label>
        <p class="muted">${r("settings.calendarText")}</p>
      </div>

      <div class="card">
        <div class="row">
          <h3 class="grow">${r("settings.labelsTitle")}</h3>
          <button class="link" @click=${()=>v(this,{view:"labels"})}>${r("settings.open")}</button>
        </div>
        <p class="muted">${r("settings.labelsText")}</p>
      </div>

      <div class="card">
        <div class="row">
          <h3 class="grow">${r("settings.suppliesTitle")}</h3>
          <button class="link" @click=${()=>v(this,{view:"supplies"})}>${r("settings.open")}</button>
        </div>
        <p class="muted">${r("settings.suppliesText")}</p>
      </div>

      <div class="card">
        <div class="row">
          <h3 class="grow">${r("settings.placesTitle")}</h3>
          <button class="link" @click=${()=>v(this,{view:"place-form"})}>${r("settings.addPlace")}</button>
        </div>
        ${this.index.data.places.map(t=>{let i=[t.temperature_entity,t.humidity_entity,t.pm25_entity,t.voc_entity,t.co2_entity].filter(Boolean).length;return l`<div class="line" @click=${()=>v(this,{view:"place-form",id:t.id})}>
            <span class="grow">${t.name}</span>
            <span class="muted">${I("setting",t.setting)} · ${t.is_home?i?r("settings.placeSensors",{count:i}):r("settings.placeHome"):r("settings.placeAway")}</span>
          </div>`})}
      </div>

      <vitola-guest-list .hass=${this.hass} .index=${this.index}></vitola-guest-list>

      ${this.renderExport()}

      <vitola-restore-card .hass=${this.hass} .index=${this.index}></vitola-restore-card>

      ${this.renderImports()}

      <div class="card">
        <h3>${r("settings.flavorsTitle")}</h3>
        <p class="muted">${r("settings.flavorsText")}</p>
        <div class="row wrap chips">
          ${e.custom_flavors.map(t=>l`<span class="chip">${t}
              <button class="link x" aria-label=${r("settings.removeFlavor",{tag:t})} @click=${()=>this.save({custom_flavors:e.custom_flavors.filter(i=>i!==t)})}>✕</button>
            </span>`)}
        </div>
        <form class="row" @submit=${this.addFlavor}>
          <input class="grow" .value=${this._flavor} placeholder=${r("settings.flavorPlaceholder")} @input=${t=>this._flavor=t.target.value} />
          <button type="submit">${r("common.add")}</button>
        </form>
      </div>
    `}static{this.styles=[T,k`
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
    `]}};x("vitola-settings-view",fa);var Nh=8,va=class extends w{constructor(){super(...arguments);this.period="12m";this._groups=[];this._error="";this._all=!1;this._asked=0}static{this.properties={hass:{attribute:!1},index:{attribute:!1},period:{attribute:!1},_profile:{state:!0},_groups:{state:!0},_error:{state:!0},_all:{state:!0}}}updated(e){(e.has("index")||e.has("period"))&&this.load()}async load(){let e=++this._asked;try{let t=await Gr.mine(this.hass,this.period);if(e!==this._asked)return;this._profile=t.profile,this._groups=t.groups,this._error=""}catch(t){e===this._asked&&(this._error=y(t))}}render(){let e=this._profile;return l`<section class="card">
      <h2>${r("palate.yourPalate")}</h2>
      ${this._error?l`<div class="error-box">${this._error}</div>`:h}
      ${e?e.reviews?this.renderProfile(e):l`<p class="muted">${r("palate.noneYours")}</p>`:this._error?h:l`<p class="muted">${r("common.loading")}</p>`}
    </section>`}renderProfile(e){let t=e.vector.some(s=>s>0),i=e.tags.map(s=>({label:Kr(s),value:s.share,text:`${zt(s.share)} \xB7 ${r("palate.smokes",{count:s.reviews})}`}));return l`<p class="muted sub">${r("palate.fromSmokes",{count:e.reviews})} ${r("palate.weighting")}</p>
      ${t?l`<vitola-radar
            .axes=${Yr(this._groups)}
            .series=${[{name:r("palate.yourPalate"),values:e.vector}]}
            .format=${zt}
          ></vitola-radar>`:h}
      <h3>${r("palate.topFlavors")}</h3>
      ${Ye(this._all?i:i.slice(0,Nh))}
      ${i.length>Nh?l`<button class="link more" @click=${()=>this._all=!this._all}>
            ${this._all?r("palate.showFewer"):r("palate.showAll",{count:i.length})}
          </button>`:h}
      ${e.other>0?l`<p class="muted note">${r("palate.ownTagsNote")}</p>`:h}`}static{this.styles=[T,lt,k`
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
    `]}};x("vitola-palate-stats",va);function Of(n,a){let e=String(a===100?Math.round(n):Math.round(n*10)/10);return a===5?`${e} \u2605`:e}function Rh(n,a){let e=r("pace.sticksLeft",{count:a.sticks});return a.kind==="past"?`${r("pace.windowEnded",{date:j(n,a.smoke_by)})} \xB7 ${e}`:a.kind==="closing"?`${r("pace.smokeBy",{date:j(n,a.smoke_by)})} \xB7 ${e}`:`${r("pace.restedBeyond",{rested:ke(a.rested_days),usual:ke(a.usual_days??0)})} \xB7 ${e}`}function Fh(n,a){let e=r("pace.sticksLeft",{count:n.sticks}),t=n.days_left!=null?r("pace.atPace",{span:ke(Math.max(1,n.days_left))}):r("pace.lowMark");return`${e}, ${t} \xB7 ${r("pace.youScore",{score:Of(n.average_score,a)})}`}var _a=class extends w{static{this.properties={hass:{attribute:!1},index:{attribute:!1},stats:{attribute:!1}}}open(a){v(this,{view:"cigar",id:a})}line(a,e){return l`<div
      class="line"
      role="button"
      tabindex="0"
      @click=${()=>this.open(a)}
      @keydown=${t=>t.key==="Enter"&&this.open(a)}
    >
      <span class="name">${_(this.index.cigars.get(a))}</span>
      <span class="muted">${e}</span>
    </div>`}firstWhy(a){return Rh(this.hass,a)}outWhy(a){return Fh(a,this.stats.score_scale)}more(a,e){return e>a?l`<p class="muted more">${r("pace.more",{count:e-a})}</p>`:h}render(){let a=this.stats?.attention;if(!a)return h;let e=a.smoke_first,t=a.running_out;return l`<section class="card">
      <h2>${r("pace.smokeFirstTitle")}</h2>
      ${e.items.length?l`${e.items.map(i=>this.line(i.cigar_id,this.firstWhy(i)))} ${this.more(e.items.length,e.total)}`:l`<p class="muted">${r("pace.smokeFirstEmpty")}</p>`}
      <h2 class="second">${r("pace.runningOutTitle")}</h2>
      ${t.items.length?l`${t.items.map(i=>this.line(i.cigar_id,this.outWhy(i)))} ${this.more(t.items.length,t.total)}`:l`<p class="muted">${r("pace.runningOutEmpty")}</p>`}
    </section>`}static{this.styles=[T,k`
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
    `]}};x("vitola-stats-attention",_a);var Oh={monday:1,tuesday:2,wednesday:3,thursday:4,friday:5,saturday:6,sunday:7};function Bh(n,a){if(n&&Oh[n])return Oh[n];try{let e=new Intl.Locale(a),t=(e.getWeekInfo?.()??e.weekInfo)?.firstDay;if(t&&t>=1&&t<=7)return t}catch{}return 1}var Df=864e5,Dh=n=>Date.UTC(+n.slice(0,4),+n.slice(5,7)-1,+n.slice(8,10)),Bf=n=>new Date(n).toISOString().slice(0,10),jf=n=>(new Date(n).getUTCDay()+6)%7+1;function jh(n,a,e){let t=Dh(n),i=Dh(a),s=(jf(t)-e+7)%7,o=[],c=[];for(let u=t,p=s;u<=i;u+=Df,p++){let m=Bf(u),g=Math.floor(p/7);if(o.push({date:m,col:g,row:p%7}),u===t||m.endsWith("-01")){let f={col:g,year:+m.slice(0,4),month:+m.slice(5,7)},b=c[c.length-1];b&&g-b.col<3&&c.pop(),c.push(f)}}let d=Array.from({length:7},(u,p)=>(e-1+p)%7+1);return{days:o,weeks:o.length?o[o.length-1].col+1:0,months:c,rows:d}}var qh=n=>n>=3?3:n;var Vh=30,ba=16,qf=12,Vf=18,fi=12,zf=[0,1,2,3],ya=class extends w{constructor(){super(...arguments);this.period="12m";this._sel=null;this._error="";this._width=0;this._asked=0;this._scrolled=""}static{this.properties={hass:{attribute:!1},index:{attribute:!1},period:{},_year:{state:!0},_cal:{state:!0},_sel:{state:!0},_error:{state:!0},_width:{state:!0}}}connectedCallback(){super.connectedCallback(),this._observer=new ResizeObserver(e=>{let t=Math.floor(e[0].contentRect.width);t&&t!==this._width&&(this._width=t)}),this._observer.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this._observer?.disconnect()}willUpdate(e){e.has("period")&&(this._year=void 0)}updated(e){(e.has("index")||e.has("period")||e.has("_year"))&&this.load();let t=this._cal?`${this._cal.start}/${this._cal.end}`:"";if(t&&t!==this._scrolled){let i=this.renderRoot.querySelector(".scroll");i&&(i.scrollLeft=i.scrollWidth,this._scrolled=t)}}async load(){let e=++this._asked;try{let t=await P.statsCalendar(this.hass,this.period,this.period==="all"?this._year:void 0);if(e!==this._asked)return;this._sel&&!t.days[this._sel]&&(this._sel=null),this._cal=t,this._error=""}catch(t){e===this._asked&&(this._error=y(t))}}get locale(){return this.hass.locale?.language||this.hass.language}render(){let e=this._cal;return e?l`
      ${this._error?l`<div class="error-box">${this._error}</div>`:h}
      ${this.period==="all"&&e.years.length>1?l`<div class="years">
            ${D(e.years,e.year,t=>t&&(this._year=t),{clearable:!1,label:t=>String(t)})}
          </div>`:h}
      ${this.grid(e)}
      ${this.legend()} ${this._sel?this.dayList(this._sel,e.days[this._sel]??[]):h}
    `:this._error?l`<div class="error-box">${this._error}</div>`:h}grid(e){let t=Bh(this.hass.locale?.first_weekday,this.locale),i=jh(e.start,e.end,t),s=Math.max(qf,Math.min(Vf,Math.floor((this._width-Vh)/Math.max(1,i.weeks)))),o=s>=16?4:s>=13?3:2,c=s-o,d=ba+7*s,u=g=>ba+g*s,p=(g,f)=>new Date(g,f-1,1).toLocaleDateString(this.locale,{month:"short"}),m=g=>new Date(2024,0,g).toLocaleDateString(this.locale,{weekday:"short"});return l`<div class="grid">
      <svg class="weekdays" width=${Vh} height=${d} aria-hidden="true">
        ${i.rows.map((g,f)=>f%2===1?h:z`<text class="label" x="0" y=${u(f)+c-2}>${m(g)}</text>`)}
      </svg>
      <div class="scroll">
        <svg width=${i.weeks*s} height=${d} role="group" aria-label=${r("smokeCalendar.title")}>
          ${i.months.map(g=>z`<text class="label" x=${g.col*s} y=${ba-5}>${p(g.year,g.month)}</text>`)}
          ${i.days.map(g=>{let f=e.days[g.date]?.length??0,b=r("smokeCalendar.dayTitle",{date:j(this.hass,g.date),smokes:r("stats.smokes",{count:f})});return z`<rect
              class="day l${qh(f)} ${g.date===this._sel?"sel":""}"
              x=${g.col*s}
              y=${u(g.row)}
              width=${c}
              height=${c}
              rx="2"
              role=${f?"button":"img"}
              aria-label=${b}
              tabindex=${f?"0":"-1"}
              @click=${()=>this.pick(g.date,f)}
              @keydown=${A=>(A.key==="Enter"||A.key===" ")&&(A.preventDefault(),this.pick(g.date,f))}
            ><title>${b}</title></rect>`})}
        </svg>
      </div>
    </div>`}pick(e,t){this._sel=this._sel===e||!t?null:e}legend(){return l`<div class="legend muted">
      ${zf.map(e=>l`<span class="key"
          ><svg width=${fi} height=${fi} aria-hidden="true"><rect class="day l${e}" width=${fi} height=${fi} rx="2"></rect></svg
          >${e===3?"3+":e}</span
        >`)}
      <span>${r("smokeCalendar.legend")}</span>
    </div>`}dayList(e,t){let i=t.map(s=>this.index.reviews.get(s)).filter(s=>s!=null);return l`<div class="day-list">
      <h4>${j(this.hass,e)} · ${r("stats.smokes",{count:t.length})}</h4>
      ${i.map(s=>{let o=s.place_id?this.index.places.get(s.place_id)?.name:"",c=Y(this.index.settings,s.score);return l`<button class="review" @click=${()=>v(this,{view:"review",id:s.id})}>
          <span class="name">${_(this.index.cigars.get(s.cigar_id??""))}</span>
          <span class="muted">${[c,o].filter(Boolean).join(" \xB7 ")}</span>
        </button>`})}
    </div>`}static{this.styles=[T,k`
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
    `]}};x("vitola-smoke-calendar",ya);var zh={get:(n,a)=>n.callWS(a?{type:"vitola/year",year:a}:{type:"vitola/year"})};function Wh(n,a,e=new Date){let t=new Set;for(let i of n){if((i.smoked_by||i.created_by)!==a||!i.started_at||i.blind&&!i.cigar_id)continue;let s=new Date(i.started_at).getFullYear();s<e.getFullYear()&&t.add(s)}return e.getMonth()===11&&t.add(e.getFullYear()),[...t].sort((i,s)=>s-i)}var Wf=["12m","year","all"],Uf={"12m":"stats.period12m",year:"stats.periodYear",all:"stats.periodAll"},Gf=["brand","country","wrapper","strength","shape"],Uh={brand:"stats.groupBrand",country:"stats.groupCountry",wrapper:"stats.groupWrapper",strength:"stats.groupStrength",shape:"stats.groupShape"},Kf=["brand","wrapper","strength"],Gh=["stats.rest0Short","stats.rest1Short","stats.rest2Short","stats.rest3Short","stats.rest4Short","stats.rest5Short"],Kh=["stats.rest0","stats.rest1","stats.rest2","stats.rest3","stats.rest4","stats.rest5"],Yh=n=>Gh[n]?r(Gh[n]):"",Qh=(n,a)=>Kh[n]?r(Kh[n]):a,Jh=8,ka=n=>r("common.sticks",{count:n}),Pe=n=>r("stats.smokes",{count:n});function Zt(n){return n>=730?r("stats.years",{count:K(n/365.25,1)}):n>=60?r("stats.months",{count:Math.floor(n/30.44)}):n>=14?r("stats.weeks",{count:Math.floor(n/7)}):r("stats.days",{count:n})}var wa=class extends w{constructor(){super(...arguments);this._period="12m";this._error="";this._currency="";this._group="brand";this._metric="sticks";this._scoreGroup="brand";this._open=new Set;this._asked=0}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_period:{state:!0},_stats:{state:!0},_error:{state:!0},_currency:{state:!0},_group:{state:!0},_metric:{state:!0},_scoreGroup:{state:!0},_open:{state:!0}}}updated(e){(e.has("index")||e.has("_period"))&&this.load()}async load(){let e=++this._asked;try{let t=await P.stats(this.hass,this._period);if(e!==this._asked)return;this._stats=t,this._error="",t.money.currencies.includes(this._currency)||(this._currency=t.money.currencies[0]??"")}catch(t){e===this._asked&&(this._error=y(t))}}score(e){if(e==null)return"\u2013";let t=this._stats?.score_scale??100,i=String(t===100?Math.round(e):K(e,1));return t===5?`${i} \u2605`:i}money(e,t){return ie(this.hass,e,t)}get locale(){return this.hass.locale?.language||this.hass.language}bucketNames(e,t=!1){if(!e.includes("-"))return{short:e,long:e,major:!1};let[i,s]=e.split("-").map(Number),o=new Date(i,s-1,1);return{short:t&&s===1?String(i):o.toLocaleDateString(this.locale,{month:"short"}),long:o.toLocaleDateString(this.locale,{month:"long",year:"numeric"}),major:t&&s===1}}groupLabel(e,t){return t?e==="strength"||e==="shape"?I(e,t):t:r("common.notSet")}toggle(e){let t=new Set(this._open);t.has(e)?t.delete(e):t.add(e),this._open=t}top(e,t,i){if(!t.length)return l`<p class="muted">${r("stats.nothingYet")}</p>`;let s=this._open.has(e);return l`${Ye(s?t:t.slice(0,Jh),i)}
    ${t.length>Jh?l`<button class="link more" @click=${()=>this.toggle(e)}>
          ${s?r("stats.showFewer"):r("stats.showAll",{count:t.length})}
        </button>`:h}`}render(){let e=this._stats;if(!e)return this._error?l`<div class="error-box">${this._error}</div>`:l`<p class="muted">${r("common.loading")}</p>`;if(e.empty)return l`<div class="card">
        <h2>${r("stats.emptyTitle")}</h2>
        <p class="muted">${r("stats.emptyText")}</p>
        <button class="primary" @click=${()=>v(this,{view:"humidors"},!0)}>${r("stats.goToHumidors")}</button>
      </div>`;let t=e.money.currencies,i=Wh(this.index.data.reviews,this.hass.user?.id);return l`
      ${this._error?l`<div class="error-box">${this._error}</div>`:h}
      ${i.length?l`<button class="card year-link" @click=${()=>v(this,{view:"year",year:i[0]})}>
            <strong>${r("year.statsLink")}</strong>
            <span class="muted">${r("year.statsLinkText",{year:i[0]})}</span>
          </button>`:h}
      <div class="filters">
        ${D(Wf,this._period,s=>s&&(this._period=s),{clearable:!1,label:s=>r(Uf[s])})}
        ${t.length>1?l`<div class="row currency">
              <span class="muted">${r("stats.currency")}</span>
              ${D(t,this._currency,s=>s&&(this._currency=s),{clearable:!1,label:s=>s})}
            </div>`:h}
      </div>
      <vitola-stats-attention .hass=${this.hass} .index=${this.index} .stats=${e}></vitola-stats-attention>
      ${this.renderCollection(e)} ${this.renderSmoking(e)} ${this.renderTaste(e)}
      <vitola-palate-stats .hass=${this.hass} .index=${this.index} .period=${this._period}></vitola-palate-stats>
      ${this.renderMoney(e)}
      ${this.renderAging(e)}
    `}tiles(e){return l`<div class="tiles">
      ${e.map(([t,i])=>l`<div class="tile"><div class="tile-value">${i}</div><div class="muted">${t}</div></div>`)}
    </div>`}renderCollection(e){let t=e.collection,i=this._currency,s=t.value.find(d=>d.currency===i),o=this._metric==="value"&&!!i,c=t.by[this._group].map(d=>{let u=d.value[i]??0;return{label:this.groupLabel(this._group,d.key),value:o?u:d.sticks,text:[ka(d.sticks),u?this.money(u,i):""].filter(Boolean).join(" \xB7 ")}}).filter(d=>!o||d.value>0);return o&&c.sort((d,u)=>u.value-d.value),l`<section class="card">
      <h2>${r("stats.collection")}</h2>
      <p class="muted sub">${r("stats.collectionSub")}</p>
      ${this.tiles([[r("stats.tileSticks"),t.sticks],[r("stats.tileCigars"),t.cigars],...t.value.map(d=>[t.value.length>1?r("stats.tileValueSticks",{sticks:ka(d.sticks)}):r("stats.tileValue"),this.money(d.amount,d.currency)])])}
      ${t.unpriced_sticks?l`<p class="muted">${r("stats.unpricedSticks",{count:t.unpriced_sticks})}</p>`:h}
      ${t.sticks?l`<div class="pickers">
              ${D(Gf,this._group,d=>d&&(this._group=d),{clearable:!1,label:d=>r(Uh[d])})}
              ${s?D(["sticks","value"],this._metric,d=>d&&(this._metric=d),{clearable:!1,label:d=>d==="sticks"?r("stats.tileSticks"):r("stats.valueIn",{currency:i})}):h}
            </div>
            ${this.top(`by-${this._group}-${this._metric}`,c)}`:l`<p class="muted">${r("stats.noSticks")}</p>`}
    </section>`}renderSmoking(e){let t=e.smoking,i=e.buckets.map(d=>this.bucketNames(d,e.buckets.length>12)),s=t.series.map((d,u)=>({label:i[u].short,major:i[u].major,value:d.smokes,text:r("stats.readout",{when:i[u].long,value:Pe(d.smokes)})})),o=t.series.map((d,u)=>({label:i[u].short,major:i[u].major,value:d.average_score,text:r("stats.readout",{when:i[u].long,value:d.average_score==null?r("stats.noScores"):r("stats.average",{score:this.score(d.average_score)})})})),c=e.bucket==="year";return l`<section class="card">
      <h2>${r("stats.smoking")}</h2>
      ${this.tiles([[r("stats.tileSmokes"),t.smokes],[r("stats.tileAverageScore"),this.score(t.average_score)],[r("stats.tileFromHumidors"),t.from_stock],[r("stats.tileElsewhere"),t.elsewhere]])}
      ${t.smokes?l`
            <h3>${c?r("stats.smokesPerYear"):r("stats.smokesPerMonth")}</h3>
            <vitola-chart kind="columns" .points=${s} .yFormat=${d=>String(Math.round(d))}></vitola-chart>
            <h3>${r("smokeCalendar.title")}</h3>
            <vitola-smoke-calendar .hass=${this.hass} .index=${this.index} period=${this._period}></vitola-smoke-calendar>
            ${t.scored?l`<h3>${c?r("stats.scorePerYear"):r("stats.scorePerMonth")}</h3>${this.scoreLine(o)}`:h}
            <h3>${r("stats.places")}</h3>
            ${this.top("places",t.places.map(d=>({label:d.key?d.label||r("stats.removedPlace"):r("stats.noPlace"),value:d.smokes,text:Pe(d.smokes)})))}
            ${t.settings.some(d=>d.key)?l`<h3>${r("stats.indoorOutdoor")}</h3>
                  ${this.top("settings",t.settings.map(d=>({label:d.key?I("setting",d.key):r("common.notSet"),value:d.smokes,text:Pe(d.smokes)})))}`:h}
            <h3>${r("stats.pairings")}</h3>
            ${this.top("pairings",t.pairings.map(d=>({label:d.label,value:d.smokes,text:Pe(d.smokes)})))}
          `:l`<p class="muted">${r("stats.noSmokes")}</p>`}
    </section>`}scoreAxis(e){let t=this._stats.score_scale,i=t/10;return{yMin:e.length?Math.max(0,Math.floor((Math.min(...e)-i)/i)*i):0,yMax:t,yFormat:o=>String(K(o,t===100?0:1))}}scoreLine(e,t=r("stats.tapPoint")){let i=this.scoreAxis(e.map(s=>s.value).filter(s=>s!=null));return l`<vitola-chart
      kind="line"
      hint=${t}
      .points=${e}
      .yMin=${i.yMin}
      .yMax=${i.yMax}
      .yFormat=${i.yFormat}
    ></vitola-chart>`}scoreDots(e,t,i){let s=this.scoreAxis(e.map(o=>o.y));return l`<vitola-chart
      kind="dots"
      hint=${t}
      .dots=${e}
      .xFormat=${i??(o=>String(K(o,1)))}
      .yMin=${s.yMin}
      .yMax=${s.yMax}
      .yFormat=${s.yFormat}
    ></vitola-chart>`}renderTaste(e){let t=e.taste,i=e.score_scale,s=t.score_by[this._scoreGroup].filter(o=>o.average_score!=null).map(o=>({label:this.groupLabel(this._scoreGroup,o.key),value:o.average_score??0,text:`${this.score(o.average_score)} \xB7 ${Pe(o.smokes)}`}));return l`<section class="card">
      <h2>${r("stats.taste")}</h2>
      <h3>${r("stats.flavorsTitle")}</h3>
      ${t.flavors.length?l`<p class="muted sub">${r("stats.flavorsSub",{smokes:Pe(t.reviews_with_flavors)})}</p>
            ${this.top("flavors",t.flavors.map(o=>{let c=re(o.key);return{label:c===o.key?o.label:c,value:o.reviews,text:Pe(o.reviews)}}))}`:l`<p class="muted">${r("stats.noFlavors")}</p>`}
      <h3>${r("stats.scoreBy")}</h3>
      <div class="pickers">
        ${D(Kf,this._scoreGroup,o=>o&&(this._scoreGroup=o),{clearable:!1,label:o=>r(Uh[o])})}
      </div>
      ${s.length?this.top(`score-${this._scoreGroup}`,s,i):l`<p class="muted">${r("stats.noScored")}</p>`}
      ${t.blind?.length?l`<h3>${r("blind.statsTitle")}</h3>
            <p class="muted sub">${r("blind.statsSub")}</p>
            <table class="blind">
              <thead><tr><th></th><th>${r("blind.statsBlind")}</th><th>${r("blind.statsKnown")}</th></tr></thead>
              <tbody>
                ${t.blind.map(o=>l`<tr>
                    <td>${_(this.index.cigars.get(o.cigar_id))}</td>
                    <td>${this.score(o.blind_score)} <span class="muted">· ${Pe(o.blind_smokes)}</span></td>
                    <td>${o.known_score!=null?l`${this.score(o.known_score)} <span class="muted">· ${Pe(o.known_smokes)}</span>`:"\u2013"}</td>
                  </tr>`)}
              </tbody>
            </table>`:h}
      ${this.renderPublished(e)}
    </section>`}renderPublished(e){let t=e.taste.published;if(!t?.rows.length)return h;let i=t.average_gap,s=i==null?"":String(Math.round(Math.abs(i))),o=i==null?"":Math.round(i)===0?r("stats.publishedSame"):r(i<0?"stats.publishedUnder":"stats.publishedOver",{points:s});return l`<h3>${r("stats.publishedTitle")}</h3>
      <p class="muted sub">${r("stats.publishedSub")}${o?l` ${o}`:h}</p>
      <table class="blind">
        <thead><tr><th></th><th>${r("stats.publishedRating")}</th><th>${r("stats.publishedYours")}</th></tr></thead>
        <tbody>
          ${t.rows.map(c=>l`<tr>
              <td>${_(this.index.cigars.get(c.cigar_id))}</td>
              <td>${c.published} <span class="muted">${[c.source,c.year].filter(Boolean).join(" \xB7 ")}</span></td>
              <td>${this.score(c.average_score)} <span class="muted">· ${Pe(c.smokes)}</span></td>
            </tr>`)}
        </tbody>
      </table>`}renderMoney(e){let t=e.money,i=this._currency,s=t.per_currency.find(p=>p.currency===i),o=e.buckets.map(p=>this.bucketNames(p,e.buckets.length>12)),c=t.series[i],d=t.best_value.filter(p=>p.currency===i&&p.average_score!=null),u=e.bucket==="year";return l`<section class="card">
      <h2>${r("stats.money")}</h2>
      <p class="muted sub">${t.currencies.length>1?r("stats.atPurchasePriceIn",{currency:i}):r("stats.atPurchasePrice")}</p>
      ${s?l`${this.tiles([[r("stats.tileSpent"),this.money(s.spent,i)],[r("stats.tileSticksBought"),s.sticks],[r("stats.tilePerStick"),s.per_stick!=null?this.money(s.per_stick,i):"\u2013"]])}
            <h3>${u?r("stats.spendPerYear"):r("stats.spendPerMonth")}</h3>
            <vitola-chart
              kind="columns"
              .points=${c.map((p,m)=>({label:o[m].short,major:o[m].major,value:p,text:r("stats.readout",{when:o[m].long,value:this.money(p,i)})}))}
            ></vitola-chart>`:l`<p class="muted">${r("stats.noPriced")}</p>`}
      ${t.unpriced_purchases?l`<p class="muted">${r("stats.unpricedPurchases",{count:t.unpriced_purchases})}</p>`:h}
      <h3>${r("stats.bestValue")}</h3>
      ${d.length?l`<p class="muted sub">${r("stats.bestValueSub")}</p>
            ${d.length>1?this.scoreDots(d.map(p=>({x:p.price_per_stick,y:p.average_score,text:r("stats.bestDot",{cigar:_(this.index.cigars.get(p.cigar_id)),score:this.score(p.average_score),price:this.money(p.price_per_stick,i)})})),r("stats.tapDotValue")):h}
            ${this.top("best",d.map(p=>({label:_(this.index.cigars.get(p.cigar_id)),value:p.value??0,text:`${this.score(p.average_score)} \xB7 ${this.money(p.price_per_stick,i)}`,click:()=>v(this,{view:"cigar",id:p.cigar_id})})))}`:l`<p class="muted">${r("stats.bestValueEmpty")}</p>`}
    </section>`}renderAging(e){let t=e.aging,i=t.stock.map((c,d)=>({label:Yh(d),value:c.sticks,text:r("stats.readout",{when:Qh(d,c.label),value:ka(c.sticks)})})),s=t.score_by_rest.some(c=>c.average_score!=null),o=t.score_by_rest.map((c,d)=>({label:Yh(d),value:c.average_score,text:r("stats.readout",{when:Qh(d,c.label),value:c.average_score==null?r("stats.noScoredSmokes"):r("stats.averageFrom",{score:this.score(c.average_score),smokes:Pe(c.smokes)})})}));return l`<section class="card">
      <h2>${r("stats.aging")}</h2>
      <h3>${r("stats.restedTitle")}</h3>
      ${e.collection.sticks?l`${t.median_days!=null?l`<p class="muted sub">
                  ${r("stats.median",{median:Zt(t.median_days),oldest:Zt(t.oldest_days??0)})}
                </p>`:h}
            <vitola-chart kind="columns" .points=${i} .yFormat=${c=>String(Math.round(c))}></vitola-chart>`:l`<p class="muted">${r("stats.noSticks")}</p>`}
      <h3>${r("stats.scoreByRest")}</h3>
      ${s?l`<p class="muted sub">${r("stats.scoreByRestSub")}</p>
            ${this.scoreLine(o)}
            ${t.points.length>=3?l`<h3>${r("stats.eachSmoke")}</h3>
                  ${this.scoreDots(t.points.map(c=>({x:c.days,y:c.score,text:r("stats.afterDays",{cigar:_(this.index.cigars.get(c.cigar_id)),score:this.score(c.score),days:Zt(c.days)})})),r("stats.tapDot"),c=>r("stats.daysShort",{count:Math.round(c)}))}`:h}`:l`<p class="muted">${r("stats.noScoredFromHumidors")}</p>`}
    </section>`}static{this.styles=[T,lt,k`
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
    `]}};x("vitola-stats-view",wa);var xa={square:{w:1080,h:1080},story:{w:1080,h:1920}},$a={light:{bg:"#f6f0e6",ink:"#2a1d14",soft:"#6d5848",accent:"#8a5226",accentInk:"#fff8ee",chip:"#e8dccb"},dark:{bg:"#17110e",ink:"#f4ead9",soft:"#c2ad95",accent:"#d39a5c",accentInk:"#1b130e",chip:"#2e231c"}},Yf='system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',Ee='Georgia, "Times New Roman", "Noto Serif", serif',Z=(n,a=400,e=Yf)=>`${a} ${n}px ${e}`;function Zh(n,a,e){let t=[];for(let i of a.split(/\n+/)){let s=i.split(/\s+/).filter(Boolean),o="";for(let c of s){let d=o?`${o} ${c}`:c;o&&n(d)>e?(t.push(o),o=c):o=d}o&&t.push(o)}return t}function Qf(n,a,e,t){if(a.length<=e)return a;let i=a.slice(0,e),s=i[e-1].split(" ");for(;s.length>1&&n(`${s.join(" ")}\u2026`)>t;)s.pop();return i[e-1]=`${s.join(" ").replace(/[\s,;:.–—-]+$/,"")}\u2026`,i}function He(n,a,e,t,i){let s=c=>n.measureText(c).width;for(let c=i.max;c>=i.min;c-=2){n.font=Z(c,i.weight,i.family);let d=Zh(s,a,e);if(d.length<=t&&d.every(u=>s(u)<=e))return{size:c,lines:d}}n.font=Z(i.min,i.weight,i.family);let o=Qf(s,Zh(s,a,e),t,e);return o=o.map(c=>{if(s(c)<=e)return c;let d=c;for(;d.length>1&&s(`${d}\u2026`)>e;)d=d.slice(0,-1);return`${d}\u2026`}),{size:i.min,lines:o}}function Jf(n,a,e,t,i,s){let o=Math.max(i/a.width,s/a.height),c=i/o,d=s/o;n.drawImage(a,(a.width-c)/2,(a.height-d)/2,c,d,e,t,i,s)}function br(n,a,e,t,i,s){n.beginPath(),n.moveTo(a+s,e),n.arcTo(a+t,e,a+t,e+i,s),n.arcTo(a+t,e+i,a,e+i,s),n.arcTo(a,e+i,a,e,s),n.arcTo(a,e,a+t,e,s),n.closePath()}function Xh(n,a,e,t){let{w:i,h:s}=xa[e];n.width=i,n.height=s;let o=n.getContext("2d"),c=$a[t],d=e==="story",u=d?84:64,p=i-u*2,m=!d&&!!a.photo;o.fillStyle=c.bg,o.fillRect(0,0,i,s),o.textBaseline="alphabetic";let g=u;if(a.photo){let H=d?820:360;Jf(o,a.photo,0,0,i,H);let O=o.createLinearGradient(0,H-160,0,H);O.addColorStop(0,Zf(c.bg,0)),O.addColorStop(1,c.bg),o.fillStyle=O,o.fillRect(0,H-160,i,160),g=H+(d?20:4)}else d&&(g=220);let f=d?120:84,b=s-f,A=a.score?d?210:176:0,L=p-(A?A+28:0),N=He(o,a.name,L,d?4:m?2:3,{max:d?88:a.photo?64:76,min:d?48:38,weight:600,family:Ee}),F=g;o.fillStyle=c.ink,o.font=Z(N.size,600,Ee);let S=Math.round(N.size*1.14);for(let H of N.lines)g+=S,o.fillText(H,u,g-Math.round(N.size*.22));g+=6;let C=0;if(A){let H=i-u-A,O=F+4,V=d?190:160;o.fillStyle=c.accent,br(o,H,O,A,V,28),o.fill(),o.fillStyle=c.accentInk,o.textAlign="center";let B=He(o,a.score,A-24,1,{max:d?104:88,min:40,weight:700});o.font=Z(B.size,700),o.fillText(a.score,H+A/2,O+V*.6),o.font=Z(d?30:26,500),o.fillText(a.scale,H+A/2,O+V*.6+(d?50:42)),o.textAlign="left",a.scoreNote&&(o.fillStyle=c.soft,o.textAlign="center",o.font=Z(d?26:22,400),o.fillText(a.scoreNote,H+A/2,O+V+(d?38:32)),o.textAlign="left"),C=O+V+(a.scoreNote?d?50:42:0)}let R=d?34:28,M=(H,O,V,B=400,G=1)=>{if(!H)return;let se=g+O<C?L:p,he=He(o,H,se,G,{max:O,min:Math.round(O*.8),weight:B});o.fillStyle=V,o.font=Z(he.size,B);for(let mt of he.lines)g+=Math.round(he.size*1.3),o.fillText(mt,u,g)};M(a.specs,R,c.soft,400,2);for(let H of a.meta)M(H,R,c.soft,400,1);if(g=Math.max(g,C),g+=d?28:18,a.flavors.length){let H=d?32:26,O=Math.round(H*1.7),V=12;o.font=Z(H,500);let B=u,G=0;for(let se of a.flavors){let he=Math.min(o.measureText(se).width+H*1.2,p);if(B>u&&B+he>u+p&&(G++,B=u,G>=(m?1:2)))break;o.fillStyle=c.chip,br(o,B,g+G*(O+V),he,O,O/2),o.fill(),o.fillStyle=c.ink,o.fillText(se,B+H*.6,g+G*(O+V)+O*.68,he-H*1.2),B+=he+V}g+=(Math.min(G,m?0:1)+1)*(O+V)+(d?20:10)}let $=d?32:26,E=a.pairing?Math.round($*1.4)+12:0;if(a.summary){let H=d?42:32,O=1.38,V=b-E-g-10;o.font=Z(H,400,Ee);let B=Math.max(0,Math.floor(V/(H*O)));if(B>0){let G=He(o,a.summary,p,B,{max:H,min:H,family:Ee});o.fillStyle=c.ink,o.font=Z(G.size,400,Ee);for(let se of G.lines)g+=Math.round(G.size*O),o.fillText(se,u,g)}}if(a.pairing){g=b-12;let H=He(o,r("share.pairing",{drink:a.pairing}),p,1,{max:$,min:Math.round($*.8),weight:500});o.fillStyle=c.soft,o.font=Z(H.size,500),o.fillText(H.lines[0],u,g)}o.fillStyle=c.accent,o.fillRect(u,s-f+(d?34:24),56,4),o.font=Z(d?34:28,600,Ee),o.fillStyle=c.soft,o.textAlign="right",o.fillText("Vitola",i-u,s-(d?52:34)),o.textAlign="left"}function Zf(n,a){let e=parseInt(n.slice(1),16);return`rgba(${e>>16&255},${e>>8&255},${e&255},${a})`}var vi=n=>new Promise((a,e)=>n.toBlob(t=>t?a(t):e(new Error(r("share.imageFailed"))),"image/jpeg",.92));function ep(n,a){return`vitola-${[n.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,61).replace(/-[^-]*$|-$/,(t,i,s)=>s.length>60?"":t),a].filter(Boolean).join("-")}.jpg`}var _i=n=>Math.round(n/6)/10;function tp(n,a,e,t={flavors:6,people:3}){let i=[{value:String(n.smokes),label:r("year.tileSmokes",{count:n.smokes})}];if(n.minutes){let o=_i(n.minutes);i.push({value:e.number(o),label:r("year.tileHours",{count:o})})}n.new_brands?.length&&i.push({value:String(n.new_brands.length),label:r("year.tileNewBrands",{count:n.new_brands.length})}),n.new_countries?.length&&i.push({value:String(n.new_countries.length),label:r("year.tileNewCountries",{count:n.new_countries.length})});let s=[];return n.top_scored&&s.push({label:r("year.topScored"),value:r("year.cigarScore",{cigar:e.cigar(n.top_scored.cigar_id),score:e.score(n.top_scored.score)})}),n.most_smoked&&s.push({label:r("year.mostSmoked"),value:r("year.cigarTimes",{cigar:e.cigar(n.most_smoked.cigar_id),count:n.most_smoked.smokes})}),n.busiest_month&&s.push({label:r("year.busiestMonth"),value:r("year.monthSmokes",{month:e.month(n.busiest_month.month),count:n.busiest_month.smokes})}),n.longest_rested&&s.push({label:r("year.longestRested"),value:r("year.cigarRested",{cigar:e.cigar(n.longest_rested.cigar_id),rest:e.days(n.longest_rested.days)})}),n.together&&s.push({label:r("year.withOthers"),value:r("year.togetherSmokes",{count:n.together.smokes})}),a.place&&n.favorite_place?.name&&s.push({label:r("year.favoritePlace"),value:n.favorite_place.name}),a.people&&n.together?.people.length&&s.push({label:r("year.smokedWith"),value:e.names(n.together.people.slice(0,t.people).map(e.person))}),{year:String(n.year??""),kicker:a.name?r("year.cardKickerName",{name:a.name}):r("year.cardKicker"),tiles:i,rows:s,flavors:(n.flavors??[]).slice(0,t.flavors).map(o=>e.flavor(o.key,o.label))}}function rp(n,a,e,t){let{w:i,h:s}=xa[e];n.width=i,n.height=s;let o=n.getContext("2d"),c=$a[t],d=e==="story",u=d?84:64,p=i-u*2,m=d?120:84,g=s-m;o.fillStyle=c.bg,o.fillRect(0,0,i,s),o.textBaseline="alphabetic";let f=d?200:u,b=He(o,a.kicker,p,1,{max:d?40:32,min:22,weight:600});o.fillStyle=c.soft,o.font=Z(b.size,600),f+=b.size,o.fillText(b.lines[0]??"",u,f);let A=d?220:150;if(o.fillStyle=c.accent,o.font=Z(A,700,Ee),f+=Math.round(A*.92),o.fillText(a.year,u-4,f),f+=d?60:36,a.tiles.length){let V=a.tiles.length,B=(p-16*(V-1))/V,G=d?200:150;a.tiles.forEach((se,he)=>{let mt=u+he*(B+16);o.fillStyle=c.chip,br(o,mt,f,B,G,22),o.fill();let gt=He(o,se.value,B-32,1,{max:d?88:66,min:36,weight:700});o.fillStyle=c.ink,o.font=Z(gt.size,700),o.fillText(gt.lines[0],mt+18,f+(d?104:78));let ft=He(o,se.label,B-32,2,{max:d?30:24,min:d?22:18,weight:500});o.fillStyle=c.soft,o.font=Z(ft.size,500),ft.lines.forEach((yi,dp)=>o.fillText(yi,mt+18,f+(d?148:110)+dp*Math.round(ft.size*1.15)))}),f+=G+(d?48:30)}let L=d?32:26,N=Math.round(L*1.7),F=a.flavors.length?N+(d?70:52):0,S=d?30:24,C=d?40:32,R=g-F-f,M=d?104:76,$=Math.max(0,Math.floor(R/M)),E=Math.min($,a.rows.length),H=E?Math.min(d?150:96,Math.floor(R/E)):M;for(let O of a.rows.slice(0,$)){o.fillStyle=c.accent,o.fillRect(u,f+4,4,H-20);let V=He(o,O.label,p-24,1,{max:S,min:Math.round(S*.8),weight:500});o.fillStyle=c.soft,o.font=Z(V.size,500),o.fillText(V.lines[0],u+22,f+S);let B=He(o,O.value,p-24,1,{max:C,min:Math.round(C*.75),weight:600,family:Ee});o.fillStyle=c.ink,o.font=Z(B.size,600,Ee),o.fillText(B.lines[0],u+22,f+S+Math.round(C*1.15)),f+=H}if(a.flavors.length){f+=d?16:6,o.fillStyle=c.soft,o.font=Z(S,500),o.fillText(r("year.topFlavors"),u,f+S),f+=S+14,o.font=Z(L,500);let O=u;for(let V of a.flavors){let B=Math.min(o.measureText(V).width+L*1.2,p);if(O>u&&O+B>u+p)break;o.fillStyle=c.chip,br(o,O,f,B,N,N/2),o.fill(),o.fillStyle=c.ink,o.fillText(V,O+L*.6,f+N*.68,B-L*1.2),O+=B+12}}o.fillStyle=c.accent,o.fillRect(u,s-m+(d?34:24),56,4),o.font=Z(d?34:28,600,Ee),o.fillStyle=c.soft,o.textAlign="right",o.fillText("Vitola",i-u,s-(d?52:34)),o.textAlign="left"}var ip=["square","story"],sp=["light","dark"],Xf={square:"share.shapeSquare",story:"share.shapeStory"},ev={light:"share.styleLight",dark:"share.styleDark"},Sa="vitola.share",Ta=class extends w{constructor(){super(...arguments);this.share=!1;this._error="";this._users=[];this._shape="square";this._style="light";this._place=!1;this._people=!1;this._name=!1;this._url="";this._busy=!1;this._asked=0;this._token=0;this._drawn="";this._canvas=document.createElement("canvas")}static{this.properties={hass:{attribute:!1},index:{attribute:!1},year:{attribute:!1},share:{attribute:!1},_data:{state:!0},_error:{state:!0},_users:{state:!0},_shape:{state:!0},_style:{state:!0},_place:{state:!0},_people:{state:!0},_name:{state:!0},_url:{state:!0},_file:{state:!0},_busy:{state:!0}}}connectedCallback(){super.connectedCallback();try{let e=JSON.parse(localStorage.getItem(Sa)??"{}");ip.includes(e.shape)&&(this._shape=e.shape),sp.includes(e.style)&&(this._style=e.style)}catch{}W.users(this.hass).then(e=>this._users=e,()=>{})}disconnectedCallback(){super.disconnectedCallback(),this._url&&URL.revokeObjectURL(this._url),this._url="",this._drawn=""}willUpdate(e){(e.has("share")||e.has("year"))&&(this._place=this._people=this._name=!1)}updated(e){if((e.has("index")||e.has("year"))&&this.load(),this.share&&this._data?.year){let t=JSON.stringify([this._data,this._shape,this._style,this._place,this._people,this._name,this._users.length,this.index.settings.score_scale]);t!==this._drawn&&(this._drawn=t,this.redraw())}}async load(){let e=++this._asked;try{let t=await zh.get(this.hass,this.year);if(e!==this._asked)return;this._data=t,this._error=""}catch(t){e===this._asked&&(this._error=y(t))}}get locale(){return this.hass.locale?.language||this.hass.language}score(e){let t=this._data?.score_scale??100,i=t===100?String(Math.round(e)):this.number(K(e,1));return t===5?`${i} \u2605`:i}number(e){return new Intl.NumberFormat(this.locale,{maximumFractionDigits:1}).format(e)}month(e,t="long"){return new Date(2e3,e-1,1).toLocaleDateString(this.locale,{month:t})}person(e){return e.user_id?this._users.find(t=>t.id===e.user_id)?.name||r("year.someone"):e.guest_id&&this.index.data.guests?.find(t=>t.id===e.guest_id)?.name||r("year.guest")}ownName(){let e=this.hass.user?.id;if(!e)return null;let t=Object.values(this.hass.states).find(i=>i.entity_id.startsWith("person.")&&i.attributes.user_id===e);return t?.attributes.friendly_name?String(t.attributes.friendly_name):this.hass.user?.name||null}helpers(){return{cigar:e=>_(this.index.cigars.get(e)),score:e=>this.score(e),month:e=>this.month(e),days:Zt,person:e=>this.person(e),flavor:(e,t)=>{let i=re(e);return i===e?t:i},names:De,number:e=>this.number(e)}}go(e,t=this.share){v(this,{view:"year",year:e,share:t},!0)}async redraw(){let e=this._data;if(!e?.year)return;let t=++this._token;this._busy=!0;try{let i=tp(e,{place:this._place,people:this._people,name:this._name?this.ownName():null},this.helpers());rp(this._canvas,i,this._shape,this._style);let s=await vi(this._canvas);if(t!==this._token)return;this._url&&URL.revokeObjectURL(this._url),this._file=new File([s],`vitola-year-${e.year}.jpg`,{type:s.type}),this._url=URL.createObjectURL(s),this._error=""}catch(i){this._error=y(i)}finally{t===this._token&&(this._busy=!1)}}remember(e){e.shape&&(this._shape=e.shape),e.style&&(this._style=e.style);let t={};try{t=JSON.parse(localStorage.getItem(Sa)??"{}")}catch{}localStorage.setItem(Sa,JSON.stringify({...t,shape:this._shape,style:this._style}))}get canShare(){try{return!!this._file&&typeof navigator.share=="function"&&!!navigator.canShare?.({files:[this._file]})}catch{return!1}}async shareFile(){if(this._file)try{await navigator.share({files:[this._file]})}catch(e){e?.name!=="AbortError"&&(this._error=r("share.shareFailed",{error:y(e)}))}}render(){let e=this._data;return e?e.year?l`
      ${this._error?l`<div class="error-box">${this._error}</div>`:h}
      ${e.years.length>1||!e.years.includes(e.year)?l`<div class="filters">
            ${D(e.years.includes(e.year)?e.years:[e.year,...e.years],e.year,t=>t&&this.go(t),{clearable:!1,label:String})}
          </div>`:h}
      ${e.smokes?this.share?this.renderShare(e):this.renderYear(e):l`<div class="card"><p class="muted">${r("year.noSmokes",{year:e.year})}</p></div>`}
    `:l`<div class="card">
        <h2>${r("year.noneTitle")}</h2>
        <p class="muted">${r("year.noneText")}</p>
      </div>`:this._error?l`<div class="error-box">${this._error}</div>`:l`<p class="muted">${r("common.loading")}</p>`}tiles(e){return l`<div class="tiles">
      ${e.map(([t,i])=>l`<div class="tile"><div class="tile-value">${t}</div><div class="muted">${i}</div></div>`)}
    </div>`}highlight(e,t,i){return l`<div class="highlight">
      <div class="muted">${e}</div>
      ${i?l`<button class="link value" @click=${i}>${t}</button>`:l`<div class="value">${t}</div>`}
    </div>`}renderYear(e){let t=this.helpers(),i=[[String(e.smokes),r("year.tileSmokes",{count:e.smokes})]];e.minutes&&i.push([this.number(_i(e.minutes)),r("year.tileHours",{count:_i(e.minutes)})]),e.new_brands?.length&&i.push([String(e.new_brands.length),r("year.tileNewBrands",{count:e.new_brands.length})]),e.new_countries?.length&&i.push([String(e.new_countries.length),r("year.tileNewCountries",{count:e.new_countries.length})]);let s=(e.months??[]).map((d,u)=>({label:this.month(u+1,"short"),value:d,text:r("year.monthReadout",{month:this.month(u+1),smokes:r("year.smokes",{count:d})})})),o=d=>()=>v(this,{view:"review",id:d}),c=d=>()=>v(this,{view:"cigar",id:d});return l`
      <section class="card">
        <div class="hero">
          <h2>${r("year.title",{year:e.year})}</h2>
          <button class="primary" @click=${()=>this.go(e.year,!0)}>${r("year.shareButton")}</button>
        </div>
        ${this.tiles(i)}
        ${e.minutes&&e.untimed?l`<p class="muted sub">${r("year.untimed",{count:e.untimed})}</p>`:h}
        ${e.minutes?h:l`<p class="muted sub">${r("year.noTimes")}</p>`}
      </section>

      <section class="card">
        <h2>${r("year.highlights")}</h2>
        ${e.top_scored?this.highlight(r("year.topScored"),r("year.cigarScore",{cigar:t.cigar(e.top_scored.cigar_id),score:this.score(e.top_scored.score)}),o(e.top_scored.review_id)):h}
        ${e.most_smoked?this.highlight(r("year.mostSmoked"),r("year.cigarTimes",{cigar:t.cigar(e.most_smoked.cigar_id),count:e.most_smoked.smokes}),c(e.most_smoked.cigar_id)):h}
        ${e.longest_rested?this.highlight(r("year.longestRested"),r("year.cigarRested",{cigar:t.cigar(e.longest_rested.cigar_id),rest:Zt(e.longest_rested.days)}),o(e.longest_rested.review_id)):h}
        ${e.favorite_place?this.highlight(r("year.favoritePlace"),r("year.placeSmokes",{place:e.favorite_place.name,count:e.favorite_place.smokes})):h}
        ${e.busiest_month?this.highlight(r("year.busiestMonth"),r("year.monthSmokes",{month:this.month(e.busiest_month.month),count:e.busiest_month.smokes})):h}
        ${e.new_brands?.length?this.highlight(r("year.newBrands"),e.new_brands.join(", ")):h}
        ${e.new_countries?.length?this.highlight(r("year.newCountries"),e.new_countries.join(", ")):h}
      </section>

      <section class="card">
        <h2>${r("year.perMonth")}</h2>
        <vitola-chart kind="columns" .points=${s} .yFormat=${d=>String(Math.round(d))}></vitola-chart>
      </section>

      ${e.flavors?.length?l`<section class="card">
            <h2>${r("year.topFlavors")}</h2>
            <p class="muted sub">${r("year.flavorsSub")}</p>
            ${Ye(e.flavors.map(d=>({label:t.flavor(d.key,d.label),value:d.smokes,text:r("year.smokes",{count:d.smokes})})))}
          </section>`:h}

      ${e.together?l`<section class="card">
            <h2>${r("year.withOthers")}</h2>
            <p class="muted sub">${r("year.togetherText",{smokes:r("year.smokes",{count:e.together.smokes}),gatherings:r("year.gatherings",{count:e.together.gatherings})})}</p>
            ${e.together.people.length?Ye(e.together.people.map(d=>({label:this.person(d),value:d.smokes,text:r("year.smokes",{count:d.smokes})}))):h}
          </section>`:h}
    `}renderShare(e){let t=e.favorite_place?.name,i=e.together?.people.length?De(e.together.people.slice(0,3).map(c=>this.person(c))):"",s=this.ownName(),o=(c,d,u,p)=>l`<label class="check"><input type="checkbox" .checked=${c} @change=${m=>d(m.target.checked)} />
        <span>${u} <span class="muted">${p}</span></span></label>`;return l`
      <div class="preview ${this._shape}">
        ${this._url?l`<img src=${this._url} alt=${r("year.previewAlt",{year:e.year})} />`:l`<div class="blank muted">${r("share.making")}</div>`}
      </div>
      <div class="card">
        <div class="actions first">
          ${this.canShare?l`<button class="primary" ?disabled=${this._busy} @click=${this.shareFile}>${r("share.share")}</button>`:h}
          ${this._url&&this._file?l`<a class="button ${this.canShare?"":"primary"}" href=${this._url} download=${this._file.name}>${r("share.saveImage")}</a>`:h}
        </div>
        <p class="muted">
          ${r("share.madeHere")} ${/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1?r("share.holdToSave"):""}
        </p>
      </div>
      <div class="card">
        <h3>${r("share.shape")}</h3>
        ${D(ip,this._shape,c=>c&&this.remember({shape:c}),{clearable:!1,label:c=>r(Xf[c])})}
        <h3>${r("share.style")}</h3>
        ${D(sp,this._style,c=>c&&this.remember({style:c}),{clearable:!1,label:c=>r(ev[c])})}
      </div>
      <div class="card">
        <h3>${r("share.alsoShow")}</h3>
        <p class="muted">${r("year.alsoShowHelp")}</p>
        ${t?o(this._place,c=>this._place=c,r("year.tickPlace"),`(${t})`):h}
        ${i?o(this._people,c=>this._people=c,r("year.tickPeople"),`(${i})`):h}
        ${s?o(this._name,c=>this._name=c,r("year.tickName"),`(${s})`):h}
        ${!t&&!i&&!s?l`<p class="muted">${r("share.nothingToAdd")}</p>`:h}
        <p class="muted">${r("year.never")}</p>
      </div>
    `}static{this.styles=[T,lt,k`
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
    `]}};x("vitola-year-view",Ta);var Ca=class extends w{constructor(){super(...arguments);this._error="";this._pending=new Map}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_error:{state:!0},_pending:{state:!0}}}render(){let e=Xu(Ze(this.index));if(!e.length)return l`<div class="card empty">
        <h2>${r("supplies.emptyTitle")}</h2>
        <p class="muted">${r("supplies.emptyText")}</p>
        ${this.index.readOnly?h:l`<button class="primary" @click=${()=>v(this,{view:"supply-form"})}>${r("supplies.add")}</button>`}
      </div>`;let t=e.filter(i=>fr({...i,count:this.count(i)})).length;return l`
      <div class="row summary">
        <span class="muted grow">${t?r("supplies.lowCount",{count:t}):r("supplies.noneLow")}</span>
        ${this.index.readOnly?h:l`<button class="link" @click=${()=>v(this,{view:"supply-form"})}>${r("supplies.add")}</button>`}
      </div>
      ${this._error?l`<div class="error-box">${this._error}</div>`:h}
      <div class="card list">${e.map(i=>this.renderRow(i))}</div>
      <p class="muted help">${r("supplies.help")}</p>
    `}count(e){return this._pending.get(e.id)??e.count}renderRow(e){let t=this.count(e),i=fr({...e,count:t}),s=I("supplyKind",e.kind),o=[e.kind==="humidity_pack"&&e.rh!=null?r("supplies.rh",{rh:e.rh}):s.toLocaleLowerCase()===e.name.toLocaleLowerCase()?"":s,e.size].filter(Boolean),c=this.index.readOnly,d=()=>!c&&v(this,{view:"supply-form",id:e.id});return l`<div class="supply">
      <div
        class="grow what"
        role=${c?h:"button"}
        tabindex=${c?h:"0"}
        @click=${d}
        @keydown=${u=>u.key==="Enter"&&d()}
      >
        <span class="name">${e.name}</span>
        <span class="muted">${o.join(" \xB7 ")}${e.note?l` · ${e.note}`:h}</span>
      </div>
      <div class="count">
        <span class=${i?"bad":""}>${St(e,t)}</span>
        ${i?l`<span class="chip low">${r("supplies.low")}</span>`:h}
      </div>
      ${c?h:l`<button class="step" aria-label=${r("supplies.less",{name:e.name})} ?disabled=${t===0} @click=${()=>this.step(e,-1)}>−</button>
            <button class="step" aria-label=${r("supplies.more",{name:e.name})} @click=${()=>this.step(e,1)}>+</button>`}
    </div>`}async step(e,t){let i=Math.max(0,this.count(e)+t);this._pending=new Map(this._pending).set(e.id,i),this._error="";try{await ut.adjust(this.hass,e.id,t)}catch(s){this._error=y(s);let o=new Map(this._pending);o.delete(e.id),this._pending=o}}willUpdate(e){if(e.has("index")&&this._pending.size){let t=new Map(this._pending);for(let i of Ze(this.index))t.get(i.id)===i.count&&t.delete(i.id);this._pending=t}}static{this.styles=[T,k`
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
    `]}};x("vitola-supplies-view",Ca);var tv=[62,65,69,72,75,84],Ia=class extends w{constructor(){super(...arguments);this._error="";this._busy=!1;this.save=async()=>{this._error="";let e=this.values();if(e){this._busy=!0;try{this.supplyId?await ut.update(this.hass,this.supplyId,e):await ut.add(this.hass,e),U(this)}catch(t){this._error=y(t)}finally{this._busy=!1}}};this.deleteSupply=async()=>{if(!(!this.supplyId||!confirm(r("supplies.confirmDelete",{name:this._d.name})))){this._busy=!0;try{await ut.remove(this.hass,this.supplyId),U(this)}catch(e){this._error=y(e)}finally{this._busy=!1}}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},supplyId:{attribute:!1},_d:{state:!0},_error:{state:!0},_busy:{state:!0}}}connectedCallback(){if(super.connectedCallback(),this._d)return;let e=this.supplyId?Ze(this.index).find(t=>t.id===this.supplyId):void 0;this._d=e?{name:e.name,kind:e.kind,rh:e.rh==null?"":String(e.rh),size:e.size,count:String(e.count),unit:e.unit,threshold:e.low_stock_threshold==null?"":String(e.low_stock_threshold),note:e.note}:{name:"",kind:"humidity_pack",rh:"69",size:"",count:"0",unit:"",threshold:"",note:""}}set(e,t){this._d={...this._d,[e]:t}}defaultName(){let e=this._d;return e.kind==="other"?"":e.kind!=="humidity_pack"?I("supplyKind",e.kind):e.rh?[r("supplies.packName",{rh:e.rh}),e.size.trim()].filter(Boolean).join(" "):""}render(){if(!this._d)return h;if(this.supplyId&&!Ze(this.index).some(s=>s.id===this.supplyId))return l`<div class="card">${r("supplies.gone")}</div>`;let e=this._d,t=e.kind==="humidity_pack",i=s=>o=>this.set(s,o.target.value);return l`
      <div class="card">
        <div class="fields">
          <label class="field">
            ${r("supplies.kind")}
            <select @change=${s=>this.set("kind",s.target.value)}>
              ${ui.map(s=>l`<option value=${s} ?selected=${s===e.kind}>${I("supplyKind",s)}</option>`)}
            </select>
          </label>
          ${t?l`<label class="field">
                  ${r("supplies.rhLabel")}
                  <input type="number" inputmode="numeric" min="40" max="90" list="rh-choices" .value=${e.rh} @input=${i("rh")} />
                  <datalist id="rh-choices">${tv.map(s=>l`<option value=${s}></option>`)}</datalist>
                </label>
                <label class="field">
                  ${r("supplies.size")}
                  <input .value=${e.size} placeholder=${r("supplies.sizePlaceholder")} @input=${i("size")} />
                </label>`:h}
          <label class="field wide">
            ${r("supplies.name")}
            <input .value=${e.name} placeholder=${this.defaultName()||r("supplies.namePlaceholder")} @input=${i("name")} />
          </label>
          <label class="field">
            ${r("supplies.count")}
            <input type="number" inputmode="numeric" min="0" .value=${e.count} @input=${i("count")} />
          </label>
          <label class="field">
            ${r("supplies.unit")}
            <input .value=${e.unit} placeholder=${St({count:2,unit:"",kind:e.kind}).replace(/^2\s*/,"")} @input=${i("unit")} />
          </label>
          <label class="field">
            ${r("supplies.threshold")}
            <input type="number" inputmode="numeric" min="0" placeholder=${r("supplies.optional")} .value=${e.threshold} @input=${i("threshold")} />
          </label>
        </div>
        <p class="muted">${r("supplies.thresholdHelp")}</p>
        <label class="field">
          ${r("supplies.note")}
          <textarea .value=${e.note} @input=${i("note")}></textarea>
        </label>
      </div>
      ${this._error?l`<div class="error-box">${this._error}</div>`:h}
      <div class="actions">
        ${this.supplyId?l`<button class="danger" ?disabled=${this._busy} @click=${this.deleteSupply}>${r("common.delete")}</button>`:h}
        <span class="grow"></span>
        <button @click=${()=>U(this)}>${r("common.cancel")}</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>${this.supplyId?r("common.save"):r("supplies.add")}</button>
      </div>
    `}values(){let e=this._d,t=e.name.trim()||this.defaultName();if(!t)return void(this._error=r("supplies.nameMissing"));let i=c=>c.trim()===""?null:Math.max(0,Math.round(Number(c))),s=i(e.count)??0,o=i(e.threshold);return Number.isNaN(s)||Number.isNaN(o)?void(this._error=r("supplies.notANumber")):{name:t,kind:e.kind,rh:e.kind==="humidity_pack"?i(e.rh):null,size:e.kind==="humidity_pack"?e.size.trim():"",count:s,unit:e.unit.trim(),low_stock_threshold:o,note:e.note.trim()}}static{this.styles=[T,k`
      .actions .grow {
        flex: 1;
      }
    `]}};x("vitola-supply-form",Ia);var rv=["indoor","outdoor","covered_outdoor"],iv=800,Pa=n=>String(n).padStart(2,"0");function sv(n){let a=Math.max(0,Math.floor(n/1e3));return`${Math.floor(a/3600)}:${Pa(Math.floor(a/60)%60)}:${Pa(a%60)}`}function av(n){let a=Math.max(0,Math.floor(n/6e4));return a<60?r("smoke.elapsedMin",{minutes:a}):r("smoke.elapsedHours",{hours:Math.floor(a/60),minutes:Pa(a%60)})}function Ea(n){return n.thirds_at.final?"final":n.thirds_at.second?"second":"first"}var Ha=class extends w{constructor(){super(...arguments);this._tab="first";this._thirds=null;this._editing=!1;this._busy=!1;this._error="";this._dirty=!1;this._syncedAt="";this.finish=()=>this.run(async()=>{await this.saveThirds();let e=await P.smokeFinish(this.hass,this.sessionId);v(this,{view:"review-form",id:e.id},!0)});this.cancel=()=>{let e=this.session;confirm(e?.from_stock?r("smoke.confirmCancelStock"):r("smoke.confirmCancel"))&&this.run(async()=>{window.clearTimeout(this._saveTimer),this._dirty=!1,await P.smokeCancel(this.hass,this.sessionId),v(this,{view:"humidors"},!0)})}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},sessionId:{attribute:!1},_tab:{state:!0},_thirds:{state:!0},_editing:{state:!0},_busy:{state:!0},_error:{state:!0}}}connectedCallback(){super.connectedCallback(),this._tick=window.setInterval(()=>this.requestUpdate(),1e3);let e=this.session;e&&(this._tab=Ea(e))}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this._tick),this._dirty&&this.saveThirds()}get session(){return this.index.data.sessions.find(e=>e.id===this.sessionId)}willUpdate(){let e=this.session;e&&!this._dirty&&e.updated_at!==this._syncedAt&&(this._thirds=structuredClone(e.thirds),this._syncedAt=e.updated_at)}async run(e){this._busy=!0,this._error="";try{await e()}catch(t){this._error=y(t)}finally{this._busy=!1}}changeThird(e,t){this._thirds&&(this._thirds={...this._thirds,[e]:{...this._thirds[e],...t}},this._dirty=!0,window.clearTimeout(this._saveTimer),this._saveTimer=window.setTimeout(()=>this.saveThirds(),iv))}async saveThirds(){if(window.clearTimeout(this._saveTimer),!this._dirty||!this._thirds)return;let e=this._thirds;this._dirty=!1;try{let t=await P.smokeUpdate(this.hass,this.sessionId,{thirds:e});this._syncedAt=t.updated_at}catch(t){this._dirty=!0,this._error=y(t)}}mark(e){let t=e==="second"?"first":"second";this.run(async()=>{await this.saveThirds(),await P.smokeMark(this.hass,this.sessionId,e),this._tab=t})}saveSession(e){this.run(()=>P.smokeUpdate(this.hass,this.sessionId,e))}render(){let e=this.session;if(!e)return l`<div class="card">
        <h2>${r("smoke.overTitle")}</h2>
        <p class="muted">${r("smoke.overText")}</p>
        <button class="primary" @click=${()=>v(this,{view:"journal"},!0)}>${r("smoke.toJournal")}</button>
      </div>`;if(this.index.readOnly&&e.smoked_by!=null&&e.smoked_by!==this.hass.user?.id)return Rt();let t=new Date(e.started_at).getTime(),i=Date.now(),s=e.place_id?this.index.places.get(e.place_id):void 0,o=Ea(e),c=u=>u?new Date(u).toLocaleTimeString(this.hass.locale?.language||this.hass.language,{hour:"numeric",minute:"2-digit"}):"",d=Math.round(this.index.data.session_limit_min/60);return l`
      <div class="card live">
        <div class="clock" role="timer" aria-label=${r("smoke.clockLabel")}>${sv(i-t)}</div>
        <div class="now">${je(o)}${o!=="first"?l` · ${r("smoke.since",{time:c(e.thirds_at[o])})}`:h}</div>
        <div class="muted">
          ${r("smoke.lit",{time:c(e.started_at)})}${s?l` · ${s.name}`:h}${e.setting&&e.setting!==s?.setting?l` · ${I("setting",e.setting).toLowerCase()}`:h}
          <button class="link" @click=${()=>this._editing=!this._editing}>${this._editing?r("common.done"):r("smoke.change")}</button>
        </div>
        ${this._editing?this.renderEdit(e):h}
        <div class="marks">
          ${["second","final"].map(u=>e.thirds_at[u]?l`<button class="mark done" disabled>✓ ${I("third",u)} · ${c(e.thirds_at[u])}</button>`:l`<button class="mark" ?disabled=${this._busy} @click=${()=>this.mark(u)}>${je(u)}</button>`)}
        </div>
      </div>

      ${this._error?l`<div class="error-box">${this._error}</div>`:h}

      <div class="actions finish">
        <button class="primary big" ?disabled=${this._busy} @click=${this.finish}>${r("smoke.finish")}</button>
      </div>

      ${this._thirds?l`<div class="card">
            <h3>${r("smoke.notesAsYouGo")}</h3>
            <div class="tabs" role="tablist">
              ${fe.map(u=>l`<button role="tab" aria-selected=${this._tab===u?"true":"false"} @click=${()=>this._tab=u}>
                  ${I("third",u)}${this._thirds[u].flavors.length?l` <span class="chip">${this._thirds[u].flavors.length}</span>`:h}
                </button>`)}
            </div>
            ${ii(this.index,this._thirds[this._tab],u=>this.changeThird(this._tab,u))}
          </div>`:h}

      <div class="card">
        <h3>${r("smoke.photos")}</h3>
        <vitola-photos
          .hass=${this.hass}
          .photoIds=${e.photo_ids}
          kind="smoke"
          editable
          @photos-changed=${u=>this.saveSession({photo_ids:u.detail})}
        ></vitola-photos>
      </div>

      <p class="muted small">${r("smoke.footnote",{hours:d})}</p>
      <div class="actions">
        <button class="danger" ?disabled=${this._busy} @click=${this.cancel}>${r("smoke.cancelSmoke")}</button>
      </div>
    `}renderEdit(e){return l`<div class="edit">
      <div class="fields">
        <label class="field">
          ${r("smoke.litAt")}
          <input
            type="datetime-local"
            .value=${Ae(e.started_at)}
            @change=${t=>{let i=t.target.value;i&&this.saveSession({started_at:Me(i)})}}
          />
        </label>
        <label class="field">
          ${r("smoke.place")}
          <select @change=${t=>this.saveSession({place_id:t.target.value||null})}>
            <option value="" ?selected=${!e.place_id}>${r("common.notSet")}</option>
            ${this.index.data.places.map(t=>l`<option value=${t.id} ?selected=${t.id===e.place_id}>${t.name}</option>`)}
          </select>
        </label>
      </div>
      ${D(rv,e.setting,t=>this.saveSession({setting:t}),{label:t=>I("setting",t)})}
    </div>`}static{this.styles=[T,si,k`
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
    `]}};x("vitola-smoke-view",Ha);var La=class extends w{constructor(){super(...arguments);this.sessions=[]}static{this.properties={hass:{attribute:!1},index:{attribute:!1},sessions:{attribute:!1}}}connectedCallback(){super.connectedCallback(),this._tick=window.setInterval(()=>this.requestUpdate(),15e3)}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this._tick)}render(){return this.sessions.map(e=>l`<button class="bar" @click=${()=>v(this,{view:"smoke",id:e.id})}>
        <span class="dot" aria-hidden="true"></span>
        <span class="grow name">${_(this.index.cigars.get(e.cigar_id))}</span>
        <span class="time">${je(Ea(e))} · ${av(Date.now()-new Date(e.started_at).getTime())}</span>
      </button>`)}static{this.styles=[T,k`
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
    `]}};x("vitola-smoke-bar",La);var bi={high:0,normal:1,low:2};function nv(n,a){return a?n.user?.id===a?r("wishlist.you"):Object.values(n.states).find(t=>t.entity_id.startsWith("person.")&&t.attributes.user_id===a)?.attributes.friendly_name??"":""}var Aa=class extends w{constructor(){super(...arguments);this._sort="priority";this._editing=null;this._draft={note:"",priority:"normal",product_url:"",quantity:""};this._busy=!1;this._error=""}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_sort:{state:!0},_editing:{state:!0},_draft:{state:!0},_busy:{state:!0},_error:{state:!0}}}async run(e){this._busy=!0,this._error="";try{await e(),this._editing=null}catch(t){this._error=y(t)}finally{this._busy=!1}}sorted(e){let t=(o,c)=>c.created_at.localeCompare(o.created_at),i=o=>_(this.index.cigars.get(o.cigar_id)),s=[...e];if(this._sort==="priority")s.sort((o,c)=>bi[o.priority]-bi[c.priority]||t(o,c));else if(this._sort==="brand")s.sort((o,c)=>i(o).localeCompare(i(c)));else if(this._sort==="rating"){let o=c=>this.index.cigars.get(c.cigar_id);s.sort((c,d)=>Hr(o(c),o(d))||bi[c.priority]-bi[d.priority]||t(c,d))}else s.sort(t);return s}render(){let e=fs(this.index).filter(s=>this.index.cigars.has(s.cigar_id)),t=this.sorted(e.filter(s=>!s.bought_on)),i=e.filter(s=>s.bought_on).sort((s,o)=>(o.bought_on??"").localeCompare(s.bought_on??""));return l`
      ${this._error?l`<div class="error-box">${this._error}</div>`:h}
      ${t.length?l`<div class="row bar">
              <span class="muted grow">${r("common.cigars",{count:t.length})}</span>
              <label class="muted sort">
                ${r("wishlist.sort")}
                <select @change=${s=>this._sort=s.target.value}>
                  <option value="priority" ?selected=${this._sort==="priority"}>${r("wishlist.sortPriority")}</option>
                  <option value="newest" ?selected=${this._sort==="newest"}>${r("wishlist.sortNewest")}</option>
                  <option value="brand" ?selected=${this._sort==="brand"}>${r("wishlist.sortBrand")}</option>
                  <option value="rating" ?selected=${this._sort==="rating"}>${r("wishlist.sortRating")}</option>
                </select>
              </label>
            </div>
            ${t.map(s=>this.renderEntry(s))}`:l`<div class="card empty">
            <h2>${r("wishlist.emptyTitle")}</h2>
            <p class="muted">${r("wishlist.emptyText")}</p>
            ${this.index.readOnly?h:l`<button class="primary" @click=${()=>v(this,{view:"wishlist-add"})}>${r("wishlist.addCigar")}</button>`}
          </div>`}
      ${i.length?l`<details class="card bought">
            <summary><h3>${r("wishlist.boughtCount",{count:i.length})}</h3></summary>
            ${i.map(s=>this.renderBought(s))}
          </details>`:h}
    `}renderEntry(e){let t=this.index.cigars.get(e.cigar_id),i=de(t),s=this.index.stock(t.id),o=this.index.averageScore(this.index.reviewsOf(t.id)),c=nv(this.hass,e.created_by),d=pe(this.hass,t),u=this._editing===e.id;return l`<div class="card entry">
      <div class="row top">
        ${i?l`<vitola-photo class="thumb" .hass=${this.hass} .photoId=${i}></vitola-photo>`:l`<div class="thumb blank" aria-hidden="true"></div>`}
        <div class="grow">
          <div class="row top">
            <a href="#" class="name plain grow" @click=${p=>(p.preventDefault(),v(this,{view:"cigar",id:t.id}))}>
              ${_(t)}
            </a>
            ${Bt(this.index.settings,{cigar:t,yours:o})}
          </div>
          ${d||t.shape?l`<div class="muted">${[I("shape",t.shape),d].filter(Boolean).join(" \xB7 ")}</div>`:h}
          <div class="row wrap chips">
            ${e.priority!=="normal"?l`<span class="chip prio-${e.priority}">${e.priority==="high"?r("wishlist.priorityHigh"):r("wishlist.priorityLow")}</span>`:h}
            <span class="chip">${s?r("wishlist.inStock",{count:s}):r("wishlist.noneInStock")}</span>
            ${e.quantity?l`<span class="chip">${r("wishlist.want",{count:e.quantity})}</span>`:h}
          </div>
        </div>
      </div>
      ${e.note?l`<p class="note">${e.note}</p>`:h}
      <div class="muted small">
        ${c?r("wishlist.addedBy",{date:j(this.hass,e.created_at.slice(0,10)),who:c}):r("wishlist.added",{date:j(this.hass,e.created_at.slice(0,10))})}${e.product_url?l` · <a href=${e.product_url} target="_blank" rel="noreferrer">${r("wishlist.link")}</a>`:h}
      </div>
      ${this.index.readOnly?h:l`<div class="row buttons">
            <button class="primary" @click=${()=>v(this,{view:"purchase",wishlistId:e.id})}>${r("wishlist.buy")}</button>
            <button ?disabled=${this._busy} @click=${()=>this.edit(e)}>${u?r("common.close"):r("common.edit")}</button>
          </div>`}
      ${u?this.renderEdit(e):h}
    </div>`}edit(e){if(this._editing===e.id){this._editing=null;return}this._editing=e.id,this._draft={note:e.note,priority:e.priority,product_url:e.product_url??"",quantity:e.quantity?String(e.quantity):""}}renderEdit(e){let t=this._draft,i=s=>this._draft={...t,...s};return l`<div class="drawer fields">
      <label class="field wide">
        ${r("wishlist.note")}
        <textarea
          placeholder=${r("wishlist.notePlaceholder")}
          .value=${t.note}
          @input=${s=>i({note:s.target.value})}
        ></textarea>
      </label>
      <div class="field wide">
        ${r("wishlist.priority")}
        ${D(Xr,t.priority,s=>i({priority:s??"normal"}),{clearable:!1,label:s=>I("priority",s)})}
      </div>
      <label class="field wide">
        ${r("wishlist.productLink")}
        <input type="url" inputmode="url" placeholder="https://…" .value=${t.product_url} @input=${s=>i({product_url:s.target.value})} />
      </label>
      <label class="field">
        ${r("wishlist.howMany")}
        <input type="number" inputmode="numeric" min="1" .value=${t.quantity} @input=${s=>i({quantity:s.target.value})} />
      </label>
      <div class="actions wide">
        <button class="danger" ?disabled=${this._busy} @click=${()=>this.run(()=>Be.remove(this.hass,e.id))}>
          ${r("wishlist.removeFromWishlist")}
        </button>
        <button
          class="primary"
          ?disabled=${this._busy}
          @click=${()=>this.run(()=>Be.update(this.hass,e.id,{note:t.note,priority:t.priority,product_url:t.product_url.trim()||null,quantity:parseInt(t.quantity,10)||null}))}
        >
          ${r("common.save")}
        </button>
      </div>
    </div>`}renderBought(e){let t=this.index.cigars.get(e.cigar_id);return l`<div class="bought-row">
      <div class="grow">
        <a href="#" class="plain" @click=${i=>(i.preventDefault(),v(this,{view:"cigar",id:t.id}))}>${_(t)}</a>
        <div class="muted small">${r("wishlist.boughtOn",{date:j(this.hass,e.bought_on)})}${e.note?` \xB7 ${e.note}`:""}</div>
      </div>
      ${this.index.readOnly?h:l`<button class="link" ?disabled=${this._busy} @click=${()=>this.run(()=>Be.restore(this.hass,e.id))}>${r("wishlist.putBack")}</button>
            <button
              class="link danger"
              ?disabled=${this._busy}
              @click=${()=>confirm(r("wishlist.confirmDelete",{name:_(t)}))&&this.run(()=>Be.remove(this.hass,e.id))}
            >
              ${r("common.delete")}
            </button>`}
    </div>`}static{this.styles=[T,at,k`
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
    `]}};x("vitola-wishlist-view",Aa);var Le="__new__",Ma=class extends w{constructor(){super(...arguments);this._cigar="";this._newCigar={};this._note="";this._priority="normal";this._url="";this._quantity="";this._useCigar=!0;this._usePicture=!1;this._reading=!1;this._linkError="";this._busy=!1;this._error="";this.save=async()=>{if(this._error="",!this._cigar)return void(this._error=r("wishlist.pickOrNew"));if(this._cigar===Le&&!this._newCigar.brand?.trim())return void(this._error=r("wishlist.newNeedsBrand"));let e={note:this._note,priority:this._priority,product_url:this._url.trim()||null,quantity:parseInt(this._quantity,10)||null};this._busy=!0;try{await Be.add(this.hass,this._cigar===Le?{new_cigar:this._newCigar}:{cigar_id:this._cigar},e),v(this,{view:"wishlist"},!0)}catch(t){this._error=y(t)}finally{this._busy=!1}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_cigar:{state:!0},_newCigar:{state:!0},_note:{state:!0},_priority:{state:!0},_url:{state:!0},_quantity:{state:!0},_found:{state:!0},_useCigar:{state:!0},_usePicture:{state:!0},_reading:{state:!0},_linkError:{state:!0},_busy:{state:!0},_error:{state:!0}}}connectedCallback(){super.connectedCallback(),!this._cigar&&!this.index.data.cigars.length&&(this._cigar=Le)}async readLink(){let e=this._url.trim();if(!/^https?:\/\//i.test(e)){this._linkError=r("purchase.pasteHttps");return}this._reading=!0,this._linkError="",this._found=void 0;try{let t=await P.readLink(this.hass,e);this._found=t,this._useCigar=!!(t.cigar_id||t.cigar.brand)&&(this._cigar===""||this._cigar===Le),this._usePicture=!1}catch(t){this._linkError=y(t)}finally{this._reading=!1}}async useFound(){let e=this._found;if(e){if(this._useCigar)if(e.cigar_id)this._cigar=e.cigar_id;else{let t={...this._newCigar};for(let[i,s]of Object.entries(e.cigar)){let o=i;s!=null&&s!==""&&(t[o]==null||t[o]==="")&&(t[o]=s)}this._cigar=Le,this._newCigar=t}if(this._usePicture&&e.image_url&&this._cigar===Le){this._reading=!0;try{let t=await P.linkImage(this.hass,e.image_url);this._newCigar={...this._newCigar,photo_ids:[...this._newCigar.photo_ids??[],t.id]}}catch(t){this._linkError=r("purchase.pictureFailed",{error:y(t)})}finally{this._reading=!1}}this._found=void 0}}renderFound(e){let t=e.cigar_id?this.index.cigars.get(e.cigar_id):void 0,i=e.cigar,s=!e.cigar_id&&(this._useCigar||this._cigar===Le),o=(c,d,u,p=!1)=>l`<label class="tick">
      <input type="checkbox" .checked=${c&&!p} ?disabled=${p} @change=${m=>d(m.target.checked)} />
      <span>${u}</span>
    </label>`;return l`<div class="wide found">
      <div class="muted small">${r("purchase.foundOn",{domain:e.facts.domain,name:e.name||e.facts.product_name})}</div>
      ${i.brand||t?o(this._useCigar,c=>this._useCigar=c,t?l`${r("purchase.foundCigar")} <strong>${_(t)}</strong> ${r("purchase.foundAlready")}`:l`${r("purchase.foundNewCigar")} <strong>${[i.brand,i.line].filter(Boolean).join(" ")}</strong>${i.shape?`, ${I("shape",i.shape)}`:""}${i.length_mm&&i.ring_gauge?`, ${i.length_mm} mm \xD7 ${i.ring_gauge}`:""}`):l`<div class="muted small">${r("purchase.foundNoDetails")}</div>`}
      ${e.image_url?o(this._usePicture,c=>this._usePicture=c,s?r("purchase.useStorePicture"):r("purchase.useStorePictureNewOnly"),!s):h}
      <div class="row">
        <button class="link" @click=${()=>this._found=void 0}>${r("purchase.dismiss")}</button>
        <span class="grow"></span>
        <button class="primary" ?disabled=${this._reading} @click=${()=>this.useFound()}>${this._reading?r("purchase.fetchingPicture"):r("purchase.useThese")}</button>
      </div>
      <div class="muted small">${r("purchase.foundHint")}</div>
    </div>`}render(){let e=[...this.index.data.cigars].sort((i,s)=>_(i).localeCompare(_(s))),t=this._cigar&&this._cigar!==Le?ur(this.index,this._cigar):void 0;return l`
      <div class="card">
        <div class="fields">
          <label class="field wide">
            ${r("wishlist.productLink")}
            <input type="url" inputmode="url" placeholder=${r("purchase.linkPlaceholder")} .value=${this._url} @input=${i=>this._url=i.target.value} />
          </label>
          <div class="wide row link-row">
            <button class="link" ?disabled=${!this._url.trim()||this._reading} @click=${()=>this.readLink()}>
              ${this._reading?r("purchase.reading"):r("purchase.fillFromLink")}
            </button>
            <span class="muted small">${r("purchase.fillFromLinkHint")}</span>
          </div>
          ${this._linkError?l`<div class="wide error-box">${this._linkError}</div>`:h}
          ${this._found?this.renderFound(this._found):h}
          <label class="field wide">
            ${r("wishlist.cigar")}
            <select @change=${i=>this._cigar=i.target.value}>
              <option value="" ?selected=${this._cigar===""} disabled>${r("wishlist.pickCigar")}</option>
              ${e.map(i=>l`<option value=${i.id} ?selected=${this._cigar===i.id}>
                  ${ur(this.index,i.id)?r("wishlist.onWishlistOption",{name:_(i)}):_(i)}
                </option>`)}
              <option value=${Le} ?selected=${this._cigar===Le}>${r("wishlist.newCigar")}</option>
            </select>
          </label>
          ${t?l`<div class="wide muted small">${r("wishlist.alreadyOn")}</div>`:h}
        </div>
        ${this._cigar===Le?l`<vitola-cigar-fields
              .hass=${this.hass}
              .values=${this._newCigar}
              scan
              @use-cigar=${i=>this._cigar=i.detail}
              @change=${i=>this._newCigar=i.target.values}
            ></vitola-cigar-fields>`:h}
      </div>

      <div class="card">
        <div class="fields">
          <label class="field wide">
            ${r("wishlist.note")}
            <textarea placeholder=${r("wishlist.notePlaceholder")} .value=${this._note} @input=${i=>this._note=i.target.value}></textarea>
          </label>
          <div class="field wide">
            ${r("wishlist.priority")}
            ${D(Xr,this._priority,i=>this._priority=i??"normal",{clearable:!1,label:i=>I("priority",i)})}
          </div>
          <label class="field">
            ${r("wishlist.howMany")}
            <input type="number" inputmode="numeric" min="1" placeholder=${r("wishlist.optional")} .value=${this._quantity} @input=${i=>this._quantity=i.target.value} />
          </label>
        </div>
      </div>

      ${this._error?l`<div class="error-box">${this._error}</div>`:h}
      <div class="actions">
        <button @click=${()=>U(this)}>${r("common.cancel")}</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>${r("wishlist.addToWishlist")}</button>
      </div>
    `}static{this.styles=[T,k`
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
    `]}};x("vitola-wishlist-add",Ma);var ap=["square","story"],np=["light","dark"],ov={square:"share.shapeSquare",story:"share.shapeStory"},lv={light:"share.styleLight",dark:"share.styleDark"},op="vitola.share",dv={partlycloudy:"share.weatherPartlycloudy","clear-night":"share.weatherClearNight","lightning-rainy":"share.weatherLightningRainy","snowy-rainy":"share.weatherSnowyRainy",windy:"share.weatherWindy","windy-variant":"share.weatherWindyVariant"},Na=new Map;function cv(n,a){let e=Na.get(a);return e||(e=Wt(n,a,"full").then(async t=>{let i=await fetch(t,{credentials:"same-origin"});if(!i.ok)throw new Error(i.statusText);let s=await i.blob();if("createImageBitmap"in window)return createImageBitmap(s);let o=new Image;return o.src=URL.createObjectURL(s),await o.decode(),o}),e.catch(()=>Na.delete(a)),Na.set(a,e)),e}function lp(n,a=6){let e=new Map;for(let t of n)for(let i of fe)for(let s of t.thirds[i]?.flavors??[])e.set(s.tag,(e.get(s.tag)??0)+s.intensity);return[...e.entries()].sort((t,i)=>i[1]-t[1]||t[0].localeCompare(i[0])).slice(0,a).map(([t])=>t)}var Ra=class extends w{constructor(){super(...arguments);this._shape="square";this._style="light";this._place=!1;this._conditions=!1;this._smoker=!1;this._url="";this._busy=!1;this._note="";this._error="";this._token=0;this._canvas=document.createElement("canvas");this._drawn="";this._for=""}static{this.properties={hass:{attribute:!1},index:{attribute:!1},reviewId:{attribute:!1},cigarId:{attribute:!1},_shape:{state:!0},_style:{state:!0},_photo:{state:!0},_place:{state:!0},_conditions:{state:!0},_smoker:{state:!0},_url:{state:!0},_file:{state:!0},_busy:{state:!0},_note:{state:!0},_error:{state:!0}}}connectedCallback(){super.connectedCallback();try{let e=JSON.parse(localStorage.getItem(op)??"{}");ap.includes(e.shape)&&(this._shape=e.shape),np.includes(e.style)&&(this._style=e.style)}catch{}}disconnectedCallback(){super.disconnectedCallback(),this._url&&URL.revokeObjectURL(this._url),this._url="",this._drawn=""}get review(){return this.reviewId?this.index.reviews.get(this.reviewId):void 0}get cigar(){let e=this.review?.cigar_id??this.cigarId;return e?this.index.cigars.get(e):void 0}photoChoices(){let e=this.cigar,t=[...this.review?.photo_ids??[],...e?.photo_ids??[],e?.band_photo_id];return[...new Set(t.filter(i=>!!i&&this.index.photos.has(i)))]}smokerName(e){let t=e.smoked_by??e.created_by;if(!t)return null;let i=Object.values(this.hass.states).find(s=>s.entity_id.startsWith("person.")&&s.attributes.user_id===t);return i?.attributes.friendly_name?String(i.attributes.friendly_name):this.hass.user?.id===t?this.hass.user.name:null}conditionsText(e){let t=e.conditions??{},i=t.condition?dv[String(t.condition.value)]:void 0;return[t.condition&&(i?r(i):$e("condition",t.condition)),t.temperature&&$e("temperature",t.temperature)].filter(Boolean).join(", ")}scale(){let e=Number(this.index.settings.score_scale);return{scale:e===5?"\u2605 / 5":`/ ${e}`,score:t=>t==null?"":String(K(t*e/100,e===100?0:1))}}content(e){let t=this.cigar,{scale:i,score:s}=this.scale(),o=t?[pe(this.hass,t),[I("shape",t.shape),t.box_pressed?r("common.boxPressed"):""].filter(Boolean).join(", ")].filter(Boolean).join(" \xB7 "):"",c=this.review;if(c){let m=this._place&&c.place_id?this.index.places.get(c.place_id)?.name??"":"",g=this._smoker?this.smokerName(c):null;return{name:_(t),specs:o,score:s(c.score),scale:i,scoreNote:"",meta:[[j(this.hass,c.started_at.slice(0,10)),m].filter(Boolean).join(" \xB7 "),[this._conditions?this.conditionsText(c):"",g?r("share.smokedBy",{name:g}):""].filter(Boolean).join(" \xB7 ")].filter(Boolean),flavors:lp([c]).map(re),summary:c.summary.trim(),pairing:c.pairing_drink.trim(),photo:e}}if(!t)return null;let d=this.index.reviewsOf(t.id),u=this.index.averageScore(d),p=d.filter(m=>m.score!=null).length;return{name:_(t),specs:o,score:s(u),scale:i,scoreNote:p?r("share.averageOf",{count:p}):"",meta:[[t.wrapper,t.country_of_origin,t.strength?r("share.strength",{strength:I("strength",t.strength)}):""].filter(Boolean).join(" \xB7 ")].filter(Boolean),flavors:lp(d).map(re),summary:"",pairing:"",photo:e}}willUpdate(){let e=`${this.reviewId??""}|${this.cigarId??""}`;e!==this._for&&(this._for=e,this._place=this._conditions=this._smoker=!1,this._photo=void 0,this._note=""),this._photo===void 0&&this.index&&(this._photo=this.photoChoices()[0]??"")}updated(){let e=JSON.stringify([this.reviewId,this.cigarId,this._shape,this._style,this._photo,this._place,this._conditions,this._smoker,this.review?.updated_at,this.cigar?.updated_at,this.index.settings.score_scale]);e!==this._drawn&&(this._drawn=e,this.redraw())}async redraw(){let e=++this._token;this._busy=!0,this._note="";let t=null;if(this._photo)try{t=await cv(this.hass,this._photo)}catch{this._note=r("share.photoFailed")}if(e!==this._token)return;let i=this.content(t);if(i)try{Xh(this._canvas,i,this._shape,this._style);let s=await vi(this._canvas);if(e!==this._token)return;let o=this.review?.started_at.slice(0,10)??"";this._url&&URL.revokeObjectURL(this._url),this._file=new File([s],ep(i.name,o),{type:s.type}),this._url=URL.createObjectURL(s),this._error=""}catch(s){this._error=y(s)}finally{e===this._token&&(this._busy=!1)}}remember(e){e.shape&&(this._shape=e.shape),e.style&&(this._style=e.style),localStorage.setItem(op,JSON.stringify({shape:this._shape,style:this._style}))}get canShare(){try{return!!this._file&&typeof navigator.share=="function"&&!!navigator.canShare?.({files:[this._file]})}catch{return!1}}async share(){if(this._file)try{await navigator.share({files:[this._file]})}catch(e){e?.name!=="AbortError"&&(this._error=r("share.shareFailed",{error:y(e)}))}}render(){let e=this.review;if(!this.cigar)return l`<div class="card">${r(this.reviewId?"share.reviewDeleted":"share.cigarDeleted")}</div>`;let t=this.photoChoices(),i=e?.place_id?this.index.places.get(e.place_id):void 0,s=e?this.conditionsText(e):"",o=e?this.smokerName(e):null,c=(d,u,p,m)=>l`<label class="check"><input type="checkbox" .checked=${d} @change=${g=>u(g.target.checked)} />
        <span>${p} <span class="muted">${m}</span></span></label>`;return l`
      ${this._error?l`<div class="error-box">${this._error}</div>`:h}
      <div class="preview ${this._shape}">
        ${this._url?l`<img src=${this._url} alt=${r("share.previewAlt")} />`:l`<div class="blank muted">${r("share.making")}</div>`}
      </div>
      ${this._note?l`<p class="muted center">${this._note}</p>`:h}

      <div class="card">
        <div class="actions first">
          ${this.canShare?l`<button class="primary" ?disabled=${this._busy} @click=${this.share}>${r("share.share")}</button>`:h}
          ${this._url&&this._file?l`<a class="button ${this.canShare?"":"primary"}" href=${this._url} download=${this._file.name}>${r("share.saveImage")}</a>`:h}
        </div>
        <p class="muted">
          ${r("share.madeHere")} ${/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1?r("share.holdToSave"):""}
        </p>
      </div>

      <div class="card">
        <h3>${r("share.shape")}</h3>
        ${D(ap,this._shape,d=>d&&this.remember({shape:d}),{clearable:!1,label:d=>r(ov[d])})}
        <h3>${r("share.style")}</h3>
        ${D(np,this._style,d=>d&&this.remember({style:d}),{clearable:!1,label:d=>r(lv[d])})}
        ${t.length?l`<h3>${r("share.photo")}</h3>
              <div class="photos">
                ${t.map(d=>l`<button class="pick" aria-pressed=${this._photo===d?"true":"false"} aria-label=${r("share.usePhoto")} @click=${()=>this._photo=d}>
                    <vitola-photo .hass=${this.hass} .photoId=${d}></vitola-photo>
                  </button>`)}
                <button class="pick none" aria-pressed=${this._photo===""?"true":"false"} @click=${()=>this._photo=""}>${r("share.noPhoto")}</button>
              </div>`:h}
      </div>

      ${e?l`<div class="card">
            <h3>${r("share.alsoShow")}</h3>
            <p class="muted">${r("share.alsoShowHelp")}</p>
            ${i?c(this._place,d=>this._place=d,r("share.where"),`(${i.name})`):h}
            ${s?c(this._conditions,d=>this._conditions=d,r("share.weather"),`(${s})`):h}
            ${o?c(this._smoker,d=>this._smoker=d,r("share.smoker"),`(${o})`):h}
            ${!i&&!s&&!o?l`<p class="muted">${r("share.nothingToAdd")}</p>`:h}
            <p class="muted">
              ${r("share.never")}
            </p>
          </div>`:h}
    `}static{this.styles=[T,k`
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
    `]}};x("vitola-share-view",Ra);var uv=new Set(["purchase","purchase-edit","humidor-form","cigar-form","wishlist-add","import","place-form","count","gathering-form","supply-form","import-csv","blind-form"]),Fa=class extends w{constructor(){super(...arguments);this.narrow=!1;this._error="";this._awaited=new Map}static{this.properties={hass:{attribute:!1},narrow:{type:Boolean},route:{attribute:!1},_index:{state:!0},_error:{state:!0}}}connectedCallback(){super.connectedCallback(),this.hass&&this.start()}disconnectedCallback(){super.disconnectedCallback(),this._unsub?.then(e=>e()).catch(()=>{}),this._unsub=void 0}willUpdate(e){e.has("hass")&&xi(this.hass)}updated(e){e.has("hass")&&this.hass&&!this._unsub&&this.start()}start(){this._unsub||(this._unsub=P.subscribe(this.hass,()=>this.scheduleReload()),this._unsub.catch(e=>this._error=y(e)),this.load())}scheduleReload(){window.clearTimeout(this._reloadTimer),this._reloadTimer=window.setTimeout(()=>this.load(),150)}async load(){try{this._index=new Mr(await P.data(this.hass)),this._error=""}catch(e){this._error=y(e)}}get current(){return zc(this.route?.path??"")}heading(e){switch(e.view){case"humidors":return"Vitola";case"cigar":return _(this._index?.cigars.get(e.id));case"compare":return _(this._index?.cigars.get(e.cigarId));case"purchase":return r("panel.addPurchase");case"purchase-edit":return r("panel.editPurchase");case"humidor-form":return e.id?r("panel.editHumidor"):r("panel.addHumidor");case"cigar-form":return r("panel.editCigar");case"climate":return r("panel.climate");case"journal":case"stats":case"wishlist":return"Vitola";case"wishlist-add":return r("panel.addToWishlist");case"settings":return r("panel.settings");case"import":return r("panel.import");case"import-csv":return r("panel.importCsv");case"place-form":return e.id?r("panel.editPlace"):r("panel.addPlace");case"review":{let t=this._index?.reviews.get(e.id);return t&&this._index?Ur(this._index,t):r("panel.review")}case"review-form":return e.id?r("panel.editReview"):r("panel.logSmoke");case"pick":return r("panel.pick");case"smoke":{let t=this._index?.data.sessions.find(i=>i.id===e.id);return t?_(this._index?.cigars.get(t.cigar_id)):r("panel.smoke")}case"print":return r("panel.print");case"share":return r("panel.share");case"year":return e.share?r("year.shareHeading"):r("year.heading");case"humidor":return this._index?.humidors.get(e.id)?.name??r("panel.humidor");case"box":return e.smoke&&this._index&&ei(this._index,e.id)?r("panel.logSmoke"):r("panel.box");case"labels":return r("panel.labels");case"count":return r("panel.count");case"count-history":return r("panel.countHistory");case"gathering":{let t=this._index&&te(this._index,e.id);return t?we(this.hass,this._index,t):r("panel.gathering")}case"gathering-form":return r("panel.editGathering");case"supplies":return r("panel.supplies");case"supply-form":return e.id?r("panel.editSupply"):r("panel.addSupply");case"blind-form":return r("blind.startTitle")}}render(){let e=this.current,t=e.view==="humidors"||e.view==="journal"||e.view==="wishlist"||e.view==="stats";return l`
      <header>
        ${t?l`<ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>`:l`<button class="icon" aria-label=${r("common.back")} @click=${()=>U(this)}>
              <svg viewBox="0 0 24 24"><path d="M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z" /></svg>
            </button>`}
        <h1>${this.heading(e)}</h1>
        ${t?l`<button class="icon" aria-label=${r("nav.settings")} @click=${()=>v(this,{view:"settings"})}>
              <svg viewBox="0 0 24 24"><path d="M12,15.5A3.5,3.5 0 0,1 8.5,12A3.5,3.5 0 0,1 12,8.5A3.5,3.5 0 0,1 15.5,12A3.5,3.5 0 0,1 12,15.5M19.43,12.97C19.47,12.65 19.5,12.33 19.5,12C19.5,11.67 19.47,11.34 19.43,11L21.54,9.37C21.73,9.22 21.78,8.95 21.66,8.73L19.66,5.27C19.54,5.05 19.27,4.96 19.05,5.05L16.56,6.05C16.04,5.66 15.5,5.32 14.87,5.07L14.5,2.42C14.46,2.18 14.25,2 14,2H10C9.75,2 9.54,2.18 9.5,2.42L9.13,5.07C8.5,5.32 7.96,5.66 7.44,6.05L4.95,5.05C4.73,4.96 4.46,5.05 4.34,5.27L2.34,8.73C2.21,8.95 2.27,9.22 2.46,9.37L4.57,11C4.53,11.34 4.5,11.67 4.5,12C4.5,12.33 4.53,12.65 4.57,12.97L2.46,14.63C2.27,14.78 2.21,15.05 2.34,15.27L4.34,18.73C4.46,18.95 4.73,19.03 4.95,18.95L7.44,17.94C7.96,18.34 8.5,18.68 9.13,18.93L9.5,21.58C9.54,21.82 9.75,22 10,22H14C14.25,22 14.46,21.82 14.5,21.58L14.87,18.93C15.5,18.67 16.04,18.34 16.56,17.94L19.05,18.95C19.27,19.03 19.54,18.95 19.66,18.73L21.66,15.27C21.78,15.05 21.73,14.78 21.54,14.63L19.43,12.97Z" /></svg>
            </button>`:h}
      </header>
      ${t?l`<nav class="tabs" role="tablist">
            <button role="tab" aria-selected=${e.view==="humidors"?"true":"false"} @click=${()=>v(this,{view:"humidors"},!0)}>${r("nav.humidors")}</button>
            <button role="tab" aria-selected=${e.view==="journal"?"true":"false"} @click=${()=>v(this,{view:"journal"},!0)}>${r("nav.journal")}</button>
            <button role="tab" aria-selected=${e.view==="wishlist"?"true":"false"} @click=${()=>v(this,{view:"wishlist"},!0)}>${r("nav.wishlist")}</button>
            <button role="tab" aria-selected=${e.view==="stats"?"true":"false"} @click=${()=>v(this,{view:"stats"},!0)}>${r("nav.stats")}</button>
          </nav>`:h}
      <main>
        ${this._error?l`<div class="error-box">${this._error}</div>`:h}
        ${t&&this._index?.readOnly?Lr():h}
        ${this.renderSmokeBar(e)}
        ${this._index?this.renderView(e,this._index):this._error?h:l`<p class="muted">${r("common.loading")}</p>`}
      </main>
      ${this.renderFab(e)}
    `}renderSmokeBar(e){let t=this._index;if(!t)return h;let i=t.sessionsFor(this.hass.user?.id).filter(s=>e.view!=="smoke"||s.id!==e.id);return i.length?l`<vitola-smoke-bar .hass=${this.hass} .index=${t} .sessions=${i}></vitola-smoke-bar>`:h}renderFab(e){let t=this._index;if(!t)return h;let i=l`<svg viewBox="0 0 24 24"><path d="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z" /></svg>`;return e.view==="humidors"&&t.data.humidors.length&&!t.readOnly?l`<button class="fab primary" @click=${()=>v(this,{view:"purchase"})}>${i} ${r("panel.addPurchase")}</button>`:e.view==="journal"&&t.data.reviews.length?l`<button class="fab primary" @click=${()=>v(this,{view:"review-form"})}>${i} ${r("panel.logSmoke")}</button>`:e.view==="wishlist"&&t.data.wishlist?.some(s=>!s.bought_on)&&!t.readOnly?l`<button class="fab primary" @click=${()=>v(this,{view:"wishlist-add"})}>${i} ${r("panel.addCigar")}</button>`:h}arriving(e,t){if(t)return this._awaited.delete(e),!1;let i=this._awaited.get(e)??Date.now();return this._awaited.has(e)||(this._awaited.set(e,i),window.setTimeout(()=>this.requestUpdate(),3e3)),Date.now()-i<3e3}renderView(e,t){let i=l`<p class="muted">${r("common.loading")}</p>`;if(e.view==="smoke"&&this.arriving(`s:${e.id}`,t.data.sessions.some(s=>s.id===e.id)))return i;if(e.view==="review-form"&&e.id){let s=t.reviews.has(e.id);if(this.arriving(`r:${e.id}`,s))return i;if(!s)return l`<div class="card">${r("panel.reviewDeleted")}</div>`}if(e.view==="box"&&e.smoke||(this._boxSmoke=void 0),t.readOnly&&uv.has(e.view))return Rt();switch(e.view){case"humidors":return l`<vitola-humidors-view .hass=${this.hass} .index=${t}></vitola-humidors-view>`;case"cigar":return l`<vitola-cigar-view .hass=${this.hass} .index=${t} .cigarId=${e.id}></vitola-cigar-view>`;case"compare":return l`<vitola-compare-view .hass=${this.hass} .index=${t} .cigarId=${e.cigarId}></vitola-compare-view>`;case"purchase":return l`<vitola-purchase-form
          .hass=${this.hass}
          .index=${t}
          .cigarId=${e.cigarId}
          .humidorId=${e.humidorId}
          .wishlistId=${e.wishlistId}
        ></vitola-purchase-form>`;case"purchase-edit":return l`<vitola-purchase-edit-form .hass=${this.hass} .index=${t} .purchaseId=${e.id}></vitola-purchase-edit-form>`;case"humidor-form":return l`<vitola-humidor-form .hass=${this.hass} .index=${t} .humidorId=${e.id}></vitola-humidor-form>`;case"cigar-form":return l`<vitola-cigar-form .hass=${this.hass} .index=${t} .cigarId=${e.id}></vitola-cigar-form>`;case"climate":return l`<vitola-climate-view .hass=${this.hass} .index=${t} .humidorId=${e.id}></vitola-climate-view>`;case"journal":return l`<vitola-journal-view .hass=${this.hass} .index=${t}></vitola-journal-view>`;case"stats":return l`<vitola-stats-view .hass=${this.hass} .index=${t}></vitola-stats-view>`;case"year":return l`<vitola-year-view .hass=${this.hass} .index=${t} .year=${e.year} .share=${!!e.share}></vitola-year-view>`;case"wishlist":return l`<vitola-wishlist-view .hass=${this.hass} .index=${t}></vitola-wishlist-view>`;case"wishlist-add":return l`<vitola-wishlist-add .hass=${this.hass} .index=${t}></vitola-wishlist-add>`;case"import":return l`<vitola-import-view .hass=${this.hass} .index=${t}></vitola-import-view>`;case"import-csv":return l`<vitola-csv-import-view .hass=${this.hass} .index=${t}></vitola-csv-import-view>`;case"settings":return l`<vitola-settings-view .hass=${this.hass} .index=${t}></vitola-settings-view>`;case"place-form":return l`<vitola-place-form .hass=${this.hass} .index=${t} .placeId=${e.id}></vitola-place-form>`;case"pick":return l`<vitola-pick-view .hass=${this.hass} .index=${t}></vitola-pick-view>`;case"print":return l`<vitola-print-view .hass=${this.hass} .index=${t}></vitola-print-view>`;case"share":return l`<vitola-share-view .hass=${this.hass} .index=${t} .reviewId=${e.reviewId} .cigarId=${e.cigarId}></vitola-share-view>`;case"count":return l`<vitola-count-view .hass=${this.hass} .index=${t} .countId=${e.id}></vitola-count-view>`;case"count-history":return l`<vitola-count-history .hass=${this.hass} .index=${t} .humidorId=${e.humidorId}></vitola-count-history>`;case"review":return l`<vitola-review-view .hass=${this.hass} .index=${t} .reviewId=${e.id}></vitola-review-view>`;case"smoke":return wt(e.id,l`<vitola-smoke-view .hass=${this.hass} .index=${t} .sessionId=${e.id}></vitola-smoke-view>`);case"humidor":return l`<vitola-humidors-view .hass=${this.hass} .index=${t} .humidorId=${e.id} .shelf=${e.shelf}></vitola-humidors-view>`;case"box":{let s=this.route?.path??"";e.smoke&&this._boxSmoke?.path!==s&&(this._boxSmoke={path:s,holdingId:ei(t,e.id)?.id});let o=e.smoke?this._boxSmoke?.holdingId:void 0;return o?wt(this.route?.path??"",l`<vitola-review-form .hass=${this.hass} .index=${t} .route=${{view:"review-form",holdingId:o}}></vitola-review-form>`):l`<vitola-box-view .hass=${this.hass} .index=${t} .purchaseId=${e.id} ?smoke=${!!e.smoke}></vitola-box-view>`}case"labels":return l`<vitola-labels-view .hass=${this.hass} .index=${t} .humidorId=${e.humidorId}></vitola-labels-view>`;case"gathering":return l`<vitola-gathering-view .hass=${this.hass} .index=${t} .gatheringId=${e.id}></vitola-gathering-view>`;case"gathering-form":return wt(this.route?.path??"",l`<vitola-gathering-form .hass=${this.hass} .index=${t} .gatheringId=${e.id}></vitola-gathering-form>`);case"supplies":return l`<vitola-supplies-view .hass=${this.hass} .index=${t}></vitola-supplies-view>`;case"supply-form":return wt(this.route?.path??"",l`<vitola-supply-form .hass=${this.hass} .index=${t} .supplyId=${e.id}></vitola-supply-form>`);case"blind-form":return wt(this.route?.path??"",l`<vitola-blind-form .hass=${this.hass} .index=${t}></vitola-blind-form>`);case"review-form":return wt(this.route?.path??"",l`<vitola-review-form .hass=${this.hass} .index=${t} .route=${e}></vitola-review-form>`)}}static{this.styles=[T,k`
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
    `]}};x("vitola-panel",Fa);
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
