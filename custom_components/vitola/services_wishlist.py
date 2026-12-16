"""vitola.add_to_wishlist and vitola.remove_from_wishlist (SPEC §3, §9e)."""

from __future__ import annotations

from typing import Any

import voluptuous as vol

from homeassistant.core import ServiceCall
from homeassistant.helpers import config_validation as cv

from . import wishlist
from .manager import VitolaError, VitolaManager

ADD_SCHEMA = vol.Schema(
    {
        vol.Required("cigar_id"): cv.string,
        vol.Optional("note"): cv.string,
        vol.Optional("priority"): vol.In(wishlist.PRIORITIES),
        vol.Optional("product_url"): cv.url,
        vol.Optional("quantity"): vol.All(vol.Coerce(int), vol.Range(min=1)),
    }
)

REMOVE_SCHEMA = vol.All(
    vol.Schema(
        {
            vol.Optional("cigar_id"): cv.string,
            vol.Optional("entry_id"): cv.string,
        }
    ),
    cv.has_at_least_one_key("cigar_id", "entry_id"),
)


def _add(manager: VitolaManager, call: ServiceCall) -> dict[str, Any]:
    data = dict(call.data)
    cigar_id = data.pop("cigar_id")
    entry, created = wishlist.add(manager, cigar_id, data, user_id=call.context.user_id)
    return wishlist.summary(manager, entry) | {"created": created}


def _remove(manager: VitolaManager, call: ServiceCall) -> dict[str, Any]:
    if entry_id := call.data.get("entry_id"):
        entry = wishlist.get(manager, entry_id)
    else:
        manager.get("cigars", call.data["cigar_id"])
        entry = wishlist.active_for(manager, call.data["cigar_id"])
        if entry is None:
            raise VitolaError(
                "not_found",
                f"{manager.cigar_label(call.data['cigar_id'])} is not on the wishlist",
            )
    result = wishlist.summary(manager, entry)
    wishlist.remove(manager, entry["id"])
    return result


WISHLIST_ACTIONS = (
    ("add_to_wishlist", _add, ADD_SCHEMA),
    ("remove_from_wishlist", _remove, REMOVE_SCHEMA),
)
