"""Recovery: visits and how fast the humidity is back, on made-up histories (SPEC §13.1)."""

from __future__ import annotations

from datetime import datetime, timedelta

import pytest

from homeassistant.util import dt as dt_util

from custom_components.vitola import recovery
from custom_components.vitola.climate import Segment

T0 = datetime(2026, 12, 1, 12, 0, tzinfo=dt_util.UTC)
END = T0 + timedelta(days=2)
Readings = list[tuple[float, float | None]]


def at(minutes: float) -> datetime:
    return T0 + timedelta(minutes=minutes)


def segments(readings: Readings, until: datetime = END) -> list[Segment]:
    """(minute, value) held until the next one; None is no reading."""
    out = []
    for (minute, value), following in zip(readings, [*readings[1:], None]):
        if value is not None:
            out.append(Segment(at(minute), at(following[0]) if following else until, value, value, value))
    return out


def judged(
    openings: list[tuple[float, float]], readings: Readings, humidor: dict | None = None, now: datetime = END
) -> list[recovery.Visit]:
    found = recovery.visits([(at(a), at(b)) for a, b in openings])
    return recovery.judge(found, segments([(-120, 68.0), *readings], now), humidor, now)


def one(openings: list[tuple[float, float]], readings: Readings, **more) -> tuple:
    (visit,) = judged(openings, readings, **more)
    return visit.result, visit.change, visit.minutes


DIP: Readings = [(3, 65.0), (6, 62.0), (12, 64.0), (20, 66.0), (27, 67.2), (60, 68.0)]


def test_openings_become_visits() -> None:
    found = recovery.visits([(at(a), at(b)) for a, b in ((0, 1), (3, 5), (9.9, 11), (16, 17), (60, 62))])
    # 2 and 4.9 minutes apart are one visit; 5 minutes apart are two.
    assert [(v.opened, v.closed, v.open_time) for v in found] == [
        (at(0), at(11), timedelta(minutes=4.1)),
        (at(16), at(17), timedelta(minutes=1)),
        (at(60), at(62), timedelta(minutes=2)),
    ]
    assert recovery.visits([]) == []


def test_a_clean_dip() -> None:
    # Closed at 2; the first reading within 1 % of 68 is the one at 27. The readings at
    # 0 to 3, before the dip shows, are near 68 too and are not "back".
    assert one([(0, 2)], DIP) == ("back", -6.0, 25.0)


def test_the_average_before_is_weighted_by_time() -> None:
    # 20 minutes at 70 and 10 at 67 before the door opened: 69.
    readings = [(-30, 70.0), (-10, 67.0), (4, 64.0), (15, 67.9), (30, 68.0)]
    assert one([(0, 2)], readings) == ("back", -5.0, 28.0)


def test_a_rise() -> None:
    assert one([(0, 2)], [(5, 72.0), (20, 70.0), (42, 69.0)]) == ("back", 4.0, 40.0)


def test_the_farthest_reading_counts_either_way() -> None:
    assert one([(0, 2)], [(3, 71.0), (10, 63.0), (30, 67.5)]) == ("back", -5.0, 28.0)


def test_no_mark() -> None:
    assert one([(0, 2)], [(5, 66.1), (20, 68.0)]) == ("no_mark", None, None)
    # No new reading at all: the sensor had nothing to tell.
    assert one([(0, 2)], []) == ("no_mark", None, None)
    # Falling later than 30 minutes after the door closed is not the visit's mark.
    assert one([(0, 2)], [(33, 60.0), (50, 68.0)]) == ("no_mark", None, None)


def test_a_drift_from_before_is_not_the_doors_mark() -> None:
    """The reading held when the door opened says nothing about the door."""
    assert one([(0, 2)], [(-5, 65.0), (40, 65.5)]) == ("no_mark", None, None)


def test_a_sensor_in_steps_of_one() -> None:
    # Noise of one step is no mark; a dip of three is, and one step below is back.
    assert one([(0, 1)], [(4, 67.0), (15, 68.0)]) == ("no_mark", None, None)
    assert one([(0, 1)], [(4, 67.0), (8, 65.0), (16, 66.0), (31, 67.0), (70, 68.0)]) == ("back", -3.0, 30.0)


def test_back_before_the_door_closed() -> None:
    assert one([(0, 10)], [(2, 65.0), (8, 68.0)]) == ("back", -3.0, 0.0)


def test_interrupted() -> None:
    first, second, third = judged(
        [(0, 2), (20, 22), (300, 302)],
        [(5, 62.0), (15, 65.0), (24, 60.0), (60, 67.5), (304, 64.0), (322, 67.5)],
    )
    assert (first.result, first.minutes) == ("interrupted", None)
    # The second has no level of its own to go back to: it started in the first one's dip.
    assert (second.result, second.minutes) == ("interrupted", None)
    assert (third.result, third.change, third.minutes) == ("back", -3.5, 20.0)


def test_a_next_visit_soon_after_but_already_back() -> None:
    """Back after 13 minutes, opened again after 18: the first counts, and the second starts level."""
    first, second = judged([(0, 2), (20, 22)], [(4, 64.0), (15, 68.0), (24, 58.0), (52, 67.5)])
    assert (first.result, first.change, first.minutes) == ("back", -4.0, 13.0)
    assert (second.result, second.change, second.minutes) == ("back", -10.0, 30.0)


def test_a_mark_that_may_be_the_next_visits() -> None:
    """The humidity was still level when the second began, so the mark counts as that one's."""
    first, second = judged([(0, 1), (10, 11)], [(13, 62.0), (40, 68.0)])
    assert first.result == "interrupted"
    assert (second.result, second.minutes) == ("back", 29.0)


