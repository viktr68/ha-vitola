"""Actions for automations, scripts and voice (SPEC §3). All return data.

Each action function carries an `access` mark (SPEC §3a); one without counts as shared."""

from __future__ import annotations

from typing import Any

import voluptuous as vol

from homeassistant.core import HomeAssistant, ServiceCall, ServiceResponse, SupportsResponse, callback
from homeassistant.exceptions import ServiceValidationError
from homeassistant.helpers import config_validation as cv
from homeassistant.util import dt as dt_util

from . import access, bandscan, drinks, gatherings, sessions
from .conditions import async_conditions
from .const import DOMAIN
from .manager import VitolaError, VitolaManager, not_found
from .messages import NOT_LOADED, capital, plain, render
from . import picker
from .aging import GOAL_UNITS, WINDOW_UNITS
from .models import BUY_AGAIN, PACKAGING, SETTINGS, STRENGTHS
from .services_pauses import PAUSE_ACTIONS
from .services_wishlist import WISHLIST_ACTIONS

ADD_PURCHASE_SCHEMA = vol.Schema(
    {
        vol.Required("cigar_id"): cv.string,
        vol.Required("quantity"): vol.All(vol.Coerce(int), vol.Range(min=1)),
        vol.Required("humidor_id"): cv.string,
        vol.Optional("shelf"): cv.string,
        vol.Optional("compartment"): cv.string,
        vol.Optional("in_box"): cv.boolean,
        vol.Optional("store_id"): cv.string,
        vol.Optional("product_url"): cv.url,
        vol.Optional("packaging"): vol.In(PACKAGING),
        vol.Optional("pack_size"): vol.All(vol.Coerce(int), vol.Range(min=1)),
        vol.Optional("price_total"): vol.All(vol.Coerce(float), vol.Range(min=0)),
        vol.Optional("currency"): cv.string,
        vol.Optional("ordered_on"): cv.date,
        vol.Optional("received_on"): cv.date,
        vol.Optional("into_humidor_on"): cv.date,
        vol.Optional("notes"): cv.string,
        vol.Optional("aging_goal"): vol.All(vol.Coerce(int), vol.Range(min=1, max=1200)),
        vol.Optional("aging_goal_unit"): vol.In(GOAL_UNITS),
        vol.Optional("smoke_by"): cv.date,
        vol.Optional("smoke_window"): vol.All(vol.Coerce(int), vol.Range(min=1, max=1200)),
        vol.Optional("smoke_window_unit"): vol.In(WINDOW_UNITS),
    }
)

MOVE_SCHEMA = vol.Schema(
    {
        vol.Required("holding_id"): cv.string,
        vol.Required("humidor_id"): cv.string,
        vol.Optional("shelf"): cv.string,
        vol.Optional("compartment"): cv.string,
        vol.Optional("in_box"): cv.boolean,
        vol.Optional("quantity"): vol.All(vol.Coerce(int), vol.Range(min=1)),
    }
)

SMOKE_SCHEMA = vol.All(
    vol.Schema(
        {
            vol.Optional("holding_id"): cv.string,
            vol.Optional("cigar_id"): cv.string,
            vol.Optional("humidor_id"): cv.string,
        }
    ),
    cv.has_at_least_one_key("holding_id", "cigar_id"),
)


LOG_REVIEW_SCHEMA = vol.All(
    vol.Schema(
        {
            vol.Optional("cigar_id"): cv.string,
            vol.Optional("holding_id"): cv.string,
            # Take the stick out of stock: from holding_id, or the cigar's
            # longest-resting holding (in humidor_id if given).
            vol.Optional("from_stock", default=False): cv.boolean,
            vol.Optional("humidor_id"): cv.string,
            vol.Optional("place_id"): cv.string,
            vol.Optional("setting"): vol.In(SETTINGS),
            vol.Optional("started_at"): cv.datetime,
            vol.Optional("duration_min"): vol.All(vol.Coerce(int), vol.Range(min=0, max=600)),
            vol.Optional("score"): vol.All(vol.Coerce(float), vol.Range(min=0, max=100)),
            vol.Optional("would_buy_again"): vol.In(BUY_AGAIN),
            vol.Optional("pairing_drink"): cv.string,
            vol.Optional("occasion"): cv.string,
            vol.Optional("summary"): cv.string,
            # Part of a gathering: place, time and conditions come from it (SPEC §4c).
            vol.Optional("gathering_id"): cv.string,
        }
    ),
    cv.has_at_least_one_key("holding_id", "cigar_id"),
)


