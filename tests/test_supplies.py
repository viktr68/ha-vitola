"""Supplies (SPEC §4d): records, counting, packs for a humidor, low stock, sensor, panel, export."""

from __future__ import annotations

import io
import json
from typing import Any
import zipfile

import pytest

from homeassistant.core import HomeAssistant

from custom_components.vitola import supplies
from custom_components.vitola.const import STORAGE_KEY, STORAGE_MINOR_VERSION
from custom_components.vitola.manager import VitolaError, VitolaManager

from .test_import import _call

SENSOR = "sensor.vitola_supplies_low"


@pytest.fixture
def manager(loaded_entry) -> VitolaManager:
    return loaded_entry.runtime_data.manager


@pytest.fixture
def fired(manager: VitolaManager) -> list[tuple[str, dict[str, Any]]]:
    events: list[tuple[str, dict[str, Any]]] = []
    manager.async_add_event_listener(lambda kind, data: events.append((kind, data)))
    return events


def _pack(manager: VitolaManager, **values) -> dict[str, Any]:
    return supplies.add(
        manager,
        {"name": "Boveda 69 % 60 g", "kind": "humidity_pack", "rh": 69, "size": "60 g", "unit": "packs"} | values,
        "u1",
    )


def test_add_update_remove(manager: VitolaManager) -> None:
    pack = _pack(manager, count=4, low_stock_threshold=2, note="The big ones")
    assert pack["created_by"] == "u1"
    assert (pack["kind"], pack["rh"], pack["count"], pack["low_stock_threshold"]) == ("humidity_pack", 69, 4, 2)
    butane = supplies.add(manager, {"name": "Butane", "kind": "butane", "rh": 65})
    # RH belongs to humidity packs only; the rest get defaults.
    assert (butane["rh"], butane["count"], butane["unit"], butane["low_stock_threshold"]) == (None, 0, "", None)

    with pytest.raises(VitolaError):
        supplies.add(manager, {"kind": "beads"})  # no name
    with pytest.raises(VitolaError):
        supplies.add(manager, {"name": "Packs", "kind": "boveda"})
    with pytest.raises(VitolaError):
        supplies.add(manager, {"name": "Packs", "count": -1})
    with pytest.raises(VitolaError):
        supplies.update(manager, pack["id"], {"name": " "})

    changed = supplies.update(manager, pack["id"], {"kind": "other", "count": 10})
    assert (changed["rh"], changed["count"]) == (None, 10)

    supplies.remove(manager, butane["id"])
    assert set(manager.data["supplies"]) == {pack["id"]}
    with pytest.raises(VitolaError, match="No supply"):
        supplies.remove(manager, butane["id"])


def test_adjust_never_below_zero(manager: VitolaManager) -> None:
    pack = _pack(manager, count=1)
    assert supplies.adjust(manager, pack["id"], 2)["count"] == 3
    assert supplies.adjust(manager, pack["id"], -5)["count"] == 0
    assert supplies.adjust(manager, pack["id"], -1)["count"] == 0


def test_take_for_a_humidor(manager: VitolaManager) -> None:
    humidor = manager.create("humidors", {"name": "Cabinet", "humidification": "boveda_69"})
    assert humidor["humidification_packs"] is None
    pack = _pack(manager, count=5)
    _pack(manager, name="Boveda 69 % 8 g", size="8 g", count=9)
    _pack(manager, name="Boveda 65 %", rh=65, count=20)

    # Packs of the humidor's RH, the one with most left first.
    assert [s["name"] for s in supplies.packs_for(manager, "boveda_69")] == ["Boveda 69 % 8 g", "Boveda 69 % 60 g"]
    assert supplies.packs_for(manager, "beads") == supplies.packs_for(manager, "none") == []

    result = supplies.take(manager, pack["id"], 2, humidor["id"])
    assert (result["taken"], result["supply"]["count"]) == (2, 3)
    assert humidor["humidification_packs"] == 2

    # Never refused for lack of stock: more than are left leaves 0.
    result = supplies.take(manager, pack["id"], 4, humidor["id"])
    assert (result["taken"], result["supply"]["count"]) == (3, 0)
    assert humidor["humidification_packs"] == 4
    assert supplies.take(manager, pack["id"], 1)["taken"] == 0

    with pytest.raises(VitolaError):
        supplies.take(manager, pack["id"], 0)
    with pytest.raises(VitolaError, match="No humidor"):
        supplies.take(manager, pack["id"], 1, "nope")


