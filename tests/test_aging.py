"""Aging goals and "ready to smoke" (SPEC §4a)."""

from __future__ import annotations

import csv
from datetime import date
import io
import json
from pathlib import Path
from typing import Any

import pytest
from pytest_homeassistant_custom_component.common import (
    MockConfigEntry,
    async_fire_time_changed,
)

from homeassistant.core import HomeAssistant
from homeassistant.helpers import entity_registry as er
from homeassistant.util import dt as dt_util

from custom_components.vitola import aging
from custom_components.vitola.const import COLLECTIONS, DOMAIN, STORAGE_KEY, STORAGE_MINOR_VERSION
from custom_components.vitola.importer import undo

from .test_import import STOCK, _call, _choices, write_backup

# 12:00 in the tests' time zone (US/Pacific), as UTC.
NOON = "2026-01-01 20:00:00"


def _eid(hass: HomeAssistant, unique_id: str, platform: str) -> str:
    entity_id = er.async_get(hass).async_get_entity_id(platform, DOMAIN, unique_id)
    assert entity_id, unique_id
    return entity_id


# ----- date maths ------------------------------------------------------------------------


@pytest.mark.parametrize(
    ("start", "amount", "unit", "expected"),
    [
        (date(2026, 1, 15), 6, "months", date(2026, 7, 15)),
        (date(2026, 1, 31), 1, "months", date(2026, 2, 28)),
        (date(2024, 1, 31), 1, "months", date(2024, 2, 29)),
        (date(2026, 11, 30), 14, "months", date(2028, 1, 30)),
        (date(2026, 1, 1), 3, "weeks", date(2026, 1, 22)),
        (date(2026, 1, 1), 10, "days", date(2026, 1, 11)),
    ],
)
def test_add_goal(start: date, amount: int, unit: str, expected: date) -> None:
    assert aging.add_goal(start, amount, unit) == expected


def _purchase(**over: Any) -> dict[str, Any]:
    return {
        "created_at": "2026-01-01T10:00:00+00:00",
        "ordered_on": None,
        "received_on": None,
        "into_humidor_on": None,
        "box_date": None,
        "aging_goal": 2,
        "aging_goal_unit": "months",
    } | over


def test_rest_counts_from_into_humidor_then_received_then_ordered() -> None:
    p = _purchase(ordered_on="2026-01-02", received_on="2026-01-05", into_humidor_on="2026-01-07")
    assert aging.rest_start(p) == date(2026, 1, 7)
    assert aging.rest_start(p | {"into_humidor_on": None}) == date(2026, 1, 5)
    assert aging.rest_start(p | {"into_humidor_on": None, "received_on": None}) == date(2026, 1, 2)
    assert aging.rest_start(_purchase()) == date(2026, 1, 1)


def test_states() -> None:
    p = _purchase(into_humidor_on="2026-01-01", box_date="2025-06-01")
    assert aging.state(p, date(2026, 1, 1)) == "fresh"
    assert aging.state(p, date(2026, 1, 14)) == "fresh"
    assert aging.state(p, date(2026, 1, 15)) == "resting"
    assert aging.state(p, date(2026, 2, 28)) == "resting"
    assert aging.state(p, date(2026, 3, 1)) == "ready"
    summary = aging.summary(p, date(2026, 2, 1))
    assert summary == {
        "state": "resting",
        "resting_since": "2026-01-01",
        "rested_days": 31,
        "ready_on": "2026-03-01",
        "days_left": 28,
        # The box is older, but the goal runs from the humidor.
        "box_age_days": 245,
        "smoke_by": None,
        "days_to_smoke_by": None,
    }
    # A goal shorter than the fresh period is fresh until it is ready.
    short = p | {"aging_goal": 10, "aging_goal_unit": "days"}
    assert aging.state(short, date(2026, 1, 10)) == "fresh"
    assert aging.state(short, date(2026, 1, 11)) == "ready"
    # No goal, no state.
    assert aging.state(p | {"aging_goal": None}, date(2026, 3, 1)) is None
    assert aging.summary(p | {"aging_goal": None}, date(2026, 3, 1))["ready_on"] is None


# ----- the manager -------------------------------------------------------------------------


@pytest.fixture
def manager(loaded_entry):
    return loaded_entry.runtime_data.manager


