"""Stock count (SPEC §4b): count, resolve differences, apply all or nothing, undo."""

from __future__ import annotations

from copy import deepcopy
import json
from typing import Any

import pytest
from pytest_homeassistant_custom_component.common import MockConfigEntry

from homeassistant.core import HomeAssistant
from homeassistant.helpers import entity_registry as er

from custom_components.vitola import stockcount
from custom_components.vitola.const import COLLECTIONS, DOMAIN, STORAGE_KEY, STORAGE_MINOR_VERSION
from custom_components.vitola.export import snapshot
from custom_components.vitola.manager import VitolaError, VitolaManager
from custom_components.vitola.storage import STOCK_COUNT_MINOR


@pytest.fixture
def manager(hass: HomeAssistant, loaded_entry) -> VitolaManager:
    return loaded_entry.runtime_data.manager


@pytest.fixture
def events(manager: VitolaManager) -> list[tuple[str, dict[str, Any]]]:
    fired: list[tuple[str, dict[str, Any]]] = []
    manager.async_add_event_listener(lambda kind, data: fired.append((kind, data)))
    return fired


@pytest.fixture
def ids(manager: VitolaManager) -> dict[str, str]:
    """Cabinet (Upper with Left/Right compartments, Lower) and a Desk humidor; two cigars."""
    cabinet = manager.create(
        "humidors", {"name": "Cabinet", "shelves": ["Upper", "Lower"], "compartments": {"Upper": ["Left", "Right"]}}
    )
    desk = manager.create("humidors", {"name": "Desk", "type": "desktop"})
    padron = manager.create("cigars", {"brand": "Padrón", "line": "1964", "low_stock_threshold": 10})
    oliva = manager.create("cigars", {"brand": "Oliva", "line": "Serie V"})
    box = manager.add_purchase(
        {"cigar_id": padron["id"], "quantity": 10, "packaging": "box", "price_total": 200, "received_on": "2025-01-01"},
        [
            {"humidor_id": cabinet["id"], "shelf": "Lower", "quantity": 6},
            {"humidor_id": cabinet["id"], "shelf": "Upper", "compartment": "Left", "quantity": 4},
        ],
    )
    pack = manager.add_purchase(
        {"cigar_id": oliva["id"], "quantity": 5, "received_on": "2025-06-01"},
        [
            {"humidor_id": cabinet["id"], "shelf": "Lower", "quantity": 3},
            {"humidor_id": desk["id"], "quantity": 2},
        ],
    )
    return {
        "cabinet": cabinet["id"],
        "desk": desk["id"],
        "padron": padron["id"],
        "oliva": oliva["id"],
        "box": box["id"],
        "pack": pack["id"],
    }


def _row(count: dict[str, Any], cigar_id: str, shelf: str | None, compartment: str | None = None) -> dict[str, Any]:
    return next(
        r for r in count["rows"] if r["cigar_id"] == cigar_id and r["shelf"] == shelf and r["compartment"] == compartment
    )


def _all_correct(manager: VitolaManager, count: dict[str, Any]) -> None:
    stockcount.set_rows(manager, count["id"], [{"id": r["id"], "counted": r["expected"]} for r in count["rows"]])


def _stock(manager: VitolaManager) -> dict[str, Any]:
    return deepcopy({"purchases": manager.data["purchases"], "holdings": manager.data["holdings"]})


def _spot(manager: VitolaManager, purchase_id: str, humidor_id: str, shelf=None, compartment=None) -> int:
    return sum(
        h["quantity"]
        for h in manager.data["holdings"].values()
        if h["purchase_id"] == purchase_id
        and h["humidor_id"] == humidor_id
        and h["shelf"] == shelf
        and h.get("compartment") == compartment
    )


def _count(manager, ids, shelf=None, **counted) -> dict[str, Any]:
    """Start a count; rows not named in `counted` (key 'cigar@shelf/compartment') count as expected."""
    count = stockcount.start(manager, ids["cabinet"], shelf, "user")
    _all_correct(manager, count)
    return count


