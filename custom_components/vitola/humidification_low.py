"""Humidification running low, judged from the readings (SPEC §5c).

Boveda packs and beads give out slowly: the humidor's humidity drifts down for
days before it leaves the target range. Once a day (and at startup) this reads
the last 14 days of hourly long-term statistics of the humidor's humidity
sensor, corrected through `calibration.correct_segments`, and fits a straight
line (least squares) through the daily means. A steady fall that has reached
the bottom of the target range marks the humidor "looks like it is running
low". It is a hint, never a fact: a door left open, a heat wave or a humidor
still seasoning can look the same, so every text says "looks like".

Without long-term statistics there is no state, never a guess.
"""

from __future__ import annotations

from datetime import date, datetime, time, timedelta
import logging
from typing import Any

from homeassistant.core import CALLBACK_TYPE, HomeAssistant, callback
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers.event import async_track_time_change
from homeassistant.util import dt as dt_util

from . import calibration, climate, pauses
from .const import DOMAIN
from .humidification import NOTHING_TO_CHANGE
from .manager import Change, VitolaManager

_LOGGER = logging.getLogger(__name__)

EVENT_HUMIDIFICATION_LOW = "humidification_low"

# The fit (SPEC §5c).
WINDOW_DAYS = 14  # complete local days before today
MIN_DAYS = 7  # days with a daily mean needed for a fit
MIN_HOURS = 12  # hours of statistics a day needs to count
MAX_SLOPE = -0.15  # % per day: at least about 1 % a week downwards
MIN_FIT = 0.6  # R²: the line explains most of the day-to-day change
MARGIN = 1.0  # the latest day is at or under the target's lower edge + this
MAX_AGE_DAYS = 2  # the latest day with data is yesterday or the day before


def eligible(humidor: dict[str, Any]) -> bool:
    """Packs or beads, a linked humidity sensor, not archived."""
    return bool(
        humidor.get("humidity_entity")
        and humidor.get("humidification") not in (*NOTHING_TO_CHANGE, None)
        and not humidor.get("archived")
    )


def window_start(humidor: dict[str, Any], today: date) -> date:
    """The first day the fit may use.

    Fourteen days back, but never the day of (or before) a humidification change,
    a humidity calibration or the end of a pause (SPEC §13.2): new packs take a while to settle, and a
    calibration's offset starts that day, so the corrected history steps there
    and the day before it the sensor sat in the test (salt, a Boveda pack).
    """
    start = today - timedelta(days=WINDOW_DAYS)
    changed = humidor.get("humidification_changed_on")
    if changed:
        start = max(start, date.fromisoformat(changed) + timedelta(days=1))
    found = calibration.changes(humidor, "humidity")
    if found:
        start = max(start, dt_util.as_local(found[-1][0]).date() + timedelta(days=1))
    ended = pauses.last_end(humidor)
    if ended:
        start = max(start, dt_util.as_local(ended).date() + timedelta(days=1))
    return start


def daily_means(segments: list[climate.Segment]) -> list[tuple[date, float]]:
    """The mean of each local day's hourly means, for days with enough hours."""
    days: dict[date, list[float]] = {}
    for seg in segments:
        days.setdefault(dt_util.as_local(seg.start).date(), []).append(seg.mean)
    return [(day, sum(v) / len(v)) for day, v in sorted(days.items()) if len(v) >= MIN_HOURS]


def fit(days: list[tuple[date, float]]) -> tuple[float, float]:
    """(slope in % per day, R²) of a least-squares line through the daily means."""
    first = days[0][0].toordinal()
    xs = [d.toordinal() - first for d, _ in days]
    ys = [v for _, v in days]
    n = len(xs)
    mean_x, mean_y = sum(xs) / n, sum(ys) / n
    sxx = sum((x - mean_x) ** 2 for x in xs)
    sxy = sum((x - mean_x) * (y - mean_y) for x, y in zip(xs, ys))
    syy = sum((y - mean_y) ** 2 for y in ys)
    if sxx == 0:
        return 0.0, 0.0
    slope = sxy / sxx
    r2 = (sxy * sxy) / (sxx * syy) if syy else 0.0
    return slope, r2


def judge(humidor: dict[str, Any], days: list[tuple[date, float]], today: date) -> dict[str, Any] | None:
    """The state for these daily means, or None when they don't say it is running low."""
    if len(days) < MIN_DAYS:
        return None
    latest_on, latest = days[-1]
    if (today - latest_on).days > MAX_AGE_DAYS:
        return None
    slope, r2 = fit(days)
    if slope > MAX_SLOPE or r2 < MIN_FIT:
        return None
    if round(latest, 1) > float(humidor["target_humidity_min"]) + MARGIN:
        return None
    return {
        "latest": round(latest, 1),
        "latest_on": latest_on.isoformat(),
        "slope": round(slope, 2),
        "fit": round(r2, 2),
        "days": len(days),
        "from": days[0][0].isoformat(),
    }


