"""Aging goals and "ready to smoke" (SPEC §4a). Pure date maths, no HA state."""

from __future__ import annotations

import calendar
from datetime import date, timedelta
from typing import Any

GOAL_UNITS = ["days", "weeks", "months"]

# The first two weeks in the humidor are "fresh" (shipping shock), or the
# whole goal when it is shorter than that.
FRESH_DAYS = 14

STATE_FRESH = "fresh"
STATE_RESTING = "resting"
STATE_READY = "ready"


def add_goal(start: date, amount: int, unit: str) -> date:
    """start + goal. Months are calendar months, clamped to the month's end."""
    if unit == "days":
        return start + timedelta(days=amount)
    if unit == "weeks":
        return start + timedelta(weeks=amount)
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


def state(purchase: dict[str, Any], today: date) -> str | None:
    """fresh / resting / ready, or None for a purchase with no goal."""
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
    return {
        "state": state(purchase, today),
        "resting_since": start.isoformat(),
        "rested_days": max(0, (today - start).days),
        "ready_on": ready.isoformat() if ready else None,
        "days_left": max(0, (ready - today).days) if ready else None,
        "box_age_days": max(0, (today - box).days) if box else None,
    }
