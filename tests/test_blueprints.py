"""The notification blueprints in blueprints/automation/vitola (SPEC §6a).

Each file must load through Home Assistant's own automation blueprint schema,
and each is run end to end: set up as an automation from its inputs, driven
by Vitola's entities, with notify.send_message caught.
"""

from __future__ import annotations

import asyncio
from datetime import timedelta
from pathlib import Path
import shutil
from typing import Any

import pytest
from pytest_homeassistant_custom_component.common import (
    async_fire_time_changed,
    async_mock_service,
)

from homeassistant.components.automation.config import AUTOMATION_BLUEPRINT_SCHEMA
from homeassistant.components.blueprint import Blueprint
from homeassistant.core import HomeAssistant, ServiceCall
from homeassistant.helpers import device_registry as dr
from homeassistant.setup import async_setup_component
from homeassistant.util import dt as dt_util
from homeassistant.util.yaml import load_yaml_dict

from custom_components.vitola import humidification_low, pausing
from custom_components.vitola import supplies
from custom_components.vitola.const import DOMAIN

SOURCE = Path(__file__).parent.parent / "blueprints" / "automation" / "vitola"
FILES = sorted(p.name for p in SOURCE.glob("*.yaml"))
# Not a notification: runs the user's own actions (tests/test_blueprint_when_smoking.py).
ACTIONS = {"when_smoking.yaml"}
PHONE = "notify.phone"


def test_there_are_five() -> None:
    assert FILES == [
        "humidification_due.yaml",
        "humidity_alert.yaml",
        "low_stock.yaml",
        "ready_to_smoke.yaml",
        "when_smoking.yaml",
    ]


@pytest.mark.parametrize("name", FILES)
def test_blueprint_schema(name: str) -> None:
    data = load_yaml_dict(str(SOURCE / name))
    blueprint = Blueprint(data, expected_domain="automation", schema=AUTOMATION_BLUEPRINT_SCHEMA)
    meta = blueprint.metadata
    assert meta["homeassistant"]["min_version"] == "2026.11.0"
    assert meta["source_url"] == (
        f"https://github.com/viktr68/ha-vitola/blob/main/blueprints/automation/vitola/{name}"
    )
    if name in ACTIONS:
        return
    assert "notify_entities" in blueprint.inputs
    assert {"quiet_enabled", "quiet_start", "quiet_end"} <= set(blueprint.inputs)


@pytest.fixture
async def calls(hass: HomeAssistant, tmp_path: Path) -> list[ServiceCall]:
    """Blueprints copied where HA looks for them; notify.send_message caught."""
    hass.config.config_dir = str(tmp_path)
    target = tmp_path / "blueprints" / "automation" / "vitola"
    target.parent.mkdir(parents=True)
    shutil.copytree(SOURCE, target)
    return async_mock_service(hass, "notify", "send_message")


async def _automate(hass: HomeAssistant, name: str, **inputs: Any) -> None:
    assert await async_setup_component(
        hass,
        "automation",
        {
            "automation": {
                "alias": name,
                "use_blueprint": {
                    "path": f"vitola/{name}.yaml",
                    "input": {"notify_entities": [PHONE]} | inputs,
                },
            }
        },
    )
    await hass.async_block_till_done()
    assert hass.states.get(f"automation.{name}").state == "on"


def _messages(calls: list[ServiceCall]) -> list[str]:
    for call in calls:
        assert call.data["entity_id"] == [PHONE]
        assert call.data["title"] == "Vitola"
    return [c.data["message"] for c in calls]


async def _settle(hass: HomeAssistant) -> None:
    """Let callbacks run. Not async_block_till_done: that waits for every running
    automation, and these wait on purpose (a repeat, quiet hours)."""
    for _ in range(50):
        await asyncio.sleep(0)


async def _set(hass: HomeAssistant, entity_id: str, state: str) -> None:
    hass.states.async_set(entity_id, state)
    await _settle(hass)


async def _tick(hass: HomeAssistant, freezer, **delta: float) -> None:
    freezer.tick(timedelta(**delta))
    async_fire_time_changed(hass, dt_util.utcnow())
    await _settle(hass)


