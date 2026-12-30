"""The household's drinks (SPEC §13.3): records, kinds, renaming and merging, who may, stats,
the journal CSV, import and undo, restore, and the action."""

from __future__ import annotations

import json
from pathlib import Path
from typing import Any

import pytest
from pytest_homeassistant_custom_component.common import MockConfigEntry

from homeassistant.core import HomeAssistant

from custom_components.vitola import csvsheet, drinks, export, importer, sessions
from custom_components.vitola.const import COLLECTIONS, DOMAIN, STORAGE_KEY
from custom_components.vitola.manager import VitolaError, VitolaManager

from . import test_restore
from .test_access import _user
from .test_csv_import import _choices, _upload
from .test_import import _call
from .test_stats import _compute


@pytest.fixture
def manager(loaded_entry, tmp_path: Path) -> VitolaManager:
    manager = loaded_entry.runtime_data.manager
    manager.photo_dir = tmp_path
    return manager


@pytest.fixture
def cigar(manager: VitolaManager) -> str:
    return manager.create("cigars", {"brand": "Testbrand", "strength": "full", "wrapper": "Maduro"})["id"]


def _smoke(manager: VitolaManager, cigar: str, drink: str, score: float | None = None, user: str | None = None, **more):
    return manager.log_review({"cigar_id": cigar, "pairing_drink": drink, "score": score} | more, user_id=user)


def _kinds(manager: VitolaManager) -> dict[str, str | None]:
    return {d["name"]: d["kind"] for d in manager.data["drinks"].values()}


# ----- records -------------------------------------------------------------------------


async def test_a_saved_smoke_remembers_its_drink(hass: HomeAssistant, manager, cigar) -> None:
    review = _smoke(manager, cigar, "Aged rum", user="u1")
    _smoke(manager, cigar, "aged RUM.")
    _smoke(manager, cigar, "Zacapa 23")
    _smoke(manager, cigar, "")
    assert _kinds(manager) == {"Aged rum": "aged_rum", "Zacapa 23": None}
    # Editing a review's drink does, too; the review keeps what was typed.
    manager.update("reviews", review["id"], {"pairing_drink": "Porter"})
    assert manager.data["reviews"][review["id"]]["pairing_drink"] == "Porter"
    assert _kinds(manager)["Porter"] == "stout"


async def test_look_up_asks_once(hass: HomeAssistant, manager, cigar) -> None:
    assert drinks.look_up(manager, "Bourbon, neat") == {"known": False, "kind": "bourbon", "ask": False}
    assert drinks.look_up(manager, "Zacapa 23") == {"known": False, "kind": None, "ask": True}
    assert drinks.look_up(manager, "  ")["ask"] is False
    # Skip is an answer.
    drinks.answer(manager, "Zacapa 23", None)
    assert drinks.look_up(manager, "zacapa 23") == {"known": True, "kind": None, "ask": False}
    drinks.answer(manager, "zacapa 23", "aged_rum")
    drinks.answer(manager, "zacapa 23", "gin")  # it has a kind: changed in Settings only
    assert _kinds(manager) == {"Zacapa 23": "aged_rum"}


async def test_older_smokes_give_their_drinks(hass: HomeAssistant, hass_storage: dict[str, Any]) -> None:
    """A store from before this: no `drinks`, no version change, every distinct drink there to sort."""
    data: dict[str, Any] = {name: {} for name in COLLECTIONS if name != "drinks"} | {"settings": {}}
    data["cigars"]["c1"] = {"id": "c1", "brand": "Oliva", "created_at": "2026-01-01T00:00:00+00:00"}
    for i, drink in enumerate(["Rum", "rum ", "Zacapa 23", "", None]):
        data["reviews"][f"r{i}"] = {"id": f"r{i}", "cigar_id": "c1", "started_at": f"2026-01-0{i + 1}T20:00:00+00:00",
                                    "pairing_drink": drink, "created_at": "2026-01-01T00:00:00+00:00"}
    hass_storage[STORAGE_KEY] = {"version": 1, "minor_version": 4, "key": STORAGE_KEY, "data": data}
    entry = MockConfigEntry(domain=DOMAIN, title="Vitola", data={})
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    manager = entry.runtime_data.manager
    assert _kinds(manager) == {"Rum": "aged_rum", "Zacapa 23": None}
    assert manager.data["reviews"]["r1"]["pairing_drink"] == "rum "
    assert manager.settings["suggest_alcohol"] is True


