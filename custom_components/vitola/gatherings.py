"""Gatherings: smoking with others (SPEC §4b).

A gathering is one occasion several people smoked at. It holds what is common
(place, time, setting, conditions, title, notes, photos) and one line per
person present:

- an HA user line {id, user_id}: that user's stick is an ordinary review with
  `gathering_id` set;
- a guest line {id, guest_id, cigar_id, purchase_id, cigar_text, score, note}:
  a stick from the host's stock is a give-away (one stick out of the holding,
  `given_away_count` + 1, a `given_away` entry linked to the gathering and the
  guest), so the stock rule holds unchanged; a guest who brought their own is a
  name and, optionally, what they smoked. `score`/`note` are the host's jotting
  of the guest's verdict, never a review and never in an average.

Guests are names only and stay on the box: nothing here goes into entity
attributes, events or logs.

Not to be confused with a live smoke session (one user's timer for one stick).
"""

from __future__ import annotations

from collections import Counter
from copy import deepcopy
from datetime import timedelta
from typing import TYPE_CHECKING, Any
import uuid

import voluptuous as vol

from homeassistant.core import HomeAssistant
from homeassistant.util import dt as dt_util

from .models import (
    CREATE_SCHEMAS,
    SETTINGS,
    _conditions,
    _datetime_str,
    _id,
    _name,
    _optional,
    _score,
    _str_list,
    _text,
    create_schema,
    defaults,
    update_schema,
)

if TYPE_CHECKING:
    from .manager import VitolaManager

EVENT_GATHERING_LOGGED = "gathering_logged"

# Open gatherings the Journal offers to join (SPEC §4b).
JOIN_WINDOW = timedelta(hours=24)

# The humidor's 7-day humidity belongs to each stick, not to the occasion.
PER_STICK_CONDITIONS = ("humidor_humidity_7d",)

GATHERING_FIELDS = {
    "started_at": (_datetime_str, None),
    "place_id": (_id, None),
    "setting": (_optional(vol.In(SETTINGS)), None),
    "title": (_text, ""),
    "notes": (_text, ""),
    "photo_ids": (_str_list, []),
    "conditions": (_conditions, None),
}
GATHERING_CREATE = create_schema(GATHERING_FIELDS)
GATHERING_UPDATE = update_schema(GATHERING_FIELDS)

GUEST_LINE_UPDATE = vol.Schema(
    {
        vol.Optional("cigar_text"): _text,
        vol.Optional("score"): _score,
        vol.Optional("note"): _text,
    }
)

# Fields a review takes from its gathering unless it gives its own.
_SHARED = ("started_at", "place_id", "setting")


def _new_id() -> str:
    return uuid.uuid4().hex


def _now() -> str:
    return dt_util.utcnow().isoformat()


def _error(code: str, message: str):
    from .manager import VitolaError  # noqa: PLC0415 - circular

    return VitolaError(code, message)


def _validate(schema: vol.Schema, values: dict[str, Any]) -> dict[str, Any]:
    from .manager import _validate as validate  # noqa: PLC0415 - circular

    return validate(schema, values)


def _changed(manager: VitolaManager, kind: str, collection: str, record_id: str | None) -> None:
    from .manager import Change  # noqa: PLC0415 - circular

    manager._changed(Change(kind, collection, record_id))  # noqa: SLF001


def shared_conditions(conditions: dict[str, Any] | None) -> dict[str, Any]:
    """Conditions without the per-stick ones."""
    return {k: v for k, v in (conditions or {}).items() if k not in PER_STICK_CONDITIONS}


def guest_name(manager: VitolaManager, guest_id: str | None) -> str:
    guest = manager.data["guests"].get(guest_id or "")
    return guest["name"] if guest else ""


def _norm(name: str) -> str:
    return " ".join(name.split()).casefold()


# ----- loading -------------------------------------------------------------------


def fill_defaults(manager: VitolaManager) -> None:
    """Give older records the fields this feature added."""
    manager.data.setdefault("gatherings", {})
    manager.data.setdefault("guests", {})
    for review in manager.data["reviews"].values():
        review.setdefault("gathering_id", None)
    base = defaults(GATHERING_FIELDS) | {"people": []}
    for gathering in manager.data["gatherings"].values():
        for key, value in base.items():
            gathering.setdefault(key, deepcopy(value))
        gathering["conditions"] = gathering["conditions"] or {}


