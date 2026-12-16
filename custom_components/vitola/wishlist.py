"""The wishlist: cigars the household wants to try or buy again (SPEC §4, §9e).

One shared list. An entry points at a cigar; at most one entry per cigar is
active (no `bought_on`). Saving a purchase of that cigar ticks it off; it is
kept with `bought_on` so it can be put back or deleted.
"""

from __future__ import annotations

from typing import Any
import uuid

import voluptuous as vol

from homeassistant.helpers import config_validation as cv
from homeassistant.util import dt as dt_util

from .manager import Change, VitolaError, VitolaManager, _validate
from .models import Fields, _optional, _text, create_schema, defaults, update_schema

COLLECTION = "wishlist"
EVENT_WISHLIST_ADDED = "wishlist_added"
PRIORITIES = ["low", "normal", "high"]


WISHLIST_FIELDS: Fields = {
    "note": (_text, ""),
    "priority": (vol.In(PRIORITIES), "normal"),
    "product_url": (_optional(cv.url), None),
    "quantity": (_optional(vol.All(vol.Coerce(int), vol.Range(min=1))), None),
}
CREATE_SCHEMA = create_schema(WISHLIST_FIELDS)
UPDATE_SCHEMA = update_schema(WISHLIST_FIELDS)
# Set by Vitola when a purchase ticks the entry off.
MANAGED = {"bought_on": None, "purchase_id": None}


def _entries(manager: VitolaManager) -> dict[str, dict[str, Any]]:
    return manager.data.setdefault(COLLECTION, {})


def fill_defaults(manager: VitolaManager) -> None:
    """Give older entries any field added since they were saved."""
    base = defaults(WISHLIST_FIELDS) | MANAGED
    for entry in _entries(manager).values():
        for key, value in base.items():
            entry.setdefault(key, value)


def active(manager: VitolaManager) -> list[dict[str, Any]]:
    """Entries still wanted, newest first."""
    return sorted(
        (e for e in _entries(manager).values() if not e["bought_on"]),
        key=lambda e: e["created_at"],
        reverse=True,
    )


def active_for(manager: VitolaManager, cigar_id: str) -> dict[str, Any] | None:
    return next(
        (e for e in _entries(manager).values() if e["cigar_id"] == cigar_id and not e["bought_on"]),
        None,
    )


def get(manager: VitolaManager, entry_id: str | None) -> dict[str, Any]:
    entry = _entries(manager).get(entry_id or "")
    if entry is None:
        raise VitolaError("not_found", f"No wishlist entry {entry_id}")
    return entry


def add(
    manager: VitolaManager,
    cigar_id: str | None,
    values: dict[str, Any] | None = None,
    *,
    new_cigar: dict[str, Any] | None = None,
    user_id: str | None = None,
) -> tuple[dict[str, Any], bool]:
    """Put a cigar on the list. Returns (entry, created).

    A cigar already on the list keeps its one entry; the given values change it.
    With `new_cigar` the cigar is created first, all or nothing.
    """
    values = dict(values or {})
    if new_cigar is None:
        manager.get("cigars", cigar_id)
        existing = active_for(manager, cigar_id)
        if existing is not None:
            if values:
                update(manager, existing["id"], values)
            return existing, False
    clean = _validate(CREATE_SCHEMA, values)
    if new_cigar is not None:
        cigar_id = manager.create("cigars", new_cigar, user_id)["id"]
    now = dt_util.utcnow().isoformat()
    entry = defaults(WISHLIST_FIELDS) | clean | MANAGED
    entry |= {
        "id": uuid.uuid4().hex,
        "cigar_id": cigar_id,
        "created_at": now,
        "updated_at": now,
        "created_by": user_id,
    }
    _entries(manager)[entry["id"]] = entry
    manager._changed(Change("created", COLLECTION, entry["id"]))  # noqa: SLF001
    manager._fire(EVENT_WISHLIST_ADDED, summary(manager, entry))  # noqa: SLF001
    return entry, True


def update(manager: VitolaManager, entry_id: str, values: dict[str, Any]) -> dict[str, Any]:
    entry = get(manager, entry_id)
    clean = _validate(UPDATE_SCHEMA, values)
    entry.update(clean)
    entry["updated_at"] = dt_util.utcnow().isoformat()
    manager._changed(Change("updated", COLLECTION, entry_id))  # noqa: SLF001
    return entry


def remove(manager: VitolaManager, entry_id: str) -> dict[str, Any]:
    """Delete an entry, active or bought."""
    entry = get(manager, entry_id)
    del _entries(manager)[entry_id]
    manager._changed(Change("deleted", COLLECTION, entry_id))  # noqa: SLF001
    return entry


def restore(manager: VitolaManager, entry_id: str) -> dict[str, Any]:
    """Put a bought entry back on the list."""
    entry = get(manager, entry_id)
    if not entry["bought_on"]:
        return entry
    if active_for(manager, entry["cigar_id"]) is not None:
        raise VitolaError(
            "exists", f"{manager.cigar_label(entry['cigar_id'])} is already on the wishlist"
        )
    entry["bought_on"] = None
    entry["purchase_id"] = None
    entry["updated_at"] = dt_util.utcnow().isoformat()
    manager._changed(Change("updated", COLLECTION, entry_id))  # noqa: SLF001
    return entry


def mark_bought(manager: VitolaManager, purchase: dict[str, Any]) -> dict[str, Any] | None:
    """A purchase was saved: tick off its cigar's active entry, if any."""
    entry = active_for(manager, purchase["cigar_id"])
    if entry is None:
        return None
    entry["bought_on"] = (
        purchase.get("ordered_on")
        or purchase.get("received_on")
        or dt_util.now().date().isoformat()
    )
    entry["purchase_id"] = purchase["id"]
    entry["updated_at"] = dt_util.utcnow().isoformat()
    manager._changed(Change("updated", COLLECTION, entry["id"]))  # noqa: SLF001
    return entry


def check_cigar_delete(manager: VitolaManager, cigar_id: str) -> None:
    """Refuse deleting a cigar that is on the list (SPEC §4, like purchases and reviews)."""
    if active_for(manager, cigar_id) is not None:
        raise VitolaError("in_use", "Take this cigar off the wishlist first")


def drop_cigar(manager: VitolaManager, cigar_id: str) -> None:
    """The cigar is being deleted: its bought entries go with it."""
    entries = _entries(manager)
    for entry_id in [eid for eid, e in entries.items() if e["cigar_id"] == cigar_id]:
        del entries[entry_id]


def summary(manager: VitolaManager, entry: dict[str, Any]) -> dict[str, Any]:
    """What actions, events and the sensor say about an entry."""
    return {
        "entry_id": entry["id"],
        "cigar_id": entry["cigar_id"],
        "cigar": manager.cigar_label(entry["cigar_id"]),
        "priority": entry["priority"],
        "note": entry["note"],
        "quantity": entry["quantity"],
        "product_url": entry["product_url"],
        "added_at": entry["created_at"],
        "added_by": entry["created_by"],
        "in_stock": manager.cigar_stock(entry["cigar_id"]),
    }
