var Uo=Object.defineProperty;var Go=(a,s)=>{for(var e in s)Uo(a,e,{get:s[e],enumerable:!0})};var wi={};Go(wi,{exceptions_en:()=>qo,exceptions_sv:()=>cl,strings_en_bandscan:()=>al,strings_en_calendar:()=>Ko,strings_en_collection:()=>Zo,strings_en_count:()=>rl,strings_en_import:()=>tl,strings_en_link:()=>ol,strings_en_list:()=>Jo,strings_en_notification:()=>Yo,strings_en_photo:()=>ll,strings_en_picker:()=>sl,strings_en_places:()=>dl,strings_en_record:()=>Qo,strings_en_records:()=>Xo,strings_en_restore:()=>il,strings_en_stats:()=>nl,strings_en_undo:()=>el,strings_sv_bandscan:()=>$l,strings_sv_calendar:()=>hl,strings_sv_collection:()=>gl,strings_sv_count:()=>yl,strings_sv_import:()=>_l,strings_sv_link:()=>xl,strings_sv_list:()=>pl,strings_sv_notification:()=>ul,strings_sv_photo:()=>Sl,strings_sv_picker:()=>kl,strings_sv_places:()=>Tl,strings_sv_record:()=>ml,strings_sv_records:()=>fl,strings_sv_restore:()=>bl,strings_sv_stats:()=>wl,strings_sv_undo:()=>vl});var qo={not_loaded:"Vitola is not loaded",message:"{message}",invalid_value:"{error}",given_away_not_number:"Given away must be a number of sticks",no_humidor:"No humidor {id}",no_place:"No place {id}",no_store:"No store {id}",no_cigar:"No cigar {id}",no_purchase:"No purchase {id}",no_holding:"No holding {id}",no_review:"No review {id}",no_photo:"No photo {id}",no_import:"No import {id}",no_smoke_session:"No smoke session {id}",no_wishlist_entry:"No wishlist entry {id}",no_count:"No count {id}",no_gathering:"No gathering {id}",no_guest:"No guest {id}",no_record:"No record {id}",use_purchase_action:"Use the purchase action for that",use_review_action:"Use the review action for that",use_photo_action:"Use the photo action for that",quantity_follows_sticks:"Quantity follows the sticks; use adjust to correct a count",move_sticks_off:"Move the sticks off {spots} first",smoke_still_going:"A smoke of it is still going; finish or cancel it first",humidor_has_sticks:"Move or smoke the sticks in it first",delete_purchases_first:"Delete this cigar's purchases first",delete_reviews_first:"Delete this cigar's reviews first",place_reviews_one:"{count} review was smoked here",place_reviews_other:"{count} reviews were smoked here",place_gatherings_one:"{count} gathering was here",place_gatherings_other:"{count} gatherings were here",photo_other_record:"That photo belongs to another record",photo_twice:"The same photo is listed twice",stick_has_cigar:"A stick from stock already has its cigar",purchase_other_cigar:"That purchase is a different cigar",score_range:"Score must be between 0 and {scale}",humidity_min_above_max:"Target humidity min is above max",shelf_names_differ:"Shelf names must be different",no_shelf_named:"There is no shelf named {shelf}",compartment_names_differ:"Compartment names on {shelf} must be different",order_empty:"An order needs at least one cigar",placed_mismatch:"Placed {placed} sticks but the purchase is {quantity}",placed_given_mismatch:"Placed {placed} and gave away {gone} sticks but the purchase is {quantity}",order_line:"Cigar {number}: {error}",say_which_humidor:"Say which humidor the sticks go in",placement_min:"Each placement needs at least 1 stick",humidor_no_shelf_named:"{humidor} has no shelf named {shelf}",humidor_no_shelf:"{humidor} has no shelf {shelf}",compartment_needs_shelf:"A compartment needs a shelf",shelf_no_compartment:"{shelf} has no compartment named {compartment}",take_mismatch:"There are {there} sticks there, not {quantity}",unknown_reason:"Unknown reason {reason}",none_in_stock:"No {cigar} in stock",count_negative:"A count cannot be negative",delete_purchase_instead:"Delete the purchase instead",cant_undo:"Can't undo: {problems}",row_error:"{row}: {error}",backup_not_json:"{name} is not a JSON file",backup_two_backups:"These files come from two different backups",backup_foreign_file:"{name} is not part of a My Humidor backup",backup_no_metadata:"The backup's metadata file is missing (humidor-backup-metadata-\u2026.json)",backup_version:"Vitola reads My Humidor backups version 2, not {version}",backup_other_backup:"{name} comes from a different backup",backup_row_count:"The backup says {total} {kind} but the files hold {rows}",backup_row_no_name:"A row ({key}) has no cigar name",import_unknown:"Unknown import",import_expired:"This import has expired; start again",import_no_files:"No files were uploaded",import_unknown_rows:"Unknown rows: {rows}",import_nothing_ticked:"Nothing is ticked to import",import_say_cigar:"Say which cigar {key} is",import_needs_brand:"{key}: a new cigar needs a brand",import_none_left:"{name}: none left to import",import_say_box:"Say where the sticks of box {box} go",import_new_humidor_shelves:"A new humidor has no shelves yet",import_already_undone:"This import was already undone",upload_bad_name:"Unusable file name",upload_too_large:"The files are too large (1 GB at most)",upload_out_of_order:"Piece out of order",upload_no_file:"No file in the upload",unknown_photo_kind:"Unknown photo kind {kind}",restore_expired:"This restore has expired; start again",restore_no_file:"No file was uploaded",restore_one_zip:"Upload one zip only",restore_busy:"A restore is already running",cant_restore:"Can't restore: {problems}",restore_added_meanwhile:"Something was added while restoring: {reasons}",count_finished:"This count is already finished",count_humidor_gone:"That humidor is gone; discard this count",count_shelf_gone:"{humidor} has no shelf {shelf} any more; discard this count",count_already_open:"A count of {humidor} is already open; resume or discard it",count_no_row:"No row {id} in this count",count_spot_outside:"That spot is not part of this count",count_only_found_removed:"Only a found cigar can be removed; count it as 0 instead",not_a_date:"Not a date: {value}",count_moved_uncounted:"{cigar} moved to {spot}, but none were counted there; add them there as found",count_move_same:"{cigar} can't move to where it is",count_stale:"Stock changed since these rows were counted; count them again first",count_uncounted_one:"{count} row is not counted yet",count_uncounted_other:"{count} rows are not counted yet",count_row_error:"{where}: {error}",count_undo_not_applied:"Only an applied count can be undone",count_undo_not_latest:"Only the most recent count can be undone",smoke_already_going:"You already have a smoke going: {cigar}",no_smoke_going:"No smoke is going",several_smokes_going:"More than one smoke is going; say which (session_id)",smoke_in_future:"A smoke can't start in the future",pick_what_smoking:"Pick what you're smoking",unknown_setting:"Unknown setting {setting}",smoke_needs_start:"A smoke needs a start time",mark_third:"Mark the second or final third",smoke_humidor_gone:"The humidor it came from is gone, so it can't go back; finish the smoke instead",smoke_already_finished:"That smoke was already finished",say_who:"Say who: a Home Assistant user or a guest",unknown_user:"Unknown Home Assistant user",only_of_cigar_there:"There are only {n} of {cigar} there",member_own_review:"A household member writes their own review",person_line:"Person {number}: {error}",only_sticks_there:"There are only {n} sticks there",smoke_in_gathering:"That smoke is already part of a gathering",member_smoke_review:"A household member's smoke is their review",no_person:"No person {id} in that gathering",gathering_needs_time:"A gathering needs a time",guest_exists:"{name} is already a guest; merge them instead",pick_two_guests:"Pick two different guests",guest_smoked_cigar:"A guest smoked this cigar at a gathering",already_on_wishlist:"{cigar} is already on the wishlist",off_wishlist_first:"Take this cigar off the wishlist first",not_on_wishlist:"{cigar} is not on the wishlist",give_cigar:"Give a cigar or a new cigar",tag_id_needed:"A tag id is needed",band_scan_failed:"Couldn't read the band: {reason}",calibration_no_sensor:"{humidor} has no sensor linked for this",calibration_reference_needed:"Give the reference value",calibration_offset_needed:"Give an offset, or a reference and a reading",calibration_offset_too_large:"An offset of {offset} is more than {max}. Check the sensor and the test",calibration_not_found:"That calibration is no longer there"},Ko={ready:"{cigar} ready to smoke",ready_description:"{sticks} rested {goal}.",sticks_one:"{count} stick",sticks_other:"{count} sticks",goal_days_one:"{count} day",goal_days_other:"{count} days",goal_weeks_one:"{count} week",goal_weeks_other:"{count} weeks",goal_months_one:"{count} month",goal_months_other:"{count} months",humidification:"Change humidification: {humidor}",humidification_description:"Last changed {changed_on}; changed every {days} days.",smoked:"Smoked {cigar}{score}",calibration:"Calibrate hygrometer: {humidor}",calibration_description:"Last calibrated {calibrated_on}; calibrated {every}.",calibration_never:"Not calibrated in Vitola yet; calibrated {every}.",calibration_every_one:"every month",calibration_every_other:"every {count} months"},Yo={tag_title:"Vitola",tag_open:"Open {name} in Vitola"},Jo={sentence:"{items}."},Qo={humidors:"humidor",places:"place",stores:"store",cigars:"cigar",purchases:"purchase",holdings:"holding",reviews:"review",photos:"photo",imports:"import",sessions:"smoke session",wishlist:"wishlist entry",counts:"count",gatherings:"gathering",guests:"guest"},Zo={humidors:"humidors",places:"places",stores:"stores",cigars:"cigars",purchases:"purchases",holdings:"holdings",reviews:"reviews",photos:"photos",imports:"imports",sessions:"sessions",wishlist:"wishlist",counts:"counts",gatherings:"gatherings",guests:"guests"},Xo={humidors_one:"{count} humidor",places_one:"{count} place",stores_one:"{count} store",cigars_one:"{count} cigar",purchases_one:"{count} purchase",holdings_one:"{count} holding",reviews_one:"{count} review",photos_one:"{count} photo",imports_one:"{count} import",sessions_one:"{count} smoke session",wishlist_one:"{count} wishlist entry",counts_one:"{count} count",gatherings_one:"{count} gathering",guests_one:"{count} guest",humidors_other:"{count} humidors",places_other:"{count} places",stores_other:"{count} stores",cigars_other:"{count} cigars",purchases_other:"{count} purchases",holdings_other:"{count} holdings",reviews_other:"{count} reviews",photos_other:"{count} photos",imports_other:"{count} imports",sessions_other:"{count} smoke sessions",wishlist_other:"{count} wishlist entries",counts_other:"{count} counts",gatherings_other:"{count} gatherings",guests_other:"{count} guests"},el={review_of:"the review of {cigar}",edited:"{what} was edited",sticks_used:"sticks of {cigar} were smoked or given away",sticks_moved:"sticks of {cigar} were moved",added_since:"{cigar} has purchases or reviews added since",on_wishlist:"{cigar} is on the wishlist",smoke_going:"a smoke of {cigar} is still going",guest_smoked:"a guest smoked {cigar} at a gathering",humidor_sticks_added:"{humidor} holds sticks added since",purchase_deleted:"a purchase it changed was deleted",purchase_changed:"{cigar} was smoked, given away or changed since",a_purchase:"a purchase",spot_changed:"sticks of {cigar} at {spot} changed since",humidor_deleted:"a humidor it moved sticks from was deleted"},tl={backup_files:"The backup has {expected} {kind} {files} but {picked}. Pick every file of the backup.",files_one:"file",files_other:"files",picked_one:"{count} was picked",picked_other:"{count} were picked"},il={label:"{what} {name}",places_changed:"places added or changed",settings_changed:"settings changed",settings:"Settings",not_empty:"Restore only goes into an empty Vitola. This one has {reasons}.",unsafe_name:"a file name that isn't usable",unsafe_absolute:"an absolute path",unsafe_outside:"a path that leads out of the zip's folder",unsafe_link:"a symbolic link",unsafe_encrypted:"an encrypted file",not_zip:"This is not a zip file. Pick the zip Vitola's export made.",too_many_files:"The zip holds {count} files; a Vitola export holds at most {max}.",unsafe_entry:"{name} in the zip is {reason}.",twice:"{name} is in the zip twice.",unknown_folder:"{name} is a folder a Vitola export doesn't have.",too_large:"{name} is larger than {mb} MB.",unknown_file:"{name} is not a file a Vitola export holds.",too_large_total:"The zip unpacks to more than {gb} GB.",no_json:"There is no {name}: this is not a zip Vitola's export made.",json_unreadable:"{name} is damaged: it is not readable JSON.",damaged_file:"{name} is damaged or larger than it says.",photo_unreadable:"{name} (or its thumbnail) is not an image Vitola can read.",not_export:"{name} is not a Vitola export.",no_schema:"{name} has no schema version Vitola knows.",newer:"This export was made by a newer Vitola{made_by}, schema {schema}; this one has {current}. Update Vitola here first, then restore.",schema_unreadable:"Schema {schema} is not one Vitola can read.",no_records:"{name} holds no records.",settings_damaged:"The settings in the file are damaged.",unknown_collection:"The file holds {name}, which this Vitola doesn't have.",collection_damaged:"The {what} in the file are damaged.",no_id:"A {what} in the file has no id.",duplicate_id:"Two {what} in the file have the id {id}.",link_cleared:"{record}: link to a deleted {what}",missing_link:"{record} points at {what} {id}, which isn't in the file.",missing_nested_link:"{record} ({field}) points at {what} {id}, which isn't in the file.",record_error:"{record}: {error}",bad_holding:"A holding of {quantity} sticks isn't possible.",photo_two_records:"Photo {id} belongs to two records.",photo_bad_name:"Photo {id} has an unusable file name {name}.",purchases_damaged:"The purchases in the file are damaged ({error}).",sticks_dont_add_up:"The sticks of {cigar} (purchase {purchase}) don't add up to the {quantity} bought.",settings_error:"Settings: {error}",settings_link_missing:"{where}: {what} {id} isn't in the file",settings_link_shelf:"{where}: {humidor} has no shelf {shelf}",migrate_failed:"The file could not be brought up to date ({error}).",records_damaged:"The records in the file are damaged ({error}).",more:"\u2026and {count} more."},rl={outside_shelves:"outside any shelf",spot:"{shelf} / {compartment}",row_label:"{cigar} ({spot})",no_sticks_to_take:"there aren't {n} sticks there to take",pick_purchase:"pick the purchase",purchase_other_cigar:"that purchase is a different cigar",reason_min:"each reason needs at least 1 stick",moved_in:"{moved_in} moved here from elsewhere in this count, so {should} should be here, but {counted} were counted",misfit_missing:"{action} doesn't fit missing sticks",misfit_extra:"{action} doesn't fit extra sticks",cover_missing_one:"{count} missing stick, but the reasons cover {total}",cover_missing_other:"{count} missing sticks, but the reasons cover {total}",cover_extra_one:"{count} extra stick, but the reasons cover {total}",cover_extra_other:"{count} extra sticks, but the reasons cover {total}",ends_uncounted:"{cigar} would end up at {spot}, which wasn't counted",ends_at:"{row} would end at {got}, not the {counted} counted",unknown_reason:"unknown reason {reason}",pick_source:"pick where they came from",source_in_count:"that place is part of this count; say the sticks moved from there instead",other_cigar:"those sticks are a different cigar",only_there:"there are only {n} sticks there",say_marked:"say whether it was marked smoked, given away or written off",take_back:"only {n} of that purchase can be taken back from {what}",from_smoked:"smoked",from_given_away:"given away",from_written_off:"written off",wouldnt_add_up:"the sticks of {cigar} wouldn't add up"},sl={years_one:"{count} year",years_other:"{count} years",months_one:"{count} month",months_other:"{count} months",weeks_one:"{count} week",weeks_other:"{count} weeks",days_one:"{count} day",days_other:"{count} days",span_years_months:"{years} {months}",reason:"{parts}",rested:"rested {span}",since_today:"in the humidor since today",rested_cap:"Rested {span}",since_today_cap:"In the humidor since today",ready:"Ready, {rested}",resting:"Resting, {rested}, ready in {left}",fresh:"Fresh, {rested}",favorite:"a favorite",scored:"you scored it {score}",scored_average:"you scored it {score} on average ({count} smokes)",not_tried:"not tried yet",minutes:"about {minutes} min",minutes_own:"about {minutes} min by your smokes",last_one:"your last one",or:"{a} or {b}",answer_minutes:"under {minutes} min",strength_mild:"mild",strength_mild_medium:"mild-medium",strength_medium:"medium",strength_medium_full:"medium-full",strength_full:"full",answer_humidors:"in {humidors}",answer_liked:"something you know you like",answer_new:"something you haven't tried",answer_ready:"only ready to smoke",answer_no_last:"without last sticks",would_fit_one:"{count} cigar would fit",would_fit_other:"{count} cigars would fit",blocked_last:"Counting last sticks, {fit}.",blocked:"Without \u201C{answer}\u201D, {fit}.",nothing_in_stock:"Nothing in stock to pick from.",nothing_fits:"Nothing fits. {blocked}",nothing_together:"Nothing fits these answers together. Try fewer of them."},nl={rest_under_1m:"< 1 month",rest_1_3m:"1\u20133 months",rest_3_6m:"3\u20136 months",rest_6_12m:"6\u201312 months",rest_1_2y:"1\u20132 years",rest_2y_plus:"2+ years"},al={bad_answer:"the answer was not in the expected form.",no_band:"no band was found in the photo.",nothing_read:"nothing on it could be read.",no_ai_task:"AI Task is not set up in Home Assistant.",not_ai_task_entity:"{entity_id} is not an AI Task entity that reads images.",no_entity:"no AI Task entity that reads images is set up.",no_photo:"no photo given.",timeout:"the AI service took too long.",ai_error:"the AI service gave an error."},ol={private_address:"That link points to a private or local address; Vitola only reads public web pages.",local_address:"That link points to a local address; Vitola only reads public web pages.",not_web_link:"Use a web link starting with http:// or https://",web_ports:"Vitola only reads pages on the normal web ports",credentials:"Links with a user name or password are not read",refused:"The store didn't let Vitola read that page. Fill it in by hand.",http_error:"The page answered with error {status}.",not_page:"That link is not a web page.",not_picture:"That is not a picture.",picture_too_large:"The picture is too large.",unreachable:"Couldn't reach that page.",redirects:"The link redirects too many times.",nothing_readable:"That page has nothing Vitola can read. Fill it in by hand."},ll={unreadable:"Not an image Vitola can read. Use JPEG, PNG, WebP or HEIC."},dl={home_indoor:"Home (indoor)",home_outdoor:"Home (outdoor)"},cl={not_loaded:"Vitola \xE4r inte inl\xE4st",message:"{message}",invalid_value:"Ogiltigt v\xE4rde: {error}",given_away_not_number:"Bortgivna m\xE5ste vara ett antal cigarrer",no_humidor:"Ingen humidor {id}",no_place:"Ingen plats {id}",no_store:"Ingen butik {id}",no_cigar:"Ingen cigarr {id}",no_purchase:"Inget k\xF6p {id}",no_holding:"Inget lager {id}",no_review:"Inget omd\xF6me {id}",no_photo:"Inget foto {id}",no_import:"Ingen import {id}",no_smoke_session:"Ingen p\xE5g\xE5ende cigarrstund {id}",no_wishlist_entry:"Ingen rad p\xE5 \xF6nskelistan {id}",no_count:"Ingen inventering {id}",no_gathering:"Inget s\xE4llskap {id}",no_guest:"Ingen g\xE4st {id}",no_record:"Ingen post {id}",use_purchase_action:"Anv\xE4nd \xE5tg\xE4rden f\xF6r k\xF6p till det",use_review_action:"Anv\xE4nd \xE5tg\xE4rden f\xF6r omd\xF6men till det",use_photo_action:"Anv\xE4nd \xE5tg\xE4rden f\xF6r foton till det",quantity_follows_sticks:"Antalet f\xF6ljer cigarrerna; justera f\xF6r att r\xE4tta ett antal",move_sticks_off:"Flytta f\xF6rst cigarrerna fr\xE5n {spots}",smoke_still_going:"En cigarrstund av den p\xE5g\xE5r fortfarande; avsluta eller avbryt den f\xF6rst",humidor_has_sticks:"Flytta eller r\xF6k cigarrerna i den f\xF6rst",delete_purchases_first:"Ta bort cigarrens k\xF6p f\xF6rst",delete_reviews_first:"Ta bort cigarrens omd\xF6men f\xF6rst",place_reviews_one:"{count} omd\xF6me fr\xE5n den h\xE4r platsen",place_reviews_other:"{count} omd\xF6men fr\xE5n den h\xE4r platsen",place_gatherings_one:"{count} s\xE4llskap var h\xE4r",place_gatherings_other:"{count} s\xE4llskap var h\xE4r",photo_other_record:"Fotot h\xF6r till en annan post",photo_twice:"Samma foto finns med tv\xE5 g\xE5nger",stick_has_cigar:"En cigarr fr\xE5n lagret har redan sin cigarr",purchase_other_cigar:"K\xF6pet g\xE4ller en annan cigarr",score_range:"Betyget m\xE5ste vara mellan 0 och {scale}",humidity_min_above_max:"L\xE4gsta m\xE5lfuktighet \xE4r h\xF6gre \xE4n h\xF6gsta",shelf_names_differ:"Hyllorna m\xE5ste ha olika namn",no_shelf_named:"Det finns ingen hylla som heter {shelf}",compartment_names_differ:"Facken p\xE5 {shelf} m\xE5ste ha olika namn",order_empty:"En best\xE4llning beh\xF6ver minst en cigarr",placed_mismatch:"{placed} cigarrer placerade men k\xF6pet \xE4r {quantity}",placed_given_mismatch:"{placed} cigarrer placerade och {gone} bortgivna men k\xF6pet \xE4r {quantity}",order_line:"Cigarr {number}: {error}",say_which_humidor:"V\xE4lj vilken humidor cigarrerna ska ligga i",placement_min:"Varje placering beh\xF6ver minst 1 cigarr",humidor_no_shelf_named:"{humidor} har ingen hylla som heter {shelf}",humidor_no_shelf:"{humidor} har ingen hylla {shelf}",compartment_needs_shelf:"Ett fack beh\xF6ver en hylla",shelf_no_compartment:"{shelf} har inget fack som heter {compartment}",take_mismatch:"D\xE4r finns {there} cigarrer, inte {quantity}",unknown_reason:"Ok\xE4nd orsak {reason}",none_in_stock:"Inga {cigar} i lager",count_negative:"Ett antal kan inte vara negativt",delete_purchase_instead:"Ta bort k\xF6pet i st\xE4llet",cant_undo:"Kan inte \xE5ngra: {problems}",row_error:"{row}: {error}",backup_not_json:"{name} \xE4r inte en JSON-fil",backup_two_backups:"Filerna kommer fr\xE5n tv\xE5 olika s\xE4kerhetskopior",backup_foreign_file:"{name} h\xF6r inte till en s\xE4kerhetskopia fr\xE5n My Humidor",backup_no_metadata:"S\xE4kerhetskopians metadatafil saknas (humidor-backup-metadata-\u2026.json)",backup_version:"Vitola l\xE4ser s\xE4kerhetskopior fr\xE5n My Humidor version 2, inte {version}",backup_other_backup:"{name} kommer fr\xE5n en annan s\xE4kerhetskopia",backup_row_count:"S\xE4kerhetskopian anger {total} {kind} men filerna inneh\xE5ller {rows}",backup_row_no_name:"En rad ({key}) saknar cigarrnamn",import_unknown:"Ok\xE4nd import",import_expired:"Importen har g\xE5tt ut; b\xF6rja om",import_no_files:"Inga filer laddades upp",import_unknown_rows:"Ok\xE4nda rader: {rows}",import_nothing_ticked:"Inget \xE4r markerat f\xF6r import",import_say_cigar:"V\xE4lj vilken cigarr {key} \xE4r",import_needs_brand:"{key}: en ny cigarr beh\xF6ver ett m\xE4rke",import_none_left:"{name}: inga kvar att importera",import_say_box:"V\xE4lj var cigarrerna i l\xE5da {box} ska ligga",import_new_humidor_shelves:"En ny humidor har inga hyllor \xE4n",import_already_undone:"Importen \xE4r redan \xE5ngrad",upload_bad_name:"Filnamnet g\xE5r inte att anv\xE4nda",upload_too_large:"Filerna \xE4r f\xF6r stora (h\xF6gst 1 GB)",upload_out_of_order:"En del kom i fel ordning",upload_no_file:"Ingen fil i uppladdningen",unknown_photo_kind:"Ok\xE4nd fototyp {kind}",restore_expired:"\xC5terst\xE4llningen har g\xE5tt ut; b\xF6rja om",restore_no_file:"Ingen fil laddades upp",restore_one_zip:"Ladda bara upp en zip-fil",restore_busy:"En \xE5terst\xE4llning p\xE5g\xE5r redan",cant_restore:"Kan inte \xE5terst\xE4lla: {problems}",restore_added_meanwhile:"N\xE5got lades till under \xE5terst\xE4llningen: {reasons}",count_finished:"Inventeringen \xE4r redan avslutad",count_humidor_gone:"Humidorn finns inte l\xE4ngre; sl\xE4ng inventeringen",count_shelf_gone:"{humidor} har inte l\xE4ngre n\xE5gon hylla {shelf}; sl\xE4ng inventeringen",count_already_open:"En inventering av {humidor} p\xE5g\xE5r redan; forts\xE4tt eller sl\xE4ng den",count_no_row:"Ingen rad {id} i inventeringen",count_spot_outside:"Den platsen ing\xE5r inte i inventeringen",count_only_found_removed:"Bara en hittad cigarr kan tas bort; r\xE4kna den som 0 i st\xE4llet",not_a_date:"Inte ett datum: {value}",count_moved_uncounted:"{cigar} flyttades till {spot}, men inga r\xE4knades d\xE4r; l\xE4gg till dem d\xE4r som hittade",count_move_same:"{cigar} kan inte flyttas dit den redan \xE4r",count_stale:"Lagret har \xE4ndrats sedan raderna r\xE4knades; r\xE4kna dem igen f\xF6rst",count_uncounted_one:"{count} rad \xE4r inte r\xE4knad \xE4n",count_uncounted_other:"{count} rader \xE4r inte r\xE4knade \xE4n",count_row_error:"{where}: {error}",count_undo_not_applied:"Bara en genomf\xF6rd inventering kan \xE5ngras",count_undo_not_latest:"Bara den senaste inventeringen kan \xE5ngras",smoke_already_going:"Du har redan en cigarrstund ig\xE5ng: {cigar}",no_smoke_going:"Ingen cigarrstund p\xE5g\xE5r",several_smokes_going:"Mer \xE4n en cigarrstund p\xE5g\xE5r; s\xE4g vilken (session_id)",smoke_in_future:"En cigarrstund kan inte b\xF6rja i framtiden",pick_what_smoking:"V\xE4lj vad du r\xF6ker",unknown_setting:"Ok\xE4nd milj\xF6 {setting}",smoke_needs_start:"En cigarrstund beh\xF6ver en starttid",mark_third:"Markera andra eller sista tredjedelen",smoke_humidor_gone:"Humidorn den kom fr\xE5n finns inte l\xE4ngre, s\xE5 den kan inte l\xE4ggas tillbaka; avsluta cigarrstunden i st\xE4llet",smoke_already_finished:"Cigarrstunden \xE4r redan avslutad",say_who:"S\xE4g vem: en anv\xE4ndare i Home Assistant eller en g\xE4st",unknown_user:"Ok\xE4nd anv\xE4ndare i Home Assistant",only_of_cigar_there:"D\xE4r finns bara {n} {cigar}",member_own_review:"Den som bor i hush\xE5llet skriver sitt eget omd\xF6me",person_line:"Person {number}: {error}",only_sticks_there:"D\xE4r finns bara {n} cigarrer",smoke_in_gathering:"Den cigarrstunden h\xF6r redan till ett s\xE4llskap",member_smoke_review:"N\xE4r n\xE5gon i hush\xE5llet r\xF6ker \xE4r det deras omd\xF6me",no_person:"Ingen person {id} i s\xE4llskapet",gathering_needs_time:"Ett s\xE4llskap beh\xF6ver en tid",guest_exists:"{name} \xE4r redan g\xE4st; sl\xE5 ihop dem i st\xE4llet",pick_two_guests:"V\xE4lj tv\xE5 olika g\xE4ster",guest_smoked_cigar:"En g\xE4st r\xF6kte den h\xE4r cigarren i ett s\xE4llskap",already_on_wishlist:"{cigar} finns redan p\xE5 \xF6nskelistan",off_wishlist_first:"Ta bort cigarren fr\xE5n \xF6nskelistan f\xF6rst",not_on_wishlist:"{cigar} finns inte p\xE5 \xF6nskelistan",give_cigar:"Ange en cigarr eller en ny cigarr",tag_id_needed:"Ett tagg-id beh\xF6vs",band_scan_failed:"Kunde inte l\xE4sa cigarrbandet: {reason}",calibration_no_sensor:"{humidor} har ingen sensor kopplad f\xF6r det h\xE4r",calibration_reference_needed:"Ange referensv\xE4rdet",calibration_offset_needed:"Ange en korrigering, eller en referens och en avl\xE4sning",calibration_offset_too_large:"En korrigering p\xE5 {offset} \xE4r mer \xE4n {max}. Kontrollera sensorn och testet",calibration_not_found:"Den kalibreringen finns inte l\xE4ngre"},hl={ready:"{cigar} mogen att r\xF6ka",ready_description:"{sticks} har lagrats {goal}.",sticks_one:"{count} cigarr",sticks_other:"{count} cigarrer",goal_days_one:"{count} dag",goal_days_other:"{count} dagar",goal_weeks_one:"{count} vecka",goal_weeks_other:"{count} veckor",goal_months_one:"{count} m\xE5nad",goal_months_other:"{count} m\xE5nader",humidification:"Byt befuktning: {humidor}",humidification_description:"Senast bytt {changed_on}; byts var {days}:e dag.",smoked:"R\xF6kte {cigar}{score}",calibration:"Kalibrera hygrometern: {humidor}",calibration_description:"Senast kalibrerad {calibrated_on}; kalibreras {every}.",calibration_never:"Inte kalibrerad i Vitola \xE4n; kalibreras {every}.",calibration_every_one:"varje m\xE5nad",calibration_every_other:"var {count}:e m\xE5nad"},ul={tag_title:"Vitola",tag_open:"\xD6ppna {name} i Vitola"},pl={sentence:"{items}."},ml={humidors:"humidor",places:"plats",stores:"butik",cigars:"cigarr",purchases:"k\xF6p",holdings:"lagerpost",reviews:"omd\xF6me",photos:"foto",imports:"import",sessions:"p\xE5g\xE5ende cigarrstund",wishlist:"rad p\xE5 \xF6nskelistan",counts:"inventering",gatherings:"s\xE4llskap",guests:"g\xE4st"},gl={humidors:"humidorer",places:"platser",stores:"butiker",cigars:"cigarrer",purchases:"k\xF6p",holdings:"lagerposter",reviews:"omd\xF6men",photos:"foton",imports:"importer",sessions:"p\xE5g\xE5ende cigarrstunder",wishlist:"\xF6nskelista",counts:"inventeringar",gatherings:"s\xE4llskap",guests:"g\xE4ster"},fl={humidors_one:"{count} humidor",places_one:"{count} plats",stores_one:"{count} butik",cigars_one:"{count} cigarr",purchases_one:"{count} k\xF6p",holdings_one:"{count} lagerpost",reviews_one:"{count} omd\xF6me",photos_one:"{count} foto",imports_one:"{count} import",sessions_one:"{count} p\xE5g\xE5ende cigarrstund",wishlist_one:"{count} rad p\xE5 \xF6nskelistan",counts_one:"{count} inventering",gatherings_one:"{count} s\xE4llskap",guests_one:"{count} g\xE4st",humidors_other:"{count} humidorer",places_other:"{count} platser",stores_other:"{count} butiker",cigars_other:"{count} cigarrer",purchases_other:"{count} k\xF6p",holdings_other:"{count} lagerposter",reviews_other:"{count} omd\xF6men",photos_other:"{count} foton",imports_other:"{count} importer",sessions_other:"{count} p\xE5g\xE5ende cigarrstunder",wishlist_other:"{count} rader p\xE5 \xF6nskelistan",counts_other:"{count} inventeringar",gatherings_other:"{count} s\xE4llskap",guests_other:"{count} g\xE4ster"},vl={review_of:"omd\xF6met av {cigar}",edited:"{what} har \xE4ndrats",sticks_used:"cigarrer av {cigar} har r\xF6kts eller getts bort",sticks_moved:"cigarrer av {cigar} har flyttats",added_since:"{cigar} har f\xE5tt nya k\xF6p eller omd\xF6men sedan dess",on_wishlist:"{cigar} finns p\xE5 \xF6nskelistan",smoke_going:"en cigarrstund av {cigar} p\xE5g\xE5r fortfarande",guest_smoked:"en g\xE4st r\xF6kte {cigar} i ett s\xE4llskap",humidor_sticks_added:"{humidor} har f\xE5tt nya cigarrer sedan dess",purchase_deleted:"ett k\xF6p som den \xE4ndrade har tagits bort",purchase_changed:"{cigar} har r\xF6kts, getts bort eller \xE4ndrats sedan dess",a_purchase:"ett k\xF6p",spot_changed:"cigarrer av {cigar} p\xE5 {spot} har \xE4ndrats sedan dess",humidor_deleted:"en humidor som den flyttade cigarrer fr\xE5n har tagits bort"},_l={backup_files:"S\xE4kerhetskopian har {expected} {files} av typen {kind} men {picked}. V\xE4lj alla filer i s\xE4kerhetskopian.",files_one:"fil",files_other:"filer",picked_one:"{count} valdes",picked_other:"{count} valdes"},bl={label:"{what} {name}",places_changed:"platser tillagda eller \xE4ndrade",settings_changed:"\xE4ndrade inst\xE4llningar",settings:"Inst\xE4llningar",not_empty:"\xC5terst\xE4llning g\xE5r bara till en tom Vitola. Den h\xE4r har {reasons}.",unsafe_name:"ett filnamn som inte g\xE5r att anv\xE4nda",unsafe_absolute:"en absolut s\xF6kv\xE4g",unsafe_outside:"en s\xF6kv\xE4g som leder ut ur zip-filens mapp",unsafe_link:"en symbolisk l\xE4nk",unsafe_encrypted:"en krypterad fil",not_zip:"Det h\xE4r \xE4r ingen zip-fil. V\xE4lj zip-filen som Vitolas export gjorde.",too_many_files:"Zip-filen inneh\xE5ller {count} filer; en export fr\xE5n Vitola inneh\xE5ller h\xF6gst {max}.",unsafe_entry:"{name} i zip-filen \xE4r {reason}.",twice:"{name} finns tv\xE5 g\xE5nger i zip-filen.",unknown_folder:"{name} \xE4r en mapp som en export fr\xE5n Vitola inte har.",too_large:"{name} \xE4r st\xF6rre \xE4n {mb} MB.",unknown_file:"{name} \xE4r inte en fil som en export fr\xE5n Vitola inneh\xE5ller.",too_large_total:"Zip-filen packas upp till mer \xE4n {gb} GB.",no_json:"{name} saknas: det h\xE4r \xE4r ingen zip-fil fr\xE5n Vitolas export.",json_unreadable:"{name} \xE4r skadad: den \xE4r inte l\xE4sbar JSON.",damaged_file:"{name} \xE4r skadad eller st\xF6rre \xE4n den anger.",photo_unreadable:"{name} (eller dess miniatyr) \xE4r ingen bild som Vitola kan l\xE4sa.",not_export:"{name} \xE4r ingen export fr\xE5n Vitola.",no_schema:"{name} har ingen schemaversion som Vitola k\xE4nner till.",newer:"Exporten gjordes av en nyare Vitola{made_by}, schema {schema}; den h\xE4r har {current}. Uppdatera Vitola h\xE4r f\xF6rst och \xE5terst\xE4ll sedan.",schema_unreadable:"Schema {schema} kan Vitola inte l\xE4sa.",no_records:"{name} inneh\xE5ller inga poster.",settings_damaged:"Inst\xE4llningarna i filen \xE4r skadade.",unknown_collection:"Filen inneh\xE5ller {name}, som den h\xE4r Vitola inte har.",collection_damaged:"Filens {what} \xE4r skadade.",no_id:"Filen har en post utan id ({what}).",duplicate_id:"Tv\xE5 poster ({what}) i filen har id {id}.",link_cleared:"{record}: l\xE4nk till en borttagen post ({what})",missing_link:"{record} pekar p\xE5 {what} {id}, som inte finns i filen.",missing_nested_link:"{record} ({field}) pekar p\xE5 {what} {id}, som inte finns i filen.",record_error:"{record}: {error}",bad_holding:"Ett lager med {quantity} cigarrer \xE4r inte m\xF6jligt.",photo_two_records:"Foto {id} h\xF6r till tv\xE5 poster.",photo_bad_name:"Foto {id} har ett filnamn som inte g\xE5r att anv\xE4nda: {name}.",purchases_damaged:"K\xF6pen i filen \xE4r skadade ({error}).",sticks_dont_add_up:"Cigarrerna av {cigar} (k\xF6p {purchase}) g\xE5r inte ihop med de {quantity} som k\xF6ptes.",settings_error:"Inst\xE4llningar: {error}",settings_link_missing:"{where}: {what} {id} finns inte i filen",settings_link_shelf:"{where}: {humidor} har ingen hylla {shelf}",migrate_failed:"Filen kunde inte uppdateras ({error}).",records_damaged:"Posterna i filen \xE4r skadade ({error}).",more:"\u2026och {count} till."},yl={outside_shelves:"utanf\xF6r hyllorna",spot:"{shelf} / {compartment}",row_label:"{cigar} ({spot})",no_sticks_to_take:"det finns inte {n} cigarrer d\xE4r att ta",pick_purchase:"v\xE4lj k\xF6pet",purchase_other_cigar:"det k\xF6pet g\xE4ller en annan cigarr",reason_min:"varje orsak beh\xF6ver minst 1 cigarr",moved_in:"{moved_in} flyttades hit fr\xE5n en annan plats i inventeringen, s\xE5 {should} borde finnas h\xE4r, men {counted} r\xE4knades",misfit_missing:"{action} passar inte f\xF6r saknade cigarrer",misfit_extra:"{action} passar inte f\xF6r extra cigarrer",cover_missing_one:"{count} cigarr saknas, men orsakerna t\xE4cker {total}",cover_missing_other:"{count} cigarrer saknas, men orsakerna t\xE4cker {total}",cover_extra_one:"{count} cigarr f\xF6r mycket, men orsakerna t\xE4cker {total}",cover_extra_other:"{count} cigarrer f\xF6r mycket, men orsakerna t\xE4cker {total}",ends_uncounted:"{cigar} skulle hamna p\xE5 {spot}, som inte r\xE4knades",ends_at:"{row} skulle sluta p\xE5 {got}, inte de {counted} som r\xE4knades",unknown_reason:"ok\xE4nd orsak {reason}",pick_source:"v\xE4lj var de kom ifr\xE5n",source_in_count:"den platsen ing\xE5r i inventeringen; s\xE4g i st\xE4llet att cigarrerna flyttades d\xE4rifr\xE5n",other_cigar:"de cigarrerna \xE4r en annan cigarr",only_there:"det finns bara {n} cigarrer d\xE4r",say_marked:"s\xE4g om den var markerad som r\xF6kt, bortgiven eller avskriven",take_back:"bara {n} av det k\xF6pet kan tas tillbaka fr\xE5n {what}",from_smoked:"r\xF6kta",from_given_away:"bortgivna",from_written_off:"avskrivna",wouldnt_add_up:"cigarrerna av {cigar} skulle inte g\xE5 ihop"},kl={years_one:"{count} \xE5r",years_other:"{count} \xE5r",months_one:"{count} m\xE5nad",months_other:"{count} m\xE5nader",weeks_one:"{count} vecka",weeks_other:"{count} veckor",days_one:"{count} dag",days_other:"{count} dagar",span_years_months:"{years} {months}",reason:"{parts}",rested:"lagrad {span}",since_today:"i humidorn sedan i dag",rested_cap:"Lagrad {span}",since_today_cap:"I humidorn sedan i dag",ready:"Mogen, {rested}",resting:"Lagras, {rested}, mogen om {left}",fresh:"F\xE4rsk, {rested}",favorite:"en favorit",scored:"du gav den {score}",scored_average:"du gav den {score} i snitt ({count} cigarrstunder)",not_tried:"inte provad \xE4n",minutes:"cirka {minutes} min",minutes_own:"cirka {minutes} min enligt dina cigarrstunder",last_one:"din sista",or:"{a} eller {b}",answer_minutes:"under {minutes} min",strength_mild:"mild",strength_mild_medium:"mild\u2013medel",strength_medium:"medel",strength_medium_full:"medel\u2013kraftig",strength_full:"kraftig",answer_humidors:"i {humidors}",answer_liked:"n\xE5got du vet att du gillar",answer_new:"n\xE5got du inte har provat",answer_ready:"bara mogen att r\xF6ka",answer_no_last:"utan sista cigarrer",would_fit_one:"{count} cigarr skulle passa",would_fit_other:"{count} cigarrer skulle passa",blocked_last:"R\xE4knat med sista cigarrer: {fit}.",blocked:"Utan \u201D{answer}\u201D: {fit}.",nothing_in_stock:"Det finns inget i lager att v\xE4lja bland.",nothing_fits:"Inget passar. {blocked}",nothing_together:"Inget passar alla svaren tillsammans. Prova med f\xE4rre."},wl={rest_under_1m:"< 1 m\xE5nad",rest_1_3m:"1\u20133 m\xE5nader",rest_3_6m:"3\u20136 m\xE5nader",rest_6_12m:"6\u201312 m\xE5nader",rest_1_2y:"1\u20132 \xE5r",rest_2y_plus:"2+ \xE5r"},$l={bad_answer:"svaret hade inte v\xE4ntad form.",no_band:"inget cigarrband hittades p\xE5 fotot.",nothing_read:"inget p\xE5 den gick att l\xE4sa.",no_ai_task:"AI Task \xE4r inte konfigurerat i Home Assistant.",not_ai_task_entity:"{entity_id} \xE4r ingen AI Task-entitet som l\xE4ser bilder.",no_entity:"ingen AI Task-entitet som l\xE4ser bilder \xE4r konfigurerad.",no_photo:"inget foto angavs.",timeout:"AI-tj\xE4nsten tog f\xF6r l\xE5ng tid.",ai_error:"AI-tj\xE4nsten gav ett fel."},xl={private_address:"L\xE4nken pekar p\xE5 en privat eller lokal adress; Vitola l\xE4ser bara publika webbsidor.",local_address:"L\xE4nken pekar p\xE5 en lokal adress; Vitola l\xE4ser bara publika webbsidor.",not_web_link:"Anv\xE4nd en webbl\xE4nk som b\xF6rjar med http:// eller https://",web_ports:"Vitola l\xE4ser bara sidor p\xE5 de vanliga webbportarna",credentials:"L\xE4nkar med anv\xE4ndarnamn eller l\xF6senord l\xE4ses inte",refused:"Butiken l\xE4t inte Vitola l\xE4sa sidan. Fyll i f\xF6r hand.",http_error:"Sidan svarade med fel {status}.",not_page:"L\xE4nken \xE4r ingen webbsida.",not_picture:"Det \xE4r ingen bild.",picture_too_large:"Bilden \xE4r f\xF6r stor.",unreachable:"Kunde inte n\xE5 sidan.",redirects:"L\xE4nken skickar vidare f\xF6r m\xE5nga g\xE5nger.",nothing_readable:"Sidan har inget som Vitola kan l\xE4sa. Fyll i f\xF6r hand."},Sl={unreadable:"Ingen bild som Vitola kan l\xE4sa. Anv\xE4nd JPEG, PNG, WebP eller HEIC."},Tl={home_indoor:"Hemma (inomhus)",home_outdoor:"Hemma (utomhus)"};var vs={save:"Save",cancel:"Cancel",delete:"Delete",edit:"Edit",add:"Add",back:"Back",close:"Close",remove:"Remove",done:"Done",retry:"Try again",loading:"Loading\u2026",saving:"Saving\u2026",yes:"Yes",no:"No",none:"None",notSet:"Not set",unknownCigar:"Unknown cigar",sticks:{one:"{count} stick",other:"{count} sticks"},cigars:{one:"{count} cigar",other:"{count} cigars"},ring:"{gauge} ring",restingYears:"resting {count} years",restingMonths:"resting {count} months",restingWeeks:"resting {count} weeks",restingDays:{one:"resting 1 day",other:"resting {count} days"},restingToday:"resting since today",boxPressed:"box-pressed",thirdFirst:"First third",thirdSecond:"Second third",thirdFinal:"Final third",goneAllHumidors:"All humidors",goneJournal:"Journal",conditionTemperature:"Temperature",conditionHumidity:"Humidity",conditionDewPoint:"Dew point",conditionWindSpeed:"Wind",conditionWindGust:"Gusts",conditionCondition:"Weather",conditionPm25:"PM2.5",conditionVoc:"VOC",conditionCo2:"CO\u2082",conditionHumidorHumidity7d:"Humidor, 7 days before"};var _s={"shape.cigarillo":"Cigarillo","shape.robusto":"Robusto","shape.toro":"Toro","shape.corona":"Corona","shape.petit_corona":"Petit corona","shape.corona_gorda":"Corona gorda","shape.churchill":"Churchill","shape.double_corona":"Double corona","shape.lancero":"Lancero","shape.lonsdale":"Lonsdale","shape.panatela":"Panatela","shape.gordo":"Gordo","shape.rothschild":"Rothschild","shape.belicoso":"Belicoso","shape.torpedo":"Torpedo","shape.pyramid":"Pyramid","shape.perfecto":"Perfecto","shape.salomon":"Salomon","shape.figurado":"Figurado","shape.culebra":"Culebra","shape.cheroot":"Cheroot","shape.other":"Other","cap.triple_cap":"Triple cap","cap.pigtail":"Pigtail","cap.flag":"Flag","cap.sweet_tip":"Sweet tip","strength.mild":"Mild","strength.mild_medium":"Mild medium","strength.medium":"Medium","strength.medium_full":"Medium full","strength.full":"Full","setting.indoor":"Indoor","setting.outdoor":"Outdoor","setting.covered_outdoor":"Covered outdoor","humidorType.cabinet":"Cabinet","humidorType.desktop":"Desktop","humidorType.tupperdor":"Tupperdor","humidorType.coolerdor":"Coolerdor","humidorType.walk_in":"Walk in","humidorType.other":"Other","humidification.none":"None","humidification.boveda_62":"Boveda 62","humidification.boveda_65":"Boveda 65","humidification.boveda_69":"Boveda 69","humidification.boveda_72":"Boveda 72","humidification.beads":"Beads","humidification.active":"Active","packaging.single":"Single","packaging.pack":"Pack","packaging.box":"Box","packaging.sampler":"Sampler","packaging.gift":"Gift","storeKind.online":"Online","storeKind.brick_and_mortar":"Brick and mortar","storeKind.duty_free":"Duty free","storeKind.private":"Private","cut.straight":"Straight","cut.v_cut":"V-cut","cut.punch":"Punch","cut.none":"None","light.torch":"Torch","light.soft_flame":"Soft flame","light.cedar":"Cedar","light.matches":"Matches","burn.even":"Even","burn.some_correction":"Some correction","burn.canoe":"Canoe","burn.tunnel":"Tunnel","ashFirmness.flaky":"Flaky","ashFirmness.medium":"Medium","ashFirmness.firm":"Firm","buyAgain.yes":"Yes","buyAgain.maybe":"Maybe","buyAgain.no":"No","priority.low":"Low","priority.normal":"Normal","priority.high":"High","third.first":"First","third.second":"Second","third.final":"Final","agingState.fresh":"Fresh","agingState.resting":"Resting","agingState.ready":"Ready","goalUnit.days":"Days","goalUnit.weeks":"Weeks","goalUnit.months":"Months","humidorSort.custom":"My order","humidorSort.name":"Name","humidorSort.size":"Size","weather.clear-night":"Clear night","weather.cloudy":"Cloudy","weather.exceptional":"Exceptional","weather.fog":"Fog","weather.hail":"Hail","weather.lightning":"Lightning","weather.lightning-rainy":"Lightning rainy","weather.partlycloudy":"Partlycloudy","weather.pouring":"Pouring","weather.rainy":"Rainy","weather.snowy":"Snowy","weather.snowy-rainy":"Snowy rainy","weather.sunny":"Sunny","weather.windy":"Windy","weather.windy-variant":"Windy variant"};var bs={group_earth:"Earth",group_spice:"Spice",group_sweet:"Sweet",group_nut:"Nut",group_fruit:"Fruit",group_roast:"Roast",group_cream:"Cream",group_floral_herbal:"Floral / herbal",group_mineral:"Mineral",group_mine:"Yours",soil:"soil",leather:"leather",cedar:"cedar",oak:"oak",hay:"hay",mushroom:"mushroom","black pepper":"black pepper","red pepper":"red pepper",cinnamon:"cinnamon",clove:"clove",nutmeg:"nutmeg","baking spice":"baking spice",cocoa:"cocoa",chocolate:"chocolate",caramel:"caramel",honey:"honey",molasses:"molasses",vanilla:"vanilla","brown sugar":"brown sugar",almond:"almond",cashew:"cashew",peanut:"peanut",walnut:"walnut","dried fruit":"dried fruit",raisin:"raisin",citrus:"citrus",cherry:"cherry",fig:"fig",coffee:"coffee",espresso:"espresso",toast:"toast",char:"char",cream:"cream",butter:"butter",floral:"floral",grass:"grass",tea:"tea",mint:"mint",salt:"salt",mineral:"mineral"};var ys={emptyTitle:"Start with a humidor",emptyText:"Add your humidor, link its humidity and temperature sensors, then add the cigars in it.",add:"Add humidor",summary:{one:"{sticks} sticks in {count} humidor",other:"{sticks} sticks in {count} humidors"},printList:"Print list",pick:"What should I smoke?",filterLabel:"Show",all:"All",ready:"Ready to smoke",readyCount:"Ready to smoke ({count})",sortLabel:"Sort",sortAria:"Sort humidors",reorder:"Reorder",reorderHelp:"Move the humidors into the order you want them shown.",moveUp:"Move {name} up",moveDown:"Move {name} down",up:"Up",down:"Down",readyEmpty:"Nothing has reached its rest goal yet. Set a goal on a purchase (or a default on the cigar or in Settings) to see it here once it is ready.",readySince:"ready since {date}",goneTitle:"This humidor is no longer in Vitola",goneText:"It was deleted, so the label or tag points nowhere now.",archived:"Archived humidor",allHumidors:"All humidors",missingShelf:"{humidor} has no shelf called \u201C{shelf}\u201D any more; it was renamed or removed. Here is the whole humidor.",labels:"Labels",sticksStat:"sticks",humidityStat:"humidity \xB7 {min}\u2013{max}%",temperatureStat:"temperature",climate:"Climate",noShelf:"No shelf",shelf:"Shelf",emptyShelf:"Empty",addHere:"Add cigars here"};var ks={name:"Name *",namePlaceholder:"Cabinet",nameMissing:"Give it a name.",type:"Type",capacity:"Capacity (sticks)",optional:"Optional",photos:"Photos",photosHelp:"The first photo is shown on the humidor's card.",climate:"Climate",humiditySensor:"Humidity sensor",temperatureSensor:"Temperature sensor",targetMin:"Target min %",targetMax:"Target max %",alertAfter:"Alert after (minutes)",alertHelp:"The humidity alert turns on when humidity stays outside the target range this long.",shelves:"Shelves",shelfName:"Shelf name",compartmentName:"Compartment name",moveUp:"Move up",removeShelf:"Remove shelf",removeCompartment:"Remove compartment",addCompartment:"Add compartment",addShelf:"Add shelf",humidification:"Humidification",kind:"Kind",lastChanged:"Last changed",changedToday:"Changed today",changeEvery:"Change every (days)",notes:"Notes",confirmDelete:"Delete {name}?"};var ws={period24h:"24 h",period7d:"7 days",period30d:"30 days",period1y:"1 year",last24h:"the last 24 hours",last7d:"the last 7 days",last30d:"the last 30 days",last1y:"the last year",spanSince:"the time since {date}, when its history starts",inRange:"In range {percent}% of {span} (target {min}\u2013{max}%).",figures:"Average {average}, lowest {min}, highest {max}.",figuresOver:"Over {span}: average {average}, lowest {min}, highest {max}.",figuresSince:"Since {date}, when its history starts: average {average}, lowest {min}, highest {max}.",swingAt:"Largest swing within a day: {value}, at {time}.",swingOn:"Largest swing within a day: {value}, on {date}.",cardInRange:"7 days: {percent}% in range \xB7 {range}",cardRange:"7 days: {range}",noHistory:"No history for {entity} in this period.",noHistoryYet:"No history for {entity} in this period yet.",noStatistics:"{entity} keeps no long-term statistics (it has no state class), so only recent history can be shown: pick 24 hours or 7 days.",deleted:"This humidor was deleted.",noSensor:"Link a humidity or temperature sensor to this humidor to see its history.",noRecorder:"Home Assistant's recorder is not running, so there is no history to show. The live readings on the humidor's card still work.",humidificationChanged:"Humidification last changed {date}.",humidificationChangedMarked:"Humidification last changed {date} (the dashed line).",statisticsHourly:"Hourly averages from Home Assistant's long-term statistics; the shaded area is the lowest to highest reading. Time in range counts hours whose average was in range.",statisticsDaily:"Daily averages from Home Assistant's long-term statistics; the shaded area is the lowest to highest reading. Time in range counts hours whose average was in range.",runningLowShort:"Humidification looks like it is running low.",runningLow:"Humidification looks like it is running low: the daily average has fallen about {rate} a week over {days} days, to {latest} (the target starts at {min}).",runningLowMaybe:'A door opened often, a heat wave or a humidor still seasoning can look the same. Changing the packs or beads (and setting "Last changed" on the humidor) clears it.',humidity:"Humidity",temperature:"Temperature",graphLabelTarget:"Target {min}\u2013{max}% shaded. Tap for a reading.",graphLabel:"Tap for a reading.",markerHumidification:"Humidification"};var $s={title:"Calibration",humidity:"Humidity",temperature:"Temperature",notCorrected:"{what}: not corrected.",corrected:"{what}: corrected by {offset} since {date}.",correctedAlways:"{what}: corrected by {offset}.",appCorrects:"If your sensor's own app already corrects it (SwitchBot, for example), leave this at 0, or you will correct it twice.",bovedaBetter:"A Boveda pack near your target is a better reference than salt (75%): a cheap sensor's error changes along its range.",calibrate:"Calibrate",which:"What to calibrate",test:"Test",kindSalt:"Salt (75%)",kindBoveda:"Boveda {percent}%",kindReference:"Reference hygrometer",kindManual:"Type an offset",kindThermometer:"Reference thermometer",kindTemperature:"Temperature",howSalt:"Put the sensor in a sealed bag or box with a little damp salt (salt with a few drops of water, not dissolved) for 24 hours. Then press Read now.",howBoveda:"Put the sensor in a sealed bag with a fresh {percent}% Boveda pack for 24 hours. Then press Read now.",howReference:"Put the sensor next to your reference hygrometer for 2 hours. Type what the reference reads, then press Read now.",howThermometer:"Put the sensor next to a reference thermometer for 2 hours. Type what the thermometer reads, then press Read now.",howManual:"Type how much to add to every reading; a minus number takes away.",duringTest:"While the test runs, the sensor reads the test, not the humidor: the humidity alert may go off.",reference:"Reference reads",readNow:"Read now",reading:"Reading\u2026",readHistory:{one:"The sensor read {value}, its average over the last minute.",other:"The sensor read {value}, its average over the last {count} minutes."},readCurrent:"The sensor reads {value} now (there is no history to average).",noReading:"The sensor has no reading right now.",offset:"Offset",offsetHelp:"Added to every reading from now on. Suggested: reference \u2212 reading; you can change it.",farOff:"The sensor reads {offset} away from the reference. Is it broken, or still in the test bag? Save this offset anyway?",save:"Save calibration",history:"Calibrations",entry:"{date} \xB7 {kind} \xB7 {offset}",entryNumbers:"reference {reference}, read {reading}",removeLatest:"Remove",confirmRemove:"Remove the calibration of {date}? The one before it applies again from then on.",reminder:"Remind me to calibrate",reminderEvery:"Every (months)",reminderHelp:"Adds \u201CCalibrate hygrometer\u201D to the Vitola calendar."};var xs={title:"Door",sensor:"Door sensor",leftOpenAfter:"Left open after (minutes)",help:'Link a door or contact sensor to see when the humidor was opened, next to its climate history. "Door left open" turns on when the door stays open this long.',opened:{one:"The door was opened once in {span}.",other:"The door was opened {count} times in {span}."},notOpened:"The door was not opened in {span}.",spanSince:"the time since {date}, when the door's history starts",perDay:"About {perDay} a day.",longest:"Longest open: {duration}.",marked:"Each opening is marked on the graphs.",seconds:"{n} s",minutes:"{n} min",hours:"{h} h {m} min",noHistory:"No history for the door sensor {entity} in this period yet.",graphOpen:"door open",cardOpen:"Door open"};var Ss={goneTitle:"This box is no longer in Vitola",goneText:"Its purchase was deleted, so the label points nowhere now.",code:"code {code}",boxDate:"box date {date}",received:"received {date}",noneLeft:"No sticks left from this box ({smoked} smoked).",noneLeftGiven:"No sticks left from this box ({smoked} smoked, {given} given away).",pickAnother:"Pick another stick of this cigar below, or one from your humidors.",logSmoke:"Log a smoke from this box"};var Ts={notSetUp:"Vitola is not set up. Add it under Settings \u2192 Devices & services.",invalidConfig:"Invalid configuration",humidorGone:"That humidor is no longer in Vitola.",editorTitle:"Title (optional)",editorHumidor:"Humidor",editorHumidors:"Humidors (none ticked: all)",editorAllHumidors:"All humidors",editorShowPhotos:"Show cigar picture",editorShowPhotosMany:"Show cigar pictures",humidorPick:"Pick a humidor in the card's settings.",openVitola:"Open Vitola",humidity:"humidity",temperature:"temperature",sticks:"sticks",empty:"Empty",noShelf:"No shelf",humidorOnly:"The only humidor",humidorPickOption:"Pick a humidor",humidorTitlePlaceholder:"The humidor's name",humidorShowClimate:"Show humidity and temperature",humidorShowShelves:"Show shelves and cigars",reviewTitle:"Last review",reviewTitleMany:"Last reviews",reviewNone:"No reviews yet.",reviewNoneMine:"You have no reviews yet.",reviewCount:"How many",reviewLastN:{one:"The last one",other:"The last {count}"},reviewOnlyMine:"Only my reviews (the signed-in user's)",pickTitle:"Tonight's pick",pickLooking:"Looking\u2026",pickNothingFits:"Nothing fits these filters.",pickNothingInStock:"Nothing in stock to pick from.",pickAnother:"Another",pickSmoke:"Smoke this",pickMinutes:"Time you have",pickAnyLength:"Any length",pickUnder45:"Under 45 min",pickAboutHour:"About an hour",pickStrength:"Strength (none ticked: any)",strengthMildMedium:"Mild\u2013medium",strengthMediumFull:"Medium\u2013full",pickMood:"In the mood for",pickAnything:"Anything",pickLiked:"Something I like",pickNew:"Something new",pickReadyOnly:"Only ready to smoke (sticks without a rest goal count as ready)",pickIncludeLast:"Include last sticks (a cigar you have only one of)",smokeTitle:"Smoke one",smokeNothing:"Nothing in stock.",smokeButton:"Smoke",smokeRows:"Rows",smokeOrder:"Order",smokeOrderRecent:"Smoked most lately first",smokeOrderName:"By name",listHumidorName:"Vitola humidor",listHumidorText:"What's in a humidor: humidity, temperature, sticks and the cigars on each shelf.",listReviewName:"Vitola last review",listReviewText:"The newest review (or the last few): cigar, score, date, place and the first line of the summary.",listPickName:"Vitola tonight's pick",listPickText:"One cigar from your stock for tonight, with where it is and why; the same all day, with Another and Smoke this.",listSmokeName:"Vitola smoke one",listSmokeText:"A short list of what's in stock, each with a Smoke button that opens Log a smoke for that stick."};var Cs={goneTitle:"This cigar was deleted",goneText:"It is no longer in Vitola, so this link points nowhere now.",specShape:"Shape",specCap:"Cap",specSize:"Size",specWrapper:"Wrapper",specBinder:"Binder",specFiller:"Filler",specOrigin:"Origin",specStrength:"Strength",inStock:"{count} in stock",low:"low",oneTakenOut:"One taken out of stock.",reviewIt:"Review it",whereItIs:"Where it is",addMore:"Add more",noneLeft:"None left.",purchases:"Purchases",eachPrice:"{price} each",smokedCount:{one:"{count} smoked",other:"{count} smoked"},writtenOffCount:{one:"{count} written off",other:"{count} written off"},givenAway:{one:"{count} given away",other:"{count} given away"},givenAwayTo:{one:"{count} given away (to {names})",other:"{count} given away (to {names})"},orderNumber:"order {number}",oneOrder:"one order",orderWithOthers:{one:"{order}, with {count} other cigar",other:"{order}, with {count} other cigars"},boxCode:"box {code}",restGoal:"rest goal {goal}",link:"link",restedIn:"Rested in {humidor} at {values} on average",restedInSince:"Rested in {humidor} at {values} on average since {date}, when its history starts",aHumidor:"a humidor",valuesAnd:"{first} and {second}",deletePurchase:"Delete purchase",deleteCigar:"Delete cigar",confirmDeletePurchase:"Delete this purchase? Its {count} sticks and their counts are removed too.",confirmDeleteCigar:"Delete this cigar?",startSmoke:"Start smoke",smokeAndReview:"Smoke and review",confirm:"Confirm",smokeOne:"Smoke one",move:"Move",giveAway:"Give away",fixCount:"Fix count",smokeGoing:"You have a smoke going: {name}.",openIt:"Open it",where:"Where",startHint:"The timer starts now and one stick comes out of stock. Cancel puts it back.",start:"Start",toHumidor:"To humidor",moveCount:"Move {count}",giveTo:"To",giveToPlaceholder:"Who got them (optional)",giveAwayCount:"Give away {count}",actualCount:"Actual count here",countHint:"For a hand count. The purchase's total changes to match; nothing is marked smoked.",setTo:"Set to {count}",howMany:"How many (of {max})",reviews:"Reviews",averageScore:"average {score}",share:"Share",logOne:"Log one",notSmokedYet:'Not smoked yet. "Smoke and review" logs one and takes the stick out of stock.',byPerson:"By person",reviewCount:{one:"{count} review",other:"{count} reviews"},guestVerdicts:"Guests' verdicts",guestVerdictsHint:"Jotted at gatherings; not in any average.",noteQuote:"\u201C{note}\u201D"};var Is={deleted:"This cigar was deleted.",needsBrand:"A cigar needs a brand.",fromScan:"from scan",brand:"Brand *",line:"Line",vitolaName:"Vitola name",shape:"Shape",lengthInches:"Length (inches)",lengthMm:"Length (mm)",ringGauge:"Ring gauge",cap:"Cap",capPlain:"Plain",boxPressed:"Box-pressed",wrapper:"Wrapper",binder:"Binder",filler:"Filler",fillerPlaceholder:"Nicaragua, Dominican Republic",country:"Country of origin",strength:"Strength",lowStock:"Low-stock warning at",lowStockOff:"Off",restGoal:"Rest goal for new purchases",restGoalDefault:"Settings' default",band:"Band",addBand:"Add band",photos:"Photos",notes:"Notes"};var Hs={noHumidor:"Add a humidor first, so the sticks have somewhere to go.",addHumidor:"Add humidor",deleted:"This purchase was deleted.",whereFrom:"Where from",store:"Store",storeFromLink:"{name} (from link)",storeNewFromLink:"New: {domain} (from link)",newStore:"New store\u2026",orderNumber:"Order number",storeName:"Store name",kind:"Kind",ordered:"Ordered",received:"Received",intoHumidor:"Into humidor",currency:"Currency",addAnother:"+ Add another cigar",saveOrder:"Save order",savePurchase:"Save purchase",cigar:"Cigar",cigarN:"Cigar {n}",productLink:"Product link",cigarRequired:"Cigar *",pickCigar:"Pick a cigar",newCigar:"New cigar\u2026",what:"What",packaging:"Packaging",packsPack:"Packs",packsBox:"Boxes",packsSampler:"Samplers",sticksPerPack:"Sticks per pack",sticksPerBox:"Sticks per box",sticksPerSampler:"Sticks per sampler",sticksRequired:"Sticks *",giftFrom:"Gift from",price:"Price",boxCode:"Box code",boxDate:"Box date",restGoal:"Rest goal",perStick:"{price} per stick",readyHint:"Ready to smoke on {date} ({goal})",putThemIn:"Put them in",placed:"{placed} of {quantity} placed",split:"Split",giveSomeAway:"Give some away",notes:"Notes",where:"Where",humidor:"Humidor",givenAway:"Given away",to:"To",toPlaceholder:"Who got them",sticks:"Sticks",editCount:{one:"{count} sticks. To correct the count, fix it on the stick in its humidor.",other:"{count} sticks. To correct the count, fix it on the stick in its humidor."},editOrderNote:"Changes here apply to this cigar only, not the rest of its order.",lineError:"Cigar {n}: {error}",pickOrNew:"Pick a cigar or add a new one.",newNeedsBrand:"The new cigar needs a brand.",howManySticks:"How many sticks?",newStoreNeedsName:"The new store needs a name.",linkPlaceholder:"https://\u2026 (optional)",reading:"Reading\u2026",fillFromLink:"Fill from link",fillFromLinkHint:"Vitola opens this one page and reads its public product details.",pasteHttps:"Paste a link starting with https://",pictureFailed:"The picture couldn't be fetched: {error}",foundOn:"Found on {domain}: \u201C{name}\u201D. Tick what to use:",foundStore:"Store:",foundNew:"(new)",foundCigar:"Cigar:",foundAlready:"(already in Vitola)",foundNewCigar:"New cigar:",foundNoDetails:"No cigar details on that page.",packOf:"{packaging} of {size}",foundPrice:"Price:",useStorePicture:"Use the store's picture as a cigar photo",useStorePictureNewOnly:"Use the store's picture as a cigar photo (only for a new cigar)",dismiss:"Dismiss",fetchingPicture:"Fetching picture\u2026",useThese:"Use these",foundHint:"The form is only filled in; nothing is saved until you save.",foundHintPurchase:"The form is only filled in; nothing is saved until you save the purchase."};var Ps={yourEntity:"your AI Task entity",uploadFailed:"Couldn't upload the photo: {error}",readFailed:"Couldn't read the band: {error}",noAnswer:"no answer in time.",notice:"Scan band sends this band photo to {entity}, the AI service set up in Home Assistant. It may be a cloud service. Vitola itself sends it nowhere else, and fills in suggestions you can change before saving.",takeOrPick:"Take or pick a photo",notNow:"Not now",uploading:"Uploading the photo\u2026",reading:"Reading the band\u2026",scanBand:"Scan band",scanHint:"Fills in what the band shows",errorKept:"The form is as it was; the photo is kept as the band photo.",alreadyIn:"Already in your collection:",closeMatch:"(close match)",useThisCigar:"Use this cigar",orKeep:"Or keep filling in a new cigar below.",fromScanHint:"Fields marked \u201Cfrom scan\u201D are suggestions. Check them before saving.",title:"Band scan",showToggle:"Show Scan band when adding a new cigar",entity:"AI Task entity",haDefault:"Home Assistant's default",missing:"{entity} (missing)",needsEntity:"Needs an AI Task entity that accepts images, set up in Home Assistant from an AI integration (Settings \u2192 Devices & services).",entityMissing:"The picked AI Task entity is gone or unavailable. Pick another one.",pickEntity:"Pick which AI Task entity reads bands, or set a preferred one in Settings \u2192 System \u2192 AI.",privacy:"Only when you press Scan band: the band photo goes to the AI service you set up in Home Assistant, which may be a cloud service, and it suggests the brand, line, vitola name, wrapper and country printed on it. Vitola itself ships no AI and sends the photo nowhere else. Nothing is saved until you save the cigar."};var Ls={addPhoto:"Add photo",removePhoto:"Remove photo",uploading:"Uploading\u2026",couldNotRead:"Could not read the photo"};var Es={days:{one:"{count} day",other:"{count} days"},weeks:{one:"{count} week",other:"{count} weeks"},months:{one:"{count} month",other:"{count} months"},years:{one:"{count} year",other:"{count} years"},yearsMonths:"{years} {months}",intoHumidorToday:"into the humidor today",rested:"rested {span}",boxAge:"box {span} old",readySince:"since {date} \xB7 {rested} (goal {goal})",readyOn:"ready on {date}, {left} left \xB7 {rested} of {goal}",unit:"Unit",unitDays:"days",unitWeeks:"weeks",unitMonths:"months"};var As={you:"you",sort:"Sort",sortPriority:"Priority",sortNewest:"Date added",sortBrand:"Brand",emptyTitle:"Nothing on the wishlist",emptyText:"Keep cigars you want to try or buy again here. Add one from its page, from a review you'd buy again, or here. Buying it ticks it off.",addCigar:"Add a cigar",boughtCount:"Bought ({count})",priorityHigh:"High priority",priorityLow:"Low priority",inStock:"{count} in stock",noneInStock:"none in stock",yourAverage:"your average {score}",want:"want {count}",added:"Added {date}",addedBy:"Added {date} by {who}",link:"link",buy:"Buy",note:"Note",notePlaceholder:"Why, or who recommended it",priority:"Priority",productLink:"Product link",howMany:"How many you'd like",optional:"Optional",removeFromWishlist:"Remove from wishlist",boughtOn:"Bought {date}",putBack:"Put back",confirmDelete:"Delete {name} from the wishlist?",cigar:"Cigar *",pickCigar:"Pick a cigar",onWishlistOption:"{name} (on the wishlist)",newCigar:"New cigar\u2026",alreadyOn:"Already on the wishlist; saving changes its entry.",addToWishlist:"Add to wishlist",pickOrNew:"Pick a cigar or add a new one.",newNeedsBrand:"The new cigar needs a brand.",onTheWishlist:"On the wishlist",offerBuyAgain:"You'd buy it again.",wantMore:"Want more of these?"};var Ms={thisAddress:"This address",internalUrl:"Home Assistant's internal URL",externalUrl:"Home Assistant's external URL"};var Rs={deleted:"This review was deleted.",duration:"{minutes} min",from:"From",draw1:"Tight",draw2:"Firm",draw3:"Just right",draw4:"Easy",draw5:"Loose",ashHeld:"held {hold}",smokedBy:"Smoked by {name}",buyAgainYes:"Buy again: yes",buyAgainMaybe:"Buy again: maybe",buyAgainNo:"Buy again: no",buyAgainOther:"Buy again: {value}",autoClosed:"This smoke was left running, so Vitola closed it.",autoClosedLink:"Add how long it lasted",autoClosedAfter:".",strength:"strength {level}",body:"body {level}",strength1:"mild",strength2:"mild\u2013medium",strength3:"medium",strength4:"medium\u2013full",strength5:"full",body1:"light",body2:"light\u2013medium",body3:"medium",body4:"medium\u2013full",body5:"full",thirdFrom:"from {time}",typed:"(typed)",share:"Share as image",withOthers:"with {names}"};var Fs={goneTitle:"Those sticks are gone",goneText:"They were smoked, given away or moved since this link was made. Pick a cigar from your humidors.",autoClosed:"This smoke was still going after {hours} hours, so Vitola closed it. Fill in how many minutes it lasted.",whenWhere:"When and where",started:"Started",minutes:"Minutes",place:"Place",newPlace:"New place\u2026",occasion:"Occasion",occasionPlaceholder:"After dinner",conditions:"Conditions",reading:"Reading\u2026",fillFromHa:"Fill from Home Assistant",byThird:"By third",overall:"Overall",wouldBuyAgain:"Would buy again",favorite:"Favorite",aroma:"Aroma",retrohale:"Retrohale",finish:"Finish",summary:"Summary",photos:"Photos",pairing:"Pairing and prep",drink:"Drink",pairingNotes:"Pairing notes",cut:"Cut",light:"Light",construction:"Construction",draw:"Draw",burn:"Burn",ash:"Ash",ashColor:"Ash color",ashColorPlaceholder:"Light grey",ashHeld:"Ash held",ashHeldPlaceholder:"1 inch",wrapper:"Wrapper",wrapperPlaceholder:"Oily, no cracks",draw1:"Tight",draw2:"Firm",draw3:"Right",draw4:"Easy",draw5:"Loose",drinkCoffee:"Coffee",drinkEspresso:"Espresso",drinkWhisky:"Whisky",drinkBourbon:"Bourbon",drinkRum:"Rum",drinkCognac:"Cognac",drinkPort:"Port",drinkBeer:"Beer",drinkWine:"Wine",drinkTea:"Tea",drinkWater:"Water",drinkSoda:"Soda",saveEveryone:"Save for everyone",saveTakeStock:"Save and take from stock",saveReview:"Save review",partOf:"Part of {title}: place, time and conditions are filled from it.",smokingWithOthers:"Smoking with others\u2026",with:"With",justMe:"Just me",withHint:"Place, time and conditions below are entered once for everyone. Household members add their own scores; for a guest you can jot theirs.",alreadyTaken:"Already taken out of stock.",notFromYourHumidors:"Not from your humidors; stock is not changed.",goneShort:"Those sticks are gone. Go back and pick another.",holdingNote:"{where} \xB7 one stick comes out of stock when you save.",whatSmoking:"What are you smoking?",pickCigar:"Pick a cigar",fromMyHumidors:"From my humidors",notFromMyHumidors:"Not from my humidors",newCigar:"New cigar\u2026",oneStickOut:"One stick comes out of stock when you save.",stockUnchanged:"Stock is not changed.",smokeGoing:"You have a smoke going: {cigar}.",openIt:"Open it",lightingNow:"Lighting it now?",startSmoke:"Start smoke",errPick:"Pick what you're smoking.",errBrand:"The new cigar needs a brand.",errScore:"The score goes from 0 to {scale}.",errWhen:"When did you light it?",noPlace:"Pick a place to fill these from Home Assistant.",weatherBefore:"Weather data by ",weatherAfter:" (CC BY 4.0).",indoorsAway:"Indoors away from home nothing is filled in; type what you know.",turnOnWeather:`Turn on "Weather away from home" in Vitola's settings to fill this in from Open-Meteo, or type what you know.`,addCoordinates:"Add coordinates to {place} to fill in the weather, or type what you know.",noOpenMeteo:"Open-Meteo had no weather for that time; type what you know.",linkSensors:"Link sensors to {place} to fill these in.",linkSensorsOutdoor:"Link sensors to {place}, or pick a weather entity in settings, to fill these in.",recorderOff:"The recorder is off, so only a smoke happening now can be filled.",confirmDelete:"Delete this review and its photos? The stick stays smoked.",tapHint:"Tap a flavor once, twice or three times for how strong it is.",strength:"Strength",body:"Body",notes:"Notes",strength1:"Mild",strength2:"Mild\u2013med",strength3:"Medium",strength4:"Med\u2013full",strength5:"Full",body1:"Light",body2:"Light\u2013med",body3:"Medium",body4:"Med\u2013full",body5:"Full"};var Ns={emptyTitle:"No smokes yet",emptyText:"Log a smoke from a stick in your humidor, or one you had somewhere else.",logSmoke:"Log a smoke",search:"Search cigars, notes, drinks",allPlaces:"All places",anyScore:"Any score",newest:"Newest",best:"Best",favorites:"Favorites",smokes:{one:"{count} smoke",other:"{count} smokes"},average:"average {score}",withLabel:"With",withAnyone:"With anyone"};var Os={elapsedMin:"{minutes} min",elapsedHours:"{hours} h {minutes} min",confirmCancel:"Cancel this smoke? Nothing is saved to the journal.",confirmCancelStock:"Cancel this smoke? Nothing is saved to the journal. The stick goes back in the humidor.",overTitle:"This smoke is over",overText:"It was finished or cancelled, maybe on another device.",toJournal:"Go to the journal",clockLabel:"Time since it was lit",since:"since {time}",lit:"Lit {time}",change:"Change",finish:"Finish",notesAsYouGo:"Notes as you go",photos:"Photos",footnote:"Finish saves it to the journal straight away and opens the review for the rest. Left running, it is closed after {hours} hours.",cancelSmoke:"Cancel smoke",litAt:"Lit at",place:"Place"};var Ds={someone:"Someone",you:"{name} (you)",guest:"Guest",namesAnd:"{first} and {last}",atPlace:"At {place}",titleDefault:"Smoking with others, {when}",with:"With {names}",errWho:"Say who it is.",errWhoN:"Person {n}: say who it is.",errName:"Type the guest's name.",errNameN:"Person {n}: type the guest's name.",errScore:"The score goes from 0 to {scale}.",errScoreN:"Person {n}: the score goes from 0 to {scale}.",addPerson:"+ Add a person",who:"Who",whoPick:"Who?",household:"Household",guests:"Guests",newGuest:"New guest\u2026",removePerson:"Remove this person",guestNamePlaceholder:"Guest's name",whatSmoked:"What they smoked",addThemselves:"They'll add their smoke themselves",broughtOwn:"Brought their own",fromHumidorsGiven:"From my humidors (given to them)",fromHumidors:"From my humidors",notFromHumidors:"Not from my humidors",whatSmokedOptional:"What they smoked (optional)",stickGiven:"One stick leaves stock as given to them.",stickMember:"One stick leaves stock; they add their scores and notes.",score:"Score",theirScore:"Their score",verdictOptional:"Their verdict, in a line (optional)",verdict:"Their verdict, in a line",deleted:"This gathering was deleted.",title:"Title",titlePlaceholder:"Friday on the veranda",started:"Started",place:"Place",notes:"Notes",followHint:"Each smoke here that still has the old place or time follows a change; ones changed on their own keep theirs.",photos:"Photos",whoWasThere:"Who was there",addPeople:"Add people",smokes:{one:"{count} smoke",other:"{count} smokes"},noSmokeYet:"no smoke yet",reviewStays:"Their review stays in the journal, no longer part of this gathering.",cigarNotNoted:"cigar not noted",cigarNotNotedCap:"Cigar not noted",fromMyHumidor:"from my humidor",broughtOwnLower:"brought their own",stickStays:"The stick stays given away to them.",confirmRemove:"Take {who} off this gathering?",errWhen:"When was it?",confirmDelete:"Delete this gathering and its photos? Everyone's reviews stay in the journal, and given-away sticks stay given away.",addMySmoke:"Add my smoke",sticks:"Sticks",hasntAdded:"Hasn't added a smoke yet.",noHouseholdSmokes:"No household smokes yet.",guestsHint:"Their verdicts as jotted down; not reviews, and not in any average.",compared:"{cigar}, compared",intensity:"{n} of 3",notNoted:"not noted",noFlavors:"No flavors noted yet.",guestsIntro:"Names of people you smoked with, so you can pick them again. Names only: they stay on this Home Assistant and are never sent anywhere.",guestsNone:'None yet. Add one with "Smoking with others" when you log a smoke.',times:{one:"{count} time",other:"{count} times"},name:"Name",rename:"Rename",samePersonAs:"Same person as",samePersonAsPick:"Same person as\u2026",merge:"Merge",confirmForget:"Forget {name}? The name goes from every gathering and give-away; the sticks stay recorded as an unnamed guest.",forgetName:"Forget name"};var Bs={timeShort:"Under 45 min",timeHour:"About an hour",timeLong:"90 min or more",strengthMild:"Mild",strengthMildMedium:"Mild\u2013med",strengthMedium:"Medium",strengthMediumFull:"Med\u2013full",strengthFull:"Full",prefLiked:"Something I like",prefNew:"Something new",howLong:"How long do you have?",strength:"Strength",humidors:"Humidors",mood:"In the mood for",readyOnly:"Only ready to smoke",readyHint:"Sticks without a rest goal count as ready.",includeLast:"Include last sticks",includeLastHint:"A cigar you have only one of.",clear:"Clear answers",surprise:"Surprise me",looking:"Looking\u2026",surprisePick:"Surprise pick",fit:{one:"1 cigar fits",other:"{count} cigars fit"},ofTotal:"of {total}",anotherSurprise:"Another surprise",startOver:"Start over",another:"Another",nothingInStock:"Nothing in stock to pick from.",addPurchase:"Add purchase",drop:"Drop \u201C{text}\u201D",sticksLeft:{one:"{count} stick left",other:"{count} sticks left"},here:"({count} here)",lastSmoked:"last smoked {date}",cigarPage:"Cigar page",smokeThis:"Smoke this"};var js={inHumidor:"In the humidor",outsideShelf:"Outside any shelf",shelfScope:"Shelf {shelf}",wholeHumidor:"Whole humidor",today:"today",actionSmoked:"Smoked",actionGivenAway:"Given away",actionMoved:"Moved",actionWrittenOff:"Lost or damaged",actionMovedHere:"Moved here",actionStillHere:"Still here",actionQuantity:"Bought more",reasonLost:"Lost",reasonDamaged:"Damaged",reasonUnknown:"Unknown",reasonLostInline:"lost",reasonDamagedInline:"damaged",reasonUnknownInline:"unknown",pastCounts:"Past counts",found:"found",rowsChecked:{one:"{count} row checked",other:"{count} rows checked"},openSince:"Count open since {ago}",lastCounted:"Last counted {ago}",lastCountedShelf:"Last counted {ago} ({shelf})",neverCounted:"Never counted",resumeCount:"Resume count",count:"Count",startIntro:"Count what's really there, shelf by shelf. Nothing changes until you apply it.",openProgress:"{done} of {total} counted",openNotice:"A count is open ({scope}, started {ago}).",resume:"Resume",noCounts:"No counts yet.",undone:"Undone",offChip:"{count} off",allMatched:"All matched",undoCount:"Undo this count",undoConfirm:"Undo this count? Every stick it changed goes back to how it was before.",movedInThisCount:"{count} moved here in this count",partSmoked:"{sticks} smoked without a review",partSmokedOn:"{sticks} smoked without a review, {on}",partGivenAway:"{sticks} given away",partGivenAwayTo:"{sticks} given away to {to}",partWrittenOff:"{sticks} written off ({reason})",partMoved:"{sticks} moved to {where}",anotherHumidor:"another humidor",partMovedHere:"{sticks} moved here from {where}",elsewhere:"elsewhere",partStillHereSmoked:"{sticks} still here, no longer smoked",partStillHereGivenAway:"{sticks} still here, no longer given away",partStillHereWrittenOff:"{sticks} still here, no longer lost or damaged",partStillHere:"{sticks} still here, no longer ",partQuantity:"{sticks} more than the purchase said; quantity raised",backToHumidors:"Back to humidors",finished:"This count is finished.",humidorGone:"The humidor of this count is gone.",discard:"Discard count",discardConfirm:"Discard this count? Nothing in stock has changed.",leaveForLater:"Leave for later",changedTitle:"Stock changed since you started",changedText:"These were smoked, moved or added while the count was open. Count them again before applying.",countAgain:"Count these again",stepOf:"{n} of {total}",rowsCounted:"{done} of {total} rows counted",nothingListed:"Vitola lists nothing here. Anything you find, add below.",allCorrect:"All correct here",addFound:"Add a found cigar",next:"Next",review:"Review",expected:"expected {expected}",correct:"Correct",counted:"Counted",oneFewer:"One fewer",oneMore:"One more",findCigar:"Find a cigar",elsewhereCount:"{count} elsewhere",noneInStock:"none in stock",notInVitola:"Not in Vitola?",addPurchase:"Add purchase",putItOn:"\u2014 put it on {spot}; the count will ask for it again.",started:"started {ago}",rowsTotal:{one:"{count} rows",other:"{count} rows"},differences:{one:"{count} difference",other:"{count} differences"},uncounted:{one:"{count} row isn't counted yet.",other:"{count} rows aren't counted yet."},goThere:"Go there",everythingMatches:"Everything matches",matchesText:"Vitola agrees with your hand count. Saving records the count.",explainedTitle:"Explained by moves in this count",movedHere:"{count} moved here",applyCount:"Apply count",saveCount:"Save count",expectedCounted:"expected {expected}, counted {counted}",missing:"{count} missing",extra:"{count} extra",whatHappened:"What happened to them?",whereFrom:"Where did they come from?",reasonsCover:"Reasons cover {total} of {count}.",split:"Split over another reason",sticksLabel:"Sticks",stickUnit:{one:"stick",other:"sticks"},smokedOn:"Smoked on (optional)",smokedNote:"Counts as smoked; no review is made.",givenTo:"To (optional)",givenOn:"On (optional)",noticedOn:"Noticed on (optional)",writtenOffNote:"Written off: still bought and paid for, never counted as smoked.",purchase:"Purchase",quantityNote:"Its quantity goes up. The total paid stays, so the price per stick falls.",bought:"{count} bought",inThisCount:"{where} (in this count)",movedTo:"Moved to",pickWhere:"Pick where",countThereToo:"Count them there too; that row needs no reason then.",there:"{count} there",noStockElsewhere:'This cigar has no stock anywhere else. Pick "Still here" or "Bought more".',cameFrom:"Came from",shortInCount:"{spot} ({count} short in this count)",noTakeBack:"No stick of this cigar is marked smoked, given away or written off that could be taken back.",markedAs:"It was marked as",takeBackOption:"{label} ({count})",pickOne:"Pick one.",reviewStays:"A smoke that has a review stays smoked.",doneApplied:"Count applied",doneSaved:"Count saved",doneFixed:{one:"{rows}, {count} difference put right.",other:"{rows}, {count} differences put right."},doneMatched:"{rows}, everything matched.",doneMatches:"{name} now matches your hand count."};var Vs={scale100:"100 points",scale10:"10 points",scale5:"5 stars",importUndoConfirm:"Remove everything this import added?",importTitle:"Import",importFrom:"From My Humidor",importText:"Adds cigars, stock and reviews from a My Humidor backup. Nothing already in Vitola is overwritten.",importCounts:"{cigars} cigars, {sticks} sticks, {reviews} reviews",undone:"Undone",undo:"Undo",scoreTitle:"Score",scoreText:"Changing the scale converts every score; nothing is lost.",restTitle:"Rest after shipping",restGoal:"Default rest goal",restText:'New purchases get this rest goal unless their cigar has its own. Each purchase shows fresh, resting or ready, and Home Assistant gets a "ready to smoke" event when the goal is reached.',weatherHomeTitle:"Weather at home",weatherEntity:"Weather entity",weatherHomeText:"Used for outdoor smokes at home: temperature, humidity, wind, gusts and the weather at the time.",weatherAwayTitle:"Weather away from home",weatherAwayCheck:"Look up the weather for outdoor smokes away from home",weatherAwayText:"Sends the place's coordinates (rounded to about 1 km) and the time of the smoke to Open-Meteo (open-meteo.com), a free weather service, which returns the temperature, humidity, wind and weather for that hour. Only for away places with coordinates; nothing is sent while this is off. Weather data by Open-Meteo.com, CC BY 4.0.",calendarTitle:"Calendar",calendarCheck:"Show smokes on the Vitola calendar",calendarText:"The Vitola calendar always shows when purchases are ready to smoke and when humidification is due. With this on, it also shows each smoke from the journal, with its score. Anyone who can see the calendar sees them.",labelsTitle:"Labels and tags",open:"Open",labelsText:"Print QR labels for humidors, shelves and boxes, and link Home Assistant's NFC tags to them.",placesTitle:"Places",addPlace:"Add place",placeSensors:{one:"{count} sensor",other:"{count} sensors"},placeHome:"home",placeAway:"away",exportTitle:"Export",exportText:"Everything as one zip (to keep or move to another Home Assistant), or as spreadsheets.",exportZip:"Everything with photos",exportNoPhotos:"Without photos",exportStock:"Stock (CSV)",exportJournal:"Journal (CSV)",printList:"Print list",flavorsTitle:"Your flavors",flavorsText:'Added to the flavor wheel under "Yours".',removeFlavor:"Remove {tag}",flavorPlaceholder:"e.g. barnyard"};var Ws={noneLeft:"None left",alreadyStock:"{cigar} already has sticks in Vitola",alreadyReview:"A review of this cigar on the same day is already in Vitola",fillShape:"shape {value}",fillVitolaName:"vitola name {value}",fillLength:"length {value}",fillRing:"ring {value}",fillStrength:"strength {value}",fillPhoto:"a photo",fillCapacity:"capacity {value}",fillsIn:"Fills in: {list}",nothingChanges:"Nothing on it changes.",sending:"Sending the backup\u2026 {pct}%",pickTitle:"Pick the backup",pickBefore:"In My Humidor, make a backup with photos and save it to Files. Then pick",pickAll:"all",pickMiddle:"its files here: the metadata file and every chunk file",pickAfter:", or a zip of them.",pickNote:"Nothing is saved until you check the preview and press Import. Cigars, reviews and humidors already in Vitola are never overwritten: only fields that are empty get filled in.",chooseFiles:"Choose files",humidorsTitle:"Humidors",humidorsText:"Each My Humidor box is its own humidor. Send it to a new one or to one you already have.",boxSize:{one:"{count} sticks",other:"{count} sticks"},goesTo:"Goes to",newHumidor:"New humidor \u201C{name}\u201D",shelf:"Shelf",noShelf:"No shelf",cigarsTitle:"Cigars",cigarsText:"My Humidor keeps the name as one text. Check the brand and line, or pick the cigar if it is already in Vitola.",cigar:"Cigar",newCigar:"New cigar",brand:"Brand",line:"Line",vitolaName:"Vitola name",shape:"Shape",ring:"ring {value}",tickSome:"Tick some stock or smokes below.",stockTitle:"Stock",rows:{one:"{count} rows",other:"{count} rows"},stockText:"The count is what is left now; My Humidor doesn't keep how many were bought. Prices are per stick.",currency:"Currency",restGoal:"rest goal {goal}",photo:"photo",smokesTitle:"Smokes",reviewsCount:{one:"{count} reviews",other:"{count} reviews"},smokesText:"Scores move from 5 stars to 100 points. The other ratings are kept as text in the summary.",adds:"Adds {cigars}, {purchases} ({sticks}) and {reviews}.",newCigars:{one:"{count} new cigar",other:"{count} new cigars"},purchases:{one:"{count} purchase",other:"{count} purchases"},reviews:{one:"{count} review",other:"{count} reviews"},undoHint:"You can undo it from Settings until any of it is used.",importing:"Importing\u2026",import:"Import",needBrand:"Every new cigar needs a brand.",imported:"Imported",humidors:{one:"{count} humidor",other:"{count} humidors"},cigars:{one:"{count} cigar",other:"{count} cigars"},sticksAll:{one:"{count} sticks",other:"{count} sticks"},photos:{one:"{count} photo",other:"{count} photos"},done:"{cigars}, {purchases} ({sticks}), {reviews} and {photos}",fieldsFilled:{one:"; {count} empty field filled",other:"; {count} empty fields filled"},photosSkipped:{one:"{count} photo could not be read and was left out.",other:"{count} photos could not be read and were left out."},undoImport:"Undo import",goToHumidors:"Go to humidors"};var zs={sizeSmall:"Small 40\xD725 mm",sizeMedium:"Medium 60\xD735 mm",sizeLarge:"Large 90\xD750 mm",styleApp:"Home Assistant app",styleWeb:"Web address",tagsError:"Couldn't read Home Assistant's tags: {error}",printTitle:"Vitola labels",copyFailed:"Couldn't copy; select the link and copy it by hand.",qrTitle:"QR labels",qrText:"Stick a label on a humidor, a shelf or a box. Scanning it with a phone opens that place in Vitola; it never changes your stock. A label holds only a link (no password, no token), and opening it still needs your Home Assistant login.",codeOpens:"The code opens",appText:"The Home Assistant app on the phone, at home or away. Works on iPhone and Android wherever the app is set up (with several servers, the app asks which). A phone without the app can't open it.",address:"Address",webText:"Opens in any browser or camera app, but only where that address works: an address inside your home only at home. Use the external URL (or the app) for labels you scan away from home.",size:"Size",whatToLabel:"What to label",none:"None",all:"All",addHumidorFirst:"Add a humidor first.",count:{one:"{count} label",other:"{count} labels"},print:"Print",previewText:"Tap a label to see it large, save it as an image or copy its link. Print uses the browser's print dialog; cut along the dashed lines.",theHumidor:"The humidor",shelf:"Shelf: {shelf}",box:"Box: {name}",cigar:"Cigar: {name}",deletedWord:"deleted",deleted:"(deleted)",thisCodeOpens:"This code opens:",saveImage:"Save image",copied:"Copied",copyLink:"Copy link",nfcWrite:"The link can also be written onto an NFC tag with any NFC writer app.",nfcTitle:"NFC tags",noTagIntegration:"Home Assistant's Tags integration isn't loaded here, so NFC tags can't be linked. It comes with Home Assistant's default setup.",nfcText:"Write a tag with the Home Assistant app (Settings \u2192 Tags \u2192 Add tag \u2192 Write), then link it here. When it is scanned, Vitola fires \u201CTag scanned\u201D on its Activity event (for automations) and, if you leave it on, sends the phone that scanned it a notification that opens the page. A scan alone never opens a page: that's up to the phone, see the README.",loadingTags:"Loading tags\u2026",noTags:"No tags yet.",notLinked:"Not linked",notify:"Send the phone that scans it a notification that opens the page"};var Us={name:"Name *",namePlaceholder:"Veranda",atHome:"At home",sensors:"Sensors",sensorsText:"Read for the time of each smoke here.",sensorsIndoor:"Indoors only these are used.",sensorsOutdoor:"Outdoors these take precedence over the weather entity set in Vitola's settings.",location:"Location",locationText:`Optional. With "Weather away from home" turned on in Vitola's settings, outdoor smokes here get the weather from Open-Meteo for these coordinates. In a map app, press and hold the spot to copy them.`,latitude:"Latitude",longitude:"Longitude",notes:"Notes",usedBy:{one:"{count} reviews were smoked here",other:"{count} reviews were smoked here"},add:"Add place",needName:"Give it a name.",deleteConfirm:"Delete {name}?"};var Gs={tapColumn:"Tap a column to see it",tapPoint:"Tap a point to see it",tapDot:"Tap a dot to see it",tapDotValue:"Tap a dot to see it; further up and left is better value",period12m:"Last 12 months",periodYear:"This year",periodAll:"All time",groupBrand:"Brand",groupCountry:"Country",groupWrapper:"Wrapper",groupStrength:"Strength",groupShape:"Shape",rest0Short:"<1m",rest1Short:"1\u20133m",rest2Short:"3\u20136m",rest3Short:"6\u201312m",rest4Short:"1\u20132y",rest5Short:"2y+",rest0:"< 1 month",rest1:"1\u20133 months",rest2:"3\u20136 months",rest3:"6\u201312 months",rest4:"1\u20132 years",rest5:"2+ years",years:"{count} years",months:"{count} months",weeks:"{count} weeks",days:{one:"{count} day",other:"{count} days"},daysShort:"{count} d",smokes:{one:"{count} smoke",other:"{count} smokes"},readout:"{when}: {value}",nothingYet:"Nothing yet.",showFewer:"Show fewer",showAll:"Show all {count}",emptyTitle:"Nothing to count yet",emptyText:"Stats fill in as you add purchases and log smokes.",goToHumidors:"Go to humidors",currency:"Currency",collection:"Collection",collectionSub:"In your humidors now, at purchase price",tileSticks:"Sticks",tileCigars:"Cigars",tileValue:"Value",tileValueSticks:"Value, {sticks}",unpricedSticks:{one:"{count} stick without a price.",other:"{count} sticks without a price."},valueIn:"Value ({currency})",noSticks:"No sticks in your humidors.",noScores:"no scores",average:"average {score}",smoking:"Smoking",tileSmokes:"Smokes",tileAverageScore:"Average score",tileFromHumidors:"From your humidors",tileElsewhere:"Elsewhere",smokesPerMonth:"Smokes per month",smokesPerYear:"Smokes per year",scorePerMonth:"Average score per month",scorePerYear:"Average score per year",places:"Places",removedPlace:"Removed place",noPlace:"No place",indoorOutdoor:"Indoor or outdoor",pairings:"Pairings",noSmokes:"No smokes in this period.",taste:"Taste",flavorsTitle:"Flavors you noted most",flavorsSub:"In {smokes} with flavors",noFlavors:"No flavors noted in this period.",scoreBy:"Average score by",noScored:"No scored smokes in this period.",money:"Money",atPurchasePrice:"At purchase price",atPurchasePriceIn:"At purchase price, in {currency}",tileSpent:"Spent",tileSticksBought:"Sticks bought",tilePerStick:"Per stick",spendPerMonth:"Spend per month",spendPerYear:"Spend per year",noPriced:"No priced purchases in this period.",unpricedPurchases:{one:"{count} purchase without a price left out.",other:"{count} purchases without a price left out."},bestValue:"Best value",bestValueSub:"Average score against price per stick; the list is ranked by score for the money.",bestDot:"{cigar}: {score} at {price}",bestValueEmpty:"Score a smoke of a cigar you paid for to see it here.",noScoredSmokes:"no scored smokes",averageFrom:"average {score} from {smokes}",aging:"Aging",restedTitle:"How long your sticks have rested",median:"Half have rested {median} or more; the oldest {oldest}.",scoreByRest:"Score by rest when smoked",scoreByRestSub:"Smokes from your humidors, by how long the stick had rested",eachSmoke:"Each smoke: score against days rested",afterDays:"{cigar}: {score} after {days}",noScoredFromHumidors:"No scored smokes from your humidors in this period."};var qs={title:"Restore from a Vitola zip",restored:"Restored {when}.",restoredFrom:"Restored {when} from an export made {exported}.",restoredBy:"Restored {when} by Vitola {version}.",restoredFromBy:"Restored {when} from an export made {exported} by Vitola {version}.",notEmpty:"Restore only goes into an empty Vitola, so nothing here is overwritten. This one has {reasons}. On a new Home Assistant it is empty until you add something; to start over, delete those first.",pickText:"Bring back a zip made by Export: moving to a new Home Assistant, or starting over. You see what's in it before anything is saved, and then everything goes in at once, or nothing.",pickZip:"Pick the zip",migrated:"Made by an older Vitola (schema {schema}); it is brought up to date on the way in.",smokesClosed:{one:"{count} smoke still going when the zip was made will be saved as a review, closed the way Vitola closes one left running.",other:"{count} smokes still going when the zip was made will be saved as reviews, closed the way Vitola closes one left running."},photosDropped:{one:"{count} photo isn't in the zip (an export without photos?), so it is left out.",other:"{count} photos aren't in the zip (an export without photos?), so they are left out."},thumbnailsMade:{one:"{count} missing thumbnail will be made again.",other:"{count} missing thumbnails will be made again."},filesIgnored:{one:"{count} file in the zip belong to nothing and are skipped.",other:"{count} files in the zip belong to nothing and are skipped."},photosAttached:{one:"{count} receipt or box photo that an older Vitola left loose will be kept with its purchase.",other:"{count} receipt or box photos that an older Vitola left loose will be kept with their purchases."},linkCleared:"{link} is cleared.",settingsLinkGone:"{link}: the link is kept and shows as gone until you link the tag again.",exported:"Exported {when}.",exportedBy:"Exported {when} by Vitola {version}.",anExport:"An export.",anExportBy:"An export by Vitola {version}.",sticksInStock:{one:"{count} sticks in stock",other:"{count} sticks in stock"},yourSettings:"your settings",notFoundTitle:"Not found here, check them",notFoundText:"These sensors and entities are kept as they were, but this Home Assistant has none by that name. Pick the right ones afterwards.",peopleTitle:"People from the other Home Assistant",peopleText:"Reviews and records made by users who aren't on this Home Assistant show as by an unknown person. Tick the ones that were you to make them yours.",personWasMe:{one:"Person {n} with {count} record was me",other:"Person {n} with {count} records was me"},thePersonWasMe:{one:"The person with {count} record was me",other:"The person with {count} records was me"},noUndo:"Nothing is saved until you press Restore. There's no undo: to go back, start over with an empty Vitola.",restoring:"Restoring\u2026",restore:"Restore",sending:"Sending the zip\u2026 {pct}%",checking:"Checking every record and photo\u2026",refused:"This zip can't be restored. Nothing was saved.",pickAnother:"Pick another zip",done:"Restored. Everything from the zip is in Vitola now."};var Ks={groupingLocation:"Where it is",groupingBrand:"By brand",groupingMenu:"Menu",helpLocation:"By humidor, shelf and compartment: a list for the humidor door.",helpBrand:"Every cigar by brand, wherever it sits: a collector's master list.",helpMenu:"Brand, cigar, size, strength and your score, to hand to a guest. No prices, counts or places.",titleLocation:"What's in the humidor",titleBrand:"Collection",titleMenu:"Cigar menu",colCigar:"Cigar",colSize:"Size",colWrapper:"Wrapper",colStrength:"Strength",colCount:"Count",colLocation:"Location",colDateIn:"In since",colRested:"Rested",colPrice:"Per stick",colScore:"My score",style:"Style",humidors:"Humidors",columns:"Columns",thumbnails:"Thumbnails",prices:"Prices (per stick, and the value in the totals)",heading:"Heading",title:"Title",dateLine:"Today's date under the title",print:"Print",shareFile:"Share file\u2026",saveFile:"Save as file",appIos:"The Home Assistant app can't print. Share or save the file and open it in Safari (or Files) to print it or save it as a PDF; or open Vitola in your phone's browser and print from there.",appAndroid:"The Home Assistant app can't print. Save the file and open it in Chrome to print it or save it as a PDF; or open Vitola in your phone's browser and print from there.",browserHint:"Your browser's print dialog can also save it as a PDF; pick A4 or Letter there.",madeHere:"Made on this device; Vitola sends it nowhere.",preview:"Print preview",noShelf:"No shelf",otherBrand:"Other",cigarKinds:{one:"{count} cigar",other:"{count} cigars"},noPrices:"No prices",unpriced:{one:"{count} stick without a price",other:"{count} sticks without a price"},empty:"Nothing in stock.",restedYears:{one:"{count} year",other:"{count} years"},restedMonths:{one:"{count} month",other:"{count} months"},restedWeeks:{one:"{count} week",other:"{count} weeks"},restedDays:{one:"{count} day",other:"{count} days"}};var Ys={shapeSquare:"Square",shapeStory:"Tall (story)",styleLight:"Light",styleDark:"Dark",weatherPartlycloudy:"Partly cloudy",weatherClearNight:"Clear night",weatherLightningRainy:"Thunderstorm",weatherSnowyRainy:"Sleet",weatherWindy:"Windy",weatherWindyVariant:"Windy, cloudy",smokedBy:"Smoked by {name}",averageOf:"average of {count}",strength:"{strength} strength",pairing:"With {drink}",imageFailed:"Could not make the image",photoFailed:"The photo couldn't be loaded, so the card is laid out without it.",shareFailed:"Sharing didn't work here ({error}). Save the image instead.",reviewDeleted:"This review was deleted.",cigarDeleted:"This cigar was deleted.",previewAlt:"The image that will be shared",making:"Making the image\u2026",share:"Share\u2026",saveImage:"Save image",madeHere:"Made on this device; Vitola sends it nowhere.",holdToSave:"You can also press and hold the picture above to save it to Photos.",shape:"Shape",style:"Style",photo:"Photo",usePhoto:"Use this photo",noPhoto:"No photo",alsoShow:"Also show",alsoShowHelp:"Off unless you tick them: this picture leaves your home.",where:"Where",weather:"Weather",smoker:"Who smoked it",nothingToAdd:"Nothing else to add for this smoke.",never:"Never on the card: coordinates, humidor names, prices, stores, and notes other than the summary."};var Js={addPurchase:"Add purchase",editPurchase:"Edit purchase",editHumidor:"Edit humidor",addHumidor:"Add humidor",editCigar:"Edit cigar",climate:"Climate",addToWishlist:"Add to wishlist",settings:"Settings",import:"Import from My Humidor",editPlace:"Edit place",addPlace:"Add place",review:"Review",editReview:"Edit review",logSmoke:"Log a smoke",pick:"What should I smoke?",smoke:"Smoke",print:"Print list",share:"Share as image",humidor:"Humidor",box:"Box",labels:"Labels and tags",count:"Stock count",countHistory:"Past counts",gathering:"Smoking with others",editGathering:"Edit gathering",addCigar:"Add a cigar",reviewDeleted:"This review was deleted.",photoTooLarge:"The photo is too large"};var Qs={humidors:"Humidors",journal:"Journal",wishlist:"Wishlist",stats:"Stats",settings:"Settings"};var Zs={settingsTitle:"Place from my location",settingsCheck:"Suggest where I smoke from my location",settingsText:"When you start or log a smoke, Vitola reads where your person was at that time from Home Assistant's history and suggests the saved place you were at (within 300 m), or a home place when you were home. It needs a person linked to your user with a phone that reports its location. Nothing leaves your Home Assistant, and only the place you keep is saved.",fromLocation:"From your location",useMyLocation:"Use my location",noLocation:"Home Assistant has no location for you right now."};var Xs={common:vs,enum:_s,flavor:bs,humidors:ys,humidorForm:ks,climate:ws,calibration:$s,door:xs,box:Ss,card:Ts,cigar:Cs,cigarForm:Is,purchase:Hs,bandScan:Ps,photos:Ls,aging:Es,wishlist:As,links:Ms,review:Rs,reviewForm:Fs,journal:Ns,smoke:Os,gathering:Ds,pick:Bs,count:js,settings:Vs,importer:Ws,labels:zs,place:Us,stats:Gs,restore:qs,print:Ks,share:Ys,panel:Js,nav:Qs,where:Zs};var et={};function $i(a,s){et[a]={...et[a],...s}}var rn="__vitolaLanguage",sn=globalThis,en=new Map,Cl=a=>{let s=en.get(a);return s||en.set(a,s=new Intl.PluralRules(a)),s},nn=()=>{let a=sn[rn]??"en";return et[a]?a:"en"};function Il(a){let s=(a||"en").toLowerCase().replace("_","-");if(et[s])return s;let e=s.split("-")[0];return et[e]?e:"en"}function xi(a){Hl(a?.locale?.language||a?.language)}function Hl(a){sn[rn]=Il(a)}var ze=()=>nn();function tn(a,s){let e=s.indexOf(".");if(!(e<0))return et[a]?.[s.slice(0,e)]?.[s.slice(e+1)]}function Pl(a,s){return s?a.replace(/\{(\w+)\}/g,(e,t)=>{let r=s[t];return r==null?e:String(r)}):a}function Ot(a,s){let e=nn(),t=tn(e,a),r=e;if(t===void 0&&e!=="en"&&(t=tn("en",a),r="en"),t!==void 0){if(typeof t!="string"){let n=Number(s?.count??0),o=Cl(r).select(n);t=t[o]??t.other}return Pl(t,s)}}function i(a,s){return Ot(a,s)??a}var tt=a=>a?a.replace(/_/g," ").replace(/^\w/,s=>s.toUpperCase()):"";function T(a,s){return s==null||s===""?"":Ot(`enum.${a}.${s}`)??tt(String(s))}var ce=a=>Ot(`flavor.${a}`)??a,Si=a=>Ot(`flavor.group_${a}`)??tt(a.split("_").join(" / "));var Ti={},Ci={};function an(a,s,e){Ti[a]={...Ti[a],...s},Ci[a]={...Ci[a],...e}}function Ii(a,s){let e=s.indexOf(".");return e<0?Ti[a]?.[s]:Ci[a]?.[s.slice(0,e)]?.[s.slice(e+1)]}var Ll=a=>!!a&&typeof a=="object"&&typeof a.key=="string";function Hi(a){if(a==null)return"";if(Ll(a))return Pi(a);if(typeof a=="object"&&Array.isArray(a.items)){let s=a;return s.items.map(Hi).join(s.sep??"; ")}return String(a)}function Pi(a){let s=Ii(ze(),a.key)??Ii("en",a.key);if(s===void 0)return a.key;a.key.includes(".")||(s=s.replace(/\.$/,""));let e=a.params??{};return s.replace(/\{(\w+)\}/g,(t,r)=>r in e?Hi(e[r]):t)}function y(a){if(a&&typeof a=="object"){let s=a;if(s.translation_domain==="vitola"&&s.translation_key&&Ii("en",s.translation_key)!==void 0)return Pi({key:s.translation_key,params:s.translation_placeholders});if("message"in s)return String(s.message)}return String(a)}var he=a=>Hi(a);var on={save:"Spara",cancel:"Avbryt",delete:"Ta bort",edit:"\xC4ndra",add:"L\xE4gg till",back:"Tillbaka",close:"St\xE4ng",remove:"Ta bort",done:"Klar",retry:"F\xF6rs\xF6k igen",loading:"Laddar\u2026",saving:"Sparar\u2026",yes:"Ja",no:"Nej",none:"Ingen",notSet:"Inte angivet",unknownCigar:"Ok\xE4nd cigarr",sticks:{one:"{count} cigarr",other:"{count} cigarrer"},cigars:{one:"{count} cigarr",other:"{count} cigarrer"},ring:"ringm\xE5tt {gauge}",restingYears:"lagrad {count} \xE5r",restingMonths:"lagrad {count} m\xE5nader",restingWeeks:"lagrad {count} veckor",restingDays:{one:"lagrad 1 dag",other:"lagrad {count} dagar"},restingToday:"lagras sedan i dag",boxPressed:"boxpressad",thirdFirst:"F\xF6rsta tredjedelen",thirdSecond:"Andra tredjedelen",thirdFinal:"Sista tredjedelen",goneAllHumidors:"Alla humidorer",goneJournal:"R\xF6kdagbok",conditionTemperature:"Temperatur",conditionHumidity:"Luftfuktighet",conditionDewPoint:"Daggpunkt",conditionWindSpeed:"Vind",conditionWindGust:"Byar",conditionCondition:"V\xE4der",conditionPm25:"PM2.5",conditionVoc:"VOC",conditionCo2:"CO\u2082",conditionHumidorHumidity7d:"Humidorn, 7 dagar innan"};var ln={"shape.cigarillo":"Cigarill","shape.robusto":"Robusto","shape.toro":"Toro","shape.corona":"Corona","shape.petit_corona":"Petit corona","shape.corona_gorda":"Corona gorda","shape.churchill":"Churchill","shape.double_corona":"Double corona","shape.lancero":"Lancero","shape.lonsdale":"Lonsdale","shape.panatela":"Panatela","shape.gordo":"Gordo","shape.rothschild":"Rothschild","shape.belicoso":"Belicoso","shape.torpedo":"Torpedo","shape.pyramid":"Pyramid","shape.perfecto":"Perfecto","shape.salomon":"Salomon","shape.figurado":"Figurado","shape.culebra":"Culebra","shape.cheroot":"Cheroot","shape.other":"Annat","cap.triple_cap":"Trippelhuvud","cap.pigtail":"Grisknorr","cap.flag":"Flagga","cap.sweet_tip":"S\xF6tat huvud","strength.mild":"Mild","strength.mild_medium":"Mild\u2013medel","strength.medium":"Medel","strength.medium_full":"Medel\u2013kraftig","strength.full":"Kraftig","setting.indoor":"Inomhus","setting.outdoor":"Utomhus","setting.covered_outdoor":"Utomhus under tak","humidorType.cabinet":"Sk\xE5p","humidorType.desktop":"Bordshumidor","humidorType.tupperdor":"Tupperdor","humidorType.coolerdor":"Coolerdor","humidorType.walk_in":"Walk-in","humidorType.other":"Annan","humidification.none":"Ingen","humidification.boveda_62":"Boveda 62","humidification.boveda_65":"Boveda 65","humidification.boveda_69":"Boveda 69","humidification.boveda_72":"Boveda 72","humidification.beads":"Fuktp\xE4rlor","humidification.active":"Aktiv befuktare","packaging.single":"Styck","packaging.pack":"Paket","packaging.box":"L\xE5da","packaging.sampler":"Provl\xE5da","packaging.gift":"G\xE5va","storeKind.online":"Webbutik","storeKind.brick_and_mortar":"Butik","storeKind.duty_free":"Taxfree","storeKind.private":"Privat","cut.straight":"Rakt","cut.v_cut":"V-snitt","cut.punch":"Punch","cut.none":"Inget","light.torch":"Jett\xE4ndare","light.soft_flame":"Mjuk l\xE5ga","light.cedar":"Cedersp\xE5n","light.matches":"T\xE4ndstickor","burn.even":"J\xE4mn","burn.some_correction":"Fick r\xE4ttas lite","burn.canoe":"Snedbr\xE4nning (kanot)","burn.tunnel":"Tunnel","ashFirmness.flaky":"Flagnande","ashFirmness.medium":"Medel","ashFirmness.firm":"Fast","buyAgain.yes":"Ja","buyAgain.maybe":"Kanske","buyAgain.no":"Nej","priority.low":"L\xE5g","priority.normal":"Normal","priority.high":"H\xF6g","third.first":"F\xF6rsta","third.second":"Andra","third.final":"Sista","agingState.fresh":"F\xE4rsk","agingState.resting":"Lagras","agingState.ready":"Mogen","goalUnit.days":"Dagar","goalUnit.weeks":"Veckor","goalUnit.months":"M\xE5nader","humidorSort.custom":"Min ordning","humidorSort.name":"Namn","humidorSort.size":"Storlek","weather.clear-night":"Klar natt","weather.cloudy":"Mulet","weather.exceptional":"Extremv\xE4der","weather.fog":"Dimma","weather.hail":"Hagel","weather.lightning":"\xC5ska","weather.lightning-rainy":"\xC5ska och regn","weather.partlycloudy":"Halvklart","weather.pouring":"\xD6sregn","weather.rainy":"Regn","weather.snowy":"Sn\xF6","weather.snowy-rainy":"Sn\xF6blandat regn","weather.sunny":"Soligt","weather.windy":"Bl\xE5sigt","weather.windy-variant":"Bl\xE5sigt och molnigt"};var dn={group_earth:"Jordigt",group_spice:"Kryddigt",group_sweet:"S\xF6tt",group_nut:"N\xF6tigt",group_fruit:"Fruktigt",group_roast:"Rostat",group_cream:"Kr\xE4migt",group_floral_herbal:"Blommigt/\xF6rtigt",group_mineral:"Mineraliskt",group_mine:"Dina",soil:"jord",leather:"l\xE4der",cedar:"ceder",oak:"ek",hay:"h\xF6",mushroom:"svamp","black pepper":"svartpeppar","red pepper":"r\xF6d peppar",cinnamon:"kanel",clove:"kryddnejlika",nutmeg:"muskot","baking spice":"bakkryddor",cocoa:"kakao",chocolate:"choklad",caramel:"kola",honey:"honung",molasses:"melass",vanilla:"vanilj","brown sugar":"farinsocker",almond:"mandel",cashew:"cashew",peanut:"jordn\xF6t",walnut:"valn\xF6t","dried fruit":"torkad frukt",raisin:"russin",citrus:"citrus",cherry:"k\xF6rsb\xE4r",fig:"fikon",coffee:"kaffe",espresso:"espresso",toast:"rostat br\xF6d",char:"br\xE4nt",cream:"gr\xE4dde",butter:"sm\xF6r",floral:"blommigt",grass:"gr\xE4s",tea:"te",mint:"mynta",salt:"salt",mineral:"mineral"};var cn={emptyTitle:"B\xF6rja med en humidor",emptyText:"L\xE4gg till din humidor, koppla dess sensorer f\xF6r luftfuktighet och temperatur och l\xE4gg sedan till cigarrerna i den.",add:"L\xE4gg till humidor",summary:{one:"{sticks} cigarrer i {count} humidor",other:"{sticks} cigarrer i {count} humidorer"},printList:"Skriv ut lista",pick:"Vad ska jag r\xF6ka?",filterLabel:"Visa",all:"Alla",ready:"Mogen att r\xF6ka",readyCount:"Mogen att r\xF6ka ({count})",sortLabel:"Sortera",sortAria:"Sortera humidorer",reorder:"\xC4ndra ordning",reorderHelp:"Flytta humidorerna till den ordning du vill visa dem i.",moveUp:"Flytta upp {name}",moveDown:"Flytta ner {name}",up:"Upp",down:"Ner",readyEmpty:"Inget har n\xE5tt sitt lagringsm\xE5l \xE4nnu. S\xE4tt ett m\xE5l p\xE5 ett k\xF6p (eller ett standardm\xE5l p\xE5 cigarren eller i Inst\xE4llningar) s\xE5 syns det h\xE4r n\xE4r det \xE4r moget.",readySince:"mogen sedan {date}",goneTitle:"Den h\xE4r humidorn finns inte l\xE4ngre i Vitola",goneText:"Den har tagits bort, s\xE5 etiketten eller taggen pekar ingenstans nu.",archived:"Arkiverad humidor",allHumidors:"Alla humidorer",missingShelf:"{humidor} har ingen hylla som heter \u201D{shelf}\u201D l\xE4ngre; den har bytt namn eller tagits bort. H\xE4r \xE4r hela humidorn.",labels:"Etiketter",sticksStat:"cigarrer",humidityStat:"luftfuktighet \xB7 {min}\u2013{max} %",temperatureStat:"temperatur",climate:"Klimat",noShelf:"Ingen hylla",shelf:"Hylla",emptyShelf:"Tom",addHere:"L\xE4gg till cigarrer h\xE4r"};var hn={name:"Namn *",namePlaceholder:"Sk\xE5pet",nameMissing:"Ge den ett namn.",type:"Typ",capacity:"Kapacitet (cigarrer)",optional:"Valfritt",photos:"Foton",photosHelp:"Det f\xF6rsta fotot visas p\xE5 humidorns kort.",climate:"Klimat",humiditySensor:"Sensor f\xF6r luftfuktighet",temperatureSensor:"Sensor f\xF6r temperatur",targetMin:"M\xE5l l\xE4gst %",targetMax:"M\xE5l h\xF6gst %",alertAfter:"Larma efter (minuter)",alertHelp:"Larmet f\xF6r luftfuktighet sl\xE5r till n\xE4r luftfuktigheten ligger utanf\xF6r m\xE5lomr\xE5det s\xE5 h\xE4r l\xE4nge.",shelves:"Hyllor",shelfName:"Hyllans namn",compartmentName:"Fackets namn",moveUp:"Flytta upp",removeShelf:"Ta bort hylla",removeCompartment:"Ta bort fack",addCompartment:"L\xE4gg till fack",addShelf:"L\xE4gg till hylla",humidification:"Befuktning",kind:"Sort",lastChanged:"Senast bytt",changedToday:"Bytt i dag",changeEvery:"Byt efter (dagar)",notes:"Anteckningar",confirmDelete:"Ta bort {name}?"};var un={period24h:"24 tim",period7d:"7 dagar",period30d:"30 dagar",period1y:"1 \xE5r",last24h:"de senaste 24 timmarna",last7d:"de senaste 7 dagarna",last30d:"de senaste 30 dagarna",last1y:"det senaste \xE5ret",spanSince:"tiden sedan {date}, d\xE5 historiken b\xF6rjar",inRange:"Inom m\xE5let {percent} % av {span} (m\xE5l {min}\u2013{max} %).",figures:"Medel {average}, l\xE4gst {min}, h\xF6gst {max}.",figuresOver:"Under {span}: medel {average}, l\xE4gst {min}, h\xF6gst {max}.",figuresSince:"Sedan {date}, d\xE5 historiken b\xF6rjar: medel {average}, l\xE4gst {min}, h\xF6gst {max}.",swingAt:"St\xF6rsta sv\xE4ngning inom ett dygn: {value}, kl. {time}.",swingOn:"St\xF6rsta sv\xE4ngning inom ett dygn: {value}, den {date}.",cardInRange:"7 dagar: {percent} % inom m\xE5let \xB7 {range}",cardRange:"7 dagar: {range}",noHistory:"Ingen historik f\xF6r {entity} under den h\xE4r perioden.",noHistoryYet:"Ingen historik f\xF6r {entity} under den h\xE4r perioden \xE4nnu.",noStatistics:"{entity} sparar ingen l\xE5ngtidsstatistik (den saknar tillst\xE5ndsklass), s\xE5 bara den senaste historiken kan visas: v\xE4lj 24 timmar eller 7 dagar.",deleted:"Den h\xE4r humidorn har tagits bort.",noSensor:"Koppla en sensor f\xF6r luftfuktighet eller temperatur till humidorn f\xF6r att se dess historik.",noRecorder:"Home Assistants inspelare (recorder) \xE4r inte ig\xE5ng, s\xE5 det finns ingen historik att visa. M\xE4tv\xE4rdena i realtid p\xE5 humidorns kort fungerar fortfarande.",humidificationChanged:"Befuktningen byttes senast {date}.",humidificationChangedMarked:"Befuktningen byttes senast {date} (den streckade linjen).",statisticsHourly:"Medelv\xE4rden per timme fr\xE5n Home Assistants l\xE5ngtidsstatistik; det skuggade f\xE4ltet g\xE5r fr\xE5n l\xE4gsta till h\xF6gsta m\xE4tv\xE4rde. Tid inom m\xE5let r\xE4knar timmar vars medelv\xE4rde l\xE5g inom m\xE5let.",statisticsDaily:"Medelv\xE4rden per dygn fr\xE5n Home Assistants l\xE5ngtidsstatistik; det skuggade f\xE4ltet g\xE5r fr\xE5n l\xE4gsta till h\xF6gsta m\xE4tv\xE4rde. Tid inom m\xE5let r\xE4knar timmar vars medelv\xE4rde l\xE5g inom m\xE5let.",runningLowShort:"Befuktningen ser ut att ta slut.",runningLow:"Befuktningen ser ut att ta slut: dygnsmedelv\xE4rdet har sjunkit ungef\xE4r {rate} i veckan under {days} dagar, till {latest} (m\xE5let b\xF6rjar p\xE5 {min}).",runningLowMaybe:'En d\xF6rr som \xF6ppnats ofta, en v\xE4rmeb\xF6lja eller en humidor som fortfarande s\xE4tter sig kan se likadan ut. Det f\xF6rsvinner n\xE4r du byter Bovedap\xE5sarna eller fuktp\xE4rlorna (och anger "Senast bytt" p\xE5 humidorn).',humidity:"Luftfuktighet",temperature:"Temperatur",graphLabelTarget:"M\xE5let {min}\u2013{max} % \xE4r skuggat. Tryck f\xF6r ett m\xE4tv\xE4rde.",graphLabel:"Tryck f\xF6r ett m\xE4tv\xE4rde.",markerHumidification:"Befuktning"};var pn={title:"Kalibrering",humidity:"Luftfuktighet",temperature:"Temperatur",notCorrected:"{what}: inte korrigerad.",corrected:"{what}: korrigeras med {offset} sedan {date}.",correctedAlways:"{what}: korrigeras med {offset}.",appCorrects:"Om sensorns egen app redan korrigerar den (till exempel SwitchBot), l\xE5t det h\xE4r vara 0, annars korrigerar du den tv\xE5 g\xE5nger.",bovedaBetter:"Ett Boveda-paket n\xE4ra ditt m\xE5l \xE4r en b\xE4ttre referens \xE4n salt (75 %): en billig sensor kan fela olika mycket \xF6ver sitt omr\xE5de.",calibrate:"Kalibrera",which:"Vad du kalibrerar",test:"Test",kindSalt:"Salt (75 %)",kindBoveda:"Boveda {percent} %",kindReference:"Referenshygrometer",kindManual:"Skriv in en korrigering",kindThermometer:"Referenstermometer",kindTemperature:"Temperatur",howSalt:"L\xE4gg sensorn i en t\xE4t p\xE5se eller burk med lite fuktat salt (salt med n\xE5gra droppar vatten, inte uppl\xF6st) i 24 timmar. Tryck sedan p\xE5 L\xE4s av nu.",howBoveda:"L\xE4gg sensorn i en t\xE4t p\xE5se med ett nytt Boveda-paket p\xE5 {percent} % i 24 timmar. Tryck sedan p\xE5 L\xE4s av nu.",howReference:"St\xE4ll sensorn bredvid din referenshygrometer i 2 timmar. Skriv in vad referensen visar och tryck p\xE5 L\xE4s av nu.",howThermometer:"St\xE4ll sensorn bredvid en referenstermometer i 2 timmar. Skriv in vad termometern visar och tryck p\xE5 L\xE4s av nu.",howManual:"Skriv in hur mycket som ska l\xE4ggas till varje avl\xE4sning; ett minustal drar ifr\xE5n.",duringTest:"Medan testet p\xE5g\xE5r m\xE4ter sensorn testet, inte humidorn: fuktlarmet kan g\xE5.",reference:"Referensen visar",readNow:"L\xE4s av nu",reading:"L\xE4ser av\u2026",readHistory:{one:"Sensorn visade {value} i snitt den senaste minuten.",other:"Sensorn visade {value} i snitt de senaste {count} minuterna."},readCurrent:"Sensorn visar {value} nu (det finns ingen historik att ta snitt p\xE5).",noReading:"Sensorn har ingen avl\xE4sning just nu.",offset:"Korrigering",offsetHelp:"L\xE4ggs till varje avl\xE4sning fr\xE5n och med nu. F\xF6rslag: referens \u2212 avl\xE4sning; du kan \xE4ndra det.",farOff:"Sensorn visar {offset} fr\xE5n referensen. \xC4r den trasig, eller ligger den kvar i testp\xE5sen? Spara korrigeringen \xE4nd\xE5?",save:"Spara kalibreringen",history:"Kalibreringar",entry:"{date} \xB7 {kind} \xB7 {offset}",entryNumbers:"referens {reference}, avl\xE4st {reading}",removeLatest:"Ta bort",confirmRemove:"Ta bort kalibreringen fr\xE5n {date}? Den f\xF6re g\xE4ller d\xE5 igen fr\xE5n det datumet.",reminder:"P\xE5minn mig om att kalibrera",reminderEvery:"Var (m\xE5nader)",reminderHelp:"L\xE4gger till \u201DKalibrera hygrometern\u201D i Vitolas kalender."};var mn={title:"D\xF6rr",sensor:"D\xF6rrsensor",leftOpenAfter:"L\xE4mnad \xF6ppen efter (minuter)",help:"Koppla en d\xF6rr- eller kontaktsensor f\xF6r att se n\xE4r humidorn \xF6ppnades, bredvid klimathistoriken. \u201DD\xF6rr l\xE4mnad \xF6ppen\u201D sl\xE5s p\xE5 n\xE4r d\xF6rren st\xE5r \xF6ppen s\xE5 h\xE4r l\xE4nge.",opened:{one:"D\xF6rren \xF6ppnades en g\xE5ng under {span}.",other:"D\xF6rren \xF6ppnades {count} g\xE5nger under {span}."},notOpened:"D\xF6rren \xF6ppnades inte under {span}.",spanSince:"tiden sedan {date}, d\xE5 d\xF6rrens historik b\xF6rjar",perDay:"Ungef\xE4r {perDay} g\xE5nger om dagen.",longest:"L\xE4ngst \xF6ppen: {duration}.",marked:"Varje \xF6ppning \xE4r markerad i graferna.",seconds:"{n} s",minutes:"{n} min",hours:"{h} tim {m} min",noHistory:"Ingen historik f\xF6r d\xF6rrsensorn {entity} under den h\xE4r perioden \xE4nnu.",graphOpen:"d\xF6rren \xF6ppen",cardOpen:"D\xF6rr \xF6ppen"};var gn={goneTitle:"Den h\xE4r l\xE5dan finns inte l\xE4ngre i Vitola",goneText:"K\xF6pet har tagits bort, s\xE5 etiketten pekar ingenstans nu.",code:"kod {code}",boxDate:"l\xE5dans datum {date}",received:"mottagen {date}",noneLeft:"Inga cigarrer kvar i den h\xE4r l\xE5dan ({smoked} r\xF6kta).",noneLeftGiven:"Inga cigarrer kvar i den h\xE4r l\xE5dan ({smoked} r\xF6kta, {given} bortgivna).",pickAnother:"V\xE4lj en annan cigarr av samma sort nedan, eller en ur dina humidorer.",logSmoke:"Logga en cigarrstund ur den h\xE4r l\xE5dan"};var fn={notSetUp:"Vitola \xE4r inte konfigurerad. L\xE4gg till den under Inst\xE4llningar \u2192 Enheter och tj\xE4nster.",invalidConfig:"Ogiltig konfiguration",humidorGone:"Den humidorn finns inte l\xE4ngre i Vitola.",editorTitle:"Rubrik (valfritt)",editorHumidor:"Humidor",editorHumidors:"Humidorer (ingen vald: alla)",editorAllHumidors:"Alla humidorer",editorShowPhotos:"Visa bild p\xE5 cigarren",editorShowPhotosMany:"Visa bilder p\xE5 cigarrerna",humidorPick:"V\xE4lj en humidor i kortets inst\xE4llningar.",openVitola:"\xD6ppna Vitola",humidity:"luftfuktighet",temperature:"temperatur",sticks:"cigarrer",empty:"Tom",noShelf:"Ingen hylla",humidorOnly:"Den enda humidorn",humidorPickOption:"V\xE4lj en humidor",humidorTitlePlaceholder:"Humidorns namn",humidorShowClimate:"Visa luftfuktighet och temperatur",humidorShowShelves:"Visa hyllor och cigarrer",reviewTitle:"Senaste omd\xF6me",reviewTitleMany:"Senaste omd\xF6men",reviewNone:"Inga omd\xF6men \xE4nnu.",reviewNoneMine:"Du har inga omd\xF6men \xE4nnu.",reviewCount:"Hur m\xE5nga",reviewLastN:{one:"Den senaste",other:"De {count} senaste"},reviewOnlyMine:"Bara mina omd\xF6men (den inloggade anv\xE4ndarens)",pickTitle:"Kv\xE4llens val",pickLooking:"Letar\u2026",pickNothingFits:"Inget passar de h\xE4r filtren.",pickNothingInStock:"Inget i lager att v\xE4lja bland.",pickAnother:"En annan",pickSmoke:"R\xF6k den h\xE4r",pickMinutes:"Tid du har",pickAnyLength:"Vilken l\xE4ngd som helst",pickUnder45:"Under 45 min",pickAboutHour:"Ungef\xE4r en timme",pickStrength:"Styrka (ingen vald: vilken som helst)",strengthMildMedium:"Mild\u2013medel",strengthMediumFull:"Medel\u2013kraftig",pickMood:"Sugen p\xE5",pickAnything:"Vad som helst",pickLiked:"N\xE5got jag gillar",pickNew:"N\xE5got nytt",pickReadyOnly:"Bara mogna att r\xF6ka (cigarrer utan lagringsm\xE5l r\xE4knas som mogna)",pickIncludeLast:"Ta med sista cigarrer (en sort du bara har en av)",smokeTitle:"Ta en cigarr",smokeNothing:"Inget i lager.",smokeButton:"R\xF6k",smokeRows:"Rader",smokeOrder:"Ordning",smokeOrderRecent:"Senast r\xF6kta f\xF6rst",smokeOrderName:"Efter namn",listHumidorName:"Vitola humidor",listHumidorText:"Vad som finns i en humidor: luftfuktighet, temperatur, antal cigarrer och cigarrerna p\xE5 varje hylla.",listReviewName:"Vitola senaste omd\xF6me",listReviewText:"Det senaste omd\xF6met (eller de senaste): cigarr, betyg, datum, plats och f\xF6rsta raden i sammanfattningen.",listPickName:"Vitola kv\xE4llens val",listPickText:"En cigarr ur ditt lager f\xF6r kv\xE4llen, med var den ligger och varf\xF6r; samma hela dagen, med En annan och R\xF6k den h\xE4r.",listSmokeName:"Vitola ta en cigarr",listSmokeText:"En kort lista \xF6ver vad som finns i lager, var och en med en R\xF6k-knapp som \xF6ppnar Logga en cigarrstund f\xF6r den cigarren."};var vn={goneTitle:"Den h\xE4r cigarren har tagits bort",goneText:"Den finns inte l\xE4ngre i Vitola, s\xE5 l\xE4nken leder ingenstans nu.",specShape:"Format",specCap:"Huvud",specSize:"Storlek",specWrapper:"T\xE4ckblad",specBinder:"Omblad",specFiller:"Inl\xE4gg",specOrigin:"Ursprungsland",specStrength:"Styrka",inStock:"{count} i lager",low:"l\xE5gt",oneTakenOut:"En tagen ur lagret.",reviewIt:"Recensera den",whereItIs:"Var den finns",addMore:"L\xE4gg till fler",noneLeft:"Inga kvar.",purchases:"K\xF6p",eachPrice:"{price} styck",smokedCount:{one:"{count} r\xF6kt",other:"{count} r\xF6kta"},writtenOffCount:{one:"{count} avskriven",other:"{count} avskrivna"},givenAway:{one:"{count} bortgiven",other:"{count} bortgivna"},givenAwayTo:{one:"{count} bortgiven (till {names})",other:"{count} bortgivna (till {names})"},orderNumber:"best\xE4llning {number}",oneOrder:"en best\xE4llning",orderWithOthers:{one:"{order}, med {count} annan cigarr",other:"{order}, med {count} andra cigarrer"},boxCode:"l\xE5da {code}",restGoal:"lagringsm\xE5l {goal}",link:"l\xE4nk",restedIn:"Lagrades i {humidor} vid {values} i snitt",restedInSince:"Lagrades i {humidor} vid {values} i snitt sedan {date}, d\xE5 historiken b\xF6rjar",aHumidor:"en humidor",valuesAnd:"{first} och {second}",deletePurchase:"Ta bort k\xF6p",deleteCigar:"Ta bort cigarr",confirmDeletePurchase:"Ta bort det h\xE4r k\xF6pet? Dess {count} cigarrer och deras antal tas ocks\xE5 bort.",confirmDeleteCigar:"Ta bort den h\xE4r cigarren?",startSmoke:"B\xF6rja r\xF6ka",smokeAndReview:"R\xF6k och recensera",confirm:"Bekr\xE4fta",smokeOne:"Ta en cigarr",move:"Flytta",giveAway:"Ge bort",fixCount:"R\xE4tta antal",smokeGoing:"Du har en cigarrstund ig\xE5ng: {name}.",openIt:"\xD6ppna den",where:"Var",startHint:"Klockan startar nu och en cigarr tas ur lagret. Avbryt l\xE4gger tillbaka den.",start:"Starta",toHumidor:"Till humidor",moveCount:"Flytta {count}",giveTo:"Till",giveToPlaceholder:"Vem som fick dem (valfritt)",giveAwayCount:"Ge bort {count}",actualCount:"Faktiskt antal h\xE4r",countHint:"F\xF6r en handr\xE4kning. K\xF6pets totala antal \xE4ndras s\xE5 att det st\xE4mmer; inget markeras som r\xF6kt.",setTo:"S\xE4tt till {count}",howMany:"Hur m\xE5nga (av {max})",reviews:"Omd\xF6men",averageScore:"snitt {score}",share:"Dela",logOne:"Logga en",notSmokedYet:"Inte r\xF6kt \xE4n. \u201DR\xF6k och recensera\u201D loggar en och tar cigarren ur lagret.",byPerson:"Per person",reviewCount:{one:"{count} omd\xF6me",other:"{count} omd\xF6men"},guestVerdicts:"G\xE4sternas intryck",guestVerdictsHint:"Antecknade vid s\xE4llskap; ing\xE5r inte i n\xE5got snitt.",noteQuote:"\u201D{note}\u201D"};var _n={deleted:"Den h\xE4r cigarren har tagits bort.",needsBrand:"En cigarr beh\xF6ver ett m\xE4rke.",fromScan:"fr\xE5n skanning",brand:"M\xE4rke *",line:"Serie",vitolaName:"Vitolanamn",shape:"Format",lengthInches:"L\xE4ngd (tum)",lengthMm:"L\xE4ngd (mm)",ringGauge:"Ringm\xE5tt",cap:"Huvud",capPlain:"Vanligt",boxPressed:"Boxpressad",wrapper:"T\xE4ckblad",binder:"Omblad",filler:"Inl\xE4gg",fillerPlaceholder:"Nicaragua, Dominikanska republiken",country:"Ursprungsland",strength:"Styrka",lowStock:"Varna f\xF6r l\xE5gt lager vid",lowStockOff:"Av",restGoal:"Lagringsm\xE5l f\xF6r nya k\xF6p",restGoalDefault:"Standard fr\xE5n inst\xE4llningarna",band:"Cigarrband",addBand:"L\xE4gg till cigarrband",photos:"Foton",notes:"Anteckningar"};var bn={noHumidor:"L\xE4gg till en humidor f\xF6rst, s\xE5 att cigarrerna har n\xE5gonstans att ta v\xE4gen.",addHumidor:"L\xE4gg till humidor",deleted:"Det h\xE4r k\xF6pet har tagits bort.",whereFrom:"Varifr\xE5n",store:"Butik",storeFromLink:"{name} (fr\xE5n l\xE4nken)",storeNewFromLink:"Ny: {domain} (fr\xE5n l\xE4nken)",newStore:"Ny butik\u2026",orderNumber:"Ordernummer",storeName:"Butikens namn",kind:"Typ",ordered:"Best\xE4lld",received:"Mottagen",intoHumidor:"In i humidorn",currency:"Valuta",addAnother:"+ L\xE4gg till en cigarr till",saveOrder:"Spara best\xE4llning",savePurchase:"Spara k\xF6p",cigar:"Cigarr",cigarN:"Cigarr {n}",productLink:"Produktl\xE4nk",cigarRequired:"Cigarr *",pickCigar:"V\xE4lj en cigarr",newCigar:"Ny cigarr\u2026",what:"Vad",packaging:"F\xF6rpackning",packsPack:"Paket",packsBox:"L\xE5dor",packsSampler:"Provl\xE5dor",sticksPerPack:"Cigarrer per paket",sticksPerBox:"Cigarrer per l\xE5da",sticksPerSampler:"Cigarrer per provl\xE5da",sticksRequired:"Cigarrer *",giftFrom:"G\xE5va fr\xE5n",price:"Pris",boxCode:"L\xE5dkod",boxDate:"L\xE5ddatum",restGoal:"Lagringsm\xE5l",perStick:"{price} per cigarr",readyHint:"Mogen att r\xF6ka {date} ({goal})",putThemIn:"L\xE4gg dem i",placed:"{placed} av {quantity} placerade",split:"Dela upp",giveSomeAway:"Ge bort n\xE5gra",notes:"Anteckningar",where:"Var",humidor:"Humidor",givenAway:"Bortgivna",to:"Till",toPlaceholder:"Vem som fick dem",sticks:"Cigarrer",editCount:{one:"{count} cigarr. R\xE4tta antalet p\xE5 cigarren i dess humidor.",other:"{count} cigarrer. R\xE4tta antalet p\xE5 cigarren i dess humidor."},editOrderNote:"\xC4ndringar h\xE4r g\xE4ller bara den h\xE4r cigarren, inte resten av best\xE4llningen.",lineError:"Cigarr {n}: {error}",pickOrNew:"V\xE4lj en cigarr eller l\xE4gg till en ny.",newNeedsBrand:"Den nya cigarren beh\xF6ver ett m\xE4rke.",howManySticks:"Hur m\xE5nga cigarrer?",newStoreNeedsName:"Den nya butiken beh\xF6ver ett namn.",linkPlaceholder:"https://\u2026 (valfritt)",reading:"L\xE4ser\u2026",fillFromLink:"Fyll i fr\xE5n l\xE4nk",fillFromLinkHint:"Vitola \xF6ppnar just den h\xE4r sidan och l\xE4ser dess offentliga produktuppgifter.",pasteHttps:"Klistra in en l\xE4nk som b\xF6rjar med https://",pictureFailed:"Bilden kunde inte h\xE4mtas: {error}",foundOn:"Hittat p\xE5 {domain}: \u201D{name}\u201D. Bocka f\xF6r det du vill anv\xE4nda:",foundStore:"Butik:",foundNew:"(ny)",foundCigar:"Cigarr:",foundAlready:"(finns redan i Vitola)",foundNewCigar:"Ny cigarr:",foundNoDetails:"Inga cigarruppgifter p\xE5 den sidan.",packOf:"{packaging} med {size}",foundPrice:"Pris:",useStorePicture:"Anv\xE4nd butikens bild som cigarrfoto",useStorePictureNewOnly:"Anv\xE4nd butikens bild som cigarrfoto (bara f\xF6r en ny cigarr)",dismiss:"St\xE4ng",fetchingPicture:"H\xE4mtar bild\u2026",useThese:"Anv\xE4nd dessa",foundHint:"Formul\xE4ret fylls bara i; inget sparas f\xF6rr\xE4n du sparar.",foundHintPurchase:"Formul\xE4ret fylls bara i; inget sparas f\xF6rr\xE4n du sparar k\xF6pet."};var yn={yourEntity:"din AI Task-entitet",uploadFailed:"Kunde inte ladda upp fotot: {error}",readFailed:"Kunde inte l\xE4sa cigarrbandet: {error}",noAnswer:"inget svar i tid.",notice:"Skanna cigarrband skickar det h\xE4r fotot av cigarrbandet till {entity}, AI-tj\xE4nsten som \xE4r inst\xE4lld i Home Assistant. Det kan vara en molntj\xE4nst. Vitola sj\xE4lv skickar det ingen annanstans, och fyller i f\xF6rslag som du kan \xE4ndra innan du sparar.",takeOrPick:"Ta eller v\xE4lj ett foto",notNow:"Inte nu",uploading:"Laddar upp fotot\u2026",reading:"L\xE4ser cigarrbandet\u2026",scanBand:"Skanna cigarrband",scanHint:"Fyller i det som st\xE5r p\xE5 cigarrbandet",errorKept:"Formul\xE4ret \xE4r som det var; fotot sparas som bild p\xE5 cigarrbandet.",alreadyIn:"Finns redan i din samling:",closeMatch:"(n\xE4ra tr\xE4ff)",useThisCigar:"Anv\xE4nd den h\xE4r cigarren",orKeep:"Eller forts\xE4tt fylla i en ny cigarr nedan.",fromScanHint:"F\xE4lt m\xE4rkta \u201Dfr\xE5n skanning\u201D \xE4r f\xF6rslag. Kontrollera dem innan du sparar.",title:"Skanna cigarrband",showToggle:"Visa Skanna cigarrband n\xE4r du l\xE4gger till en ny cigarr",entity:"AI Task-entitet",haDefault:"Home Assistants standard",missing:"{entity} (saknas)",needsEntity:"Kr\xE4ver en AI Task-entitet som tar emot bilder, inst\xE4lld i Home Assistant fr\xE5n en AI-integration (Inst\xE4llningar \u2192 Enheter och tj\xE4nster).",entityMissing:"Den valda AI Task-entiteten finns inte l\xE4ngre eller \xE4r otillg\xE4nglig. V\xE4lj en annan.",pickEntity:"V\xE4lj vilken AI Task-entitet som l\xE4ser cigarrband, eller ange en f\xF6redragen i Inst\xE4llningar \u2192 System \u2192 AI.",privacy:"Bara n\xE4r du trycker p\xE5 Skanna cigarrband: fotot av cigarrbandet g\xE5r till AI-tj\xE4nsten du har st\xE4llt in i Home Assistant, som kan vara en molntj\xE4nst, och den f\xF6resl\xE5r m\xE4rke, serie, vitolanamn, t\xE4ckblad och land som st\xE5r tryckt p\xE5 det. Vitola sj\xE4lvt har ingen AI och skickar fotot ingen annanstans. Inget sparas f\xF6rr\xE4n du sparar cigarren."};var kn={addPhoto:"L\xE4gg till foto",removePhoto:"Ta bort foto",uploading:"Laddar upp\u2026",couldNotRead:"Kunde inte l\xE4sa fotot"};var wn={days:{one:"{count} dag",other:"{count} dagar"},weeks:{one:"{count} vecka",other:"{count} veckor"},months:{one:"{count} m\xE5nad",other:"{count} m\xE5nader"},years:{one:"{count} \xE5r",other:"{count} \xE5r"},yearsMonths:"{years} {months}",intoHumidorToday:"in i humidorn i dag",rested:"lagrad {span}",boxAge:"l\xE5dan {span} gammal",readySince:"sedan {date} \xB7 {rested} (m\xE5l {goal})",readyOn:"mogen {date}, {left} kvar \xB7 {rested} av {goal}",unit:"Enhet",unitDays:"dagar",unitWeeks:"veckor",unitMonths:"m\xE5nader"};var $n={you:"dig",sort:"Sortera",sortPriority:"Prioritet",sortNewest:"Datum tillagd",sortBrand:"M\xE4rke",emptyTitle:"Inget p\xE5 \xF6nskelistan",emptyText:"Spara cigarrer du vill prova eller k\xF6pa igen h\xE4r. L\xE4gg till en fr\xE5n dess sida, fr\xE5n ett omd\xF6me d\xE4r du skulle k\xF6pa igen, eller h\xE4r. N\xE4r du k\xF6per den bockas den av.",addCigar:"L\xE4gg till en cigarr",boughtCount:"K\xF6pta ({count})",priorityHigh:"H\xF6g prioritet",priorityLow:"L\xE5g prioritet",inStock:"{count} i lager",noneInStock:"inga i lager",yourAverage:"ditt snitt {score}",want:"vill ha {count}",added:"Tillagd {date}",addedBy:"Tillagd {date} av {who}",link:"l\xE4nk",buy:"K\xF6p",note:"Anteckning",notePlaceholder:"Varf\xF6r, eller vem som tipsade om den",priority:"Prioritet",productLink:"Produktl\xE4nk",howMany:"Hur m\xE5nga du vill ha",optional:"Valfritt",removeFromWishlist:"Ta bort fr\xE5n \xF6nskelistan",boughtOn:"K\xF6pt {date}",putBack:"L\xE4gg tillbaka",confirmDelete:"Ta bort {name} fr\xE5n \xF6nskelistan?",cigar:"Cigarr *",pickCigar:"V\xE4lj en cigarr",onWishlistOption:"{name} (p\xE5 \xF6nskelistan)",newCigar:"Ny cigarr\u2026",alreadyOn:"Redan p\xE5 \xF6nskelistan; n\xE4r du sparar \xE4ndras den posten.",addToWishlist:"L\xE4gg till p\xE5 \xF6nskelistan",pickOrNew:"V\xE4lj en cigarr eller l\xE4gg till en ny.",newNeedsBrand:"Den nya cigarren beh\xF6ver ett m\xE4rke.",onTheWishlist:"P\xE5 \xF6nskelistan",offerBuyAgain:"Du skulle k\xF6pa den igen.",wantMore:"Vill du ha fler av dessa?"};var xn={thisAddress:"Den h\xE4r adressen",internalUrl:"Home Assistants interna URL",externalUrl:"Home Assistants externa URL"};var Sn={deleted:"Det h\xE4r omd\xF6met har tagits bort.",duration:"{minutes} min",from:"Fr\xE5n",draw1:"Tr\xF6gt",draw2:"Fast",draw3:"Precis lagom",draw4:"L\xE4tt",draw5:"L\xF6st",ashHeld:"h\xF6ll {hold}",smokedBy:"R\xF6kt av {name}",buyAgainYes:"K\xF6pa igen: ja",buyAgainMaybe:"K\xF6pa igen: kanske",buyAgainNo:"K\xF6pa igen: nej",buyAgainOther:"K\xF6pa igen: {value}",autoClosed:"Den h\xE4r cigarrstunden fick forts\xE4tta, s\xE5 Vitola avslutade den.",autoClosedLink:"L\xE4gg till hur l\xE4nge den varade",autoClosedAfter:".",strength:"styrka {level}",body:"kropp {level}",strength1:"mild",strength2:"mild\u2013medel",strength3:"medel",strength4:"medel\u2013kraftig",strength5:"kraftig",body1:"l\xE4tt",body2:"l\xE4tt\u2013medel",body3:"medel",body4:"medel\u2013fyllig",body5:"fyllig",thirdFrom:"fr\xE5n {time}",typed:"(inskrivet)",share:"Dela som bild",withOthers:"med {names}"};var Tn={goneTitle:"De cigarrerna finns inte kvar",goneText:"De har r\xF6kts, getts bort eller flyttats sedan l\xE4nken skapades. V\xE4lj en cigarr ur dina humidorer.",autoClosed:"Den h\xE4r cigarrstunden p\xE5gick fortfarande efter {hours} timmar, s\xE5 Vitola avslutade den. Fyll i hur m\xE5nga minuter den varade.",whenWhere:"N\xE4r och var",started:"B\xF6rjade",minutes:"Minuter",place:"Plats",newPlace:"Ny plats\u2026",occasion:"Tillf\xE4lle",occasionPlaceholder:"Efter middagen",conditions:"F\xF6rh\xE5llanden",reading:"L\xE4ser\u2026",fillFromHa:"H\xE4mta fr\xE5n Home Assistant",byThird:"Per tredjedel",overall:"Helhet",wouldBuyAgain:"Skulle k\xF6pa igen",favorite:"Favorit",aroma:"Doft",retrohale:"Retrohale",finish:"Eftersmak",summary:"Sammanfattning",photos:"Foton",pairing:"Dryck och f\xF6rberedelse",drink:"Dryck",pairingNotes:"Anteckningar om drycken",cut:"Snitt",light:"T\xE4ndning",construction:"Konstruktion",draw:"Drag",burn:"Gl\xF6d",ash:"Aska",ashColor:"Askans f\xE4rg",ashColorPlaceholder:"Ljusgr\xE5",ashHeld:"Askan h\xF6ll",ashHeldPlaceholder:"2,5 cm",wrapper:"T\xE4ckblad",wrapperPlaceholder:"Oljigt, inga sprickor",draw1:"Tr\xF6gt",draw2:"Fast",draw3:"Lagom",draw4:"L\xE4tt",draw5:"L\xF6st",drinkCoffee:"Kaffe",drinkEspresso:"Espresso",drinkWhisky:"Whisky",drinkBourbon:"Bourbon",drinkRum:"Rom",drinkCognac:"Konjak",drinkPort:"Portvin",drinkBeer:"\xD6l",drinkWine:"Vin",drinkTea:"Te",drinkWater:"Vatten",drinkSoda:"L\xE4sk",saveEveryone:"Spara f\xF6r alla",saveTakeStock:"Spara och ta ur lagret",saveReview:"Spara omd\xF6me",partOf:"Del av {title}: plats, tid och f\xF6rh\xE5llanden h\xE4mtas d\xE4rifr\xE5n.",smokingWithOthers:"R\xF6ker med andra\u2026",with:"Med",justMe:"Bara jag",withHint:"Plats, tid och f\xF6rh\xE5llanden nedan fylls i en g\xE5ng f\xF6r alla. Hush\xE5llets medlemmar s\xE4tter sina egna betyg; f\xF6r en g\xE4st kan du skriva in deras.",alreadyTaken:"Redan tagen ur lagret.",notFromYourHumidors:"Inte fr\xE5n dina humidorer; lagret \xE4ndras inte.",goneShort:"De cigarrerna finns inte kvar. G\xE5 tillbaka och v\xE4lj en annan.",holdingNote:"{where} \xB7 en cigarr tas ur lagret n\xE4r du sparar.",whatSmoking:"Vad r\xF6ker du?",pickCigar:"V\xE4lj en cigarr",fromMyHumidors:"Fr\xE5n mina humidorer",notFromMyHumidors:"Inte fr\xE5n mina humidorer",newCigar:"Ny cigarr\u2026",oneStickOut:"En cigarr tas ur lagret n\xE4r du sparar.",stockUnchanged:"Lagret \xE4ndras inte.",smokeGoing:"Du har en cigarrstund ig\xE5ng: {cigar}.",openIt:"\xD6ppna den",lightingNow:"T\xE4nder du den nu?",startSmoke:"B\xF6rja r\xF6ka",errPick:"V\xE4lj vad du r\xF6ker.",errBrand:"Den nya cigarren beh\xF6ver ett m\xE4rke.",errScore:"Betyget g\xE5r fr\xE5n 0 till {scale}.",errWhen:"N\xE4r t\xE4nde du den?",noPlace:"V\xE4lj en plats f\xF6r att h\xE4mta dessa fr\xE5n Home Assistant.",weatherBefore:"V\xE4derdata fr\xE5n ",weatherAfter:" (CC BY 4.0).",indoorsAway:"Inomhus borta fylls inget i; skriv det du vet.",turnOnWeather:"Sl\xE5 p\xE5 \u201DV\xE4der borta\u201D i Vitolas inst\xE4llningar f\xF6r att h\xE4mta detta fr\xE5n Open-Meteo, eller skriv det du vet.",addCoordinates:"L\xE4gg till koordinater f\xF6r {place} f\xF6r att h\xE4mta v\xE4dret, eller skriv det du vet.",noOpenMeteo:"Open-Meteo hade inget v\xE4der f\xF6r den tiden; skriv det du vet.",linkSensors:"Koppla sensorer till {place} f\xF6r att fylla i dessa.",linkSensorsOutdoor:"Koppla sensorer till {place}, eller v\xE4lj en v\xE4derentitet i inst\xE4llningarna, f\xF6r att fylla i dessa.",recorderOff:"Recorder \xE4r avst\xE4ngd, s\xE5 bara en cigarrstund som p\xE5g\xE5r nu kan fyllas i.",confirmDelete:"Ta bort det h\xE4r omd\xF6met och dess foton? Cigarren r\xE4knas fortfarande som r\xF6kt.",tapHint:"Tryck p\xE5 en smak en, tv\xE5 eller tre g\xE5nger f\xF6r hur stark den \xE4r.",strength:"Styrka",body:"Kropp",notes:"Anteckningar",strength1:"Mild",strength2:"Mild\u2013medel",strength3:"Medel",strength4:"Medel\u2013kraftig",strength5:"Kraftig",body1:"L\xE4tt",body2:"L\xE4tt\u2013medel",body3:"Medel",body4:"Medel\u2013fyllig",body5:"Fyllig"};var Cn={emptyTitle:"Inga cigarrstunder \xE4n",emptyText:"Logga en cigarrstund av en cigarr ur din humidor, eller en du r\xF6kte n\xE5gon annanstans.",logSmoke:"Logga en cigarrstund",search:"S\xF6k cigarrer, anteckningar, drycker",allPlaces:"Alla platser",anyScore:"Alla betyg",newest:"Senaste",best:"B\xE4sta",favorites:"Favoriter",smokes:{one:"{count} cigarrstund",other:"{count} cigarrstunder"},average:"snitt {score}",withLabel:"Med",withAnyone:"Med vem som helst"};var In={elapsedMin:"{minutes} min",elapsedHours:"{hours} tim {minutes} min",confirmCancel:"Avbryta den h\xE4r cigarrstunden? Inget sparas i dagboken.",confirmCancelStock:"Avbryta den h\xE4r cigarrstunden? Inget sparas i dagboken. Cigarren l\xE4ggs tillbaka i humidorn.",overTitle:"Den h\xE4r cigarrstunden \xE4r slut",overText:"Den avslutades eller avbr\xF6ts, kanske p\xE5 en annan enhet.",toJournal:"G\xE5 till dagboken",clockLabel:"Tid sedan den t\xE4ndes",since:"sedan {time}",lit:"T\xE4nd {time}",change:"\xC4ndra",finish:"Avsluta",notesAsYouGo:"Anteckningar under tiden",photos:"Foton",footnote:"Avsluta sparar den i dagboken direkt och \xF6ppnar omd\xF6met f\xF6r resten. F\xE5r den forts\xE4tta avslutas den efter {hours} timmar.",cancelSmoke:"Avbryt cigarrstunden",litAt:"T\xE4nd kl.",place:"Plats"};var Hn={someone:"N\xE5gon",you:"{name} (du)",guest:"G\xE4st",namesAnd:"{first} och {last}",atPlace:"P\xE5 {place}",titleDefault:"R\xF6ker med andra, {when}",with:"Med {names}",errWho:"Ange vem det \xE4r.",errWhoN:"Person {n}: ange vem det \xE4r.",errName:"Skriv g\xE4stens namn.",errNameN:"Person {n}: skriv g\xE4stens namn.",errScore:"Betyget g\xE5r fr\xE5n 0 till {scale}.",errScoreN:"Person {n}: betyget g\xE5r fr\xE5n 0 till {scale}.",addPerson:"+ L\xE4gg till en person",who:"Vem",whoPick:"Vem?",household:"Hush\xE5llet",guests:"G\xE4ster",newGuest:"Ny g\xE4st\u2026",removePerson:"Ta bort den h\xE4r personen",guestNamePlaceholder:"G\xE4stens namn",whatSmoked:"Vad de r\xF6kte",addThemselves:"De l\xE4gger till sin cigarrstund sj\xE4lva",broughtOwn:"Tog med sin egen",fromHumidorsGiven:"Fr\xE5n mina humidorer (ges till dem)",fromHumidors:"Fr\xE5n mina humidorer",notFromHumidors:"Inte fr\xE5n mina humidorer",whatSmokedOptional:"Vad de r\xF6kte (valfritt)",stickGiven:"En cigarr l\xE4mnar lagret som given till dem.",stickMember:"En cigarr l\xE4mnar lagret; de l\xE4gger till sina betyg och anteckningar.",score:"Betyg",theirScore:"Deras betyg",verdictOptional:"Deras intryck, p\xE5 en rad (valfritt)",verdict:"Deras intryck, p\xE5 en rad",deleted:"Det h\xE4r s\xE4llskapet har tagits bort.",title:"Rubrik",titlePlaceholder:"Fredag p\xE5 verandan",started:"B\xF6rjade",place:"Plats",notes:"Anteckningar",followHint:"Varje cigarrstund h\xE4r som fortfarande har den gamla platsen eller tiden f\xF6ljer med en \xE4ndring; de som \xE4ndrats f\xF6r sig beh\xE5ller sina.",photos:"Foton",whoWasThere:"Vilka som var med",addPeople:"L\xE4gg till personer",smokes:{one:"{count} cigarrstund",other:"{count} cigarrstunder"},noSmokeYet:"ingen cigarrstund \xE4n",reviewStays:"Deras omd\xF6me finns kvar i dagboken, men h\xF6r inte l\xE4ngre till det h\xE4r s\xE4llskapet.",cigarNotNoted:"cigarr inte noterad",cigarNotNotedCap:"Cigarr inte noterad",fromMyHumidor:"fr\xE5n min humidor",broughtOwnLower:"tog med sin egen",stickStays:"Cigarren r\xE4knas fortfarande som given till dem.",confirmRemove:"Ta bort {who} fr\xE5n det h\xE4r s\xE4llskapet?",errWhen:"N\xE4r var det?",confirmDelete:"Ta bort det h\xE4r s\xE4llskapet och dess foton? Allas omd\xF6men finns kvar i dagboken, och bortgivna cigarrer f\xF6rblir bortgivna.",addMySmoke:"L\xE4gg till min cigarrstund",sticks:"Cigarrer",hasntAdded:"Har inte lagt till n\xE5gon cigarrstund \xE4n.",noHouseholdSmokes:"Inga cigarrstunder fr\xE5n hush\xE5llet \xE4n.",guestsHint:"Deras intryck som de skrevs ner; inte omd\xF6men, och inte med i n\xE5got snitt.",compared:"{cigar}, j\xE4mf\xF6rd",intensity:"{n} av 3",notNoted:"inte noterad",noFlavors:"Inga smaker noterade \xE4n.",guestsIntro:"Namn p\xE5 personer du har r\xF6kt med, s\xE5 att du kan v\xE4lja dem igen. Bara namn: de stannar i den h\xE4r Home Assistant och skickas aldrig n\xE5gonstans.",guestsNone:"Inga \xE4n. L\xE4gg till en med \u201DR\xF6ker med andra\u201D n\xE4r du loggar en cigarrstund.",times:{one:"{count} g\xE5ng",other:"{count} g\xE5nger"},name:"Namn",rename:"Byt namn",samePersonAs:"Samma person som",samePersonAsPick:"Samma person som\u2026",merge:"Sl\xE5 ihop",confirmForget:"Gl\xF6m {name}? Namnet tas bort fr\xE5n alla s\xE4llskap och g\xE5vor; cigarrerna finns kvar registrerade p\xE5 en namnl\xF6s g\xE4st.",forgetName:"Gl\xF6m namnet"};var Pn={timeShort:"Under 45 min",timeHour:"Ungef\xE4r en timme",timeLong:"90 min eller mer",strengthMild:"Mild",strengthMildMedium:"Mild\u2013medel",strengthMedium:"Medel",strengthMediumFull:"Medel\u2013kraftig",strengthFull:"Kraftig",prefLiked:"N\xE5got jag gillar",prefNew:"N\xE5got nytt",howLong:"Hur l\xE5ng tid har du?",strength:"Styrka",humidors:"Humidorer",mood:"Sugen p\xE5",readyOnly:"Bara mogna att r\xF6ka",readyHint:"Cigarrer utan lagringsm\xE5l r\xE4knas som mogna.",includeLast:"Ta med sista cigarrer",includeLastHint:"En cigarr du bara har en av.",clear:"Rensa svaren",surprise:"\xD6verraska mig",looking:"Letar\u2026",surprisePick:"\xD6verraskning",fit:{one:"1 cigarr passar",other:"{count} cigarrer passar"},ofTotal:"av {total}",anotherSurprise:"En annan \xF6verraskning",startOver:"B\xF6rja om",another:"En annan",nothingInStock:"Inget i lagret att v\xE4lja bland.",addPurchase:"L\xE4gg till k\xF6p",drop:"Ta bort \u201D{text}\u201D",sticksLeft:{one:"{count} cigarr kvar",other:"{count} cigarrer kvar"},here:"({count} h\xE4r)",lastSmoked:"senast r\xF6kt {date}",cigarPage:"Cigarrsidan",smokeThis:"R\xF6k den h\xE4r"};var Ln={inHumidor:"I humidorn",outsideShelf:"Utanf\xF6r hyllorna",shelfScope:"Hylla {shelf}",wholeHumidor:"Hela humidorn",today:"i dag",actionSmoked:"R\xF6kt",actionGivenAway:"Bortgiven",actionMoved:"Flyttad",actionWrittenOff:"Borttappad eller skadad",actionMovedHere:"Flyttad hit",actionStillHere:"Finns kvar",actionQuantity:"K\xF6pte fler",reasonLost:"Borttappad",reasonDamaged:"Skadad",reasonUnknown:"Ok\xE4nt",reasonLostInline:"borttappad",reasonDamagedInline:"skadad",reasonUnknownInline:"ok\xE4nt",pastCounts:"Tidigare inventeringar",found:"hittad",rowsChecked:{one:"{count} rad kontrollerad",other:"{count} rader kontrollerade"},openSince:"Inventering p\xE5g\xE5r sedan {ago}",lastCounted:"Senast inventerad {ago}",lastCountedShelf:"Senast inventerad {ago} ({shelf})",neverCounted:"Aldrig inventerad",resumeCount:"Forts\xE4tt inventering",count:"Inventera",startIntro:"R\xE4kna det som verkligen finns, hylla f\xF6r hylla. Inget \xE4ndras f\xF6rr\xE4n du verkst\xE4ller.",openProgress:"{done} av {total} r\xE4knade",openNotice:"En inventering p\xE5g\xE5r ({scope}, startad {ago}).",resume:"Forts\xE4tt",noCounts:"Inga inventeringar \xE4n.",undone:"\xC5ngrad",offChip:"{count} avviker",allMatched:"Allt st\xE4mde",undoCount:"\xC5ngra inventeringen",undoConfirm:"\xC5ngra inventeringen? Varje cigarr den \xE4ndrade blir som den var innan.",movedInThisCount:"{count} flyttade hit i den h\xE4r inventeringen",partSmoked:"{sticks} r\xF6kta utan omd\xF6me",partSmokedOn:"{sticks} r\xF6kta utan omd\xF6me, {on}",partGivenAway:"{sticks} bortgivna",partGivenAwayTo:"{sticks} givna till {to}",partWrittenOff:"{sticks} avskrivna ({reason})",partMoved:"{sticks} flyttade till {where}",anotherHumidor:"en annan humidor",partMovedHere:"{sticks} flyttade hit fr\xE5n {where}",elsewhere:"annat h\xE5ll",partStillHereSmoked:"{sticks} finns kvar, inte l\xE4ngre r\xF6kta",partStillHereGivenAway:"{sticks} finns kvar, inte l\xE4ngre bortgivna",partStillHereWrittenOff:"{sticks} finns kvar, inte l\xE4ngre borttappade eller skadade",partStillHere:"{sticks} finns kvar",partQuantity:"{sticks} fler \xE4n k\xF6pet angav; antalet h\xF6jt",backToHumidors:"Tillbaka till humidorerna",finished:"Den h\xE4r inventeringen \xE4r klar.",humidorGone:"Humidorn f\xF6r den h\xE4r inventeringen finns inte l\xE4ngre.",discard:"Sl\xE4ng inventeringen",discardConfirm:"Sl\xE4ng inventeringen? Inget i lagret har \xE4ndrats.",leaveForLater:"Forts\xE4tt senare",changedTitle:"Lagret har \xE4ndrats sedan du b\xF6rjade",changedText:"De h\xE4r har r\xF6kts, flyttats eller lagts till medan inventeringen p\xE5gick. R\xE4kna dem igen innan du verkst\xE4ller.",countAgain:"R\xE4kna dessa igen",stepOf:"{n} av {total}",rowsCounted:"{done} av {total} rader r\xE4knade",nothingListed:"Vitola har inget h\xE4r. L\xE4gg till det du hittar nedan.",allCorrect:"Allt st\xE4mmer h\xE4r",addFound:"L\xE4gg till en hittad cigarr",next:"N\xE4sta",review:"Granska",expected:"v\xE4ntat {expected}",correct:"St\xE4mmer",counted:"R\xE4knat",oneFewer:"En f\xE4rre",oneMore:"En till",findCigar:"S\xF6k en cigarr",elsewhereCount:"{count} p\xE5 annat h\xE5ll",noneInStock:"inga i lager",notInVitola:"Inte i Vitola?",addPurchase:"L\xE4gg till k\xF6p",putItOn:"\u2013 l\xE4gg den p\xE5 {spot}; inventeringen fr\xE5gar efter den igen.",started:"startad {ago}",rowsTotal:{one:"{count} rad",other:"{count} rader"},differences:{one:"{count} avvikelse",other:"{count} avvikelser"},uncounted:{one:"{count} rad \xE4r inte r\xE4knad \xE4n.",other:"{count} rader \xE4r inte r\xE4knade \xE4n."},goThere:"G\xE5 dit",everythingMatches:"Allt st\xE4mmer",matchesText:"Vitola st\xE4mmer med din r\xE4kning. Spara f\xF6r att registrera inventeringen.",explainedTitle:"F\xF6rklarat av flyttar i den h\xE4r inventeringen",movedHere:"{count} flyttade hit",applyCount:"Verkst\xE4ll inventeringen",saveCount:"Spara inventeringen",expectedCounted:"v\xE4ntat {expected}, r\xE4knat {counted}",missing:"{count} saknas",extra:"{count} extra",whatHappened:"Vad h\xE4nde med dem?",whereFrom:"Var kom de ifr\xE5n?",reasonsCover:"Orsakerna t\xE4cker {total} av {count}.",split:"Dela p\xE5 en orsak till",sticksLabel:"Cigarrer",stickUnit:{one:"cigarr",other:"cigarrer"},smokedOn:"R\xF6kt den (valfritt)",smokedNote:"R\xE4knas som r\xF6kt; inget omd\xF6me skapas.",givenTo:"Till (valfritt)",givenOn:"Den (valfritt)",noticedOn:"Uppt\xE4ckt den (valfritt)",writtenOffNote:"Avskriven: fortfarande k\xF6pt och betald, r\xE4knas aldrig som r\xF6kt.",purchase:"K\xF6p",quantityNote:"Antalet \xF6kar. Det totala priset st\xE5r kvar, s\xE5 priset per cigarr sjunker.",bought:"{count} k\xF6pta",inThisCount:"{where} (i den h\xE4r inventeringen)",movedTo:"Flyttad till",pickWhere:"V\xE4lj var",countThereToo:"R\xE4kna dem d\xE4r ocks\xE5; den raden beh\xF6ver d\xE5 ingen orsak.",there:"{count} d\xE4r",noStockElsewhere:"Den h\xE4r cigarren finns inte i lager n\xE5gon annanstans. V\xE4lj \u201DFinns kvar\u201D eller \u201DK\xF6pte fler\u201D.",cameFrom:"Kom fr\xE5n",shortInCount:"{spot} ({count} saknas i den h\xE4r inventeringen)",noTakeBack:"Ingen cigarr av den h\xE4r sorten \xE4r markerad som r\xF6kt, bortgiven eller avskriven och kan tas tillbaka.",markedAs:"Den var markerad som",takeBackOption:"{label} ({count})",pickOne:"V\xE4lj en.",reviewStays:"En cigarrstund som har ett omd\xF6me f\xF6rblir r\xF6kt.",doneApplied:"Inventeringen verkst\xE4lld",doneSaved:"Inventeringen sparad",doneFixed:{one:"{rows}, {count} avvikelse r\xE4ttad.",other:"{rows}, {count} avvikelser r\xE4ttade."},doneMatched:"{rows}, allt st\xE4mde.",doneMatches:"{name} st\xE4mmer nu med din r\xE4kning."};var En={scale100:"100 po\xE4ng",scale10:"10 po\xE4ng",scale5:"5 stj\xE4rnor",importUndoConfirm:"Ta bort allt som den h\xE4r importen lade till?",importTitle:"Import",importFrom:"Fr\xE5n My Humidor",importText:"L\xE4gger till cigarrer, lager och omd\xF6men fr\xE5n en s\xE4kerhetskopia fr\xE5n My Humidor. Inget som redan finns i Vitola skrivs \xF6ver.",importCounts:"{cigars} sorter, {sticks} cigarrer, {reviews} omd\xF6men",undone:"\xC5ngrad",undo:"\xC5ngra",scoreTitle:"Betyg",scoreText:"N\xE4r du byter skala r\xE4knas alla betyg om; inget g\xE5r f\xF6rlorat.",restTitle:"Lagring efter frakt",restGoal:"Standardm\xE5l f\xF6r lagring",restText:"Nya k\xF6p f\xE5r det h\xE4r lagringsm\xE5let om inte cigarren har ett eget. Varje k\xF6p visas som F\xE4rsk, Lagras eller Mogen, och Home Assistant f\xE5r en \u201Dmogen att r\xF6ka\u201D-h\xE4ndelse n\xE4r m\xE5let n\xE5s.",weatherHomeTitle:"V\xE4der hemma",weatherEntity:"V\xE4derentitet",weatherHomeText:"Anv\xE4nds f\xF6r cigarrstunder utomhus hemma: temperatur, luftfuktighet, vind, byar och v\xE4dret vid tillf\xE4llet.",weatherAwayTitle:"V\xE4der borta",weatherAwayCheck:"H\xE4mta v\xE4dret f\xF6r cigarrstunder utomhus borta",weatherAwayText:"Skickar platsens koordinater (avrundade till ungef\xE4r 1 km) och tiden f\xF6r cigarrstunden till Open-Meteo (open-meteo.com), en gratis v\xE4dertj\xE4nst, som svarar med temperatur, luftfuktighet, vind och v\xE4der f\xF6r den timmen. Bara f\xF6r platser borta som har koordinater; inget skickas n\xE4r detta \xE4r avst\xE4ngt. V\xE4derdata fr\xE5n Open-Meteo.com, CC BY 4.0.",calendarTitle:"Kalender",calendarCheck:"Visa cigarrstunder i Vitola-kalendern",calendarText:"Vitola-kalendern visar alltid n\xE4r k\xF6p \xE4r mogna att r\xF6ka och n\xE4r det \xE4r dags f\xF6r befuktning. Med detta p\xE5 visar den ocks\xE5 varje cigarrstund fr\xE5n dagboken, med sitt betyg. Alla som kan se kalendern ser dem.",labelsTitle:"Etiketter och taggar",open:"\xD6ppna",labelsText:"Skriv ut QR-etiketter f\xF6r humidorer, hyllor och l\xE5dor, och koppla Home Assistants NFC-taggar till dem.",placesTitle:"Platser",addPlace:"L\xE4gg till plats",placeSensors:{one:"{count} sensor",other:"{count} sensorer"},placeHome:"hemma",placeAway:"borta",exportTitle:"Export",exportText:"Allt i en zip-fil (att spara eller flytta till en annan Home Assistant), eller som kalkylblad.",exportZip:"Allt med foton",exportNoPhotos:"Utan foton",exportStock:"Lager (CSV)",exportJournal:"R\xF6kdagbok (CSV)",printList:"Skriv ut lista",flavorsTitle:"Dina smaker",flavorsText:"L\xE4ggs till i smakhjulet under \u201DDina\u201D.",removeFlavor:"Ta bort {tag}",flavorPlaceholder:"t.ex. stall"};var An={noneLeft:"Inga kvar",alreadyStock:"{cigar} har redan cigarrer i Vitola",alreadyReview:"Ett omd\xF6me av den h\xE4r cigarren samma dag finns redan i Vitola",fillShape:"format {value}",fillVitolaName:"vitolanamn {value}",fillLength:"l\xE4ngd {value}",fillRing:"ringm\xE5tt {value}",fillStrength:"styrka {value}",fillPhoto:"ett foto",fillCapacity:"kapacitet {value}",fillsIn:"Fyller i: {list}",nothingChanges:"Inget p\xE5 den \xE4ndras.",sending:"Skickar s\xE4kerhetskopian\u2026 {pct}%",pickTitle:"V\xE4lj s\xE4kerhetskopian",pickBefore:"G\xF6r en s\xE4kerhetskopia med foton i My Humidor och spara den i Filer. V\xE4lj sedan",pickAll:"alla",pickMiddle:"dess filer h\xE4r: metadatafilen och varje delfil",pickAfter:", eller en zip-fil med dem.",pickNote:"Inget sparas f\xF6rr\xE4n du har granskat f\xF6rhandsvisningen och tryckt p\xE5 Importera. Cigarrer, omd\xF6men och humidorer som redan finns i Vitola skrivs aldrig \xF6ver: bara tomma f\xE4lt fylls i.",chooseFiles:"V\xE4lj filer",humidorsTitle:"Humidorer",humidorsText:"Varje l\xE5da i My Humidor blir en egen humidor. Skicka den till en ny eller till en du redan har.",boxSize:{one:"{count} cigarr",other:"{count} cigarrer"},goesTo:"Hamnar i",newHumidor:"Ny humidor \u201D{name}\u201D",shelf:"Hylla",noShelf:"Ingen hylla",cigarsTitle:"Cigarrer",cigarsText:"My Humidor sparar namnet som en enda text. Kontrollera m\xE4rke och serie, eller v\xE4lj cigarren om den redan finns i Vitola.",cigar:"Cigarr",newCigar:"Ny cigarr",brand:"M\xE4rke",line:"Serie",vitolaName:"Vitolanamn",shape:"Format",ring:"ringm\xE5tt {value}",tickSome:"Bocka f\xF6r lager eller cigarrstunder nedan.",stockTitle:"Lager",rows:{one:"{count} rad",other:"{count} rader"},stockText:"Antalet \xE4r det som finns kvar nu; My Humidor sparar inte hur m\xE5nga som k\xF6ptes. Priserna \xE4r per cigarr.",currency:"Valuta",restGoal:"lagringsm\xE5l {goal}",photo:"foto",smokesTitle:"Cigarrstunder",reviewsCount:{one:"{count} omd\xF6me",other:"{count} omd\xF6men"},smokesText:"Betygen r\xE4knas om fr\xE5n 5 stj\xE4rnor till 100 po\xE4ng. \xD6vriga bed\xF6mningar sparas som text i sammanfattningen.",adds:"L\xE4gger till {cigars}, {purchases} ({sticks}) och {reviews}.",newCigars:{one:"{count} ny cigarr",other:"{count} nya cigarrer"},purchases:{one:"{count} k\xF6p",other:"{count} k\xF6p"},reviews:{one:"{count} omd\xF6me",other:"{count} omd\xF6men"},undoHint:"Du kan \xE5ngra det under Inst\xE4llningar s\xE5 l\xE4nge inget av det har anv\xE4nts.",importing:"Importerar\u2026",import:"Importera",needBrand:"Varje ny cigarr beh\xF6ver ett m\xE4rke.",imported:"Importerat",humidors:{one:"{count} humidor",other:"{count} humidorer"},cigars:{one:"{count} cigarr",other:"{count} cigarrer"},sticksAll:{one:"{count} cigarr",other:"{count} cigarrer"},photos:{one:"{count} foto",other:"{count} foton"},done:"{cigars}, {purchases} ({sticks}), {reviews} och {photos}",fieldsFilled:{one:"; {count} tomt f\xE4lt ifyllt",other:"; {count} tomma f\xE4lt ifyllda"},photosSkipped:{one:"{count} foto kunde inte l\xE4sas och togs inte med.",other:"{count} foton kunde inte l\xE4sas och togs inte med."},undoImport:"\xC5ngra importen",goToHumidors:"G\xE5 till humidorerna"};var Mn={sizeSmall:"Liten 40\xD725 mm",sizeMedium:"Mellan 60\xD735 mm",sizeLarge:"Stor 90\xD750 mm",styleApp:"Home Assistant-appen",styleWeb:"Webbadress",tagsError:"Kunde inte l\xE4sa Home Assistants taggar: {error}",printTitle:"Vitola-etiketter",copyFailed:"Kunde inte kopiera; markera l\xE4nken och kopiera den f\xF6r hand.",qrTitle:"QR-etiketter",qrText:"S\xE4tt en etikett p\xE5 en humidor, en hylla eller en l\xE5da. N\xE4r du skannar den med en telefon \xF6ppnas den platsen i Vitola; den \xE4ndrar aldrig ditt lager. En etikett inneh\xE5ller bara en l\xE4nk (inget l\xF6senord, ingen token), och f\xF6r att \xF6ppna den kr\xE4vs fortfarande din inloggning i Home Assistant.",codeOpens:"Koden \xF6ppnar",appText:"Home Assistant-appen i telefonen, hemma eller borta. Fungerar p\xE5 iPhone och Android d\xE4r appen \xE4r inst\xE4lld (med flera servrar fr\xE5gar appen vilken). En telefon utan appen kan inte \xF6ppna den.",address:"Adress",webText:"\xD6ppnas i vilken webbl\xE4sare eller kameraapp som helst, men bara d\xE4r adressen fungerar: en adress inom ditt hem fungerar bara hemma. Anv\xE4nd den externa adressen (eller appen) f\xF6r etiketter du skannar borta.",size:"Storlek",whatToLabel:"Vad ska f\xE5 etikett",none:"Inga",all:"Alla",addHumidorFirst:"L\xE4gg till en humidor f\xF6rst.",count:{one:"{count} etikett",other:"{count} etiketter"},print:"Skriv ut",previewText:"Tryck p\xE5 en etikett f\xF6r att se den stort, spara den som bild eller kopiera l\xE4nken. Utskriften anv\xE4nder webbl\xE4sarens utskriftsdialog; klipp l\xE4ngs de streckade linjerna.",theHumidor:"Humidorn",shelf:"Hylla: {shelf}",box:"L\xE5da: {name}",cigar:"Cigarr: {name}",deletedWord:"borttagen",deleted:"(borttagen)",thisCodeOpens:"Den h\xE4r koden \xF6ppnar:",saveImage:"Spara bild",copied:"Kopierad",copyLink:"Kopiera l\xE4nk",nfcWrite:"L\xE4nken kan ocks\xE5 skrivas till en NFC-tagg med valfri app f\xF6r att skriva NFC.",nfcTitle:"NFC-taggar",noTagIntegration:"Home Assistants integration Taggar \xE4r inte laddad h\xE4r, s\xE5 NFC-taggar kan inte kopplas. Den ing\xE5r i Home Assistants standardinstallation.",nfcText:"Skriv en tagg med Home Assistant-appen (Inst\xE4llningar \u2192 Taggar \u2192 L\xE4gg till tagg \u2192 Skriv) och koppla den sedan h\xE4r. N\xE4r den skannas skickar Vitola \u201DTagg skannad\u201D p\xE5 sin aktivitetsh\xE4ndelse (f\xF6r automationer) och, om du l\xE5ter det vara p\xE5, en avisering till telefonen som skannade den som \xF6ppnar sidan. En skanning \xF6ppnar aldrig en sida av sig sj\xE4lv: det avg\xF6r telefonen, se README.",loadingTags:"L\xE4ser in taggar\u2026",noTags:"Inga taggar \xE4n.",notLinked:"Inte kopplad",notify:"Skicka en avisering som \xF6ppnar sidan till telefonen som skannar den"};var Rn={name:"Namn *",namePlaceholder:"Altanen",atHome:"Hemma",sensors:"Sensorer",sensorsText:"L\xE4ses av vid tiden f\xF6r varje cigarrstund h\xE4r.",sensorsIndoor:"Inomhus anv\xE4nds bara dessa.",sensorsOutdoor:"Utomhus g\xE5r dessa f\xF6re v\xE4derentiteten i Vitolas inst\xE4llningar.",location:"Position",locationText:"Valfritt. Med \u201DV\xE4der borta\u201D p\xE5slaget i Vitolas inst\xE4llningar f\xE5r cigarrstunder utomhus h\xE4r v\xE4dret fr\xE5n Open-Meteo f\xF6r dessa koordinater. I en kartapp kan du h\xE5lla fingret p\xE5 platsen f\xF6r att kopiera dem.",latitude:"Latitud",longitude:"Longitud",notes:"Anteckningar",usedBy:{one:"{count} omd\xF6me fr\xE5n den h\xE4r platsen",other:"{count} omd\xF6men fr\xE5n den h\xE4r platsen"},add:"L\xE4gg till plats",needName:"Ge den ett namn.",deleteConfirm:"Ta bort {name}?"};var Fn={tapColumn:"Tryck p\xE5 en stapel f\xF6r att se den",tapPoint:"Tryck p\xE5 en punkt f\xF6r att se den",tapDot:"Tryck p\xE5 en prick f\xF6r att se den",tapDotValue:"Tryck p\xE5 en prick f\xF6r att se den; h\xF6gre upp och l\xE4ngre \xE5t v\xE4nster \xE4r mer prisv\xE4rt",period12m:"Senaste 12 m\xE5naderna",periodYear:"I \xE5r",periodAll:"All tid",groupBrand:"M\xE4rke",groupCountry:"Land",groupWrapper:"T\xE4ckblad",groupStrength:"Styrka",groupShape:"Format",rest0Short:"<1 m\xE5n",rest1Short:"1\u20133 m\xE5n",rest2Short:"3\u20136 m\xE5n",rest3Short:"6\u201312 m\xE5n",rest4Short:"1\u20132 \xE5r",rest5Short:"2 \xE5r+",rest0:"< 1 m\xE5nad",rest1:"1\u20133 m\xE5nader",rest2:"3\u20136 m\xE5nader",rest3:"6\u201312 m\xE5nader",rest4:"1\u20132 \xE5r",rest5:"2+ \xE5r",years:"{count} \xE5r",months:"{count} m\xE5nader",weeks:"{count} veckor",days:{one:"{count} dag",other:"{count} dagar"},daysShort:"{count} d",smokes:{one:"{count} cigarrstund",other:"{count} cigarrstunder"},readout:"{when}: {value}",nothingYet:"Inget \xE4n.",showFewer:"Visa f\xE4rre",showAll:"Visa alla {count}",emptyTitle:"Inget att r\xE4kna \xE4n",emptyText:"Statistiken fylls i n\xE4r du l\xE4gger till k\xF6p och loggar cigarrstunder.",goToHumidors:"G\xE5 till humidorerna",currency:"Valuta",collection:"Samling",collectionSub:"I dina humidorer nu, till ink\xF6pspris",tileSticks:"Cigarrer",tileCigars:"Sorter",tileValue:"V\xE4rde",tileValueSticks:"V\xE4rde, {sticks}",unpricedSticks:{one:"{count} cigarr utan pris.",other:"{count} cigarrer utan pris."},valueIn:"V\xE4rde ({currency})",noSticks:"Inga cigarrer i dina humidorer.",noScores:"inga betyg",average:"snitt {score}",smoking:"Cigarrstund",tileSmokes:"Cigarrstunder",tileAverageScore:"Snittbetyg",tileFromHumidors:"Fr\xE5n dina humidorer",tileElsewhere:"Annat h\xE5ll",smokesPerMonth:"Cigarrstunder per m\xE5nad",smokesPerYear:"Cigarrstunder per \xE5r",scorePerMonth:"Snittbetyg per m\xE5nad",scorePerYear:"Snittbetyg per \xE5r",places:"Platser",removedPlace:"Borttagen plats",noPlace:"Ingen plats",indoorOutdoor:"Inomhus eller utomhus",pairings:"Dryckesval",noSmokes:"Inga cigarrstunder under perioden.",taste:"Smak",flavorsTitle:"Smaker du noterat oftast",flavorsSub:"I {smokes} med smaker",noFlavors:"Inga smaker noterade under perioden.",scoreBy:"Snittbetyg per",noScored:"Inga cigarrstunder med betyg under perioden.",money:"Pengar",atPurchasePrice:"Till ink\xF6pspris",atPurchasePriceIn:"Till ink\xF6pspris, i {currency}",tileSpent:"Spenderat",tileSticksBought:"K\xF6pta cigarrer",tilePerStick:"Per cigarr",spendPerMonth:"Utgifter per m\xE5nad",spendPerYear:"Utgifter per \xE5r",noPriced:"Inga k\xF6p med pris under perioden.",unpricedPurchases:{one:"{count} k\xF6p utan pris \xE4r inte medr\xE4knat.",other:"{count} k\xF6p utan pris \xE4r inte medr\xE4knade."},bestValue:"Mest prisv\xE4rt",bestValueSub:"Snittbetyg mot pris per cigarr; listan \xE4r sorterad efter betyg f\xF6r pengarna.",bestDot:"{cigar}: {score} f\xF6r {price}",bestValueEmpty:"S\xE4tt betyg p\xE5 en cigarrstund av en cigarr du har betalat f\xF6r s\xE5 syns den h\xE4r.",noScoredSmokes:"inga cigarrstunder med betyg",averageFrom:"snitt {score} fr\xE5n {smokes}",aging:"Lagring",restedTitle:"Hur l\xE4nge dina cigarrer har lagrats",median:"H\xE4lften har lagrats {median} eller mer; den \xE4ldsta {oldest}.",scoreByRest:"Betyg efter lagring",scoreByRestSub:"Cigarrstunder fr\xE5n dina humidorer, efter hur l\xE4nge cigarren hade lagrats",eachSmoke:"Varje cigarrstund: betyg mot dagar i lagring",afterDays:"{cigar}: {score} efter {days}",noScoredFromHumidors:"Inga cigarrstunder med betyg fr\xE5n dina humidorer under perioden."};var Nn={title:"\xC5terst\xE4ll fr\xE5n en Vitola-zip",restored:"\xC5terst\xE4lld {when}.",restoredFrom:"\xC5terst\xE4lld {when} fr\xE5n en export gjord {exported}.",restoredBy:"\xC5terst\xE4lld {when} av Vitola {version}.",restoredFromBy:"\xC5terst\xE4lld {when} fr\xE5n en export gjord {exported} av Vitola {version}.",notEmpty:"\xC5terst\xE4llning g\xE5r bara in i ett tomt Vitola, s\xE5 inget h\xE4r skrivs \xF6ver. Det h\xE4r har {reasons}. I en ny Home Assistant \xE4r det tomt tills du l\xE4gger till n\xE5got; f\xF6r att b\xF6rja om, ta bort det f\xF6rst.",pickText:"Ta tillbaka en zip-fil gjord med Export: n\xE4r du flyttar till en ny Home Assistant eller b\xF6rjar om. Du ser vad den inneh\xE5ller innan n\xE5got sparas, och sedan g\xE5r allt in p\xE5 en g\xE5ng, eller inget.",pickZip:"V\xE4lj zip-filen",migrated:"Gjord av ett \xE4ldre Vitola (schema {schema}); den uppdateras p\xE5 v\xE4gen in.",smokesClosed:{one:"{count} cigarrstund som p\xE5gick n\xE4r zip-filen gjordes sparas som ett omd\xF6me, avslutat p\xE5 samma s\xE4tt som Vitola avslutar en som l\xE4mnats ig\xE5ng.",other:"{count} cigarrstunder som p\xE5gick n\xE4r zip-filen gjordes sparas som omd\xF6men, avslutade p\xE5 samma s\xE4tt som Vitola avslutar en som l\xE4mnats ig\xE5ng."},photosDropped:{one:"{count} foto finns inte i zip-filen (en export utan foton?), s\xE5 det tas inte med.",other:"{count} foton finns inte i zip-filen (en export utan foton?), s\xE5 de tas inte med."},thumbnailsMade:{one:"{count} saknad miniatyr skapas p\xE5 nytt.",other:"{count} saknade miniatyrer skapas p\xE5 nytt."},filesIgnored:{one:"{count} fil i zip-filen h\xF6r inte till n\xE5got och hoppas \xF6ver.",other:"{count} filer i zip-filen h\xF6r inte till n\xE5got och hoppas \xF6ver."},photosAttached:{one:"{count} kvitto- eller l\xE5dfoto som ett \xE4ldre Vitola l\xE4mnade l\xF6st beh\xE5lls med sitt k\xF6p.",other:"{count} kvitto- eller l\xE5dfoton som ett \xE4ldre Vitola l\xE4mnade l\xF6sa beh\xE5lls med sina k\xF6p."},linkCleared:"{link} t\xF6ms.",settingsLinkGone:"{link}: kopplingen beh\xE5lls och visas som borta tills du kopplar taggen igen.",exported:"Exporterad {when}.",exportedBy:"Exporterad {when} av Vitola {version}.",anExport:"En export.",anExportBy:"En export av Vitola {version}.",sticksInStock:{one:"{count} cigarr i lager",other:"{count} cigarrer i lager"},yourSettings:"dina inst\xE4llningar",notFoundTitle:"Hittas inte h\xE4r, kontrollera dem",notFoundText:"De h\xE4r sensorerna och entiteterna beh\xE5lls som de var, men den h\xE4r Home Assistant har ingen med det namnet. V\xE4lj r\xE4tt efter\xE5t.",peopleTitle:"Personer fr\xE5n den andra Home Assistant",peopleText:"Omd\xF6men och poster gjorda av anv\xE4ndare som inte finns i den h\xE4r Home Assistant visas som gjorda av en ok\xE4nd person. Bocka f\xF6r de som var du f\xF6r att g\xF6ra dem till dina.",personWasMe:{one:"Person {n} med {count} post var jag",other:"Person {n} med {count} poster var jag"},thePersonWasMe:{one:"Personen med {count} post var jag",other:"Personen med {count} poster var jag"},noUndo:"Inget sparas f\xF6rr\xE4n du trycker p\xE5 \xC5terst\xE4ll. Det g\xE5r inte att \xE5ngra: f\xF6r att g\xE5 tillbaka, b\xF6rja om med ett tomt Vitola.",restoring:"\xC5terst\xE4ller\u2026",restore:"\xC5terst\xE4ll",sending:"Skickar zip-filen\u2026 {pct}%",checking:"Kontrollerar varje post och foto\u2026",refused:"Den h\xE4r zip-filen kan inte \xE5terst\xE4llas. Inget sparades.",pickAnother:"V\xE4lj en annan zip-fil",done:"\xC5terst\xE4llt. Allt fr\xE5n zip-filen finns nu i Vitola."};var On={groupingLocation:"Var den ligger",groupingBrand:"Per m\xE4rke",groupingMenu:"Meny",helpLocation:"Per humidor, hylla och fack: en lista f\xF6r humidord\xF6rren.",helpBrand:"Varje cigarr per m\xE4rke, var den \xE4n ligger: samlarens huvudlista.",helpMenu:"M\xE4rke, cigarr, storlek, styrka och ditt betyg, att ge till en g\xE4st. Inga priser, antal eller platser.",titleLocation:"Det h\xE4r finns i humidorn",titleBrand:"Samling",titleMenu:"Cigarrmeny",colCigar:"Cigarr",colSize:"Storlek",colWrapper:"T\xE4ckblad",colStrength:"Styrka",colCount:"Antal",colLocation:"Plats",colDateIn:"Inlagd",colRested:"Lagrad",colPrice:"Per cigarr",colScore:"Mitt betyg",style:"Stil",humidors:"Humidorer",columns:"Kolumner",thumbnails:"Miniatyrbilder",prices:"Priser (per cigarr, och v\xE4rdet i summeringen)",heading:"Rubrik",title:"Titel",dateLine:"Dagens datum under titeln",print:"Skriv ut",shareFile:"Dela fil\u2026",saveFile:"Spara som fil",appIos:"Home Assistant-appen kan inte skriva ut. Dela eller spara filen och \xF6ppna den i Safari (eller Filer) f\xF6r att skriva ut den eller spara den som PDF, eller \xF6ppna Vitola i telefonens webbl\xE4sare och skriv ut d\xE4rifr\xE5n.",appAndroid:"Home Assistant-appen kan inte skriva ut. Spara filen och \xF6ppna den i Chrome f\xF6r att skriva ut den eller spara den som PDF, eller \xF6ppna Vitola i telefonens webbl\xE4sare och skriv ut d\xE4rifr\xE5n.",browserHint:"Webbl\xE4sarens utskriftsdialog kan ocks\xE5 spara den som PDF; v\xE4lj A4 eller Letter d\xE4r.",madeHere:"Skapad p\xE5 den h\xE4r enheten; Vitola skickar den ingenstans.",preview:"F\xF6rhandsvisning",noShelf:"Ingen hylla",otherBrand:"\xD6vrigt",cigarKinds:{one:"{count} sort",other:"{count} sorter"},noPrices:"Inga priser",unpriced:{one:"{count} cigarr utan pris",other:"{count} cigarrer utan pris"},empty:"Inget i lager.",restedYears:{one:"{count} \xE5r",other:"{count} \xE5r"},restedMonths:{one:"{count} m\xE5nad",other:"{count} m\xE5nader"},restedWeeks:{one:"{count} vecka",other:"{count} veckor"},restedDays:{one:"{count} dag",other:"{count} dagar"}};var Dn={shapeSquare:"Kvadrat",shapeStory:"H\xF6g (story)",styleLight:"Ljus",styleDark:"M\xF6rk",weatherPartlycloudy:"Halvklart",weatherClearNight:"Klar natt",weatherLightningRainy:"\xC5ska",weatherSnowyRainy:"Sn\xF6blandat regn",weatherWindy:"Bl\xE5sigt",weatherWindyVariant:"Bl\xE5sigt och molnigt",smokedBy:"R\xF6kt av {name}",averageOf:"snitt av {count}",strength:"Styrka: {strength}",pairing:"Med {drink}",imageFailed:"Det gick inte att skapa bilden",photoFailed:"Fotot kunde inte laddas, s\xE5 kortet g\xF6rs utan det.",shareFailed:"Det gick inte att dela h\xE4r ({error}). Spara bilden i st\xE4llet.",reviewDeleted:"Det h\xE4r omd\xF6met har tagits bort.",cigarDeleted:"Den h\xE4r cigarren har tagits bort.",previewAlt:"Bilden som delas",making:"Skapar bilden\u2026",share:"Dela\u2026",saveImage:"Spara bild",madeHere:"Skapad p\xE5 den h\xE4r enheten; Vitola skickar den ingenstans.",holdToSave:"Du kan ocks\xE5 h\xE5lla fingret p\xE5 bilden ovan f\xF6r att spara den i Bilder.",shape:"Form",style:"Stil",photo:"Foto",usePhoto:"Anv\xE4nd det h\xE4r fotot",noPhoto:"Inget foto",alsoShow:"Visa ocks\xE5",alsoShowHelp:"Av om du inte kryssar i dem: den h\xE4r bilden l\xE4mnar ditt hem.",where:"Var",weather:"V\xE4der",smoker:"Vem som r\xF6kte den",nothingToAdd:"Inget mer att l\xE4gga till f\xF6r den h\xE4r cigarrstunden.",never:"Aldrig p\xE5 kortet: koordinater, humidornamn, priser, butiker och andra anteckningar \xE4n sammanfattningen."};var Bn={addPurchase:"L\xE4gg till k\xF6p",editPurchase:"\xC4ndra k\xF6p",editHumidor:"\xC4ndra humidor",addHumidor:"L\xE4gg till humidor",editCigar:"\xC4ndra cigarr",climate:"Klimat",addToWishlist:"L\xE4gg till i \xF6nskelistan",settings:"Inst\xE4llningar",import:"Importera fr\xE5n My Humidor",editPlace:"\xC4ndra plats",addPlace:"L\xE4gg till plats",review:"Omd\xF6me",editReview:"\xC4ndra omd\xF6me",logSmoke:"Logga en cigarrstund",pick:"Vad ska jag r\xF6ka?",smoke:"Cigarrstund",print:"Skriv ut lista",share:"Dela som bild",humidor:"Humidor",box:"L\xE5da",labels:"Etiketter och taggar",count:"Inventering",countHistory:"Tidigare inventeringar",gathering:"R\xF6ka med andra",editGathering:"\xC4ndra s\xE4llskap",addCigar:"L\xE4gg till en cigarr",reviewDeleted:"Det h\xE4r omd\xF6met har tagits bort.",photoTooLarge:"Fotot \xE4r f\xF6r stort"};var jn={humidors:"Humidorer",journal:"R\xF6kdagbok",wishlist:"\xD6nskelista",stats:"Statistik",settings:"Inst\xE4llningar"};var Vn={settingsTitle:"Plats fr\xE5n min position",settingsCheck:"F\xF6resl\xE5 var jag r\xF6ker utifr\xE5n min position",settingsText:"N\xE4r du b\xF6rjar r\xF6ka eller loggar en cigarrstund l\xE4ser Vitola var din person var vid den tiden ur Home Assistants historik och f\xF6resl\xE5r den sparade plats du var p\xE5 (inom 300 m), eller en plats hemma om du var hemma. Det kr\xE4ver en person kopplad till din anv\xE4ndare, med en telefon som rapporterar sin position. Inget l\xE4mnar din Home Assistant, och bara platsen du beh\xE5ller sparas.",fromLocation:"Fr\xE5n din position",useMyLocation:"Anv\xE4nd min position",noLocation:"Home Assistant har ingen position f\xF6r dig just nu."};var Wn={common:on,enum:ln,flavor:dn,humidors:cn,humidorForm:hn,climate:un,calibration:pn,door:mn,box:gn,card:fn,cigar:vn,cigarForm:_n,purchase:bn,bandScan:yn,photos:kn,aging:wn,wishlist:$n,links:xn,review:Sn,reviewForm:Tn,journal:Cn,smoke:In,gathering:Hn,pick:Pn,count:Ln,settings:En,importer:An,labels:Mn,place:Rn,stats:Fn,restore:Nn,print:On,share:Dn,panel:Bn,nav:jn,where:Vn};$i("en",Xs);$i("sv",Wn);for(let a of["en","sv"]){let s=wi,e={},t=`strings_${a}_`;for(let[r,n]of Object.entries(s))r.startsWith(t)&&(e[r.slice(t.length)]=n);an(a,s[`exceptions_${a}`],e)}function x(a,s){customElements.get(a)||customElements.define(a,s)}var Dt=globalThis,Bt=Dt.ShadowRoot&&(Dt.ShadyCSS===void 0||Dt.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Li=Symbol(),zn=new WeakMap,yt=class{constructor(s,e,t){if(this._$cssResult$=!0,t!==Li)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=s,this.t=e}get styleSheet(){let s=this.o,e=this.t;if(Bt&&s===void 0){let t=e!==void 0&&e.length===1;t&&(s=zn.get(e)),s===void 0&&((this.o=s=new CSSStyleSheet).replaceSync(this.cssText),t&&zn.set(e,s))}return s}toString(){return this.cssText}},Un=a=>new yt(typeof a=="string"?a:a+"",void 0,Li),w=(a,...s)=>{let e=a.length===1?a[0]:s.reduce((t,r,n)=>t+(o=>{if(o._$cssResult$===!0)return o.cssText;if(typeof o=="number")return o;throw Error("Value passed to 'css' function must be a 'css' function result: "+o+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(r)+a[n+1],a[0]);return new yt(e,a,Li)},Gn=(a,s)=>{if(Bt)a.adoptedStyleSheets=s.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of s){let t=document.createElement("style"),r=Dt.litNonce;r!==void 0&&t.setAttribute("nonce",r),t.textContent=e.cssText,a.appendChild(t)}},Ei=Bt?a=>a:a=>a instanceof CSSStyleSheet?(s=>{let e="";for(let t of s.cssRules)e+=t.cssText;return Un(e)})(a):a;var{is:El,defineProperty:Al,getOwnPropertyDescriptor:Ml,getOwnPropertyNames:Rl,getOwnPropertySymbols:Fl,getPrototypeOf:Nl}=Object,jt=globalThis,qn=jt.trustedTypes,Ol=qn?qn.emptyScript:"",Dl=jt.reactiveElementPolyfillSupport,kt=(a,s)=>a,Ai={toAttribute(a,s){switch(s){case Boolean:a=a?Ol:null;break;case Object:case Array:a=a==null?a:JSON.stringify(a)}return a},fromAttribute(a,s){let e=a;switch(s){case Boolean:e=a!==null;break;case Number:e=a===null?null:Number(a);break;case Object:case Array:try{e=JSON.parse(a)}catch{e=null}}return e}},Yn=(a,s)=>!El(a,s),Kn={attribute:!0,type:String,converter:Ai,reflect:!1,useDefault:!1,hasChanged:Yn};Symbol.metadata??=Symbol("metadata"),jt.litPropertyMetadata??=new WeakMap;var Te=class extends HTMLElement{static addInitializer(s){this._$Ei(),(this.l??=[]).push(s)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(s,e=Kn){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(s)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(s,e),!e.noAccessor){let t=Symbol(),r=this.getPropertyDescriptor(s,t,e);r!==void 0&&Al(this.prototype,s,r)}}static getPropertyDescriptor(s,e,t){let{get:r,set:n}=Ml(this.prototype,s)??{get(){return this[e]},set(o){this[e]=o}};return{get:r,set(o){let d=r?.call(this);n?.call(this,o),this.requestUpdate(s,d,t)},configurable:!0,enumerable:!0}}static getPropertyOptions(s){return this.elementProperties.get(s)??Kn}static _$Ei(){if(this.hasOwnProperty(kt("elementProperties")))return;let s=Nl(this);s.finalize(),s.l!==void 0&&(this.l=[...s.l]),this.elementProperties=new Map(s.elementProperties)}static finalize(){if(this.hasOwnProperty(kt("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(kt("properties"))){let e=this.properties,t=[...Rl(e),...Fl(e)];for(let r of t)this.createProperty(r,e[r])}let s=this[Symbol.metadata];if(s!==null){let e=litPropertyMetadata.get(s);if(e!==void 0)for(let[t,r]of e)this.elementProperties.set(t,r)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let r=this._$Eu(e,t);r!==void 0&&this._$Eh.set(r,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(s){let e=[];if(Array.isArray(s)){let t=new Set(s.flat(1/0).reverse());for(let r of t)e.unshift(Ei(r))}else s!==void 0&&e.push(Ei(s));return e}static _$Eu(s,e){let t=e.attribute;return t===!1?void 0:typeof t=="string"?t:typeof s=="string"?s.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(s=>this.enableUpdating=s),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(s=>s(this))}addController(s){(this._$EO??=new Set).add(s),this.renderRoot!==void 0&&this.isConnected&&s.hostConnected?.()}removeController(s){this._$EO?.delete(s)}_$E_(){let s=new Map,e=this.constructor.elementProperties;for(let t of e.keys())this.hasOwnProperty(t)&&(s.set(t,this[t]),delete this[t]);s.size>0&&(this._$Ep=s)}createRenderRoot(){let s=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Gn(s,this.constructor.elementStyles),s}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(s=>s.hostConnected?.())}enableUpdating(s){}disconnectedCallback(){this._$EO?.forEach(s=>s.hostDisconnected?.())}attributeChangedCallback(s,e,t){this._$AK(s,t)}_$ET(s,e){let t=this.constructor.elementProperties.get(s),r=this.constructor._$Eu(s,t);if(r!==void 0&&t.reflect===!0){let n=(t.converter?.toAttribute!==void 0?t.converter:Ai).toAttribute(e,t.type);this._$Em=s,n==null?this.removeAttribute(r):this.setAttribute(r,n),this._$Em=null}}_$AK(s,e){let t=this.constructor,r=t._$Eh.get(s);if(r!==void 0&&this._$Em!==r){let n=t.getPropertyOptions(r),o=typeof n.converter=="function"?{fromAttribute:n.converter}:n.converter?.fromAttribute!==void 0?n.converter:Ai;this._$Em=r;let d=o.fromAttribute(e,n.type);this[r]=d??this._$Ej?.get(r)??d,this._$Em=null}}requestUpdate(s,e,t,r=!1,n){if(s!==void 0){let o=this.constructor;if(r===!1&&(n=this[s]),t??=o.getPropertyOptions(s),!((t.hasChanged??Yn)(n,e)||t.useDefault&&t.reflect&&n===this._$Ej?.get(s)&&!this.hasAttribute(o._$Eu(s,t))))return;this.C(s,e,t)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(s,e,{useDefault:t,reflect:r,wrapped:n},o){t&&!(this._$Ej??=new Map).has(s)&&(this._$Ej.set(s,o??e??this[s]),n!==!0||o!==void 0)||(this._$AL.has(s)||(this.hasUpdated||t||(e=void 0),this._$AL.set(s,e)),r===!0&&this._$Em!==s&&(this._$Eq??=new Set).add(s))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let s=this.scheduleUpdate();return s!=null&&await s,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[r,n]of this._$Ep)this[r]=n;this._$Ep=void 0}let t=this.constructor.elementProperties;if(t.size>0)for(let[r,n]of t){let{wrapped:o}=n,d=this[r];o!==!0||this._$AL.has(r)||d===void 0||this.C(r,void 0,n,d)}}let s=!1,e=this._$AL;try{s=this.shouldUpdate(e),s?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(t){throw s=!1,this._$EM(),t}s&&this._$AE(e)}willUpdate(s){}_$AE(s){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(s)),this.updated(s)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(s){return!0}update(s){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(s){}firstUpdated(s){}};Te.elementStyles=[],Te.shadowRootOptions={mode:"open"},Te[kt("elementProperties")]=new Map,Te[kt("finalized")]=new Map,Dl?.({ReactiveElement:Te}),(jt.reactiveElementVersions??=[]).push("2.1.2");var Ri=globalThis,Jn=a=>a,Vt=Ri.trustedTypes,Qn=Vt?Vt.createPolicy("lit-html",{createHTML:a=>a}):void 0,Fi="$lit$",Ce=`lit$${Math.random().toFixed(9).slice(2)}$`,Ni="?"+Ce,Bl=`<${Ni}>`,qe=document,$t=()=>qe.createComment(""),xt=a=>a===null||typeof a!="object"&&typeof a!="function",Oi=Array.isArray,ra=a=>Oi(a)||typeof a?.[Symbol.iterator]=="function",Mi=`[ 	
\f\r]`,wt=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Zn=/-->/g,Xn=/>/g,Ue=RegExp(`>|${Mi}(?:([^\\s"'>=/]+)(${Mi}*=${Mi}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),ea=/'/g,ta=/"/g,sa=/^(?:script|style|textarea|title)$/i,Di=a=>(s,...e)=>({_$litType$:a,strings:s,values:e}),l=Di(1),G=Di(2),wm=Di(3),Ie=Symbol.for("lit-noChange"),u=Symbol.for("lit-nothing"),ia=new WeakMap,Ge=qe.createTreeWalker(qe,129);function na(a,s){if(!Oi(a)||!a.hasOwnProperty("raw"))throw Error("invalid template strings array");return Qn!==void 0?Qn.createHTML(s):s}var aa=(a,s)=>{let e=a.length-1,t=[],r,n=s===2?"<svg>":s===3?"<math>":"",o=wt;for(let d=0;d<e;d++){let c=a[d],h,p,m=-1,f=0;for(;f<c.length&&(o.lastIndex=f,p=o.exec(c),p!==null);)f=o.lastIndex,o===wt?p[1]==="!--"?o=Zn:p[1]!==void 0?o=Xn:p[2]!==void 0?(sa.test(p[2])&&(r=RegExp("</"+p[2],"g")),o=Ue):p[3]!==void 0&&(o=Ue):o===Ue?p[0]===">"?(o=r??wt,m=-1):p[1]===void 0?m=-2:(m=o.lastIndex-p[2].length,h=p[1],o=p[3]===void 0?Ue:p[3]==='"'?ta:ea):o===ta||o===ea?o=Ue:o===Zn||o===Xn?o=wt:(o=Ue,r=void 0);let g=o===Ue&&a[d+1].startsWith("/>")?" ":"";n+=o===wt?c+Bl:m>=0?(t.push(h),c.slice(0,m)+Fi+c.slice(m)+Ce+g):c+Ce+(m===-2?d:g)}return[na(a,n+(a[e]||"<?>")+(s===2?"</svg>":s===3?"</math>":"")),t]},St=class a{constructor({strings:s,_$litType$:e},t){let r;this.parts=[];let n=0,o=0,d=s.length-1,c=this.parts,[h,p]=aa(s,e);if(this.el=a.createElement(h,t),Ge.currentNode=this.el.content,e===2||e===3){let m=this.el.content.firstChild;m.replaceWith(...m.childNodes)}for(;(r=Ge.nextNode())!==null&&c.length<d;){if(r.nodeType===1){if(r.hasAttributes())for(let m of r.getAttributeNames())if(m.endsWith(Fi)){let f=p[o++],g=r.getAttribute(m).split(Ce),b=/([.?@])?(.*)/.exec(f);c.push({type:1,index:n,name:b[2],strings:g,ctor:b[1]==="."?zt:b[1]==="?"?Ut:b[1]==="@"?Gt:Ye}),r.removeAttribute(m)}else m.startsWith(Ce)&&(c.push({type:6,index:n}),r.removeAttribute(m));if(sa.test(r.tagName)){let m=r.textContent.split(Ce),f=m.length-1;if(f>0){r.textContent=Vt?Vt.emptyScript:"";for(let g=0;g<f;g++)r.append(m[g],$t()),Ge.nextNode(),c.push({type:2,index:++n});r.append(m[f],$t())}}}else if(r.nodeType===8)if(r.data===Ni)c.push({type:2,index:n});else{let m=-1;for(;(m=r.data.indexOf(Ce,m+1))!==-1;)c.push({type:7,index:n}),m+=Ce.length-1}n++}}static createElement(s,e){let t=qe.createElement("template");return t.innerHTML=s,t}};function Ke(a,s,e=a,t){if(s===Ie)return s;let r=t!==void 0?e._$Co?.[t]:e._$Cl,n=xt(s)?void 0:s._$litDirective$;return r?.constructor!==n&&(r?._$AO?.(!1),n===void 0?r=void 0:(r=new n(a),r._$AT(a,e,t)),t!==void 0?(e._$Co??=[])[t]=r:e._$Cl=r),r!==void 0&&(s=Ke(a,r._$AS(a,s.values),r,t)),s}var Wt=class{constructor(s,e){this._$AV=[],this._$AN=void 0,this._$AD=s,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(s){let{el:{content:e},parts:t}=this._$AD,r=(s?.creationScope??qe).importNode(e,!0);Ge.currentNode=r;let n=Ge.nextNode(),o=0,d=0,c=t[0];for(;c!==void 0;){if(o===c.index){let h;c.type===2?h=new it(n,n.nextSibling,this,s):c.type===1?h=new c.ctor(n,c.name,c.strings,this,s):c.type===6&&(h=new qt(n,this,s)),this._$AV.push(h),c=t[++d]}o!==c?.index&&(n=Ge.nextNode(),o++)}return Ge.currentNode=qe,r}p(s){let e=0;for(let t of this._$AV)t!==void 0&&(t.strings!==void 0?(t._$AI(s,t,e),e+=t.strings.length-2):t._$AI(s[e])),e++}},it=class a{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(s,e,t,r){this.type=2,this._$AH=u,this._$AN=void 0,this._$AA=s,this._$AB=e,this._$AM=t,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let s=this._$AA.parentNode,e=this._$AM;return e!==void 0&&s?.nodeType===11&&(s=e.parentNode),s}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(s,e=this){s=Ke(this,s,e),xt(s)?s===u||s==null||s===""?(this._$AH!==u&&this._$AR(),this._$AH=u):s!==this._$AH&&s!==Ie&&this._(s):s._$litType$!==void 0?this.$(s):s.nodeType!==void 0?this.T(s):ra(s)?this.k(s):this._(s)}O(s){return this._$AA.parentNode.insertBefore(s,this._$AB)}T(s){this._$AH!==s&&(this._$AR(),this._$AH=this.O(s))}_(s){this._$AH!==u&&xt(this._$AH)?this._$AA.nextSibling.data=s:this.T(qe.createTextNode(s)),this._$AH=s}$(s){let{values:e,_$litType$:t}=s,r=typeof t=="number"?this._$AC(s):(t.el===void 0&&(t.el=St.createElement(na(t.h,t.h[0]),this.options)),t);if(this._$AH?._$AD===r)this._$AH.p(e);else{let n=new Wt(r,this),o=n.u(this.options);n.p(e),this.T(o),this._$AH=n}}_$AC(s){let e=ia.get(s.strings);return e===void 0&&ia.set(s.strings,e=new St(s)),e}k(s){Oi(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,t,r=0;for(let n of s)r===e.length?e.push(t=new a(this.O($t()),this.O($t()),this,this.options)):t=e[r],t._$AI(n),r++;r<e.length&&(this._$AR(t&&t._$AB.nextSibling,r),e.length=r)}_$AR(s=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);s!==this._$AB;){let t=Jn(s).nextSibling;Jn(s).remove(),s=t}}setConnected(s){this._$AM===void 0&&(this._$Cv=s,this._$AP?.(s))}},Ye=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(s,e,t,r,n){this.type=1,this._$AH=u,this._$AN=void 0,this.element=s,this.name=e,this._$AM=r,this.options=n,t.length>2||t[0]!==""||t[1]!==""?(this._$AH=Array(t.length-1).fill(new String),this.strings=t):this._$AH=u}_$AI(s,e=this,t,r){let n=this.strings,o=!1;if(n===void 0)s=Ke(this,s,e,0),o=!xt(s)||s!==this._$AH&&s!==Ie,o&&(this._$AH=s);else{let d=s,c,h;for(s=n[0],c=0;c<n.length-1;c++)h=Ke(this,d[t+c],e,c),h===Ie&&(h=this._$AH[c]),o||=!xt(h)||h!==this._$AH[c],h===u?s=u:s!==u&&(s+=(h??"")+n[c+1]),this._$AH[c]=h}o&&!r&&this.j(s)}j(s){s===u?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,s??"")}},zt=class extends Ye{constructor(){super(...arguments),this.type=3}j(s){this.element[this.name]=s===u?void 0:s}},Ut=class extends Ye{constructor(){super(...arguments),this.type=4}j(s){this.element.toggleAttribute(this.name,!!s&&s!==u)}},Gt=class extends Ye{constructor(s,e,t,r,n){super(s,e,t,r,n),this.type=5}_$AI(s,e=this){if((s=Ke(this,s,e,0)??u)===Ie)return;let t=this._$AH,r=s===u&&t!==u||s.capture!==t.capture||s.once!==t.once||s.passive!==t.passive,n=s!==u&&(t===u||r);r&&this.element.removeEventListener(this.name,this,t),n&&this.element.addEventListener(this.name,this,s),this._$AH=s}handleEvent(s){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,s):this._$AH.handleEvent(s)}},qt=class{constructor(s,e,t){this.element=s,this.type=6,this._$AN=void 0,this._$AM=e,this.options=t}get _$AU(){return this._$AM._$AU}_$AI(s){Ke(this,s)}},oa={M:Fi,P:Ce,A:Ni,C:1,L:aa,R:Wt,D:ra,V:Ke,I:it,H:Ye,N:Ut,U:Gt,B:zt,F:qt},jl=Ri.litHtmlPolyfillSupport;jl?.(St,it),(Ri.litHtmlVersions??=[]).push("3.3.3");var la=(a,s,e)=>{let t=e?.renderBefore??s,r=t._$litPart$;if(r===void 0){let n=e?.renderBefore??null;t._$litPart$=r=new it(s.insertBefore($t(),n),n,void 0,e??{})}return r._$AI(a),r};var Bi=globalThis,k=class extends Te{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let s=super.createRenderRoot();return this.renderOptions.renderBefore??=s.firstChild,s}update(s){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(s),this._$Do=la(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return Ie}};k._$litElement$=!0,k.finalized=!0,Bi.litElementHydrateSupport?.({LitElement:k});var Vl=Bi.litElementPolyfillSupport;Vl?.({LitElement:k});(Bi.litElementVersions??=[]).push("4.2.2");var da={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Kt=a=>(...s)=>({_$litDirective$:a,values:s}),rt=class{constructor(s){}get _$AU(){return this._$AM._$AU}_$AT(s,e,t){this._$Ct=s,this._$AM=e,this._$Ci=t}_$AS(s,e){return this.update(s,e)}update(s,e){return this.render(...e)}};var{I:Nm}=oa;var Wl={},ca=(a,s=Wl)=>a._$AH=s;var Tt=Kt(class extends rt{constructor(){super(...arguments),this.key=u}render(a,s){return this.key=a,s}update(a,[s,e]){return s!==this.key&&(ca(a),this.key=s),e}});var ha=(a,s)=>a.name.localeCompare(s.name,void 0,{sensitivity:"base",numeric:!0});function Yt(a,s){let e=s.humidor_sort??"custom";return e==="name"?[...a].sort(ha):e==="size"?[...a].sort((t,r)=>{let n=t.capacity??null,o=r.capacity??null;return n!==o?n==null?1:o==null?-1:o-n:ha(t,r)}):zl(a,s.humidor_order??[])}function zl(a,s){let e=new Map(s.map((r,n)=>[r,n])),t=(r,n)=>e.get(r.id)??s.length+n;return a.map((r,n)=>({h:r,key:t(r,n)})).sort((r,n)=>r.key-n.key).map(({h:r})=>r)}function ua(a,s,e){let t=a.map(o=>o.id),r=t.indexOf(s),n=r+e;return r<0||n<0||n>=t.length||([t[r],t[n]]=[t[n],t[r]]),t}function ne(a){return a?.band_photo_id??a?.photo_ids?.[0]}var pe=["first","second","final"],ji=8*1024*1024,S={data:a=>a.callWS({type:"vitola/data"}),subscribe:(a,s)=>a.connection.subscribeMessage(s,{type:"vitola/subscribe"}),create:(a,s,e)=>a.callWS({type:"vitola/create",record_type:s,values:e}),update:(a,s,e,t)=>a.callWS({type:"vitola/update",record_type:s,record_id:e,values:t}),remove:(a,s,e)=>a.callWS({type:"vitola/delete",record_type:s,record_id:e}),addPurchase:(a,s,e,t)=>a.callWS({type:"vitola/add_purchase",purchase:s,placements:e,...t?{new_cigar:t}:{}}),addOrder:(a,s)=>a.callWS({type:"vitola/add_order",lines:s}),move:(a,s,e,t,r,n)=>a.callWS({type:"vitola/move",holding_id:s,humidor_id:e,shelf:t,compartment:r,quantity:n}),takeOut:(a,s,e,t,r)=>a.callWS({type:"vitola/remove",holding_id:s,quantity:e,reason:t,...r?{to:r}:{}}),adjust:(a,s,e)=>a.callWS({type:"vitola/adjust",holding_id:s,quantity:e}),logReview:(a,s,e={})=>a.callWS({type:"vitola/log_review",review:s,...e}),conditions:(a,s)=>a.callWS({type:"vitola/conditions",...s}),where:(a,s)=>a.callWS({type:"vitola/where",...s?{started_at:s}:{}}),myLocation:a=>a.callWS({type:"vitola/my_location"}),smokeStart:(a,s)=>a.callWS({type:"vitola/smoke/start",...s}),smokeUpdate:(a,s,e)=>a.callWS({type:"vitola/smoke/update",session_id:s,values:e}),smokeMark:(a,s,e)=>a.callWS({type:"vitola/smoke/mark",session_id:s,third:e}),smokeFinish:(a,s,e)=>a.callWS({type:"vitola/smoke/finish",session_id:s,...e!=null?{duration_min:e}:{}}),smokeCancel:(a,s)=>a.callWS({type:"vitola/smoke/cancel",session_id:s}),settings:(a,s)=>a.callWS({type:"vitola/settings",values:s}),stats:(a,s)=>a.callWS({type:"vitola/stats",period:s}),tagLink:(a,s,e,t=!0)=>a.callWS({type:"vitola/tag_link",tag_id:s,target:e,open_on_phone:t}),readLink:(a,s)=>a.callWS({type:"vitola/read_link",url:s}),linkImage:(a,s)=>a.callWS({type:"vitola/link_image",url:s}),bandScanStatus:a=>a.callWS({type:"vitola/band_scan_status"}),scanBand:(a,s)=>a.callWS({type:"vitola/scan_band",photo_id:s}),importStart:a=>a.callWS({type:"vitola/import/start"}),importPreview:(a,s)=>a.callWS({type:"vitola/import/preview",session:s}),importCommit:(a,s,e)=>a.callWS({type:"vitola/import/commit",session:s,...e}),importCancel:(a,s)=>a.callWS({type:"vitola/import/cancel",session:s}),importUndo:(a,s)=>a.callWS({type:"vitola/import/undo",import_id:s}),async importFile(a,s,e,t){for(let r=0;r<e.size||r===0;r+=ji){let n=e.slice(r,r+ji),o=`/api/vitola/import/${s}?name=${encodeURIComponent(e.name)}&offset=${r}`,d=await a.fetchWithAuth(o,{method:"POST",body:n});if(!d.ok){let c=await d.json().catch(()=>({}));throw pa(c,c.message||d.statusText)}if(t(Math.min(r+ji,e.size)),e.size===0)break}},async download(a,s){let{path:e}=await a.callWS({type:"auth/sign_path",path:`/api/vitola/export/${s}`,expires:60}),t=document.createElement("a");t.href=e,t.download="",document.body.appendChild(t),t.click(),t.remove()},async upload(a,s,e,t="photo.jpg"){let r=new FormData;r.append("file",s,t),r.append("kind",e);let n=await a.fetchWithAuth("/api/vitola/photos",{method:"POST",body:r});if(!n.ok){let o=await n.json().catch(()=>({}));throw pa(o,o.message||(n.status===413?i("panel.photoTooLarge"):n.statusText))}return n.json()}},Jt=class{constructor(s){this.data=s;this.humidors=new Map;this.stores=new Map;this.cigars=new Map;this.purchases=new Map;this.places=new Map;this.reviews=new Map;this.photos=new Map;this.holdings=new Map;s.humidors.forEach(e=>this.humidors.set(e.id,e)),s.stores.forEach(e=>this.stores.set(e.id,e)),s.cigars.forEach(e=>this.cigars.set(e.id,e)),s.purchases.forEach(e=>this.purchases.set(e.id,e)),s.places.forEach(e=>this.places.set(e.id,e)),s.reviews.forEach(e=>this.reviews.set(e.id,e)),s.photos.forEach(e=>this.photos.set(e.id,e)),s.holdings.forEach(e=>this.holdings.set(e.id,e))}get settings(){return this.data.settings}shownHumidors(){return Yt(this.data.humidors.filter(s=>!s.archived),this.settings)}reviewsOf(s){return this.data.reviews.filter(e=>!s||e.cigar_id===s).sort((e,t)=>t.started_at.localeCompare(e.started_at))}averageScore(s){let e=s.filter(t=>t.score!=null);return e.length?e.reduce((t,r)=>t+(r.score??0),0)/e.length:null}get flavorGroups(){let s=Object.entries(this.data.flavor_wheel),e=this.settings.custom_flavors;return e.length?[...s,["mine",e]]:s}cigarOf(s){let e=this.purchases.get(s.purchase_id);return e?this.cigars.get(e.cigar_id):void 0}holdingsIn(s){return this.data.holdings.filter(e=>e.humidor_id===s)}holdingsOf(s){return this.data.holdings.filter(e=>this.cigarOf(e)?.id===s)}stock(s){return this.holdingsOf(s).reduce((e,t)=>e+t.quantity,0)}sessionsFor(s){return(this.data.sessions??[]).filter(e=>e.smoked_by==null||e.smoked_by===s)}defaultPlace(s){let e=this.data.places.filter(d=>d.is_home),t=d=>e.find(c=>c.id===d.place_id),r=this.reviewsOf(),n=r.find(d=>d.smoked_by===s&&t(d)),o=r.find(d=>t(d));return n&&t(n)||o&&t(o)||e.find(d=>d.setting==="indoor")||e[0]}};function pa(a,s){let e=new Error(s);for(let t of["translation_domain","translation_key","translation_placeholders"])a?.[t]!==void 0&&(e[t]=a[t]);return e}var _=a=>a?[a.brand,a.line,a.vitola_name].filter(Boolean).join(" "):i("common.unknownCigar"),Wi=a=>a.config.unit_system.length==="mi";function st(a,s){return s==null?"":Wi(a)?`${Z(s/25.4,2)}\u2033`:`${Z(s,0)} mm`}function me(a,s){return[st(a,s.length_mm),s.ring_gauge?i("common.ring",{gauge:s.ring_gauge}):""].filter(Boolean).join(" \xD7 ")}var Z=(a,s)=>{let e=10**s;return Math.round(a*e)/e};function zi(a){return a.into_humidor_on||a.received_on||a.ordered_on||a.created_at.slice(0,10)}function ma(a){let s=new Date(zi(a)+"T00:00:00"),e=Math.max(0,Math.floor((Date.now()-s.getTime())/864e5));return e>=365*2?i("common.restingYears",{count:Math.floor(e/365)}):e>=60?i("common.restingMonths",{count:Math.floor(e/30.44)}):e>=14?i("common.restingWeeks",{count:Math.floor(e/7)}):e===0?i("common.restingToday"):i("common.restingDays",{count:e})}function ee(a,s,e){if(s==null)return"";try{return new Intl.NumberFormat(a.locale?.language||a.language,{style:"currency",currency:e||a.config.currency||"USD"}).format(s)}catch{return`${s} ${e??""}`.trim()}}function B(a,s){return s?new Date(s+"T00:00:00").toLocaleDateString(a.locale?.language||a.language,{year:"numeric",month:"short",day:"numeric"}):""}var nt=()=>{let a=new Date,s=e=>String(e).padStart(2,"0");return`${a.getFullYear()}-${s(a.getMonth()+1)}-${s(a.getDate())}`},ga=a=>{try{return new URL(a).hostname.replace(/^www\./,"").toLowerCase()||null}catch{return null}};function Y(a,s){if(s==null)return"";let e=Number(a.score_scale),t=Z(s*e/100,e===100?0:1);return e===5?`${t} \u2605`:String(t)}var at=(a,s)=>s==null?null:Z(s*Number(a.score_scale)/100,1),fa=(a,s)=>s==null?null:s*100/Number(a.score_scale),Qt=a=>String(a).padStart(2,"0");function Ae(a){let s=a?new Date(a):new Date;return`${s.getFullYear()}-${Qt(s.getMonth()+1)}-${Qt(s.getDate())}T${Qt(s.getHours())}:${Qt(s.getMinutes())}`}var Me=a=>new Date(a).toISOString();function ie(a,s){return s?new Date(s).toLocaleString(a.locale?.language||a.language,{year:"numeric",month:"short",day:"numeric",hour:"numeric",minute:"2-digit"}):""}var Vi={temperature:"common.conditionTemperature",humidity:"common.conditionHumidity",dew_point:"common.conditionDewPoint",wind_speed:"common.conditionWindSpeed",wind_gust:"common.conditionWindGust",condition:"common.conditionCondition",pm25:"common.conditionPm25",voc:"common.conditionVoc",co2:"common.conditionCo2",humidor_humidity_7d:"common.conditionHumidorHumidity7d"},ot=Object.keys(Vi),lt=a=>Vi[a]?i(Vi[a]):tt(a);function ge(a,s){if(s.value==null||s.value==="")return"";if(a==="condition")return T("weather",String(s.value));let e=s.unit?s.unit==="%"||s.unit.startsWith("\xB0")?s.unit:` ${s.unit}`:"",t=`${s.value}${e}`;return s.min!=null&&s.max!=null&&s.min!==s.max&&(t+=` (${s.min}\u2013${s.max})`),t}var Ui="/vitola";function Gi(a){switch(a.view){case"humidors":return"";case"cigar":return`/cigar/${a.id}`;case"purchase":return a.wishlistId?`/purchase/wishlist/${a.wishlistId}`:a.cigarId?`/purchase/cigar/${a.cigarId}`:a.humidorId?`/purchase/humidor/${a.humidorId}`:"/purchase";case"purchase-edit":return`/purchase/${a.id}/edit`;case"humidor-form":return a.id?`/humidor/${a.id}`:"/humidor/new";case"climate":return`/humidor/${a.id}/climate`;case"cigar-form":return`/cigar/${a.id}/edit`;case"journal":return"/journal";case"stats":return"/stats";case"wishlist":return"/wishlist";case"wishlist-add":return"/wishlist/add";case"settings":return"/settings";case"import":return"/settings/import";case"place-form":return a.id?`/place/${a.id}`:"/place/new";case"review":return`/review/${a.id}`;case"pick":return"/pick";case"smoke":return`/smoke/${a.id}`;case"print":return"/print";case"share":return a.reviewId?`/review/${a.reviewId}/share`:`/cigar/${a.cigarId}/share`;case"count":return`/count/${a.id}`;case"count-history":return`/counts/${a.humidorId}`;case"gathering":return`/gathering/${a.id}`;case"gathering-form":return`/gathering/${a.id}/edit`;case"review-form":return a.id?`/review/${a.id}/edit`:a.gatheringId?`/review/new/gathering/${a.gatheringId}`:a.holdingId?`/review/new/holding/${a.holdingId}`:a.purchaseId?`/review/new/purchase/${a.purchaseId}${a.humidorId?`/${a.humidorId}`:""}`:a.cigarId?`/review/new/cigar/${a.cigarId}`:"/review/new";case"humidor":return`/humidors/${a.id}${a.shelf!=null?`/shelf/${encodeURIComponent(a.shelf)}`:""}`;case"box":return`/box/${a.id}${a.smoke?"/smoke":""}`;case"labels":return a.humidorId?`/labels/humidor/${a.humidorId}`:"/labels"}}function va(a){let s=a.split("/").filter(Boolean);if(s[0]==="cigar"&&s[1])return s[2]==="share"?{view:"share",cigarId:s[1]}:s[2]==="edit"?{view:"cigar-form",id:s[1]}:{view:"cigar",id:s[1]};if(s[0]==="purchase")return s[1]==="cigar"&&s[2]?{view:"purchase",cigarId:s[2]}:s[1]==="wishlist"&&s[2]?{view:"purchase",wishlistId:s[2]}:s[1]==="humidor"&&s[2]?{view:"purchase",humidorId:s[2]}:s[1]&&s[2]==="edit"?{view:"purchase-edit",id:s[1]}:{view:"purchase"};if(s[0]==="journal")return{view:"journal"};if(s[0]==="stats")return{view:"stats"};if(s[0]==="pick")return{view:"pick"};if(s[0]==="smoke"&&s[1])return{view:"smoke",id:s[1]};if(s[0]==="wishlist")return s[1]==="add"?{view:"wishlist-add"}:{view:"wishlist"};if(s[0]==="print")return{view:"print"};if(s[0]==="count"&&s[1])return{view:"count",id:s[1]};if(s[0]==="counts"&&s[1])return{view:"count-history",humidorId:s[1]};if(s[0]==="settings")return s[1]==="import"?{view:"import"}:{view:"settings"};if(s[0]==="place"&&s[1])return s[1]==="new"?{view:"place-form"}:{view:"place-form",id:s[1]};if(s[0]==="review"&&s[1]==="new")return s[2]==="holding"&&s[3]?{view:"review-form",holdingId:s[3]}:s[2]==="purchase"&&s[3]?{view:"review-form",purchaseId:s[3],humidorId:s[4]}:s[2]==="cigar"&&s[3]?{view:"review-form",cigarId:s[3]}:s[2]==="gathering"&&s[3]?{view:"review-form",gatheringId:s[3]}:{view:"review-form"};if(s[0]==="review"&&s[1])return s[2]==="share"?{view:"share",reviewId:s[1]}:s[2]==="edit"?{view:"review-form",id:s[1]}:{view:"review",id:s[1]};if(s[0]==="humidor"&&s[1]&&s[2]==="climate")return{view:"climate",id:s[1]};if(s[0]==="humidors"&&s[1]){let e=s[2]==="shelf"&&s[3]!=null?Ul(s[3]):void 0;return e!=null?{view:"humidor",id:s[1],shelf:e}:{view:"humidor",id:s[1]}}return s[0]==="box"&&s[1]?s[2]==="smoke"?{view:"box",id:s[1],smoke:!0}:{view:"box",id:s[1]}:s[0]==="labels"?s[1]==="humidor"&&s[2]?{view:"labels",humidorId:s[2]}:{view:"labels"}:s[0]==="gathering"&&s[1]?s[2]==="edit"?{view:"gathering-form",id:s[1]}:{view:"gathering",id:s[1]}:s[0]==="humidor"&&s[1]?s[1]==="new"?{view:"humidor-form"}:{view:"humidor-form",id:s[1]}:{view:"humidors"}}function Ul(a){try{return decodeURIComponent(a)}catch{return a}}function v(a,s,e=!1){let t=Ui+Gi(s);e?history.replaceState(history.state,"",t):history.pushState({vitola:!0},"",t),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:e}}))}function j(a){history.state?.vitola?history.back():v(a,{view:"humidors"},!0)}function Re(a,s,e){return l`<div class="card gone">
    <h2>${s}</h2>
    <p class="muted">${e}</p>
    <div class="row wrap">
      <button class="primary" @click=${()=>v(a,{view:"humidors"},!0)}>${i("common.goneAllHumidors")}</button>
      <button @click=${()=>v(a,{view:"journal"},!0)}>${i("common.goneJournal")}</button>
    </div>
  </div>`}var _a="",dt=(a,s)=>`${a}${_a}${s}`;function Gl(a){let[s="",e=""]=a.split(_a);return{shelf:s,compartment:e}}var Ct=(a,s)=>s&&a?.compartments?.[s]||[],fe=(a,s)=>[a,a?s:null].filter(Boolean).join(" \xB7 ");function Zt(a,s,e){if(!a?.shelves.length)return u;let t=dt(s.shelf,s.shelf?s.compartment:"");return l`<label class="field">
    ${i("humidors.shelf")}
    <select @change=${r=>e(Gl(r.target.value))}>
      <option value=${dt("","")} ?selected=${!s.shelf}>${i("humidors.noShelf")}</option>
      ${a.shelves.map(r=>l`<option value=${dt(r,"")} ?selected=${t===dt(r,"")}>${r}</option>
          ${Ct(a,r).map(n=>l`<option value=${dt(r,n)} ?selected=${t===dt(r,n)}>${r} › ${n}</option>`)}`)}
    </select>
  </label>`}var ba=["24h","7d","30d","1y"],ct={history:(a,s,e,t=!0)=>a.callWS({type:"vitola/climate/history",humidor_id:s,period:e,series:t}),purchases:(a,s)=>a.callWS({type:"vitola/climate/purchases",cigar_id:s})},ql={"24h":"climate.period24h","7d":"climate.period7d","30d":"climate.period30d","1y":"climate.period1y"},Kl={"24h":"climate.last24h","7d":"climate.last7d","30d":"climate.last30d","1y":"climate.last1y"},ya=a=>i(ql[a]);function ei(a,s=!1){let e=a.humidification_low;return e?s?i("climate.runningLow",{rate:q(-e.slope*7,"%"),days:e.days,latest:q(e.latest,"%"),min:q(a.target_humidity_min,"%")}):i("climate.runningLowShort"):""}function q(a,s,e=1){if(a==null||isNaN(a))return"\u2014";let t=10**e,r=Math.round(a*t)/t;return s?s==="%"||s.startsWith("\xB0")?`${r}${s}`:`${r} ${s}`:String(r)}var ka=a=>a.locale?.language||a.language;function Xt(a,s){return new Date(s).toLocaleDateString(ka(a),{month:"short",day:"numeric"})}function Yl(a,s){return new Date(s).toLocaleTimeString(ka(a),{hour:"numeric",minute:"2-digit"})}function qi(a,s,e=2){return a?new Date(a).getTime()-new Date(s).getTime()>e*36e5:!1}function wa(a,s,e,t){let r=e.figures;if(!r)return"";let n=e.unit,o=qi(r.data_from,s.start),d=Xt(a,r.data_from),c=o?i("climate.spanSince",{date:d}):i(Kl[s.period]),h={average:q(r.average,n),min:q(r.min,n),max:q(r.max,n)},p=[];if(t==="humidity"&&r.in_range!=null){let{min:m,max:f}=s.target;p.push(i("climate.inRange",{percent:Math.round(r.in_range),span:c,min:m,max:f})),p.push(i("climate.figures",h))}else p.push(o?i("climate.figuresSince",{...h,date:d}):i("climate.figuresOver",{...h,span:c}));if(r.swing&&r.swing.value>0){let m=q(r.swing.value,n);p.push(s.period==="24h"?i("climate.swingAt",{value:m,time:Yl(a,r.swing.at)}):i("climate.swingOn",{value:m,date:Xt(a,r.swing.at)}))}return p.join(" ")}function $a(a){let s=a.humidity?.figures;if(!s)return"";let e=a.humidity.unit,t=`${q(s.min,e,0)}\u2013${q(s.max,e,0)}`;return s.in_range!=null?i("climate.cardInRange",{percent:Math.round(s.in_range),range:t}):i("climate.cardRange",{range:t})}function xa(a,s){switch(a.status){case"no_statistics":return s==="24h"||s==="7d"?i("climate.noHistory",{entity:a.entity_id}):i("climate.noStatistics",{entity:a.entity_id});case"no_data":return i("climate.noHistoryYet",{entity:a.entity_id});default:return""}}var Ta=["days","weeks","months"],Jl=14,Ql=864e5,Je=a=>new Date(a+"T00:00:00"),Ca=a=>`${a.getFullYear()}-${String(a.getMonth()+1).padStart(2,"0")}-${String(a.getDate()).padStart(2,"0")}`,ti=(a,s)=>Math.round((s.getTime()-a.getTime())/Ql),Ia=()=>Je(Ca(new Date));function Yi(a,s,e){if(e==="days"||e==="weeks"){let d=new Date(a);return d.setDate(d.getDate()+s*(e==="weeks"?7:1)),d}let t=a.getMonth()+s,r=a.getFullYear()+Math.floor(t/12),n=t%12,o=new Date(r,n+1,0).getDate();return new Date(r,n,Math.min(a.getDate(),o))}var Ji=a=>a.into_humidor_on||a.received_on||a.ordered_on||a.created_at.slice(0,10);function ht(a){return a.aging_goal?Ca(Yi(Je(Ji(a)),a.aging_goal,a.aging_goal_unit||"months")):null}function ke(a){let s=ht(a);if(!s)return null;let e=Ia();return e>=Je(s)?"ready":ti(Je(Ji(a)),e)<Jl?"fresh":"resting"}var Sa={days:"aging.days",weeks:"aging.weeks",months:"aging.months",years:"aging.years"},Zl={days:"aging.unitDays",weeks:"aging.unitWeeks",months:"aging.unitMonths"};function ae(a,s){if(Sa[s])return i(Sa[s],{count:a});let e=s.replace(/s$/,"");return`${a} ${a===1?e:s}`}function Ki(a){if(a>=365){let s=Math.floor(a/365),e=Math.floor((a-s*365)/30.44);return e?i("aging.yearsMonths",{years:ae(s,"years"),months:ae(e,"months")}):ae(s,"years")}return a>=60?ae(Math.floor(a/30.44),"months"):a>=14?ae(Math.floor(a/7),"weeks"):ae(a,"days")}function Ha(a,s){return a?.aging_goal?{aging_goal:a.aging_goal,aging_goal_unit:a.aging_goal_unit??"months"}:s.default_aging_goal?{aging_goal:s.default_aging_goal,aging_goal_unit:s.default_aging_goal_unit??"weeks"}:{aging_goal:null,aging_goal_unit:"months"}}function ii(a,s){let e=Ia(),t=Math.max(0,ti(Je(Ji(s)),e)),r=t===0?i("aging.intoHumidorToday"):i("aging.rested",{span:Ki(t)}),n=s.box_date?` \xB7 ${i("aging.boxAge",{span:Ki(Math.max(0,ti(Je(s.box_date),e)))})}`:"",o=ht(s);if(!o)return`${ma(s)}${n}`;let d=ae(s.aging_goal,s.aging_goal_unit),c=ti(e,Je(o));return c<=0?i("aging.readySince",{date:B(a,o),rested:r,goal:d})+n:i("aging.readyOn",{date:B(a,o),left:Ki(c),rested:r,goal:d})+n}function we(a){return a?l`<span class="aging ${a}">${T("agingState",a)}</span>`:u}function ri(a){for(let s of["ready","resting","fresh"])if(a.includes(s))return s;return null}function Fe(a,s,e,t=i("common.none")){return l`<label class="field goal">
    ${a}
    <span class="goal-row">
      <input
        type="number"
        inputmode="numeric"
        min="1"
        step="1"
        placeholder=${t}
        .value=${s.amount}
        @input=${r=>e(r.target.value,s.unit)}
      />
      <select
        aria-label=${i("aging.unit")}
        @change=${r=>e(s.amount,r.target.value)}
      >
        ${Ta.map(r=>l`<option value=${r} ?selected=${s.unit===r}>${i(Zl[r])}</option>`)}
      </select>
    </span>
  </label>`}function $e(a,s){let e=parseInt(a,10);return{aging_goal:e>0?e:null,aging_goal_unit:Ta.includes(s)?s:"months"}}var Qi,U={users(a){return Qi??=a.callWS({type:"vitola/users"}).then(s=>s.users).catch(s=>{throw Qi=void 0,s}),Qi},log:(a,s,e,t,r)=>a.callWS({type:"vitola/gathering/log",gathering:s,...e?{own:e}:{},people:t,fill_conditions:r}),fromReview:(a,s)=>a.callWS({type:"vitola/gathering/from_review",review_id:s}),update:(a,s,e)=>a.callWS({type:"vitola/gathering/update",gathering_id:s,values:e}),remove:(a,s)=>a.callWS({type:"vitola/gathering/delete",gathering_id:s}),addPeople:(a,s,e)=>a.callWS({type:"vitola/gathering/add_people",gathering_id:s,people:e}),updatePerson:(a,s,e,t)=>a.callWS({type:"vitola/gathering/update_person",gathering_id:s,line_id:e,values:t}),removePerson:(a,s,e)=>a.callWS({type:"vitola/gathering/remove_person",gathering_id:s,line_id:e}),renameGuest:(a,s,e)=>a.callWS({type:"vitola/guest/rename",guest_id:s,name:e}),mergeGuest:(a,s,e)=>a.callWS({type:"vitola/guest/merge",guest_id:s,into_id:e}),forgetGuest:(a,s)=>a.callWS({type:"vitola/guest/delete",guest_id:s})},xe=a=>a.data.gatherings??[],ut=a=>[...a.data.guests??[]].sort((s,e)=>s.name.localeCompare(e.name)),X=(a,s)=>s?xe(a).find(e=>e.id===s):void 0;function si(a,s){let e=s.people.map(t=>t.user_id);return a.data.reviews.filter(t=>t.gathering_id===s.id).sort((t,r)=>e.indexOf(t.smoked_by)-e.indexOf(r.smoked_by)||t.created_at.localeCompare(r.created_at))}function oe(a,s,e){if(!s)return"";let t=a.find(r=>r.id===s)?.name||i("gathering.someone");return s===e?i("gathering.you",{name:t}):t}function Ne(a,s){return s&&a.data.guests?.find(e=>e.id===s)?.name||i("gathering.guest")}function Qe(a){return a.length<=1?a.join(""):i("gathering.namesAnd",{first:a.slice(0,-1).join(", "),last:a[a.length-1]})}function pt(a,s,e,t){let r=new Set,n=[];for(let o of e.people){let d=o.user_id?"u:"+o.user_id:"g:"+(o.guest_id??o.id);r.has(d)||(r.add(d),n.push(o.user_id?oe(s,o.user_id,t):Ne(a,o.guest_id)))}return n}function Pa(a,s,e,t){let r=X(a,e.gathering_id);if(!r)return[];let n={...r,people:r.people.filter(o=>o.user_id!==e.smoked_by)};return pt(a,s,n,t)}function ni(a,s){return s.cigar_id?_(a.cigars.get(s.cigar_id)):s.cigar_text||""}function ve(a,s,e){if(e.title)return e.title;let t=e.place_id?s.places.get(e.place_id)?.name:void 0;return t?i("gathering.atPlace",{place:t}):i("gathering.titleDefault",{when:ie(a,e.started_at)})}function La(a,s){if(!s)return[];let e=Date.now(),t=new Set(a.data.reviews.filter(r=>r.smoked_by===s&&r.gathering_id).map(r=>r.gathering_id));return xe(a).filter(r=>{let n=new Date(r.started_at).getTime();return!t.has(r.id)&&n<=e&&e-n<=24*3600*1e3})}function Zi(a,s){return a.people.some(e=>(e.user_id?"u:"+e.user_id:"g:"+e.guest_id)===s)}function Xi(a){let{humidor_humidity_7d:s,...e}=a;return e}var C=w`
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
`;var er=class extends k{constructor(){super(...arguments);this.userId=null;this._users=[]}static{this.properties={hass:{attribute:!1},userId:{attribute:!1},_users:{state:!0}}}connectedCallback(){super.connectedCallback(),U.users(this.hass).then(e=>this._users=e).catch(()=>{})}render(){return this.userId?oe(this._users,this.userId):u}static{this.styles=w`
    :host {
      display: inline;
    }
  `}};x("vitola-user-name",er);var tr=class extends k{constructor(){super(...arguments);this._users=[]}static{this.properties={hass:{attribute:!1},index:{attribute:!1},cigarId:{attribute:!1},_users:{state:!0}}}connectedCallback(){super.connectedCallback(),U.users(this.hass).then(e=>this._users=e).catch(()=>{})}render(){let e=this.index.settings,t=this.hass.user?.id,r=new Map;for(let d of this.index.reviewsOf(this.cigarId))d.score==null||!d.smoked_by||r.set(d.smoked_by,[...r.get(d.smoked_by)??[],d.score]);let n=xe(this.index).flatMap(d=>d.people.filter(c=>!c.user_id&&c.cigar_id===this.cigarId).map(c=>({g:d,p:c})));if(r.size<2&&!n.length)return u;let o=[...r.entries()].map(([d,c])=>({id:d,avg:c.reduce((h,p)=>h+p,0)/c.length,n:c.length})).sort((d,c)=>c.avg-d.avg);return l`<div class="card">
      ${o.length>1?l`<h3>${i("cigar.byPerson")}</h3>
            ${o.map(d=>l`<div class="line">
                <span class="grow">${oe(this._users,d.id,t)} <span class="muted">· ${i("cigar.reviewCount",{count:d.n})}</span></span>
                <span class="score">${Y(e,d.avg)}</span>
              </div>`)}`:u}
      ${n.length?l`<h3>${i("cigar.guestVerdicts")}</h3>
            <p class="muted hint">${i("cigar.guestVerdictsHint")}</p>
            ${n.map(({g:d,p:c})=>l`<div class="line link" @click=${()=>v(this,{view:"gathering",id:d.id})}>
                <span class="grow">${Ne(this.index,c.guest_id)} <span class="muted">· ${B(this.hass,d.started_at.slice(0,10))}</span>
                  ${c.note?l`<div class="muted clip">${i("cigar.noteQuote",{note:c.note})}</div>`:u}</span>
                ${c.score!=null?l`<span class="score guest">${Y(e,c.score)}</span>`:u}
              </div>`)}`:u}
    </div>`}static{this.styles=[C,w`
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
    `]}};x("vitola-cigar-people",tr);var Xl=24*3600,ed=12*3600*1e3,ir=new Map;function mt(a,s,e){let t=`/api/vitola/photos/${s}${e==="thumb"?"/thumb":""}`,r=ir.get(t);if(r&&Date.now()-r.at<ed)return r.url;let n=a.callWS({type:"auth/sign_path",path:t,expires:Xl}).then(o=>o.path);return n.catch(()=>ir.delete(t)),ir.set(t,{at:Date.now(),url:n}),n}var td=/image\/avif/i,id=15*1024*1024;async function nr(a){if(!td.test(a.type)&&a.size<=id)return a;try{return await rd(a)}catch{return a}}async function rd(a){let s=await createImageBitmap(a),e=Math.min(1,3e3/Math.max(s.width,s.height)),t=document.createElement("canvas");return t.width=Math.round(s.width*e),t.height=Math.round(s.height*e),t.getContext("2d").drawImage(s,0,0,t.width,t.height),new Promise((r,n)=>t.toBlob(o=>o?r(o):n(new Error(i("photos.couldNotRead"))),"image/jpeg",.9))}var rr=class extends k{constructor(){super(...arguments);this._src="";this._full="";this._loaded=""}static{this.properties={hass:{attribute:!1},photoId:{attribute:!1},_src:{state:!0},_full:{state:!0}}}willUpdate(){this.photoId&&this._loaded!==this.photoId&&(this._loaded=this.photoId,this._src="",mt(this.hass,this.photoId,"thumb").then(e=>this._src=e).catch(()=>{}))}async open(){this._full=await mt(this.hass,this.photoId,"full")}render(){return l`
      ${this._src?l`<img src=${this._src} alt="" loading="lazy" @click=${this.open} />`:l`<div class="blank"></div>`}
      ${this._full?l`<div class="lightbox" @click=${()=>this._full=""}><img src=${this._full} alt="" /></div>`:u}
    `}static{this.styles=w`
    :host {
      display: block;
    }
    img,
    .blank {
      width: 100%;
      height: 100%;
      object-fit: cover;
      border-radius: 8px;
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
  `}};x("vitola-photo",rr);var sr=class extends k{constructor(){super(...arguments);this.photoIds=[];this.kind="smoke";this.editable=!1;this.max=0;this.addLabel="";this._busy=0;this._error=""}static{this.properties={hass:{attribute:!1},photoIds:{attribute:!1},kind:{},editable:{type:Boolean},max:{type:Number},addLabel:{},_busy:{state:!0},_error:{state:!0}}}emit(e){this.photoIds=e,this.dispatchEvent(new CustomEvent("photos-changed",{detail:e}))}async picked(e){let t=e.target,r=[...t.files??[]];this.max&&(r=r.slice(0,Math.max(0,this.max-this.photoIds.length))),t.value="",this._error="";for(let n of r){this._busy++;try{let o=await S.upload(this.hass,await nr(n),this.kind,n.name);this.emit([...this.photoIds,o.id])}catch(o){this._error=y(o)}finally{this._busy--}}}render(){return!this.editable&&!this.photoIds.length?u:l`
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
    `}static{this.styles=[C,w`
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
    `]}};x("vitola-photos",sr);var ai=["high","normal","low"],Se={add:(a,s,e={})=>a.callWS({type:"vitola/wishlist/add",...s,values:e}),update:(a,s,e)=>a.callWS({type:"vitola/wishlist/update",entry_id:s,values:e}),remove:(a,s)=>a.callWS({type:"vitola/wishlist/remove",entry_id:s}),restore:(a,s)=>a.callWS({type:"vitola/wishlist/restore",entry_id:s})},ar=a=>a.data.wishlist??[],It=(a,s)=>ar(a).find(e=>e.cigar_id===s&&!e.bought_on);var or=class extends k{constructor(){super(...arguments);this.offer=!1;this._busy=!1;this._error=""}static{this.properties={hass:{attribute:!1},index:{attribute:!1},cigarId:{attribute:!1},offer:{type:Boolean},_busy:{state:!0},_error:{state:!0}}}async run(e){this._busy=!0,this._error="";try{await e()}catch(t){this._error=y(t)}finally{this._busy=!1}}render(){let e=It(this.index,this.cigarId),t=()=>v(this,{view:"wishlist"}),r=e?l`<span class="grow">
            <span class="heart on" aria-hidden="true">♥</span>
            <a href="#" class="plain" @click=${n=>(n.preventDefault(),t())}>${i("wishlist.onTheWishlist")}</a>
          </span>
          ${this.offer?u:l`<button class="link" ?disabled=${this._busy} @click=${()=>this.run(()=>Se.remove(this.hass,e.id))}>
                ${i("common.remove")}
              </button>`}`:l`<span class="grow muted">${this.offer?i("wishlist.offerBuyAgain"):i("wishlist.wantMore")}</span>
          <button ?disabled=${this._busy} @click=${()=>this.run(()=>Se.add(this.hass,{cigar_id:this.cigarId}))}>
            <span class="heart" aria-hidden="true">♡</span> ${i("wishlist.addToWishlist")}
          </button>`;return l`<div class="row">${r}</div>
      ${this._error?l`<div class="error-box">${this._error}</div>`:u}`}static{this.styles=[C,w`
      .heart {
        color: var(--error-color, #db4437);
      }
      .heart.on {
        margin-right: 4px;
      }
      a.plain {
        text-decoration: none;
      }
    `]}};x("vitola-wishlist-toggle",or);var lr=class extends k{constructor(){super(...arguments);this._open=null;this._error="";this._busy=!1;this._moveTo={humidorId:"",shelf:"",compartment:"",quantity:1};this._giveTo="";this._confirmSmoke=null;this._smoked=null;this._startPlace="";this._startFromLocation=!1;this._rested=[];this._restedKey="";this.deleteCigar=()=>{confirm(i("cigar.confirmDeleteCigar"))&&this.run(async()=>{await S.remove(this.hass,"cigar",this.cigarId),j(this)})}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},cigarId:{attribute:!1},_open:{state:!0},_error:{state:!0},_busy:{state:!0},_moveTo:{state:!0},_giveTo:{state:!0},_confirmSmoke:{state:!0},_smoked:{state:!0},_rested:{state:!0},_startPlace:{state:!0},_startFromLocation:{state:!0}}}willUpdate(e){if(!e.has("index")&&!e.has("cigarId"))return;let t=this.index.data.purchases.filter(d=>d.cigar_id===this.cigarId),r=new Set(t.map(d=>d.id)),n=JSON.stringify([this.cigarId,t.map(d=>[d.id,d.into_humidor_on,d.received_on]),this.index.data.holdings.filter(d=>r.has(d.purchase_id)).map(d=>d.humidor_id),this.index.data.humidors.map(d=>[d.id,d.humidity_entity,d.temperature_entity,d.calibrations?.length??0])]);if(n===this._restedKey)return;this._restedKey=n;let o=this.cigarId;ct.purchases(this.hass,o).then(d=>{o===this.cigarId&&(this._rested=d.purchases)}).catch(()=>this._rested=[])}renderRested(e){return this._rested.filter(t=>t.purchase_id===e).map(t=>{let r=[t.humidity,t.temperature].filter(h=>h&&h.status==="ok"&&h.average!=null);if(!r.length)return u;let n=this.index.humidors.get(t.humidor_id),o=r.map(h=>h.data_from).sort().pop(),d=r.map(h=>q(h.average,h.unit)),c={humidor:n?.name??i("cigar.aHumidor"),values:d.length>1?i("cigar.valuesAnd",{first:d[0],second:d[1]}):d[0],date:Xt(this.hass,o)};return l`<div class="muted rested">
          ${qi(o,t.since,24)?i("cigar.restedInSince",c):i("cigar.restedIn",c)}
        </div>`})}async run(e){this._busy=!0,this._error="";try{await e(),this._open=null}catch(t){this._error=y(t)}finally{this._busy=!1}}render(){let e=this.index.cigars.get(this.cigarId);if(!e)return Re(this,i("cigar.goneTitle"),i("cigar.goneText"));let t=this.index.holdingsOf(e.id),r=t.reduce((h,p)=>h+p.quantity,0),n=new Set(t.map(h=>h.purchase_id)),o=ri([...n].map(h=>ke(this.index.purchases.get(h)))),d=this.index.data.purchases.filter(h=>h.cigar_id===e.id).sort((h,p)=>(p.received_on??p.created_at).localeCompare(h.received_on??h.created_at)),c=[[i("cigar.specShape"),[T("shape",e.shape),e.box_pressed?i("common.boxPressed"):""].filter(Boolean).join(", ")],[i("cigar.specCap"),T("cap",e.cap)],[i("cigar.specSize"),me(this.hass,e)],[i("cigar.specWrapper"),e.wrapper],[i("cigar.specBinder"),e.binder],[i("cigar.specFiller"),e.filler.join(", ")],[i("cigar.specOrigin"),e.country_of_origin],[i("cigar.specStrength"),T("strength",e.strength)]].filter(([,h])=>h);return l`
      <div class="card">
        <div class="row">
          ${e.band_photo_id?l`<vitola-photo class="band" .hass=${this.hass} .photoId=${e.band_photo_id}></vitola-photo>`:u}
          <div class="grow">
            <h2>${_(e)}</h2>
            <span class="muted">${i("cigar.inStock",{count:r})}${e.low_stock_threshold!=null&&r<=e.low_stock_threshold?l` · <span class="bad">${i("cigar.low")}</span>`:u}</span>
            ${we(o)}
          </div>
          <button class="link" @click=${()=>v(this,{view:"cigar-form",id:e.id})}>${i("common.edit")}</button>
        </div>
        ${c.length?l`<dl>${c.map(([h,p])=>l`<dt>${h}</dt><dd>${p}</dd>`)}</dl>`:u}
        ${e.notes?l`<p class="notes">${e.notes}</p>`:u}
        ${e.photo_ids.length?l`<vitola-photos class="gallery" .hass=${this.hass} .photoIds=${e.photo_ids}></vitola-photos>`:u}
        <vitola-wishlist-toggle class="wish" .hass=${this.hass} .index=${this.index} .cigarId=${e.id}></vitola-wishlist-toggle>
      </div>

      ${this._error?l`<div class="error-box">${this._error}</div>`:u}
      ${this._smoked?l`<div class="card row smoked">
            <span class="grow">${i("cigar.oneTakenOut")}</span>
            <button class="primary" @click=${()=>v(this,{view:"review-form",purchaseId:this._smoked.purchaseId,humidorId:this._smoked.humidorId})}>
              ${i("cigar.reviewIt")}
            </button>
          </div>`:u}

      <div class="card">
        <div class="row">
          <h3 class="grow">${i("cigar.whereItIs")}</h3>
          <button class="link" @click=${()=>v(this,{view:"purchase",cigarId:e.id})}>${i("cigar.addMore")}</button>
        </div>
        ${t.length?t.map(h=>this.renderHolding(h)):l`<p class="muted">${i("cigar.noneLeft")}</p>`}
      </div>

      ${this.renderReviews(e.id)}
      <vitola-cigar-people .hass=${this.hass} .index=${this.index} .cigarId=${e.id}></vitola-cigar-people>

      <div class="card">
        <h3>${i("cigar.purchases")}</h3>
        ${d.map(h=>{let p=h.store_id?this.index.stores.get(h.store_id):void 0,m=h.price_total!=null?h.price_total/h.quantity:null;return l`<div class="purchase">
            <div class="row">
              <span class="grow">
                ${h.quantity} × ${T("packaging",h.packaging)}${p?l` · ${p.name}`:u}
                ${n.has(h.id)?we(ke(h)):u}
              </span>
              <span>${ee(this.hass,h.price_total,h.currency)}</span>
            </div>
            <div class="muted">
              ${B(this.hass,h.received_on??h.ordered_on??h.created_at.slice(0,10))}
              ${m!=null?l` · ${i("cigar.eachPrice",{price:ee(this.hass,m,h.currency)})}`:u}
              ${h.smoked_count?l` · ${i("cigar.smokedCount",{count:h.smoked_count})}`:u}
              ${h.given_away_count?l` · ${sd(h)}`:u}
              ${h.written_off_count?l` · ${i("cigar.writtenOffCount",{count:h.written_off_count})}`:u}
              ${h.order_id?l` · ${nd(this.index,h)}`:u}
              ${h.box_code?l` · ${i("cigar.boxCode",{code:h.box_code})}`:u}
              ${h.aging_goal?l` · ${i("cigar.restGoal",{goal:ae(h.aging_goal,h.aging_goal_unit)})}`:u}
              ${h.product_url?l` · <a href=${h.product_url} target="_blank" rel="noreferrer">${i("cigar.link")}</a>`:u}
            </div>
            ${this.renderRested(h.id)}
            <div class="actions small">
              <button class="link" @click=${()=>v(this,{view:"purchase-edit",id:h.id})}>${i("common.edit")}</button>
              <button class="link danger" ?disabled=${this._busy} @click=${()=>this.deletePurchase(h.id,h.quantity)}>
                ${i("cigar.deletePurchase")}
              </button>
            </div>
          </div>`})}
      </div>
      ${!d.length&&!this.index.reviewsOf(e.id).length?l`<div class="actions">
            <button class="danger" @click=${this.deleteCigar}>${i("cigar.deleteCigar")}</button>
          </div>`:u}
    `}renderHolding(e){let t=this.index.humidors.get(e.humidor_id),r=this.index.purchases.get(e.purchase_id),n=this._open?.holdingId===e.id?this._open.action:null;return l`<div class="holding">
      <div class="row">
        <div class="grow">
          <div>${t?.name??"?"}${e.shelf?l` · ${fe(e.shelf,e.compartment)}`:u}</div>
          <div class="muted">${we(ke(r))} ${ii(this.hass,r)}</div>
        </div>
        <span class="count">${e.quantity}</span>
      </div>
      <div class="row wrap buttons">
        <button class="primary" ?disabled=${this._busy} @click=${()=>this.toggle(e,"start")}>${i("cigar.startSmoke")}</button>
        <button ?disabled=${this._busy} @click=${()=>v(this,{view:"review-form",holdingId:e.id})}>
          ${i("cigar.smokeAndReview")}
        </button>
        <button class="smoke-one" ?disabled=${this._busy} @click=${()=>this.smoke(e)}>
          ${this._confirmSmoke===e.id?i("cigar.confirm"):i("cigar.smokeOne")}
        </button>
        <button ?disabled=${this._busy} @click=${()=>this.toggle(e,"move")}>${i("cigar.move")}</button>
        <button ?disabled=${this._busy} @click=${()=>this.toggle(e,"give")}>${i("cigar.giveAway")}</button>
        <button ?disabled=${this._busy} @click=${()=>this.toggle(e,"count")}>${i("cigar.fixCount")}</button>
      </div>
      ${n==="start"?this.renderStart(e):u}
      ${n==="move"?this.renderMove(e):u}
      ${n==="give"?this.renderGive(e):u}
      ${n==="count"?this.renderCount(e):u}
    </div>`}smoke(e){if(window.clearTimeout(this._confirmTimer),this._confirmSmoke!==e.id){this._confirmSmoke=e.id,this._confirmTimer=window.setTimeout(()=>this._confirmSmoke=null,4e3);return}this._confirmSmoke=null,this.run(async()=>{await S.takeOut(this.hass,e.id,1,"smoked"),this._smoked={purchaseId:e.purchase_id,humidorId:e.humidor_id}})}renderReviews(e){let t=this.index.reviewsOf(e),r=this.index.averageScore(t),n=this.index.settings;return l`<div class="card">
      <div class="row">
        <h3 class="grow">
          ${i("cigar.reviews")}${r!=null?l` <span class="muted normal">· ${i("cigar.averageScore",{score:Y(n,r)})}</span>`:u}
        </h3>
        ${t.length?l`<button class="link" @click=${()=>v(this,{view:"share",cigarId:e})}>${i("cigar.share")}</button>`:u}
        <button class="link" @click=${()=>v(this,{view:"review-form",cigarId:e})}>${i("cigar.logOne")}</button>
      </div>
      ${t.length?t.map(o=>l`<div class="review" @click=${()=>v(this,{view:"review",id:o.id})}>
              <div class="grow">
                <div>${o.favorite?l`<span class="star">★</span> `:u}${B(this.hass,o.started_at.slice(0,10))}${o.place_id?l` · ${this.index.places.get(o.place_id)?.name??""}`:u}${o.smoked_by?l` · <vitola-user-name .hass=${this.hass} .userId=${o.smoked_by}></vitola-user-name>`:u}</div>
                ${o.summary?l`<div class="muted clip">${o.summary}</div>`:u}
              </div>
              ${o.score!=null?l`<span class="score">${Y(n,o.score)}</span>`:u}
            </div>`):l`<p class="muted">${i("cigar.notSmokedYet")}</p>`}
    </div>`}moveTarget(e){let t=this.index.humidors.get(e.humidor_id),r=(t?.shelves??[]).flatMap(c=>[{shelf:c,compartment:""},...Ct(t,c).map(h=>({shelf:c,compartment:h}))]),n=c=>c.shelf===(e.shelf??"")&&c.compartment===(e.compartment??""),o=r.find(c=>c.shelf===e.shelf&&!n(c))??r.find(c=>!n(c));if(o)return{humidorId:e.humidor_id,...o};let d=this.index.data.humidors.find(c=>!c.archived&&c.id!==e.humidor_id);return d?{humidorId:d.id,shelf:"",compartment:""}:{humidorId:e.humidor_id,shelf:"",compartment:""}}toggle(e,t){if(this._open?.holdingId===e.id&&this._open.action===t){this._open=null;return}this._open={holdingId:e.id,action:t};let r=t==="move"?this.moveTarget(e):{humidorId:e.humidor_id,shelf:e.shelf??"",compartment:e.compartment??""};this._moveTo={...r,quantity:t==="give"?1:e.quantity},this._giveTo="",this._startPlace=this.index.defaultPlace(this.hass.user?.id)?.id??"",this._startFromLocation=!1,t==="start"&&this.index.settings.use_location&&this.suggestStartPlace(e.id)}async suggestStartPlace(e){let t=this._startPlace;try{let r=await S.where(this.hass);if(!(this._open?.holdingId===e&&this._open.action==="start")||this._startPlace!==t||!r.place_id||!this.index.places.has(r.place_id))return;this._startPlace=r.place_id,this._startFromLocation=!0}catch{}}renderStart(e){let t=this.index.sessionsFor(this.hass.user?.id).find(r=>r.smoked_by===this.hass.user?.id);return t?l`<div class="drawer row">
        <span class="grow">${i("cigar.smokeGoing",{name:_(this.index.cigars.get(t.cigar_id))})}</span>
        <button class="primary" @click=${()=>v(this,{view:"smoke",id:t.id})}>${i("cigar.openIt")}</button>
      </div>`:l`<div class="drawer fields">
      <label class="field">
        ${i("cigar.where")}
        <select
          @change=${r=>{this._startPlace=r.target.value,this._startFromLocation=!1}}
        >
          <option value="" ?selected=${!this._startPlace}>${i("common.notSet")}</option>
          ${this.index.data.places.map(r=>l`<option value=${r.id} ?selected=${r.id===this._startPlace}>${r.name}</option>`)}
        </select>
        ${this._startFromLocation?l`<span class="muted">${i("where.fromLocation")}</span>`:u}
      </label>
      <p class="muted wide">${i("cigar.startHint")}</p>
      <div class="actions wide">
        <button
          class="primary"
          ?disabled=${this._busy}
          @click=${()=>this.run(async()=>{let r=await S.smokeStart(this.hass,{holding_id:e.id,place_id:this._startPlace||null});v(this,{view:"smoke",id:r.id})})}
        >
          ${i("cigar.start")}
        </button>
      </div>
    </div>`}renderMove(e){let t=this.index.humidors.get(this._moveTo.humidorId);return l`<div class="drawer fields">
      <label class="field">
        ${i("cigar.toHumidor")}
        <select @change=${r=>this._moveTo={...this._moveTo,humidorId:r.target.value,shelf:"",compartment:""}}>
          ${this.index.shownHumidors().map(r=>l`<option value=${r.id} ?selected=${r.id===this._moveTo.humidorId}>${r.name}</option>`)}
        </select>
      </label>
      ${Zt(t,this._moveTo,r=>this._moveTo={...this._moveTo,...r})}
      ${this.quantityField(e.quantity)}
      <div class="actions wide">
        <button
          class="primary"
          ?disabled=${this._busy}
          @click=${()=>this.run(()=>S.move(this.hass,e.id,this._moveTo.humidorId,this._moveTo.shelf||null,this._moveTo.shelf&&this._moveTo.compartment||null,this._moveTo.quantity))}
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
          @click=${()=>this.run(()=>S.takeOut(this.hass,e.id,this._moveTo.quantity,"given_away",this._giveTo.trim()))}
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
        <button class="primary" ?disabled=${this._busy} @click=${()=>this.run(()=>S.adjust(this.hass,e.id,this._moveTo.quantity))}>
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
    </label>`}deletePurchase(e,t){confirm(i("cigar.confirmDeletePurchase",{count:t}))&&this.run(()=>S.remove(this.hass,"purchase",e))}static{this.styles=[C,w`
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
      .gallery,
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
    `]}};function sd(a){let s=[...new Set((a.given_away??[]).map(t=>t.to).filter(Boolean))],e=a.given_away_count;return s.length?i("cigar.givenAwayTo",{count:e,names:s.join(", ")}):i("cigar.givenAway",{count:e})}function nd(a,s){let e=a.data.purchases.filter(r=>r.order_id===s.order_id&&r.id!==s.id).length,t=s.order_number?i("cigar.orderNumber",{number:s.order_number}):i("cigar.oneOrder");return e?i("cigar.orderWithOthers",{order:t,count:e}):t}x("vitola-cigar-view",lr);function oi(a,s){return a.data.holdings.filter(e=>e.purchase_id===s&&e.quantity>0).sort((e,t)=>(a.humidors.get(e.humidor_id)?.name??"").localeCompare(a.humidors.get(t.humidor_id)?.name??"")||(e.shelf??"").localeCompare(t.shelf??""))[0]}var dr=class extends k{constructor(){super(...arguments);this.smoke=!1}static{this.properties={hass:{attribute:!1},index:{attribute:!1},purchaseId:{attribute:!1},smoke:{type:Boolean}}}render(){let e=this.index.purchases.get(this.purchaseId);if(!e)return Re(this,i("box.goneTitle"),i("box.goneText"));let t=this.index.cigars.get(e.cigar_id),r=this.index.data.holdings.filter(c=>c.purchase_id===e.id),n=r.reduce((c,h)=>c+h.quantity,0),o=oi(this.index,e.id),d=[T("packaging",e.packaging),e.box_code?i("box.code",{code:e.box_code}):"",e.box_date?i("box.boxDate",{date:B(this.hass,e.box_date)}):"",e.received_on?i("box.received",{date:B(this.hass,e.received_on)}):""].filter(Boolean);return l`
      <div class="card">
        <h2>${_(t)}</h2>
        <span class="muted">${d.join(" \xB7 ")}</span>
        ${n?l`<div class="spots">
              ${r.map(c=>l`<div class="row">
                  <span class="grow">${this.index.humidors.get(c.humidor_id)?.name??"?"}${c.shelf?` \xB7 ${fe(c.shelf,c.compartment)}`:""}</span>
                  <span class="count">${c.quantity}</span>
                </div>`)}
            </div>`:l`<p class="muted">
              ${e.given_away_count?i("box.noneLeftGiven",{smoked:e.smoked_count,given:e.given_away_count}):i("box.noneLeft",{smoked:e.smoked_count})}
              ${this.smoke?i("box.pickAnother"):""}
            </p>`}
        ${o?l`<div class="row wrap">
              <button class="primary" @click=${()=>v(this,{view:"review-form",holdingId:o.id})}>${i("box.logSmoke")}</button>
            </div>`:u}
      </div>
      <vitola-cigar-view .hass=${this.hass} .index=${this.index} .cigarId=${e.cigar_id}></vitola-cigar-view>
    `}static{this.styles=[C,w`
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
    `]}};x("vitola-box-view",dr);var Ea="vitola-band-scan-notice-seen",ad=6e4;function od(){try{return localStorage.getItem(Ea)==="1"}catch{return!1}}var cr=class extends k{constructor(){super(...arguments);this._step="idle";this._error="";this.picked=async e=>{let t=e.target,r=t.files?.[0];if(t.value="",!r)return;try{localStorage.setItem(Ea,"1")}catch{}this._error="",this._result=void 0,this._step="uploading";let n;try{n=(await S.upload(this.hass,await nr(r),"band",r.name)).id}catch(o){this._error=i("bandScan.uploadFailed",{error:y(o)}),this._step="idle";return}this.send("band-photo",n),this._step="reading";try{let o=await Promise.race([S.scanBand(this.hass,n),new Promise((d,c)=>setTimeout(()=>c(new Error(i("bandScan.readFailed",{error:i("bandScan.noAnswer")}))),ad))]);this._result=o,this.send("band-scanned",o)}catch(o){let d=y(o),c=i("bandScan.readFailed",{error:""}).trim();this._error=d.startsWith(c)||d.startsWith("Couldn't read the band")?d:i("bandScan.readFailed",{error:d})}finally{this._step="idle"}}}static{this.properties={hass:{attribute:!1},_status:{state:!0},_step:{state:!0},_error:{state:!0},_result:{state:!0}}}connectedCallback(){super.connectedCallback(),S.bandScanStatus(this.hass).then(e=>this._status=e).catch(()=>this._status=void 0)}get entityName(){let e=this._status;return e?.entities.find(t=>t.entity_id===e.entity_id)?.name||e?.entity_id||i("bandScan.yourEntity")}send(e,t,r=!1){this.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:r,composed:r}))}picker(e,t=!1){return l`<label class="button ${t?"primary":""}">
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
            </div>`:od()?l`<div class="row">${this.picker(i("bandScan.scanBand"))}<span class="muted">${i("bandScan.scanHint")}</span></div>`:l`<div class="row">
                <button @click=${()=>this._step="notice"}>${i("bandScan.scanBand")}</button>
                <span class="muted">${i("bandScan.scanHint")}</span>
              </div>`}
      ${this._error?l`<div class="error-box">${this._error} ${i("bandScan.errorKept")}</div>`:u}
      ${this._result&&!e?this.renderResult(this._result):u}
    </div>`}renderResult(e){let t=Object.keys(e.suggestions).length;return l`<div class="result">
      ${e.matches.length?l`<p>${i("bandScan.alreadyIn")}</p>
            ${e.matches.map(r=>l`<div class="row match">
                <span class="grow">${r.label}${r.exact?"":l` <span class="muted">${i("bandScan.closeMatch")}</span>`}</span>
                <button @click=${()=>this.send("use-cigar",r.cigar_id,!0)}>${i("bandScan.useThisCigar")}</button>
              </div>`)}
            <p class="muted">${i("bandScan.orKeep")}</p>`:u}
      ${t?l`<p class="muted">${i("bandScan.fromScanHint")}</p>`:u}
    </div>`}static{this.styles=[C,w`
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
    `]}};x("vitola-band-scan",cr);var ur=["cigarillo","robusto","toro","corona","petit_corona","corona_gorda","churchill","double_corona","lancero","lonsdale","panatela","gordo","rothschild","belicoso","torpedo","pyramid","perfecto","salomon","figurado","culebra","cheroot","other"],ld=["triple_cap","pigtail","flag","sweet_tip"],dd=["mild","mild_medium","medium","medium_full","full"],hr=class extends k{constructor(){super(...arguments);this.values={};this.scan=!1;this._fromScan=new Set}static{this.properties={hass:{attribute:!1},values:{attribute:!1},scan:{type:Boolean},_fromScan:{state:!0}}}set(e,t){this._fromScan.has(e)&&(this._fromScan=new Set([...this._fromScan].filter(r=>r!==e))),this.values={...this.values,[e]:t},this.dispatchEvent(new Event("change"))}applyScan(e){let t=new Set(this._fromScan),r={...this.values};for(let[n,o]of Object.entries(e.suggestions)){let d=n;!o||r[d]!=null&&r[d]!==""||(r[d]=o,t.add(d))}this._fromScan=t,this.values=r,this.dispatchEvent(new Event("change"))}mark(e){return this._fromScan.has(e)?l` <span class="from-scan">${i("cigarForm.fromScan")}</span>`:u}text(e,t,r="",n=!1){return l`<label class="field ${n?"wide":""}">
      ${t}${this.mark(e)}
      <input
        .value=${this.values[e]??""}
        placeholder=${r}
        @input=${o=>this.set(e,o.target.value)}
      />
    </label>`}select(e,t,r,n="\u2014"){let o=this.values[e]??"";return l`<label class="field">
      ${t}${this.mark(e)}
      <select @change=${d=>this.set(e,d.target.value||null)}>
        <option value="" ?selected=${!o}>${n}</option>
        ${r.map(d=>l`<option value=${d} ?selected=${d===o}>${T(e,d)}</option>`)}
      </select>
    </label>`}render(){let e=Wi(this.hass),t=this.values.length_mm,r=t==null?"":String(e?Z(t/25.4,3):Z(t,1));return l`${this.scan?l`<vitola-band-scan
            .hass=${this.hass}
            @band-photo=${n=>this.set("band_photo_id",n.detail)}
            @band-scanned=${n=>this.applyScan(n.detail)}
          ></vitola-band-scan>`:u}
      <div class="fields">
      ${this.text("brand",i("cigarForm.brand"),"Padr\xF3n")} ${this.text("line",i("cigarForm.line"),"1964 Anniversary")}
      ${this.text("vitola_name",i("cigarForm.vitolaName"),"Exclusivo")} ${this.select("shape",i("cigarForm.shape"),ur)}
      <label class="field">
        ${e?i("cigarForm.lengthInches"):i("cigarForm.lengthMm")}
        <input
          type="number"
          inputmode="decimal"
          step="any"
          min="0"
          .value=${r}
          @input=${n=>{let o=n.target.value,d=parseFloat(o);this.set("length_mm",o===""||isNaN(d)?null:Z(e?d*25.4:d,1))}}
        />
      </label>
      <label class="field">
        ${i("cigarForm.ringGauge")}
        <input
          type="number"
          inputmode="numeric"
          min="1"
          .value=${this.values.ring_gauge==null?"":String(this.values.ring_gauge)}
          @input=${n=>{let o=parseInt(n.target.value,10);this.set("ring_gauge",isNaN(o)?null:o)}}
        />
      </label>
      ${this.select("cap",i("cigarForm.cap"),ld,i("cigarForm.capPlain"))}
      <label class="check">
        <input
          type="checkbox"
          .checked=${this.values.box_pressed??!1}
          @change=${n=>this.set("box_pressed",n.target.checked)}
        />
        ${i("cigarForm.boxPressed")}
      </label>
      ${this.text("wrapper",i("cigarForm.wrapper"),"Habano, Ecuador")} ${this.text("binder",i("cigarForm.binder"))}
      <label class="field">
        ${i("cigarForm.filler")}
        <input
          .value=${(this.values.filler??[]).join(", ")}
          placeholder=${i("cigarForm.fillerPlaceholder")}
          @change=${n=>this.set("filler",n.target.value.split(",").map(o=>o.trim()).filter(Boolean))}
        />
      </label>
      ${this.text("country_of_origin",i("cigarForm.country"),"Nicaragua")}
      ${this.select("strength",i("cigarForm.strength"),dd)}
      <label class="field">
        ${i("cigarForm.lowStock")}
        <input
          type="number"
          inputmode="numeric"
          min="0"
          placeholder=${i("cigarForm.lowStockOff")}
          .value=${this.values.low_stock_threshold==null?"":String(this.values.low_stock_threshold)}
          @input=${n=>{let o=parseInt(n.target.value,10);this.set("low_stock_threshold",isNaN(o)?null:o)}}
        />
      </label>
      ${Fe(i("cigarForm.restGoal"),{amount:this.values.aging_goal==null?"":String(this.values.aging_goal),unit:this.values.aging_goal_unit??"months"},(n,o)=>{let d=$e(n,o);this.values={...this.values,...d},this.dispatchEvent(new Event("change"))},i("cigarForm.restGoalDefault"))}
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
    </div>`}static{this.styles=[C,w`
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
    `]}};x("vitola-cigar-fields",hr);var pr=class extends k{constructor(){super(...arguments);this._error="";this._busy=!1;this.save=async()=>{if(!this._values?.brand?.trim())return void(this._error=i("cigarForm.needsBrand"));this._busy=!0,this._error="";try{let{created_by:e,...t}=this._values;await S.update(this.hass,"cigar",this.cigarId,t),j(this)}catch(e){this._error=y(e)}finally{this._busy=!1}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},cigarId:{attribute:!1},_values:{state:!0},_error:{state:!0},_busy:{state:!0}}}connectedCallback(){if(super.connectedCallback(),this._values)return;let e=this.index.cigars.get(this.cigarId);if(e){let{id:t,created_at:r,updated_at:n,...o}=e;this._values={...o}}}render(){return this._values?l`
      <div class="card">
        <vitola-cigar-fields
          .hass=${this.hass}
          .values=${this._values}
          @change=${e=>this._values=e.target.values}
        ></vitola-cigar-fields>
      </div>
      ${this._error?l`<div class="error-box">${this._error}</div>`:u}
      <div class="actions">
        <button @click=${()=>j(this)}>${i("common.cancel")}</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>${i("common.save")}</button>
      </div>
    `:l`<div class="card">${i("cigarForm.deleted")}</div>`}static{this.styles=[C]}};x("vitola-cigar-form",pr);function F(a,s,e,t={}){let r=t.label??(o=>tt(String(o))),n=t.clearable??!0;return l`<div class="segmented" role="group">
    ${a.map(o=>l`<button
        type="button"
        aria-pressed=${o===s?"true":"false"}
        @click=${()=>e(o===s&&n?null:o)}
      >
        ${r(o)}
      </button>`)}
  </div>`}var Ra=[62,65,69,72],cd=["salt_75",...Ra.map(a=>`boveda_${a}`),"reference","manual"],hd=["temperature","manual_temperature"],ud=8,Aa=a=>a==="salt_75"?75:a.startsWith("boveda_")?Number(a.slice(7)):null;function Ma(a){return a==="salt_75"?i("calibration.kindSalt"):a.startsWith("boveda_")?i("calibration.kindBoveda",{percent:a.slice(7)}):a==="reference"?i("calibration.kindReference"):a==="temperature"?i("calibration.kindTemperature"):i("calibration.kindManual")}function mr(a,s){let e=q(Math.abs(a),s);return a<0?`\u2212${e}`:`+${e}`}var gr=class extends k{constructor(){super(...arguments);this._open=!1;this._quantity="humidity";this._kind="boveda_69";this._reference="";this._reading=null;this._offset="";this._busy=!1;this._error="";this.read=async()=>{this._busy=!0,this._error="";try{this._reading=await this.hass.callWS({type:"vitola/calibration/reading",humidor_id:this.humidor.id,quantity:this._quantity}),this.suggest()}catch(e){this._error=y(e)}finally{this._busy=!1}};this.save=async()=>{let e=parseFloat(this._offset.replace(",","."));if(isNaN(e))return;let t=this.unit(this._quantity);if(this._quantity==="humidity"&&Math.abs(e)>ud&&!confirm(i("calibration.farOff",{offset:mr(e,t)})))return;let r=this._kind==="manual_temperature"?"temperature":this._kind,n={type:"vitola/calibration/save",humidor_id:this.humidor.id,kind:r,offset:e};this.typedOffset||(this._reference!==""&&(n.reference=parseFloat(this._reference.replace(",","."))),this._reading?.reading!=null&&(n.reading=this._reading.reading)),this._busy=!0,this._error="";try{await this.hass.callWS({...n}),this._open=!1}catch(o){this._error=y(o)}finally{this._busy=!1}}}static{this.properties={hass:{attribute:!1},humidor:{attribute:!1},_open:{state:!0},_quantity:{state:!0},_kind:{state:!0},_reference:{state:!0},_reading:{state:!0},_offset:{state:!0},_busy:{state:!0},_error:{state:!0}}}unit(e){if(e==="humidity")return"%";let t=this.humidor.temperature_entity;return t&&this.hass.states[t]?.attributes.unit_of_measurement||null}quantities(){let e=[];return this.humidor.humidity_entity&&e.push("humidity"),this.humidor.temperature_entity&&e.push("temperature"),e}start(){let e=this.quantities()[0];this._open=!0,this.pickQuantity(e)}pickQuantity(e){this._quantity=e,this.pickKind(e==="humidity"?this.nearestBoveda():"temperature")}nearestBoveda(){let e=(this.humidor.target_humidity_min+this.humidor.target_humidity_max)/2;return`boveda_${Ra.reduce((r,n)=>Math.abs(n-e)<Math.abs(r-e)?n:r)}`}pickKind(e){this._kind=e,this._reading=null,this._offset="",this._error="";let t=Aa(e);this._reference=t==null?"":String(t)}get typedOffset(){return this._kind==="manual"||this._kind==="manual_temperature"}suggest(){let e=parseFloat(this._reference),t=this._reading?.reading;t==null||isNaN(e)||(this._offset=String(Math.round((e-t)*10)/10))}async removeEntry(e){if(confirm(i("calibration.confirmRemove",{date:this.when(e.on)})))try{await this.hass.callWS({type:"vitola/calibration/remove",humidor_id:this.humidor.id,on:e.on})}catch(t){this._error=y(t)}}async setReminder(e){try{await S.update(this.hass,"humidor",this.humidor.id,{calibration_reminder_months:e})}catch(t){this._error=y(t)}}when(e){return new Date(e).toLocaleDateString(this.hass.locale?.language||this.hass.language,{year:"numeric",month:"short",day:"numeric"})}status(e){let t=this.humidor,r=(e==="humidity"?t.humidity_offset:t.temperature_offset)??0,n=e==="humidity"?i("calibration.humidity"):i("calibration.temperature");if(!r)return i("calibration.notCorrected",{what:n});let o=[...t.calibrations??[]].reverse().find(c=>c.kind==="temperature"==(e==="temperature")),d=mr(r,this.unit(e));return o?i("calibration.corrected",{what:n,offset:d,date:this.when(o.on)}):i("calibration.correctedAlways",{what:n,offset:d})}render(){let e=this.humidor,t=[...e.calibrations??[]].reverse(),r=e.calibration_reminder_months??null;return l`<div class="card">
      <h3>${i("calibration.title")}</h3>
      ${this.quantities().map(n=>l`<p class="status">${this.status(n)}</p>`)}
      ${this._open?this.renderFlow():l`<button @click=${()=>this.start()}>${i("calibration.calibrate")}</button>`}
      ${this._error?l`<div class="error-box">${this._error}</div>`:u}
      ${t.length?l`<h4>${i("calibration.history")}</h4>
            <ul>
              ${t.map((n,o)=>{let d=n.kind==="temperature"?"temperature":"humidity",c=this.unit(d),h=t.findIndex(p=>p.kind==="temperature"==(d==="temperature"))===o;return l`<li class="row">
                  <span class="grow">
                    ${i("calibration.entry",{date:this.when(n.on),kind:Ma(n.kind),offset:mr(n.offset,c)})}
                    ${n.reference!=null&&n.reading!=null?l`<span class="muted small">
                          (${i("calibration.entryNumbers",{reference:q(n.reference,c),reading:q(n.reading,c)})})</span
                        >`:u}
                  </span>
                  ${h?l`<button class="link danger" @click=${()=>this.removeEntry(n)}>${i("calibration.removeLatest")}</button>`:u}
                </li>`})}
            </ul>`:u}
      ${e.humidity_entity?l`<div class="row wrap reminder">
              <label class="check">
                <input type="checkbox" .checked=${r!=null} @change=${n=>this.setReminder(n.target.checked?6:null)} />
                ${i("calibration.reminder")}
              </label>
              ${r!=null?l`<label class="field every">
                    ${i("calibration.reminderEvery")}
                    <input
                      type="number"
                      min="1"
                      max="60"
                      .value=${String(r)}
                      @change=${n=>{let o=parseInt(n.target.value,10);o>=1&&o<=60&&this.setReminder(o)}}
                    />
                  </label>`:u}
            </div>
            ${r!=null?l`<p class="muted small">${i("calibration.reminderHelp")}</p>`:u}`:u}
    </div>`}renderFlow(){let e=this.quantities(),t=this._quantity==="humidity"?cd:hd,r=this.unit(this._quantity),n=Aa(this._kind),o=this._kind==="reference"||this._kind==="temperature",d=this._kind==="salt_75"?i("calibration.howSalt"):n!=null?i("calibration.howBoveda",{percent:n}):this._kind==="reference"?i("calibration.howReference"):this._kind==="temperature"?i("calibration.howThermometer"):i("calibration.howManual"),c=this._reading;return l`<div class="flow">
      ${e.length>1?l`<div class="label">${i("calibration.which")}</div>
            ${F(e,this._quantity,h=>h&&this.pickQuantity(h),{clearable:!1,label:h=>h==="humidity"?i("calibration.humidity"):i("calibration.temperature")})}`:u}
      <label class="field">
        ${i("calibration.test")}
        <select @change=${h=>this.pickKind(h.target.value)}>
          ${t.map(h=>l`<option value=${h} ?selected=${h===this._kind}>
              ${h==="temperature"?i("calibration.kindThermometer"):Ma(h)}
            </option>`)}
        </select>
      </label>
      <p class="note">${i("calibration.appCorrects")}</p>
      <p>${d}</p>
      ${this._quantity==="humidity"&&!this.typedOffset?l`<p class="muted small">${i("calibration.bovedaBetter")}</p>`:u}
      ${this.typedOffset?u:l`<p class="muted small">${i("calibration.duringTest")}</p>`}
      ${this.typedOffset?u:l`<div class="fields">
            ${o?l`<label class="field">
                  ${i("calibration.reference")}${r?` (${r})`:""}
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
              <button ?disabled=${this._busy||o&&this._reference===""} @click=${this.read}>
                ${this._busy?i("calibration.reading"):i("calibration.readNow")}
              </button>
            </div>
          </div>
          ${c?l`<p>
                ${c.reading==null?i("calibration.noReading"):c.source==="history"?i("calibration.readHistory",{value:q(c.reading,r),count:c.minutes}):i("calibration.readCurrent",{value:q(c.reading,r)})}
              </p>`:u}`}
      ${this.typedOffset||c?.reading!=null?l`<label class="field">
              ${i("calibration.offset")}${r?` (${r})`:""}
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
    </div>`}static{this.styles=[C,w`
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
    `]}};x("vitola-calibrate",gr);var He=180,z={left:40,right:10,top:10,bottom:24},Fa={"24h":5*6e4,"7d":30*6e4,"30d":36e5,"1y":864e5};function pd(a){let s=a/4;for(let e of[.2,.5,1,2,5,10,20,50])if(e>=s)return e;return 100}var fr=class extends k{constructor(){super(...arguments);this.points=[];this.period="7d";this.start="";this.end="";this.unit=null;this.band=null;this.marker=null;this.openings=[];this.locale="en";this.color="var(--primary-color)";this.label="";this._width=0;this._picked=null}static{this.properties={points:{attribute:!1},period:{attribute:!1},start:{attribute:!1},end:{attribute:!1},unit:{attribute:!1},band:{attribute:!1},marker:{attribute:!1},openings:{attribute:!1},locale:{attribute:!1},color:{attribute:!1},label:{attribute:!1},_width:{state:!0},_picked:{state:!0}}}connectedCallback(){super.connectedCallback(),this._observer=new ResizeObserver(e=>{let t=Math.floor(e[0].contentRect.width);t&&t!==this._width&&(this._width=t)}),this._observer.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this._observer?.disconnect()}willUpdate(e){(e.has("points")||e.has("period"))&&(this._picked=null)}render(){let e=this._width,t=new Date(this.start).getTime(),r=new Date(this.end).getTime();if(!e||!(r>t))return l`<div style="height:${He}px"></div>`;let n=this.points,o=e-z.left-z.right,d=He-z.top-z.bottom,c=1/0,h=-1/0;for(let[,,H,M]of n)c=Math.min(c,H),h=Math.max(h,M);if(this.band&&(c=Math.min(c,this.band.min),h=Math.max(h,this.band.max)),!isFinite(c))return u;h-c<1&&(c-=.5,h+=.5);let p=pd(h-c);c=Math.floor(c/p)*p,h=Math.ceil(h/p)*p;let m=H=>z.left+(H-t)/(r-t)*o,f=H=>z.top+(1-(H-c)/(h-c))*d,g=Fa[this.period]/2,b=[],E=[];for(let H of n)E.length&&H[0]-E[E.length-1][0]>Fa[this.period]*2.5&&(b.push(E),E=[]),E.push(H);E.length&&b.push(E);let I=H=>H.map((M,P)=>`${P?"L":"M"}${m(M[0]+g).toFixed(1)},${f(M[1]).toFixed(1)}`).join("")+(H.length===1?"h2":""),L=H=>H.map((M,P)=>`${P?"L":"M"}${m(M[0]+g).toFixed(1)},${f(M[3]).toFixed(1)}`).join("")+[...H].reverse().map(M=>`L${m(M[0]+g).toFixed(1)},${f(M[2]).toFixed(1)}`).join("")+"Z",A=[];for(let H=c;H<=h+1e-9;H+=p)A.push(Math.round(H*100)/100);let $=this.xTicks(t,r),R=this.marker?new Date(this.marker+"T00:00:00").getTime():NaN,O=this._picked!=null?n[this._picked]:null,V=H=>this.openings.some(([M,P])=>M<H[0]+2*g&&P>H[0]);return l`
      <div class="readout" aria-live="polite">
        ${O?l`<span>${this.when(O[0]+g)}</span>
              <b>${q(O[1],this.unit)}</b>
              ${O[2]!==O[3]?l`<span class="muted">${q(O[2],this.unit)}–${q(O[3],this.unit)}</span>`:u}
              ${V(O)?l`<span class="door-text">${i("door.graphOpen")}</span>`:u}`:l`<span class="muted">${this.label}</span>`}
      </div>
      <svg
        width=${e}
        height=${He}
        viewBox="0 0 ${e} ${He}"
        role="img"
        aria-label=${this.label}
        @pointerdown=${this.pick}
        @pointermove=${this.pick}
      >
        ${this.band?G`<rect class="band" x=${z.left} width=${o}
              y=${f(this.band.max)} height=${Math.max(f(this.band.min)-f(this.band.max),0)}></rect>`:u}
        ${this.openings.map(([H,M])=>{let P=m(Math.max(H,t)),N=m(Math.min(M,r));return N<z.left||P>e-z.right?u:G`<rect class="door" x=${P} width=${Math.max(N-P,1.5)} y=${z.top} height=${d}></rect>
            <rect class="door-tick" x=${P} width=${Math.max(N-P,1.5)} y=${He-z.bottom-3} height="3"></rect>`})}
        ${A.map(H=>G`<line class="grid" x1=${z.left} x2=${e-z.right} y1=${f(H)} y2=${f(H)}></line>
            <text class="axis" x=${z.left-6} y=${f(H)+4} text-anchor="end">${q(H,this.unit,1)}</text>`)}
        ${$.map(([H,M])=>G`<line class="grid" x1=${m(H)} x2=${m(H)} y1=${z.top} y2=${He-z.bottom}></line>
            <text class="axis" x=${m(H)} y=${He-6} text-anchor="middle">${M}</text>`)}
        ${b.map(H=>G`<path class="envelope" style="fill:${this.color}" d=${L(H)}></path>
            <path class="line" style="stroke:${this.color}" d=${I(H)}></path>`)}
        ${R>=t&&R<=r?G`<line class="marker" x1=${m(R)} x2=${m(R)} y1=${z.top} y2=${He-z.bottom}></line>
              <text class="marker-text" x=${Math.min(m(R)+4,e-z.right-4)} y=${z.top+10}
                text-anchor=${m(R)>e-90?"end":"start"}>${i("climate.markerHumidification")}</text>`:u}
        ${O?G`<line class="pick" x1=${m(O[0]+g)} x2=${m(O[0]+g)} y1=${z.top} y2=${He-z.bottom}></line>
              <circle class="dot" style="fill:${this.color}" cx=${m(O[0]+g)} cy=${f(O[1])} r="4"></circle>`:u}
      </svg>
    `}pick(e){if(e.type==="pointermove"&&e.pointerType!=="mouse")return;let t=this.points;if(!t.length)return;let r=e.currentTarget.getBoundingClientRect(),n=new Date(this.start).getTime(),o=new Date(this.end).getTime(),d=n+(e.clientX-r.left-z.left)/(r.width-z.left-z.right)*(o-n),c=0;for(let h=1;h<t.length;h++)Math.abs(t[h][0]-d)<Math.abs(t[c][0]-d)&&(c=h);this._picked=c}when(e){let t=new Date(e);return this.period==="1y"?t.toLocaleDateString(this.locale,{month:"short",day:"numeric"}):t.toLocaleString(this.locale,{weekday:this.period==="30d"?void 0:"short",month:this.period==="30d"?"short":void 0,day:this.period==="30d"?"numeric":void 0,hour:"numeric",minute:"2-digit"})}xTicks(e,t){let r=[],n=new Date(e),o=h=>p=>new Date(p).toLocaleString(this.locale,h),d,c;for(this.period==="24h"?(n.setMinutes(0,0,0),n.setHours(Math.ceil(n.getHours()/6)*6),d=o({hour:"numeric"}),c=h=>h.setHours(h.getHours()+6)):this.period==="7d"?(n.setHours(24,0,0,0),d=o({weekday:"short"}),c=h=>h.setDate(h.getDate()+1)):this.period==="30d"?(n.setHours(24,0,0,0),d=o({month:"short",day:"numeric"}),c=h=>h.setDate(h.getDate()+7)):(n.setHours(0,0,0,0),n.setDate(1),n.setMonth(n.getMonth()+1),d=o({month:"short"}),c=h=>h.setMonth(h.getMonth()+(this._width<500?2:1)));n.getTime()<t;c(n))n.getTime()>e&&r.push([n.getTime(),d(n.getTime())]);return r}static{this.styles=w`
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
  `}};x("vitola-climate-graph",fr);var md={"24h":"climate.last24h","7d":"climate.last7d","30d":"climate.last30d","1y":"climate.last1y"};function gd(a){if(a<60)return i("door.seconds",{n:Math.round(a)});let s=Math.round(a/60);return s<60?i("door.minutes",{n:s}):i("door.hours",{h:Math.floor(s/60),m:s%60})}function Na(a,s,e,t,r){let n=s.figures;if(!n)return i("door.noHistory",{entity:s.entity_id});let o=a.locale?.language||a.language,c=new Date(n.data_from).getTime()-new Date(t).getTime()>2*36e5?i("door.spanSince",{date:new Date(n.data_from).toLocaleDateString(o,{month:"short",day:"numeric"})}):i(md[e]);if(!n.count)return i("door.notOpened",{span:c});let h=[i("door.opened",{count:n.count,span:c})];if(n.days>=2){let p=new Intl.NumberFormat(o,{maximumFractionDigits:n.count/n.days<10?1:0}).format(n.count/n.days);h.push(i("door.perDay",{perDay:p}))}return n.longest_seconds>0&&h.push(i("door.longest",{duration:gd(n.longest_seconds)})),r&&h.push(i("door.marked")),h.join(" ")}function Oa(a,s){return!!s.door_entity&&a[s.door_entity]?.state==="on"}var vr=class extends k{constructor(){super(...arguments);this._period="7d";this._climate=null;this._error="";this._loading=!1;this._loadedKey="";this._request=0}static{this.properties={hass:{attribute:!1},index:{attribute:!1},humidorId:{attribute:!1},_period:{state:!0},_climate:{state:!0},_error:{state:!0},_loading:{state:!0}}}willUpdate(e){let t=this.index?.humidors.get(this.humidorId),r=t?[t.id,this._period,t.humidity_entity,t.temperature_entity,t.target_humidity_min,t.target_humidity_max,t.humidification_changed_on,t.calibrations?.length??0,t.door_entity].join("|"):"";r&&r!==this._loadedKey&&(e.has("index")||e.has("_period")||e.has("humidorId"))&&(this._loadedKey=r,this.load())}async load(){let e=++this._request;this._loading=!0,this._error="";try{let t=await ct.history(this.hass,this.humidorId,this._period);e===this._request&&(this._climate=t)}catch(t){e===this._request&&(this._error=y(t))}finally{e===this._request&&(this._loading=!1)}}render(){let e=this.index.humidors.get(this.humidorId);if(!e)return l`<div class="card">${i("climate.deleted")}</div>`;let t=this._climate?.period===this._period&&this._climate.humidor_id===e.id?this._climate:null;return l`
      <div class="card">
        <div class="row">
          <h2 class="grow">${e.name}</h2>
          <button class="link" @click=${()=>v(this,{view:"humidor-form",id:e.id})}>${i("common.edit")}</button>
        </div>
        ${F(ba,this._period,r=>r&&(this._period=r),{clearable:!1,label:r=>ya(r)})}
        ${e.humidification_low?l`<p class="bad">${ei(e,!0)}</p>
              <p class="muted small">${i("climate.runningLowMaybe")}</p>`:u}
        ${this._error?l`<div class="error-box">${this._error}</div>`:u}
        ${t?this.renderClimate(t):l`<p class="muted">${this._loading?i("common.loading"):""}</p>`}
      </div>
      ${e.humidity_entity||e.temperature_entity?l`<vitola-calibrate .hass=${this.hass} .humidor=${e}></vitola-calibrate>`:u}
    `}renderClimate(e){if(e.status==="no_sensor")return l`<p class="muted">${i("climate.noSensor")}</p>`;if(e.status==="no_recorder")return l`<p class="muted">${i("climate.noRecorder")}</p>`;let t=e.humidification_changed_on;return l`
      ${e.humidity?this.renderSensor(e,e.humidity,"humidity"):u}
      ${e.temperature?this.renderSensor(e,e.temperature,"temperature"):u}
      ${e.door?l`<h3>${i("door.title")}</h3>
            <p class="figure">
              ${Na(this.hass,e.door,e.period,e.start,[e.humidity,e.temperature].some(r=>r?.points?.length))}
            </p>`:u}
      ${t?l`<p class="muted small">
            ${new Date(t+"T00:00:00").getTime()>=new Date(e.start).getTime()?i("climate.humidificationChangedMarked",{date:B(this.hass,t)}):i("climate.humidificationChanged",{date:B(this.hass,t)})}
          </p>`:u}
      ${[e.humidity,e.temperature].some(r=>r?.source==="statistics"&&r.figures)?l`<p class="muted small">
            ${e.period==="1y"?i("climate.statisticsDaily"):i("climate.statisticsHourly")}
          </p>`:u}
    `}renderSensor(e,t,r){let n=r==="humidity"?i("climate.humidity"):i("climate.temperature");return!t.figures||!t.points?.length?l`<h3>${n}</h3>
        <p class="muted">${xa(t,e.period)||i("climate.noHistoryYet",{entity:t.entity_id})}</p>`:l`
      <h3>${n}</h3>
      <vitola-climate-graph
        .points=${t.points}
        .period=${e.period}
        .start=${e.start}
        .end=${e.end}
        .unit=${t.unit}
        .band=${r==="humidity"?e.target:null}
        .marker=${r==="humidity"?e.humidification_changed_on:null}
        .openings=${e.door?.openings??[]}
        .locale=${this.hass.locale?.language||this.hass.language}
        .color=${r==="humidity"?"var(--primary-color)":"var(--warning-color, #ff9800)"}
        .label=${r==="humidity"?i("climate.graphLabelTarget",{min:e.target.min,max:e.target.max}):i("climate.graphLabel")}
      ></vitola-climate-graph>
      <p class="figure">${wa(this.hass,e,t,r)}</p>
    `}static{this.styles=[C,w`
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
    `]}};x("vitola-climate-view",vr);var le={start:(a,s,e)=>a.callWS({type:"vitola/count/start",humidor_id:s,shelf:e}),get:(a,s)=>a.callWS({type:"vitola/count/get",count_id:s}),set:(a,s,e,t)=>a.callWS({type:"vitola/count/set",count_id:s,rows:e,...t!=null?{step:t}:{}}),addRow:(a,s,e,t,r,n)=>a.callWS({type:"vitola/count/add_row",count_id:s,shelf:e,compartment:t,cigar_id:r,counted:n}),removeRow:(a,s,e)=>a.callWS({type:"vitola/count/remove_row",count_id:s,row_id:e}),refresh:(a,s)=>a.callWS({type:"vitola/count/refresh",count_id:s}),discard:(a,s)=>a.callWS({type:"vitola/count/discard",count_id:s}),apply:(a,s)=>a.callWS({type:"vitola/count/apply",count_id:s}),undo:(a,s)=>a.callWS({type:"vitola/count/undo",count_id:s})},li=(a,s)=>(a.data.counts??[]).filter(e=>e.humidor_id===s),di=(a,s)=>li(a,s).find(e=>e.status==="open"),Ba=(a,s)=>li(a,s).filter(e=>e.status==="applied").sort((e,t)=>(t.applied_at??"").localeCompare(e.applied_at??""))[0],ja=a=>(a.data.counts??[]).filter(s=>s.status==="applied").sort((s,e)=>(e.applied_at??"").localeCompare(s.applied_at??""))[0];function de(a,s,e){return a?s?`${a} \xB7 ${s}`:a:e&&!e.shelves.length?i("count.inHumidor"):i("count.outsideShelf")}var Oe=a=>a.shelf?i("count.shelfScope",{shelf:a.shelf}):i("count.wholeHumidor");function De(a,s){if(!s)return"";let e=Math.floor((Date.now()-new Date(s).getTime())/864e5),t=new Intl.RelativeTimeFormat(a.locale?.language||a.language,{numeric:"auto"});return e<1?i("count.today"):e<14?t.format(-e,"day"):e<60?t.format(-Math.floor(e/7),"week"):e<730?t.format(-Math.floor(e/30.44),"month"):t.format(-Math.floor(e/365),"year")}var Va=(a,s)=>a.shelf===s.shelf&&a.compartment===s.compartment;function _r(a,s){let e=[],t=s.shelf?[s.shelf]:a.shelves;for(let r of t){let n=a.compartments?.[r]??[];(!n.length||s.rows.some(o=>o.shelf===r&&!o.compartment))&&e.push({shelf:r,compartment:null}),n.forEach(o=>e.push({shelf:r,compartment:o}))}s.shelf||e.push({shelf:null,compartment:null});for(let r of s.rows){let n={shelf:r.shelf,compartment:r.compartment};e.some(o=>Va(o,n))||e.push(n)}return e}var br=(a,s)=>a.rows.filter(e=>Va(e,s)),ci=(a,s,e)=>s===a.humidor_id&&(a.shelf==null||e===a.shelf);function hi(a){let s=new Map;for(let e of a.rows)if(!(e.counted==null||e.counted>=e.expected))for(let t of e.resolutions){if(t.action!=="moved"||t.humidor_id!==a.humidor_id)continue;let r=t.shelf||null,n=r&&t.compartment||null;if(!ci(a,a.humidor_id,r))continue;let o=a.rows.find(d=>d.cigar_id===e.cigar_id&&d.shelf===r&&d.compartment===n);o&&o!==e&&s.set(o.id,(s.get(o.id)??0)+(t.quantity||0))}return s}var Pe=(a,s)=>a.counted==null?0:a.counted-a.expected-(s.get(a.id)??0),Ht=["smoked","given_away","moved","written_off"],Pt=["moved_here","still_here","quantity"],Da={smoked:"count.actionSmoked",given_away:"count.actionGivenAway",moved:"count.actionMoved",written_off:"count.actionWrittenOff",moved_here:"count.actionMovedHere",still_here:"count.actionStillHere",quantity:"count.actionQuantity"},yr=a=>a in Da?i(Da[a]):a;function Wa(a){return a==="lost"?i("count.reasonLost"):a==="damaged"?i("count.reasonDamaged"):a==="unknown"?i("count.reasonUnknown"):a}function za(a){return a==="lost"?i("count.reasonLostInline"):a==="damaged"?i("count.reasonDamagedInline"):a==="unknown"?i("count.reasonUnknownInline"):a}function Lt(a,s,e){return a.holdingsOf(e).filter(t=>!ci(s,t.humidor_id,t.shelf)).sort((t,r)=>r.quantity-t.quantity)}var gt=(a,s)=>a.data.purchases.filter(e=>e.cigar_id===s).sort((e,t)=>(t.received_on??t.created_at).localeCompare(e.received_on??e.created_at));function ft(a,s,e){return e==="smoked"?s.smoked_count-a.data.reviews.filter(t=>t.purchase_id===s.id).length:e==="given_away"?s.given_away_count:s.written_off_count??0}function Ua(a,s,e,t){if(t<0)return[{action:"smoked",quantity:-t}];if(t===0)return[];let r=Lt(a,s,e.cigar_id)[0];if(r)return[{action:"moved_here",quantity:t,holding_id:r.id}];let n=Object.keys(e.holdings).map(o=>a.holdings.get(o)?.purchase_id).find(Boolean);return[{action:"quantity",quantity:t,purchase_id:n??gt(a,e.cigar_id)[0]?.id??null}]}function ui(a,s){if(s===0)return!0;let e=s<0?Ht:Pt;return a.resolutions.length>0&&a.resolutions.every(t=>e.includes(t.action)&&t.quantity>=1)&&a.resolutions.reduce((t,r)=>t+r.quantity,0)===Math.abs(s)}var kr=class extends k{constructor(){super(...arguments);this._error="";this._busy=!1}static{this.properties={hass:{attribute:!1},index:{attribute:!1},humidorId:{attribute:!1},_error:{state:!0},_busy:{state:!0}}}render(){let e=this.index.humidors.get(this.humidorId),t=di(this.index,this.humidorId),r=li(this.index,this.humidorId).filter(o=>o.status!=="open").sort((o,d)=>(d.applied_at??"").localeCompare(o.applied_at??"")),n=ja(this.index);return l`
      <div class="row summary">
        <span class="grow muted">${e?.name??r[0]?.humidor_name??""}</span>
      </div>
      ${this._error?l`<div class="error-box">${this._error}</div>`:u}
      ${t?l`<div class="card row">
            <span class="grow">${i("count.openNotice",{scope:Oe(t),ago:De(this.hass,t.started_at)})}</span>
            <button class="primary" @click=${()=>v(this,{view:"count",id:t.id})}>${i("count.resume")}</button>
          </div>`:u}
      ${r.length?r.map(o=>this.renderCount(o,o.id===n?.id)):l`<p class="muted">${i("count.noCounts")}</p>`}
    `}renderCount(e,t){return l`<div class="card ${e.status==="undone"?"undone":""}">
      <div class="row">
        <div class="grow">
          <h2>${ie(this.hass,e.applied_at)}</h2>
          <div class="muted">
            ${Oe(e)} · ${i("count.rowsChecked",{count:e.rows_checked})}
            ${e.applied_by_name?l` · ${e.applied_by_name}`:u}
          </div>
        </div>
        ${e.status==="undone"?l`<span class="chip">${i("count.undone")}</span>`:l`<span class="chip">${e.differences.length?i("count.offChip",{count:e.differences.length}):i("count.allMatched")}</span>`}
      </div>
      ${e.differences.map(r=>this.renderDifference(r))}
      ${t?l`<div class="actions">
            <button class="danger" ?disabled=${this._busy} @click=${()=>this.undo(e)}>${i("count.undoCount")}</button>
          </div>`:u}
    </div>`}renderDifference(e){let t=this.index.humidors.get(this.humidorId);return l`<div class="diff">
      <div class="row">
        <span class="grow">${e.cigar}</span>
        <span class="muted">${e.expected} → ${e.counted}</span>
      </div>
      <div class="muted">
        ${de(e.shelf,e.compartment,t)}${e.found?` \xB7 ${i("count.found")}`:""}${e.moved_in?` \xB7 ${i("count.movedInThisCount",{count:e.moved_in})}`:""}
      </div>
      ${e.resolutions.length?l`<ul>
            ${e.resolutions.map(r=>l`<li>${this.partText(r)}</li>`)}
          </ul>`:u}
    </div>`}partText(e){let t=i("common.sticks",{count:e.quantity});switch(e.action){case"smoked":return e.on?i("count.partSmokedOn",{sticks:t,on:e.on}):i("count.partSmoked",{sticks:t});case"given_away":return e.to?i("count.partGivenAwayTo",{sticks:t,to:e.to}):i("count.partGivenAway",{sticks:t});case"written_off":return i("count.partWrittenOff",{sticks:t,reason:za(e.reason??"unknown")});case"moved":return i("count.partMoved",{sticks:t,where:`${e.humidor??i("count.anotherHumidor")}${e.shelf?` \xB7 ${de(e.shelf,e.compartment??null)}`:""}`});case"moved_here":{let r=e.from_spot;return i("count.partMovedHere",{sticks:t,where:r?`${r.humidor??""}${r.shelf?` \xB7 ${de(r.shelf,r.compartment)}`:""}`:i("count.elsewhere")})}case"still_here":return e.from==="smoked"?i("count.partStillHereSmoked",{sticks:t}):e.from==="given_away"?i("count.partStillHereGivenAway",{sticks:t}):e.from==="written_off"?i("count.partStillHereWrittenOff",{sticks:t}):i("count.partStillHere",{sticks:t});case"quantity":return i("count.partQuantity",{sticks:t})}return t}async undo(e){if(confirm(i("count.undoConfirm"))){this._busy=!0,this._error="";try{await le.undo(this.hass,e.id)}catch(t){this._error=y(t)}finally{this._busy=!1}}}static{this.styles=[C,w`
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
    `]}};x("vitola-count-history",kr);var pi=l`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z" /></svg>`,wr=class extends k{constructor(){super(...arguments);this._step=0;this._error="";this._busy=!1;this._finder=!1;this._query="";this._seq=0;this._loaded="";this.recount=async()=>{let e=this._view;if(!e)return;let t=e.changed;if(this._busy=!0,await this.call(()=>le.refresh(this.hass,e.count.id))){let r=this._view.count,o=this.steps(r).findIndex(d=>t.some(c=>c.shelf===d.shelf&&c.compartment===d.compartment));o>=0&&this.goTo(o)}this._busy=!1};this.apply=async()=>{let e=this._view;if(e){this._busy=!0,this._error="";try{this._done=await le.apply(this.hass,e.count.id)}catch(t){this._error=y(t),await this.fetch(!1)}finally{this._busy=!1}}};this.discard=async()=>{let e=this._view;if(!(!e||!confirm(i("count.discardConfirm"))))try{await le.discard(this.hass,e.count.id),v(this,{view:"humidors"},!0)}catch(t){this._error=y(t)}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},countId:{attribute:!1},_view:{state:!0},_step:{state:!0},_error:{state:!0},_busy:{state:!0},_finder:{state:!0},_query:{state:!0},_done:{state:!0}}}willUpdate(e){e.has("countId")&&this.countId!==this._loaded?(this._loaded=this.countId,this._view=void 0,this._done=void 0,this.fetch(!0)):e.has("index")&&this._view&&!this._done&&this.fetch(!1)}async fetch(e){await this.call(()=>le.get(this.hass,this.countId),e)}async call(e,t=!1){let r=++this._seq;try{let n=await e();return r===this._seq&&(this._view=n,t&&(this._step=Math.min(n.count.step,this.steps(n.count).length))),this._error="",!0}catch(n){return this._error=y(n),r===this._seq&&n?.code==="not_found"&&(this._view=void 0),!1}}get humidor(){return this._view?this.index.humidors.get(this._view.count.humidor_id):void 0}steps(e){let t=this.index.humidors.get(e.humidor_id);return t?_r(t,e):[]}edit(e){let t=this._view;if(!t)return;let r=t.count.rows.map(n=>{let o=e.find(d=>d.row.id===n.id);return o?{...n,..."counted"in o?{counted:o.counted??null}:{},...o.resolutions?{resolutions:o.resolutions}:{}}:n});this._view={...t,count:{...t.count,rows:r}},this.call(()=>le.set(this.hass,t.count.id,e.map(({row:n,...o})=>({id:n.id,...o}))))}setCount(e,t){this.edit([{row:e,counted:Math.max(0,t)}])}goTo(e){let t=this._view;t&&(this._step=e,this._finder=!1,window.scrollTo?.({top:0}),this.call(()=>le.set(this.hass,t.count.id,[],e)))}render(){if(this._done)return this.renderDone(this._done);let e=this._view;if(!e)return this._error?l`<div class="error-box">${this._error}</div>
            <button @click=${()=>v(this,{view:"humidors"},!0)}>${i("count.backToHumidors")}</button>`:l`<p class="muted">${i("common.loading")}</p>`;let t=e.count;if(t.status!=="open")return l`<div class="card">
        <p>${i("count.finished")}</p>
        <button @click=${()=>v(this,{view:"count-history",humidorId:t.humidor_id})}>${i("count.pastCounts")}</button>
      </div>`;let r=this.humidor;if(!r)return l`<div class="card">
        <p>${i("count.humidorGone")}</p>
        <button class="danger" @click=${this.discard}>${i("count.discard")}</button>
      </div>`;let n=_r(r,t),o=Math.min(this._step,n.length);return l`
      ${this._error?l`<div class="error-box">${this._error}</div>`:u}
      ${e.changed.length?this.renderChanged(e.changed,r):u}
      ${o<n.length?this.renderStep(t,r,n,o):this.renderReview(t,r,n)}
      <div class="leave">
        <button class="link" @click=${()=>v(this,{view:"humidors"})}>${i("count.leaveForLater")}</button>
        <button class="link danger" @click=${this.discard}>${i("count.discard")}</button>
      </div>
    `}renderChanged(e,t){return l`<div class="card warn" role="alert">
      <h2>${i("count.changedTitle")}</h2>
      <p class="muted">${i("count.changedText")}</p>
      <ul>
        ${e.map(r=>l`<li>${r.cigar} · ${de(r.shelf,r.compartment,t)}: ${r.before} → ${r.after}</li>`)}
      </ul>
      <button class="primary" ?disabled=${this._busy} @click=${this.recount}>${i("count.countAgain")}</button>
    </div>`}renderStep(e,t,r,n){let o=r[n],d=br(e,o).sort((p,m)=>_(this.index.cigars.get(p.cigar_id)).localeCompare(_(this.index.cigars.get(m.cigar_id)))),c=d.filter(p=>p.counted==null),h=e.rows.filter(p=>p.counted!=null).length;return l`
      <div class="card head">
        <div class="row">
          <div class="grow">
            <div class="muted">${t.name} · ${Oe(e)}</div>
            <h2>${de(o.shelf,o.compartment,t)}</h2>
          </div>
          <span class="chip">${i("count.stepOf",{n:n+1,total:r.length})}</span>
        </div>
        <div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax=${r.length} aria-valuenow=${n+1}>
          <span style="width:${(n+1)/r.length*100}%"></span>
        </div>
        <div class="muted small">${i("count.rowsCounted",{done:h,total:e.rows.length})}</div>
      </div>
      <div class="card">
        ${d.length?d.map(p=>this.renderRow(p)):l`<p class="muted">${i("count.nothingListed")}</p>`}
        <div class="spot-actions">
          ${c.length?l`<button class="primary wide" @click=${()=>this.edit(c.map(p=>({row:p,counted:p.expected})))}>
                ${pi} ${i("count.allCorrect")}
              </button>`:u}
          <button class="wide" @click=${()=>this._finder=!this._finder} aria-expanded=${this._finder?"true":"false"}>
            ${i("count.addFound")}
          </button>
        </div>
        ${this._finder?this.renderFinder(e,o):u}
      </div>
      <div class="bottom">
        <button ?disabled=${n===0} @click=${()=>this.goTo(n-1)}>${i("common.back")}</button>
        <button class="primary" @click=${()=>this.goTo(n+1)}>
          ${n+1<r.length?i("count.next"):i("count.review")}
        </button>
      </div>
    `}renderRow(e){let t=this.index.cigars.get(e.cigar_id),r=ne(t),n=e.counted!=null&&e.counted===e.expected,o=e.counted!=null?e.counted-e.expected:0,d=e.counted??e.expected;return l`<div class="crow ${e.counted==null?"":n?"is-ok":"is-diff"}">
      <div class="row">
        ${r?l`<vitola-photo class="thumb" .hass=${this.hass} .photoId=${r}></vitola-photo>`:l`<span class="thumb blank"></span>`}
        <div class="grow">
          <div class="name">${_(t)}${e.found?l` <span class="chip">${i("count.found")}</span>`:u}</div>
          <div class="muted">
            ${t&&me(this.hass,t)?l`${me(this.hass,t)} · `:u}${i("count.expected",{expected:e.expected})}
            ${e.counted!=null&&!n?l` · <span class="bad">${o>0?"+":"\u2212"}${Math.abs(o)}</span>`:u}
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
          ${pi} ${i("count.correct")}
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
    </div>`}async removeRow(e){let t=this._view;t&&await this.call(()=>le.removeRow(this.hass,t.count.id,e.id))}renderFinder(e,t){let r=this._query.trim().toLowerCase(),n=new Set(br(e,t).map(d=>d.cigar_id)),o=this.index.data.cigars.filter(d=>!n.has(d.id)).map(d=>({c:d,elsewhere:Lt(this.index,e,d.id).reduce((c,h)=>c+h.quantity,0)})).filter(({c:d})=>!r||_(d).toLowerCase().includes(r)).sort((d,c)=>+(c.elsewhere>0)-+(d.elsewhere>0)||_(d.c).localeCompare(_(c.c))).slice(0,30);return l`<div class="finder">
      <input
        type="search"
        placeholder=${i("count.findCigar")}
        aria-label=${i("count.findCigar")}
        .value=${this._query}
        @input=${d=>this._query=d.target.value}
      />
      ${o.map(({c:d,elsewhere:c})=>l`<button class="pick" @click=${()=>this.addFound(t,d.id)}>
          <span class="grow">${_(d)}</span>
          <span class="muted">${c?i("count.elsewhereCount",{count:c}):i("count.noneInStock")}</span>
        </button>`)}
      <p class="muted">
        ${i("count.notInVitola")}
        <button class="link" @click=${()=>v(this,{view:"purchase",humidorId:e.humidor_id})}>${i("count.addPurchase")}</button>
        ${i("count.putItOn",{spot:de(t.shelf,t.compartment,this.humidor)})}
      </p>
    </div>`}async addFound(e,t){let r=this._view;r&&(this._finder=!1,this._query="",await this.call(()=>le.addRow(this.hass,r.count.id,e.shelf,e.compartment,t,1)))}updated(){let e=this._view;if(!e||e.count.status!=="open"||this._done)return;let t=this.steps(e.count);if(this._step<t.length)return;let r=hi(e.count),n=e.count.rows.filter(o=>o.counted!=null).map(o=>({row:o,n:Pe(o,r)})).filter(({row:o,n:d})=>d!==0&&!ui(o,d)).map(({row:o,n:d})=>this.kindFits(o,d)?o.resolutions.length===1?{row:o,resolutions:[{...o.resolutions[0],quantity:Math.abs(d)}]}:null:{row:o,resolutions:Ua(this.index,e.count,o,d)}).filter(o=>o!==null);n.length&&this.edit(n)}kindFits(e,t){let r=t<0?Ht:Pt;return e.resolutions.length>0&&e.resolutions.every(n=>r.includes(n.action))}renderReview(e,t,r){let n=hi(e),o=e.rows.filter(g=>g.counted==null),d=g=>r.findIndex(b=>b.shelf===g.shelf&&b.compartment===g.compartment),c=e.rows.filter(g=>g.counted!=null&&Pe(g,n)!==0).sort((g,b)=>d(g)-d(b)),h=e.rows.filter(g=>g.counted!=null&&g.counted!==g.expected).length,p=e.rows.filter(g=>g.counted!=null&&Pe(g,n)===0&&(n.get(g.id)??0)>0),m=!o.length&&c.every(g=>ui(g,Pe(g,n)))&&!this._view?.changed.length,f=r.findIndex(g=>o.some(b=>b.shelf===g.shelf&&b.compartment===g.compartment));return l`
      <div class="card head">
        <div class="muted">${t.name} · ${Oe(e)} · ${i("count.started",{ago:De(this.hass,e.started_at)})}</div>
        <h2>${i("count.review")}</h2>
        <div class="muted">${i("count.rowsTotal",{count:e.rows.length})} · ${i("count.differences",{count:h})}</div>
      </div>
      ${o.length?l`<div class="card warn">
            ${i("count.uncounted",{count:o.length})}
            <button class="link" @click=${()=>this.goTo(Math.max(0,f))}>${i("count.goThere")}</button>
          </div>`:u}
      ${!c.length&&!o.length?l`<div class="card ok-card">
            <h2>${pi} ${i("count.everythingMatches")}</h2>
            <p class="muted">${i("count.matchesText")}</p>
          </div>`:u}
      ${c.map(g=>this.renderDiff(e,t,g,Pe(g,n),n.get(g.id)??0))}
      ${p.length?l`<div class="card">
            <h3>${i("count.explainedTitle")}</h3>
            ${p.map(g=>l`<div class="muted">
                ${_(this.index.cigars.get(g.cigar_id))} · ${de(g.shelf,g.compartment,t)}: ${i("count.movedHere",{count:n.get(g.id)})}
              </div>`)}
          </div>`:u}
      <div class="bottom">
        <button @click=${()=>this.goTo(Math.max(0,r.length-1))}>${i("common.back")}</button>
        <button class="primary" ?disabled=${!m||this._busy} @click=${this.apply}>
          ${c.length?i("count.applyCount"):i("count.saveCount")}
        </button>
      </div>
    `}renderDiff(e,t,r,n,o){let d=this.index.cigars.get(r.cigar_id),c=r.resolutions,h=c.reduce((f,g)=>f+g.quantity,0),p=ui(r,n),m=f=>this.edit([{row:r,resolutions:f}]);return l`<div class="card diff">
      <div class="row">
        <div class="grow">
          <div class="name">${_(d)}</div>
          <div class="muted">
            ${de(r.shelf,r.compartment,t)} · ${i("count.expectedCounted",{expected:r.expected,counted:r.counted})}
            ${o?l` · ${i("count.movedHere",{count:o})}`:u}
          </div>
        </div>
        <span class="chip ${n<0?"minus":"plus"}">${n<0?i("count.missing",{count:Math.abs(n)}):i("count.extra",{count:Math.abs(n)})}</span>
      </div>
      <h3>${n<0?i("count.whatHappened"):i("count.whereFrom")}</h3>
      ${c.map((f,g)=>this.renderPart(e,r,n,f,g,m))}
      ${p?u:l`<div class="bad small">${i("count.reasonsCover",{total:h,count:Math.abs(n)})}</div>`}
      ${Math.abs(n)>1&&c.length<Math.abs(n)?l`<button class="link" @click=${()=>m(this.split(c,n))}>${i("count.split")}</button>`:u}
    </div>`}split(e,t){let r=e.map(h=>({...h})),n=r.reduce((h,p)=>p.quantity>h.quantity?p:h,r[0]);n&&n.quantity>1&&(n.quantity-=1);let o=new Set(r.map(h=>h.action)),d=t<0?Ht:Pt,c=d.find(h=>!o.has(h))??d[0];return[...r,{action:c,quantity:n&&n.quantity>=1?1:Math.abs(t)}]}renderPart(e,t,r,n,o,d){let c=t.resolutions,h=m=>d(c.map((f,g)=>g===o?{...f,...m}:f)),p=r<0?Ht:Pt;return l`<div class="part">
      ${c.length>1?l`<div class="row">
            <div class="stepper small" role="group" aria-label=${i("count.sticksLabel")}>
              <button aria-label=${i("count.oneFewer")} ?disabled=${n.quantity<=1} @click=${()=>h({quantity:n.quantity-1})}>−</button>
              <span class="qty">${n.quantity}</span>
              <button aria-label=${i("count.oneMore")} @click=${()=>h({quantity:n.quantity+1})}>+</button>
            </div>
            <span class="grow muted">${i("count.stickUnit",{count:n.quantity})}</span>
            <button class="link" @click=${()=>d(c.filter((m,f)=>f!==o))}>${i("common.remove")}</button>
          </div>`:u}
      ${F(p,n.action,m=>m&&h(this.fresh(e,t,m,n.quantity)),{clearable:!1,label:m=>yr(m)})}
      ${this.renderDetails(e,t,n,h,d,o)}
    </div>`}fresh(e,t,r,n){let o={action:r,quantity:n};if(r==="moved_here"&&(o.holding_id=Lt(this.index,e,t.cigar_id)[0]?.id??null),r==="quantity"){let d=Object.keys(t.holdings).map(c=>this.index.holdings.get(c)?.purchase_id).find(Boolean);o.purchase_id=d??gt(this.index,t.cigar_id)[0]?.id??null}if(r==="still_here"){let d=gt(this.index,t.cigar_id).find(c=>["smoked","given_away","written_off"].some(h=>ft(this.index,c,h)>0));o.purchase_id=d?.id??null,o.from=d?["smoked","given_away","written_off"].find(c=>ft(this.index,d,c)>0)??null:null}if(r==="written_off"&&(o.reason="unknown"),r==="moved"){let d=this.index.data.humidors.find(c=>c.id!==e.humidor_id&&!c.archived);o.humidor_id=d?.id??e.humidor_id}return o}renderDetails(e,t,r,n,o,d){let c=h=>l`<label class="field">
      ${h}
      <input type="date" .value=${r.on??""} @change=${p=>n({on:p.target.value||null})} />
    </label>`;switch(r.action){case"smoked":return l`<div class="fields">${c(i("count.smokedOn"))}</div>
          <div class="muted small">${i("count.smokedNote")}</div>`;case"given_away":return l`<div class="fields">
          <label class="field">
            ${i("count.givenTo")}
            <input .value=${r.to??""} @change=${h=>n({to:h.target.value})} />
          </label>
          ${c(i("count.givenOn"))}
        </div>`;case"written_off":return l`${F(["lost","damaged","unknown"],r.reason??"unknown",h=>h&&n({reason:h}),{clearable:!1,label:h=>Wa(h)})}
          <div class="fields">${c(i("count.noticedOn"))}</div>
          <div class="muted small">${i("count.writtenOffNote")}</div>`;case"moved":return this.renderMoveTo(e,t,r,n);case"moved_here":return this.renderMoveFrom(e,t,r,n,o,d);case"still_here":return this.renderStillHere(t,r,n);case"quantity":{let h=gt(this.index,t.cigar_id);return l`<label class="field">
            ${i("count.purchase")}
            <select @change=${p=>n({purchase_id:p.target.value})}>
              ${h.map(p=>l`<option value=${p.id} ?selected=${p.id===r.purchase_id}>${this.purchaseText(p.id)}</option>`)}
            </select>
          </label>
          <div class="muted small">${i("count.quantityNote")}</div>`}}}purchaseText(e){let t=this.index.purchases.get(e);if(!t)return"";let r=t.store_id?this.index.stores.get(t.store_id)?.name:"",n=t.received_on??t.ordered_on??t.created_at.slice(0,10);return[i("count.bought",{count:t.quantity}),B(this.hass,n),r].filter(Boolean).join(" \xB7 ")}renderMoveTo(e,t,r,n){let o=[];for(let h of this.index.data.humidors.filter(p=>!p.archived||p.id===e.humidor_id)){let p=(m,f)=>{if(h.id===e.humidor_id&&m===t.shelf&&f===t.compartment)return;let g=ci(e,h.id,m),b=`${h.name}${m?` \xB7 ${de(m,f)}`:""}`;o.push({value:JSON.stringify([h.id,m,f]),text:g?i("count.inThisCount",{where:b}):b,inCount:g})};p(null,null);for(let m of h.shelves){p(m,null);for(let f of h.compartments?.[m]??[])p(m,f)}}let d=JSON.stringify([r.humidor_id??null,r.shelf||null,r.shelf&&r.compartment||null]),c=o.find(h=>h.value===d);return l`<label class="field">
        ${i("count.movedTo")}
        <select
          @change=${h=>{let[p,m,f]=JSON.parse(h.target.value);n({humidor_id:p,shelf:m,compartment:f})}}
        >
          ${c?u:l`<option selected disabled value="">${i("count.pickWhere")}</option>`}
          ${o.map(h=>l`<option value=${h.value} ?selected=${h.value===d}>${h.text}</option>`)}
        </select>
      </label>
      ${c?.inCount?l`<div class="muted small">${i("count.countThereToo")}</div>`:u}`}renderMoveFrom(e,t,r,n,o,d){let c=hi(e),h=Lt(this.index,e,t.cigar_id),p=e.rows.filter(f=>f.id!==t.id&&f.cigar_id===t.cigar_id&&Pe(f,c)<0),m=f=>{let g=this.index.holdings.get(f);return g?`${this.index.humidors.get(g.humidor_id)?.name??""}${g.shelf?` \xB7 ${de(g.shelf,g.compartment??null)}`:""} \xB7 ${i("count.there",{count:g.quantity})}`:""};return!h.length&&!p.length?l`<div class="muted small">${i("count.noStockElsewhere")}</div>`:l`<label class="field">
      ${i("count.cameFrom")}
      <select
        @change=${f=>{let g=f.target.value;if(g.startsWith("row:")){let b=e.rows.find(A=>A.id===g.slice(4)),E=-Pe(b,c),I=Math.min(r.quantity,E),L=[{action:"moved",quantity:I,humidor_id:e.humidor_id,shelf:t.shelf,compartment:t.compartment}];E>I&&L.push({action:"smoked",quantity:E-I}),this.edit([{row:b,resolutions:L},{row:t,resolutions:t.resolutions.filter((A,$)=>$!==d)}])}else n({holding_id:g})}}
      >
        ${r.holding_id?u:l`<option selected disabled value="">${i("count.pickWhere")}</option>`}
        ${p.map(f=>l`<option value=${`row:${f.id}`}>
            ${i("count.shortInCount",{spot:de(f.shelf,f.compartment,this.humidor),count:-Pe(f,c)})}
          </option>`)}
        ${h.map(f=>l`<option value=${f.id} ?selected=${f.id===r.holding_id}>${m(f.id)}</option>`)}
      </select>
    </label>`}renderStillHere(e,t,r){let n=["smoked","given_away","written_off"],o=gt(this.index,e.cigar_id).filter(h=>n.some(p=>ft(this.index,h,p)>0));if(!o.length)return l`<div class="muted small">${i("count.noTakeBack")}</div>`;let d=this.index.purchases.get(t.purchase_id??"")??o[0],c=n.filter(h=>ft(this.index,d,h)>0);return l`<label class="field">
        ${i("count.purchase")}
        <select @change=${h=>r({purchase_id:h.target.value,from:null})}>
          ${o.map(h=>l`<option value=${h.id} ?selected=${h.id===d.id}>${this.purchaseText(h.id)}</option>`)}
        </select>
      </label>
      <div class="muted small">${i("count.markedAs")}</div>
      ${F(c,t.from??null,h=>r({purchase_id:d.id,from:h}),{clearable:!1,label:h=>i("count.takeBackOption",{label:yr(h),count:ft(this.index,d,h)})})}
      ${t.from==null?l`<div class="bad small">${i("count.pickOne")}</div>`:u}
      <div class="muted small">${i("count.reviewStays")}</div>`}renderDone(e){let t=e.differences.length;return l`<div class="card ok-card">
      <h2>${pi} ${t?i("count.doneApplied"):i("count.doneSaved")}</h2>
      <p>
        ${t?i("count.doneFixed",{rows:i("count.rowsChecked",{count:e.rows_checked}),count:t}):i("count.doneMatched",{rows:i("count.rowsChecked",{count:e.rows_checked})})}
        ${i("count.doneMatches",{name:e.humidor_name})}
      </p>
      <div class="actions">
        <button @click=${()=>v(this,{view:"count-history",humidorId:e.humidor_id},!0)}>${i("count.pastCounts")}</button>
        <button class="primary" @click=${()=>v(this,{view:"humidors"},!0)}>${i("common.done")}</button>
      </div>
    </div>`}static{this.styles=[C,w`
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
    `]}};x("vitola-count-view",wr);var xr=()=>({who:"",name:"",what:"",text:"",score:"",note:""});function mi(a,s){let e=[];for(let[t,r]of a.entries()){let n=a.length>1?t+1:0;if(!r.who)return{people:e,error:n?i("gathering.errWhoN",{n}):i("gathering.errWho")};if(r.who==="new"&&!r.name.trim())return{people:e,error:n?i("gathering.errNameN",{n}):i("gathering.errName")};let o={};if(r.who.startsWith("u:")?o.user_id=r.who.slice(2):r.who.startsWith("g:")?o.guest_id=r.who.slice(2):o.guest_name=r.name.trim(),r.what.startsWith("h:")&&(o.holding_id=r.what.slice(2)),r.what.startsWith("c:")&&(o.cigar_id=r.what.slice(2)),!o.user_id){if((r.what==="own"||!r.what)&&r.text.trim()&&(o.cigar_text=r.text.trim()),r.score.trim()!==""){let d=Number(r.score);if(Number.isNaN(d)||d<0||d>s)return{people:e,error:n?i("gathering.errScoreN",{n,scale:s}):i("gathering.errScore",{scale:s})};o.score=d}r.note.trim()&&(o.note=r.note.trim())}e.push(o)}return{people:e,error:null}}var $r=class extends k{constructor(){super(...arguments);this.users=[];this.lines=[];this.taken=[]}static{this.properties={hass:{attribute:!1},index:{attribute:!1},users:{attribute:!1},lines:{attribute:!1},me:{attribute:!1},taken:{attribute:!1}}}emit(e){this.lines=e,this.dispatchEvent(new CustomEvent("lines-changed",{detail:e}))}change(e,t){this.emit(this.lines.map((r,n)=>n===e?{...r,...t}:r))}render(){return l`
      ${this.lines.map((e,t)=>this.renderLine(e,t))}
      <button class="add" @click=${()=>this.emit([...this.lines,xr()])}>${i("gathering.addPerson")}</button>
    `}left(e,t){let r=this.index.holdings.get(e);if(!r)return 0;let n=this.taken.filter(o=>o===e).length+this.lines.filter((o,d)=>d!==t&&o.what==="h:"+e).length;return r.quantity-n}renderLine(e,t){let r=e.who.startsWith("u:"),n=e.who&&!r,o=this.users.filter(p=>p.id!==this.me),d=[...this.index.data.holdings].filter(p=>this.left(p.id,t)>0||e.what==="h:"+p.id).sort((p,m)=>_(this.index.cigarOf(p)).localeCompare(_(this.index.cigarOf(m)))),c=[...this.index.data.cigars].sort((p,m)=>_(p).localeCompare(_(m))),h=Number(this.index.settings.score_scale);return l`<div class="person">
      <div class="row">
        <select
          class="grow"
          aria-label=${i("gathering.who")}
          @change=${p=>{let m=p.target.value,f=m.startsWith("u:")&&e.what==="own"?"":e.what;this.change(t,{who:m,what:f})}}
        >
          <option value="" ?selected=${!e.who} disabled>${i("gathering.whoPick")}</option>
          ${o.length?l`<optgroup label=${i("gathering.household")}>
                ${o.map(p=>l`<option value=${"u:"+p.id} ?selected=${e.who==="u:"+p.id}>${p.name}</option>`)}
              </optgroup>`:u}
          <optgroup label=${i("gathering.guests")}>
            ${ut(this.index).map(p=>l`<option value=${"g:"+p.id} ?selected=${e.who==="g:"+p.id}>${p.name}</option>`)}
            <option value="new" ?selected=${e.who==="new"}>${i("gathering.newGuest")}</option>
          </optgroup>
        </select>
        <button class="link danger" aria-label=${i("gathering.removePerson")} @click=${()=>this.emit(this.lines.filter((p,m)=>m!==t))}>✕</button>
      </div>
      ${e.who==="new"?l`<input class="spaced" placeholder=${i("gathering.guestNamePlaceholder")} autocomplete="off" .value=${e.name} @input=${p=>this.change(t,{name:p.target.value})} />`:u}
      ${e.who?l`<select class="spaced" aria-label=${i("gathering.whatSmoked")} @change=${p=>this.change(t,{what:p.target.value})}>
            ${r?l`<option value="" ?selected=${!e.what}>${i("gathering.addThemselves")}</option>`:l`<option value="own" ?selected=${e.what==="own"||!e.what}>${i("gathering.broughtOwn")}</option>`}
            ${d.length?l`<optgroup label=${n?i("gathering.fromHumidorsGiven"):i("gathering.fromHumidors")}>
                  ${d.map(p=>{let f=[this.index.humidors.get(p.humidor_id)?.name,fe(p.shelf,p.compartment)].filter(Boolean).join(" \xB7 ");return l`<option value=${"h:"+p.id} ?selected=${e.what==="h:"+p.id}>
                      ${_(this.index.cigarOf(p))} — ${f} (${this.left(p.id,t)})
                    </option>`})}
                </optgroup>`:u}
            <optgroup label=${i("gathering.notFromHumidors")}>
              ${c.map(p=>l`<option value=${"c:"+p.id} ?selected=${e.what==="c:"+p.id}>${_(p)}</option>`)}
            </optgroup>
          </select>`:u}
      ${n&&(e.what==="own"||!e.what)?l`<input class="spaced" placeholder=${i("gathering.whatSmokedOptional")} .value=${e.text} @input=${p=>this.change(t,{text:p.target.value})} />`:u}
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
    </div>`}static{this.styles=[C,w`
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
    `]}};x("vitola-gathering-people",$r);var fd=["indoor","outdoor","covered_outdoor"],Sr=class extends k{constructor(){super(...arguments);this._title="";this._notes="";this._place=null;this._setting=null;this._started="";this._photos=[];this._people=[];this._users=[];this._error="";this._busy=!1;this.save=()=>this.run(async()=>{if(!this._started)throw new Error(i("gathering.errWhen"));let{people:e,error:t}=mi(this._people.filter(r=>r.who||r.name),Number(this.index.settings.score_scale));if(t)throw new Error(t);await U.update(this.hass,this.gatheringId,{title:this._title,notes:this._notes,place_id:this._place,setting:this._setting,started_at:Me(this._started),photo_ids:this._photos}),e.length&&await U.addPeople(this.hass,this.gatheringId,e),this._people=[],v(this,{view:"gathering",id:this.gatheringId},!0)});this.deleteGathering=()=>{if(confirm(i("gathering.confirmDelete")))return this.run(async()=>{await U.remove(this.hass,this.gatheringId),v(this,{view:"journal"},!0)})}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},gatheringId:{attribute:!1},_title:{state:!0},_notes:{state:!0},_place:{state:!0},_setting:{state:!0},_started:{state:!0},_photos:{state:!0},_people:{state:!0},_users:{state:!0},_error:{state:!0},_busy:{state:!0}}}connectedCallback(){super.connectedCallback(),U.users(this.hass).then(t=>this._users=t).catch(()=>{});let e=X(this.index,this.gatheringId);e&&(this._title=e.title,this._notes=e.notes,this._place=e.place_id,this._setting=e.setting,this._started=Ae(e.started_at),this._photos=[...e.photo_ids])}render(){let e=X(this.index,this.gatheringId);return e?l`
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
            <select @change=${t=>{let r=t.target.value||null;this._place=r,r&&(this._setting=this.index.places.get(r).setting)}}>
              <option value="" ?selected=${!this._place}>${i("common.notSet")}</option>
              ${this.index.data.places.map(t=>l`<option value=${t.id} ?selected=${t.id===this._place}>${t.name}</option>`)}
            </select>
          </label>
        </div>
        ${F(fd,this._setting,t=>this._setting=t,{label:t=>T("setting",t)})}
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
          .users=${this._users.filter(t=>!e.people.some(r=>r.user_id===t.id))}
          .lines=${this._people}
          @lines-changed=${t=>this._people=t.detail}
        ></vitola-gathering-people>
      </div>

      ${this._error?l`<div class="error-box">${this._error}</div>`:u}
      <div class="actions">
        <button class="danger" ?disabled=${this._busy} @click=${this.deleteGathering}>${i("common.delete")}</button>
        <span class="grow"></span>
        <button @click=${()=>j(this)}>${i("common.cancel")}</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>${i("common.save")}</button>
      </div>
    `:l`<div class="card">${i("gathering.deleted")}</div>`}renderPerson(e){let t=X(this.index,this.gatheringId);if(e.user_id){let o=si(this.index,t).filter(d=>d.smoked_by===e.user_id).length;return l`<div class="line">
        <span class="grow">${oe(this._users,e.user_id,this.hass.user?.id)} <span class="muted">· ${o?i("gathering.smokes",{count:o}):i("gathering.noSmokeYet")}</span></span>
        <button class="link danger" ?disabled=${this._busy} @click=${()=>this.removePerson(e,o?i("gathering.reviewStays"):"")}>${i("common.remove")}</button>
      </div>`}let r=Number(this.index.settings.score_scale),n=at(this.index.settings,e.score??null);return l`<div class="line guest">
      <div class="row">
        <span class="grow">${Ne(this.index,e.guest_id)} <span class="muted">· ${ni(this.index,e)||i("gathering.cigarNotNoted")}${e.purchase_id?", "+i("gathering.fromMyHumidor"):""}</span></span>
        <button class="link danger" ?disabled=${this._busy} @click=${()=>this.removePerson(e,e.purchase_id?i("gathering.stickStays"):"")}>${i("common.remove")}</button>
      </div>
      <div class="row">
        <input
          class="score-in"
          type="number"
          inputmode="decimal"
          min="0"
          max=${r}
          placeholder=${i("gathering.score")}
          aria-label=${i("gathering.theirScore")}
          .value=${n==null?"":String(n)}
          @change=${o=>{let d=o.target.value;this.updatePerson(e,{score:d===""?null:Number(d)})}}
        />
        ${e.cigar_id?u:l`<input placeholder=${i("gathering.whatSmoked")} .value=${e.cigar_text??""} @change=${o=>this.updatePerson(e,{cigar_text:o.target.value})} />`}
      </div>
      <input class="note" placeholder=${i("gathering.verdict")} .value=${e.note??""} @change=${o=>this.updatePerson(e,{note:o.target.value})} />
    </div>`}async run(e){this._error="",this._busy=!0;try{await e()}catch(t){this._error=y(t)}finally{this._busy=!1}}updatePerson(e,t){return this.run(()=>U.updatePerson(this.hass,this.gatheringId,e.id,t))}removePerson(e,t){let r=e.user_id?oe(this._users,e.user_id):Ne(this.index,e.guest_id);if(confirm(i("gathering.confirmRemove",{who:r})+(t?" "+t:"")))return this.run(()=>U.removePerson(this.hass,this.gatheringId,e.id))}static{this.styles=[C,w`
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
    `]}};x("vitola-gathering-form",Sr);var Ga=[1,2,3,4,5],vd=["reviewForm.strength1","reviewForm.strength2","reviewForm.strength3","reviewForm.strength4","reviewForm.strength5"],_d=["reviewForm.body1","reviewForm.body2","reviewForm.body3","reviewForm.body4","reviewForm.body5"],Be=a=>a==="first"?i("common.thirdFirst"):a==="second"?i("common.thirdSecond"):i("common.thirdFinal"),gi=()=>({flavors:[],strength:null,body:null,notes:""});function fi(a,s,e){let t=new Map(s.flavors.map(n=>[n.tag,n.intensity])),r=n=>{let o=((t.get(n)??0)+1)%4,d=s.flavors.filter(c=>c.tag!==n);o&&d.push({tag:n,intensity:o}),e({flavors:d})};return l`
    <p class="muted hint">${i("reviewForm.tapHint")}</p>
    ${a.flavorGroups.map(([n,o])=>l`<div class="group">
        <span class="group-name">${Si(n)}</span>
        <div class="flavors">
          ${o.map(d=>{let c=t.get(d)??0;return l`<button class="flavor level-${c}" aria-pressed=${c?"true":"false"} @click=${()=>r(d)}>
              ${ce(d)}${c?l`<span class="dots">${"\u2022".repeat(c)}</span>`:u}
            </button>`})}
        </div>
      </div>`)}
    <div class="field-label">${i("reviewForm.strength")}</div>
    ${F(Ga,s.strength,n=>e({strength:n}),{label:n=>i(vd[n-1])})}
    <div class="field-label">${i("reviewForm.body")}</div>
    ${F(Ga,s.body,n=>e({body:n}),{label:n=>i(_d[n-1])})}
    <label class="field spaced">
      ${i("reviewForm.notes")}
      <textarea .value=${s.notes} @input=${n=>e({notes:n.target.value})}></textarea>
    </label>
  `}var vi=w`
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
`;var Tr=class extends k{constructor(){super(...arguments);this._users=[]}static{this.properties={hass:{attribute:!1},index:{attribute:!1},gatheringId:{attribute:!1},_users:{state:!0}}}connectedCallback(){super.connectedCallback(),U.users(this.hass).then(e=>this._users=e).catch(()=>{})}render(){let e=X(this.index,this.gatheringId);if(!e)return l`<div class="card">${i("gathering.deleted")}</div>`;let t=this.hass.user?.id,r=e.place_id?this.index.places.get(e.place_id):void 0,n=si(this.index,e),o=n.some(p=>p.smoked_by===t),d=e.people.filter(p=>p.user_id&&!n.some(m=>m.smoked_by===p.user_id)),c=e.people.filter(p=>!p.user_id),h=Object.entries(e.conditions).filter(([p,m])=>ot.includes(p)&&ge(p,m));return l`
      <div class="card">
        <h2>${ve(this.hass,this.index,e)}</h2>
        <div class="muted">${[ie(this.hass,e.started_at),r?.name,e.setting&&r?.setting!==e.setting?T("setting",e.setting).toLowerCase():""].filter(Boolean).join(" \xB7 ")}</div>
        <div class="muted">${i("gathering.with",{names:Qe(pt(this.index,this._users,e,t))})}</div>
        ${e.notes?l`<p class="notes">${e.notes}</p>`:u}
        ${h.length?l`<div class="conditions">${h.map(([p,m])=>l`<span class="chip">${lt(p)} ${ge(p,m)}</span>`)}</div>`:u}
      </div>

      ${o?u:l`<button class="primary wide" @click=${()=>v(this,{view:"review-form",gatheringId:e.id})}>${i("gathering.addMySmoke")}</button>`}

      <div class="card">
        <h3>${i("gathering.sticks")}</h3>
        ${n.map(p=>this.renderReview(p))}
        ${d.map(p=>l`<div class="stick waiting">
            <div class="who">${oe(this._users,p.user_id,t)}</div>
            <div class="muted">${i("gathering.hasntAdded")}</div>
          </div>`)}
        ${!n.length&&!d.length?l`<p class="muted">${i("gathering.noHouseholdSmokes")}</p>`:u}
      </div>

      ${c.length?l`<div class="card">
            <h3>${i("gathering.guests")}</h3>
            <p class="muted hint">${i("gathering.guestsHint")}</p>
            ${c.map(p=>l`<div class="stick">
                <div class="grow">
                  <div class="who">${Ne(this.index,p.guest_id)}</div>
                  <div class="muted">${ni(this.index,p)||i("gathering.cigarNotNotedCap")}${p.purchase_id?" \xB7 "+i("gathering.fromMyHumidor"):p.cigar_id||p.cigar_text?" \xB7 "+i("gathering.broughtOwnLower"):""}</div>
                  ${p.note?l`<div class="muted clip">“${p.note}”</div>`:u}
                </div>
                ${p.score!=null?l`<span class="score guest">${Y(this.index.settings,p.score)}</span>`:u}
              </div>`)}
          </div>`:u}

      ${this.renderCompare(n)}

      ${e.photo_ids.length?l`<div class="card"><vitola-photos .hass=${this.hass} .photoIds=${e.photo_ids}></vitola-photos></div>`:u}

      <div class="actions">
        <button class="primary" @click=${()=>v(this,{view:"gathering-form",id:e.id})}>${i("common.edit")}</button>
      </div>
    `}renderReview(e){let t=this.index.cigars.get(e.cigar_id),r=e.photo_ids[0]??ne(t);return l`<div class="stick" @click=${()=>v(this,{view:"review",id:e.id})}>
      ${r?l`<vitola-photo class="thumb" .hass=${this.hass} .photoId=${r} @click=${n=>n.stopPropagation()}></vitola-photo>`:u}
      <div class="grow">
        <div class="who">${oe(this._users,e.smoked_by,this.hass.user?.id)}</div>
        <div class="muted">${_(t)}</div>
        ${e.summary?l`<div class="muted clip">${e.summary}</div>`:u}
      </div>
      ${e.score!=null?l`<span class="score">${Y(this.index.settings,e.score)}</span>`:l`<span class="muted">–</span>`}
    </div>`}renderCompare(e){let t=new Map;for(let n of e)t.set(n.cigar_id,[...t.get(n.cigar_id)??[],n]);let r=[...t.entries()].filter(([,n])=>n.length>1);return r.length?r.map(([n,o])=>{let d=pe.map(c=>{let h=[...new Set(o.flatMap(p=>p.thirds[c].flavors.map(m=>m.tag)))].sort();return{third:c,tags:h}}).filter(c=>c.tags.length);return l`<div class="card">
        <h3>${i("gathering.compared",{cigar:_(this.index.cigars.get(n))})}</h3>
        ${d.length?l`<div class="table-wrap"><table>
              <thead>
                <tr><th></th>${o.map(c=>l`<th>${oe(this._users,c.smoked_by)}</th>`)}</tr>
              </thead>
              <tbody>
                ${d.map(({third:c,tags:h})=>l`<tr class="third"><td colspan=${o.length+1}>${Be(c)}</td></tr>
                    ${h.map(p=>l`<tr>
                        <td>${ce(p)}</td>
                        ${o.map(m=>{let f=m.thirds[c].flavors.find(g=>g.tag===p)?.intensity??0;return l`<td class="dots" aria-label=${f?i("gathering.intensity",{n:f}):i("gathering.notNoted")}>${f?"\u25CF".repeat(f):"\xB7"}</td>`})}
                      </tr>`)}`)}
              </tbody>
            </table></div>`:l`<p class="muted">${i("gathering.noFlavors")}</p>`}
      </div>`}):u}static{this.styles=[C,w`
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
    `]}};x("vitola-gathering-view",Tr);var bd=["cabinet","desktop","tupperdor","coolerdor","walk_in","other"],yd=["door","opening","window"],kd=["none","boveda_62","boveda_65","boveda_69","boveda_72","beads","active"],qa=()=>({name:"",type:"cabinet",capacity:null,shelves:[],compartments:{},humidity_entity:null,temperature_entity:null,target_humidity_min:65,target_humidity_max:72,out_of_range_minutes:30,door_entity:null,door_open_minutes:5,humidification:"none",humidification_changed_on:null,humidification_interval_days:60,notes:"",photo_ids:[],archived:!1}),Cr=class extends k{constructor(){super(...arguments);this._error="";this._busy=!1;this._comps=[];this.addShelf=()=>{this._comps=[...this._comps,[]],this.set("shelves",[...this._v.shelves,""])};this.save=async()=>{let e=[],t={};this._v.shelves.forEach((n,o)=>{let d=n.trim();if(!d)return;e.push(d);let c=(this._comps[o]??[]).map(h=>h.trim()).filter(Boolean);c.length&&(t[d]=c)});let r={...this._v,shelves:e,compartments:t};if(!r.name.trim())return void(this._error=i("humidorForm.nameMissing"));this._busy=!0,this._error="";try{this.humidorId?await S.update(this.hass,"humidor",this.humidorId,r):await S.create(this.hass,"humidor",r),j(this)}catch(n){this._error=y(n)}finally{this._busy=!1}};this.deleteHumidor=async()=>{if(!(!this.humidorId||!confirm(i("humidorForm.confirmDelete",{name:this._v.name})))){this._busy=!0;try{await S.remove(this.hass,"humidor",this.humidorId),j(this)}catch(e){this._error=y(e)}finally{this._busy=!1}}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},humidorId:{attribute:!1},_v:{state:!0},_error:{state:!0},_busy:{state:!0},_comps:{state:!0}}}connectedCallback(){if(super.connectedCallback(),this._v)return;let e=this.humidorId?this.index.humidors.get(this.humidorId):void 0;if(e){let{id:t,created_at:r,updated_at:n,...o}=e;this._v={...qa(),...o,shelves:[...e.shelves],compartments:{...e.compartments??{}},photo_ids:[...e.photo_ids??[]]},this._comps=e.shelves.map(d=>[...e.compartments?.[d]??[]])}else this._v=qa()}set(e,t){this._v={...this._v,[e]:t}}sensors(e){return Object.values(this.hass.states).filter(t=>t.entity_id.startsWith("sensor.")&&t.attributes.device_class===e).filter(t=>this.hass.entities?.[t.entity_id]?.platform!=="vitola").map(t=>({id:t.entity_id,name:t.attributes.friendly_name||t.entity_id})).sort((t,r)=>t.name.localeCompare(r.name))}entitySelect(e,t,r){let n=this._v[e],o=this.sensors(r);return n&&!o.some(d=>d.id===n)&&o.unshift({id:n,name:n}),l`<label class="field wide">
      ${t}
      <select @change=${d=>this.set(e,d.target.value||null)}>
        <option value="" ?selected=${!n}>${i("common.none")}</option>
        ${o.map(d=>l`<option value=${d.id} ?selected=${d.id===n}>${d.name}</option>`)}
      </select>
    </label>`}number(e,t,r=""){let n=this._v[e];return l`<label class="field">
      ${t}
      <input
        type="number"
        inputmode="decimal"
        min="0"
        placeholder=${r}
        .value=${n==null?"":String(n)}
        @input=${o=>{let d=o.target.value;this.set(e,d===""?e==="capacity"?null:0:Number(d))}}
      />
    </label>`}render(){let e=this._v,t=!!this.humidorId;return l`
      <div class="card">
        <div class="fields">
          <label class="field">
            ${i("humidorForm.name")}
            <input .value=${e.name} placeholder=${i("humidorForm.namePlaceholder")} @input=${r=>this.set("name",r.target.value)} />
          </label>
          <label class="field">
            ${i("humidorForm.type")}
            <select @change=${r=>this.set("type",r.target.value)}>
              ${bd.map(r=>l`<option value=${r} ?selected=${r===e.type}>${T("humidorType",r)}</option>`)}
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
          @photos-changed=${r=>this.set("photo_ids",r.detail)}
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
        ${e.shelves.map((r,n)=>l`<div class="shelf">
            <div class="row">
              <input
                class="grow"
                .value=${r}
                placeholder=${i("humidorForm.shelfName")}
                @input=${o=>{let d=[...e.shelves];d[n]=o.target.value,this.set("shelves",d)}}
              />
              <button class="link" ?disabled=${n===0} aria-label=${i("humidorForm.moveUp")} @click=${()=>this.moveShelf(n,-1)}>↑</button>
              <button class="link danger" aria-label=${i("humidorForm.removeShelf")} @click=${()=>this.removeShelf(n)}>✕</button>
            </div>
            ${(this._comps[n]??[]).map((o,d)=>l`<div class="row compartment">
                <span class="muted" aria-hidden="true">›</span>
                <input
                  class="grow"
                  .value=${o}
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
            <select @change=${r=>this.set("humidification",r.target.value)}>
              ${kd.map(r=>l`<option value=${r} ?selected=${r===e.humidification}>${T("humidification",r)}</option>`)}
            </select>
          </label>
          ${e.humidification!=="none"&&e.humidification!=="active"?l`<label class="field">
                ${i("humidorForm.lastChanged")}
                <input
                  type="date"
                  .value=${e.humidification_changed_on??""}
                  @input=${r=>this.set("humidification_changed_on",r.target.value||null)}
                />
              </label>
              <div class="field">
                &nbsp;
                <button @click=${()=>this.set("humidification_changed_on",nt())}>${i("humidorForm.changedToday")}</button>
              </div>
              <label class="field">
                ${i("humidorForm.changeEvery")}
                <input
                  type="number"
                  min="1"
                  max="3650"
                  .value=${String(e.humidification_interval_days??60)}
                  @input=${r=>{let n=parseInt(r.target.value,10);n>=1&&this.set("humidification_interval_days",n)}}
                />
              </label>`:u}
        </div>
        <label class="field">
          ${i("humidorForm.notes")}
          <textarea .value=${e.notes} @input=${r=>this.set("notes",r.target.value)}></textarea>
        </label>
      </div>

      ${this._error?l`<div class="error-box">${this._error}</div>`:u}
      <div class="actions">
        ${t?l`<button class="danger" ?disabled=${this._busy} @click=${this.deleteHumidor}>${i("common.delete")}</button>`:u}
        <span class="grow"></span>
        <button @click=${()=>j(this)}>${i("common.cancel")}</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>${t?i("common.save"):i("humidors.add")}</button>
      </div>
    `}renderDoor(){let e=this._v.door_entity??null,t=Object.values(this.hass.states).filter(r=>r.entity_id.startsWith("binary_sensor.")&&yd.includes(r.attributes.device_class)).map(r=>({id:r.entity_id,name:r.attributes.friendly_name||r.entity_id})).sort((r,n)=>r.name.localeCompare(n.name));return e&&!t.some(r=>r.id===e)&&t.unshift({id:e,name:e}),l`<div class="card">
      <h3>${i("door.title")}</h3>
      <div class="fields">
        <label class="field wide">
          ${i("door.sensor")}
          <select @change=${r=>this.set("door_entity",r.target.value||null)}>
            <option value="" ?selected=${!e}>${i("common.none")}</option>
            ${t.map(r=>l`<option value=${r.id} ?selected=${r.id===e}>${r.name}</option>`)}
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
                @input=${r=>{let n=parseInt(r.target.value,10);n>=1&&this.set("door_open_minutes",Math.min(n,1440))}}
              />
            </label>`:u}
      </div>
      <p class="muted">${i("door.help")}</p>
    </div>`}moveShelf(e,t){let r=[...this._v.shelves];[r[e+t],r[e]]=[r[e],r[e+t]];let n=[...this._comps];[n[e+t],n[e]]=[n[e]??[],n[e+t]??[]],this._comps=n,this.set("shelves",r)}removeShelf(e){this._comps=this._comps.filter((t,r)=>r!==e),this.set("shelves",this._v.shelves.filter((t,r)=>r!==e))}setComps(e,t){let r=[...this._comps];for(;r.length<=e;)r.push([]);r[e]=t,this._comps=r}addComp(e){this.setComps(e,[...this._comps[e]??[],""])}setComp(e,t,r){this.setComps(e,(this._comps[e]??[]).map((n,o)=>o===t?r:n))}moveComp(e,t){let r=[...this._comps[e]??[]];[r[t-1],r[t]]=[r[t],r[t-1]],this.setComps(e,r)}removeComp(e,t){this.setComps(e,(this._comps[e]??[]).filter((r,n)=>n!==t))}static{this.styles=[C,w`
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
    `]}};x("vitola-humidor-form",Cr);function Ir(a,s,e){let t=parseFloat(a??"");if(isNaN(t))return t;let r=Math.round((t+(s??0))*100)/100;return e?Math.min(Math.max(r,0),100):r}var Ka=a=>[...a.values()].sort((s,e)=>s.name.localeCompare(e.name));function Ya(a,s){let e=new Map;for(let t of[...s.shelves,""]){let r=new Map([["",new Map]]);for(let n of Ct(s,t))r.set(n,new Map);e.set(t,r)}for(let t of a.holdingsIn(s.id)){let r=a.cigarOf(t);if(!r)continue;let n=e.get(t.shelf??"")??e.get(""),o=n.get(t.compartment??"")??n.get(""),d=o.get(r.id)??{cigarId:r.id,name:_(r),count:0,aging:null};d.count+=t.quantity;let c=a.purchases.get(t.purchase_id);d.aging=ri([d.aging,c?ke(c):null]),o.set(r.id,d)}return[...e.entries()].filter(([t,r])=>t!==""||r.get("").size).map(([t,r])=>({name:t,loose:Ka(r.get("")),compartments:[...r.entries()].filter(([n])=>n!=="").map(([n,o])=>({name:n,lines:Ka(o)}))}))}var Ja=(a,s)=>a.holdingsIn(s.id).reduce((e,t)=>e+t.quantity,0);function Qa(a,s){if(!s.humidity_entity)return null;let e=Ir(a[s.humidity_entity]?.state,s.humidity_offset,!0);return{value:e,out:!isNaN(e)&&(e<s.target_humidity_min||e>s.target_humidity_max)}}function Za(a,s){if(!s.temperature_entity)return null;let e=a[s.temperature_entity];return{value:Ir(e?.state,s.temperature_offset,!1),unit:e?.attributes.unit_of_measurement??""}}var Hr=class extends k{constructor(){super(...arguments);this._open=!1;this._busy=!1;this._error=""}static{this.properties={hass:{attribute:!1},index:{attribute:!1},humidor:{attribute:!1},_open:{state:!0},_busy:{state:!0},_error:{state:!0}}}render(){let e=this.humidor,t=di(this.index,e.id),r=Ba(this.index,e.id);return l`
      <div class="row bar">
        <span class="muted grow">
          ${t?i("count.openSince",{ago:De(this.hass,t.started_at)}):r?r.shelf?i("count.lastCountedShelf",{ago:De(this.hass,r.applied_at),shelf:r.shelf}):i("count.lastCounted",{ago:De(this.hass,r.applied_at)}):i("count.neverCounted")}
        </span>
        ${t?l`<button class="primary" @click=${()=>v(this,{view:"count",id:t.id})}>${i("count.resumeCount")}</button>`:l`<button aria-expanded=${this._open?"true":"false"} @click=${()=>this._open=!this._open}>${i("count.count")}</button>`}
      </div>
      ${this._open&&!t?l`<div class="sheet" role="menu">
            <p class="muted">${i("count.startIntro")}</p>
            <button class="choice" role="menuitem" ?disabled=${this._busy} @click=${()=>this.start(null)}>
              ${i("count.wholeHumidor")}
            </button>
            ${e.shelves.map(n=>l`<button class="choice" role="menuitem" ?disabled=${this._busy} @click=${()=>this.start(n)}>
                ${i("count.shelfScope",{shelf:n})}
              </button>`)}
            ${r||this.index.data.counts?.some(n=>n.humidor_id===e.id&&n.status!=="open")?l`<button class="link" @click=${()=>v(this,{view:"count-history",humidorId:e.id})}>
                  ${i("count.pastCounts")}
                </button>`:u}
            ${this._error?l`<div class="error-box">${this._error}</div>`:u}
          </div>`:u}
      ${t?l`<div class="muted small">${Oe(t)} · ${i("count.openProgress",{done:t.rows.filter(n=>n.counted!=null).length,total:t.rows.length})}</div>`:u}
    `}async start(e){this._busy=!0,this._error="";try{let{count:t}=await le.start(this.hass,this.humidor.id,e);v(this,{view:"count",id:t.id})}catch(t){this._error=y(t)}finally{this._busy=!1}}static{this.styles=[C,w`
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
    `]}};x("vitola-count-start",Hr);var Pr=class extends k{constructor(){super(...arguments);this._climate=new Map;this._reordering=!1;this._pending=null;this._error="";this._ready=!1}static{this.properties={hass:{attribute:!1},index:{attribute:!1},humidorId:{attribute:!1},shelf:{attribute:!1},_climate:{state:!0},_ready:{state:!0},_reordering:{state:!0},_pending:{state:!0},_error:{state:!0}}}willUpdate(e){if(e.has("index")){this._pending=null;for(let t of this.index.data.humidors){if(t.archived||!t.humidity_entity)continue;let r=[t.humidity_entity,t.target_humidity_min,t.target_humidity_max,t.calibrations?.length??0].join("|");this._climate.get(t.id)?.key!==r&&(this._climate.set(t.id,{key:r,line:""}),ct.history(this.hass,t.id,"7d",!1).then(n=>{this._climate=new Map(this._climate).set(t.id,{key:r,line:$a(n)})}).catch(()=>{}))}}}firstUpdated(){this.renderRoot.querySelector(".marked")?.scrollIntoView({block:"center"})}render(){if(this.humidorId)return this.renderOne(this.humidorId);let e={...this.index.settings,...this._pending},t=Yt(this.index.data.humidors.filter(c=>!c.archived),e);if(!t.length)return l`<div class="card empty">
        <h2>${i("humidors.emptyTitle")}</h2>
        <p class="muted">${i("humidors.emptyText")}</p>
        <button class="primary" @click=${()=>v(this,{view:"humidor-form"})}>${i("humidors.add")}</button>
      </div>`;let r=this.index.data.holdings.reduce((c,h)=>c+h.quantity,0),n=this.index.data.holdings.filter(c=>{let h=this.index.purchases.get(c.purchase_id);return h&&ke(h)==="ready"}),o=this.index.data.holdings.some(c=>this.index.purchases.get(c.purchase_id)?.aging_goal),d=n.reduce((c,h)=>c+h.quantity,0);return l`
      <div class="row summary">
        <span class="muted grow">${i("humidors.summary",{sticks:r,count:t.length})}</span>
        ${r?l`<button class="link" @click=${()=>v(this,{view:"print"})}>${i("humidors.printList")}</button>`:u}
        <button class="link" @click=${()=>v(this,{view:"humidor-form"})}>${i("humidors.add")}</button>
      </div>
      ${r?l`<button class="pick" @click=${()=>v(this,{view:"pick"})}>${i("humidors.pick")}</button>`:u}
      ${o||this._ready?l`<div class="segmented filter" role="group" aria-label=${i("humidors.filterLabel")}>
            <button aria-pressed=${String(!this._ready)} @click=${()=>this._ready=!1}>${i("humidors.all")}</button>
            <button aria-pressed=${String(this._ready)} @click=${()=>this._ready=!0}>
              ${d?i("humidors.readyCount",{count:d}):i("humidors.ready")}
            </button>
          </div>`:u}
      ${this._ready?u:this.renderSort(t,e.humidor_sort??"custom")}
      ${this._error?l`<div class="error-box">${this._error}</div>`:u}
      ${this._ready?this.renderReady(n):this._reordering?this.renderReorder(t):t.map(c=>this.renderHumidor(c))}
    `}async saveOrder(e){this._error="",this._pending={...this._pending,...e};try{await S.settings(this.hass,e)}catch(t){this._pending=null,this._error=y(t)}}renderSort(e,t){if(e.length<2)return u;let r=["custom","name","size"].map(n=>[n,T("humidorSort",n)]);return l`<div class="row sort">
      <span class="muted">${i("humidors.sortLabel")}</span>
      <div class="segmented grow" role="group" aria-label=${i("humidors.sortAria")}>
        ${r.map(([n,o])=>l`<button
            type="button"
            aria-pressed=${String(t===n)}
            @click=${()=>{this._reordering=!1,t!==n&&this.saveOrder({humidor_sort:n})}}
          >
            ${o}
          </button>`)}
      </div>
      ${t==="custom"?l`<button class="link" @click=${()=>this._reordering=!this._reordering}>
            ${this._reordering?i("common.done"):i("humidors.reorder")}
          </button>`:u}
    </div>`}renderReorder(e){let t=(r,n)=>this.saveOrder({humidor_order:ua(e,r.id,n)});return l`<div class="card">
      <p class="muted">${i("humidors.reorderHelp")}</p>
      ${e.map((r,n)=>l`<div class="reorder-line">
          <span class="grow">${r.name}</span>
          <button
            type="button"
            class="link"
            aria-label=${i("humidors.moveUp",{name:r.name})}
            ?disabled=${n===0}
            @click=${()=>t(r,-1)}
          >
            ${i("humidors.up")}
          </button>
          <button
            type="button"
            class="link"
            aria-label=${i("humidors.moveDown",{name:r.name})}
            ?disabled=${n===e.length-1}
            @click=${()=>t(r,1)}
          >
            ${i("humidors.down")}
          </button>
        </div>`)}
      <div class="actions">
        <button class="primary" @click=${()=>this._reordering=!1}>${i("common.done")}</button>
      </div>
    </div>`}renderReady(e){if(!e.length)return l`<div class="card"><p class="muted">${i("humidors.readyEmpty")}</p></div>`;let t=e.map(n=>({h:n,p:this.index.purchases.get(n.purchase_id),cigar:this.index.cigarOf(n)})).sort((n,o)=>(ht(n.p)??"").localeCompare(ht(o.p)??"")||_(n.cigar).localeCompare(_(o.cigar))),r=t.some(({cigar:n})=>ne(n));return l`<div class="card">
      ${t.map(({h:n,p:o,cigar:d})=>{let h=[this.index.humidors.get(n.humidor_id)?.name,n.shelf,n.compartment].filter(Boolean).join(" \xB7 "),p=ne(d);return l`<div
          class="line"
          role="button"
          tabindex="0"
          @click=${()=>v(this,{view:"cigar",id:o.cigar_id})}
          @keydown=${m=>m.key==="Enter"&&v(this,{view:"cigar",id:o.cigar_id})}
        >
          ${r?p?l`<vitola-photo class="thumb" .hass=${this.hass} .photoId=${p}></vitola-photo>`:l`<span class="thumb"></span>`:u}
          <span class="grow">
            ${_(d)}
            <span class="muted sub">${h} · ${i("humidors.readySince",{date:B(this.hass,ht(o))})}</span>
          </span>
          <span class="count">${n.quantity}</span>
        </div>`})}
    </div>`}renderOne(e){let t=this.index.humidors.get(e);if(!t)return Re(this,i("humidors.goneTitle"),i("humidors.goneText"));let r=this.shelf!=null&&!t.shelves.includes(this.shelf);return l`
      <div class="row summary">
        <span class="muted grow">${t.archived?i("humidors.archived"):""}</span>
        <button class="link" @click=${()=>v(this,{view:"humidors"},!0)}>${i("humidors.allHumidors")}</button>
      </div>
      ${r?l`<div class="card notice">
            ${i("humidors.missingShelf",{humidor:t.name,shelf:this.shelf})}
          </div>`:u}
      ${this.renderHumidor(t)}
    `}renderHumidor(e){let t=Ja(this.index,e),r=e.photo_ids?.[0];return l`<div class="card">
      <div class="row">
        ${r?l`<vitola-photo class="cover" .hass=${this.hass} .photoId=${r}></vitola-photo>`:u}
        <div class="grow">
          <h2>${e.name}</h2>
          ${T("humidorType",e.type).toLowerCase()!==e.name.toLowerCase()?l`<span class="muted">${T("humidorType",e.type)}</span>`:u}
        </div>
        <button class="link" @click=${()=>v(this,{view:"labels",humidorId:e.id})}>${i("humidors.labels")}</button>
        <button class="link" @click=${()=>v(this,{view:"humidor-form",id:e.id})}>${i("common.edit")}</button>
      </div>
      <div class="stats">
        ${this.renderHumidity(e)} ${this.renderTemperature(e)}
        <div class="stat">
          <span class="value">${t}${e.capacity?l`<small> / ${e.capacity}</small>`:u}</span>
          <span class="muted">${i("humidors.sticksStat")}</span>
        </div>
        ${Oa(this.hass.states,e)?l`<span class="door-open">${i("door.cardOpen")}</span>`:u}
      </div>
      ${e.humidification_low?l`<p class="bad small low">${ei(e)}</p>`:u}
      ${e.humidity_entity||e.temperature_entity||e.door_entity?l`<div class="row climate">
            <span class="muted grow">${this._climate.get(e.id)?.line??""}</span>
            <button class="link" @click=${()=>v(this,{view:"climate",id:e.id})}>${i("humidors.climate")}</button>
          </div>`:u}
      <vitola-count-start .hass=${this.hass} .index=${this.index} .humidor=${e}></vitola-count-start>
      ${Ya(this.index,e).map(n=>l`
          ${e.shelves.length?l`<h3 class=${this.humidorId&&this.shelf!=null&&n.name===this.shelf?"marked":""}>${n.name||i("humidors.noShelf")}</h3>`:u}
          ${n.loose.length||!n.compartments.length?this.renderLines(n.loose):u}
          ${n.compartments.map(o=>l`<div class="compartment">
              <h4>${o.name}</h4>
              ${this.renderLines(o.lines)}
            </div>`)}
        `)}
      <div class="actions">
        <button @click=${()=>v(this,{view:"purchase",humidorId:e.id})}>${i("humidors.addHere")}</button>
      </div>
    </div>`}renderLines(e){if(!e.length)return l`<div class="muted empty-shelf">${i("humidors.emptyShelf")}</div>`;let t=n=>ne(this.index.cigars.get(n.cigarId)),r=e.some(t);return e.map(n=>l`<div
          class="line"
          role="button"
          tabindex="0"
          @click=${()=>v(this,{view:"cigar",id:n.cigarId})}
          @keydown=${o=>o.key==="Enter"&&v(this,{view:"cigar",id:n.cigarId})}
        >
          ${r?t(n)?l`<vitola-photo class="thumb" .hass=${this.hass} .photoId=${t(n)}></vitola-photo>`:l`<span class="thumb"></span>`:u}
          <span class="grow">${n.name} ${we(n.aging)}</span><span class="count">${n.count}</span>
        </div>`)}renderHumidity(e){let t=Qa(this.hass.states,e);if(!t)return u;let{value:r,out:n}=t;return l`<div class="stat">
      <span class="value ${n?"bad":""}">${isNaN(r)?"\u2014":`${Math.round(r)}%`}</span>
      <span class="muted">${i("humidors.humidityStat",{min:e.target_humidity_min,max:e.target_humidity_max})}</span>
    </div>`}renderTemperature(e){let t=Za(this.hass.states,e);if(!t)return u;let{value:r,unit:n}=t;return l`<div class="stat">
      <span class="value">${isNaN(r)?"\u2014":`${Math.round(r*10)/10}${n}`}</span>
      <span class="muted">${i("humidors.temperatureStat")}</span>
    </div>`}static{this.styles=[C,w`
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
    `]}};x("vitola-humidors-view",Pr);function Xa(a,s){return new Intl.DateTimeFormat("en-CA",{timeZone:a.config.time_zone}).format(new Date(s))}var Lr=class extends k{constructor(){super(...arguments);this._step="pick";this._error="";this._sent=0;this._total=0;this._cigars={};this._boxes={};this._ticks={};this._currency=""}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_step:{state:!0},_error:{state:!0},_sent:{state:!0},_total:{state:!0},_preview:{state:!0},_cigars:{state:!0},_boxes:{state:!0},_ticks:{state:!0},_currency:{state:!0},_result:{state:!0}}}disconnectedCallback(){super.disconnectedCallback(),this._session&&this._step!=="done"&&S.importCancel(this.hass,this._session).catch(()=>{})}async pick(e){let t=e.target,r=[...t.files??[]];if(t.value="",!!r.length){this._error="",this._step="upload",this._total=r.reduce((n,o)=>n+o.size,0),this._sent=0;try{this._session&&await S.importCancel(this.hass,this._session).catch(()=>{}),this._session=(await S.importStart(this.hass)).session;let n=0;for(let o of r)await S.importFile(this.hass,this._session,o,d=>this._sent=n+d),n+=o.size;this.start(await S.importPreview(this.hass,this._session))}catch(n){this._error=y(n),this._step="pick"}}}start(e){this._preview=e,this._currency=this.index.data.currency,this._cigars=Object.fromEntries(e.cigars.map(t=>[t.key,{cigarId:t.match,brand:t.brand,line:t.line,vitolaName:t.vitola_name,shape:t.shape}])),this._boxes=Object.fromEntries(e.boxes.map(t=>[t.key,{humidorId:t.match,shelf:null}])),this._ticks={},this._step="preview"}stockReason(e){if(e.quantity<1)return i("importer.noneLeft");let t=this._cigars[e.cigar]?.cigarId;return t&&this.index.stock(t)>0?i("importer.alreadyStock",{cigar:_(this.index.cigars.get(t))}):""}smokeReason(e){let t=this._cigars[e.cigar]?.cigarId;if(!t||!e.smoked_at)return"";let r=Xa(this.hass,e.smoked_at);return this.index.reviewsOf(t).some(o=>o.started_at&&Xa(this.hass,o.started_at)===r)?i("importer.alreadyReview"):""}ticked(e,t,r=!1){return r?!1:this._ticks[e]??!t}get chosen(){let e=this._preview,t=e.stock.filter(d=>this.ticked(d.key,this.stockReason(d),d.quantity<1)),r=e.smokes.filter(d=>this.ticked(d.key,this.smokeReason(d))),n=new Set([...t.map(d=>d.cigar),...r.map(d=>d.cigar)]),o=new Set(t.map(d=>d.box??""));return{stock:t,smokes:r,cigarKeys:n,boxKeys:o}}cigarFills(e,t){let r=this.index.cigars.get(t);if(!r)return[];let n=[];return!r.shape&&e.shape&&e.shape!=="other"&&n.push(i("importer.fillShape",{value:T("shape",e.shape)})),!r.vitola_name&&e.vitola_name&&n.push(i("importer.fillVitolaName",{value:e.vitola_name})),r.length_mm==null&&e.length_mm&&n.push(i("importer.fillLength",{value:st(this.hass,e.length_mm)})),r.ring_gauge==null&&e.ring_gauge&&n.push(i("importer.fillRing",{value:e.ring_gauge})),!r.strength&&e.strength&&n.push(i("importer.fillStrength",{value:T("strength",e.strength)})),!r.photo_ids.length&&!r.band_photo_id&&e.has_photo&&n.push(i("importer.fillPhoto")),n}async commit(){let{stock:e,smokes:t,cigarKeys:r,boxKeys:n}=this.chosen,o={currency:this._currency||null,boxes:Object.fromEntries([...n].map(d=>[d,{humidor_id:this._boxes[d]?.humidorId??null,shelf:this._boxes[d]?.shelf??null}])),cigars:Object.fromEntries([...r].map(d=>{let c=this._cigars[d];return[d,c.cigarId?{cigar_id:c.cigarId}:{brand:c.brand.trim(),line:c.line.trim(),vitola_name:c.vitolaName.trim(),shape:c.shape}]})),stock:e.map(d=>d.key),smokes:t.map(d=>d.key)};this._error="",this._step="saving";try{this._result=await S.importCommit(this.hass,this._session,o),this._step="done"}catch(d){this._error=y(d),this._step="preview"}}async undo(){if(this._result){this._error="";try{await S.importUndo(this.hass,this._result.id),v(this,{view:"settings"},!0)}catch(e){this._error=y(e)}}}render(){let e=this._error?l`<div class="error-box">${this._error}</div>`:u;switch(this._step){case"pick":return l`${e}${this.renderPick()}`;case"upload":{let t=this._total?Math.round(this._sent/this._total*100):0;return l`<div class="card"><p>${i("importer.sending",{pct:t})}</p><progress max="100" value=${t}></progress></div>`}case"preview":case"saving":return l`${e}${this.renderPreview()}`;case"done":return l`${e}${this.renderDone()}`}}renderPick(){return l`<div class="card">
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
    </div>`}renderPreview(){let e=this._preview,{stock:t,smokes:r,cigarKeys:n,boxKeys:o}=this.chosen,d=[...n].filter(g=>!this._cigars[g].cigarId).length,c=t.reduce((g,b)=>g+b.quantity,0),h=[...n].some(g=>!this._cigars[g].cigarId&&!this._cigars[g].brand.trim()),p=this._step==="saving",m=this.index.shownHumidors(),f=[...this.index.cigars.values()].sort((g,b)=>_(g).localeCompare(_(b)));return l`
      ${o.size?l`<div class="card">
            <h3>${i("importer.humidorsTitle")}</h3>
            <p class="muted">${i("importer.humidorsText")}</p>
            ${e.boxes.filter(g=>o.has(g.key)).map(g=>{let b=this._boxes[g.key],E=b.humidorId?this.index.humidors.get(b.humidorId):void 0;return l`<div class="item">
                  <div class="row"><strong class="grow">${g.name}</strong><span class="muted">${g.size?i("importer.boxSize",{count:g.size}):""}</span></div>
                  <div class="fields">
                    <label class="field">
                      ${i("importer.goesTo")}
                      <select @change=${I=>this.setBox(g.key,{humidorId:I.target.value||null,shelf:null})}>
                        <option value="" ?selected=${!b.humidorId}>${i("importer.newHumidor",{name:g.name})}</option>
                        ${m.map(I=>l`<option value=${I.id} ?selected=${I.id===b.humidorId}>${I.name}</option>`)}
                      </select>
                    </label>
                    ${E?.shelves.length?l`<label class="field">
                          ${i("importer.shelf")}
                          <select @change=${I=>this.setBox(g.key,{...b,shelf:I.target.value||null})}>
                            <option value="" ?selected=${!b.shelf}>${i("importer.noShelf")}</option>
                            ${E.shelves.map(I=>l`<option value=${I} ?selected=${I===b.shelf}>${I}</option>`)}
                          </select>
                        </label>`:u}
                  </div>
                  ${E&&E.capacity==null&&g.size?l`<p class="muted fill">${i("importer.fillsIn",{list:i("importer.fillCapacity",{value:g.size})})}</p>`:u}
                </div>`})}
          </div>`:u}

      <div class="card">
        <h3>${i("importer.cigarsTitle")}</h3>
        <p class="muted">${i("importer.cigarsText")}</p>
        ${e.cigars.filter(g=>n.has(g.key)).map(g=>{let b=this._cigars[g.key],E=b.cigarId?this.cigarFills(g,b.cigarId):[];return l`<div class="item">
              <div class="row"><strong class="grow">${g.name}</strong></div>
              <div class="fields">
                <label class="field wide">
                  ${i("importer.cigar")}
                  <select @change=${I=>this.setCigar(g.key,{cigarId:I.target.value||null})}>
                    <option value="" ?selected=${!b.cigarId}>${i("importer.newCigar")}</option>
                    ${f.map(I=>l`<option value=${I.id} ?selected=${I.id===b.cigarId}>${_(I)}</option>`)}
                  </select>
                </label>
                ${b.cigarId?u:l`
                      ${this.text(g.key,"brand",i("importer.brand"))} ${this.text(g.key,"line",i("importer.line"))}
                      ${this.text(g.key,"vitolaName",i("importer.vitolaName"))}
                      <label class="field">
                        ${i("importer.shape")}
                        <select @change=${I=>this.setCigar(g.key,{shape:I.target.value||null})}>
                          <option value="" ?selected=${!b.shape}>—</option>
                          ${ur.map(I=>l`<option value=${I} ?selected=${I===b.shape}>${T("shape",I)}</option>`)}
                        </select>
                      </label>
                    `}
              </div>
              ${b.cigarId?l`<p class="muted fill">${E.length?i("importer.fillsIn",{list:E.join(", ")}):i("importer.nothingChanges")}</p>`:g.length_mm||g.ring_gauge?l`<p class="muted fill">${[g.length_mm?st(this.hass,g.length_mm):"",g.ring_gauge?i("importer.ring",{value:g.ring_gauge}):""].filter(Boolean).join(" \xD7 ")}</p>`:u}
            </div>`})}
        ${n.size?u:l`<p class="muted">${i("importer.tickSome")}</p>`}
      </div>

      <div class="card">
        <div class="row"><h3 class="grow">${i("importer.stockTitle")}</h3><span class="muted">${i("importer.rows",{count:e.stock.length})}</span></div>
        <p class="muted">${i("importer.stockText")}</p>
        <label class="field narrow">
          ${i("importer.currency")}
          <input .value=${this._currency} maxlength="3" @input=${g=>this._currency=g.target.value.toUpperCase()} />
        </label>
        ${e.stock.map(g=>{let b=this.stockReason(g),E=e.boxes.find(I=>I.key===g.box);return this.tickRow(g.key,b,g.quantity<1,l`
            <span class="grow">${g.name}</span>
            <span class="muted">${g.quantity} · ${E?.name??"\u2014"}${g.added_on?` \xB7 ${B(this.hass,g.added_on)}`:""}${g.price?` \xB7 ${ee(this.hass,g.price,this._currency||null)}`:""}${g.aging_goal_months?` \xB7 ${i("importer.restGoal",{goal:ae(g.aging_goal_months,"months")})}`:""}${g.has_photo?` \xB7 ${i("importer.photo")}`:""}</span>
          `)})}
      </div>

      <div class="card">
        <div class="row"><h3 class="grow">${i("importer.smokesTitle")}</h3><span class="muted">${i("importer.reviewsCount",{count:e.smokes.length})}</span></div>
        <p class="muted">${i("importer.smokesText")}</p>
        ${e.smokes.map(g=>this.tickRow(g.key,this.smokeReason(g),!1,l`
            <span class="grow">${g.name}</span>
            <span class="muted">${g.smoked_on?B(this.hass,g.smoked_on):""}${g.score!=null?` \xB7 ${g.score}`:""}${g.photos?` \xB7 ${i("importer.photo")}`:""}</span>
          `))}
      </div>

      <div class="card summary">
        <p>
          ${i("importer.adds",{cigars:i("importer.newCigars",{count:d}),purchases:i("importer.purchases",{count:t.length}),sticks:i("common.sticks",{count:c}),reviews:i("importer.reviews",{count:r.length})})}
          ${i("importer.undoHint")}
        </p>
        <div class="actions">
          <button @click=${()=>v(this,{view:"settings"},!0)}>${i("common.cancel")}</button>
          <button class="primary" ?disabled=${p||h||!(t.length+r.length)} @click=${this.commit}>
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
        <button class="primary" @click=${()=>v(this,{view:"humidors"},!0)}>${i("importer.goToHumidors")}</button>
      </div>
    </div>`}tickRow(e,t,r,n){let o=this.ticked(e,t,r);return l`<label class="tick ${r?"off":""}">
      <input type="checkbox" .checked=${o} ?disabled=${r} @change=${d=>this._ticks={...this._ticks,[e]:d.target.checked}} />
      <span class="grow">
        <span class="row wrap">${n}</span>
        ${t?l`<span class="reason">${t}</span>`:u}
      </span>
    </label>`}text(e,t,r){return l`<label class="field">
      ${r}
      <input .value=${this._cigars[e][t]} @input=${n=>this.setCigar(e,{[t]:n.target.value})} />
    </label>`}setCigar(e,t){this._cigars={...this._cigars,[e]:{...this._cigars[e],...t}}}setBox(e,t){this._boxes={...this._boxes,[e]:t}}static{this.styles=[C,w`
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
    `]}};x("vitola-import-view",Lr);function eo(a,s,e){return a.photo_ids[0]??s.find(t=>t.photo_ids.length)?.photo_ids[0]??s.map(t=>e(t.cigar_id)).find(Boolean)}var to=l`<svg viewBox="0 0 24 24"><path d="M16 17V19H2V17S2 13 9 13 16 17 16 17M12.5 7.5A3.5 3.5 0 1 0 9 11A3.5 3.5 0 0 0 12.5 7.5M15.94 13A5.32 5.32 0 0 1 18 17V19H22V17S22 13.37 15.94 13M15 4A3.39 3.39 0 0 0 13.07 4.59A5 5 0 0 1 13.07 10.41A3.39 3.39 0 0 0 15 11A3.5 3.5 0 0 0 15 4Z" /></svg>`,Er=class extends k{constructor(){super(...arguments);this._q="";this._place="";this._min="";this._favorites=!1;this._sort="newest";this._with="";this._users=[]}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_q:{state:!0},_place:{state:!0},_min:{state:!0},_favorites:{state:!0},_sort:{state:!0},_with:{state:!0},_users:{state:!0}}}connectedCallback(){super.connectedCallback(),U.users(this.hass).then(e=>this._users=e).catch(()=>{})}filtered(){let e=this._q.trim().toLowerCase(),t=this._min===""?null:Number(this._min),r=this.index.reviewsOf().filter(n=>{if(this._favorites&&!n.favorite||this._place&&n.place_id!==this._place)return!1;if(this._with){let o=X(this.index,n.gathering_id);if(!o||!Zi(o,this._with))return!1}if(t!=null&&(at(this.index.settings,n.score)??-1)<t)return!1;if(e){let o=this.index.cigars.get(n.cigar_id);if(![_(o),o?.wrapper,n.summary,n.pairing_drink,...n.tags].join(" ").toLowerCase().includes(e))return!1}return!0});return this._sort==="score"&&r.sort((n,o)=>(o.score??-1)-(n.score??-1)),r}render(){if(!this.index.data.reviews.length&&!xe(this.index).length)return l`<div class="card empty">
        <h2>${i("journal.emptyTitle")}</h2>
        <p class="muted">${i("journal.emptyText")}</p>
        <button class="primary" @click=${()=>v(this,{view:"review-form"})}>${i("journal.logSmoke")}</button>
      </div>`;let t=this.filtered(),r=this.index.averageScore(t),n=Number(this.index.settings.score_scale),o=n===100?[95,90,85,80]:n===10?[9,8,7]:[4.5,4,3],d=La(this.index,this.hass.user?.id);return l`
      ${d.map(c=>l`<div class="card open">
          <div class="grow">
            <div class="name">${ve(this.hass,this.index,c)}</div>
            <div class="muted">${i("gathering.with",{names:Qe(pt(this.index,this._users,c))})}</div>
          </div>
          <button class="primary" @click=${()=>v(this,{view:"review-form",gatheringId:c.id})}>${i("gathering.addMySmoke")}</button>
        </div>`)}
      <div class="filters">
        <input type="search" placeholder=${i("journal.search")} .value=${this._q} @input=${c=>this._q=c.target.value} />
        <div class="filter-grid">
          <select @change=${c=>this._place=c.target.value}>
            <option value="">${i("journal.allPlaces")}</option>
            ${this.index.data.places.map(c=>l`<option value=${c.id} ?selected=${c.id===this._place}>${c.name}</option>`)}
          </select>
          <select @change=${c=>this._min=c.target.value}>
            <option value="">${i("journal.anyScore")}</option>
            ${o.map(c=>l`<option value=${c} ?selected=${String(c)===this._min}>${c}+</option>`)}
          </select>
          <select @change=${c=>this._sort=c.target.value}>
            <option value="newest" ?selected=${this._sort==="newest"}>${i("journal.newest")}</option>
            <option value="score" ?selected=${this._sort==="score"}>${i("journal.best")}</option>
          </select>
          ${this.withFilter()}
          <button class="fav" aria-pressed=${this._favorites?"true":"false"} @click=${()=>this._favorites=!this._favorites}>
            ${this._favorites?"\u2605":"\u2606"} ${i("journal.favorites")}
          </button>
        </div>
      </div>
      <div class="muted summary">
        ${i("journal.smokes",{count:t.length})}${r!=null?l` · ${i("journal.average",{score:n===100?Math.round(r*n/100):Z(r*n/100,1)})}`:u}
      </div>
      ${this.entries(t).map(c=>"people"in c?this.renderGathering(c):this.renderRow(c))}
    `}withFilter(){let e=this._users,t=ut(this.index);return xe(this.index).length?l`<select aria-label=${i("journal.withLabel")} @change=${r=>this._with=r.target.value}>
      <option value="">${i("journal.withAnyone")}</option>
      ${e.map(r=>l`<option value=${"u:"+r.id} ?selected=${this._with==="u:"+r.id}>${i("gathering.with",{names:r.name})}</option>`)}
      ${t.map(r=>l`<option value=${"g:"+r.id} ?selected=${this._with==="g:"+r.id}>${i("gathering.with",{names:r.name})}</option>`)}
    </select>`:u}entries(e){let t=[],r=new Set;for(let n of e){let o=X(this.index,n.gathering_id);o?r.has(o.id)||(r.add(o.id),t.push(o)):t.push(n)}if(!this._q.trim()&&this._min===""&&!this._favorites)for(let n of xe(this.index)){if(r.has(n.id)||this._place&&n.place_id!==this._place||this._with&&!Zi(n,this._with)||this.index.data.reviews.some(d=>d.gathering_id===n.id))continue;let o=t.findIndex(d=>("people"in d,d.started_at<n.started_at));t.splice(o<0?t.length:o,0,n)}return t}renderGathering(e){let t=e.place_id?this.index.places.get(e.place_id):void 0,r=this.index.data.reviews.filter(c=>c.gathering_id===e.id),n=e.people.filter(c=>!c.user_id).length,o=r.length+n,d=eo(e,r,c=>ne(this.index.cigars.get(c)));return l`<div class="card review gathering" @click=${()=>v(this,{view:"gathering",id:e.id})}>
      ${d?l`<div class="thumb-wrap">
            <vitola-photo class="thumb" .hass=${this.hass} .photoId=${d} @click=${c=>c.stopPropagation()}></vitola-photo>
            <span class="people-badge" aria-hidden="true">${to}</span>
          </div>`:l`<div class="people-icon" aria-hidden="true">
            ${to}
          </div>`}
      <div class="grow">
        <div class="name">${ve(this.hass,this.index,e)}</div>
        <div class="muted">${[B(this.hass,e.started_at.slice(0,10)),t?.name,i("common.sticks",{count:o})].filter(Boolean).join(" \xB7 ")}</div>
        <div class="muted clip">${i("gathering.with",{names:Qe(pt(this.index,this._users,e))})}</div>
      </div>
      <div class="scores">
        ${r.filter(c=>c.score!=null).slice(0,3).map(c=>l`<span class="score small">${Y(this.index.settings,c.score)}</span>`)}
      </div>
    </div>`}renderRow(e){let t=this.index.cigars.get(e.cigar_id),r=e.place_id?this.index.places.get(e.place_id):void 0,n=e.photo_ids[0]??ne(t);return l`<div class="card review" @click=${()=>v(this,{view:"review",id:e.id})}>
      ${n?l`<vitola-photo class="thumb" .hass=${this.hass} .photoId=${n} @click=${o=>o.stopPropagation()}></vitola-photo>`:u}
      <div class="grow">
        <div class="name">${e.favorite?l`<span class="star">★</span> `:u}${_(t)}</div>
        <div class="muted">${[B(this.hass,e.started_at.slice(0,10)),r?.name].filter(Boolean).join(" \xB7 ")}</div>
        ${e.summary?l`<div class="muted clip">${e.summary}</div>`:u}
      </div>
      ${e.score!=null?l`<span class="score">${Y(this.index.settings,e.score)}</span>`:u}
    </div>`}static{this.styles=[C,w`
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
    `]}};x("vitola-journal-view",Er);var wd={short:45,hour:75,long:null},$d={short:"pick.timeShort",hour:"pick.timeHour",long:"pick.timeLong"},xd=["mild","mild_medium","medium","medium_full","full"],Sd={mild:"pick.strengthMild",mild_medium:"pick.strengthMildMedium",medium:"pick.strengthMedium",medium_full:"pick.strengthMediumFull",full:"pick.strengthFull"},Td={liked:"pick.prefLiked",new:"pick.prefNew"},Cd=3,Id=50,io="vitola-pick",Et=()=>({time:null,strength:[],humidors:[],ready_only:!1,preference:null,include_last:!1}),Ar=class extends k{constructor(){super(...arguments);this._answers=Et();this._surprise=!1;this._page=0;this._busy=!1;this._error="";this._ask=0}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_answers:{state:!0},_result:{state:!0},_surprise:{state:!0},_page:{state:!0},_busy:{state:!0},_error:{state:!0}}}updated(e){e.has("index")&&e.get("index")&&this.fetch(!1)}connectedCallback(){super.connectedCallback();try{let e=JSON.parse(sessionStorage.getItem(io)||"null");e&&(this._answers={...Et(),...e.answers},this._surprise=e.surprise,this._page=e.page)}catch{}this.fetch(!1)}save(){let e={answers:this._answers,surprise:this._surprise,page:this._page};sessionStorage.setItem(io,JSON.stringify(e))}async fetch(e=!0){let t=++this._ask,r=this._answers;this._busy=!0;try{let n=await this.hass.callWS({type:"vitola/suggest",minutes:r.time?wd[r.time]:null,strength:r.strength,humidors:r.humidors.filter(o=>this.index.humidors.has(o)),ready_only:r.ready_only,preference:r.preference,include_last:r.include_last,surprise:this._surprise,limit:Id});if(t!==this._ask)return;this._result=n,this._error="",(e||this._page*this.pageSize>=n.suggestions.length)&&(this._page=0)}catch(n){t===this._ask&&(this._error=y(n))}finally{t===this._ask&&(this._busy=!1),this.save()}}set(e){this._answers={...this._answers,...e},this._surprise=!1,this.fetch()}get pageSize(){return this._surprise?1:Cd}surprise(){this._surprise=!0,this.fetch()}another(){let e=this._result?.suggestions.length??0;this._page=(this._page+1)*this.pageSize>=e?0:this._page+1,this.save(),this.renderRoot.querySelector(".results")?.scrollIntoView({behavior:"smooth",block:"start"})}clear(e){let t=Et();e==="include_last"?this.set({include_last:!0}):e==="minutes"?this.set({time:null}):this.set({[e]:t[e]})}render(){return l`${this.renderQuestions()} ${this.renderResults()}`}renderQuestions(){let e=this._answers,t=this.index.shownHumidors(),r=(n,o)=>n.includes(o)?n.filter(d=>d!==o):[...n,o];return l`<div class="card questions">
      <h3>${i("pick.howLong")}</h3>
      ${F(["short","hour","long"],e.time,n=>this.set({time:n}),{label:n=>i($d[n])})}

      <h3>${i("pick.strength")}</h3>
      <div class="segmented" role="group" aria-label=${i("pick.strength")}>
        ${xd.map(n=>l`<button
            type="button"
            aria-pressed=${String(e.strength.includes(n))}
            @click=${()=>this.set({strength:r(e.strength,n)})}
          >
            ${i(Sd[n])}
          </button>`)}
      </div>

      ${t.length>1?l`<h3>${i("pick.humidors")}</h3>
            <div class="segmented" role="group" aria-label=${i("pick.humidors")}>
              ${t.map(n=>l`<button
                  type="button"
                  aria-pressed=${String(e.humidors.includes(n.id))}
                  @click=${()=>this.set({humidors:r(e.humidors,n.id)})}
                >
                  ${n.name}
                </button>`)}
            </div>`:u}

      <h3>${i("pick.mood")}</h3>
      ${F(["liked","new"],e.preference,n=>this.set({preference:n}),{label:n=>i(Td[n])})}

      <label class="check">
        <input type="checkbox" .checked=${e.ready_only} @change=${n=>this.set({ready_only:n.target.checked})} />
        <span>${i("pick.readyOnly")} <span class="muted hint">${i("pick.readyHint")}</span></span>
      </label>
      <label class="check">
        <input type="checkbox" .checked=${e.include_last} @change=${n=>this.set({include_last:n.target.checked})} />
        <span>${i("pick.includeLast")} <span class="muted hint">${i("pick.includeLastHint")}</span></span>
      </label>

      <div class="actions">
        <button class="link" ?disabled=${!this.answered} @click=${()=>{this._answers=Et(),this._surprise=!1,this.fetch()}}>
          ${i("pick.clear")}
        </button>
        <button class="primary" ?disabled=${!this._result?.total} @click=${()=>this.surprise()}>${i("pick.surprise")}</button>
      </div>
    </div>`}get answered(){let e=this._answers;return!!(e.time||e.strength.length||e.humidors.length||e.ready_only||e.preference||e.include_last)}renderResults(){if(this._error)return l`<div class="error-box">${this._error}</div>`;let e=this._result;if(!e)return l`<p class="muted results">${i("pick.looking")}</p>`;if(!e.suggestions.length)return this.renderNothing(e);let t=this._page*this.pageSize,r=e.suggestions.slice(t,t+this.pageSize),n=e.suggestions.length>this.pageSize,o=t+this.pageSize>=e.suggestions.length;return l`<div class="results ${this._busy?"busy":""}">
      <div class="row heading">
        <h3 class="grow">
          ${this._surprise?i("pick.surprisePick"):i("pick.fit",{count:e.total})}
        </h3>
        ${this._surprise?l`<span class="muted">${i("pick.ofTotal",{total:e.total})}</span>`:u}
      </div>
      ${r.map(d=>this.renderSuggestion(d))}
      ${n?l`<div class="actions another">
            <button @click=${()=>this.another()}>
              ${this._surprise?i("pick.anotherSurprise"):o?i("pick.startOver"):i("pick.another")}
            </button>
          </div>`:u}
    </div>`}renderNothing(e){return e.in_stock?l`<div class="card results">
      <p>${he(e.message)}</p>
      ${e.blocked_by.length?l`<div class="actions">
            ${e.blocked_by.map(t=>l`<button @click=${()=>this.clear(t.answer)}>
                ${t.answer==="include_last"?i("pick.includeLast"):i("pick.drop",{text:he(t.text)})}
              </button>`)}
          </div>`:l`<div class="actions">
            <button @click=${()=>{this._answers=Et(),this.fetch()}}>${i("pick.clear")}</button>
          </div>`}
    </div>`:l`<div class="card results">
        <p>${i("pick.nothingInStock")}</p>
        <div class="actions">
          <button class="primary" @click=${()=>v(this,{view:"purchase"})}>${i("pick.addPurchase")}</button>
        </div>
      </div>`}renderSuggestion(e){let t=[e.humidor,e.shelf,e.compartment].filter(Boolean).join(" \xB7 "),n=[[st(this.hass,e.length_mm),e.ring_gauge?i("common.ring",{gauge:e.ring_gauge}):""].filter(Boolean).join(" \xD7 "),T("strength",e.strength)].filter(Boolean).join(" \xB7 "),o=()=>v(this,{view:"cigar",id:e.cigar_id}),d=this.index.cigars.get(e.cigar_id);return l`<div class="card suggestion">
      <div class="top" role="button" tabindex="0" @click=${o} @keydown=${c=>c.key==="Enter"&&o()}>
        ${e.photo_id?l`<vitola-photo class="thumb" .hass=${this.hass} .photoId=${e.photo_id}></vitola-photo>`:l`<span class="thumb blank"></span>`}
        <div class="grow">
          <div class="name">${d?_(d):e.cigar}</div>
          ${n?l`<div class="muted">${n}</div>`:u}
          <div class="muted where">${t}</div>
        </div>
        ${e.average_score!=null?l`<span class="score">${Y(this.index.settings,e.average_score)}</span>`:u}
      </div>
      <p class="why">${he(e.reason)}</p>
      <div class="facts muted">
        ${e.aging_state?l`<span>${we(e.aging_state)}</span>`:u}
        <span>${i("pick.sticksLeft",{count:e.sticks_left})}${e.sticks_here!==e.sticks_left?" "+i("pick.here",{count:e.sticks_here}):""}</span>
        ${e.last_smoked?l`<span>${i("pick.lastSmoked",{date:B(this.hass,e.last_smoked.slice(0,10))})}</span>`:u}
      </div>
      <div class="actions">
        <button class="link" @click=${o}>${i("pick.cigarPage")}</button>
        <button class="primary" @click=${()=>v(this,{view:"review-form",holdingId:e.holding_id})}>${i("pick.smokeThis")}</button>
      </div>
    </div>`}static{this.styles=[C,w`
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
    `]}};x("vitola-pick-view",Ar);var At=class extends rt{constructor(s){if(super(s),this.it=u,s.type!==da.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(s){if(s===u||s==null)return this._t=void 0,this.it=s;if(s===Ie)return s;if(typeof s!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(s===this.it)return this._t;this.it=s;let e=[s];return e.raw=e,this._t={_$litType$:this.constructor.resultType,strings:e,values:[]}}};At.directiveName="unsafeHTML",At.resultType=1;var Mt=Kt(At);function Hd(a){switch(a.target){case"humidor":return{view:"humidor",id:a.humidor_id??""};case"shelf":return{view:"humidor",id:a.humidor_id??"",shelf:a.shelf??""};case"cigar":return{view:"cigar",id:a.cigar_id??""};case"box":return{view:"box",id:a.purchase_id??""}}}function ro(a){return Ui+Gi(Hd(a))}function _e(a){return[a.target,a.humidor_id,a.shelf,a.cigar_id,a.purchase_id].filter(s=>s!=null).join("|")}function vt(a,s){switch(s.target){case"humidor":return a.humidors.get(s.humidor_id??"")?.name??null;case"shelf":{let e=a.humidors.get(s.humidor_id??"");return e&&s.shelf!=null&&e.shelves.includes(s.shelf)?`${e.name} \xB7 ${s.shelf}`:null}case"cigar":{let e=a.cigars.get(s.cigar_id??"");return e?_(e):null}case"box":{let e=a.purchases.get(s.purchase_id??"");return e?_(a.cigars.get(e.cigar_id)):null}}}function Rt(a,s){if(s.target!=="box")return"";let e=a.purchases.get(s.purchase_id??"");return e?[e.box_code,e.box_date??e.received_on??e.ordered_on??""].filter(Boolean).join(" \xB7 "):""}function Mr(a){let s=a.auth?.data?.hassUrl||window.location.origin,e=[{label:i("links.thisAddress"),url:s},{label:i("links.internalUrl"),url:a.config.internal_url??""},{label:i("links.externalUrl"),url:a.config.external_url??""}],t=new Set;return e.map(r=>({...r,url:r.url.replace(/\/+$/,"")})).filter(r=>/^https?:\/\//i.test(r.url)&&!t.has(r.url)&&t.add(r.url))}function so(a,s,e){return s==="app"?`homeassistant://navigate${a}`:`${e.replace(/\/+$/,"")}${a}`}var Pd={L:1,M:0,Q:3,H:2},no={L:[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],M:[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],Q:[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],H:[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]},ao={L:[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],M:[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],Q:[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],H:[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]};function oo(a){let s=(16*a+128)*a+64;if(a>=2){let e=Math.floor(a/7)+2;s-=(25*e-10)*e-55,a>=7&&(s-=36)}return s}function lo(a,s){return Math.floor(oo(a)/8)-no[s][a]*ao[s][a]}function Ld(a,s){let e=lo(a,s)*8-4-(a<=9?8:16);return Math.floor(e/8)}function Rr(a,s){let e=0;for(let t=7;t>=0;t--)e=e<<1^(e>>>7)*285,e^=(s>>>t&1)*a;return e&255}function Ed(a){let s=new Array(a).fill(0);s[a-1]=1;let e=1;for(let t=0;t<a;t++){for(let r=0;r<s.length;r++)s[r]=Rr(s[r],e),r+1<s.length&&(s[r]^=s[r+1]);e=Rr(e,2)}return s}function Ad(a,s){let e=s.map(()=>0);for(let t of a){let r=t^e.shift();e.push(0),s.forEach((n,o)=>e[o]^=Rr(n,r))}return e}function Md(a,s,e){let t=ao[e][s],r=no[e][s],n=Math.floor(oo(s)/8),o=t-n%t,d=Math.floor(n/t),c=Ed(r),h=[];for(let m=0,f=0;m<t;m++){let g=a.slice(f,f+d-r+(m<o?0:1));f+=g.length;let b=g.concat(Ad(g,c));m<o&&b.splice(d-r,0,-1),h.push(b)}let p=[];for(let m=0;m<h[0].length;m++)h.forEach((f,g)=>{(m!==d-r||g>=o)&&p.push(f[m])});return p}function Rd(a){if(a===1)return[];let s=Math.floor(a/7)+2,e=a===32?26:Math.ceil((a*4+4)/(s*2-2))*2,t=[6];for(let r=a*4+10;t.length<s;r-=e)t.splice(1,0,r);return t}var Fr=class{constructor(s){this.ver=s,this.size=s*4+17,this.dark=Array.from({length:this.size},()=>new Array(this.size).fill(!1)),this.fixed=Array.from({length:this.size},()=>new Array(this.size).fill(!1))}set(s,e,t){this.dark[e][s]=t,this.fixed[e][s]=!0}drawPatterns(){let{size:s}=this;for(let r=0;r<s;r++)this.set(6,r,r%2===0),this.set(r,6,r%2===0);this.finder(3,3),this.finder(s-4,3),this.finder(3,s-4);let e=Rd(this.ver),t=e.length;for(let r=0;r<t;r++)for(let n=0;n<t;n++)if(!(r===0&&n===0||r===0&&n===t-1||r===t-1&&n===0))for(let o=-2;o<=2;o++)for(let d=-2;d<=2;d++)this.set(e[r]+d,e[n]+o,Math.max(Math.abs(d),Math.abs(o))!==1);this.drawFormat("M",0),this.drawVersion()}finder(s,e){for(let t=-4;t<=4;t++)for(let r=-4;r<=4;r++){let n=Math.max(Math.abs(r),Math.abs(t)),o=s+r,d=e+t;o>=0&&o<this.size&&d>=0&&d<this.size&&this.set(o,d,n!==2&&n!==4)}}drawFormat(s,e){let t=Pd[s]<<3|e,r=t;for(let d=0;d<10;d++)r=r<<1^(r>>>9)*1335;let n=(t<<10|r)^21522,o=d=>(n>>>d&1)!==0;for(let d=0;d<=5;d++)this.set(8,d,o(d));this.set(8,7,o(6)),this.set(8,8,o(7)),this.set(7,8,o(8));for(let d=9;d<15;d++)this.set(14-d,8,o(d));for(let d=0;d<8;d++)this.set(this.size-1-d,8,o(d));for(let d=8;d<15;d++)this.set(8,this.size-15+d,o(d));this.set(8,this.size-8,!0)}drawVersion(){if(this.ver<7)return;let s=this.ver;for(let t=0;t<12;t++)s=s<<1^(s>>>11)*7973;let e=this.ver<<12|s;for(let t=0;t<18;t++){let r=(e>>>t&1)!==0,n=this.size-11+t%3,o=Math.floor(t/3);this.set(n,o,r),this.set(o,n,r)}}drawCodewords(s){let e=0;for(let t=this.size-1;t>=1;t-=2){t===6&&(t=5);for(let r=0;r<this.size;r++)for(let n=0;n<2;n++){let o=t-n,c=(t+1&2)===0?this.size-1-r:r;!this.fixed[c][o]&&e<s.length*8&&(this.dark[c][o]=(s[e>>>3]>>>7-(e&7)&1)!==0,e++)}}}applyMask(s){for(let e=0;e<this.size;e++)for(let t=0;t<this.size;t++){if(this.fixed[e][t])continue;let r;switch(s){case 0:r=(t+e)%2===0;break;case 1:r=e%2===0;break;case 2:r=t%3===0;break;case 3:r=(t+e)%3===0;break;case 4:r=(Math.floor(t/3)+Math.floor(e/2))%2===0;break;case 5:r=t*e%2+t*e%3===0;break;case 6:r=(t*e%2+t*e%3)%2===0;break;default:r=((t+e)%2+t*e%3)%2===0;break}r&&(this.dark[e][t]=!this.dark[e][t])}}penalty(){let{size:s,dark:e}=this,t=0,r=c=>{for(let h=0;h<s;h++){let p=!1,m=0,f=[0,0,0,0,0,0,0];for(let g=0;g<s;g++)c(h,g)===p?(m++,m===5?t+=3:m>5&&t++):(this.addHistory(m,f),p||(t+=this.finderCount(f)*40),p=c(h,g),m=1);t+=this.finderTerminate(p,m,f)*40}};r((c,h)=>e[c][h]),r((c,h)=>e[h][c]);for(let c=0;c<s-1;c++)for(let h=0;h<s-1;h++){let p=e[c][h];p===e[c][h+1]&&p===e[c+1][h]&&p===e[c+1][h+1]&&(t+=3)}let n=0;for(let c of e)for(let h of c)h&&n++;let o=s*s,d=Math.ceil(Math.abs(n*20-o*10)/o)-1;return t+=d*10,t}addHistory(s,e){e[0]===0&&(s+=this.size),e.pop(),e.unshift(s)}finderCount(s){let e=s[1],t=e>0&&s[2]===e&&s[3]===e*3&&s[4]===e&&s[5]===e;return(t&&s[0]>=e*4&&s[6]>=e?1:0)+(t&&s[6]>=e*4&&s[0]>=e?1:0)}finderTerminate(s,e,t){return s&&(this.addHistory(e,t),e=0),e+=this.size,this.addHistory(e,t),this.finderCount(t)}};function co(a,s={}){let e=s.ecc??"M",t=Array.from(new TextEncoder().encode(a)),r=Math.max(1,s.minVersion??1);for(;r<=40&&t.length>Ld(r,e);)r++;if(r>40)throw new Error("Text too long for a QR code");let n=[],o=(m,f)=>{for(let g=f-1;g>=0;g--)n.push(m>>>g&1)};o(4,4),o(t.length,r<=9?8:16),t.forEach(m=>o(m,8));let d=lo(r,e)*8;o(0,Math.min(4,d-n.length)),o(0,(8-n.length%8)%8);for(let m=236;n.length<d;m^=253)o(m,8);let c=[];for(let m=0;m<n.length;m+=8)c.push(n.slice(m,m+8).reduce((f,g)=>f<<1|g,0));let h=new Fr(r);h.drawPatterns(),h.drawCodewords(Md(c,r,e));let p=s.mask??-1;if(p<0){let m=1/0;for(let f=0;f<8;f++){h.applyMask(f),h.drawFormat(e,f);let g=h.penalty();g<m&&(m=g,p=f),h.applyMask(f)}}return h.applyMask(p),h.drawFormat(e,p),{version:r,ecc:e,mask:p,size:h.size,modules:h.dark}}function ho(a,s={}){let e=s.border??4,t=a.size+e*2,r="";a.modules.forEach((o,d)=>o.forEach((c,h)=>{c&&(r+=`M${h+e},${d+e}h1v1h-1z`)}));let n=s.title?`<title>${Fd(s.title)}</title>`:"";return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${t} ${t}" shape-rendering="crispEdges">${n}<rect width="${t}" height="${t}" fill="#fff"/><path d="${r}" fill="#000"/></svg>`}function Fd(a){return a.replace(/[&<>"']/g,s=>`&#${s.charCodeAt(0)};`)}var Nd=["small","medium","large"],uo={small:[40,25],medium:[60,35],large:[90,50]},Od={small:"labels.sizeSmall",medium:"labels.sizeMedium",large:"labels.sizeLarge"},Dd=["app","web"],Bd={app:"labels.styleApp",web:"labels.styleWeb"},po="vitola-labels";function jd(){try{return{style:"app",base:"",size:"medium",...JSON.parse(localStorage.getItem(po)??"{}")}}catch{return{style:"app",base:"",size:"medium"}}}function Dr(a){return a.replace(/[&<>"']/g,s=>`&#${s.charCodeAt(0)};`)}function Nr(a){return`<div class="label"><div class="qr">${ho(a.code,{title:a.name})}</div><div class="text"><div class="name">${Dr(a.name)}</div>`+(a.detail?`<div class="detail">${Dr(a.detail)}</div>`:"")+'<div class="mark">Vitola</div></div></div>'}function Or(a,s=".sheet"){let[e,t]=uo[a],r=a==="small"?2:2.5,n=t-r*2,o=a==="small"?2.6:a==="medium"?3.4:4.6;return`
    ${s} { display: grid; grid-template-columns: repeat(auto-fill, ${e}mm); gap: 0; background: #fff; color: #000; }
    ${s} .label { box-sizing: border-box; width: ${e}mm; height: ${t}mm; padding: ${r}mm; display: flex; gap: ${r}mm;
      align-items: stretch; border: 0.25mm dashed #000; margin: -0.125mm; background: #fff; color: #000;
      break-inside: avoid; page-break-inside: avoid; overflow: hidden; font-family: Helvetica, Arial, sans-serif; }
    ${s} .qr { flex: none; width: ${n}mm; height: ${n}mm; }
    ${s} .qr svg { display: block; width: 100%; height: 100%; }
    ${s} .text { flex: 1; min-width: 0; display: flex; flex-direction: column; }
    ${s} .name { font-size: ${o}mm; line-height: 1.15; font-weight: 700; overflow: hidden; overflow-wrap: anywhere;
      display: -webkit-box; -webkit-line-clamp: 4; -webkit-box-orient: vertical; }
    ${s} .detail { font-size: ${o*.75}mm; margin-top: 0.8mm; overflow-wrap: anywhere; }
    ${s} .mark { margin-top: auto; font-size: ${Math.max(2,o*.6)}mm; letter-spacing: 0.08em; text-transform: uppercase; }
  `}var Br=class extends k{constructor(){super(...arguments);this._prefs=jd();this._picked=new Set;this._big=null;this._tags=null;this._error="";this._copied=!1}static{this.properties={hass:{attribute:!1},index:{attribute:!1},humidorId:{attribute:!1},_prefs:{state:!0},_picked:{state:!0},_big:{state:!0},_tags:{state:!0},_error:{state:!0},_copied:{state:!0}}}get tagLoaded(){return!!this.hass.config.components?.includes("tag")}connectedCallback(){super.connectedCallback(),this.humidorId&&this.targetsOf(this.humidorId).forEach(e=>e.target!=="box"&&this._picked.add(_e(e))),this.tagLoaded&&this.loadTags()}async loadTags(){try{this._tags=await this.hass.callWS({type:"tag/list"})}catch(e){this._error=i("labels.tagsError",{error:y(e)}),this._tags=[]}}targetsOf(e){let t=this.index.humidors.get(e);if(!t)return[];let r=this.index.data.purchases.filter(n=>{let o=this.index.data.holdings.filter(d=>d.purchase_id===n.id&&d.quantity>0);return o.length&&o[0].humidor_id===t.id}).sort((n,o)=>_(this.index.cigars.get(n.cigar_id)).localeCompare(_(this.index.cigars.get(o.cigar_id))));return[{target:"humidor",humidor_id:t.id},...t.shelves.map(n=>({target:"shelf",humidor_id:t.id,shelf:n})),...r.map(n=>({target:"box",purchase_id:n.id}))]}get humidors(){return this.index.data.humidors.filter(e=>!e.archived||e.id===this.humidorId)}base(){let e=Mr(this.hass);return e.find(t=>t.url===this._prefs.base)?.url??e[0]?.url??window.location.origin}makeLabel(e){let t=vt(this.index,e);if(t==null)return null;let r=so(ro(e),this._prefs.style,this.base());return{key:_e(e),target:e,name:t,detail:Rt(this.index,e),link:r,code:co(r)}}get labels(){return this.humidors.flatMap(e=>this.targetsOf(e.id)).filter(e=>this._picked.has(_e(e))).map(e=>this.makeLabel(e)).filter(e=>e!=null)}setPrefs(e){this._prefs={...this._prefs,...e},localStorage.setItem(po,JSON.stringify(this._prefs))}toggle(e,t){let r=new Set(this._picked);e.forEach(n=>t?r.add(n):r.delete(n)),this._picked=r}print(e){let t=document.createElement("iframe");t.setAttribute("aria-hidden","true"),t.style.cssText="position:fixed;right:0;bottom:0;width:0;height:0;border:0;",t.srcdoc=`<!DOCTYPE html><html><head><meta charset="utf-8"><title>${Dr(i("labels.printTitle"))}</title><style>@page { margin: 10mm; } html, body { margin: 0; background: #fff; color: #000; }* { -webkit-print-color-adjust: exact; print-color-adjust: exact; }`+Or(this._prefs.size)+`</style></head><body><div class="sheet">${e.map(Nr).join("")}</div></body></html>`,t.onload=()=>{t.contentWindow?.focus(),t.contentWindow?.print(),window.setTimeout(()=>t.remove(),6e4)},document.body.appendChild(t)}async saveImage(e){let[t,r]=uo.large,n=12,o=document.createElement("canvas");o.width=t*n,o.height=r*n;let d=o.getContext("2d");d.fillStyle="#fff",d.fillRect(0,0,o.width,o.height);let c=3*n,h=Math.floor((o.height-c*2)/(e.code.size+8)),p=h*(e.code.size+8),m=Math.round((o.height-p)/2);d.fillStyle="#000",e.code.modules.forEach((L,A)=>L.forEach(($,R)=>$&&d.fillRect(c+(R+4)*h,m+(A+4)*h,h,h)));let f=c*2+p,g=o.width-f-c,b=c+5*n;d.font=`bold ${5*n}px Helvetica, Arial, sans-serif`;for(let L of Vd(d,e.name,g).slice(0,4))d.fillText(L,f,b),b+=6*n;e.detail&&(d.font=`${3.6*n}px Helvetica, Arial, sans-serif`,d.fillText(e.detail,f,b,g)),d.font=`${3*n}px Helvetica, Arial, sans-serif`,d.fillText("VITOLA",f,o.height-c);let E=await new Promise(L=>o.toBlob(L,"image/png"));if(!E)return;let I=document.createElement("a");I.href=URL.createObjectURL(E),I.download=`vitola-${e.name.replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-|-$/g,"").toLowerCase()||"label"}.png`,document.body.appendChild(I),I.click(),I.remove(),window.setTimeout(()=>URL.revokeObjectURL(I.href),1e4)}async copy(e){try{await navigator.clipboard.writeText(e),this._copied=!0,window.setTimeout(()=>this._copied=!1,2e3)}catch{this._error=i("labels.copyFailed")}}render(){let e=this.labels;return l`
      ${this._error?l`<div class="error-box">${this._error}</div>`:u}
      <div class="card">
        <h2>${i("labels.qrTitle")}</h2>
        <p class="muted">${i("labels.qrText")}</p>
        <h3>${i("labels.codeOpens")}</h3>
        ${F(Dd,this._prefs.style,t=>t&&this.setPrefs({style:t}),{clearable:!1,label:t=>i(Bd[t])})}
        ${this._prefs.style==="app"?l`<p class="muted">${i("labels.appText")}</p>`:l`<div class="fields">
                <label class="field wide">
                  ${i("labels.address")}
                  <select @change=${t=>this.setPrefs({base:t.target.value})}>
                    ${Mr(this.hass).map(t=>l`<option value=${t.url} ?selected=${t.url===this.base()}>${t.label}: ${t.url}</option>`)}
                  </select>
                </label>
              </div>
              <p class="muted">${i("labels.webText")}</p>`}
        <h3>${i("labels.size")}</h3>
        ${F(Nd,this._prefs.size,t=>t&&this.setPrefs({size:t}),{clearable:!1,label:t=>i(Od[t])})}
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
          ${Mt(`<style>${Or(this._prefs.size)}</style>`)}
          <div class="sheet">
            ${e.map(t=>l`<div class="pick" role="button" tabindex="0" @click=${()=>this._big=t} @keydown=${r=>r.key==="Enter"&&(this._big=t)}>
                ${Mt(Nr(t))}
              </div>`)}
          </div>
        </div>
      </div>

      ${this.renderTags()} ${this._big?this.renderBig(this._big):u}
    `}renderPicker(e){let t=this.targetsOf(e),r=t.map(_e),n=r.every(d=>this._picked.has(d)),o=this.index.humidors.get(e);return l`<div class="group">
      <div class="row">
        <h3 class="grow">${o.name}</h3>
        <button class="link" @click=${()=>this.toggle(r,!n)}>${n?i("labels.none"):i("labels.all")}</button>
      </div>
      ${t.map(d=>{let c=_e(d),h=d.target==="humidor"?i("labels.theHumidor"):d.target==="shelf"?i("labels.shelf",{shelf:d.shelf}):i("labels.box",{name:`${vt(this.index,d)}${Rt(this.index,d)?` \xB7 ${Rt(this.index,d)}`:""}`});return l`<label class="check">
          <input type="checkbox" .checked=${this._picked.has(c)} @change=${p=>this.toggle([c],p.target.checked)} />
          ${h}
        </label>`})}
    </div>`}renderBig(e){return l`<div class="overlay" @click=${t=>t.target===t.currentTarget&&(this._big=null)}>
      <div class="big card">
        <div class="big-label">
          ${Mt(`<style>${Or("large",".big-label")}</style>`)}
          ${Mt(Nr(e))}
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
    </div>`}get tagTargets(){let e=Object.values(this.index.settings.tag_links??{}),t=[];for(let r of this.humidors)for(let n of this.targetsOf(r.id)){let o=vt(this.index,n)??"",d=Rt(this.index,n);t.push({key:_e(n),target:n,text:n.target==="box"?i("labels.box",{name:`${o}${d?` \xB7 ${d}`:""}`}):o})}for(let r of e){let n={...r};delete n.open_on_phone,n.target==="box"&&!t.some(o=>o.key===_e(n))&&t.push({key:_e(n),target:n,text:i("labels.box",{name:vt(this.index,n)??i("labels.deletedWord")})})}return[...this.index.data.cigars].sort((r,n)=>_(r).localeCompare(_(n))).forEach(r=>{let n={target:"cigar",cigar_id:r.id};t.push({key:_e(n),target:n,text:i("labels.cigar",{name:_(r)})})}),t}async link(e,t,r){this._error="";try{let n=t?this.tagTargets.find(o=>o.key===t)?.target??null:null;await S.tagLink(this.hass,e,n,r)}catch(n){this._error=y(n)}}renderTags(){if(!this.tagLoaded)return l`<div class="card">
        <h2>${i("labels.nfcTitle")}</h2>
        <p class="muted">${i("labels.noTagIntegration")}</p>
      </div>`;let e=this.index.settings.tag_links??{},t=this._tags??[],r=this.tagTargets;return l`<div class="card">
      <h2>${i("labels.nfcTitle")}</h2>
      <p class="muted">${i("labels.nfcText")}</p>
      ${this._tags==null?l`<p class="muted">${i("labels.loadingTags")}</p>`:u}
      ${this._tags!=null&&!t.length?l`<p class="muted">${i("labels.noTags")}</p>`:u}
      ${t.map(n=>{let o=e[n.id],d=o?_e(o):"",c=o&&vt(this.index,o)==null;return l`<div class="tag">
          <div class="field">
            ${n.name||n.id}
            <select @change=${h=>this.link(n.id,h.target.value,o?.open_on_phone??!0)}>
              <option value="" ?selected=${!o}>${i("labels.notLinked")}</option>
              ${c&&!r.some(h=>h.key===d)?l`<option value=${d} selected>${i("labels.deleted")}</option>`:u}
              ${r.map(h=>l`<option value=${h.key} ?selected=${h.key===d}>${h.text}</option>`)}
            </select>
          </div>
          ${o?l`<label class="check">
                <input
                  type="checkbox"
                  .checked=${o.open_on_phone??!0}
                  @change=${h=>this.link(n.id,d,h.target.checked)}
                />
                ${i("labels.notify")}
              </label>`:u}
        </div>`})}
    </div>`}static{this.styles=[C,w`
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
    `]}};x("vitola-labels-view",Br);function Vd(a,s,e){let t=[],r="";for(let n of s.split(/\s+/)){let o=r?`${r} ${n}`:n;a.measureText(o).width>e&&r?(t.push(r),r=n):r=o}return r&&t.push(r),t}function je(a,s,e,t,r){let n=Object.values(a.states).filter(o=>t(o.entity_id,o.attributes)).map(o=>({id:o.entity_id,name:o.attributes.friendly_name||o.entity_id})).sort((o,d)=>o.name.localeCompare(d.name));return e&&!n.some(o=>o.id===e)&&n.unshift({id:e,name:e}),l`<label class="field wide">
    ${s}
    <select @change=${o=>r(o.target.value||null)}>
      <option value="" ?selected=${!e}>${i("common.none")}</option>
      ${n.map(o=>l`<option value=${o.id} ?selected=${o.id===e}>${o.name}</option>`)}
    </select>
  </label>`}var _t=(...a)=>(s,e)=>s.startsWith("sensor.")&&a.includes(e.device_class);var Wd=["indoor","outdoor","covered_outdoor"],mo=()=>({name:"",setting:"indoor",is_home:!0,latitude:null,longitude:null,temperature_entity:null,humidity_entity:null,pm25_entity:null,voc_entity:null,co2_entity:null,notes:""}),jr=class extends k{constructor(){super(...arguments);this._error="";this._busy=!1;this._locating=!1;this._noLocation=!1;this.useMyLocation=async()=>{this._locating=!0,this._noLocation=!1;try{let e=await S.myLocation(this.hass);e.latitude==null||e.longitude==null?this._noLocation=!0:this._v={...this._v,latitude:e.latitude,longitude:e.longitude}}catch(e){this._error=y(e)}finally{this._locating=!1}};this.save=async()=>{if(!this._v.name.trim())return void(this._error=i("place.needName"));this._busy=!0,this._error="";try{this.placeId?await S.update(this.hass,"place",this.placeId,this._v):await S.create(this.hass,"place",this._v),j(this)}catch(e){this._error=y(e)}finally{this._busy=!1}};this.deletePlace=async()=>{if(!(!this.placeId||!confirm(i("place.deleteConfirm",{name:this._v.name})))){this._busy=!0;try{await S.remove(this.hass,"place",this.placeId),j(this)}catch(e){this._error=y(e)}finally{this._busy=!1}}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},placeId:{attribute:!1},_v:{state:!0},_error:{state:!0},_busy:{state:!0},_locating:{state:!0},_noLocation:{state:!0}}}connectedCallback(){if(super.connectedCallback(),this._v)return;let e=this.placeId?this.index.places.get(this.placeId):void 0;if(e){let{id:t,created_at:r,updated_at:n,...o}=e;this._v={...mo(),...o}}else this._v=mo()}set(e,t){this._v={...this._v,[e]:t}}coordinate(e,t){return l`<label class="field">
      ${t}
      <input
        type="number"
        inputmode="decimal"
        step="any"
        .value=${this._v[e]==null?"":String(this._v[e])}
        @input=${r=>{let n=r.target.value;this.set(e,n===""?null:Number(n))}}
      />
    </label>`}render(){let e=this._v,t=this.placeId?this.index.data.reviews.filter(r=>r.place_id===this.placeId).length:0;return l`
      <div class="card">
        <label class="field">
          ${i("place.name")}
          <input .value=${e.name} placeholder=${i("place.namePlaceholder")} @input=${r=>this.set("name",r.target.value)} />
        </label>
        ${F(Wd,e.setting,r=>r&&this.set("setting",r),{clearable:!1,label:r=>T("setting",r)})}
        <label class="check">
          <input type="checkbox" .checked=${e.is_home} @change=${r=>this.set("is_home",r.target.checked)} />
          ${i("place.atHome")}
        </label>
      </div>

      ${e.is_home?l`<div class="card">
            <h3>${i("place.sensors")}</h3>
            <p class="muted">
              ${i("place.sensorsText")} ${e.setting==="indoor"?i("place.sensorsIndoor"):i("place.sensorsOutdoor")}
            </p>
            <div class="fields">
              ${je(this.hass,i("common.conditionTemperature"),e.temperature_entity,_t("temperature"),r=>this.set("temperature_entity",r))}
              ${je(this.hass,i("common.conditionHumidity"),e.humidity_entity,_t("humidity"),r=>this.set("humidity_entity",r))}
              ${je(this.hass,i("common.conditionPm25"),e.pm25_entity,_t("pm25"),r=>this.set("pm25_entity",r))}
              ${je(this.hass,i("common.conditionVoc"),e.voc_entity,_t("volatile_organic_compounds","volatile_organic_compounds_parts"),r=>this.set("voc_entity",r))}
              ${je(this.hass,i("common.conditionCo2"),e.co2_entity,_t("carbon_dioxide"),r=>this.set("co2_entity",r))}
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
          <textarea .value=${e.notes} @input=${r=>this.set("notes",r.target.value)}></textarea>
        </label>
      </div>

      ${this._error?l`<div class="error-box">${this._error}</div>`:u}
      <div class="actions">
        ${this.placeId?l`<button class="danger" ?disabled=${this._busy||t>0} title=${t?i("place.usedBy",{count:t}):""} @click=${this.deletePlace}>${i("common.delete")}</button>`:u}
        <span class="grow"></span>
        <button @click=${()=>j(this)}>${i("common.cancel")}</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>${this.placeId?i("common.save"):i("place.add")}</button>
      </div>
    `}static{this.styles=[C,w`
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
    `]}};x("vitola-place-form",jr);var bi=["size","wrapper","strength","count","location","date_in","rested","price","score"],Wr=["size","wrapper","strength","score"],zd={size:"print.colSize",wrapper:"print.colWrapper",strength:"print.colStrength",count:"print.colCount",location:"print.colLocation",date_in:"print.colDateIn",rested:"print.colRested",price:"print.colPrice",score:"print.colScore"},zr=a=>i(zd[a]),Ft={humidors:null,grouping:"location",columns:["size","strength","count","rested"],prices:!1,photos:!1,title:"",dateLine:!0},Ud={location:"print.titleLocation",brand:"print.titleBrand",menu:"print.titleMenu"},Ur=a=>i(Ud[a]);function Gd(a){return(a.grouping==="menu"?Wr:bi).filter(e=>!a.columns.includes(e)&&e!=="price"?!1:e==="price"?a.prices&&a.grouping!=="menu":e==="location"?a.grouping==="brand":!0)}var Vr=new Intl.Collator(void 0,{sensitivity:"base",numeric:!0}),go=(a,s)=>Vr.compare(a.name,s.name),_i=a=>i("common.sticks",{count:a}),vo=a=>i("print.cigarKinds",{count:a});function qd(a,s=Date.now()){let e=Math.max(0,Math.floor((s-new Date(a+"T00:00:00").getTime())/864e5));return e>=365*2?i("print.restedYears",{count:Math.floor(e/365)}):e>=60?i("print.restedMonths",{count:Math.floor(e/30.44)}):e>=14?i("print.restedWeeks",{count:Math.floor(e/7)}):i("print.restedDays",{count:e})}function fo(a,s){return!a||a.price_total==null||!a.quantity?null:{currency:a.currency||s,amount:a.price_total/a.quantity}}function _o(a,s,e,t=Date.now()){let r=Gd(e),n=s.data.currency||a.config.currency||"USD",o=s.data.humidors.filter($=>!$.archived&&(e.humidors==null||e.humidors.includes($.id))).sort(go),d=new Set(o.map($=>$.id)),c=s.data.holdings.filter($=>d.has($.humidor_id)&&$.quantity>0),h=o.length>1,p=new Map,m=$=>(p.has($)||p.set($,Y(s.settings,s.averageScore(s.reviewsOf($)))),p.get($)),f=$=>{let R=s.humidors.get($.humidor_id);return[h?R?.name:"",fe($.shelf,$.compartment)].filter(Boolean).join(" \xB7 ")||R?.name||""},g=($,R,O)=>{let V=R.reduce((D,W)=>D+W.quantity,0),M=R.map(D=>s.purchases.get(D.purchase_id)).filter(D=>!!D).map(zi).sort()[0]??"",P=new Map;for(let D of R){let W=fo(s.purchases.get(D.purchase_id),n);if(!W)continue;let ye=P.get(W.currency)??{amount:0,sticks:0};ye.amount+=W.amount*D.quantity,ye.sticks+=D.quantity,P.set(W.currency,ye)}let N=new Map;for(let D of R)N.set(f(D),(N.get(f(D))??0)+D.quantity);let K=[$.line,$.vitola_name].filter(Boolean).join(" ");return{cigarId:$.id,name:O?_($):K||$.brand,size:[me(a,$),T("shape",$.shape),$.box_pressed?i("common.boxPressed"):""].filter(Boolean).join(", "),wrapper:$.wrapper,strength:T("strength",$.strength),count:V,location:[...N.entries()].map(([D,W])=>N.size>1?`${D} (${W})`:D).join("; "),dateIn:M?B(a,M):"",rested:M?qd(M,t):"",price:[...P.entries()].sort(([D],[W])=>D.localeCompare(W)).map(([D,W])=>ee(a,W.amount/W.sticks,D)).join(" / "),score:m($.id),photoId:$.band_photo_id??$.photo_ids?.[0]??null}},b=($,R)=>{let O=new Map;for(let V of $){let H=s.cigarOf(V);H&&O.set(H.id,[...O.get(H.id)??[],V])}return[...O.entries()].map(([V,H])=>g(s.cigars.get(V),H,R)).sort(go)},E=[],I=$=>$.reduce((R,O)=>R+O.quantity,0);if(e.grouping==="location")for(let $ of o){let R=c.filter(M=>M.humidor_id===$.id);if(!R.length)continue;E.push({level:1,title:$.name,note:_i(I(R)),rows:[]});let O=[];for(let M of $.shelves){O.push({shelf:M,compartment:""});for(let P of $.compartments?.[M]??[])O.push({shelf:M,compartment:P})}let V=new Set(O.map(M=>`${M.shelf}${M.compartment}`)),H=M=>{let P=`${M.shelf??""}${M.shelf?M.compartment??"":""}`;return V.has(P)?P:`${M.shelf&&V.has(`${M.shelf}`)?M.shelf:""}`};for(let M of[...O,{shelf:"",compartment:""}]){let P=`${M.shelf}${M.compartment}`,N=R.filter(D=>H(D)===P);if(!N.length)continue;let K=M.shelf?fe(M.shelf,M.compartment):$.shelves.length?i("print.noShelf"):"";K?E.push({level:2,title:K,note:_i(I(N)),rows:b(N,!0)}):E[E.length-1].rows.push(...b(N,!0))}}else{let $=new Map;for(let R of c){let O=s.cigarOf(R)?.brand.trim()||i("print.otherBrand"),V=[...$.keys()].find(H=>Vr.compare(H,O)===0)??O;$.set(V,[...$.get(V)??[],R])}for(let[R,O]of[...$.entries()].sort(([V],[H])=>Vr.compare(V,H))){let V=b(O,!1);E.push({level:1,title:R,note:e.grouping==="menu"?"":`${vo(V.length)}, ${_i(I(O))}`,rows:V})}}let L=new Map,A=0;for(let $ of c){let R=fo(s.purchases.get($.purchase_id),n);R?L.set(R.currency,(L.get(R.currency)??0)+R.amount*$.quantity):A+=$.quantity}return{title:e.title.trim()||Ur(e.grouping),dateLine:e.dateLine?B(a,Kd(t)):"",grouping:e.grouping,columns:r,groups:E,totals:{sticks:I(c),cigars:new Set(c.map($=>s.cigarOf($)?.id).filter(Boolean)).size,value:[...L.entries()].sort(([$],[R])=>$.localeCompare(R)).map(([$,R])=>({currency:$,amount:R})),unpriced:A}}}function Kd(a){let s=new Date(a),e=t=>String(t).padStart(2,"0");return`${s.getFullYear()}-${e(s.getMonth()+1)}-${e(s.getDate())}`}var Yd={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},J=a=>a.replace(/[&<>"']/g,s=>Yd[s]);function Gr(a,s,e,t=ze()){let r=s.grouping==="menu",n=s.columns,o=!!e,d=1+(o?1:0)+(r?1:n.length),c=L=>{let A=L.photoId?e?.get(L.photoId):void 0;return`<td class="pic">${A?`<img src="${J(A)}" alt="">`:""}</td>`},h=(L,A)=>{let $=A==="count"?String(L.count):L[{date_in:"dateIn"}[A]??A];return`<td class="c-${A}">${J(String($??""))}</td>`},p=L=>{if(r){let A=n.filter(R=>R!=="score").map(R=>L[R]).filter(Boolean),$=n.includes("score")&&L.score?L.score:"";return`<tr class="row">${o?c(L):""}<td class="name"><span class="item">${J(L.name)}</span>${A.length?`<span class="sub">${J(A.join(" \xB7 "))}</span>`:""}</td><td class="c-score">${J($)}</td></tr>`}return`<tr class="row">${o?c(L):""}<td class="name">${J(L.name)}</td>${n.map(A=>h(L,A)).join("")}</tr>`},m=L=>`<tr class="h${L.level}"><td colspan="${d}"><span>${J(L.title)}</span>${L.note?`<span class="note">${J(L.note)}</span>`:""}</td></tr>`,f=[],g=[];for(let L of s.groups)g.push(m(L)),L.rows.length&&(f.push(`<tbody class="keep">${g.join("")}${p(L.rows[0])}</tbody>`),g=[],L.rows.length>1&&f.push(`<tbody>${L.rows.slice(1).map(p).join("")}</tbody>`));let b=s.totals,E=r?"":`<section class="totals"><span>${J(_i(b.sticks))}</span><span>${J(vo(b.cigars))}</span>${n.includes("price")?b.value.map(L=>`<span>${J(ee(a,L.amount,L.currency))}</span>`).join("")+(b.value.length?"":`<span>${J(i("print.noPrices"))}</span>`)+(b.unpriced&&b.value.length?`<span class="note">${J(i("print.unpriced",{count:b.unpriced}))}</span>`:""):""}</section>`,I=r?"":`<tr class="cols">${o?"<th></th>":""}<th>${J(i("print.colCigar"))}</th>${n.map(L=>`<th class="c-${L}">${J(zr(L))}</th>`).join("")}</tr>`;return`<!DOCTYPE html>
<html lang="${J(t)}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${J(s.title)}</title>
<style>${Jd}</style></head>
<body class="${r?"menu":"list"}${o?" photos":""}">
<table>
<thead><tr class="title"><th colspan="${d}"><span class="t">${J(s.title)}</span>${s.dateLine?`<span class="d">${J(s.dateLine)}</span>`:""}</th></tr>${I}</thead>
${f.join(`
`)||`<tbody><tr><td class="empty" colspan="${d}">${J(i("print.empty"))}</td></tr></tbody>`}
</table>
${E}
</body></html>`}var Jd=`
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
`;var bo=["location","brand","menu"],Qd={location:"print.groupingLocation",brand:"print.groupingBrand",menu:"print.groupingMenu"},Zd={location:"print.helpLocation",brand:"print.helpBrand",menu:"print.helpMenu"},yo=720;function Xd(){let a=window;return a.externalApp?"android":a.webkit?.messageHandlers?.getExternalAuth?"ios":null}var qr=class extends k{constructor(){super(...arguments);this._o={...Ft};this._doc="";this._busy=!1;this._error="";this._scale=1;this._height=400;this._built="";this._token=0;this.fit=()=>{let e=this.renderRoot.querySelector(".paper"),t=this.frame?.contentDocument;!e||!t?.documentElement||(this._scale=Math.min(1,e.clientWidth/yo),this._height=t.documentElement.scrollHeight)}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_o:{state:!0},_doc:{state:!0},_busy:{state:!0},_error:{state:!0},_scale:{state:!0},_height:{state:!0}}}get prefsKey(){return`vitola.print.${this.hass?.user?.id??"anyone"}`}connectedCallback(){super.connectedCallback();try{let e=JSON.parse(localStorage.getItem(this.prefsKey)??"null");e&&typeof e=="object"&&(this._o={...Ft,...e,grouping:bo.includes(e.grouping)?e.grouping:Ft.grouping,columns:Array.isArray(e.columns)?e.columns.filter(t=>bi.includes(t)):Ft.columns,prices:e.prices===!0})}catch{}this._resize=new ResizeObserver(()=>this.fit())}disconnectedCallback(){super.disconnectedCallback(),this._resize?.disconnect()}firstUpdated(){let e=this.renderRoot.querySelector(".paper");e&&this._resize?.observe(e)}set(e){this._o={...this._o,...e},localStorage.setItem(this.prefsKey,JSON.stringify(this._o))}list(){return _o(this.hass,this.index,this._o)}updated(){let e=JSON.stringify([this._o,this.index.data.holdings.length,this.index.data.purchases.map(t=>t.updated_at).join()]);e!==this._built&&(this._built=e,this.rebuild())}async signedThumbs(e){let t=[...new Set(e.groups.flatMap(n=>n.rows.map(o=>o.photoId)).filter(n=>!!n))],r=new Map;return await Promise.all(t.map(async n=>{try{let o=new URL(await mt(this.hass,n,"thumb"),location.origin).href,d=new Image;d.src=o,await d.decode(),r.set(n,o)}catch{}})),r}async rebuild(){let e=++this._token;this._busy=!0;try{let t=this.list(),r=this._o.photos?await this.signedThumbs(t):null;if(e!==this._token)return;this._doc=Gr(this.hass,t,r,ze()),this._error=""}catch(t){this._error=y(t)}finally{e===this._token&&(this._busy=!1)}}get frame(){return this.renderRoot.querySelector("iframe")}async imagesReady(e){let t=[...e.images].filter(r=>!r.complete);t.length&&await Promise.race([Promise.all(t.map(r=>new Promise(n=>(r.onload=n,r.onerror=n)))),new Promise(r=>setTimeout(r,8e3))])}async print(){let e=this.frame?.contentWindow;e&&(await this.imagesReady(e.document),e.focus(),e.print())}async file(){let e=this.list(),t=null;if(this._o.photos){t=new Map;for(let[o,d]of await this.signedThumbs(e))try{t.set(o,await ec(d))}catch{}}let r=Gr(this.hass,e,t,ze()),n=`${e.title.normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^A-Za-z0-9]+/g,"-").replace(/^-|-$/g,"")||"vitola"}.html`;return new File([r],n,{type:"text/html"})}async save(){this._error="";try{let e=await this.file(),t=URL.createObjectURL(e),r=document.createElement("a");r.href=t,r.download=e.name,document.body.appendChild(r),r.click(),r.remove(),setTimeout(()=>URL.revokeObjectURL(t),6e4)}catch(e){this._error=y(e)}}async share(){this._error="";try{let e=await this.file();await navigator.share({files:[e]})}catch(e){e?.name!=="AbortError"&&(this._error=y(e))}}get canShareFiles(){try{return typeof navigator.share=="function"&&!!navigator.canShare?.({files:[new File([""],"x.html",{type:"text/html"})]})}catch{return!1}}render(){let e=this._o,t=this.index.shownHumidors(),r=p=>e.humidors==null||e.humidors.includes(p),n=(p,m)=>{let f=t.map(g=>g.id).filter(g=>g===p?m:r(g));this.set({humidors:f.length===t.length?null:f})},o=e.grouping==="menu"?Wr:bi.filter(p=>p!=="price"&&!(p==="location"&&e.grouping==="location")),d=(p,m)=>this.set({columns:m?[...e.columns.filter(f=>f!==p),p]:e.columns.filter(f=>f!==p)}),c=Xd(),h=(p,m,f,g=!1)=>l`<label class="check"><input type="checkbox" .checked=${p} ?disabled=${g} @change=${b=>m(b.target.checked)} />${f}</label>`;return l`
      ${this._error?l`<div class="error-box">${this._error}</div>`:u}
      <div class="card">
        <h3>${i("print.style")}</h3>
        ${F(bo,e.grouping,p=>p&&this.set({grouping:p}),{clearable:!1,label:p=>i(Qd[p])})}
        <p class="muted">${i(Zd[e.grouping])}</p>

        ${t.length>1?l`<h3>${i("print.humidors")}</h3>
              <div class="checks">${t.map(p=>h(r(p.id),m=>n(p.id,m),p.name,r(p.id)&&e.humidors?.length===1))}</div>`:u}

        <h3>${i("print.columns")}</h3>
        <div class="checks">${o.map(p=>h(e.columns.includes(p),m=>d(p,m),zr(p)))}</div>
        <div class="checks">
          ${h(e.photos,p=>this.set({photos:p}),i("print.thumbnails"))}
          ${e.grouping==="menu"?u:h(e.prices,p=>this.set({prices:p}),i("print.prices"))}
        </div>

        <h3>${i("print.heading")}</h3>
        <div class="fields">
          <label class="field wide">${i("print.title")}
            <input .value=${e.title} placeholder=${Ur(e.grouping)} @change=${p=>this.set({title:p.target.value})} />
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
          style=${`width:${yo}px;height:${this._height}px;transform:scale(${this._scale})`}
          @load=${this.fit}
        ></iframe>
      </div>
    `}static{this.styles=[C,w`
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
    `]}};x("vitola-print-view",qr);async function ec(a){let s=await fetch(a,{credentials:"same-origin"});if(!s.ok)throw new Error(s.statusText);let e=await createImageBitmap(await s.blob()),t=96,r=document.createElement("canvas");r.width=r.height=t;let n=Math.min(e.width,e.height);return r.getContext("2d").drawImage(e,(e.width-n)/2,(e.height-n)/2,n,n,0,0,t,t),r.toDataURL("image/jpeg",.8)}var tc=["single","pack","box","sampler","gift"],yi=["pack","box","sampler"],ic={pack:"purchase.packsPack",box:"purchase.packsBox",sampler:"purchase.packsSampler"},rc={pack:"purchase.sticksPerPack",box:"purchase.sticksPerBox",sampler:"purchase.sticksPerSampler"},sc=["online","brick_and_mortar","duty_free","private"],Q="__new__",Ze="__auto__",Ve="__given__",nc=1,re=a=>parseInt(a,10)||0,Kr=class extends k{constructor(){super(...arguments);this._lines=[];this._error="";this._busy=!1;this.addLine=()=>{this._lines=[...this._lines,this.newLine()],this.updateComplete.then(()=>{let e=this.renderRoot.querySelectorAll(".line");e[e.length-1]?.scrollIntoView({behavior:"smooth",block:"start"})})};this.save=async()=>{let e=this._order;if(this._error="",e.store===Q&&!e.new_store_name.trim())return void(this._error=i("purchase.newStoreNeedsName"));let t=e.store===Q||e.store===Ze?null:e.store,r=[];for(let[n,o]of this._lines.entries()){let d=this.toLine(o,n,t);if(typeof d=="string")return void(this._error=d);r.push(d)}this._busy=!0;try{if(e.store===Q){let d=await S.create(this.hass,"store",{name:e.new_store_name,kind:e.new_store_kind,...e.new_store_website?{website:e.new_store_website}:{}});r.forEach(c=>c.purchase.store_id=d.id),this._order={...e,store:d.id}}let{purchases:n}=await S.addOrder(this.hass,r),o=new Set(n.map(d=>d.cigar_id));v(this,o.size===1?{view:"cigar",id:n[0].cigar_id}:{view:"humidors"},!0)}catch(n){this._error=y(n)}finally{this._busy=!1}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},cigarId:{attribute:!1},humidorId:{attribute:!1},wishlistId:{attribute:!1},_order:{state:!0},_lines:{state:!0},_error:{state:!0},_busy:{state:!0}}}connectedCallback(){if(super.connectedCallback(),this._order)return;this._order={store:Ze,new_store_name:"",new_store_kind:"brick_and_mortar",new_store_website:"",order_number:"",currency:this.index.data.currency||this.hass.config.currency||"USD",ordered_on:"",received_on:nt(),into_humidor_on:nt()};let e=this.wishlistId?this.index.data.wishlist?.find(t=>t.id===this.wishlistId):void 0;this._lines=[{...this.newLine(e?.cigar_id??this.cigarId??""),product_url:e?.product_url??""}]}defaultHumidor(){return this.humidorId??this.index.shownHumidors()[0]?.id??""}lineGoal(e){let t=e.cigar===Q?e.newCigar:this.index.cigars.get(e.cigar),r=Ha(t,this.index.data.settings);return{aging_goal:r.aging_goal?String(r.aging_goal):"",aging_goal_unit:r.aging_goal_unit}}newLine(e=""){let t=e||(this.index.data.cigars.length?"":Q);return{...this.lineGoal({cigar:t,newCigar:{}}),goalTyped:!1,key:nc++,product_url:"",cigar:t,newCigar:{},packaging:"box",packs:"1",pack_size:"",quantity:"",quantityTyped:!1,price_total:"",box_code:"",box_date:"",gifted_by:"",notes:"",places:[{humidor_id:this.defaultHumidor(),shelf:"",compartment:"",quantity:"",to:""}]}}setOrder(e,t){this._order={...this._order,[e]:t}}setLine(e,t){this._lines=this._lines.map((r,n)=>{if(n!==e)return r;let o={...r,...t};if(("cigar"in t||"newCigar"in t)&&!o.goalTyped&&(o={...o,...this.lineGoal(o)}),("packs"in t||"pack_size"in t||"packaging"in t)&&!o.quantityTyped){let d=re(o.pack_size);yi.includes(o.packaging)&&d&&(o.quantity=String((re(o.packs)||1)*d))}return o.quantity!==r.quantity&&o.places.length===1&&(o={...o,places:[{...o.places[0],quantity:o.quantity}]}),o})}setPlace(e,t,r){let n=this._lines[e];this.setLine(e,{places:n.places.map((o,d)=>d===t?{...o,...r}:o)})}addPlace(e,t){let r=this._lines[e],n=r.places.reduce((h,p)=>h+re(p.quantity),0),o=Math.max(0,re(r.quantity)-n),d=r.places;if(t&&!o&&d.length===1){let h=yi.includes(r.packaging)?re(r.pack_size):0,p=h&&h<re(d[0].quantity)?h:1;re(d[0].quantity)>p&&(d=[{...d[0],quantity:String(re(d[0].quantity)-p)}],o=p)}let c=t?Ve:r.places.find(h=>h.humidor_id!==Ve)?.humidor_id??this.defaultHumidor();this.setLine(e,{places:[...d,{humidor_id:c,shelf:"",compartment:"",quantity:o?String(o):"",to:""}]})}removePlace(e,t){this.setLine(e,{places:this._lines[e].places.filter((r,n)=>n!==t)})}removeLine(e){this._lines=this._lines.filter((t,r)=>r!==e)}input(e,t,r,n="text",o={}){return l`<label class="field ${o.class??""}">
      ${r}
      <input
        type=${n}
        inputmode=${o.inputmode??(n==="number"?"decimal":"text")}
        placeholder=${o.placeholder??""}
        min=${o.min??""}
        step=${o.step??"any"}
        .value=${e}
        @input=${d=>t(d.target.value)}
      />
    </label>`}orderInput(e,t,r="text",n={}){return this.input(this._order[e],o=>this.setOrder(e,o),t,r,n)}lineInput(e,t,r,n="text",o={}){return this.input(this._lines[e][t],d=>this.setLine(e,{[t]:d}),r,n,o)}render(){let e=this._order;if(!this.index.shownHumidors().length)return l`<div class="card">
        <p>${i("purchase.noHumidor")}</p>
        <button class="primary" @click=${()=>v(this,{view:"humidor-form"})}>${i("purchase.addHumidor")}</button>
      </div>`;let r=this._lines.map(h=>ga(h.product_url)).find(Boolean),n=r?this.index.data.stores.find(h=>(h.website??"").replace(/^www\./,"")===r):void 0,o=this._lines.length>1,d=this._lines.reduce((h,p)=>h+(p.packaging==="gift"?0:parseFloat(p.price_total)||0),0),c=this._lines.reduce((h,p)=>h+re(p.quantity),0);return l`
      <div class="card">
        <h3>${i("purchase.whereFrom")}</h3>
        <div class="fields">
          <label class="field">
            ${i("purchase.store")}
            <select @change=${h=>this.setOrder("store",h.target.value)}>
              <option value=${Ze} ?selected=${e.store===Ze}>
                ${r?n?i("purchase.storeFromLink",{name:n.name}):i("purchase.storeNewFromLink",{domain:r}):i("common.none")}
              </option>
              ${this.index.data.stores.map(h=>l`<option value=${h.id} ?selected=${e.store===h.id}>${h.name}</option>`)}
              <option value=${Q} ?selected=${e.store===Q}>${i("purchase.newStore")}</option>
            </select>
          </label>
          ${this.orderInput("order_number",i("purchase.orderNumber"))}
          ${e.store===Q?l`${this.orderInput("new_store_name",i("purchase.storeName"))}
                <label class="field">
                  ${i("purchase.kind")}
                  <select @change=${h=>this.setOrder("new_store_kind",h.target.value)}>
                    ${sc.map(h=>l`<option value=${h} ?selected=${e.new_store_kind===h}>${T("storeKind",h)}</option>`)}
                  </select>
                </label>`:u}
          ${this.orderInput("ordered_on",i("purchase.ordered"),"date")} ${this.orderInput("received_on",i("purchase.received"),"date")}
          ${this.orderInput("into_humidor_on",i("purchase.intoHumidor"),"date")} ${this.orderInput("currency",i("purchase.currency"))}
        </div>
      </div>

      ${this._lines.map((h,p)=>this.renderLine(h,p,o))}

      <button class="add-line" @click=${this.addLine}>${i("purchase.addAnother")}</button>

      ${o?l`<div class="card summary row">
            <span class="grow">${i("common.cigars",{count:this._lines.length})} · ${i("common.sticks",{count:c})}</span>
            ${d?l`<strong>${ee(this.hass,d,e.currency)}</strong>`:u}
          </div>`:u}
      ${this._error?l`<div class="error-box">${this._error}</div>`:u}
      <div class="actions">
        <button @click=${()=>j(this)}>${i("common.cancel")}</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>
          ${o?i("purchase.saveOrder"):i("purchase.savePurchase")}
        </button>
      </div>
    `}setLink(e,t){let r=this._lines[e].link??{busy:!1,error:"",ticks:{}};this._lines=this._lines.map((n,o)=>o===e?{...n,link:{...r,...t}}:n)}async readLink(e){let t=this._lines[e].product_url.trim();if(!/^https?:\/\//i.test(t))return this.setLink(e,{error:i("purchase.pasteHttps"),found:void 0});this.setLink(e,{busy:!0,error:"",found:void 0});try{let r=await S.readLink(this.hass,t),n=this._lines[e],o={store:this._order.store===Ze&&!!(r.store_id||r.store_name),cigar:!!(r.cigar_id||r.cigar.brand)&&(n.cigar===""||n.cigar===Q),pack:!!r.packaging&&!n.quantityTyped,price:r.price!=null&&!n.price_total,image:!1};this.setLink(e,{busy:!1,found:r,ticks:o})}catch(r){this.setLink(e,{busy:!1,error:y(r)})}}async applyLink(e){let t=this._lines[e].link,r=t?.found;if(!t||!r)return;let n=t.ticks,o=this._lines[e],d={};if(n.cigar)if(r.cigar_id)d.cigar=r.cigar_id;else{let c={...o.newCigar};for(let[h,p]of Object.entries(r.cigar)){let m=h;p!=null&&p!==""&&(c[m]==null||c[m]==="")&&(c[m]=p)}d.cigar=Q,d.newCigar=c}if(n.pack&&r.packaging&&(d.packaging=r.packaging,r.packaging==="single"?d.quantity="1":r.pack_size&&(d.pack_size=String(r.pack_size),d.packs=o.packs||"1")),n.price&&r.price!=null&&(d.price_total=String(r.price)),this.setLine(e,d),n.price&&r.currency&&r.currency!==this._order.currency&&(this._lines.some((h,p)=>p!==e&&h.price_total)||this.setOrder("currency",r.currency)),n.store&&this._order.store===Ze&&(r.store_id?this.setOrder("store",r.store_id):r.store_name&&(this._order={...this._order,store:Q,new_store_name:r.store_name,new_store_kind:"online",new_store_website:r.facts.domain??""})),n.image&&r.image_url&&(d.cigar??o.cigar)===Q){this.setLink(e,{busy:!0});try{let c=await S.linkImage(this.hass,r.image_url),h=this._lines[e];this.setLine(e,{newCigar:{...h.newCigar,photo_ids:[...h.newCigar.photo_ids??[],c.id]}}),this.setLink(e,{busy:!1,found:void 0})}catch(c){this.setLink(e,{busy:!1,error:i("purchase.pictureFailed",{error:y(c)}),found:void 0})}return}this.setLink(e,{found:void 0})}renderLink(e,t){let r=e.link,n=r?.found,o=l`<div class="wide row link-row">
      <button class="link" ?disabled=${!e.product_url.trim()||r?.busy} @click=${()=>this.readLink(t)}>
        ${r?.busy?i("purchase.reading"):i("purchase.fillFromLink")}
      </button>
      <span class="muted small">${i("purchase.fillFromLinkHint")}</span>
    </div>`;if(!n)return l`${o}${r?.error?l`<div class="wide error-box">${r.error}</div>`:u}`;let d=(g,b,E=!1)=>l`<label class="tick">
      <input
        type="checkbox"
        .checked=${r.ticks[g]&&!E}
        ?disabled=${E}
        @change=${I=>this.setLink(t,{ticks:{...r.ticks,[g]:I.target.checked}})}
      />
      <span>${b}</span>
    </label>`,c=n.cigar_id?this.index.cigars.get(n.cigar_id):void 0,h=n.store_id?this.index.stores.get(n.store_id)?.name:n.store_name,p=n.cigar,m=c?l`${i("purchase.foundCigar")} <strong>${_(c)}</strong> ${i("purchase.foundAlready")}`:l`${i("purchase.foundNewCigar")} <strong>${[p.brand,p.line].filter(Boolean).join(" ")}</strong>${p.shape?`, ${T("shape",p.shape)}`:""}${p.length_mm&&p.ring_gauge?`, ${p.length_mm} mm \xD7 ${p.ring_gauge}`:""}`,f=!n.cigar_id&&(r.ticks.cigar||e.cigar===Q);return l`<div class="wide found">
      <div class="muted small">${i("purchase.foundOn",{domain:n.facts.domain,name:n.name||n.facts.product_name})}</div>
      ${h?d("store",l`${i("purchase.foundStore")} <strong>${h}</strong>${n.store_id?"":` ${i("purchase.foundNew")}`}`,this._order.store!==Ze):u}
      ${p.brand||c?d("cigar",m):u}
      ${n.packaging?d("pack",n.pack_size&&n.packaging!=="single"?i("purchase.packOf",{packaging:T("packaging",n.packaging),size:n.pack_size}):T("packaging",n.packaging)):u}
      ${n.price!=null?d("price",l`${i("purchase.foundPrice")} <strong>${ee(this.hass,n.price,n.currency??this._order.currency)}</strong>`):u}
      ${n.image_url?d("image",f?i("purchase.useStorePicture"):i("purchase.useStorePictureNewOnly"),!f):u}
      <div class="row">
        <button class="link" @click=${()=>this.setLink(t,{found:void 0})}>${i("purchase.dismiss")}</button>
        <span class="grow"></span>
        <button class="primary" ?disabled=${r.busy} @click=${()=>this.applyLink(t)}>${r.busy?i("purchase.fetchingPicture"):i("purchase.useThese")}</button>
      </div>
      <div class="muted small">${i("purchase.foundHintPurchase")}</div>
    </div>`}renderLine(e,t,r){let n=[...this.index.data.cigars].sort((m,f)=>_(m).localeCompare(_(f))),o=re(e.quantity),d=e.places.reduce((m,f)=>m+re(f.quantity),0),c=parseFloat(e.price_total),h=yi.includes(e.packaging),p=e.places.some(m=>m.humidor_id===Ve);return l`
      <div class="card line">
        <div class="row head">
          <h3 class="grow">${r?i("purchase.cigarN",{n:t+1}):i("purchase.cigar")}</h3>
          ${r?l`<button class="link danger" @click=${()=>this.removeLine(t)}>${i("common.remove")}</button>`:u}
        </div>
        <div class="fields">
          ${this.lineInput(t,"product_url",i("purchase.productLink"),"url",{class:"wide",placeholder:"https://\u2026",inputmode:"url"})}
          ${this.renderLink(e,t)}
          <label class="field wide">
            ${i("purchase.cigarRequired")}
            <select @change=${m=>this.setLine(t,{cigar:m.target.value})}>
              <option value="" ?selected=${e.cigar===""} disabled>${i("purchase.pickCigar")}</option>
              ${n.map(m=>l`<option value=${m.id} ?selected=${e.cigar===m.id}>${_(m)}</option>`)}
              <option value=${Q} ?selected=${e.cigar===Q}>${i("purchase.newCigar")}</option>
            </select>
          </label>
        </div>
        ${e.cigar===Q?l`<vitola-cigar-fields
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
              ${tc.map(m=>l`<option value=${m} ?selected=${e.packaging===m}>${T("packaging",m)}</option>`)}
            </select>
          </label>
          ${h?l`${this.lineInput(t,"packs",i(ic[e.packaging]),"number",{min:"1",step:"1",inputmode:"numeric"})}
                ${this.lineInput(t,"pack_size",i(rc[e.packaging]),"number",{min:"1",step:"1",inputmode:"numeric"})}`:u}
          ${this.input(e.quantity,m=>this.setLine(t,{quantity:m,quantityTyped:m!==""}),i("purchase.sticksRequired"),"number",{min:"1",step:"1",inputmode:"numeric"})}
          ${e.packaging==="gift"?this.lineInput(t,"gifted_by",i("purchase.giftFrom")):this.lineInput(t,"price_total",i("purchase.price"),"number",{min:"0"})}
          ${e.packaging==="box"?l`${this.lineInput(t,"box_code",i("purchase.boxCode"))} ${this.lineInput(t,"box_date",i("purchase.boxDate"),"date")}`:u}
          ${Fe(i("purchase.restGoal"),{amount:e.aging_goal,unit:e.aging_goal_unit},(m,f)=>this.setLine(t,{aging_goal:m,aging_goal_unit:f,goalTyped:!0}))}
        </div>
        ${!isNaN(c)&&o?l`<div class="muted">${i("purchase.perStick",{price:ee(this.hass,c/o,this._order.currency)})}</div>`:u}
        ${this.readyHint(e)}

        <h4>${i("purchase.putThemIn")}</h4>
        ${e.places.map((m,f)=>this.renderPlace(t,f,m,e.places.length))}
        <div class="row">
          <span class="grow muted ${o&&d!==o?"bad":""}">
            ${o?i("purchase.placed",{placed:d,quantity:o}):""}
          </span>
          <button class="link" @click=${()=>this.addPlace(t,!1)}>${i("purchase.split")}</button>
          ${p?u:l`<button class="link" @click=${()=>this.addPlace(t,!0)}>${i("purchase.giveSomeAway")}</button>`}
        </div>
        ${this.lineInput(t,"notes",i("purchase.notes"),"text",{class:"wide"})}
      </div>
    `}readyHint(e){let t=$e(e.aging_goal,e.aging_goal_unit),r=this._order,n=r.into_humidor_on||r.received_on||r.ordered_on||nt();if(!t.aging_goal)return u;let o=Yi(new Date(n+"T00:00:00"),t.aging_goal,t.aging_goal_unit),d=`${o.getFullYear()}-${String(o.getMonth()+1).padStart(2,"0")}-${String(o.getDate()).padStart(2,"0")}`;return l`<div class="muted">
      ${i("purchase.readyHint",{date:B(this.hass,d),goal:ae(t.aging_goal,t.aging_goal_unit)})}
    </div>`}renderPlace(e,t,r,n){let o=this.index.shownHumidors(),d=this.index.humidors.get(r.humidor_id),c=r.humidor_id===Ve,h=this._lines[e].places.some((p,m)=>m!==t&&p.humidor_id===Ve);return l`<div class="placement">
      <label class="field">
        ${c?i("purchase.where"):i("purchase.humidor")}
        <select @change=${p=>this.setPlace(e,t,{humidor_id:p.target.value,shelf:"",compartment:""})}>
          ${o.map(p=>l`<option value=${p.id} ?selected=${p.id===r.humidor_id}>${p.name}</option>`)}
          ${h?u:l`<option value=${Ve} ?selected=${c}>${i("purchase.givenAway")}</option>`}
        </select>
      </label>
      ${c?l`<label class="field">
            ${i("purchase.to")}
            <input
              placeholder=${i("purchase.toPlaceholder")}
              .value=${r.to}
              @input=${p=>this.setPlace(e,t,{to:p.target.value})}
            />
          </label>`:d?.shelves.length?Zt(d,r,p=>this.setPlace(e,t,p)):l`<span></span>`}
      <label class="field qty">
        ${i("purchase.sticks")}
        <input
          type="number"
          inputmode="numeric"
          min="1"
          .value=${r.quantity}
          @input=${p=>this.setPlace(e,t,{quantity:p.target.value})}
        />
      </label>
      ${n>1?l`<button class="link danger remove" aria-label=${i("common.remove")} @click=${()=>this.removePlace(e,t)}>✕</button>`:u}
    </div>`}toLine(e,t,r){let n=this._order,o=m=>this._lines.length>1?i("purchase.lineError",{n:t+1,error:m}):m;if(!e.cigar)return o(i("purchase.pickOrNew"));if(e.cigar===Q&&!e.newCigar.brand?.trim())return o(i("purchase.newNeedsBrand"));let d=re(e.quantity);if(d<1)return o(i("purchase.howManySticks"));let c=m=>m.trim()===""?null:Number(m),h=e.places.filter(m=>m.humidor_id!==Ve).map(m=>({humidor_id:m.humidor_id,shelf:m.shelf||null,compartment:m.shelf&&m.compartment||null,quantity:re(m.quantity)})),p=e.places.find(m=>m.humidor_id===Ve);return{purchase:{cigar_id:e.cigar===Q?"new":e.cigar,store_id:r,product_url:e.product_url.trim()||null,order_number:n.order_number,packaging:e.packaging,pack_size:yi.includes(e.packaging)?c(e.pack_size):null,quantity:d,price_total:e.packaging==="gift"?null:c(e.price_total),currency:n.currency.trim()||null,ordered_on:n.ordered_on||null,received_on:n.received_on||null,into_humidor_on:n.into_humidor_on||null,box_code:e.packaging==="box"?e.box_code:"",box_date:e.packaging==="box"&&e.box_date||null,gifted_by:e.packaging==="gift"?e.gifted_by:"",notes:e.notes,...$e(e.aging_goal,e.aging_goal_unit)},placements:h,...e.cigar===Q?{new_cigar:e.newCigar}:{},...p?{given_away:{quantity:re(p.quantity),to:p.to.trim()}}:{}}}static{this.styles=[C,w`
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
    `]}};x("vitola-purchase-form",Kr);var ac=["single","pack","box","sampler","gift"],ko=["pack","box","sampler"],oc=["online","brick_and_mortar","duty_free","private"],lc={pack:"purchase.sticksPerPack",box:"purchase.sticksPerBox",sampler:"purchase.sticksPerSampler"},wo="",ki="__new__",Le=a=>a==null?"":String(a),Yr=class extends k{constructor(){super(...arguments);this._error="";this._busy=!1;this.save=async()=>{let e=this._f;if(this._error="",e.store===ki&&!e.new_store_name.trim())return void(this._error=i("purchase.newStoreNeedsName"));let t=n=>n.trim()===""?null:Number(n),r={order_number:e.order_number,product_url:e.product_url.trim()||null,packaging:e.packaging,pack_size:ko.includes(e.packaging)?t(e.pack_size):null,price_total:e.packaging==="gift"?null:t(e.price_total),currency:e.currency.trim()||null,ordered_on:e.ordered_on||null,received_on:e.received_on||null,into_humidor_on:e.into_humidor_on||null,box_code:e.packaging==="box"?e.box_code:"",box_date:e.packaging==="box"&&e.box_date||null,gifted_by:e.packaging==="gift"?e.gifted_by:"",notes:e.notes,...$e(e.aging_goal,e.aging_goal_unit)};this._busy=!0;try{let n=e.store||null;if(e.store===ki){let o=await S.create(this.hass,"store",{name:e.new_store_name,kind:e.new_store_kind});n=o.id,this._f={...e,store:o.id}}await S.update(this.hass,"purchase",this.purchaseId,{...r,store_id:n}),j(this)}catch(n){this._error=y(n)}finally{this._busy=!1}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},purchaseId:{attribute:!1},_f:{state:!0},_error:{state:!0},_busy:{state:!0}}}connectedCallback(){if(super.connectedCallback(),this._f)return;let e=this.index.purchases.get(this.purchaseId);e&&(this._f={store:e.store_id??wo,new_store_name:"",new_store_kind:"brick_and_mortar",order_number:e.order_number,product_url:Le(e.product_url),packaging:e.packaging,pack_size:Le(e.pack_size),price_total:Le(e.price_total),currency:Le(e.currency),ordered_on:Le(e.ordered_on),received_on:Le(e.received_on),into_humidor_on:Le(e.into_humidor_on),box_code:e.box_code,box_date:Le(e.box_date),gifted_by:e.gifted_by,notes:e.notes,aging_goal:Le(e.aging_goal),aging_goal_unit:e.aging_goal_unit||"months"})}set(e,t){this._f={...this._f,[e]:t}}input(e,t,r="text",n={}){return l`<label class="field ${n.class??""}">
      ${t}
      <input
        type=${r}
        inputmode=${n.inputmode??(r==="number"?"decimal":"text")}
        placeholder=${n.placeholder??""}
        min=${n.min??""}
        step=${n.step??"any"}
        .value=${this._f[e]}
        @input=${o=>this.set(e,o.target.value)}
      />
    </label>`}select(e,t,r){return l`<label class="field">
      ${t}
      <select @change=${n=>this.set(e,n.target.value)}>
        ${r.map(([n,o])=>l`<option value=${n} ?selected=${this._f[e]===n}>${o}</option>`)}
      </select>
    </label>`}render(){let e=this.index.purchases.get(this.purchaseId),t=this._f;if(!e||!t)return l`<div class="card">${i("purchase.deleted")}</div>`;let r=this.index.cigars.get(e.cigar_id),n=ko.includes(t.packaging),o=parseFloat(t.price_total),d=[[wo,i("common.none")],...this.index.data.stores.map(c=>[c.id,c.name]),[ki,i("purchase.newStore")]];return l`
      <div class="card">
        <h3>${_(r)}</h3>
        <p class="muted">
          ${i("purchase.editCount",{count:e.quantity})}
          ${e.order_id?i("purchase.editOrderNote"):u}
        </p>
      </div>

      <div class="card">
        <h3>${i("purchase.whereFrom")}</h3>
        <div class="fields">
          ${this.select("store",i("purchase.store"),d)} ${this.input("order_number",i("purchase.orderNumber"))}
          ${t.store===ki?l`${this.input("new_store_name",i("purchase.storeName"))}
              ${this.select("new_store_kind",i("purchase.kind"),oc.map(c=>[c,T("storeKind",c)]))}`:u}
          ${this.input("product_url",i("purchase.productLink"),"url",{class:"wide",placeholder:"https://\u2026",inputmode:"url"})}
          ${this.input("ordered_on",i("purchase.ordered"),"date")} ${this.input("received_on",i("purchase.received"),"date")}
          ${this.input("into_humidor_on",i("purchase.intoHumidor"),"date")}
          ${Fe(i("purchase.restGoal"),{amount:t.aging_goal,unit:t.aging_goal_unit},(c,h)=>{this._f={...this._f,aging_goal:c,aging_goal_unit:h}})}
        </div>
        <div class="muted">${we(ke(this.preview(e,t)))} ${ii(this.hass,this.preview(e,t))}</div>
      </div>

      <div class="card">
        <h3>${i("purchase.what")}</h3>
        <div class="fields">
          ${this.select("packaging",i("purchase.packaging"),ac.map(c=>[c,T("packaging",c)]))}
          ${n?this.input("pack_size",i(lc[t.packaging]),"number",{min:"1",step:"1",inputmode:"numeric"}):u}
          ${t.packaging==="gift"?this.input("gifted_by",i("purchase.giftFrom")):l`${this.input("price_total",i("purchase.price"),"number",{min:"0"})} ${this.input("currency",i("purchase.currency"))}`}
          ${t.packaging==="box"?l`${this.input("box_code",i("purchase.boxCode"))} ${this.input("box_date",i("purchase.boxDate"),"date")}`:u}
        </div>
        ${t.packaging!=="gift"&&!isNaN(o)?l`<div class="muted">${i("purchase.perStick",{price:ee(this.hass,o/e.quantity,t.currency||null)})}</div>`:u}
        <label class="field">
          ${i("purchase.notes")}
          <textarea .value=${t.notes} @input=${c=>this.set("notes",c.target.value)}></textarea>
        </label>
      </div>

      ${this._error?l`<div class="error-box">${this._error}</div>`:u}
      <div class="actions">
        <button @click=${()=>j(this)}>${i("common.cancel")}</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>${i("common.save")}</button>
      </div>
    `}preview(e,t){return{...e,ordered_on:t.ordered_on||null,received_on:t.received_on||null,into_humidor_on:t.into_humidor_on||null,box_date:t.packaging==="box"&&t.box_date||null,...$e(t.aging_goal,t.aging_goal_unit)}}static{this.styles=[C,w`
      h3 {
        margin: 0 0 8px;
      }
      textarea {
        margin-top: 4px;
      }
    `]}};x("vitola-purchase-edit-form",Yr);var dc=["indoor","outdoor","covered_outdoor"],Jr=["pm25","voc","co2"],cc=["straight","v_cut","punch","none"],hc=["torch","soft_flame","cedar","matches"],uc=["even","some_correction","canoe","tunnel"],pc=["flaky","medium","firm"],mc=["yes","maybe","no"],gc=[1,2,3,4,5],fc=["reviewForm.draw1","reviewForm.draw2","reviewForm.draw3","reviewForm.draw4","reviewForm.draw5"],vc=["reviewForm.drinkCoffee","reviewForm.drinkEspresso","reviewForm.drinkWhisky","reviewForm.drinkBourbon","reviewForm.drinkRum","reviewForm.drinkCognac","reviewForm.drinkPort","reviewForm.drinkBeer","reviewForm.drinkWine","reviewForm.drinkTea","reviewForm.drinkWater","reviewForm.drinkSoda"],se="new",$o=()=>({cigar_id:"",purchase_id:null,humidor_id:null,duration_min:null,place_id:null,setting:null,occasion:"",pairing_drink:"",pairing_notes:"",cut:null,light:null,draw:null,burn:null,ash_color:"",ash_firmness:null,ash_hold:"",wrapper_condition:"",thirds:{first:gi(),second:gi(),final:gi()},aroma:"",retrohale:"",finish:"",score:null,would_buy_again:null,favorite:!1,summary:"",conditions:{},photo_ids:[],tags:[],gathering_id:null}),Qr=class extends k{constructor(){super(...arguments);this._source="";this._newCigar={};this._started="";this._score=null;this._third="first";this._fetching=!1;this._error="";this._busy=!1;this._startError="";this._fromLocation=!1;this._placePicked=!1;this._whereAsked=0;this._with=!1;this._people=[];this._users=[];this._fetched=!1;this._stored={score:null,shown:null};this._edited=new Set;this.startNow=async()=>{if(this._startError="",!this.cigarId&&this._source!==se)return void(this._startError=i("reviewForm.errPick"));if(this._source===se&&!this._newCigar.brand?.trim())return void(this._startError=i("reviewForm.errBrand"));this._busy=!0;try{let e=this.holdingId,t=await S.smokeStart(this.hass,{...e?{holding_id:e}:this._source===se?{new_cigar:this._newCigar}:{cigar_id:this.cigarId},place_id:this._v.place_id,setting:this._v.setting});v(this,{view:"smoke",id:t.id},!0)}catch(e){this._startError=y(e)}finally{this._busy=!1}};this.save=async()=>{this._error="";let e=Number(this.index.settings.score_scale);if(this._score!=null&&(this._score<0||this._score>e))return void(this._error=i("reviewForm.errScore",{scale:e}));if(!this.editing&&!this.cigarId&&this._source!==se)return void(this._error=i("reviewForm.errPick"));if(this._source===se&&!this._newCigar.brand?.trim())return void(this._error=i("reviewForm.errBrand"));if(!this._started)return void(this._error=i("reviewForm.errWhen"));let{cigar_id:t,purchase_id:r,humidor_id:n,...o}=this._v,d={...o,started_at:Me(this._started),score:this.editing&&this._score===this._stored.shown?this._stored.score:fa(this.index.settings,this._score)};this._busy=!0;try{let c;if(this.editing)c=await S.update(this.hass,"review",this.route.id,d);else{let h=this.holdingId;if(!h&&this._source!==se&&Object.assign(d,{cigar_id:this.cigarId,purchase_id:r,humidor_id:n}),this._with)return void await this.saveGathering(d);this.route.gatheringId&&!this._edited.size&&!this._fetched&&(d.conditions={}),c=await S.logReview(this.hass,d,{holding_id:h,new_cigar:this._source===se?this._newCigar:void 0,fill_conditions:!this._fetched})}v(this,{view:"review",id:c.id},!0)}catch(c){this._error=y(c)}finally{this._busy=!1}};this.deleteReview=async()=>{if(!(!this.route.id||!confirm(i("reviewForm.confirmDelete")))){this._busy=!0;try{await S.remove(this.hass,"review",this.route.id),v(this,{view:"journal"},!0)}catch(e){this._error=y(e)}finally{this._busy=!1}}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},route:{attribute:!1},_v:{state:!0},_source:{state:!0},_newCigar:{state:!0},_started:{state:!0},_score:{state:!0},_third:{state:!0},_fetching:{state:!0},_error:{state:!0},_busy:{state:!0},_startError:{state:!0},_fromLocation:{state:!0},_with:{state:!0},_people:{state:!0},_users:{state:!0}}}connectedCallback(){if(super.connectedCallback(),this._v)return;let e=this.route.id?this.index.reviews.get(this.route.id):void 0;if(e){let{id:o,created_at:d,updated_at:c,created_by:h,smoked_by:p,started_at:m,live:f,...g}=e;this._v=structuredClone({...$o(),...g}),this._started=Ae(m),this._score=at(this.index.settings,e.score),this._stored={score:e.score,shown:this._score},this._edited=new Set(Object.entries(e.conditions).filter(([,b])=>!b.source||b.source==="manual").map(([b])=>b)),this._fetched=!0;return}this._v=$o(),this._started=Ae(null),U.users(this.hass).then(o=>this._users=o).catch(()=>{});let t=X(this.index,this.route.gatheringId);if(t){this._v={...this._v,gathering_id:t.id,place_id:t.place_id,setting:t.setting,conditions:Xi(t.conditions)},this._started=Ae(t.started_at),this.index.data.holdings.length||(this._source=this.index.data.cigars.length?"":se);return}let r=this.index.reviewsOf()[0],n=r?.place_id&&this.index.places.get(r.place_id)||this.index.data.places[0];if(n&&(this._v={...this._v,place_id:n.id,setting:n.setting}),this.route.purchaseId){let o=this.index.purchases.get(this.route.purchaseId);o&&(this._v={...this._v,cigar_id:o.cigar_id,purchase_id:o.id,humidor_id:this.route.humidorId??null})}else this.route.cigarId?this._v={...this._v,cigar_id:this.route.cigarId}:!this.route.holdingId&&!this.index.data.holdings.length&&(this._source=this.index.data.cigars.length?"":se);this.fetchConditions(),this.suggestPlace()}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this._fetchTimer)}get editing(){return!!this.route.id}get holdingId(){return this.route.holdingId?this.route.holdingId:this._source.startsWith("h:")?this._source.slice(2):void 0}get cigarId(){let e=this.holdingId?this.index.holdings.get(this.holdingId):void 0;return e?this.index.purchases.get(e.purchase_id)?.cigar_id:this._source.startsWith("c:")?this._source.slice(2):this._v.cigar_id||void 0}set(e,t){this._v={...this._v,[e]:t}}setThird(e,t){this._v={...this._v,thirds:{...this._v.thirds,[e]:{...this._v.thirds[e],...t}}}}async suggestPlace(){if(this.editing||this._v.gathering_id||this._placePicked||!this.index.settings.use_location||!this._started)return;let e=++this._whereAsked;try{let t=await S.where(this.hass,Me(this._started));if(e!==this._whereAsked||this._placePicked)return;let r=t.place_id?this.index.places.get(t.place_id):void 0;if(!r)return void(this._fromLocation=!1);let n=r.id!==this._v.place_id;this._v={...this._v,place_id:r.id,setting:r.setting},this._fromLocation=!0,n&&this.fetchConditions()}catch{}}fetchConditions(e=300){window.clearTimeout(this._fetchTimer),this._fetchTimer=window.setTimeout(()=>this.doFetch(),e)}async doFetch(){if(this._started){this._fetching=!0;try{let e=await S.conditions(this.hass,{place_id:this._v.place_id,started_at:Me(this._started),holding_id:this.holdingId??null,humidor_id:this._v.humidor_id,setting:this._v.setting,duration_min:this._v.duration_min}),t={};for(let[r,n]of Object.entries(this._v.conditions))(this._edited.has(r)||this.editing&&!(r in e))&&(t[r]=n);for(let[r,n]of Object.entries(e))this._edited.has(r)||(t[r]=n);this.set("conditions",t),this._fetched=!0}catch(e){this._error=y(e)}finally{this._fetching=!1}}}conditionKeys(){let t=["temperature","humidity",...this._v.setting&&this._v.setting!=="indoor"?["wind_speed","condition"]:[]],r=this._v.place_id?this.index.places.get(this._v.place_id):void 0;if(r?.is_home)for(let n of Jr)r[`${n}_entity`]&&t.push(n);for(let n of ot)this._v.conditions[n]&&!t.includes(n)&&t.push(n);return t}defaultUnit(e){let t=this.hass.config.unit_system;if(e==="temperature"||e==="dew_point")return t.temperature;if(e==="humidity"||e==="humidor_humidity_7d")return"%";if(e==="wind_speed"||e==="wind_gust")return t.wind_speed??null;if(Jr.includes(e)){let n=(this._v.place_id?this.index.places.get(this._v.place_id):void 0)?.[`${e}_entity`],o=n?this.hass.states[n]?.attributes.unit_of_measurement:void 0;if(o)return String(o);if(e==="pm25")return"\xB5g/m\xB3";if(e==="co2")return"ppm"}return null}editCondition(e,t){let r={...this._v.conditions};if(this._edited.add(e),t.trim()==="")delete r[e];else{let n=e==="condition"?t:Number(t);if(e!=="condition"&&Number.isNaN(n))return;r[e]={value:n,unit:r[e]?.unit??this.defaultUnit(e),source:"manual"}}this.set("conditions",r)}render(){if(this.route.holdingId&&!this._busy&&!this.index.holdings.has(this.route.holdingId))return Re(this,i("reviewForm.goneTitle"),i("reviewForm.goneText"));let e=this._v,t=e.place_id?this.index.places.get(e.place_id):void 0,r=this.index.settings,n=Number(r.score_scale),o=this.editing?this.index.reviews.get(this.route.id)?.live:null;return l`
      ${this.renderStick()}
      ${o?.auto_closed&&e.duration_min==null?l`<div class="card note">${i("reviewForm.autoClosed",{hours:Math.round(this.index.data.session_limit_min/60)})}</div>`:u}
      ${this.renderWith()}

      <div class="card">
        <h3>${i("reviewForm.whenWhere")}</h3>
        <div class="fields">
          <label class="field started">
            ${i("reviewForm.started")}
            <input
              type="datetime-local"
              .value=${this._started}
              @change=${d=>{this._started=d.target.value,this.fetchConditions(),this.suggestPlace()}}
            />
          </label>
          <label class="field">
            ${i("reviewForm.minutes")}
            <input
              type="number"
              inputmode="numeric"
              min="0"
              placeholder="75"
              .value=${e.duration_min==null?"":String(e.duration_min)}
              @input=${d=>{let c=d.target.value;this.set("duration_min",c===""?null:parseInt(c,10)),this.fetchConditions(600)}}
            />
          </label>
          <label class="field wide">
            ${i("reviewForm.place")}
            <select
              @change=${d=>{let c=d.target.value||null;if(c==="__new__")return v(this,{view:"place-form"});this._placePicked=!0,this._fromLocation=!1,this._v={...this._v,place_id:c,setting:c?this.index.places.get(c).setting:this._v.setting},this.fetchConditions()}}
            >
              <option value="" ?selected=${!e.place_id}>${i("common.notSet")}</option>
              ${this.index.data.places.map(d=>l`<option value=${d.id} ?selected=${d.id===e.place_id}>${d.name}</option>`)}
              <option value="__new__">${i("reviewForm.newPlace")}</option>
            </select>
            ${this._fromLocation?l`<span class="muted">${i("where.fromLocation")}</span>`:u}
          </label>
        </div>
        ${F(dc,e.setting,d=>{this.set("setting",d),this.fetchConditions()},{label:d=>T("setting",d)})}
        <div class="fields spaced">
          <label class="field wide">
            ${i("reviewForm.occasion")}
            <input .value=${e.occasion} placeholder=${i("reviewForm.occasionPlaceholder")} @input=${d=>this.set("occasion",d.target.value)} />
          </label>
        </div>
      </div>

      <div class="card">
        <div class="row">
          <h3 class="grow">${i("reviewForm.conditions")}</h3>
          ${this._fetching?l`<span class="muted">${i("reviewForm.reading")}</span>`:l`<button class="link" @click=${()=>{this._edited.clear(),this.fetchConditions(0)}}>${i("reviewForm.fillFromHa")}</button>`}
        </div>
        <div class="fields">
          ${this.conditionKeys().map(d=>{let c=e.conditions[d];return l`<label class="field">
              ${lt(d)}${c?.unit&&d!=="condition"?l` (${c.unit})`:u}
              <input
                type=${d==="condition"?"text":"number"}
                inputmode=${d==="condition"?"text":"decimal"}
                step="any"
                .value=${c?.value==null?"":String(c.value)}
                @change=${h=>this.editCondition(d,h.target.value)}
              />
              ${c?.source&&c.source!=="manual"?l`<span class="source">${d==="humidor_humidity_7d"?ge(d,c)+" \xB7 ":c.min!=null&&c.max!=null&&c.min!==c.max?`${c.min}\u2013${c.max} \xB7 `:""}${c.source==="open-meteo"?"Open-Meteo":this.hass.states[c.source]?.attributes.friendly_name??c.source}</span>`:u}
            </label>`})}
        </div>
        ${this.conditionsNote(t)}
      </div>

      <div class="card">
        <h3>${i("reviewForm.byThird")}</h3>
        <div class="tabs" role="tablist">
          ${pe.map(d=>l`<button role="tab" aria-selected=${this._third===d?"true":"false"} @click=${()=>this._third=d}>
              ${T("third",d)}${e.thirds[d].flavors.length?l` <span class="chip">${e.thirds[d].flavors.length}</span>`:u}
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
            max=${n}
            step=${n===100?1:.5}
            .value=${String(this._score??n*.8)}
            class=${this._score==null?"unset":""}
            @input=${d=>this._score=Number(d.target.value)}
          />
          <input
            class="score-box"
            type="number"
            inputmode="decimal"
            min="0"
            max=${n}
            step=${n===100?1:.5}
            placeholder="–"
            .value=${this._score==null?"":String(this._score)}
            @input=${d=>{let c=d.target.value;this._score=c===""?null:Number(c)}}
          />
          <span class="muted">/ ${n}</span>
        </div>
        <div class="field-label">${i("reviewForm.wouldBuyAgain")}</div>
        ${F(mc,e.would_buy_again,d=>this.set("would_buy_again",d),{label:d=>T("buyAgain",d)})}
        <label class="check">
          <input type="checkbox" .checked=${e.favorite} @change=${d=>this.set("favorite",d.target.checked)} />
          ${i("reviewForm.favorite")}
        </label>
        <div class="fields">
          ${this.text("aroma",i("reviewForm.aroma"))} ${this.text("retrohale",i("reviewForm.retrohale"))} ${this.text("finish",i("reviewForm.finish"))}
          <label class="field wide">
            ${i("reviewForm.summary")}
            <textarea .value=${e.summary} @input=${d=>this.set("summary",d.target.value)}></textarea>
          </label>
        </div>
      </div>

      <div class="card">
        <h3>${i("reviewForm.photos")}</h3>
        <vitola-photos
          .hass=${this.hass}
          .photoIds=${e.photo_ids}
          kind="smoke"
          editable
          @photos-changed=${d=>this.set("photo_ids",d.detail)}
        ></vitola-photos>
      </div>

      <details class="card">
        <summary><h3>${i("reviewForm.pairing")}</h3></summary>
        <div class="fields">
          <label class="field">
            ${i("reviewForm.drink")}
            <input list="drinks" .value=${e.pairing_drink} @input=${d=>this.set("pairing_drink",d.target.value)} />
            <datalist id="drinks">${vc.map(d=>l`<option value=${i(d)}></option>`)}</datalist>
          </label>
          ${this.text("pairing_notes",i("reviewForm.pairingNotes"))}
        </div>
        <div class="field-label">${i("reviewForm.cut")}</div>
        ${F(cc,e.cut,d=>this.set("cut",d),{label:d=>T("cut",d)})}
        <div class="field-label">${i("reviewForm.light")}</div>
        ${F(hc,e.light,d=>this.set("light",d),{label:d=>T("light",d)})}
      </details>

      <details class="card">
        <summary><h3>${i("reviewForm.construction")}</h3></summary>
        <div class="field-label">${i("reviewForm.draw")}</div>
        ${F(gc,e.draw,d=>this.set("draw",d),{label:d=>i(fc[d-1])})}
        <div class="field-label">${i("reviewForm.burn")}</div>
        ${F(uc,e.burn,d=>this.set("burn",d),{label:d=>T("burn",d)})}
        <div class="field-label">${i("reviewForm.ash")}</div>
        ${F(pc,e.ash_firmness,d=>this.set("ash_firmness",d),{label:d=>T("ashFirmness",d)})}
        <div class="fields spaced">
          ${this.text("ash_color",i("reviewForm.ashColor"),i("reviewForm.ashColorPlaceholder"))} ${this.text("ash_hold",i("reviewForm.ashHeld"),i("reviewForm.ashHeldPlaceholder"))}
          ${this.text("wrapper_condition",i("reviewForm.wrapper"),i("reviewForm.wrapperPlaceholder"))}
        </div>
      </details>

      ${this._error?l`<div class="error-box">${this._error}</div>`:u}
      <div class="actions">
        ${this.editing?l`<button class="danger" ?disabled=${this._busy} @click=${this.deleteReview}>${i("common.delete")}</button><span class="grow"></span>`:u}
        <button @click=${()=>j(this)}>${i("common.cancel")}</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>${this.saveLabel()}</button>
      </div>
    `}saveLabel(){return this.editing?i("common.save"):this._with?i("reviewForm.saveEveryone"):this.holdingId?i("reviewForm.saveTakeStock"):i("reviewForm.saveReview")}renderWith(){let e=X(this.index,this.route.gatheringId);return e?l`<div class="card"><span class="muted">${i("reviewForm.partOf",{title:ve(this.hass,this.index,e)})}</span></div>`:this.editing?u:this._with?l`<div class="card">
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
    </div>`:l`<button class="with" @click=${()=>{this._with=!0,this._people.length||(this._people=[xr()])}}>${i("reviewForm.smokingWithOthers")}</button>`}renderStick(){if(this.editing||this.route.purchaseId||this.route.cigarId){let r=this.index.cigars.get(this._v.cigar_id);return l`<div class="card">
        <h2>${_(r)}</h2>
        ${this.route.purchaseId?l`<span class="muted">${i("reviewForm.alreadyTaken")}</span>`:u}
        ${this.route.cigarId?l`<span class="muted">${i("reviewForm.notFromYourHumidors")}</span>`:u}
        ${this.route.cigarId?this.renderStartNow():u}
      </div>`}if(this.route.holdingId){let r=this.index.holdings.get(this.route.holdingId);return r?l`<div class="card">
        <h2>${_(this.index.cigarOf(r))}</h2>
        <span class="muted">${i("reviewForm.holdingNote",{where:this.holdingText(r.id,!1)})}</span>
        ${this.renderStartNow()}
      </div>`:l`<div class="card error-box">${i("reviewForm.goneShort")}</div>`}let e=[...this.index.data.holdings].sort((r,n)=>_(this.index.cigarOf(r)).localeCompare(_(this.index.cigarOf(n)))),t=[...this.index.data.cigars].sort((r,n)=>_(r).localeCompare(_(n)));return l`<div class="card">
      <h3>${i("reviewForm.whatSmoking")}</h3>
      <label class="field">
        <select
          @change=${r=>{this._source=r.target.value,this.fetchConditions()}}
        >
          <option value="" ?selected=${!this._source} disabled>${i("reviewForm.pickCigar")}</option>
          ${e.length?l`<optgroup label=${i("reviewForm.fromMyHumidors")}>
                ${e.map(r=>l`<option value=${"h:"+r.id} ?selected=${this._source==="h:"+r.id}>${this.holdingText(r.id,!0)}</option>`)}
              </optgroup>`:u}
          <optgroup label=${i("reviewForm.notFromMyHumidors")}>
            ${t.map(r=>l`<option value=${"c:"+r.id} ?selected=${this._source==="c:"+r.id}>${_(r)}</option>`)}
            <option value=${se} ?selected=${this._source===se}>${i("reviewForm.newCigar")}</option>
          </optgroup>
        </select>
      </label>
      ${this.holdingId?l`<span class="muted">${i("reviewForm.oneStickOut")}</span>`:u}
      ${this._source.startsWith("c:")?l`<span class="muted">${i("reviewForm.stockUnchanged")}</span>`:u}
      ${this._source===se?l`<vitola-cigar-fields
            scan
            .hass=${this.hass}
            .values=${this._newCigar}
            @use-cigar=${r=>{this._source="c:"+r.detail,this.fetchConditions()}}
            @change=${r=>this._newCigar=r.target.values}
          ></vitola-cigar-fields>`:u}
      ${this.cigarId||this._source===se?this.renderStartNow():u}
    </div>`}renderStartNow(){if(this.route.gatheringId||this._with)return u;let e=this.index.sessionsFor(this.hass.user?.id).find(t=>t.smoked_by===this.hass.user?.id);return e?l`<div class="row start-now">
        <span class="grow muted">${i("reviewForm.smokeGoing",{cigar:_(this.index.cigars.get(e.cigar_id))})}</span>
        <button @click=${()=>v(this,{view:"smoke",id:e.id})}>${i("reviewForm.openIt")}</button>
      </div>`:l`<div class="row start-now">
      <span class="grow muted">${i("reviewForm.lightingNow")}</span>
      <button ?disabled=${this._busy} @click=${this.startNow}>${i("reviewForm.startSmoke")}</button>
    </div>
    ${this._startError?l`<div class="error-box">${this._startError}</div>`:u}`}holdingText(e,t){let r=this.index.holdings.get(e),o=[this.index.humidors.get(r.humidor_id)?.name,fe(r.shelf,r.compartment)].filter(Boolean).join(" \xB7 ");return t?`${_(this.index.cigarOf(r))} \u2014 ${o} (${r.quantity})`:o}conditionsNote(e){if(!e)return l`<p class="muted">${i("reviewForm.noPlace")}</p>`;if(!e.is_home){let n=(this._v.setting??e.setting)!=="indoor";return Object.values(this._v.conditions).some(d=>d.source==="open-meteo")?l`<p class="muted">${i("reviewForm.weatherBefore")}<a href="https://open-meteo.com/" target="_blank" rel="noreferrer">Open-Meteo.com</a>${i("reviewForm.weatherAfter")}</p>`:n?this.index.settings.online_weather?e.latitude==null||e.longitude==null?l`<p class="muted">${i("reviewForm.addCoordinates",{place:e.name})}</p>`:this._fetched&&!this._fetching?l`<p class="muted">${i("reviewForm.noOpenMeteo")}</p>`:u:l`<p class="muted">${i("reviewForm.turnOnWeather")}</p>`:l`<p class="muted">${i("reviewForm.indoorsAway")}</p>`}let t=this._v.setting&&this._v.setting!=="indoor",r=[];return!e.temperature_entity&&!e.humidity_entity&&!Jr.some(n=>e[`${n}_entity`])&&!(t&&this.index.settings.weather_entity)&&r.push(t?i("reviewForm.linkSensorsOutdoor",{place:e.name}):i("reviewForm.linkSensors",{place:e.name})),this.index.data.recorder||r.push(i("reviewForm.recorderOff")),r.length?l`<p class="muted">${r.join(" ")}</p>`:u}renderThird(e){return fi(this.index,this._v.thirds[e],t=>this.setThird(e,t))}text(e,t,r=""){return l`<label class="field">
      ${t}
      <input .value=${this._v[e]} placeholder=${r} @input=${n=>this.set(e,n.target.value)} />
    </label>`}async saveGathering(e){let{people:t,error:r}=mi(this._people,Number(this.index.settings.score_scale));if(r)throw new Error(r);let{started_at:n,place_id:o,setting:d,conditions:c,occasion:h,...p}=e,m=this._fetched?Xi(c):{},f=await U.log(this.hass,{started_at:n,place_id:o,setting:d,title:h,conditions:m},{review:{...p,occasion:h,...this._fetched?{conditions:c}:{}},holding_id:this.holdingId,new_cigar:this._source===se?this._newCigar:void 0},t,!this._fetched);v(this,{view:"gathering",id:f.id},!0)}static{this.styles=[C,vi,w`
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
    `]}};x("vitola-review-form",Qr);var _c=["review.draw1","review.draw2","review.draw3","review.draw4","review.draw5"],bc=["review.strength1","review.strength2","review.strength3","review.strength4","review.strength5"],yc=["review.body1","review.body2","review.body3","review.body4","review.body5"];function kc(a){return a==="yes"?i("review.buyAgainYes"):a==="maybe"?i("review.buyAgainMaybe"):a==="no"?i("review.buyAgainNo"):i("review.buyAgainOther",{value:a})}var Zr=class extends k{constructor(){super(...arguments);this._error="";this._users=[];this.startGathering=async e=>{try{let t=await U.fromReview(this.hass,e.id);v(this,{view:"gathering-form",id:t.id})}catch(t){this._error=y(t)}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},reviewId:{attribute:!1},_error:{state:!0},_users:{state:!0}}}connectedCallback(){super.connectedCallback(),U.users(this.hass).then(e=>this._users=e).catch(()=>{})}render(){let e=this.index.reviews.get(this.reviewId);if(!e)return l`<div class="card">${i("review.deleted")}</div>`;let t=this.index.cigars.get(e.cigar_id),r=e.place_id?this.index.places.get(e.place_id):void 0,n=e.humidor_id?this.index.humidors.get(e.humidor_id):void 0,o=this.index.settings,d=[ie(this.hass,e.started_at),e.duration_min?i("review.duration",{minutes:e.duration_min}):""],c=[r?.name,e.setting&&r?.setting!==e.setting?T("setting",e.setting).toLowerCase():""],h=[[i("reviewForm.occasion"),e.occasion],[i("reviewForm.drink"),[e.pairing_drink,e.pairing_notes].filter(Boolean).join(" \xB7 ")],[i("reviewForm.cut"),T("cut",e.cut)],[i("reviewForm.light"),T("light",e.light)],[i("review.from"),n?n.name:""],[i("reviewForm.aroma"),e.aroma],[i("reviewForm.retrohale"),e.retrohale],[i("reviewForm.finish"),e.finish]].filter(([,f])=>f),p=[[i("reviewForm.draw"),e.draw?i(_c[e.draw-1]):""],[i("reviewForm.burn"),T("burn",e.burn)],[i("reviewForm.ash"),[T("ashFirmness",e.ash_firmness),e.ash_color,e.ash_hold?i("review.ashHeld",{hold:e.ash_hold}):""].filter(Boolean).join(", ")],[i("reviewForm.wrapper"),e.wrapper_condition]].filter(([,f])=>f),m=Object.entries(e.conditions).filter(([f,g])=>ot.includes(f)&&ge(f,g));return l`
      <div class="card">
        <div class="row top">
          <div class="grow">
            <h2><a class="plain" href="#" @click=${f=>this.go(f,e.cigar_id)}>${_(t)}</a></h2>
            <div class="muted">${d.filter(Boolean).join(" \xB7 ")}</div>
            <div class="muted">${c.filter(Boolean).join(", ")}</div>
            ${e.smoked_by?l`<div class="muted">${i("review.smokedBy",{name:oe(this._users,e.smoked_by,this.hass.user?.id)})}</div>`:u}
            ${this.renderWith(e)}
          </div>
          ${e.score!=null?l`<span class="score big">${Y(o,e.score)}</span>`:u}
        </div>
        <div class="row wrap tags">
          <button class="link fav" aria-pressed=${e.favorite?"true":"false"} @click=${()=>this.toggleFavorite(e)}>
            <span class=${e.favorite?"star":"muted"}>${e.favorite?"\u2605":"\u2606"}</span> ${i("reviewForm.favorite")}
          </button>
          ${e.would_buy_again?l`<span class="chip">${kc(e.would_buy_again)}</span>`:u}
          ${e.tags.map(f=>l`<span class="chip">${f}</span>`)}
        </div>
        ${e.summary?l`<p class="summary">${e.summary}</p>`:u}
        ${e.would_buy_again==="yes"?l`<vitola-wishlist-toggle class="wish" offer .hass=${this.hass} .index=${this.index} .cigarId=${e.cigar_id}></vitola-wishlist-toggle>`:u}
      </div>

      ${this._error?l`<div class="error-box">${this._error}</div>`:u}
      ${e.live?.auto_closed&&e.duration_min==null?l`<div class="card">${i("review.autoClosed")} <a href="#" @click=${f=>{f.preventDefault(),v(this,{view:"review-form",id:e.id})}}>${i("review.autoClosedLink")}</a>${i("review.autoClosedAfter")}</div>`:u}

      ${e.photo_ids.length?l`<div class="card"><vitola-photos .hass=${this.hass} .photoIds=${e.photo_ids}></vitola-photos></div>`:u}

      ${pe.some(f=>this.hasThird(e,f))?l`<div class="card">
            ${pe.filter(f=>this.hasThird(e,f)).map(f=>{let g=e.thirds[f],b=[g.strength?i("review.strength",{level:i(bc[g.strength-1])}):"",g.body?i("review.body",{level:i(yc[g.body-1])}):""],E=f==="second"?e.live?.second_at:f==="final"?e.live?.final_at:null;return l`<div class="third">
                <h3>${Be(f)}${E?l` <span class="since">· ${i("review.thirdFrom",{time:new Date(E).toLocaleTimeString(this.hass.locale?.language||this.hass.language,{hour:"numeric",minute:"2-digit"})})}</span>`:u}</h3>
                <div class="flavors">
                  ${[...g.flavors].sort((I,L)=>L.intensity-I.intensity).map(I=>l`<span class="flavor level-${I.intensity}">${ce(I.tag)}</span>`)}
                </div>
                ${b.some(Boolean)?l`<div class="muted">${b.filter(Boolean).join(" \xB7 ")}</div>`:u}
                ${g.notes?l`<p class="notes">${g.notes}</p>`:u}
              </div>`})}
          </div>`:u}

      ${h.length||p.length?l`<div class="card">
            ${h.length?l`<dl>${h.map(([f,g])=>l`<dt>${f}</dt><dd>${g}</dd>`)}</dl>`:u}
            ${p.length?l`<h3>${i("reviewForm.construction")}</h3>
                  <dl>${p.map(([f,g])=>l`<dt>${f}</dt><dd>${g}</dd>`)}</dl>`:u}
          </div>`:u}

      ${m.length?l`<div class="card">
            <h3>${i("reviewForm.conditions")}</h3>
            <dl>
              ${m.map(([f,g])=>l`<dt>${lt(f)}</dt>
                  <dd>${ge(f,g)}${g.source==="manual"?l` <span class="muted">${i("review.typed")}</span>`:u}</dd>`)}
            </dl>
          </div>`:u}

      <div class="actions">
        <button class="link" @click=${()=>v(this,{view:"share",reviewId:e.id})}>${i("review.share")}</button>
        ${e.gathering_id?u:l`<button @click=${()=>this.startGathering(e)}>${i("reviewForm.smokingWithOthers")}</button>`}
        <button class="primary" @click=${()=>v(this,{view:"review-form",id:e.id})}>${i("common.edit")}</button>
      </div>
    `}renderWith(e){let t=X(this.index,e.gathering_id);if(!t)return u;let r=Pa(this.index,this._users,e,this.hass.user?.id);return l`<div class="muted">
      <a href="#" @click=${n=>{n.preventDefault(),v(this,{view:"gathering",id:t.id})}}>${ve(this.hass,this.index,t)}</a>${r.length?l`, ${i("review.withOthers",{names:Qe(r)})}`:u}
    </div>`}hasThird(e,t){let r=e.thirds[t];return!!(r.flavors.length||r.strength||r.body||r.notes)}go(e,t){e.preventDefault(),v(this,{view:"cigar",id:t})}async toggleFavorite(e){try{await S.update(this.hass,"review",e.id,{favorite:!e.favorite})}catch(t){this._error=y(t)}}static{this.styles=[C,w`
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
    `]}};x("vitola-review-view",Zr);var Xr="",es=class extends k{constructor(){super(...arguments);this._error=""}static{this.properties={hass:{attribute:!1},settings:{attribute:!1},_status:{state:!0},_error:{state:!0}}}willUpdate(e){e.has("settings")&&S.bandScanStatus(this.hass).then(t=>this._status=t).catch(()=>this._status=void 0)}async save(e){this._error="";try{await S.settings(this.hass,e)}catch(t){this._error=y(t)}}needed(e){switch(e.reason){case"no_ai_task":case"no_entity":return i("bandScan.needsEntity");case"entity_missing":return i("bandScan.entityMissing");case"pick_entity":return i("bandScan.pickEntity");default:return""}}render(){let e=this.settings,t=this._status,r=e.band_scan??!0,n=t?.entities??[],o=e.band_scan_entity??Xr,d=t?this.needed(t):"";return l`<div class="card">
      <h3>${i("bandScan.title")}</h3>
      <label class="check">
        <input
          type="checkbox"
          .checked=${r}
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
                <option value=${Xr} ?selected=${o===Xr}>${i("bandScan.haDefault")}</option>
                ${n.map(c=>l`<option value=${c.entity_id} ?selected=${o===c.entity_id}>${c.name}</option>`)}
                ${o&&!n.some(c=>c.entity_id===o)?l`<option value=${o} selected>${i("bandScan.missing",{entity:o})}</option>`:u}
              </select>
            </label>
          </div>`:u}
      ${r&&d?l`<p>${d}</p>`:u}
      <p class="muted">${i("bandScan.privacy")}</p>
      ${this._error?l`<div class="error-box">${this._error}</div>`:u}
    </div>`}static{this.styles=[C,w`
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
    `]}};x("vitola-band-scan-settings",es);var Xe={status:a=>a.callWS({type:"vitola/restore/status"}),start:a=>a.callWS({type:"vitola/restore/start"}),preview:(a,s)=>a.callWS({type:"vitola/restore/preview",session:s}),apply:(a,s,e)=>a.callWS({type:"vitola/restore/apply",session:s,mine:e}),cancel:(a,s)=>a.callWS({type:"vitola/restore/cancel",session:s})};var ts=class extends k{constructor(){super(...arguments);this._step="idle";this._sent=0;this._total=0;this._problems=[];this._mine={};this._error=""}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_status:{state:!0},_step:{state:!0},_sent:{state:!0},_total:{state:!0},_problems:{state:!0},_preview:{state:!0},_mine:{state:!0},_error:{state:!0}}}updated(e){e.has("index")&&this._step==="idle"&&this.loadStatus()}disconnectedCallback(){super.disconnectedCallback(),this._session&&this._step!=="done"&&Xe.cancel(this.hass,this._session).catch(()=>{})}async loadStatus(){try{this._status=await Xe.status(this.hass)}catch(e){this._error=y(e)}}async pick(e){let t=e.target,r=t.files?.[0];if(t.value="",!!r){this._error="",this._problems=[],this._step="upload",this._total=r.size,this._sent=0;try{this._session=(await Xe.start(this.hass)).session,await S.importFile(this.hass,this._session,r,o=>this._sent=o),this._step="checking";let n=await Xe.preview(this.hass,this._session);if(!n.ok){this._session=void 0,this._problems=n.problems,this._step="refused";return}this._preview=n.preview,this._mine={},this._step="preview"}catch(n){this._error=y(n),this._step="idle"}}}async restore(){if(!this._session)return;this._error="",this._step="restoring";let e=Object.entries(this._mine).filter(([,t])=>t).map(([t])=>t);try{await Xe.apply(this.hass,this._session,e),this._session=void 0,this._step="done",await this.loadStatus()}catch(t){this._session=void 0,this._error=y(t),this._step="idle",await this.loadStatus()}}async cancel(){this._session&&await Xe.cancel(this.hass,this._session).catch(()=>{}),this._session=void 0,this._step="idle",this._preview=void 0,this._problems=[],await this.loadStatus()}renderRestored(){let e=this._status?.restored;if(!e)return u;let t={when:ie(this.hass,e.restored_at),exported:e.exported_at?ie(this.hass,e.exported_at):"",version:e.vitola_version??""},r=e.exported_at?e.vitola_version?i("restore.restoredFromBy",t):i("restore.restoredFrom",t):e.vitola_version?i("restore.restoredBy",t):i("restore.restored",t);return l`<p class="muted">${r}</p>`}renderPick(){let e=this._status;return e?e.available?l`
      <p class="muted">${i("restore.pickText")}</p>
      <label class="file">
        <input type="file" accept=".zip,application/zip" @change=${this.pick} />
        <span class="button">${i("restore.pickZip")}</span>
      </label>
    `:l`<p class="muted">${i("restore.notEmpty",{reasons:e.reasons.map(he).join(", ")})}</p>`:u}renderPreview(e){let t=[],r=o=>t.push(l`<li>${o}</li>`);e.migrated&&r(i("restore.migrated",{schema:e.schema_version})),e.smokes_closed&&r(i("restore.smokesClosed",{count:e.smokes_closed})),e.photos_dropped&&r(i("restore.photosDropped",{count:e.photos_dropped})),e.thumbnails_made&&r(i("restore.thumbnailsMade",{count:e.thumbnails_made})),e.files_ignored&&r(i("restore.filesIgnored",{count:e.files_ignored})),e.photos_attached&&r(i("restore.photosAttached",{count:e.photos_attached}));for(let o of e.links_cleared)r(i("restore.linkCleared",{link:he(o)}));for(let o of e.settings_links_gone)r(i("restore.settingsLinkGone",{link:he(o)}));let n={when:e.exported_at?ie(this.hass,e.exported_at):"",version:e.vitola_version??""};return l`
      <p>
        ${e.exported_at?e.vitola_version?i("restore.exportedBy",n):i("restore.exported",n):e.vitola_version?i("restore.anExportBy",n):i("restore.anExport")}
      </p>
      <ul class="counts">
        ${e.count_text.map(o=>l`<li>${he(o)}</li>`)}
        <li>${i("restore.sticksInStock",{count:e.sticks})}</li>
        ${e.settings_changed?l`<li>${i("restore.yourSettings")}</li>`:u}
      </ul>
      ${t.length?l`<ul class="notes">${t}</ul>`:u}
      ${e.entities_not_found.length?l`<h4>${i("restore.notFoundTitle")}</h4>
            <p class="muted">${i("restore.notFoundText")}</p>
            <ul class="notes">
              ${e.entities_not_found.map(o=>l`<li>${he(o.where)}: <code>${o.entity_id}</code></li>`)}
            </ul>`:u}
      ${e.unknown_users.length?l`<h4>${i("restore.peopleTitle")}</h4>
            <p class="muted">${i("restore.peopleText")}</p>
            ${e.unknown_users.map((o,d)=>l`<label class="check">
                <input type="checkbox" .checked=${!!this._mine[o.user_id]}
                  @change=${c=>this._mine={...this._mine,[o.user_id]:c.target.checked}} />
                ${e.unknown_users.length>1?i("restore.personWasMe",{n:d+1,count:o.records}):i("restore.thePersonWasMe",{count:o.records})}${this.hass.user?` (${this.hass.user.name})`:""}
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
            <ul>${this._problems.map(e=>l`<li>${he(e)}</li>`)}</ul>
          </div>
          <button @click=${this.cancel}>${i("restore.pickAnother")}</button>`;case"preview":case"restoring":return this._preview?this.renderPreview(this._preview):u;case"done":return l`<p class="ok">${i("restore.done")}</p>`}}render(){return l`<div class="card">
      <h3>${i("restore.title")}</h3>
      ${this._error?l`<div class="error-box">${this._error}</div>`:u}
      ${this.renderRestored()} ${this.renderBody()}
    </div>`}static{this.styles=[C,w`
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
    `]}};x("vitola-restore-card",ts);var is=class extends k{constructor(){super(...arguments);this._open="";this._name="";this._into="";this._error="";this._busy=!1}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_open:{state:!0},_name:{state:!0},_into:{state:!0},_error:{state:!0},_busy:{state:!0}}}render(){let e=ut(this.index);return l`<div class="card">
      <h3>${i("gathering.guests")}</h3>
      <p class="muted">${i("gathering.guestsIntro")}</p>
      ${e.length?e.map(t=>this.renderGuest(t,e)):l`<p class="muted">${i("gathering.guestsNone")}</p>`}
      ${this._error?l`<div class="error-box">${this._error}</div>`:u}
    </div>`}renderGuest(e,t){let r=xe(this.index).filter(o=>o.people.some(d=>d.guest_id===e.id)).length;if(this._open!==e.id)return l`<div class="line" @click=${()=>{this._open=e.id,this._name=e.name,this._into="",this._error=""}}>
        <span class="grow">${e.name}</span>
        <span class="muted">${i("gathering.times",{count:r})}</span>
      </div>`;let n=t.filter(o=>o.id!==e.id);return l`<div class="edit">
      <div class="row">
        <input class="grow" aria-label=${i("gathering.name")} .value=${this._name} @input=${o=>this._name=o.target.value} />
        <button ?disabled=${this._busy||!this._name.trim()||this._name.trim()===e.name} @click=${()=>this.run(()=>U.renameGuest(this.hass,e.id,this._name))}>${i("gathering.rename")}</button>
      </div>
      ${n.length?l`<div class="row">
            <select class="grow" aria-label=${i("gathering.samePersonAs")} @change=${o=>this._into=o.target.value}>
              <option value="" ?selected=${!this._into}>${i("gathering.samePersonAsPick")}</option>
              ${n.map(o=>l`<option value=${o.id} ?selected=${this._into===o.id}>${o.name}</option>`)}
            </select>
            <button ?disabled=${this._busy||!this._into} @click=${()=>this.run(()=>U.mergeGuest(this.hass,e.id,this._into))}>${i("gathering.merge")}</button>
          </div>`:u}
      <div class="row">
        <button class="danger" ?disabled=${this._busy} @click=${()=>{confirm(i("gathering.confirmForget",{name:e.name}))&&this.run(()=>U.forgetGuest(this.hass,e.id))}}>${i("gathering.forgetName")}</button>
        <span class="grow"></span>
        <button class="link" @click=${()=>this._open=""}>${i("common.done")}</button>
      </div>
    </div>`}async run(e){this._busy=!0,this._error="";try{await e(),this._open=""}catch(t){this._error=y(t)}finally{this._busy=!1}}static{this.styles=[C,w`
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
    `]}};x("vitola-guest-list",is);var wc=["100","10","5"],$c={100:"settings.scale100",10:"settings.scale10",5:"settings.scale5"},rs=class extends k{constructor(){super(...arguments);this._flavor="";this._error="";this.addFlavor=e=>{e.preventDefault();let t=this._flavor.trim().toLowerCase(),r=this.index.settings.custom_flavors,n=Object.values(this.index.data.flavor_wheel).flat();if(!t||r.includes(t)||n.includes(t)){this._flavor="";return}this._flavor="",this.save({custom_flavors:[...r,t]})}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_flavor:{state:!0},_error:{state:!0}}}async save(e){this._error="";try{await S.settings(this.hass,e)}catch(t){this._error=y(t)}}async download(e){this._error="";try{await S.download(this.hass,e)}catch(t){this._error=y(t)}}async undo(e){if(confirm(i("settings.importUndoConfirm"))){this._error="";try{await S.importUndo(this.hass,e)}catch(t){this._error=y(t)}}}renderImports(){let e=[...this.index.data.imports??[]].sort((t,r)=>r.created_at.localeCompare(t.created_at));return l`<div class="card">
      <div class="row">
        <h3 class="grow">${i("settings.importTitle")}</h3>
        <button class="link" @click=${()=>v(this,{view:"import"})}>${i("settings.importFrom")}</button>
      </div>
      <p class="muted">${i("settings.importText")}</p>
      ${e.map(t=>{let r=t.counts;return l`<div class="line static">
          <span class="grow">
            ${ie(this.hass,t.created_at)}
            <span class="muted">· ${i("settings.importCounts",{cigars:r.cigars,sticks:r.sticks,reviews:r.reviews})}</span>
          </span>
          ${t.undone_at?l`<span class="muted">${i("settings.undone")}</span>`:l`<button class="link danger" @click=${()=>this.undo(t.id)}>${i("settings.undo")}</button>`}
        </div>`})}
    </div>`}render(){let e=this.index.settings;return l`
      ${this._error?l`<div class="error-box">${this._error}</div>`:u}

      <div class="card">
        <h3>${i("settings.scoreTitle")}</h3>
        ${F(wc,e.score_scale,t=>t&&this.save({score_scale:t}),{clearable:!1,label:t=>i($c[t])})}
        <p class="muted">${i("settings.scoreText")}</p>
      </div>

      <div class="card">
        <h3>${i("settings.restTitle")}</h3>
        <div class="fields">
          ${Fe(i("settings.restGoal"),{amount:e.default_aging_goal==null?"":String(e.default_aging_goal),unit:e.default_aging_goal_unit??"weeks"},(t,r)=>{let n=$e(t,r);this.save({default_aging_goal:n.aging_goal,default_aging_goal_unit:n.aging_goal_unit})})}
        </div>
        <p class="muted">${i("settings.restText")}</p>
      </div>

      <div class="card">
        <h3>${i("settings.weatherHomeTitle")}</h3>
        <div class="fields">
          ${je(this.hass,i("settings.weatherEntity"),e.weather_entity,t=>t.startsWith("weather."),t=>this.save({weather_entity:t}))}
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
          <button class="link" @click=${()=>v(this,{view:"labels"})}>${i("settings.open")}</button>
        </div>
        <p class="muted">${i("settings.labelsText")}</p>
      </div>

      <div class="card">
        <div class="row">
          <h3 class="grow">${i("settings.placesTitle")}</h3>
          <button class="link" @click=${()=>v(this,{view:"place-form"})}>${i("settings.addPlace")}</button>
        </div>
        ${this.index.data.places.map(t=>{let r=[t.temperature_entity,t.humidity_entity,t.pm25_entity,t.voc_entity,t.co2_entity].filter(Boolean).length;return l`<div class="line" @click=${()=>v(this,{view:"place-form",id:t.id})}>
            <span class="grow">${t.name}</span>
            <span class="muted">${T("setting",t.setting)} · ${t.is_home?r?i("settings.placeSensors",{count:r}):i("settings.placeHome"):i("settings.placeAway")}</span>
          </div>`})}
      </div>

      <vitola-guest-list .hass=${this.hass} .index=${this.index}></vitola-guest-list>

      <div class="card">
        <h3>${i("settings.exportTitle")}</h3>
        <p class="muted">${i("settings.exportText")}</p>
        <div class="row wrap">
          <button @click=${()=>this.download("zip")}>${i("settings.exportZip")}</button>
          <button @click=${()=>this.download("zip-no-photos")}>${i("settings.exportNoPhotos")}</button>
          <button @click=${()=>this.download("stock.csv")}>${i("settings.exportStock")}</button>
          <button @click=${()=>this.download("journal.csv")}>${i("settings.exportJournal")}</button>
          <button @click=${()=>v(this,{view:"print"})}>${i("settings.printList")}</button>
        </div>
      </div>

      <vitola-restore-card .hass=${this.hass} .index=${this.index}></vitola-restore-card>

      ${this.renderImports()}

      <div class="card">
        <h3>${i("settings.flavorsTitle")}</h3>
        <p class="muted">${i("settings.flavorsText")}</p>
        <div class="row wrap chips">
          ${e.custom_flavors.map(t=>l`<span class="chip">${t}
              <button class="link x" aria-label=${i("settings.removeFlavor",{tag:t})} @click=${()=>this.save({custom_flavors:e.custom_flavors.filter(r=>r!==t)})}>✕</button>
            </span>`)}
        </div>
        <form class="row" @submit=${this.addFlavor}>
          <input class="grow" .value=${this._flavor} placeholder=${i("settings.flavorPlaceholder")} @input=${t=>this._flavor=t.target.value} />
          <button type="submit">${i("common.add")}</button>
        </form>
      </div>
    `}static{this.styles=[C,w`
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
    `]}};x("vitola-settings-view",rs);var te={top:10,right:10,bottom:22,left:36};function xo(a){if(a<=0)return 1;let s=10**Math.floor(Math.log10(a));for(let e of[1,2,2.5,5,10])if(a<=e*s)return e*s;return 10*s}var So=a=>Math.abs(a)>=1e4?`${Math.round(a/1e3)}k`:Math.abs(a)>=1e3?`${Math.round(a/100)/10}k`:String(Math.round(a*10)/10),ss=class extends k{constructor(){super(...arguments);this.kind="columns";this.points=[];this.dots=[];this.yFormat=So;this.xFormat=So;this.height=160;this._width=0;this._sel=null}static{this.properties={kind:{},points:{attribute:!1},dots:{attribute:!1},yMin:{attribute:!1},yMax:{attribute:!1},xLabel:{attribute:!1},yFormat:{attribute:!1},xFormat:{attribute:!1},hint:{},height:{type:Number},_width:{state:!0},_sel:{state:!0}}}connectedCallback(){super.connectedCallback(),this._observer=new ResizeObserver(e=>{let t=Math.floor(e[0].contentRect.width);t&&t!==this._width&&(this._width=t)}),this._observer.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this._observer?.disconnect()}willUpdate(e){(e.has("points")||e.has("dots"))&&(this._sel=null)}pick(e){this._sel=this._sel===e?null:e}render(){let e=this._sel!=null?(this.kind==="dots"?this.dots[this._sel]?.text:this.points[this._sel]?.text)??"":this.hint??i("stats.tapColumn");return l`<div class="readout ${this._sel!=null?"on":""}" aria-live="polite">${e}</div>
      ${this._width?this.chart():l`<div style="height:${this.height}px"></div>`}`}chart(){let e=this._width,t=this.height,r=Math.max(10,e-te.left-te.right),n=t-te.top-te.bottom,o=this.kind==="dots"?this.dots.map(b=>b.y):this.points.map(b=>b.value).filter(b=>b!=null),d=this.yMin??0,c=this.yMax??xo(Math.max(0,...o)),h=c-d||1,p=b=>te.top+n-(Math.min(c,Math.max(d,b))-d)/h*n,m=[d,d+h/2,c],f=G`${m.map(b=>G`<line class="grid" x1=${te.left} x2=${e-te.right} y1=${p(b)} y2=${p(b)}></line>
        <text class="tick" x=${te.left-6} y=${p(b)+4} text-anchor="end">${this.yFormat(b)}</text>`)}`,g;return this.kind==="dots"?g=this.dotMarks(r,p):g=this.seriesMarks(r,p,d),l`<svg width=${e} height=${t} viewBox="0 0 ${e} ${t}" role="img">
      ${f}${g}
    </svg>`}seriesMarks(e,t,r){let n=this.points.length||1,o=e/n,d=A=>te.left+o*A+o/2,c=t(r),h=Math.max(1,Math.ceil(38*n/e)),p=this.points.flatMap((A,$)=>A.major?[$]:[]),m=A=>p.length?this.points[A].major||p.every($=>Math.abs($-A)>=h)&&(A-p[0])%h===0:(n-1-A)%h===0,f=this.points.map((A,$)=>m($)?G`<text class="tick" x=${d($)} y=${this.height-6} text-anchor="middle">${A.label}</text>`:u),g=this._sel,b=this.points.map((A,$)=>G`<rect class="hit" x=${te.left+o*$} y=${te.top} width=${o} height=${c-te.top+4}
        @click=${()=>this.pick($)}><title>${A.text}</title></rect>`);if(this.kind==="columns"){let A=Math.max(2,Math.min(28,o-2)),$=Math.min(4,A/2),R=this.points.map((O,V)=>{if(!O.value)return u;let H=t(O.value),M=d(V)-A/2,P=Math.max(2,c-H),N=Math.min($,P),K=`M${M},${c}V${H+N}Q${M},${H} ${M+N},${H}H${M+A-N}Q${M+A},${H} ${M+A},${H+N}V${c}Z`;return G`<path class="mark ${g!=null&&g!==V?"dim":""}" d=${K}></path>`});return G`${R}<line class="axis" x1=${te.left} x2=${te.left+e} y1=${c} y2=${c}></line>${f}${b}`}let E=[],I="";this.points.forEach((A,$)=>{if(A.value==null){I&&E.push(I),I="";return}I+=`${I?"L":"M"}${d($)},${t(A.value)}`}),I&&E.push(I);let L=this.points.map((A,$)=>A.value==null?u:G`<circle class="dot ${g===$?"on":""}" cx=${d($)} cy=${t(A.value)} r=${g===$?6:4}></circle>`);return G`${E.map(A=>G`<path class="line" d=${A}></path>`)}${L}${f}${b}`}dotMarks(e,t){let r=this.dots.map(h=>h.x),n=xo(Math.max(0,...r)),o=h=>te.left+h/n*e,d=[0,n/2,n],c=this._sel;return G`
      ${d.map((h,p)=>G`<text class="tick" x=${o(h)} y=${this.height-6} text-anchor=${p===0?"start":p===2?"end":"middle"}>${this.xFormat(h)}</text>`)}
      ${this.dots.map((h,p)=>G`<circle class="dot ${c===p?"on":c!=null?"dim":""}" cx=${o(h.x)} cy=${t(h.y)} r=${c===p?7:5}></circle>`)}
      ${this.dots.map((h,p)=>G`<circle class="hit" cx=${o(h.x)} cy=${t(h.y)} r="14" @click=${()=>this.pick(p)}><title>${h.text}</title></circle>`)}`}static{this.styles=w`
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
  `}};x("vitola-chart",ss);function To(a,s){let e=s??Math.max(0,...a.map(t=>t.value));return l`<div class="bars">
    ${a.map(t=>l`<div class="bar-row ${t.click?"link":""}" @click=${t.click??u}>
        <div class="bar-label">${t.label}</div>
        <div class="bar-text">${t.text}</div>
        <svg class="bar" width="100%" height="8" aria-hidden="true">
          <rect class="bar-bg" x="0" y="0" width="100%" height="8" rx="4"></rect>
          ${t.value>0?G`<rect class="bar-fill" x="0" y="0" width="${Math.max(2,e?t.value/e*100:0)}%" height="8" rx="4"></rect>`:u}
        </svg>
      </div>`)}
  </div>`}var Co=w`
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
`;var xc=["12m","year","all"],Sc={"12m":"stats.period12m",year:"stats.periodYear",all:"stats.periodAll"},Tc=["brand","country","wrapper","strength","shape"],Io={brand:"stats.groupBrand",country:"stats.groupCountry",wrapper:"stats.groupWrapper",strength:"stats.groupStrength",shape:"stats.groupShape"},Cc=["brand","wrapper","strength"],Ho=["stats.rest0Short","stats.rest1Short","stats.rest2Short","stats.rest3Short","stats.rest4Short","stats.rest5Short"],Po=["stats.rest0","stats.rest1","stats.rest2","stats.rest3","stats.rest4","stats.rest5"],Lo=a=>Ho[a]?i(Ho[a]):"",Eo=(a,s)=>Po[a]?i(Po[a]):s,Ao=8,ns=a=>i("common.sticks",{count:a}),We=a=>i("stats.smokes",{count:a});function as(a){return a>=730?i("stats.years",{count:Z(a/365.25,1)}):a>=60?i("stats.months",{count:Math.floor(a/30.44)}):a>=14?i("stats.weeks",{count:Math.floor(a/7)}):i("stats.days",{count:a})}var os=class extends k{constructor(){super(...arguments);this._period="12m";this._error="";this._currency="";this._group="brand";this._metric="sticks";this._scoreGroup="brand";this._open=new Set;this._asked=0}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_period:{state:!0},_stats:{state:!0},_error:{state:!0},_currency:{state:!0},_group:{state:!0},_metric:{state:!0},_scoreGroup:{state:!0},_open:{state:!0}}}updated(e){(e.has("index")||e.has("_period"))&&this.load()}async load(){let e=++this._asked;try{let t=await S.stats(this.hass,this._period);if(e!==this._asked)return;this._stats=t,this._error="",t.money.currencies.includes(this._currency)||(this._currency=t.money.currencies[0]??"")}catch(t){e===this._asked&&(this._error=y(t))}}score(e){if(e==null)return"\u2013";let t=this._stats?.score_scale??100,r=String(t===100?Math.round(e):Z(e,1));return t===5?`${r} \u2605`:r}money(e,t){return ee(this.hass,e,t)}get locale(){return this.hass.locale?.language||this.hass.language}bucketNames(e,t=!1){if(!e.includes("-"))return{short:e,long:e,major:!1};let[r,n]=e.split("-").map(Number),o=new Date(r,n-1,1);return{short:t&&n===1?String(r):o.toLocaleDateString(this.locale,{month:"short"}),long:o.toLocaleDateString(this.locale,{month:"long",year:"numeric"}),major:t&&n===1}}groupLabel(e,t){return t?e==="strength"||e==="shape"?T(e,t):t:i("common.notSet")}toggle(e){let t=new Set(this._open);t.has(e)?t.delete(e):t.add(e),this._open=t}top(e,t,r){if(!t.length)return l`<p class="muted">${i("stats.nothingYet")}</p>`;let n=this._open.has(e);return l`${To(n?t:t.slice(0,Ao),r)}
    ${t.length>Ao?l`<button class="link more" @click=${()=>this.toggle(e)}>
          ${n?i("stats.showFewer"):i("stats.showAll",{count:t.length})}
        </button>`:u}`}render(){let e=this._stats;if(!e)return this._error?l`<div class="error-box">${this._error}</div>`:l`<p class="muted">${i("common.loading")}</p>`;if(e.empty)return l`<div class="card">
        <h2>${i("stats.emptyTitle")}</h2>
        <p class="muted">${i("stats.emptyText")}</p>
        <button class="primary" @click=${()=>v(this,{view:"humidors"},!0)}>${i("stats.goToHumidors")}</button>
      </div>`;let t=e.money.currencies;return l`
      ${this._error?l`<div class="error-box">${this._error}</div>`:u}
      <div class="filters">
        ${F(xc,this._period,r=>r&&(this._period=r),{clearable:!1,label:r=>i(Sc[r])})}
        ${t.length>1?l`<div class="row currency">
              <span class="muted">${i("stats.currency")}</span>
              ${F(t,this._currency,r=>r&&(this._currency=r),{clearable:!1,label:r=>r})}
            </div>`:u}
      </div>
      ${this.renderCollection(e)} ${this.renderSmoking(e)} ${this.renderTaste(e)} ${this.renderMoney(e)}
      ${this.renderAging(e)}
    `}tiles(e){return l`<div class="tiles">
      ${e.map(([t,r])=>l`<div class="tile"><div class="tile-value">${r}</div><div class="muted">${t}</div></div>`)}
    </div>`}renderCollection(e){let t=e.collection,r=this._currency,n=t.value.find(c=>c.currency===r),o=this._metric==="value"&&!!r,d=t.by[this._group].map(c=>{let h=c.value[r]??0;return{label:this.groupLabel(this._group,c.key),value:o?h:c.sticks,text:[ns(c.sticks),h?this.money(h,r):""].filter(Boolean).join(" \xB7 ")}}).filter(c=>!o||c.value>0);return o&&d.sort((c,h)=>h.value-c.value),l`<section class="card">
      <h2>${i("stats.collection")}</h2>
      <p class="muted sub">${i("stats.collectionSub")}</p>
      ${this.tiles([[i("stats.tileSticks"),t.sticks],[i("stats.tileCigars"),t.cigars],...t.value.map(c=>[t.value.length>1?i("stats.tileValueSticks",{sticks:ns(c.sticks)}):i("stats.tileValue"),this.money(c.amount,c.currency)])])}
      ${t.unpriced_sticks?l`<p class="muted">${i("stats.unpricedSticks",{count:t.unpriced_sticks})}</p>`:u}
      ${t.sticks?l`<div class="pickers">
              ${F(Tc,this._group,c=>c&&(this._group=c),{clearable:!1,label:c=>i(Io[c])})}
              ${n?F(["sticks","value"],this._metric,c=>c&&(this._metric=c),{clearable:!1,label:c=>c==="sticks"?i("stats.tileSticks"):i("stats.valueIn",{currency:r})}):u}
            </div>
            ${this.top(`by-${this._group}-${this._metric}`,d)}`:l`<p class="muted">${i("stats.noSticks")}</p>`}
    </section>`}renderSmoking(e){let t=e.smoking,r=e.buckets.map(c=>this.bucketNames(c,e.buckets.length>12)),n=t.series.map((c,h)=>({label:r[h].short,major:r[h].major,value:c.smokes,text:i("stats.readout",{when:r[h].long,value:We(c.smokes)})})),o=t.series.map((c,h)=>({label:r[h].short,major:r[h].major,value:c.average_score,text:i("stats.readout",{when:r[h].long,value:c.average_score==null?i("stats.noScores"):i("stats.average",{score:this.score(c.average_score)})})})),d=e.bucket==="year";return l`<section class="card">
      <h2>${i("stats.smoking")}</h2>
      ${this.tiles([[i("stats.tileSmokes"),t.smokes],[i("stats.tileAverageScore"),this.score(t.average_score)],[i("stats.tileFromHumidors"),t.from_stock],[i("stats.tileElsewhere"),t.elsewhere]])}
      ${t.smokes?l`
            <h3>${d?i("stats.smokesPerYear"):i("stats.smokesPerMonth")}</h3>
            <vitola-chart kind="columns" .points=${n} .yFormat=${c=>String(Math.round(c))}></vitola-chart>
            ${t.scored?l`<h3>${d?i("stats.scorePerYear"):i("stats.scorePerMonth")}</h3>${this.scoreLine(o)}`:u}
            <h3>${i("stats.places")}</h3>
            ${this.top("places",t.places.map(c=>({label:c.key?c.label||i("stats.removedPlace"):i("stats.noPlace"),value:c.smokes,text:We(c.smokes)})))}
            ${t.settings.some(c=>c.key)?l`<h3>${i("stats.indoorOutdoor")}</h3>
                  ${this.top("settings",t.settings.map(c=>({label:c.key?T("setting",c.key):i("common.notSet"),value:c.smokes,text:We(c.smokes)})))}`:u}
            <h3>${i("stats.pairings")}</h3>
            ${this.top("pairings",t.pairings.map(c=>({label:c.label,value:c.smokes,text:We(c.smokes)})))}
          `:l`<p class="muted">${i("stats.noSmokes")}</p>`}
    </section>`}scoreAxis(e){let t=this._stats.score_scale,r=t/10;return{yMin:e.length?Math.max(0,Math.floor((Math.min(...e)-r)/r)*r):0,yMax:t,yFormat:o=>String(Z(o,t===100?0:1))}}scoreLine(e,t=i("stats.tapPoint")){let r=this.scoreAxis(e.map(n=>n.value).filter(n=>n!=null));return l`<vitola-chart
      kind="line"
      hint=${t}
      .points=${e}
      .yMin=${r.yMin}
      .yMax=${r.yMax}
      .yFormat=${r.yFormat}
    ></vitola-chart>`}scoreDots(e,t,r){let n=this.scoreAxis(e.map(o=>o.y));return l`<vitola-chart
      kind="dots"
      hint=${t}
      .dots=${e}
      .xFormat=${r??(o=>String(Z(o,1)))}
      .yMin=${n.yMin}
      .yMax=${n.yMax}
      .yFormat=${n.yFormat}
    ></vitola-chart>`}renderTaste(e){let t=e.taste,r=e.score_scale,n=t.score_by[this._scoreGroup].filter(o=>o.average_score!=null).map(o=>({label:this.groupLabel(this._scoreGroup,o.key),value:o.average_score??0,text:`${this.score(o.average_score)} \xB7 ${We(o.smokes)}`}));return l`<section class="card">
      <h2>${i("stats.taste")}</h2>
      <h3>${i("stats.flavorsTitle")}</h3>
      ${t.flavors.length?l`<p class="muted sub">${i("stats.flavorsSub",{smokes:We(t.reviews_with_flavors)})}</p>
            ${this.top("flavors",t.flavors.map(o=>{let d=ce(o.key);return{label:d===o.key?o.label:d,value:o.reviews,text:We(o.reviews)}}))}`:l`<p class="muted">${i("stats.noFlavors")}</p>`}
      <h3>${i("stats.scoreBy")}</h3>
      <div class="pickers">
        ${F(Cc,this._scoreGroup,o=>o&&(this._scoreGroup=o),{clearable:!1,label:o=>i(Io[o])})}
      </div>
      ${n.length?this.top(`score-${this._scoreGroup}`,n,r):l`<p class="muted">${i("stats.noScored")}</p>`}
    </section>`}renderMoney(e){let t=e.money,r=this._currency,n=t.per_currency.find(p=>p.currency===r),o=e.buckets.map(p=>this.bucketNames(p,e.buckets.length>12)),d=t.series[r],c=t.best_value.filter(p=>p.currency===r&&p.average_score!=null),h=e.bucket==="year";return l`<section class="card">
      <h2>${i("stats.money")}</h2>
      <p class="muted sub">${t.currencies.length>1?i("stats.atPurchasePriceIn",{currency:r}):i("stats.atPurchasePrice")}</p>
      ${n?l`${this.tiles([[i("stats.tileSpent"),this.money(n.spent,r)],[i("stats.tileSticksBought"),n.sticks],[i("stats.tilePerStick"),n.per_stick!=null?this.money(n.per_stick,r):"\u2013"]])}
            <h3>${h?i("stats.spendPerYear"):i("stats.spendPerMonth")}</h3>
            <vitola-chart
              kind="columns"
              .points=${d.map((p,m)=>({label:o[m].short,major:o[m].major,value:p,text:i("stats.readout",{when:o[m].long,value:this.money(p,r)})}))}
            ></vitola-chart>`:l`<p class="muted">${i("stats.noPriced")}</p>`}
      ${t.unpriced_purchases?l`<p class="muted">${i("stats.unpricedPurchases",{count:t.unpriced_purchases})}</p>`:u}
      <h3>${i("stats.bestValue")}</h3>
      ${c.length?l`<p class="muted sub">${i("stats.bestValueSub")}</p>
            ${c.length>1?this.scoreDots(c.map(p=>({x:p.price_per_stick,y:p.average_score,text:i("stats.bestDot",{cigar:_(this.index.cigars.get(p.cigar_id)),score:this.score(p.average_score),price:this.money(p.price_per_stick,r)})})),i("stats.tapDotValue")):u}
            ${this.top("best",c.map(p=>({label:_(this.index.cigars.get(p.cigar_id)),value:p.value??0,text:`${this.score(p.average_score)} \xB7 ${this.money(p.price_per_stick,r)}`,click:()=>v(this,{view:"cigar",id:p.cigar_id})})))}`:l`<p class="muted">${i("stats.bestValueEmpty")}</p>`}
    </section>`}renderAging(e){let t=e.aging,r=t.stock.map((d,c)=>({label:Lo(c),value:d.sticks,text:i("stats.readout",{when:Eo(c,d.label),value:ns(d.sticks)})})),n=t.score_by_rest.some(d=>d.average_score!=null),o=t.score_by_rest.map((d,c)=>({label:Lo(c),value:d.average_score,text:i("stats.readout",{when:Eo(c,d.label),value:d.average_score==null?i("stats.noScoredSmokes"):i("stats.averageFrom",{score:this.score(d.average_score),smokes:We(d.smokes)})})}));return l`<section class="card">
      <h2>${i("stats.aging")}</h2>
      <h3>${i("stats.restedTitle")}</h3>
      ${e.collection.sticks?l`${t.median_days!=null?l`<p class="muted sub">
                  ${i("stats.median",{median:as(t.median_days),oldest:as(t.oldest_days??0)})}
                </p>`:u}
            <vitola-chart kind="columns" .points=${r} .yFormat=${d=>String(Math.round(d))}></vitola-chart>`:l`<p class="muted">${i("stats.noSticks")}</p>`}
      <h3>${i("stats.scoreByRest")}</h3>
      ${n?l`<p class="muted sub">${i("stats.scoreByRestSub")}</p>
            ${this.scoreLine(o)}
            ${t.points.length>=3?l`<h3>${i("stats.eachSmoke")}</h3>
                  ${this.scoreDots(t.points.map(d=>({x:d.days,y:d.score,text:i("stats.afterDays",{cigar:_(this.index.cigars.get(d.cigar_id)),score:this.score(d.score),days:as(d.days)})})),i("stats.tapDot"),d=>i("stats.daysShort",{count:Math.round(d)}))}`:u}`:l`<p class="muted">${i("stats.noScoredFromHumidors")}</p>`}
    </section>`}static{this.styles=[C,Co,w`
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
    `]}};x("vitola-stats-view",os);var Ic=["indoor","outdoor","covered_outdoor"],Hc=800,ls=a=>String(a).padStart(2,"0");function Pc(a){let s=Math.max(0,Math.floor(a/1e3));return`${Math.floor(s/3600)}:${ls(Math.floor(s/60)%60)}:${ls(s%60)}`}function Lc(a){let s=Math.max(0,Math.floor(a/6e4));return s<60?i("smoke.elapsedMin",{minutes:s}):i("smoke.elapsedHours",{hours:Math.floor(s/60),minutes:ls(s%60)})}function ds(a){return a.thirds_at.final?"final":a.thirds_at.second?"second":"first"}var cs=class extends k{constructor(){super(...arguments);this._tab="first";this._thirds=null;this._editing=!1;this._busy=!1;this._error="";this._dirty=!1;this._syncedAt="";this.finish=()=>this.run(async()=>{await this.saveThirds();let e=await S.smokeFinish(this.hass,this.sessionId);v(this,{view:"review-form",id:e.id},!0)});this.cancel=()=>{let e=this.session;confirm(e?.from_stock?i("smoke.confirmCancelStock"):i("smoke.confirmCancel"))&&this.run(async()=>{window.clearTimeout(this._saveTimer),this._dirty=!1,await S.smokeCancel(this.hass,this.sessionId),v(this,{view:"humidors"},!0)})}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},sessionId:{attribute:!1},_tab:{state:!0},_thirds:{state:!0},_editing:{state:!0},_busy:{state:!0},_error:{state:!0}}}connectedCallback(){super.connectedCallback(),this._tick=window.setInterval(()=>this.requestUpdate(),1e3);let e=this.session;e&&(this._tab=ds(e))}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this._tick),this._dirty&&this.saveThirds()}get session(){return this.index.data.sessions.find(e=>e.id===this.sessionId)}willUpdate(){let e=this.session;e&&!this._dirty&&e.updated_at!==this._syncedAt&&(this._thirds=structuredClone(e.thirds),this._syncedAt=e.updated_at)}async run(e){this._busy=!0,this._error="";try{await e()}catch(t){this._error=y(t)}finally{this._busy=!1}}changeThird(e,t){this._thirds&&(this._thirds={...this._thirds,[e]:{...this._thirds[e],...t}},this._dirty=!0,window.clearTimeout(this._saveTimer),this._saveTimer=window.setTimeout(()=>this.saveThirds(),Hc))}async saveThirds(){if(window.clearTimeout(this._saveTimer),!this._dirty||!this._thirds)return;let e=this._thirds;this._dirty=!1;try{let t=await S.smokeUpdate(this.hass,this.sessionId,{thirds:e});this._syncedAt=t.updated_at}catch(t){this._dirty=!0,this._error=y(t)}}mark(e){let t=e==="second"?"first":"second";this.run(async()=>{await this.saveThirds(),await S.smokeMark(this.hass,this.sessionId,e),this._tab=t})}saveSession(e){this.run(()=>S.smokeUpdate(this.hass,this.sessionId,e))}render(){let e=this.session;if(!e)return l`<div class="card">
        <h2>${i("smoke.overTitle")}</h2>
        <p class="muted">${i("smoke.overText")}</p>
        <button class="primary" @click=${()=>v(this,{view:"journal"},!0)}>${i("smoke.toJournal")}</button>
      </div>`;let t=new Date(e.started_at).getTime(),r=Date.now(),n=e.place_id?this.index.places.get(e.place_id):void 0,o=ds(e),d=h=>h?new Date(h).toLocaleTimeString(this.hass.locale?.language||this.hass.language,{hour:"numeric",minute:"2-digit"}):"",c=Math.round(this.index.data.session_limit_min/60);return l`
      <div class="card live">
        <div class="clock" role="timer" aria-label=${i("smoke.clockLabel")}>${Pc(r-t)}</div>
        <div class="now">${Be(o)}${o!=="first"?l` · ${i("smoke.since",{time:d(e.thirds_at[o])})}`:u}</div>
        <div class="muted">
          ${i("smoke.lit",{time:d(e.started_at)})}${n?l` · ${n.name}`:u}${e.setting&&e.setting!==n?.setting?l` · ${T("setting",e.setting).toLowerCase()}`:u}
          <button class="link" @click=${()=>this._editing=!this._editing}>${this._editing?i("common.done"):i("smoke.change")}</button>
        </div>
        ${this._editing?this.renderEdit(e):u}
        <div class="marks">
          ${["second","final"].map(h=>e.thirds_at[h]?l`<button class="mark done" disabled>✓ ${T("third",h)} · ${d(e.thirds_at[h])}</button>`:l`<button class="mark" ?disabled=${this._busy} @click=${()=>this.mark(h)}>${Be(h)}</button>`)}
        </div>
      </div>

      ${this._error?l`<div class="error-box">${this._error}</div>`:u}

      <div class="actions finish">
        <button class="primary big" ?disabled=${this._busy} @click=${this.finish}>${i("smoke.finish")}</button>
      </div>

      ${this._thirds?l`<div class="card">
            <h3>${i("smoke.notesAsYouGo")}</h3>
            <div class="tabs" role="tablist">
              ${pe.map(h=>l`<button role="tab" aria-selected=${this._tab===h?"true":"false"} @click=${()=>this._tab=h}>
                  ${T("third",h)}${this._thirds[h].flavors.length?l` <span class="chip">${this._thirds[h].flavors.length}</span>`:u}
                </button>`)}
            </div>
            ${fi(this.index,this._thirds[this._tab],h=>this.changeThird(this._tab,h))}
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
            @change=${t=>{let r=t.target.value;r&&this.saveSession({started_at:Me(r)})}}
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
      ${F(Ic,e.setting,t=>this.saveSession({setting:t}),{label:t=>T("setting",t)})}
    </div>`}static{this.styles=[C,vi,w`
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
    `]}};x("vitola-smoke-view",cs);var hs=class extends k{constructor(){super(...arguments);this.sessions=[]}static{this.properties={hass:{attribute:!1},index:{attribute:!1},sessions:{attribute:!1}}}connectedCallback(){super.connectedCallback(),this._tick=window.setInterval(()=>this.requestUpdate(),15e3)}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this._tick)}render(){return this.sessions.map(e=>l`<button class="bar" @click=${()=>v(this,{view:"smoke",id:e.id})}>
        <span class="dot" aria-hidden="true"></span>
        <span class="grow name">${_(this.index.cigars.get(e.cigar_id))}</span>
        <span class="time">${Be(ds(e))} · ${Lc(Date.now()-new Date(e.started_at).getTime())}</span>
      </button>`)}static{this.styles=[C,w`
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
    `]}};x("vitola-smoke-bar",hs);var Mo={high:0,normal:1,low:2};function Ec(a,s){return s?a.user?.id===s?i("wishlist.you"):Object.values(a.states).find(t=>t.entity_id.startsWith("person.")&&t.attributes.user_id===s)?.attributes.friendly_name??"":""}var us=class extends k{constructor(){super(...arguments);this._sort="priority";this._editing=null;this._draft={note:"",priority:"normal",product_url:"",quantity:""};this._busy=!1;this._error=""}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_sort:{state:!0},_editing:{state:!0},_draft:{state:!0},_busy:{state:!0},_error:{state:!0}}}async run(e){this._busy=!0,this._error="";try{await e(),this._editing=null}catch(t){this._error=y(t)}finally{this._busy=!1}}sorted(e){let t=(o,d)=>d.created_at.localeCompare(o.created_at),r=o=>_(this.index.cigars.get(o.cigar_id)),n=[...e];return this._sort==="priority"?n.sort((o,d)=>Mo[o.priority]-Mo[d.priority]||t(o,d)):this._sort==="brand"?n.sort((o,d)=>r(o).localeCompare(r(d))):n.sort(t),n}render(){let e=ar(this.index).filter(n=>this.index.cigars.has(n.cigar_id)),t=this.sorted(e.filter(n=>!n.bought_on)),r=e.filter(n=>n.bought_on).sort((n,o)=>(o.bought_on??"").localeCompare(n.bought_on??""));return l`
      ${this._error?l`<div class="error-box">${this._error}</div>`:u}
      ${t.length?l`<div class="row bar">
              <span class="muted grow">${i("common.cigars",{count:t.length})}</span>
              <label class="muted sort">
                ${i("wishlist.sort")}
                <select @change=${n=>this._sort=n.target.value}>
                  <option value="priority" ?selected=${this._sort==="priority"}>${i("wishlist.sortPriority")}</option>
                  <option value="newest" ?selected=${this._sort==="newest"}>${i("wishlist.sortNewest")}</option>
                  <option value="brand" ?selected=${this._sort==="brand"}>${i("wishlist.sortBrand")}</option>
                </select>
              </label>
            </div>
            ${t.map(n=>this.renderEntry(n))}`:l`<div class="card empty">
            <h2>${i("wishlist.emptyTitle")}</h2>
            <p class="muted">${i("wishlist.emptyText")}</p>
            <button class="primary" @click=${()=>v(this,{view:"wishlist-add"})}>${i("wishlist.addCigar")}</button>
          </div>`}
      ${r.length?l`<details class="card bought">
            <summary><h3>${i("wishlist.boughtCount",{count:r.length})}</h3></summary>
            ${r.map(n=>this.renderBought(n))}
          </details>`:u}
    `}renderEntry(e){let t=this.index.cigars.get(e.cigar_id),r=ne(t),n=this.index.stock(t.id),o=this.index.reviewsOf(t.id).filter(m=>m.smoked_by===this.hass.user?.id),d=this.index.averageScore(o),c=Ec(this.hass,e.created_by),h=me(this.hass,t),p=this._editing===e.id;return l`<div class="card entry">
      <div class="row top">
        ${r?l`<vitola-photo class="thumb" .hass=${this.hass} .photoId=${r}></vitola-photo>`:l`<div class="thumb blank" aria-hidden="true"></div>`}
        <div class="grow">
          <a href="#" class="name plain" @click=${m=>(m.preventDefault(),v(this,{view:"cigar",id:t.id}))}>
            ${_(t)}
          </a>
          ${h||t.shape?l`<div class="muted">${[T("shape",t.shape),h].filter(Boolean).join(" \xB7 ")}</div>`:u}
          <div class="row wrap chips">
            ${e.priority!=="normal"?l`<span class="chip prio-${e.priority}">${e.priority==="high"?i("wishlist.priorityHigh"):i("wishlist.priorityLow")}</span>`:u}
            <span class="chip">${n?i("wishlist.inStock",{count:n}):i("wishlist.noneInStock")}</span>
            ${d!=null?l`<span class="chip">${i("wishlist.yourAverage",{score:Y(this.index.settings,d)})}</span>`:u}
            ${e.quantity?l`<span class="chip">${i("wishlist.want",{count:e.quantity})}</span>`:u}
          </div>
        </div>
      </div>
      ${e.note?l`<p class="note">${e.note}</p>`:u}
      <div class="muted small">
        ${c?i("wishlist.addedBy",{date:B(this.hass,e.created_at.slice(0,10)),who:c}):i("wishlist.added",{date:B(this.hass,e.created_at.slice(0,10))})}${e.product_url?l` · <a href=${e.product_url} target="_blank" rel="noreferrer">${i("wishlist.link")}</a>`:u}
      </div>
      <div class="row buttons">
        <button class="primary" @click=${()=>v(this,{view:"purchase",wishlistId:e.id})}>${i("wishlist.buy")}</button>
        <button ?disabled=${this._busy} @click=${()=>this.edit(e)}>${p?i("common.close"):i("common.edit")}</button>
      </div>
      ${p?this.renderEdit(e):u}
    </div>`}edit(e){if(this._editing===e.id){this._editing=null;return}this._editing=e.id,this._draft={note:e.note,priority:e.priority,product_url:e.product_url??"",quantity:e.quantity?String(e.quantity):""}}renderEdit(e){let t=this._draft,r=n=>this._draft={...t,...n};return l`<div class="drawer fields">
      <label class="field wide">
        ${i("wishlist.note")}
        <textarea
          placeholder=${i("wishlist.notePlaceholder")}
          .value=${t.note}
          @input=${n=>r({note:n.target.value})}
        ></textarea>
      </label>
      <div class="field wide">
        ${i("wishlist.priority")}
        ${F(ai,t.priority,n=>r({priority:n??"normal"}),{clearable:!1,label:n=>T("priority",n)})}
      </div>
      <label class="field wide">
        ${i("wishlist.productLink")}
        <input type="url" inputmode="url" placeholder="https://…" .value=${t.product_url} @input=${n=>r({product_url:n.target.value})} />
      </label>
      <label class="field">
        ${i("wishlist.howMany")}
        <input type="number" inputmode="numeric" min="1" .value=${t.quantity} @input=${n=>r({quantity:n.target.value})} />
      </label>
      <div class="actions wide">
        <button class="danger" ?disabled=${this._busy} @click=${()=>this.run(()=>Se.remove(this.hass,e.id))}>
          ${i("wishlist.removeFromWishlist")}
        </button>
        <button
          class="primary"
          ?disabled=${this._busy}
          @click=${()=>this.run(()=>Se.update(this.hass,e.id,{note:t.note,priority:t.priority,product_url:t.product_url.trim()||null,quantity:parseInt(t.quantity,10)||null}))}
        >
          ${i("common.save")}
        </button>
      </div>
    </div>`}renderBought(e){let t=this.index.cigars.get(e.cigar_id);return l`<div class="bought-row">
      <div class="grow">
        <a href="#" class="plain" @click=${r=>(r.preventDefault(),v(this,{view:"cigar",id:t.id}))}>${_(t)}</a>
        <div class="muted small">${i("wishlist.boughtOn",{date:B(this.hass,e.bought_on)})}${e.note?` \xB7 ${e.note}`:""}</div>
      </div>
      <button class="link" ?disabled=${this._busy} @click=${()=>this.run(()=>Se.restore(this.hass,e.id))}>${i("wishlist.putBack")}</button>
      <button
        class="link danger"
        ?disabled=${this._busy}
        @click=${()=>confirm(i("wishlist.confirmDelete",{name:_(t)}))&&this.run(()=>Se.remove(this.hass,e.id))}
      >
        ${i("common.delete")}
      </button>
    </div>`}static{this.styles=[C,w`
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
        width: 56px;
        height: 56px;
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
    `]}};x("vitola-wishlist-view",us);var be="__new__",ps=class extends k{constructor(){super(...arguments);this._cigar="";this._newCigar={};this._note="";this._priority="normal";this._url="";this._quantity="";this._useCigar=!0;this._usePicture=!1;this._reading=!1;this._linkError="";this._busy=!1;this._error="";this.save=async()=>{if(this._error="",!this._cigar)return void(this._error=i("wishlist.pickOrNew"));if(this._cigar===be&&!this._newCigar.brand?.trim())return void(this._error=i("wishlist.newNeedsBrand"));let e={note:this._note,priority:this._priority,product_url:this._url.trim()||null,quantity:parseInt(this._quantity,10)||null};this._busy=!0;try{await Se.add(this.hass,this._cigar===be?{new_cigar:this._newCigar}:{cigar_id:this._cigar},e),v(this,{view:"wishlist"},!0)}catch(t){this._error=y(t)}finally{this._busy=!1}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_cigar:{state:!0},_newCigar:{state:!0},_note:{state:!0},_priority:{state:!0},_url:{state:!0},_quantity:{state:!0},_found:{state:!0},_useCigar:{state:!0},_usePicture:{state:!0},_reading:{state:!0},_linkError:{state:!0},_busy:{state:!0},_error:{state:!0}}}connectedCallback(){super.connectedCallback(),!this._cigar&&!this.index.data.cigars.length&&(this._cigar=be)}async readLink(){let e=this._url.trim();if(!/^https?:\/\//i.test(e)){this._linkError=i("purchase.pasteHttps");return}this._reading=!0,this._linkError="",this._found=void 0;try{let t=await S.readLink(this.hass,e);this._found=t,this._useCigar=!!(t.cigar_id||t.cigar.brand)&&(this._cigar===""||this._cigar===be),this._usePicture=!1}catch(t){this._linkError=y(t)}finally{this._reading=!1}}async useFound(){let e=this._found;if(e){if(this._useCigar)if(e.cigar_id)this._cigar=e.cigar_id;else{let t={...this._newCigar};for(let[r,n]of Object.entries(e.cigar)){let o=r;n!=null&&n!==""&&(t[o]==null||t[o]==="")&&(t[o]=n)}this._cigar=be,this._newCigar=t}if(this._usePicture&&e.image_url&&this._cigar===be){this._reading=!0;try{let t=await S.linkImage(this.hass,e.image_url);this._newCigar={...this._newCigar,photo_ids:[...this._newCigar.photo_ids??[],t.id]}}catch(t){this._linkError=i("purchase.pictureFailed",{error:y(t)})}finally{this._reading=!1}}this._found=void 0}}renderFound(e){let t=e.cigar_id?this.index.cigars.get(e.cigar_id):void 0,r=e.cigar,n=!e.cigar_id&&(this._useCigar||this._cigar===be),o=(d,c,h,p=!1)=>l`<label class="tick">
      <input type="checkbox" .checked=${d&&!p} ?disabled=${p} @change=${m=>c(m.target.checked)} />
      <span>${h}</span>
    </label>`;return l`<div class="wide found">
      <div class="muted small">${i("purchase.foundOn",{domain:e.facts.domain,name:e.name||e.facts.product_name})}</div>
      ${r.brand||t?o(this._useCigar,d=>this._useCigar=d,t?l`${i("purchase.foundCigar")} <strong>${_(t)}</strong> ${i("purchase.foundAlready")}`:l`${i("purchase.foundNewCigar")} <strong>${[r.brand,r.line].filter(Boolean).join(" ")}</strong>${r.shape?`, ${T("shape",r.shape)}`:""}${r.length_mm&&r.ring_gauge?`, ${r.length_mm} mm \xD7 ${r.ring_gauge}`:""}`):l`<div class="muted small">${i("purchase.foundNoDetails")}</div>`}
      ${e.image_url?o(this._usePicture,d=>this._usePicture=d,n?i("purchase.useStorePicture"):i("purchase.useStorePictureNewOnly"),!n):u}
      <div class="row">
        <button class="link" @click=${()=>this._found=void 0}>${i("purchase.dismiss")}</button>
        <span class="grow"></span>
        <button class="primary" ?disabled=${this._reading} @click=${()=>this.useFound()}>${this._reading?i("purchase.fetchingPicture"):i("purchase.useThese")}</button>
      </div>
      <div class="muted small">${i("purchase.foundHint")}</div>
    </div>`}render(){let e=[...this.index.data.cigars].sort((r,n)=>_(r).localeCompare(_(n))),t=this._cigar&&this._cigar!==be?It(this.index,this._cigar):void 0;return l`
      <div class="card">
        <div class="fields">
          <label class="field wide">
            ${i("wishlist.productLink")}
            <input type="url" inputmode="url" placeholder=${i("purchase.linkPlaceholder")} .value=${this._url} @input=${r=>this._url=r.target.value} />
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
            <select @change=${r=>this._cigar=r.target.value}>
              <option value="" ?selected=${this._cigar===""} disabled>${i("wishlist.pickCigar")}</option>
              ${e.map(r=>l`<option value=${r.id} ?selected=${this._cigar===r.id}>
                  ${It(this.index,r.id)?i("wishlist.onWishlistOption",{name:_(r)}):_(r)}
                </option>`)}
              <option value=${be} ?selected=${this._cigar===be}>${i("wishlist.newCigar")}</option>
            </select>
          </label>
          ${t?l`<div class="wide muted small">${i("wishlist.alreadyOn")}</div>`:u}
        </div>
        ${this._cigar===be?l`<vitola-cigar-fields
              .hass=${this.hass}
              .values=${this._newCigar}
              scan
              @use-cigar=${r=>this._cigar=r.detail}
              @change=${r=>this._newCigar=r.target.values}
            ></vitola-cigar-fields>`:u}
      </div>

      <div class="card">
        <div class="fields">
          <label class="field wide">
            ${i("wishlist.note")}
            <textarea placeholder=${i("wishlist.notePlaceholder")} .value=${this._note} @input=${r=>this._note=r.target.value}></textarea>
          </label>
          <div class="field wide">
            ${i("wishlist.priority")}
            ${F(ai,this._priority,r=>this._priority=r??"normal",{clearable:!1,label:r=>T("priority",r)})}
          </div>
          <label class="field">
            ${i("wishlist.howMany")}
            <input type="number" inputmode="numeric" min="1" placeholder=${i("wishlist.optional")} .value=${this._quantity} @input=${r=>this._quantity=r.target.value} />
          </label>
        </div>
      </div>

      ${this._error?l`<div class="error-box">${this._error}</div>`:u}
      <div class="actions">
        <button @click=${()=>j(this)}>${i("common.cancel")}</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>${i("wishlist.addToWishlist")}</button>
      </div>
    `}static{this.styles=[C,w`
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
    `]}};x("vitola-wishlist-add",ps);var Ac={square:{w:1080,h:1080},story:{w:1080,h:1920}},Mc={light:{bg:"#f6f0e6",ink:"#2a1d14",soft:"#6d5848",accent:"#8a5226",accentInk:"#fff8ee",chip:"#e8dccb"},dark:{bg:"#17110e",ink:"#f4ead9",soft:"#c2ad95",accent:"#d39a5c",accentInk:"#1b130e",chip:"#2e231c"}},Rc='system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',bt='Georgia, "Times New Roman", "Noto Serif", serif',ue=(a,s=400,e=Rc)=>`${s} ${a}px ${e}`;function Ro(a,s,e){let t=[];for(let r of s.split(/\n+/)){let n=r.split(/\s+/).filter(Boolean),o="";for(let d of n){let c=o?`${o} ${d}`:d;o&&a(c)>e?(t.push(o),o=d):o=c}o&&t.push(o)}return t}function Fc(a,s,e,t){if(s.length<=e)return s;let r=s.slice(0,e),n=r[e-1].split(" ");for(;n.length>1&&a(`${n.join(" ")}\u2026`)>t;)n.pop();return r[e-1]=`${n.join(" ").replace(/[\s,;:.–—-]+$/,"")}\u2026`,r}function Nt(a,s,e,t,r){let n=d=>a.measureText(d).width;for(let d=r.max;d>=r.min;d-=2){a.font=ue(d,r.weight,r.family);let c=Ro(n,s,e);if(c.length<=t&&c.every(h=>n(h)<=e))return{size:d,lines:c}}a.font=ue(r.min,r.weight,r.family);let o=Fc(n,Ro(n,s,e),t,e);return o=o.map(d=>{if(n(d)<=e)return d;let c=d;for(;c.length>1&&n(`${c}\u2026`)>e;)c=c.slice(0,-1);return`${c}\u2026`}),{size:r.min,lines:o}}function Nc(a,s,e,t,r,n){let o=Math.max(r/s.width,n/s.height),d=r/o,c=n/o;a.drawImage(s,(s.width-d)/2,(s.height-c)/2,d,c,e,t,r,n)}function Fo(a,s,e,t,r,n){a.beginPath(),a.moveTo(s+n,e),a.arcTo(s+t,e,s+t,e+r,n),a.arcTo(s+t,e+r,s,e+r,n),a.arcTo(s,e+r,s,e,n),a.arcTo(s,e,s+t,e,n),a.closePath()}function No(a,s,e,t){let{w:r,h:n}=Ac[e];a.width=r,a.height=n;let o=a.getContext("2d"),d=Mc[t],c=e==="story",h=c?84:64,p=r-h*2,m=!c&&!!s.photo;o.fillStyle=d.bg,o.fillRect(0,0,r,n),o.textBaseline="alphabetic";let f=h;if(s.photo){let P=c?820:360;Nc(o,s.photo,0,0,r,P);let N=o.createLinearGradient(0,P-160,0,P);N.addColorStop(0,Oc(d.bg,0)),N.addColorStop(1,d.bg),o.fillStyle=N,o.fillRect(0,P-160,r,160),f=P+(c?20:4)}else c&&(f=220);let g=c?120:84,b=n-g,E=s.score?c?210:176:0,I=p-(E?E+28:0),L=Nt(o,s.name,I,c?4:m?2:3,{max:c?88:s.photo?64:76,min:c?48:38,weight:600,family:bt}),A=f;o.fillStyle=d.ink,o.font=ue(L.size,600,bt);let $=Math.round(L.size*1.14);for(let P of L.lines)f+=$,o.fillText(P,h,f-Math.round(L.size*.22));f+=6;let R=0;if(E){let P=r-h-E,N=A+4,K=c?190:160;o.fillStyle=d.accent,Fo(o,P,N,E,K,28),o.fill(),o.fillStyle=d.accentInk,o.textAlign="center";let D=Nt(o,s.score,E-24,1,{max:c?104:88,min:40,weight:700});o.font=ue(D.size,700),o.fillText(s.score,P+E/2,N+K*.6),o.font=ue(c?30:26,500),o.fillText(s.scale,P+E/2,N+K*.6+(c?50:42)),o.textAlign="left",s.scoreNote&&(o.fillStyle=d.soft,o.textAlign="center",o.font=ue(c?26:22,400),o.fillText(s.scoreNote,P+E/2,N+K+(c?38:32)),o.textAlign="left"),R=N+K+(s.scoreNote?c?50:42:0)}let O=c?34:28,V=(P,N,K,D=400,W=1)=>{if(!P)return;let ye=f+N<R?I:p,Ee=Nt(o,P,ye,W,{max:N,min:Math.round(N*.8),weight:D});o.fillStyle=K,o.font=ue(Ee.size,D);for(let zo of Ee.lines)f+=Math.round(Ee.size*1.3),o.fillText(zo,h,f)};V(s.specs,O,d.soft,400,2);for(let P of s.meta)V(P,O,d.soft,400,1);if(f=Math.max(f,R),f+=c?28:18,s.flavors.length){let P=c?32:26,N=Math.round(P*1.7),K=12;o.font=ue(P,500);let D=h,W=0;for(let ye of s.flavors){let Ee=Math.min(o.measureText(ye).width+P*1.2,p);if(D>h&&D+Ee>h+p&&(W++,D=h,W>=(m?1:2)))break;o.fillStyle=d.chip,Fo(o,D,f+W*(N+K),Ee,N,N/2),o.fill(),o.fillStyle=d.ink,o.fillText(ye,D+P*.6,f+W*(N+K)+N*.68,Ee-P*1.2),D+=Ee+K}f+=(Math.min(W,m?0:1)+1)*(N+K)+(c?20:10)}let H=c?32:26,M=s.pairing?Math.round(H*1.4)+12:0;if(s.summary){let P=c?42:32,N=1.38,K=b-M-f-10;o.font=ue(P,400,bt);let D=Math.max(0,Math.floor(K/(P*N)));if(D>0){let W=Nt(o,s.summary,p,D,{max:P,min:P,family:bt});o.fillStyle=d.ink,o.font=ue(W.size,400,bt);for(let ye of W.lines)f+=Math.round(W.size*N),o.fillText(ye,h,f)}}if(s.pairing){f=b-12;let P=Nt(o,i("share.pairing",{drink:s.pairing}),p,1,{max:H,min:Math.round(H*.8),weight:500});o.fillStyle=d.soft,o.font=ue(P.size,500),o.fillText(P.lines[0],h,f)}o.fillStyle=d.accent,o.fillRect(h,n-g+(c?34:24),56,4),o.font=ue(c?34:28,600,bt),o.fillStyle=d.soft,o.textAlign="right",o.fillText("Vitola",r-h,n-(c?52:34)),o.textAlign="left"}function Oc(a,s){let e=parseInt(a.slice(1),16);return`rgba(${e>>16&255},${e>>8&255},${e&255},${s})`}var Oo=a=>new Promise((s,e)=>a.toBlob(t=>t?s(t):e(new Error(i("share.imageFailed"))),"image/jpeg",.92));function Do(a,s){return`vitola-${[a.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,61).replace(/-[^-]*$|-$/,(t,r,n)=>n.length>60?"":t),s].filter(Boolean).join("-")}.jpg`}var Bo=["square","story"],jo=["light","dark"],Dc={square:"share.shapeSquare",story:"share.shapeStory"},Bc={light:"share.styleLight",dark:"share.styleDark"},Vo="vitola.share",jc={partlycloudy:"share.weatherPartlycloudy","clear-night":"share.weatherClearNight","lightning-rainy":"share.weatherLightningRainy","snowy-rainy":"share.weatherSnowyRainy",windy:"share.weatherWindy","windy-variant":"share.weatherWindyVariant"},ms=new Map;function Vc(a,s){let e=ms.get(s);return e||(e=mt(a,s,"full").then(async t=>{let r=await fetch(t,{credentials:"same-origin"});if(!r.ok)throw new Error(r.statusText);let n=await r.blob();if("createImageBitmap"in window)return createImageBitmap(n);let o=new Image;return o.src=URL.createObjectURL(n),await o.decode(),o}),e.catch(()=>ms.delete(s)),ms.set(s,e)),e}function Wo(a,s=6){let e=new Map;for(let t of a)for(let r of pe)for(let n of t.thirds[r]?.flavors??[])e.set(n.tag,(e.get(n.tag)??0)+n.intensity);return[...e.entries()].sort((t,r)=>r[1]-t[1]||t[0].localeCompare(r[0])).slice(0,s).map(([t])=>t)}var gs=class extends k{constructor(){super(...arguments);this._shape="square";this._style="light";this._place=!1;this._conditions=!1;this._smoker=!1;this._url="";this._busy=!1;this._note="";this._error="";this._token=0;this._canvas=document.createElement("canvas");this._drawn="";this._for=""}static{this.properties={hass:{attribute:!1},index:{attribute:!1},reviewId:{attribute:!1},cigarId:{attribute:!1},_shape:{state:!0},_style:{state:!0},_photo:{state:!0},_place:{state:!0},_conditions:{state:!0},_smoker:{state:!0},_url:{state:!0},_file:{state:!0},_busy:{state:!0},_note:{state:!0},_error:{state:!0}}}connectedCallback(){super.connectedCallback();try{let e=JSON.parse(localStorage.getItem(Vo)??"{}");Bo.includes(e.shape)&&(this._shape=e.shape),jo.includes(e.style)&&(this._style=e.style)}catch{}}disconnectedCallback(){super.disconnectedCallback(),this._url&&URL.revokeObjectURL(this._url),this._url="",this._drawn=""}get review(){return this.reviewId?this.index.reviews.get(this.reviewId):void 0}get cigar(){let e=this.review?.cigar_id??this.cigarId;return e?this.index.cigars.get(e):void 0}photoChoices(){let e=this.cigar,t=[...this.review?.photo_ids??[],...e?.photo_ids??[],e?.band_photo_id];return[...new Set(t.filter(r=>!!r&&this.index.photos.has(r)))]}smokerName(e){let t=e.smoked_by??e.created_by;if(!t)return null;let r=Object.values(this.hass.states).find(n=>n.entity_id.startsWith("person.")&&n.attributes.user_id===t);return r?.attributes.friendly_name?String(r.attributes.friendly_name):this.hass.user?.id===t?this.hass.user.name:null}conditionsText(e){let t=e.conditions??{},r=t.condition?jc[String(t.condition.value)]:void 0;return[t.condition&&(r?i(r):ge("condition",t.condition)),t.temperature&&ge("temperature",t.temperature)].filter(Boolean).join(", ")}scale(){let e=Number(this.index.settings.score_scale);return{scale:e===5?"\u2605 / 5":`/ ${e}`,score:t=>t==null?"":String(Z(t*e/100,e===100?0:1))}}content(e){let t=this.cigar,{scale:r,score:n}=this.scale(),o=t?[me(this.hass,t),[T("shape",t.shape),t.box_pressed?i("common.boxPressed"):""].filter(Boolean).join(", ")].filter(Boolean).join(" \xB7 "):"",d=this.review;if(d){let m=this._place&&d.place_id?this.index.places.get(d.place_id)?.name??"":"",f=this._smoker?this.smokerName(d):null;return{name:_(t),specs:o,score:n(d.score),scale:r,scoreNote:"",meta:[[B(this.hass,d.started_at.slice(0,10)),m].filter(Boolean).join(" \xB7 "),[this._conditions?this.conditionsText(d):"",f?i("share.smokedBy",{name:f}):""].filter(Boolean).join(" \xB7 ")].filter(Boolean),flavors:Wo([d]).map(ce),summary:d.summary.trim(),pairing:d.pairing_drink.trim(),photo:e}}if(!t)return null;let c=this.index.reviewsOf(t.id),h=this.index.averageScore(c),p=c.filter(m=>m.score!=null).length;return{name:_(t),specs:o,score:n(h),scale:r,scoreNote:p?i("share.averageOf",{count:p}):"",meta:[[t.wrapper,t.country_of_origin,t.strength?i("share.strength",{strength:T("strength",t.strength)}):""].filter(Boolean).join(" \xB7 ")].filter(Boolean),flavors:Wo(c).map(ce),summary:"",pairing:"",photo:e}}willUpdate(){let e=`${this.reviewId??""}|${this.cigarId??""}`;e!==this._for&&(this._for=e,this._place=this._conditions=this._smoker=!1,this._photo=void 0,this._note=""),this._photo===void 0&&this.index&&(this._photo=this.photoChoices()[0]??"")}updated(){let e=JSON.stringify([this.reviewId,this.cigarId,this._shape,this._style,this._photo,this._place,this._conditions,this._smoker,this.review?.updated_at,this.cigar?.updated_at,this.index.settings.score_scale]);e!==this._drawn&&(this._drawn=e,this.redraw())}async redraw(){let e=++this._token;this._busy=!0,this._note="";let t=null;if(this._photo)try{t=await Vc(this.hass,this._photo)}catch{this._note=i("share.photoFailed")}if(e!==this._token)return;let r=this.content(t);if(r)try{No(this._canvas,r,this._shape,this._style);let n=await Oo(this._canvas);if(e!==this._token)return;let o=this.review?.started_at.slice(0,10)??"";this._url&&URL.revokeObjectURL(this._url),this._file=new File([n],Do(r.name,o),{type:n.type}),this._url=URL.createObjectURL(n),this._error=""}catch(n){this._error=y(n)}finally{e===this._token&&(this._busy=!1)}}remember(e){e.shape&&(this._shape=e.shape),e.style&&(this._style=e.style),localStorage.setItem(Vo,JSON.stringify({shape:this._shape,style:this._style}))}get canShare(){try{return!!this._file&&typeof navigator.share=="function"&&!!navigator.canShare?.({files:[this._file]})}catch{return!1}}async share(){if(this._file)try{await navigator.share({files:[this._file]})}catch(e){e?.name!=="AbortError"&&(this._error=i("share.shareFailed",{error:y(e)}))}}render(){let e=this.review;if(!this.cigar)return l`<div class="card">${i(this.reviewId?"share.reviewDeleted":"share.cigarDeleted")}</div>`;let t=this.photoChoices(),r=e?.place_id?this.index.places.get(e.place_id):void 0,n=e?this.conditionsText(e):"",o=e?this.smokerName(e):null,d=(c,h,p,m)=>l`<label class="check"><input type="checkbox" .checked=${c} @change=${f=>h(f.target.checked)} />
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
        ${F(Bo,this._shape,c=>c&&this.remember({shape:c}),{clearable:!1,label:c=>i(Dc[c])})}
        <h3>${i("share.style")}</h3>
        ${F(jo,this._style,c=>c&&this.remember({style:c}),{clearable:!1,label:c=>i(Bc[c])})}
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
            ${r?d(this._place,c=>this._place=c,i("share.where"),`(${r.name})`):u}
            ${n?d(this._conditions,c=>this._conditions=c,i("share.weather"),`(${n})`):u}
            ${o?d(this._smoker,c=>this._smoker=c,i("share.smoker"),`(${o})`):u}
            ${!r&&!n&&!o?l`<p class="muted">${i("share.nothingToAdd")}</p>`:u}
            <p class="muted">
              ${i("share.never")}
            </p>
          </div>`:u}
    `}static{this.styles=[C,w`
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
    `]}};x("vitola-share-view",gs);var fs=class extends k{constructor(){super(...arguments);this.narrow=!1;this._error="";this._awaited=new Map}static{this.properties={hass:{attribute:!1},narrow:{type:Boolean},route:{attribute:!1},_index:{state:!0},_error:{state:!0}}}connectedCallback(){super.connectedCallback(),this.hass&&this.start()}disconnectedCallback(){super.disconnectedCallback(),this._unsub?.then(e=>e()).catch(()=>{}),this._unsub=void 0}willUpdate(e){e.has("hass")&&xi(this.hass)}updated(e){e.has("hass")&&this.hass&&!this._unsub&&this.start()}start(){this._unsub||(this._unsub=S.subscribe(this.hass,()=>this.scheduleReload()),this._unsub.catch(e=>this._error=y(e)),this.load())}scheduleReload(){window.clearTimeout(this._reloadTimer),this._reloadTimer=window.setTimeout(()=>this.load(),150)}async load(){try{this._index=new Jt(await S.data(this.hass)),this._error=""}catch(e){this._error=y(e)}}get current(){return va(this.route?.path??"")}heading(e){switch(e.view){case"humidors":return"Vitola";case"cigar":return _(this._index?.cigars.get(e.id));case"purchase":return i("panel.addPurchase");case"purchase-edit":return i("panel.editPurchase");case"humidor-form":return e.id?i("panel.editHumidor"):i("panel.addHumidor");case"cigar-form":return i("panel.editCigar");case"climate":return i("panel.climate");case"journal":case"stats":case"wishlist":return"Vitola";case"wishlist-add":return i("panel.addToWishlist");case"settings":return i("panel.settings");case"import":return i("panel.import");case"place-form":return e.id?i("panel.editPlace"):i("panel.addPlace");case"review":{let t=this._index?.reviews.get(e.id);return t?_(this._index?.cigars.get(t.cigar_id)):i("panel.review")}case"review-form":return e.id?i("panel.editReview"):i("panel.logSmoke");case"pick":return i("panel.pick");case"smoke":{let t=this._index?.data.sessions.find(r=>r.id===e.id);return t?_(this._index?.cigars.get(t.cigar_id)):i("panel.smoke")}case"print":return i("panel.print");case"share":return i("panel.share");case"humidor":return this._index?.humidors.get(e.id)?.name??i("panel.humidor");case"box":return e.smoke&&this._index&&oi(this._index,e.id)?i("panel.logSmoke"):i("panel.box");case"labels":return i("panel.labels");case"count":return i("panel.count");case"count-history":return i("panel.countHistory");case"gathering":{let t=this._index&&X(this._index,e.id);return t?ve(this.hass,this._index,t):i("panel.gathering")}case"gathering-form":return i("panel.editGathering")}}render(){let e=this.current,t=e.view==="humidors"||e.view==="journal"||e.view==="wishlist"||e.view==="stats";return l`
      <header>
        ${t?l`<ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>`:l`<button class="icon" aria-label=${i("common.back")} @click=${()=>j(this)}>
              <svg viewBox="0 0 24 24"><path d="M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z" /></svg>
            </button>`}
        <h1>${this.heading(e)}</h1>
        ${t?l`<button class="icon" aria-label=${i("nav.settings")} @click=${()=>v(this,{view:"settings"})}>
              <svg viewBox="0 0 24 24"><path d="M12,15.5A3.5,3.5 0 0,1 8.5,12A3.5,3.5 0 0,1 12,8.5A3.5,3.5 0 0,1 15.5,12A3.5,3.5 0 0,1 12,15.5M19.43,12.97C19.47,12.65 19.5,12.33 19.5,12C19.5,11.67 19.47,11.34 19.43,11L21.54,9.37C21.73,9.22 21.78,8.95 21.66,8.73L19.66,5.27C19.54,5.05 19.27,4.96 19.05,5.05L16.56,6.05C16.04,5.66 15.5,5.32 14.87,5.07L14.5,2.42C14.46,2.18 14.25,2 14,2H10C9.75,2 9.54,2.18 9.5,2.42L9.13,5.07C8.5,5.32 7.96,5.66 7.44,6.05L4.95,5.05C4.73,4.96 4.46,5.05 4.34,5.27L2.34,8.73C2.21,8.95 2.27,9.22 2.46,9.37L4.57,11C4.53,11.34 4.5,11.67 4.5,12C4.5,12.33 4.53,12.65 4.57,12.97L2.46,14.63C2.27,14.78 2.21,15.05 2.34,15.27L4.34,18.73C4.46,18.95 4.73,19.03 4.95,18.95L7.44,17.94C7.96,18.34 8.5,18.68 9.13,18.93L9.5,21.58C9.54,21.82 9.75,22 10,22H14C14.25,22 14.46,21.82 14.5,21.58L14.87,18.93C15.5,18.67 16.04,18.34 16.56,17.94L19.05,18.95C19.27,19.03 19.54,18.95 19.66,18.73L21.66,15.27C21.78,15.05 21.73,14.78 21.54,14.63L19.43,12.97Z" /></svg>
            </button>`:u}
      </header>
      ${t?l`<nav class="tabs" role="tablist">
            <button role="tab" aria-selected=${e.view==="humidors"?"true":"false"} @click=${()=>v(this,{view:"humidors"},!0)}>${i("nav.humidors")}</button>
            <button role="tab" aria-selected=${e.view==="journal"?"true":"false"} @click=${()=>v(this,{view:"journal"},!0)}>${i("nav.journal")}</button>
            <button role="tab" aria-selected=${e.view==="wishlist"?"true":"false"} @click=${()=>v(this,{view:"wishlist"},!0)}>${i("nav.wishlist")}</button>
            <button role="tab" aria-selected=${e.view==="stats"?"true":"false"} @click=${()=>v(this,{view:"stats"},!0)}>${i("nav.stats")}</button>
          </nav>`:u}
      <main>
        ${this._error?l`<div class="error-box">${this._error}</div>`:u}
        ${this.renderSmokeBar(e)}
        ${this._index?this.renderView(e,this._index):this._error?u:l`<p class="muted">${i("common.loading")}</p>`}
      </main>
      ${this.renderFab(e)}
    `}renderSmokeBar(e){let t=this._index;if(!t)return u;let r=t.sessionsFor(this.hass.user?.id).filter(n=>e.view!=="smoke"||n.id!==e.id);return r.length?l`<vitola-smoke-bar .hass=${this.hass} .index=${t} .sessions=${r}></vitola-smoke-bar>`:u}renderFab(e){let t=this._index;if(!t)return u;let r=l`<svg viewBox="0 0 24 24"><path d="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z" /></svg>`;return e.view==="humidors"&&t.data.humidors.length?l`<button class="fab primary" @click=${()=>v(this,{view:"purchase"})}>${r} ${i("panel.addPurchase")}</button>`:e.view==="journal"&&t.data.reviews.length?l`<button class="fab primary" @click=${()=>v(this,{view:"review-form"})}>${r} ${i("panel.logSmoke")}</button>`:e.view==="wishlist"&&t.data.wishlist?.some(n=>!n.bought_on)?l`<button class="fab primary" @click=${()=>v(this,{view:"wishlist-add"})}>${r} ${i("panel.addCigar")}</button>`:u}arriving(e,t){if(t)return this._awaited.delete(e),!1;let r=this._awaited.get(e)??Date.now();return this._awaited.has(e)||(this._awaited.set(e,r),window.setTimeout(()=>this.requestUpdate(),3e3)),Date.now()-r<3e3}renderView(e,t){let r=l`<p class="muted">${i("common.loading")}</p>`;if(e.view==="smoke"&&this.arriving(`s:${e.id}`,t.data.sessions.some(n=>n.id===e.id)))return r;if(e.view==="review-form"&&e.id){let n=t.reviews.has(e.id);if(this.arriving(`r:${e.id}`,n))return r;if(!n)return l`<div class="card">${i("panel.reviewDeleted")}</div>`}switch(e.view==="box"&&e.smoke||(this._boxSmoke=void 0),e.view){case"humidors":return l`<vitola-humidors-view .hass=${this.hass} .index=${t}></vitola-humidors-view>`;case"cigar":return l`<vitola-cigar-view .hass=${this.hass} .index=${t} .cigarId=${e.id}></vitola-cigar-view>`;case"purchase":return l`<vitola-purchase-form
          .hass=${this.hass}
          .index=${t}
          .cigarId=${e.cigarId}
          .humidorId=${e.humidorId}
          .wishlistId=${e.wishlistId}
        ></vitola-purchase-form>`;case"purchase-edit":return l`<vitola-purchase-edit-form .hass=${this.hass} .index=${t} .purchaseId=${e.id}></vitola-purchase-edit-form>`;case"humidor-form":return l`<vitola-humidor-form .hass=${this.hass} .index=${t} .humidorId=${e.id}></vitola-humidor-form>`;case"cigar-form":return l`<vitola-cigar-form .hass=${this.hass} .index=${t} .cigarId=${e.id}></vitola-cigar-form>`;case"climate":return l`<vitola-climate-view .hass=${this.hass} .index=${t} .humidorId=${e.id}></vitola-climate-view>`;case"journal":return l`<vitola-journal-view .hass=${this.hass} .index=${t}></vitola-journal-view>`;case"stats":return l`<vitola-stats-view .hass=${this.hass} .index=${t}></vitola-stats-view>`;case"wishlist":return l`<vitola-wishlist-view .hass=${this.hass} .index=${t}></vitola-wishlist-view>`;case"wishlist-add":return l`<vitola-wishlist-add .hass=${this.hass} .index=${t}></vitola-wishlist-add>`;case"import":return l`<vitola-import-view .hass=${this.hass} .index=${t}></vitola-import-view>`;case"settings":return l`<vitola-settings-view .hass=${this.hass} .index=${t}></vitola-settings-view>`;case"place-form":return l`<vitola-place-form .hass=${this.hass} .index=${t} .placeId=${e.id}></vitola-place-form>`;case"pick":return l`<vitola-pick-view .hass=${this.hass} .index=${t}></vitola-pick-view>`;case"print":return l`<vitola-print-view .hass=${this.hass} .index=${t}></vitola-print-view>`;case"share":return l`<vitola-share-view .hass=${this.hass} .index=${t} .reviewId=${e.reviewId} .cigarId=${e.cigarId}></vitola-share-view>`;case"count":return l`<vitola-count-view .hass=${this.hass} .index=${t} .countId=${e.id}></vitola-count-view>`;case"count-history":return l`<vitola-count-history .hass=${this.hass} .index=${t} .humidorId=${e.humidorId}></vitola-count-history>`;case"review":return l`<vitola-review-view .hass=${this.hass} .index=${t} .reviewId=${e.id}></vitola-review-view>`;case"smoke":return Tt(e.id,l`<vitola-smoke-view .hass=${this.hass} .index=${t} .sessionId=${e.id}></vitola-smoke-view>`);case"humidor":return l`<vitola-humidors-view .hass=${this.hass} .index=${t} .humidorId=${e.id} .shelf=${e.shelf}></vitola-humidors-view>`;case"box":{let n=this.route?.path??"";e.smoke&&this._boxSmoke?.path!==n&&(this._boxSmoke={path:n,holdingId:oi(t,e.id)?.id});let o=e.smoke?this._boxSmoke?.holdingId:void 0;return o?Tt(this.route?.path??"",l`<vitola-review-form .hass=${this.hass} .index=${t} .route=${{view:"review-form",holdingId:o}}></vitola-review-form>`):l`<vitola-box-view .hass=${this.hass} .index=${t} .purchaseId=${e.id} ?smoke=${!!e.smoke}></vitola-box-view>`}case"labels":return l`<vitola-labels-view .hass=${this.hass} .index=${t} .humidorId=${e.humidorId}></vitola-labels-view>`;case"gathering":return l`<vitola-gathering-view .hass=${this.hass} .index=${t} .gatheringId=${e.id}></vitola-gathering-view>`;case"gathering-form":return Tt(this.route?.path??"",l`<vitola-gathering-form .hass=${this.hass} .index=${t} .gatheringId=${e.id}></vitola-gathering-form>`);case"review-form":return Tt(this.route?.path??"",l`<vitola-review-form .hass=${this.hass} .index=${t} .route=${e}></vitola-review-form>`)}}static{this.styles=[C,w`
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
    `]}};x("vitola-panel",fs);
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