def _stock(manager, humidor, cigar, quantity=2, **values):
    return manager.add_purchase(
        {"cigar_id": cigar["id"], "quantity": quantity} | values,
        [{"humidor_id": humidor["id"], "quantity": quantity}],
    )


async def test_goal_inherited_by_new_purchases(hass: HomeAssistant, manager) -> None:
    humidor = manager.create("humidors", {"name": "Cabinet"})
    plain = manager.create("cigars", {"brand": "Plain"})
    aged = manager.create("cigars", {"brand": "Aged", "aging_goal": 6, "aging_goal_unit": "months"})

    assert _stock(manager, humidor, plain)["aging_goal"] is None
    p = _stock(manager, humidor, aged)
    assert (p["aging_goal"], p["aging_goal_unit"]) == (6, "months")
    # An explicit goal wins, and an explicit "none" too.
    p = _stock(manager, humidor, aged, aging_goal=3, aging_goal_unit="weeks")
    assert (p["aging_goal"], p["aging_goal_unit"]) == (3, "weeks")
    assert _stock(manager, humidor, aged, aging_goal=None)["aging_goal"] is None

    # Settings' default covers cigars without one of their own.
    manager.update_settings({"default_aging_goal": 3})
    p = _stock(manager, humidor, plain)
    assert (p["aging_goal"], p["aging_goal_unit"]) == (3, "weeks")
    assert _stock(manager, humidor, aged)["aging_goal_unit"] == "months"

    # The flag is the integration's own; callers can't set it.
    p = manager.update("purchases", p["id"], {"ready_notified": True, "notes": "x"})
    assert p["ready_notified"] is False


async def test_ready_event_fires_once(hass: HomeAssistant, loaded_entry, freezer) -> None:
    freezer.move_to(NOON)
    # Set up again so the midnight timer counts from the frozen clock.
    assert await hass.config_entries.async_reload(loaded_entry.entry_id)
    await hass.async_block_till_done()
    manager = loaded_entry.runtime_data.manager
    event_id = _eid(hass, f"{loaded_entry.entry_id}_activity", "event")
    sensor_id = _eid(hass, f"{loaded_entry.entry_id}_ready_to_smoke", "sensor")
    assert sensor_id == "sensor.vitola_ready_to_smoke"
    fired: list[tuple[str, dict]] = []
    manager.async_add_event_listener(lambda kind, data: fired.append((kind, data)))

    humidor = manager.create("humidors", {"name": "Cabinet"})
    cigar = manager.create("cigars", {"brand": "Oliva", "line": "V"})
    p = _stock(manager, humidor, cigar, 3, into_humidor_on="2026-01-01", aging_goal=2, aging_goal_unit="weeks")
    await hass.async_block_till_done()
    assert manager.check_ready() == []
    assert hass.states.get(sensor_id).state == "0"

    # The day before: nothing. Just after midnight on the ready day: once.
    freezer.move_to("2026-01-15 08:00:31")  # 00:00:31 Pacific
    async_fire_time_changed(hass, dt_util.utcnow())
    await hass.async_block_till_done()
    ready = [f for f in fired if f[0] == "ready_to_smoke"]
    assert len(ready) == 1
    assert ready[0][1] | {} == {
        "purchase_id": p["id"],
        "cigar_id": cigar["id"],
        "cigar": "Oliva V",
        "sticks": 3,
        "ready_on": "2026-01-15",
        "aging_goal": 2,
        "aging_goal_unit": "weeks",
        "humidors": ["Cabinet"],
    }
    state = hass.states.get(event_id)
    assert state.attributes["event_type"] == "ready_to_smoke"
    assert state.attributes["ready_on"] == "2026-01-15"
    sensor = hass.states.get(sensor_id)
    assert sensor.state == "1"
    assert sensor.attributes["sticks"] == 3
    assert sensor.attributes["purchases"][0]["purchase_id"] == p["id"]

    # Never again: not the next day, not after a restart.
    freezer.move_to("2026-01-16 08:00:31")
    async_fire_time_changed(hass, dt_util.utcnow())
    await hass.async_block_till_done()
    assert manager.check_ready() == []
    assert await hass.config_entries.async_reload(loaded_entry.entry_id)
    await hass.async_block_till_done()
    assert len([f for f in fired if f[0] == "ready_to_smoke"]) == 1
    assert hass.states.get(sensor_id).state == "1"

    # Smoked out: no longer counted.
    manager = loaded_entry.runtime_data.manager
    holding = next(iter(manager.data["holdings"].values()))
    manager.remove_sticks(holding["id"], 3)
    await hass.async_block_till_done()
    assert hass.states.get(sensor_id).state == "0"


