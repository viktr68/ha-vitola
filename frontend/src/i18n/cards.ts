// The dashboard cards' languages: only the areas the cards use, so their bundle stays small. Import first.
// Elements defined in both bundles (vitola-photos, vitola-photo) may come from this one, so their areas are here too.

import { exceptions_en, exceptions_es, exceptions_sv, strings_en_photo, strings_en_picker, strings_es_photo, strings_es_picker, strings_sv_photo, strings_sv_picker } from "./backend.ts";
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
import esAging from "./es/aging.ts";
import esCard from "./es/card.ts";
import esCommon from "./es/common.ts";
import esDoor from "./es/door.ts";
import esEnums from "./es/enum.ts";
import esFlavor from "./es/flavor.ts";
import esHumidors from "./es/humidors.ts";
import esPace from "./es/pace.ts";
import esPanel from "./es/panel.ts";
import esPhotos from "./es/photos.ts";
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
register("es", { aging: esAging, card: esCard, common: esCommon, door: esDoor, enum: esEnums, flavor: esFlavor, humidors: esHumidors, pace: esPace, panel: esPanel, photos: esPhotos } as Record<string, Area>);
registerBackend("en", exceptions_en, { picker: strings_en_picker, photo: strings_en_photo });
registerBackend("sv", exceptions_sv, { picker: strings_sv_picker, photo: strings_sv_photo });
registerBackend("es", exceptions_es, { picker: strings_es_picker, photo: strings_es_photo });
