"""Hygrometer calibration per humidor (SPEC §5b), without the recorder."""

from __future__ import annotations

from datetime import date, datetime, timedelta

from freezegun.api import FrozenDateTimeFactory
import pytest
from pytest_homeassistant_custom_component.common import async_fire_time_changed

from homeassistant.const import STATE_OFF, STATE_ON, STATE_UNAVAILABLE
from homeassistant.core import HomeAssistant
from homeassistant.helpers import entity_registry as er
from homeassistant.util import dt as dt_util

from custom_components.vitola import assist, calibration
from custom_components.vitola.calendar import calendar_events
from custom_components.vitola.climate import Segment
from custom_components.vitola.const import DOMAIN
from custom_components.vitola.manager import VitolaError
from custom_components.vitola.websocket_calibration import async_reading, remove, save

T0 = datetime(2026, 6, 1, 12, tzinfo=dt_util.UTC)
H = timedelta(hours=1)


def _humidor(*entries: tuple[float, str, float], offset: float | None = None) -> dict:
    """A humidor with calibrations at T0 + hours: (hours, kind, offset)."""
    calibrations = [
        {"on": (T0 + h * H).isoformat(), "kind": kind, "reference": None, "reading": None, "offset": value}
        for h, kind, value in entries
    ]
    humidity = [c["offset"] for c in calibrations if c["kind"] != "temperature"]
    temperature = [c["offset"] for c in calibrations if c["kind"] == "temperature"]
    return {
        "calibrations": calibrations,
        "humidity_offset": offset if offset is not None else (humidity[-1] if humidity else 0.0),
        "temperature_offset": temperature[-1] if temperature else 0.0,
    }


@pytest.fixture
def manager(loaded_entry):
    return loaded_entry.runtime_data.manager


def _eid(hass: HomeAssistant, unique_id: str, platform: str = "sensor") -> str | None:
    return er.async_get(hass).async_get_entity_id(platform, DOMAIN, unique_id)


# ----- the helper ------------------------------------------------------------------


def test_offset_in_effect_is_the_latest_before() -> None:
    humidor = _humidor((0, "salt_75", 3.0), (48, "boveda_69", 2.0), (10, "temperature", -0.5))
    assert calibration.offset_at(humidor, "humidity", T0 - H) == 0  # before any calibration
    assert calibration.offset_at(humidor, "humidity", T0) == 3.0
    assert calibration.offset_at(humidor, "humidity", T0 + 47 * H) == 3.0
    assert calibration.offset_at(humidor, "humidity", T0 + 48 * H) == 2.0
    assert calibration.offset_at(humidor, "humidity") == 2.0  # now: the current one
    assert calibration.offset_at(humidor, "temperature", T0 + 5 * H) == 0
    assert calibration.offset_at(humidor, "temperature", T0 + 11 * H) == -0.5
    # An offset with no calibrations behind it holds for all time.
    assert calibration.offset_at({"humidity_offset": 4.0, "calibrations": []}, "humidity", T0 - 999 * H) == 4.0
    # Older records, and no humidor at all.
    assert calibration.offset_at({}, "humidity", T0) == 0
    assert calibration.correct(70.0, None, "humidity") == 70.0
    assert calibration.correct(None, humidor, "humidity") is None


def test_correct_keeps_humidity_in_range() -> None:
    assert calibration.correct(98.0, {"humidity_offset": 5.0}, "humidity") == 100.0
    assert calibration.correct(2.0, {"humidity_offset": -5.0}, "humidity") == 0.0
    assert calibration.correct(-3.0, {"temperature_offset": -1.0}, "temperature") == -4.0


def test_bad_entries_are_skipped() -> None:
    humidor = {
        "humidity_offset": 2.0,
        "calibrations": [None, {"on": "nonsense", "kind": "salt_75", "offset": 1}, {"on": T0.isoformat(), "kind": "manual", "offset": 2}],
    }
    assert calibration.changes(humidor, "humidity") == [(T0, 2.0)]


