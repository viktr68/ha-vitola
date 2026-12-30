"""Websocket commands for the panel (SPEC §3). Any HA user may call them; each one's
`access` mark says what a read-only user may do with it (SPEC §3a)."""

from __future__ import annotations

from collections.abc import Callable
from functools import wraps
from typing import Any

import voluptuous as vol

from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import config_validation as cv
from homeassistant.util import dt as dt_util

from . import access, climate
from .conditions import async_conditions
from .const import DOMAIN
from .flavors import FLAVOR_WHEEL
from . import bandscan, csvimport, importer, linkreader, location, pace, services, sessions, smoking_calendar, stats
from .photos import PhotoError, process_upload
from .manager import Change, VitolaError, VitolaManager
from .messages import NOT_LOADED, send_error, wire

_PLACEMENT = vol.Schema(
    {
        vol.Required("humidor_id"): str,
        vol.Optional("shelf"): vol.Any(None, str),
        vol.Optional("compartment"): vol.Any(None, str),
        vol.Required("quantity"): vol.All(vol.Coerce(int), vol.Range(min=1)),
        vol.Optional("boxed", default=False): bool,
    }
)

_GIVEN_AWAY = vol.Schema(
    {
        vol.Required("quantity"): vol.All(vol.Coerce(int), vol.Range(min=0)),
        vol.Optional("to", default=""): vol.Any(None, str),
    }
)

# Record types the panel edits with plain create/update/delete.
_EDITABLE = {
    "humidor": "humidors",
    "place": "places",
    "store": "stores",
    "cigar": "cigars",
    "purchase": "purchases",
    "review": "reviews",
    "photo": "photos",
}
_CREATABLE = ["humidor", "place", "store", "cigar"]


@callback
def async_register(hass: HomeAssistant) -> None:
    """Register Vitola's websocket commands once per HA run."""
    for handler in (
        ws_info,
        ws_data,
        ws_subscribe,
        ws_create,
        ws_update,
        ws_delete,
        ws_add_purchase,
        ws_add_order,
        ws_move,
        ws_remove,
        ws_adjust,
        ws_log_review,
        ws_conditions,
        ws_where,
        ws_my_location,
        ws_settings,
        ws_import_start,
        ws_import_preview,
        ws_import_commit,
        ws_import_cancel,
        ws_import_undo,
        ws_import_csv_preview,
        ws_import_csv_commit,
        ws_read_link,
        ws_link_image,
        ws_stats,
        ws_stats_calendar,
        ws_climate_history,
        ws_climate_purchases,
        ws_suggest,
        ws_smoke_start,
        ws_smoke_update,
        ws_smoke_mark,
        ws_smoke_finish,
        ws_smoke_cancel,
        ws_band_scan_status,
        ws_scan_band,
    ):
        websocket_api.async_register_command(hass, handler)
    websocket_wishlist.async_register(hass)
    websocket_supplies.async_register(hass)
    websocket_drinks.async_register(hass)
    websocket_stockcount.async_register(hass)
    websocket_gatherings.async_register(hass)
    websocket_restore.async_register(hass)
    websocket_calibration.async_register(hass)
    websocket_pauses.async_register(hass)
    websocket_palate.async_register(hass)
    websocket_year.async_register(hass)
    websocket_guest.async_register(hass)


def _manager(hass: HomeAssistant) -> VitolaManager | None:
    entries = hass.config_entries.async_loaded_entries(DOMAIN)
    return entries[0].runtime_data.manager if entries else None


def send_vitola_error(connection: websocket_api.ActiveConnection, msg_id: int, err: VitolaError) -> None:
    """A refusal as a websocket error: English message, plus key and placeholders (nested
    messages as {key, params}) so the panel shows it in the user's language (SPEC §6c)."""
    message = err.as_message()
    connection.send_error(
        msg_id,
        err.code,
        str(err),
        translation_key=err.translation_key,
        translation_domain=DOMAIN,
        translation_placeholders=message.as_dict()["params"],
    )