# The picker's answers (SPEC §9c); the websocket command `vitola/suggest` takes the same.
SUGGEST_FIELDS = {
    vol.Optional("minutes"): vol.Any(None, vol.All(vol.Coerce(int), vol.Range(min=5, max=600))),
    vol.Optional("strength"): vol.All(cv.ensure_list, [vol.In(STRENGTHS)]),
    # Humidor ids or names.
    vol.Optional("humidors"): vol.All(cv.ensure_list, [cv.string]),
    vol.Optional("ready_only", default=False): cv.boolean,
    vol.Optional("preference"): vol.Any(None, vol.In(picker.PREFERENCES)),
    vol.Optional("include_last", default=False): cv.boolean,
    # Something like… (SPEC §9k): a cigar id.
    vol.Optional("like_cigar_id"): vol.Any(None, cv.string),
    vol.Optional("surprise", default=False): cv.boolean,
    vol.Optional("limit", default=picker.DEFAULT_LIMIT): vol.All(
        vol.Coerce(int), vol.Range(min=1, max=picker.MAX_LIMIT)
    ),
    vol.Optional("offset", default=0): vol.All(vol.Coerce(int), vol.Range(min=0)),
}
SUGGEST_SCHEMA = vol.Schema(SUGGEST_FIELDS)

# What goes with a cigar (SPEC §13.3).
SUGGEST_PAIRING_SCHEMA = vol.Schema(
    {vol.Required("cigar_id"): cv.string, vol.Optional("alcohol"): cv.boolean}
)


def suggest(manager: VitolaManager, values: dict[str, Any]) -> dict[str, Any]:
    """Run the picker for validated answers; humidors may be given by id or name."""
    humidors = []
    by_name = {h["name"].casefold(): h["id"] for h in manager.data["humidors"].values()}
    for ref in values.get("humidors") or []:
        if ref in manager.data["humidors"]:
            humidors.append(ref)
        elif ref.casefold() in by_name:
            humidors.append(by_name[ref.casefold()])
        else:
            raise VitolaError("not_found", "no_humidor", id=ref)
    like_cigar_id = values.get("like_cigar_id") or None
    if like_cigar_id and like_cigar_id not in manager.data["cigars"]:
        raise not_found("cigars", like_cigar_id)
    answers = picker.Answers(
        minutes=values.get("minutes"),
        strength=tuple(values.get("strength") or ()),
        humidors=tuple(humidors),
        ready_only=values.get("ready_only", False),
        preference=values.get("preference"),
        include_last=values.get("include_last", False),
        like_cigar_id=like_cigar_id,
    )
    return picker.suggest(
        manager.data,
        manager.today(),
        answers,
        score_scale=manager.settings["score_scale"],
        surprise=values.get("surprise", False),
        limit=values.get("limit", picker.DEFAULT_LIMIT),
        offset=values.get("offset", 0),
    )
START_SMOKE_SCHEMA = vol.All(
    vol.Schema(
        {
            vol.Optional("holding_id"): cv.string,
            vol.Optional("cigar_id"): cv.string,
            # Take the stick from stock: the cigar's longest-resting holding (in humidor_id if given).
            vol.Optional("from_stock", default=True): cv.boolean,
            vol.Optional("humidor_id"): cv.string,
            vol.Optional("place_id"): cv.string,
            vol.Optional("setting"): vol.In(SETTINGS),
        }
    ),
    cv.has_at_least_one_key("holding_id", "cigar_id"),
)

FINISH_SMOKE_SCHEMA = vol.Schema(
    {
        vol.Optional("session_id"): cv.string,
        vol.Optional("duration_min"): vol.All(vol.Coerce(int), vol.Range(min=0, max=600)),
        vol.Optional("score"): vol.All(vol.Coerce(float), vol.Range(min=0, max=100)),
        vol.Optional("summary"): cv.string,
    }
)

CANCEL_SMOKE_SCHEMA = vol.Schema({vol.Optional("session_id"): cv.string})


SCAN_BAND_SCHEMA = vol.All(
    vol.Schema(
        {
            vol.Optional("photo_id"): cv.string,
            vol.Optional("media_content_id"): vol.All(cv.string, vol.Match(r"^media-source://")),
            vol.Optional("entity_id"): cv.entity_id,
        }
    ),
    cv.has_at_least_one_key("photo_id", "media_content_id"),
    cv.has_at_most_one_key("photo_id", "media_content_id"),
)


def _manager(hass: HomeAssistant) -> VitolaManager:
    entries = hass.config_entries.async_loaded_entries(DOMAIN)
    if not entries:
        raise ServiceValidationError(
            NOT_LOADED.render(), translation_domain=DOMAIN, translation_key=NOT_LOADED.key
        )
    return entries[0].runtime_data.manager


