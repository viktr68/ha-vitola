"""Live smoke sessions (SPEC §9d): stock, cancel, finish, restarts, auto-close, actions."""

from __future__ import annotations

from datetime import timedelta
from pathlib import Path
from typing import Any

from freezegun.api import FrozenDateTimeFactory
import pytest
from pytest_homeassistant_custom_component.common import MockConfigEntry, async_fire_time_changed

from homeassistant.const import STATE_OFF, STATE_ON
from homeassistant.core import HomeAssistant
from homeassistant.exceptions import ServiceValidationError
from homeassistant.helpers import entity_registry as er
from homeassistant.util import dt as dt_util

from custom_components.vitola import sessions
from custom_components.vitola.const import COLLECTIONS, DOMAIN, STORAGE_KEY, STORAGE_MINOR_VERSION
from custom_components.vitola.manager import VitolaError

USER_A = "user-a"
USER_B = "user-b"


def _eid(hass: HomeAssistant, unique_id: str, platform: str) -> str:
    entity_id = er.async_get(hass).async_get_entity_id(platform, DOMAIN, unique_id)
    assert entity_id, unique_id
    return entity_id


@pytest.fixture
def stock(loaded_entry, tmp_path: Path):
    """Two sticks on the Upper shelf, Left compartment, of one humidor."""
    manager = loaded_entry.runtime_data.manager
    manager.photo_dir = tmp_path
    humidor = manager.create(
        "humidors", {"name": "Cabinet", "shelves": ["Upper"], "compartments": {"Upper": ["Left"]}}
    )
    cigar = manager.create("cigars", {"brand": "Padrón", "line": "1926"})
    manager.add_purchase(
        {"cigar_id": cigar["id"], "quantity": 2},
        [{"humidor_id": humidor["id"], "shelf": "Upper", "compartment": "Left", "quantity": 2}],
    )
    return manager, humidor, cigar, next(iter(manager.data["holdings"]))


async def test_start_and_cancel_keep_stock_right(hass: HomeAssistant, loaded_entry, stock) -> None:
    manager, humidor, cigar, holding_id = stock
    smoking = _eid(hass, f"{loaded_entry.entry_id}_smoking", "binary_sensor")
    activity = _eid(hass, f"{loaded_entry.entry_id}_activity", "event")
    assert smoking == "binary_sensor.vitola_smoking"
    assert hass.states.get(smoking).state == STATE_OFF

    session = sessions.start(manager, holding_id=holding_id, user_id=USER_A)
    await hass.async_block_till_done()
    # The stick left stock when it was lit.
    assert manager.cigar_stock(cigar["id"]) == 1
    assert manager.check_stock() == []
    purchase = next(iter(manager.data["purchases"].values()))
    assert purchase["smoked_count"] == 1
    assert session["humidor_id"] == humidor["id"]
    assert (session["shelf"], session["compartment"]) == ("Upper", "Left")
    # The default place is a home place.
    assert manager.data["places"][session["place_id"]]["is_home"]

    state = hass.states.get(smoking)
    assert state.state == STATE_ON
    assert state.attributes["cigar"] == "Padrón 1926"
    assert state.attributes["started_at"] == session["started_at"]
    assert state.attributes["place"] == manager.data["places"][session["place_id"]]["name"]
    assert hass.states.get(activity).attributes["event_type"] == "smoke_started"

    result = sessions.cancel(manager, session["id"])
    await hass.async_block_till_done()
    assert result["outcome"] == "cancelled"
    assert manager.data["sessions"] == {}
    # Back where it came from, in the same holding.
    assert manager.cigar_stock(cigar["id"]) == 2
    assert list(manager.data["holdings"]) == [holding_id]
    assert purchase["smoked_count"] == 0
    assert manager.check_stock() == []
    assert hass.states.get(smoking).state == STATE_OFF
    state = hass.states.get(activity)
    assert state.attributes["event_type"] == "smoke_finished"
    assert state.attributes["outcome"] == "cancelled"


