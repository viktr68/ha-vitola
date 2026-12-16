"""Actions for automations, scripts and voice (SPEC §3). All return data."""

from __future__ import annotations

from typing import Any

import voluptuous as vol

from homeassistant.core import HomeAssistant, ServiceCall, ServiceResponse, SupportsResponse, callback
from homeassistant.exceptions import ServiceValidationError
from homeassistant.helpers import config_validation as cv
from homeassistant.util import dt as dt_util

from . import bandscan
from .conditions import async_conditions
from .const import DOMAIN
from .manager import VitolaError, VitolaManager
from .models import BUY_AGAIN, PACKAGING, SETTINGS

ADD_PURCHASE_SCHEMA = vol.Schema(
    {
        vol.Required("cigar_id"): cv.string,
        vol.Required("quantity"): vol.All(vol.Coerce(int), vol.Range(min=1)),
        vol.Required("humidor_id"): cv.string,
        vol.Optional("shelf"): cv.string,
        vol.Optional("compartment"): cv.string,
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
    }
)

MOVE_SCHEMA = vol.Schema(
    {
        vol.Required("holding_id"): cv.string,
        vol.Required("humidor_id"): cv.string,
        vol.Optional("shelf"): cv.string,
        vol.Optional("compartment"): cv.string,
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
        }
    ),
    cv.has_at_least_one_key("holding_id", "cigar_id"),
)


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
        raise ServiceValidationError("Vitola is not loaded")
    return entries[0].runtime_data.manager


def _run(func):
    """Turn Vitola's refusals into errors the UI shows to the user."""

    async def handler(call: ServiceCall) -> ServiceResponse:
        try:
            result = func(_manager(call.hass), call)
            if hasattr(result, "__await__"):
                result = await result
        except VitolaError as err:
            raise ServiceValidationError(str(err)) from err
        return result

    return handler


def _add_purchase(manager: VitolaManager, call: ServiceCall) -> dict[str, Any]:
    data = dict(call.data)
    placement = {
        "humidor_id": data.pop("humidor_id"),
        "shelf": data.pop("shelf", None),
        "compartment": data.pop("compartment", None),
        "quantity": data["quantity"],
    }
    purchase = manager.add_purchase(data, [placement], user_id=call.context.user_id)
    return {"purchase_id": purchase["id"], "cigar": manager.cigar_label(purchase["cigar_id"])}


def _move(manager: VitolaManager, call: ServiceCall) -> dict[str, Any]:
    holding = manager.move(
        call.data["holding_id"],
        call.data["humidor_id"],
        call.data.get("shelf"),
        call.data.get("quantity"),
        call.data.get("compartment"),
    )
    return {"holding_id": holding["id"], "quantity": holding["quantity"]}


def _smoke(manager: VitolaManager, call: ServiceCall) -> dict[str, Any]:
    holding_id = call.data.get("holding_id") or manager.pick_holding(
        call.data["cigar_id"], call.data.get("humidor_id")
    )
    return manager.remove_sticks(holding_id, 1, "smoked")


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
    ):
        hass.services.async_register(
            DOMAIN, name, _run(func), schema=schema, supports_response=SupportsResponse.OPTIONAL
        )
    # Only answers; it saves nothing, so a call without a response is pointless.
    hass.services.async_register(
        DOMAIN, "scan_band", _run(_scan_band), schema=SCAN_BAND_SCHEMA, supports_response=SupportsResponse.ONLY
    )
