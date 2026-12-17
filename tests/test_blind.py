"""Blind tasting at a gathering (SPEC §4c): hidden cigars, the reveal, and that nothing leaks."""

from __future__ import annotations

import csv
import io
import json
from pathlib import Path
from typing import Any

import pytest

from homeassistant.core import HomeAssistant
from homeassistant.helpers import entity_registry as er

from custom_components.vitola import export, restore, stats
from custom_components.vitola.const import DOMAIN
from custom_components.vitola.manager import VitolaError, VitolaManager

from .test_gatherings import _call, _place, _second_user
from .test_restore import _call as _restore_call, _export, _fresh, _install, _upload


@pytest.fixture
def stock(loaded_entry):
    """A humidor with two cigars that have names to look for."""
    manager: VitolaManager = loaded_entry.runtime_data.manager
    humidor = manager.create("humidors", {"name": "Cabinet"})
    first = manager.create("cigars", {"brand": "Zebrawood", "line": "Alpha", "low_stock_threshold": 5})
    second = manager.create("cigars", {"brand": "Quokka", "line": "Beta"})
    p1 = manager.add_purchase(
        {"cigar_id": first["id"], "quantity": 4, "price_total": 40}, [{"humidor_id": humidor["id"], "quantity": 4}]
    )
    p2 = manager.add_purchase({"cigar_id": second["id"], "quantity": 3}, [{"humidor_id": humidor["id"], "quantity": 3}])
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


# Anything that would tell a taster which cigar a number is.
def _secrets(ids: dict[str, str]) -> list[str]:
    return [ids["first"], ids["second"], ids["p1"], ids["p2"], ids["h1"], ids["h2"], ids["humidor"], "Zebrawood", "Quokka"]


def _assert_no_secrets(value: Any, ids: dict[str, str]) -> None:
    text = json.dumps(value)
    for secret in _secrets(ids):
        assert secret not in text, secret