def _stock(manager, humidor, cigar, quantity=2, **values):
    return manager.add_purchase(
        {"cigar_id": cigar["id"], "quantity": quantity} | values,
        [{"humidor_id": humidor["id"], "quantity": quantity}],
    )


# 12:00 in the tests' time zone (US/Pacific), as UTC.
NOON = "2026-03-10 19:00:00"


async def test_humidity_alert(hass: HomeAssistant, loaded_entry, calls, freezer) -> None:
    freezer.move_to(NOON)
    manager = loaded_entry.runtime_data.manager
    hass.states.async_set("sensor.cabinet_rh", "70")
    manager.create(
        "humidors",
        {"name": "Cabinet", "humidity_entity": "sensor.cabinet_rh", "out_of_range_minutes": 30},
    )
    await hass.async_block_till_done()
    alert = "binary_sensor.cabinet_humidity_alert"
    await _automate(hass, "humidity_alert", humidors=[alert], repeat_minutes=60)

    await _set(hass, "sensor.cabinet_rh", "61.4")
    assert calls == []  # the humidor's own wait comes first
    await _tick(hass, freezer, minutes=30)
    assert hass.states.get(alert).state == "on"
    assert _messages(calls) == ["Cabinet: humidity is 61%, outside the 65–72% target."]

    # Still out an hour later: again.
    await _tick(hass, freezer, minutes=60)
    assert _messages(calls)[1:] == ["Cabinet: humidity is still out of range at 61% (target 65–72%)."]

    await _set(hass, "sensor.cabinet_rh", "68")
    assert _messages(calls)[2:] == ["Cabinet: humidity is back in range at 68%."]
    await _tick(hass, freezer, minutes=60)
    assert len(calls) == 3


async def test_humidity_alert_quiet_hours(hass: HomeAssistant, loaded_entry, calls, freezer) -> None:
    freezer.move_to("2026-03-11 06:00:00")  # 23:00 Pacific
    manager = loaded_entry.runtime_data.manager
    hass.states.async_set("sensor.cabinet_rh", "70")
    manager.create(
        "humidors",
        {"name": "Cabinet", "humidity_entity": "sensor.cabinet_rh", "out_of_range_minutes": 0},
    )
    await hass.async_block_till_done()
    await _automate(
        hass,
        "humidity_alert",
        humidors=["binary_sensor.cabinet_humidity_alert"],
        notify_cleared=False,
        quiet_enabled=True,
    )
    await _set(hass, "sensor.cabinet_rh", "75")
    assert calls == []
    # 07:00: still out of range, so it is sent then.
    await _tick(hass, freezer, hours=8)
    assert _messages(calls) == ["Cabinet: humidity is 75%, outside the 65–72% target."]

    # Back in range: not told (turned off).
    await _set(hass, "sensor.cabinet_rh", "70")
    assert len(calls) == 1


async def test_humidity_alert_cleared_in_quiet_hours(hass: HomeAssistant, loaded_entry, calls, freezer) -> None:
    """An alert held by quiet hours that clears meanwhile is dropped, its all-clear too;
    an alert sent before quiet hours gets its all-clear when they end."""
    freezer.move_to("2026-03-11 04:00:00")  # 21:00 Pacific
    manager = loaded_entry.runtime_data.manager
    hass.states.async_set("sensor.cabinet_rh", "70")
    manager.create(
        "humidors",
        {"name": "Cabinet", "humidity_entity": "sensor.cabinet_rh", "out_of_range_minutes": 0},
    )
    await hass.async_block_till_done()
    await _automate(
        hass, "humidity_alert", humidors=["binary_sensor.cabinet_humidity_alert"], quiet_enabled=True
    )
    # Out at 21:00 (sent), back at 23:00 (held), told at 07:00.
    await _set(hass, "sensor.cabinet_rh", "75")
    assert _messages(calls) == ["Cabinet: humidity is 75%, outside the 65–72% target."]
    await _tick(hass, freezer, hours=2)
    await _set(hass, "sensor.cabinet_rh", "70")
    assert len(calls) == 1
    # Out again at 01:00 and back at 02:00: both held, both dropped.
    await _tick(hass, freezer, hours=2)
    await _set(hass, "sensor.cabinet_rh", "60")
    await _tick(hass, freezer, hours=1)
    await _set(hass, "sensor.cabinet_rh", "70")
    await _tick(hass, freezer, hours=5)
    assert _messages(calls)[1:] == ["Cabinet: humidity is back in range at 70%."]