def test_segments_split_at_a_calibration() -> None:
    humidor = _humidor((2, "salt_75", 3.0))
    segments = [Segment(T0, T0 + 4 * H, 66.0, 65.0, 67.0), Segment(T0 + 4 * H, T0 + 5 * H, 68.0, 68.0, 68.0)]
    out = calibration.correct_segments(segments, humidor, "humidity")
    assert [(s.start, s.end, s.mean, s.low, s.high) for s in out] == [
        (T0, T0 + 2 * H, 66.0, 65.0, 67.0),  # before: as read
        (T0 + 2 * H, T0 + 4 * H, 69.0, 68.0, 70.0),
        (T0 + 4 * H, T0 + 5 * H, 71.0, 71.0, 71.0),
    ]
    # Temperature has no calibration here: untouched.
    assert calibration.correct_segments(segments, humidor, "temperature") == segments
    # The original segments are not changed.
    assert segments[0].mean == 66.0


def test_reminder_date() -> None:
    humidor = _humidor((0, "salt_75", 3.0)) | {
        "humidity_entity": "sensor.x",
        "calibration_reminder_months": 6,
        "created_at": "2026-01-15T10:00:00+00:00",
    }
    assert calibration.reminder_on(humidor) == date(2026, 12, 1)
    never = humidor | {"calibrations": []}
    assert calibration.reminder_on(never) == date(2026, 7, 15)
    assert calibration.reminder_on(humidor | {"calibration_reminder_months": None}) is None
    assert calibration.reminder_on(humidor | {"archived": True}) is None
    assert calibration.reminder_on(humidor | {"humidity_entity": None}) is None


# ----- saving and removing ----------------------------------------------------------


async def test_save_and_remove(hass: HomeAssistant, manager, freezer: FrozenDateTimeFactory) -> None:
    freezer.move_to(T0)
    humidor = manager.create("humidors", {"name": "Desk", "humidity_entity": "sensor.desk_rh"})
    assert humidor["humidity_offset"] == 0 and humidor["calibrations"] == []
    assert humidor["calibration_reminder_months"] is None

    # Salt: the reference is 75 %, the offset reference − reading.
    save(manager, humidor["id"], kind="salt_75", reading=71.6)
    assert humidor["humidity_offset"] == 3.4
    assert humidor["calibrations"][-1] == {
        "on": T0.isoformat(),
        "kind": "salt_75",
        "reference": 75.0,
        "reading": 71.6,
        "offset": 3.4,
    }
    # The suggested offset can be changed before saving; the test's numbers are kept.
    freezer.move_to(T0 + 24 * H)
    save(manager, humidor["id"], kind="boveda_69", reading=66.0, offset=2.5)
    assert humidor["humidity_offset"] == 2.5
    assert humidor["calibrations"][-1]["reference"] == 69.0

    # A typed offset with no test.
    freezer.move_to(T0 + 48 * H)
    save(manager, humidor["id"], kind="manual", offset=-1, reference=60, reading=50)
    assert humidor["calibrations"][-1] | {"on": None} == {
        "on": None, "kind": "manual", "reference": None, "reading": None, "offset": -1.0,
    }

    # Removing the latest puts the one before back in effect.
    remove(manager, humidor["id"], humidor["calibrations"][-1]["on"])
    assert humidor["humidity_offset"] == 2.5
    remove(manager, humidor["id"], humidor["calibrations"][0]["on"])
    assert humidor["humidity_offset"] == 2.5  # the latest is still there
    remove(manager, humidor["id"], humidor["calibrations"][0]["on"])
    assert humidor["humidity_offset"] == 0 and humidor["calibrations"] == []
    with pytest.raises(VitolaError, match="no longer there"):
        remove(manager, humidor["id"], T0.isoformat())


async def test_save_refuses(hass: HomeAssistant, manager) -> None:
    humidor = manager.create("humidors", {"name": "Desk", "humidity_entity": "sensor.desk_rh"})
    with pytest.raises(VitolaError) as err:
        save(manager, humidor["id"], kind="temperature", offset=1)
    assert err.value.translation_key == "calibration_no_sensor"
    with pytest.raises(VitolaError) as err:
        save(manager, humidor["id"], kind="reference", reading=60)
    assert err.value.translation_key == "calibration_reference_needed"
    with pytest.raises(VitolaError) as err:
        save(manager, humidor["id"], kind="salt_75")
    assert err.value.translation_key == "calibration_offset_needed"
    # A sensor 40 % off needs replacing, not correcting.
    with pytest.raises(VitolaError) as err:
        save(manager, humidor["id"], kind="salt_75", reading=35)
    assert err.value.translation_key == "calibration_offset_too_large"
    # Far off (more than 8 %) but possible: the panel asks first; the server takes it.
    save(manager, humidor["id"], kind="salt_75", reading=65)
    assert humidor["humidity_offset"] == 10


