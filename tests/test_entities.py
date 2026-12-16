"""Entities: counts, humidity alert, humidification age, events, devices."""

from __future__ import annotations

from datetime import timedelta

from freezegun.api import FrozenDateTimeFactory
from pytest_homeassistant_custom_component.common import async_fire_time_changed

from homeassistant.const import STATE_OFF, STATE_ON, STATE_UNAVAILABLE
from homeassistant.core import HomeAssistant
from homeassistant.helpers import device_registry as dr, entity_registry as er

from custom_components.vitola.const import DOMAIN


def _eid(hass: HomeAssistant, unique_id: str, platform: str) -> str:
    entity_id = er.async_get(hass).async_get_entity_id(platform, DOMAIN, unique_id)
    assert entity_id, unique_id
    return entity_id


async def test_counts_follow_stock(hass: HomeAssistant, loaded_entry) -> None:
    manager = loaded_entry.runtime_data.manager
    entry_id = loaded_entry.entry_id
    total = _eid(hass, f"{entry_id}_total_sticks", "sensor")
    distinct = _eid(hass, f"{entry_id}_distinct_cigars", "sensor")
    assert hass.states.get(total).state == "0"

    humidor = manager.create(
        "humidors",
        {"name": "Cabinet", "shelves": ["Upper", "Lower"], "compartments": {"Upper": ["Left"]}},
    )
    await hass.async_block_till_done()
    sticks = _eid(hass, f"{humidor['id']}_sticks", "sensor")
    assert sticks == "sensor.cabinet_sticks"

    cigar = manager.create("cigars", {"brand": "Padrón", "low_stock_threshold": 5})
    manager.add_purchase(
        {"cigar_id": cigar["id"], "quantity": 6},
        [
            {"humidor_id": humidor["id"], "shelf": "Lower", "quantity": 4},
            {"humidor_id": humidor["id"], "shelf": "Upper", "compartment": "Left", "quantity": 2},
        ],
    )
    await hass.async_block_till_done()

    state = hass.states.get(sticks)
    assert state.state == "6"
    assert state.attributes["shelves"] == {"Upper": 2, "Lower": 4}
    assert state.attributes["compartments"] == {"Upper": {"Left": 2}}
    assert state.attributes["distinct_cigars"] == 1
    assert hass.states.get(total).state == "6"
    assert hass.states.get(total).attributes["low_stock"] == []
    assert hass.states.get(distinct).state == "1"

    manager.remove_sticks(next(iter(manager.data["holdings"])))
    await hass.async_block_till_done()
    assert hass.states.get(total).attributes["low_stock"] == [{"cigar": "Padrón", "remaining": 5}]


async def test_activity_event(hass: HomeAssistant, loaded_entry) -> None:
    manager = loaded_entry.runtime_data.manager
    event_id = _eid(hass, f"{loaded_entry.entry_id}_activity", "event")
    humidor = manager.create("humidors", {"name": "Cabinet"})
    cigar = manager.create("cigars", {"brand": "Oliva"})
    manager.add_purchase(
        {"cigar_id": cigar["id"], "quantity": 2},
        [{"humidor_id": humidor["id"], "quantity": 2}],
    )
    await hass.async_block_till_done()
    state = hass.states.get(event_id)
    assert state.attributes["event_type"] == "purchase_added"
    assert state.attributes["quantity"] == 2

    manager.remove_sticks(next(iter(manager.data["holdings"])))
    await hass.async_block_till_done()
    assert hass.states.get(event_id).attributes["event_type"] == "stick_smoked"