def _set(manager, count, row, counted, *parts):
    stockcount.set_rows(manager, count["id"], [{"id": row["id"], "counted": counted, "resolutions": list(parts)}])


# ----- counting ------------------------------------------------------------------------


def test_start_lists_rows_in_scope(manager: VitolaManager, ids) -> None:
    count = stockcount.start(manager, ids["cabinet"], None, "user")
    keys = sorted((r["shelf"], r["compartment"], r["cigar_id"], r["expected"]) for r in count["rows"])
    assert keys == sorted(
        [("Lower", None, ids["padron"], 6), ("Lower", None, ids["oliva"], 3), ("Upper", "Left", ids["padron"], 4)]
    )
    assert all(r["counted"] is None for r in count["rows"])
    # One open count per humidor.
    with pytest.raises(VitolaError, match="already open"):
        stockcount.start(manager, ids["cabinet"], "Lower", "user")
    # A shelf count only takes that shelf.
    stockcount.discard(manager, count["id"])
    lower = stockcount.start(manager, ids["cabinet"], "Lower", "user")
    assert {r["shelf"] for r in lower["rows"]} == {"Lower"}
    with pytest.raises(VitolaError, match="no shelf"):
        stockcount.start(manager, ids["desk"], "Nowhere", "user")


def test_clean_count_changes_nothing(hass: HomeAssistant, manager: VitolaManager, ids, events) -> None:
    before = _stock(manager)
    count = _count(manager, ids)
    record = stockcount.apply(manager, count["id"], "user", "Sam")
    assert _stock(manager) == before
    assert record["status"] == "applied"
    assert record["rows_checked"] == 3
    assert record["differences"] == []
    assert record["applied_by_name"] == "Sam"
    assert stockcount.last_counted(manager, ids["cabinet"]) == record["applied_at"]
    assert stockcount.last_counted(manager, ids["desk"]) is None
    assert [kind for kind, _ in events] == ["stock_counted"]
    assert events[0][1] | {} == {
        "count_id": count["id"],
        "humidor_id": ids["cabinet"],
        "humidor": "Cabinet",
        "shelf": None,
        "rows_checked": 3,
        "differences": 0,
    }
    with pytest.raises(VitolaError, match="already finished"):
        stockcount.apply(manager, count["id"], "user")


def test_uncounted_rows_refuse_apply(manager: VitolaManager, ids) -> None:
    count = stockcount.start(manager, ids["cabinet"], None, "user")
    with pytest.raises(VitolaError, match="3 rows are not counted"):
        stockcount.apply(manager, count["id"], "user")


# ----- fewer than expected -----------------------------------------------------------


def test_fewer_smoked_without_review(manager: VitolaManager, ids, events) -> None:
    count = _count(manager, ids)
    row = _row(count, ids["padron"], "Lower")
    _set(manager, count, row, 4, {"action": "smoked", "quantity": 2, "on": "2026-12-01"})
    reviews = len(manager.data["reviews"])
    record = stockcount.apply(manager, count["id"], "user")
    box = manager.data["purchases"][ids["box"]]
    assert box["smoked_count"] == 2
    assert box["quantity"] == 10
    assert _spot(manager, ids["box"], ids["cabinet"], "Lower") == 4
    assert len(manager.data["reviews"]) == reviews  # no review is made
    assert manager.check_stock() == []
    (diff,) = record["differences"]
    assert diff["expected"] == 6 and diff["counted"] == 4
    assert diff["resolutions"][0]["on"] == "2026-12-01"
    # Corrections fire no stick_smoked or low_stock, only stock_counted.
    assert [kind for kind, _ in events] == ["stock_counted"]
    assert events[0][1]["differences"] == 1


