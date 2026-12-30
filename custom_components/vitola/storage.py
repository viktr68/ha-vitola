"""Vitola's data store: one schema-versioned JSON file (SPEC §3)."""

from __future__ import annotations

from typing import Any
import uuid

from homeassistant.core import HomeAssistant
from homeassistant.helpers.storage import Store
from homeassistant.util import dt as dt_util

from .const import COLLECTIONS, STORAGE_KEY, STORAGE_MINOR_VERSION, STORAGE_VERSION
from .messages import languages, render

# The minor version that added stock counts (SPEC §4b). Other features may take
# the same number on their branches; renumber here when merging.
STOCK_COUNT_MINOR = 4
# The step that added gatherings (SPEC §4c). Part of the single 1.3 -> 1.4 step.
GATHERINGS_MINOR = 4
# The step that added the guest page (SPEC §13.6).
GUEST_PAGE_MINOR = 5

SAVE_DELAY = 2  # seconds; batches bursts of edits into one write


def _now() -> str:
    return dt_util.utcnow().isoformat()


DEFAULT_PLACES = (("places.home_indoor", "indoor"), ("places.home_outdoor", "outdoor"))


def default_place_names(setting: str) -> set[str]:
    """A default place's name in every language Vitola has (a restore checks against these)."""
    key = next(k for k, s in DEFAULT_PLACES if s == setting)
    return {render(key, lang) for lang in languages()}


def _default_places(language: str | None = "en") -> dict[str, dict[str, Any]]:
    """The two places every install starts with (SPEC §4, Place), named in the server's language."""
    places: dict[str, dict[str, Any]] = {}
    for key, setting in DEFAULT_PLACES:
        name = render(key, language)
        place_id = uuid.uuid4().hex
        places[place_id] = {
            "id": place_id,
            "name": name,
            "setting": setting,
            "is_home": True,
            "latitude": None,
            "longitude": None,
            "temperature_entity": None,
            "humidity_entity": None,
            "notes": "",
            "created_at": _now(),
            "updated_at": _now(),
            "created_by": None,
        }
    return places


def empty_data(language: str | None = "en") -> dict[str, Any]:
    """Return the shape of a fresh store."""
    data: dict[str, Any] = {name: {} for name in COLLECTIONS}
    data["places"] = _default_places(language)
    data["settings"] = {}
    data["guest_page"] = None
    return data


def migrate_stock_count(data: dict[str, Any]) -> None:
    """Add write-offs to every purchase; `counts` comes from the setdefault (SPEC §4b)."""
    for purchase in data["purchases"].values():
        purchase.setdefault("written_off_count", 0)
        purchase.setdefault("written_off", [])


def repair_purchase_photos(data: dict[str, Any]) -> None:
    """Before 0.8.0 a new purchase's receipt and box photos were never attached
    to it, so the clean-up of unattached uploads deleted them a day later and
    left the link. Attach the ones still there; clear the links to the rest."""
    photos = data.get("photos", {})
    for purchase in data["purchases"].values():
        kept = []
        for photo_id in [purchase.get("receipt_photo_id"), *purchase.get("box_photo_ids", [])]:
            photo = photos.get(photo_id) if photo_id else None
            if photo is not None and photo.get("parent_id") in (None, purchase["id"]):
                photo["parent_collection"], photo["parent_id"] = "purchases", purchase["id"]
                kept.append(photo_id)
        if purchase.get("receipt_photo_id") not in kept:
            purchase["receipt_photo_id"] = None
        purchase["box_photo_ids"] = [p for p in purchase.get("box_photo_ids", []) if p in kept]


def migrate_gatherings(data: dict[str, Any]) -> None:
    """1.3 -> 1.4: gatherings and guests (collections, added by the setdefault
    in the migration), and every review gets an empty `gathering_id`."""
    data.setdefault("gatherings", {})
    data.setdefault("guests", {})
    for review in data["reviews"].values():
        review.setdefault("gathering_id", None)


def migrate_guest_page(data: dict[str, Any]) -> None:
    """1.4 -> 1.5: no guest page is running, and every cigar may be on its menu. Not a collection:
    the record holds the code in the link, so it stays out of exports (SPEC §13.6)."""
    data["guest_page"] = None
    for cigar in data["cigars"].values():
        cigar.setdefault("off_menu", False)


class VitolaStore(Store[dict[str, Any]]):
    """Store with Vitola's migrations.

    Bump STORAGE_MINOR_VERSION for additive changes (new keys, new collections)
    and STORAGE_VERSION for breaking ones. Every step is applied in order, so a
    file from any older version reaches the current shape.
    """

    async def _async_migrate_func(
        self,
        old_major_version: int,
        old_minor_version: int,
        old_data: dict[str, Any],
    ) -> dict[str, Any]:
        data = dict(old_data)
        if old_major_version == 1:
            # 1.0 -> 1.1: make sure every collection and settings exist.
            for name in COLLECTIONS:
                data.setdefault(name, {})
            data.setdefault("settings", {})
            if old_minor_version < 2:
                # 1.1 -> 1.2: compartments inside shelves.
                for humidor in data["humidors"].values():
                    humidor.setdefault("compartments", {})
                for holding in data["holdings"].values():
                    holding.setdefault("compartment", None)
            # 1.2 -> 1.3: the imports collection, added by the setdefault above.
            if old_minor_version < 4:
                # 1.3 -> 1.4 (Vitola 0.8.0), one step for everything 0.8.0 adds.
                # Aging goals (SPEC §4a). No purchase had a goal, so
                # none has been told it is ready.
                for cigar in data["cigars"].values():
                    cigar.setdefault("aging_goal", None)
                    cigar.setdefault("aging_goal_unit", "months")
                for purchase in data["purchases"].values():
                    purchase.setdefault("aging_goal", None)
                    purchase.setdefault("aging_goal_unit", "months")
                    purchase.setdefault("ready_notified", False)
                # Live smoke sessions (SPEC §9d; collection added above) and
                # the review's `live` field (third marks, auto-closed).
                for review in data["reviews"].values():
                    review.setdefault("live", None)
                # The wishlist collection (SPEC §9e) is added by the setdefault above.
            if old_minor_version < STOCK_COUNT_MINOR:
                migrate_stock_count(data)
            if old_minor_version < GATHERINGS_MINOR:
                migrate_gatherings(data)
            if old_minor_version < 4:
                repair_purchase_photos(data)
            if old_minor_version < GUEST_PAGE_MINOR:
                migrate_guest_page(data)
        return data


class VitolaData:
    """In-memory copy of the store, saved back with a short delay."""

    def __init__(self, hass: HomeAssistant) -> None:
        self._hass = hass
        self._store = VitolaStore(
            hass,
            STORAGE_VERSION,
            STORAGE_KEY,
            minor_version=STORAGE_MINOR_VERSION,
            atomic_writes=True,
        )
        self.data: dict[str, Any] = {}

    async def async_load(self) -> None:
        """Load from disk, creating a fresh store on first run."""
        stored = await self._store.async_load()
        if stored is None:
            self.data = empty_data(self._hass.config.language)
            await self._store.async_save(self.data)
        else:
            self.data = stored

    def async_schedule_save(self) -> None:
        """Save soon; call after any change to self.data."""
        self._store.async_delay_save(lambda: self.data, SAVE_DELAY)

    async def async_flush(self) -> None:
        """Write now, e.g. before unloading, so nothing waits on the delay."""
        await self._store.async_save(self.data)

    def counts(self) -> dict[str, int]:
        """Number of records per collection."""
        return {name: len(self.data.get(name, {})) for name in COLLECTIONS}
