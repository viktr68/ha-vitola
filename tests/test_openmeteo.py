"""Weather for smokes away from home, from Open-Meteo (SPEC §5). The service is mocked."""

from __future__ import annotations

from datetime import datetime, timedelta

from freezegun.api import FrozenDateTimeFactory
import pytest

from homeassistant.core import HomeAssistant
from homeassistant.util import dt as dt_util
from homeassistant.util.unit_system import METRIC_SYSTEM, US_CUSTOMARY_SYSTEM

from custom_components.vitola import openmeteo
from custom_components.vitola.conditions import async_conditions

NOW = datetime(2026, 12, 16, 18, 0, tzinfo=dt_util.UTC)


def _hourly(day: str, *, code: int = 2, is_day: int = 1) -> dict:
    hours = [f"{day}T{h:02d}:00" for h in range(24)]
    return {
        "hourly": {
            "time": hours,
            "temperature_2m": [10.0 + h for h in range(24)],
            "relative_humidity_2m": [50 + h for h in range(24)],
            "dew_point_2m": [1.04] * 24,
            "wind_speed_10m": [12.26] * 24,
            "wind_gusts_10m": [30.0] * 24,
            "weather_code": [code] * 24,
            "is_day": [is_day] * 24,
        }
    }


@pytest.fixture(autouse=True)
def _clear_cache():
    openmeteo._cache.clear()
    yield
    openmeteo._cache.clear()


async def _away(manager, *, setting="outdoor", latitude=40.71278, longitude=-74.00594):
    return manager.create(
        "places",
        {"name": "Club", "setting": setting, "is_home": False, "latitude": latitude, "longitude": longitude},
    )


async def test_off_by_default_sends_nothing(
    hass: HomeAssistant, loaded_entry, aioclient_mock, freezer: FrozenDateTimeFactory
) -> None:
    freezer.move_to(NOW)
    manager = loaded_entry.runtime_data.manager
    assert manager.settings["online_weather"] is False
    place = await _away(manager)
    found = await async_conditions(hass, manager, place_id=place["id"], started_at=NOW - timedelta(days=10))
    assert found == {}
    assert aioclient_mock.call_count == 0


async def test_archive_for_older_smokes(
    hass: HomeAssistant, loaded_entry, aioclient_mock, freezer: FrozenDateTimeFactory
) -> None:
    freezer.move_to(NOW)
    hass.config.units = METRIC_SYSTEM
    manager = loaded_entry.runtime_data.manager
    manager.update_settings({"online_weather": True})
    place = await _away(manager)
    aioclient_mock.get(openmeteo.ARCHIVE_URL, json=_hourly("2026-12-01"))

    smoke = datetime(2026, 12, 1, 14, 40, tzinfo=dt_util.UTC)  # nearest hour: 15:00
    found = await async_conditions(hass, manager, place_id=place["id"], started_at=smoke)

    assert found["temperature"] == {"value": 25.0, "unit": "°C", "source": "open-meteo"}
    assert found["humidity"] == {"value": 65.0, "unit": "%", "source": "open-meteo"}
    assert found["dew_point"]["value"] == 1.0
    assert found["wind_speed"] == {"value": 12.3, "unit": "km/h", "source": "open-meteo"}
    assert found["wind_gust"]["value"] == 30.0
    assert found["condition"] == {"value": "partlycloudy", "unit": None, "source": "open-meteo"}

    (method, url, _data, _headers) = aioclient_mock.mock_calls[0]
    assert str(url).startswith(openmeteo.ARCHIVE_URL)
    query = url.query
    # Coordinates leave the box rounded to about 1 km.
    assert query["latitude"] == "40.71" and query["longitude"] == "-74.01"
    assert query["start_date"] == query["end_date"] == "2026-12-01"
    assert query["temperature_unit"] == "celsius" and query["wind_speed_unit"] == "kmh"
    assert query["timezone"] == "GMT"

    # Asked once; the same place and hour comes from memory.
    await async_conditions(hass, manager, place_id=place["id"], started_at=smoke + timedelta(minutes=10))
    assert aioclient_mock.call_count == 1


async def test_forecast_api_for_recent_smokes_in_us_units(
    hass: HomeAssistant, loaded_entry, aioclient_mock, freezer: FrozenDateTimeFactory
) -> None:
    freezer.move_to(NOW)
    hass.config.units = US_CUSTOMARY_SYSTEM
    manager = loaded_entry.runtime_data.manager
    manager.update_settings({"online_weather": True})
    place = await _away(manager, setting="covered_outdoor")
    aioclient_mock.get(openmeteo.FORECAST_URL, json=_hourly("2026-12-15", code=0, is_day=0))

    found = await async_conditions(
        hass, manager, place_id=place["id"], started_at=datetime(2026, 12, 15, 3, 5, tzinfo=dt_util.UTC)
    )
    assert found["temperature"]["unit"] == "°F"
    assert found["wind_speed"]["unit"] == "mph"
    assert found["condition"]["value"] == "clear-night"
    (_m, url, _d, _h) = aioclient_mock.mock_calls[0]
    assert str(url).startswith(openmeteo.FORECAST_URL)
    assert url.query["temperature_unit"] == "fahrenheit" and url.query["wind_speed_unit"] == "mph"


