// The dashboard cards' languages: only the areas the cards use, so their bundle stays small. Import first.
// Elements defined in both bundles (vitola-photos, vitola-photo) may come from this one, so their areas are here too.

import { exceptions_en, exceptions_sv, strings_en_photo, strings_en_picker, strings_sv_photo, strings_sv_picker } from "./backend.ts";
import aging from "./en/aging.ts";
import card from "./en/card.ts";
import common from "./en/common.ts";
import door from "./en/door.ts";
import enums from "./en/enum.ts";
import flavor from "./en/flavor.ts";
import humidors from "./en/humidors.ts";
import pace from "./en/pace.ts";
import panel from "./en/panel.ts";
import photos from "./en/photos.ts";
import { register } from "./index.ts";
import { registerBackend } from "./messages.ts";
import svAging from "./sv/aging.ts";
import svCard from "./sv/card.ts";
import svCommon from "./sv/common.ts";
import svDoor from "./sv/door.ts";
import svEnums from "./sv/enum.ts";
import svFlavor from "./sv/flavor.ts";
import svHumidors from "./sv/humidors.ts";
import svPace from "./sv/pace.ts";
import svPanel from "./sv/panel.ts";
import svPhotos from "./sv/photos.ts";
import type { Area } from "./types.ts";

register("en", { aging, card, common, door, enum: enums, flavor, humidors, pace, panel, photos });
register("sv", { aging: svAging, card: svCard, common: svCommon, door: svDoor, enum: svEnums, flavor: svFlavor, humidors: svHumidors, pace: svPace, panel: svPanel, photos: svPhotos } as Record<string, Area>);
registerBackend("en", exceptions_en, { picker: strings_en_picker, photo: strings_en_photo });
registerBackend("sv", exceptions_sv, { picker: strings_sv_picker, photo: strings_sv_photo });