async def test_events_and_sensor_say_whether_it_is_at_home(hass: HomeAssistant, loaded_entry, stock) -> None:
    """is_home rides along on smoke_started, smoke_finished and the binary sensor (§9d)."""
    manager, _humidor, cigar, holding_id = stock
    activity = _eid(hass, f"{loaded_entry.entry_id}_activity", "event")
    smoking = _eid(hass, f"{loaded_entry.entry_id}_smoking", "binary_sensor")
    club = manager.create("places", {"name": "Club", "setting": "indoor"})
    assert club["is_home"] is False

    home = sessions.start(manager, holding_id=holding_id, user_id=USER_A)
    await hass.async_block_till_done()
    assert hass.states.get(activity).attributes["is_home"] is True
    away = sessions.start(manager, cigar_id=cigar["id"], place_id=club["id"], user_id=USER_B)
    await hass.async_block_till_done()
    state = hass.states.get(smoking)
    assert state.attributes["is_home"] is False  # the latest one
    assert [s["is_home"] for s in state.attributes["sessions"]] == [True, False]

    sessions.cancel(manager, away["id"])
    await hass.async_block_till_done()
    state = hass.states.get(activity)
    assert (state.attributes["event_type"], state.attributes["is_home"]) == ("smoke_finished", False)
    await sessions.async_finish(hass, manager, home["id"])
    await hass.async_block_till_done()
    assert hass.states.get(activity).attributes["is_home"] is True

    # No place: unknown, not "away".
    assert sessions.summary(manager, home | {"place_id": None})["is_home"] is None


async def test_cancel_when_the_spot_changed(hass: HomeAssistant, stock) -> None:
    manager, humidor, cigar, holding_id = stock
    manager.remove_sticks(holding_id)  # one left
    session = sessions.start(manager, holding_id=holding_id, user_id=USER_A)
    # The last stick is out, so the shelf can be removed.
    manager.update("humidors", humidor["id"], {"shelves": []})
    sessions.cancel(manager, session["id"])
    holding = next(iter(manager.data["holdings"].values()))
    assert (holding["shelf"], holding["compartment"], holding["quantity"]) == (None, None, 1)

    # With the humidor gone it can't go back: finishing is the way out.
    session = sessions.start(manager, holding_id=holding["id"], user_id=USER_A)
    manager.delete("humidors", humidor["id"])
    with pytest.raises(VitolaError, match="humidor it came from is gone"):
        sessions.cancel(manager, session["id"])
    review = await sessions.async_finish(hass, manager, session["id"])
    assert review["humidor_id"] is None
    assert manager.check_stock() == []


async def test_finish_saves_a_review(
    hass: HomeAssistant, loaded_entry, stock, freezer: FrozenDateTimeFactory
) -> None:
    manager, humidor, cigar, holding_id = stock
    lit = dt_util.utcnow()
    session = sessions.start(manager, holding_id=holding_id, user_id=USER_A)
    photo = manager.add_photo({"file": "a.jpg", "thumb": "a_t.jpg", "kind": "smoke"}, USER_A)
    sessions.update(manager, session["id"], {"photo_ids": [photo["id"]]})
    assert manager.data["photos"][photo["id"]]["parent_collection"] == "sessions"

    freezer.tick(timedelta(minutes=25))
    sessions.mark(manager, session["id"], "second")
    thirds = session["thirds"] | {
        "first": {"flavors": [{"tag": "cedar", "intensity": 2}], "strength": 3, "body": 2, "notes": "Bright"}
    }
    sessions.update(manager, session["id"], {"thirds": thirds})
    freezer.tick(timedelta(minutes=25))
    sessions.mark(manager, session["id"], "final")
    freezer.tick(timedelta(minutes=22))

    review = await sessions.async_finish(hass, manager, session["id"])
    await hass.async_block_till_done()
    assert review["duration_min"] == 72
    assert review["started_at"] == lit.isoformat()
    assert review["smoked_by"] == USER_A
    assert review["purchase_id"] and review["humidor_id"] == humidor["id"]
    assert review["thirds"]["first"]["flavors"] == [{"tag": "cedar", "intensity": 2}]
    assert review["live"]["second_at"] == (lit + timedelta(minutes=25)).isoformat()
    assert review["live"]["final_at"] == (lit + timedelta(minutes=50)).isoformat()
    assert review["live"]["auto_closed"] is False
    # The photo moved to the review; the session is gone.
    assert review["photo_ids"] == [photo["id"]]
    assert manager.data["photos"][photo["id"]]["parent_collection"] == "reviews"
    assert manager.data["sessions"] == {}
    # Finishing doesn't take a second stick.
    assert manager.cigar_stock(cigar["id"]) == 1
    assert manager.check_stock() == []
    activity = hass.states.get(_eid(hass, f"{loaded_entry.entry_id}_activity", "event"))
    assert activity.attributes["event_type"] == "smoke_finished"
    assert activity.attributes["review_id"] == review["id"]
    assert activity.attributes["duration_min"] == 72


