"""calendar.vitola: ready dates, humidification due dates and (opt-in) smokes (SPEC §6a).

Read-only. Every event is an all-day event computed from stored records when
asked for; nothing is stored for the calendar.
"""

from __future__ import annotations

from collections.abc import Callable
from datetime import date, datetime, timedelta
from functools import partial
from typing import Any

from homeassistant.components.calendar import CalendarEntity, CalendarEvent
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback
from homeassistant.util import dt as dt_util

from . import VitolaConfigEntry, aging, calibration
from .entity import VitolaEntity, collection_device
from .humidification import due_on, interval_days
from .manager import VitolaManager
from .models import hidden
from .messages import render


async def async_setup_entry(
    hass: HomeAssistant,
    entry: VitolaConfigEntry,
    async_add_entities: AddConfigEntryEntitiesCallback,
) -> None:
    async_add_entities([VitolaCalendar(entry.runtime_data.manager, entry)])


def _day(start: date, summary: str, uid: str, **extra: Any) -> CalendarEvent:
    """One all-day event; the end date is exclusive."""
    return CalendarEvent(
        start=start, end=start + timedelta(days=1), summary=summary, uid=uid, **extra
    )


def _form(key: str, count: Any) -> str:
    """`<key>_one` or `<key>_other` (the panel's renderer takes plain strings, so plurals
    are two keys rather than a {one, other} value)."""
    return f"{key}_{'one' if count == 1 else 'other'}"


def _score(value: float | None) -> str:
    if value is None:
        return ""
    return f", {int(value) if float(value).is_integer() else value}"


# An event's day, and what writes the event itself.
type Draft = tuple[date, Callable[[], CalendarEvent]]


def _order(event: CalendarEvent) -> tuple[date, str]:
    return event.start, event.summary


def calendar_events(
    manager: VitolaManager, first: date | None = None, last: date | None = None
) -> list[CalendarEvent]:
    """The events from `first` through `last` (both optional), in order of start."""
    return sorted(
        (
            write()
            for day, write in _drafts(manager)
            if (first is None or day >= first) and (last is None or day <= last)
        ),
        key=_order,
    )


def next_event(manager: VitolaManager, today: date) -> CalendarEvent | None:
    """Today's first event, or the next one. Read on every change, so only its day is written."""
    coming = [draft for draft in _drafts(manager) if draft[0] >= today]
    if not coming:
        return None
    day = min(draft[0] for draft in coming)
    return min((write() for start, write in coming if start == day), key=_order)


