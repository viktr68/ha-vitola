"""Websocket commands for the guest page (SPEC §13.6). Shared, like `guest.py`: the same file in
every integration that has a guest page. None of them sends the code (`GuestLinkView` does)."""

from __future__ import annotations

from collections.abc import Awaitable, Callable
from functools import wraps
from typing import Any

import voluptuous as vol

from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant, callback

from . import access
from .const import DOMAIN
from .guest import DEFAULT_HOURS, KEY, GuestError, GuestPage


@callback
def async_register(hass: HomeAssistant) -> None:
    for handler in (ws_status, ws_start, ws_end, ws_let_in, ws_preview):
        websocket_api.async_register_command(hass, handler)


def _with_guest(func: Callable[[Any, dict[str, Any], GuestPage], Awaitable[Any]]) -> Callable:
    """Find the guest page, send what the handler returns, and turn GuestError into a refusal."""

    @wraps(func)
    async def handler(hass: HomeAssistant, connection: Any, msg: dict[str, Any]) -> None:
        if (guest := hass.data.get(KEY)) is None:
            connection.send_error(msg["id"], "not_loaded", f"{DOMAIN} is not loaded")
            return
        try:
            result = await func(connection, msg, guest)
        except GuestError as err:
            guest.product.refuse(connection, msg["id"], err)
        else:
            connection.send_result(msg["id"], result)

    return handler


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/guest_page/status"})
@websocket_api.async_response
@access.reads
@_with_guest
async def ws_status(connection, msg, guest: GuestPage) -> dict[str, Any]:
    """Whether a page is running, what was chosen for it and when it ends."""
    return guest.status()


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/guest_page/start",
        vol.Optional("options", default=dict): dict,
        vol.Optional("hours", default=DEFAULT_HOURS): int,
        vol.Optional("remote", default=False): bool,
    }
)
@websocket_api.async_response
@access.shared
@_with_guest
async def ws_start(connection, msg, guest: GuestPage) -> dict[str, Any]:
    await guest.start(msg["options"], hours=msg["hours"], remote=msg["remote"], user_id=connection.user.id)
    return guest.status()


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/guest_page/end"})
@websocket_api.async_response
@access.shared
@_with_guest
async def ws_end(connection, msg, guest: GuestPage) -> dict[str, Any]:
    await guest.end()
    return guest.status()


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/guest_page/let_in", vol.Required("short"): str})
@websocket_api.async_response
@access.shared
@_with_guest
async def ws_let_in(connection, msg, guest: GuestPage) -> None:
    """Give the TV that shows this short code the page."""
    guest.let_in(msg["short"])


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/guest_page/view",
        vol.Optional("options", default=dict): dict,
        vol.Optional("language"): vol.Any(None, str),
    }
)
@websocket_api.async_response
@access.reads
@_with_guest
async def ws_preview(connection, msg, guest: GuestPage) -> dict[str, Any]:
    """What guests would see, for a dashboard card behind the login. No link, and nothing need run."""
    return guest.product.view(guest.product.options(msg["options"]), msg.get("language"))
