"""Sticks kept in the box they came in (SPEC §4, Holding)."""

from __future__ import annotations

import pytest

from homeassistant.core import HomeAssistant

from custom_components.vitola import sessions, stockcount
from custom_components.vitola.export import stock_csv
from custom_components.vitola.manager import VitolaError, VitolaManager


@pytest.fixture
def manager(hass: HomeAssistant, loaded_entry) -> VitolaManager:
    return loaded_entry.runtime_data.manager


@pytest.fixture
def ids(manager: VitolaManager) -> dict[str, str]:
    cabinet = manager.create(
        "humidors", {"name": "Cabinet", "shelves": ["Upper", "Lower"], "compartments": {"Upper": ["Left"]}}
    )
    desk = manager.create("humidors", {"name": "Desk", "type": "desktop"})
    cigar = manager.create("cigars", {"brand": "Padrón", "line": "1964 Anniversary"})
    return {"cabinet": cabinet["id"], "desk": desk["id"], "cigar": cigar["id"]}


def _box(manager, ids, boxed=True, shelf="Upper", packaging="box", quantity=20):
    return manager.add_purchase(
        {"cigar_id": ids["cigar"], "quantity": quantity, "packaging": packaging, "pack_size": 20},
        [{"humidor_id": ids["cabinet"], "shelf": shelf, "quantity": quantity, "boxed": boxed}],
    )


def _spots(manager, ids) -> dict[tuple, tuple]:
    names = {ids["cabinet"]: "Cabinet", ids["desk"]: "Desk"}
    return {
        (names[h["humidor_id"]], h["shelf"], h["compartment"]): (h["quantity"], h["boxed"])
        for h in manager.data["holdings"].values()
    }


def _only(manager):
    (holding,) = manager.data["holdings"].values()
    return holding


def test_boxed_is_optional_and_only_for_a_box(manager, ids) -> None:
    _box(manager, ids, boxed=False)
    assert _only(manager)["boxed"] is False
    before = len(manager.data["purchases"])
    with pytest.raises(VitolaError) as err:
        _box(manager, ids, packaging="pack")
    assert err.value.translation_key == "only_box_boxed"
    assert len(manager.data["purchases"]) == before


def test_whole_box_moves_as_a_box_and_part_of_it_is_loose(manager, ids) -> None:
    _box(manager, ids)
    manager.move(_only(manager)["id"], ids["desk"])
    assert _spots(manager, ids) == {("Desk", None, None): (20, True)}
    manager.move(_only(manager)["id"], ids["cabinet"], "Lower", 5)
    assert _spots(manager, ids) == {("Desk", None, None): (15, True), ("Cabinet", "Lower", None): (5, False)}
    # Back to where the box is: they go in it.
    loose = next(h for h in manager.data["holdings"].values() if not h["boxed"])
    manager.move(loose["id"], ids["desk"])
    assert _spots(manager, ids) == {("Desk", None, None): (20, True)}
    assert manager.check_stock() == []


def test_put_in_and_take_out_in_place(manager, ids) -> None:
    _box(manager, ids, boxed=False)
    h = _only(manager)
    assert manager.move(h["id"], ids["cabinet"], "Upper", boxed=True)["boxed"] is True
    with pytest.raises(VitolaError) as err:
        manager.move(h["id"], ids["cabinet"], "Upper", 3, boxed=False)
    assert err.value.translation_key == "box_whole_spot"
    assert manager.move(h["id"], ids["cabinet"], "Upper", boxed=False)["boxed"] is False


def test_a_holding_from_an_older_version_is_loose(manager, ids) -> None:
    _box(manager, ids, boxed=False)
    del _only(manager)["boxed"]
    manager.move(_only(manager)["id"], ids["desk"])
    assert _only(manager)["boxed"] is False


def test_changing_the_packaging_clears_it(manager, ids) -> None:
    purchase = _box(manager, ids)
    manager.update("purchases", purchase["id"], {"notes": "x"})
    assert _only(manager)["boxed"] is True
    manager.update("purchases", purchase["id"], {"packaging": "pack"})
    assert _only(manager)["boxed"] is False
    with pytest.raises(VitolaError):
        manager.move(_only(manager)["id"], ids["desk"], boxed=True)


def test_loose_sticks_are_smoked_before_the_box(manager, ids) -> None:
    _box(manager, ids)
    loose = manager.move(_only(manager)["id"], ids["desk"], None, 2)
    assert manager.pick_holding(ids["cigar"]) == loose["id"]


def test_cancelled_smoke_puts_the_last_stick_back_in_its_box(manager, ids) -> None:
    _box(manager, ids, quantity=1)
    session = sessions.start(manager, holding_id=_only(manager)["id"], user_id="u")
    assert not manager.data["holdings"]
    sessions.cancel(manager, session["id"])
    assert _spots(manager, ids) == {("Cabinet", "Upper", None): (1, True)}


def _count_move(manager, ids, n: int) -> str:
    """Count the shelf: n of the 20 turn out to be on the desk."""
    count = stockcount.start(manager, ids["cabinet"], "Upper", "u")
    row = {
        "id": count["rows"][0]["id"],
        "counted": 20 - n,
        "resolutions": [{"action": "moved", "quantity": n, "humidor_id": ids["desk"]}],
    }
    stockcount.set_rows(manager, count["id"], [row])
    stockcount.apply(manager, count["id"], "u")
    return count["id"]


def test_stock_count_moves_a_whole_box_as_a_box_and_undo_puts_it_back(manager, ids) -> None:
    _box(manager, ids)
    count_id = _count_move(manager, ids, 20)
    assert _spots(manager, ids) == {("Desk", None, None): (20, True)}
    stockcount.undo(manager, count_id)
    assert _spots(manager, ids) == {("Cabinet", "Upper", None): (20, True)}


def test_stock_count_moves_part_of_a_box_loose(manager, ids) -> None:
    _box(manager, ids)
    _count_move(manager, ids, 4)
    assert _spots(manager, ids) == {("Cabinet", "Upper", None): (16, True), ("Desk", None, None): (4, False)}


def test_stock_csv_says_in_box(manager, ids) -> None:
    _box(manager, ids)
    header, row = stock_csv(manager).decode("utf-8-sig").splitlines()
    assert header.split(",")[-1] == "in_box"
    assert row.split(",")[-1] == "True"


async def test_actions_and_websocket(hass, manager, ids, hass_ws_client) -> None:
    await hass.services.async_call(
        "vitola", "add_purchase",
        {"cigar_id": ids["cigar"], "quantity": 20, "packaging": "box", "humidor_id": ids["desk"], "in_box": True},
        blocking=True,
    )
    assert _only(manager)["boxed"] is True
    await hass.services.async_call(
        "vitola", "move",
        {"holding_id": _only(manager)["id"], "humidor_id": ids["cabinet"], "in_box": False},
        blocking=True,
    )
    assert _spots(manager, ids) == {("Cabinet", None, None): (20, False)}
    client = await hass_ws_client(hass)
    await client.send_json_auto_id(
        {"type": "vitola/move", "holding_id": _only(manager)["id"], "humidor_id": ids["cabinet"], "boxed": True}
    )
    reply = await client.receive_json()
    assert reply["success"] and reply["result"]["boxed"] is True
