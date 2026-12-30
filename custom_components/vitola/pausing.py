"""Pausing and resuming a humidor's humidity alert, and ending a pause on time (SPEC §13.2).

What a pause means for the readings is in `pauses.py`; this is the writing side. A stored
pause also has `ended`: None while it runs (or ran out while Home Assistant was off), then
`expired` or `resumed`, so its end is told once.
"""

from __future__ import annotations

from datetime import datetime, timedelta
from typing import Any

from homeassistant.core import CALLBACK_TYPE, HomeAssistant, callback
from homeassistant.helpers.event import async_track_point_in_utc_time
from homeassistant.util import dt as dt_util

from . import pauses
from .manager import Change, VitolaError, VitolaManager

EVENT_ALERTS_PAUSED = "alerts_paused"
EVENT_ALERTS_RESUMED = "alerts_resumed"

# A chosen end time has no seconds, so "in an hour" may be a little short of one.
_SLACK = timedelta(minutes=1)


def _running(humidor: dict[str, Any], now: datetime) -> dict[str, Any] | None:
    """The stored entry of the pause the humidor is in now."""
    entries = humidor.get("pauses") or []
    if not entries or not pauses.paused_at({"pauses": entries[-1:]}, now):
        return None
    return entries[-1]


def summary(humidor: dict[str, Any], entry: dict[str, Any] | None, now: datetime) -> dict[str, Any]:
    """A humidor's pause as the actions and commands return it."""
    entry = entry or {}
    return {
        "humidor_id": humidor["id"],
        "humidor": humidor["name"],
        "paused": _running(humidor, now) is not None,
        "from": entry.get("from"),
        "until": entry.get("until"),
        "reason": entry.get("reason"),
    }


def _fire(manager: VitolaManager, event: str, humidor: dict[str, Any], entry: dict[str, Any]) -> None:
    data = {
        "humidor_id": humidor["id"],
        "humidor": humidor["name"],
        "reason": entry["reason"],
        "until": entry["until"],
    }
    if event == EVENT_ALERTS_RESUMED:
        data["ended"] = entry["ended"]
    manager._fire(event, data)  # noqa: SLF001


def _store(manager: VitolaManager, humidor: dict[str, Any], entries: list[dict[str, Any]]) -> None:
    # A new list, so nothing that holds the old one sees it change.
    humidor["pauses"] = entries[-pauses.KEPT :]
    humidor["updated_at"] = dt_util.utcnow().isoformat()
    manager._changed(Change("updated", "humidors", humidor["id"]))  # noqa: SLF001


def pause(
    manager: VitolaManager,
    humidor_id: str,
    *,
    reason: str = pauses.OTHER,
    hours: float | None = None,
    days: float | None = None,
    until: datetime | None = None,
    now: datetime | None = None,
) -> dict[str, Any]:
    """Pause a humidor's alert, or change the end and reason of the pause it is in.

    With no length, the one offered for the reason. A pause always has an end.
    """
    humidor = manager.get("humidors", humidor_id)
    if reason not in pauses.REASONS:
        raise VitolaError("invalid", "invalid_value", error=f"reason {reason}")
    now = now or dt_util.utcnow()
    try:
        if until is not None:
            end = dt_util.as_utc(until)
        elif hours is not None or days is not None:
            end = now + timedelta(hours=hours or 0, days=days or 0)
        else:
            end = now + pauses.OFFERED[reason]
    except (OverflowError, ValueError) as err:
        raise VitolaError("invalid", "pause_length") from err
    if not pauses.SHORTEST - _SLACK <= end - now <= pauses.LONGEST + _SLACK:
        raise VitolaError("invalid", "pause_length")
    entries = list(humidor.get("pauses") or [])
    running = _running(humidor, now)
    entry = {
        "from": running["from"] if running else now.isoformat(),
        "until": end.isoformat(),
        "reason": reason,
        "ended": None,
    }
    if running:
        entries.pop()
    else:
        # One that ran out this very moment is told before the new one starts.
        expire(manager, humidor, now)
        entries = list(humidor.get("pauses") or [])
    _store(manager, humidor, [*entries, entry])
    _fire(manager, EVENT_ALERTS_PAUSED, humidor, entry)
    return summary(humidor, entry, now)