def test_fewer_given_away_and_written_off_split(manager: VitolaManager, ids) -> None:
    count = _count(manager, ids)
    row = _row(count, ids["padron"], "Lower")
    _set(
        manager,
        count,
        row,
        2,
        {"action": "given_away", "quantity": 1, "to": "Alex"},
        {"action": "written_off", "quantity": 3, "reason": "damaged", "on": "2026-12-10"},
    )
    stockcount.apply(manager, count["id"], "user")
    box = manager.data["purchases"][ids["box"]]
    assert box["given_away_count"] == 1
    assert box["given_away"][-1] | {} == {"quantity": 1, "to": "Alex", "on": box["given_away"][-1]["on"], "count_id": count["id"]}
    assert box["written_off_count"] == 3
    assert box["written_off"] == [{"quantity": 3, "reason": "damaged", "on": "2026-12-10", "count_id": count["id"]}]
    assert box["smoked_count"] == 0
    assert box["quantity"] == 10
    assert manager.check_stock() == []


def test_fewer_moved_out_of_scope(manager: VitolaManager, ids) -> None:
    count = _count(manager, ids)
    row = _row(count, ids["oliva"], "Lower")
    _set(manager, count, row, 1, {"action": "moved", "quantity": 2, "humidor_id": ids["desk"]})
    stockcount.apply(manager, count["id"], "user")
    assert _spot(manager, ids["pack"], ids["cabinet"], "Lower") == 1
    assert _spot(manager, ids["pack"], ids["desk"]) == 4
    assert manager.check_stock() == []


def test_moved_inside_the_count_lands_on_a_counted_row(manager: VitolaManager, ids) -> None:
    count = _count(manager, ids)
    lower = _row(count, ids["padron"], "Lower")
    left = _row(count, ids["padron"], "Upper", "Left")
    move = {"action": "moved", "quantity": 2, "humidor_id": ids["cabinet"], "shelf": "Upper", "compartment": "Left"}
    _set(manager, count, lower, 4, move)
    # Left was counted at its old number: the move has nowhere to land.
    with pytest.raises(VitolaError, match="so 6 should be here, but 4 were counted"):
        stockcount.apply(manager, count["id"], "user")
    _set(manager, count, left, 6)  # no reasons needed there: the move explains it
    stockcount.apply(manager, count["id"], "user")
    assert _spot(manager, ids["box"], ids["cabinet"], "Lower") == 4
    assert _spot(manager, ids["box"], ids["cabinet"], "Upper", "Left") == 6
    assert manager.check_stock() == []


def test_move_to_a_spot_not_counted_is_refused(manager: VitolaManager, ids) -> None:
    count = _count(manager, ids)
    lower = _row(count, ids["padron"], "Lower")
    _set(manager, count, lower, 5, {"action": "moved", "quantity": 1, "humidor_id": ids["cabinet"], "shelf": "Upper", "compartment": "Right"})
    with pytest.raises(VitolaError, match="none were counted there"):
        stockcount.apply(manager, count["id"], "user")


# ----- more than expected --------------------------------------------------------------


def test_more_moved_here_from_outside(manager: VitolaManager, ids) -> None:
    count = _count(manager, ids)
    row = _row(count, ids["oliva"], "Lower")
    desk_holding = next(h for h in manager.data["holdings"].values() if h["humidor_id"] == ids["desk"])
    _set(manager, count, row, 5, {"action": "moved_here", "quantity": 2, "holding_id": desk_holding["id"]})
    stockcount.apply(manager, count["id"], "user")
    assert _spot(manager, ids["pack"], ids["cabinet"], "Lower") == 5
    assert _spot(manager, ids["pack"], ids["desk"]) == 0
    assert manager.check_stock() == []