def _run(func):
    """Turn Vitola's refusals into errors the UI shows to the user.

    A read-only caller (SPEC §3a) is refused a shared action here; with no user in the
    context (automations, scripts, voice satellites) every action runs, as before."""
    kind = access.access_of(func) or access.SHARED

    async def handler(call: ServiceCall) -> ServiceResponse:
        try:
            manager = _manager(call.hass)
            if kind == access.SHARED and await access.async_is_read_only(
                call.hass, manager, call.context.user_id
            ):
                raise VitolaError(access.CODE, "read_only")
            result = func(manager, call)
            if hasattr(result, "__await__"):
                result = await result
        except VitolaError as err:
            # HA's UI shows the error in the user's language from `exceptions` (SPEC §6c).
            raise ServiceValidationError(
                str(err),
                translation_domain=DOMAIN,
                translation_key=err.translation_key,
                translation_placeholders=err.translation_placeholders,
            ) from err
        return result

    # The function's own mark, unset when it has none (a test catches that).
    setattr(handler, access.ATTR, access.access_of(func))
    return handler


@access.shared
def _add_purchase(manager: VitolaManager, call: ServiceCall) -> dict[str, Any]:
    data = dict(call.data)
    placement = {
        "humidor_id": data.pop("humidor_id"),
        "shelf": data.pop("shelf", None),
        "compartment": data.pop("compartment", None),
        "boxed": data.pop("in_box", False),
        "quantity": data["quantity"],
    }
    purchase = manager.add_purchase(data, [placement], user_id=call.context.user_id)
    return {"purchase_id": purchase["id"], "cigar": manager.cigar_label(purchase["cigar_id"])}


@access.shared
def _move(manager: VitolaManager, call: ServiceCall) -> dict[str, Any]:
    holding = manager.move(
        call.data["holding_id"],
        call.data["humidor_id"],
        call.data.get("shelf"),
        call.data.get("quantity"),
        call.data.get("compartment"),
        call.data.get("in_box"),
    )
    return {"holding_id": holding["id"], "quantity": holding["quantity"]}


@access.own
def _smoke(manager: VitolaManager, call: ServiceCall) -> dict[str, Any]:
    holding_id = call.data.get("holding_id") or manager.pick_holding(
        call.data["cigar_id"], call.data.get("humidor_id")
    )
    return manager.remove_sticks(holding_id, 1, "smoked")


@access.own
async def _log_review(manager: VitolaManager, call: ServiceCall) -> dict[str, Any]:
    data = dict(call.data)
    holding_id = data.pop("holding_id", None)
    if data.pop("from_stock") and holding_id is None:
        holding_id = manager.pick_holding(data["cigar_id"], data.get("humidor_id"))
    if holding_id is not None:
        data.pop("cigar_id", None)
        data["humidor_id"] = manager.get("holdings", holding_id)["humidor_id"]
    if "score" in data:
        # Actions take the score on the user's scale (Settings), like the panel.
        data["score"] = manager.score_from_scale(data["score"])
    if data.get("gathering_id") and "started_at" not in data:
        # Place, time, setting and conditions come from the gathering.
        data["conditions"] = await gatherings.async_review_conditions(
            manager.hass, manager, data["gathering_id"], data.get("humidor_id")
        )
        review = manager.log_review(data, holding_id=holding_id, user_id=call.context.user_id)
        return manager.review_summary(review) | {"conditions": review["conditions"]}
    started = data.get("started_at") or dt_util.utcnow()
    if started.tzinfo is None:
        started = started.replace(tzinfo=dt_util.get_default_time_zone())
    data["started_at"] = started
    data["conditions"] = await async_conditions(
        manager.hass,
        manager,
        place_id=data.get("place_id"),
        started_at=dt_util.as_utc(started),
        humidor_id=data.get("humidor_id"),
        setting=data.get("setting"),
    )
    review = manager.log_review(data, holding_id=holding_id, user_id=call.context.user_id)
    return manager.review_summary(review) | {"conditions": review["conditions"]}


@access.reads
def _suggest_smoke(manager: VitolaManager, call: ServiceCall) -> dict[str, Any]:
    # Automations and voice read the texts: plain text in the server's language.
    return plain(suggest(manager, dict(call.data)), manager.hass.config.language)


