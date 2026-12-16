"""Store tests: first run, persistence, migrations."""

from __future__ import annotations

from typing import Any

from pytest_homeassistant_custom_component.common import (
    MockConfigEntry,
    async_fire_time_changed,
)

from homeassistant.config_entries import ConfigEntryState
from homeassistant.core import HomeAssistant

from custom_components.vitola.const import (
    COLLECTIONS,
    DOMAIN,
    STORAGE_KEY,
    STORAGE_MINOR_VERSION,
    STORAGE_VERSION,
)


async def _setup(hass: HomeAssistant) -> MockConfigEntry:
    entry = MockConfigEntry(domain=DOMAIN, title="Vitola", data={})
    entry.add_to_hass(hass)
    await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    return entry


async def test_first_run_writes_empty_store(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    entry = await _setup(hass)
    assert entry.state is ConfigEntryState.LOADED

    saved = hass_storage[STORAGE_KEY]
    assert saved["version"] == STORAGE_VERSION
    assert saved["minor_version"] == STORAGE_MINOR_VERSION
    data = saved["data"]
    for name in COLLECTIONS:
        assert name in data
    places = list(data["places"].values())
    assert sorted(p["setting"] for p in places) == ["indoor", "outdoor"]
    assert all(p["is_home"] for p in places)


async def test_existing_store_is_kept(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    data: dict[str, Any] = {name: {} for name in COLLECTIONS}
    data["settings"] = {}
    data["humidors"] = {"abc": {"id": "abc", "name": "Cabinet"}}
    hass_storage[STORAGE_KEY] = {
        "version": STORAGE_VERSION,
        "minor_version": STORAGE_MINOR_VERSION,
        "key": STORAGE_KEY,
        "data": data,
    }
    entry = await _setup(hass)
    store = entry.runtime_data.store
    assert store.data["humidors"]["abc"]["name"] == "Cabinet"
    # No default places are added to an existing store.
    assert store.data["places"] == {}


async def test_migrates_1_0_store(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    hass_storage[STORAGE_KEY] = {
        "version": 1,
        "minor_version": 0,
        "key": STORAGE_KEY,
        "data": {"humidors": {"abc": {"id": "abc", "name": "Cabinet"}}},
    }
    entry = await _setup(hass)
    assert entry.state is ConfigEntryState.LOADED
    store = entry.runtime_data.store
    assert store.data["humidors"]["abc"]["name"] == "Cabinet"
    for name in COLLECTIONS:
        assert name in store.data
    assert store.data["settings"] == {}
    # The migrated shape is written back at the new version.
    assert hass_storage[STORAGE_KEY]["minor_version"] == STORAGE_MINOR_VERSION


async def test_newer_store_refuses_to_load(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """A downgrade must not load (and must not overwrite) a newer file."""
    newer = {
        "version": STORAGE_VERSION + 1,
        "minor_version": 1,
        "key": STORAGE_KEY,
        "data": {"future": True},
    }
    hass_storage[STORAGE_KEY] = dict(newer)
    entry = await _setup(hass)
    assert entry.state is ConfigEntryState.SETUP_ERROR
    assert hass_storage[STORAGE_KEY] == newer


async def test_changes_are_saved(
    hass: HomeAssistant, hass_storage: dict[str, Any], freezer
) -> None:
    entry = await _setup(hass)
    store = entry.runtime_data.store
    store.data["humidors"]["h1"] = {"id": "h1", "name": "Desktop"}
    store.async_schedule_save()
    freezer.tick(5)
    await hass.async_block_till_done()
    async_fire_time_changed(hass)
    await hass.async_block_till_done()
    assert hass_storage[STORAGE_KEY]["data"]["humidors"]["h1"]["name"] == "Desktop"


async def test_migrates_1_1_store_to_compartments(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    hass_storage[STORAGE_KEY] = {
        "version": 1,
        "minor_version": 1,
        "key": STORAGE_KEY,
        "data": {
            "humidors": {"abc": {"id": "abc", "name": "Cabinet", "shelves": ["Upper"]}},
            "holdings": {
                "h1": {"id": "h1", "purchase_id": "p", "humidor_id": "abc", "shelf": "Upper", "quantity": 2}
            },
        },
    }
    entry = await _setup(hass)
    data = entry.runtime_data.store.data
    assert data["humidors"]["abc"]["compartments"] == {}
    assert data["holdings"]["h1"]["compartment"] is None