def test_never_back() -> None:
    assert one([(0, 2)], [(5, 60.0), (120, 64.0), (400, 68.0)]) == ("not_back", -8.0, 360.0)
    # 6 hours is still within.
    assert one([(0, 2)], [(5, 60.0), (362, 68.0)]) == ("back", -8.0, 360.0)


def test_left_open() -> None:
    assert one([(0, 15)], [(5, 60.0), (45, 68.0)]) == ("back", -8.0, 30.0)
    assert one([(0, 16)], [(5, 60.0), (45, 68.0)]) == ("left_open", None, None)
    # Two openings of 8 minutes in one visit.
    assert one([(0, 8), (10, 18)], [(5, 60.0), (45, 68.0)])[0] == "left_open"


def test_inside_a_pause() -> None:
    def pause(start: float, until: float) -> dict:
        return {"pauses": [{"from": at(start).isoformat(), "until": at(until).isoformat(), "reason": "cleaning"}]}

    assert one([(0, 2)], DIP, humidor=pause(-60, 600))[0] == "paused"
    # It began while the humidity was on its way back, or ended just before the visit.
    assert one([(0, 2)], DIP, humidor=pause(10, 600))[0] == "paused"
    assert one([(0, 2)], DIP, humidor=pause(-600, -10))[0] == "paused"
    # Already back when it began, and long over when the door opened.
    assert one([(0, 2)], DIP, humidor=pause(90, 600))[0] == "back"
    assert one([(0, 2)], DIP, humidor=pause(-600, -40))[0] == "back"


def test_on_the_day_of_a_change() -> None:
    day = dt_util.as_local(T0).date()
    assert one([(0, 2)], DIP, humidor={"humidification_changed_on": day.isoformat()})[0] == "humidification"
    before = {"humidification_changed_on": (day - timedelta(days=1)).isoformat()}
    assert one([(0, 2)], DIP, humidor=before)[0] == "back"

    def calibrated(minute: float, kind: str = "salt_75") -> dict:
        return {"calibrations": [{"on": at(minute).isoformat(), "kind": kind, "offset": 0}]}

    assert one([(0, 2)], DIP, humidor=calibrated(-180))[0] == "calibrated"
    assert one([(0, 2)], DIP, humidor=calibrated(-180, "temperature"))[0] == "back"
    assert one([(0, 2)], DIP, humidor=calibrated(-48 * 60))[0] == "back"


def test_without_readings() -> None:
    # Unavailable while the humidity was on its way back; 4 minutes (a restart) is fine.
    assert one([(0, 2)], [(3, 62.0), (10, None), (20, 64.0), (40, 68.0)])[0] == "no_reading"
    assert one([(0, 2)], [(3, 62.0), (10, None), (14, 64.0), (42, 68.0)]) == ("back", -6.0, 40.0)
    # Unavailable before the door opened, or after the humidity was back.
    assert one([(0, 2)], [(-25, None), (-2, 68.0), *DIP])[0] == "no_reading"
    assert one([(0, 2)], [*DIP, (70, None), (200, 68.0)])[0] == "back"
    # No history that far back.
    found = recovery.visits([(at(0), at(2))])
    assert recovery.judge(found, [], None, END)[0].result == "no_reading"


def test_too_recent_to_tell() -> None:
    assert one([(0, 2)], [(5, 62.0)], now=at(90))[0] == "waiting"
    assert one([(0, 2)], [], now=at(20))[0] == "waiting"
    # A longer half hour, and there was no mark.
    assert one([(0, 2)], [], now=at(33))[0] == "no_mark"
    # The door is open now, for long.
    assert one([(0, 40)], [], now=at(40))[0] == "left_open"


def _visit(result: str, change: float | None = None, minutes: float | None = None) -> recovery.Visit:
    return recovery.Visit(T0, T0, timedelta(), result, change, minutes)


def test_the_figure() -> None:
    found = [_visit("back", -4.0, 20.0), _visit("back", -6.0, 30.0), _visit("back", 9.0, 25.0), _visit("back", -5.0, 40.0)]
    found += [_visit("no_mark"), _visit("no_mark"), _visit("interrupted"), _visit("waiting")]
    figures = recovery.recovery(found, T0)
    # Four of five: how far it is, and no figure.
    assert (figures["minutes"], figures["typical_change"]) == (None, None)
    assert (figures["measured"], figures["needed"], figures["visits"]) == (4, 5, 7)
    assert figures["not_measured"] == {"no_mark": 2, "interrupted": 1}

    figures = recovery.recovery([*found, _visit("not_back", -7.0, 360.0)], T0)
    assert figures["minutes"] == 30.0
    # The way most of them went: 4, 6, 5 and 7 down; the one rise doesn't cancel them out.
    assert figures["typical_change"] == -5.5
    assert (figures["measured"], figures["not_back"], figures["slowest"]) == (5, 1, 360.0)
    assert figures["data_from"] == T0.isoformat()

    empty = recovery.recovery([], T0)
    assert (empty["minutes"], empty["slowest"], empty["visits"]) == (None, None, 0)


@pytest.mark.parametrize(
    ("minutes", "before", "expected"),
    [
        (30, 15, "slower"),
        (25, 15, "slower"),
        (24, 15, None),  # 9 minutes longer
        (50, 40, None),  # 10 minutes, but not half as long again
        (60, 40, "slower"),
        (15, 30, "faster"),
        (15, 24, None),
        (40, 50, None),
        (0, 10, "faster"),
        (None, 15, None),
        (30, None, None),
    ],
)
def test_against_its_own_past(minutes, before, expected) -> None:
    assert recovery.trend(minutes, before) == expected
