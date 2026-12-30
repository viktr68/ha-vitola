"""Recovery read from the recorder: its sensor, the climate answer, the comparison (SPEC §13.1)."""

from __future__ import annotations

from datetime import datetime, timedelta

from freezegun.api import FrozenDateTimeFactory
import pytest
from pytest_homeassistant_custom_component.common import MockConfigEntry, async_fire_time_changed
from pytest_homeassistant_custom_component.components.recorder.common import (
    async_wait_recording_done,
)

from homeassistant.components.recorder.models import StatisticMeanType
from homeassistant.components.recorder.statistics import async_import_statistics
from homeassistant.core import HomeAssistant
from homeassistant.helpers import entity_registry as er
from homeassistant.util import dt as dt_util

from custom_components.vitola import calibration, climate
from custom_components.vitola.const import DOMAIN

# After the real time (see test_climate.py).
T0 = (dt_util.utcnow() + timedelta(days=2)).replace(hour=12, minute=0, second=0, microsecond=0)
MIN = timedelta(minutes=1)
HOUR = timedelta(hours=1)
DAY = timedelta(days=1)
DOOR = "binary_sensor.cabinet_door"
SENSOR = "sensor.cabinet_humidity"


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


def _entity(hass: HomeAssistant, humidor_id: str, key: str = "recovery_time") -> str | None:
    return er.async_get(hass).async_get_entity_id("sensor", DOMAIN, f"{humidor_id}_{key}")


async def _settle(hass: HomeAssistant) -> None:
    await async_wait_recording_done(hass)
    await hass.async_block_till_done(wait_background_tasks=True)


async def _play(hass: HomeAssistant, freezer: FrozenDateTimeFactory, visits: list[tuple[datetime, float]]) -> None:
    """Visits of 2 minutes with a dip of 5 %, each back its own number of minutes after the door closed."""
    for opened, minutes in visits:
        closed = opened + 2 * MIN
        for when, entity_id, value in (
            (opened, DOOR, "on"),
            (closed, DOOR, "off"),
            (closed + 3 * MIN, SENSOR, "63"),
            (closed + minutes * MIN, SENSOR, "68"),
        ):
            freezer.move_to(when)
            _set(hass, entity_id, value)


def _set(hass: HomeAssistant, entity_id: str, value: str) -> None:
    attributes = {"device_class": "door"} if entity_id == DOOR else {"unit_of_measurement": "%"}
    hass.states.async_set(entity_id, value, attributes)


async def _cabinet(hass: HomeAssistant, freezer: FrozenDateTimeFactory, manager, **more):
    freezer.move_to(T0)
    _set(hass, DOOR, "off")
    _set(hass, SENSOR, "68")
    return manager.create("humidors", {"name": "Cabinet", "humidity_entity": SENSOR, "door_entity": DOOR, **more})


async def _history(hass: HomeAssistant, manager, humidor, period: str = "7d") -> dict:
    await async_wait_recording_done(hass)
    return await climate.async_humidor_history(hass, manager, humidor["id"], period)