def test_low_stock_event(manager: VitolaManager, fired) -> None:
    pack = _pack(manager, count=3, low_stock_threshold=1)
    untracked = supplies.add(manager, {"name": "Matches", "kind": "matches", "count": 1})
    assert fired == []  # a new supply fires nothing

    supplies.adjust(manager, pack["id"], -1)
    assert fired == []
    supplies.adjust(manager, pack["id"], -1)
    assert fired == [
        (
            "low_stock",
            {
                "supply_id": pack["id"],
                "supply": "Boveda 69 % 60 g",
                "kind": "humidity_pack",
                "rh": 69,
                "unit": "packs",
                "remaining": 1,
                "threshold": 1,
            },
        )
    ]
    assert "cigar" not in fired[0][1]
    # Once per step down while low; going up or staying put fires nothing.
    supplies.take(manager, pack["id"], 1)
    assert [d["remaining"] for _, d in fired] == [1, 0]
    supplies.adjust(manager, pack["id"], -1)
    supplies.adjust(manager, pack["id"], 1)
    supplies.update(manager, pack["id"], {"note": "Order more"})
    assert len(fired) == 2
    # Lowering the count in the edit form counts too.
    supplies.update(manager, pack["id"], {"count": 5})
    supplies.update(manager, pack["id"], {"count": 1})
    assert len(fired) == 3
    # No threshold, no event.
    supplies.adjust(manager, untracked["id"], -1)
    assert len(fired) == 3


def test_cigar_low_stock_keeps_its_fields(manager: VitolaManager, fired) -> None:
    humidor = manager.create("humidors", {"name": "Cabinet"})
    cigar = manager.create("cigars", {"brand": "Oliva", "line": "V", "low_stock_threshold": 1})
    purchase = manager.add_purchase({"cigar_id": cigar["id"], "quantity": 2}, [{"humidor_id": humidor["id"], "quantity": 2}])
    holding = next(h for h in manager.data["holdings"].values() if h["purchase_id"] == purchase["id"])
    manager.remove_sticks(holding["id"])
    assert fired[-1] == ("low_stock", {"cigar_id": cigar["id"], "cigar": "Oliva V", "remaining": 1, "threshold": 1})


async def test_sensor_and_event_entity(hass: HomeAssistant, manager) -> None:
    assert hass.states.get(SENSOR).state == "0"
    assert hass.states.get(SENSOR).attributes["supplies"] == []
    pack = _pack(manager, count=2, low_stock_threshold=2)
    butane = supplies.add(manager, {"name": "Butane", "kind": "butane", "count": 0, "low_stock_threshold": 0})
    supplies.add(manager, {"name": "Cedar", "kind": "cedar", "count": 9, "low_stock_threshold": 2})
    await hass.async_block_till_done()
    state = hass.states.get(SENSOR)
    assert state.state == "2"
    assert [s["name"] for s in state.attributes["supplies"]] == ["Butane", "Boveda 69 % 60 g"]
    assert state.attributes["supplies"][1] == {
        "supply_id": pack["id"],
        "name": "Boveda 69 % 60 g",
        "kind": "humidity_pack",
        "rh": 69,
        "size": "60 g",
        "count": 2,
        "unit": "packs",
        "threshold": 2,
    }

    supplies.adjust(manager, pack["id"], -1)
    await hass.async_block_till_done()
    event = hass.states.get("event.vitola_activity")
    assert event.attributes["event_type"] == "low_stock"
    assert (event.attributes["supply"], event.attributes["remaining"]) == ("Boveda 69 % 60 g", 1)

    supplies.remove(manager, butane["id"])
    await hass.async_block_till_done()
    assert hass.states.get(SENSOR).state == "1"


