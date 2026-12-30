"""Smoking with others: gatherings, guests, and the reviews and sticks in them (SPEC §4c)."""

from __future__ import annotations

import csv
from datetime import timedelta
import io
import json
from typing import Any
import zipfile

import pytest
from pytest_homeassistant_custom_component.common import MockConfigEntry

from homeassistant.core import HomeAssistant
from homeassistant.exceptions import ServiceValidationError
from homeassistant.util import dt as dt_util

from custom_components.vitola.const import (
    COLLECTIONS,
    DOMAIN,
    STORAGE_KEY,
    STORAGE_MINOR_VERSION,
)
from custom_components.vitola.manager import VitolaError, VitolaManager
from custom_components.vitola.storage import GATHERINGS_MINOR


async def _call(client, **msg):
    """Send a command and return its result, skipping subscription events."""
    await client.send_json_auto_id(msg)
    while True:
        reply = await client.receive_json()
        if reply["type"] == "result":
            return reply


async def _second_user(hass: HomeAssistant, hass_ws_client, name: str = "Member B"):
    """Another household member with their own websocket connection (their phone)."""
    user = await hass.auth.async_create_user(name)
    refresh = await hass.auth.async_create_refresh_token(user, "https://example.com/app")
    client = await hass_ws_client(hass, hass.auth.async_create_access_token(refresh))
    return user, client


@pytest.fixture
def stock(loaded_entry):
    """A humidor with two cigars: four of one, two of the other."""
    manager: VitolaManager = loaded_entry.runtime_data.manager
    humidor = manager.create("humidors", {"name": "Cabinet"})
    first = manager.create("cigars", {"brand": "Brand A", "line": "Robusto"})
    second = manager.create("cigars", {"brand": "Brand B", "line": "Toro"})
    p1 = manager.add_purchase({"cigar_id": first["id"], "quantity": 4}, [{"humidor_id": humidor["id"], "quantity": 4}])
    p2 = manager.add_purchase({"cigar_id": second["id"], "quantity": 2}, [{"humidor_id": humidor["id"], "quantity": 2}])
    holding = {h["purchase_id"]: h["id"] for h in manager.data["holdings"].values()}
    return manager, {
        "humidor": humidor["id"],
        "first": first["id"],
        "second": second["id"],
        "p1": p1["id"],
        "p2": p2["id"],
        "h1": holding[p1["id"]],
        "h2": holding[p2["id"]],
    }


def _place(manager: VitolaManager, setting: str = "outdoor") -> dict[str, Any]:
    return next(p for p in manager.data["places"].values() if p["setting"] == setting)


async def test_evening_with_two_users_and_a_guest(
    hass: HomeAssistant, hass_ws_client, hass_admin_user, stock
) -> None:
    """One save: my review, a review started for another member, a guest's stick from stock."""
    manager, ids = stock
    member, member_ws = await _second_user(hass, hass_ws_client)
    place = _place(manager)
    hass.states.async_set("weather.home", "sunny", {"temperature": 18, "temperature_unit": "°C", "humidity": 60})
    manager.update_settings({"weather_entity": "weather.home"})
    client = await hass_ws_client(hass)

    reply = await _call(
        client,
        type="vitola/gathering/log",
        gathering={"place_id": place["id"], "title": "Box opening"},
        own={"review": {"score": 90, "summary": "Lovely"}, "holding_id": ids["h1"]},
        people=[
            {"user_id": member.id, "holding_id": ids["h1"]},
            {"guest_name": "Guest One", "holding_id": ids["h1"], "score": 85, "note": "Liked it"},
        ],
    )
    assert reply["success"], reply
    gathering = reply["result"]
    assert gathering["setting"] == "outdoor"
    # Conditions are read once, for the place and time, and copied to each review.
    assert gathering["conditions"]["temperature"]["value"] == 18

    reviews = [r for r in manager.data["reviews"].values() if r["gathering_id"] == gathering["id"]]
    assert {r["smoked_by"] for r in reviews} == {hass_admin_user.id, member.id}
    for review in reviews:
        assert review["place_id"] == place["id"]
        assert review["started_at"] == gathering["started_at"]
        assert review["conditions"]["temperature"]["value"] == 18
    mine = next(r for r in reviews if r["smoked_by"] == hass_admin_user.id)
    theirs = next(r for r in reviews if r["smoked_by"] == member.id)
    assert mine["score"] == 90 and theirs["score"] is None  # they score their own

    # Three sticks left stock: two smoked by the household, one given to the guest.
    purchase = manager.data["purchases"][ids["p1"]]
    assert manager.cigar_stock(ids["first"]) == 1
    assert purchase["smoked_count"] == 2
    assert purchase["given_away_count"] == 1
    guest = next(iter(manager.data["guests"].values()))
    assert guest["name"] == "Guest One"
    entry = purchase["given_away"][0]
    assert entry["to"] == "Guest One" and entry["gathering_id"] == gathering["id"]
    assert entry["guest_id"] == guest["id"] and entry["quantity"] == 1
    assert manager.check_stock() == []

    people = gathering["people"]
    assert [bool(p.get("user_id")) for p in people] == [True, True, False]
    line = people[2]
    assert line["cigar_id"] == ids["first"] and line["purchase_id"] == ids["p1"]
    assert line["score"] == 85 and line["note"] == "Liked it"

    # The other member opens their review on their phone and writes it.
    reply = await _call(
        member_ws, type="vitola/update", record_type="review", record_id=theirs["id"], values={"score": 80}
    )
    assert reply["success"], reply

    # A guest picked again by name is the same guest.
    data = (await _call(member_ws, type="vitola/data"))["result"]
    assert len(data["guests"]) == 1 and len(data["gatherings"]) == 1
    users = (await _call(member_ws, type="vitola/users"))["result"]["users"]
    assert {u["id"] for u in users} >= {hass_admin_user.id, member.id}


