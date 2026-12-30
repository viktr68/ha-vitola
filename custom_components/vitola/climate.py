"""Humidor climate history and stability figures (SPEC §5a).

Everything is read from Home Assistant's own history when asked; nothing is
stored. Short periods use the recorder's raw history (purged after about
10 days by default), long ones the long-term statistics (hourly mean, min and
max), which exist only for sensors with a `state_class`.

Both sources are turned into *segments*: a stretch of time with a mean, a
lowest and a highest value. A raw state is a segment from when it was set
until the next state; a statistics row is a one-hour segment. The figures and
the graph's buckets are computed from segments, so they work the same for
either source.

The recorder is only in `after_dependencies`: without it every answer says
`no_recorder` and nothing fails.
"""

from __future__ import annotations

from bisect import bisect_left
from dataclasses import dataclass, replace
from datetime import date, datetime, time, timedelta
import logging
from typing import Any

from homeassistant.const import (
    ATTR_UNIT_OF_MEASUREMENT,
    STATE_ON,
    STATE_UNAVAILABLE,
    STATE_UNKNOWN,
    UnitOfTime,
)
from homeassistant.core import HomeAssistant, State
from homeassistant.helpers import entity_registry as er
from homeassistant.util import dt as dt_util

from . import calibration, pauses, recovery
from .const import DOMAIN
from .manager import VitolaManager

_LOGGER = logging.getLogger(__name__)

HOUR = timedelta(hours=1)
# The latest hour of statistics is written a little after the hour, so allow one missing.
MAX_GAP = timedelta(hours=2)
SWING_WINDOW = 24  # hours

# period: (length, preferred source, bucket size for the graph)
PERIODS: dict[str, tuple[timedelta, str, timedelta]] = {
    "24h": (timedelta(hours=24), "history", timedelta(minutes=5)),
    "7d": (timedelta(days=7), "history", timedelta(minutes=30)),
    "30d": (timedelta(days=30), "statistics", HOUR),
    "1y": (timedelta(days=365), "statistics", timedelta(days=1)),
}

# Statuses, per answer and per sensor.
OK = "ok"
NO_RECORDER = "no_recorder"
NO_SENSOR = "no_sensor"
NO_DATA = "no_data"
NO_STATISTICS = "no_statistics"


@dataclass(slots=True)
class Segment:
    """A stretch of time with its mean, lowest and highest value."""

    start: datetime
    end: datetime
    mean: float
    low: float
    high: float

    @property
    def seconds(self) -> float:
        return max((self.end - self.start).total_seconds(), 0.0)


def recorder_loaded(hass: HomeAssistant) -> bool:
    return "recorder" in hass.config.components


def _number(value: Any) -> float | None:
    try:
        number = float(value)
    except (TypeError, ValueError):
        return None
    return number if number == number else None  # NaN is no reading


def _round(value: float | None) -> float | None:
    return None if value is None else round(value, 1)


# --- Reading history ---------------------------------------------------------


def segments_from_states(states: list[State], start: datetime, end: datetime) -> list[Segment]:
    """Raw states as segments: each value lasts until the next state."""
    out: list[Segment] = []
    for state, following in zip(states, [*states[1:], None]):
        begin = max(state.last_updated, start)
        stop = min(following.last_updated if following else end, end)
        if stop <= begin or state.state in (STATE_UNAVAILABLE, STATE_UNKNOWN):
            continue
        value = _number(state.state)
        if value is not None:
            out.append(Segment(begin, stop, value, value, value))
    return out


def segments_from_statistics(rows: list[dict[str, Any]]) -> list[Segment]:
    """Hourly statistics rows (mean, min, max) as one-hour segments."""
    out: list[Segment] = []
    for row in rows:
        mean = _number(row.get("mean"))
        if mean is None:
            continue
        start = dt_util.utc_from_timestamp(row["start"])
        low = _number(row.get("min"))
        high = _number(row.get("max"))
        out.append(Segment(start, start + HOUR, mean, mean if low is None else low, mean if high is None else high))
    return out


async def _raw_states(hass: HomeAssistant, entity_id: str, start: datetime, end: datetime) -> list[State]:
    from homeassistant.components.recorder import get_instance, history  # noqa: PLC0415

    found = await get_instance(hass).async_add_executor_job(
        lambda: history.get_significant_states(
            hass,
            start,
            end,
            [entity_id],
            include_start_time_state=True,
            significant_changes_only=False,
            no_attributes=True,
        )
    )
    return [s for s in found.get(entity_id, []) if isinstance(s, State)]


