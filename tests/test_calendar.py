"""calendar.vitola (SPEC §6a)."""

from __future__ import annotations

from datetime import date

import pytest

from homeassistant.core import HomeAssistant

from custom_components.vitola.calendar import calendar_events, next_event
from custom_components.vitola.humidification import due_on

CAL = "calendar.vitola"
# 12:00 in the tests' time zone (US/Pacific), as UTC.
NOON = "2026-03-10 19:00:00"


@pytest.fixture
def manager(loaded_entry):
    return loaded_entry.runtime_data.manager


def _stock(manager, humidor, cigar, quantity=2, **values):
    return manager.add_purchase(
        {"cigar_id": cigar["id"], "quantity": quantity} | values,
        [{"humidor_id": humidor["id"], "quantity": quantity}],
    )


async def _events(hass: HomeAssistant, start: str, end: str) -> list[dict]:
    result = await hass.services.async_call(
        "calendar",
        "get_events",
        {"start_date_time": start, "end_date_time": end},
        target={"entity_id": CAL},
        blocking=True,
        return_response=True,
    )
    return result[CAL]["events"]


def test_humidification_due() -> None:
    humidor = {
        "humidification": "boveda_69",
        "humidification_changed_on": "2026-01-01",
        "humidification_interval_days": 90,
    }
    assert due_on(humidor) == date(2026, 4, 1)
    # Older records without the field: the default 60 days.
    assert due_on({k: v for k, v in humidor.items() if k != "humidification_interval_days"}) == date(2026, 3, 2)
    # No date, or nothing to change: no event.
    assert due_on(humidor | {"humidification_changed_on": None}) is None
    assert due_on(humidor | {"humidification": "active"}) is None
    assert due_on(humidor | {"humidification": "none"}) is None


async def test_calendar_events(hass: HomeAssistant, manager, freezer) -> None:
    freezer.move_to(NOON)
    cabinet = manager.create(
        "humidors",
        {"name": "Cabinet", "humidification": "boveda_69", "humidification_changed_on": "2026-02-01"},
    )
    # A humidor with no humidification date has no event.
    manager.create("humidors", {"name": "Desk", "humidification": "boveda_65"})
    assert cabinet["humidification_interval_days"] == 60
    oliva = manager.create("cigars", {"brand": "Oliva", "line": "V"})
    padron = manager.create("cigars", {"brand": "Padron", "line": "1964"})
    plain = manager.create("cigars", {"brand": "Plain"})
    # Ready in the past (history), ready later, no goal, and smoked out.
    _stock(manager, cabinet, oliva, 3, into_humidor_on="2026-01-01", aging_goal=1, aging_goal_unit="months")
    _stock(manager, cabinet, padron, 1, into_humidor_on="2026-03-01", aging_goal=3, aging_goal_unit="weeks")
    _stock(manager, cabinet, plain, 5, into_humidor_on="2026-03-01")
    gone = _stock(manager, cabinet, plain, 1, into_humidor_on="2026-01-01", aging_goal=1, aging_goal_unit="weeks")
    holding = next(h for h in manager.data["holdings"].values() if h["purchase_id"] == gone["id"])
    manager.remove_sticks(holding["id"])
    await hass.async_block_till_done()

    events = await _events(hass, "2026-01-01 00:00:00", "2026-06-01 00:00:00")
    assert [(e["summary"], e["start"], e["end"]) for e in events] == [
        ("Oliva V ready to smoke", "2026-02-01", "2026-02-02"),
        ("Padron 1964 ready to smoke", "2026-03-22", "2026-03-23"),
        ("Change humidification: Cabinet", "2026-04-02", "2026-04-03"),
    ]
    assert events[0]["location"] == "Cabinet"
    assert events[0]["description"] == "3 sticks rested 1 month."

    # Only events overlapping the range: an all-day event ends at the next midnight.
    events = await _events(hass, "2026-03-22 23:00:00", "2026-04-02 00:00:00")
    assert [e["summary"] for e in events] == ["Padron 1964 ready to smoke"]

    # The state is the next event; on during it.
    state = hass.states.get(CAL)
    assert state.state == "off"
    assert state.attributes["message"] == "Padron 1964 ready to smoke"
    assert state.attributes["all_day"] is True

    # A longer interval moves the due date, without a migration.
    manager.update("humidors", cabinet["id"], {"humidification_interval_days": 90})
    await hass.async_block_till_done()
    events = await _events(hass, "2026-04-01 00:00:00", "2026-06-01 00:00:00")
    assert [(e["summary"], e["start"]) for e in events] == [
        ("Change humidification: Cabinet", "2026-05-02")
    ]
    # Archived humidors drop out.
    manager.update("humidors", cabinet["id"], {"archived": True})
    await hass.async_block_till_done()
    assert await _events(hass, "2026-04-01 00:00:00", "2026-06-01 00:00:00") == []


async def test_calendar_state_on_the_day(hass: HomeAssistant, manager, freezer) -> None:
    freezer.move_to(NOON)
    cabinet = manager.create("humidors", {"name": "Cabinet"})
    cigar = manager.create("cigars", {"brand": "Oliva", "line": "V"})
    _stock(manager, cabinet, cigar, into_humidor_on="2026-03-03", aging_goal=1, aging_goal_unit="weeks")
    await hass.async_block_till_done()
    state = hass.states.get(CAL)
    assert state.state == "on"
    assert state.attributes["message"] == "Oliva V ready to smoke"
    assert state.attributes["start_time"] == "2026-03-10 00:00:00"


async def test_empty_calendar(hass: HomeAssistant, manager) -> None:
    assert hass.states.get(CAL).state == "off"
    assert "message" not in hass.states.get(CAL).attributes
    assert await _events(hass, "2026-01-01 00:00:00", "2027-01-01 00:00:00") == []


