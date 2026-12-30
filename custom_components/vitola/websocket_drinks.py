"""Websocket commands for the household's drinks and the pairing guide (SPEC §13.3)."""

from __future__ import annotations

import voluptuous as vol

from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant, callback

from . import access, drinks
from .const import DOMAIN
from .manager import VitolaManager
from .messages import wire
from .pairings import KINDS
from .websocket_api import _with_manager


@callback
def async_register(hass: HomeAssistant) -> None:
    for handler in (ws_look_up, ws_answer, ws_update, ws_merge, ws_remove, ws_suggest):
        websocket_api.async_register_command(hass, handler)


@websocket_api.websocket_command(
    {vol.Required("type"): f"{DOMAIN}/drinks/look_up", vol.Required("name"): str}
)
@callback
@access.reads
@_with_manager
def ws_look_up(hass, connection, msg, manager: VitolaManager) -> None:
    """A typed drink's kind, and whether the form should ask for one."""
    connection.send_result(msg["id"], drinks.look_up(manager, msg["name"]))


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/drinks/answer",
        vol.Required("name"): vol.All(str, vol.Strip, vol.Length(min=1)),
        vol.Required("kind"): vol.Any(None, vol.In(list(KINDS))),
    }
)
@callback
@access.own
@_with_manager
def ws_answer(hass, connection, msg, manager: VitolaManager) -> None:
    """The form's "What kind of drink is it?". It comes with a smoke, so a read-only user may
    answer for a name nobody has used; a drink already on the household's list is not theirs."""
    if drinks.find(manager, msg["name"]) is not None:
        access.check_shared(manager, connection.user)
    connection.send_result(msg["id"], drinks.answer(manager, msg["name"], msg["kind"], connection.user.id))


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/drinks/update",
        vol.Required("drink_id"): str,
        vol.Required("values"): dict,
    }
)
@callback
@access.shared
@_with_manager
def ws_update(hass, connection, msg, manager: VitolaManager) -> None:
    """Rename a drink or set its kind."""
    connection.send_result(msg["id"], drinks.update(manager, msg["drink_id"], msg["values"]))


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/drinks/merge",
        vol.Required("source_id"): str,
        vol.Required("target_id"): str,
    }
)
@callback
@access.shared
@_with_manager
def ws_merge(hass, connection, msg, manager: VitolaManager) -> None:
    connection.send_result(msg["id"], drinks.merge(manager, msg["source_id"], msg["target_id"]))


@websocket_api.websocket_command(
    {vol.Required("type"): f"{DOMAIN}/drinks/remove", vol.Required("drink_id"): str}
)
@callback
@access.shared
@_with_manager
def ws_remove(hass, connection, msg, manager: VitolaManager) -> None:
    drinks.remove(manager, msg["drink_id"])
    connection.send_result(msg["id"])


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/pairing/suggest",
        vol.Required("cigar_id"): str,
        vol.Optional("alcohol"): bool,
    }
)
@callback
@access.reads
@_with_manager
def ws_suggest(hass, connection, msg, manager: VitolaManager) -> None:
    """What goes with a cigar, the caller's own smokes first."""
    connection.send_result(
        msg["id"],
        wire(
            drinks.suggest(
                manager, msg["cigar_id"], user_id=connection.user.id, alcohol=msg.get("alcohol")
            )
        ),
    )