def _drafts(manager: VitolaManager) -> list[Draft]:
    """Every event the calendar holds, in no order."""
    data = manager.data
    drafts: list[Draft] = []
    # No user to ask: the server's language, with English for what it lacks (SPEC §6c).
    lang = manager.hass.config.language

    def text(key: str, **params: Any) -> str:
        return render(f"calendar.{key}", lang, **params)

    left = manager.purchase_sticks()
    humidors_of = manager.purchase_humidors()

    def where(purchase: dict[str, Any]) -> str | None:
        return ", ".join(humidors_of.get(purchase["id"], ())) or None

    def write_ready(purchase: dict[str, Any], day: date) -> CalendarEvent:
        sticks = left[purchase["id"]]
        unit = purchase["aging_goal_unit"] or "months"
        goal = purchase["aging_goal"]
        return _day(
            day,
            text("ready", cigar=manager.cigar_label(purchase["cigar_id"])),
            f"ready-{purchase['id']}",
            description=text(
                "ready_description",
                sticks=text(_form("sticks", sticks), count=sticks),
                goal=text(_form(f"goal_{unit}", goal), count=goal),
            ),
            location=where(purchase),
        )

    def write_smoke_by(purchase: dict[str, Any], day: date) -> CalendarEvent:
        sticks = left[purchase["id"]]
        return _day(
            day,
            text("smoke_by", cigar=manager.cigar_label(purchase["cigar_id"])),
            f"smoke-by-{purchase['id']}",
            description=text("smoke_by_description", sticks=text(_form("sticks", sticks), count=sticks)),
            location=where(purchase),
        )

    def write_humidification(humidor: dict[str, Any], day: date) -> CalendarEvent:
        return _day(
            day,
            text("humidification", humidor=humidor["name"]),
            f"humidification-{humidor['id']}",
            description=text(
                "humidification_description",
                changed_on=humidor["humidification_changed_on"],
                days=interval_days(humidor),
            ),
        )

    def write_calibration(humidor: dict[str, Any], day: date) -> CalendarEvent:
        last = calibration.last_calibrated(humidor, "humidity")
        months = humidor["calibration_reminder_months"]
        every = text(_form("calibration_every", months), count=months)
        return _day(
            day,
            text("calibration", humidor=humidor["name"]),
            f"calibration-{humidor['id']}",
            description=(
                text(
                    "calibration_description",
                    calibrated_on=dt_util.as_local(dt_util.parse_datetime(last)).date().isoformat(),
                    every=every,
                )
                if last
                else text("calibration_never", every=every)
            ),
        )

    def write_smoked(review: dict[str, Any], day: date) -> CalendarEvent:
        place = data["places"].get(review.get("place_id") or "")
        score = manager.score_on_scale(review.get("score"))
        return _day(
            day,
            text("smoked", cigar=manager.cigar_label(review["cigar_id"]), score=_score(score)),
            f"review-{review['id']}",
            location=place["name"] if place else None,
        )

    def add(day: date | None, write: Callable[..., CalendarEvent], record: dict[str, Any]) -> None:
        if day is not None:
            drafts.append((day, partial(write, record, day)))

    for purchase in data["purchases"].values():
        if left.get(purchase["id"]):
            # The day its goal is reached, and the last day of its smoke-by window (SPEC §4a).
            add(aging.ready_on(purchase), write_ready, purchase)
            add(aging.smoke_by_on(purchase), write_smoke_by, purchase)

    for humidor in data["humidors"].values():
        # The next change of packs or beads.
        if not humidor.get("archived"):
            add(due_on(humidor), write_humidification, humidor)
        # The next hygrometer calibration, when a reminder is set (SPEC §5b).
        add(calibration.reminder_on(humidor), write_calibration, humidor)

    # Smokes from the journal, only when the user turned it on.
    if manager.settings.get("calendar_smokes"):
        for review in data["reviews"].values():
            if hidden(review):  # a blind tasting not yet revealed (SPEC §4c)
                continue
            started = dt_util.parse_datetime(review["started_at"] or "")
            if started is not None:
                add(dt_util.as_local(started).date(), write_smoked, review)

    return drafts


def _local(day: date) -> datetime:
    return dt_util.start_of_local_day(day)


class VitolaCalendar(VitolaEntity, CalendarEntity):
    """Read-only calendar on the Vitola device."""

    # No name of its own: it takes the device's, so it is calendar.vitola.
    _attr_name = None
    _attr_initial_color = "#8d6e63"

    def __init__(self, manager: VitolaManager, entry: VitolaConfigEntry) -> None:
        super().__init__(manager)
        self._attr_unique_id = f"{entry.entry_id}_calendar"
        self._attr_device_info = collection_device(entry)

    @property
    def event(self) -> CalendarEvent | None:
        """The event going on now, or the next one (computed fresh: dates move at midnight)."""
        return next_event(self.manager, dt_util.now().date())

    async def async_get_events(
        self, hass: HomeAssistant, start_date: datetime, end_date: datetime
    ) -> list[CalendarEvent]:
        """Events that overlap the range: end after its start, start before its end."""
        return [
            e
            for e in calendar_events(
                self.manager,
                dt_util.as_local(start_date).date(),
                dt_util.as_local(end_date).date(),
            )
            if _local(e.end) > start_date and _local(e.start) < end_date
        ]
