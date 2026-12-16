"""sensor.vitola_wishlist: how many cigars are on the wishlist (SPEC §6)."""

from __future__ import annotations

from homeassistant.components.sensor import SensorEntity, SensorStateClass
from homeassistant.core import callback

from . import wishlist
from .entity import VitolaEntity, collection_device


class WishlistSensor(VitolaEntity, SensorEntity):
    """Active wishlist entries; the list itself is an attribute kept out of history."""

    _attr_translation_key = "wishlist"
    _attr_state_class = SensorStateClass.MEASUREMENT
    # The list changes with every stock change (in_stock); history needs only the count.
    _unrecorded_attributes = frozenset({"entries"})

    def __init__(self, manager, entry) -> None:
        super().__init__(manager)
        self._attr_unique_id = f"{entry.entry_id}_wishlist"
        self._attr_device_info = collection_device(entry)

    @callback
    def _refresh(self) -> None:
        entries = wishlist.active(self.manager)
        self._attr_native_value = len(entries)
        self._attr_extra_state_attributes = {
            "entries": [wishlist.summary(self.manager, e) for e in entries],
        }
