"""Climate history on an install without the recorder (SPEC §5a): it says so, nothing fails."""

from __future__ import annotations

from homeassistant.core import HomeAssistant
from homeassistant.helpers import entity_registry as er

from custom_components.vitola.const import DOMAIN


async def test_no_recorder(hass: HomeAssistant, hass_ws_client, loaded_entry) -> None:
    assert "recorder" not in hass.config.components
    manager = loaded_entry.runtime_data.manager
    humidor = manager.create("humidors", {"name": "Cabinet", "humidity_entity": "sensor.cabinet_humidity"})
    hass.states.async_set("sensor.cabinet_humidity", "68", {"unit_of_measurement": "%"})
    await hass.async_block_till_done()
    client = await hass_ws_client(hass)

    await client.send_json_auto_id({"type": "vitola/climate/history", "humidor_id": humidor["id"], "period": "24h"})
    reply = await client.receive_json()
    assert reply["success"], reply
    assert reply["result"]["status"] == "no_recorder"
    assert reply["result"]["humidity"] is None

    manager.add_purchase(
        {"cigar_id": "x", "quantity": 1, "packaging": "single"},
        placements=[{"humidor_id": humidor["id"], "quantity": 1}],
        new_cigar={"brand": "Oliva"},
    )
    cigar_id = next(iter(manager.data["cigars"]))
    await client.send_json_auto_id({"type": "vitola/climate/purchases", "cigar_id": cigar_id})
    reply = await client.receive_json()
    assert reply["result"] == {"status": "no_recorder", "purchases": []}

    entity_id = er.async_get(hass).async_get_entity_id("sensor", DOMAIN, f"{humidor['id']}_humidity_in_range")
    assert entity_id
    assert hass.states.get(entity_id).state == "unavailable"
