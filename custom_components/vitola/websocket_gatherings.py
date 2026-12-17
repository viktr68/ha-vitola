"""Websocket commands for gatherings and guests (SPEC §4c). Any HA user may call them."""

from __future__ import annotations

from typing import Any

import voluptuous as vol

from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant, callback
from homeassistant.util import dt as dt_util

from . import gatherings
from .conditions import async_conditions
from . import access
from .const import DOMAIN
from .manager import VitolaManager
from .websocket_api import _with_manager, _with_manager_async

_PERSON = vol.Schema(
    {
        vol.Optional("user_id"): vol.Any(None, str),
        vol.Optional("guest_id"): vol.Any(None, str),
        vol.Optional("guest_name"): vol.Any(None, vol.All(str, vol.Length(max=100))),
        vol.Optional("holding_id"): vol.Any(None, str),
        vol.Optional("cigar_id"): vol.Any(None, str),
        vol.Optional("cigar_text"): vol.Any(None, vol.All(str, vol.Length(max=200))),
        vol.Optional("score"): vol.Any(None, vol.Coerce(float)),
        vol.Optional("note"): vol.Any(None, vol.All(str, vol.Length(max=500))),
        # A blind tasting's number (SPEC §4c).
        vol.Optional("number"): vol.Any(None, vol.Coerce(int)),
    }
)

_NUMBER = vol.Schema(
    {
        vol.Optional("holding_id"): vol.Any(None, str),
        vol.Optional("cigar_id"): vol.Any(None, str),
    }
)


@callback
def async_register(hass: HomeAssistant) -> None:
    for handler in (
        ws_users,
        ws_log,
        ws_from_review,
        ws_update,
        ws_delete,
        ws_add_people,
        ws_update_person,
        ws_remove_person,
        ws_guest_rename,
        ws_guest_merge,
        ws_guest_delete,
        ws_reveal,
    ):
        websocket_api.async_register_command(hass, handler)


async def _users(hass: HomeAssistant) -> list[dict[str, Any]]:
    """The household: HA users people log in as (not system users)."""
    return [
        # `admin`: Settings' "who can edit" lists admins without a switch (SPEC §3a).
        {"id": user.id, "name": user.name or "", "admin": user.is_admin}
        for user in await hass.auth.async_get_users()
        if user.is_active and not user.system_generated
    ]


async def _known(hass: HomeAssistant) -> set[str]:
    return {user["id"] for user in await _users(hass)}


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/users"})
@websocket_api.async_response
@access.reads
async def ws_users(hass, connection, msg) -> None:
    """Names to show for `smoked_by` and to pick people from."""
    connection.send_result(msg["id"], {"users": await _users(hass)})


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/gathering/log",
        vol.Required("gathering"): dict,
        vol.Optional("own"): {
            vol.Required("review"): dict,
            vol.Optional("holding_id"): vol.Any(None, str),
            vol.Optional("new_cigar"): vol.Any(None, dict),
        },
        vol.Optional("people", default=list): [_PERSON],
        # A blind tasting: the numbers, #1 first (SPEC §4c).
        vol.Optional("blind"): vol.All([_NUMBER], vol.Length(min=1)),
        # Fill conditions from HA when the panel sends none.
        vol.Optional("fill_conditions", default=True): bool,
    }
)
@websocket_api.async_response
@access.shared
@_with_manager_async
async def ws_log(hass, connection, msg, manager: VitolaManager) -> None:
    """Log a smoke with others: the gathering, my review and everyone's sticks."""
    values = dict(msg["gathering"])
    own = msg.get("own")
    if msg["fill_conditions"] and not values.get("conditions"):
        started = _started(values.get("started_at"))
        values["started_at"] = started.isoformat()
        values["conditions"] = gatherings.shared_conditions(
            await async_conditions(
                hass, manager, place_id=values.get("place_id"), started_at=started, setting=values.get("setting")
            )
        )
    if own is not None:
        own = dict(own) | {"review": dict(own["review"])}
        holding = manager.data["holdings"].get(own.get("holding_id") or "")
        if holding and not own["review"].get("conditions") and msg["fill_conditions"]:
            humidor = await async_conditions(
                hass, manager, place_id=None, started_at=_started(values.get("started_at")),
                humidor_id=holding["humidor_id"],
            )
            own["review"]["conditions"] = values.get("conditions", {}) | humidor
    gathering = gatherings.log_gathering(
        manager,
        values,
        own=own,
        people=_scored(manager, msg["people"]),
        known_users=await _known(hass),
        user_id=connection.user.id,
        blind=msg.get("blind"),
    )
    connection.send_result(msg["id"], _seen(gathering, connection))


def _seen(gathering: dict[str, Any], connection) -> dict[str, Any]:
    """Before a blind tasting is revealed, only its host sees which cigar each number is."""
    return gatherings.for_user(gathering, connection.user.id)


def _started(value: Any):
    started = dt_util.parse_datetime(str(value or "")) or dt_util.utcnow()
    if started.tzinfo is None:
        started = started.replace(tzinfo=dt_util.get_default_time_zone())
    return dt_util.as_utc(started)


