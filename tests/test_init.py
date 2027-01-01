"""Setup, panel and websocket tests."""

from __future__ import annotations

import json
from pathlib import Path

from homeassistant.components.frontend import DATA_EXTRA_MODULE_URL, DATA_PANELS
from homeassistant.config_entries import ConfigEntryState
from homeassistant.core import HomeAssistant

from custom_components.vitola.const import PANEL_URL_PATH

MANIFEST = json.loads(
    (Path(__file__).parents[1] / "custom_components/vitola/manifest.json").read_text()
)


async def test_setup_registers_panel(hass: HomeAssistant, loaded_entry) -> None:
    assert loaded_entry.state is ConfigEntryState.LOADED
    panel = hass.data[DATA_PANELS][PANEL_URL_PATH]
    assert panel.sidebar_title == "Vitola"
    assert panel.sidebar_icon == "mdi:cigar"
    assert panel.require_admin is False
    module_url = panel.config["_panel_custom"]["module_url"]
    assert module_url.startswith("/vitola_static/vitola-panel.js?v=")
    assert len(module_url.split("?v=")[1]) == 12


def _card_urls(hass: HomeAssistant) -> list[str]:
    return [u for u in hass.data[DATA_EXTRA_MODULE_URL].urls if "vitola-card.js" in u]


async def test_setup_adds_card_to_dashboards(hass: HomeAssistant, loaded_entry) -> None:
    (url,) = _card_urls(hass)
    assert url.startswith("/vitola_static/vitola-card.js?v=")
    assert len(url.split("?v=")[1]) == 12


async def test_leaf_strips_are_served(hass: HomeAssistant, loaded_entry, hass_client_no_auth) -> None:
    """The cigar drawing's pictures load like the panel's own files (SPEC §9l)."""
    client = await hass_client_no_auth()
    response = await client.get("/vitola_static/leaf/colorado-maduro.webp")
    assert response.status == 200
    body = await response.read()
    assert body[:4] == b"RIFF" and body[8:12] == b"WEBP"


async def test_unload_removes_panel(hass: HomeAssistant, loaded_entry) -> None:
    assert await hass.config_entries.async_unload(loaded_entry.entry_id)
    await hass.async_block_till_done()
    assert loaded_entry.state is ConfigEntryState.NOT_LOADED
    assert PANEL_URL_PATH not in hass.data[DATA_PANELS]
    assert _card_urls(hass) == []

    # And it comes back on reload.
    assert await hass.config_entries.async_setup(loaded_entry.entry_id)
    await hass.async_block_till_done()
    assert PANEL_URL_PATH in hass.data[DATA_PANELS]
    assert len(_card_urls(hass)) == 1


async def test_ws_info(hass: HomeAssistant, hass_ws_client, loaded_entry) -> None:
    client = await hass_ws_client(hass)
    await client.send_json_auto_id({"type": "vitola/info"})
    msg = await client.receive_json()
    assert msg["success"]
    assert msg["result"]["version"] == MANIFEST["version"]
    assert msg["result"]["counts"]["places"] == 2
    assert msg["result"]["counts"]["cigars"] == 0


async def test_ws_info_works_for_non_admin(
    hass: HomeAssistant, hass_ws_client, hass_read_only_access_token, loaded_entry
) -> None:
    client = await hass_ws_client(hass, hass_read_only_access_token)
    await client.send_json_auto_id({"type": "vitola/info"})
    msg = await client.receive_json()
    assert msg["success"]


async def test_ws_info_when_not_loaded(
    hass: HomeAssistant, hass_ws_client, loaded_entry
) -> None:
    await hass.config_entries.async_unload(loaded_entry.entry_id)
    await hass.async_block_till_done()
    client = await hass_ws_client(hass)
    await client.send_json_auto_id({"type": "vitola/info"})
    msg = await client.receive_json()
    assert not msg["success"]
    assert msg["error"]["code"] == "not_loaded"
