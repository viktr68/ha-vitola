"""Humidor climate history and stability figures (SPEC §5a), with the recorder."""

from __future__ import annotations

from datetime import datetime, timedelta

from freezegun.api import FrozenDateTimeFactory
import pytest
from pytest_homeassistant_custom_component.common import MockConfigEntry
from pytest_homeassistant_custom_component.components.recorder.common import (
    async_wait_recording_done,
)

from homeassistant.components.recorder.models import StatisticMeanType
from homeassistant.components.recorder.statistics import async_import_statistics
from homeassistant.core import HomeAssistant, State
from homeassistant.helpers import entity_registry as er
from homeassistant.util import dt as dt_util

from custom_components.vitola import climate
from custom_components.vitola.climate import Segment
from custom_components.vitola.const import DOMAIN

# After the real time the test starts at: the recorder reads "the state at the
# start of a period" only when it holds rows older than that start, and Vitola
# is set up (and writes its first rows) at the real time.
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


def _seg(start_hours: float, hours: float, mean: float, low=None, high=None) -> Segment:
    start = T0 + timedelta(hours=start_hours)
    return Segment(start, start + timedelta(hours=hours), mean, mean if low is None else low, mean if high is None else high)


# --- Pure figures ------------------------------------------------------------


def test_figures_time_weighted() -> None:
    # 18 hours at 68 %, 6 hours at 74 % (above a 65-72 band).
    segments = [_seg(0, 18, 68), _seg(18, 6, 74)]
    fig = climate.figures(segments, (65, 72))
    assert fig["in_range"] == 75.0
    assert fig["average"] == 69.5
    assert fig["min"] == 68 and fig["max"] == 74
    assert fig["hours"] == 24
    assert fig["swing"]["value"] == 6
    assert fig["data_from"] == T0.isoformat()
    # Without a band there is no time-in-range (temperature).
    assert "in_range" not in climate.figures(segments)
    assert climate.figures([]) is None


def test_largest_swing_is_within_24_hours() -> None:
    # A slow drift from 60 to 70 over 3 days is not a swing of 10;
    # a dip from 70 to 66 inside one day is a swing of 4.
    segments = [_seg(h, 1, 60 + h * 10 / 72) for h in range(72)]
    segments += [_seg(72, 5, 70), _seg(77, 2, 66), _seg(79, 5, 70)]
    swing = climate.largest_swing(segments)
    assert swing["value"] == 4.0
    assert swing["at"] == (T0 + timedelta(hours=77)).isoformat()


def test_statistics_rows_use_min_and_max() -> None:
    rows = [
        {"start": T0.timestamp(), "mean": 68.0, "min": 66.0, "max": 71.0},
        {"start": (T0 + HOUR).timestamp(), "mean": None},
        {"start": (T0 + 2 * HOUR).timestamp(), "mean": 70.0, "min": 69.0, "max": 73.0},
    ]
    segments = climate.segments_from_statistics(rows)
    assert len(segments) == 2
    fig = climate.figures(segments, (65, 72))
    assert fig["min"] == 66 and fig["max"] == 73
    assert fig["in_range"] == 100.0  # by the hour's mean
    assert fig["swing"]["value"] == 7


def test_raw_states_become_segments() -> None:
    def state(value: str, hours: float) -> State:
        at = T0 + timedelta(hours=hours)
        return State("sensor.h", value, last_changed=at, last_updated=at)

    start, end = T0, T0 + timedelta(hours=10)
    # The first state was set before the period; "unavailable" leaves a gap.
    states = [state("65", -5), state("unavailable", 2), state("70", 4)]
    segments = climate.segments_from_states(states, start, end)
    assert [(s.start, s.end, s.mean) for s in segments] == [
        (T0, T0 + 2 * HOUR, 65.0),
        (T0 + 4 * HOUR, end, 70.0),
    ]