async def test_rename_merge_and_remove(hass: HomeAssistant, manager, cigar) -> None:
    a = _smoke(manager, cigar, "Zacapa")
    b = _smoke(manager, cigar, "zacapa 23")
    edited = manager.data["reviews"][a["id"]]["updated_at"]
    by_name = {d["name"]: d["id"] for d in manager.data["drinks"].values()}
    with pytest.raises(VitolaError, match="already on the list"):
        drinks.update(manager, by_name["Zacapa"], {"name": "ZACAPA-23"})
    with pytest.raises(VitolaError):
        drinks.update(manager, by_name["Zacapa"], {"kind": "moonshine"})
    # Only the spelling of its own name: its reviews follow, and count as unedited.
    drinks.update(manager, by_name["zacapa 23"], {"name": "Zacapa 23", "kind": "aged_rum"})
    reviews = manager.data["reviews"]
    assert reviews[b["id"]]["pairing_drink"] == "Zacapa 23"

    with pytest.raises(VitolaError, match="two different"):
        drinks.merge(manager, by_name["Zacapa"], by_name["Zacapa"])
    drinks.merge(manager, by_name["Zacapa"], by_name["zacapa 23"])
    assert {r["pairing_drink"] for r in reviews.values()} == {"Zacapa 23"}
    assert reviews[a["id"]]["updated_at"] == edited
    assert _kinds(manager) == {"Zacapa 23": "aged_rum"}
    assert drinks.listed(manager)[0]["smokes"] == 2

    drinks.remove(manager, by_name["zacapa 23"])
    assert _kinds(manager) == {} and reviews[a["id"]]["pairing_drink"] == "Zacapa 23"
    with pytest.raises(VitolaError, match="No drink"):
        drinks.remove(manager, by_name["zacapa 23"])


async def test_merge_keeps_the_only_kind(hass: HomeAssistant, manager, cigar) -> None:
    _smoke(manager, cigar, "Rum")
    _smoke(manager, cigar, "Zacapa")
    by_name = {d["name"]: d["id"] for d in manager.data["drinks"].values()}
    drinks.merge(manager, by_name["Rum"], by_name["Zacapa"])
    assert _kinds(manager) == {"Zacapa": "aged_rum"}


async def test_a_live_smoke_carries_its_drink(hass: HomeAssistant, manager, cigar) -> None:
    session = sessions.start(manager, cigar_id=cigar, user_id="u1", pairing_drink="Rum")
    assert session["pairing_drink"] == "Rum" and _kinds(manager) == {}
    sessions.update(manager, session["id"], {"pairing_drink": "Porter"})
    review = await sessions.async_finish(hass, manager, session["id"], extra={"score": 90})
    assert review["pairing_drink"] == "Porter" and _kinds(manager) == {"Porter": "stout"}


# ----- the panel and who may -------------------------------------------------------------


async def test_websocket(hass: HomeAssistant, hass_ws_client, manager, cigar) -> None:
    ws = await hass_ws_client(hass)
    _smoke(manager, cigar, "Zacapa 23")
    data = (await _call(ws, type="vitola/data"))["result"]
    assert [(d["name"], d["kind"], d["smokes"]) for d in data["drinks"]] == [("Zacapa 23", None, 1)]
    assert data["drink_kinds"][0] == {"kind": "white_rum", "family": "spirits", "alcohol": True}
    drink_id = data["drinks"][0]["id"]
    assert (await _call(ws, type="vitola/drinks/look_up", name="Oolong"))["result"]["known"] is False
    assert (await _call(ws, type="vitola/drinks/answer", name="Horchata", kind="other"))["result"]["kind"] == "other"
    assert (await _call(ws, type="vitola/drinks/update", drink_id=drink_id, values={"kind": "aged_rum"}))["success"]
    assert (await _call(ws, type="vitola/drinks/merge", source_id=drink_id, target_id=drink_id))["error"]["translation_key"] == "pick_two_drinks"
    assert (await _call(ws, type="vitola/drinks/remove", drink_id=drink_id))["success"]
    result = (await _call(ws, type="vitola/pairing/suggest", cigar_id=cigar))["result"]
    assert [s["kind"] for s in result["suggestions"]] == ["stout", "espresso", "bourbon"]
    assert result["suggestions"][0]["reason"]["key"] == "pairing.meets_groups"
    # The household's setting holds everywhere, whatever is asked.
    assert (await _call(ws, type="vitola/settings", values={"suggest_alcohol": False}))["success"]
    result = (await _call(ws, type="vitola/pairing/suggest", cigar_id=cigar, alcohol=True))["result"]
    assert len(result["suggestions"]) == 3 and not any(s["alcohol"] for s in result["suggestions"])
    assert (await _call(ws, type="vitola/pairing/suggest", cigar_id="nope"))["error"]["translation_key"] == "no_cigar"