def _with_manager(
    func: Callable[[HomeAssistant, websocket_api.ActiveConnection, dict[str, Any], VitolaManager], None],
) -> Callable[[HomeAssistant, websocket_api.ActiveConnection, dict[str, Any]], None]:
    """Find the manager and turn VitolaError into a websocket error."""

    @wraps(func)
    def handler(
        hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
    ) -> None:
        manager = _manager(hass)
        if manager is None:
            send_error(connection, msg["id"], "not_loaded", NOT_LOADED)
            return
        try:
            func(hass, connection, msg, manager)
        except VitolaError as err:
            send_vitola_error(connection, msg["id"], err)

    return handler


def _with_manager_async(func):
    """_with_manager for coroutine handlers."""

    @wraps(func)
    async def handler(
        hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
    ) -> None:
        manager = _manager(hass)
        if manager is None:
            send_error(connection, msg["id"], "not_loaded", NOT_LOADED)
            return
        try:
            await func(hass, connection, msg, manager)
        except VitolaError as err:
            send_vitola_error(connection, msg["id"], err)

    return handler


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/info"})
@callback
@access.reads
def ws_info(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Return the installed version and record counts."""
    entries = hass.config_entries.async_loaded_entries(DOMAIN)
    if not entries:
        send_error(connection, msg["id"], "not_loaded", NOT_LOADED)
        return
    runtime = entries[0].runtime_data
    connection.send_result(
        msg["id"], {"version": runtime.version, "counts": runtime.store.counts()}
    )


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/data"})
@callback
@access.reads
@_with_manager
def ws_data(hass, connection, msg, manager: VitolaManager) -> None:
    """Everything the panel shows, in one go."""
    data = manager.data
    connection.send_result(
        msg["id"],
        {
            "humidors": list(data["humidors"].values()),
            "stores": list(data["stores"].values()),
            "cigars": list(data["cigars"].values()),
            "purchases": list(data["purchases"].values()),
            "holdings": list(data["holdings"].values()),
            "places": list(data["places"].values()),
            "reviews": list(data["reviews"].values()),
            "photos": list(data["photos"].values()),
            "imports": list(data["imports"].values()),
            "sessions": sessions.running(manager),
            "session_limit_min": int(sessions.SESSION_LIMIT.total_seconds() // 60),
            "wishlist": list(data["wishlist"].values()),
            "counts": list(data["counts"].values()),
            # A blind tasting's answer goes only to its host until reveal (SPEC §4c).
            "gatherings": [gatherings.for_user(g, connection.user.id) for g in data["gatherings"].values()],
            "guests": list(data["guests"].values()),
            "supplies": list(data["supplies"].values()),
            "drinks": drinks.listed(manager),
            "drink_kinds": drinks.kinds_for_panel(),
            "settings": manager.settings,
            "flavor_wheel": FLAVOR_WHEEL,
            "recorder": "recorder" in hass.config.components,
            "currency": hass.config.currency,
            "access": access.for_panel(manager, connection.user),
        },
    )


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/stats",
        vol.Optional("period", default="12m"): vol.In(stats.PERIODS),
    }
)
@callback
@access.reads
@_with_manager
def ws_stats(hass, connection, msg, manager: VitolaManager) -> None:
    """Figures for the Stats screen (SPEC §9b)."""
    result = stats.compute(
        manager.data,
        period=msg["period"],
        score_scale=int(manager.settings["score_scale"]),
        default_currency=hass.config.currency,
    )
    # "Smoke these first" and "Running out" (SPEC §9b), always "now".
    result["attention"] = pace.attention(
        manager.data, manager.today(), int(manager.settings["score_scale"])
    )
    connection.send_result(msg["id"], wire(result))


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/stats_calendar",
        vol.Optional("period", default="12m"): vol.In(stats.PERIODS),
        vol.Optional("year"): vol.All(vol.Coerce(int), vol.Range(min=1900, max=9999)),
    }
)
@callback
@access.reads
@_with_manager
def ws_stats_calendar(hass, connection, msg, manager: VitolaManager) -> None:
    """Smokes per day for the Stats screen's calendar (SPEC §9b)."""
    connection.send_result(
        msg["id"],
        smoking_calendar.compute(manager.data, period=msg["period"], year=msg.get("year")),
    )


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/subscribe"})
@callback
@access.reads
@_with_manager
def ws_subscribe(hass, connection, msg, manager: VitolaManager) -> None:
    """Tell the panel whenever anything changes, so open screens refresh."""

    @callback
    def forward(change: Change) -> None:
        connection.send_message(
            websocket_api.event_message(
                msg["id"],
                {"kind": change.kind, "collection": change.collection, "id": change.record_id},
            )
        )

    connection.subscriptions[msg["id"]] = manager.async_add_listener(forward)
    connection.send_result(msg["id"])


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/create",
        vol.Required("record_type"): vol.In(_CREATABLE),
        vol.Required("values"): dict,
    }
)
@callback
@access.shared
@_with_manager
def ws_create(hass, connection, msg, manager: VitolaManager) -> None:
    record = manager.create(_EDITABLE[msg["record_type"]], msg["values"], connection.user.id)
    connection.send_result(msg["id"], record)


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/update",
        vol.Required("record_type"): vol.In(list(_EDITABLE)),
        vol.Required("record_id"): str,
        vol.Required("values"): dict,
    }
)
@callback
@access.own
@_with_manager
def ws_update(hass, connection, msg, manager: VitolaManager) -> None:
    _check_record(manager, connection, msg["record_type"], msg["record_id"], msg["values"])
    record = manager.update(_EDITABLE[msg["record_type"]], msg["record_id"], msg["values"])
    connection.send_result(msg["id"], record)


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/delete",
        vol.Required("record_type"): vol.In(list(_EDITABLE)),
        vol.Required("record_id"): str,
    }
)
@callback
@access.own
@_with_manager
def ws_delete(hass, connection, msg, manager: VitolaManager) -> None:
    _check_record(manager, connection, msg["record_type"], msg["record_id"], {})
    manager.delete(_EDITABLE[msg["record_type"]], msg["record_id"])
    connection.send_result(msg["id"])