async def test_not_from_stock_and_given_duration(hass: HomeAssistant, stock) -> None:
    manager, _, cigar, _ = stock
    session = sessions.start(manager, cigar_id=cigar["id"], user_id=USER_A)
    assert session["from_stock"] is False
    assert manager.cigar_stock(cigar["id"]) == 2
    review = await sessions.async_finish(hass, manager, session["id"], duration_min=90)
    assert review["duration_min"] == 90
    assert review["purchase_id"] is None
    assert manager.cigar_stock(cigar["id"]) == 2


async def test_one_session_per_user(hass: HomeAssistant, stock) -> None:
    manager, _, cigar, holding_id = stock
    sessions.start(manager, holding_id=holding_id, user_id=USER_A)
    with pytest.raises(VitolaError, match="already have a smoke going"):
        sessions.start(manager, cigar_id=cigar["id"], user_id=USER_A)
    # The refusal took nothing out of stock.
    assert manager.cigar_stock(cigar["id"]) == 1
    other = sessions.start(manager, holding_id=holding_id, user_id=USER_B)
    assert other["smoked_by"] == USER_B
    assert manager.cigar_stock(cigar["id"]) == 0
    # Without an id: the caller's own; with two going and none of yours, say which.
    assert sessions.pick(manager, None, USER_B)["id"] == other["id"]
    with pytest.raises(VitolaError, match="More than one"):
        sessions.pick(manager, None, None)


async def test_default_place_is_the_home_place_used_last(hass: HomeAssistant, stock) -> None:
    manager, _, cigar, _ = stock
    veranda = next(p for p in manager.data["places"].values() if p["setting"] == "outdoor")
    club = manager.create("places", {"name": "Club", "setting": "indoor"})
    manager.log_review(
        {"cigar_id": cigar["id"], "place_id": veranda["id"], "started_at": "2026-12-01T20:00:00+00:00"},
        user_id=USER_A,
    )
    manager.log_review(
        {"cigar_id": cigar["id"], "place_id": club["id"], "started_at": "2026-12-02T20:00:00+00:00"},
        user_id=USER_A,
    )
    # The club is newer but not home.
    session = sessions.start(manager, cigar_id=cigar["id"], user_id=USER_A)
    assert session["place_id"] == veranda["id"]
    assert session["setting"] == "outdoor"


async def test_in_use_records_cannot_be_deleted(hass: HomeAssistant, stock) -> None:
    manager, _, _, _ = stock
    lone = manager.create("cigars", {"brand": "Lone"})
    place = manager.create("places", {"name": "Club"})
    session = sessions.start(manager, cigar_id=lone["id"], place_id=place["id"], user_id=USER_A)
    for collection, record_id in (("cigars", lone["id"]), ("places", place["id"])):
        with pytest.raises(VitolaError, match="still going"):
            manager.delete(collection, record_id)
    sessions.cancel(manager, session["id"])
    manager.delete("cigars", lone["id"])


