"""Stick counts, humidification age, humidity stability, recovery, corrected readings, ready to smoke (SPEC §6)."""

from __future__ import annotations

from collections.abc import Callable
from datetime import date, timedelta
from typing import Any

from homeassistant.components.sensor import SensorDeviceClass, SensorEntity, SensorStateClass
from homeassistant.const import (
    ATTR_UNIT_OF_MEASUREMENT,
    PERCENTAGE,
    STATE_UNAVAILABLE,
    STATE_UNKNOWN,
    UnitOfTime,
)
from homeassistant.core import CALLBACK_TYPE, Event, EventStateChangedData, HomeAssistant, callback
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback
from homeassistant.helpers.event import async_track_state_change_event, async_track_time_interval
from homeassistant.util import dt as dt_util

from . import VitolaConfigEntry, calibration, climate, pauses
from .const import DOMAIN
from .entity import HumidorEntity, VitolaEntity, add_per_humidor, collection_device
from .humidification import due_on, interval_days
from .manager import Change
from .sensor_supplies import SuppliesLowSensor
from .sensor_wishlist import WishlistSensor
from .stockcount import last_counted


async def async_setup_entry(
    hass: HomeAssistant,
    entry: VitolaConfigEntry,
    async_add_entities: AddConfigEntryEntitiesCallback,
) -> None:
    manager = entry.runtime_data.manager
    recent: dict[str, RecentClimate] = {}

    def recent_of(humidor_id: str) -> RecentClimate:
        if humidor_id not in recent:
            recent[humidor_id] = RecentClimate(hass, manager, humidor_id)
        return recent[humidor_id]

    async_add_entities(
        [
            TotalSticksSensor(manager, entry),
            DistinctCigarsSensor(manager, entry),
            LastReviewSensor(manager, entry),
            ReadyToSmokeSensor(manager, entry),
            WishlistSensor(manager, entry),
            SuppliesLowSensor(manager, entry),
        ]
    )
    add_per_humidor(
        manager,
        entry,
        async_add_entities,
        lambda hid: [
            HumidorSticksSensor(manager, entry, hid, "sticks"),
            HumidificationAgeSensor(manager, entry, hid, "humidification_age"),
            HumidityInRangeSensor(manager, entry, hid, recent_of(hid)),
        ],
    )
    add_linked(hass, manager, entry, async_add_entities, recent_of)


def add_linked(
    hass: HomeAssistant,
    manager,
    entry: VitolaConfigEntry,
    async_add_entities: AddConfigEntryEntitiesCallback,
    recent_of: Callable[[str], RecentClimate],
) -> None:
    """The sensors that exist only while the ones they read are linked.

    Corrected humidity and temperature need theirs (SPEC §5b), recovery time a door and a
    humidity sensor (SPEC §13.1). Linking adds the entity; unlinking removes it from the registry.
    """
    kinds: dict[str, tuple[tuple[str, ...], Callable[[str], SensorEntity]]] = {
        "humidity": (("humidity_entity",), lambda hid: CorrectedSensor(manager, entry, hid, "humidity")),
        "temperature": (("temperature_entity",), lambda hid: CorrectedSensor(manager, entry, hid, "temperature")),
        "recovery_time": (
            ("door_entity", "humidity_entity"),
            lambda hid: RecoveryTimeSensor(manager, entry, hid, recent_of(hid)),
        ),
    }
    known: set[tuple[str, str]] = set()

    @callback
    def sync(change: Change | None = None) -> None:
        if change is not None and change.collection != "humidors":
            return
        registry = er.async_get(hass)
        new: list[SensorEntity] = []
        for key in [k for k in known if k[0] not in manager.data["humidors"]]:
            known.discard(key)  # the device's removal takes its entities
        for humidor_id, humidor in manager.data["humidors"].items():
            for kind, (needs, create) in kinds.items():
                key = (humidor_id, kind)
                if all(humidor.get(field) for field in needs):
                    if key not in known:
                        known.add(key)
                        new.append(create(humidor_id))
                    continue
                known.discard(key)
                if entity_id := registry.async_get_entity_id("sensor", DOMAIN, f"{humidor_id}_{kind}"):
                    registry.async_remove(entity_id)
        if new:
            async_add_entities(new)

    sync()
    entry.async_on_unload(manager.async_add_listener(sync))


