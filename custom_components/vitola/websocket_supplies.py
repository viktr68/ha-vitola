"""Websocket commands for the Supplies screen and the humidor form's pack offer (SPEC §4d)."""

from __future__ import annotations

import voluptuous as vol

from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant, callback

from . import access, supplies
from .const import DOMAIN
from .manager import VitolaManager
from .websocket_api import _with_manager


@callback
def async_register(hass: HomeAssistant) -> None:
    for handler in (ws_add, ws_update, ws_remove, ws_adjust, ws_take):
        websocket_api.async_register_command(hass, handler)


@websocket_api.websocket_command(
    {vol.Required("type"): f"{DOMAIN}/supplies/add", vol.Required("values"): dict}
)
@callback
@access.shared
@_with_manager
def ws_add(hass, connection, msg, manager: VitolaManager) -> None:
    connection.send_result(msg["id"], supplies.add(manager, msg["values"], connection.user.id))


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/supplies/update",
        vol.Required("supply_id"): str,
        vol.Required("values"): dict,
    }
)
@callback
@access.shared
@_with_manager
def ws_update(hass, connection, msg, manager: VitolaManager) -> None:
    connection.send_result(msg["id"], supplies.update(manager, msg["supply_id"], msg["values"]))


@websocket_api.websocket_command(
    {vol.Required("type"): f"{DOMAIN}/supplies/remove", vol.Required("supply_id"): str}
)
@callback
@access.shared
@_with_manager
def ws_remove(hass, connection, msg, manager: VitolaManager) -> None:
    supplies.remove(manager, msg["supply_id"])
    connection.send_result(msg["id"])


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/supplies/adjust",
        vol.Required("supply_id"): str,
        vol.Required("delta"): vol.All(vol.Coerce(int), vol.Range(min=-1000, max=1000)),
    }
)
@callback
@access.shared
@_with_manager
def ws_adjust(hass, connection, msg, manager: VitolaManager) -> None:
    """The − and + on a row."""
    connection.send_result(msg["id"], supplies.adjust(manager, msg["supply_id"], msg["delta"]))


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/supplies/take",
        vol.Required("supply_id"): str,
        vol.Required("quantity"): vol.All(vol.Coerce(int), vol.Range(min=1, max=1000)),
        vol.Optional("humidor_id"): str,
    }
)
@callback
@access.shared
@_with_manager
def ws_take(hass, connection, msg, manager: VitolaManager) -> None:
    """Packs taken for a humidor's change; the humidor remembers how many."""
    connection.send_result(
        msg["id"],
        supplies.take(manager, msg["supply_id"], msg["quantity"], msg.get("humidor_id")),
    )
