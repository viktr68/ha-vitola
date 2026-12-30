"""Calibrating a humidor's hygrometer: read, save, remove (SPEC §5b).

The corrections themselves are in `calibration.py`; this is the writing side.
"""

from __future__ import annotations

from datetime import datetime
from typing import Any

import voluptuous as vol

from homeassistant.components import websocket_api
from homeassistant.const import ATTR_UNIT_OF_MEASUREMENT, STATE_UNAVAILABLE, STATE_UNKNOWN
from homeassistant.core import HomeAssistant, callback
from homeassistant.util import dt as dt_util

from . import access, calibration, climate, pausing
from .const import DOMAIN
from .manager import Change, VitolaError, VitolaManager
from .websocket_api import _with_manager, _with_manager_async


@callback
def async_register(hass: HomeAssistant) -> None:
    for handler in (ws_reading, ws_save, ws_remove):
        websocket_api.async_register_command(hass, handler)


def _sensor(manager: VitolaManager, humidor: dict[str, Any], quantity: str) -> str:
    entity_id = humidor.get(f"{quantity}_entity")
    if not entity_id:
        raise VitolaError("invalid", "calibration_no_sensor", humidor=humidor["name"])
    return entity_id


def _round(value: float) -> float:
    return round(value + 0.0, 1)


def save(
    manager: VitolaManager,
    humidor_id: str,
    *,
    kind: str,
    offset: float | None = None,
    reference: float | None = None,
    reading: float | None = None,
    now: datetime | None = None,
) -> dict[str, Any]:
    """Add a calibration and make its offset the current one.

    With a reference and a reading and no offset, the offset is reference − reading.
    A test's reference is the test's humidity.
    """
    humidor = manager.get("humidors", humidor_id)
    if kind not in calibration.KINDS:
        raise VitolaError("invalid", "invalid_value", error=f"kind {kind}")
    quantity = calibration.quantity_of(kind)
    _sensor(manager, humidor, quantity)
    if kind in calibration.TEST_HUMIDITY:
        reference = calibration.TEST_HUMIDITY[kind]
    if kind == "manual":
        reference = reading = None
    elif kind == "reference" and reference is None:
        raise VitolaError("invalid", "calibration_reference_needed")
    if offset is None:
        if reference is None or reading is None:
            raise VitolaError("invalid", "calibration_offset_needed")
        offset = reference - reading
    offset = _round(float(offset))
    limit = calibration.MAX_OFFSET[quantity]
    if abs(offset) > limit:
        raise VitolaError("invalid", "calibration_offset_too_large", offset=offset, max=limit)
    entry = {
        "on": (now or dt_util.utcnow()).isoformat(),
        "kind": kind,
        "reference": None if reference is None else _round(float(reference)),
        "reading": None if reading is None else _round(float(reading)),
        "offset": offset,
    }
    humidor["calibrations"] = [*(humidor.get("calibrations") or []), entry]
    humidor[f"{quantity}_offset"] = offset
    humidor["updated_at"] = dt_util.utcnow().isoformat()
    manager._changed(Change("updated", "humidors", humidor_id))  # noqa: SLF001
    pausing.calibrated(manager, humidor_id, now=now)
    return humidor


def remove(manager: VitolaManager, humidor_id: str, on: str) -> dict[str, Any]:
    """Remove one calibration (a mistake); the one before it is in effect again."""
    humidor = manager.get("humidors", humidor_id)
    entries = list(humidor.get("calibrations") or [])
    gone = next((e for e in entries if isinstance(e, dict) and e.get("on") == on), None)
    if gone is None:
        raise VitolaError("not_found", "calibration_not_found")
    entries.remove(gone)
    humidor["calibrations"] = entries
    quantity = calibration.quantity_of(str(gone.get("kind")))
    left = calibration.changes(humidor, quantity)
    humidor[f"{quantity}_offset"] = left[-1][1] if left else 0.0
    humidor["updated_at"] = dt_util.utcnow().isoformat()
    manager._changed(Change("updated", "humidors", humidor_id))  # noqa: SLF001
    return humidor


async def async_reading(
    hass: HomeAssistant,
    manager: VitolaManager,
    humidor_id: str,
    quantity: str,
    *,
    now: datetime | None = None,
) -> dict[str, Any]:
    """The sensor's raw (uncorrected) reading: its average over the last 30 minutes.

    Without the recorder, or with no history in that time, the current reading.
    """
    humidor = manager.get("humidors", humidor_id)
    entity_id = _sensor(manager, humidor, quantity)
    state = hass.states.get(entity_id)
    out: dict[str, Any] = {
        "entity_id": entity_id,
        "unit": state.attributes.get(ATTR_UNIT_OF_MEASUREMENT) if state else None,
        "reading": None,
        "minutes": 0,
        "source": None,
        "offset": calibration.current_offset(humidor, quantity),  # type: ignore[arg-type]
    }
    end = now or dt_util.utcnow()
    start = end - calibration.READING_WINDOW
    if climate.recorder_loaded(hass):
        status, used, segments = await climate.async_read(hass, entity_id, start, end, "history")
        segments = [s for s in segments if s.start >= start] if used == "history" else []
        total = sum(s.seconds for s in segments)
        if status == climate.OK and total > 0:
            out["reading"] = round(sum(s.mean * s.seconds for s in segments) / total, 2)
            out["minutes"] = round(total / 60)
            out["source"] = "history"
            return out
    if state is not None and state.state not in (STATE_UNAVAILABLE, STATE_UNKNOWN):
        try:
            out["reading"] = float(state.state)
            out["source"] = "current"
        except ValueError:
            pass
    return out


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/calibration/reading",
        vol.Required("humidor_id"): str,
        vol.Optional("quantity", default="humidity"): vol.In(list(calibration.QUANTITIES)),
    }
)
@websocket_api.async_response
@access.reads
@_with_manager_async
async def ws_reading(hass, connection, msg, manager: VitolaManager) -> None:
    connection.send_result(
        msg["id"], await async_reading(hass, manager, msg["humidor_id"], msg["quantity"])
    )


_NUMBER = vol.Any(None, vol.Coerce(float))


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/calibration/save",
        vol.Required("humidor_id"): str,
        vol.Required("kind"): vol.In(list(calibration.KINDS)),
        vol.Optional("offset"): _NUMBER,
        vol.Optional("reference"): _NUMBER,
        vol.Optional("reading"): _NUMBER,
    }
)
@callback
@access.shared
@_with_manager
def ws_save(hass, connection, msg, manager: VitolaManager) -> None:
    humidor = save(
        manager,
        msg["humidor_id"],
        kind=msg["kind"],
        offset=msg.get("offset"),
        reference=msg.get("reference"),
        reading=msg.get("reading"),
    )
    connection.send_result(msg["id"], humidor)


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/calibration/remove",
        vol.Required("humidor_id"): str,
        vol.Required("on"): str,
    }
)
@callback
@access.shared
@_with_manager
def ws_remove(hass, connection, msg, manager: VitolaManager) -> None:
    connection.send_result(msg["id"], remove(manager, msg["humidor_id"], msg["on"]))
