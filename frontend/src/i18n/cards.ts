// The dashboard cards' texts: only the English areas the cards use, so their bundle stays small. Other
// languages are fetched. Import first.
// Elements defined in both bundles (vitola-photos, vitola-photo) may come from this one, so their areas are here too.

import { drink, exceptions, guest, photo, picker } from "./backend/en.ts";
import aging from "./en/aging.ts";
import card from "./en/card.ts";
import common from "./en/common.ts";
import door from "./en/door.ts";
import enums from "./en/enum.ts";
import flavor from "./en/flavor.ts";
import guestMenu from "./en/guestMenu.ts";
import humidors from "./en/humidors.ts";
import pace from "./en/pace.ts";
import panel from "./en/panel.ts";
import pause from "./en/pause.ts";
import photos from "./en/photos.ts";
import { loadWith, setLanguageCode } from "./index.ts";
import type { CARD_AREAS, CARD_SECTIONS } from "./languages.ts";
import { filesOf, Loader } from "./load.ts";
import { register } from "./store.ts";
import type { Area } from "./types.ts";

// `satisfies`: the same lists the other languages' card files are built from.
register("en", {
  areas: { aging, card, common, door, enum: enums, flavor, guestMenu, humidors, pace, panel, pause, photos } satisfies Record<(typeof CARD_AREAS)[number], Area>,
  exceptions,
  strings: { drink, guest, photo, picker } satisfies Record<(typeof CARD_SECTIONS)[number], Record<string, string>>,
});
loadWith(new Loader(filesOf("card")));

// The card picker reads our cards' names at once, with no way to wait. So fetch the language as soon as
// Home Assistant puts the user's on the page.
const root = document.documentElement;
const follow = () => void setLanguageCode(root.lang);
new MutationObserver(follow).observe(root, { attributeFilter: ["lang"] });
follow();
