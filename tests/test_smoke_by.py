"""Smoke-by windows, pace and the Stats lists (SPEC §4a, §9b, §9c)."""

from __future__ import annotations

import csv
from datetime import date
import io
from typing import Any

import pytest

from homeassistant.core import HomeAssistant

from custom_components.vitola import aging, pace
from custom_components.vitola.calendar import calendar_events
from custom_components.vitola.const import DOMAIN
from custom_components.vitola.manager import VitolaError
from custom_components.vitola.picker import Answers

from .test_picker import Data, names, run

# 12:00 in the tests' time zone (US/Pacific), as UTC.
NOON = "2026-01-01 20:00:00"


def _purchase(**over: Any) -> dict[str, Any]:
    return {
        "created_at": "2026-01-01T10:00:00+00:00",
        "ordered_on": None,
        "received_on": None,
        "into_humidor_on": "2026-01-01",
        "box_date": None,
        "aging_goal": 2,
        "aging_goal_unit": "months",
        "smoke_by": None,
        "smoke_window": None,
        "smoke_window_unit": "years",
    } | over


# ----- date maths ------------------------------------------------------------------------


def test_years_are_calendar_years() -> None:
    assert aging.add_goal(date(2024, 2, 29), 1, "years") == date(2025, 2, 28)
    assert aging.add_goal(date(2026, 3, 1), 2, "years") == date(2028, 3, 1)


def test_smoke_by_date() -> None:
    p = _purchase()
    assert aging.smoke_by_on(p) is None
    # A window counts from the ready date (2026-03-01).
    assert aging.smoke_by_on(p | {"smoke_window": 1}) == date(2027, 3, 1)
    assert aging.smoke_by_on(p | {"smoke_window": 6, "smoke_window_unit": "months"}) == date(2026, 9, 1)
    # Without a goal, from when resting started.
    assert aging.smoke_by_on(p | {"aging_goal": None, "smoke_window": 1}) == date(2027, 1, 1)
    # An explicit date is the date.
    assert aging.smoke_by_on(p | {"smoke_by": "2026-12-24"}) == date(2026, 12, 24)


def test_window_states() -> None:
    p = _purchase(smoke_window=1)  # ready 2026-03-01, smoke by 2027-03-01
    assert aging.state(p, date(2026, 2, 1)) == "resting"
    assert aging.state(p, date(2027, 1, 29)) == "ready"
    # The last 30 days are "closing", the smoke-by day included; the day after is "past".
    assert aging.state(p, date(2027, 1, 30)) == "closing"
    assert aging.state(p, date(2027, 3, 1)) == "closing"
    assert aging.state(p, date(2027, 3, 2)) == "past"
    s = aging.summary(p, date(2027, 2, 19))
    assert (s["state"], s["smoke_by"], s["days_to_smoke_by"]) == ("closing", "2027-03-01", 10)
    assert aging.summary(p, date(2027, 3, 11))["days_to_smoke_by"] == -10

    # A window shorter than 90 days closes in its last third: three weeks -> the last 7 days.
    short = p | {"smoke_window": 3, "smoke_window_unit": "weeks"}  # smoke by 2026-03-22
    assert aging.state(short, date(2026, 3, 14)) == "ready"
    assert aging.state(short, date(2026, 3, 15)) == "closing"

    # No goal: no state until the window is closing.
    loose = p | {"aging_goal": None}  # smoke by 2027-01-01
    assert aging.state(loose, date(2026, 6, 1)) is None
    assert aging.state(loose, date(2026, 12, 2)) == "closing"
    assert aging.is_ready(loose, date(2027, 6, 1)) is False

    # A smoke-by date before the ready date is the user's word: it wins.
    early = p | {"smoke_by": "2026-02-10"}
    assert aging.state(early, date(2026, 2, 11)) == "past"


# ----- the manager -------------------------------------------------------------------------


@pytest.fixture
def manager(loaded_entry):
    return loaded_entry.runtime_data.manager


def _stock(manager, humidor, cigar, quantity=2, **values):
    return manager.add_purchase(
        {"cigar_id": cigar["id"], "quantity": quantity} | values,
        [{"humidor_id": humidor["id"], "quantity": quantity}],
    )