# ----- reviews in a gathering ------------------------------------------------------


def review_values(manager: VitolaManager, values: dict[str, Any]) -> dict[str, Any]:
    """A new review in a gathering takes place, time, setting and conditions from it."""
    gathering = manager.data["gatherings"].get(values.get("gathering_id") or "")
    if gathering is None:
        return values
    for key in _SHARED:
        if values.get(key) in (None, ""):
            values[key] = gathering[key]
    if not values.get("conditions"):
        values["conditions"] = deepcopy(shared_conditions(gathering["conditions"]))
    return values


def review_changed(manager: VitolaManager, review: dict[str, Any]) -> None:
    """A review joined a gathering: make sure its smoker is listed as present."""
    gathering = manager.data["gatherings"].get(review.get("gathering_id") or "")
    user_id = review.get("smoked_by")
    if gathering is None or not user_id:
        return
    if any(line.get("user_id") == user_id for line in gathering["people"]):
        return
    gathering["people"].append({"id": _new_id(), "user_id": user_id})
    gathering["updated_at"] = _now()
    _changed(manager, "updated", "gatherings", gathering["id"])


async def async_review_conditions(
    hass: HomeAssistant, manager: VitolaManager, gathering_id: str, humidor_id: str | None
) -> dict[str, Any]:
    """A joining review's conditions: the gathering's, plus its own humidor's."""
    from .conditions import async_conditions  # noqa: PLC0415 - circular

    gathering = manager.get("gatherings", gathering_id)
    out = deepcopy(shared_conditions(gathering["conditions"]))
    if humidor_id and gathering["started_at"]:
        own = await async_conditions(
            hass,
            manager,
            place_id=None,
            started_at=dt_util.parse_datetime(gathering["started_at"]),
            humidor_id=humidor_id,
        )
        out |= {k: v for k, v in own.items() if k in PER_STICK_CONDITIONS}
    return out


# ----- people lines -------------------------------------------------------------------


def _prepare_people(
    manager: VitolaManager,
    people: list[dict[str, Any]],
    taken: Counter[str],
    known_users: set[str] | None,
) -> list[dict[str, Any]]:
    """Check people lines without writing. `taken` counts sticks per holding so far."""
    prepared = []
    new_names: dict[str, str] = {}
    for number, raw in enumerate(people, 1):
        line = dict(raw)
        try:
            user_id = line.get("user_id") or None
            guest_id = line.get("guest_id") or None
            name = " ".join(str(line.get("guest_name") or "").split())
            if sum(bool(x) for x in (user_id, guest_id, name)) != 1:
                raise _error("invalid", "Say who: a Home Assistant user or a guest")
            if user_id and known_users is not None and user_id not in known_users:
                raise _error("invalid", "Unknown Home Assistant user")
            if guest_id:
                manager.get("guests", guest_id)
            if name:
                existing = find_guest(manager, name)
                if existing:
                    guest_id, name = existing["id"], ""
                else:
                    name = new_names.setdefault(_norm(name), name)
            holding_id = line.get("holding_id") or None
            cigar_id = line.get("cigar_id") or None
            if holding_id and cigar_id:
                raise _error("invalid", "A stick from stock already has its cigar")
            if holding_id:
                holding = manager.get("holdings", holding_id)
                taken[holding_id] += 1
                if taken[holding_id] > holding["quantity"]:
                    raise _error(
                        "invalid",
                        f"There are only {holding['quantity']} of "
                        f"{manager.cigar_label(manager.data['purchases'][holding['purchase_id']]['cigar_id'])} there",
                    )
            if cigar_id:
                manager.get("cigars", cigar_id)
            extra = _validate(GUEST_LINE_UPDATE, {k: line[k] for k in ("cigar_text", "score", "note") if k in line})
            if user_id and any(extra.get(k) for k in ("cigar_text", "score", "note")):
                raise _error("invalid", "A household member writes their own review")
        except Exception as err:
            from .manager import VitolaError  # noqa: PLC0415 - circular

            if isinstance(err, VitolaError) and len(people) > 1:
                raise _error(err.code, f"Person {number}: {err}") from err
            raise
        prepared.append(
            {
                "user_id": user_id,
                "guest_id": guest_id,
                "guest_name": name,
                "holding_id": holding_id,
                "cigar_id": cigar_id,
                **extra,
            }
        )
    return prepared