async def test_humidity_alert_door(hass: HomeAssistant, loaded_entry, calls, freezer) -> None:
    """The option "also when the door is left open", with its own repeat and all-clear."""
    freezer.move_to(NOON)
    manager = loaded_entry.runtime_data.manager
    hass.states.async_set("sensor.cabinet_rh", "70")
    hass.states.async_set("binary_sensor.cabinet_contact", "off", {"device_class": "door"})
    manager.create(
        "humidors",
        {
            "name": "Cabinet",
            "humidity_entity": "sensor.cabinet_rh",
            "door_entity": "binary_sensor.cabinet_contact",
            "door_open_minutes": 5,
        },
    )
    await hass.async_block_till_done()
    await _automate(
        hass,
        "humidity_alert",
        humidors=["binary_sensor.cabinet_humidity_alert"],
        doors=["binary_sensor.cabinet_door_left_open"],
        repeat_minutes=10,
    )
    hass.states.async_set("binary_sensor.cabinet_contact", "on", {"device_class": "door"})
    await _settle(hass)
    await _tick(hass, freezer, minutes=3)
    assert calls == []  # the humidor's own wait comes first
    await _tick(hass, freezer, minutes=3)
    assert hass.states.get("binary_sensor.cabinet_door_left_open").state == "on"
    assert _messages(calls) == ["Cabinet: the door has been open for 6 minutes."]
    await _tick(hass, freezer, minutes=10)
    assert _messages(calls)[1:] == ["Cabinet: the door is still open, for 16 minutes now."]

    hass.states.async_set("binary_sensor.cabinet_contact", "off", {"device_class": "door"})
    await _settle(hass)
    assert _messages(calls)[2:] == ["Cabinet: the door is closed again."]
    await _tick(hass, freezer, minutes=30)
    assert len(calls) == 3


async def test_humidity_alert_door_quiet_hours(hass: HomeAssistant, loaded_entry, calls, freezer) -> None:
    """Off by default; with doors picked, quiet hours hold the message and drop it once closed."""
    freezer.move_to("2026-03-11 06:00:00")  # 23:00 Pacific
    manager = loaded_entry.runtime_data.manager
    hass.states.async_set("sensor.cabinet_rh", "70")
    hass.states.async_set("binary_sensor.cabinet_contact", "off")
    manager.create(
        "humidors",
        {"name": "Cabinet", "humidity_entity": "sensor.cabinet_rh", "door_entity": "binary_sensor.cabinet_contact"},
    )
    await hass.async_block_till_done()
    await _automate(
        hass,
        "humidity_alert",
        humidors=["binary_sensor.cabinet_humidity_alert"],
        doors=["binary_sensor.cabinet_door_left_open"],
        quiet_enabled=True,
    )
    hass.states.async_set("binary_sensor.cabinet_contact", "on")
    await _settle(hass)
    await _tick(hass, freezer, minutes=10)
    assert hass.states.get("binary_sensor.cabinet_door_left_open").state == "on"
    assert calls == []
    # Closed in the night: at 07:00 nothing is sent.
    hass.states.async_set("binary_sensor.cabinet_contact", "off")
    await _settle(hass)
    await _tick(hass, freezer, hours=8)
    assert calls == []


async def test_humidity_alert_without_doors(hass: HomeAssistant, loaded_entry, calls, freezer) -> None:
    """With no doors picked (the default), an open door sends nothing."""
    freezer.move_to(NOON)
    manager = loaded_entry.runtime_data.manager
    hass.states.async_set("sensor.cabinet_rh", "70")
    hass.states.async_set("binary_sensor.cabinet_contact", "off")
    manager.create(
        "humidors",
        {"name": "Cabinet", "humidity_entity": "sensor.cabinet_rh", "door_entity": "binary_sensor.cabinet_contact"},
    )
    await hass.async_block_till_done()
    await _automate(hass, "humidity_alert", humidors=["binary_sensor.cabinet_humidity_alert"])
    hass.states.async_set("binary_sensor.cabinet_contact", "on")
    await _tick(hass, freezer, minutes=10)
    assert hass.states.get("binary_sensor.cabinet_door_left_open").state == "on"
    assert calls == []


