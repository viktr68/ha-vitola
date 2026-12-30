"""Pausing a humidor's humidity alert (SPEC §13.2), without the recorder."""

from __future__ import annotations

from copy import deepcopy
from datetime import datetime, timedelta
from typing import Any

from freezegun.api import FrozenDateTimeFactory
import pytest
from pytest_homeassistant_custom_component.common import MockConfigEntry, async_fire_time_changed
import voluptuous as vol

from homeassistant.const import STATE_OFF, STATE_ON
from homeassistant.core import HomeAssistant
from homeassistant.exceptions import ServiceValidationError
from homeassistant.util import dt as dt_util

from custom_components.vitola import assist, pauses, pausing
from custom_components.vitola.climate import Segment, figures, in_target_since
from custom_components.vitola.const import DOMAIN
from custom_components.vitola.humidification_low import window_start
from custom_components.vitola.manager import VitolaError
from custom_components.vitola.websocket_calibration import save

T0 = datetime(2026, 6, 1, 12, tzinfo=dt_util.UTC)
H = timedelta(hours=1)
D = timedelta(days=1)
ALERT = "binary_sensor.cabinet_humidity_alert"


def _paused(*spans: tuple[float, float, str]) -> dict[str, Any]:
    """A humidor paused from T0 + a hours to T0 + b hours."""
    return {
        "pauses": [
            {"from": (T0 + a * H).isoformat(), "until": (T0 + b * H).isoformat(), "reason": r, "ended": "expired"}
            for a, b, r in spans
        ]
    }


def _seg(a: float, b: float, value: float, low: float | None = None, high: float | None = None) -> Segment:
    return Segment(T0 + a * H, T0 + b * H, value, value if low is None else low, value if high is None else high)


@pytest.fixture
def manager(loaded_entry):
    return loaded_entry.runtime_data.manager


@pytest.fixture
def fired(manager) -> list[tuple[str, dict[str, Any]]]:
    out: list[tuple[str, dict[str, Any]]] = []
    manager.async_add_event_listener(lambda kind, data: out.append((kind, data)))
    return out


@pytest.fixture
async def cabinet(hass: HomeAssistant, manager, freezer: FrozenDateTimeFactory) -> dict[str, Any]:
    """A humidor at 80 %, over its 65–72 % target, with a 30 minute wait."""
    freezer.move_to(T0)
    hass.states.async_set("sensor.cabinet_rh", "80", {"unit_of_measurement": "%"})
    humidor = manager.create(
        "humidors", {"name": "Cabinet", "humidity_entity": "sensor.cabinet_rh", "out_of_range_minutes": 30}
    )
    await hass.async_block_till_done()
    return humidor


async def _tick(hass: HomeAssistant, freezer: FrozenDateTimeFactory, delta: timedelta) -> None:
    freezer.tick(delta)
    async_fire_time_changed(hass, dt_util.utcnow())
    await hass.async_block_till_done()


# ----- the helper ------------------------------------------------------------------


def test_paused_at() -> None:
    humidor = _paused((0, 24, "seasoning"), (48, 50, "cleaning"))
    assert pauses.paused_at(humidor, T0 - H) is None
    assert pauses.paused_at(humidor, T0) == (T0, T0 + 24 * H, "seasoning")
    assert pauses.paused_at(humidor, T0 + 24 * H) is None  # the end is not in it
    assert pauses.paused_at(humidor, T0 + 49 * H).reason == "cleaning"
    assert pauses.last_end(humidor, T0 + 49 * H) == T0 + 24 * H
    assert pauses.last_end(humidor, T0 + H) is None
    for nothing in (None, {}, {"pauses": None}, {"pauses": []}):
        assert pauses.paused_at(nothing, T0) is None and pauses.last_end(nothing, T0) is None


def test_bad_entries_are_skipped() -> None:
    good = _paused((0, 1, "other"))["pauses"][0]
    bad = [None, "x", {}, {"from": "nonsense", "until": good["until"]}, {"from": good["until"], "until": good["from"]}]
    assert len(pauses.stretches({"pauses": [*bad, good]})) == 1
    # A reason from somewhere else reads as "other".
    assert pauses.stretches({"pauses": [good | {"reason": "party"}]})[0].reason == "other"
    humidor = {"pauses": [*bad, good]}
    pausing.settle(humidor)
    assert humidor["pauses"] == [good]
    humidor = {"pauses": 5}
    pausing.settle(humidor)
    assert humidor["pauses"] == []