async def async_judge(hass: HomeAssistant, humidor: dict[str, Any], today: date) -> dict[str, Any] | None:
    """Read the statistics and judge one humidor. None without statistics, or while paused."""
    if not eligible(humidor) or pauses.paused_at(humidor) or not climate.recorder_loaded(hass):
        return None
    first = window_start(humidor, today)
    if (today - first).days < MIN_DAYS:
        return None
    tz = dt_util.get_default_time_zone()
    start = dt_util.as_utc(datetime.combine(first, time.min, tzinfo=tz))
    end = dt_util.as_utc(datetime.combine(today, time.min, tzinfo=tz))
    status, _, segments = await climate.async_read(hass, humidor["humidity_entity"], start, end, "statistics")
    if status != climate.OK:
        return None
    segments = calibration.correct_segments(segments, humidor, "humidity")
    return judge(humidor, daily_means(segments), today)


def told_key(humidor: dict[str, Any]) -> str:
    return humidor.get("humidification_changed_on") or ""


class HumidificationWatch:
    """Checks every humidor at startup, just after each midnight and when its inputs change."""

    def __init__(self, hass: HomeAssistant, manager: VitolaManager, entry_id: str) -> None:
        self.hass = hass
        self.manager = manager
        self.entry_id = entry_id
        self._inputs: dict[str, tuple] = {}

    @callback
    def async_start(self) -> CALLBACK_TYPE:
        unsubs = [
            async_track_time_change(self.hass, self._daily, hour=0, minute=5, second=0),
            self.manager.async_add_listener(self._changed),
        ]
        self.hass.async_create_task(self.async_check(), eager_start=False)

        @callback
        def stop() -> None:
            for unsub in unsubs:
                unsub()

        return stop

    @staticmethod
    def _key(humidor: dict[str, Any]) -> tuple:
        return (
            eligible(humidor),
            humidor.get("humidity_entity"),
            humidor.get("target_humidity_min"),
            humidor.get("humidification_changed_on"),
            repr(calibration.changes(humidor, "humidity")),
            calibration.current_offset(humidor, "humidity"),
            pauses.paused_at(humidor),
            pauses.last_end(humidor),
        )

    @callback
    def _daily(self, _now: datetime) -> None:
        self.hass.async_create_task(self.async_check(), eager_start=False)

    @callback
    def _changed(self, change: Change) -> None:
        if change.collection != "humidors" or not change.record_id:
            return
        humidor = self.manager.data["humidors"].get(change.record_id)
        if humidor is None:
            self._inputs.pop(change.record_id, None)
            return
        if self._inputs.get(change.record_id) != self._key(humidor):
            self.hass.async_create_task(self.async_check([change.record_id]), eager_start=False)

    async def async_check(self, humidor_ids: list[str] | None = None) -> None:
        """Judge the humidors (all when None) and store, and tell, what changed."""
        today = self.manager.today()
        for humidor_id in humidor_ids or list(self.manager.data["humidors"]):
            humidor = self.manager.data["humidors"].get(humidor_id)
            if humidor is None:
                continue
            self._inputs[humidor_id] = self._key(humidor)
            try:
                state = await async_judge(self.hass, humidor, today)
            except Exception:  # noqa: BLE001 - a hint; never fail the integration
                _LOGGER.exception("Could not judge the humidification of %s", humidor.get("name"))
                state = None
            if humidor_id not in self.manager.data["humidors"]:
                continue
            self.apply(humidor, state)

    @callback
    def apply(self, humidor: dict[str, Any], state: dict[str, Any] | None) -> None:
        """Store a judgement; fire the event once per humidification change.

        Not an edit, so `updated_at` stays as it was.
        """
        old = humidor.get("humidification_low")
        if state is not None and old:
            state["since"] = old.get("since") or state["latest_on"]
        elif state is not None:
            state["since"] = self.manager.today().isoformat()
        fire = state is not None and humidor.get("humidification_low_told") != told_key(humidor)
        if state == old and not fire:
            return
        humidor["humidification_low"] = state
        if fire:
            humidor["humidification_low_told"] = told_key(humidor)
        self.manager._changed(Change("updated", "humidors", humidor["id"]))  # noqa: SLF001
        if fire:
            assert state is not None
            self.manager._fire(  # noqa: SLF001
                EVENT_HUMIDIFICATION_LOW,
                {
                    "humidor_id": humidor["id"],
                    "humidor": humidor["name"],
                    "entity_id": er.async_get(self.hass).async_get_entity_id(
                        "sensor", DOMAIN, f"{humidor['id']}_humidification_age"
                    ),
                    "humidity": state["latest"],
                    "target_min": humidor["target_humidity_min"],
                    "slope": state["slope"],
                    "days": state["days"],
                    "changed_on": humidor.get("humidification_changed_on"),
                },
            )