async def test_humidification_due_once(hass: HomeAssistant, loaded_entry, calls, freezer) -> None:
    freezer.move_to(NOON)
    manager = loaded_entry.runtime_data.manager
    humidor = manager.create(
        "humidors",
        {"name": "Cabinet", "humidification": "boveda_69", "humidification_changed_on": "2026-01-10"},
    )
    await hass.async_block_till_done()
    age = "sensor.cabinet_humidification_age"
    assert hass.states.get(age).state == "59"
    await _automate(hass, "humidification_due", humidors=[age])

    await _tick(hass, freezer, days=1)
    assert hass.states.get(age).state == "60"
    assert _messages(calls) == ["Cabinet: the humidification is 60 days old. Time to change it."]
    # Not every day after.
    await _tick(hass, freezer, days=1)
    await _tick(hass, freezer, days=1)
    assert len(calls) == 1

    # Changed: it counts again from 0 and tells again only at 60.
    manager.update("humidors", humidor["id"], {"humidification_changed_on": "2026-03-13"})
    await hass.async_block_till_done()
    assert hass.states.get(age).state == "0"
    assert len(calls) == 1


def _running_low(hass: HomeAssistant, loaded_entry, humidor) -> None:
    """What the daily check does when the readings say it is running low (SPEC §5c)."""
    watch = humidification_low.HumidificationWatch(hass, loaded_entry.runtime_data.manager, loaded_entry.entry_id)
    watch.apply(
        humidor,
        {"latest": 64.8, "latest_on": "2026-03-09", "slope": -0.4, "fit": 1.0, "days": 14, "from": "2026-02-24"},
    )


async def test_humidification_running_low(hass: HomeAssistant, loaded_entry, calls, freezer) -> None:
    freezer.move_to(NOON)
    manager = loaded_entry.runtime_data.manager
    cabinet = manager.create(
        "humidors",
        {"name": "Cabinet", "humidification": "boveda_69", "humidification_changed_on": "2026-02-01"},
    )
    desk = manager.create(
        "humidors",
        {"name": "Desk", "humidification": "beads", "humidification_changed_on": "2026-02-01"},
    )
    await hass.async_block_till_done()
    await _automate(
        hass, "humidification_due", humidors=["sensor.cabinet_humidification_age"], when_low=True
    )

    _running_low(hass, loaded_entry, cabinet)
    await hass.async_block_till_done()
    assert _messages(calls) == [
        "Cabinet: the humidification looks like it is running low. Humidity has "
        "fallen to 64.8% over 14 days."
    ]
    # Once per change of the packs; the Desk was not picked.
    _running_low(hass, loaded_entry, cabinet)
    _running_low(hass, loaded_entry, desk)
    await hass.async_block_till_done()
    assert len(calls) == 1
    # Other activity is not running low.
    cigar = manager.create("cigars", {"brand": "Oliva"})
    _stock(manager, cabinet, cigar)
    await hass.async_block_till_done()
    assert len(calls) == 1


async def test_humidification_running_low_is_off_by_default(
    hass: HomeAssistant, loaded_entry, calls, freezer
) -> None:
    freezer.move_to(NOON)
    manager = loaded_entry.runtime_data.manager
    cabinet = manager.create(
        "humidors",
        {"name": "Cabinet", "humidification": "boveda_69", "humidification_changed_on": "2026-02-01"},
    )
    await hass.async_block_till_done()
    await _automate(hass, "humidification_due", humidors=["sensor.cabinet_humidification_age"])
    _running_low(hass, loaded_entry, cabinet)
    await hass.async_block_till_done()
    assert calls == []


