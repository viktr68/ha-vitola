"""Humidity alert per humidor (SPEC §6).

On when the linked humidity sensor has been outside the humidor's target
range for `out_of_range_minutes`; off as soon as it is back in range.
Unavailable when no humidity sensor is linked or it has no reading.
"""

from __future__ import annotations

from datetime import datetime, timedelta

from homeassistant.components.binary_sensor import BinarySensorDeviceClass, BinarySensorEntity
from homeassistant.const import STATE_UNAVAILABLE, STATE_UNKNOWN
from homeassistant.core import CALLBACK_TYPE, Event, EventStateChangedData, HomeAssistant, callback
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback
from homeassistant.helpers.event import async_call_later, async_track_state_change_event
from homeassistant.util import dt as dt_util

from . import VitolaConfigEntry
from .entity import HumidorEntity, add_per_humidor
from .manager import Change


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
        lambda hid: [HumidityAlertSensor(manager, entry, hid, "humidity_alert")],
    )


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
        self._reading = None
        if state is not None and state.state not in (STATE_UNAVAILABLE, STATE_UNKNOWN):
            try:
                self._reading = float(state.state)
            except ValueError:
                self._reading = None
        self._attr_extra_state_attributes = {
            "humidor": self.humidor["name"] if self.humidor else None,
            "humidity": self._reading,
            "target_min": self.humidor["target_humidity_min"] if self.humidor else None,
            "target_max": self.humidor["target_humidity_max"] if self.humidor else None,
            "source": self._source,
        }
        if self._reading is None or self.humidor is None:
            self._cancel_timer()
            self._attr_is_on = None
            return

        low, high = self.humidor["target_humidity_min"], self.humidor["target_humidity_max"]
        if low <= self._reading <= high:
            self._out_since = None
            self._cancel_timer()
            self._attr_is_on = False
            return

        now = dt_util.utcnow()
        if self._out_since is None:
            # After a restart, the reading has been this value since last_changed.
            self._out_since = state.last_changed if initial and state else now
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