def test_more_still_here_takes_back(manager: VitolaManager, ids) -> None:
    lower = next(h for h in manager.data["holdings"].values() if h["purchase_id"] == ids["box"] and h["shelf"] == "Lower")
    manager.remove_sticks(lower["id"], 2, "smoked")
    manager.remove_sticks(lower["id"], 2, "given_away", "Kim")
    # One smoke has a review: that one stays smoked.
    manager.log_review({"cigar_id": ids["padron"], "purchase_id": ids["box"]})
    count = _count(manager, ids)
    row = _row(count, ids["padron"], "Lower")
    _set(manager, count, row, 4, {"action": "still_here", "quantity": 2, "purchase_id": ids["box"], "from": "smoked"})
    with pytest.raises(VitolaError, match="only 1"):
        stockcount.apply(manager, count["id"], "user")
    _set(
        manager,
        count,
        row,
        4,
        {"action": "still_here", "quantity": 1, "purchase_id": ids["box"], "from": "smoked"},
        {"action": "still_here", "quantity": 1, "purchase_id": ids["box"], "from": "given_away"},
    )
    stockcount.apply(manager, count["id"], "user")
    box = manager.data["purchases"][ids["box"]]
    assert box["smoked_count"] == 1
    assert box["given_away_count"] == 1
    assert box["given_away"] == [{"quantity": 1, "to": "Kim", "on": box["given_away"][0]["on"]}]
    assert _spot(manager, ids["box"], ids["cabinet"], "Lower") == 4
    assert manager.check_stock() == []


def test_more_takes_back_a_write_off(manager: VitolaManager, ids) -> None:
    first = _count(manager, ids)
    _set(manager, first, _row(first, ids["padron"], "Lower"), 5, {"action": "written_off", "quantity": 1})
    stockcount.apply(manager, first["id"], "user")
    assert manager.data["purchases"][ids["box"]]["written_off"][0]["reason"] == "unknown"
    second = _count(manager, ids)
    _set(manager, second, _row(second, ids["padron"], "Lower"), 6, {"action": "still_here", "quantity": 1, "purchase_id": ids["box"], "from": "written_off"})
    stockcount.apply(manager, second["id"], "user")
    box = manager.data["purchases"][ids["box"]]
    assert box["written_off_count"] == 0 and box["written_off"] == []
    assert manager.check_stock() == []


def test_more_quantity_was_wrong(manager: VitolaManager, ids) -> None:
    count = _count(manager, ids)
    _set(manager, count, _row(count, ids["padron"], "Lower"), 8, {"action": "quantity", "quantity": 2, "purchase_id": ids["box"]})
    stockcount.apply(manager, count["id"], "user")
    box = manager.data["purchases"][ids["box"]]
    assert box["quantity"] == 12
    assert box["price_total"] == 200  # what was paid; the price per stick falls
    assert manager.check_stock() == []


def test_found_cigar_moved_here(manager: VitolaManager, ids) -> None:
    count = _count(manager, ids)
    # Oliva on Upper / Right, where Vitola lists none.
    count = stockcount.add_row(manager, count["id"], "Upper", "Right", ids["oliva"], 2)
    found = _row(count, ids["oliva"], "Upper", "Right")
    assert found["found"] and found["expected"] == 0
    desk_holding = next(h for h in manager.data["holdings"].values() if h["humidor_id"] == ids["desk"])
    _set(manager, count, found, 2, {"action": "moved_here", "quantity": 2, "holding_id": desk_holding["id"]})
    record = stockcount.apply(manager, count["id"], "user")
    assert _spot(manager, ids["pack"], ids["cabinet"], "Upper", "Right") == 2
    assert _spot(manager, ids["pack"], ids["desk"]) == 0
    assert record["differences"][0]["found"] is True
    assert manager.check_stock() == []


