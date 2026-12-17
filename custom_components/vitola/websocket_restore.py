"""Websocket commands for restoring from a Vitola zip (SPEC §8a).

Like export and import, any HA user may use them (no admin), and a restore
only ever goes into an install with no records.
"""

from __future__ import annotations

import voluptuous as vol

from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant, callback

from . import importer, restore
from . import access
from .const import DOMAIN
from .manager import VitolaManager
from .messages import send_error, wire
from .websocket_api import _with_manager, _with_manager_async


def async_register(hass: HomeAssistant) -> None:
    for handler in (ws_status, ws_start, ws_preview, ws_apply, ws_cancel):
        websocket_api.async_register_command(hass, handler)


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/restore/status"})
@callback
@access.reads
@_with_manager
def ws_status(hass, connection, msg, manager: VitolaManager) -> None:
    """Whether a restore can go in, why not, and the last restore."""
    connection.send_result(msg["id"], wire(restore.status(manager)))


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/restore/start"})
@websocket_api.async_response
@access.shared
@_with_manager_async
async def ws_start(hass, connection, msg, manager: VitolaManager) -> None:
    """Open a staging folder; the zip goes to /api/vitola/import/<session>."""
    if reasons := restore.not_empty(manager):
        send_error(connection, msg["id"], "in_use", restore.not_empty_message(reasons))
        return
    session = await hass.async_add_executor_job(restore.start_session, manager)
    connection.send_result(msg["id"], {"session": session})


@websocket_api.websocket_command(
    {vol.Required("type"): f"{DOMAIN}/restore/preview", vol.Required("session"): str}
)
@websocket_api.async_response
@access.shared
@_with_manager_async
async def ws_preview(hass, connection, msg, manager: VitolaManager) -> None:
    """Check the zip in full and say what a restore would do. Writes nothing."""
    connection.send_result(msg["id"], wire(await restore.async_preview(hass, manager, msg["session"])))


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/restore/apply",
        vol.Required("session"): str,
        # Users of the old box whose records become the caller's.
        vol.Optional("mine", default=list): [str],
    }
)
@websocket_api.async_response
@access.shared
@_with_manager_async
async def ws_apply(hass, connection, msg, manager: VitolaManager) -> None:
    """Restore, all or nothing."""
    user = connection.user
    info = await restore.async_apply(
        hass, manager, msg["session"], mine=msg["mine"], user_id=user.id if user else None
    )
    connection.send_result(msg["id"], info)


@websocket_api.websocket_command(
    {vol.Required("type"): f"{DOMAIN}/restore/cancel", vol.Required("session"): str}
)
@websocket_api.async_response
@access.shared
@_with_manager_async
async def ws_cancel(hass, connection, msg, manager: VitolaManager) -> None:
    """Throw an upload away."""
    importer.staging_dir(manager, msg["session"])  # checks the id
    await hass.async_add_executor_job(importer.remove_session, manager, msg["session"])
    connection.send_result(msg["id"])