def test_cut_splits_readings_and_drops_touched_hours() -> None:
    humidor = _paused((2, 4, "cleaning"))
    # One reading held for ten hours keeps the parts before and after.
    assert pauses.cut([_seg(0, 10, 68)], humidor) == [_seg(0, 2, 68), _seg(4, 10, 68)]
    # Wholly inside, or outside.
    assert pauses.cut([_seg(2.5, 3, 90), _seg(5, 6, 68)], humidor) == [_seg(5, 6, 68)]
    # An hour of statistics half inside: its highest may be from the pause, so it goes.
    hours = [_seg(0, 1, 68, 67, 69), _seg(1.5, 2.5, 75, 68, 90), _seg(4, 5, 69, 68, 70)]
    assert pauses.cut(hours, humidor) == [hours[0], hours[2]]
    # Nothing paused, nothing changed.
    assert pauses.cut(hours, {}) is hours
    # Two pauses in one reading.
    assert pauses.cut([_seg(0, 10, 68)], _paused((1, 2, "other"), (5, 6, "other"))) == [
        _seg(0, 1, 68), _seg(2, 5, 68), _seg(6, 10, 68),
    ]


def test_figures_leave_the_pause_out() -> None:
    segments = [_seg(0, 10, 68), _seg(10, 20, 95), _seg(20, 30, 70)]
    before = figures(segments, (65, 72))
    assert (before["in_range"], before["max"], before["swing"]["value"]) == (66.7, 95, 27)
    after = figures(pauses.cut(segments, _paused((10, 20, "seasoning"))), (65, 72))
    assert (after["in_range"], after["average"], after["min"], after["max"]) == (100, 69, 68, 70)
    assert after["swing"]["value"] == 2 and after["hours"] == 20


def test_left_out_is_clipped_to_the_period() -> None:
    humidor = _paused((-10, 2, "calibrating"), (5, 6, "cleaning"), (7, 8, "cleaning"))
    assert pauses.left_out(humidor, T0, T0 + 7.5 * H) == {"seconds": 3.5 * 3600, "reasons": ["calibrating", "cleaning"]}
    assert pauses.left_out(humidor, T0 + 2 * H, T0 + 5 * H) is None


def test_in_target_since() -> None:
    band, end = (65.0, 72.0), T0 + 30 * H
    assert in_target_since([_seg(0, 10, 80), _seg(10, 20, 70), _seg(20, 30, 66)], band, end) == T0 + 10 * H
    assert in_target_since([_seg(0, 10, 70), _seg(10, 30, 80)], band, end) is None
    # Five hours without a reading is a break.
    assert in_target_since([_seg(0, 10, 70), _seg(15, 30, 70)], band, end) == T0 + 15 * H
    # An hour of statistics whose highest was over the target is one too.
    assert in_target_since([_seg(28, 29, 70, 69, 73), _seg(29, 30, 70, 69, 71)], band, end) == T0 + 29 * H
    assert in_target_since([], band, end) is None


def test_running_low_window_starts_the_day_after_a_pause(freezer: FrozenDateTimeFactory) -> None:
    freezer.move_to(T0 + 30 * D)
    today = dt_util.now().date()
    ended = T0 + 25 * D
    humidor = _paused((24 * 20, 24 * 25, "seasoning"))
    assert window_start(humidor, today) == dt_util.as_local(ended).date() + D
    assert window_start({}, today) == today - 14 * D


# ----- pausing and resuming ----------------------------------------------------------


async def test_pause_and_resume(hass: HomeAssistant, manager, cabinet, fired, freezer) -> None:
    result = pausing.pause(manager, cabinet["id"], reason="seasoning", days=14)
    until = (T0 + 14 * D).isoformat()
    assert result == {
        "humidor_id": cabinet["id"], "humidor": "Cabinet", "paused": True,
        "from": T0.isoformat(), "until": until, "reason": "seasoning",
    }
    assert cabinet["pauses"] == [{"from": T0.isoformat(), "until": until, "reason": "seasoning", "ended": None}]
    told = {"humidor_id": cabinet["id"], "humidor": "Cabinet", "reason": "seasoning", "until": until}
    assert fired == [("alerts_paused", told)]

    # Pausing a paused humidor changes its end and reason; it stays one pause.
    freezer.tick(H)
    pausing.pause(manager, cabinet["id"], reason="cleaning", hours=5)
    assert cabinet["pauses"] == [
        {"from": T0.isoformat(), "until": (T0 + 6 * H).isoformat(), "reason": "cleaning", "ended": None}
    ]
    freezer.tick(H)
    result = pausing.resume(manager, cabinet["id"])
    ended = (T0 + 2 * H).isoformat()
    assert result["paused"] is False and result["until"] == ended
    assert cabinet["pauses"][0]["ended"] == "resumed"
    assert fired[-1] == (
        "alerts_resumed", told | {"reason": "cleaning", "until": ended, "ended": "resumed"},
    )

    # Resuming one that isn't paused does nothing.
    count = len(fired)
    assert pausing.resume(manager, cabinet["id"])["paused"] is False
    assert len(fired) == count and len(cabinet["pauses"]) == 1