def _scored(manager: VitolaManager, people: list[dict[str, Any]]) -> list[dict[str, Any]]:
    """Guests' verdicts come in on the user's scale, like every score in the panel."""
    out = []
    for person in people:
        person = dict(person)
        if person.get("score") is not None:
            person["score"] = manager.score_from_scale(person["score"])
        out.append(person)
    return out


@websocket_api.websocket_command(
    {vol.Required("type"): f"{DOMAIN}/gathering/from_review", vol.Required("review_id"): str}
)
@callback
@access.shared
@_with_manager
def ws_from_review(hass, connection, msg, manager: VitolaManager) -> None:
    """Turn a smoke into a gathering, so others can be added to it."""
    gathering = gatherings.log_gathering(
        manager, {}, from_review_id=msg["review_id"], user_id=connection.user.id
    )
    connection.send_result(msg["id"], _seen(gathering, connection))


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/gathering/update",
        vol.Required("gathering_id"): str,
        vol.Required("values"): dict,
    }
)
@callback
@access.shared
@_with_manager
def ws_update(hass, connection, msg, manager: VitolaManager) -> None:
    connection.send_result(
        msg["id"], _seen(gatherings.update_gathering(manager, msg["gathering_id"], msg["values"]), connection)
    )


@websocket_api.websocket_command(
    {vol.Required("type"): f"{DOMAIN}/gathering/delete", vol.Required("gathering_id"): str}
)
@callback
@access.shared
@_with_manager
def ws_delete(hass, connection, msg, manager: VitolaManager) -> None:
    """Delete a gathering; its reviews and given-away sticks stay."""
    manager.delete("gatherings", msg["gathering_id"])
    connection.send_result(msg["id"])


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/gathering/add_people",
        vol.Required("gathering_id"): str,
        vol.Required("people"): vol.All([_PERSON], vol.Length(min=1)),
    }
)
@websocket_api.async_response
@access.shared
@_with_manager_async
async def ws_add_people(hass, connection, msg, manager: VitolaManager) -> None:
    gathering = gatherings.add_people(
        manager,
        msg["gathering_id"],
        _scored(manager, msg["people"]),
        known_users=await _known(hass),
        user_id=connection.user.id,
    )
    connection.send_result(msg["id"], _seen(gathering, connection))


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/gathering/update_person",
        vol.Required("gathering_id"): str,
        vol.Required("line_id"): str,
        vol.Required("values"): dict,
    }
)
@callback
@access.shared
@_with_manager
def ws_update_person(hass, connection, msg, manager: VitolaManager) -> None:
    values = dict(msg["values"])
    if values.get("score") is not None:
        values["score"] = manager.score_from_scale(float(values["score"]))
    connection.send_result(
        msg["id"],
        _seen(gatherings.update_person(manager, msg["gathering_id"], msg["line_id"], values), connection),
    )


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/gathering/remove_person",
        vol.Required("gathering_id"): str,
        vol.Required("line_id"): str,
    }
)
@callback
@access.shared
@_with_manager
def ws_remove_person(hass, connection, msg, manager: VitolaManager) -> None:
    connection.send_result(
        msg["id"], _seen(gatherings.remove_person(manager, msg["gathering_id"], msg["line_id"]), connection)
    )


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/guest/rename",
        vol.Required("guest_id"): str,
        vol.Required("name"): vol.All(str, vol.Length(max=100)),
    }
)
@callback
@access.shared
@_with_manager
def ws_guest_rename(hass, connection, msg, manager: VitolaManager) -> None:
    connection.send_result(msg["id"], gatherings.rename_guest(manager, msg["guest_id"], msg["name"]))


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/guest/merge",
        vol.Required("guest_id"): str,
        vol.Required("into_id"): str,
    }
)
@callback
@access.shared
@_with_manager
def ws_guest_merge(hass, connection, msg, manager: VitolaManager) -> None:
    connection.send_result(
        msg["id"], gatherings.merge_guests(manager, msg["guest_id"], msg["into_id"])
    )


@websocket_api.websocket_command(
    {vol.Required("type"): f"{DOMAIN}/guest/delete", vol.Required("guest_id"): str}
)
@callback
@access.shared
@_with_manager
def ws_guest_delete(hass, connection, msg, manager: VitolaManager) -> None:
    """Forget a guest's name everywhere; their sticks stay, unnamed."""
    manager.delete("guests", msg["guest_id"])
    connection.send_result(msg["id"])


@websocket_api.websocket_command(
    {vol.Required("type"): f"{DOMAIN}/gathering/reveal", vol.Required("gathering_id"): str}
)
@websocket_api.async_response
@access.shared
@_with_manager_async
async def ws_reveal(hass, connection, msg, manager: VitolaManager) -> None:
    """The host reveals a blind tasting: every number gets its cigar (SPEC §4c)."""
    gathering = gatherings.reveal(
        manager, msg["gathering_id"], connection.user.id, known_users=await _known(hass)
    )
    connection.send_result(msg["id"], gathering)
