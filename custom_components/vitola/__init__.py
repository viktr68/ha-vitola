"""Vitola: cigar humidor & tasting journal for Home Assistant."""

from __future__ import annotations

from dataclasses import dataclass
import hashlib
from pathlib import Path

from homeassistant.components import frontend, panel_custom
from homeassistant.components.http import StaticPathConfig
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import Platform
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import config_validation as cv, device_registry as dr
from homeassistant.helpers.event import async_track_time_change
from homeassistant.helpers.typing import ConfigType
from homeassistant.loader import async_get_integration

from . import export, guest, guest_menu, humidification_low, importer, pausing, photos, restore, services, sessions, tags, websocket_api
from .const import (
    CARD_FILENAME,
    DOMAIN,
    PANEL_COMPONENT,
    PANEL_FILENAME,
    PANEL_ICON,
    PANEL_STATIC_URL,
    PANEL_TITLE,
    PANEL_URL_PATH,
)
from .manager import Change, VitolaManager
from .storage import VitolaData

CONFIG_SCHEMA = cv.config_entry_only_config_schema(DOMAIN)

PLATFORMS = [Platform.BINARY_SENSOR, Platform.CALENDAR, Platform.EVENT, Platform.SENSOR]

FRONTEND_DIR = Path(__file__).parent / "frontend"


@dataclass
class VitolaRuntime:
    """What a loaded entry holds."""

    store: VitolaData
    manager: VitolaManager
    version: str
    hub_device_id: str


type VitolaConfigEntry = ConfigEntry[VitolaRuntime]


async def async_setup(hass: HomeAssistant, config: ConfigType) -> bool:
    """Register things that live for the whole HA run (no way to remove them)."""
    websocket_api.async_register(hass)
    tags.async_register(hass)
    services.async_register(hass)
    hass.http.register_view(photos.PhotoUploadView())
    hass.http.register_view(photos.PhotoView())
    hass.http.register_view(export.ExportView())
    hass.http.register_view(importer.ImportUploadView())
    guest.async_register_views(hass)
    await hass.http.async_register_static_paths(
        [StaticPathConfig(PANEL_STATIC_URL, str(FRONTEND_DIR), cache_headers=False)]
    )
    return True


async def async_setup_entry(hass: HomeAssistant, entry: VitolaConfigEntry) -> bool:
    """Load the store, add entities and show the panel."""
    integration = await async_get_integration(hass, DOMAIN)
    version = str(integration.version)

    store = VitolaData(hass)
    await store.async_load()
    manager = VitolaManager(hass, store)
    # The "Vitola" device; humidor devices hang off it.
    hub = dr.async_get(hass).async_get_or_create(
        config_entry_id=entry.entry_id,
        identifiers={(DOMAIN, entry.entry_id)},
        name=PANEL_TITLE,
        entry_type=dr.DeviceEntryType.SERVICE,
    )
    entry.runtime_data = VitolaRuntime(
        store=store, manager=manager, version=version, hub_device_id=hub.id
    )

    _remove_stale_devices(hass, entry, manager)
    manager.remove_orphan_photos()
    await hass.async_add_executor_job(importer.remove_old_sessions, importer.staging_root(manager))
    await hass.async_add_executor_job(restore.remove_leftovers, importer.staging_root(manager))
    entry.async_on_unload(manager.async_add_listener(_device_sync(hass, entry, manager)))
    # Close smokes left running too long, including any that ran out during a restart.
    entry.async_on_unload(sessions.SessionWatch(hass, manager).async_start())
    # Scans of HA tags linked to a humidor, shelf, cigar or box (SPEC §9f).
    entry.async_on_unload(tags.async_listen(hass, manager))

    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)

    # Aging goals reached (and windows closing) while HA was off fire now; then just after each midnight.
    manager.check_ready()
    manager.check_closing()

    @callback
    def daily_check(_now) -> None:
        manager.check_ready()
        manager.check_closing()

    entry.async_on_unload(
        async_track_time_change(hass, daily_check, hour=0, minute=0, second=30)
    )
    # Paused humidity alerts end at their time, also one that ran out while HA was off (SPEC §13.2).
    entry.async_on_unload(pausing.PauseWatch(hass, manager).async_start())
    # Humidification running low, judged from the readings (SPEC §5c): now, daily, on edits.
    entry.async_on_unload(
        humidification_low.HumidificationWatch(hass, manager, entry.entry_id).async_start()
    )

    # The guest page (SPEC §13.6), if one is still running after a restart.
    entry.async_on_unload(await guest.GuestPage(hass, guest_menu.CigarMenu(manager)).async_start())

    await panel_custom.async_register_panel(
        hass,
        frontend_url_path=PANEL_URL_PATH,
        webcomponent_name=PANEL_COMPONENT,
        sidebar_title=PANEL_TITLE,
        sidebar_icon=PANEL_ICON,
        # ?v= is a hash of the file, so browsers fetch it again whenever it changes.
        module_url=f"{PANEL_STATIC_URL}/{PANEL_FILENAME}?v={await _file_hash(hass, PANEL_FILENAME)}",
        require_admin=False,
        config={},
    )
    # The humidor card, on every dashboard.
    card_url = _card_url(await _file_hash(hass, CARD_FILENAME))
    frontend.add_extra_js_url(hass, card_url)
    entry.async_on_unload(lambda: frontend.remove_extra_js_url(hass, card_url))
    return True


