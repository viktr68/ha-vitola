"""Websocket commands for the wishlist screen (SPEC §9e)."""

from __future__ import annotations

import voluptuous as vol

from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant, callback

from . import wishlist
from . import access
from .const import DOMAIN
from .manager import VitolaError, VitolaManager
from .websocket_api import _with_manager


@callback
def async_register(hass: HomeAssistant) -> None:
    for handler in (ws_add, ws_update, ws_remove, ws_restore):
        websocket_api.async_register_command(hass, handler)


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/wishlist/add",
        vol.Optional("cigar_id"): str,
        vol.Optional("new_cigar"): dict,
        vol.Optional("values", default=dict): dict,
    }
)
@callback
@access.shared
@_with_manager
def ws_add(hass, connection, msg, manager: VitolaManager) -> None:
    """Put a cigar (existing or new) on the list; one entry per cigar."""
    if ("cigar_id" in msg) == ("new_cigar" in msg):
        raise VitolaError("invalid", "give_cigar")
    entry, created = wishlist.add(
        manager,
        msg.get("cigar_id"),
        msg["values"],
        new_cigar=msg.get("new_cigar"),
        user_id=connection.user.id,
    )
    connection.send_result(msg["id"], {"entry": entry, "created": created})


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/wishlist/update",
        vol.Required("entry_id"): str,
        vol.Required("values"): dict,
    }
)
@callback
@access.shared
@_with_manager
def ws_update(hass, connection, msg, manager: VitolaManager) -> None:
    connection.send_result(msg["id"], wishlist.update(manager, msg["entry_id"], msg["values"]))


@websocket_api.websocket_command(
    {vol.Required("type"): f"{DOMAIN}/wishlist/remove", vol.Required("entry_id"): str}
)
@callback
@access.shared
@_with_manager
def ws_remove(hass, connection, msg, manager: VitolaManager) -> None:
    wishlist.remove(manager, msg["entry_id"])
    connection.send_result(msg["id"])


@websocket_api.websocket_command(
    {vol.Required("type"): f"{DOMAIN}/wishlist/restore", vol.Required("entry_id"): str}
)
@callback
@access.shared
@_with_manager
def ws_restore(hass, connection, msg, manager: VitolaManager) -> None:
    """Put a bought entry back on the list."""
    connection.send_result(msg["id"], wishlist.restore(manager, msg["entry_id"]))
