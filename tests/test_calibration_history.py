"""Calibration over history (SPEC §5b): each moment with the offset in effect then."""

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
from custom_components.vitola.conditions import async_conditions
from custom_components.vitola.const import DOMAIN
from custom_components.vitola.websocket_calibration import async_reading, save

# After the real time (see test_climate.py).
T0 = (dt_util.utcnow() + timedelta(days=2)).replace(hour=12, minute=0, second=0, microsecond=0)
HOUR = timedelta(hours=1)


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


async def _set(hass: HomeAssistant, value: str) -> None:
    hass.states.async_set("sensor.hygrometer", value, {"unit_of_measurement": "%"})
    await async_wait_recording_done(hass)


async def test_history_uses_the_offset_of_its_time(hass: HomeAssistant, freezer: FrozenDateTimeFactory) -> None:
    manager = await _setup(hass)
    freezer.move_to(T0 - timedelta(days=1))
    humidor = manager.create(
        "humidors",
        {"name": "Desk", "humidity_entity": "sensor.hygrometer", "target_humidity_min": 65, "target_humidity_max": 70},
    )
    await _set(hass, "63")  # really 66, but not calibrated yet
    freezer.move_to(T0 + 12 * HOUR)
    save(manager, humidor["id"], kind="salt_75", reading=72)  # +3 from here on
    await hass.async_block_till_done()
    freezer.move_to(T0 + 24 * HOUR)

    result = await climate.async_humidor_history(hass, manager, humidor["id"], "24h")
    assert result["calibration"]["humidity"] == {"offset": 3.0, "calibrated_on": (T0 + 12 * HOUR).isoformat()}
    humidity = result["humidity"]
    # 12 hours as read (63, out of range), 12 hours corrected (66, in range).
    assert humidity["figures"]["in_range"] == 50.0
    assert humidity["figures"]["min"] == 63 and humidity["figures"]["max"] == 66
    assert humidity["points"][0][1] == 63 and humidity["points"][-1][1] == 66

    # A review smoked now: its 7 days before, each reading with its own offset.
    conditions = await async_conditions(
        hass, manager, place_id=None, started_at=dt_util.utcnow(), humidor_id=humidor["id"]
    )
    kept = conditions["humidor_humidity_7d"]
    # 1.5 days at 63, then 12 hours at 66.
    assert kept["value"] == round((63 * 36 + 66 * 12) / 48, 1)
    assert kept["min"] == 63 and kept["max"] == 66

    # "Read now": the raw average over the last 30 minutes, not corrected.
    freezer.move_to(T0 + 24 * HOUR + timedelta(minutes=10))
    await _set(hass, "72")
    freezer.move_to(T0 + 24 * HOUR + timedelta(minutes=30))
    reading = await async_reading(hass, manager, humidor["id"], "humidity")
    assert reading["source"] == "history" and reading["minutes"] == 30
    assert reading["reading"] == round((63 * 10 + 72 * 20) / 30, 2)
    assert reading["offset"] == 3.0


async def test_purchase_climate_is_corrected(hass: HomeAssistant, freezer: FrozenDateTimeFactory) -> None:
    from homeassistant.components.recorder.models import StatisticMeanType  # noqa: PLC0415
    from homeassistant.components.recorder.statistics import async_import_statistics  # noqa: PLC0415

    manager = await _setup(hass)
    freezer.move_to(T0)
    humidor = manager.create("humidors", {"name": "Desk", "humidity_entity": "sensor.hygrometer"})
    hass.states.async_set("sensor.hygrometer", "64", {"unit_of_measurement": "%", "state_class": "measurement"})
    # 48 hours at 64 % as read; calibrated +4 halfway.
    first = (T0 - timedelta(days=2)).replace(minute=0)
    async_import_statistics(
        hass,
        {
            "mean_type": StatisticMeanType.ARITHMETIC,
            "has_sum": False,
            "name": None,
            "source": "recorder",
            "statistic_id": "sensor.hygrometer",
            "unit_class": None,
            "unit_of_measurement": "%",
        },
        [{"start": first + i * HOUR, "mean": 64.0, "min": 63.0, "max": 65.0} for i in range(48)],
    )
    await async_wait_recording_done(hass)
    save(manager, humidor["id"], kind="boveda_69", reading=65, now=first + 24 * HOUR)
    purchase = manager.add_purchase(
        {"cigar_id": "x", "quantity": 1, "into_humidor_on": (T0 - timedelta(days=5)).date().isoformat()},
        placements=[{"humidor_id": humidor["id"], "quantity": 1}],
        new_cigar={"brand": "Oliva"},
    )
    result = await climate.async_cigar_purchases(hass, manager, purchase["cigar_id"])
    assert result["purchases"][0]["humidity"]["average"] == 66.0  # half at 64, half at 68