async def test_window_inherited_by_new_purchases(hass: HomeAssistant, manager) -> None:
    humidor = manager.create("humidors", {"name": "Cabinet"})
    plain = manager.create("cigars", {"brand": "Plain"})
    kept = manager.create("cigars", {"brand": "Kept", "smoke_window": 3})
    assert manager.data["cigars"][kept["id"]]["smoke_window_unit"] == "years"

    assert _stock(manager, humidor, plain)["smoke_window"] is None
    p = _stock(manager, humidor, kept)
    assert (p["smoke_by"], p["smoke_window"], p["smoke_window_unit"]) == (None, 3, "years")
    # An explicit window, a date or an explicit "none" wins.
    p = _stock(manager, humidor, kept, smoke_window=8, smoke_window_unit="months")
    assert (p["smoke_window"], p["smoke_window_unit"]) == (8, "months")
    p = _stock(manager, humidor, kept, smoke_by="2028-01-01")
    assert (p["smoke_by"], p["smoke_window"]) == ("2028-01-01", None)
    assert _stock(manager, humidor, kept, smoke_window=None)["smoke_window"] is None

    # Settings' default covers cigars without one of their own.
    manager.update_settings({"default_smoke_window": 18, "default_smoke_window_unit": "months"})
    p = _stock(manager, humidor, plain)
    assert (p["smoke_window"], p["smoke_window_unit"]) == (18, "months")
    assert _stock(manager, humidor, kept)["smoke_window"] == 3


async def test_date_or_window_never_both(hass: HomeAssistant, manager) -> None:
    humidor = manager.create("humidors", {"name": "Cabinet"})
    cigar = manager.create("cigars", {"brand": "Oliva"})
    with pytest.raises(VitolaError) as err:
        _stock(manager, humidor, cigar, smoke_by="2028-01-01", smoke_window=2)
    assert err.value.translation_key == "smoke_by_or_window"

    # A change that sets one clears the other.
    p = _stock(manager, humidor, cigar, smoke_window=2)
    p = manager.update("purchases", p["id"], {"smoke_by": "2027-05-01"})
    assert (p["smoke_by"], p["smoke_window"]) == ("2027-05-01", None)
    p = manager.update("purchases", p["id"], {"smoke_window": 1, "smoke_window_unit": "years"})
    assert (p["smoke_by"], p["smoke_window"]) == (None, 1)
    with pytest.raises(VitolaError):
        manager.update("purchases", p["id"], {"smoke_by": "2027-05-01", "smoke_window": 2})
    # The flag is the integration's own.
    p = manager.update("purchases", p["id"], {"closing_notified": True, "notes": "x"})
    assert p["closing_notified"] is False


async def test_window_closing_fires_once(hass: HomeAssistant, manager, freezer) -> None:
    freezer.move_to(NOON)
    fired: list[tuple[str, dict]] = []
    manager.async_add_event_listener(lambda kind, data: fired.append((kind, data)))
    humidor = manager.create("humidors", {"name": "Cabinet"})
    cigar = manager.create("cigars", {"brand": "Oliva", "line": "V"})

    # Added already closing: no event for it.
    old = _stock(manager, humidor, cigar, into_humidor_on="2025-01-01", smoke_by="2026-01-10")
    assert old["closing_notified"] is True
    assert manager.check_closing() == []

    # Smoke by 2026-07-01 -> closing from 2026-06-01.
    p = _stock(manager, humidor, cigar, 3, into_humidor_on="2026-01-01", smoke_window=6, smoke_window_unit="months")
    assert p["closing_notified"] is False
    freezer.move_to("2026-05-31 20:00:00")
    assert manager.check_closing() == []
    freezer.move_to("2026-06-01 20:00:00")
    assert manager.check_closing() == [
        {
            "purchase_id": p["id"],
            "cigar_id": cigar["id"],
            "cigar": "Oliva V",
            "sticks": 3,
            "humidors": ["Cabinet"],
            "smoke_by": "2026-07-01",
        }
    ]
    assert [k for k, _ in fired].count("window_closing") == 1
    freezer.move_to("2026-07-05 20:00:00")
    assert manager.check_closing() == []

    # Moving the window later arms it again.
    manager.update("purchases", p["id"], {"smoke_window": 1, "smoke_window_unit": "years"})
    assert manager.data["purchases"][p["id"]]["closing_notified"] is False
    # Never fires for a purchase with no sticks left.
    gone = _stock(manager, humidor, cigar, 1, into_humidor_on="2026-07-01", smoke_window=10, smoke_window_unit="days")
    manager.remove_sticks(next(h["id"] for h in manager.data["holdings"].values() if h["purchase_id"] == gone["id"]))
    freezer.move_to("2026-08-01 20:00:00")
    assert manager.check_closing() == []