async def test_survives_a_reload(hass: HomeAssistant, loaded_entry, stock) -> None:
    manager, _, cigar, holding_id = stock
    session = sessions.start(manager, holding_id=holding_id, user_id=USER_A)
    sessions.mark(manager, session["id"], "second")
    await hass.config_entries.async_reload(loaded_entry.entry_id)
    await hass.async_block_till_done()

    manager = loaded_entry.runtime_data.manager
    again = manager.data["sessions"][session["id"]]
    assert again["thirds_at"]["second"] == session["thirds_at"]["second"]
    assert manager.cigar_stock(cigar["id"]) == 1
    assert hass.states.get("binary_sensor.vitola_smoking").state == STATE_ON


async def test_left_running_is_closed(
    hass: HomeAssistant, loaded_entry, stock, freezer: FrozenDateTimeFactory
) -> None:
    manager, _, cigar, holding_id = stock
    session = sessions.start(manager, holding_id=holding_id, user_id=USER_A)
    freezer.tick(sessions.SESSION_LIMIT - timedelta(minutes=1))
    async_fire_time_changed(hass)
    await hass.async_block_till_done()
    assert session["id"] in manager.data["sessions"]

    freezer.tick(timedelta(minutes=2))
    async_fire_time_changed(hass)
    await hass.async_block_till_done()
    assert manager.data["sessions"] == {}
    review = next(iter(manager.data["reviews"].values()))
    # Kept, not deleted; the duration is left for the smoker to fill in.
    assert review["live"]["auto_closed"] is True
    assert review["duration_min"] is None
    assert manager.cigar_stock(cigar["id"]) == 1
    activity = hass.states.get(_eid(hass, f"{loaded_entry.entry_id}_activity", "event"))
    assert activity.attributes["outcome"] == "auto_closed"
    assert hass.states.get("binary_sensor.vitola_smoking").state == STATE_OFF