async def test_read_only_user(hass: HomeAssistant, hass_ws_client, manager, cigar) -> None:
    """They may say what a new drink on their own smoke is; the household's list isn't theirs."""
    user, ws = await _user(hass, hass_ws_client, "Reader")
    manager.update_settings({"read_only_users": [user.id]})
    assert (await _call(ws, type="vitola/drinks/look_up", name="Zacapa"))["result"]["ask"] is True
    assert (await _call(ws, type="vitola/drinks/answer", name="Zacapa", kind="aged_rum"))["success"]
    drinks.answer(manager, "Horchata", None)
    assert (await _call(ws, type="vitola/drinks/answer", name="horchata", kind="other"))["error"]["translation_key"] == "read_only"
    assert _kinds(manager) == {"Zacapa": "aged_rum", "Horchata": None}
    assert (await _call(ws, type="vitola/pairing/suggest", cigar_id=cigar))["success"]


async def test_action(hass: HomeAssistant, manager, cigar) -> None:
    async def ask(**data) -> dict[str, Any]:
        return await hass.services.async_call(
            DOMAIN, "suggest_pairing", {"cigar_id": cigar} | data, blocking=True, return_response=True
        )

    answer = await ask()
    assert answer["cigar"] == "Testbrand" and answer["message"] is None
    assert answer["suggestions"][0] == {
        "kind": "stout", "alcohol": True, "yours": False, "name": "Stout or porter",
        "reason": "Stout or porter: meets the cigar's sweet and roast notes",
    }
    assert answer["water"] == "Water or sparkling water beside any of them."
    assert not any(s["alcohol"] for s in (await ask(alcohol=False))["suggestions"])
    manager.update("cigars", cigar, {"strength": None, "wrapper": ""})
    assert await ask() == {
        "cigar_id": cigar, "cigar": "Testbrand", "suggestions": [], "how": None, "water": None,
        "message": "Add a strength or a wrapper to see what goes with it.",
    }


async def test_own_smokes_lead_with_the_kind_of_the_drink(hass: HomeAssistant, manager, cigar) -> None:
    for name in ("Zacapa 23", "zacapa 23", "Rum"):
        _smoke(manager, cigar, name, 90, user="u1")
    assert drinks.suggest(manager, cigar, user_id="u1")["suggestions"][0]["yours"] is False
    drinks.answer(manager, "Zacapa 23", "aged_rum")
    first = drinks.suggest(manager, cigar, user_id="u1")["suggestions"][0]
    assert (first["kind"], first["yours"]) == ("aged_rum", True)


# ----- stats --------------------------------------------------------------------------------


async def test_stats_by_kind_and_the_tables(hass: HomeAssistant, manager, cigar) -> None:
    light = manager.create("cigars", {"brand": "Light", "strength": "mild", "wrapper": "Connecticut"})["id"]
    on = {"started_at": "2026-12-01T19:00:00+00:00"}
    for of, drink, score in (
        (cigar, "Rum", 90), (cigar, "Aged rum", 80), (cigar, "Aged rum", None), (cigar, "Zacapa", 95),
        (cigar, "Zacapa", 95), (light, "Rum", 60), (light, "Cortado", 70), (light, "Cortado", 80),
    ):
        _smoke(manager, of, drink, score, **on)
    result = _compute(manager)
    rows = result["smoking"]["pairings"]
    assert [(r["kind"], r["smokes"], r["average_score"]) for r in rows] == [
        ("aged_rum", 4, 76.7), ("coffee_milk", 2, 75.0), (None, 2, 95.0),  # sorted ones first
    ]
    assert [(d["label"], d["smokes"], d["average_score"]) for d in rows[0]["drinks"]] == [
        ("Aged rum", 2, 80.0), ("Rum", 2, 75.0),
    ]
    tables = result["taste"]["pairing"]
    assert tables["strength"] == {
        "columns": ["mild", "full"],
        "rows": [
            # One rum with the mild cigar is one smoke, not a cell.
            {"kind": "aged_rum", "cells": [None, {"average_score": 85.0, "smokes": 2}]},
            {"kind": "coffee_milk", "cells": [{"average_score": 75.0, "smokes": 2}, None]},
        ],
    }
    assert tables["shade"]["columns"] == ["light", "dark"]


# ----- files ----------------------------------------------------------------------------------


