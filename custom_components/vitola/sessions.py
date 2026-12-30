"""Live smoke sessions (SPEC §9d).

A session is a smoke still burning. It lives in the store (collection
`sessions`), so it survives closing the app, a restart and a second device.
One per HA user; actions called without a user (automations) share one slot.

Stock: a stick from a humidor leaves stock when the session starts, like
saving a review; cancelling puts it back where it came from. Finishing turns
the session into a review straight away, so nothing is lost when no more is
written. A session left running is closed into a review after SESSION_LIMIT.
"""

from __future__ import annotations

from datetime import datetime, timedelta
import logging
from typing import Any

import voluptuous as vol

from homeassistant.core import CALLBACK_TYPE, HomeAssistant, callback
from homeassistant.helpers.event import async_track_point_in_utc_time
from homeassistant.util import dt as dt_util

from .conditions import async_conditions
from .manager import Change, VitolaError, VitolaManager
from .models import LIVE_MARKS, SESSION_UPDATE_SCHEMA, SETTINGS, empty_thirds

_LOGGER = logging.getLogger(__name__)

# Events on event.vitola_activity (SPEC §6).
EVENT_SMOKE_STARTED = "smoke_started"
EVENT_SMOKE_FINISHED = "smoke_finished"

# A session still running after this long is closed by Vitola.
SESSION_LIMIT = timedelta(hours=4)
MAX_DURATION_MIN = 600  # the review's own limit


def _now() -> str:
    return dt_util.utcnow().isoformat()


def _started(session: dict[str, Any]) -> datetime:
    return dt_util.parse_datetime(session["started_at"]) or dt_util.utcnow()


def running(manager: VitolaManager) -> list[dict[str, Any]]:
    """Every running session, oldest first."""
    return sorted(manager.data["sessions"].values(), key=lambda s: s["started_at"])


def session_of(manager: VitolaManager, user_id: str | None) -> dict[str, Any] | None:
    """The session `user_id` has running, if any."""
    return next((s for s in manager.data["sessions"].values() if s["smoked_by"] == user_id), None)


def check_free(manager: VitolaManager, user_id: str | None) -> None:
    """Refuse a second smoke for the same user."""
    if existing := session_of(manager, user_id):
        raise VitolaError("busy", "smoke_already_going", cigar=manager.cigar_label(existing["cigar_id"]))


def pick(manager: VitolaManager, session_id: str | None, user_id: str | None) -> dict[str, Any]:
    """The named session; else the caller's; else the only one running."""
    if session_id:
        return manager.get("sessions", session_id)
    if own := session_of(manager, user_id):
        return own
    sessions = running(manager)
    if len(sessions) == 1:
        return sessions[0]
    if not sessions:
        raise VitolaError("not_found", "no_smoke_going")
    raise VitolaError("invalid", "several_smokes_going")


def default_place(manager: VitolaManager, user_id: str | None) -> str | None:
    """The home place this user smoked at last; else anyone's; else the first home place."""
    places = manager.data["places"]
    homes = {pid for pid, p in places.items() if p["is_home"]}
    reviews = sorted(manager.data["reviews"].values(), key=lambda r: r["started_at"] or "", reverse=True)
    for mine_only in (True, False):
        for review in reviews:
            if review["place_id"] in homes and (not mine_only or review["smoked_by"] == user_id):
                return review["place_id"]
    indoor = [pid for pid in homes if places[pid]["setting"] == "indoor"]
    return next(iter(sorted(indoor, key=lambda p: places[p]["created_at"])), next(iter(homes), None))


def summary(manager: VitolaManager, session: dict[str, Any]) -> dict[str, Any]:
    """What events, the binary sensor and actions tell about a session."""
    place = manager.data["places"].get(session["place_id"] or "")
    return {
        "session_id": session["id"],
        "cigar_id": session["cigar_id"],
        "cigar": manager.cigar_label(session["cigar_id"]),
        "place_id": session["place_id"],
        "place": place["name"] if place else None,
        "is_home": place["is_home"] if place else None,
        "setting": session["setting"],
        "started_at": session["started_at"],
        "smoked_by": session["smoked_by"],
        "from_stock": session["from_stock"],
    }


def _clean(values: dict[str, Any]) -> dict[str, Any]:
    try:
        return SESSION_UPDATE_SCHEMA(values)
    except vol.Invalid as err:
        raise VitolaError("invalid", "invalid_value", error=str(err)) from err


def _check_start_time(started_at: str | None) -> None:
    if started_at and (dt_util.parse_datetime(started_at) or dt_util.utcnow()) > dt_util.utcnow() + timedelta(minutes=1):
        raise VitolaError("invalid", "smoke_in_future")