async def test_lengths(hass: HomeAssistant, manager, cabinet) -> None:
    def until(**length: Any) -> datetime:
        return dt_util.parse_datetime(pausing.pause(manager, cabinet["id"], **length)["until"])

    # With no length, the one offered for the reason.
    assert until(reason="seasoning") == T0 + 14 * D
    assert until(reason="calibrating") == T0 + 24 * H
    assert until(reason="cleaning") == until() == T0 + D
    assert until(hours=1) == T0 + H and until(days=60) == T0 + 60 * D
    assert until(until=T0 + 3 * D) == T0 + 3 * D
    before = deepcopy(cabinet["pauses"])
    for bad in ({"hours": 0.5}, {"days": 61}, {"until": T0 - H}, {"until": T0 + 61 * D}, {"hours": 1e300}):
        with pytest.raises(VitolaError) as err:
            pausing.pause(manager, cabinet["id"], **bad)
        assert err.value.translation_key == "pause_length"
    with pytest.raises(VitolaError):
        pausing.pause(manager, cabinet["id"], reason="party")
    with pytest.raises(VitolaError):
        pausing.pause(manager, "nope")
    assert cabinet["pauses"] == before


async def test_the_latest_fifty_are_kept(hass: HomeAssistant, manager, cabinet, freezer) -> None:
    for _ in range(52):
        pausing.pause(manager, cabinet["id"], hours=1)
        freezer.tick(H / 2)
        pausing.resume(manager, cabinet["id"])
        freezer.tick(H / 2)
    assert len(cabinet["pauses"]) == 50
    assert cabinet["pauses"][0]["from"] == (T0 + 2 * H).isoformat()


async def test_a_plain_edit_never_changes_a_pause(hass: HomeAssistant, manager, cabinet) -> None:
    pausing.pause(manager, cabinet["id"], days=2)
    stored = deepcopy(cabinet["pauses"])
    manager.update("humidors", cabinet["id"], {"name": "Big cabinet", "pauses": []})
    assert cabinet["pauses"] == stored
    assert manager.create("humidors", {"name": "Other", "pauses": stored})["pauses"] == []


async def test_older_humidors_get_the_field(hass: HomeAssistant, manager, cabinet) -> None:
    del cabinet["pauses"]
    manager._fill_defaults()
    assert cabinet["pauses"] == []


# ----- the alert ---------------------------------------------------------------------


async def test_alert_is_off_while_paused(hass: HomeAssistant, manager, cabinet, freezer) -> None:
    await _tick(hass, freezer, 31 * H / 60)
    state = hass.states.get(ALERT)
    assert state.state == STATE_ON
    assert state.attributes["paused"] is False and state.attributes["paused_until"] is None

    pausing.pause(manager, cabinet["id"], reason="seasoning", hours=5)
    await hass.async_block_till_done()
    state = hass.states.get(ALERT)
    assert state.state == STATE_OFF
    assert state.attributes["paused"] is True and state.attributes["pause_reason"] == "seasoning"
    assert dt_util.parse_datetime(state.attributes["paused_until"]) == dt_util.utcnow() + 5 * H

    # New readings out of range don't start the wait.
    hass.states.async_set("sensor.cabinet_rh", "85")
    await _tick(hass, freezer, 4 * H)
    assert hass.states.get(ALERT).state == STATE_OFF
    assert hass.states.get(ALERT).attributes["humidity"] == 85

    # It ends by itself, and the wait starts then.
    await _tick(hass, freezer, H + timedelta(seconds=1))
    assert hass.states.get(ALERT).attributes["paused"] is False
    assert hass.states.get(ALERT).state == STATE_OFF
    await _tick(hass, freezer, timedelta(minutes=28))
    assert hass.states.get(ALERT).state == STATE_OFF
    await _tick(hass, freezer, timedelta(minutes=2))
    assert hass.states.get(ALERT).state == STATE_ON