def test_buckets() -> None:
    segments = [_seg(0, 0.5, 60), _seg(0.5, 0.5, 70), _seg(2, 1, 66)]
    points = climate.buckets(segments, T0, T0 + 3 * HOUR, HOUR)
    assert points == [
        [int(T0.timestamp() * 1000), 65.0, 60.0, 70.0],
        [int((T0 + 2 * HOUR).timestamp() * 1000), 66.0, 66.0, 66.0],
    ]


# --- With the recorder -------------------------------------------------------


async def test_history_from_raw_states(hass: HomeAssistant, freezer: FrozenDateTimeFactory) -> None:
    # Time jumps a day here, which closes a websocket (heartbeat), so this test
    # calls the functions behind vitola/climate/history directly.
    manager = await _setup(hass)
    freezer.move_to(T0 - timedelta(days=1))
    humidor = manager.create(
        "humidors",
        {
            "name": "Cabinet",
            "humidity_entity": "sensor.hygrometer_humidity",
            "temperature_entity": "sensor.hygrometer_temperature",
            "target_humidity_min": 65,
            "target_humidity_max": 70,
            "humidification_changed_on": "2026-11-20",
        },
    )
    hass.states.async_set("sensor.hygrometer_humidity", "68", {"unit_of_measurement": "%"})
    hass.states.async_set("sensor.hygrometer_temperature", "64.4", {"unit_of_measurement": "°F"})
    await async_wait_recording_done(hass)
    # 18 hours at 68 %, then 6 hours at 73 %.
    freezer.move_to(T0 + timedelta(hours=18))
    hass.states.async_set("sensor.hygrometer_humidity", "73", {"unit_of_measurement": "%"})
    await async_wait_recording_done(hass)
    freezer.move_to(T0 + timedelta(hours=24))

    result = await climate.async_humidor_history(hass, manager, humidor["id"], "24h")
    assert result["status"] == "ok"
    assert result["target"] == {"min": 65, "max": 70}
    assert result["humidification_changed_on"] == "2026-11-20"
    humidity = result["humidity"]
    assert humidity["source"] == "history" and humidity["unit"] == "%"
    assert humidity["figures"]["in_range"] == 75.0
    assert humidity["figures"]["swing"]["value"] == 5
    assert len(humidity["points"]) == 24 * 12
    temperature = result["temperature"]
    assert temperature["unit"] == "°F"
    assert temperature["figures"]["average"] == 64.4
    assert "in_range" not in temperature["figures"]

    # The card asks for figures only.
    result = await climate.async_humidor_history(hass, manager, humidor["id"], "7d", series=False)
    assert "points" not in result["humidity"]
    assert result["humidity"]["figures"]["data_from"] == (T0 - timedelta(days=1)).isoformat()

    # The entity: share of the last 7 days in range.
    manager.update("humidors", humidor["id"], {"target_humidity_max": 74})
    await hass.async_block_till_done()
    state = hass.states.get(_in_range(hass, humidor["id"]))
    assert state.state == "100.0"
    assert state.attributes["max"] == 73
    assert state.attributes["unit_of_measurement"] == "%"


def _in_range(hass: HomeAssistant, humidor_id: str) -> str:
    entity_id = er.async_get(hass).async_get_entity_id("sensor", DOMAIN, f"{humidor_id}_humidity_in_range")
    assert entity_id
    return entity_id


def _import(hass: HomeAssistant, entity_id: str, unit: str, rows: list[tuple[datetime, float, float, float]]) -> None:
    async_import_statistics(
        hass,
        {
            "mean_type": StatisticMeanType.ARITHMETIC,
            "has_sum": False,
            "name": None,
            "source": "recorder",
            "statistic_id": entity_id,
            "unit_class": None,
            "unit_of_measurement": unit,
        },
        [{"start": start, "mean": mean, "min": low, "max": high} for start, mean, low, high in rows],
    )