async def test_add_purchase_action_takes_window(hass: HomeAssistant, manager) -> None:
    humidor = manager.create("humidors", {"name": "Cabinet"})
    cigar = manager.create("cigars", {"brand": "Oliva", "smoke_window": 2})

    async def add(**extra):
        result = await hass.services.async_call(
            DOMAIN,
            "add_purchase",
            {"cigar_id": cigar["id"], "quantity": 1, "humidor_id": humidor["id"]} | extra,
            blocking=True,
            return_response=True,
        )
        return manager.data["purchases"][result["purchase_id"]]

    p = await add(smoke_by="2029-06-30")
    assert (p["smoke_by"], p["smoke_window"]) == ("2029-06-30", None)
    p = await add(smoke_window=9, smoke_window_unit="months")
    assert (p["smoke_window"], p["smoke_window_unit"]) == (9, "months")
    p = await add()
    assert (p["smoke_window"], p["smoke_window_unit"]) == (2, "years")


async def test_stock_csv_and_calendar(hass: HomeAssistant, hass_client, manager) -> None:
    humidor = manager.create("humidors", {"name": "Cabinet"})
    cigar = manager.create("cigars", {"brand": "Oliva"})
    _stock(manager, humidor, cigar, into_humidor_on="2026-01-01", aging_goal=1, smoke_window=1)
    http = await hass_client()
    resp = await http.get("/api/vitola/export/stock.csv")
    row = next(csv.DictReader(io.StringIO((await resp.read()).decode("utf-8-sig"))))
    assert (row["smoke_by"], row["smoke_window"], row["smoke_window_unit"]) == ("2027-02-01", "1", "years")

    events = [e for e in calendar_events(manager) if e.uid.startswith("smoke-by-")]
    assert [(e.summary, e.start, e.description, e.location) for e in events] == [
        ("Oliva: smoke by", date(2027, 2, 1), "2 sticks left.", "Cabinet")
    ]


# ----- the picker -------------------------------------------------------------------------


def test_picker_puts_the_end_of_the_window_first() -> None:
    data = Data()
    h = data.humidor("Cabinet")
    ready = data.cigar("Ready")
    closing = data.cigar("Closing")
    past = data.cigar("Past")
    data.stock(ready, h, since="2025-01-01", aging_goal=1)
    data.stock(closing, h, since="2025-01-01", smoke_by="2026-06-11")  # TODAY is 2026-06-01
    data.stock(past, h, since="2025-01-01", smoke_by="2026-05-01")
    # Scores would otherwise put Ready first.
    data.review(ready, score=95)
    result = run(data)
    assert names(result) == ["Past", "Closing", "Ready"]
    s = result["suggestions"][1]
    assert (s["aging_state"], s["smoke_by"], s["days_to_smoke_by"]) == ("closing", "2026-06-11", 10)
    assert s["reason"].startswith("Window closing in 10 days, rested 1 year 4 months")
    assert result["suggestions"][0]["reason"].startswith("Past its window, rested")
    # Past and closing count as ready to smoke.
    assert names(run(data, Answers(ready_only=True))) == ["Past", "Closing", "Ready"]


def test_picker_takes_the_closing_stick_of_a_cigar() -> None:
    data = Data()
    h = data.humidor("Cabinet")
    c = data.cigar("Padron")
    data.stock(c, h, since="2025-01-01", aging_goal=1)
    newer = data.stock(c, h, since="2025-06-01", smoke_by="2026-06-05")
    assert run(data)["suggestions"][0]["holding_id"] == newer


# ----- pace and the Stats lists -------------------------------------------------------------

TODAY = date(2026, 6, 1)


def _smoke(data: Data, cigar: str, holding: str, when: str, **over: Any) -> None:
    purchase = data.d["holdings"][holding]["purchase_id"]
    data.review(cigar, purchase_id=purchase, started_at=f"{when}T20:00:00+00:00", **over)


def test_pace() -> None:
    data = Data()
    h = data.humidor("Cabinet")
    c = data.cigar("Padron")
    k = data.stock(c, h, 6, since="2025-01-01")
    # Never smoked from stock in the last 12 months: no pace.
    assert pace.pace(data.d, c, TODAY) == {"sticks": 6, "smokes": 0, "span_days": 365, "days_left": None}
    # A smoke not from stock doesn't count, nor one over a year ago.
    data.review(c, started_at="2026-05-01T20:00:00+00:00")
    _smoke(data, c, k, "2025-05-01")
    assert pace.pace(data.d, c, TODAY)["smokes"] == 0
    for when in ("2025-07-01", "2025-10-01", "2026-01-01", "2026-04-01"):
        _smoke(data, c, k, when)
    # 4 a year, 6 left: about 18 months.
    assert pace.pace(data.d, c, TODAY) == {"sticks": 6, "smokes": 4, "span_days": 365, "days_left": 548}