class CorrectedSensor(HumidorEntity, SensorEntity):
    """The linked sensor's reading plus the humidor's calibration offset (SPEC §5b)."""

    _attr_state_class = SensorStateClass.MEASUREMENT
    _attr_suggested_display_precision = 1

    def __init__(self, manager, entry, humidor_id: str, quantity: calibration.Quantity) -> None:
        super().__init__(manager, entry, humidor_id, quantity)
        self.quantity = quantity
        self._attr_device_class = (
            SensorDeviceClass.HUMIDITY if quantity == "humidity" else SensorDeviceClass.TEMPERATURE
        )
        self._source: str | None = None
        self._unsub_source: CALLBACK_TYPE | None = None

    async def async_added_to_hass(self) -> None:
        await super().async_added_to_hass()
        self.async_on_remove(self._stop)

    @callback
    def _stop(self) -> None:
        if self._unsub_source:
            self._unsub_source()
            self._unsub_source = None

    @property
    def available(self) -> bool:
        return super().available and self._attr_native_value is not None

    @callback
    def _handle_change(self, change: Change) -> None:
        if change.collection == "humidors" and change.record_id == self.humidor_id:
            super()._handle_change(change)

    @callback
    def _refresh(self) -> None:
        humidor = self.humidor
        source = humidor.get(f"{self.quantity}_entity") if humidor else None
        if source != self._source:
            self._stop()
            self._source = source
            if source:
                self._unsub_source = async_track_state_change_event(self.hass, [source], self._source_changed)
        self._read()

    @callback
    def _source_changed(self, _event: Event[EventStateChangedData]) -> None:
        self._read()
        self.async_write_ha_state()

    @callback
    def _read(self) -> None:
        # Never its own source: that would add the offset to itself forever.
        own = self._source is not None and self._source == self.entity_id
        state = self.hass.states.get(self._source) if self._source and not own else None
        raw: float | None = None
        if state is not None and state.state not in (STATE_UNAVAILABLE, STATE_UNKNOWN):
            try:
                raw = float(state.state)
            except ValueError:
                raw = None
        humidor = self.humidor
        self._attr_native_value = calibration.correct(raw, humidor, self.quantity)
        unit = state.attributes.get(ATTR_UNIT_OF_MEASUREMENT) if state else None
        self._attr_native_unit_of_measurement = unit or (PERCENTAGE if self.quantity == "humidity" else None)
        self._attr_extra_state_attributes = {
            "humidor": humidor["name"] if humidor else None,
            "source": self._source,
            "raw": raw,
            "offset": calibration.current_offset(humidor, self.quantity),
            "calibrated_on": calibration.last_calibrated(humidor, self.quantity),
        }


class HumidorSticksSensor(HumidorEntity, SensorEntity):
    """Sticks in one humidor, with a per-shelf breakdown."""

    _attr_state_class = SensorStateClass.MEASUREMENT

    @callback
    def _refresh(self) -> None:
        if self.humidor is None:
            return
        self._attr_native_value = self.manager.humidor_sticks(self.humidor_id)
        shelves = self.manager.humidor_shelves(self.humidor_id)
        self._attr_extra_state_attributes = {
            "shelves": {
                (name or "No shelf"): count
                for name, count in sorted(
                    shelves.items(),
                    key=lambda kv: (
                        self.humidor["shelves"].index(kv[0])
                        if kv[0] in self.humidor["shelves"]
                        else len(self.humidor["shelves"])
                    ),
                )
            },
            "compartments": self.manager.humidor_compartments(self.humidor_id),
            "distinct_cigars": len(self.manager.humidor_cigars(self.humidor_id)),
        }
        if self.humidor["capacity"]:
            self._attr_extra_state_attributes["capacity"] = self.humidor["capacity"]
        self._attr_extra_state_attributes["last_counted"] = last_counted(self.manager, self.humidor_id)


class HumidificationAgeSensor(HumidorEntity, SensorEntity):
    """Days since the Boveda packs or beads were changed."""

    _attr_device_class = SensorDeviceClass.DURATION
    _attr_native_unit_of_measurement = UnitOfTime.DAYS
    _attr_suggested_display_precision = 0

    async def async_added_to_hass(self) -> None:
        await super().async_added_to_hass()

        @callback
        def tick(_now) -> None:
            self._refresh()
            self.async_write_ha_state()

        self.async_on_remove(async_track_time_interval(self.hass, tick, timedelta(hours=1)))

    @callback
    def _refresh(self) -> None:
        humidor = self.humidor
        if humidor is None:
            return
        due = due_on(humidor)
        # For messages and blueprints (SPEC §6a).
        self._attr_extra_state_attributes = {
            "humidor": humidor["name"],
            "change_every_days": interval_days(humidor),
            "due_on": due.isoformat() if due else None,
            # Judged from the readings (SPEC §5c): true while it looks like it is running low.
            "humidification_low": bool(humidor.get("humidification_low")),
        }
        changed = humidor["humidification_changed_on"]
        if not changed:
            self._attr_native_value = None
            return
        today: date = dt_util.now().date()
        self._attr_native_value = (today - date.fromisoformat(changed)).days


