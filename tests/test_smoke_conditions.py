"""Conditions over the whole smoke, from the recorder (SPEC §5, §9b)."""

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
from custom_components.vitola.conditions import async_conditions, spread
from custom_components.vitola.const import DOMAIN

T0 = datetime(2026, 12, 1, 20, 0, tzinfo=dt_util.UTC)


@pytest.fixture(autouse=True)
def auto_enable_custom_integrations(recorder_mock, enable_custom_integrations):
    """The recorder must start before hass, so it comes first here."""
    return


def test_spread_is_time_weighted() -> None:
    points = [(T0 - timedelta(hours=1), 10.0), (T0 + timedelta(minutes=45), 30.0)]
    found = spread(points, T0, T0 + timedelta(hours=1))
    # 10 for 45 minutes, 30 for 15: the reading before the start counts from the start.
    assert found == {"value": 15.0, "min": 10.0, "max": 30.0}
    assert spread([(T0 + timedelta(hours=2), 1.0)], T0, T0 + timedelta(hours=1)) is None


async def test_averaged_over_the_smoke(hass: HomeAssistant, freezer: FrozenDateTimeFactory) -> None:
    freezer.move_to(T0 - timedelta(hours=1))
    entry = MockConfigEntry(domain=DOMAIN, title="Vitola", data={})
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    manager = entry.runtime_data.manager
    veranda = manager.create(
        "places",
        {"name": "Veranda", "is_home": True, "setting": "outdoor", "humidity_entity": "sensor.veranda_humidity"},
    )
    manager.update_settings({"weather_entity": "weather.home"})
    cigar = manager.create("cigars", {"brand": "Oliva"})

    def weather(state: str, temperature: float, gust: float) -> None:
        hass.states.async_set(
            "weather.home",
            state,
            {
                "temperature": temperature,
                "temperature_unit": "°C",
                "humidity": 70,
                "wind_speed": 10,
                "wind_gust_speed": gust,
                "wind_speed_unit": "km/h",
            },
        )

    freezer.move_to(T0 - timedelta(minutes=10))
    weather("cloudy", 12, 20)
    hass.states.async_set("sensor.veranda_humidity", "60", {"unit_of_measurement": "%"})
    await async_wait_recording_done(hass)

    # Lit at T0, live.
    freezer.move_to(T0)
    session = sessions.start(manager, cigar_id=cigar["id"], place_id=veranda["id"], user_id="u1")

    freezer.move_to(T0 + timedelta(minutes=30))
    weather("cloudy", 16, 20)
    hass.states.async_set("sensor.veranda_humidity", "80", {"unit_of_measurement": "%"})
    await async_wait_recording_done(hass)
    freezer.move_to(T0 + timedelta(minutes=45))
    weather("rainy", 16, 50)
    await async_wait_recording_done(hass)

    freezer.move_to(T0 + timedelta(minutes=60))
    review = await sessions.async_finish(hass, manager, session["id"])
    assert review["duration_min"] == 60
    c = review["conditions"]
    # 12 for 30 min, 16 for 30 min.
    assert c["temperature"] == {"value": 14.0, "min": 12.0, "max": 16.0, "unit": "°C", "source": "weather.home"}
    # 20 for 45 min, 50 for 15: the max gust is kept.
    assert c["wind_gust"]["value"] == 27.5 and c["wind_gust"]["max"] == 50
    assert c["condition"]["value"] == "cloudy"  # 45 of the 60 minutes
    # The place's own sensor wins for humidity.
    assert c["humidity"] == {"value": 70.0, "min": 60.0, "max": 80.0, "unit": "%", "source": "sensor.veranda_humidity"}

    # Later, it's the same smoke whenever the numbers are asked for.
    freezer.move_to(T0 + timedelta(hours=5))
    weather("sunny", 25, 5)
    await async_wait_recording_done(hass)
    again = await async_conditions(
        hass, manager, place_id=veranda["id"], started_at=T0, duration_min=60
    )
    assert again["temperature"]["value"] == 14.0
    # Without a duration: the single reading at the start, as before.
    single = await async_conditions(hass, manager, place_id=veranda["id"], started_at=T0)
    assert single["temperature"] == {"value": 12, "unit": "°C", "source": "weather.home"}
    assert "min" not in single["temperature"]
