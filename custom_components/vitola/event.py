"""event.vitola_activity: purchases, smokes, reviews, low stock, ready to smoke, live smokes, humidification running low and paused alerts (SPEC §6)."""

from __future__ import annotations

from typing import Any

from homeassistant.components.event import EventEntity
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback

from . import VitolaConfigEntry
from .entity import collection_device
from .manager import (
    EVENT_LOW_STOCK,
    EVENT_PURCHASE_ADDED,
    EVENT_READY_TO_SMOKE,
    EVENT_WINDOW_CLOSING,
    EVENT_REVIEW_LOGGED,
    EVENT_STICK_SMOKED,
    EVENT_STOCK_COUNTED,
)
from .sessions import EVENT_SMOKE_FINISHED, EVENT_SMOKE_STARTED
from .wishlist import EVENT_WISHLIST_ADDED
from .tags import EVENT_TAG_SCANNED
from .gatherings import EVENT_GATHERING_LOGGED
from .humidification_low import EVENT_HUMIDIFICATION_LOW
from .pausing import EVENT_ALERTS_PAUSED, EVENT_ALERTS_RESUMED


async def async_setup_entry(
    hass: HomeAssistant,
    entry: VitolaConfigEntry,
    async_add_entities: AddConfigEntryEntitiesCallback,
) -> None:
    async_add_entities([VitolaEvent(entry)])


class VitolaEvent(EventEntity):
    """Fires once per purchase, smoked stick, logged review, low-stock hit, reached aging goal, closing smoke-by window, linked tag scan, gathering, humidification running low, and humidity alert paused or resumed."""

    _attr_has_entity_name = True
    _attr_should_poll = False
    _attr_translation_key = "activity"
    _attr_event_types = [
        EVENT_PURCHASE_ADDED,
        EVENT_STICK_SMOKED,
        EVENT_REVIEW_LOGGED,
        EVENT_LOW_STOCK,
        EVENT_READY_TO_SMOKE,
        EVENT_WINDOW_CLOSING,
        EVENT_SMOKE_STARTED,
        EVENT_SMOKE_FINISHED,
        EVENT_WISHLIST_ADDED,
        EVENT_TAG_SCANNED,
        EVENT_STOCK_COUNTED,
        EVENT_GATHERING_LOGGED,
        EVENT_HUMIDIFICATION_LOW,
        EVENT_ALERTS_PAUSED,
        EVENT_ALERTS_RESUMED,
    ]

    def __init__(self, entry: VitolaConfigEntry) -> None:
        self._entry = entry
        self._attr_unique_id = f"{entry.entry_id}_activity"
        self._attr_device_info = collection_device(entry)

    async def async_added_to_hass(self) -> None:
        await super().async_added_to_hass()
        self.async_on_remove(
            self._entry.runtime_data.manager.async_add_event_listener(self._fired)
        )

    @callback
    def _fired(self, event_type: str, data: dict[str, Any]) -> None:
        self._trigger_event(event_type, data)
        self.async_write_ha_state()