def test_pace_of_a_new_box_counts_from_its_start() -> None:
    data = Data()
    h = data.humidor("Cabinet")
    c = data.cigar("Padron")
    k = data.stock(c, h, 5, since="2026-04-02")  # 60 days ago
    for when in ("2026-04-20", "2026-05-10", "2026-05-30"):
        _smoke(data, c, k, when)
    # 3 in 60 days, 5 left: 100 days, not 608.
    assert pace.pace(data.d, c, TODAY)["days_left"] == 100
    # Nothing left: no pace.
    data.d["holdings"][k]["quantity"] = 0
    assert pace.pace(data.d, c, TODAY)["days_left"] is None


def test_smoke_these_first() -> None:
    data = Data()
    h = data.humidor("Cabinet")
    usual = data.cigar("Usual")
    # Smoked at about 30 days' rest, twice; this box has rested 517 days.
    old = data.stock(usual, h, 3, since="2025-01-01")
    k = data.stock(usual, h, 0, since="2026-01-01")
    _smoke(data, usual, k, "2026-01-31")
    _smoke(data, usual, k, "2026-02-01")
    closing = data.cigar("Closing")
    data.stock(closing, h, since="2025-01-01", smoke_by="2026-06-20")
    past = data.cigar("Past")
    data.stock(past, h, since="2025-01-01", smoke_by="2026-03-01")
    fine = data.cigar("Fine")
    data.stock(fine, h, since="2025-01-01", smoke_by="2027-03-01")

    result = pace.smoke_first(data.d, TODAY)
    assert result["total"] == 3
    items = result["items"]
    assert [(i["cigar_id"], i["kind"]) for i in items] == [(past, "past"), (closing, "closing"), (usual, "beyond")]
    assert items[0]["smoke_by"] == "2026-03-01"
    assert (items[2]["rested_days"], items[2]["usual_days"], items[2]["sticks"]) == (516, 30, 3)
    assert items[2]["purchase_id"] == data.d["holdings"][old]["purchase_id"]


def test_running_out() -> None:
    data = Data()
    h = data.humidor("Cabinet")
    loved = data.cigar("Loved")
    k = data.stock(loved, h, 2, since="2025-01-01")
    for when in ("2025-09-01", "2025-12-01", "2026-03-01", "2026-05-01"):
        _smoke(data, loved, k, when, score=92)
    slow = data.cigar("Slow")
    k2 = data.stock(slow, h, 10, since="2025-01-01")
    _smoke(data, slow, k2, "2026-01-01", score=95)
    low = data.cigar("Low", low_stock_threshold=2)
    k3 = data.stock(low, h, 2, since="2025-01-01")
    data.review(low, score=88)
    meh = data.cigar("Meh")
    k4 = data.stock(meh, h, 1, since="2025-01-01")
    _smoke(data, meh, k4, "2026-05-01", score=70)

    result = pace.running_out(data.d, TODAY, score_scale=10)
    assert result["total"] == 2
    assert result["items"] == [
        {"cigar_id": loved, "sticks": 2, "days_left": 183, "smokes": 4, "average_score": 9.2, "low_stock": False},
        {"cigar_id": low, "sticks": 2, "days_left": None, "smokes": 0, "average_score": 8.8, "low_stock": True},
    ]
    del k3


async def test_stats_websocket_has_the_lists(hass: HomeAssistant, hass_ws_client, manager) -> None:
    humidor = manager.create("humidors", {"name": "Cabinet"})
    cigar = manager.create("cigars", {"brand": "Oliva"})
    _stock(manager, humidor, cigar, into_humidor_on="2020-01-01", smoke_by="2021-01-01")
    client = await hass_ws_client(hass)
    await client.send_json({"id": 1, "type": "vitola/stats"})
    reply = await client.receive_json()
    assert reply["success"], reply
    attention = reply["result"]["attention"]
    assert [i["kind"] for i in attention["smoke_first"]["items"]] == ["past"]
    assert attention["running_out"] == {"items": [], "total": 0}