def _card_url(version: str) -> str:
    return f"{PANEL_STATIC_URL}/{CARD_FILENAME}?v={version}"


async def async_unload_entry(hass: HomeAssistant, entry: VitolaConfigEntry) -> bool:
    """Save, then remove the panel and entities."""
    await entry.runtime_data.store.async_flush()
    frontend.async_remove_panel(hass, PANEL_URL_PATH)
    return await hass.config_entries.async_unload_platforms(entry, PLATFORMS)


async def _file_hash(hass: HomeAssistant, filename: str) -> str:
    """Short content hash of a bundle, so browsers fetch it again whenever it changes."""

    def read() -> str:
        return hashlib.sha256((FRONTEND_DIR / filename).read_bytes()).hexdigest()[:12]

    return await hass.async_add_executor_job(read)


def _device_sync(hass: HomeAssistant, entry: ConfigEntry, manager: VitolaManager):
    """Keep humidor devices named like their humidor; drop deleted ones."""

    @callback
    def sync(change: Change) -> None:
        if change.collection != "humidors":
            return
        registry = dr.async_get(hass)
        device = registry.async_get_device_by_identifier(
            (DOMAIN, change.record_id), entry.entry_id
        )
        if device is None:
            return
        if change.kind == "deleted":
            registry.async_remove_device(device.id)
        elif change.kind == "updated":
            humidor = manager.data["humidors"][change.record_id]
            registry.async_update_device(device.id, name=humidor["name"])

    return sync


def _remove_stale_devices(hass: HomeAssistant, entry: ConfigEntry, manager: VitolaManager) -> None:
    """Drop devices for humidors that no longer exist (e.g. after a restore)."""
    registry = dr.async_get(hass)
    keep = set(manager.data["humidors"]) | {entry.entry_id}
    for device in dr.async_entries_for_config_entry(registry, entry.entry_id):
        if not any(domain == DOMAIN and ident in keep for domain, ident in device.identifiers):
            registry.async_remove_device(device.id)


async def async_remove_config_entry_device(
    hass: HomeAssistant, entry: VitolaConfigEntry, device: dr.DeviceEntry
) -> bool:
    """Allow deleting a humidor's device only once the humidor is gone."""
    humidors = entry.runtime_data.manager.data["humidors"]
    return not any(
        domain == DOMAIN and (ident in humidors or ident == entry.entry_id)
        for domain, ident in device.identifiers
    )