async def test_resume_starts_the_wait(hass: HomeAssistant, manager, cabinet, freezer) -> None:
    await _tick(hass, freezer, H)
    pausing.pause(manager, cabinet["id"], days=1)
    await _tick(hass, freezer, 3 * H)
    pausing.resume(manager, cabinet["id"])
    await hass.async_block_till_done()
    assert hass.states.get(ALERT).state == STATE_OFF
    # An edit in between doesn't start it over, nor bring back the time before the pause.
    await _tick(hass, freezer, timedelta(minutes=20))
    manager.update("humidors", cabinet["id"], {"notes": "x"})
    await hass.async_block_till_done()
    assert hass.states.get(ALERT).state == STATE_OFF
    await _tick(hass, freezer, timedelta(minutes=11))
    assert hass.states.get(ALERT).state == STATE_ON


async def test_the_door_keeps_telling(hass: HomeAssistant, manager, cabinet, freezer) -> None:
    hass.states.async_set("binary_sensor.contact", "off")
    manager.update("humidors", cabinet["id"], {"door_entity": "binary_sensor.contact", "door_open_minutes": 5})
    pausing.pause(manager, cabinet["id"], days=1)
    hass.states.async_set("binary_sensor.contact", "on")
    await _tick(hass, freezer, timedelta(minutes=6))
    assert hass.states.get("binary_sensor.cabinet_door_left_open").state == STATE_ON


# ----- ending on time ------------------------------------------------------------------


async def test_ends_at_its_time_once(hass: HomeAssistant, manager, cabinet, fired, freezer) -> None:
    pausing.pause(manager, cabinet["id"], reason="cleaning", hours=2)
    updated = cabinet["updated_at"]
    await _tick(hass, freezer, 2 * H - timedelta(seconds=5))
    assert [kind for kind, _ in fired] == ["alerts_paused"]
    await _tick(hass, freezer, timedelta(seconds=6))
    assert fired[1:] == [
        ("alerts_resumed", {"humidor_id": cabinet["id"], "humidor": "Cabinet", "reason": "cleaning",
                            "until": (T0 + 2 * H).isoformat(), "ended": "expired"}),
    ]
    assert cabinet["pauses"][0]["ended"] == "expired" and cabinet["updated_at"] == updated
    await _tick(hass, freezer, D)
    assert len(fired) == 2


async def test_two_humidors_end_each_at_their_time(hass: HomeAssistant, manager, cabinet, fired, freezer) -> None:
    desk = manager.create("humidors", {"name": "Desk"})
    pausing.pause(manager, cabinet["id"], hours=5)
    pausing.pause(manager, desk["id"], hours=2)
    await _tick(hass, freezer, 2 * H + timedelta(seconds=1))
    assert [d["humidor"] for k, d in fired if k == "alerts_resumed"] == ["Desk"]
    await _tick(hass, freezer, 3 * H)
    assert [d["humidor"] for k, d in fired if k == "alerts_resumed"] == ["Desk", "Cabinet"]


async def test_one_that_ran_out_while_off_is_told_at_startup(
    hass: HomeAssistant, loaded_entry: MockConfigEntry, manager, cabinet, freezer
) -> None:
    pausing.pause(manager, cabinet["id"], reason="seasoning", hours=2)
    assert await hass.config_entries.async_unload(loaded_entry.entry_id)
    await hass.async_block_till_done()
    freezer.tick(10 * H)
    assert await hass.config_entries.async_setup(loaded_entry.entry_id)
    await hass.async_block_till_done()
    humidor = loaded_entry.runtime_data.manager.data["humidors"][cabinet["id"]]
    assert humidor["pauses"][0]["ended"] == "expired"
    state = hass.states.get("event.vitola_activity")
    assert state.attributes["event_type"] == "alerts_resumed"
    assert state.attributes["ended"] == "expired" and state.attributes["reason"] == "seasoning"
    assert hass.states.get(ALERT).attributes["paused"] is False

    # Not again at the next start.
    told = state.state
    assert await hass.config_entries.async_reload(loaded_entry.entry_id)
    await hass.async_block_till_done()
    assert hass.states.get("event.vitola_activity").state == told


# ----- calibrating ---------------------------------------------------------------------