async def test_panel_commands(hass: HomeAssistant, hass_ws_client, manager) -> None:
    humidor = manager.create("humidors", {"name": "Cabinet", "humidification": "boveda_65"})
    ws = await hass_ws_client(hass)
    reply = await _call(ws, type="vitola/supplies/add", values={"name": "Boveda 65 %", "kind": "humidity_pack", "rh": 65, "count": 4})
    assert reply["success"], reply
    supply = reply["result"]

    reply = await _call(ws, type="vitola/supplies/add", values={"kind": "other"})
    assert not reply["success"]
    assert reply["error"]["translation_key"] == "invalid_value"

    data = (await _call(ws, type="vitola/data"))["result"]
    assert [s["id"] for s in data["supplies"]] == [supply["id"]]

    reply = await _call(ws, type="vitola/supplies/adjust", supply_id=supply["id"], delta=-1)
    assert reply["success"] and reply["result"]["count"] == 3
    reply = await _call(ws, type="vitola/supplies/update", supply_id=supply["id"], values={"low_stock_threshold": 1})
    assert reply["success"] and reply["result"]["low_stock_threshold"] == 1
    reply = await _call(ws, type="vitola/supplies/take", supply_id=supply["id"], quantity=2, humidor_id=humidor["id"])
    assert reply["success"] and reply["result"]["taken"] == 2
    assert manager.data["humidors"][humidor["id"]]["humidification_packs"] == 2

    reply = await _call(ws, type="vitola/supplies/take", supply_id="nope", quantity=1)
    assert not reply["success"]
    assert (reply["error"]["translation_key"], reply["error"]["translation_placeholders"]) == ("no_supply", {"id": "nope"})

    reply = await _call(ws, type="vitola/supplies/remove", supply_id=supply["id"])
    assert reply["success"]
    assert manager.data["supplies"] == {}


async def test_export_and_older_stores(
    hass: HomeAssistant, hass_client, hass_storage: dict[str, Any], loaded_entry, manager
) -> None:
    pack = _pack(manager, count=6, low_stock_threshold=2)
    humidor = manager.create("humidors", {"name": "Cabinet", "humidification": "boveda_69"})
    supplies.take(manager, pack["id"], 2, humidor["id"])

    http = await hass_client()
    archive = zipfile.ZipFile(io.BytesIO(await (await http.get("/api/vitola/export/zip-no-photos")).read()))
    snap = json.loads(archive.read("vitola.json"))
    assert snap["data"]["supplies"] == [manager.data["supplies"][pack["id"]]]
    assert snap["data"]["humidors"][0]["humidification_packs"] == 2

    # A store from 0.10.0 has no supplies and no humidification_packs: no migration, defaults on load.
    assert await hass.config_entries.async_unload(loaded_entry.entry_id)
    old_humidor = {k: v for k, v in manager.data["humidors"][humidor["id"]].items() if k != "humidification_packs"}
    hass_storage[STORAGE_KEY] = {
        "version": 1,
        "minor_version": STORAGE_MINOR_VERSION,
        "key": STORAGE_KEY,
        "data": {"humidors": {humidor["id"]: old_humidor}, "settings": {}}
        | {name: {} for name in ("places", "stores", "cigars", "purchases", "holdings", "reviews", "photos",
                                 "imports", "sessions", "wishlist", "counts", "gatherings", "guests")},
    }
    assert await hass.config_entries.async_setup(loaded_entry.entry_id)
    await hass.async_block_till_done()
    loaded = loaded_entry.runtime_data.manager
    assert loaded.data["supplies"] == {}
    assert loaded.data["humidors"][humidor["id"]]["humidification_packs"] is None
    assert hass.states.get(SENSOR).state == "0"
    assert hass_storage[STORAGE_KEY]["minor_version"] == STORAGE_MINOR_VERSION

