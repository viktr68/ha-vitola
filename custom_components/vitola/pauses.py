"""Pauses of a humidor's humidity alert (SPEC §13.2): what they mean for its readings.

A humidor being seasoned, a sensor in a calibration bag or a humidor emptied for
cleaning reads "wrong" on purpose. While it is paused the alert stays off; afterwards
every reader that judges the humidor from its history (the climate figures, humidity in
range, running low, the climate a purchase rested in, a new review's "how was it kept")
leaves the stretch out through `cut`, as it corrects readings through `calibration.py`.

Only reading and arithmetic here; pausing and resuming are in `pausing.py`.
"""

from __future__ import annotations

from dataclasses import replace
from datetime import datetime, timedelta
from typing import Any, NamedTuple, TypeVar

from homeassistant.util import dt as dt_util

SEASONING = "seasoning"
CALIBRATING = "calibrating"
CLEANING = "cleaning"
OTHER = "other"
REASONS = (SEASONING, CALIBRATING, CLEANING, OTHER)

# The length offered for each reason, and what one may be.
OFFERED = {
    SEASONING: timedelta(days=14),
    CALIBRATING: timedelta(hours=24),
    CLEANING: timedelta(days=1),
    OTHER: timedelta(days=1),
}
SHORTEST = timedelta(hours=1)
LONGEST = timedelta(days=60)
# After a calibration is saved, the sensor gets this long to settle back in the humidor.
SETTLE = timedelta(hours=2)
# The latest pauses kept per humidor.
KEPT = 50

EXPIRED = "expired"
RESUMED = "resumed"

DEFAULTS: dict[str, Any] = {"pauses": []}

S = TypeVar("S")


class Stretch(NamedTuple):
    """One paused stretch of time. `until` can be ahead of now."""

    start: datetime
    until: datetime
    reason: str


def _when(value: Any) -> datetime | None:
    if isinstance(value, datetime):
        return dt_util.as_utc(value)
    parsed = dt_util.parse_datetime(str(value or ""))
    return dt_util.as_utc(parsed) if parsed else None


def _stretch(entry: Any) -> Stretch | None:
    """A stored pause, or None for one that can't be read (an edited export)."""
    if not isinstance(entry, dict):
        return None
    start, until = _when(entry.get("from")), _when(entry.get("until"))
    if start is None or until is None or until <= start:
        return None
    reason = entry.get("reason")
    return Stretch(start, until, reason if reason in REASONS else OTHER)


def stretches(humidor: dict[str, Any] | None) -> list[Stretch]:
    """Every pause of the humidor, oldest first. Bad entries are skipped."""
    found = [_stretch(entry) for entry in (humidor or {}).get("pauses") or []]
    return sorted((s for s in found if s is not None), key=lambda s: s.start)


def paused_at(humidor: dict[str, Any] | None, when: datetime | None = None) -> Stretch | None:
    """The pause the humidor is in at `when` (now when None), or None."""
    at = when or dt_util.utcnow()
    return next((s for s in reversed(stretches(humidor)) if s.start <= at < s.until), None)


def last_end(humidor: dict[str, Any] | None, when: datetime | None = None) -> datetime | None:
    """When the latest pause that is over at `when` (now when None) ended."""
    at = when or dt_util.utcnow()
    return max((s.until for s in stretches(humidor) if s.until <= at), default=None)


def cut(segments: list[S], humidor: dict[str, Any] | None) -> list[S]:
    """History segments (anything with start, end, mean, low, high) without the paused time.

    A reading held into or out of a pause keeps the part outside it. A segment that sums
    up readings of its own (an hour of statistics) is dropped whole when a pause touches
    it: its mean, lowest and highest can't be split into before and during.
    """
    out = segments
    for start, until, _ in stretches(humidor):
        left: list[S] = []
        for seg in out:
            begin, end = seg.start, seg.end  # type: ignore[attr-defined]
            if end <= start or begin >= until:
                left.append(seg)
                continue
            if seg.low != seg.high:  # type: ignore[attr-defined]
                continue
            if begin < start:
                left.append(replace(seg, end=start))  # type: ignore[type-var]
            if end > until:
                left.append(replace(seg, start=until))  # type: ignore[type-var]
        out = left
    return out


def within(humidor: dict[str, Any] | None, start: datetime, end: datetime) -> list[Stretch]:
    """The paused stretches between two times, clipped to them."""
    return [
        Stretch(max(s.start, start), min(s.until, end), s.reason)
        for s in stretches(humidor)
        if s.start < end and s.until > start
    ]


def left_out(humidor: dict[str, Any] | None, start: datetime, end: datetime) -> dict[str, Any] | None:
    """How much of a period was paused, and why (each reason once), or None."""
    found = within(humidor, start, end)
    if not found:
        return None
    return {
        "seconds": round(sum((s.until - s.start).total_seconds() for s in found)),
        "reasons": list(dict.fromkeys(s.reason for s in found)),
    }