async def test_climate_answer_and_sensor(hass: HomeAssistant, freezer: FrozenDateTimeFactory) -> None:
    manager = await _setup(hass)
    humidor = await _cabinet(hass, freezer, manager)
    await _play(hass, freezer, [(T0 + (6 + 12 * i) * HOUR, m) for i, m in enumerate((20, 30, 25, 40))])
    freezer.move_to(T0 + 2 * DAY)
    # An opening with no dip.
    _set(hass, DOOR, "on")
    freezer.tick(MIN)
    _set(hass, DOOR, "off")
    freezer.move_to(T0 + 2 * DAY + 3 * HOUR)

    door = (await _history(hass, manager, humidor))["door"]
    figures = door["recovery"]
    assert (figures["minutes"], figures["measured"], figures["visits"]) == (None, 4, 5)
    assert figures["not_measured"] == {"no_mark": 1}
    first = T0 + 6 * HOUR
    assert door["visits"][0] == {
        "from": int(first.timestamp() * 1000),
        "until": int((first + 2 * MIN).timestamp() * 1000),
        "open_seconds": 120,
        "result": "back",
        "change": -5.0,
        "minutes": 20.0,
    }
    # Every opening is inside its visit.
    assert [[v["from"], v["until"]] for v in door["visits"]] == door["openings"]
    assert (door["visits"][-1]["result"], door["visits"][-1]["minutes"]) == ("no_mark", None)

    entity_id = _entity(hass, humidor["id"])
    await _settle(hass)
    assert hass.states.get(entity_id).state == "unknown"
    # Read again each hour, together with humidity in range.
    await _play(hass, freezer, [(T0 + 3 * DAY, 50)])
    freezer.move_to(T0 + 3 * DAY + 4 * HOUR)
    await async_wait_recording_done(hass)
    async_fire_time_changed(hass, dt_util.utcnow() + HOUR + MIN)
    await _settle(hass)
    state = hass.states.get(entity_id)
    assert float(state.state) == 30
    assert state.attributes["unit_of_measurement"] == "min"
    assert state.attributes["device_class"] == "duration"
    assert state.attributes["state_class"] == "measurement"
    assert {k: state.attributes[k] for k in ("visits", "measured", "no_mark", "not_back", "typical_change", "slowest")} == {
        "visits": 6,
        "measured": 5,
        "no_mark": 1,
        "not_back": 0,
        "typical_change": -5.0,
        "slowest": 50.0,
    }
    assert state.attributes["data_from"] == T0.isoformat()
    in_range = hass.states.get(_entity(hass, humidor["id"], "humidity_in_range"))
    assert in_range.attributes["min"] == 63 and in_range.attributes["max"] == 68

    result = await _history(hass, manager, humidor)
    assert result["door"]["recovery"]["minutes"] == 30
    assert (result["door"]["recovery"]["month_ago"], result["door"]["recovery"]["trend"]) == (None, None)
    # A long period's graph is from statistics; recovery still comes from raw history.
    assert (await _history(hass, manager, humidor, "30d"))["door"]["recovery"]["minutes"] == 30
    # A short one counts its own visits, also when one began just before it.
    day = (await _history(hass, manager, humidor, "24h"))["door"]["recovery"]
    assert (day["measured"], day["visits"], day["minutes"]) == (1, 1, None)
    # The humidity line's own read is unchanged by the one it shares.
    assert result["humidity"]["figures"]["data_from"] == T0.isoformat()
    assert (await _history(hass, manager, humidor, "24h"))["humidity"]["figures"]["hours"] == 24


async def test_readings_are_corrected(hass: HomeAssistant, freezer: FrozenDateTimeFactory) -> None:
    """The step a calibration makes in the history is not a visit's mark, and its day is left out."""
    manager = await _setup(hass)
    humidor = await _cabinet(hass, freezer, manager)
    await _play(hass, freezer, [(T0 + 6 * HOUR, 20)])
    on = T0 + 2 * DAY
    freezer.move_to(on)
    manager.data["humidors"][humidor["id"]].update(
        {"humidity_offset": 3.0, "calibrations": [{"on": on.isoformat(), "kind": "salt_75", "offset": 3.0, "reference": 75, "reading": 72}]}
    )
    assert calibration.current_offset(manager.get("humidors", humidor["id"]), "humidity") == 3
    await _play(hass, freezer, [(on + HOUR, 20), (on + DAY + HOUR, 20)])
    freezer.move_to(on + 2 * DAY)
    door = (await _history(hass, manager, humidor))["door"]
    assert [v["result"] for v in door["visits"]] == ["back", "calibrated", "back"]


async def test_only_the_last_ten_days(hass: HomeAssistant, freezer: FrozenDateTimeFactory) -> None:
    """A recorder that keeps more: what is older is the past the figure is compared with."""
    manager = await _setup(hass)
    humidor = await _cabinet(hass, freezer, manager)
    await _play(hass, freezer, [(T0 + (2 * i + 1) * DAY, 20) for i in range(7)])
    freezer.move_to(T0 + 14 * DAY)
    door = (await _history(hass, manager, humidor, "30d"))["door"]
    assert door["figures"]["count"] == 7
    assert door["recovery"]["measured"] == 5
    assert door["recovery"]["data_from"] == (T0 + 4 * DAY).isoformat()


