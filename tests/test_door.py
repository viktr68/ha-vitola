"""The humidor door: the left-open entity, openings from history, the field (SPEC §5a, §6)."""

from __future__ import annotations

from datetime import datetime, timedelta

from freezegun.api import FrozenDateTimeFactory
import pytest
from pytest_homeassistant_custom_component.common import async_fire_time_changed

from homeassistant.const import STATE_OFF, STATE_ON, STATE_UNAVAILABLE
from homeassistant.core import HomeAssistant, State
from homeassistant.helpers import entity_registry as er
from homeassistant.util import dt as dt_util

from custom_components.vitola import climate
from custom_components.vitola.const import DOMAIN
from custom_components.vitola.manager import VitolaError

T0 = datetime(2026, 12, 1, 12, 0, tzinfo=dt_util.UTC)
MIN = timedelta(minutes=1)


def _state(value: str, minutes: float) -> State:
    at = T0 + timedelta(minutes=minutes)
    return State("binary_sensor.door", value, last_changed=at, last_updated=at)


# --- Openings from states ----------------------------------------------------


def test_openings_count_and_longest() -> None:
    start, end = T0, T0 + timedelta(hours=24)
    states = [
        _state("on", -10),  # open when the period starts: drawn, not counted
        _state("off", 5),
        _state("on", 60),
        _state("on", 61),  # an attribute change: the same opening
        _state("off", 66),
        _state("on", 120),
        _state("unavailable", 122),  # ends it: we don't know
        _state("off", 130),
        _state("on", 23 * 60 + 58),  # still open at the end
    ]
    openings, data_from = climate.door_openings(states, start, end)
    assert data_from == start
    assert [(a - T0, b - T0, counted) for a, b, counted in openings] == [
        (-10 * MIN, 5 * MIN, False),
        (60 * MIN, 66 * MIN, True),
        (120 * MIN, 122 * MIN, True),
        (timedelta(hours=23, minutes=58), timedelta(hours=24), True),
    ]
    figures = climate.door_figures(openings, data_from, start, end)
    assert figures["count"] == 3
    assert figures["longest_seconds"] == 6 * 60
    # The opening from before the start counts only from the start.
    assert figures["open_seconds"] == (5 + 6 + 2 + 2) * 60
    assert figures["days"] == 1.0


def test_openings_history_starts_late() -> None:
    """After the recorder's purge: from when the history starts, never a guess."""
    start, end = T0 - timedelta(days=30), T0
    states = [_state("off", -10 * 24 * 60), _state("on", -60), _state("off", -50)]
    openings, data_from = climate.door_openings(states, start, end)
    assert data_from == T0 - timedelta(days=10)
    figures = climate.door_figures(openings, data_from, start, end)
    assert figures["count"] == 1
    assert figures["days"] == 10.0
    assert figures["data_from"] == (T0 - timedelta(days=10)).isoformat()

    assert climate.door_openings([], start, end) == ([], None)


# --- The field ---------------------------------------------------------------


async def test_door_field(hass: HomeAssistant, loaded_entry) -> None:
    manager = loaded_entry.runtime_data.manager
    humidor = manager.create("humidors", {"name": "Cabinet"})
    assert humidor["door_entity"] is None
    assert humidor["door_open_minutes"] == 5
    with pytest.raises(VitolaError):
        manager.update("humidors", humidor["id"], {"door_entity": "sensor.cabinet_door"})
    with pytest.raises(VitolaError):
        manager.update("humidors", humidor["id"], {"door_open_minutes": 0})
    updated = manager.update(
        "humidors", humidor["id"], {"door_entity": "binary_sensor.cabinet_door", "door_open_minutes": "3"}
    )
    assert updated["door_open_minutes"] == 3

    # A humidor saved before the door existed gets the defaults on load.
    stored = dict(manager.data["humidors"][humidor["id"]])
    del stored["door_entity"], stored["door_open_minutes"]
    manager.data["humidors"][humidor["id"]] = stored
    manager._fill_defaults()  # noqa: SLF001
    assert stored["door_entity"] is None and stored["door_open_minutes"] == 5