async def test_guest_brought_their_own(hass: HomeAssistant, stock) -> None:
    manager, ids = stock
    from custom_components.vitola import gatherings

    before = manager.total_sticks()
    gathering = gatherings.log_gathering(
        manager,
        {"place_id": _place(manager)["id"]},
        own={"review": {}, "holding_id": ids["h2"]},
        people=[
            {"guest_name": "Guest Two", "cigar_text": "Something from a lounge"},
            {"guest_name": "guest  two", "cigar_id": ids["second"]},  # same name, other spacing
        ],
        user_id="u1",
    )
    assert manager.total_sticks() == before - 1  # only my stick
    assert len(manager.data["guests"]) == 1
    lines = [p for p in gathering["people"] if p.get("guest_id")]
    assert lines[0]["cigar_text"] == "Something from a lounge" and lines[0]["purchase_id"] is None
    assert lines[1]["cigar_id"] == ids["second"] and lines[1]["purchase_id"] is None
    assert manager.data["purchases"][ids["p2"]]["given_away_count"] == 0
    assert manager.check_stock() == []


async def test_all_or_nothing(hass: HomeAssistant, stock) -> None:
    manager, ids = stock
    from custom_components.vitola import gatherings

    before = json.dumps(manager.data, sort_keys=True)
    # Three sticks asked for from a holding of two.
    with pytest.raises(VitolaError, match="only 2"):
        gatherings.log_gathering(
            manager,
            {},
            own={"review": {}, "holding_id": ids["h2"]},
            people=[{"guest_name": "A", "holding_id": ids["h2"]}, {"guest_name": "B", "holding_id": ids["h2"]}],
        )
    with pytest.raises(VitolaError, match="Unknown Home Assistant user"):
        gatherings.log_gathering(manager, {}, people=[{"user_id": "nobody"}], known_users={"u1"})
    with pytest.raises(VitolaError, match="writes their own review"):
        gatherings.log_gathering(manager, {}, people=[{"user_id": "u2", "score": 80}])
    assert json.dumps(manager.data, sort_keys=True) == before


async def test_join_from_second_user(hass: HomeAssistant, hass_ws_client, hass_admin_user, stock) -> None:
    """Another member sees the open gathering and adds their own smoke to it."""
    manager, ids = stock
    from custom_components.vitola import gatherings

    place = _place(manager, "indoor")
    manager.update("places", place["id"], {"temperature_entity": "sensor.lounge"})
    hass.states.async_set("sensor.lounge", "21", {"unit_of_measurement": "°C"})
    client = await hass_ws_client(hass)
    gathering = (
        await _call(
            client,
            type="vitola/gathering/log",
            gathering={"place_id": place["id"]},
            own={"review": {"score": 88}, "holding_id": ids["h1"]},
        )
    )["result"]
    member, member_ws = await _second_user(hass, hass_ws_client)
    assert [g["id"] for g in gatherings.open_for(manager, member.id)] == [gathering["id"]]
    assert gatherings.open_for(manager, hass_admin_user.id) == []

    # Later, the room has warmed up: a join still takes the gathering's conditions.
    hass.states.async_set("sensor.lounge", "25", {"unit_of_measurement": "°C"})
    reply = await _call(
        member_ws,
        type="vitola/log_review",
        review={"gathering_id": gathering["id"], "score": 84},
        holding_id=ids["h2"],
    )
    assert reply["success"], reply
    review = reply["result"]
    assert review["smoked_by"] == member.id
    assert review["place_id"] == place["id"] and review["started_at"] == gathering["started_at"]
    assert review["conditions"]["temperature"]["value"] == 21
    assert {p.get("user_id") for p in manager.data["gatherings"][gathering["id"]]["people"]} == {
        hass_admin_user.id,
        member.id,
    }
    assert gatherings.open_for(manager, member.id) == []
    # Old gatherings are not offered.
    later = dt_util.utcnow() + timedelta(hours=25)
    assert gatherings.open_for(manager, "someone-else", now=later) == []


