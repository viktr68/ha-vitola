"""Humidification running low, judged from the readings (SPEC §5c)."""

from __future__ import annotations

from datetime import date, datetime, time, timedelta
from typing import Any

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

from custom_components.vitola import humidification_low as low
from custom_components.vitola.const import DOMAIN

# After the real time (see test_climate.py).
T0 = (dt_util.utcnow() + timedelta(days=2)).replace(hour=20, minute=0, second=0, microsecond=0)
HOUR = timedelta(hours=1)
SENSOR = "sensor.hygrometer_humidity"


@pytest.fixture(autouse=True)
def auto_enable_custom_integrations(recorder_mock, enable_custom_integrations):
    """The recorder must start before hass, so it comes first here."""
    return


# --- The fit, on daily means -------------------------------------------------

TODAY = date(2026, 3, 15)
HUMIDOR = {"target_humidity_min": 65, "target_humidity_max": 72}


def _days(values: list[float]) -> list[tuple[date, float]]:
    """Daily means ending yesterday."""
    first = TODAY - timedelta(days=len(values))
    return [(first + timedelta(days=i), v) for i, v in enumerate(values)]


def test_steady_drop_into_the_bottom_of_the_range() -> None:
    # 70 % falling 0.4 a day for 14 days, to 64.8 %.
    state = low.judge(HUMIDOR, _days([70 - 0.4 * i for i in range(14)]), TODAY)
    assert state is not None
    assert state["slope"] == -0.4
    assert state["latest"] == 64.8
    assert state["days"] == 14
    assert state["latest_on"] == "2026-03-14"
    assert state["fit"] == 1.0


def test_noisy_but_flat_is_not_low() -> None:
    # Around 65.5 % (just at the edge), ±1 % day to day, no trend.
    noise = [0.9, -0.8, 0.6, -1.0, 0.4, -0.3, 1.0, -0.7, 0.2, -0.9, 0.8, -0.2, 0.5, -0.6]
    assert low.judge(HUMIDOR, _days([65.5 + n for n in noise]), TODAY) is None


def test_drop_still_well_inside_the_range_is_not_low() -> None:
    # Falling steadily, but still at 69 %.
    assert low.judge(HUMIDOR, _days([74 - 0.4 * i for i in range(14)]), TODAY) is None
    # Exactly at the edge + 1 % counts.
    state = low.judge(HUMIDOR, _days([71.2 - 0.4 * i for i in range(14)]), TODAY)
    assert state is not None and state["latest"] == 66.0


def test_too_slow_too_short_or_too_old_is_not_low() -> None:
    # 0.1 % a day is within what a humidor wanders.
    assert low.judge(HUMIDOR, _days([66.3 - 0.1 * i for i in range(14)]), TODAY) is None
    # Six days are not enough.
    assert low.judge(HUMIDOR, _days([68 - 0.5 * i for i in range(6)]), TODAY) is None
    # The latest day with data was four days ago.
    stale = _days([70 - 0.4 * i for i in range(14)])[:-3]
    assert low.judge(HUMIDOR, stale, TODAY) is None


def test_daily_means_skip_days_with_few_hours() -> None:
    start = dt_util.as_utc(datetime.combine(TODAY, time.min, tzinfo=dt_util.get_default_time_zone()))
    from custom_components.vitola.climate import Segment

    full = [Segment(start + i * HOUR, start + (i + 1) * HOUR, 60 + i % 2, 60, 61) for i in range(24)]
    part = [Segment(start + timedelta(days=1) + i * HOUR, start + timedelta(days=1, hours=i + 1), 50, 50, 50) for i in range(11)]
    assert low.daily_means(full + part) == [(TODAY, 60.5)]


def test_window_starts_after_a_change_and_after_a_calibration() -> None:
    humidor: dict[str, Any] = {"humidification_changed_on": "2026-03-05", "calibrations": []}
    assert low.window_start(humidor, TODAY) == date(2026, 3, 6)
    humidor["humidification_changed_on"] = "2026-01-01"
    assert low.window_start(humidor, TODAY) == date(2026, 3, 1)
    humidor["calibrations"] = [
        {"on": "2026-03-07T18:00:00+00:00", "kind": "salt_75", "reference": 75, "reading": 79, "offset": -4}
    ]
    assert low.window_start(humidor, TODAY) == date(2026, 3, 8)
    # A temperature calibration does not move it.
    humidor["calibrations"] = [{"on": "2026-03-10T18:00:00+00:00", "kind": "temperature", "offset": 1}]
    assert low.window_start(humidor, TODAY) == date(2026, 3, 1)


