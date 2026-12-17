"""Where was I? The place of a smoke from the user's person location (SPEC §5)."""

from __future__ import annotations

from datetime import datetime, timedelta

from freezegun.api import FrozenDateTimeFactory
import pytest
from pytest_homeassistant_custom_component.common import MockConfigEntry
from pytest_homeassistant_custom_component.components.recorder.common import (
    async_wait_recording_done,
)

from homeassistant.core import HomeAssistant
from homeassistant.util import dt as dt_util

from custom_components.vitola.const import DOMAIN
from custom_components.vitola.location import async_where, match_place, my_location

T0 = datetime(2026, 12, 1, 18, 0, tzinfo=dt_util.UTC)
# A lounge in town, and a point about 200 m from it.
LOUNGE = (59.3326, 18.0649)
NEAR_LOUNGE = (59.3344, 18.0649)
FAR = (59.40, 18.20)


@pytest.fixture(autouse=True)
def auto_enable_custom_integrations(recorder_mock, enable_custom_integrations):
    """The recorder must start before hass, so it comes first here."""
    return


async def _setup(hass: HomeAssistant):
    entry = MockConfigEntry(domain=DOMAIN, title="Vitola", data={})
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    return entry.runtime_data.manager


def _person(hass: HomeAssistant, user_id: str, state: str, where: tuple[float, float] | None) -> None:
    attributes: dict = {"user_id": user_id, "friendly_name": "Alex"}
    if where:
        attributes |= {"latitude": where[0], "longitude": where[1], "gps_accuracy": 12}
    hass.states.async_set("person.alex", state, attributes)


async def test_where_from_history(hass: HomeAssistant, freezer: FrozenDateTimeFactory, hass_admin_user) -> None:
    freezer.move_to(T0 - timedelta(hours=3))
    manager = await _setup(hass)
    user = hass_admin_user.id
    homes = list(manager.data["places"].values())  # the two default home places
    lounge = manager.create(
        "places",
        {"name": "Lounge", "is_home": False, "setting": "indoor", "latitude": LOUNGE[0], "longitude": LOUNGE[1]},
    )

    # Off: nothing is read.
    _person(hass, user, "not_home", NEAR_LOUNGE)
    assert await async_where(hass, manager, user) == {"place_id": None, "reason": "off"}
    manager.update_settings({"use_location": True})

    # At the lounge at T0, home two hours later.
    freezer.move_to(T0 - timedelta(minutes=5))
    _person(hass, user, "not_home", NEAR_LOUNGE)
    await async_wait_recording_done(hass)
    freezer.move_to(T0 + timedelta(hours=2))
    _person(hass, user, "home", (59.5, 18.5))
    await async_wait_recording_done(hass)

    found = await async_where(hass, manager, user, T0)
    assert found["place_id"] == lounge["id"] and found["match"] == "near"
    assert 150 < found["distance_m"] < 250

    # Now (live state): home, and this user has never smoked at home, so the first home place.
    now = await async_where(hass, manager, user)
    assert now == {"place_id": homes[0]["id"], "match": "home"}

    # The home place this user smoked at last wins.
    cigar = manager.create("cigars", {"brand": "Oliva"})
    manager.log_review(
        {"cigar_id": cigar["id"], "place_id": homes[1]["id"], "started_at": "2026-11-01T20:00:00+00:00"},
        user_id=user,
    )
    manager.log_review(
        {"cigar_id": cigar["id"], "place_id": homes[0]["id"], "started_at": "2026-11-02T20:00:00+00:00"},
        user_id="someone-else",
    )
    assert (await async_where(hass, manager, user))["place_id"] == homes[1]["id"]

    # Before the person had any state: nothing.
    assert await async_where(hass, manager, user, T0 - timedelta(days=30)) == {
        "place_id": None,
        "reason": "no_location",
    }
    # Another user has no person.
    assert await async_where(hass, manager, "nobody") == {"place_id": None, "reason": "no_person"}


async def test_matching(hass: HomeAssistant) -> None:
    manager = await _setup(hass)
    homes = list(manager.data["places"].values())
    lounge = manager.create(
        "places", {"name": "Lounge", "is_home": False, "latitude": LOUNGE[0], "longitude": LOUNGE[1]}
    )
    club = manager.create(
        "places", {"name": "Club", "is_home": False, "latitude": NEAR_LOUNGE[0], "longitude": NEAR_LOUNGE[1]}
    )
    # The nearest within 300 m.
    assert match_place(manager, "u", (59.3341, 18.0649), False)["place_id"] == club["id"]
    assert match_place(manager, "u", LOUNGE, False)["place_id"] == lounge["id"]
    # Far away, not home: no suggestion.
    assert match_place(manager, "u", FAR, False) == {"place_id": None, "reason": "no_match"}
    # Home zone without coordinates (a router tracker): a home place.
    assert match_place(manager, "u", None, True) == {"place_id": homes[0]["id"], "match": "home"}
    # A place near beats the home zone.
    assert match_place(manager, "u", LOUNGE, True)["place_id"] == lounge["id"]


async def test_websocket(hass: HomeAssistant, hass_ws_client, hass_admin_user) -> None:
    manager = await _setup(hass)
    client = await hass_ws_client(hass)
    lounge = manager.create(
        "places", {"name": "Lounge", "is_home": False, "latitude": LOUNGE[0], "longitude": LOUNGE[1]}
    )
    _person(hass, hass_admin_user.id, "not_home", NEAR_LOUNGE)

    await client.send_json_auto_id({"type": "vitola/where"})
    assert (await client.receive_json())["result"] == {"place_id": None, "reason": "off"}
    await client.send_json_auto_id({"type": "vitola/my_location"})
    assert (await client.receive_json())["result"] == {"latitude": None, "reason": "off"}

    await client.send_json_auto_id({"type": "vitola/settings", "values": {"use_location": True}})
    assert (await client.receive_json())["result"]["use_location"] is True

    # A local time without an offset is the HA time zone; recent enough to be the live state.
    await client.send_json_auto_id(
        {"type": "vitola/where", "started_at": dt_util.now().replace(tzinfo=None).isoformat()}
    )
    result = (await client.receive_json())["result"]
    assert result["place_id"] == lounge["id"] and result["match"] == "near"

    await client.send_json_auto_id({"type": "vitola/my_location"})
    assert (await client.receive_json())["result"] == {
        "latitude": NEAR_LOUNGE[0],
        "longitude": NEAR_LOUNGE[1],
        "accuracy": 12,
    }

    # No GPS (a router tracker away): nothing, no error.
    hass.states.async_set("person.alex", "not_home", {"user_id": hass_admin_user.id})
    assert my_location(hass, manager, hass_admin_user.id) == {"latitude": None, "reason": "no_location"}
    await client.send_json_auto_id({"type": "vitola/where"})
    assert (await client.receive_json())["result"] == {"place_id": None, "reason": "no_location"}
