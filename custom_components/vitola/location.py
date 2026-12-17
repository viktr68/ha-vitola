"""Where was I? The place of a smoke from the user's own location (SPEC §5).

Off until the user turns on "Place from my location". Reads only the `person`
whose `user_id` is the HA user asking, from the live state or the recorder,
and never sends anything out. Anything missing (no recorder, no person, no
GPS) means no suggestion, never an error.
"""

from __future__ import annotations

from datetime import datetime
from typing import Any

from homeassistant.const import ATTR_LATITUDE, ATTR_LONGITUDE, STATE_HOME
from homeassistant.core import HomeAssistant, State
from homeassistant.util import dt as dt_util
from homeassistant.util.location import distance

from .conditions import _states_at, _usable
from .manager import VitolaManager

# A saved place counts as "here" within this distance of the person.
NEAR_M = 300


def _person_of(hass: HomeAssistant, user_id: str | None) -> str | None:
    """The person entity linked to this HA user, if any."""
    if not user_id:
        return None
    for state in hass.states.async_all("person"):
        if state.attributes.get("user_id") == user_id:
            return state.entity_id
    return None


def _coordinates(state: State) -> tuple[float, float] | None:
    try:
        lat = float(state.attributes[ATTR_LATITUDE])
        lon = float(state.attributes[ATTR_LONGITUDE])
    except (KeyError, TypeError, ValueError):
        return None
    return lat, lon


def match_place(
    manager: VitolaManager, user_id: str | None, coordinates: tuple[float, float] | None, at_home: bool
) -> dict[str, Any]:
    """The place for a position: the nearest one within NEAR_M, else a home place when home."""
    places = list(manager.data["places"].values())
    if coordinates:
        best: tuple[float, dict[str, Any]] | None = None
        for place in places:
            if place.get("latitude") is None or place.get("longitude") is None:
                continue
            meters = distance(coordinates[0], coordinates[1], place["latitude"], place["longitude"])
            if meters is not None and meters <= NEAR_M and (best is None or meters < best[0]):
                best = (meters, place)
        if best:
            return {"place_id": best[1]["id"], "match": "near", "distance_m": round(best[0])}
    if at_home:
        homes = {p["id"]: p for p in places if p.get("is_home")}
        # Indoor or outdoor can't be told from a location: the home place this user smoked at last.
        mine = sorted(
            (
                r
                for r in manager.data["reviews"].values()
                if r.get("smoked_by") == user_id and r.get("place_id") in homes
            ),
            key=lambda r: (r.get("started_at") or "", r.get("created_at") or ""),
            reverse=True,
        )
        if mine:
            return {"place_id": mine[0]["place_id"], "match": "home"}
        if homes:
            return {"place_id": next(iter(homes)), "match": "home"}
    return {"place_id": None, "reason": "no_match"}


async def async_where(
    hass: HomeAssistant, manager: VitolaManager, user_id: str | None, when: datetime | None = None
) -> dict[str, Any]:
    """The suggested place for this user at `when` (default now)."""
    if not manager.settings.get("use_location"):
        return {"place_id": None, "reason": "off"}
    entity_id = _person_of(hass, user_id)
    if not entity_id:
        return {"place_id": None, "reason": "no_person"}
    states = await _states_at(hass, [entity_id], dt_util.as_utc(when or dt_util.utcnow()))
    state = states.get(entity_id)
    if not _usable(state):
        return {"place_id": None, "reason": "no_location"}
    coordinates = _coordinates(state)
    at_home = state.state == STATE_HOME
    if not coordinates and not at_home:
        return {"place_id": None, "reason": "no_location"}
    return match_place(manager, user_id, coordinates, at_home)


def my_location(hass: HomeAssistant, manager: VitolaManager, user_id: str | None) -> dict[str, Any]:
    """The user's person's current coordinates, for "Use my location" on a place."""
    if not manager.settings.get("use_location"):
        return {"latitude": None, "reason": "off"}
    entity_id = _person_of(hass, user_id)
    if not entity_id:
        return {"latitude": None, "reason": "no_person"}
    state = hass.states.get(entity_id)
    coordinates = _coordinates(state) if _usable(state) else None
    if not coordinates:
        return {"latitude": None, "reason": "no_location"}
    accuracy = state.attributes.get("gps_accuracy")
    return {
        "latitude": round(coordinates[0], 6),
        "longitude": round(coordinates[1], 6),
        "accuracy": accuracy if isinstance(accuracy, (int, float)) else None,
    }