def _check_record(
    manager: VitolaManager,
    connection: websocket_api.ActiveConnection,
    record_type: str,
    record_id: str,
    values: dict[str, Any],
) -> None:
    """A read-only user changes only their own reviews and those reviews' photos (SPEC §3a)."""
    if not access.is_read_only(manager, connection.user):
        return
    user_id = connection.user.id
    if record_type == "review":
        access.check_own_review(manager.get("reviews", record_id), user_id)
        access.check_smoked_by(user_id, values)
    elif record_type == "photo":
        access.check_own_photo(manager, user_id, manager.get("photos", record_id))
    else:
        access.check_shared(manager, connection.user)


def _check_session(
    manager: VitolaManager, connection: websocket_api.ActiveConnection, session_id: str
) -> None:
    """A read-only user acts only on their own live smoke (SPEC §3a)."""
    if access.is_read_only(manager, connection.user):
        access.check_own_session(manager.get("sessions", session_id), connection.user.id)


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/add_purchase",
        vol.Required("purchase"): dict,
        vol.Required("placements"): [_PLACEMENT],
        vol.Optional("new_cigar"): dict,
        vol.Optional("given_away"): _GIVEN_AWAY,
    }
)
@callback
@access.shared
@_with_manager
def ws_add_purchase(hass, connection, msg, manager: VitolaManager) -> None:
    purchase = manager.add_purchase(
        msg["purchase"],
        msg["placements"],
        new_cigar=msg.get("new_cigar"),
        given_away=msg.get("given_away"),
        user_id=connection.user.id,
    )
    connection.send_result(msg["id"], purchase)


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/add_order",
        vol.Required("lines"): vol.All(
            [
                {
                    vol.Required("purchase"): dict,
                    vol.Optional("placements", default=list): [_PLACEMENT],
                    vol.Optional("new_cigar"): dict,
                    vol.Optional("given_away"): _GIVEN_AWAY,
                }
            ],
            vol.Length(min=1),
        ),
    }
)
@callback
@access.shared
@_with_manager
def ws_add_order(hass, connection, msg, manager: VitolaManager) -> None:
    purchases = manager.add_order(msg["lines"], user_id=connection.user.id)
    connection.send_result(msg["id"], {"purchases": purchases})


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/move",
        vol.Required("holding_id"): str,
        vol.Required("humidor_id"): str,
        vol.Optional("shelf"): vol.Any(None, str),
        vol.Optional("compartment"): vol.Any(None, str),
        vol.Optional("quantity"): vol.All(vol.Coerce(int), vol.Range(min=1)),
        vol.Optional("boxed"): bool,
    }
)
@callback
@access.shared
@_with_manager
def ws_move(hass, connection, msg, manager: VitolaManager) -> None:
    holding = manager.move(
        msg["holding_id"],
        msg["humidor_id"],
        msg.get("shelf"),
        msg.get("quantity"),
        msg.get("compartment"),
        msg.get("boxed"),
    )
    connection.send_result(msg["id"], holding)


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/remove",
        vol.Required("holding_id"): str,
        vol.Optional("quantity", default=1): vol.All(vol.Coerce(int), vol.Range(min=1)),
        vol.Optional("reason", default="smoked"): vol.In(["smoked", "given_away"]),
        vol.Optional("to"): vol.Any(None, str),
    }
)
@callback
@access.own
@_with_manager
def ws_remove(hass, connection, msg, manager: VitolaManager) -> None:
    # "Smoked", one stick: a read-only user's own smoke leaves stock (SPEC §3a).
    if msg["reason"] != "smoked" or msg["quantity"] != 1:
        access.check_shared(manager, connection.user)
    result = manager.remove_sticks(
        msg["holding_id"], msg["quantity"], msg["reason"], msg.get("to")
    )
    connection.send_result(msg["id"], result)


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/adjust",
        vol.Required("holding_id"): str,
        vol.Required("quantity"): vol.All(vol.Coerce(int), vol.Range(min=0)),
    }
)
@callback
@access.shared
@_with_manager
def ws_adjust(hass, connection, msg, manager: VitolaManager) -> None:
    connection.send_result(msg["id"], manager.adjust(msg["holding_id"], msg["quantity"]))


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/log_review",
        vol.Required("review"): dict,
        vol.Optional("holding_id"): str,
        vol.Optional("new_cigar"): dict,
        # Fill conditions from HA when the panel sends none.
        vol.Optional("fill_conditions", default=True): bool,
    }
)
@websocket_api.async_response
@access.own
@_with_manager_async
async def ws_log_review(hass, connection, msg, manager: VitolaManager) -> None:
    """Log a smoke; with a holding the stick is taken out of stock."""
    values = dict(msg["review"])
    if access.is_read_only(manager, connection.user):
        access.check_smoked_by(connection.user.id, values)
    if msg["fill_conditions"] and not values.get("conditions"):
        if values.get("gathering_id"):
            # Joining a gathering: its conditions, plus this stick's humidor (SPEC §4c).
            holding = manager.data["holdings"].get(msg.get("holding_id") or "")
            values["conditions"] = await gatherings.async_review_conditions(
                hass, manager, values["gathering_id"], holding["humidor_id"] if holding else values.get("humidor_id")
            )
        else:
            values["conditions"] = await _conditions_for(hass, manager, values, msg.get("holding_id"))
    review = manager.log_review(
        values,
        holding_id=msg.get("holding_id"),
        new_cigar=msg.get("new_cigar"),
        user_id=connection.user.id,
    )
    connection.send_result(msg["id"], review)