def find_guest(manager: VitolaManager, name: str) -> dict[str, Any] | None:
    """A remembered guest by name, ignoring case and spacing."""
    wanted = _norm(name)
    return next((g for g in manager.data["guests"].values() if _norm(g["name"]) == wanted), None)


def _guest(manager: VitolaManager, name: str, user_id: str | None) -> dict[str, Any]:
    existing = find_guest(manager, name)
    if existing:
        return existing
    now = _now()
    guest = {
        "id": _new_id(),
        "name": _name(name),
        "created_at": now,
        "updated_at": now,
        "created_by": user_id,
    }
    manager.data["guests"][guest["id"]] = guest
    _changed(manager, "created", "guests", guest["id"])
    return guest


def _write_people(
    manager: VitolaManager,
    gathering: dict[str, Any],
    prepared: list[dict[str, Any]],
    user_id: str | None,
) -> None:
    """Write checked people lines into a gathering that exists."""
    for item in prepared:
        if item["user_id"]:
            if not any(p.get("user_id") == item["user_id"] for p in gathering["people"]):
                gathering["people"].append({"id": _new_id(), "user_id": item["user_id"]})
            if item["holding_id"] or item["cigar_id"]:
                # Their stick, started for them; they add scores and notes themselves.
                manager.log_review(
                    {
                        "cigar_id": item["cigar_id"],
                        "smoked_by": item["user_id"],
                        "gathering_id": gathering["id"],
                    },
                    holding_id=item["holding_id"],
                    user_id=user_id,
                )
            continue
        guest_id = item["guest_id"] or _guest(manager, item["guest_name"], user_id)["id"]
        line = {
            "id": _new_id(),
            "guest_id": guest_id,
            "cigar_id": item["cigar_id"],
            "purchase_id": None,
            "cigar_text": item.get("cigar_text", ""),
            "score": item.get("score"),
            "note": item.get("note", ""),
        }
        if item["holding_id"]:
            result = manager.remove_sticks(
                item["holding_id"], 1, "given_away", to=guest_name(manager, guest_id)
            )
            purchase = manager.data["purchases"][result["purchase_id"]]
            entry = purchase["given_away"][-1]
            entry["on"] = _local_date(gathering["started_at"])
            entry["gathering_id"] = gathering["id"]
            entry["guest_id"] = guest_id
            line["cigar_id"] = purchase["cigar_id"]
            line["purchase_id"] = purchase["id"]
        gathering["people"].append(line)


def _local_date(iso: str | None) -> str:
    parsed = dt_util.parse_datetime(iso or "")
    return dt_util.as_local(parsed).date().isoformat() if parsed else dt_util.now().date().isoformat()


# ----- gatherings ---------------------------------------------------------------------------


def _check_own(
    manager: VitolaManager, own: dict[str, Any] | None, taken: Counter[str]
) -> None:
    """The logger's own review, checked without writing."""
    if own is None:
        return
    values = dict(own.get("review") or {})
    holding_id = own.get("holding_id")
    new_cigar = own.get("new_cigar")
    if holding_id:
        holding = manager.get("holdings", holding_id)
        taken[holding_id] += 1
        if taken[holding_id] > holding["quantity"]:
            raise _error("invalid", f"There are only {holding['quantity']} sticks there")
        values["cigar_id"] = manager.data["purchases"][holding["purchase_id"]]["cigar_id"]
    if new_cigar is not None:
        _validate(CREATE_SCHEMAS["cigars"], new_cigar)
        values["cigar_id"] = "pending"
    clean = _validate(CREATE_SCHEMAS["reviews"], values)
    if new_cigar is None:
        manager.get("cigars", clean["cigar_id"])
    manager._check_photos("reviews", None, clean)  # noqa: SLF001