async def test_low_stock(hass: HomeAssistant, loaded_entry, calls) -> None:
    manager = loaded_entry.runtime_data.manager
    humidor = manager.create("humidors", {"name": "Cabinet"})
    cigar = manager.create("cigars", {"brand": "Oliva", "line": "V", "low_stock_threshold": 1})
    _stock(manager, humidor, cigar, 2)
    await hass.async_block_till_done()
    await _automate(hass, "low_stock")

    holding = next(iter(manager.data["holdings"].values()))
    manager.remove_sticks(holding["id"])
    await hass.async_block_till_done()
    assert _messages(calls) == ["Oliva V: only 1 left."]
    manager.remove_sticks(holding["id"])
    await hass.async_block_till_done()
    assert _messages(calls)[1:] == ["Oliva V: none left."]

    # Other activity is not low stock.
    other = manager.create("cigars", {"brand": "Padron"})
    _stock(manager, humidor, other, 3)
    await hass.async_block_till_done()
    assert len(calls) == 2

    # A reload of Vitola brings the event entity back: no repeat of the last event.
    assert await hass.config_entries.async_reload(loaded_entry.entry_id)
    await hass.async_block_till_done()
    assert len(calls) == 2


async def test_low_stock_supplies(hass: HomeAssistant, loaded_entry, calls) -> None:
    """Supplies run low too (SPEC §4d): the message names the supply and its unit."""
    manager = loaded_entry.runtime_data.manager
    pack = supplies.add(manager, {"name": "Boveda 69 %", "kind": "humidity_pack", "rh": 69, "count": 3,
                                  "unit": "packs", "low_stock_threshold": 2})
    butane = supplies.add(manager, {"name": "Butane", "kind": "butane", "count": 1, "low_stock_threshold": 1})
    await hass.async_block_till_done()
    await _automate(hass, "low_stock")

    supplies.adjust(manager, pack["id"], -1)
    await hass.async_block_till_done()
    supplies.take(manager, pack["id"], 5)
    await hass.async_block_till_done()
    supplies.adjust(manager, butane["id"], -1)
    await hass.async_block_till_done()
    assert _messages(calls) == ["Boveda 69 %: only 2 packs left.", "Boveda 69 %: none left.", "Butane: none left."]


async def test_low_stock_without_supplies(hass: HomeAssistant, loaded_entry, calls) -> None:
    manager = loaded_entry.runtime_data.manager
    pack = supplies.add(manager, {"name": "Butane", "count": 1, "low_stock_threshold": 1})
    humidor = manager.create("humidors", {"name": "Cabinet"})
    cigar = manager.create("cigars", {"brand": "Oliva", "line": "V", "low_stock_threshold": 0})
    _stock(manager, humidor, cigar, 1)
    await hass.async_block_till_done()
    await _automate(hass, "low_stock", supplies=False)

    supplies.adjust(manager, pack["id"], -1)
    await hass.async_block_till_done()
    assert calls == []
    manager.remove_sticks(next(iter(manager.data["holdings"].values()))["id"])
    await hass.async_block_till_done()
    assert _messages(calls) == ["Oliva V: none left."]


async def test_ready_to_smoke(hass: HomeAssistant, loaded_entry, calls, freezer) -> None:
    freezer.move_to(NOON)
    assert await hass.config_entries.async_reload(loaded_entry.entry_id)
    await hass.async_block_till_done()
    manager = loaded_entry.runtime_data.manager
    cabinet = manager.create("humidors", {"name": "Cabinet"})
    desk = manager.create("humidors", {"name": "Desk"})
    oliva = manager.create("cigars", {"brand": "Oliva", "line": "V"})
    padron = manager.create("cigars", {"brand": "Padron", "line": "1964"})
    _stock(manager, cabinet, oliva, 3, into_humidor_on="2026-03-04", aging_goal=1, aging_goal_unit="weeks")
    _stock(manager, desk, padron, 1, into_humidor_on="2026-03-04", aging_goal=1, aging_goal_unit="weeks")
    await hass.async_block_till_done()
    cabinet_device = dr.async_get(hass).async_get_device_by_identifier(
        (DOMAIN, cabinet["id"]), loaded_entry.entry_id
    )
    await _automate(hass, "ready_to_smoke", humidors=[cabinet_device.id])

    freezer.move_to("2026-03-11 07:00:31")  # 00:00:31 Pacific
    async_fire_time_changed(hass, dt_util.utcnow())
    await hass.async_block_till_done()
    # The Padron is in the Desk humidor, which was not picked.
    assert _messages(calls) == ["Oliva V is ready to smoke: 3 sticks in Cabinet."]