class RecentClimate:
    """A humidor's recent humidity history, read once an hour for every sensor that is judged from it.

    Runs only while an entity listens, and reads again at once when something the figures
    depend on changes.
    """

    def __init__(self, hass: HomeAssistant, manager, humidor_id: str) -> None:
        self.hass = hass
        self.manager = manager
        self.humidor_id = humidor_id
        # The last 7 days' figures, and recovery's (None without a door, or without history).
        self.figures: dict[str, Any] | None = None
        self.recovery: dict[str, Any] | None = None
        self._inputs: tuple | None = None
        self._reads = 0
        self._listeners: list[CALLBACK_TYPE] = []
        self._stops: list[CALLBACK_TYPE] = []

    @callback
    def async_add_listener(self, listener: CALLBACK_TYPE) -> CALLBACK_TYPE:
        self._listeners.append(listener)
        if len(self._listeners) == 1:

            async def tick(_now=None) -> None:
                await self._async_refresh()

            self._stops = [
                async_track_time_interval(self.hass, tick, timedelta(hours=1)),
                self.manager.async_add_listener(self._handle_change),
            ]
            self._inputs = self._current_inputs()
            self._read_soon()

        @callback
        def remove() -> None:
            self._listeners.remove(listener)
            if not self._listeners:
                self._reads += 1  # a read still going tells nobody
                while self._stops:
                    self._stops.pop()()

        return remove

    def _current_inputs(self) -> tuple | None:
        humidor = self.manager.data["humidors"].get(self.humidor_id)
        if humidor is None or not humidor["humidity_entity"]:
            return None
        return (
            humidor["humidity_entity"],
            humidor["target_humidity_min"],
            humidor["target_humidity_max"],
            # A new calibration changes the corrected readings (SPEC §5b).
            repr(calibration.changes(humidor, "humidity")),
            calibration.current_offset(humidor, "humidity"),
            # Paused time is left out (SPEC §13.2).
            repr(pauses.stretches(humidor)),
            # Recovery (SPEC §13.1): the door, and the day it doesn't measure.
            humidor.get("door_entity"),
            humidor.get("humidification_changed_on"),
        )

    @callback
    def _handle_change(self, _change: Change) -> None:
        # Only what the figures depend on; a stick count is not.
        inputs = self._current_inputs()
        if inputs != self._inputs:
            self._inputs = inputs
            self._read_soon()

    @callback
    def _read_soon(self) -> None:
        self.hass.async_create_task(self._async_refresh(), eager_start=False)

    async def _async_refresh(self) -> None:
        self._reads += 1
        read = self._reads
        figures = recovery = None
        if self._current_inputs() is not None and climate.recorder_loaded(self.hass):
            humidor = self.manager.data["humidors"][self.humidor_id]
            figures, recovery = await climate.async_recent(self.hass, humidor, dt_util.utcnow())
        if read != self._reads:
            return  # a newer read is on its way, or nobody listens any more
        self.figures, self.recovery = figures, recovery
        for listener in list(self._listeners):
            listener()


class RecentClimateSensor(HumidorEntity, SensorEntity):
    """A sensor whose state comes from `RecentClimate`."""

    _attr_state_class = SensorStateClass.MEASUREMENT
    _attr_suggested_display_precision = 0
    _attr_native_value: float | None = None

    def __init__(self, manager, entry, humidor_id: str, key: str, recent: RecentClimate) -> None:
        super().__init__(manager, entry, humidor_id, key)
        self.recent = recent
        self._attr_extra_state_attributes = {}

    async def async_added_to_hass(self) -> None:
        await super().async_added_to_hass()
        self.async_on_remove(self.recent.async_add_listener(self._read))

    @callback
    def _handle_change(self, change: Change) -> None:
        """`RecentClimate` tells when there is something new."""

    @callback
    def _read(self) -> None:
        self._refresh()
        self.async_write_ha_state()


class HumidityInRangeSensor(RecentClimateSensor):
    """Share of the last 7 days the humidor's humidity was inside its target range (SPEC §5a)."""

    _attr_native_unit_of_measurement = PERCENTAGE

    def __init__(self, manager, entry, humidor_id: str, recent: RecentClimate) -> None:
        super().__init__(manager, entry, humidor_id, "humidity_in_range", recent)

    @property
    def available(self) -> bool:
        return super().available and self.recent.figures is not None

    @callback
    def _refresh(self) -> None:
        result = self.recent.figures
        if result is None:
            self._attr_native_value = None
            self._attr_extra_state_attributes = {}
            return
        swing = result["swing"] or {}
        self._attr_native_value = result["in_range"]
        self._attr_extra_state_attributes = {
            "average": result["average"],
            "min": result["min"],
            "max": result["max"],
            "largest_swing": swing.get("value"),
            "largest_swing_at": swing.get("at"),
            "data_from": result["data_from"],
        }