def test_found_row_checks(manager: VitolaManager, ids) -> None:
    count = stockcount.start(manager, ids["cabinet"], "Lower", "user")
    with pytest.raises(VitolaError, match="not part of this count"):
        stockcount.add_row(manager, count["id"], "Upper", None, ids["oliva"], 1)
    with pytest.raises(VitolaError, match="no compartment"):
        stockcount.add_row(manager, count["id"], "Lower", "Middle", ids["oliva"], 1)
    count = stockcount.add_row(manager, count["id"], "Lower", None, ids["padron"], 7)
    # A cigar already listed there just takes the number.
    assert _row(count, ids["padron"], "Lower")["counted"] == 7
    assert not _row(count, ids["padron"], "Lower")["found"]
    with pytest.raises(VitolaError, match="Only a found cigar"):
        stockcount.remove_row(manager, count["id"], _row(count, ids["padron"], "Lower")["id"])
    third = manager.create("cigars", {"brand": "Davidoff"})
    count = stockcount.add_row(manager, count["id"], "Lower", None, third["id"], 1)
    count = stockcount.remove_row(manager, count["id"], _row(count, third["id"], "Lower")["id"])
    assert not [r for r in count["rows"] if r["cigar_id"] == third["id"]]


# ----- all or nothing ------------------------------------------------------------------


def test_apply_is_all_or_nothing(manager: VitolaManager, ids, events) -> None:
    before = _stock(manager)
    count = _count(manager, ids)
    _set(manager, count, _row(count, ids["padron"], "Lower"), 4, {"action": "smoked", "quantity": 2})
    # The second row's reasons don't cover its difference.
    _set(manager, count, _row(count, ids["oliva"], "Lower"), 1, {"action": "given_away", "quantity": 1})
    with pytest.raises(VitolaError, match="2 missing sticks, but the reasons cover 1"):
        stockcount.apply(manager, count["id"], "user")
    assert _stock(manager) == before
    assert manager.data["counts"][count["id"]]["status"] == "open"
    # A reason that can't be done (more taken back than was given away) refuses it all too.
    _set(manager, count, _row(count, ids["oliva"], "Lower"), 4, {"action": "still_here", "quantity": 1, "purchase_id": ids["pack"], "from": "given_away"})
    with pytest.raises(VitolaError, match="only 0"):
        stockcount.apply(manager, count["id"], "user")
    # A reason of the wrong kind.
    _set(manager, count, _row(count, ids["oliva"], "Lower"), 4, {"action": "smoked", "quantity": 1})
    with pytest.raises(VitolaError, match="doesn't fit extra"):
        stockcount.apply(manager, count["id"], "user")
    # A purchase of another cigar.
    _set(manager, count, _row(count, ids["oliva"], "Lower"), 4, {"action": "quantity", "quantity": 1, "purchase_id": ids["box"]})
    with pytest.raises(VitolaError, match="different cigar"):
        stockcount.apply(manager, count["id"], "user")
    assert _stock(manager) == before
    assert events == []


# ----- stock changing during a count ---------------------------------------------------------


def test_stock_changing_during_a_count(manager: VitolaManager, ids) -> None:
    count = _count(manager, ids)
    lower = next(h for h in manager.data["holdings"].values() if h["purchase_id"] == ids["box"] and h["shelf"] == "Lower")
    manager.remove_sticks(lower["id"], 1, "smoked")  # a smoke logged meanwhile
    manager.add_purchase(
        {"cigar_id": ids["oliva"], "quantity": 2},
        [{"humidor_id": ids["cabinet"], "shelf": "Upper", "compartment": "Right", "quantity": 2}],
    )
    changed = stockcount.view(manager, count["id"])["changed"]
    assert sorted((c["cigar_id"], c["shelf"], c["before"], c["after"]) for c in changed) == sorted(
        [(ids["padron"], "Lower", 6, 5), (ids["oliva"], "Upper", 0, 2)]
    )
    with pytest.raises(VitolaError, match="count them again") as err:
        stockcount.apply(manager, count["id"], "user")
    assert err.value.code == "stale"

    count = stockcount.refresh(manager, count["id"])
    assert stockcount.view(manager, count["id"])["changed"] == []
    lower_row = _row(count, ids["padron"], "Lower")
    assert lower_row["expected"] == 5 and lower_row["counted"] is None
    new_row = _row(count, ids["oliva"], "Upper", "Right")
    assert new_row["expected"] == 2 and new_row["counted"] is None
    # Rows that didn't change keep their count.
    assert _row(count, ids["oliva"], "Lower")["counted"] == 3
    _all_correct(manager, count)
    stockcount.apply(manager, count["id"], "user")
    assert manager.check_stock() == []