def log_gathering(
    manager: VitolaManager,
    values: dict[str, Any],
    *,
    own: dict[str, Any] | None = None,
    people: list[dict[str, Any]] | None = None,
    known_users: set[str] | None = None,
    user_id: str | None = None,
    from_review_id: str | None = None,
) -> dict[str, Any]:
    """Save a gathering, the logger's review and everyone's sticks, all or nothing.

    `own` is {review, holding_id?, new_cigar?} for the logger's stick. `people`
    are the others: {user_id | guest_id | guest_name, holding_id?, cigar_id?,
    cigar_text?, score?, note?}. With `from_review_id` an existing review becomes
    the first smoke of a new gathering.
    """
    clean = _validate(GATHERING_CREATE, values)
    gathering = defaults(GATHERING_FIELDS) | clean
    gathering["conditions"] = shared_conditions(gathering["conditions"])
    source = None
    if from_review_id:
        source = manager.get("reviews", from_review_id)
        if source.get("gathering_id"):
            raise _error("invalid", "That smoke is already part of a gathering")
        for key in _SHARED:
            gathering[key] = gathering[key] or source[key]
        gathering["conditions"] = gathering["conditions"] or shared_conditions(source["conditions"])
    if gathering["place_id"]:
        place = manager.get("places", gathering["place_id"])
        gathering["setting"] = gathering["setting"] or place["setting"]
    gathering["started_at"] = gathering["started_at"] or _now()
    manager._check_photos("gatherings", None, gathering)  # noqa: SLF001
    taken: Counter[str] = Counter()
    _check_own(manager, own, taken)
    prepared = _prepare_people(manager, people or [], taken, known_users)
    if own is not None and (own.get("review") or {}).get("photo_ids"):
        if set(own["review"]["photo_ids"]) & set(gathering["photo_ids"]):
            raise _error("invalid", "The same photo is listed twice")

    # Everything is valid: now write.
    now = _now()
    gathering |= {"id": _new_id(), "created_at": now, "updated_at": now, "created_by": user_id}
    gathering["people"] = []
    manager.data["gatherings"][gathering["id"]] = gathering
    manager._sync_photos("gatherings", gathering["id"], {}, gathering)  # noqa: SLF001
    if source is not None:
        manager.update("reviews", source["id"], {"gathering_id": gathering["id"]})
    if own is not None:
        review = dict(own.get("review") or {}) | {"gathering_id": gathering["id"]}
        review.setdefault("smoked_by", user_id)
        manager.log_review(
            review,
            holding_id=own.get("holding_id"),
            new_cigar=own.get("new_cigar"),
            user_id=user_id,
        )
    _write_people(manager, gathering, prepared, user_id)
    _changed(manager, "created", "gatherings", gathering["id"])
    manager._fire(EVENT_GATHERING_LOGGED, summary(manager, gathering))  # noqa: SLF001
    return gathering


def summary(manager: VitolaManager, gathering: dict[str, Any]) -> dict[str, Any]:
    """For the activity event and action responses: counts only, never names."""
    place = manager.data["places"].get(gathering["place_id"] or "")
    users = {p["user_id"] for p in gathering["people"] if p.get("user_id")}
    guests = sum(1 for p in gathering["people"] if not p.get("user_id"))
    return {
        "gathering_id": gathering["id"],
        "place": place["name"] if place else None,
        "setting": gathering["setting"],
        "started_at": gathering["started_at"],
        "people": len(users) + guests,
        "household": len(users),
        "guests": guests,
    }


def add_people(
    manager: VitolaManager,
    gathering_id: str,
    people: list[dict[str, Any]],
    *,
    known_users: set[str] | None = None,
    user_id: str | None = None,
) -> dict[str, Any]:
    """Add people (and their sticks) to a gathering, all or nothing."""
    gathering = manager.get("gatherings", gathering_id)
    prepared = _prepare_people(manager, people, Counter(), known_users)
    _write_people(manager, gathering, prepared, user_id)
    gathering["updated_at"] = _now()
    _changed(manager, "updated", "gatherings", gathering_id)
    return gathering


