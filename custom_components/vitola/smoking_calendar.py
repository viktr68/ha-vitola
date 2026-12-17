"""The smoking calendar on the Stats screen (SPEC §9b): smokes per day.

Counts the same reviews as stats.compute, on the same day (the smoke's start as a
date in HA's time zone), so the calendar and the rest of Stats always agree.
"""

from __future__ import annotations

from collections import defaultdict
from datetime import date
from typing import Any

from homeassistant.util import dt as dt_util

from .models import hidden
from .stats import PERIODS, _add_months, _local_date


def smoke_day(review: dict[str, Any]) -> date | None:
    """The day a review's smoke belongs to, as Stats counts it."""
    return _local_date(review.get("started_at") or review.get("created_at"))


def compute(
    data: dict[str, Any],
    *,
    period: str = "12m",
    year: int | None = None,
    today: date | None = None,
) -> dict[str, Any]:
    """Smokes per day for one period; for all time, one calendar year."""
    if period not in PERIODS:
        raise ValueError(f"unknown period {period}")
    today = today or dt_util.now().date()

    dated: list[tuple[date, str, dict[str, Any]]] = []
    for r in data["reviews"].values():
        if hidden(r):  # blind, not yet revealed: counts nowhere (SPEC §4c)
            continue
        when = smoke_day(r)
        if when is not None and when <= today:
            dated.append((when, r.get("started_at") or r.get("created_at") or "", r))
    years = sorted({when.year for when, _, _ in dated} | {today.year})

    if period == "12m":
        start = _add_months(today.replace(day=1), -11)
        end = today
        year = None
    elif period == "year":
        start, end, year = date(today.year, 1, 1), today, None
    else:
        if year is None or year not in years:
            with_smokes = [when.year for when, _, _ in dated]
            year = max(with_smokes) if with_smokes else today.year
        start = date(year, 1, 1)
        end = min(date(year, 12, 31), today)

    days: dict[str, list[tuple[str, str]]] = defaultdict(list)
    for when, started, r in dated:
        if start <= when <= end:
            days[when.isoformat()].append((started, r["id"]))

    return {
        "period": period,
        "year": year,
        "years": years,
        "start": start.isoformat(),
        "end": end.isoformat(),
        "smokes": sum(len(v) for v in days.values()),
        # Each day's reviews in the order they were smoked.
        "days": {day: [rid for _, rid in sorted(items)] for day, items in sorted(days.items())},
    }