async def _conditions_for(
    hass: HomeAssistant, manager: VitolaManager, values: dict[str, Any], holding_id: str | None
) -> dict[str, Any]:
    started = dt_util.parse_datetime(str(values.get("started_at") or "")) or dt_util.utcnow()
    if started.tzinfo is None:
        started = started.replace(tzinfo=dt_util.get_default_time_zone())
    humidor_id = values.get("humidor_id")
    if holding_id and holding_id in manager.data["holdings"]:
        humidor_id = manager.data["holdings"][holding_id]["humidor_id"]
    try:
        duration = int(values.get("duration_min") or 0) or None
    except (TypeError, ValueError):
        duration = None
    return await async_conditions(
        hass,
        manager,
        place_id=values.get("place_id"),
        started_at=dt_util.as_utc(started),
        humidor_id=humidor_id,
        setting=values.get("setting"),
        duration_min=duration,
    )


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/conditions",
        vol.Optional("place_id"): vol.Any(None, str),
        vol.Optional("started_at"): vol.Any(None, cv.string),
        vol.Optional("humidor_id"): vol.Any(None, str),
        vol.Optional("holding_id"): vol.Any(None, str),
        vol.Optional("setting"): vol.Any(None, str),
        # With a duration: averaged over the whole smoke (SPEC §5).
        vol.Optional("duration_min"): vol.Any(None, vol.All(vol.Coerce(int), vol.Range(min=0, max=600))),
    }
)
@websocket_api.async_response
@access.reads
@_with_manager_async
async def ws_conditions(hass, connection, msg, manager: VitolaManager) -> None:
    """What Vitola would fill in, so the form can show it before saving."""
    conditions = await _conditions_for(hass, manager, msg, msg.get("holding_id"))
    connection.send_result(msg["id"], conditions)


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/where",
        vol.Optional("started_at"): vol.Any(None, cv.string),
    }
)
@websocket_api.async_response
@access.reads
@_with_manager_async
async def ws_where(hass, connection, msg, manager: VitolaManager) -> None:
    """Where was I? The place suggested from the caller's own person location (SPEC §5)."""
    when = dt_util.parse_datetime(str(msg.get("started_at") or ""))
    if when is not None and when.tzinfo is None:
        when = when.replace(tzinfo=dt_util.get_default_time_zone())
    connection.send_result(msg["id"], await location.async_where(hass, manager, connection.user.id, when))


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/my_location"})
@callback
@access.reads
@_with_manager
def ws_my_location(hass, connection, msg, manager: VitolaManager) -> None:
    """The caller's person's current coordinates, for "Use my location" on a place."""
    connection.send_result(msg["id"], location.my_location(hass, manager, connection.user.id))


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/settings",
        vol.Required("values"): dict,
    }
)
@callback
@access.shared
@_with_manager
def ws_settings(hass, connection, msg, manager: VitolaManager) -> None:
    if access.ADMIN_SETTINGS & set(msg["values"]):
        access.check_admin(connection.user)
    connection.send_result(msg["id"], manager.update_settings(msg["values"]))


