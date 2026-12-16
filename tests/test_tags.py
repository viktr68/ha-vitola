"""HA tags linked to Vitola targets (SPEC §9f)."""

from __future__ import annotations

import json
from pathlib import Path

import pytest
from pytest_homeassistant_custom_component.common import MockConfigEntry, async_mock_service

from homeassistant.core import HomeAssistant
from homeassistant.helpers import device_registry as dr, entity_registry as er
from homeassistant.setup import async_setup_component

from custom_components.vitola import tags
from custom_components.vitola.const import DOMAIN
from custom_components.vitola.manager import VitolaError

MANIFEST = Path(__file__).parents[1] / "custom_components" / "vitola" / "manifest.json"


def _event_state(hass: HomeAssistant, entry):
    entity_id = er.async_get(hass).async_get_entity_id("event", DOMAIN, f"{entry.entry_id}_activity")
    return hass.states.get(entity_id)


def _stock(manager):
    humidor = manager.create("humidors", {"name": "Cabinet", "shelves": ["Upper", "Lower"]})
    cigar = manager.create("cigars", {"brand": "Oliva", "line": "Serie V"})
    purchase = manager.add_purchase(
        {"cigar_id": cigar["id"], "quantity": 2, "packaging": "box"},
        [{"humidor_id": humidor["id"], "shelf": "Upper", "quantity": 2}],
    )
    return humidor, cigar, purchase


def test_tag_is_not_a_dependency() -> None:
    manifest = json.loads(MANIFEST.read_text())
    assert "tag" not in manifest.get("dependencies", [])
    assert "tag" not in manifest.get("after_dependencies", [])


async def test_loads_without_tag(hass: HomeAssistant, loaded_entry) -> None:
    """Vitola sets up with no tag integration, and a scan event still reaches it."""
    assert "tag" not in hass.config.components
    manager = loaded_entry.runtime_data.manager
    humidor, _, _ = _stock(manager)
    tags.set_link(manager, "abc", {"target": "humidor", "humidor_id": humidor["id"]})
    hass.bus.async_fire("tag_scanned", {"tag_id": "abc", "name": "Cabinet tag", "device_id": None})
    await hass.async_block_till_done()
    state = _event_state(hass, loaded_entry)
    assert state.attributes["event_type"] == "tag_scanned"
    assert state.attributes["path"] == f"/vitola/humidors/{humidor['id']}"
    assert state.attributes["name"] == "Cabinet"
    assert state.attributes["found"] is True
    assert state.attributes["tag_name"] == "Cabinet tag"


async def test_targets_and_paths(hass: HomeAssistant, loaded_entry) -> None:
    manager = loaded_entry.runtime_data.manager
    humidor, cigar, purchase = _stock(manager)
    manager.update("humidors", humidor["id"], {"shelves": ["Upper", "Lower", "Top drawer"]})

    shelf = tags.describe(manager, {"target": "shelf", "humidor_id": humidor["id"], "shelf": "Top drawer"})
    assert shelf == {
        "path": f"/vitola/humidors/{humidor['id']}/shelf/Top%20drawer",
        "name": "Cabinet · Top drawer",
        "found": True,
    }
    assert tags.describe(manager, {"target": "cigar", "cigar_id": cigar["id"]})["path"] == f"/vitola/cigar/{cigar['id']}"
    box = tags.describe(manager, {"target": "box", "purchase_id": purchase["id"]})
    assert box["path"] == f"/vitola/box/{purchase['id']}"
    assert box["name"] == "Oliva Serie V"

    with pytest.raises(VitolaError):
        tags.set_link(manager, "t", {"target": "shelf", "humidor_id": humidor["id"], "shelf": "Nope"})
    with pytest.raises(VitolaError):
        tags.set_link(manager, "t", {"target": "cigar", "cigar_id": "missing"})
    with pytest.raises(VitolaError):
        tags.set_link(manager, " ", {"target": "humidor", "humidor_id": humidor["id"]})


async def test_unlinked_tag_fires_nothing(hass: HomeAssistant, loaded_entry) -> None:
    before = _event_state(hass, loaded_entry).state
    hass.bus.async_fire("tag_scanned", {"tag_id": "someone-elses", "device_id": None})
    await hass.async_block_till_done()
    assert _event_state(hass, loaded_entry).state == before


async def test_gone_target_still_fires(hass: HomeAssistant, loaded_entry) -> None:
    manager = loaded_entry.runtime_data.manager
    humidor, _, _ = _stock(manager)
    tags.set_link(manager, "shelf-tag", {"target": "shelf", "humidor_id": humidor["id"], "shelf": "Lower"})
    manager.update("humidors", humidor["id"], {"shelves": ["Upper", "Bottom"]})
    hass.bus.async_fire("tag_scanned", {"tag_id": "shelf-tag", "device_id": None})
    await hass.async_block_till_done()
    state = _event_state(hass, loaded_entry)
    assert state.attributes["found"] is False
    assert state.attributes["shelf"] == "Lower"


