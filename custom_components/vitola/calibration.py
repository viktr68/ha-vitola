"""Hygrometer calibration per humidor (SPEC §5b).

The one place a humidor's sensor readings are corrected. Every reader (the
humidity alert, humidity in range, the climate graph and figures, the corrected
sensors, Assist, the climate a purchase rested in, a new review's "how was it
kept") goes through `correct`, `offset_at` or `correct_segments`, so anything
built on the readings later reads the same corrected values.

The offset in effect at a moment is the latest calibration made before it;
before a humidor's first calibration of a quantity it is 0, so calibrating
today never rewrites last year.
"""

from __future__ import annotations

from dataclasses import replace
from datetime import date, datetime, timedelta
import logging
from typing import Any, Literal, TypeVar

from homeassistant.util import dt as dt_util

from .aging import add_goal

_LOGGER = logging.getLogger(__name__)

Quantity = Literal["humidity", "temperature"]
QUANTITIES: tuple[Quantity, ...] = ("humidity", "temperature")

# The tests, with the humidity each one holds; `reference` and `manual` are typed.
TEST_HUMIDITY = {
    "salt_75": 75.0,
    "boveda_62": 62.0,
    "boveda_65": 65.0,
    "boveda_69": 69.0,
    "boveda_72": 72.0,
}
HUMIDITY_KINDS = (*TEST_HUMIDITY, "reference", "manual")
TEMPERATURE_KIND = "temperature"
KINDS = (*HUMIDITY_KINDS, TEMPERATURE_KIND)

# "Read now" averages the raw readings over this long.
READING_WINDOW = timedelta(minutes=30)
# Larger offsets than this are refused (a sensor that far off needs replacing).
MAX_OFFSET = {"humidity": 30.0, "temperature": 20.0}
# Beyond this, the panel asks whether the sensor is broken or still in the bag.
FAR_OFF = 8.0

DEFAULTS: dict[str, Any] = {"humidity_offset": 0.0, "temperature_offset": 0.0, "calibrations": []}

S = TypeVar("S")


def quantity_of(kind: str) -> Quantity:
    return "temperature" if kind == TEMPERATURE_KIND else "humidity"


def _number(value: Any) -> float | None:
    try:
        number = float(value)
    except (TypeError, ValueError):
        return None
    return number if number == number else None


def _when(value: Any) -> datetime | None:
    if isinstance(value, datetime):
        return dt_util.as_utc(value)
    parsed = dt_util.parse_datetime(str(value or ""))
    return dt_util.as_utc(parsed) if parsed else None


def changes(humidor: dict[str, Any], quantity: Quantity) -> list[tuple[datetime, float]]:
    """(when, offset) for each calibration of one quantity, oldest first. Bad entries are skipped."""
    out: list[tuple[datetime, float]] = []
    for entry in humidor.get("calibrations") or []:
        if not isinstance(entry, dict) or quantity_of(str(entry.get("kind"))) != quantity:
            continue
        on, offset = _when(entry.get("on")), _number(entry.get("offset"))
        if on is not None and offset is not None:
            out.append((on, offset))
    out.sort(key=lambda c: c[0])
    return out


def current_offset(humidor: dict[str, Any] | None, quantity: Quantity) -> float:
    if not humidor:
        return 0.0
    return _number(humidor.get(f"{quantity}_offset")) or 0.0


def offset_at(humidor: dict[str, Any] | None, quantity: Quantity, at: datetime | None = None) -> float:
    """The offset in effect at `at` (now when None)."""
    if not humidor:
        return 0.0
    if at is None:
        return current_offset(humidor, quantity)
    found = changes(humidor, quantity)
    if not found:
        # An offset with no calibrations behind it (an edited export): for all time.
        return current_offset(humidor, quantity)
    offset = 0.0
    for on, value in found:
        if on > at:
            break
        offset = value
    return offset


def apply(value: float, offset: float, quantity: Quantity) -> float:
    corrected = value + offset
    if quantity == "humidity":
        corrected = min(max(corrected, 0.0), 100.0)
    return round(corrected, 2)


def correct(
    value: float | None, humidor: dict[str, Any] | None, quantity: Quantity, at: datetime | None = None
) -> float | None:
    """A reading as it should have been: the raw value plus the offset in effect at `at`."""
    if value is None:
        return None
    return apply(value, offset_at(humidor, quantity, at), quantity)


def correct_segments(segments: list[S], humidor: dict[str, Any] | None, quantity: Quantity) -> list[S]:
    """History segments (anything with start, end, mean, low, high) with the offset of their time.

    A segment that a calibration falls inside is split there, so each part
    carries the offset that was in effect during it.
    """
    if not humidor or not segments:
        return segments
    found = changes(humidor, quantity)
    if not found:
        offset = current_offset(humidor, quantity)
        if not offset:
            return segments
        return [_shift(seg, offset, quantity) for seg in segments]
    out: list[S] = []
    for seg in segments:
        start, end = seg.start, seg.end  # type: ignore[attr-defined]
        cuts = [on for on, _ in found if start < on < end]
        edges = [start, *cuts, end]
        for begin, stop in zip(edges, edges[1:]):
            part = seg if len(edges) == 2 else replace(seg, start=begin, end=stop)  # type: ignore[type-var]
            out.append(_shift(part, offset_at(humidor, quantity, begin), quantity))
    return out


def _shift(seg: S, offset: float, quantity: Quantity) -> S:
    if not offset:
        return seg
    return replace(  # type: ignore[type-var]
        seg,
        mean=apply(seg.mean, offset, quantity),  # type: ignore[attr-defined]
        low=apply(seg.low, offset, quantity),  # type: ignore[attr-defined]
        high=apply(seg.high, offset, quantity),  # type: ignore[attr-defined]
    )


def last_calibrated(humidor: dict[str, Any] | None, quantity: Quantity) -> str | None:
    """When the latest calibration of a quantity was saved (ISO, UTC)."""
    found = changes(humidor or {}, quantity)
    return found[-1][0].isoformat() if found else None


def summary(humidor: dict[str, Any]) -> dict[str, Any]:
    """The humidor's calibration for the climate screen."""
    return {
        q: {"offset": current_offset(humidor, q), "calibrated_on": last_calibrated(humidor, q)}
        for q in QUANTITIES
    }


def reminder_on(humidor: dict[str, Any]) -> date | None:
    """When the hygrometer is next due a calibration, or None (SPEC §5b).

    The last humidity calibration's local date plus the reminder's months; never
    calibrated, the day the humidor was added plus those months.
    """
    months = humidor.get("calibration_reminder_months")
    if not months or humidor.get("archived") or not humidor.get("humidity_entity"):
        return None
    found = changes(humidor, "humidity")
    since = found[-1][0] if found else _when(humidor.get("created_at"))
    if since is None:
        return None
    return add_goal(dt_util.as_local(since).date(), int(months), "months")
