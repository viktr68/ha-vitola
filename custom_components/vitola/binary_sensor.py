"""Humidity alert per humidor (SPEC §6).

On when the linked humidity sensor has been outside the humidor's target
range for `out_of_range_minutes`; off as soon as it is back in range, and
while the humidor's alerts are paused (SPEC §13.2).
Unavailable when no humidity sensor is linked or it has no reading.

Door left open per humidor: on when the linked door sensor has been open
longer than `door_open_minutes` (SPEC §6).

Plus binary_sensor.vitola_smoking: on while any live smoke session runs (SPEC §9d).
"""

from __future__ import annotations

from datetime import datetime, timedelta

from homeassistant.components.binary_sensor import BinarySensorDeviceClass, BinarySensorEntity
from homeassistant.const import STATE_ON, STATE_UNAVAILABLE, STATE_UNKNOWN
from homeassistant.core import CALLBACK_TYPE, Event, EventStateChangedData, HomeAssistant, callback
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback
from homeassistant.helpers.event import async_call_later, async_track_state_change_event
from homeassistant.util import dt as dt_util

from . import VitolaConfigEntry, calibration, pauses
from .entity import HumidorEntity, VitolaEntity, add_per_humidor, collection_device
from .manager import Change
from .sessions import running, summary


async def async_setup_entry(
    hass: HomeAssistant,
    entry: VitolaConfigEntry,
    async_add_entities: AddConfigEntryEntitiesCallback,
) -> None:
    manager = entry.runtime_data.manager
    add_per_humidor(
        manager,
        entry,
        async_add_entities,
        lambda hid: [
            HumidityAlertSensor(manager, entry, hid, "humidity_alert"),
            DoorLeftOpenSensor(manager, entry, hid, "door_left_open"),
        ],
    )
    async_add_entities([SmokingSensor(entry)])


class SmokingSensor(VitolaEntity, BinarySensorEntity):
    """On while a smoke is going; the latest one's cigar, place and start as attributes."""

    _attr_translation_key = "smoking"

    def __init__(self, entry: VitolaConfigEntry) -> None:
        super().__init__(entry.runtime_data.manager)
        self._attr_unique_id = f"{entry.entry_id}_smoking"
        self._attr_device_info = collection_device(entry)

    @callback
    def _handle_change(self, change: Change) -> None:
        # Sessions, and the places and cigars they name.
        if change.collection in ("sessions", "places", "cigars"):
            super()._handle_change(change)

    @callback
    def _refresh(self) -> None:
        sessions = [summary(self.manager, s) for s in running(self.manager)]
        self._attr_is_on = bool(sessions)
        latest = sessions[-1] if sessions else {}
        self._attr_extra_state_attributes = {
            "cigar": latest.get("cigar"),
            "cigar_id": latest.get("cigar_id"),
            "place": latest.get("place"),
            "is_home": latest.get("is_home"),
            "setting": latest.get("setting"),
            "started_at": latest.get("started_at"),
            "smoked_by": latest.get("smoked_by"),
            "session_id": latest.get("session_id"),
            "sessions": sessions,
        }