async def test_existing_review_becomes_shared(hass: HomeAssistant, hass_ws_client, hass_admin_user, stock) -> None:
    manager, ids = stock
    place = _place(manager)
    review = manager.log_review(
        {
            "cigar_id": ids["first"],
            "place_id": place["id"],
            "started_at": "2026-12-01T19:00:00+00:00",
            "conditions": {"temperature": {"value": 12}, "humidor_humidity_7d": {"value": 68}},
        },
        user_id=hass_admin_user.id,
    )
    client = await hass_ws_client(hass)
    reply = await _call(client, type="vitola/gathering/from_review", review_id=review["id"])
    assert reply["success"], reply
    gathering = reply["result"]
    assert gathering["started_at"] == "2026-12-01T19:00:00+00:00"
    assert gathering["place_id"] == place["id"] and gathering["setting"] == "outdoor"
    # The humidor's humidity is the stick's, not the evening's.
    assert gathering["conditions"] == {"temperature": {"value": 12.0, "unit": None, "source": "manual"}}
    assert manager.data["reviews"][review["id"]]["gathering_id"] == gathering["id"]
    assert [p["user_id"] for p in manager.data["gatherings"][gathering["id"]]["people"]] == [hass_admin_user.id]

    reply = await _call(client, type="vitola/gathering/from_review", review_id=review["id"])
    assert reply["error"]["code"] == "invalid"

    # Adding people afterwards: a guest with a stick from stock.
    reply = await _call(
        client,
        type="vitola/gathering/add_people",
        gathering_id=gathering["id"],
        people=[{"guest_name": "Guest One", "holding_id": ids["h2"]}],
    )
    assert reply["success"], reply
    entry = manager.data["purchases"][ids["p2"]]["given_away"][0]
    assert entry["on"] == "2026-12-01"  # the gathering's date, not today
    assert manager.check_stock() == []


async def test_gathering_edits_follow_into_reviews(hass: HomeAssistant, stock) -> None:
    manager, ids = stock
    from custom_components.vitola import gatherings

    indoor, outdoor = _place(manager, "indoor"), _place(manager)
    gathering = gatherings.log_gathering(
        manager,
        {"place_id": outdoor["id"], "conditions": {"temperature": {"value": 10}}},
        own={"review": {}, "holding_id": ids["h1"]},
        people=[{"user_id": "u2", "cigar_id": ids["second"]}],
        user_id="u1",
    )
    mine, theirs = (r for r in manager.data["reviews"].values())
    manager.update("reviews", theirs["id"], {"place_id": indoor["id"]})  # edited on its own
    gatherings.update_gathering(
        manager,
        gathering["id"],
        {"started_at": "2026-12-02T20:00:00+00:00", "conditions": {"temperature": {"value": 8}}, "title": "x"},
    )
    assert mine["started_at"] == theirs["started_at"] == "2026-12-02T20:00:00+00:00"
    assert mine["conditions"]["temperature"]["value"] == 8
    club = manager.create("places", {"name": "Club", "setting": "indoor"})
    gatherings.update_gathering(manager, gathering["id"], {"place_id": club["id"]})
    assert mine["place_id"] == club["id"]
    assert theirs["place_id"] == indoor["id"]  # theirs was its own, and stays