async def test_blind_evening_end_to_end(
    hass: HomeAssistant, hass_ws_client, hass_admin_user, stock, loaded_entry
) -> None:
    manager, ids = stock
    manager.update_settings({"score_scale": "10"})
    member, member_ws = await _second_user(hass, hass_ws_client)
    host_ws = await hass_ws_client(hass)
    fired: list[tuple[str, dict]] = []
    manager.async_add_event_listener(lambda t, d: fired.append((t, d)))
    place = _place(manager)

    # A known smoke of the second cigar earlier, by the member: their usual score.
    manager.log_review({"cigar_id": ids["second"], "score": 92, "smoked_by": member.id})
    fired.clear()

    async def start():
        reply = await _call(
            host_ws,
            type="vitola/gathering/log",
            gathering={"place_id": place["id"], "title": "Club night"},
            blind=[{"holding_id": ids["h1"]}, {"holding_id": ids["h2"]}],
            people=[
                {"user_id": hass_admin_user.id, "number": 1},
                {"user_id": member.id, "number": 2},
                {"guest_name": "Guest One", "number": 1, "score": 8, "note": "Woody"},
            ],
            fill_conditions=False,
        )
        assert reply["success"], reply
        return reply["result"]

    gathering = await start()
    gid = gathering["id"]
    # The host sees the answer.
    assert [n["cigar_id"] for n in gathering["blind"]["numbers"]] == [ids["first"], ids["second"]]

    # Stock left at the start: two of the first (host smoked, guest given), one of the second.
    p1, p2 = manager.data["purchases"][ids["p1"]], manager.data["purchases"][ids["p2"]]
    assert (p1["smoked_count"], p1["given_away_count"], p2["smoked_count"]) == (1, 1, 1)
    assert manager.check_stock() == []
    entry = p1["given_away"][0]
    assert entry["to"] == "" and "gathering_id" not in entry and "guest_id" not in entry and entry["ref"]

    # The blind reviews hold no cigar, no stick, no humidor.
    reviews = [r for r in manager.data["reviews"].values() if r["gathering_id"] == gid]
    assert len(reviews) == 2
    for review in reviews:
        assert review["cigar_id"] is None and review["purchase_id"] is None and review["humidor_id"] is None
    mine = next(r for r in reviews if r["smoked_by"] == hass_admin_user.id)
    theirs = next(r for r in reviews if r["smoked_by"] == member.id)
    assert mine["blind"] == {"number": 1, "knew": True}
    assert theirs["blind"] == {"number": 2, "knew": False}

    # ---- nothing leaks before reveal ----
    # Events: only the gathering, as counts; no stick smoked, no low stock, no review logged.
    assert [t for t, _ in fired] == ["gathering_logged"]
    assert fired[0][1]["blind"] is True
    _assert_no_secrets(fired, ids)

    # The member's panel: the gathering is cut to its numbers; reviews and purchases tell nothing.
    data = (await _call(member_ws, type="vitola/data"))["result"]
    seen = next(g for g in data["gatherings"] if g["id"] == gid)
    assert seen["blind"] == {"numbers": [{"number": 1}, {"number": 2}], "revealed_at": None, "revealed_by": None}
    _assert_no_secrets(seen, ids)
    _assert_no_secrets([r for r in data["reviews"] if r["gathering_id"] == gid], ids)
    for purchase in data["purchases"]:
        for given in purchase["given_away"]:
            assert given["to"] == "" and "gathering_id" not in given and "guest_id" not in given
    # ...and the host's sees the answer.
    host_data = (await _call(host_ws, type="vitola/data"))["result"]
    assert next(g for g in host_data["gatherings"] if g["id"] == gid)["blind"]["numbers"][0]["cigar_id"] == ids["first"]

    # Every gathering command answers the member with the cut version.
    reply = await _call(member_ws, type="vitola/gathering/update", gathering_id=gid, values={"notes": "Good fun"})
    assert reply["success"], reply
    _assert_no_secrets(reply["result"], ids)
    guest_line = next(p for p in manager.data["gatherings"][gid]["people"] if p.get("guest_id"))
    reply = await _call(
        member_ws, type="vitola/gathering/update_person", gathering_id=gid, line_id=guest_line["id"], values={"score": 7}
    )
    assert reply["success"], reply
    _assert_no_secrets(reply["result"], ids)

    # Entities: the last review is the member's earlier known smoke, not a blind one.
    registry = er.async_get(hass)
    last = registry.async_get_entity_id("sensor", DOMAIN, f"{loaded_entry.entry_id}_last_review")
    await hass.async_block_till_done()
    assert hass.states.get(last).attributes["review_id"] not in {mine["id"], theirs["id"]}
    for state in hass.states.async_all():
        _assert_no_secrets_in_state(state, gid, mine, theirs)

    # Stats: the blind reviews count nowhere yet.
    figures = stats.compute(manager.data, period="all", score_scale=10, default_currency="EUR")
    assert figures["smoking"]["smokes"] == 1
    assert figures["taste"]["blind"] == []

    # The member scores their number on their phone; the cigar can't be set or changed.
    reply = await _call(
        member_ws, type="vitola/update", record_type="review", record_id=theirs["id"], values={"score": 80, "summary": "Cedar"}
    )
    assert reply["success"], reply
    assert manager.data["reviews"][theirs["id"]]["score"] == 80
    reply = await _call(
        member_ws, type="vitola/update", record_type="review", record_id=theirs["id"], values={"cigar_id": ids["second"]}
    )
    assert not reply["success"] and reply["error"]["translation_key"] == "blind_until_reveal"
    reply = await _call(
        member_ws, type="vitola/update", record_type="review", record_id=theirs["id"], values={"blind": None}
    )
    assert not reply["success"]

    # While blind: no joining, no deleting, no taking a taster off, no reveal by others.
    reply = await _call(member_ws, type="vitola/log_review", review={"cigar_id": ids["first"], "gathering_id": gid})
    assert not reply["success"] and reply["error"]["translation_key"] == "blind_host_adds"
    reply = await _call(member_ws, type="vitola/gathering/delete", gathering_id=gid)
    assert reply["error"]["translation_key"] == "blind_reveal_first"
    reply = await _call(member_ws, type="vitola/gathering/remove_person", gathering_id=gid, line_id=guest_line["id"])
    assert reply["error"]["translation_key"] == "blind_reveal_first"
    reply = await _call(member_ws, type="vitola/gathering/reveal", gathering_id=gid)
    assert reply["error"]["translation_key"] == "blind_host_reveals"
    from custom_components.vitola import gatherings

    assert gatherings.open_for(manager, member.id) == []

    # ---- reveal ----
    fired.clear()
    reply = await _call(host_ws, type="vitola/gathering/reveal", gathering_id=gid)
    assert reply["success"], reply
    revealed = reply["result"]
    assert revealed["blind"]["revealed_at"] and revealed["blind"]["revealed_by"] == hass_admin_user.id
    mine, theirs = manager.data["reviews"][mine["id"]], manager.data["reviews"][theirs["id"]]
    assert (mine["cigar_id"], mine["purchase_id"], mine["humidor_id"]) == (ids["first"], ids["p1"], ids["humidor"])
    assert (theirs["cigar_id"], theirs["purchase_id"]) == (ids["second"], ids["p2"])
    assert theirs["blind"]["number"] == 2  # still marked blind
    guest_line = next(p for p in manager.data["gatherings"][gid]["people"] if p.get("guest_id"))
    assert (guest_line["cigar_id"], guest_line["purchase_id"], guest_line["number"]) == (ids["first"], ids["p1"], 1)
    entry = manager.data["purchases"][ids["p1"]]["given_away"][0]
    assert entry["to"] == "Guest One" and entry["gathering_id"] == gid and entry["guest_id"] == guest_line["guest_id"]
    assert "ref" not in entry
    assert manager.check_stock() == []
    # The held-back events come now.
    kinds = [t for t, _ in fired]
    assert kinds.count("stick_smoked") == 2 and kinds.count("review_logged") == 2
    assert "low_stock" in kinds  # the first cigar is under its threshold of 5

    # The member now sees it all; a second reveal is refused.
    data = (await _call(member_ws, type="vitola/data"))["result"]
    seen = next(g for g in data["gatherings"] if g["id"] == gid)
    assert seen["blind"]["numbers"][1]["cigar_id"] == ids["second"]
    reply = await _call(host_ws, type="vitola/gathering/reveal", gathering_id=gid)
    assert reply["error"]["translation_key"] == "blind_revealed"

    # Stats: blind against known, per cigar; the host's own (they knew) counts as known.
    figures = stats.compute(manager.data, period="all", score_scale=10, default_currency="EUR")
    blind_rows = {row["cigar_id"]: row for row in figures["taste"]["blind"]}
    assert set(blind_rows) == {ids["second"]}
    assert blind_rows[ids["second"]] == {
        "cigar_id": ids["second"],
        "blind_score": 8.0,
        "blind_smokes": 1,
        "known_score": 9.2,
        "known_smokes": 1,
    }
    assert figures["smoking"]["smokes"] == 3

    # Now it can be deleted like any gathering.
    reply = await _call(host_ws, type="vitola/gathering/delete", gathering_id=gid)
    assert reply["success"], reply