async def test_humidity_alert(
    hass: HomeAssistant, loaded_entry, freezer: FrozenDateTimeFactory
) -> None:
    manager = loaded_entry.runtime_data.manager
    hass.states.async_set("sensor.cabinet_rh", "68")
    humidor = manager.create("humidors", {"name": "Cabinet"})
    await hass.async_block_till_done()
    alert = _eid(hass, f"{humidor['id']}_humidity_alert", "binary_sensor")

    # No sensor linked yet.
    assert hass.states.get(alert).state == STATE_UNAVAILABLE

    manager.update("humidors", humidor["id"], {"humidity_entity": "sensor.cabinet_rh"})
    await hass.async_block_till_done()
    assert hass.states.get(alert).state == STATE_OFF
    assert hass.states.get(alert).attributes["humidity"] == 68

    # Out of range: stays off until 30 minutes have passed.
    hass.states.async_set("sensor.cabinet_rh", "60")
    await hass.async_block_till_done()
    assert hass.states.get(alert).state == STATE_OFF
    freezer.tick(timedelta(minutes=29))
    async_fire_time_changed(hass)
    await hass.async_block_till_done()
    assert hass.states.get(alert).state == STATE_OFF
    freezer.tick(timedelta(minutes=2))
    async_fire_time_changed(hass)
    await hass.async_block_till_done()
    assert hass.states.get(alert).state == STATE_ON

    # Back in range clears it at once.
    hass.states.async_set("sensor.cabinet_rh", "66")
    await hass.async_block_till_done()
    assert hass.states.get(alert).state == STATE_OFF

    # A short dip doesn't trigger it.
    hass.states.async_set("sensor.cabinet_rh", "74")
    await hass.async_block_till_done()
    freezer.tick(timedelta(minutes=10))
    hass.states.async_set("sensor.cabinet_rh", "70")
    await hass.async_block_till_done()
    freezer.tick(timedelta(minutes=30))
    async_fire_time_changed(hass)
    await hass.async_block_till_done()
    assert hass.states.get(alert).state == STATE_OFF

    hass.states.async_set("sensor.cabinet_rh", "unavailable")
    await hass.async_block_till_done()
    assert hass.states.get(alert).state == STATE_UNAVAILABLE


async def test_humidification_age(
    hass: HomeAssistant, loaded_entry, freezer: FrozenDateTimeFactory
) -> None:
    freezer.move_to("2026-12-15T12:00:00+00:00")
    manager = loaded_entry.runtime_data.manager
    humidor = manager.create(
        "humidors",
        {"name": "Cabinet", "humidification": "boveda_69", "humidification_changed_on": "2026-12-01"},
    )
    await hass.async_block_till_done()
    age = _eid(hass, f"{humidor['id']}_humidification_age", "sensor")
    assert hass.states.get(age).state == "14"

    freezer.tick(timedelta(days=1))
    async_fire_time_changed(hass)
    await hass.async_block_till_done()
    assert hass.states.get(age).state == "15"


async def test_humidor_device_follows_humidor(hass: HomeAssistant, loaded_entry) -> None:
    manager = loaded_entry.runtime_data.manager
    devices = dr.async_get(hass)
    humidor = manager.create("humidors", {"name": "Cabinet"})
    await hass.async_block_till_done()
    device = devices.async_get_device_by_identifier((DOMAIN, humidor["id"]), loaded_entry.entry_id)
    assert device.name == "Cabinet"

    manager.update("humidors", humidor["id"], {"name": "Big cabinet"})
    await hass.async_block_till_done()
    assert devices.async_get(device.id).name == "Big cabinet"

    manager.delete("humidors", humidor["id"])
    await hass.async_block_till_done()
    assert devices.async_get(device.id) is None
    assert er.async_get(hass).async_get_entity_id("sensor", DOMAIN, f"{humidor['id']}_sticks") is None

    # A new humidor after a delete still gets entities.
    again = manager.create("humidors", {"name": "Tupperdor", "type": "tupperdor"})
    await hass.async_block_till_done()
    assert _eid(hass, f"{again['id']}_sticks", "sensor")


async def test_entities_come_back_after_reload(hass: HomeAssistant, loaded_entry) -> None:
    manager = loaded_entry.runtime_data.manager
    humidor = manager.create("humidors", {"name": "Cabinet"})
    await hass.async_block_till_done()
    await hass.config_entries.async_reload(loaded_entry.entry_id)
    await hass.async_block_till_done()
    sticks = _eid(hass, f"{humidor['id']}_sticks", "sensor")
    assert hass.states.get(sticks).state == "0"