async def test_deleting(hass: HomeAssistant, stock) -> None:
    manager, ids = stock
    from custom_components.vitola import gatherings

    place = _place(manager)
    gathering = gatherings.log_gathering(
        manager,
        {"place_id": place["id"]},
        own={"review": {}, "holding_id": ids["h1"]},
        people=[
            {"guest_name": "Guest One", "holding_id": ids["h2"]},
            {"guest_name": "Guest Two", "cigar_id": ids["second"]},
        ],
        user_id="u1",
    )
    gid = gathering["id"]
    one = gatherings.find_guest(manager, "Guest One")
    two = gatherings.find_guest(manager, "Guest Two")

    # A place or cigar a gathering points at cannot go.
    with pytest.raises(VitolaError, match="review was smoked here"):
        manager.delete("places", place["id"])
    review = next(iter(manager.data["reviews"].values()))
    manager.delete("reviews", review["id"])  # deleting a review keeps the gathering
    assert gid in manager.data["gatherings"]
    with pytest.raises(VitolaError, match="gathering was here"):
        manager.delete("places", place["id"])

    # Rename, merge and forget guests.
    gatherings.rename_guest(manager, one["id"], "Guest Uno")
    given = manager.data["purchases"][ids["p2"]]["given_away"][0]
    assert given["to"] == "Guest Uno"
    with pytest.raises(VitolaError, match="merge them"):
        gatherings.rename_guest(manager, two["id"], "guest uno")
    gatherings.merge_guests(manager, two["id"], one["id"])
    assert two["id"] not in manager.data["guests"]
    assert all(p.get("guest_id") == one["id"] for p in gathering["people"] if not p.get("user_id"))
    manager.delete("guests", one["id"])
    assert manager.data["guests"] == {}
    assert given["to"] == "" and given["guest_id"] is None and given["quantity"] == 1
    assert all(p.get("guest_id") is None for p in gathering["people"] if not p.get("user_id"))
    assert manager.check_stock() == []

    # A cigar named on a guest line cannot be deleted; a purchase can, and the line lets go of it.
    manager.data["purchases"][ids["p2"]]["given_away"] = []  # so only the guest line matters
    with pytest.raises(VitolaError, match="guest smoked this cigar"):
        gatherings.on_delete(manager, "cigars", ids["second"])
    manager.delete("purchases", ids["p2"])
    assert all(p.get("purchase_id") is None for p in gathering["people"])

    # Removing a person keeps their give-away, unlinked.
    gatherings.log_gathering(manager, {}, people=[{"guest_name": "C", "holding_id": ids["h1"]}])
    other = next(g for g in manager.data["gatherings"].values() if g["id"] != gid)
    gatherings.remove_person(manager, other["id"], other["people"][0]["id"])
    entry = manager.data["purchases"][ids["p1"]]["given_away"][-1]
    assert "gathering_id" not in entry and entry["to"] == "C"

    # Deleting the gathering keeps the reviews and give-aways, unlinked.
    gatherings.add_people(manager, gid, [{"user_id": "u3", "holding_id": ids["h1"]}])
    theirs = next(r for r in manager.data["reviews"].values() if r["smoked_by"] == "u3")
    manager.delete("gatherings", gid)
    assert theirs["gathering_id"] is None and theirs["place_id"] == place["id"]
    assert manager.check_stock() == []


async def test_per_person_figures_ignore_guests(hass: HomeAssistant, stock) -> None:
    """Guests' verdicts are not reviews: the cigar's reviews and averages stay the household's."""
    manager, ids = stock
    from custom_components.vitola import gatherings

    gatherings.log_gathering(
        manager,
        {},
        own={"review": {"score": 90}, "holding_id": ids["h1"]},
        people=[{"guest_name": "G", "holding_id": ids["h1"], "score": 50}],
        user_id="u1",
    )
    manager.log_review({"cigar_id": ids["first"], "score": 80}, user_id="u2")
    manager.log_review({"cigar_id": ids["first"], "score": 70}, user_id="u2")
    reviews = manager.reviews_of(ids["first"])
    assert len(reviews) == 3
    by_person: dict[str, list[float]] = {}
    for r in reviews:
        by_person.setdefault(r["smoked_by"], []).append(r["score"])
    assert {k: sum(v) / len(v) for k, v in by_person.items()} == {"u1": 90, "u2": 75}
    assert manager.data["purchases"][ids["p1"]]["smoked_count"] == 1  # the guest's stick is not "smoked"


