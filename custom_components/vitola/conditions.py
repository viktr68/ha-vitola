"""Conditions during a smoke, from Home Assistant's own history (SPEC §5).

Phase 2 covers the at-home sources:
- indoor at home: the place's temperature / humidity / PM2.5 sensors;
- outdoor at home: the weather entity, with the place's own outdoor sensors
  taking precedence for temperature and humidity.
Away from home, outdoors: Open-Meteo for the place's coordinates, only when
the user has turned on "Weather away from home" (openmeteo.py).

Values are read for `started_at`, not for when the review is saved. Recent
times use the live state; older ones read the recorder. Without the recorder
only the live state is available, so older times stay empty.
"""

from __future__ import annotations

from datetime import datetime, timedelta
import logging
from typing import Any

from homeassistant.const import ATTR_UNIT_OF_MEASUREMENT, STATE_UNAVAILABLE, STATE_UNKNOWN
from homeassistant.core import HomeAssistant, State
from homeassistant.util import dt as dt_util

from . import openmeteo
from .manager import VitolaManager

_LOGGER = logging.getLogger(__name__)

# Within this long of now, the live state is the value at the time.
LIVE_WINDOW = timedelta(minutes=2)
HUMIDOR_WINDOW = timedelta(days=7)

_WEATHER_VALUES = (
    # condition key, weather attribute, unit attribute
    ("temperature", "temperature", "temperature_unit"),
    ("humidity", "humidity", None),
    ("dew_point", "dew_point", "temperature_unit"),
    ("wind_speed", "wind_speed", "wind_speed_unit"),
    ("wind_gust", "wind_gust_speed", "wind_speed_unit"),
)


def _recorder_loaded(hass: HomeAssistant) -> bool:
    return "recorder" in hass.config.components


def _number(value: Any) -> float | None:
    try:
        number = float(value)
    except (TypeError, ValueError):
        return None
    return round(number, 1)


def _usable(state: State | None) -> bool:
    return state is not None and state.state not in (STATE_UNAVAILABLE, STATE_UNKNOWN)


async def _states_at(
    hass: HomeAssistant, entity_ids: list[str], when: datetime
) -> dict[str, State]:
    """Each entity's state as it was at `when`."""
    entity_ids = [e for e in dict.fromkeys(entity_ids) if e]
    if not entity_ids:
        return {}
    if when >= dt_util.utcnow() - LIVE_WINDOW:
        return {e: s for e in entity_ids if (s := hass.states.get(e)) is not None}
    if not _recorder_loaded(hass):
        return {}

    from homeassistant.components.recorder import get_instance, history  # noqa: PLC0415

    # The first state returned is the one in effect at start_time.
    found = await get_instance(hass).async_add_executor_job(
        lambda: history.get_significant_states(
            hass,
            when,
            when + timedelta(seconds=1),
            entity_ids,
            include_start_time_state=True,
            significant_changes_only=False,
        )
    )
    return {e: states[0] for e, states in found.items() if states and isinstance(states[0], State)}


def _from_sensor(state: State | None) -> dict[str, Any] | None:
    if not _usable(state):
        return None
    value = _number(state.state)
    if value is None:
        return None
    return {
        "value": value,
        "unit": state.attributes.get(ATTR_UNIT_OF_MEASUREMENT),
        "source": state.entity_id,
    }


def _from_weather(state: State | None) -> dict[str, dict[str, Any]]:
    out: dict[str, dict[str, Any]] = {}
    if not _usable(state):
        return out
    for key, attribute, unit_attribute in _WEATHER_VALUES:
        value = _number(state.attributes.get(attribute))
        if value is None:
            continue
        unit = state.attributes.get(unit_attribute) if unit_attribute else "%"
        out[key] = {"value": value, "unit": unit, "source": state.entity_id}
    out["condition"] = {"value": state.state, "unit": None, "source": state.entity_id}
    return out


async def humidor_average(
    hass: HomeAssistant, entity_id: str, until: datetime
) -> dict[str, Any] | None:
    """Time-weighted average humidity over the 7 days before `until`, with min and max."""
    if not _recorder_loaded(hass):
        return None

    from homeassistant.components.recorder import get_instance, history  # noqa: PLC0415

    start = until - HUMIDOR_WINDOW
    found = await get_instance(hass).async_add_executor_job(
        lambda: history.get_significant_states(
            hass,
            start,
            until,
            [entity_id],
            include_start_time_state=True,
            significant_changes_only=False,
            no_attributes=True,
        )
    )
    states = [s for s in found.get(entity_id, []) if isinstance(s, State)]
    points: list[tuple[datetime, float]] = []
    for state in states:
        value = _number(state.state) if _usable(state) else None
        if value is not None:
            points.append((max(state.last_updated, start), value))
    if not points:
        return None
    total = weighted = 0.0
    for (at, value), (next_at, _) in zip(points, [*points[1:], (until, 0.0)]):
        seconds = max((next_at - at).total_seconds(), 0.0)
        weighted += value * seconds
        total += seconds
    values = [v for _, v in points]
    average = weighted / total if total else values[-1]
    unit = states[-1].attributes.get(ATTR_UNIT_OF_MEASUREMENT) if states else None
    return {
        "value": round(average, 1),
        "unit": unit or "%",
        "source": entity_id,
        "min": min(values),
        "max": max(values),
    }


def _away_weather(manager: VitolaManager, place: dict[str, Any], setting: str | None) -> bool:
    """Open-Meteo applies: turned on, an outdoor smoke, a place with coordinates."""
    return (
        bool(manager.settings.get("online_weather"))
        and (setting or place["setting"]) != "indoor"
        and place.get("latitude") is not None
        and place.get("longitude") is not None
    )


async def async_conditions(
    hass: HomeAssistant,
    manager: VitolaManager,
    *,
    place_id: str | None,
    started_at: datetime,
    humidor_id: str | None = None,
    setting: str | None = None,
) -> dict[str, dict[str, Any]]:
    """Everything Vitola can fill in for a smoke at `place_id` at `started_at`."""
    out: dict[str, dict[str, Any]] = {}
    place = manager.data["places"].get(place_id or "")
    if place is not None and place["is_home"]:
        setting = setting or place["setting"]
        sensors = {
            "temperature": place["temperature_entity"],
            "humidity": place["humidity_entity"],
            "pm25": place.get("pm25_entity"),
        }
        weather_entity = manager.settings["weather_entity"] if setting != "indoor" else None
        states = await _states_at(hass, [*sensors.values(), weather_entity], started_at)
        if weather_entity:
            out |= _from_weather(states.get(weather_entity))
        for key, entity_id in sensors.items():
            if entity_id and (value := _from_sensor(states.get(entity_id))):
                out[key] = value
    elif place is not None and _away_weather(manager, place, setting):
        try:
            out |= await openmeteo.async_weather(hass, place["latitude"], place["longitude"], started_at)
        except Exception:  # noqa: BLE001 - outside weather is a nice-to-have; never block a review
            _LOGGER.exception("Could not read Open-Meteo for %s", place["name"])

    humidor = manager.data["humidors"].get(humidor_id or "")
    if humidor is not None and humidor["humidity_entity"]:
        try:
            average = await humidor_average(hass, humidor["humidity_entity"], started_at)
        except Exception:  # noqa: BLE001 - history is a nice-to-have; never block a review
            _LOGGER.exception("Could not read humidor history for %s", humidor["name"])
            average = None
        if average:
            out["humidor_humidity_7d"] = average
    return out