@access.reads
def _suggest_pairing(manager: VitolaManager, call: ServiceCall) -> dict[str, Any]:
    """What goes with a cigar, in the server's language; the caller's own smokes first."""
    lang = manager.hass.config.language
    result = plain(
        drinks.suggest(
            manager, call.data["cigar_id"], user_id=call.context.user_id, alcohol=call.data.get("alcohol")
        ),
        lang,
    )
    for row in result["suggestions"]:
        row["name"] = capital(render(f"drink.{row['kind']}", lang))
        row["reason"] = capital(row["reason"])
    return {"cigar_id": call.data["cigar_id"], "cigar": manager.cigar_label(call.data["cigar_id"])} | result


@access.own
def _start_smoke(manager: VitolaManager, call: ServiceCall) -> dict[str, Any]:
    holding_id = call.data.get("holding_id")
    cigar_id = call.data.get("cigar_id")
    if holding_id is None and call.data["from_stock"]:
        sessions.check_free(manager, call.context.user_id)
        holding_id = manager.pick_holding(cigar_id, call.data.get("humidor_id"))
    session = sessions.start(
        manager,
        holding_id=holding_id,
        cigar_id=cigar_id,
        place_id=call.data.get("place_id"),
        setting=call.data.get("setting"),
        user_id=call.context.user_id,
    )
    return sessions.summary(manager, session)


async def _check_session(manager: VitolaManager, call: ServiceCall, session: dict[str, Any]) -> None:
    """A read-only caller acts only on their own live smoke (SPEC §3a)."""
    if await access.async_is_read_only(manager.hass, manager, call.context.user_id):
        access.check_own_session(session, call.context.user_id)


@access.own
async def _finish_smoke(manager: VitolaManager, call: ServiceCall) -> dict[str, Any]:
    session = sessions.pick(manager, call.data.get("session_id"), call.context.user_id)
    await _check_session(manager, call, session)
    extra: dict[str, Any] = {}
    if "score" in call.data:
        extra["score"] = manager.score_from_scale(call.data["score"])
    if "summary" in call.data:
        extra["summary"] = call.data["summary"]
    review = await sessions.async_finish(
        manager.hass,
        manager,
        session["id"],
        duration_min=call.data.get("duration_min"),
        extra=extra,
    )
    return manager.review_summary(review) | {
        "duration_min": review["duration_min"],
        "conditions": review["conditions"],
    }


@access.own
async def _cancel_smoke(manager: VitolaManager, call: ServiceCall) -> dict[str, Any]:
    session = sessions.pick(manager, call.data.get("session_id"), call.context.user_id)
    await _check_session(manager, call, session)
    return sessions.cancel(manager, session["id"])


@access.reads
async def _scan_band(manager: VitolaManager, call: ServiceCall) -> dict[str, Any]:
    return await bandscan.async_scan(
        manager.hass,
        manager,
        photo_id=call.data.get("photo_id"),
        media_content_id=call.data.get("media_content_id"),
        entity_id=call.data.get("entity_id"),
    )


@callback
def async_register(hass: HomeAssistant) -> None:
    """Register Vitola's actions once per HA run."""
    for name, func, schema in (
        ("add_purchase", _add_purchase, ADD_PURCHASE_SCHEMA),
        ("move", _move, MOVE_SCHEMA),
        ("smoke", _smoke, SMOKE_SCHEMA),
        ("log_review", _log_review, LOG_REVIEW_SCHEMA),
        ("start_smoke", _start_smoke, START_SMOKE_SCHEMA),
        ("finish_smoke", _finish_smoke, FINISH_SMOKE_SCHEMA),
        ("cancel_smoke", _cancel_smoke, CANCEL_SMOKE_SCHEMA),
        *WISHLIST_ACTIONS,
        *PAUSE_ACTIONS,
    ):
        hass.services.async_register(
            DOMAIN, name, _run(func), schema=schema, supports_response=SupportsResponse.OPTIONAL
        )
    # Only asks; its answer is the point, so it must be called with a response.
    hass.services.async_register(
        DOMAIN,
        "suggest_smoke",
        _run(_suggest_smoke),
        schema=SUGGEST_SCHEMA,
        supports_response=SupportsResponse.ONLY,
    )
    hass.services.async_register(
        DOMAIN,
        "suggest_pairing",
        _run(_suggest_pairing),
        schema=SUGGEST_PAIRING_SCHEMA,
        supports_response=SupportsResponse.ONLY,
    )
    # Only answers; it saves nothing, so a call without a response is pointless.
    hass.services.async_register(
        DOMAIN, "scan_band", _run(_scan_band), schema=SCAN_BAND_SCHEMA, supports_response=SupportsResponse.ONLY
    )
