"""Air quality during a smoke: a place's PM2.5, VOC and CO2 sensors (SPEC §4 Place, §5)."""

from __future__ import annotations

from datetime import datetime, timedelta

from freezegun.api import FrozenDateTimeFactory
import pytest
from pytest_homeassistant_custom_component.common import MockConfigEntry
from pytest_homeassistant_custom_component.components.recorder.common import (
    async_wait_recording_done,
)

from homeassistant.core import HomeAssistant
from homeassistant.util import dt as dt_util

from custom_components.vitola import sessions
from custom_components.vitola.conditions import async_conditions
from custom_components.vitola.const import DOMAIN

T0 = datetime(2026, 12, 1, 20, 0, tzinfo=dt_util.UTC)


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


def _air(hass: HomeAssistant, pm25: str, voc: str, co2: str) -> None:
    hass.states.async_set("sensor.lounge_pm25", pm25, {"unit_of_measurement": "µg/m³", "device_class": "pm25"})
    hass.states.async_set(
        "sensor.lounge_voc", voc, {"unit_of_measurement": "ppb", "device_class": "volatile_organic_compounds_parts"}
    )
    hass.states.async_set("sensor.lounge_co2", co2, {"unit_of_measurement": "ppm", "device_class": "carbon_dioxide"})


async def test_air_over_the_smoke(hass: HomeAssistant, freezer: FrozenDateTimeFactory) -> None:
    freezer.move_to(T0 - timedelta(hours=1))
    manager = await _setup(hass)
    lounge = manager.create(
        "places",
        {
            "name": "Lounge",
            "is_home": True,
            "setting": "indoor",
            "pm25_entity": "sensor.lounge_pm25",
            "voc_entity": "sensor.lounge_voc",
            "co2_entity": "sensor.lounge_co2",
        },
    )
    bare = manager.create("places", {"name": "Den", "is_home": True, "setting": "indoor"})
    cigar = manager.create("cigars", {"brand": "Oliva"})

    freezer.move_to(T0 - timedelta(minutes=10))
    _air(hass, "5", "100", "500")
    await async_wait_recording_done(hass)

    freezer.move_to(T0)
    session = sessions.start(manager, cigar_id=cigar["id"], place_id=lounge["id"], user_id="u1")

    # Half an hour in, the room fills up; a quarter later it peaks.
    freezer.move_to(T0 + timedelta(minutes=30))
    _air(hass, "45", "700", "900")
    await async_wait_recording_done(hass)
    freezer.move_to(T0 + timedelta(minutes=45))
    _air(hass, "85", "1300", "1300")
    await async_wait_recording_done(hass)

    freezer.move_to(T0 + timedelta(minutes=60))
    review = await sessions.async_finish(hass, manager, session["id"])
    c = review["conditions"]
    # 5 for 30 min, 45 for 15, 85 for 15: time-weighted, with the peak kept as max.
    assert c["pm25"] == {"value": 35.0, "min": 5.0, "max": 85.0, "unit": "µg/m³", "source": "sensor.lounge_pm25"}
    # Units stay as the sensor reports them.
    assert c["voc"] == {"value": 550.0, "min": 100.0, "max": 1300.0, "unit": "ppb", "source": "sensor.lounge_voc"}
    assert c["co2"] == {"value": 800.0, "min": 500.0, "max": 1300.0, "unit": "ppm", "source": "sensor.lounge_co2"}
    # Saved with the review, as stored.
    assert manager.data["reviews"][review["id"]]["conditions"]["co2"]["max"] == 1300.0

    # No duration: the reading at the start.
    single = await async_conditions(hass, manager, place_id=lounge["id"], started_at=T0)
    assert single["co2"] == {"value": 500.0, "unit": "ppm", "source": "sensor.lounge_co2"}
    assert single["voc"]["unit"] == "ppb" and "max" not in single["voc"]

    # A place with no air sensors gets no air values.
    none = await async_conditions(hass, manager, place_id=bare["id"], started_at=T0, duration_min=60)
    assert not {"pm25", "voc", "co2"} & none.keys()


async def test_air_values_typed_and_edited(hass: HomeAssistant) -> None:
    manager = await _setup(hass)
    cigar = manager.create("cigars", {"brand": "Padrón"})
    review = manager.log_review(
        {
            "cigar_id": cigar["id"],
            "conditions": {
                "co2": {"value": 950, "unit": "ppm"},
                "voc": {"value": "0.4", "unit": "mg/m³", "source": "sensor.x"},
            },
        }
    )
    assert review["conditions"]["co2"] == {"value": 950.0, "unit": "ppm", "source": "manual"}
    assert review["conditions"]["voc"]["value"] == 0.4
    edited = manager.update("reviews", review["id"], {"conditions": {"co2": {"value": 1100, "unit": "ppm"}}})
    assert edited["conditions"] == {"co2": {"value": 1100.0, "unit": "ppm", "source": "manual"}}


async def test_older_places_get_the_new_links(hass: HomeAssistant) -> None:
    manager = await _setup(hass)
    place = manager.create("places", {"name": "Garage", "is_home": True})
    # As a place saved before air quality was added.
    stored = manager.data["places"][place["id"]]
    del stored["voc_entity"], stored["co2_entity"]
    manager._fill_defaults()  # noqa: SLF001 - what loading does
    assert stored["voc_entity"] is None and stored["co2_entity"] is None
    changed = manager.update("places", place["id"], {"co2_entity": "sensor.garage_co2"})
    assert changed["co2_entity"] == "sensor.garage_co2"
