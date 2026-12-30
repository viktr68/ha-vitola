"""Paused time is left out of what Vitola reads from history (SPEC §13.2)."""

from __future__ import annotations

from datetime import datetime, time, timedelta

from freezegun.api import FrozenDateTimeFactory
import pytest
from pytest_homeassistant_custom_component.common import MockConfigEntry
from pytest_homeassistant_custom_component.components.recorder.common import (
    async_wait_recording_done,
)

from homeassistant.components.recorder.models import StatisticMeanType
from homeassistant.components.recorder.statistics import async_import_statistics
from homeassistant.core import HomeAssistant
from homeassistant.helpers import entity_registry as er
from homeassistant.util import dt as dt_util

from custom_components.vitola import climate, humidification_low, pausing
from custom_components.vitola.conditions import async_conditions
from custom_components.vitola.const import DOMAIN

# After the real time (see test_climate.py).
T0 = (dt_util.utcnow() + timedelta(days=2)).replace(hour=20, minute=0, second=0, microsecond=0)
HOUR = timedelta(hours=1)
DAY = timedelta(days=1)
SENSOR = "sensor.hygrometer"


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
    hass.states.async_set(SENSOR, value, {"unit_of_measurement": "%"})
    await async_wait_recording_done(hass)


def _statistics(hass: HomeAssistant, rows: list[tuple[datetime, float]]) -> None:
    async_import_statistics(
        hass,
        {
            "mean_type": StatisticMeanType.ARITHMETIC,
            "has_sum": False,
            "name": None,
            "source": "recorder",
            "statistic_id": SENSOR,
            "unit_class": None,
            "unit_of_measurement": "%",
        },
        [{"start": at, "mean": v, "min": v - 0.5, "max": v + 0.5} for at, v in rows],
    )


async def test_climate_and_a_new_review(hass: HomeAssistant, freezer: FrozenDateTimeFactory) -> None:
    manager = await _setup(hass)
    freezer.move_to(T0)
    humidor = manager.create(
        "humidors",
        {"name": "Desk", "humidity_entity": SENSOR, "target_humidity_min": 65, "target_humidity_max": 72},
    )
    await _set(hass, "68")
    freezer.move_to(T0 + 10 * HOUR)
    pausing.pause(manager, humidor["id"], reason="seasoning", hours=6)
    await _set(hass, "90")
    freezer.move_to(T0 + 16 * HOUR)
    await _set(hass, "70")
    freezer.move_to(T0 + 20 * HOUR)
    await hass.async_block_till_done()

    result = await climate.async_humidor_history(hass, manager, humidor["id"], "24h")
    figures = result["humidity"]["figures"]
    # 10 hours at 68, 4 at 70; the six at 90 are left out, but still drawn.
    assert (figures["in_range"], figures["min"], figures["max"], figures["hours"]) == (100, 68, 70, 14)
    assert figures["average"] == round((68 * 10 + 70 * 4) / 14, 1)
    assert figures["swing"]["value"] == 2
    assert max(p[3] for p in result["humidity"]["points"]) == 90
    span = [int((T0 + h * HOUR).timestamp() * 1000) for h in (10, 16)]
    assert result["pauses"] == [[*span, "seasoning"]]
    assert result["paused"] == {"seconds": 6 * 3600, "reasons": ["seasoning"]}
    assert result["in_target_since"] is None  # the pause is over

    conditions = await async_conditions(
        hass, manager, place_id=None, started_at=dt_util.utcnow(), humidor_id=humidor["id"]
    )
    kept = conditions["humidor_humidity_7d"]
    assert (kept["value"], kept["min"], kept["max"]) == (figures["average"], 68, 70)


async def test_paused_all_along(hass: HomeAssistant, freezer: FrozenDateTimeFactory) -> None:
    """There is a graph to draw, but nothing to judge; and how long the target has held."""
    manager = await _setup(hass)
    freezer.move_to(T0)
    humidor = manager.create(
        "humidors",
        {"name": "Desk", "humidity_entity": SENSOR, "target_humidity_min": 65, "target_humidity_max": 72},
    )
    pausing.pause(manager, humidor["id"], reason="seasoning", days=14)
    await _set(hass, "80")
    freezer.move_to(T0 + 10 * HOUR)
    await _set(hass, "70")
    freezer.move_to(T0 + 4 * DAY)

    result = await climate.async_humidor_history(hass, manager, humidor["id"], "24h")
    assert result["humidity"]["status"] == "ok" and result["humidity"]["points"]
    assert result["humidity"]["figures"] is None
    # Longer than the period on screen.
    assert result["in_target_since"] == (T0 + 10 * HOUR).isoformat()
    # Only for the screen, not for a card's line.
    card = await climate.async_humidor_history(hass, manager, humidor["id"], "7d", series=False)
    assert card["in_target_since"] is None

    conditions = await async_conditions(
        hass, manager, place_id=None, started_at=dt_util.utcnow(), humidor_id=humidor["id"]
    )
    assert "humidor_humidity_7d" not in conditions

    pausing.pause(manager, humidor["id"], reason="cleaning", days=1)
    result = await climate.async_humidor_history(hass, manager, humidor["id"], "24h")
    assert result["in_target_since"] is None


