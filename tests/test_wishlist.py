"""The wishlist (SPEC §4, §9e): records, the bought rule, actions, sensor, event, export."""

from __future__ import annotations

import io
import json
from pathlib import Path
from typing import Any
import zipfile

import pytest

from homeassistant.core import HomeAssistant
from homeassistant.exceptions import ServiceValidationError
from homeassistant.helpers import entity_registry as er

from custom_components.vitola import wishlist
from custom_components.vitola.const import DOMAIN, STORAGE_KEY, STORAGE_MINOR_VERSION
from custom_components.vitola.importer import undo
from custom_components.vitola.manager import VitolaError, VitolaManager

from .test_import import _call, _choices, _upload


@pytest.fixture
def manager(loaded_entry, tmp_path: Path) -> VitolaManager:
    manager = loaded_entry.runtime_data.manager
    manager.photo_dir = tmp_path / "vitola" / "photos"
    return manager


@pytest.fixture
def ids(manager: VitolaManager) -> dict[str, str]:
    humidor = manager.create("humidors", {"name": "Cabinet", "shelves": ["Upper"]})
    cigar = manager.create("cigars", {"brand": "Padrón", "line": "1964 Anniversary"})
    return {"humidor": humidor["id"], "cigar": cigar["id"]}


def _buy(manager: VitolaManager, ids, quantity: int = 5, **extra) -> dict[str, Any]:
    return manager.add_purchase(
        {"cigar_id": ids["cigar"], "quantity": quantity, **extra},
        [{"humidor_id": ids["humidor"], "quantity": quantity}],
    )


def test_add_and_remove(manager: VitolaManager, ids) -> None:
    entry, created = wishlist.add(
        manager, ids["cigar"], {"note": "Tom recommended it", "priority": "high"}, user_id="u1"
    )
    assert created
    assert (entry["note"], entry["priority"], entry["created_by"]) == ("Tom recommended it", "high", "u1")
    assert entry["bought_on"] is None and entry["quantity"] is None
    assert wishlist.active(manager) == [entry]

    # One active entry per cigar: adding again changes the one there.
    again, created = wishlist.add(manager, ids["cigar"], {"quantity": 10})
    assert not created and again["id"] == entry["id"]
    assert (again["quantity"], again["note"]) == (10, "Tom recommended it")
    assert len(manager.data["wishlist"]) == 1

    with pytest.raises(VitolaError):
        wishlist.add(manager, ids["cigar"], {"priority": "urgent"})
    with pytest.raises(VitolaError, match="No cigar"):
        wishlist.add(manager, "nope")

    wishlist.remove(manager, entry["id"])
    assert manager.data["wishlist"] == {}
    with pytest.raises(VitolaError, match="No wishlist entry"):
        wishlist.remove(manager, entry["id"])


def test_add_with_a_new_cigar(manager: VitolaManager) -> None:
    entry, created = wishlist.add(
        manager, None, {"product_url": "https://shop.example/p/1"}, new_cigar={"brand": "Oliva", "line": "Serie V"}
    )
    assert created
    assert manager.cigar_label(entry["cigar_id"]) == "Oliva Serie V"
    assert manager.cigar_stock(entry["cigar_id"]) == 0
    # A bad new cigar writes nothing.
    with pytest.raises(VitolaError):
        wishlist.add(manager, None, {}, new_cigar={"brand": ""})
    with pytest.raises(VitolaError):
        wishlist.add(manager, None, {"product_url": "not a link"}, new_cigar={"brand": "X"})
    assert len(manager.data["cigars"]) == 1