class HumidityAlertSensor(HumidorEntity, BinarySensorEntity):
    """Problem when humidity stays out of range."""

    _attr_device_class = BinarySensorDeviceClass.PROBLEM

    _source: str | None = None
    _unsub_source: CALLBACK_TYPE | None = None
    _unsub_timer: CALLBACK_TYPE | None = None
    _reading: float | None = None
    _out_since: datetime | None = None

    async def async_added_to_hass(self) -> None:
        await super().async_added_to_hass()
        self.async_on_remove(self._stop)

    @callback
    def _stop(self) -> None:
        if self._unsub_source:
            self._unsub_source()
            self._unsub_source = None
        self._cancel_timer()

    @callback
    def _cancel_timer(self) -> None:
        if self._unsub_timer:
            self._unsub_timer()
            self._unsub_timer = None

    @property
    def available(self) -> bool:
        return super().available and self._source is not None and self._reading is not None

    @callback
    def _handle_change(self, change: Change) -> None:
        if change.collection == "humidors" and change.record_id == self.humidor_id:
            super()._handle_change(change)

    @callback
    def _refresh(self) -> None:
        """Follow the humidor's linked sensor; re-evaluate with its settings."""
        humidor = self.humidor
        source = humidor["humidity_entity"] if humidor else None
        if source != self._source:
            self._stop()
            self._source = source
            self._out_since = None
            if source:
                self._unsub_source = async_track_state_change_event(
                    self.hass, [source], self._source_changed
                )
        self._read(initial=True)

    @callback
    def _source_changed(self, event: Event[EventStateChangedData]) -> None:
        self._read()
        self.async_write_ha_state()

    @callback
    def _read(self, initial: bool = False) -> None:
        state = self.hass.states.get(self._source) if self._source else None
        raw: float | None = None
        if state is not None and state.state not in (STATE_UNAVAILABLE, STATE_UNKNOWN):
            try:
                raw = float(state.state)
            except ValueError:
                raw = None
        # The corrected reading is the one compared with the range (SPEC §5b).
        self._reading = calibration.correct(raw, self.humidor, "humidity")
        now = dt_util.utcnow()
        paused = pauses.paused_at(self.humidor, now)
        self._attr_extra_state_attributes = {
            "humidor": self.humidor["name"] if self.humidor else None,
            "humidity": self._reading,
            "raw_humidity": raw,
            "offset": calibration.current_offset(self.humidor, "humidity"),
            "target_min": self.humidor["target_humidity_min"] if self.humidor else None,
            "target_max": self.humidor["target_humidity_max"] if self.humidor else None,
            "source": self._source,
            "paused": paused is not None,
            "paused_until": paused.until.isoformat() if paused else None,
            "pause_reason": paused.reason if paused else None,
        }
        if self._reading is None or self.humidor is None:
            self._cancel_timer()
            self._attr_is_on = None
            return

        low, high = self.humidor["target_humidity_min"], self.humidor["target_humidity_max"]
        if paused or low <= self._reading <= high:
            self._out_since = None
            self._cancel_timer()
            self._attr_is_on = False
            return

        if self._out_since is None:
            # After a restart, the reading has been this value since last_changed.
            since = state.last_changed if initial and state else now
            # The wait starts when a pause ends, as if the reading had just left the range.
            ended = pauses.last_end(self.humidor, now)
            self._out_since = max(since, ended) if ended else since
        delay = timedelta(minutes=self.humidor["out_of_range_minutes"])
        due = self._out_since + delay
        if now >= due:
            self._cancel_timer()
            self._attr_is_on = True
        else:
            self._attr_is_on = False
            self._cancel_timer()
            self._unsub_timer = async_call_later(
                self.hass, (due - now).total_seconds(), self._timer_fired
            )

    @callback
    def _timer_fired(self, _now: datetime) -> None:
        self._unsub_timer = None
        self._read()
        self.async_write_ha_state()


class DoorLeftOpenSensor(HumidorEntity, BinarySensorEntity):
    """Problem when the humidor's door stays open longer than its limit."""

    _attr_device_class = BinarySensorDeviceClass.PROBLEM

    _source: str | None = None
    _unsub_source: CALLBACK_TYPE | None = None
    _unsub_timer: CALLBACK_TYPE | None = None
    _known = False

    async def async_added_to_hass(self) -> None:
        await super().async_added_to_hass()
        self.async_on_remove(self._stop)

    @callback
    def _stop(self) -> None:
        if self._unsub_source:
            self._unsub_source()
            self._unsub_source = None
        self._cancel_timer()

    @callback
    def _cancel_timer(self) -> None:
        if self._unsub_timer:
            self._unsub_timer()
            self._unsub_timer = None

    @property
    def available(self) -> bool:
        return super().available and self._source is not None and self._known

    @callback
    def _handle_change(self, change: Change) -> None:
        if change.collection == "humidors" and change.record_id == self.humidor_id:
            super()._handle_change(change)

    @callback
    def _refresh(self) -> None:
        """Follow the humidor's linked door; re-evaluate with its limit."""
        humidor = self.humidor
        source = humidor.get("door_entity") if humidor else None
        if source != self._source:
            self._stop()
            self._source = source
            if source:
                self._unsub_source = async_track_state_change_event(
                    self.hass, [source], self._source_changed
                )
        self._read()

    @callback
    def _source_changed(self, event: Event[EventStateChangedData]) -> None:
        self._read()
        self.async_write_ha_state()

    @callback
    def _read(self) -> None:
        self._cancel_timer()
        humidor = self.humidor
        state = self.hass.states.get(self._source) if self._source else None
        self._known = state is not None and state.state not in (STATE_UNAVAILABLE, STATE_UNKNOWN)
        is_open = self._known and state is not None and state.state == STATE_ON
        # The door's own last_changed, so a restart doesn't start the wait again.
        opened_at = state.last_changed if is_open and state is not None else None
        limit = int(humidor.get("door_open_minutes") or 5) if humidor else None
        self._attr_extra_state_attributes = {
            "humidor": humidor["name"] if humidor else None,
            "door_open": is_open if self._known else None,
            "opened_at": opened_at.isoformat() if opened_at else None,
            "open_minutes": limit,
            "source": self._source,
        }
        if not self._known or humidor is None or limit is None:
            self._attr_is_on = None
            return
        if opened_at is None:
            self._attr_is_on = False
            return
        due = opened_at + timedelta(minutes=limit)
        now = dt_util.utcnow()
        self._attr_is_on = now >= due
        if not self._attr_is_on:
            self._unsub_timer = async_call_later(self.hass, (due - now).total_seconds(), self._timer_fired)

    @callback
    def _timer_fired(self, _now: datetime) -> None:
        self._unsub_timer = None
        self._read()
        self.async_write_ha_state()