async def test_past_goal_does_not_fire(hass: HomeAssistant, manager, freezer) -> None:
    freezer.move_to(NOON)
    fired: list[str] = []
    manager.async_add_event_listener(lambda kind, data: fired.append(kind))
    humidor = manager.create("humidors", {"name": "Cabinet"})
    cigar = manager.create("cigars", {"brand": "Oliva"})

    # Added with a goal already reached: ready, but no event for it.
    old = _stock(manager, humidor, cigar, into_humidor_on="2025-01-01", aging_goal=6)
    assert old["ready_notified"] is True
    assert manager.check_ready() == []
    assert len(manager.ready_to_smoke()) == 1

    # A goal set later that is already reached: same.
    p = _stock(manager, humidor, cigar, into_humidor_on="2025-06-01")
    manager.update("purchases", p["id"], {"aging_goal": 3})
    assert manager.check_ready() == []

    # Moving the goal later arms it again; it fires when reached.
    manager.update("purchases", p["id"], {"aging_goal": 8})  # 2026-02-01
    assert manager.data["purchases"][p["id"]]["ready_notified"] is False
    freezer.move_to("2026-02-01 20:00:00")
    assert [r["purchase_id"] for r in manager.check_ready()] == [p["id"]]
    assert fired.count("ready_to_smoke") == 1

    # A purchase with no sticks left never fires.
    gone = _stock(manager, humidor, cigar, 1, into_humidor_on="2026-02-01", aging_goal=1, aging_goal_unit="days")
    manager.remove_sticks(next(h["id"] for h in manager.data["holdings"].values() if h["purchase_id"] == gone["id"]))
    freezer.move_to("2026-02-03 20:00:00")
    assert manager.check_ready() == []


async def test_add_purchase_action_takes_goal(hass: HomeAssistant, manager) -> None:
    humidor = manager.create("humidors", {"name": "Cabinet"})
    cigar = manager.create("cigars", {"brand": "Oliva", "aging_goal": 1})
    result = await hass.services.async_call(
        DOMAIN,
        "add_purchase",
        {"cigar_id": cigar["id"], "quantity": 2, "humidor_id": humidor["id"], "aging_goal": 4, "aging_goal_unit": "weeks"},
        blocking=True,
        return_response=True,
    )
    p = manager.data["purchases"][result["purchase_id"]]
    assert (p["aging_goal"], p["aging_goal_unit"]) == (4, "weeks")
    # Left out: the cigar's default.
    result = await hass.services.async_call(
        DOMAIN,
        "add_purchase",
        {"cigar_id": cigar["id"], "quantity": 1, "humidor_id": humidor["id"]},
        blocking=True,
        return_response=True,
    )
    p = manager.data["purchases"][result["purchase_id"]]
    assert (p["aging_goal"], p["aging_goal_unit"]) == (1, "months")


async def test_stock_csv_has_goal(hass: HomeAssistant, hass_client, manager) -> None:
    today = dt_util.now().date()
    humidor = manager.create("humidors", {"name": "Cabinet"})
    cigar = manager.create("cigars", {"brand": "Oliva"})
    _stock(manager, humidor, cigar, into_humidor_on=today.isoformat(), aging_goal=6)
    http = await hass_client()
    resp = await http.get("/api/vitola/export/stock.csv")
    row = next(csv.DictReader(io.StringIO((await resp.read()).decode("utf-8-sig"))))
    assert (row["aging_goal"], row["aging_goal_unit"], row["ready_on"], row["aging_state"]) == (
        "6", "months", aging.add_goal(today, 6, "months").isoformat(), "fresh",
    )


# ----- storage ------------------------------------------------------------------------------