# ----- import (SPEC §8a) -------------------------------------------------------


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/import/start"})
@websocket_api.async_response
@access.shared
@_with_manager_async
async def ws_import_start(hass, connection, msg, manager: VitolaManager) -> None:
    """Open a staging folder; the files go to /api/vitola/import/<session>."""
    session = await hass.async_add_executor_job(importer.start_session, manager)
    connection.send_result(msg["id"], {"session": session})


@websocket_api.websocket_command(
    {vol.Required("type"): f"{DOMAIN}/import/preview", vol.Required("session"): str}
)
@websocket_api.async_response
@access.shared
@_with_manager_async
async def ws_import_preview(hass, connection, msg, manager: VitolaManager) -> None:
    """What the uploaded backup would make. Writes nothing."""
    preview = await importer.async_preview(hass, manager, msg["session"])
    connection.send_result(msg["id"], preview)


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/import/commit",
        vol.Required("session"): str,
        vol.Optional("currency"): vol.Any(None, str),
        vol.Required("boxes"): {
            str: {
                vol.Optional("humidor_id"): vol.Any(None, str),
                vol.Optional("shelf"): vol.Any(None, str),
                vol.Optional("name"): vol.Any(None, str),
            }
        },
        vol.Required("cigars"): {
            str: {
                vol.Optional("cigar_id"): vol.Any(None, str),
                vol.Optional("brand"): vol.Any(None, str),
                vol.Optional("line"): vol.Any(None, str),
                vol.Optional("vitola_name"): vol.Any(None, str),
                vol.Optional("shape"): vol.Any(None, str),
            }
        },
        vol.Required("stock"): [str],
        vol.Required("smokes"): [str],
    }
)
@websocket_api.async_response
@access.shared
@_with_manager_async
async def ws_import_commit(hass, connection, msg, manager: VitolaManager) -> None:
    """Write the import, all or nothing."""
    choices = {k: msg[k] for k in ("currency", "boxes", "cigars", "stock", "smokes") if k in msg}
    entry = await importer.async_commit(
        hass, manager, msg["session"], choices, connection.user.id
    )
    connection.send_result(msg["id"], entry)


