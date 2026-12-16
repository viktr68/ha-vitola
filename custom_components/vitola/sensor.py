"""Stick counts, humidification age and ready to smoke (SPEC §6)."""

from __future__ import annotations

from datetime import date, timedelta

from homeassistant.components.sensor import SensorDeviceClass, SensorEntity, SensorStateClass
from homeassistant.const import UnitOfTime
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback
from homeassistant.helpers.event import async_track_time_interval
from homeassistant.util import dt as dt_util

from . import VitolaConfigEntry
from .entity import HumidorEntity, VitolaEntity, add_per_humidor, collection_device
from .humidification import due_on, interval_days


async def async_setup_entry(
    hass: HomeAssistant,
    entry: VitolaConfigEntry,
    async_add_entities: AddConfigEntryEntitiesCallback,
) -> None:
    manager = entry.runtime_data.manager
    async_add_entities(
        [
            TotalSticksSensor(manager, entry),
            DistinctCigarsSensor(manager, entry),
            LastReviewSensor(manager, entry),
            ReadyToSmokeSensor(manager, entry),
        ]
    )
    add_per_humidor(
        manager,
        entry,
        async_add_entities,
        lambda hid: [
            HumidorSticksSensor(manager, entry, hid, "sticks"),
            HumidificationAgeSensor(manager, entry, hid, "humidification_age"),
        ],
    )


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
        }
        changed = humidor["humidification_changed_on"]
        if not changed:
            self._attr_native_value = None
            return
        today: date = dt_util.now().date()
        self._attr_native_value = (today - date.fromisoformat(changed)).days


class TotalSticksSensor(VitolaEntity, SensorEntity):
    """All sticks in all humidors; lists cigars at or below their low-stock mark."""

    _attr_translation_key = "total_sticks"
    _attr_state_class = SensorStateClass.MEASUREMENT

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
