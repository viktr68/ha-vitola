"""Websocket commands for palate profiles (SPEC §9h). Read-only."""

from __future__ import annotations

import voluptuous as vol

from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant, callback

from . import access, palate, stats
from .const import DOMAIN
from .manager import VitolaManager, not_found
from .websocket_api import _with_manager


@callback
def async_register(hass: HomeAssistant) -> None:
    for handler in (ws_palate, ws_palate_cigars):
        websocket_api.async_register_command(hass, handler)


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/palate",
        vol.Optional("period", default="12m"): vol.In(stats.PERIODS),
    }
)
@callback
@access.reads
@_with_manager
def ws_palate(hass, connection, msg, manager: VitolaManager) -> None:
    """Your palate: the caller's reviews in the period, weighted by liking."""
    connection.send_result(
        msg["id"],
        {
            "groups": palate.GROUPS,
            "profile": palate.user_profile(manager.data, connection.user.id, period=msg["period"]),
        },
    )


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/palate/cigars",
        vol.Required("cigar_ids"): vol.All([str], vol.Length(min=1, max=2)),
        vol.Optional("mine", default=False): bool,
    }
)
@callback
@access.reads
@_with_manager
def ws_palate_cigars(hass, connection, msg, manager: VitolaManager) -> None:
    """One or two cigars' profiles (everyone's reviews, or only the caller's)."""
    user_id = connection.user.id if msg["mine"] else None
    out = {}
    for cigar_id in msg["cigar_ids"]:
        if cigar_id not in manager.data["cigars"]:
            raise not_found("cigars", cigar_id)
        out[cigar_id] = palate.cigar_profile(manager.data, cigar_id, user_id)
    connection.send_result(msg["id"], {"groups": palate.GROUPS, "cigars": out})