async def test_long_periods_use_statistics(
    hass: HomeAssistant, hass_ws_client, freezer: FrozenDateTimeFactory
) -> None:
    # Vitola and the websocket first, at the real time: the access token is checked against now.
    manager = await _setup(hass)
    client = await hass_ws_client(hass)
    freezer.move_to(T0)
    humidor = manager.create(
        "humidors",
        {
            "name": "Cabinet",
            "humidity_entity": "sensor.hygrometer_humidity",
            "temperature_entity": "sensor.hygrometer_temperature",
        },
    )
    hass.states.async_set(
        "sensor.hygrometer_humidity", "68", {"unit_of_measurement": "%", "state_class": "measurement"}
    )
    # A temperature sensor without a state_class keeps no statistics.
    hass.states.async_set("sensor.hygrometer_temperature", "18", {"unit_of_measurement": "°C"})
    # Ten days of hourly statistics, 20 days ago: 66-70 %, one hour at 75 %.
    first = (T0 - timedelta(days=20)).replace(minute=0)
    rows = [(first + i * HOUR, 68.0, 66.0, 70.0) for i in range(240)]
    rows[100] = (first + 100 * HOUR, 75.0, 74.0, 76.0)
    _import(hass, "sensor.hygrometer_humidity", "%", rows)
    await async_wait_recording_done(hass)

    await client.send_json_auto_id({"type": "vitola/climate/history", "humidor_id": humidor["id"], "period": "30d"})
    reply = await client.receive_json()
    assert reply["success"], reply
    humidity = reply["result"]["humidity"]
    assert humidity["status"] == "ok" and humidity["source"] == "statistics"
    fig = humidity["figures"]
    assert fig["hours"] == 240
    assert fig["in_range"] == round(100 * 239 / 240, 1)
    assert fig["min"] == 66 and fig["max"] == 76
    assert fig["swing"]["value"] == 10
    assert fig["data_from"] == first.isoformat()
    assert len(humidity["points"]) == 240
    assert reply["result"]["temperature"]["status"] == "no_statistics"
    assert reply["result"]["temperature"]["figures"] is None

    await client.send_json_auto_id({"type": "vitola/climate/history", "humidor_id": humidor["id"], "period": "1y"})
    reply = await client.receive_json()
    assert len(reply["result"]["humidity"]["points"]) in (10, 11)  # per day

    # Short period with no raw history: falls back to statistics, which are older here.
    await client.send_json_auto_id({"type": "vitola/climate/history", "humidor_id": humidor["id"], "period": "24h"})
    reply = await client.receive_json()
    assert reply["result"]["humidity"]["status"] == "no_data"


