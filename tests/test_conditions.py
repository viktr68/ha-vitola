"""Conditions at the time of a smoke, read from the recorder (SPEC §5)."""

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

from custom_components.vitola.conditions import async_conditions
from custom_components.vitola.const import DOMAIN

T0 = datetime(2026, 12, 1, 12, 0, tzinfo=dt_util.UTC)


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


async def test_conditions_from_history(
    hass: HomeAssistant, freezer: FrozenDateTimeFactory
) -> None:
    # The recorder only looks up "the state at start time" when it has rows
    # older than the start, so history begins well before the 7-day window.
    freezer.move_to(T0 - timedelta(hours=1))
    manager = await _setup(hass)
    humidor = manager.create(
        "humidors", {"name": "Cabinet", "humidity_entity": "sensor.hygrometer_humidity"}
    )
    lounge = manager.create(
        "places",
        {
            "name": "Lounge",
            "is_home": True,
            "setting": "indoor",
            "temperature_entity": "sensor.lounge_temperature",
            "humidity_entity": "sensor.lounge_humidity",
        },
    )
    veranda = manager.create(
        "places",
        {"name": "Veranda", "is_home": True, "setting": "outdoor",
         "temperature_entity": "sensor.veranda_temperature"},
    )
    away = manager.create("places", {"name": "Club", "setting": "outdoor"})
    manager.update_settings({"weather_entity": "weather.home"})

    # Humidity: 60 % for 6 days, then 70 % for the last day before the smoke.
    freezer.move_to(T0 - timedelta(minutes=1))
    hass.states.async_set("sensor.hygrometer_humidity", "60", {"unit_of_measurement": "%"})
    hass.states.async_set("sensor.lounge_temperature", "21.5", {"unit_of_measurement": "°C"})
    hass.states.async_set("sensor.lounge_humidity", "45", {"unit_of_measurement": "%"})
    hass.states.async_set("sensor.veranda_temperature", "11.2", {"unit_of_measurement": "°C"})
    hass.states.async_set(
        "weather.home",
        "cloudy",
        {
            "temperature": 10,
            "temperature_unit": "°C",
            "humidity": 80,
            "wind_speed": 14.4,
            "wind_gust_speed": 30,
            "wind_speed_unit": "km/h",
            "dew_point": 6.7,
        },
    )
    await async_wait_recording_done(hass)

    freezer.move_to(T0 + timedelta(days=6))
    hass.states.async_set("sensor.hygrometer_humidity", "70", {"unit_of_measurement": "%"})
    await async_wait_recording_done(hass)
    smoke = T0 + timedelta(days=7)

    # Later on the values change; the review must still get the old ones.
    freezer.move_to(smoke + timedelta(hours=3))
    hass.states.async_set("sensor.lounge_temperature", "25", {"unit_of_measurement": "°C"})
    hass.states.async_set("weather.home", "rainy", {"temperature": 3, "temperature_unit": "°C"})
    await async_wait_recording_done(hass)

    indoor = await async_conditions(
        hass, manager, place_id=lounge["id"], started_at=smoke, humidor_id=humidor["id"]
    )
    assert indoor["temperature"] == {"value": 21.5, "unit": "°C", "source": "sensor.lounge_temperature"}
    assert indoor["humidity"]["value"] == 45
    assert "wind_speed" not in indoor  # indoors: no weather
    h7 = indoor["humidor_humidity_7d"]
    assert h7["min"] == 60 and h7["max"] == 70
    assert abs(h7["value"] - (60 * 6 + 70) / 7) < 0.2

    outdoor = await async_conditions(hass, manager, place_id=veranda["id"], started_at=smoke)
    assert outdoor["condition"]["value"] == "cloudy"
    assert outdoor["wind_gust"] == {"value": 30, "unit": "km/h", "source": "weather.home"}
    # The place's own outdoor sensor wins over the weather entity.
    assert outdoor["temperature"]["value"] == 11.2
    assert outdoor["humidity"] == {"value": 80, "unit": "%", "source": "weather.home"}

    # Away from home: nothing yet (Open-Meteo is phase 3).
    assert await async_conditions(hass, manager, place_id=away["id"], started_at=smoke) == {}