async def _raw_segments(
    hass: HomeAssistant, entity_id: str, start: datetime, end: datetime
) -> list[Segment]:
    return segments_from_states(await _raw_states(hass, entity_id, start, end), start, end)


def clip(segments: list[Segment], start: datetime) -> list[Segment]:
    """The part of raw history from `start` on, as if it had been read from there."""
    return [replace(s, start=max(s.start, start)) for s in segments if s.end > start]


async def _statistics_segments(
    hass: HomeAssistant,
    entity_id: str,
    start: datetime,
    end: datetime,
    units: dict[str, str] | None = None,
) -> list[Segment]:
    from homeassistant.components.recorder import get_instance  # noqa: PLC0415
    from homeassistant.components.recorder.statistics import (  # noqa: PLC0415
        statistics_during_period,
    )

    found = await get_instance(hass).async_add_executor_job(
        statistics_during_period,
        hass,
        start,
        end,
        {entity_id},
        "hour",
        units,
        {"mean", "min", "max"},
    )
    return segments_from_statistics(found.get(entity_id, []))


def _missing_status(hass: HomeAssistant, entity_id: str) -> str:
    """Why statistics are empty: the sensor keeps none, or there is nothing yet."""
    state = hass.states.get(entity_id)
    if state is not None and not state.attributes.get("state_class"):
        return NO_STATISTICS
    return NO_DATA


def _unit(hass: HomeAssistant, entity_id: str) -> str | None:
    state = hass.states.get(entity_id)
    return state.attributes.get(ATTR_UNIT_OF_MEASUREMENT) if state else None


async def async_read(
    hass: HomeAssistant, entity_id: str, start: datetime, end: datetime, source: str
) -> tuple[str, str, list[Segment]]:
    """(status, source used, segments) for one sensor. Never raises."""
    if not recorder_loaded(hass):
        return NO_RECORDER, source, []
    try:
        if source == "history":
            segments = await _raw_segments(hass, entity_id, start, end)
            if segments:
                return OK, "history", segments
            source = "statistics"
        segments = await _statistics_segments(hass, entity_id, start, end)
    except Exception:  # noqa: BLE001 - history is a nice-to-have; never fail the panel
        _LOGGER.exception("Could not read the history of %s", entity_id)
        return NO_DATA, source, []
    if not segments:
        return _missing_status(hass, entity_id), source, []
    return OK, source, segments


# --- The door ----------------------------------------------------------------

# The graph gets at most this many openings (the latest); the figures count them all.
MAX_OPENINGS = 2000


def door_openings(
    states: list[State], start: datetime, end: datetime
) -> tuple[list[tuple[datetime, datetime, bool]], datetime | None]:
    """(opened, closed, counted) per opening, and when the door's history starts.

    An opening is the sensor going `on`; it lasts until the next state, whatever
    it is (closed, or unavailable: then we don't know, so it ends there). One
    already open when the period starts is kept for the graph but not counted.
    The times are the real ones; the caller clips them to the period.
    """
    if not states:
        return [], None
    data_from = max(states[0].last_updated, start)
    out: list[tuple[datetime, datetime, bool]] = []
    opened: datetime | None = None
    for state in states:
        is_open = state.state == STATE_ON
        if is_open and opened is None:
            opened = state.last_updated
        elif not is_open and opened is not None:
            # on -> on (an attribute change) stays one opening; anything else ends it.
            if state.last_updated > start:
                out.append((opened, min(state.last_updated, end), opened > start))
            opened = None
    if opened is not None:
        out.append((opened, end, opened > start))
    return out, data_from


def door_figures(
    openings: list[tuple[datetime, datetime, bool]], data_from: datetime, start: datetime, end: datetime
) -> dict[str, Any]:
    counted = [(a, b) for a, b, c in openings if c]
    clipped = [(max(a, start), b) for a, b, _ in openings]
    return {
        "count": len(counted),
        "longest_seconds": round(max(((b - a).total_seconds() for a, b in counted), default=0)),
        "open_seconds": round(sum((b - a).total_seconds() for a, b in clipped)),
        "data_from": data_from.isoformat(),
        "days": round((end - data_from).total_seconds() / 86400, 2),
    }


async def _door_states(hass: HomeAssistant, entity_id: str, start: datetime, end: datetime) -> list[State]:
    """The door's raw history. Never raises."""
    if not recorder_loaded(hass):
        return []
    try:
        return await _raw_states(hass, entity_id, start, end)
    except Exception:  # noqa: BLE001 - history is a nice-to-have; never fail the panel
        _LOGGER.exception("Could not read the history of %s", entity_id)
        return []