async def test_notifies_the_scanning_phone(hass: HomeAssistant, loaded_entry) -> None:
    manager = loaded_entry.runtime_data.manager
    _, cigar, purchase = _stock(manager)
    phone_entry = MockConfigEntry(domain="mobile_app", data={"device_name": "Test Phone"})
    phone_entry.add_to_hass(hass)
    phone = dr.async_get(hass).async_get_or_create(
        config_entry_id=phone_entry.entry_id, identifiers={("mobile_app", "webhook-1")}, name="Test Phone"
    )
    calls = async_mock_service(hass, "notify", "mobile_app_test_phone")

    tags.set_link(manager, "box-tag", {"target": "box", "purchase_id": purchase["id"]})
    hass.bus.async_fire("tag_scanned", {"tag_id": "box-tag", "device_id": phone.id})
    await hass.async_block_till_done()
    assert len(calls) == 1
    path = f"/vitola/box/{purchase['id']}"
    assert calls[0].data["data"] == {"url": path, "clickAction": path}
    assert "Oliva Serie V" in calls[0].data["message"]

    # Turned off per link: the event fires, no notification.
    tags.set_link(manager, "cigar-tag", {"target": "cigar", "cigar_id": cigar["id"]}, open_on_phone=False)
    hass.bus.async_fire("tag_scanned", {"tag_id": "cigar-tag", "device_id": phone.id})
    await hass.async_block_till_done()
    assert len(calls) == 1
    assert _event_state(hass, loaded_entry).attributes["target"] == "cigar"

    # A deleted target: no notification to a page that would say it's gone.
    manager.delete("purchases", purchase["id"])
    hass.bus.async_fire("tag_scanned", {"tag_id": "box-tag", "device_id": phone.id})
    await hass.async_block_till_done()
    assert len(calls) == 1

    # A scan from something that isn't a companion-app phone: event only.
    hass.bus.async_fire("tag_scanned", {"tag_id": "cigar-tag", "device_id": "not-a-device"})
    await hass.async_block_till_done()


async def test_with_the_tag_integration(hass: HomeAssistant, loaded_entry) -> None:
    """With HA's tag integration loaded, a real scan reaches Vitola."""
    assert await async_setup_component(hass, "tag", {})
    from homeassistant.components.tag import async_scan_tag  # noqa: PLC0415

    manager = loaded_entry.runtime_data.manager
    humidor, _, _ = _stock(manager)
    tags.set_link(manager, "real-tag", {"target": "shelf", "humidor_id": humidor["id"], "shelf": "Upper"})
    await async_scan_tag(hass, "real-tag", None)
    await hass.async_block_till_done()
    state = _event_state(hass, loaded_entry)
    assert state.attributes["event_type"] == "tag_scanned"
    assert state.attributes["shelf"] == "Upper"


async def test_tag_link_over_websocket(hass: HomeAssistant, hass_ws_client, loaded_entry) -> None:
    manager = loaded_entry.runtime_data.manager
    humidor, _, _ = _stock(manager)
    client = await hass_ws_client(hass)

    await client.send_json_auto_id(
        {"type": "vitola/tag_link", "tag_id": "abc", "target": {"target": "humidor", "humidor_id": humidor["id"]}}
    )
    msg = await client.receive_json()
    assert msg["success"], msg
    assert msg["result"] == {"abc": {"target": "humidor", "humidor_id": humidor["id"], "open_on_phone": True}}

    await client.send_json_auto_id({"type": "vitola/data"})
    msg = await client.receive_json()
    assert msg["result"]["settings"]["tag_links"]["abc"]["humidor_id"] == humidor["id"]

    # Plain settings can't write tag links.
    await client.send_json_auto_id({"type": "vitola/settings", "values": {"tag_links": {}}})
    msg = await client.receive_json()
    assert not msg["success"]

    await client.send_json_auto_id(
        {"type": "vitola/tag_link", "tag_id": "abc", "target": {"target": "shelf", "humidor_id": humidor["id"], "shelf": "x"}}
    )
    msg = await client.receive_json()
    assert not msg["success"]

    await client.send_json_auto_id({"type": "vitola/tag_link", "tag_id": "abc", "target": None})
    msg = await client.receive_json()
    assert msg["result"] == {}


async def test_links_survive_a_reload(hass: HomeAssistant, loaded_entry) -> None:
    manager = loaded_entry.runtime_data.manager
    _, cigar, _ = _stock(manager)
    tags.set_link(manager, "abc", {"target": "cigar", "cigar_id": cigar["id"]})
    assert await hass.config_entries.async_reload(loaded_entry.entry_id)
    await hass.async_block_till_done()
    manager = loaded_entry.runtime_data.manager
    assert tags.links(manager)["abc"]["cigar_id"] == cigar["id"]
    hass.bus.async_fire("tag_scanned", {"tag_id": "abc"})
    await hass.async_block_till_done()
    assert _event_state(hass, loaded_entry).attributes["cigar_id"] == cigar["id"]