# --- The left-open entity ----------------------------------------------------


def _left_open(hass: HomeAssistant, humidor_id: str) -> str:
    entity_id = er.async_get(hass).async_get_entity_id("binary_sensor", DOMAIN, f"{humidor_id}_door_left_open")
    assert entity_id
    return entity_id


async def _tick(hass: HomeAssistant, freezer: FrozenDateTimeFactory, minutes: float) -> None:
    freezer.tick(timedelta(minutes=minutes))
    async_fire_time_changed(hass)
    await hass.async_block_till_done()


async def test_door_left_open(hass: HomeAssistant, loaded_entry, freezer: FrozenDateTimeFactory) -> None:
    manager = loaded_entry.runtime_data.manager
    hass.states.async_set("binary_sensor.cabinet_door", "off", {"device_class": "door"})
    humidor = manager.create("humidors", {"name": "Cabinet"})
    await hass.async_block_till_done()
    entity_id = _left_open(hass, humidor["id"])
    assert entity_id == "binary_sensor.cabinet_door_left_open"

    # No door linked yet.
    assert hass.states.get(entity_id).state == STATE_UNAVAILABLE

    manager.update("humidors", humidor["id"], {"door_entity": "binary_sensor.cabinet_door"})
    await hass.async_block_till_done()
    state = hass.states.get(entity_id)
    assert state.state == STATE_OFF
    assert state.attributes["device_class"] == "problem"
    assert state.attributes["humidor"] == "Cabinet"
    assert state.attributes["door_open"] is False
    assert state.attributes["open_minutes"] == 5

    # Open: off until 5 minutes have passed.
    hass.states.async_set("binary_sensor.cabinet_door", "on", {"device_class": "door"})
    await hass.async_block_till_done()
    assert hass.states.get(entity_id).state == STATE_OFF
    assert hass.states.get(entity_id).attributes["door_open"] is True
    assert hass.states.get(entity_id).attributes["opened_at"]
    await _tick(hass, freezer, 4)
    assert hass.states.get(entity_id).state == STATE_OFF
    await _tick(hass, freezer, 1.5)
    assert hass.states.get(entity_id).state == STATE_ON

    # Closed: off at once.
    hass.states.async_set("binary_sensor.cabinet_door", "off", {"device_class": "door"})
    await hass.async_block_till_done()
    assert hass.states.get(entity_id).state == STATE_OFF

    # A short opening doesn't turn it on.
    hass.states.async_set("binary_sensor.cabinet_door", "on", {"device_class": "door"})
    await _tick(hass, freezer, 2)
    hass.states.async_set("binary_sensor.cabinet_door", "off", {"device_class": "door"})
    await _tick(hass, freezer, 10)
    assert hass.states.get(entity_id).state == STATE_OFF

    # Opened a while ago (as after a restart): the wait counts from the door's own change.
    hass.states.async_set("binary_sensor.cabinet_door", "on", {"device_class": "door"})
    await _tick(hass, freezer, 3)
    manager.update("humidors", humidor["id"], {"door_open_minutes": 2})
    await hass.async_block_till_done()
    assert hass.states.get(entity_id).state == STATE_ON
    assert hass.states.get(entity_id).attributes["open_minutes"] == 2

    hass.states.async_set("binary_sensor.cabinet_door", "unavailable")
    await hass.async_block_till_done()
    assert hass.states.get(entity_id).state == STATE_UNAVAILABLE

    # Unlinked: unavailable, and no longer following the old sensor.
    hass.states.async_set("binary_sensor.cabinet_door", "on")
    manager.update("humidors", humidor["id"], {"door_entity": None})
    await _tick(hass, freezer, 10)
    assert hass.states.get(entity_id).state == STATE_UNAVAILABLE