async def test_ready_to_smoke_all_humidors(hass: HomeAssistant, loaded_entry, calls, freezer) -> None:
    freezer.move_to(NOON)
    assert await hass.config_entries.async_reload(loaded_entry.entry_id)
    await hass.async_block_till_done()
    manager = loaded_entry.runtime_data.manager
    desk = manager.create("humidors", {"name": "Desk"})
    padron = manager.create("cigars", {"brand": "Padron", "line": "1964"})
    _stock(manager, desk, padron, 1, into_humidor_on="2026-03-04", aging_goal=1, aging_goal_unit="weeks")
    await hass.async_block_till_done()
    await _automate(hass, "ready_to_smoke")

    freezer.move_to("2026-03-11 07:00:31")
    async_fire_time_changed(hass, dt_util.utcnow())
    await hass.async_block_till_done()
    assert _messages(calls) == ["Padron 1964 is ready to smoke: 1 stick in Desk."]


async def test_humidity_alert_paused_is_not_back_in_range(hass: HomeAssistant, loaded_entry, calls, freezer) -> None:
    """Pausing turns the alert off; that is not an all-clear (SPEC §13.2)."""
    freezer.move_to(NOON)
    manager = loaded_entry.runtime_data.manager
    hass.states.async_set("sensor.cabinet_rh", "70")
    humidor = manager.create(
        "humidors",
        {"name": "Cabinet", "humidity_entity": "sensor.cabinet_rh", "out_of_range_minutes": 0},
    )
    await hass.async_block_till_done()
    alert = "binary_sensor.cabinet_humidity_alert"
    await _automate(hass, "humidity_alert", humidors=[alert], repeat_minutes=60)
    await _set(hass, "sensor.cabinet_rh", "61")
    assert _messages(calls) == ["Cabinet: humidity is 61%, outside the 65–72% target."]

    pausing.pause(manager, humidor["id"], reason="cleaning", hours=5)
    await _settle(hass)
    assert hass.states.get(alert).state == "off"
    await _tick(hass, freezer, hours=2)
    assert len(calls) == 1  # no all-clear, no repeat

    # Over, still out: told as a new alert, then its all-clear as ever.
    await _tick(hass, freezer, hours=3)
    assert _messages(calls)[1:] == ["Cabinet: humidity is 61%, outside the 65–72% target."]
    await _set(hass, "sensor.cabinet_rh", "68")
    assert _messages(calls)[2:] == ["Cabinet: humidity is back in range at 68%."]


async def test_humidity_alert_paused_in_quiet_hours(hass: HomeAssistant, loaded_entry, calls, freezer) -> None:
    """A pause that starts and ends in quiet hours is no all-clear in the morning either."""
    freezer.move_to("2026-03-10 18:00:00")  # 11:00 Pacific
    manager = loaded_entry.runtime_data.manager
    hass.states.async_set("sensor.cabinet_rh", "70")
    humidor = manager.create(
        "humidors",
        {"name": "Cabinet", "humidity_entity": "sensor.cabinet_rh", "out_of_range_minutes": 600},
    )
    await hass.async_block_till_done()
    await _automate(
        hass, "humidity_alert", humidors=["binary_sensor.cabinet_humidity_alert"], quiet_enabled=True
    )
    await _set(hass, "sensor.cabinet_rh", "75")
    await _tick(hass, freezer, hours=10)
    assert len(calls) == 1  # 21:00: the alert
    await _tick(hass, freezer, hours=2)
    pausing.pause(manager, humidor["id"], hours=2)
    await _settle(hass)
    await _tick(hass, freezer, hours=2)
    # 07:00: off and no longer paused, as the ten hours' wait runs again; still not back in range.
    await _tick(hass, freezer, hours=6)
    state = hass.states.get("binary_sensor.cabinet_humidity_alert")
    assert state.state == "off" and state.attributes["paused"] is False
    assert len(calls) == 1
