"""All changes to Vitola's records go through here (SPEC §4).

Stock rule: for every purchase,
    sum(holding quantities) + smoked_count + given_away_count + written_off_count == quantity
Every operation below keeps it; `check_stock()` verifies it.
"""

from __future__ import annotations

from collections.abc import Callable
from copy import deepcopy
from dataclasses import dataclass
from datetime import timedelta
from pathlib import Path
from typing import Any
from urllib.parse import urlparse
import uuid

import voluptuous as vol

from homeassistant.core import CALLBACK_TYPE, HomeAssistant, callback
from homeassistant.exceptions import HomeAssistantError
from homeassistant.util import dt as dt_util

from . import aging, calibration, pauses, published
from .const import DOMAIN
from .humidification import LOW_DEFAULTS
from .messages import Items, Msg, error_parts, plural
from .models import (
    CREATE_SCHEMAS,
    FIELDS_BY_COLLECTION,
    PHOTO_LIST_FIELDS,
    PHOTO_SINGLE_FIELDS,
    PURCHASE_MANAGED,
    SETTINGS_FIELDS,
    SETTINGS_SCHEMA,
    UPDATE_SCHEMAS,
    defaults,
    empty_thirds,
)
from .photos import remove_photo_files
from .storage import VitolaData


class VitolaError(HomeAssistantError):
    """A request Vitola refused, with a short machine-readable code.

    The text is an exception translation (`translations/<lang>.json` -> `exceptions`):
    `key` and its placeholders, which may be messages themselves (an error that wraps
    another). str(err) is the English text, for logs (SPEC §6c).
    """

    def __init__(self, code: str, key: str, /, **params: Any) -> None:
        message = Msg(key, **params)
        super().__init__(
            message.render(),
            translation_domain=DOMAIN,
            translation_key=key,
            translation_placeholders=message.flat(),
        )
        self.code = code
        self._msg = message

    @classmethod
    def of(cls, code: str, message: Msg) -> VitolaError:
        """An error with any message as its text (a strings text goes inside `message`)."""
        key, params = error_parts(message)
        return cls(code, key, **params)

    def as_message(self) -> Msg:
        """The text as a message, nested messages intact."""
        return self._msg


@dataclass(frozen=True)
class Change:
    """What changed, for listeners (entities, panel subscriptions)."""

    kind: str  # "created" | "updated" | "deleted" | "stock"
    collection: str | None = None
    record_id: str | None = None


# Events fired on the event.vitola entity (SPEC §6).
EVENT_PURCHASE_ADDED = "purchase_added"
EVENT_STICK_SMOKED = "stick_smoked"
EVENT_LOW_STOCK = "low_stock"
EVENT_REVIEW_LOGGED = "review_logged"
EVENT_READY_TO_SMOKE = "ready_to_smoke"
EVENT_WINDOW_CLOSING = "window_closing"

# A change to any of these can move a purchase's ready date (SPEC §4a).
_AGING_KEYS = {"aging_goal", "aging_goal_unit", "into_humidor_on", "received_on", "ordered_on"}
# ...and these its smoke-by date (the window counts from the ready date).
_WINDOW_KEYS = _AGING_KEYS | {"smoke_by", "smoke_window", "smoke_window_unit"}
EVENT_STOCK_COUNTED = "stock_counted"

_SINGULAR = {
    "humidors": "humidor",
    "places": "place",
    "stores": "store",
    "cigars": "cigar",
    "purchases": "purchase",
    "holdings": "holding",
    "reviews": "review",
    "photos": "photo",
    "imports": "import",
    "sessions": "smoke session",
    "wishlist": "wishlist entry",
    "counts": "count",
    "gatherings": "gathering",
    "guests": "guest",
    "supplies": "supply",
    "drinks": "drink",
}

# Unattached uploads (picked in a form that was never saved) are removed
# after this long.
ORPHAN_PHOTO_AGE = timedelta(days=1)


def not_found(collection: str, record_id: Any) -> VitolaError:
    """"No humidor <id>", "No cigar <id>"…: one text per kind of record."""
    key = "no_" + _SINGULAR.get(collection, "record").replace(" ", "_")
    return VitolaError("not_found", key, id=str(record_id))


def cant_undo(problems: list[Msg]) -> VitolaError:
    """"Can't undo: a; b." with each problem once, in the English order."""
    listed = Items(sorted(set(problems), key=str), "; ")
    return VitolaError("in_use", "cant_undo", problems=Msg("list.sentence", items=listed))


def _now() -> str:
    return dt_util.utcnow().isoformat()


def _given_away(value: Any) -> dict[str, Any] | None:
    """A line's give-away at purchase time: {quantity, to}, or None."""
    if not value:
        return None
    try:
        quantity = int(value.get("quantity") or 0)
    except (TypeError, ValueError) as err:
        raise VitolaError("invalid", "given_away_not_number") from err
    if quantity < 0:
        raise VitolaError("invalid", "given_away_not_number")
    if quantity == 0:
        return None
    return {"quantity": quantity, "to": str(value.get("to") or "").strip()}


def _new_id() -> str:
    return uuid.uuid4().hex


# Set by Vitola itself; ignored when a caller sends a record back.
_MANAGED_KEYS = {
    "id",
    "created_at",
    "updated_at",
    "created_by",
    "smoked_count",
    "given_away_count",
    "given_away",
    "written_off_count",
    "written_off",
    "order_id",
    "import_id",
    "ready_notified",
    # A humidor's calibration, set only by calibrating (SPEC §5b).
    *calibration.DEFAULTS,
    # Judged from the readings (SPEC §5c).
    *LOW_DEFAULTS,
    # Set only by pausing and resuming (SPEC §13.2).
    *pauses.DEFAULTS,
    "closing_notified",
    # The latest published rating, copied from the history (SPEC §9m).
    *published.DERIVED,
}


def _validate(schema: vol.Schema, data: dict[str, Any]) -> dict[str, Any]:
    data = {k: v for k, v in data.items() if k not in _MANAGED_KEYS}
    try:
        return schema(data)
    except vol.Invalid as err:
        raise VitolaError("invalid", "invalid_value", error=str(err)) from err


