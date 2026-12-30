"""The household's drinks and their kinds (SPEC §13.3).

A review keeps its drink as typed (`pairing_drink`); one record here per name says what kind of
drink that name is. Names are compared as everywhere else: case, accents and punctuation ignored.
A name gets its record the first time a smoke with it is saved, its kind guessed from plain words
(`pairings.guess`) or left open.
"""

from __future__ import annotations

from collections import Counter
from typing import Any
import uuid

import voluptuous as vol

from homeassistant.util import dt as dt_util

from . import pairing
from .manager import Change, VitolaError, VitolaManager, _validate
from .models import REQUIRED, Fields, _name, _optional, create_schema, defaults, update_schema
from .pairings import KINDS, drink_key, guess, kinds_of
from .picker import _score_on_scale

COLLECTION = "drinks"

DRINK_FIELDS: Fields = {
    "name": (_name, REQUIRED),
    "kind": (_optional(vol.In(list(KINDS))), None),
}
CREATE_SCHEMA = create_schema(DRINK_FIELDS)
UPDATE_SCHEMA = update_schema(DRINK_FIELDS)


def _now() -> str:
    return dt_util.utcnow().isoformat()


def _drinks(manager: VitolaManager) -> dict[str, dict[str, Any]]:
    return manager.data.setdefault(COLLECTION, {})


def new_record(name: str, kind: str | None, user_id: str | None = None) -> dict[str, Any]:
    """A drink ready to store; also for an import, which writes its records itself."""
    now = _now()
    clean = _validate(CREATE_SCHEMA, {"name": " ".join(name.split()), "kind": kind})
    return defaults(DRINK_FIELDS) | clean | {
        "id": uuid.uuid4().hex,
        "created_at": now,
        "updated_at": now,
        "created_by": user_id,
    }


def fill_defaults(manager: VitolaManager) -> None:
    """Make the collection when an older store has none. While it is empty, every distinct drink
    on the reviews gets a record, so drinks typed before this existed are there to sort."""
    drinks = _drinks(manager)
    for drink in drinks.values():
        # A kind this version doesn't know (a file from a newer one) is no kind.
        if drink.setdefault("kind", None) not in KINDS:
            drink["kind"] = None
    if drinks:
        return
    seen: set[str] = set()
    for review in sorted(manager.data["reviews"].values(), key=lambda r: r.get("started_at") or ""):
        name = (review.get("pairing_drink") or "").strip()
        if not name or (key := drink_key(name)) in seen:
            continue
        seen.add(key)
        drink = new_record(name, guess(name))
        drinks[drink["id"]] = drink
    if drinks:
        manager._store.async_schedule_save()  # noqa: SLF001


def find(manager: VitolaManager, name: str) -> dict[str, Any] | None:
    key = drink_key(name)
    return next((d for d in _drinks(manager).values() if drink_key(d["name"]) == key), None) if key else None


def _add(manager: VitolaManager, name: str, kind: str | None, user_id: str | None) -> dict[str, Any]:
    drink = new_record(name, kind, user_id)
    _drinks(manager)[drink["id"]] = drink
    manager._changed(Change("created", COLLECTION, drink["id"]))  # noqa: SLF001
    return drink


def remember(manager: VitolaManager, name: str | None, user_id: str | None = None) -> None:
    """A smoke was saved with this drink: a new name gets a record, its kind guessed."""
    name = (name or "").strip()
    if name and find(manager, name) is None:
        _add(manager, name, guess(name), user_id)


def look_up(manager: VitolaManager, name: str) -> dict[str, Any]:
    """What the form needs for a typed drink: its kind, and whether to ask for one. It asks only
    for a name Vitola has no record of and no word tells, so once per name."""
    drink = find(manager, name)
    kind = drink["kind"] if drink else guess(name)
    return {"known": drink is not None, "kind": kind, "ask": bool(name.strip()) and drink is None and kind is None}


def answer(
    manager: VitolaManager, name: str, kind: str | None, user_id: str | None = None
) -> dict[str, Any]:
    """The answer to "What kind of drink is it?"; None is Skip, remembered so it isn't asked again.
    A drink that has a kind keeps it: changing one is done in Settings."""
    drink = find(manager, name)
    if drink is None:
        return _add(manager, name, kind, user_id)
    if kind and not drink["kind"]:
        return update(manager, drink["id"], {"kind": kind})
    return drink