async def test_count_survives_a_reload(hass: HomeAssistant, loaded_entry: MockConfigEntry, manager, ids) -> None:
    count = stockcount.start(manager, ids["cabinet"], None, "user")
    row = _row(count, ids["padron"], "Lower")
    stockcount.set_rows(
        manager, count["id"], [{"id": row["id"], "counted": 5, "resolutions": [{"action": "smoked", "quantity": 1}]}], step=2
    )
    await hass.config_entries.async_reload(loaded_entry.entry_id)
    await hass.async_block_till_done()
    manager = loaded_entry.runtime_data.manager
    again = manager.data["counts"][count["id"]]
    assert again["status"] == "open" and again["step"] == 2
    assert _row(again, ids["padron"], "Lower")["counted"] == 5
    assert stockcount.open_count(manager, ids["cabinet"])["id"] == count["id"]
    _all_correct(manager, again)
    _set(manager, again, _row(again, ids["padron"], "Lower"), 5, {"action": "smoked", "quantity": 1})
    stockcount.apply(manager, count["id"], "user")
    assert manager.data["purchases"][ids["box"]]["smoked_count"] == 1


def test_discard_changes_nothing(manager: VitolaManager, ids, events) -> None:
    before = _stock(manager)
    count = _count(manager, ids)
    _set(manager, count, _row(count, ids["padron"], "Lower"), 0, {"action": "smoked", "quantity": 6})
    stockcount.discard(manager, count["id"])
    assert count["id"] not in manager.data["counts"]
    assert _stock(manager) == before
    assert events == []
    assert stockcount.open_count(manager, ids["cabinet"]) is None


# ----- undo --------------------------------------------------------------------------------


def test_undo_puts_everything_back(manager: VitolaManager, ids) -> None:
    before = _stock(manager)
    count = _count(manager, ids)
    _set(manager, count, _row(count, ids["padron"], "Lower"), 3, {"action": "written_off", "quantity": 1, "reason": "lost"}, {"action": "moved", "quantity": 2, "humidor_id": ids["desk"]})
    desk = next(h for h in manager.data["holdings"].values() if h["humidor_id"] == ids["desk"])
    _set(manager, count, _row(count, ids["oliva"], "Lower"), 6, {"action": "moved_here", "quantity": 2, "holding_id": desk["id"]}, {"action": "quantity", "quantity": 1, "purchase_id": ids["pack"]})
    stockcount.apply(manager, count["id"], "user")
    assert manager.check_stock() == []
    record = stockcount.undo(manager, count["id"])
    assert record["status"] == "undone" and record["undone_at"]
    after = _stock(manager)
    strip = lambda s: {  # noqa: E731
        "purchases": {k: {f: v for f, v in p.items() if f != "updated_at"} for k, p in s["purchases"].items()},
        "holdings": sorted((h["purchase_id"], h["humidor_id"], h["shelf"], h.get("compartment"), h["quantity"]) for h in s["holdings"].values()),
    }
    assert strip(after) == strip(before)
    assert manager.check_stock() == []
    assert stockcount.last_counted(manager, ids["cabinet"]) is None
    with pytest.raises(VitolaError, match="Only an applied count"):
        stockcount.undo(manager, count["id"])