def start(
    manager: VitolaManager,
    *,
    holding_id: str | None = None,
    cigar_id: str | None = None,
    place_id: str | None = None,
    setting: str | None = None,
    started_at: Any = None,
    pairing_drink: str | None = None,
    user_id: str | None = None,
) -> dict[str, Any]:
    """Light one. With a holding the stick leaves stock now."""
    check_free(manager, user_id)
    holding = manager.get("holdings", holding_id) if holding_id else None
    if holding is not None:
        cigar_id = manager.get("purchases", holding["purchase_id"])["cigar_id"]
    elif not cigar_id:
        raise VitolaError("invalid", "pick_what_smoking")
    manager.get("cigars", cigar_id)
    if place_id:
        manager.get("places", place_id)
    else:
        place_id = default_place(manager, user_id)
    if setting is not None and setting not in SETTINGS:
        raise VitolaError("invalid", "unknown_setting", setting=setting)
    clean = _clean({"started_at": started_at}) if started_at else {}
    _check_start_time(clean.get("started_at"))
    place = manager.data["places"].get(place_id or "")

    session: dict[str, Any] = {
        "smoked_by": user_id,
        "cigar_id": cigar_id,
        "from_stock": holding is not None,
        "purchase_id": holding["purchase_id"] if holding else None,
        "humidor_id": holding["humidor_id"] if holding else None,
        "shelf": holding["shelf"] if holding else None,
        "compartment": holding.get("compartment") if holding else None,
        "boxed": bool(holding.get("boxed")) if holding else False,
        "place_id": place_id,
        "setting": setting or (place["setting"] if place else None),
        "started_at": clean.get("started_at") or _now(),
        "thirds_at": dict.fromkeys(LIVE_MARKS),
        "thirds": empty_thirds(),
        "photo_ids": [],
        "pairing_drink": (pairing_drink or "").strip(),
    }
    if holding is not None:
        manager.remove_sticks(holding["id"], 1, "smoked")
    manager._stamp(session, user_id)  # noqa: SLF001
    manager.data["sessions"][session["id"]] = session
    manager._changed(Change("created", "sessions", session["id"]))  # noqa: SLF001
    manager._fire(EVENT_SMOKE_STARTED, summary(manager, session))  # noqa: SLF001
    return session


def update(manager: VitolaManager, session_id: str, values: dict[str, Any]) -> dict[str, Any]:
    """Change the place, start time, thirds, photos or drink of a running session."""
    session = manager.get("sessions", session_id)
    clean = _clean(values)
    if clean.get("place_id"):
        place = manager.get("places", clean["place_id"])
        if clean["place_id"] != session["place_id"] and "setting" not in clean:
            clean["setting"] = place["setting"]
    if "started_at" in clean:
        if not clean["started_at"]:
            raise VitolaError("invalid", "smoke_needs_start")
        _check_start_time(clean["started_at"])
    merged = session | clean
    manager._check_photos("sessions", session_id, merged)  # noqa: SLF001
    old = dict(session)
    session.update(clean)
    session["updated_at"] = _now()
    manager._sync_photos("sessions", session_id, old, session)  # noqa: SLF001
    manager._changed(Change("updated", "sessions", session_id))  # noqa: SLF001
    return session


def mark(manager: VitolaManager, session_id: str, third: str, at: Any = None) -> dict[str, Any]:
    """Stamp the time the second or final third began (now, unless `at`)."""
    if third not in LIVE_MARKS:
        raise VitolaError("invalid", "mark_third")  # "Mark the second or final third" (LIVE_MARKS)
    session = manager.get("sessions", session_id)
    when = _clean({"thirds_at": {third: at}})["thirds_at"][third] if at else _now()
    return update(manager, session_id, {"thirds_at": session["thirds_at"] | {third: when}})


def cancel(manager: VitolaManager, session_id: str) -> dict[str, Any]:
    """Drop a session: the stick goes back where it came from, its photos are deleted."""
    session = manager.get("sessions", session_id)
    purchase = manager.data["purchases"].get(session["purchase_id"] or "")
    if session["from_stock"] and purchase is not None:
        humidor = manager.data["humidors"].get(session["humidor_id"] or "")
        if humidor is None:
            raise VitolaError("in_use", "smoke_humidor_gone")
        shelf = session["shelf"] if session["shelf"] in humidor["shelves"] else None
        compartment = session["compartment"]
        if not shelf or compartment not in humidor.get("compartments", {}).get(shelf, []):
            compartment = None
        boxed = bool(session.get("boxed")) and purchase["packaging"] == "box"
        manager._put(purchase["id"], humidor["id"], shelf, 1, compartment, boxed=boxed)  # noqa: SLF001
        purchase["smoked_count"] = max(purchase["smoked_count"] - 1, 0)
        purchase["updated_at"] = _now()
    for photo_id in list(session["photo_ids"]):
        if photo_id in manager.data["photos"]:
            manager.delete_photo(photo_id)
    result = summary(manager, session) | {"outcome": "cancelled", "review_id": None, "duration_min": None}
    del manager.data["sessions"][session_id]
    manager._changed(Change("stock", "holdings"))  # noqa: SLF001
    manager._changed(Change("deleted", "sessions", session_id))  # noqa: SLF001
    manager._fire(EVENT_SMOKE_FINISHED, result)  # noqa: SLF001
    return result


def elapsed_minutes(session: dict[str, Any]) -> int:
    """Minutes since it was lit, at least 1."""
    seconds = (dt_util.utcnow() - _started(session)).total_seconds()
    return min(max(round(seconds / 60), 1), MAX_DURATION_MIN)


