"""Door openings in the climate answer, read from the recorder (SPEC §5a)."""

from __future__ import annotations

from datetime import timedelta

from freezegun.api import FrozenDateTimeFactory
import pytest
from pytest_homeassistant_custom_component.common import MockConfigEntry
from pytest_homeassistant_custom_component.components.recorder.common import (
    async_wait_recording_done,
)

from homeassistant.core import HomeAssistant
from homeassistant.util import dt as dt_util

from custom_components.vitola import climate
from custom_components.vitola.const import DOMAIN

# After the real time the test starts at, as in test_climate.py.
T0 = (dt_util.utcnow() + timedelta(days=2)).replace(hour=12, minute=0, second=0, microsecond=0)
DOOR = "binary_sensor.cabinet_door"


@pytest.fixture(autouse=True)
def auto_enable_custom_integrations(recorder_mock, enable_custom_integrations):
    """The recorder must start before hass, so it comes first here."""
    return


async def _setup(hass: HomeAssistant):
    entry = MockConfigEntry(domain=DOMAIN, title="Vitola", data={})
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    return entry.runtime_data.manager


async def _door(hass: HomeAssistant, freezer: FrozenDateTimeFactory, at, state: str) -> None:
    freezer.move_to(at)
    hass.states.async_set(DOOR, state, {"device_class": "door"})
    await async_wait_recording_done(hass)


async def test_openings_in_the_climate_answer(hass: HomeAssistant, freezer: FrozenDateTimeFactory) -> None:
    manager = await _setup(hass)
    freezer.move_to(T0 - timedelta(days=1))
    humidor = manager.create(
        "humidors",
        {"name": "Cabinet", "humidity_entity": "sensor.cabinet_humidity", "door_entity": DOOR},
    )
    hass.states.async_set("sensor.cabinet_humidity", "68", {"unit_of_measurement": "%"})
    await _door(hass, freezer, T0 - timedelta(days=1), "off")
    # Three openings in the last 24 hours: 2, 6 and 1 minutes.
    for hour, minutes in ((2, 2), (8, 6), (20, 1)):
        await _door(hass, freezer, T0 + timedelta(hours=hour), "on")
        await _door(hass, freezer, T0 + timedelta(hours=hour, minutes=minutes), "off")
    freezer.move_to(T0 + timedelta(hours=24))

    result = await climate.async_humidor_history(hass, manager, humidor["id"], "24h")
    door = result["door"]
    assert door["entity_id"] == DOOR and door["status"] == "ok"
    assert door["figures"]["count"] == 3
    assert door["figures"]["longest_seconds"] == 6 * 60
    assert door["figures"]["open_seconds"] == 9 * 60
    assert door["figures"]["data_from"] == (T0).isoformat()
    first = T0 + timedelta(hours=2)
    assert door["openings"][0] == [int(first.timestamp() * 1000), int((first + timedelta(minutes=2)).timestamp() * 1000)]
    assert len(door["openings"]) == 3

    # 30 days: only what the recorder holds, and from when.
    result = await climate.async_humidor_history(hass, manager, humidor["id"], "30d")
    figures = result["door"]["figures"]
    assert figures["count"] == 3
    assert figures["data_from"] == (T0 - timedelta(days=1)).isoformat()
    assert figures["days"] == 2.0

    # The card's 7-day line doesn't read the door.
    result = await climate.async_humidor_history(hass, manager, humidor["id"], "7d", series=False)
    assert result["door"] is None


async def test_door_only(hass: HomeAssistant, freezer: FrozenDateTimeFactory) -> None:
    """A humidor with only a door still has a climate answer; a door with no history says so."""
    manager = await _setup(hass)
    freezer.move_to(T0)
    humidor = manager.create("humidors", {"name": "Desk", "door_entity": "binary_sensor.desk_lid"})
    result = await climate.async_humidor_history(hass, manager, humidor["id"], "7d")
    assert result["status"] == "ok"
    assert result["humidity"] is None and result["temperature"] is None
    assert result["door"]["status"] == "no_data"
    assert result["door"]["figures"] is None
    assert result["door"]["openings"] == []