def test_only_packs_or_beads_with_a_sensor() -> None:
    base = {"humidity_entity": SENSOR, "humidification": "boveda_69", "archived": False}
    assert low.eligible(base)
    assert low.eligible(base | {"humidification": "beads"})
    assert not low.eligible(base | {"humidification": "active"})
    assert not low.eligible(base | {"humidification": "none"})
    assert not low.eligible(base | {"humidity_entity": None})
    assert not low.eligible(base | {"archived": True})


# --- With the recorder -------------------------------------------------------


async def _setup(hass: HomeAssistant):
    entry = MockConfigEntry(domain=DOMAIN, title="Vitola", data={})
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    return entry


def _import(hass: HomeAssistant, daily: list[float], entity_id: str = SENSOR) -> None:
    """Hourly statistics: one value per local day, ending yesterday; ±0.5 % within each day."""
    today = dt_util.as_local(dt_util.utcnow()).date()
    first = today - timedelta(days=len(daily))
    tz = dt_util.get_default_time_zone()
    rows = []
    for d, value in enumerate(daily):
        midnight = dt_util.as_utc(datetime.combine(first + timedelta(days=d), time.min, tzinfo=tz))
        for h in range(24):
            mean = value + (0.5 if h % 2 else -0.5)
            rows.append({"start": midnight + h * HOUR, "mean": mean, "min": mean - 0.3, "max": mean + 0.3})
    async_import_statistics(
        hass,
        {
            "mean_type": StatisticMeanType.ARITHMETIC,
            "has_sum": False,
            "name": None,
            "source": "recorder",
            "statistic_id": entity_id,
            "unit_class": None,
            "unit_of_measurement": "%",
        },
        rows,
    )


async def _humidor(hass: HomeAssistant, manager, **values) -> dict[str, Any]:
    hass.states.async_set(SENSOR, "66", {"unit_of_measurement": "%", "state_class": "measurement"})
    humidor = manager.create(
        "humidors",
        {
            "name": "Cabinet",
            "humidity_entity": SENSOR,
            "humidification": "boveda_69",
            "humidification_changed_on": "2025-12-01",
        }
        | values,
    )
    await hass.async_block_till_done()
    return humidor


def _events(manager) -> list[tuple[str, dict[str, Any]]]:
    fired: list[tuple[str, dict[str, Any]]] = []
    manager.async_add_event_listener(lambda kind, data: fired.append((kind, data)))
    return fired


def _age(hass: HomeAssistant, humidor_id: str) -> str:
    entity_id = er.async_get(hass).async_get_entity_id("sensor", DOMAIN, f"{humidor_id}_humidification_age")
    assert entity_id
    return entity_id


async def _check(hass: HomeAssistant, entry) -> None:
    await low.HumidificationWatch(hass, entry.runtime_data.manager, entry.entry_id).async_check()
    await hass.async_block_till_done()


async def test_steady_drop_fires_once(hass: HomeAssistant, freezer: FrozenDateTimeFactory) -> None:
    entry = await _setup(hass)
    manager = entry.runtime_data.manager
    freezer.move_to(T0)
    humidor = await _humidor(hass, manager)
    fired = _events(manager)
    _import(hass, [70 - 0.4 * i for i in range(14)])
    await async_wait_recording_done(hass)

    await _check(hass, entry)
    state = humidor["humidification_low"]
    assert state is not None and state["slope"] == -0.4 and state["latest"] == 64.8
    assert hass.states.get(_age(hass, humidor["id"])).attributes["humidification_low"] is True
    assert [kind for kind, _ in fired] == ["humidification_low"]
    data = fired[0][1]
    assert data["humidor"] == "Cabinet" and data["humidor_id"] == humidor["id"]
    assert data["entity_id"] == _age(hass, humidor["id"])
    assert data["humidity"] == 64.8 and data["target_min"] == 65 and data["days"] == 14
    assert hass.states.get("event.vitola_activity").attributes["event_type"] == "humidification_low"

    # The next day's check (and a restart's) does not tell again.
    await _check(hass, entry)
    assert len(fired) == 1
    assert humidor["humidification_low_told"] == "2025-12-01"

    # New packs: armed again, and too few days since the change to judge.
    manager.update("humidors", humidor["id"], {"humidification_changed_on": dt_util.now().date().isoformat()})
    await hass.async_block_till_done()
    assert humidor["humidification_low"] is None
    assert hass.states.get(_age(hass, humidor["id"])).attributes["humidification_low"] is False
    assert len(fired) == 1


