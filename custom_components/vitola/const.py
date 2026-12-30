"""Constants for Vitola."""

from __future__ import annotations

from typing import Final

DOMAIN: Final = "vitola"
NAME: Final = "Vitola"

# Storage: one JSON file at .storage/vitola.data (SPEC §3).
STORAGE_KEY: Final = "vitola.data"
STORAGE_VERSION: Final = 1
STORAGE_MINOR_VERSION: Final = 4

# Record collections kept in the store (SPEC §4). Each is a dict keyed by UUID.
COLLECTIONS: Final = (
    "humidors",
    "places",
    "stores",
    "cigars",
    "purchases",
    "holdings",
    "reviews",
    "photos",
    "imports",  # one entry per import, so it can be undone (SPEC §8a)
    "sessions",  # live smoke sessions still burning, one per user (SPEC §9d)
    "wishlist",  # cigars to try or buy again (SPEC §4, §9e)
    "counts",  # stock counts, open and finished (SPEC §4b)
    "gatherings",  # smoking with others (SPEC §4c)
    "guests",  # remembered guest names, names only (SPEC §4c)
    "supplies",  # packs, beads, butane and other consumables (SPEC §4d)
    "drinks",  # the household's drinks and each one's kind (SPEC §13.3)
)

# Sidebar panel (SPEC §2, §9).
PANEL_URL_PATH: Final = "vitola"
PANEL_TITLE: Final = "Vitola"
PANEL_ICON: Final = "mdi:cigar"
PANEL_COMPONENT: Final = "vitola-panel"
PANEL_STATIC_URL: Final = "/vitola_static"
PANEL_FILENAME: Final = "vitola-panel.js"
CARD_FILENAME: Final = "vitola-card.js"