async def test_migrates_1_3_store(hass: HomeAssistant, hass_storage: dict[str, Any]) -> None:
    data: dict[str, Any] = {name: {} for name in COLLECTIONS}
    data["settings"] = {}
    data["cigars"] = {"c": {"id": "c", "brand": "Oliva"}}
    data["purchases"] = {
        "p": {
            "id": "p", "cigar_id": "c", "quantity": 1, "smoked_count": 1, "given_away_count": 0,
            "into_humidor_on": "2020-01-01", "created_at": "2020-01-01T00:00:00+00:00",
        }
    }
    hass_storage[STORAGE_KEY] = {"version": 1, "minor_version": 3, "key": STORAGE_KEY, "data": data}
    entry = MockConfigEntry(domain=DOMAIN, title="Vitola", data={})
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    store = entry.runtime_data.store
    assert store.data["cigars"]["c"].items() >= {"aging_goal": None, "aging_goal_unit": "months"}.items()
    assert store.data["purchases"]["p"].items() >= {
        "aging_goal": None, "aging_goal_unit": "months", "ready_notified": False,
    }.items()
    await store.async_flush()
    assert hass_storage[STORAGE_KEY]["minor_version"] == STORAGE_MINOR_VERSION
    assert hass_storage[STORAGE_KEY]["data"]["purchases"]["p"]["ready_notified"] is False


# ----- My Humidor import ------------------------------------------------------------------------


async def test_import_maps_aging_goal(
    hass: HomeAssistant, hass_client, hass_ws_client, manager, tmp_path: Path, freezer
) -> None:
    # The real clock until the API calls are done (HA's auth tokens need it).
    manager.photo_dir = tmp_path / "vitola" / "photos"
    stock = json.loads(json.dumps(STOCK))
    stock[0]["agingGoalMonths"] = 3  # added 2025-08-06: long reached
    stock[1]["agingGoalMonths"] = "12"  # added today: reached in a year
    stock[1]["dateAdded"] = dt_util.utcnow().isoformat()
    fired: list[str] = []
    manager.async_add_event_listener(lambda kind, data: fired.append(kind))

    ws = await hass_ws_client(hass)
    session = (await _call(ws, type="vitola/import/start"))["result"]["session"]
    http = await hass_client()
    for path in write_backup(tmp_path / "up", stock=stock):
        resp = await http.post(f"/api/vitola/import/{session}?name={path.name}&offset=0", data=path.read_bytes())
        assert resp.status == 200

    preview = (await _call(ws, type="vitola/import/preview", session=session))["result"]
    assert [r["aging_goal_months"] for r in preview["stock"]] == [3, 12, None]
    entry = (await _call(ws, type="vitola/import/commit", session=session, **_choices(preview)))["result"]
    by_goal = {p["aging_goal"]: p for p in manager.data["purchases"].values()}
    assert set(by_goal) == {3, 12}
    assert by_goal[3]["aging_goal_unit"] == "months"
    # The goal already reached in the file is not news; the other fires when reached.
    assert by_goal[3]["ready_notified"] is True
    assert by_goal[12]["ready_notified"] is False
    assert manager.check_ready() == []
    await hass.async_block_till_done()
    freezer.move_to(by_goal[12]["into_humidor_on"])
    freezer.tick(400 * 86400)
    assert [r["aging_goal"] for r in manager.check_ready()] == [12]
    assert fired == ["ready_to_smoke"]

    # Telling it was ready is not an edit: the import can still be undone.
    undo(manager, entry["id"])
    assert not manager.data["purchases"]
    await hass.async_block_till_done()


async def test_saving_unchanged_dates_keeps_the_event(hass: HomeAssistant, manager, freezer) -> None:
    """The panel sends every field on save; that alone must not swallow a pending event."""
    freezer.move_to(NOON)
    humidor = manager.create("humidors", {"name": "Cabinet"})
    cigar = manager.create("cigars", {"brand": "Oliva"})
    p = _stock(manager, humidor, cigar, into_humidor_on="2026-01-01", aging_goal=1, aging_goal_unit="weeks")
    freezer.move_to("2026-01-09 20:00:00")  # ready, not checked yet
    manager.update(
        "purchases",
        p["id"],
        {"notes": "edited", "into_humidor_on": "2026-01-01", "aging_goal": 1, "aging_goal_unit": "weeks"},
    )
    assert [r["purchase_id"] for r in manager.check_ready()] == [p["id"]]
