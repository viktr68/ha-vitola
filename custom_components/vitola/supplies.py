"""Supplies: humidity packs, beads, butane and other consumables (SPEC §4d).

One shared list for the household, counted by hand. No prices, stores or
reordering (SPEC §1). A count going down to or under a supply's threshold fires
`low_stock` on the activity event, with `supply` where a cigar's has `cigar`.
"""

from __future__ import annotations

from typing import Any
import uuid

import voluptuous as vol

from homeassistant.util import dt as dt_util

from .manager import EVENT_LOW_STOCK, Change, VitolaError, VitolaManager, _validate
from .models import REQUIRED, Fields, _name, _optional, _text, create_schema, defaults, update_schema

COLLECTION = "supplies"
KINDS = ["humidity_pack", "beads", "butane", "matches", "cedar", "other"]
HUMIDITY_PACK = "humidity_pack"
# Humidor humidification values that use packs of one RH: "boveda_69" -> 69.
_PACK_PREFIX = "boveda_"

_count = vol.All(vol.Coerce(int), vol.Range(min=0))

SUPPLY_FIELDS: Fields = {
    "name": (_name, REQUIRED),
    "kind": (vol.In(KINDS), "other"),
    "rh": (_optional(vol.All(vol.Coerce(int), vol.Range(min=40, max=90))), None),
    "size": (_text, ""),
    "count": (_count, 0),
    "unit": (_text, ""),
    "low_stock_threshold": (_optional(_count), None),
    "note": (_text, ""),
}
CREATE_SCHEMA = create_schema(SUPPLY_FIELDS)
UPDATE_SCHEMA = update_schema(SUPPLY_FIELDS)


def _supplies(manager: VitolaManager) -> dict[str, dict[str, Any]]:
    return manager.data.setdefault(COLLECTION, {})


def fill_defaults(manager: VitolaManager) -> None:
    """Make the collection when an older store has none; give older supplies new fields."""
    base = defaults(SUPPLY_FIELDS)
    for supply in _supplies(manager).values():
        for key, value in base.items():
            supply.setdefault(key, value)


def get(manager: VitolaManager, supply_id: str | None) -> dict[str, Any]:
    supply = _supplies(manager).get(supply_id or "")
    if supply is None:
        raise VitolaError("not_found", "no_supply", id=str(supply_id))
    return supply


def _tidy(supply: dict[str, Any]) -> None:
    """RH belongs to humidity packs only."""
    if supply["kind"] != HUMIDITY_PACK:
        supply["rh"] = None


def add(manager: VitolaManager, values: dict[str, Any], user_id: str | None = None) -> dict[str, Any]:
    clean = _validate(CREATE_SCHEMA, values)
    now = dt_util.utcnow().isoformat()
    supply = defaults(SUPPLY_FIELDS) | clean
    supply |= {"id": uuid.uuid4().hex, "created_at": now, "updated_at": now, "created_by": user_id}
    _tidy(supply)
    _supplies(manager)[supply["id"]] = supply
    manager._changed(Change("created", COLLECTION, supply["id"]))  # noqa: SLF001
    return supply


def update(manager: VitolaManager, supply_id: str, values: dict[str, Any]) -> dict[str, Any]:
    supply = get(manager, supply_id)
    clean = _validate(UPDATE_SCHEMA, values)
    before = supply["count"]
    supply.update(clean)
    _tidy(supply)
    supply["updated_at"] = dt_util.utcnow().isoformat()
    manager._changed(Change("updated", COLLECTION, supply_id))  # noqa: SLF001
    _check_low(manager, supply, before)
    return supply


def remove(manager: VitolaManager, supply_id: str) -> None:
    get(manager, supply_id)
    del _supplies(manager)[supply_id]
    manager._changed(Change("deleted", COLLECTION, supply_id))  # noqa: SLF001


def adjust(manager: VitolaManager, supply_id: str, delta: int) -> dict[str, Any]:
    """The − and + on a row. The count never goes below 0."""
    supply = get(manager, supply_id)
    return _set_count(manager, supply, supply["count"] + delta)


def take(
    manager: VitolaManager, supply_id: str, quantity: int, humidor_id: str | None = None
) -> dict[str, Any]:
    """Packs taken for a humidor's change (SPEC §4d). Never refused for lack of
    stock: taking more than are left leaves 0. The humidor remembers how many it
    took, for next time."""
    supply = get(manager, supply_id)
    humidor = manager.get("humidors", humidor_id) if humidor_id else None
    if quantity < 1:
        raise VitolaError("invalid", "take_at_least_one")
    taken = min(quantity, supply["count"])
    _set_count(manager, supply, supply["count"] - quantity)
    if humidor is not None and humidor.get("humidification_packs") != quantity:
        humidor["humidification_packs"] = quantity
        humidor["updated_at"] = dt_util.utcnow().isoformat()
        manager._changed(Change("updated", "humidors", humidor["id"]))  # noqa: SLF001
    return {"supply": supply, "taken": taken}


def _set_count(manager: VitolaManager, supply: dict[str, Any], count: int) -> dict[str, Any]:
    before = supply["count"]
    count = max(0, count)
    if count == before:
        return supply
    supply["count"] = count
    supply["updated_at"] = dt_util.utcnow().isoformat()
    manager._changed(Change("updated", COLLECTION, supply["id"]))  # noqa: SLF001
    _check_low(manager, supply, before)
    return supply


def is_low(supply: dict[str, Any]) -> bool:
    threshold = supply.get("low_stock_threshold")
    return threshold is not None and supply["count"] <= threshold


def _check_low(manager: VitolaManager, supply: dict[str, Any], before: int) -> None:
    """Fire low_stock when the count went down and ends at or under the threshold."""
    if supply["count"] < before and is_low(supply):
        manager._fire(  # noqa: SLF001
            EVENT_LOW_STOCK,
            {
                "supply_id": supply["id"],
                "supply": supply["name"],
                "kind": supply["kind"],
                "rh": supply["rh"],
                "unit": supply["unit"],
                "remaining": supply["count"],
                "threshold": supply["low_stock_threshold"],
            },
        )


def low(manager: VitolaManager) -> list[dict[str, Any]]:
    """Supplies at or under their threshold, fewest left first."""
    return [
        summary(s)
        for s in sorted(
            (s for s in _supplies(manager).values() if is_low(s)),
            key=lambda s: (s["count"], s["name"].casefold()),
        )
    ]


def summary(supply: dict[str, Any]) -> dict[str, Any]:
    """What the sensor says about a supply."""
    return {
        "supply_id": supply["id"],
        "name": supply["name"],
        "kind": supply["kind"],
        "rh": supply["rh"],
        "size": supply["size"],
        "count": supply["count"],
        "unit": supply["unit"],
        "threshold": supply["low_stock_threshold"],
    }


def pack_rh(humidification: str | None) -> int | None:
    """The RH of the packs a humidor uses: "boveda_69" -> 69; None for beads and the rest."""
    if humidification and humidification.startswith(_PACK_PREFIX):
        try:
            return int(humidification.removeprefix(_PACK_PREFIX))
        except ValueError:
            return None
    return None


def packs_for(manager: VitolaManager, humidification: str | None) -> list[dict[str, Any]]:
    """Humidity packs of the RH a humidor uses, the one with most left first."""
    rh = pack_rh(humidification)
    if rh is None:
        return []
    return sorted(
        (s for s in _supplies(manager).values() if s["kind"] == HUMIDITY_PACK and s["rh"] == rh),
        key=lambda s: (-s["count"], s["name"].casefold()),
    )
