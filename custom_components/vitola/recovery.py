"""Recovery: how fast a humidor gets its humidity back after its door closed (SPEC §13.1).

Openings close together are one *visit*. Each visit is measured on its own: the mark it
left on the humidity, and how long after the door closed the humidity was back. The
figure is the median over the measured visits, compared only with the humidor's own past.

Only arithmetic here, on openings and corrected history segments (anything with start,
end and mean, oldest first); reading the history is `climate.py`'s.
"""

from __future__ import annotations

from bisect import bisect_left, bisect_right
from collections import Counter
from collections.abc import Sequence
from dataclasses import dataclass
from datetime import datetime, timedelta
from statistics import median
from typing import Any

from homeassistant.util import dt as dt_util

from . import calibration, pauses

# Openings less than this apart are one visit.
SAME_VISIT = timedelta(minutes=5)
# The humidity before a visit is the average over this long.
BEFORE = timedelta(minutes=30)
# The mark is looked for until this long after the door closed.
MARK_WITHIN = timedelta(minutes=30)
# Less than this (% humidity) can't be told from noise: many sensors report in steps of 1 %.
MARK = 2.0
# Back means within this of the average before.
BACK = 1.0
# The longest wait; a visit not back by then counts as this long.
LONGEST = timedelta(hours=6)
# Open longer than this is the door-left-open sensor's business.
LEFT_OPEN = timedelta(minutes=15)
# Longer than this without a reading and the visit can't be judged (a restart is shorter).
MAX_GAP = timedelta(minutes=5)
# Measured visits needed for a figure.
NEEDED = 5
# At most this much history, what the recorder keeps by default: older visits belong to the
# past the figure is compared with.
LOOK_BACK = timedelta(days=10)
# Read this much more before it: an earlier visit's recovery can reach into the first ones.
LEAD = LONGEST + timedelta(hours=1)
# "A month ago": the figure's own average between these two, and what counts as a change.
PAST = (timedelta(days=35), timedelta(days=21))
CHANGED_FACTOR = 1.5
CHANGED_MINUTES = 10

# What became of a visit. The first two are measured.
BACK_AFTER = "back"
NOT_BACK = "not_back"
NO_MARK = "no_mark"
INTERRUPTED = "interrupted"
LEFT_OPEN_LONG = "left_open"
PAUSED = "paused"
HUMIDIFICATION = "humidification"
CALIBRATED = "calibrated"
NO_READING = "no_reading"
WAITING = "waiting"  # too recent to tell: not over, or not back yet
MEASURED = (BACK_AFTER, NOT_BACK)
NOT_MEASURED = (NO_MARK, INTERRUPTED, LEFT_OPEN_LONG, PAUSED, HUMIDIFICATION, CALIBRATED, NO_READING)


@dataclass(slots=True)
class Visit:
    """From the first opening to the last closing, and what it did to the humidity."""

    opened: datetime
    closed: datetime
    open_time: timedelta
    result: str = WAITING
    # How far the humidity moved (% points, minus for a fall), and the minutes until it was back.
    change: float | None = None
    minutes: float | None = None


def visits(openings: Sequence[tuple[datetime, datetime]]) -> list[Visit]:
    """Openings (opened, closed; oldest first) as visits."""
    out: list[Visit] = []
    for opened, closed in openings:
        if out and opened - out[-1].closed < SAME_VISIT:
            out[-1].closed = closed
            out[-1].open_time += closed - opened
        else:
            out.append(Visit(opened, closed, closed - opened))
    return out


class _Readings:
    """The humidity's segments, with the few questions a visit asks of them."""

    def __init__(self, segments: Sequence[Any]) -> None:
        self.segments = segments
        self.starts = [s.start for s in segments]

    def average(self, start: datetime, end: datetime) -> float | None:
        total = weighted = 0.0
        for seg in self._touching(start, end):
            seconds = (min(seg.end, end) - max(seg.start, start)).total_seconds()
            total += seconds
            weighted += seg.mean * seconds
        return weighted / total if total > 0 else None

    def farthest(self, base: float, start: datetime, end: datetime) -> Any | None:
        """The new reading between two times farthest from `base` (the first of equals), or None.

        The one held from before `start` is not new: it says nothing about the door.
        """
        found = self.segments[bisect_left(self.starts, start) : bisect_right(self.starts, end)]
        return max(found, key=lambda s: abs(s.mean - base), default=None)

    def back(self, base: float, start: datetime, end: datetime) -> datetime | None:
        """When the first reading from `start` on came within `BACK` of `base`."""
        for seg in self.segments[bisect_left(self.starts, start) : bisect_right(self.starts, end)]:
            if abs(seg.mean - base) <= BACK + 1e-6:
                return seg.start
        return None

    def gap(self, start: datetime, end: datetime) -> bool:
        """Whether some stretch between two times has no reading for longer than `MAX_GAP`."""
        known = start
        for seg in self._touching(start, end):
            if seg.start - known > MAX_GAP:
                return True
            known = max(known, seg.end)
        return end - known > MAX_GAP

    def _touching(self, start: datetime, end: datetime) -> list[Any]:
        first = max(bisect_right(self.starts, start) - 1, 0)
        return [s for s in self.segments[first : bisect_left(self.starts, end)] if s.end > start]