def _assert_no_secrets_in_state(state, gid, mine, theirs) -> None:
    text = json.dumps({"state": state.state, "attributes": dict(state.attributes)}, default=str)
    assert mine["id"] not in text and theirs["id"] not in text, state.entity_id


async def test_blind_checks(hass: HomeAssistant, hass_ws_client, hass_admin_user, stock) -> None:
    manager, ids = stock
    member, member_ws = await _second_user(hass, hass_ws_client)
    host_ws = await hass_ws_client(hass)
    place = _place(manager)

    async def log(**kw):
        return await _call(host_ws, type="vitola/gathering/log", gathering={"place_id": place["id"]}, fill_conditions=False, **kw)

    # A number is a stick or a cigar, not both and not neither.
    reply = await log(blind=[{"holding_id": ids["h1"], "cigar_id": ids["first"]}], people=[])
    assert reply["error"]["translation_key"] == "blind_number_cigar"
    reply = await log(blind=[{}], people=[])
    assert reply["error"]["translation_key"] == "blind_number_cigar"
    # No number 3; one number per person; the stick comes from the number.
    reply = await log(blind=[{"holding_id": ids["h1"]}], people=[{"user_id": member.id, "number": 3}])
    assert reply["error"]["translation_key"] == "person_line" or "blind_no_number" in json.dumps(reply["error"])
    reply = await log(
        blind=[{"holding_id": ids["h1"]}],
        people=[{"user_id": member.id, "number": 1}, {"user_id": member.id, "number": 1}],
    )
    assert "blind_one_number" in json.dumps(reply["error"])
    reply = await log(blind=[{"holding_id": ids["h1"]}], people=[{"guest_name": "G", "number": 1, "holding_id": ids["h2"]}])
    assert reply["error"]["translation_key"] == "blind_stick_from_number"
    # Not enough sticks: the message names the number, never the cigar.
    reply = await log(
        blind=[{"holding_id": ids["h2"]}],
        people=[{"guest_name": f"G{n}", "number": 1} for n in range(4)],
    )
    assert "blind_sticks_left" in json.dumps(reply["error"]) and "Quokka" not in json.dumps(reply["error"])
    # A number on an ordinary gathering is refused; so is "own" on a blind one.
    reply = await log(people=[{"user_id": member.id, "number": 1}])
    assert reply["error"]["translation_key"] == "not_blind"
    reply = await log(blind=[{"holding_id": ids["h1"]}], own={"review": {"cigar_id": ids["first"]}})
    assert reply["error"]["translation_key"] == "blind_own_line"
    # Nothing was written by any of these.
    assert manager.data["gatherings"] == {} and manager.check_stock() == []
    assert manager.cigar_stock(ids["first"]) == 4 and manager.cigar_stock(ids["second"]) == 3

    # A cigar not from the humidors: stock untouched. People added later get a number too.
    reply = await log(blind=[{"cigar_id": ids["second"]}, {"holding_id": ids["h1"]}], people=[{"user_id": hass_admin_user.id}])
    assert reply["success"], reply
    gid = reply["result"]["id"]
    assert manager.cigar_stock(ids["second"]) == 3
    reply = await _call(member_ws, type="vitola/gathering/add_people", gathering_id=gid, people=[{"user_id": member.id, "number": 2}, {"guest_name": "Late", "number": 1}])
    assert reply["success"], reply
    _assert_no_secrets(reply["result"], ids)
    assert manager.cigar_stock(ids["first"]) == 3
    # The host was there but not tasting; now they taste #1 too. A review can't be pointed at it.
    reply = await _call(host_ws, type="vitola/gathering/add_people", gathering_id=gid, people=[{"user_id": hass_admin_user.id, "number": 1}])
    assert reply["success"], reply
    plain_review = manager.log_review({"cigar_id": ids["first"]})
    with pytest.raises(VitolaError):
        manager.update("reviews", plain_review["id"], {"gathering_id": gid})
    # Deleting the cigar of a number is refused while it is blind.
    with pytest.raises(VitolaError):
        _delete_unused(manager, ids)

    gatherings_reveal = manager.data["gatherings"][gid]
    from custom_components.vitola import gatherings

    gatherings.reveal(manager, gid, hass_admin_user.id)
    reviews = [r for r in manager.data["reviews"].values() if r["gathering_id"] == gid]
    assert {r["cigar_id"] for r in reviews} == {ids["first"], ids["second"]}
    member_review = next(r for r in reviews if r["smoked_by"] == member.id)
    assert member_review["cigar_id"] == ids["first"] and member_review["purchase_id"] == ids["p1"]
    host_review = next(r for r in reviews if r["smoked_by"] == hass_admin_user.id)
    assert host_review["blind"]["knew"] is True
    assert gatherings_reveal["blind"]["revealed_at"]


