"""Conditions during a smoke, from Home Assistant's own history (SPEC §5).

Phase 2 covers the at-home sources:
- indoor at home: the place's temperature / humidity sensors and its air-quality
  sensors (PM2.5, VOC, CO2), kept in the sensor's own unit;
- outdoor at home: the weather entity, with the place's own outdoor sensors
  taking precedence for temperature and humidity.
Away from home, outdoors: Open-Meteo for the place's coordinates, only when
the user has turned on "Weather away from home" (openmeteo.py).

Values are read for `started_at`, not for when the review is saved. Recent
times use the live state; older ones read the recorder. Without the recorder
only the live state is available, so older times stay empty.

With a duration, numbers are the time-weighted average over the whole smoke,
with their min and max; the weather condition is the one in effect longest.
"""

from __future__ import annotations

from datetime import datetime, timedelta
import logging
from typing import Any

from homeassistant.const import ATTR_UNIT_OF_MEASUREMENT, STATE_UNAVAILABLE, STATE_UNKNOWN
from homeassistant.core import HomeAssistant, State
from homeassistant.util import dt as dt_util

from . import calibration, climate, openmeteo, pauses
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
    hass: HomeAssistant, entity_id: str, until: datetime, humidor: dict[str, Any] | None = None
) -> dict[str, Any] | None:
    """Time-weighted average humidity over the 7 days before `until`, with min and max.

    Each reading is corrected by the humidor's calibration in effect at its time (SPEC §5b).
    Time its alerts were paused is left out; None when that is all of it (SPEC §13.2).
    """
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
    # A reading held across a calibration counts with each offset for its part.
    raw = list(points)
    for on, _ in calibration.changes(humidor or {}, "humidity"):
        held = [v for at, v in raw if at <= on]
        if start < on < until and held and all(at != on for at, _ in raw):
            points.append((on, held[-1]))
    points.sort(key=lambda p: p[0])
    points = [(at, calibration.correct(value, humidor, "humidity", at)) for at, value in points]
    held_for = [
        climate.Segment(at, max(next_at, at), value, value, value)
        for (at, value), (next_at, _) in zip(points, [*points[1:], (until, 0.0)])
    ]
    held_for = pauses.cut(held_for, humidor)
    if not held_for:
        return None
    total = sum(s.seconds for s in held_for)
    values = [s.mean for s in held_for]
    average = sum(s.mean * s.seconds for s in held_for) / total if total else values[-1]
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


def smoke_window(started_at: datetime, duration_min: int | None) -> datetime | None:
    """When a smoke of `duration_min` ended, cut off at now; None for a single reading."""
    if not duration_min or duration_min <= 0:
        return None
    end = min(started_at + timedelta(minutes=duration_min), dt_util.utcnow())
    return end if end > started_at else None


async def async_conditions(
    hass: HomeAssistant,
    manager: VitolaManager,
    *,
    place_id: str | None,
    started_at: datetime,
    humidor_id: str | None = None,
    setting: str | None = None,
    duration_min: int | None = None,
) -> dict[str, dict[str, Any]]:
    """Everything Vitola can fill in for a smoke at `place_id` at `started_at`.

    With `duration_min`, over the whole smoke rather than at its start.
    """
    out: dict[str, dict[str, Any]] = {}
    ended_at = smoke_window(started_at, duration_min)
    place = manager.data["places"].get(place_id or "")
    if place is not None and place["is_home"]:
        setting = setting or place["setting"]
        sensors = {
            "temperature": place["temperature_entity"],
            "humidity": place["humidity_entity"],
            "pm25": place.get("pm25_entity"),
            "voc": place.get("voc_entity"),
            "co2": place.get("co2_entity"),
        }
        weather_entity = manager.settings["weather_entity"] if setting != "indoor" else None
        states = await _states_at(hass, [*sensors.values(), weather_entity], started_at)
        if weather_entity:
            out |= _from_weather(states.get(weather_entity))
        for key, entity_id in sensors.items():
            if entity_id and (value := _from_sensor(states.get(entity_id))):
                out[key] = value
        if ended_at is not None:
            try:
                out |= await _home_over_smoke(hass, sensors, weather_entity, started_at, ended_at)
            except Exception:  # noqa: BLE001 - history is a nice-to-have; keep the single reading
                _LOGGER.exception("Could not read history over the smoke")
    elif place is not None and _away_weather(manager, place, setting):
        try:
            if ended_at is not None:
                out |= await openmeteo.async_weather_range(
                    hass, place["latitude"], place["longitude"], started_at, ended_at
                )
            else:
                out |= await openmeteo.async_weather(hass, place["latitude"], place["longitude"], started_at)
        except Exception:  # noqa: BLE001 - outside weather is a nice-to-have; never block a review
            _LOGGER.exception("Could not read Open-Meteo for %s", place["name"])

    humidor = manager.data["humidors"].get(humidor_id or "")
    if humidor is not None and humidor["humidity_entity"]:
        try:
            average = await humidor_average(hass, humidor["humidity_entity"], started_at, humidor)
        except Exception:  # noqa: BLE001 - history is a nice-to-have; never block a review
            _LOGGER.exception("Could not read humidor history for %s", humidor["name"])
            average = None
        if average:
            out["humidor_humidity_7d"] = average
    return out