async def test_purchase_climate(
    hass: HomeAssistant, hass_ws_client, freezer: FrozenDateTimeFactory
) -> None:
    # Vitola and the websocket first, at the real time: the access token is checked against now.
    manager = await _setup(hass)
    client = await hass_ws_client(hass)
    freezer.move_to(T0)
    cabinet = manager.create("humidors", {"name": "Cabinet", "humidity_entity": "sensor.hygrometer_humidity"})
    tupper = manager.create("humidors", {"name": "Tupperdor"})  # no sensor
    hass.states.async_set(
        "sensor.hygrometer_humidity", "68", {"unit_of_measurement": "%", "state_class": "measurement"}
    )
    # Statistics only from 10 days ago: 24 hours at 70, the rest at 66.
    first = (T0 - timedelta(days=10)).replace(minute=0)
    rows = [(first + i * HOUR, 70.0 if i < 24 else 66.0, 60.0, 75.0) for i in range(240)]
    _import(hass, "sensor.hygrometer_humidity", "%", rows)
    await async_wait_recording_done(hass)

    old = manager.add_purchase(
        {"cigar_id": "x", "quantity": 4, "packaging": "pack", "into_humidor_on": "2026-10-01"},
        placements=[
            {"humidor_id": cabinet["id"], "quantity": 2},
            {"humidor_id": tupper["id"], "quantity": 2},
        ],
        new_cigar={"brand": "Oliva", "line": "Serie V"},
    )
    cigar_id = old["cigar_id"]
    recent = manager.add_purchase(
        {"cigar_id": cigar_id, "quantity": 1, "packaging": "single",
         "into_humidor_on": (T0 - timedelta(days=5)).date().isoformat()},
        placements=[{"humidor_id": cabinet["id"], "quantity": 1}],
    )
    # Smoked out: its review names the humidor.
    gone = manager.add_purchase(
        {"cigar_id": cigar_id, "quantity": 1, "packaging": "single", "into_humidor_on": "2026-11-25"},
        placements=[{"humidor_id": cabinet["id"], "quantity": 1}],
    )
    holding = next(h for h in manager.data["holdings"].values() if h["purchase_id"] == gone["id"])
    manager.log_review({"cigar_id": cigar_id, "started_at": T0.isoformat()}, holding_id=holding["id"])
    # Nothing in a humidor with a sensor: not listed.
    manager.add_purchase(
        {"cigar_id": cigar_id, "quantity": 1, "packaging": "single"},
        placements=[{"humidor_id": tupper["id"], "quantity": 1}],
    )

    await client.send_json_auto_id({"type": "vitola/climate/purchases", "cigar_id": cigar_id})
    reply = await client.receive_json()
    assert reply["success"], reply
    by_purchase = {e["purchase_id"]: e for e in reply["result"]["purchases"]}
    assert set(by_purchase) == {old["id"], recent["id"], gone["id"]}

    entry = by_purchase[old["id"]]
    assert entry["humidor_id"] == cabinet["id"]
    humidity = entry["humidity"]
    assert humidity["status"] == "ok" and humidity["unit"] == "%"
    # History starts after the purchase went in: the answer says from when.
    assert humidity["data_from"] == first.isoformat()
    assert humidity["average"] == round((70 * 24 + 66 * 216) / 240, 1)
    assert "temperature" not in entry

    recent_h = by_purchase[recent["id"]]["humidity"]
    assert recent_h["average"] == 66.0
    assert recent_h["data_from"] >= by_purchase[recent["id"]]["since"]
    assert by_purchase[gone["id"]]["humidor_id"] == cabinet["id"]

    await client.send_json_auto_id({"type": "vitola/climate/purchases", "cigar_id": "nope"})
    reply = await client.receive_json()
    assert not reply["success"] and reply["error"]["code"] == "not_found"


async def test_sensor_without_history(hass: HomeAssistant, hass_ws_client, freezer: FrozenDateTimeFactory) -> None:
    # Vitola and the websocket first, at the real time: the access token is checked against now.
    manager = await _setup(hass)
    client = await hass_ws_client(hass)
    freezer.move_to(T0)
    humidor = manager.create("humidors", {"name": "Cabinet", "humidity_entity": "sensor.new_humidity"})
    bare = manager.create("humidors", {"name": "Desk"})

    await client.send_json_auto_id({"type": "vitola/climate/history", "humidor_id": humidor["id"], "period": "30d"})
    reply = await client.receive_json()
    assert reply["result"]["status"] == "ok"
    assert reply["result"]["humidity"]["status"] == "no_data"
    assert reply["result"]["humidity"]["points"] == []

    await client.send_json_auto_id({"type": "vitola/climate/history", "humidor_id": bare["id"]})
    reply = await client.receive_json()
    assert reply["result"]["status"] == "no_sensor"

    await client.send_json_auto_id({"type": "vitola/climate/history", "humidor_id": "nope"})
    reply = await client.receive_json()
    assert reply["error"]["code"] == "not_found"

    await client.send_json_auto_id({"type": "vitola/climate/history", "humidor_id": bare["id"], "period": "2w"})
    reply = await client.receive_json()
    assert not reply["success"]