def door_climate(entity_id: str, states: list[State], start: datetime, end: datetime) -> dict[str, Any]:
    """How often the door was opened in the period, from raw history only.

    Binary sensors keep no long-term statistics, so a long period gets what the
    recorder still holds, and `data_from` says from when.
    """
    out: dict[str, Any] = {
        "entity_id": entity_id,
        "status": OK,
        "openings": [],
        "figures": None,
        # Filled in when the humidor has a humidity sensor too (SPEC §13.1).
        "visits": [],
        "recovery": None,
    }
    openings, data_from = door_openings(states, start, end)
    if data_from is None or data_from >= end:
        out["status"] = NO_DATA
        return out
    out["figures"] = door_figures(openings, data_from, start, end)
    out["openings"] = [
        [int(max(a, start).timestamp() * 1000), int(b.timestamp() * 1000)]
        for a, b, _ in openings[-MAX_OPENINGS:]
    ]
    return out


# --- Recovery ----------------------------------------------------------------


def door_recovery(
    states: list[State], raw: list[Segment], humidor: dict[str, Any], start: datetime, end: datetime
) -> tuple[list[recovery.Visit], dict[str, Any]] | None:
    """(the visits judged, their figures) from the door's and the humidity's raw history.

    Both are read from `recovery.LEAD` before `start`; visits that began before `start`
    are judged too, but not in the figures. None when one of them has no history.
    """
    openings, door_from = door_openings(states, start - recovery.LEAD, end)
    if door_from is None or door_from >= end or not raw:
        return None
    # One already open where the read starts has no beginning to measure from.
    found = recovery.visits([(a, b) for a, b, counted in openings if counted])
    recovery.judge(found, calibration.correct_segments(raw, humidor, "humidity"), humidor, end)
    figures_from = max(start, door_from, raw[0].start)
    return found, recovery.recovery([v for v in found if v.opened > start], figures_from)


def _visit_answer(visit: recovery.Visit) -> dict[str, Any]:
    return {
        "from": int(visit.opened.timestamp() * 1000),
        "until": int(visit.closed.timestamp() * 1000),
        "open_seconds": round(visit.open_time.total_seconds()),
        "result": visit.result,
        "change": visit.change,
        "minutes": visit.minutes,
    }


async def async_recovery_past(hass: HomeAssistant, humidor_id: str, end: datetime) -> float | None:
    """The recovery time's own average a month ago (minutes), from its sensor's long-term statistics."""
    entity_id = er.async_get(hass).async_get_entity_id("sensor", DOMAIN, f"{humidor_id}_recovery_time")
    if not entity_id or not recorder_loaded(hass):
        return None
    first, last = (end - ago for ago in recovery.PAST)
    try:
        # The user may have the sensor shown in hours; its statistics are in that unit too.
        hours = await _statistics_segments(hass, entity_id, first, last, {"duration": UnitOfTime.MINUTES})
    except Exception:  # noqa: BLE001 - history is a nice-to-have; never fail the panel
        _LOGGER.exception("Could not read the statistics of %s", entity_id)
        return None
    return round(sum(s.mean for s in hours) / len(hours), 1) if hours else None


async def async_recent(
    hass: HomeAssistant, humidor: dict[str, Any], end: datetime
) -> tuple[dict[str, Any] | None, dict[str, Any] | None]:
    """(the last 7 days' humidity figures, recovery's figures) for the humidor's sensors, from one history read."""
    length, source, _ = PERIODS["7d"]
    start = end - length
    band = (float(humidor["target_humidity_min"]), float(humidor["target_humidity_max"]))
    entity_id, door = humidor["humidity_entity"], humidor.get("door_entity")
    raw: list[Segment] = []
    found = None
    if door:
        since = end - recovery.LOOK_BACK
        _, used, raw = await async_read(hass, entity_id, since - recovery.LEAD, end, source)
        raw = raw if used == "history" else []
        found = door_recovery(
            await _door_states(hass, door, since - recovery.LEAD, end), raw, humidor, since, end
        )
    data = await async_sensor_climate(hass, entity_id, start, end, source, None, band, humidor, raw=raw)
    return data["figures"], found[1] if found else None


# --- Figures -----------------------------------------------------------------