# ----- over the whole smoke (SPEC §5, §9d) ---------------------------------------


def spread(points: list[tuple[datetime, float]], start: datetime, end: datetime) -> dict[str, float] | None:
    """Time-weighted average, min and max of values that each hold until the next one."""
    points = sorted((max(at, start), value) for at, value in points if at < end)
    if not points:
        return None
    weighted = total = 0.0
    for (at, value), (next_at, _) in zip(points, [*points[1:], (end, 0.0)]):
        seconds = max((next_at - at).total_seconds(), 0.0)
        weighted += value * seconds
        total += seconds
    values = [v for _, v in points]
    average = weighted / total if total else values[-1]
    return {"value": round(average, 1), "min": min(values), "max": max(values)}


def _longest(points: list[tuple[datetime, str]], start: datetime, end: datetime) -> str | None:
    """The value in effect for the longest time between start and end."""
    points = sorted((max(at, start), value) for at, value in points if at < end)
    held: dict[str, float] = {}
    for (at, value), (next_at, _) in zip(points, [*points[1:], (end, "")]):
        held[value] = held.get(value, 0.0) + max((next_at - at).total_seconds(), 0.0)
    return max(held, key=lambda v: held[v]) if held else None


async def _states_during(
    hass: HomeAssistant, entity_ids: list[str], start: datetime, end: datetime
) -> dict[str, list[State]]:
    """Every state of each entity from `start` (the one in effect then) to `end`."""
    entity_ids = [e for e in dict.fromkeys(entity_ids) if e]
    if not entity_ids or not _recorder_loaded(hass):
        return {}

    from homeassistant.components.recorder import get_instance, history  # noqa: PLC0415

    found = await get_instance(hass).async_add_executor_job(
        lambda: history.get_significant_states(
            hass,
            start,
            end,
            entity_ids,
            include_start_time_state=True,
            significant_changes_only=False,
        )
    )
    return {e: [s for s in states if isinstance(s, State)] for e, states in found.items()}


async def _home_over_smoke(
    hass: HomeAssistant,
    sensors: dict[str, str | None],
    weather_entity: str | None,
    start: datetime,
    end: datetime,
) -> dict[str, dict[str, Any]]:
    """Averages over the smoke from the recorder; keys it has no history for are left out."""
    found = await _states_during(hass, [*sensors.values(), weather_entity], start, end)
    out: dict[str, dict[str, Any]] = {}
    if weather_entity and (states := [s for s in found.get(weather_entity, []) if _usable(s)]):
        for key, attribute, unit_attribute in _WEATHER_VALUES:
            if sensors.get(key):
                continue  # the place's own sensor wins, as for a single reading
            points = [
                (s.last_updated, value)
                for s in states
                if (value := _number(s.attributes.get(attribute))) is not None
            ]
            if found_spread := spread(points, start, end):
                unit = states[-1].attributes.get(unit_attribute) if unit_attribute else "%"
                out[key] = found_spread | {"unit": unit, "source": weather_entity}
        if condition := _longest([(s.last_updated, s.state) for s in states], start, end):
            out["condition"] = {"value": condition, "unit": None, "source": weather_entity}
    for key, entity_id in sensors.items():
        states = [s for s in found.get(entity_id or "", []) if _usable(s)]
        points = [(s.last_updated, value) for s in states if (value := _number(s.state)) is not None]
        if entity_id and (found_spread := spread(points, start, end)):
            unit = states[-1].attributes.get(ATTR_UNIT_OF_MEASUREMENT)
            out[key] = found_spread | {"unit": unit, "source": entity_id}
    return out
