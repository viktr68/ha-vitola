"""Pausing and resuming a humidor's alert from the panel (SPEC §13.2)."""

from __future__ import annotations

import voluptuous as vol

from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import config_validation as cv

from . import access, pauses, pausing
from .const import DOMAIN
from .manager import VitolaManager
from .websocket_api import _with_manager


@callback
def async_register(hass: HomeAssistant) -> None:
    for handler in (ws_pause, ws_resume):
        websocket_api.async_register_command(hass, handler)


_LENGTH = vol.All(vol.Coerce(float), vol.Range(min=0))


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/humidors/pause",
        vol.Required("humidor_id"): str,
        vol.Exclusive("hours", "length"): _LENGTH,
        vol.Exclusive("days", "length"): _LENGTH,
        vol.Exclusive("until", "length"): cv.datetime,
        vol.Optional("reason", default=pauses.OTHER): vol.In(pauses.REASONS),
    }
)
@callback
@access.shared
@_with_manager
def ws_pause(hass, connection, msg, manager: VitolaManager) -> None:
    result = pausing.pause(
        manager,
        msg["humidor_id"],
        reason=msg["reason"],
        hours=msg.get("hours"),
        days=msg.get("days"),
        until=msg.get("until"),
    )
    connection.send_result(msg["id"], result)


@websocket_api.websocket_command(
    {vol.Required("type"): f"{DOMAIN}/humidors/resume", vol.Required("humidor_id"): str}
)
@callback
@access.shared
@_with_manager
def ws_resume(hass, connection, msg, manager: VitolaManager) -> None:
    connection.send_result(msg["id"], pausing.resume(manager, msg["humidor_id"]))