@websocket_api.websocket_command(
    {vol.Required("type"): f"{DOMAIN}/import/cancel", vol.Required("session"): str}
)
@websocket_api.async_response
@access.shared
@_with_manager_async
async def ws_import_cancel(hass, connection, msg, manager: VitolaManager) -> None:
    """Throw the uploaded files away."""
    importer.staging_dir(manager, msg["session"])  # checks the id
    await hass.async_add_executor_job(importer.remove_session, manager, msg["session"])
    connection.send_result(msg["id"])


@websocket_api.websocket_command(
    {vol.Required("type"): f"{DOMAIN}/import/undo", vol.Required("import_id"): str}
)
@callback
@access.shared
@_with_manager
def ws_import_undo(hass, connection, msg, manager: VitolaManager) -> None:
    """Remove what an import made, unless it has been used since."""
    connection.send_result(msg["id"], importer.undo(manager, msg["import_id"]))


_CSV_MAPPING = vol.Any(None, {str: vol.Any(None, int)})
_CSV_OPTIONS = {
    vol.Optional("kind"): vol.In(["stock", "journal"]),
    vol.Optional("decimal"): vol.In(["auto", ".", ","]),
    vol.Optional("date_order"): vol.In(["auto", "ymd", "dmy", "mdy"]),
    vol.Optional("length_unit"): vol.In(["auto", "in", "mm"]),
    vol.Optional("score_scale"): vol.In(["auto", "5", "10", "100"]),
    vol.Optional("goal_unit"): vol.In(["days", "weeks", "months"]),
}


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/import/csv_preview",
        vol.Required("session"): str,
        vol.Optional("mapping"): _CSV_MAPPING,
        vol.Optional("options", default={}): _CSV_OPTIONS,
    }
)
@websocket_api.async_response
@access.shared
@_with_manager_async
async def ws_import_csv_preview(hass, connection, msg, manager: VitolaManager) -> None:
    """Read the uploaded CSV with a mapping (or the guess) and say what it would make."""
    preview = await csvimport.async_preview(hass, manager, msg["session"], msg.get("mapping"), msg["options"])
    connection.send_result(msg["id"], preview)


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/import/csv_commit",
        vol.Required("session"): str,
        vol.Required("mapping"): {str: vol.Any(None, int)},
        vol.Required("options"): _CSV_OPTIONS,
        vol.Optional("currency"): vol.Any(None, str),
        vol.Optional("boxes", default={}): {
            str: {
                vol.Optional("humidor_id"): vol.Any(None, str),
                vol.Optional("shelf"): vol.Any(None, str),
                vol.Optional("name"): vol.Any(None, str),
            }
        },
        vol.Required("cigars"): {
            str: {
                vol.Optional("cigar_id"): vol.Any(None, str),
                vol.Optional("brand"): vol.Any(None, str),
                vol.Optional("line"): vol.Any(None, str),
                vol.Optional("vitola_name"): vol.Any(None, str),
                vol.Optional("shape"): vol.Any(None, str),
            }
        },
        vol.Required("rows"): [str],
    }
)
@websocket_api.async_response
@access.shared
@_with_manager_async
async def ws_import_csv_commit(hass, connection, msg, manager: VitolaManager) -> None:
    """Write the CSV import, all or nothing."""
    choices = {k: msg[k] for k in ("mapping", "options", "currency", "boxes", "cigars", "rows") if k in msg}
    entry = await csvimport.async_commit(hass, manager, msg["session"], choices, connection.user.id)
    connection.send_result(msg["id"], entry)


# ----- fill from link (SPEC §8) ------------------------------------------------------


