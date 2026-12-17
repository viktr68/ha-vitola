"""Websocket commands for stock counts (SPEC §4b). Any HA user may call them (Q2)."""

from __future__ import annotations

import voluptuous as vol

from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant, callback

from . import stockcount
from . import access
from .const import DOMAIN
from .manager import VitolaManager
from .websocket_api import _with_manager

_OPT_STR = vol.Any(None, str)

_PART = vol.Schema(
    {
        vol.Required("action"): vol.In(stockcount.FEWER_ACTIONS + stockcount.MORE_ACTIONS),
        vol.Required("quantity"): vol.All(vol.Coerce(int), vol.Range(min=1)),
        vol.Optional("on"): _OPT_STR,
        vol.Optional("to"): _OPT_STR,
        vol.Optional("reason"): vol.Any(None, vol.In(stockcount.WRITE_OFF_REASONS)),
        vol.Optional("humidor_id"): _OPT_STR,
        vol.Optional("shelf"): _OPT_STR,
        vol.Optional("compartment"): _OPT_STR,
        vol.Optional("holding_id"): _OPT_STR,
        vol.Optional("purchase_id"): _OPT_STR,
        vol.Optional("from"): vol.Any(None, vol.In(stockcount.TAKE_BACK)),
    }
)


@callback
def async_register(hass: HomeAssistant) -> None:
    for handler in (
        ws_count_start,
        ws_count_get,
        ws_count_set,
        ws_count_add_row,
        ws_count_remove_row,
        ws_count_refresh,
        ws_count_discard,
        ws_count_apply,
        ws_count_undo,
    ):
        websocket_api.async_register_command(hass, handler)


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/count/start",
        vol.Required("humidor_id"): str,
        vol.Optional("shelf"): _OPT_STR,
    }
)
@callback
@access.shared
@_with_manager
def ws_count_start(hass, connection, msg, manager: VitolaManager) -> None:
    """Open a count of a humidor or one shelf. Changes no stock."""
    count = stockcount.start(manager, msg["humidor_id"], msg.get("shelf"), connection.user.id)
    connection.send_result(msg["id"], stockcount.view(manager, count["id"]))


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/count/get", vol.Required("count_id"): str})
@callback
@access.reads
@_with_manager
def ws_count_get(hass, connection, msg, manager: VitolaManager) -> None:
    """A count, with the rows whose stock changed since they were taken."""
    connection.send_result(msg["id"], stockcount.view(manager, msg["count_id"]))


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/count/set",
        vol.Required("count_id"): str,
        vol.Optional("rows", default=list): [
            {
                vol.Required("id"): str,
                vol.Optional("counted"): vol.Any(None, vol.All(vol.Coerce(int), vol.Range(min=0))),
                vol.Optional("resolutions"): [_PART],
            }
        ],
        vol.Optional("step"): vol.All(vol.Coerce(int), vol.Range(min=0)),
    }
)
@callback
@access.shared
@_with_manager
def ws_count_set(hass, connection, msg, manager: VitolaManager) -> None:
    """Save counted numbers and reasons for some rows."""
    stockcount.set_rows(manager, msg["count_id"], msg["rows"], msg.get("step"))
    connection.send_result(msg["id"], stockcount.view(manager, msg["count_id"]))


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/count/add_row",
        vol.Required("count_id"): str,
        vol.Optional("shelf"): _OPT_STR,
        vol.Optional("compartment"): _OPT_STR,
        vol.Required("cigar_id"): str,
        vol.Required("counted"): vol.All(vol.Coerce(int), vol.Range(min=0)),
    }
)
@callback
@access.shared
@_with_manager
def ws_count_add_row(hass, connection, msg, manager: VitolaManager) -> None:
    """A found cigar at a spot."""
    stockcount.add_row(
        manager, msg["count_id"], msg.get("shelf"), msg.get("compartment"), msg["cigar_id"], msg["counted"]
    )
    connection.send_result(msg["id"], stockcount.view(manager, msg["count_id"]))


@websocket_api.websocket_command(
    {vol.Required("type"): f"{DOMAIN}/count/remove_row", vol.Required("count_id"): str, vol.Required("row_id"): str}
)
@callback
@access.shared
@_with_manager
def ws_count_remove_row(hass, connection, msg, manager: VitolaManager) -> None:
    stockcount.remove_row(manager, msg["count_id"], msg["row_id"])
    connection.send_result(msg["id"], stockcount.view(manager, msg["count_id"]))


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/count/refresh", vol.Required("count_id"): str})
@callback
@access.shared
@_with_manager
def ws_count_refresh(hass, connection, msg, manager: VitolaManager) -> None:
    """Take the new numbers of changed rows and ask for them again."""
    stockcount.refresh(manager, msg["count_id"])
    connection.send_result(msg["id"], stockcount.view(manager, msg["count_id"]))


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/count/discard", vol.Required("count_id"): str})
@callback
@access.shared
@_with_manager
def ws_count_discard(hass, connection, msg, manager: VitolaManager) -> None:
    stockcount.discard(manager, msg["count_id"])
    connection.send_result(msg["id"])


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/count/apply", vol.Required("count_id"): str})
@callback
@access.shared
@_with_manager
def ws_count_apply(hass, connection, msg, manager: VitolaManager) -> None:
    """Make stock match the count, all or nothing."""
    count = stockcount.apply(manager, msg["count_id"], connection.user.id, connection.user.name)
    connection.send_result(msg["id"], count)


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/count/undo", vol.Required("count_id"): str})
@callback
@access.shared
@_with_manager
def ws_count_undo(hass, connection, msg, manager: VitolaManager) -> None:
    """Put back what the most recent count changed, unless it changed since."""
    connection.send_result(msg["id"], stockcount.undo(manager, msg["count_id"]))