async def async_finish(
    hass: HomeAssistant,
    manager: VitolaManager,
    session_id: str,
    *,
    duration_min: int | None = None,
    extra: dict[str, Any] | None = None,
    auto_closed: bool = False,
) -> dict[str, Any]:
    """Turn a session into a review, with conditions over the whole smoke.

    `duration_min` defaults to the time since it was lit. An auto-closed
    session gets no duration: nobody knows when it went out.
    """
    session = manager.get("sessions", session_id)
    if auto_closed:
        duration = None
    elif duration_min is None:
        duration = elapsed_minutes(session)
    else:
        duration = int(duration_min)
    humidor_id = session["humidor_id"] if session["humidor_id"] in manager.data["humidors"] else None
    conditions = await async_conditions(
        hass,
        manager,
        place_id=session["place_id"],
        started_at=_started(session),
        humidor_id=humidor_id,
        setting=session["setting"],
        duration_min=duration,
    )
    # Someone may have finished or cancelled it while the conditions were read.
    session = manager.data["sessions"].get(session_id)
    if session is None:
        raise VitolaError("not_found", "smoke_already_finished")

    data = manager.data
    values: dict[str, Any] = {
        "cigar_id": session["cigar_id"],
        "purchase_id": session["purchase_id"] if session["purchase_id"] in data["purchases"] else None,
        "humidor_id": session["humidor_id"] if session["humidor_id"] in data["humidors"] else None,
        "place_id": session["place_id"] if session["place_id"] in data["places"] else None,
        "setting": session["setting"],
        "smoked_by": session["smoked_by"],
        "started_at": session["started_at"],
        "duration_min": duration,
        "thirds": session["thirds"],
        "photo_ids": list(session["photo_ids"]),
        # A smoke lit before this field existed has none.
        "pairing_drink": session.get("pairing_drink") or "",
        "conditions": conditions,
        "live": {
            "second_at": session["thirds_at"].get("second"),
            "final_at": session["thirds_at"].get("final"),
            "auto_closed": auto_closed,
        },
    } | (extra or {})

    # The photos move from the session to the review.
    photos = [data["photos"][p] for p in session["photo_ids"] if p in data["photos"]]
    for photo in photos:
        photo["parent_collection"] = photo["parent_id"] = None
    try:
        review = manager.log_review(values, user_id=session["smoked_by"])
    except Exception:
        for photo in photos:
            photo["parent_collection"], photo["parent_id"] = "sessions", session_id
        raise
    del data["sessions"][session_id]
    manager._changed(Change("deleted", "sessions", session_id))  # noqa: SLF001
    manager._fire(  # noqa: SLF001
        EVENT_SMOKE_FINISHED,
        summary(manager, session)
        | {
            "outcome": "auto_closed" if auto_closed else "finished",
            "review_id": review["id"],
            "duration_min": duration,
        },
    )
    return review


class SessionWatch:
    """Closes sessions left running past SESSION_LIMIT, also across restarts."""

    def __init__(self, hass: HomeAssistant, manager: VitolaManager) -> None:
        self.hass = hass
        self.manager = manager
        self._unsub_timer: CALLBACK_TYPE | None = None
        # Sessions that could not be closed are tried again an hour later, not in a loop.
        self._retry_at: dict[str, datetime] = {}

    @callback
    def async_start(self) -> CALLBACK_TYPE:
        """Watch from now on; returns the function that stops watching."""
        unsub_changes = self.manager.async_add_listener(self._changed)
        self._schedule()

        @callback
        def stop() -> None:
            unsub_changes()
            self._cancel()

        return stop

    @callback
    def _changed(self, change: Change) -> None:
        if change.collection == "sessions":
            self._schedule()

    @callback
    def _cancel(self) -> None:
        if self._unsub_timer:
            self._unsub_timer()
            self._unsub_timer = None

    @callback
    def _schedule(self) -> None:
        """One timer, for the session due first (now, if already overdue)."""
        self._cancel()
        sessions = running(self.manager)
        if not sessions:
            return
        due = min(
            max(_started(s) + SESSION_LIMIT, self._retry_at.get(s["id"], dt_util.utcnow()))
            for s in sessions
        )
        self._unsub_timer = async_track_point_in_utc_time(
            self.hass, self._fired, max(due, dt_util.utcnow())
        )

    async def _fired(self, _now: datetime) -> None:
        self._unsub_timer = None
        await self.async_close_overdue()

    async def async_close_overdue(self) -> int:
        """Close every session past the limit into a review; returns how many."""
        closed = 0
        cutoff = dt_util.utcnow() - SESSION_LIMIT
        for session in running(self.manager):
            if _started(session) > cutoff or self._retry_at.get(session["id"], cutoff) > dt_util.utcnow():
                continue
            try:
                await async_finish(self.hass, self.manager, session["id"], auto_closed=True)
                closed += 1
            except VitolaError as err:
                _LOGGER.warning("Could not close a smoke left running: %s", err)
                self._retry_at[session["id"]] = dt_util.utcnow() + timedelta(hours=1)
        self._schedule()
        return closed
