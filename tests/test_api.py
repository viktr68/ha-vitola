"""Websocket commands and actions."""

from __future__ import annotations

import pytest

from homeassistant.core import HomeAssistant
from homeassistant.exceptions import ServiceValidationError

from custom_components.vitola.const import DOMAIN


async def _ws(client, **msg):
    await client.send_json_auto_id(msg)
    return await client.receive_json()


async def test_panel_flow_over_websocket(hass: HomeAssistant, hass_ws_client, loaded_entry) -> None:
    client = await hass_ws_client(hass)

    sub = await _ws(client, type="vitola/subscribe")
    assert sub["success"]

    msg = await _ws(
        client,
        type="vitola/create",
        record_type="humidor",
        values={"name": "Cabinet", "shelves": ["Upper"], "compartments": {"Upper": ["Left"]}},
    )
    # The subscription event can arrive before the result.
    if msg["type"] == "event":
        event, msg = msg, await client.receive_json()
    else:
        event = await client.receive_json()
    assert msg["success"], msg
    humidor = msg["result"]
    assert event["event"] == {"kind": "created", "collection": "humidors", "id": humidor["id"]}

    async def call(**body):
        while True:
            reply = await _ws(client, **body) if body else await client.receive_json()
            body = {}
            if reply["type"] == "result":
                return reply

    reply = await call(
        type="vitola/add_purchase",
        purchase={"cigar_id": "x", "quantity": 3, "packaging": "pack"},
        placements=[{"humidor_id": humidor["id"], "shelf": "Upper", "quantity": 3}],
        new_cigar={"brand": "Oliva", "line": "Serie V"},
    )
    assert reply["success"], reply

    reply = await call(type="vitola/data")
    data = reply["result"]
    assert len(data["cigars"]) == 1
    assert data["holdings"][0]["quantity"] == 3
    assert len(data["places"]) == 2

    reply = await call(type="vitola/remove", holding_id=data["holdings"][0]["id"])
    assert reply["result"]["remaining"] == 2

    reply = await call(
        type="vitola/move",
        holding_id=data["holdings"][0]["id"],
        humidor_id=humidor["id"],
        shelf="Upper",
        compartment="Left",
        quantity=1,
    )
    assert reply["success"], reply
    assert reply["result"]["compartment"] == "Left"

    reply = await call(type="vitola/delete", record_type="humidor", record_id=humidor["id"])
    assert not reply["success"]
    assert reply["error"]["code"] == "in_use"

    reply = await call(type="vitola/update", record_type="humidor", record_id="nope", values={})
    assert reply["error"]["code"] == "not_found"


async def test_services(hass: HomeAssistant, loaded_entry) -> None:
    manager = loaded_entry.runtime_data.manager
    humidor = manager.create("humidors", {"name": "Cabinet"})
    other = manager.create("humidors", {"name": "Desk"})
    cigar = manager.create("cigars", {"brand": "My Father", "line": "Le Bijou 1922"})

    result = await hass.services.async_call(
        DOMAIN,
        "add_purchase",
        {
            "cigar_id": cigar["id"],
            "quantity": 4,
            "humidor_id": humidor["id"],
            "received_on": "2026-12-01",
        },
        blocking=True,
        return_response=True,
    )
    assert result["cigar"] == "My Father Le Bijou 1922"
    purchase = manager.data["purchases"][result["purchase_id"]]
    assert purchase["received_on"] == "2026-12-01"

    holding_id = next(iter(manager.data["holdings"]))
    result = await hass.services.async_call(
        DOMAIN,
        "move",
        {"holding_id": holding_id, "humidor_id": other["id"], "quantity": 1},
        blocking=True,
        return_response=True,
    )
    assert manager.humidor_sticks(other["id"]) == 1

    result = await hass.services.async_call(
        DOMAIN,
        "smoke",
        {"cigar_id": cigar["id"], "humidor_id": other["id"]},
        blocking=True,
        return_response=True,
    )
    assert result["remaining"] == 3
    assert manager.humidor_sticks(other["id"]) == 0

    with pytest.raises(ServiceValidationError, match="No My Father Le Bijou 1922 in stock"):
        await hass.services.async_call(
            DOMAIN,
            "smoke",
            {"cigar_id": cigar["id"], "humidor_id": other["id"]},
            blocking=True,
            return_response=True,
        )
