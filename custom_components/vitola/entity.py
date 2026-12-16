"""Shared entity plumbing: devices and change listening."""

from __future__ import annotations

from collections.abc import Callable
from typing import Any

from homeassistant.config_entries import ConfigEntry
from homeassistant.core import callback
from homeassistant.helpers.device_registry import DeviceEntryType, DeviceInfo
from homeassistant.helpers.entity import Entity
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback

from .const import DOMAIN, NAME
from .manager import Change, VitolaManager


def collection_device(entry: ConfigEntry) -> DeviceInfo:
    return DeviceInfo(
        identifiers={(DOMAIN, entry.entry_id)},
        name=NAME,
        entry_type=DeviceEntryType.SERVICE,
    )


def humidor_device(entry: ConfigEntry, humidor: dict[str, Any]) -> DeviceInfo:
    return DeviceInfo(
        identifiers={(DOMAIN, humidor["id"])},
        name=humidor["name"],
        model=humidor["type"].replace("_", " ").title(),
        manufacturer=NAME,
        via_device_id=entry.runtime_data.hub_device_id,
    )


class VitolaEntity(Entity):
    """Updates itself whenever Vitola's records change."""

    _attr_has_entity_name = True
    _attr_should_poll = False

    def __init__(self, manager: VitolaManager) -> None:
        self.manager = manager

    async def async_added_to_hass(self) -> None:
        await super().async_added_to_hass()
        self.async_on_remove(self.manager.async_add_listener(self._handle_change))
        self._refresh()

    @callback
    def _handle_change(self, change: Change) -> None:
        self._refresh()
        self.async_write_ha_state()

    @callback
    def _refresh(self) -> None:
        """Recompute state from the manager."""


class HumidorEntity(VitolaEntity):
    """An entity on one humidor's device."""

    def __init__(self, manager: VitolaManager, entry: ConfigEntry, humidor_id: str, key: str) -> None:
        super().__init__(manager)
        self.humidor_id = humidor_id
        self._attr_translation_key = key
        self._attr_unique_id = f"{humidor_id}_{key}"
        self._attr_device_info = humidor_device(entry, manager.data["humidors"][humidor_id])

    @property
    def humidor(self) -> dict[str, Any] | None:
        return self.manager.data["humidors"].get(self.humidor_id)

    @property
    def available(self) -> bool:
        return self.humidor is not None


def add_per_humidor(
    manager: VitolaManager,
    entry: ConfigEntry,
    async_add_entities: AddConfigEntryEntitiesCallback,
    factory: Callable[[str], list[Entity]],
) -> None:
    """Add entities for every humidor now, and for each new one later."""
    known: set[str] = set()

    @callback
    def add_new(change: Change | None = None) -> None:
        new = [hid for hid in manager.data["humidors"] if hid not in known]
        if not new:
            return
        known.update(new)
        async_add_entities([e for hid in new for e in factory(hid)])

    @callback
    def forget_deleted(change: Change) -> None:
        if change.kind == "deleted" and change.collection == "humidors":
            known.discard(change.record_id)
        elif change.kind == "created" and change.collection == "humidors":
            add_new()

    add_new()
    entry.async_on_unload(manager.async_add_listener(forget_deleted))