def resume(manager: VitolaManager, humidor_id: str, *, now: datetime | None = None) -> dict[str, Any]:
    """End the pause a humidor is in now. Without one, nothing happens."""
    humidor = manager.get("humidors", humidor_id)
    now = now or dt_util.utcnow()
    running = _running(humidor, now)
    if running is None:
        return summary(humidor, None, now)
    entry = {**running, "until": now.isoformat(), "ended": pauses.RESUMED}
    _store(manager, humidor, [*humidor["pauses"][:-1], entry])
    _fire(manager, EVENT_ALERTS_RESUMED, humidor, entry)
    return summary(humidor, entry, now)


def calibrated(manager: VitolaManager, humidor_id: str, *, now: datetime | None = None) -> None:
    """A calibration was saved: a running "calibrating" pause ends once the sensor has settled."""
    humidor = manager.get("humidors", humidor_id)
    now = now or dt_util.utcnow()
    running = _running(humidor, now)
    if running and running.get("reason") == pauses.CALIBRATING:
        pause(manager, humidor_id, reason=pauses.CALIBRATING, until=now + pauses.SETTLE, now=now)


def _overdue(humidor: dict[str, Any], now: datetime) -> list[dict[str, Any]]:
    """Stored pauses that are over but not marked so."""
    return [
        e
        for e in humidor.get("pauses") or []
        if isinstance(e, dict) and not e.get("ended") and not pauses.paused_at({"pauses": [e]}, now)
    ]


def settle(humidor: dict[str, Any], now: datetime | None = None) -> None:
    """Mark pauses that are over as ended without telling anyone (a restored file, §8a)."""
    stored = humidor.get("pauses")
    # An edited file can hold anything; only pauses that can be read are kept.
    humidor["pauses"] = [e for e in stored if pauses.stretches({"pauses": [e]})] if isinstance(stored, list) else []
    for entry in _overdue(humidor, now or dt_util.utcnow()):
        entry["ended"] = pauses.EXPIRED


@callback
def expire(manager: VitolaManager, humidor: dict[str, Any], now: datetime | None = None) -> None:
    """End a humidor's pause whose time has come, and tell it. Not an edit: `updated_at` stays."""
    over = _overdue(humidor, now or dt_util.utcnow())
    if not over:
        return
    for entry in over:
        entry["ended"] = pauses.EXPIRED
    manager._changed(Change("updated", "humidors", humidor["id"]))  # noqa: SLF001
    if over[-1].get("until") and over[-1].get("reason"):
        _fire(manager, EVENT_ALERTS_RESUMED, humidor, over[-1])


class PauseWatch:
    """Ends each pause at its time, also one that ran out while Home Assistant was off."""

    def __init__(self, hass: HomeAssistant, manager: VitolaManager) -> None:
        self.hass = hass
        self.manager = manager
        self._unsub_timer: CALLBACK_TYPE | None = None

    @callback
    def async_start(self) -> CALLBACK_TYPE:
        """Watch from now on; returns the function that stops watching."""
        self._check()
        unsub_changes = self.manager.async_add_listener(self._changed)

        @callback
        def stop() -> None:
            unsub_changes()
            self._cancel()

        return stop

    @callback
    def _changed(self, change: Change) -> None:
        if change.collection == "humidors":
            self._schedule()

    @callback
    def _cancel(self) -> None:
        if self._unsub_timer:
            self._unsub_timer()
            self._unsub_timer = None

    @callback
    def _schedule(self) -> None:
        """One timer, for the pause that ends first."""
        self._cancel()
        ends = [
            p.until
            for h in self.manager.data["humidors"].values()
            for p in pauses.stretches({"pauses": [e for e in h.get("pauses") or [] if isinstance(e, dict) and not e.get("ended")]})
        ]
        if ends:
            self._unsub_timer = async_track_point_in_utc_time(
                self.hass, self._fired, max(min(ends), dt_util.utcnow())
            )

    @callback
    def _fired(self, _now: datetime) -> None:
        self._unsub_timer = None
        self._check()

    @callback
    def _check(self) -> None:
        for humidor in list(self.manager.data["humidors"].values()):
            expire(self.manager, humidor)
        self._schedule()