def _has_mark(reading: Any | None, base: float) -> bool:
    return reading is not None and abs(reading.mean - base) >= MARK - 1e-6


def judge(found: list[Visit], segments: Sequence[Any], humidor: dict[str, Any] | None, now: datetime) -> list[Visit]:
    """What each visit did to the humidity, filled in on the visits.

    `segments` are the corrected readings (SPEC §5b), paused time included. A visit that
    starts before the humidity is back from the one before has no level of its own to go
    back to, so neither of the two is measured.
    """
    readings = _Readings(segments)
    held = pauses.stretches(humidor)
    calibrated = [on for on, _ in calibration.changes(humidor or {}, "humidity")]
    calibrated_days = {dt_util.as_local(on).date() for on in calibrated}
    packs_changed = (humidor or {}).get("humidification_changed_on")

    base: float | None = None
    settled: datetime | None = None  # when the humidity was back from the latest visit with a mark
    for visit, following in zip(found, [*found[1:], None]):
        unsettled = settled is not None and visit.opened < settled
        since = visit.opened - BEFORE
        if not unsettled:
            if settled is not None:
                since = max(since, settled)
            base = readings.average(since, visit.opened)
        mark_end = visit.closed + MARK_WITHIN
        limit = visit.closed + LONGEST
        next_opened = following.opened if following else None

        mark = back = None
        others = False  # a mark, but only after the next visit began: it may be that one's
        if base is not None:
            far = readings.farthest(base, visit.opened, mark_end)
            if _has_mark(far, base):
                mark = far
                if next_opened is not None and next_opened <= mark_end:
                    own = readings.farthest(base, visit.opened, next_opened)
                    others = not _has_mark(own, base)
                    mark = far if others else own
                back = readings.back(base, mark.start, limit)
                if not others:
                    settled = back or limit
        until = back or (min(limit, now) if mark else min(mark_end, now))
        cut_short = next_opened is not None and mark is not None and next_opened < (back or limit)
        judged_to = min(until, next_opened) if cut_short else until

        day = dt_util.as_local(visit.opened).date()
        if any(p.start < judged_to and p.until > since for p in held):
            visit.result = PAUSED
        elif packs_changed and packs_changed == day.isoformat():
            visit.result = HUMIDIFICATION
        elif day in calibrated_days or any(since < on < judged_to for on in calibrated):
            visit.result = CALIBRATED
        elif visit.open_time > LEFT_OPEN:
            visit.result = LEFT_OPEN_LONG
        elif base is None or readings.gap(since, judged_to):
            visit.result = NO_READING
        elif unsettled or others or cut_short:
            visit.result = INTERRUPTED
        elif now < mark_end or (mark is not None and back is None and now < limit):
            visit.result = WAITING
        elif mark is None:
            visit.result = NO_MARK
        else:
            visit.result = BACK_AFTER if back else NOT_BACK
            visit.change = round(mark.mean - base, 1)
            wait = max(back - visit.closed, timedelta()) if back else LONGEST
            visit.minutes = round(wait.total_seconds() / 60, 1)
    return found


def recovery(judged: Sequence[Visit], data_from: datetime) -> dict[str, Any]:
    """The figures over judged visits. `minutes` and `typical_change` are None under `NEEDED` measured ones."""
    counts = Counter(v.result for v in judged)
    measured = [v for v in judged if v.result in MEASURED]
    enough = len(measured) >= NEEDED
    return {
        "minutes": round(median(v.minutes for v in measured), 1) if enough else None,
        "typical_change": _typical([v.change for v in measured]) if enough else None,
        "slowest": max((v.minutes for v in measured), default=None),
        # Visits too recent to tell are in neither number yet.
        "visits": len(judged) - counts[WAITING],
        "measured": len(measured),
        "needed": NEEDED,
        "not_back": counts[NOT_BACK],
        "not_measured": {kind: counts[kind] for kind in NOT_MEASURED if counts[kind]},
        "data_from": data_from.isoformat(),
    }


def _typical(changes: list[float]) -> float:
    """The median change in the direction most visits went, so falls and rises don't cancel out."""
    falls = [c for c in changes if c < 0]
    rises = [c for c in changes if c > 0]
    return round(median(falls if len(falls) >= len(rises) else rises), 1)


def trend(minutes: float | None, before: float | None) -> str | None:
    """`slower` or `faster` than its own past, only when the difference is large; else None."""
    if minutes is None or before is None:
        return None

    def longer(a: float, b: float) -> bool:
        return a >= b * CHANGED_FACTOR and a - b >= CHANGED_MINUTES

    return "slower" if longer(minutes, before) else "faster" if longer(before, minutes) else None