def _delete_unused(manager: VitolaManager, ids) -> None:
    """A cigar used only by a blind number (no purchases, no reviews) still can't go."""
    lone = manager.create("cigars", {"brand": "Lone"})
    gid = next(iter(manager.data["gatherings"]))
    manager.data["gatherings"][gid]["blind"]["numbers"][0]["cigar_id"] = lone["id"]
    try:
        manager.delete("cigars", lone["id"])
    finally:
        manager.data["gatherings"][gid]["blind"]["numbers"][0]["cigar_id"] = ids["second"]


async def test_host_gone_anyone_reveals(hass: HomeAssistant, hass_ws_client, stock) -> None:
    manager, ids = stock
    from custom_components.vitola import gatherings

    gathering = gatherings.log_gathering(
        manager, {}, blind=[{"holding_id": ids["h1"]}], people=[{"guest_name": "G", "number": 1}], user_id="gone-user"
    )
    with pytest.raises(VitolaError):
        gatherings.reveal(manager, gathering["id"], "someone", known_users={"someone"} | {"gone-user"})
    gatherings.reveal(manager, gathering["id"], "someone", known_users={"someone"})
    assert manager.data["gatherings"][gathering["id"]]["blind"]["revealed_by"] == "someone"


async def test_blind_export_and_restore(hass: HomeAssistant, hass_storage, hass_client, hass_ws_client, tmp_path: Path) -> None:
    """A tasting not yet revealed goes out and comes back as it is, still blind."""
    old_entry = await _install(hass, tmp_path / "old")
    old: VitolaManager = old_entry.runtime_data.manager
    humidor = old.create("humidors", {"name": "Cabinet"})
    cigar = old.create("cigars", {"brand": "Zebrawood"})
    old.add_purchase({"cigar_id": cigar["id"], "quantity": 3}, [{"humidor_id": humidor["id"], "quantity": 3}])
    holding = next(iter(old.data["holdings"]))
    from custom_components.vitola import gatherings

    host = "a" * 32
    gathering = gatherings.log_gathering(
        old,
        {},
        blind=[{"holding_id": holding}],
        people=[{"user_id": host, "number": 1}, {"guest_name": "G", "number": 1}],
        user_id=host,
    )
    # The journal CSV doesn't name the cigar of a blind review.
    rows = list(csv.DictReader(io.StringIO(export.journal_csv(old).decode("utf-8-sig"))))
    assert len(rows) == 1 and "Zebrawood" not in json.dumps(rows)
    source = json.loads(json.dumps({k: old.data[k] for k in ("gatherings", "reviews", "purchases")}))
    zip_path = _export(old, tmp_path / "vitola.zip")

    entry = await _fresh(hass, hass_storage, old_entry, tmp_path / "new")
    manager: VitolaManager = entry.runtime_data.manager
    ws = await hass_ws_client(hass)
    session = await _upload(hass, hass_client, ws, zip_path)
    reply = await _restore_call(ws, type="vitola/restore/preview", session=session)
    assert reply["result"]["ok"], reply["result"]["problems"]
    reply = await _restore_call(ws, type="vitola/restore/apply", session=session)
    assert reply["success"], reply
    for name in ("gatherings", "reviews", "purchases"):
        assert json.loads(json.dumps(manager.data[name])) == source[name], name
    review = next(iter(manager.data["reviews"].values()))
    assert review["cigar_id"] is None and review["blind"] == {"number": 1, "knew": True}
    gatherings.reveal(manager, gathering["id"], host, known_users=None)
    assert manager.data["reviews"][review["id"]]["cigar_id"] == cigar["id"]
    given = next(iter(manager.data["purchases"].values()))["given_away"][0]
    assert given["to"] == "G" and given["gathering_id"] == gathering["id"]
    assert manager.check_stock() == []