def test_purchase_ticks_the_entry_off(manager: VitolaManager, ids) -> None:
    entry, _ = wishlist.add(manager, ids["cigar"], {"quantity": 10})
    purchase = _buy(manager, ids, 5, ordered_on="2026-12-10")
    # Fewer than the target still ticks it off.
    assert entry["bought_on"] == "2026-12-10"
    assert entry["purchase_id"] == purchase["id"]
    assert wishlist.active(manager) == []
    assert entry["id"] in manager.data["wishlist"]  # kept, not lost

    # It can be put back, then a second purchase ticks it off again.
    wishlist.restore(manager, entry["id"])
    assert entry["bought_on"] is None and entry["purchase_id"] is None
    assert wishlist.active(manager) == [entry]
    _buy(manager, ids, 1)
    assert entry["bought_on"]  # today, with no order or delivery date

    # Restoring when the cigar is on the list again is refused.
    fresh, created = wishlist.add(manager, ids["cigar"])
    assert created and fresh["id"] != entry["id"]
    with pytest.raises(VitolaError, match="already on the wishlist"):
        wishlist.restore(manager, entry["id"])


def test_a_purchase_of_another_cigar_leaves_it(manager: VitolaManager, ids) -> None:
    entry, _ = wishlist.add(manager, ids["cigar"])
    other = manager.create("cigars", {"brand": "Oliva"})
    manager.add_order(
        [
            {
                "purchase": {"cigar_id": other["id"], "quantity": 2},
                "placements": [{"humidor_id": ids["humidor"], "quantity": 2}],
            },
            {
                "purchase": {"cigar_id": "new", "quantity": 1},
                "new_cigar": {"brand": "Arturo Fuente"},
                "placements": [{"humidor_id": ids["humidor"], "quantity": 1}],
            },
        ]
    )
    assert entry["bought_on"] is None


def test_deleting_a_cigar(manager: VitolaManager, ids) -> None:
    entry, _ = wishlist.add(manager, ids["cigar"])
    with pytest.raises(VitolaError, match="off the wishlist"):
        manager.delete("cigars", ids["cigar"])
    assert ids["cigar"] in manager.data["cigars"]

    # A bought entry goes with its cigar once the purchase is gone.
    purchase = _buy(manager, ids, 2)
    manager.delete("purchases", purchase["id"])
    assert entry["bought_on"]
    manager.delete("cigars", ids["cigar"])
    assert manager.data["wishlist"] == {}


async def test_actions_sensor_and_event(hass: HomeAssistant, loaded_entry, manager, ids) -> None:
    registry = er.async_get(hass)
    sensor = registry.async_get_entity_id("sensor", DOMAIN, f"{loaded_entry.entry_id}_wishlist")
    event = registry.async_get_entity_id("event", DOMAIN, f"{loaded_entry.entry_id}_activity")
    assert sensor == "sensor.vitola_wishlist"
    assert hass.states.get(sensor).state == "0"

    result = await hass.services.async_call(
        DOMAIN,
        "add_to_wishlist",
        {"cigar_id": ids["cigar"], "note": "For New Year", "priority": "high", "quantity": 5},
        blocking=True,
        return_response=True,
    )
    assert result["created"] and result["cigar"] == "Padrón 1964 Anniversary"
    assert (result["priority"], result["quantity"], result["in_stock"]) == ("high", 5, 0)
    await hass.async_block_till_done()

    state = hass.states.get(sensor)
    assert state.state == "1"
    assert state.attributes["unit_of_measurement"] == "cigars"
    [item] = state.attributes["entries"]
    assert (item["cigar"], item["note"], item["entry_id"]) == (
        "Padrón 1964 Anniversary", "For New Year", result["entry_id"]
    )
    fired = hass.states.get(event)
    assert fired.attributes["event_type"] == "wishlist_added"
    assert fired.attributes["cigar_id"] == ids["cigar"]

    # The list stays out of history; the count does not.
    assert "entries" in wishlist_sensor(hass, loaded_entry)._unrecorded_attributes  # noqa: SLF001

    # Adding again changes it and fires nothing new.
    fired_at = fired.state
    again = await hass.services.async_call(
        DOMAIN, "add_to_wishlist", {"cigar_id": ids["cigar"], "priority": "low"},
        blocking=True, return_response=True,
    )
    await hass.async_block_till_done()
    assert not again["created"] and again["priority"] == "low"
    assert hass.states.get(event).state == fired_at

    result = await hass.services.async_call(
        DOMAIN, "remove_from_wishlist", {"cigar_id": ids["cigar"]}, blocking=True, return_response=True
    )
    assert result["entry_id"] == again["entry_id"]
    await hass.async_block_till_done()
    assert hass.states.get(sensor).state == "0"

    with pytest.raises(ServiceValidationError, match="not on the wishlist"):
        await hass.services.async_call(
            DOMAIN, "remove_from_wishlist", {"cigar_id": ids["cigar"]}, blocking=True, return_response=True
        )

    # add_purchase (the action) ticks entries off too, and the count follows.
    await hass.services.async_call(
        DOMAIN, "add_to_wishlist", {"cigar_id": ids["cigar"]}, blocking=True, return_response=True
    )
    await hass.services.async_call(
        DOMAIN, "add_purchase",
        {"cigar_id": ids["cigar"], "quantity": 3, "humidor_id": ids["humidor"], "received_on": "2026-12-12"},
        blocking=True, return_response=True,
    )
    await hass.async_block_till_done()
    assert hass.states.get(sensor).state == "0"
    [bought] = manager.data["wishlist"].values()
    assert bought["bought_on"] == "2026-12-12"
    # A bought entry can be removed by its id.
    await hass.services.async_call(
        DOMAIN, "remove_from_wishlist", {"entry_id": bought["id"]}, blocking=True, return_response=True
    )
    assert manager.data["wishlist"] == {}