def update_person(
    manager: VitolaManager, gathering_id: str, line_id: str, values: dict[str, Any]
) -> dict[str, Any]:
    """Change a guest's verdict or what they brought."""
    gathering = manager.get("gatherings", gathering_id)
    line = _line(gathering, line_id)
    if line.get("user_id"):
        raise _error("invalid", "A household member's smoke is their review")
    clean = _validate(GUEST_LINE_UPDATE, values)
    line.update(clean)
    gathering["updated_at"] = _now()
    _changed(manager, "updated", "gatherings", gathering_id)
    return gathering


def remove_person(manager: VitolaManager, gathering_id: str, line_id: str) -> dict[str, Any]:
    """Take a person off a gathering. Reviews and given-away sticks stay, unlinked."""
    gathering = manager.get("gatherings", gathering_id)
    line = _line(gathering, line_id)
    if line.get("user_id"):
        for review in manager.data["reviews"].values():
            if review["gathering_id"] == gathering_id and review["smoked_by"] == line["user_id"]:
                review["gathering_id"] = None
                review["updated_at"] = _now()
    else:
        _unlink_given(manager, gathering_id, line)
    gathering["people"] = [p for p in gathering["people"] if p["id"] != line_id]
    gathering["updated_at"] = _now()
    _changed(manager, "updated", "gatherings", gathering_id)
    return gathering


def _line(gathering: dict[str, Any], line_id: str) -> dict[str, Any]:
    line = next((p for p in gathering["people"] if p["id"] == line_id), None)
    if line is None:
        raise _error("not_found", f"No person {line_id} in that gathering")
    return line


def _unlink_given(manager: VitolaManager, gathering_id: str, line: dict[str, Any]) -> None:
    """The guest's stick stays given away; only the link to the gathering goes."""
    purchase = manager.data["purchases"].get(line.get("purchase_id") or "")
    if purchase is None:
        return
    for entry in purchase["given_away"]:
        if entry.get("gathering_id") == gathering_id and entry.get("guest_id") == line.get("guest_id"):
            entry.pop("gathering_id", None)
            return


def update_gathering(
    manager: VitolaManager, gathering_id: str, values: dict[str, Any]
) -> dict[str, Any]:
    """Change what is common. Linked reviews that still hold the old value follow."""
    gathering = manager.get("gatherings", gathering_id)
    clean = _validate(GATHERING_UPDATE, values)
    if "conditions" in clean:
        clean["conditions"] = shared_conditions(clean["conditions"] or {})
    if clean.get("place_id"):
        manager.get("places", clean["place_id"])
    if "started_at" in clean and not clean["started_at"]:
        raise _error("invalid", "A gathering needs a time")
    merged = gathering | clean
    manager._check_photos("gatherings", gathering_id, merged)  # noqa: SLF001
    old = deepcopy(gathering)
    gathering.update(clean)
    gathering["updated_at"] = _now()
    for review in manager.data["reviews"].values():
        if review["gathering_id"] != gathering_id:
            continue
        touched = False
        for key in _SHARED:
            if key in clean and review[key] == old[key] and review[key] != gathering[key]:
                review[key] = gathering[key]
                touched = True
        if "conditions" in clean and shared_conditions(review["conditions"]) == old["conditions"]:
            own = {k: v for k, v in review["conditions"].items() if k in PER_STICK_CONDITIONS}
            review["conditions"] = deepcopy(gathering["conditions"]) | own
            touched = True
        if touched:
            review["updated_at"] = _now()
            _changed(manager, "updated", "reviews", review["id"])
    if "started_at" in clean:
        for purchase in manager.data["purchases"].values():
            for entry in purchase["given_away"]:
                if entry.get("gathering_id") == gathering_id:
                    entry["on"] = _local_date(gathering["started_at"])
    manager._sync_photos("gatherings", gathering_id, old, gathering)  # noqa: SLF001
    _changed(manager, "updated", "gatherings", gathering_id)
    return gathering