async def test_target_held_longer_than_raw_history(hass: HomeAssistant, freezer: FrozenDateTimeFactory) -> None:
    """Seasoning outlasts the recorder's days of history; the hours before them come from statistics."""
    manager = await _setup(hass)
    freezer.move_to(T0)
    hass.states.async_set(SENSOR, "70", {"unit_of_measurement": "%", "state_class": "measurement"})
    humidor = manager.create("humidors", {"name": "Desk", "humidity_entity": SENSOR})
    first = T0 - 14 * DAY
    # Too humid for the first two days, inside the target since.
    _statistics(hass, [(first + i * HOUR, 80.0 if i < 48 else 68.0) for i in range(14 * 24)])
    await async_wait_recording_done(hass)
    pausing.pause(manager, humidor["id"], reason="seasoning", days=20, now=first)
    freezer.move_to(T0 + 2 * HOUR)
    result = await climate.async_humidor_history(hass, manager, humidor["id"], "24h")
    assert result["in_target_since"] == (first + 2 * DAY).isoformat()


async def test_in_range_sensor_follows_a_pause(hass: HomeAssistant, freezer: FrozenDateTimeFactory) -> None:
    manager = await _setup(hass)
    freezer.move_to(T0)
    await _set(hass, "80")
    humidor = manager.create("humidors", {"name": "Desk", "humidity_entity": SENSOR})
    freezer.move_to(T0 + 10 * HOUR)
    pausing.pause(manager, humidor["id"], reason="cleaning", hours=10)
    await _set(hass, "70")
    freezer.move_to(T0 + 20 * HOUR)
    # Ends early: the figure is asked for again.
    pausing.resume(manager, humidor["id"])
    await hass.async_block_till_done(wait_background_tasks=True)
    await async_wait_recording_done(hass)
    entity = er.async_get(hass).async_get_entity_id("sensor", DOMAIN, f"{humidor['id']}_humidity_in_range")
    state = hass.states.get(entity)
    assert float(state.state) == 0 and state.attributes["max"] == 80


async def test_the_climate_a_purchase_rested_in(hass: HomeAssistant, freezer: FrozenDateTimeFactory) -> None:
    manager = await _setup(hass)
    freezer.move_to(T0)
    humidor = manager.create("humidors", {"name": "Desk", "humidity_entity": SENSOR})
    hass.states.async_set(SENSOR, "70", {"unit_of_measurement": "%", "state_class": "measurement"})
    first = T0 - 2 * DAY
    _statistics(hass, [(first + i * HOUR, 90.0 if 10 <= i < 20 else 68.0) for i in range(48)])
    await async_wait_recording_done(hass)
    pausing.pause(manager, humidor["id"], hours=10, now=first + 10 * HOUR)
    cigar = manager.create("cigars", {"brand": "Oliva", "line": "V"})
    manager.add_purchase(
        {"cigar_id": cigar["id"], "quantity": 1, "into_humidor_on": (first - DAY).date().isoformat()},
        [{"humidor_id": humidor["id"], "quantity": 1}],
    )
    result = await climate.async_cigar_purchases(hass, manager, cigar["id"])
    humidity = result["purchases"][0]["humidity"]
    assert (humidity["average"], humidity["hours"]) == (68, 38)


async def test_running_low_waits(hass: HomeAssistant, freezer: FrozenDateTimeFactory) -> None:
    manager = await _setup(hass)
    freezer.move_to(T0)
    hass.states.async_set(SENSOR, "66", {"unit_of_measurement": "%", "state_class": "measurement"})
    humidor = manager.create(
        "humidors",
        {"name": "Desk", "humidity_entity": SENSOR, "humidification": "boveda_69", "humidification_changed_on": "2025-12-01"},
    )
    today = dt_util.as_local(dt_util.utcnow()).date()
    midnight = dt_util.as_utc(
        datetime.combine(today - 14 * DAY, time.min, tzinfo=dt_util.get_default_time_zone())
    )
    # Falling steadily for two weeks, into the bottom of the range.
    _statistics(hass, [(midnight + i * HOUR, 71 - 0.4 * (i // 24)) for i in range(14 * 24)])
    await async_wait_recording_done(hass)
    assert await humidification_low.async_judge(hass, humidor, today) is not None
    pausing.pause(manager, humidor["id"], days=1)
    assert await humidification_low.async_judge(hass, humidor, today) is None
    # Resumed: seven whole days are needed again first.
    freezer.tick(2 * HOUR)
    pausing.resume(manager, humidor["id"])
    assert await humidification_low.async_judge(hass, humidor, today) is None
    # A pause that ended early enough leaves its days in the window's past.
    humidor["pauses"] = [
        {"from": (T0 - 14 * DAY).isoformat(), "until": (T0 - 12 * DAY).isoformat(), "reason": "other", "ended": "expired"}
    ]
    state = await humidification_low.async_judge(hass, humidor, today)
    assert state is not None and state["days"] == 11