async def test_closed_at_startup_when_it_ran_out_during_a_restart(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    data: dict[str, Any] = {name: {} for name in COLLECTIONS}
    data["settings"] = {}
    data["cigars"]["c1"] = {"id": "c1", "brand": "Oliva", "created_at": "2026-01-01T00:00:00+00:00"}
    started = (dt_util.utcnow() - timedelta(hours=5)).isoformat()
    data["sessions"]["s1"] = {
        "id": "s1",
        "created_at": started,
        "updated_at": started,
        "created_by": None,
        "smoked_by": None,
        "cigar_id": "c1",
        "from_stock": False,
        "purchase_id": None,
        "humidor_id": None,
        "shelf": None,
        "compartment": None,
        "place_id": None,
        "setting": None,
        "started_at": started,
        "thirds_at": {"second": None, "final": None},
        "thirds": {},
        "photo_ids": [],
    }
    hass_storage[STORAGE_KEY] = {"version": 1, "minor_version": 4, "key": STORAGE_KEY, "data": data}
    entry = MockConfigEntry(domain=DOMAIN, title="Vitola", data={})
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    manager = entry.runtime_data.manager
    assert manager.data["sessions"] == {}
    review = next(iter(manager.data["reviews"].values()))
    assert review["cigar_id"] == "c1"
    assert review["started_at"] == started
    assert review["live"]["auto_closed"] is True


async def test_actions(hass: HomeAssistant, stock) -> None:
    manager, _, cigar, _ = stock
    manager.update_settings({"score_scale": "10"})
    with pytest.raises(ServiceValidationError, match="No smoke is going"):
        await hass.services.async_call(DOMAIN, "finish_smoke", {}, blocking=True, return_response=True)

    started = await hass.services.async_call(
        DOMAIN, "start_smoke", {"cigar_id": cigar["id"]}, blocking=True, return_response=True
    )
    assert started["cigar"] == "Padrón 1926"
    assert started["from_stock"] is True
    assert manager.cigar_stock(cigar["id"]) == 1
    with pytest.raises(ServiceValidationError, match="already have a smoke going"):
        await hass.services.async_call(
            DOMAIN, "start_smoke", {"cigar_id": cigar["id"]}, blocking=True, return_response=True
        )
    assert manager.cigar_stock(cigar["id"]) == 1

    finished = await hass.services.async_call(
        DOMAIN,
        "finish_smoke",
        {"duration_min": 60, "score": 9, "summary": "Lovely"},
        blocking=True,
        return_response=True,
    )
    review = manager.data["reviews"][finished["review_id"]]
    assert (review["duration_min"], review["score"], review["summary"]) == (60, 90, "Lovely")
    assert finished["duration_min"] == 60

    started = await hass.services.async_call(
        DOMAIN,
        "start_smoke",
        {"cigar_id": cigar["id"], "from_stock": False},
        blocking=True,
        return_response=True,
    )
    assert manager.cigar_stock(cigar["id"]) == 1
    cancelled = await hass.services.async_call(
        DOMAIN, "cancel_smoke", {"session_id": started["session_id"]}, blocking=True, return_response=True
    )
    assert cancelled["outcome"] == "cancelled"
    assert manager.data["sessions"] == {}
    assert manager.cigar_stock(cigar["id"]) == 1


async def _call(client, **msg):
    await client.send_json_auto_id(msg)
    while True:
        reply = await client.receive_json()
        if reply["type"] == "result":
            return reply


async def test_websocket(hass: HomeAssistant, hass_ws_client, stock) -> None:
    manager, _, cigar, holding_id = stock
    client = await hass_ws_client(hass)
    reply = await _call(client, type="vitola/smoke/start", holding_id=holding_id)
    assert reply["success"], reply
    session = reply["result"]
    assert session["smoked_by"]  # the websocket user

    reply = await _call(client, type="vitola/data")
    assert [s["id"] for s in reply["result"]["sessions"]] == [session["id"]]
    assert reply["result"]["session_limit_min"] == 240

    reply = await _call(client, type="vitola/smoke/mark", session_id=session["id"], third="second")
    assert reply["result"]["thirds_at"]["second"]
    reply = await _call(
        client,
        type="vitola/smoke/update",
        session_id=session["id"],
        values={"thirds": {"first": {"notes": "Toasty"}}},
    )
    assert reply["result"]["thirds"]["first"]["notes"] == "Toasty"
    reply = await _call(
        client, type="vitola/smoke/update", session_id=session["id"], values={"started_at": "2999-01-01T00:00:00Z"}
    )
    assert not reply["success"]

    reply = await _call(client, type="vitola/smoke/start", cigar_id=cigar["id"])
    assert reply["error"]["code"] == "busy"

    reply = await _call(client, type="vitola/smoke/finish", session_id=session["id"], duration_min=45)
    assert reply["success"], reply
    assert reply["result"]["duration_min"] == 45
    assert reply["result"]["thirds"]["first"]["notes"] == "Toasty"

    # A brand-new cigar, not from stock.
    reply = await _call(client, type="vitola/smoke/start", new_cigar={"brand": "Lounge"})
    assert reply["success"], reply
    assert manager.cigar_label(reply["result"]["cigar_id"]) == "Lounge"
    reply = await _call(client, type="vitola/smoke/cancel", session_id=reply["result"]["id"])
    assert reply["success"]
    assert manager.check_stock() == []


async def test_migrates_1_3_store(hass: HomeAssistant, hass_storage: dict[str, Any]) -> None:
    data: dict[str, Any] = {name: {} for name in COLLECTIONS if name != "sessions"}
    data["settings"] = {}
    data["cigars"]["c1"] = {"id": "c1", "brand": "Oliva", "created_at": "2026-01-01T00:00:00+00:00"}
    data["reviews"]["r1"] = {"id": "r1", "cigar_id": "c1", "started_at": "2026-12-01T20:00:00+00:00"}
    hass_storage[STORAGE_KEY] = {"version": 1, "minor_version": 3, "key": STORAGE_KEY, "data": data}
    entry = MockConfigEntry(domain=DOMAIN, title="Vitola", data={})
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    store = entry.runtime_data.store
    assert store.data["sessions"] == {}
    assert store.data["reviews"]["r1"]["live"] is None
    await store.async_flush()
    assert hass_storage[STORAGE_KEY]["minor_version"] == STORAGE_MINOR_VERSION
