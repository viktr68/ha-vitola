"""vitola.pause_alerts and vitola.resume_alerts (SPEC §3, §13.2)."""

from __future__ import annotations

from typing import Any

import voluptuous as vol

from homeassistant.core import ServiceCall
from homeassistant.helpers import config_validation as cv

from . import access, pauses, pausing
from .manager import VitolaManager

PAUSE_SCHEMA = vol.Schema(
    {
        vol.Required("humidor_id"): cv.string,
        vol.Exclusive("hours", "length"): vol.All(vol.Coerce(float), vol.Range(min=0)),
        vol.Exclusive("days", "length"): vol.All(vol.Coerce(float), vol.Range(min=0)),
        vol.Exclusive("until", "length"): cv.datetime,
        vol.Optional("reason", default=pauses.OTHER): vol.In(pauses.REASONS),
    }
)

RESUME_SCHEMA = vol.Schema({vol.Required("humidor_id"): cv.string})


@access.shared
def _pause(manager: VitolaManager, call: ServiceCall) -> dict[str, Any]:
    return pausing.pause(
        manager,
        call.data["humidor_id"],
        reason=call.data["reason"],
        hours=call.data.get("hours"),
        days=call.data.get("days"),
        until=call.data.get("until"),
    )


@access.shared
def _resume(manager: VitolaManager, call: ServiceCall) -> dict[str, Any]:
    return pausing.resume(manager, call.data["humidor_id"])


PAUSE_ACTIONS = (
    ("pause_alerts", _pause, PAUSE_SCHEMA),
    ("resume_alerts", _resume, RESUME_SCHEMA),
)
