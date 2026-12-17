"""Websocket command for Your year (SPEC §9i). Read-only; the viewer's own smokes."""

from __future__ import annotations

import voluptuous as vol

from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant, callback

from . import access, year
from .const import DOMAIN
from .manager import VitolaManager
from .websocket_api import _with_manager


def async_register(hass: HomeAssistant) -> None:
    websocket_api.async_register_command(hass, ws_year)


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/year",
        vol.Optional("year"): vol.Any(None, vol.All(vol.Coerce(int), vol.Range(min=1900, max=2999))),
    }
)
@callback
@access.reads
@_with_manager
def ws_year(hass, connection, msg, manager: VitolaManager) -> None:
    """One calendar year of the signed-in user's smokes."""
    connection.send_result(
        msg["id"],
        year.compute(
            manager.data,
            user_id=connection.user.id,
            year=msg.get("year"),
            score_scale=int(manager.settings["score_scale"]),
        ),
    )