async def test_action_and_event(hass: HomeAssistant, loaded_entry, stock) -> None:
    manager, ids = stock
    from custom_components.vitola import gatherings

    gathering = gatherings.log_gathering(
        manager,
        {"place_id": _place(manager)["id"], "conditions": {"temperature": {"value": 15}}},
        people=[{"guest_name": "Private Name", "cigar_text": "x"}, {"user_id": "u2"}],
        user_id="u1",
    )
    await hass.async_block_till_done()
    event = next(
        s for s in hass.states.async_all("event") if s.attributes.get("event_type") == "gathering_logged"
    )
    assert event.attributes["gathering_id"] == gathering["id"]
    assert (event.attributes["people"], event.attributes["household"], event.attributes["guests"]) == (2, 1, 1)
    assert event.attributes["place"] == "Home (outdoor)"
    # Guests' names never reach entity states or attributes (the recorder keeps those).
    assert "Private Name" not in json.dumps([s.as_dict() for s in hass.states.async_all()], default=str)

    result = await hass.services.async_call(
        DOMAIN,
        "log_review",
        {"cigar_id": ids["second"], "from_stock": True, "gathering_id": gathering["id"], "score": 91},
        blocking=True,
        return_response=True,
    )
    assert result["gathering_id"] == gathering["id"]
    review = manager.data["reviews"][result["review_id"]]
    assert review["started_at"] == gathering["started_at"]
    assert review["conditions"]["temperature"]["value"] == 15
    assert manager.cigar_stock(ids["second"]) == 1

    with pytest.raises(ServiceValidationError, match="No gathering"):
        await hass.services.async_call(
            DOMAIN, "log_review", {"cigar_id": ids["second"], "gathering_id": "nope"},
            blocking=True, return_response=True,
        )


async def test_export_and_restore(hass: HomeAssistant, hass_client, hass_admin_user, stock, hass_storage) -> None:
    manager, ids = stock
    from custom_components.vitola import gatherings

    gatherings.log_gathering(
        manager,
        {"title": "Friday"},
        own={"review": {"score": 90}, "holding_id": ids["h1"]},
        people=[{"guest_name": "Guest One", "holding_id": ids["h1"]}],
        user_id=hass_admin_user.id,
    )
    http = await hass_client()
    resp = await http.get("/api/vitola/export/journal.csv")
    rows = list(csv.DictReader(io.StringIO((await resp.read()).decode("utf-8-sig"))))
    assert rows[0]["gathering"] == "Friday"
    assert rows[0]["with"] == "Guest One"
    assert rows[0]["smoked_by"] == hass_admin_user.name

    resp = await http.get("/api/vitola/export/zip-no-photos")
    snap = json.loads(zipfile.ZipFile(io.BytesIO(await resp.read())).read("vitola.json"))
    assert snap["schema_version"] == f"1.{STORAGE_MINOR_VERSION}"
    assert len(snap["data"]["gatherings"]) == 1 and len(snap["data"]["guests"]) == 1

    # Restore: the export's records become a fresh install's store.
    await hass.config_entries.async_unload(hass.config_entries.async_entries(DOMAIN)[0].entry_id)
    hass_storage[STORAGE_KEY] = {
        "version": 1,
        "minor_version": STORAGE_MINOR_VERSION,
        "key": STORAGE_KEY,
        "data": {name: {r["id"]: r for r in snap["data"][name]} for name in COLLECTIONS}
        | {"settings": snap["data"]["settings"]},
    }
    entry = MockConfigEntry(domain=DOMAIN, title="Vitola", data={})
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    restored = entry.runtime_data.manager
    gathering = next(iter(restored.data["gatherings"].values()))
    assert gathering["title"] == "Friday" and len(gathering["people"]) == 2
    assert next(iter(restored.data["guests"].values()))["name"] == "Guest One"
    assert next(iter(restored.data["reviews"].values()))["gathering_id"] == gathering["id"]
    assert restored.check_stock() == []


async def test_migrates_1_3_store(hass: HomeAssistant, hass_storage) -> None:
    hass_storage[STORAGE_KEY] = {
        "version": 1,
        "minor_version": 3,
        "key": STORAGE_KEY,
        "data": {
            "cigars": {"c": {"id": "c", "brand": "Brand A"}},
            "reviews": {"r": {"id": "r", "cigar_id": "c", "started_at": "2026-01-01T00:00:00+00:00"}},
        },
    }
    entry = MockConfigEntry(domain=DOMAIN, title="Vitola", data={})
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    data = entry.runtime_data.store.data
    assert data["gatherings"] == {} and data["guests"] == {}
    assert data["reviews"]["r"]["gathering_id"] is None
    assert GATHERINGS_MINOR <= STORAGE_MINOR_VERSION
    await entry.runtime_data.store.async_flush()
    assert hass_storage[STORAGE_KEY]["minor_version"] == STORAGE_MINOR_VERSION