async def test_a_plain_edit_never_changes_the_calibration(hass: HomeAssistant, manager) -> None:
    humidor = manager.create("humidors", {"name": "Desk", "humidity_entity": "sensor.desk_rh"})
    save(manager, humidor["id"], kind="salt_75", reading=72)
    # The humidor form sends the whole record back, as it was when it was opened.
    stale = {k: v for k, v in humidor.items() if k not in ("id", "created_at", "updated_at")}
    stale |= {"humidity_offset": 0, "calibrations": [], "calibration_reminder_months": 6}
    manager.update("humidors", humidor["id"], stale)
    assert humidor["humidity_offset"] == 3 and len(humidor["calibrations"]) == 1
    assert humidor["calibration_reminder_months"] == 6


async def test_older_humidors_get_the_fields(hass: HomeAssistant, manager) -> None:
    humidor = manager.create("humidors", {"name": "Old"})
    for key in ("humidity_offset", "temperature_offset", "calibrations", "calibration_reminder_months"):
        del humidor[key]
    manager._fill_defaults()  # noqa: SLF001
    assert humidor["humidity_offset"] == 0 and humidor["temperature_offset"] == 0
    assert humidor["calibrations"] == [] and humidor["calibration_reminder_months"] is None


async def test_websocket(hass: HomeAssistant, hass_ws_client, manager) -> None:
    humidor = manager.create("humidors", {"name": "Desk", "humidity_entity": "sensor.desk_rh"})
    hass.states.async_set("sensor.desk_rh", "71.5", {"unit_of_measurement": "%"})
    client = await hass_ws_client(hass)

    # No recorder here: "Read now" gives the current reading.
    await client.send_json_auto_id({"type": "vitola/calibration/reading", "humidor_id": humidor["id"]})
    msg = await client.receive_json()
    assert msg["result"] | {"offset": None} == {
        "entity_id": "sensor.desk_rh", "unit": "%", "reading": 71.5, "minutes": 0, "source": "current", "offset": None,
    }

    await client.send_json_auto_id(
        {"type": "vitola/calibration/save", "humidor_id": humidor["id"], "kind": "salt_75", "reading": 71.5}
    )
    msg = await client.receive_json()
    assert msg["success"] and msg["result"]["humidity_offset"] == 3.5

    await client.send_json_auto_id(
        {"type": "vitola/calibration/save", "humidor_id": humidor["id"], "kind": "temperature", "offset": 1}
    )
    msg = await client.receive_json()
    assert not msg["success"]
    assert msg["error"]["translation_key"] == "calibration_no_sensor"
    assert msg["error"]["translation_placeholders"] == {"humidor": "Desk"}

    on = humidor["calibrations"][0]["on"]
    await client.send_json_auto_id({"type": "vitola/calibration/remove", "humidor_id": humidor["id"], "on": on})
    msg = await client.receive_json()
    assert msg["success"] and msg["result"]["humidity_offset"] == 0


# ----- where it applies -------------------------------------------------------------