@websocket_api.websocket_command(
    {vol.Required("type"): f"{DOMAIN}/read_link", vol.Required("url"): vol.All(str, vol.Length(max=2000))}
)
@websocket_api.async_response
@access.shared
@_with_manager_async
async def ws_read_link(hass, connection, msg, manager: VitolaManager) -> None:
    """Read one product page's public metadata, on the user's click. Saves nothing."""
    try:
        result = await linkreader.async_read_link(manager, msg["url"])
    except linkreader.LinkError as err:
        send_error(connection, msg["id"], "link", err.message)
        return
    connection.send_result(msg["id"], result)


@websocket_api.websocket_command(
    {vol.Required("type"): f"{DOMAIN}/link_image", vol.Required("url"): vol.All(str, vol.Length(max=2000))}
)
@websocket_api.async_response
@access.shared
@_with_manager_async
async def ws_link_image(hass, connection, msg, manager: VitolaManager) -> None:
    """Download a product picture the user ticked, as an unattached cigar photo."""
    try:
        content = await linkreader.async_fetch_image(msg["url"])
        processed = await hass.async_add_executor_job(process_upload, content, manager.photo_dir)
    except (linkreader.LinkError, PhotoError) as err:
        send_error(connection, msg["id"], "link", err.message)
        return
    photo = manager.add_photo(
        {
            "file": processed.file,
            "thumb": processed.thumb,
            "width": processed.width,
            "height": processed.height,
            "taken_at": None,
            "kind": "cigar",
        },
        connection.user.id,
    )
    connection.send_result(msg["id"], photo)


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/climate/history",
        vol.Required("humidor_id"): str,
        vol.Optional("period", default="7d"): vol.In(list(climate.PERIODS)),
        vol.Optional("series", default=True): bool,
    }
)
@websocket_api.async_response
@access.reads
@_with_manager_async
async def ws_climate_history(hass, connection, msg, manager: VitolaManager) -> None:
    """A humidor's humidity and temperature over a period, with stability figures (SPEC §5a)."""
    result = await climate.async_humidor_history(
        hass, manager, msg["humidor_id"], msg["period"], series=msg["series"]
    )
    connection.send_result(msg["id"], result)


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/climate/purchases",
        vol.Required("cigar_id"): str,
    }
)
@websocket_api.async_response
@access.reads
@_with_manager_async
async def ws_climate_purchases(hass, connection, msg, manager: VitolaManager) -> None:
    """The climate each of a cigar's purchases rested in (SPEC §5a)."""
    connection.send_result(msg["id"], await climate.async_cigar_purchases(hass, manager, msg["cigar_id"]))


# ----- what should I smoke? (SPEC §9c) ------------------------------------------------


@websocket_api.websocket_command(
    {vol.Required("type"): f"{DOMAIN}/suggest", **services.SUGGEST_FIELDS}
)
@callback
@access.reads
@_with_manager
def ws_suggest(hass, connection, msg, manager: VitolaManager) -> None:
    """Suggestions from what is in stock now, for the picker's answers. Reads only."""
    values = {k: v for k, v in msg.items() if k not in ("id", "type")}
    connection.send_result(msg["id"], wire(services.suggest(manager, values)))