async def test_smokes_only_when_turned_on(hass: HomeAssistant, manager, freezer) -> None:
    freezer.move_to(NOON)
    cigar = manager.create("cigars", {"brand": "Oliva", "line": "V"})
    place = next(iter(manager.data["places"].values()))
    manager.log_review(
        {"cigar_id": cigar["id"], "started_at": "2026-03-05T21:00:00-08:00", "score": 91, "place_id": place["id"]}
    )
    manager.log_review({"cigar_id": cigar["id"], "started_at": "2026-03-06T21:00:00-08:00"})
    await hass.async_block_till_done()
    assert manager.settings["calendar_smokes"] is False
    assert await _events(hass, "2026-03-01 00:00:00", "2026-03-10 00:00:00") == []

    manager.update_settings({"calendar_smokes": True})
    await hass.async_block_till_done()
    events = await _events(hass, "2026-03-01 00:00:00", "2026-03-10 00:00:00")
    # The local day of the smoke, not the UTC one.
    assert [(e["summary"], e["start"], e.get("location")) for e in events] == [
        ("Smoked Oliva V, 91", "2026-03-05", place["name"]),
        ("Smoked Oliva V", "2026-03-06", None),
    ]
    # On the user's scale.
    manager.update_settings({"score_scale": "10"})
    events = calendar_events(manager)
    assert events[0].summary == "Smoked Oliva V, 9.1"


async def test_calendar_is_read_only(hass: HomeAssistant, manager) -> None:
    state = hass.states.get(CAL)
    assert not state.attributes.get("supported_features")


async def test_age_sensor_attributes(hass: HomeAssistant, loaded_entry, freezer) -> None:
    freezer.move_to(NOON)
    manager = loaded_entry.runtime_data.manager
    manager.create(
        "humidors",
        {
            "name": "Cabinet",
            "humidification": "beads",
            "humidification_changed_on": "2026-03-01",
            "humidification_interval_days": 30,
            "humidity_entity": "sensor.cabinet_rh",
        },
    )
    hass.states.async_set("sensor.cabinet_rh", "70")
    await hass.async_block_till_done()
    age = hass.states.get("sensor.cabinet_humidification_age")
    assert age.state == "9"
    assert age.attributes["humidor"] == "Cabinet"
    assert age.attributes["change_every_days"] == 30
    assert age.attributes["due_on"] == "2026-03-31"
    alert = hass.states.get("binary_sensor.cabinet_humidity_alert")
    assert alert.attributes["humidor"] == "Cabinet"
    # Changed today: the next one moves.
    manager.update("humidors", next(iter(manager.data["humidors"])), {"humidification_changed_on": "2026-03-10"})
    await hass.async_block_till_done()
    age = hass.states.get("sensor.cabinet_humidification_age")
    assert (age.state, age.attributes["due_on"]) == ("0", "2026-04-09")


async def test_next_event_matches_the_whole_list(hass: HomeAssistant, manager, freezer) -> None:
    """The entity's state writes out only the next day's events; it must agree with the full list."""
    freezer.move_to(NOON)
    cabinet = manager.create(
        "humidors",
        {"name": "Cabinet", "humidification": "boveda_69", "humidification_changed_on": "2026-02-01"},
    )
    cigars = [manager.create("cigars", {"brand": brand}) for brand in ("Zino", "Ashton", "Bolivar")]
    # Zino and Ashton are ready on the same later day; Bolivar was ready long ago.
    for cigar, since in zip(cigars, ("2026-03-05", "2026-03-05", "2025-01-01"), strict=True):
        _stock(manager, cabinet, cigar, into_humidor_on=since, aging_goal=2, aging_goal_unit="weeks", smoke_window=1)
    everything = calendar_events(manager)
    assert everything == sorted(everything, key=lambda e: (e.start, e.summary))
    for today in {date(2024, 1, 1)} | {e.start for e in everything} | {e.end for e in everything}:
        assert next_event(manager, today) == next((e for e in everything if e.start >= today), None)
        assert calendar_events(manager, today) == [e for e in everything if e.start >= today]
        assert calendar_events(manager, None, today) == [e for e in everything if e.start <= today]


async def test_lists_over_the_collection_match_each_cigar(hass: HomeAssistant, manager, freezer) -> None:
    """The one-pass counts behind the sensors, against asking cigar by cigar."""
    freezer.move_to(NOON)
    homes = [manager.create("humidors", {"name": name}) for name in ("Desk", "Cabinet")]
    low = manager.create("cigars", {"brand": "Low", "low_stock_threshold": 4})
    none_left = manager.create("cigars", {"brand": "None left", "low_stock_threshold": 0})
    plenty = manager.create("cigars", {"brand": "Plenty", "low_stock_threshold": 1})
    split = manager.add_purchase(
        {"cigar_id": low["id"], "quantity": 3, "into_humidor_on": "2026-01-01", "aging_goal": 1},
        [{"humidor_id": homes[0]["id"], "quantity": 1}, {"humidor_id": homes[1]["id"], "quantity": 2}],
    )
    _stock(manager, homes[0], low, 1)
    _stock(manager, homes[0], plenty, 5)
    stock = manager.stock_by_cigar()
    assert {c["id"]: stock.get(c["id"], 0) for c in (low, none_left, plenty)} == {
        c["id"]: manager.cigar_stock(c["id"]) for c in (low, none_left, plenty)
    }
    assert [(row["cigar"], row["remaining"]) for row in manager.low_stock()] == [("Low", 4), ("None left", 0)]
    (ready,) = manager.ready_to_smoke()
    assert (ready["purchase_id"], ready["sticks"], ready["humidors"]) == (split["id"], 3, ["Cabinet", "Desk"])
