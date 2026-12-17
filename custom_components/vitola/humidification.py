"""When a humidor's packs or beads are due for a change (SPEC §6a). Pure date maths."""

from __future__ import annotations

from datetime import date, timedelta
from typing import Any

DEFAULT_INTERVAL_DAYS = 60

# Kinds with nothing to change: no humidification, or a powered humidifier.
NOTHING_TO_CHANGE = ("none", "active")

# "Running low", judged from the readings (SPEC §5c, humidification_low.py).
# Stored on each humidor and set only by Vitola, never by an edit:
# `humidification_low` is the current judgement or None, and
# `humidification_low_told` the `humidification_changed_on` (or "") the event
# fired for; the event is armed again once that date moves.
LOW_DEFAULTS: dict[str, Any] = {"humidification_low": None, "humidification_low_told": None}


def interval_days(humidor: dict[str, Any]) -> int:
    return int(humidor.get("humidification_interval_days") or DEFAULT_INTERVAL_DAYS)


def due_on(humidor: dict[str, Any]) -> date | None:
    """The day the next change is due, or None when there is nothing to schedule."""
    changed = humidor.get("humidification_changed_on")
    if not changed or humidor.get("humidification") in NOTHING_TO_CHANGE:
        return None
    return date.fromisoformat(changed) + timedelta(days=interval_days(humidor))