def _hourly(segments: list[Segment]) -> list[tuple[datetime, float, float]]:
    """(hour, lowest, highest) for every hour that has a reading."""
    hours: dict[datetime, list[float]] = {}
    for seg in segments:
        hour = seg.start.replace(minute=0, second=0, microsecond=0)
        while hour < seg.end:
            slot = hours.setdefault(hour, [seg.low, seg.high])
            slot[0] = min(slot[0], seg.low)
            slot[1] = max(slot[1], seg.high)
            hour += HOUR
    return [(h, lo, hi) for h, (lo, hi) in sorted(hours.items())]


def largest_swing(segments: list[Segment]) -> dict[str, Any] | None:
    """The biggest gap between highest and lowest inside any 24 hours.

    `at` is when the later of the two extremes happened, so "on 3 Dec" points
    at the day the swing was complete.
    """
    hours = _hourly(segments)
    if not hours:
        return None
    best: tuple[float, datetime] | None = None
    starts = [h for h, _, _ in hours]
    for i, (first, _, _) in enumerate(hours):
        stop = bisect_left(starts, first + timedelta(hours=SWING_WINDOW), i)
        low_at = high_at = first
        low, high = hours[i][1], hours[i][2]
        for hour, lo, hi in hours[i:stop]:
            if lo < low:
                low, low_at = lo, hour
            if hi > high:
                high, high_at = hi, hour
        swing = high - low
        if best is None or swing > best[0] + 1e-9:
            best = (swing, max(low_at, high_at))
    assert best is not None
    return {"value": _round(best[0]), "at": best[1].isoformat()}


def figures(segments: list[Segment], band: tuple[float, float] | None = None) -> dict[str, Any] | None:
    """Average, lowest, highest, largest swing and (with a band) time in range."""
    total = sum(s.seconds for s in segments)
    if not segments or total <= 0:
        return None
    out: dict[str, Any] = {
        "average": _round(sum(s.mean * s.seconds for s in segments) / total),
        "min": _round(min(s.low for s in segments)),
        "max": _round(max(s.high for s in segments)),
        "swing": largest_swing(segments),
        "hours": round(total / 3600, 1),
        "data_from": segments[0].start.isoformat(),
    }
    if band is not None:
        low, high = band
        inside = sum(s.seconds for s in segments if low <= s.mean <= high)
        out["in_range"] = _round(100 * inside / total)
    return out