class RecoveryTimeSensor(RecentClimateSensor):
    """How long after its door closed the humidor usually has its humidity back (SPEC §13.1).

    Unknown until enough visits are measured. Its long-term statistics are the trend the
    Climate screen compares with.
    """

    _attr_device_class = SensorDeviceClass.DURATION
    _attr_native_unit_of_measurement = UnitOfTime.MINUTES

    def __init__(self, manager, entry, humidor_id: str, recent: RecentClimate) -> None:
        super().__init__(manager, entry, humidor_id, "recovery_time", recent)

    @property
    def available(self) -> bool:
        return super().available and climate.recorder_loaded(self.hass)

    @callback
    def _refresh(self) -> None:
        result = self.recent.recovery
        if result is None:
            self._attr_native_value = None
            self._attr_extra_state_attributes = {}
            return
        self._attr_native_value = result["minutes"]
        self._attr_extra_state_attributes = {
            "visits": result["visits"],
            "measured": result["measured"],
            "no_mark": result["not_measured"].get("no_mark", 0),
            "not_back": result["not_back"],
            "typical_change": result["typical_change"],
            "slowest": result["slowest"],
            "data_from": result["data_from"],
        }


class TotalSticksSensor(VitolaEntity, SensorEntity):
    """All sticks in all humidors; lists cigars at or below their low-stock mark."""

    _attr_translation_key = "total_sticks"
    _attr_state_class = SensorStateClass.MEASUREMENT
    # The list can be long; history only needs the count.
    _unrecorded_attributes = frozenset({"low_stock"})

    def __init__(self, manager, entry) -> None:
        super().__init__(manager)
        self._attr_unique_id = f"{entry.entry_id}_total_sticks"
        self._attr_device_info = collection_device(entry)

    @callback
    def _refresh(self) -> None:
        self._attr_native_value = self.manager.total_sticks()
        self._attr_extra_state_attributes = {"low_stock": self.manager.low_stock()}


class DistinctCigarsSensor(VitolaEntity, SensorEntity):
    """How many different cigars are in stock."""

    _attr_translation_key = "distinct_cigars"
    _attr_state_class = SensorStateClass.MEASUREMENT

    def __init__(self, manager, entry) -> None:
        super().__init__(manager)
        self._attr_unique_id = f"{entry.entry_id}_distinct_cigars"
        self._attr_device_info = collection_device(entry)

    @callback
    def _refresh(self) -> None:
        self._attr_native_value = len(self.manager.cigars_in_stock())


class LastReviewSensor(VitolaEntity, SensorEntity):
    """The most recent smoke: cigar name, with score, date and place."""

    _attr_translation_key = "last_review"

    def __init__(self, manager, entry) -> None:
        super().__init__(manager)
        self._attr_unique_id = f"{entry.entry_id}_last_review"
        self._attr_device_info = collection_device(entry)

    @callback
    def _refresh(self) -> None:
        review = self.manager.last_review()
        if review is None:
            self._attr_native_value = None
            self._attr_extra_state_attributes = {}
            return
        summary = self.manager.review_summary(review)
        # Entity states are capped at 255 characters.
        self._attr_native_value = summary.pop("cigar")[:255]
        self._attr_extra_state_attributes = summary


class ReadyToSmokeSensor(VitolaEntity, SensorEntity):
    """Purchases that reached their aging goal and still have sticks (SPEC §4a)."""

    _attr_translation_key = "ready_to_smoke"
    _attr_state_class = SensorStateClass.MEASUREMENT
    # The list can be long; history only needs the count.
    _unrecorded_attributes = frozenset({"purchases"})

    def __init__(self, manager, entry) -> None:
        super().__init__(manager)
        self._attr_unique_id = f"{entry.entry_id}_ready_to_smoke"
        self._attr_device_info = collection_device(entry)

    async def async_added_to_hass(self) -> None:
        await super().async_added_to_hass()

        @callback
        def tick(_now) -> None:
            self._refresh()
            self.async_write_ha_state()

        # A goal reached on a purchase already told (set when past) changes no record.
        self.async_on_remove(async_track_time_interval(self.hass, tick, timedelta(hours=1)))

    @callback
    def _refresh(self) -> None:
        ready = self.manager.ready_to_smoke()
        self._attr_native_value = len(ready)
        self._attr_extra_state_attributes = {
            "sticks": sum(r["sticks"] for r in ready),
            "purchases": ready,
        }