def wishlist_sensor(hass: HomeAssistant, entry):
    component = hass.data["entity_components"]["sensor"]
    return next(e for e in component.entities if e.unique_id == f"{entry.entry_id}_wishlist")


async def test_panel_commands(hass: HomeAssistant, hass_ws_client, manager, ids) -> None:
    ws = await hass_ws_client(hass)
    reply = await _call(ws, type="vitola/wishlist/add", cigar_id=ids["cigar"], values={"note": "Try it"})
    assert reply["success"], reply
    entry = reply["result"]["entry"]
    assert reply["result"]["created"]

    reply = await _call(
        ws, type="vitola/wishlist/add", new_cigar={"brand": "Oliva", "line": "Serie V"}, values={"priority": "high"}
    )
    assert reply["success"], reply
    assert manager.cigar_label(reply["result"]["entry"]["cigar_id"]) == "Oliva Serie V"

    reply = await _call(ws, type="vitola/wishlist/add", values={})
    assert not reply["success"]

    data = (await _call(ws, type="vitola/data"))["result"]
    assert {e["id"] for e in data["wishlist"]} >= {entry["id"]}

    reply = await _call(ws, type="vitola/wishlist/update", entry_id=entry["id"], values={"priority": "low", "quantity": 3})
    assert reply["success"] and reply["result"]["priority"] == "low" and reply["result"]["quantity"] == 3

    # The panel's Add purchase (add_order) ticks it off.
    reply = await _call(
        ws,
        type="vitola/add_order",
        lines=[{"purchase": {"cigar_id": ids["cigar"], "quantity": 2}, "placements": [{"humidor_id": ids["humidor"], "quantity": 2}]}],
    )
    assert reply["success"], reply
    assert manager.data["wishlist"][entry["id"]]["bought_on"]

    reply = await _call(ws, type="vitola/wishlist/restore", entry_id=entry["id"])
    assert reply["success"] and reply["result"]["bought_on"] is None

    reply = await _call(ws, type="vitola/wishlist/remove", entry_id=entry["id"])
    assert reply["success"]
    assert entry["id"] not in manager.data["wishlist"]


async def test_import_never_ticks_entries_off(
    hass: HomeAssistant, hass_client, hass_ws_client, manager, tmp_path
) -> None:
    # The backup's "My Father Le Bijou" matches this cigar, so the import adds a purchase of it.
    bijou = manager.create("cigars", {"brand": "My Father", "line": "Le Bijou"})
    entry, _ = wishlist.add(manager, bijou["id"])
    ws, _, session = await _upload(hass, hass_client, hass_ws_client, tmp_path / "up")
    preview = (await _call(ws, type="vitola/import/preview", session=session))["result"]
    assert any(c["match"] == bijou["id"] for c in preview["cigars"])
    reply = await _call(ws, type="vitola/import/commit", session=session, **_choices(preview))
    assert reply["success"], reply
    assert any(p["cigar_id"] == bijou["id"] for p in manager.data["purchases"].values())
    assert entry["bought_on"] is None
    await hass.async_block_till_done()