def test_undo_refused_when_changed_since(manager: VitolaManager, ids) -> None:
    count = _count(manager, ids)
    _set(manager, count, _row(count, ids["padron"], "Lower"), 5, {"action": "smoked", "quantity": 1})
    stockcount.apply(manager, count["id"], "user")
    lower = next(h for h in manager.data["holdings"].values() if h["purchase_id"] == ids["box"] and h["shelf"] == "Lower")
    manager.remove_sticks(lower["id"], 1, "smoked")
    with pytest.raises(VitolaError, match="Can't undo") as err:
        stockcount.undo(manager, count["id"])
    assert err.value.code == "in_use"
    assert manager.data["counts"][count["id"]]["status"] == "applied"


def test_only_the_latest_count_can_be_undone(manager: VitolaManager, ids, freezer) -> None:
    first = _count(manager, ids)
    stockcount.apply(manager, first["id"], "user")
    freezer.tick(60)
    second = stockcount.start(manager, ids["desk"], None, "user")
    _all_correct(manager, second)
    stockcount.apply(manager, second["id"], "user")
    with pytest.raises(VitolaError, match="most recent"):
        stockcount.undo(manager, first["id"])
    stockcount.undo(manager, second["id"])
    # Once the newer one is undone, the older one is the most recent again.
    stockcount.undo(manager, first["id"])


# ----- Home Assistant, export, storage -----------------------------------------------------------


async def test_entities_show_the_count(hass: HomeAssistant, loaded_entry, manager, ids) -> None:
    registry = er.async_get(hass)
    sticks = registry.async_get_entity_id("sensor", DOMAIN, f"{ids['cabinet']}_sticks")
    activity = registry.async_get_entity_id("event", DOMAIN, f"{loaded_entry.entry_id}_activity")
    await hass.async_block_till_done()
    assert hass.states.get(sticks).attributes["last_counted"] is None
    count = _count(manager, ids)
    _set(manager, count, _row(count, ids["padron"], "Lower"), 0, {"action": "smoked", "quantity": 6})
    record = stockcount.apply(manager, count["id"], "user")
    await hass.async_block_till_done()
    assert hass.states.get(sticks).state == "7"
    assert hass.states.get(sticks).attributes["last_counted"] == record["applied_at"]
    state = hass.states.get(activity)
    assert state.attributes["event_type"] == "stock_counted"
    assert state.attributes["differences"] == 1


def test_export_has_counts_and_write_offs(manager: VitolaManager, ids) -> None:
    count = _count(manager, ids)
    _set(manager, count, _row(count, ids["padron"], "Lower"), 5, {"action": "written_off", "quantity": 1, "reason": "lost"})
    stockcount.apply(manager, count["id"], "user")
    snap = snapshot(manager, "test")
    assert snap["schema_version"] == f"1.{STORAGE_MINOR_VERSION}"
    (exported,) = snap["data"]["counts"]
    assert exported["id"] == count["id"] and exported["differences"]
    box = next(p for p in snap["data"]["purchases"] if p["id"] == ids["box"])
    assert box["written_off_count"] == 1 and box["written_off"][0]["reason"] == "lost"


async def test_restore_brings_counts_back(hass: HomeAssistant, hass_storage: dict[str, Any], manager, ids) -> None:
    """An export loaded into a fresh store (what restore does) keeps counts and write-offs."""
    count = _count(manager, ids)
    _set(manager, count, _row(count, ids["padron"], "Lower"), 5, {"action": "written_off", "quantity": 1})
    stockcount.apply(manager, count["id"], "user")
    snap = snapshot(manager, "test")
    major, minor = (int(x) for x in snap["schema_version"].split("."))
    data = {name: {r["id"]: r for r in snap["data"][name]} for name in COLLECTIONS} | {"settings": snap["data"]["settings"]}
    entry = hass.config_entries.async_entries(DOMAIN)[0]
    await hass.config_entries.async_unload(entry.entry_id)
    hass_storage[STORAGE_KEY] = {"version": major, "minor_version": minor, "key": STORAGE_KEY, "data": json.loads(json.dumps(data))}
    await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    restored = entry.runtime_data.manager
    assert restored is not manager
    assert restored.data["counts"][count["id"]]["status"] == "applied"
    assert restored.data["purchases"][ids["box"]]["written_off_count"] == 1
    assert restored.check_stock() == []
    assert stockcount.last_counted(restored, ids["cabinet"]) == count["applied_at"]
    # And the restored count can still be undone.
    stockcount.undo(restored, count["id"])
    assert restored.check_stock() == []