def _with_name(manager: VitolaManager, name: str) -> list[tuple[str, dict[str, Any]]]:
    """(collection, record) of every review and running smoke with this drink."""
    key = drink_key(name)
    return [
        (collection, record)
        for collection in ("reviews", "sessions")
        for record in manager.data[collection].values()
        if key and drink_key(record.get("pairing_drink") or "") == key
    ]


def in_use(manager: VitolaManager, drink: dict[str, Any]) -> bool:
    """Whether a smoke has this drink."""
    return bool(_with_name(manager, drink["name"]))


def _retext(manager: VitolaManager, old: str, new: str) -> None:
    """Reviews with one name get another. Their `updated_at` stays: nobody edited the smoke, and
    "Undo import" refuses for smokes edited since."""
    for collection, record in _with_name(manager, old):
        if record["pairing_drink"] != new:
            record["pairing_drink"] = new
            manager._changed(Change("updated", collection, record["id"]))  # noqa: SLF001


def update(manager: VitolaManager, drink_id: str, values: dict[str, Any]) -> dict[str, Any]:
    """Rename a drink (its reviews follow) or set its kind."""
    drink = manager.get(COLLECTION, drink_id)
    clean = _validate(UPDATE_SCHEMA, values)
    if "name" in clean:
        clean["name"] = " ".join(clean["name"].split())
        other = find(manager, clean["name"])
        if other is not None and other["id"] != drink_id:
            raise VitolaError("invalid", "drink_exists", name=other["name"])
        if clean["name"] != drink["name"]:
            _retext(manager, drink["name"], clean["name"])
    drink.update(clean)
    drink["updated_at"] = _now()
    manager._changed(Change("updated", COLLECTION, drink_id))  # noqa: SLF001
    return drink


def merge(manager: VitolaManager, source_id: str, target_id: str) -> dict[str, Any]:
    """`source`'s reviews get `target`'s name; `source` is forgotten. A target without a kind
    takes the source's."""
    source = manager.get(COLLECTION, source_id)
    target = manager.get(COLLECTION, target_id)
    if source_id == target_id:
        raise VitolaError("invalid", "pick_two_drinks")
    _retext(manager, source["name"], target["name"])
    if not target["kind"] and source["kind"]:
        target["kind"] = source["kind"]
    target["updated_at"] = _now()
    del _drinks(manager)[source_id]
    manager._changed(Change("updated", COLLECTION, target_id))  # noqa: SLF001
    manager._changed(Change("deleted", COLLECTION, source_id))  # noqa: SLF001
    return target


def remove(manager: VitolaManager, drink_id: str) -> None:
    """Forget a drink and its kind; reviews keep their text."""
    manager.get(COLLECTION, drink_id)
    del _drinks(manager)[drink_id]
    manager._changed(Change("deleted", COLLECTION, drink_id))  # noqa: SLF001


def listed(manager: VitolaManager) -> list[dict[str, Any]]:
    """Every drink with how many smokes had it, most used first."""
    used = Counter(drink_key(r.get("pairing_drink") or "") for r in manager.data["reviews"].values())
    rows = [d | {"smokes": used[drink_key(d["name"])]} for d in _drinks(manager).values()]
    return sorted(rows, key=lambda d: (-d["smokes"], d["name"].casefold()))


def kinds_for_panel() -> list[dict[str, Any]]:
    """The kinds in the table's order, for the panel's lists."""
    return [
        {"kind": key, "family": kind.family, "alcohol": kind.alcohol}
        for key, kind in KINDS.items()
    ]


def suggest(
    manager: VitolaManager, cigar_id: str, *, user_id: str | None = None, alcohol: bool | None = None
) -> dict[str, Any]:
    """What goes with a cigar (pairing.py), for this household. `alcohol=False` leaves it out this
    once; True can't bring it back when Settings has it off."""
    manager.get("cigars", cigar_id)
    kinds = kinds_of(manager.data)
    return pairing.suggest(
        manager.data,
        cigar_id,
        user_id=user_id,
        kind_of=lambda name: kinds.get(drink_key(name)),
        alcohol=manager.settings["suggest_alcohol"] and alcohol is not False,
        show_score=lambda score: _score_on_scale(score, manager.settings["score_scale"]),
    )
