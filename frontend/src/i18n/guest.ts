// The guest page's texts: its two areas in every language, since the page fetches nothing (SPEC §13.6). Import first.
// Drinks' names come with the data. UK English has nothing of its own here and falls back to English.

import guest_en from "./en/guest.ts";
import menu_en from "./en/guestMenu.ts";
import guest_sv from "./sv/guest.ts";
import menu_sv from "./sv/guestMenu.ts";
import guest_es from "./es/guest.ts";
import menu_es from "./es/guestMenu.ts";
import guest_de from "./de/guest.ts";
import menu_de from "./de/guestMenu.ts";
import guest_fr from "./fr/guest.ts";
import menu_fr from "./fr/guestMenu.ts";
import guest_nl from "./nl/guest.ts";
import menu_nl from "./nl/guestMenu.ts";
import guest_it from "./it/guest.ts";
import menu_it from "./it/guestMenu.ts";
import { register } from "./store.ts";
import type { Area } from "./types.ts";

const add = (lang: string, guest: Area, guestMenu: Area) => register(lang, { areas: { guest, guestMenu }, exceptions: {}, strings: {} });
add("en", guest_en, menu_en);
add("sv", guest_sv, menu_sv);
add("es", guest_es, menu_es);
add("de", guest_de, menu_de);
add("fr", guest_fr, menu_fr);
add("nl", guest_nl, menu_nl);
add("it", guest_it, menu_it);