# ----- live smoke sessions (SPEC §9d) ---------------------------------------------


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/smoke/start",
        vol.Optional("holding_id"): vol.Any(None, str),
        vol.Optional("cigar_id"): vol.Any(None, str),
        vol.Optional("new_cigar"): dict,
        vol.Optional("place_id"): vol.Any(None, str),
        vol.Optional("setting"): vol.Any(None, str),
        vol.Optional("started_at"): vol.Any(None, str),
        vol.Optional("pairing_drink"): vol.Any(None, str),
    }
)
@callback
@access.own
@_with_manager
def ws_smoke_start(hass, connection, msg, manager: VitolaManager) -> None:
    """Light one; a stick from a holding leaves stock now."""
    user_id = connection.user.id
    cigar_id = msg.get("cigar_id")
    if msg.get("new_cigar") is not None and not msg.get("holding_id"):
        sessions.check_free(manager, user_id)
        if msg.get("place_id"):
            manager.get("places", msg["place_id"])
        cigar_id = manager.create("cigars", msg["new_cigar"], user_id)["id"]
    session = sessions.start(
        manager,
        holding_id=msg.get("holding_id"),
        cigar_id=cigar_id,
        place_id=msg.get("place_id"),
        setting=msg.get("setting"),
        started_at=msg.get("started_at"),
        pairing_drink=msg.get("pairing_drink"),
        user_id=user_id,
    )
    connection.send_result(msg["id"], session)


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/smoke/update",
        vol.Required("session_id"): str,
        vol.Required("values"): dict,
    }
)
@callback
@access.own
@_with_manager
def ws_smoke_update(hass, connection, msg, manager: VitolaManager) -> None:
    """Change the place, start time, thirds, photos or drink while it burns."""
    _check_session(manager, connection, msg["session_id"])
    connection.send_result(msg["id"], sessions.update(manager, msg["session_id"], msg["values"]))


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/smoke/mark",
        vol.Required("session_id"): str,
        vol.Required("third"): vol.In(["second", "final"]),
    }
)
@callback
@access.own
@_with_manager
def ws_smoke_mark(hass, connection, msg, manager: VitolaManager) -> None:
    """The second or final third starts now."""
    _check_session(manager, connection, msg["session_id"])
    connection.send_result(msg["id"], sessions.mark(manager, msg["session_id"], msg["third"]))


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/smoke/finish",
        vol.Required("session_id"): str,
        vol.Optional("duration_min"): vol.Any(None, vol.All(vol.Coerce(int), vol.Range(min=0, max=600))),
    }
)
@websocket_api.async_response
@access.own
@_with_manager_async
async def ws_smoke_finish(hass, connection, msg, manager: VitolaManager) -> None:
    """Save it as a review now; the panel opens the review form on it."""
    _check_session(manager, connection, msg["session_id"])
    review = await sessions.async_finish(
        hass, manager, msg["session_id"], duration_min=msg.get("duration_min")
    )
    connection.send_result(msg["id"], review)


@websocket_api.websocket_command(
    {vol.Required("type"): f"{DOMAIN}/smoke/cancel", vol.Required("session_id"): str}
)
@callback
@access.own
@_with_manager
def ws_smoke_cancel(hass, connection, msg, manager: VitolaManager) -> None:
    """Never lit after all: the stick goes back."""
    _check_session(manager, connection, msg["session_id"])
    connection.send_result(msg["id"], sessions.cancel(manager, msg["session_id"]))
# At the end: it imports _with_manager from this module.
from . import websocket_wishlist  # noqa: E402


# ----- band scan (SPEC §8) ------------------------------------------------------------


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/band_scan_status"})
@callback
@access.reads
@_with_manager
def ws_band_scan_status(hass, connection, msg, manager: VitolaManager) -> None:
    """Whether to show Scan band, and which AI Task entity it would use."""
    connection.send_result(msg["id"], bandscan.status(hass, manager))


@websocket_api.websocket_command(
    {vol.Required("type"): f"{DOMAIN}/scan_band", vol.Required("photo_id"): str}
)
@websocket_api.async_response
@access.reads
@_with_manager_async
async def ws_scan_band(hass, connection, msg, manager: VitolaManager) -> None:
    """Ask AI Task to read an uploaded band photo. Saves nothing."""
    result = await bandscan.async_scan(hass, manager, photo_id=msg["photo_id"])
    connection.send_result(msg["id"], result)

from . import websocket_stockcount  # noqa: E402  (imports this module's helpers)

# Last: it imports the helpers above.
from . import gatherings, websocket_gatherings  # noqa: E402
from . import websocket_restore  # noqa: E402
from . import websocket_calibration  # noqa: E402  (imports this module's helpers)
from . import websocket_pauses  # noqa: E402  (imports this module's helpers)
from . import websocket_palate  # noqa: E402
from . import websocket_year  # noqa: E402
from . import websocket_supplies  # noqa: E402
from . import drinks, websocket_drinks  # noqa: E402
from . import websocket_guest  # noqa: E402