async def test_only_while_both_are_linked(hass: HomeAssistant, freezer: FrozenDateTimeFactory) -> None:
    manager = await _setup(hass)
    humidor = await _cabinet(hass, freezer, manager, door_entity=None)
    await _settle(hass)
    assert _entity(hass, humidor["id"]) is None
    assert _entity(hass, humidor["id"], "humidity_in_range")
    door_only = manager.create("humidors", {"name": "Desk", "door_entity": DOOR})
    await _settle(hass)
    assert _entity(hass, door_only["id"]) is None
    result = await _history(hass, manager, door_only)
    assert (result["door"]["recovery"], result["door"]["visits"]) == (None, [])

    manager.update("humidors", humidor["id"], {"door_entity": DOOR})
    await _settle(hass)
    entity_id = _entity(hass, humidor["id"])
    assert entity_id == "sensor.cabinet_recovery_time"
    assert hass.states.get(entity_id).state == "unknown"
    device = er.async_get(hass).async_get(entity_id).device_id
    assert device == er.async_get(hass).async_get(_entity(hass, humidor["id"], "sticks")).device_id

    manager.update("humidors", humidor["id"], {"humidity_entity": None})
    await _settle(hass)
    assert _entity(hass, humidor["id"]) is None and hass.states.get(entity_id) is None

    freezer.tick(HOUR)
    manager.update("humidors", humidor["id"], {"humidity_entity": SENSOR})
    await _settle(hass)
    assert hass.states.get(_entity(hass, humidor["id"])).state == "unknown"
    manager.update("humidors", humidor["id"], {"door_entity": None})
    await _settle(hass)
    assert _entity(hass, humidor["id"]) is None
    assert hass.states.get(_entity(hass, humidor["id"], "humidity_in_range")).state == "100.0"


async def test_works_with_humidity_in_range_switched_off(hass: HomeAssistant, freezer: FrozenDateTimeFactory) -> None:
    """They share one read, but neither needs the other."""
    manager = await _setup(hass)
    humidor = await _cabinet(hass, freezer, manager)
    await _settle(hass)
    er.async_get(hass).async_remove(_entity(hass, humidor["id"], "humidity_in_range"))
    await _play(hass, freezer, [(T0 + (6 + 12 * i) * HOUR, 20) for i in range(5)])
    freezer.move_to(T0 + 4 * DAY)
    await async_wait_recording_done(hass)
    # Something the figures depend on changed: read again at once.
    manager.update("humidors", humidor["id"], {"target_humidity_min": 60})
    await _settle(hass)
    assert float(hass.states.get(_entity(hass, humidor["id"])).state) == 20


def _past(hass: HomeAssistant, entity_id: str, rows: list[tuple[datetime, float]], unit: str = "min") -> None:
    async_import_statistics(
        hass,
        {
            "mean_type": StatisticMeanType.ARITHMETIC,
            "has_sum": False,
            "name": None,
            "source": "recorder",
            "statistic_id": entity_id,
            "unit_class": "duration",
            "unit_of_measurement": unit,
        },
        [{"start": at, "mean": v, "min": v, "max": v} for at, v in rows],
    )


@pytest.mark.parametrize(("then", "unit", "trend"), [(15, "min", "slower"), (0.25, "h", "slower"), (60, "min", "faster"), (25, "min", None)])
async def test_against_a_month_ago(hass: HomeAssistant, freezer: FrozenDateTimeFactory, then, unit, trend) -> None:
    manager = await _setup(hass)
    humidor = await _cabinet(hass, freezer, manager)
    await _settle(hass)
    now = T0 + 4 * DAY
    # Only days 21 to 35 back count: the ones around them say something else.
    around = [now - 40 * DAY, now - 36 * DAY, now - 20 * DAY, now - 15 * DAY]
    rows = [(at, 500.0) for at in around] + [(now - d * DAY, then) for d in (34, 28, 22)]
    _past(hass, _entity(hass, humidor["id"]), sorted(rows), unit)
    await _play(hass, freezer, [(T0 + (6 + 12 * i) * HOUR, 30) for i in range(5)])
    freezer.move_to(now)
    figures = (await _history(hass, manager, humidor))["door"]["recovery"]
    assert figures["minutes"] == 30
    assert figures["month_ago"] == (15 if unit == "h" else then)
    assert figures["trend"] == trend
