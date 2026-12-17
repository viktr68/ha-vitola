"""Where was I? without the recorder: only the live state, never an error (SPEC §5)."""

from __future__ import annotations

from datetime import timedelta

from homeassistant.core import HomeAssistant
from homeassistant.util import dt as dt_util

from custom_components.vitola.location import async_where


async def test_without_recorder(hass: HomeAssistant, loaded_entry) -> None:
    manager = loaded_entry.runtime_data.manager
    manager.update_settings({"use_location": True})
    homes = list(manager.data["places"].values())
    hass.states.async_set("person.alex", "home", {"user_id": "u1"})

    # Now: the live state, in the home zone.
    assert await async_where(hass, manager, "u1") == {"place_id": homes[0]["id"], "match": "home"}
    # Earlier needs history, which isn't there: nothing.
    earlier = dt_util.utcnow() - timedelta(hours=2)
    assert await async_where(hass, manager, "u1", earlier) == {"place_id": None, "reason": "no_location"}