async def test_undo_import_refused_for_a_wishlisted_cigar(
    hass: HomeAssistant, hass_client, hass_ws_client, manager, tmp_path
) -> None:
    ws, _, session = await _upload(hass, hass_client, hass_ws_client, tmp_path / "up")
    preview = (await _call(ws, type="vitola/import/preview", session=session))["result"]
    imported = (await _call(ws, type="vitola/import/commit", session=session, **_choices(preview)))["result"]
    cigar_id = imported["records"]["cigars"][0]
    entry, _ = wishlist.add(manager, cigar_id)
    with pytest.raises(VitolaError, match="on the wishlist"):
        undo(manager, imported["id"])
    wishlist.remove(manager, entry["id"])
    undo(manager, imported["id"])
    await hass.async_block_till_done()


async def test_export_and_restore(
    hass: HomeAssistant, hass_client, hass_storage: dict[str, Any], loaded_entry, manager, ids
) -> None:
    active, _ = wishlist.add(manager, ids["cigar"], {"note": "Again", "priority": "high"})
    _buy(manager, ids, 2)  # ticks it off
    wishlist.restore(manager, active["id"])
    other = manager.create("cigars", {"brand": "Oliva"})
    bought, _ = wishlist.add(manager, other["id"])
    manager.add_purchase(
        {"cigar_id": other["id"], "quantity": 1}, [{"humidor_id": ids["humidor"], "quantity": 1}]
    )

    http = await hass_client()
    archive = zipfile.ZipFile(io.BytesIO(await (await http.get("/api/vitola/export/zip-no-photos")).read()))
    snap = json.loads(archive.read("vitola.json"))
    entries = {e["id"]: e for e in snap["data"]["wishlist"]}
    assert entries[active["id"]]["note"] == "Again" and entries[active["id"]]["bought_on"] is None
    assert entries[bought["id"]]["bought_on"]

    # Load the exported records into a fresh store, as a restore would.
    assert await hass.config_entries.async_unload(loaded_entry.entry_id)
    hass_storage[STORAGE_KEY] = {
        "version": 1,
        "minor_version": STORAGE_MINOR_VERSION,
        "key": STORAGE_KEY,
        "data": {
            name: {r["id"]: r for r in records}
            for name, records in snap["data"].items()
            if name != "settings"
        }
        | {"settings": snap["data"]["settings"]},
    }
    assert await hass.config_entries.async_setup(loaded_entry.entry_id)
    await hass.async_block_till_done()
    restored = loaded_entry.runtime_data.manager
    assert restored.data["wishlist"] == {e["id"]: e for e in snap["data"]["wishlist"]}
    assert [e["id"] for e in wishlist.active(restored)] == [active["id"]]
    assert hass.states.get("sensor.vitola_wishlist").state == "1"


async def test_migrates_1_3_store(hass: HomeAssistant, hass_storage: dict[str, Any]) -> None:
    from pytest_homeassistant_custom_component.common import MockConfigEntry

    hass_storage[STORAGE_KEY] = {
        "version": 1,
        "minor_version": 3,
        "key": STORAGE_KEY,
        "data": {"cigars": {"c": {"id": "c", "brand": "Padrón"}}, "imports": {}},
    }
    entry = MockConfigEntry(domain=DOMAIN, title="Vitola", data={})
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    assert entry.runtime_data.store.data["wishlist"] == {}
    assert hass_storage[STORAGE_KEY]["minor_version"] == STORAGE_MINOR_VERSION == 4
    assert hass.states.get("sensor.vitola_wishlist").state == "0"