async def test_journal_csv_and_back(hass: HomeAssistant, hass_client, hass_ws_client, manager, cigar) -> None:
    _smoke(manager, cigar, "Zacapa 23", 90, started_at="2025-01-01T20:00:00+00:00")
    _smoke(manager, cigar, "Horchata", 80, started_at="2025-01-02T20:00:00+00:00")
    drinks.answer(manager, "Zacapa 23", "aged_rum")
    journal = export.journal_csv(manager)
    text = journal.decode("utf-8-sig") if isinstance(journal, bytes) else journal
    assert "pairing_drink,pairing_kind," in text.splitlines()[0]
    assert "Zacapa 23,aged_rum," in text and "Horchata,," in text

    # Into an install where Zacapa is known without a kind, and Horchata not at all.
    for name in ("reviews", "drinks"):
        manager.data[name].clear()
    zacapa = drinks.answer(manager, "zacapa 23", None)
    ws, session = await _upload(hass, hass_client, hass_ws_client, text.encode())
    preview = (await _call(ws, type="vitola/import/csv_preview", session=session))["result"]
    assert preview["headers"][preview["mapping"]["drink_kind"]] == "pairing_kind"
    reply = await _call(ws, type="vitola/import/csv_commit", session=session, **_choices(preview))
    assert reply["success"], reply
    assert _kinds(manager) == {"zacapa 23": "aged_rum", "Horchata": None}

    # Undo takes back the kind it gave and the drink it added.
    assert (await _call(ws, type="vitola/import/undo", import_id=reply["result"]["id"]))["success"]
    assert _kinds(manager) == {"zacapa 23": None}
    assert zacapa["id"] in manager.data["drinks"] and not manager.data["reviews"]


async def test_undo_keeps_a_drink_someone_uses(hass: HomeAssistant, hass_client, hass_ws_client, manager, cigar) -> None:
    sheet = b"Date,Cigar,Drink,Pairing kind\n2025-05-01,Other Brand,Zacapa,Lagrad rom\n2025-05-02,Other Brand,Porter,\n"
    ws, session = await _upload(hass, hass_client, hass_ws_client, sheet)
    preview = (await _call(ws, type="vitola/import/csv_preview", session=session))["result"]
    reply = await _call(ws, type="vitola/import/csv_commit", session=session, **_choices(preview))
    assert reply["success"], reply
    assert _kinds(manager) == {"Zacapa": "aged_rum", "Porter": "stout"}
    _smoke(manager, cigar, "Zacapa")
    assert (await _call(ws, type="vitola/import/undo", import_id=reply["result"]["id"]))["success"]
    assert _kinds(manager) == {"Zacapa": "aged_rum"}


def test_csv_kind_column() -> None:
    mapping = csvsheet.guess_mapping(["Brand", "Date", "Drink", "Kind of drink"], "journal")
    options = csvsheet.Options(kind="journal", date_order="ymd")
    row = csvsheet.parse_row(2, ["A", "2025-01-01", "Zacapa", "Aged rum"], mapping, options)
    assert (row.values["drink"], row.values["drink_kind"]) == ("Zacapa", "aged_rum")
    row = csvsheet.parse_row(2, ["A", "2025-01-01", "Zacapa", "blue"], mapping, options)
    assert row.values["drink_kind"] is None and row.dropped == [{"field": "drink_kind", "value": "blue"}]


async def test_export_and_restore(hass: HomeAssistant, hass_storage, hass_client, hass_ws_client, tmp_path: Path) -> None:
    old_entry = await test_restore._install(hass, tmp_path / "old")
    old = old_entry.runtime_data.manager
    cigar = old.create("cigars", {"brand": "Testbrand"})["id"]
    _smoke(old, cigar, "Zacapa 23")
    drinks.answer(old, "Zacapa 23", "aged_rum")
    sessions.start(old, cigar_id=cigar, user_id="u1", pairing_drink="Porter")
    source = json.loads(json.dumps(old.data["drinks"]))
    zip_path = test_restore._export(old, tmp_path / "vitola.zip")

    entry = await test_restore._fresh(hass, hass_storage, old_entry, tmp_path / "new")
    ws = await hass_ws_client(hass)
    session = await test_restore._upload(hass, hass_client, ws, zip_path)
    reply = await _call(ws, type="vitola/restore/apply", session=session)
    assert reply["success"], reply
    await hass.async_block_till_done()
    manager = entry.runtime_data.manager
    # The smoke still going became a review, so its drink is remembered as well.
    assert _kinds(manager) == {"Zacapa 23": "aged_rum", "Porter": "stout"}
    assert source.items() <= manager.data["drinks"].items()


def test_undo_covers_drinks() -> None:
    assert "drinks" in importer.PLAN_COLLECTIONS