def open_for(manager: VitolaManager, user_id: str, now=None) -> list[dict[str, Any]]:
    """Gatherings from the last day this user has not added a smoke to."""
    now = now or dt_util.utcnow()
    cutoff = (now - JOIN_WINDOW).isoformat()
    mine = {
        r["gathering_id"]
        for r in manager.data["reviews"].values()
        if r["gathering_id"] and r["smoked_by"] == user_id
    }
    return [
        g
        for g in manager.data["gatherings"].values()
        if g["id"] not in mine and cutoff <= (g["started_at"] or "") <= now.isoformat()
    ]


# ----- guests -------------------------------------------------------------------------------


def rename_guest(manager: VitolaManager, guest_id: str, name: str) -> dict[str, Any]:
    guest = manager.get("guests", guest_id)
    name = _validate(vol.Schema({vol.Required("name"): _name}), {"name": name})["name"]
    other = find_guest(manager, name)
    if other is not None and other["id"] != guest_id:
        raise _error("invalid", f"{other['name']} is already a guest; merge them instead")
    guest["name"] = " ".join(name.split())
    guest["updated_at"] = _now()
    for entry in _given_to(manager, guest_id):
        entry["to"] = guest["name"]
    _changed(manager, "updated", "guests", guest_id)
    return guest


def merge_guests(manager: VitolaManager, source_id: str, target_id: str) -> dict[str, Any]:
    """Every reference to `source` moves to `target`; `source` is forgotten."""
    manager.get("guests", source_id)
    target = manager.get("guests", target_id)
    if source_id == target_id:
        raise _error("invalid", "Pick two different guests")
    for gathering in manager.data["gatherings"].values():
        for line in gathering["people"]:
            if line.get("guest_id") == source_id:
                line["guest_id"] = target_id
    for entry in _given_to(manager, source_id):
        entry["guest_id"] = target_id
        entry["to"] = target["name"]
    del manager.data["guests"][source_id]
    _changed(manager, "deleted", "guests", source_id)
    return target


def _given_to(manager: VitolaManager, guest_id: str) -> list[dict[str, Any]]:
    return [
        entry
        for purchase in manager.data["purchases"].values()
        for entry in purchase["given_away"]
        if entry.get("guest_id") == guest_id
    ]


# ----- deleting -----------------------------------------------------------------------------


def delete(manager: VitolaManager, collection: str, record_id: str) -> None:
    """Delete a gathering or forget a guest's name."""
    if collection == "gatherings":
        gathering = manager.get("gatherings", record_id)
        for review in manager.data["reviews"].values():
            if review["gathering_id"] == record_id:
                review["gathering_id"] = None
                review["updated_at"] = _now()
        for purchase in manager.data["purchases"].values():
            for entry in purchase["given_away"]:
                if entry.get("gathering_id") == record_id:
                    entry.pop("gathering_id")
        manager._sync_photos("gatherings", record_id, gathering, {})  # noqa: SLF001
        del manager.data["gatherings"][record_id]
        _changed(manager, "deleted", "gatherings", record_id)
        return
    # Forget a guest: the name goes everywhere; their sticks stay as an unnamed guest.
    manager.get("guests", record_id)
    for gathering in manager.data["gatherings"].values():
        for line in gathering["people"]:
            if line.get("guest_id") == record_id:
                line["guest_id"] = None
    for entry in _given_to(manager, record_id):
        entry["guest_id"] = None
        entry["to"] = ""
    del manager.data["guests"][record_id]
    _changed(manager, "deleted", "guests", record_id)


def on_delete(manager: VitolaManager, collection: str, record_id: str) -> None:
    """Refuse or tidy up when a record a gathering points at is deleted."""
    lines = [line for g in manager.data["gatherings"].values() for line in g["people"]]
    if collection == "places":
        used = sum(1 for g in manager.data["gatherings"].values() if g["place_id"] == record_id)
        if used:
            raise _error(
                "in_use", f"{used} {'gathering was' if used == 1 else 'gatherings were'} here"
            )
    if collection == "cigars" and any(line.get("cigar_id") == record_id for line in lines):
        raise _error("in_use", "A guest smoked this cigar at a gathering")
    if collection == "purchases":
        for line in lines:
            if line.get("purchase_id") == record_id:
                line["purchase_id"] = None