async def test_migrates_1_3_store(hass: HomeAssistant, hass_storage: dict[str, Any]) -> None:
    data: dict[str, Any] = {name: {} for name in COLLECTIONS if name != "counts"}
    data["settings"] = {}
    data["purchases"] = {
        "p1": {"id": "p1", "cigar_id": "c1", "quantity": 2, "smoked_count": 1, "given_away_count": 0, "given_away": []}
    }
    hass_storage[STORAGE_KEY] = {"version": 1, "minor_version": STOCK_COUNT_MINOR - 1, "key": STORAGE_KEY, "data": data}
    entry = MockConfigEntry(domain=DOMAIN, title="Vitola", data={})
    entry.add_to_hass(hass)
    await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    migrated = entry.runtime_data.store.data
    assert migrated["counts"] == {}
    assert migrated["purchases"]["p1"]["written_off_count"] == 0
    assert migrated["purchases"]["p1"]["written_off"] == []
    assert hass_storage[STORAGE_KEY]["minor_version"] == STORAGE_MINOR_VERSION >= STOCK_COUNT_MINOR


# ----- websocket ---------------------------------------------------------------------------


async def test_count_over_websocket(hass: HomeAssistant, hass_ws_client, manager, ids) -> None:
    client = await hass_ws_client(hass)

    async def call(**msg):
        await client.send_json_auto_id(msg)
        return await client.receive_json()

    started = await call(type="vitola/count/start", humidor_id=ids["cabinet"], shelf="Lower")
    assert started["success"], started
    count = started["result"]["count"]
    assert started["result"]["changed"] == []
    again = await call(type="vitola/count/start", humidor_id=ids["cabinet"])
    assert again["error"]["code"] == "count_open"

    padron = _row(count, ids["padron"], "Lower")
    oliva = _row(count, ids["oliva"], "Lower")
    saved = await call(
        type="vitola/count/set",
        count_id=count["id"],
        step=1,
        rows=[
            {"id": padron["id"], "counted": 5, "resolutions": [{"action": "given_away", "quantity": 1, "to": "Pat"}]},
            {"id": oliva["id"], "counted": 3},
        ],
    )
    assert saved["success"], saved
    bad = await call(
        type="vitola/count/set",
        count_id=count["id"],
        rows=[{"id": padron["id"], "resolutions": [{"action": "eaten", "quantity": 1}]}],
    )
    assert not bad["success"]

    data = await call(type="vitola/data")
    assert [c["id"] for c in data["result"]["counts"]] == [count["id"]]

    applied = await call(type="vitola/count/apply", count_id=count["id"])
    assert applied["success"], applied
    assert applied["result"]["status"] == "applied"
    assert manager.data["purchases"][ids["box"]]["given_away"][-1]["to"] == "Pat"

    undone = await call(type="vitola/count/undo", count_id=count["id"])
    assert undone["success"], undone
    assert manager.data["purchases"][ids["box"]]["given_away_count"] == 0

    other = await call(type="vitola/count/start", humidor_id=ids["desk"])
    gone = await call(type="vitola/count/discard", count_id=other["result"]["count"]["id"])
    assert gone["success"]
    missing = await call(type="vitola/count/get", count_id=other["result"]["count"]["id"])
    assert missing["error"]["code"] == "not_found"