def buckets(segments: list[Segment], start: datetime, end: datetime, size: timedelta) -> list[list[Any]]:
    """The graph's points: [epoch ms, mean, min, max] per bucket that has data."""
    step = size.total_seconds()
    base = start.timestamp()
    count = max(int((end - start).total_seconds() // step) + 1, 1)
    acc: list[list[float] | None] = [None] * count  # [weighted sum, seconds, low, high]
    for seg in segments:
        a, b = seg.start.timestamp(), seg.end.timestamp()
        first = max(int((a - base) // step), 0)
        index = first
        while index < count:
            lo_t = base + index * step
            hi_t = lo_t + step
            if lo_t >= b:
                break
            overlap = min(b, hi_t) - max(a, lo_t)
            if overlap > 0:
                slot = acc[index]
                if slot is None:
                    acc[index] = [seg.mean * overlap, overlap, seg.low, seg.high]
                else:
                    slot[0] += seg.mean * overlap
                    slot[1] += overlap
                    slot[2] = min(slot[2], seg.low)
                    slot[3] = max(slot[3], seg.high)
            index += 1
    out: list[list[Any]] = []
    for index, slot in enumerate(acc):
        if slot is None or slot[1] <= 0:
            continue
        at = base + index * step  # the bucket's start
        out.append(
            [int(at * 1000), round(slot[0] / slot[1], 2), round(slot[2], 2), round(slot[3], 2)]
        )
    return out


# --- Answers for the panel ---------------------------------------------------


async def async_sensor_climate(
    hass: HomeAssistant,
    entity_id: str,
    start: datetime,
    end: datetime,
    source: str,
    bucket: timedelta | None,
    band: tuple[float, float] | None = None,
    humidor: dict[str, Any] | None = None,
    quantity: calibration.Quantity = "humidity",
    raw: list[Segment] | None = None,
) -> dict[str, Any]:
    """One sensor's figures (and graph points), corrected by the humidor's calibration (§5b).

    The figures leave out the time the humidor's alerts were paused; the points don't (§13.2).
    `raw` is the sensor's raw history up to `end` when it was read already, from `start` or before.
    """
    if source == "history" and (segments := clip(raw or [], start)):
        status, used = OK, source
    else:
        status, used, segments = await async_read(hass, entity_id, start, end, source)
    segments = calibration.correct_segments(segments, humidor, quantity)
    out: dict[str, Any] = {
        "entity_id": entity_id,
        "unit": _unit(hass, entity_id),
        "status": status,
        "source": used,
        "figures": figures(pauses.cut(segments, humidor), band),
    }
    # Readings, but all of them paused: still a graph to draw, so not "no data".
    if status == OK and not sum(s.seconds for s in segments):
        out["status"] = NO_DATA
    if bucket is not None:
        out["points"] = buckets(segments, start, end, bucket)
    return out


async def async_humidor_history(
    hass: HomeAssistant,
    manager: VitolaManager,
    humidor_id: str,
    period: str,
    *,
    series: bool = True,
    now: datetime | None = None,
) -> dict[str, Any]:
    """Series and stability figures for one humidor over one period."""
    humidor = manager.get("humidors", humidor_id)
    length, source, bucket = PERIODS[period]
    end = now or dt_util.utcnow()
    start = end - length
    band = (float(humidor["target_humidity_min"]), float(humidor["target_humidity_max"]))
    out: dict[str, Any] = {
        "humidor_id": humidor_id,
        "period": period,
        "start": start.isoformat(),
        "end": end.isoformat(),
        "target": {"min": band[0], "max": band[1]},
        "humidification_changed_on": humidor.get("humidification_changed_on"),
        "calibration": calibration.summary(humidor),
        "humidity": None,
        "temperature": None,
        "door": None,
        # The paused stretches, for the graph, and what the figures leave out (SPEC §13.2).
        "pauses": [
            [int(p.start.timestamp() * 1000), int(p.until.timestamp() * 1000), p.reason]
            for p in pauses.within(humidor, start, end)
        ],
        "paused": pauses.left_out(humidor, start, end),
        "in_target_since": None,
    }
    entities = {"humidity": humidor.get("humidity_entity"), "temperature": humidor.get("temperature_entity")}
    door = humidor.get("door_entity")
    if not any(entities.values()) and not door:
        out["status"] = NO_SENSOR
        return out
    if not recorder_loaded(hass):
        out["status"] = NO_RECORDER
        return out
    out["status"] = OK
    raw: list[Segment] = []
    if door and series:
        # Only for the graph screen: the card's 7-day line doesn't need it (SPEC §5a).
        states = await _door_states(hass, door, start - recovery.LEAD, end)
        out["door"] = door_climate(door, states, start, end)
        if entities["humidity"] and out["door"]["figures"]:
            since = max(start, end - recovery.LOOK_BACK)
            _, used, raw = await async_read(hass, entities["humidity"], since - recovery.LEAD, end, "history")
            raw = raw if used == "history" else []
            if found := door_recovery(states, raw, humidor, since, end):
                out["door"]["visits"] = [_visit_answer(v) for v in found[0] if v.closed > since]
                past = await async_recovery_past(hass, humidor_id, end) if found[1]["minutes"] is not None else None
                out["door"]["recovery"] = {
                    **found[1],
                    "month_ago": past,
                    "trend": recovery.trend(found[1]["minutes"], past),
                }
    for key, entity_id in entities.items():
        if entity_id:
            out[key] = await async_sensor_climate(
                hass,
                entity_id,
                start,
                end,
                source,
                bucket if series else None,
                band if key == "humidity" else None,
                humidor,
                key,  # type: ignore[arg-type]
                raw if key == "humidity" else None,
            )
    running = pauses.paused_at(humidor, end)
    if series and running and running.reason == pauses.SEASONING and entities["humidity"]:
        out["in_target_since"] = await async_in_target_since(hass, humidor, running.start, end)
    return out


def in_target_since(segments: list[Segment], band: tuple[float, float], end: datetime) -> datetime | None:
    """Since when every reading up to `end` was inside the band, or None when the latest is not.

    A long gap without a reading is a break: nobody knows what happened in it.
    """
    since: datetime | None = None
    edge = end
    for seg in reversed(segments):
        if edge - seg.end > MAX_GAP or not (band[0] <= seg.low and seg.high <= band[1]):
            break
        since = edge = seg.start
    return since


async def async_in_target_since(
    hass: HomeAssistant, humidor: dict[str, Any], start: datetime, end: datetime
) -> str | None:
    """How long a humidor being seasoned has held its target, whatever period is on screen (SPEC §13.2)."""
    entity_id = humidor["humidity_entity"]
    _, used, segments = await async_read(hass, entity_id, start, end, "history")
    if used == "history" and segments and segments[0].start - start > MAX_GAP:
        # Seasoning can take longer than the recorder keeps its history: the hours before it from statistics.
        first = segments[0].start
        _, _, hours = await async_read(hass, entity_id, start, first, "statistics")
        segments = [s for s in hours if s.start < first] + segments
    segments = calibration.correct_segments(segments, humidor, "humidity")
    band = (float(humidor["target_humidity_min"]), float(humidor["target_humidity_max"]))
    since = in_target_since(segments, band, end)
    return since.isoformat() if since else None


def _purchase_humidors(manager: VitolaManager, purchase_id: str) -> list[str]:
    """The humidors a purchase's sticks are in now; once all are gone, the ones its reviews name.

    Moves are not tracked over time, so this is the best honest answer (SPEC §5a).
    """
    found = [h["humidor_id"] for h in manager.data["holdings"].values() if h["purchase_id"] == purchase_id]
    if not found:
        found = [
            r["humidor_id"]
            for r in sorted(manager.data["reviews"].values(), key=lambda r: r.get("started_at") or "")
            if r.get("purchase_id") == purchase_id and r.get("humidor_id")
        ]
    return [h for h in dict.fromkeys(found) if h in manager.data["humidors"]]


def _local_midnight(day: str) -> datetime:
    return dt_util.as_utc(
        datetime.combine(date.fromisoformat(day), time.min, tzinfo=dt_util.get_default_time_zone())
    )


def _average_since(segments: list[Segment], since: datetime) -> dict[str, Any] | None:
    picked = [s for s in segments if s.start >= since]
    total = sum(s.seconds for s in picked)
    if not picked or total <= 0:
        return None
    return {
        "average": _round(sum(s.mean * s.seconds for s in picked) / total),
        "data_from": picked[0].start.isoformat(),
        "hours": round(total / 3600, 1),
    }


async def async_cigar_purchases(
    hass: HomeAssistant, manager: VitolaManager, cigar_id: str, *, now: datetime | None = None
) -> dict[str, Any]:
    """The climate each of a cigar's purchases rested in, from long-term statistics."""
    manager.get("cigars", cigar_id)
    if not recorder_loaded(hass):
        return {"status": NO_RECORDER, "purchases": []}
    end = now or dt_util.utcnow()
    wanted: list[tuple[str, str, datetime]] = []  # purchase, humidor, since
    for purchase in manager.data["purchases"].values():
        if purchase["cigar_id"] != cigar_id:
            continue
        since = _local_midnight(manager.resting_since(purchase["id"]))
        for humidor_id in _purchase_humidors(manager, purchase["id"]):
            wanted.append((purchase["id"], humidor_id, since))

    # One statistics read per sensor, from the earliest date any purchase needs.
    earliest: dict[str, datetime] = {}
    for _, humidor_id, since in wanted:
        humidor = manager.data["humidors"][humidor_id]
        for entity_id in (humidor.get("humidity_entity"), humidor.get("temperature_entity")):
            if entity_id:
                earliest[entity_id] = min(since, earliest.get(entity_id, since))
    read: dict[str, tuple[str, list[Segment]]] = {}
    for entity_id, since in earliest.items():
        if since >= end:
            read[entity_id] = (NO_DATA, [])
            continue
        status, _, segments = await async_read(hass, entity_id, since, end, "statistics")
        read[entity_id] = (status, segments)

    out: list[dict[str, Any]] = []
    for purchase_id, humidor_id, since in wanted:
        humidor = manager.data["humidors"][humidor_id]
        entry: dict[str, Any] = {
            "purchase_id": purchase_id,
            "humidor_id": humidor_id,
            "since": since.isoformat(),
        }
        for key in ("humidity", "temperature"):
            entity_id = humidor.get(f"{key}_entity")
            if not entity_id:
                continue
            status, segments = read[entity_id]
            segments = calibration.correct_segments(segments, humidor, key)  # type: ignore[arg-type]
            segments = pauses.cut(segments, humidor)
            average = _average_since(segments, since) if status == OK else None
            entry[key] = {
                "entity_id": entity_id,
                "unit": _unit(hass, entity_id),
                "status": status if status != OK or average else NO_DATA,
                **(average or {}),
            }
        if "humidity" in entry or "temperature" in entry:
            out.append(entry)
    return {"status": OK, "purchases": out}