@pytest.mark.parametrize(
    ("setting", "latitude"),
    [("indoor", 40.7), ("outdoor", None)],
    ids=["indoor", "no-coordinates"],
)
async def test_not_used_indoors_or_without_coordinates(
    hass: HomeAssistant, loaded_entry, aioclient_mock, freezer: FrozenDateTimeFactory, setting, latitude
) -> None:
    freezer.move_to(NOW)
    manager = loaded_entry.runtime_data.manager
    manager.update_settings({"online_weather": True})
    place = await _away(manager, setting=setting, latitude=latitude)
    found = await async_conditions(hass, manager, place_id=place["id"], started_at=NOW - timedelta(days=10))
    assert found == {}
    assert aioclient_mock.call_count == 0


async def test_never_for_home_places(
    hass: HomeAssistant, loaded_entry, aioclient_mock, freezer: FrozenDateTimeFactory
) -> None:
    freezer.move_to(NOW)
    manager = loaded_entry.runtime_data.manager
    manager.update_settings({"online_weather": True})
    home = next(p for p in manager.data["places"].values() if p["is_home"] and p["setting"] == "outdoor")
    manager.update("places", home["id"], {"latitude": 40.7, "longitude": -74.0})
    await async_conditions(hass, manager, place_id=home["id"], started_at=NOW - timedelta(days=10))
    assert aioclient_mock.call_count == 0


async def test_failures_and_future_fill_nothing(
    hass: HomeAssistant, loaded_entry, aioclient_mock, freezer: FrozenDateTimeFactory
) -> None:
    freezer.move_to(NOW)
    manager = loaded_entry.runtime_data.manager
    manager.update_settings({"online_weather": True})
    place = await _away(manager)

    aioclient_mock.get(openmeteo.ARCHIVE_URL, status=500)
    assert await async_conditions(hass, manager, place_id=place["id"], started_at=NOW - timedelta(days=10)) == {}

    aioclient_mock.clear_requests()
    aioclient_mock.get(openmeteo.ARCHIVE_URL, exc=TimeoutError())
    assert await async_conditions(hass, manager, place_id=place["id"], started_at=NOW - timedelta(days=11)) == {}

    aioclient_mock.clear_requests()
    aioclient_mock.get(openmeteo.ARCHIVE_URL, text="not json")
    assert await async_conditions(hass, manager, place_id=place["id"], started_at=NOW - timedelta(days=12)) == {}

    # An hour the answer doesn't cover.
    aioclient_mock.clear_requests()
    aioclient_mock.get(openmeteo.ARCHIVE_URL, json={"hourly": {"time": []}})
    assert await async_conditions(hass, manager, place_id=place["id"], started_at=NOW - timedelta(days=13)) == {}

    aioclient_mock.clear_requests()
    assert await async_conditions(hass, manager, place_id=place["id"], started_at=NOW + timedelta(days=1)) == {}
    assert aioclient_mock.call_count == 0


async def test_review_saved_with_open_meteo(
    hass: HomeAssistant, hass_ws_client, loaded_entry, aioclient_mock
) -> None:
    manager = loaded_entry.runtime_data.manager
    place = await _away(manager)
    cigar = manager.create("cigars", {"brand": "Test", "line": "Cigar"})
    smoke = (dt_util.utcnow() - timedelta(days=10)).replace(hour=15, minute=0, second=0, microsecond=0)
    aioclient_mock.get(openmeteo.ARCHIVE_URL, json=_hourly(smoke.date().isoformat()))
    client = await hass_ws_client(hass)

    await client.send_json_auto_id({"type": "vitola/settings", "values": {"online_weather": True}})
    assert (await client.receive_json())["result"]["online_weather"] is True

    await client.send_json_auto_id(
        {
            "type": "vitola/log_review",
            "review": {
                "cigar_id": cigar["id"],
                "place_id": place["id"],
                "setting": "outdoor",
                "started_at": smoke.isoformat(),
            },
        }
    )
    msg = await client.receive_json()
    assert msg["success"], msg
    assert msg["result"]["conditions"]["temperature"]["source"] == "open-meteo"


def test_condition_codes() -> None:
    assert openmeteo.condition_for(0, 1) == "sunny"
    assert openmeteo.condition_for(0, 0) == "clear-night"
    assert openmeteo.condition_for(3, 1) == "cloudy"
    assert openmeteo.condition_for(65, 1) == "pouring"
    assert openmeteo.condition_for(95, 1) == "lightning-rainy"
    assert openmeteo.condition_for(None, 1) is None
    assert openmeteo.condition_for(42, 1) is None


async def test_averaged_over_the_smoke(
    hass: HomeAssistant, loaded_entry, aioclient_mock, freezer: FrozenDateTimeFactory
) -> None:
    freezer.move_to(NOW)
    manager = loaded_entry.runtime_data.manager
    manager.update_settings({"online_weather": True})
    place = await _away(manager)
    smoke = datetime(2026, 12, 1, 14, 10, tzinfo=dt_util.UTC)
    aioclient_mock.get(openmeteo.ARCHIVE_URL, json=_hourly("2026-12-01"))

    found = await async_conditions(
        hass, manager, place_id=place["id"], started_at=smoke, duration_min=110
    )
    # 14:10 to 16:00: the hours 14, 15 and 16, in one request.
    assert aioclient_mock.call_count == 1
    assert found["temperature"] == {"value": 25.0, "min": 24.0, "max": 26.0, "unit": "°C", "source": "open-meteo"}
    assert found["wind_gust"]["max"] == 30.0
    assert found["condition"]["value"] == "partlycloudy"

    # Asked again: from memory, nothing sent.
    await async_conditions(hass, manager, place_id=place["id"], started_at=smoke, duration_min=110)
    assert aioclient_mock.call_count == 1
