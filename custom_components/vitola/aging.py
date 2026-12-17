"""Aging goals, "ready to smoke" and smoke-by windows (SPEC §4a). Pure date maths, no HA state."""

from __future__ import annotations

import calendar
from datetime import date, timedelta
from typing import Any

GOAL_UNITS = ["days", "weeks", "months"]
# A smoke-by window may run for years.
WINDOW_UNITS = [*GOAL_UNITS, "years"]

# The first two weeks in the humidor are "fresh" (shipping shock), or the
# whole goal when it is shorter than that.
FRESH_DAYS = 14

STATE_FRESH = "fresh"
STATE_RESTING = "resting"
STATE_READY = "ready"
STATE_CLOSING = "closing"
STATE_PAST = "past"

# A window is "closing" in its last 30 days, or its last third when it is shorter than 90 days.
CLOSING_DAYS = 30


def add_goal(start: date, amount: int, unit: str) -> date:
    """start + goal. Months are calendar months, clamped to the month's end."""
    if unit == "days":
        return start + timedelta(days=amount)
    if unit == "weeks":
        return start + timedelta(weeks=amount)
    if unit == "years":
        amount *= 12
    months = start.month - 1 + amount
    year, month = start.year + months // 12, months % 12 + 1
    day = min(start.day, calendar.monthrange(year, month)[1])
    return date(year, month, day)


def rest_start(purchase: dict[str, Any]) -> date:
    """When resting started: into humidor, else received, else ordered, else saved."""
    for key in ("into_humidor_on", "received_on", "ordered_on"):
        if purchase.get(key):
            return date.fromisoformat(purchase[key])
    return date.fromisoformat(purchase["created_at"][:10])


def ready_on(purchase: dict[str, Any]) -> date | None:
    """The day the goal is reached, or None without a goal."""
    goal = purchase.get("aging_goal")
    if not goal:
        return None
    return add_goal(rest_start(purchase), int(goal), purchase.get("aging_goal_unit") or "months")


def is_ready(purchase: dict[str, Any], today: date) -> bool:
    ready = ready_on(purchase)
    return ready is not None and today >= ready


def window_start(purchase: dict[str, Any]) -> date:
    """A window counts from the ready date, or from when resting started without a goal."""
    return ready_on(purchase) or rest_start(purchase)


def smoke_by_on(purchase: dict[str, Any]) -> date | None:
    """The last day of the window: `smoke_by`, else the window after ready; None without one."""
    if purchase.get("smoke_by"):
        return date.fromisoformat(purchase["smoke_by"])
    window = purchase.get("smoke_window")
    if not window:
        return None
    return add_goal(window_start(purchase), int(window), purchase.get("smoke_window_unit") or "years")


def closing_from(purchase: dict[str, Any]) -> date | None:
    """The first day the window is closing, or None without a window."""
    end = smoke_by_on(purchase)
    if end is None:
        return None
    length = (end - window_start(purchase)).days
    days = CLOSING_DAYS if length >= 3 * CLOSING_DAYS else max(0, length) // 3
    return end - timedelta(days=days)


def window_state(purchase: dict[str, Any], today: date) -> str | None:
    """past / closing, or None while the window is open or there is none."""
    end = smoke_by_on(purchase)
    if end is None:
        return None
    if today > end:
        return STATE_PAST
    if today >= closing_from(purchase):
        return STATE_CLOSING
    return None


def is_closing(purchase: dict[str, Any], today: date) -> bool:
    """Closing or past: the moment `window_closing` is about."""
    return window_state(purchase, today) is not None


def state(purchase: dict[str, Any], today: date) -> str | None:
    """past / closing / fresh / resting / ready, or None with no goal and an open window (or none)."""
    window = window_state(purchase, today)
    if window:
        return window
    ready = ready_on(purchase)
    if ready is None:
        return None
    if today >= ready:
        return STATE_READY
    start = rest_start(purchase)
    if (today - start).days < FRESH_DAYS:
        return STATE_FRESH
    return STATE_RESTING


def summary(purchase: dict[str, Any], today: date) -> dict[str, Any]:
    """Everything the panel and entities say about one purchase's rest."""
    start = rest_start(purchase)
    ready = ready_on(purchase)
    box = date.fromisoformat(purchase["box_date"]) if purchase.get("box_date") else None
    end = smoke_by_on(purchase)
    return {
        "state": state(purchase, today),
        "resting_since": start.isoformat(),
        "rested_days": max(0, (today - start).days),
        "ready_on": ready.isoformat() if ready else None,
        "days_left": max(0, (ready - today).days) if ready else None,
        "box_age_days": max(0, (today - box).days) if box else None,
        "smoke_by": end.isoformat() if end else None,
        # Negative once the window is past.
        "days_to_smoke_by": (end - today).days if end else None,
    }