async def test_saving_a_calibration_ends_its_pause_two_hours_later(
    hass: HomeAssistant, manager, cabinet, freezer
) -> None:
    pausing.pause(manager, cabinet["id"], reason="calibrating", hours=48)
    freezer.tick(25 * H)
    save(manager, cabinet["id"], kind="boveda_69", reading=70)
    assert cabinet["pauses"][-1]["until"] == (T0 + 27 * H).isoformat()
    assert len(cabinet["pauses"]) == 1

    # A pause for another reason keeps its end, and without one none is made.
    pausing.pause(manager, cabinet["id"], reason="seasoning", days=10)
    until = cabinet["pauses"][-1]["until"]
    save(manager, cabinet["id"], kind="boveda_69", reading=70)
    assert cabinet["pauses"][-1]["until"] == until
    pausing.resume(manager, cabinet["id"])
    save(manager, cabinet["id"], kind="boveda_69", reading=70)
    assert pauses.paused_at(cabinet) is None


# ----- actions and commands --------------------------------------------------------------


async def test_actions(hass: HomeAssistant, manager, cabinet) -> None:
    async def call(name: str, **data: Any) -> dict[str, Any]:
        return await hass.services.async_call(
            DOMAIN, name, {"humidor_id": cabinet["id"]} | data, blocking=True, return_response=True
        )

    result = await call("pause_alerts", hours=6)
    assert result["paused"] is True and result["reason"] == "other"
    assert result["until"] == (T0 + 6 * H).isoformat()
    # A time without a zone is Home Assistant's own.
    local = dt_util.as_local(T0 + 2 * D).replace(tzinfo=None)
    result = await call("pause_alerts", until=local.isoformat(sep=" "), reason="cleaning")
    assert result["until"] == (T0 + 2 * D).isoformat() and result["reason"] == "cleaning"
    assert (await call("resume_alerts"))["paused"] is False
    with pytest.raises(vol.Invalid):
        await call("pause_alerts", hours=2, days=1)
    with pytest.raises(ServiceValidationError) as err:
        await call("pause_alerts", days=90)
    assert err.value.translation_key == "pause_length"


async def test_websocket(hass: HomeAssistant, hass_ws_client, manager) -> None:
    # The real time: a login token from it is not valid at T0.
    cabinet = manager.create("humidors", {"name": "Cabinet"})
    until = (dt_util.utcnow() + 3 * D).isoformat()
    client = await hass_ws_client(hass)

    async def call(**message: Any) -> dict[str, Any]:
        await client.send_json_auto_id({"humidor_id": cabinet["id"]} | message)
        return await client.receive_json()

    reply = await call(type="vitola/humidors/pause", reason="seasoning", until=until)
    assert reply["success"] and reply["result"]["until"] == until
    reply = await call(type="vitola/humidors/pause", reason="seasoning", days=61)
    assert reply["error"]["translation_key"] == "pause_length"
    reply = await call(type="vitola/humidors/resume")
    assert reply["success"] and reply["result"]["paused"] is False


# ----- Assist ------------------------------------------------------------------------------


async def test_assist_says_paused_instead_of_out_of_range(hass: HomeAssistant, manager, cabinet, freezer) -> None:
    tables = assist.load_texts()
    en, sv = assist.Texts(tables["en"]), assist.Texts(tables["sv"], tables["en"])

    def say(t: assist.Texts, name: str | None = "Cabinet") -> str:
        return assist.humidor_status(manager, t, name).speech

    # T0 is a Monday, 05:00 in the tests' time zone.
    pausing.pause(manager, cabinet["id"], reason="seasoning", days=4)
    assert say(en) == "The Cabinet is at 80%, alerts are paused until Friday (seasoning)."
    assert say(sv) == "Cabinet ligger på 80 %, larmen är pausade till fredag (konditionering)."
    pausing.pause(manager, cabinet["id"], hours=5)
    assert say(en) == "The Cabinet is at 80%, alerts are paused until 10:00."
    pausing.pause(manager, cabinet["id"], reason="cleaning", days=1)
    assert say(en) == "The Cabinet is at 80%, alerts are paused until tomorrow (cleaning)."
    pausing.pause(manager, cabinet["id"], reason="seasoning", days=14)
    assert say(en) == "The Cabinet is at 80%, alerts are paused until 15 June (seasoning)."
    # With several humidors, in the short form too.
    manager.create("humidors", {"name": "Desk"})
    assert say(en, None).startswith("The Cabinet: 80%, alerts are paused until 15 June (seasoning).")
    # In range, there is nothing to excuse.
    hass.states.async_set("sensor.cabinet_rh", "70")
    assert say(en) == "The Cabinet is at 70%, inside its 65 to 72% range."