def store_domain(url: str | None) -> str | None:
    """'https://www.example.com/p/1' -> 'example.com'."""
    if not url:
        return None
    host = (urlparse(url).hostname or "").lower()
    if host.startswith("www."):
        host = host[4:]
    return host or None


class VitolaManager:
    """Reads and changes records; tells listeners what changed."""

    def __init__(
        self, hass: HomeAssistant, store: VitolaData, photo_dir: Path | None = None
    ) -> None:
        self.hass = hass
        self._store = store
        self.photo_dir = photo_dir or Path(hass.config.path("vitola", "photos"))
        self._listeners: list[Callable[[Change], None]] = []
        self._event_listeners: list[Callable[[str, dict[str, Any]], None]] = []
        self._fill_defaults()
        wishlist.fill_defaults(self)
        gatherings.fill_defaults(self)
        supplies.fill_defaults(self)
        drinks.fill_defaults(self)

    # ----- plumbing -------------------------------------------------------

    @property
    def data(self) -> dict[str, Any]:
        return self._store.data

    def _fill_defaults(self) -> None:
        """Give older records any field added since they were saved."""
        for collection, fields in FIELDS_BY_COLLECTION.items():
            base = defaults(fields)
            if collection == "purchases":
                base |= PURCHASE_MANAGED
            if collection == "humidors":
                base |= calibration.DEFAULTS | LOW_DEFAULTS | pauses.DEFAULTS
            for record in self.data[collection].values():
                if collection == "cigars":
                    published.migrate(record)
                for key, value in base.items():
                    record.setdefault(key, deepcopy(value))
                if collection == "reviews":
                    record["thirds"] = record["thirds"] or empty_thirds()
                    record["conditions"] = record["conditions"] or {}

    @callback
    def async_add_listener(self, listener: Callable[[Change], None]) -> CALLBACK_TYPE:
        self._listeners.append(listener)
        return lambda: self._listeners.remove(listener)

    @callback
    def async_add_event_listener(
        self, listener: Callable[[str, dict[str, Any]], None]
    ) -> CALLBACK_TYPE:
        self._event_listeners.append(listener)
        return lambda: self._event_listeners.remove(listener)

    def _changed(self, change: Change) -> None:
        self._store.async_schedule_save()
        for listener in list(self._listeners):
            listener(change)

    def _fire(self, event_type: str, data: dict[str, Any]) -> None:
        for listener in list(self._event_listeners):
            listener(event_type, data)

    def get(self, collection: str, record_id: str | None) -> dict[str, Any]:
        record = self.data[collection].get(record_id) if record_id else None
        if record is None:
            raise not_found(collection, record_id)
        return record

    def _stamp(self, record: dict[str, Any], user_id: str | None) -> None:
        now = _now()
        record["id"] = _new_id()
        record["created_at"] = now
        record["updated_at"] = now
        record["created_by"] = user_id

    # ----- generic records (humidors, stores, cigars) -----------------------

    def create(
        self, collection: str, values: dict[str, Any], user_id: str | None = None
    ) -> dict[str, Any]:
        """Create a humidor, place, store or cigar."""
        if collection in ("purchases", "reviews", "photos"):
            raise VitolaError("invalid", f"use_{_SINGULAR[collection]}_action")
        clean = _validate(CREATE_SCHEMAS[collection], values)
        record = defaults(FIELDS_BY_COLLECTION[collection]) | clean
        if collection == "humidors":
            record |= deepcopy(calibration.DEFAULTS | LOW_DEFAULTS | pauses.DEFAULTS)
        if collection == "cigars":
            published.derive(record)
        self._check_record(collection, record)
        self._check_photos(collection, None, record)
        self._stamp(record, user_id)
        self.data[collection][record["id"]] = record
        self._sync_photos(collection, record["id"], {}, record)
        self._changed(Change("created", collection, record["id"]))
        return record

    def update(
        self, collection: str, record_id: str, values: dict[str, Any]
    ) -> dict[str, Any]:
        """Change fields of any record type."""
        record = self.get(collection, record_id)
        clean = _validate(UPDATE_SCHEMAS[collection], values)
        if collection == "purchases" and "quantity" in clean:
            raise VitolaError("invalid", "quantity_follows_sticks")
        if collection == "purchases":
            # A date and a window are two ways to say one thing: setting one clears the other.
            if clean.get("smoke_by") and "smoke_window" not in clean:
                clean["smoke_window"] = None
            if clean.get("smoke_window") and "smoke_by" not in clean:
                clean["smoke_by"] = None
        if collection == "humidors" and "shelves" in clean and "compartments" not in clean:
            # Compartments of a removed shelf go with it.
            clean["compartments"] = {
                shelf: names
                for shelf, names in record.get("compartments", {}).items()
                if shelf in clean["shelves"]
            }
        if collection == "reviews":
            gatherings.check_review_update(self, record, clean)
        merged = record | clean
        self._check_record(collection, merged)
        if collection == "humidors" and ("shelves" in clean or "compartments" in clean):
            gone = set()
            for h in self.holdings_in(record_id):
                if h["shelf"] and h["shelf"] not in merged["shelves"]:
                    gone.add(h["shelf"])
                elif h.get("compartment") and h["compartment"] not in merged[
                    "compartments"
                ].get(h["shelf"], []):
                    gone.add(f"{h['shelf']} / {h['compartment']}")
            if gone:
                raise VitolaError("in_use", "move_sticks_off", spots=Items(sorted(gone), ", "))
        self._check_photos(collection, record_id, merged)
        old = dict(record)
        record.update(clean)
        if collection == "cigars":
            published.derive(record)
        record["updated_at"] = _now()
        if collection == "purchases" and record["packaging"] != "box":
            # No longer a box, so nothing is in it.
            for holding in self.data["holdings"].values():
                if holding["purchase_id"] == record_id and holding.get("boxed"):
                    holding["boxed"] = False
        if collection == "purchases" and any(old.get(k) != record.get(k) for k in _AGING_KEYS):
            # The panel sends every field on save; only a real change moves the goal.
            self.settle_ready(record)
        if collection == "purchases" and any(old.get(k) != record.get(k) for k in _WINDOW_KEYS):
            self.settle_closing(record)
        self._sync_photos(collection, record_id, old, record)
        self._changed(Change("updated", collection, record_id))
        if collection == "reviews":
            if clean.get("pairing_drink"):
                drinks.remember(self, clean["pairing_drink"], record["smoked_by"])
            gatherings.review_changed(self, record)
        return record

    def delete(self, collection: str, record_id: str) -> None:
        """Delete a record, refusing when sticks or purchases depend on it."""
        record = self.get(collection, record_id)
        ref = {"cigars": "cigar_id", "places": "place_id", "purchases": "purchase_id"}.get(collection)
        if ref and any(s[ref] == record_id for s in self.data["sessions"].values()):
            raise VitolaError("in_use", "smoke_still_going")
        if collection in ("gatherings", "guests"):
            gatherings.delete(self, collection, record_id)
            return
        if collection == "humidors" and self.holdings_in(record_id):
            raise VitolaError("in_use", "humidor_has_sticks")
        if collection == "cigars" and any(
            p["cigar_id"] == record_id for p in self.data["purchases"].values()
        ):
            raise VitolaError("in_use", "delete_purchases_first")
        if collection == "cigars" and self.reviews_of(record_id):
            raise VitolaError("in_use", "delete_reviews_first")
        if collection == "cigars":
            wishlist.check_cigar_delete(self, record_id)
        if collection == "places":
            used = sum(1 for r in self.data["reviews"].values() if r["place_id"] == record_id)
            if used:
                raise VitolaError.of("in_use", plural("place_reviews", used))
        gatherings.on_delete(self, collection, record_id)
        if collection == "photos":
            self.delete_photo(record_id)
            return
        for key, ref in (("purchases", "purchase_id"), ("humidors", "humidor_id")):
            if collection == key:
                for review in self.data["reviews"].values():
                    if review[ref] == record_id:
                        review[ref] = None
        self._sync_photos(collection, record_id, record, {})
        if collection == "stores":
            for purchase in self.data["purchases"].values():
                if purchase["store_id"] == record_id:
                    purchase["store_id"] = None
        if collection == "purchases":
            for holding_id in [
                h["id"]
                for h in self.data["holdings"].values()
                if h["purchase_id"] == record_id
            ]:
                del self.data["holdings"][holding_id]
        if collection == "cigars":
            # Last, once nothing can refuse the delete any more.
            wishlist.drop_cigar(self, record_id)
        del self.data[collection][record_id]
        self._changed(Change("deleted", collection, record_id))

    # ----- settings -------------------------------------------------------------

    @property
    def settings(self) -> dict[str, Any]:
        """Settings with defaults for anything not set yet."""
        return defaults(SETTINGS_FIELDS) | self.data["settings"]

    def update_settings(self, values: dict[str, Any]) -> dict[str, Any]:
        clean = _validate(SETTINGS_SCHEMA, values)
        self.data["settings"].update(clean)
        self._changed(Change("updated", "settings"))
        return self.settings

    # ----- photos ---------------------------------------------------------------

    def add_photo(self, values: dict[str, Any], user_id: str | None = None) -> dict[str, Any]:
        """Record an uploaded photo. It is attached once a record lists it."""
        photo = {
            "file": values["file"],
            "thumb": values["thumb"],
            "taken_at": values.get("taken_at"),
            "caption": values.get("caption", ""),
            "kind": values.get("kind"),
            "width": values.get("width"),
            "height": values.get("height"),
            "parent_collection": None,
            "parent_id": None,
        }
        self._stamp(photo, user_id)
        self.data["photos"][photo["id"]] = photo
        self._changed(Change("created", "photos", photo["id"]))
        return photo

    @staticmethod
    def _photo_refs(collection: str, record: dict[str, Any]) -> set[str]:
        refs: set[str] = set()
        for key in PHOTO_LIST_FIELDS.get(collection, ()):
            refs.update(record.get(key) or [])
        for key in PHOTO_SINGLE_FIELDS.get(collection, ()):
            if record.get(key):
                refs.add(record[key])
        return refs

    def _check_photos(
        self, collection: str, record_id: str | None, record: dict[str, Any]
    ) -> None:
        """Every photo a record lists exists and belongs to no other record."""
        for photo_id in self._photo_refs(collection, record):
            photo = self.get("photos", photo_id)
            if photo["parent_id"] is not None and (
                photo["parent_collection"] != collection or photo["parent_id"] != record_id
            ):
                raise VitolaError("invalid", "photo_other_record")

    def _check_new_photos(self, records: list[tuple[str, dict[str, Any]]]) -> None:
        """Records about to be created together: their photos are free and none is listed twice."""
        seen: set[str] = set()
        for collection, record in records:
            refs = self._photo_refs(collection, record)
            self._check_photos(collection, None, record)
            if refs & seen:
                raise VitolaError("invalid", "photo_twice")
            seen |= refs

    def _sync_photos(
        self, collection: str, record_id: str, old: dict[str, Any], new: dict[str, Any]
    ) -> None:
        """Attach newly listed photos; delete the ones no longer listed."""
        if collection not in PHOTO_LIST_FIELDS and collection not in PHOTO_SINGLE_FIELDS:
            return
        before, after = self._photo_refs(collection, old), self._photo_refs(collection, new)
        for photo_id in after - before:
            photo = self.data["photos"][photo_id]
            photo["parent_collection"] = collection
            photo["parent_id"] = record_id
        for photo_id in before - after:
            if photo_id in self.data["photos"]:
                self.delete_photo(photo_id)

    def delete_photo(self, photo_id: str) -> None:
        """Delete a photo, its files, and any reference to it."""
        photo = self.data["photos"].pop(photo_id, None)
        if photo is None:
            raise VitolaError("not_found", "no_photo", id=str(photo_id))
        parent = (
            self.data.get(photo["parent_collection"] or "", {}).get(photo["parent_id"])
            if photo["parent_id"]
            else None
        )
        if parent is not None:
            collection = photo["parent_collection"]
            for key in PHOTO_LIST_FIELDS.get(collection, ()):
                if photo_id in parent.get(key, []):
                    parent[key] = [p for p in parent[key] if p != photo_id]
            for key in PHOTO_SINGLE_FIELDS.get(collection, ()):
                if parent.get(key) == photo_id:
                    parent[key] = None
        self.hass.async_add_executor_job(remove_photo_files, self.photo_dir, photo)
        self._changed(Change("deleted", "photos", photo_id))

    def remove_orphan_photos(self) -> int:
        """Delete uploads that never got attached to a record."""
        cutoff = (dt_util.utcnow() - ORPHAN_PHOTO_AGE).isoformat()
        orphans = [
            pid
            for pid, p in self.data["photos"].items()
            if p["parent_id"] is None and p["created_at"] < cutoff
        ]
        for photo_id in orphans:
            self.delete_photo(photo_id)
        return len(orphans)

    # ----- reviews ----------------------------------------------------------------

    def log_review(
        self,
        values: dict[str, Any],
        *,
        holding_id: str | None = None,
        new_cigar: dict[str, Any] | None = None,
        user_id: str | None = None,
    ) -> dict[str, Any]:
        """Log a smoke. With `holding_id` the stick is taken out of stock too.

        Without it the review can still point at a purchase (a stick already
        marked smoked) or at no stock at all (smoked at a lounge, a gift).
        """
        values = gatherings.review_values(self, dict(values))
        holding = None
        if holding_id is not None:
            holding = self.get("holdings", holding_id)
            purchase = self.get("purchases", holding["purchase_id"])
            values |= {
                "cigar_id": purchase["cigar_id"],
                "purchase_id": purchase["id"],
                "humidor_id": holding["humidor_id"],
            }
        if new_cigar is not None:
            if holding is not None:
                raise VitolaError("invalid", "stick_has_cigar")
            cigar_values = _validate(CREATE_SCHEMAS["cigars"], new_cigar)
            values["cigar_id"] = "pending"
        clean = _validate(CREATE_SCHEMAS["reviews"], values)
        review = defaults(FIELDS_BY_COLLECTION["reviews"]) | clean
        if review["thirds"] is None:
            review["thirds"] = empty_thirds()
        if review["conditions"] is None:
            review["conditions"] = {}
        if new_cigar is None:
            self.get("cigars", review["cigar_id"])
        self._check_review(review)
        self._check_photos("reviews", None, review)
        if new_cigar is not None:
            self._check_new_photos([("cigars", cigar_values), ("reviews", review)])
        review["smoked_by"] = review["smoked_by"] or user_id
        review["started_at"] = review["started_at"] or _now()
        if review["place_id"] and not review["setting"]:
            review["setting"] = self.data["places"][review["place_id"]]["setting"]

        # Everything is valid: now write.
        if new_cigar is not None:
            review["cigar_id"] = self.create("cigars", cigar_values, user_id)["id"]
        if holding is not None:
            self.remove_sticks(holding["id"], 1, "smoked")
        self._stamp(review, user_id)
        self.data["reviews"][review["id"]] = review
        self._sync_photos("reviews", review["id"], {}, review)
        self._changed(Change("created", "reviews", review["id"]))
        self._fire(EVENT_REVIEW_LOGGED, self.review_summary(review))
        drinks.remember(self, review["pairing_drink"], user_id)
        gatherings.review_changed(self, review)
        return review

    def _check_review(self, review: dict[str, Any]) -> None:
        if review["place_id"]:
            self.get("places", review["place_id"])
        if review["purchase_id"]:
            purchase = self.get("purchases", review["purchase_id"])
            if purchase["cigar_id"] != review["cigar_id"]:
                raise VitolaError("invalid", "purchase_other_cigar")
        if review["humidor_id"]:
            self.get("humidors", review["humidor_id"])
        if review.get("gathering_id"):
            self.get("gatherings", review["gathering_id"])

    def review_summary(self, review: dict[str, Any]) -> dict[str, Any]:
        place = self.data["places"].get(review["place_id"] or "")
        return {
            "review_id": review["id"],
            "cigar_id": review["cigar_id"],
            "cigar": self.cigar_label(review["cigar_id"]),
            "score": self.score_on_scale(review["score"]),
            "score_scale": int(self.settings["score_scale"]),
            "started_at": review["started_at"],
            "place": place["name"] if place else None,
            "setting": review["setting"],
            "would_buy_again": review["would_buy_again"],
            "gathering_id": review.get("gathering_id"),
        }

    def score_on_scale(self, score: float | None) -> float | None:
        """A 0-100 score shown on the user's scale."""
        if score is None:
            return None
        scale = int(self.settings["score_scale"])
        return round(score * scale / 100, 1)

    def score_from_scale(self, value: float | None) -> float | None:
        if value is None:
            return None
        scale = int(self.settings["score_scale"])
        if not 0 <= value <= scale:
            raise VitolaError("invalid", "score_range", scale=scale)
        return value * 100 / scale

    def reviews_of(self, cigar_id: str) -> list[dict[str, Any]]:
        return [r for r in self.data["reviews"].values() if r["cigar_id"] == cigar_id]

    def last_review(self) -> dict[str, Any] | None:
        reviews = [r for r in self.data["reviews"].values() if not gatherings.hidden(r)]
        return max(reviews, key=lambda r: (r["started_at"], r["created_at"]), default=None)

    def _check_record(self, collection: str, record: dict[str, Any]) -> None:
        if collection == "humidors":
            if record["target_humidity_min"] > record["target_humidity_max"]:
                raise VitolaError("invalid", "humidity_min_above_max")
            if len(set(record["shelves"])) != len(record["shelves"]):
                raise VitolaError("invalid", "shelf_names_differ")
            for shelf, names in record["compartments"].items():
                if shelf not in record["shelves"]:
                    raise VitolaError("invalid", "no_shelf_named", shelf=shelf)
                if len(set(names)) != len(names):
                    raise VitolaError("invalid", "compartment_names_differ", shelf=shelf)
        if collection == "purchases":
            self.get("cigars", record["cigar_id"])
            if record.get("smoke_by") and record.get("smoke_window"):
                raise VitolaError("invalid", "smoke_by_or_window")
            if record["store_id"]:
                self.get("stores", record["store_id"])
        if collection == "reviews":
            if not gatherings.hidden(record):
                self.get("cigars", record["cigar_id"])
            self._check_review(record)

    # ----- purchases and stock ----------------------------------------------

    def add_purchase(
        self,
        values: dict[str, Any],
        placements: list[dict[str, Any]],
        *,
        new_cigar: dict[str, Any] | None = None,
        given_away: dict[str, Any] | None = None,
        user_id: str | None = None,
    ) -> dict[str, Any]:
        """Add a purchase and put its sticks in humidors, all or nothing.

        `placements` is [{humidor_id, shelf, compartment, quantity, boxed}]; with `given_away`
        ({quantity, to}) they sum to the purchase quantity. With `new_cigar`
        the cigar is created too.
        """
        line = {"purchase": values, "placements": placements}
        if new_cigar is not None:
            line["new_cigar"] = new_cigar
        if given_away:
            line["given_away"] = given_away
        return self.add_order([line], user_id=user_id)[0]

    def add_order(
        self, lines: list[dict[str, Any]], *, user_id: str | None = None
    ) -> list[dict[str, Any]]:
        """Add every line of an order as a purchase, all or nothing.

        Each line is {purchase, placements, new_cigar?, given_away?}. Lines
        of one order share an `order_id`.
        """
        if not lines:
            raise VitolaError("invalid", "order_empty")
        prepared = [self._prepare_line(line, n, len(lines)) for n, line in enumerate(lines, 1)]
        self._check_new_photos(
            [("cigars", item[1]) for item in prepared if item[1] is not None]
            + [("purchases", item[0]) for item in prepared]
        )

        # Everything is valid: now write.
        order_id = _new_id() if len(lines) > 1 else None
        return [self._write_line(*item, order_id, user_id) for item in prepared]

    def _prepare_line(
        self, line: dict[str, Any], number: int, count: int
    ) -> tuple[dict[str, Any], dict[str, Any] | None, list[dict[str, Any]], dict[str, Any] | None]:
        """Validate one order line without writing anything."""
        try:
            new_cigar = line.get("new_cigar")
            values = dict(line.get("purchase") or {})
            cigar_values = None
            if new_cigar is not None:
                cigar_values = _validate(CREATE_SCHEMAS["cigars"], new_cigar)
                values["cigar_id"] = "pending"
            clean = _validate(CREATE_SCHEMAS["purchases"], values)
            if clean.get("smoke_by") and clean.get("smoke_window"):
                raise VitolaError("invalid", "smoke_by_or_window")
            if new_cigar is None:
                self.get("cigars", clean["cigar_id"])
            if clean.get("store_id"):
                self.get("stores", clean["store_id"])

            given = _given_away(line.get("given_away"))
            placements = line.get("placements") or []
            placed = self._check_placements(placements, allow_none=given is not None)
            if any(p.get("boxed") for p in placements):
                self._check_boxed(clean)
            gone = given["quantity"] if given else 0
            if placed + gone != clean["quantity"]:
                if gone:
                    raise VitolaError(
                        "invalid", "placed_given_mismatch", placed=placed, gone=gone, quantity=clean["quantity"]
                    )
                raise VitolaError("invalid", "placed_mismatch", placed=placed, quantity=clean["quantity"])
        except VitolaError as err:
            if count > 1:
                raise VitolaError(err.code, "order_line", number=number, error=err.as_message()) from err
            raise
        return clean, cigar_values, placements, given

    def _write_line(
        self,
        clean: dict[str, Any],
        cigar_values: dict[str, Any] | None,
        placements: list[dict[str, Any]],
        given: dict[str, Any] | None,
        order_id: str | None,
        user_id: str | None,
    ) -> dict[str, Any]:
        if cigar_values is not None:
            cigar = self.create("cigars", cigar_values, user_id)
            clean["cigar_id"] = cigar["id"]
        if not clean.get("store_id"):
            clean["store_id"] = self._store_for_url(clean.get("product_url"), user_id)
        if not clean.get("currency"):
            clean["currency"] = self.hass.config.currency
        if "aging_goal" not in clean:
            clean |= self.default_goal(clean["cigar_id"])
        if "smoke_by" not in clean and "smoke_window" not in clean:
            clean |= self.default_window(clean["cigar_id"])

        purchase = defaults(FIELDS_BY_COLLECTION["purchases"]) | clean
        purchase |= deepcopy(PURCHASE_MANAGED)
        purchase["order_id"] = order_id
        self._stamp(purchase, user_id)
        if given:
            purchase["given_away_count"] = given["quantity"]
            purchase["given_away"] = [
                given | {"on": clean.get("received_on") or dt_util.now().date().isoformat()}
            ]
        self.settle_ready(purchase)
        self.settle_closing(purchase)
        self.data["purchases"][purchase["id"]] = purchase
        # Receipt and box photos now belong to the purchase, so the clean-up of
        # unattached uploads leaves them alone.
        self._sync_photos("purchases", purchase["id"], {}, purchase)
        for place in placements:
            self._put(
                purchase["id"],
                place["humidor_id"],
                place.get("shelf"),
                int(place["quantity"]),
                place.get("compartment"),
                boxed=bool(place.get("boxed")),
            )
        self._changed(Change("created", "purchases", purchase["id"]))
        wishlist.mark_bought(self, purchase)
        self._fire(
            EVENT_PURCHASE_ADDED,
            {
                "purchase_id": purchase["id"],
                "order_id": order_id,
                "cigar_id": purchase["cigar_id"],
                "cigar": self.cigar_label(purchase["cigar_id"]),
                "quantity": purchase["quantity"],
            },
        )
        return purchase

    def _check_placements(
        self, placements: list[dict[str, Any]], *, allow_none: bool = False
    ) -> int:
        if not placements and not allow_none:
            raise VitolaError("invalid", "say_which_humidor")
        total = 0
        for place in placements:
            humidor = self.get("humidors", place.get("humidor_id"))
            quantity = int(place.get("quantity") or 0)
            if quantity < 1:
                raise VitolaError("invalid", "placement_min")
            self._check_shelf(humidor, place.get("shelf"), place.get("compartment"))
            total += quantity
        return total

    @staticmethod
    def _check_shelf(
        humidor: dict[str, Any], shelf: str | None, compartment: str | None = None
    ) -> None:
        if shelf and shelf not in humidor["shelves"]:
            raise VitolaError("invalid", "humidor_no_shelf_named", humidor=humidor["name"], shelf=shelf)
        if not compartment:
            return
        if not shelf:
            raise VitolaError("invalid", "compartment_needs_shelf")
        if compartment not in humidor.get("compartments", {}).get(shelf, []):
            raise VitolaError("invalid", "shelf_no_compartment", shelf=shelf, compartment=compartment)

    @staticmethod
    def _check_boxed(purchase: dict[str, Any]) -> None:
        """Only a purchase packed as a box has a box to be kept in (SPEC §4, Holding)."""
        if purchase.get("packaging", "single") != "box":
            raise VitolaError("invalid", "only_box_boxed")

    def _store_for_url(self, url: str | None, user_id: str | None) -> str | None:
        """Find or create the store for a product link's domain."""
        domain = store_domain(url)
        if domain is None:
            return None
        for store in self.data["stores"].values():
            if store_domain(store["website"]) == domain or store["website"] == domain:
                return store["id"]
        return self.create(
            "stores", {"name": domain, "kind": "online", "website": domain}, user_id
        )["id"]

    def _put(
        self,
        purchase_id: str,
        humidor_id: str,
        shelf: str | None,
        quantity: int,
        compartment: str | None = None,
        *,
        boxed: bool = False,
    ) -> dict[str, Any]:
        """Add sticks to the matching holding, or start a new one.

        A purchase's sticks in one spot are all in their box or all loose:
        when a box and loose sticks of it meet, the sticks go in the box.
        """
        shelf = shelf or None
        compartment = (compartment or None) if shelf else None
        for holding in self.data["holdings"].values():
            if (
                holding["purchase_id"] == purchase_id
                and holding["humidor_id"] == humidor_id
                and holding["shelf"] == shelf
                and holding.get("compartment") == compartment
            ):
                holding["quantity"] += quantity
                if boxed:
                    holding["boxed"] = True
                return holding
        holding = {
            "id": _new_id(),
            "purchase_id": purchase_id,
            "humidor_id": humidor_id,
            "shelf": shelf,
            "compartment": compartment,
            "quantity": quantity,
            "boxed": boxed,
        }
        self.data["holdings"][holding["id"]] = holding
        return holding

    def _take(self, holding: dict[str, Any], quantity: int) -> None:
        if quantity < 1 or quantity > holding["quantity"]:
            raise VitolaError("invalid", "take_mismatch", there=holding["quantity"], quantity=quantity)
        holding["quantity"] -= quantity
        if holding["quantity"] == 0:
            del self.data["holdings"][holding["id"]]

    def move(
        self,
        holding_id: str,
        humidor_id: str,
        shelf: str | None = None,
        quantity: int | None = None,
        compartment: str | None = None,
        boxed: bool | None = None,
    ) -> dict[str, Any]:
        """Move some or all sticks of a holding to another humidor, shelf or compartment.

        `boxed` says whether they are in their box there. Left out, a box moved whole
        stays a box and sticks taken from it are loose. With the holding's own spot it
        puts the sticks there in their box, or takes them out.
        """
        holding = self.get("holdings", holding_id)
        humidor = self.get("humidors", humidor_id)
        self._check_shelf(humidor, shelf, compartment)
        if boxed:
            self._check_boxed(self.get("purchases", holding["purchase_id"]))
        quantity = holding["quantity"] if quantity is None else int(quantity)
        if (
            humidor_id == holding["humidor_id"]
            and (shelf or None) == holding["shelf"]
            and (compartment or None) == holding.get("compartment")
        ):
            if boxed is not None and boxed != bool(holding.get("boxed")):
                if quantity != holding["quantity"]:
                    raise VitolaError("invalid", "box_whole_spot")
                holding["boxed"] = boxed
                self._changed(Change("stock", "holdings", holding["id"]))
            return holding
        if boxed is None:
            boxed = bool(holding.get("boxed")) and quantity == holding["quantity"]
        self._take(holding, quantity)
        target = self._put(holding["purchase_id"], humidor_id, shelf, quantity, compartment, boxed=boxed)
        self._changed(Change("stock", "holdings", target["id"]))
        return target

    def remove_sticks(
        self,
        holding_id: str,
        quantity: int = 1,
        reason: str = "smoked",
        to: str | None = None,
        quiet: bool = False,
    ) -> dict[str, Any]:
        """Take sticks out of stock because they were smoked or given away.

        `quiet` holds back the events that name the cigar (a blind tasting, SPEC §4c).
        """
        if reason not in ("smoked", "given_away"):
            raise VitolaError("invalid", "unknown_reason", reason=reason)
        holding = self.get("holdings", holding_id)
        purchase = self.get("purchases", holding["purchase_id"])
        self._take(holding, int(quantity))
        purchase[f"{reason}_count"] += int(quantity)
        if reason == "given_away":
            purchase["given_away"].append(
                {
                    "quantity": int(quantity),
                    "to": (to or "").strip(),
                    "on": dt_util.now().date().isoformat(),
                }
            )
        purchase["updated_at"] = _now()
        cigar_id = purchase["cigar_id"]
        self._changed(Change("stock", "holdings", holding_id))
        remaining = self.cigar_stock(cigar_id)
        result = {
            "holding_id": holding_id,
            "purchase_id": purchase["id"],
            "cigar_id": cigar_id,
            "cigar": self.cigar_label(cigar_id),
            "humidor_id": holding["humidor_id"],
            "quantity": int(quantity),
            "remaining": remaining,
        }
        if quiet:
            return result
        if reason == "smoked":
            self._fire(EVENT_STICK_SMOKED, result)
        self._check_low_stock(cigar_id)
        return result

    def pick_holding(self, cigar_id: str, humidor_id: str | None = None) -> str:
        """Holding to smoke from: the one that has rested longest, loose sticks before a box."""
        self.get("cigars", cigar_id)
        candidates = [
            h
            for h in self.data["holdings"].values()
            if self.data["purchases"][h["purchase_id"]]["cigar_id"] == cigar_id
            and (humidor_id is None or h["humidor_id"] == humidor_id)
        ]
        if not candidates:
            raise VitolaError("out_of_stock", "none_in_stock", cigar=self.cigar_label(cigar_id))
        return min(candidates, key=lambda h: (self.resting_since(h["purchase_id"]), bool(h.get("boxed"))))["id"]

    def adjust(self, holding_id: str, quantity: int) -> dict[str, Any]:
        """Correct a count after a hand count. The purchase quantity follows."""
        holding = self.get("holdings", holding_id)
        purchase = self.get("purchases", holding["purchase_id"])
        quantity = int(quantity)
        if quantity < 0:
            raise VitolaError("invalid", "count_negative")
        delta = quantity - holding["quantity"]
        if purchase["quantity"] + delta < 1:
            raise VitolaError("invalid", "delete_purchase_instead")
        purchase["quantity"] += delta
        purchase["updated_at"] = _now()
        if quantity == 0:
            del self.data["holdings"][holding_id]
        else:
            holding["quantity"] = quantity
        self._changed(Change("stock", "holdings", holding_id))
        return {"holding_id": holding_id, "quantity": quantity, "purchase_quantity": purchase["quantity"]}

    def _check_low_stock(self, cigar_id: str) -> None:
        cigar = self.data["cigars"][cigar_id]
        threshold = cigar.get("low_stock_threshold")
        if threshold is None:
            return
        stock = self.cigar_stock(cigar_id)
        if stock <= threshold:
            self._fire(
                EVENT_LOW_STOCK,
                {
                    "cigar_id": cigar_id,
                    "cigar": self.cigar_label(cigar_id),
                    "remaining": stock,
                    "threshold": threshold,
                },
            )

    # ----- read helpers -------------------------------------------------------

    def holdings_in(self, humidor_id: str) -> list[dict[str, Any]]:
        return [h for h in self.data["holdings"].values() if h["humidor_id"] == humidor_id]

    def humidor_sticks(self, humidor_id: str) -> int:
        return sum(h["quantity"] for h in self.holdings_in(humidor_id))

    def humidor_shelves(self, humidor_id: str) -> dict[str, int]:
        """Stick count per shelf; sticks with no shelf count as ''."""
        counts: dict[str, int] = {}
        for holding in self.holdings_in(humidor_id):
            key = holding["shelf"] or ""
            counts[key] = counts.get(key, 0) + holding["quantity"]
        return counts

    def humidor_compartments(self, humidor_id: str) -> dict[str, dict[str, int]]:
        """Stick count per compartment, grouped by shelf."""
        counts: dict[str, dict[str, int]] = {}
        for holding in self.holdings_in(humidor_id):
            if holding.get("compartment"):
                shelf = counts.setdefault(holding["shelf"], {})
                shelf[holding["compartment"]] = (
                    shelf.get(holding["compartment"], 0) + holding["quantity"]
                )
        return counts

    def humidor_cigars(self, humidor_id: str) -> set[str]:
        return {
            self.data["purchases"][h["purchase_id"]]["cigar_id"]
            for h in self.holdings_in(humidor_id)
        }

    def cigar_stock(self, cigar_id: str) -> int:
        return sum(
            h["quantity"]
            for h in self.data["holdings"].values()
            if self.data["purchases"][h["purchase_id"]]["cigar_id"] == cigar_id
        )

    def stock_by_cigar(self) -> dict[str, int]:
        """Sticks left per cigar id, in one pass over the holdings."""
        stock: dict[str, int] = {}
        for h in self.data["holdings"].values():
            cigar_id = self.data["purchases"][h["purchase_id"]]["cigar_id"]
            stock[cigar_id] = stock.get(cigar_id, 0) + h["quantity"]
        return stock

    def total_sticks(self) -> int:
        return sum(h["quantity"] for h in self.data["holdings"].values())

    def cigars_in_stock(self) -> set[str]:
        return {
            self.data["purchases"][h["purchase_id"]]["cigar_id"]
            for h in self.data["holdings"].values()
        }

    def low_stock(self) -> list[dict[str, Any]]:
        out = []
        stock_of = self.stock_by_cigar()
        for cigar in self.data["cigars"].values():
            threshold = cigar.get("low_stock_threshold")
            if threshold is not None:
                stock = stock_of.get(cigar["id"], 0)
                if stock <= threshold:
                    out.append({"cigar": self.cigar_label(cigar["id"]), "remaining": stock})
        return out

    def resting_since(self, purchase_id: str) -> str:
        return aging.rest_start(self.data["purchases"][purchase_id]).isoformat()

    # ----- aging goals (SPEC §4a) ---------------------------------------------

    @staticmethod
    def today():
        return dt_util.now().date()

    def default_goal(self, cigar_id: str) -> dict[str, Any]:
        """The goal a new purchase gets when none is given: the cigar's, else Settings'."""
        cigar = self.data["cigars"].get(cigar_id) or {}
        if cigar.get("aging_goal"):
            return {"aging_goal": cigar["aging_goal"], "aging_goal_unit": cigar["aging_goal_unit"]}
        settings = self.settings
        if settings["default_aging_goal"]:
            return {
                "aging_goal": settings["default_aging_goal"],
                "aging_goal_unit": settings["default_aging_goal_unit"],
            }
        return {"aging_goal": None}

    def settle_ready(self, purchase: dict[str, Any]) -> None:
        """A goal just set or moved: already reached counts as told, so it never fires."""
        purchase["ready_notified"] = aging.is_ready(purchase, self.today())

    def default_window(self, cigar_id: str) -> dict[str, Any]:
        """The smoke-by window a new purchase gets when none is given: the cigar's, else Settings'."""
        cigar = self.data["cigars"].get(cigar_id) or {}
        if cigar.get("smoke_window"):
            return {"smoke_window": cigar["smoke_window"], "smoke_window_unit": cigar["smoke_window_unit"]}
        settings = self.settings
        if settings["default_smoke_window"]:
            return {
                "smoke_window": settings["default_smoke_window"],
                "smoke_window_unit": settings["default_smoke_window_unit"],
            }
        return {"smoke_window": None}

    def settle_closing(self, purchase: dict[str, Any]) -> None:
        """A window just set or moved: already closing counts as told, so it never fires."""
        purchase["closing_notified"] = aging.is_closing(purchase, self.today())

    def purchase_sticks(self) -> dict[str, int]:
        """Sticks left per purchase id."""
        left: dict[str, int] = {}
        for h in self.data["holdings"].values():
            left[h["purchase_id"]] = left.get(h["purchase_id"], 0) + h["quantity"]
        return left

    def purchase_humidors(self) -> dict[str, list[str]]:
        """The names of the humidors each purchase's sticks are in, per purchase id."""
        names: dict[str, set[str]] = {}
        for h in self.data["holdings"].values():
            humidor = self.data["humidors"].get(h["humidor_id"])
            if humidor:
                names.setdefault(h["purchase_id"], set()).add(humidor["name"])
        return {purchase_id: sorted(found) for purchase_id, found in names.items()}

    def ready_to_smoke(self) -> list[dict[str, Any]]:
        """Purchases with sticks left that have reached their goal, longest ready first."""
        today = self.today()
        left = self.purchase_sticks()
        humidors = self.purchase_humidors()
        out = []
        for purchase in self.data["purchases"].values():
            if left.get(purchase["id"]) and aging.is_ready(purchase, today):
                out.append(self._ready_summary(purchase, left[purchase["id"]], humidors))
        return sorted(out, key=lambda r: (r["ready_on"], r["cigar"]))

    def _ready_summary(
        self, purchase: dict[str, Any], sticks: int, humidors: dict[str, list[str]]
    ) -> dict[str, Any]:
        """One purchase for the sensor and the events; `humidors` is purchase_humidors()."""
        return {
            "purchase_id": purchase["id"],
            "cigar_id": purchase["cigar_id"],
            "cigar": self.cigar_label(purchase["cigar_id"]),
            "sticks": sticks,
            "ready_on": ready.isoformat() if (ready := aging.ready_on(purchase)) else None,
            "aging_goal": purchase["aging_goal"],
            "aging_goal_unit": purchase["aging_goal_unit"],
            "humidors": humidors.get(purchase["id"], []),
        }

    def check_ready(self) -> list[dict[str, Any]]:
        """Fire `ready_to_smoke` for each purchase that reached its goal since the last check.

        Runs at startup and daily. Fires once per goal: the flag is not an edit,
        so `updated_at` (which undoing an import looks at) stays as it was.
        """
        today = self.today()
        left = self.purchase_sticks()
        humidors = self.purchase_humidors()
        fired = []
        for purchase in self.data["purchases"].values():
            if purchase.get("ready_notified") or not left.get(purchase["id"]):
                continue
            if aging.is_ready(purchase, today):
                purchase["ready_notified"] = True
                fired.append(self._ready_summary(purchase, left[purchase["id"]], humidors))
        if fired:
            self._changed(Change("updated", "purchases"))
            for summary in fired:
                self._fire(EVENT_READY_TO_SMOKE, summary)
        return fired

    def check_closing(self) -> list[dict[str, Any]]:
        """Fire `window_closing` for each purchase whose window started closing since the last check.

        Runs with check_ready. Once per window; past counts too, for a window
        that went from open to past between two checks.
        """
        today = self.today()
        left = self.purchase_sticks()
        humidors = self.purchase_humidors()
        fired = []
        for purchase in self.data["purchases"].values():
            if purchase.get("closing_notified") or not left.get(purchase["id"]):
                continue
            if aging.is_closing(purchase, today):
                purchase["closing_notified"] = True
                summary = self._ready_summary(purchase, left[purchase["id"]], humidors)
                fired.append(
                    {
                        key: summary[key]
                        for key in ("purchase_id", "cigar_id", "cigar", "sticks", "humidors")
                    }
                    | {"smoke_by": aging.smoke_by_on(purchase).isoformat()}
                )
        if fired:
            self._changed(Change("updated", "purchases"))
            for summary in fired:
                self._fire(EVENT_WINDOW_CLOSING, summary)
        return fired

    def cigar_label(self, cigar_id: str) -> str:
        cigar = self.data["cigars"].get(cigar_id)
        if cigar is None:
            return cigar_id
        parts = [cigar["brand"], cigar["line"], cigar["vitola_name"]]
        return " ".join(p for p in parts if p)

    def check_stock(self) -> list[str]:
        """Purchases whose sticks don't add up; empty when all is well."""
        placed: dict[str, int] = {}
        for h in self.data["holdings"].values():
            placed[h["purchase_id"]] = placed.get(h["purchase_id"], 0) + h["quantity"]
        return [
            pid
            for pid, p in self.data["purchases"].items()
            if placed.get(pid, 0) + p["smoked_count"] + p["given_away_count"] + p["written_off_count"]
            != p["quantity"]
        ]


# At the end: wishlist imports this module, and is only used at call time.
from . import wishlist  # noqa: E402
# Last: gatherings imports this module (SPEC §4c).
from . import gatherings  # noqa: E402
from . import supplies  # noqa: E402  (imports this module, SPEC §4d)
from . import drinks  # noqa: E402  (imports this module, SPEC §13.3)
