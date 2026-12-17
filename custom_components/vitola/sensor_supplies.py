"""sensor.vitola_supplies_low: supplies at or under their low-stock level (SPEC §4d, §6)."""

from __future__ import annotations

from homeassistant.components.sensor import SensorEntity, SensorStateClass
from homeassistant.core import callback

from . import supplies
from .entity import VitolaEntity, collection_device


class SuppliesLowSensor(VitolaEntity, SensorEntity):
    """How many supplies are low; which ones is an attribute kept out of history."""

    _attr_translation_key = "supplies_low"
    _attr_state_class = SensorStateClass.MEASUREMENT
    _unrecorded_attributes = frozenset({"supplies"})

    def __init__(self, manager, entry) -> None:
        super().__init__(manager)
        self._attr_unique_id = f"{entry.entry_id}_supplies_low"
        self._attr_device_info = collection_device(entry)

    @callback
    def _refresh(self) -> None:
        low = supplies.low(self.manager)
        self._attr_native_value = len(low)
        self._attr_extra_state_attributes = {"supplies": low}