async def test_noisy_flat_and_drop_above_range(hass: HomeAssistant, freezer: FrozenDateTimeFactory) -> None:
    entry = await _setup(hass)
    manager = entry.runtime_data.manager
    freezer.move_to(T0)
    humidor = await _humidor(hass, manager)
    fired = _events(manager)
    noise = [0.9, -0.8, 0.6, -1.0, 0.4, -0.3, 1.0, -0.7, 0.2, -0.9, 0.8, -0.2, 0.5, -0.6]
    _import(hass, [65.5 + n for n in noise])
    await async_wait_recording_done(hass)
    await _check(hass, entry)
    assert humidor["humidification_low"] is None

    # A steady drop that is still well inside the range (other sensor, other humidor).
    hass.states.async_set("sensor.desk_hygrometer", "70", {"unit_of_measurement": "%", "state_class": "measurement"})
    desk = manager.create(
        "humidors",
        {"name": "Desk", "humidity_entity": "sensor.desk_hygrometer", "humidification": "beads"},
    )
    _import(hass, [75 - 0.4 * i for i in range(14)], "sensor.desk_hygrometer")
    await async_wait_recording_done(hass)
    await _check(hass, entry)
    assert desk["humidification_low"] is None
    assert fired == []


async def test_calibration_inside_the_window_is_no_drop(
    hass: HomeAssistant, freezer: FrozenDateTimeFactory
) -> None:
    entry = await _setup(hass)
    manager = entry.runtime_data.manager
    freezer.move_to(T0)
    humidor = await _humidor(hass, manager)
    fired = _events(manager)
    # The raw sensor reads a flat 69 %. Calibrated five days ago: it reads 4 % high.
    # Corrected, the history steps from 69 to 65 that day, which a fit across it
    # would take for a fall; the window starts after the calibration instead.
    _import(hass, [69.0] * 14)
    await async_wait_recording_done(hass)
    on = dt_util.utcnow() - timedelta(days=5)
    humidor["calibrations"] = [{"on": on.isoformat(), "kind": "salt_75", "reference": 75, "reading": 79, "offset": -4.0}]
    humidor["humidity_offset"] = -4.0
    await _check(hass, entry)
    assert humidor["humidification_low"] is None
    assert fired == []


async def test_reads_corrected_values(hass: HomeAssistant, freezer: FrozenDateTimeFactory) -> None:
    entry = await _setup(hass)
    manager = entry.runtime_data.manager
    freezer.move_to(T0)
    humidor = await _humidor(hass, manager)
    # Raw: 73 falling to 67.8 % (above 65 + 1). Calibrated 20 days ago at −3: 64.8 %.
    _import(hass, [73 - 0.4 * i for i in range(14)])
    await async_wait_recording_done(hass)
    on = dt_util.utcnow() - timedelta(days=20)
    humidor["calibrations"] = [{"on": on.isoformat(), "kind": "boveda_69", "reference": 69, "reading": 72, "offset": -3.0}]
    humidor["humidity_offset"] = -3.0
    await _check(hass, entry)
    assert humidor["humidification_low"]["latest"] == 64.8


async def test_no_statistics_no_state(hass: HomeAssistant, freezer: FrozenDateTimeFactory) -> None:
    entry = await _setup(hass)
    manager = entry.runtime_data.manager
    freezer.move_to(T0)
    humidor = await _humidor(hass, manager)
    fired = _events(manager)
    await _check(hass, entry)
    assert humidor["humidification_low"] is None
    assert hass.states.get(_age(hass, humidor["id"])).attributes["humidification_low"] is False
    assert fired == []


async def test_active_humidification_is_never_judged(hass: HomeAssistant, freezer: FrozenDateTimeFactory) -> None:
    entry = await _setup(hass)
    manager = entry.runtime_data.manager
    freezer.move_to(T0)
    humidor = await _humidor(hass, manager, humidification="active")
    _import(hass, [70 - 0.4 * i for i in range(14)])
    await async_wait_recording_done(hass)
    await _check(hass, entry)
    assert humidor["humidification_low"] is None


async def test_edits_cannot_set_it(hass: HomeAssistant, freezer: FrozenDateTimeFactory) -> None:
    entry = await _setup(hass)
    manager = entry.runtime_data.manager
    humidor = await _humidor(hass, manager)
    manager.update("humidors", humidor["id"], {"name": "Cabinet", "humidification_low": {"latest": 1}})
    assert humidor["humidification_low"] is None
    assert humidor["humidification_low_told"] is None