async def test_corrected_entities(hass: HomeAssistant, manager) -> None:
    hass.states.async_set("sensor.desk_rh", "66", {"unit_of_measurement": "%", "device_class": "humidity"})
    hass.states.async_set("sensor.desk_t", "18.5", {"unit_of_measurement": "°C"})
    humidor = manager.create("humidors", {"name": "Desk"})
    await hass.async_block_till_done()
    # Only while a sensor is linked.
    assert _eid(hass, f"{humidor['id']}_humidity") is None
    assert _eid(hass, f"{humidor['id']}_temperature") is None

    manager.update("humidors", humidor["id"], {"humidity_entity": "sensor.desk_rh", "temperature_entity": "sensor.desk_t"})
    await hass.async_block_till_done()
    humidity = _eid(hass, f"{humidor['id']}_humidity")
    temperature = _eid(hass, f"{humidor['id']}_temperature")
    assert humidity == "sensor.desk_humidity"
    assert temperature == "sensor.desk_temperature"
    state = hass.states.get(humidity)
    assert state.state == "66.0"
    assert state.attributes["state_class"] == "measurement"
    assert state.attributes["device_class"] == "humidity"
    assert state.attributes["unit_of_measurement"] == "%"
    assert state.attributes["source"] == "sensor.desk_rh"

    save(manager, humidor["id"], kind="salt_75", reading=72)
    save(manager, humidor["id"], kind="temperature", offset=-0.5)
    await hass.async_block_till_done()
    state = hass.states.get(humidity)
    assert state.state == "69.0"
    assert state.attributes["raw"] == 66 and state.attributes["offset"] == 3
    assert state.attributes["calibrated_on"] == humidor["calibrations"][0]["on"]
    assert hass.states.get(temperature).state == "18.0"

    # It follows the source.
    hass.states.async_set("sensor.desk_rh", "unavailable")
    await hass.async_block_till_done()
    assert hass.states.get(humidity).state == STATE_UNAVAILABLE
    hass.states.async_set("sensor.desk_rh", "70", {"unit_of_measurement": "%"})
    await hass.async_block_till_done()
    assert hass.states.get(humidity).state == "73.0"

    # Unlinking removes the entity; linking again brings it back.
    manager.update("humidors", humidor["id"], {"temperature_entity": None})
    await hass.async_block_till_done()
    assert _eid(hass, f"{humidor['id']}_temperature") is None
    assert hass.states.get(temperature) is None
    manager.update("humidors", humidor["id"], {"temperature_entity": "sensor.desk_t"})
    await hass.async_block_till_done()
    assert hass.states.get(_eid(hass, f"{humidor['id']}_temperature")).state == "18.0"


async def test_alert_uses_the_corrected_reading(
    hass: HomeAssistant, manager, freezer: FrozenDateTimeFactory
) -> None:
    hass.states.async_set("sensor.desk_rh", "63")
    humidor = manager.create("humidors", {"name": "Desk", "humidity_entity": "sensor.desk_rh", "out_of_range_minutes": 0})
    await hass.async_block_till_done()
    alert = _eid(hass, f"{humidor['id']}_humidity_alert", "binary_sensor")
    assert hass.states.get(alert).state == STATE_ON  # 63 is under 65

    # The sensor reads 3 low: the humidor is really at 66.
    save(manager, humidor["id"], kind="salt_75", reading=72)
    await hass.async_block_till_done()
    freezer.tick(timedelta(seconds=1))
    async_fire_time_changed(hass)
    await hass.async_block_till_done()
    state = hass.states.get(alert)
    assert state.state == STATE_OFF
    assert state.attributes["humidity"] == 66 and state.attributes["raw_humidity"] == 63
    assert state.attributes["offset"] == 3


async def test_assist_reads_corrected(hass: HomeAssistant, manager) -> None:
    hass.states.async_set("sensor.desk_rh", "63", {"unit_of_measurement": "%"})
    humidor = manager.create("humidors", {"name": "Desk", "humidity_entity": "sensor.desk_rh"})
    save(manager, humidor["id"], kind="boveda_69", reading=66)
    assert assist._reading(hass, "sensor.desk_rh", humidor, "humidity") == (66.0, "%")  # noqa: SLF001


async def test_calendar_reminder(hass: HomeAssistant, manager, freezer: FrozenDateTimeFactory) -> None:
    freezer.move_to("2026-03-10 19:00:00")
    humidor = manager.create(
        "humidors", {"name": "Desk", "humidity_entity": "sensor.desk_rh", "calibration_reminder_months": 6}
    )
    events = [e for e in calendar_events(manager) if e.uid.startswith("calibration-")]
    assert [(e.start, e.summary) for e in events] == [(date(2026, 9, 10), "Calibrate hygrometer: Desk")]
    assert events[0].description == "Not calibrated in Vitola yet; calibrated every 6 months."

    freezer.move_to("2026-04-02 19:00:00")
    save(manager, humidor["id"], kind="salt_75", reading=74)
    events = [e for e in calendar_events(manager) if e.uid.startswith("calibration-")]
    assert events[0].start == date(2026, 10, 2)
    assert events[0].description == "Last calibrated 2026-04-02; calibrated every 6 months."

    manager.update("humidors", humidor["id"], {"calibration_reminder_months": None})
    assert not [e for e in calendar_events(manager) if e.uid.startswith("calibration-")]


async def test_reading_without_sensor(hass: HomeAssistant, manager) -> None:
    humidor = manager.create("humidors", {"name": "Desk"})
    with pytest.raises(VitolaError):
        await async_reading(hass, manager, humidor["id"], "humidity")
