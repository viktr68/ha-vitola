"""Restore from a Vitola zip (SPEC §8a).

Every zip here is made by the real exporter from made-up data, or written by
hand in the shape an older Vitola exported; never a real export.
"""

from __future__ import annotations

from copy import deepcopy
from datetime import timedelta
import io
import json
from pathlib import Path
from typing import Any
import zipfile

from PIL import Image
import pytest
from pytest_homeassistant_custom_component.common import MockConfigEntry, async_fire_time_changed

from homeassistant.core import HomeAssistant
from homeassistant.helpers import entity_registry as er
from homeassistant.util import dt as dt_util

from custom_components.vitola import (
    const,
    export,
    gatherings,
    guest,
    importer,
    pausing,
    restore,
    sessions,
    stockcount,
    storage,
    supplies,
    tags,
    wishlist,
)
from custom_components.vitola.const import COLLECTIONS, DOMAIN, STORAGE_KEY
from custom_components.vitola.manager import VitolaManager
from custom_components.vitola.messages import plain
from custom_components.vitola.photos import process_upload

OLD_USER = "a" * 32  # a user of the box the export came from
OTHER_USER = "b" * 32  # another member of that household


# ----- helpers ----------------------------------------------------------------------------


def _jpeg(color: tuple[int, int, int] = (120, 70, 30), size: tuple[int, int] = (64, 48)) -> bytes:
    out = io.BytesIO()
    Image.new("RGB", size, color).save(out, "JPEG")
    return out.getvalue()


def _photo(manager: VitolaManager, kind: str, color=(120, 70, 30)) -> str:
    processed = process_upload(_jpeg(color), manager.photo_dir)
    return manager.add_photo(
        {"file": processed.file, "thumb": processed.thumb, "kind": kind, "width": 64, "height": 48,
         "caption": f"a {kind}"},
        OLD_USER,
    )["id"]


async def _install(hass: HomeAssistant, folder: Path) -> MockConfigEntry:
    """A Vitola set up with its config folder (photos, staging) in `folder`."""
    hass.config.config_dir = str(folder)
    entry = MockConfigEntry(domain=DOMAIN, title="Vitola", data={})
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    return entry


async def _fresh(hass: HomeAssistant, hass_storage: dict[str, Any], old: MockConfigEntry, folder: Path) -> MockConfigEntry:
    """Throw the old install away and set up an empty one: a new box."""
    assert await hass.config_entries.async_remove(old.entry_id)
    await hass.async_block_till_done()
    hass_storage.pop(STORAGE_KEY, None)
    return await _install(hass, folder)


def populate(hass: HomeAssistant, manager: VitolaManager) -> dict[str, str]:
    """Made-up data that uses every collection and field on this branch."""
    manager.update_settings(
        {
            "score_scale": "10",
            "weather_entity": "weather.old_box",
            "online_weather": True,
            "custom_flavors": ["barnyard"],
            "default_aging_goal": 3,
            "default_aging_goal_unit": "weeks",
            "calendar_smokes": True,
            "band_scan": False,
            "band_scan_entity": "ai_task.old_box",
        }
    )
    cabinet = manager.create(
        "humidors",
        {
            "name": "Cabinet", "type": "cabinet", "capacity": 200, "shelves": ["Top", "Bottom"],
            "compartments": {"Top": ["Left", "Right"]}, "humidity_entity": "sensor.old_box_humidity",
            "temperature_entity": "sensor.old_box_temperature", "target_humidity_min": 63,
            "target_humidity_max": 69, "out_of_range_minutes": 45, "humidification": "boveda_65",
            "humidification_changed_on": "2026-10-01", "humidification_interval_days": 90,
            "photo_ids": [_photo(manager, "humidor")], "notes": "Living room",
        },
        OLD_USER,
    )
    travel = manager.create("humidors", {"name": "Travel", "type": "desktop", "archived": True}, OLD_USER)
    terrace = manager.create(
        "places",
        {"name": "Terrace", "setting": "covered_outdoor", "is_home": False, "latitude": 59.3,
         "longitude": 18.1, "temperature_entity": "sensor.terrace_t", "humidity_entity": "sensor.terrace_h",
         "pm25_entity": "sensor.terrace_pm25", "voc_entity": "sensor.terrace_voc",
         "co2_entity": "sensor.terrace_co2", "notes": "Windy"},
        OLD_USER,
    )
    shop = manager.create(
        "stores",
        {"name": "Corner Shop", "kind": "brick_and_mortar", "website": "shop.example", "location": "Main St",
         "notes": "Friendly"},
        OLD_USER,
    )
    rich = manager.create(
        "cigars",
        {"brand": "Testbrand", "line": "Año", "vitola_name": "Robusto", "shape": "robusto", "length_mm": 124,
         "ring_gauge": 50, "box_pressed": True, "cap": "pigtail", "wrapper": "Maduro", "binder": "Habano",
         "filler": ["Nicaragua", "Peru"], "country_of_origin": "Nicaragua", "factory": "Some Factory",
         "strength": "medium_full", "limited_edition": True, "limited_edition_text": "2026",
         "msrp": 12.5, "band_photo_id": _photo(manager, "band"), "photo_ids": [_photo(manager, "cigar")],
         "notes": "Rich", "tags": ["dessert"], "low_stock_threshold": 2, "aging_goal": 2,
         "aging_goal_unit": "months"},
        OLD_USER,
    )
    plain = manager.create("cigars", {"brand": "Plainbrand"}, OLD_USER)
    wishlist.add(manager, rich["id"], {"note": "Again", "priority": "high", "quantity": 5}, user_id=OLD_USER)
    wishlist.add(manager, plain["id"], {"product_url": "https://shop.example/plain"}, user_id=OLD_USER)
    supplies.add(manager, {"name": "Boveda 69 %", "kind": "humidity_pack", "rh": 69, "count": 3, "low_stock_threshold": 1}, OLD_USER)
    first, second = manager.add_order(
        [
            {
                "purchase": {
                    "cigar_id": rich["id"], "store_id": shop["id"], "product_url": "https://shop.example/p/1",
                    "order_number": "A-1", "packaging": "box", "pack_size": 10, "box_code": "ABC",
                    "box_date": "2025-05-01", "quantity": 10, "price_total": 120, "currency": "EUR",
                    "ordered_on": "2020-01-01", "received_on": "2020-01-05", "into_humidor_on": "2020-01-06",
                    "receipt_photo_id": _photo(manager, "receipt"), "box_photo_ids": [_photo(manager, "box")],
                    "gifted_by": "", "notes": "Long rested", "aging_goal": 1, "aging_goal_unit": "months",
                },
                "placements": [
                    {"humidor_id": cabinet["id"], "shelf": "Top", "compartment": "Left", "quantity": 6},
                    {"humidor_id": cabinet["id"], "shelf": "Bottom", "quantity": 2},
                ],
                "given_away": {"quantity": 2, "to": "A friend"},
            },
            {
                "purchase": {"cigar_id": plain["id"], "quantity": 3, "gifted_by": "Uncle", "packaging": "pack"},
                "placements": [{"humidor_id": travel["id"], "quantity": 3}],
            },
        ],
        user_id=OLD_USER,
    )
    holdings = {(h["purchase_id"], h["shelf"]): h for h in manager.data["holdings"].values()}
    left = holdings[(first["id"], "Top")]
    manager.move(holdings[(first["id"], "Bottom")]["id"], cabinet["id"], "Top", 1, "Right")
    manager.remove_sticks(left["id"], 1, "given_away", "Neighbour")
    manager.log_review(
        {
            "place_id": terrace["id"], "started_at": "2026-12-01T19:00:00+00:00", "duration_min": 70,
            "occasion": "Friday", "pairing_drink": "Rum", "pairing_notes": "Good", "cut": "v_cut",
            "light": "torch", "draw": 3, "burn": "even", "ash_color": "white", "ash_firmness": "firm",
            "ash_hold": "2 cm", "wrapper_condition": "oily",
            "thirds": {"first": {"flavors": [{"tag": "cedar", "intensity": 3}], "strength": 3, "body": 4,
                                 "notes": "Opening"}},
            "aroma": "sweet", "retrohale": "pepper", "finish": "long", "score": 91, "would_buy_again": "yes",
            "favorite": True, "summary": "Lovely",
            "conditions": {"temperature": {"value": 18.5, "unit": "°C", "source": "sensor.terrace_t"},
                           "co2": {"value": 812.4, "unit": "ppm", "source": "sensor.terrace_co2",
                                   "min": 610.0, "max": 1020.0}},
            "photo_ids": [_photo(manager, "smoke")], "tags": ["weekend"],
        },
        holding_id=left["id"],
        user_id=OLD_USER,
    )
    manager.log_review({"cigar_id": plain["id"], "score": 40, "summary": "At a lounge"}, user_id=OLD_USER)
    manager.adjust(holdings[(second["id"], None)]["id"], 4)
    # A smoke still going when the export is made, with a photo.
    session = sessions.start(
        manager, holding_id=left["id"], place_id=terrace["id"], user_id=OLD_USER, pairing_drink="Rum"
    )
    sessions.mark(manager, session["id"], "second")
    sessions.update(manager, session["id"], {"photo_ids": [_photo(manager, "smoke", (10, 10, 10))]})
    # The history of an import (records it made were deleted since).
    manager.data["imports"]["i" * 32] = {
        "id": "i" * 32, "source": "my_humidor", "file_timestamp": 1, "created_at": "2026-11-01T00:00:00+00:00",
        "created_by": OLD_USER, "undone_at": "2026-11-02T00:00:00+00:00",
        "records": {c: [] for c in ("humidors", "cigars", "purchases", "holdings", "reviews", "photos")},
        "fills": [], "counts": {"cigars": 0},
    }
    # An evening with others: my review, another member's, a guest given a stick from stock,
    # a guest who brought their own.
    plain_holding = next(h for h in manager.data["holdings"].values() if h["purchase_id"] == second["id"])
    gathering = gatherings.log_gathering(
        manager,
        {"place_id": terrace["id"], "started_at": "2026-12-02T19:00:00+00:00", "title": "Box opening",
         "notes": "Cold", "photo_ids": [_photo(manager, "smoke", (40, 40, 40))]},
        own={"review": {"score": 70, "summary": "Shared"}, "holding_id": plain_holding["id"]},
        people=[
            {"user_id": OTHER_USER, "holding_id": plain_holding["id"]},
            {"guest_name": "Guest One", "holding_id": plain_holding["id"], "score": 85, "note": "Liked it"},
            {"guest_name": "Guest Two", "cigar_text": "Something from a lounge"},
        ],
        user_id=OLD_USER,
    )
    # Tag links to each kind of target.
    tags.set_link(manager, "tag-humidor", {"target": "humidor", "humidor_id": cabinet["id"]})
    tags.set_link(manager, "tag-shelf", {"target": "shelf", "humidor_id": cabinet["id"], "shelf": "Top"})
    tags.set_link(manager, "tag-cigar", {"target": "cigar", "cigar_id": rich["id"]}, open_on_phone=False)
    tags.set_link(manager, "tag-box", {"target": "box", "purchase_id": first["id"]})
    # A stock count applied with a write-off, and one still open.
    applied = stockcount.start(manager, cabinet["id"], None, OLD_USER)
    rows = [{"id": r["id"], "counted": r["expected"], "resolutions": []} for r in applied["rows"]]
    rows[0]["counted"] -= 1
    rows[0]["resolutions"] = [{"action": "written_off", "quantity": 1, "reason": "damaged", "on": "2026-12-10"}]
    stockcount.set_rows(manager, applied["id"], rows)
    stockcount.apply(manager, applied["id"], OLD_USER, "Old User")
    still_open = stockcount.start(manager, travel["id"], None, OLD_USER)
    stockcount.set_rows(manager, still_open["id"], [{"id": r["id"], "counted": r["expected"]} for r in still_open["rows"]], 1)
    assert manager.data["purchases"][first["id"]]["written_off_count"] == 1
    assert manager.check_stock() == []
    return {
        "session": session["id"], "cabinet": cabinet["id"], "rich": rich["id"], "first": first["id"],
        "gathering": gathering["id"], "open_count": still_open["id"], "applied_count": applied["id"],
    }


def _export(manager: VitolaManager, target: Path, *, photos: bool = True, version: str = "0.8.0") -> Path:
    snap = json.loads(json.dumps(export.snapshot(manager, version)))
    export.write_zip(target, snap, manager.photo_dir, snap["data"]["photos"] if photos else [])
    return target


def _rewrite(source: Path, target: Path, change) -> Path:
    """A copy of an export with vitola.json changed by `change(snap)`."""
    with zipfile.ZipFile(source) as src, zipfile.ZipFile(target, "w") as out:
        for info in src.infolist():
            content = src.read(info)
            if info.filename == "vitola.json":
                snap = json.loads(content)
                change(snap)
                content = json.dumps(snap).encode()
            out.writestr(info, content)
    return target


async def _call(ws, **msg) -> dict:
    await ws.send_json_auto_id(msg)
    while True:
        reply = await ws.receive_json()
        if reply["type"] == "result":
            # Texts come as {key, params} messages (SPEC §6c); the checks read them in English.
            return plain(reply)


async def _upload(hass, hass_client, ws, path: Path, piece: int = 64 * 1024) -> str:
    """Start a restore and send the zip in pieces, like the panel."""
    reply = await _call(ws, type="vitola/restore/start")
    assert reply["success"], reply
    session = reply["result"]["session"]
    http = await hass_client()
    raw = path.read_bytes()
    for offset in range(0, max(len(raw), 1), piece):
        resp = await http.post(
            f"/api/vitola/import/{session}?name=vitola.zip&offset={offset}", data=raw[offset : offset + piece]
        )
        assert resp.status == 200, await resp.text()
    return session


def _snapshot_of(manager: VitolaManager) -> dict[str, Any]:
    return deepcopy({k: v for k, v in manager.data.items() if k != restore.RESTORED_KEY})


def _files(manager: VitolaManager) -> set[str]:
    return {p.name for p in manager.photo_dir.iterdir()} if manager.photo_dir.exists() else set()


def _assert_untouched(manager: VitolaManager, before: dict[str, Any], files_before: set[str]) -> None:
    assert _snapshot_of(manager) == before
    assert plain(restore.not_empty(manager)) == []
    assert _files(manager) == files_before
    staging = importer.staging_root(manager)
    assert not staging.exists() or not any(staging.iterdir())


# ----- the whole round trip ------------------------------------------------------------------


async def test_round_trip(hass: HomeAssistant, hass_storage, hass_client, hass_ws_client, tmp_path: Path) -> None:
    old_entry = await _install(hass, tmp_path / "old")
    old = old_entry.runtime_data.manager
    ids = populate(hass, old)
    # As an export from 0.7.0 has them: before 0.8.0, adding a purchase left its
    # receipt and box photos unattached. Restore attaches them.
    bought = old.data["purchases"][ids["first"]]
    for photo_id in (bought["receipt_photo_id"], *bought["box_photo_ids"]):
        old.data["photos"][photo_id] |= {"parent_collection": None, "parent_id": None}
    source = deepcopy(old.data)
    old_photos = old.photo_dir
    zip_path = _export(old, tmp_path / "vitola.zip")

    entry = await _fresh(hass, hass_storage, old_entry, tmp_path / "new")
    manager = entry.runtime_data.manager
    assert plain(restore.not_empty(manager)) == []
    fired: list[tuple[str, dict]] = []
    manager.async_add_event_listener(lambda t, d: fired.append((t, d)))
    total = er.async_get(hass).async_get_entity_id("sensor", DOMAIN, f"{entry.entry_id}_total_sticks")
    assert hass.states.get(total).state == "0"

    ws = await hass_ws_client(hass)
    assert (await _call(ws, type="vitola/restore/status"))["result"]["available"] is True
    session = await _upload(hass, hass_client, ws, zip_path)
    reply = await _call(ws, type="vitola/restore/preview", session=session)
    assert reply["success"], reply
    result = reply["result"]
    assert result["ok"], result["problems"]
    preview = result["preview"]
    assert preview["vitola_version"] == "0.8.0" and preview["exported_at"]
    assert preview["migrated"] is False
    assert preview["counts"]["humidors"] == 2 and preview["counts"]["sessions"] == 0
    assert preview["counts"]["reviews"] == 5  # four reviews (two at the gathering) plus the smoke still going
    assert preview["smokes_closed"] == 1
    assert preview["photos"] == len(source["photos"]) and preview["photos_dropped"] == 0
    assert preview["thumbnails_made"] == 0 and preview["files_ignored"] == 0
    # The purchase's receipt and box photos, unattached as in an export from before 0.8.0.
    first = source["purchases"][ids["first"]]
    unattached = {first["receipt_photo_id"], *first["box_photo_ids"]}
    assert all(source["photos"][p]["parent_id"] is None for p in unattached)
    assert preview["photos_attached"] == len(unattached)
    missing = {m["entity_id"] for m in preview["entities_not_found"]}
    assert {"weather.old_box", "sensor.old_box_humidity", "sensor.terrace_pm25", "sensor.terrace_voc",
            "sensor.terrace_co2"} <= missing
    assert [u["user_id"] for u in preview["unknown_users"]] == [OLD_USER, OTHER_USER]
    assert "ai_task.old_box" in missing  # the band-scan entity, too
    assert preview["settings_links_gone"] == []
    assert preview["counts"]["counts"] == 2 and preview["counts"]["gatherings"] == 1
    assert not manager.data["cigars"]  # a preview writes nothing

    reply = await _call(ws, type="vitola/restore/apply", session=session)
    assert reply["success"], reply
    await hass.async_block_till_done()
    data = manager.data

    # Every record, with the same ids, except the smoke that was going: now a review.
    for name in COLLECTIONS:
        if name in ("sessions", "reviews", "photos"):
            continue
        assert data[name] == source[name], name
    assert data["settings"] == source["settings"]
    assert data["sessions"] == {}
    for review_id, review in source["reviews"].items():
        assert data["reviews"][review_id] == review
    closed = data["reviews"][ids["session"]]
    old_session = source["sessions"][ids["session"]]
    assert closed["live"]["auto_closed"] is True
    assert closed["live"]["second_at"] == old_session["thirds_at"]["second"]
    assert closed["duration_min"] is None and closed["purchase_id"] == ids["first"]
    assert closed["photo_ids"] == old_session["photo_ids"]
    assert closed["pairing_drink"] == "Rum" and [d["kind"] for d in data["drinks"].values()] == ["aged_rum"]
    for photo_id, photo in source["photos"].items():
        expected = dict(photo)
        if photo["parent_collection"] == "sessions":
            expected["parent_collection"] = "reviews"
        if photo_id in unattached:
            expected |= {"parent_collection": "purchases", "parent_id": ids["first"]}
        assert data["photos"][photo_id] == expected
        for key in ("file", "thumb"):
            assert (manager.photo_dir / photo[key]).read_bytes() == (old_photos / photo[key]).read_bytes()
    assert manager.check_stock() == []

    # The new collections and fields came along, ids and nested links included.
    for name in ("counts", "gatherings", "guests"):
        assert data[name] == source[name] and data[name]
    assert data["purchases"][ids["first"]]["written_off"][0]["count_id"] == ids["applied_count"]
    given = [e for p in data["purchases"].values() for e in p["given_away"] if e.get("gathering_id")]
    assert len(given) == 1 and given[0]["guest_id"] in data["guests"]
    assert data["settings"]["tag_links"] == source["settings"]["tag_links"]
    assert all(tags.describe(manager, link)["found"] for link in data["settings"]["tag_links"].values())
    assert (data["settings"]["band_scan"], data["settings"]["band_scan_entity"]) == (False, "ai_task.old_box")
    # A gathering from long ago isn't offered to join.
    assert gatherings.open_for(manager, OLD_USER) == []

    # No activity events, and nothing "ready to smoke" later for the long-rested box.
    assert fired == []
    assert manager.check_ready() == []
    # Entities refreshed without a restart; the humidors have their entities.
    assert hass.states.get(total).state == str(manager.total_sticks())
    assert any(
        e.unique_id.startswith(ids["cabinet"])
        for e in er.async_entries_for_config_entry(er.async_get(hass), entry.entry_id)
    )
    # The upload is gone; Settings knows when and from what.
    assert not any(importer.staging_root(manager).iterdir())
    status = (await _call(ws, type="vitola/restore/status"))["result"]
    assert status["available"] is False
    assert status["restored"]["exported_at"] == preview["exported_at"]
    assert status["restored"]["vitola_version"] == "0.8.0"
    # Saved to disk, not only in memory.
    assert hass_storage[STORAGE_KEY]["data"]["cigars"] == source["cigars"]

    # The open count comes back open, and carries on: nothing has changed under it.
    count = data["counts"][ids["open_count"]]
    assert count["status"] == stockcount.OPEN and stockcount.changed_rows(manager, count) == []
    stockcount.apply(manager, count["id"], None)
    assert data["counts"][ids["open_count"]]["status"] == stockcount.APPLIED


async def test_reassign_my_records(
    hass: HomeAssistant, hass_storage, hass_client, hass_ws_client, hass_admin_user, tmp_path: Path
) -> None:
    old_entry = await _install(hass, tmp_path / "old")
    populate(hass, old_entry.runtime_data.manager)
    zip_path = _export(old_entry.runtime_data.manager, tmp_path / "vitola.zip")
    manager = (await _fresh(hass, hass_storage, old_entry, tmp_path / "new")).runtime_data.manager

    ws = await hass_ws_client(hass)
    session = await _upload(hass, hass_client, ws, zip_path)
    reply = await _call(ws, type="vitola/restore/apply", session=session, mine=[OLD_USER])
    assert reply["success"], reply
    text = json.dumps({name: manager.data[name] for name in COLLECTIONS})
    assert OLD_USER not in text  # top-level fields and a gathering's people lines alike
    assert OTHER_USER in text  # not ticked: kept
    reviews = manager.data["reviews"].values()
    assert {r["smoked_by"] for r in reviews} == {hass_admin_user.id, OTHER_USER}


async def test_export_without_photos(hass: HomeAssistant, hass_storage, hass_client, hass_ws_client, tmp_path: Path) -> None:
    old_entry = await _install(hass, tmp_path / "old")
    ids = populate(hass, old_entry.runtime_data.manager)
    source = deepcopy(old_entry.runtime_data.manager.data)
    zip_path = _export(old_entry.runtime_data.manager, tmp_path / "vitola.zip", photos=False)
    manager = (await _fresh(hass, hass_storage, old_entry, tmp_path / "new")).runtime_data.manager

    ws = await hass_ws_client(hass)
    session = await _upload(hass, hass_client, ws, zip_path)
    result = (await _call(ws, type="vitola/restore/preview", session=session))["result"]
    assert result["ok"], result["problems"]
    assert result["preview"]["photos"] == 0
    assert result["preview"]["photos_dropped"] == len(source["photos"])
    assert (await _call(ws, type="vitola/restore/apply", session=session))["success"]

    # Photo records are dropped and every link to them cleared, as deleting a photo does.
    data = manager.data
    assert data["photos"] == {}
    rich = data["cigars"][ids["rich"]]
    assert rich["photo_ids"] == [] and rich["band_photo_id"] is None
    purchase = data["purchases"][ids["first"]]
    assert purchase["receipt_photo_id"] is None and purchase["box_photo_ids"] == []
    assert all(r["photo_ids"] == [] for r in data["reviews"].values())
    assert data["humidors"][ids["cabinet"]]["photo_ids"] == []
    # Everything else is as it was.
    assert data["purchases"].keys() == source["purchases"].keys()
    assert data["holdings"] == source["holdings"]
    assert manager.check_stock() == []


async def test_missing_thumbnail_is_made_and_extra_files_ignored(
    hass: HomeAssistant, hass_storage, hass_client, hass_ws_client, tmp_path: Path
) -> None:
    old_entry = await _install(hass, tmp_path / "old")
    populate(hass, old_entry.runtime_data.manager)
    photo = next(iter(old_entry.runtime_data.manager.data["photos"].values()))
    full = _export(old_entry.runtime_data.manager, tmp_path / "full.zip")
    zip_path = tmp_path / "vitola.zip"
    with zipfile.ZipFile(full) as src, zipfile.ZipFile(zip_path, "w") as out:
        for info in src.infolist():
            if info.filename != f"photos/{photo['thumb']}":
                out.writestr(info, src.read(info))
        out.writestr("photos/" + "f" * 32 + ".jpg", _jpeg())  # no record points at it
    manager = (await _fresh(hass, hass_storage, old_entry, tmp_path / "new")).runtime_data.manager

    ws = await hass_ws_client(hass)
    session = await _upload(hass, hass_client, ws, zip_path)
    preview = (await _call(ws, type="vitola/restore/preview", session=session))["result"]["preview"]
    assert (preview["thumbnails_made"], preview["files_ignored"]) == (1, 1)
    assert (await _call(ws, type="vitola/restore/apply", session=session))["success"]
    thumb = Image.open(manager.photo_dir / photo["thumb"])
    assert thumb.format == "JPEG"
    assert not (manager.photo_dir / ("f" * 32 + ".jpg")).exists()


# ----- an older export ----------------------------------------------------------------------


def _v070_export(path: Path) -> Path:
    """An export as Vitola 0.7.0 (schema 1.3) made it, written by hand."""
    stamp = "2026-06-01T10:00:00+00:00"
    base = {"created_at": stamp, "updated_at": stamp, "created_by": OLD_USER}
    data = {
        "humidors": [base | {
            "id": "h" * 32, "name": "Cabinet", "type": "cabinet", "capacity": None, "shelves": ["Top"],
            "compartments": {}, "humidity_entity": None, "temperature_entity": None,
            "target_humidity_min": 65.0, "target_humidity_max": 72.0, "out_of_range_minutes": 30,
            "humidification": "none", "humidification_changed_on": None, "photo_ids": [], "notes": "",
            "archived": False,
        }],
        "places": [base | {
            "id": "p" * 32, "name": "Home (indoor)", "setting": "indoor", "is_home": True, "latitude": None,
            "longitude": None, "temperature_entity": None, "humidity_entity": None, "notes": "",
        }],
        "stores": [],
        "cigars": [base | {
            "id": "c" * 32, "brand": "Oldbrand", "line": "", "vitola_name": "", "shape": None, "length_mm": None,
            "ring_gauge": None, "box_pressed": False, "cap": None, "wrapper": "", "binder": "", "filler": [],
            "country_of_origin": "", "factory": "", "strength": None, "limited_edition": False,
            "limited_edition_text": "", "msrp": None, "band_photo_id": None, "photo_ids": [], "notes": "",
            "tags": [], "low_stock_threshold": None,
        }],
        "purchases": [base | {
            "id": "b" * 32, "cigar_id": "c" * 32, "store_id": None, "product_url": None, "order_number": "",
            "packaging": "single", "pack_size": None, "box_code": "", "box_date": None, "quantity": 3,
            "price_total": None, "currency": "EUR", "ordered_on": None, "received_on": "2026-06-01",
            "into_humidor_on": "2026-06-01", "receipt_photo_id": None, "box_photo_ids": [], "gifted_by": "",
            "notes": "", "smoked_count": 1, "given_away_count": 0, "given_away": [], "order_id": None,
        }],
        "holdings": [{
            "id": "d" * 32, "purchase_id": "b" * 32, "humidor_id": "h" * 32, "shelf": "Top", "compartment": None,
            "quantity": 2,
        }],
        "reviews": [base | {
            "id": "r" * 32, "cigar_id": "c" * 32, "purchase_id": "b" * 32, "humidor_id": "h" * 32,
            "smoked_by": OLD_USER, "started_at": "2026-06-02T19:00:00+00:00", "duration_min": 60,
            "place_id": "p" * 32, "setting": "indoor", "occasion": "", "pairing_drink": "", "pairing_notes": "",
            "cut": None, "light": None, "draw": None, "burn": None, "ash_color": "", "ash_firmness": None,
            "ash_hold": "", "wrapper_condition": "", "thirds": None, "aroma": "", "retrohale": "", "finish": "",
            "score": 80.0, "would_buy_again": None, "favorite": False, "summary": "Fine", "conditions": {},
            "photo_ids": [], "tags": [],
        }],
        "photos": [],
        "imports": [],
        "settings": {"score_scale": "100"},
    }
    snap = {"format": "vitola-export", "schema_version": "1.3", "vitola_version": "0.7.0",
            "exported_at": "2026-12-01T12:00:00+00:00", "data": data}
    with zipfile.ZipFile(path, "w") as archive:
        archive.writestr("vitola.json", json.dumps(snap))
    return path


async def test_older_export_is_migrated(hass: HomeAssistant, hass_client, hass_ws_client, tmp_path: Path) -> None:
    manager = (await _install(hass, tmp_path / "new")).runtime_data.manager
    ws = await hass_ws_client(hass)
    session = await _upload(hass, hass_client, ws, _v070_export(tmp_path / "old.zip"))
    result = (await _call(ws, type="vitola/restore/preview", session=session))["result"]
    assert result["ok"], result["problems"]
    assert (result["preview"]["schema_version"], result["preview"]["migrated"]) == ("1.3", True)
    assert (await _call(ws, type="vitola/restore/apply", session=session))["success"]

    data = manager.data
    assert set(COLLECTIONS) <= set(data)
    cigar = data["cigars"]["c" * 32]
    assert (cigar["aging_goal"], cigar["aging_goal_unit"]) == (None, "months")
    purchase = data["purchases"]["b" * 32]
    assert purchase["aging_goal"] is None and purchase["ready_notified"] is False
    review = data["reviews"]["r" * 32]
    assert review["live"] is None and review["thirds"]["first"]["notes"] == ""
    assert data["humidors"]["h" * 32]["humidification_interval_days"] == 60
    assert list(data["places"]) == ["p" * 32]  # the file's places replace the defaults
    assert data["wishlist"] == {} and data["sessions"] == {}
    assert manager.check_stock() == []


async def test_pauses_come_along(
    hass: HomeAssistant, hass_storage, hass_client, hass_ws_client, tmp_path: Path, freezer
) -> None:
    """A running pause ends at its time; one that ran out since the export is over, and nobody is told (SPEC §13.2)."""
    old_entry = await _install(hass, tmp_path / "old")
    old = old_entry.runtime_data.manager
    running = old.create("humidors", {"name": "Cabinet"})["id"]
    over = old.create("humidors", {"name": "Desk"})["id"]
    pausing.pause(old, running, reason="seasoning", days=10)
    pausing.pause(old, over, reason="cleaning", hours=1, now=dt_util.utcnow() - timedelta(hours=5))
    stored = {i: deepcopy(old.data["humidors"][i]["pauses"]) for i in (running, over)}
    zip_path = _export(old, tmp_path / "vitola.zip")
    entry = await _fresh(hass, hass_storage, old_entry, tmp_path / "new")
    manager = entry.runtime_data.manager
    fired: list[tuple[str, dict]] = []
    manager.async_add_event_listener(lambda t, d: fired.append((t, d)))
    ws = await hass_ws_client(hass)
    session = await _upload(hass, hass_client, ws, zip_path)
    assert (await _call(ws, type="vitola/restore/preview", session=session))["result"]["ok"]
    assert (await _call(ws, type="vitola/restore/apply", session=session))["success"]
    await hass.async_block_till_done()
    humidors = manager.data["humidors"]
    assert humidors[running]["pauses"] == stored[running]
    assert humidors[over]["pauses"] == [stored[over][0] | {"ended": "expired"}]
    assert fired == []
    # The running one is watched here too.
    freezer.tick(timedelta(days=10))
    async_fire_time_changed(hass, dt_util.utcnow())
    await hass.async_block_till_done()
    assert [(k, d["ended"]) for k, d in fired if k == "alerts_resumed"] == [("alerts_resumed", "expired")]


# ----- refusals --------------------------------------------------------------------------------


@pytest.fixture
async def empty(hass: HomeAssistant, hass_storage, tmp_path: Path):
    """An export of made-up data and an empty install to restore it into."""
    old_entry = await _install(hass, tmp_path / "old")
    populate(hass, old_entry.runtime_data.manager)
    good = _export(old_entry.runtime_data.manager, tmp_path / "good.zip")
    entry = await _fresh(hass, hass_storage, old_entry, tmp_path / "new")
    return entry.runtime_data.manager, good


async def _refused(hass, hass_client, hass_ws_client, manager, path: Path) -> list[str]:
    before, files = _snapshot_of(manager), _files(manager)
    ws = await hass_ws_client(hass)
    session = await _upload(hass, hass_client, ws, path)
    result = (await _call(ws, type="vitola/restore/preview", session=session))["result"]
    assert result["ok"] is False
    # A refused file's upload is thrown away; applying it is refused too.
    reply = await _call(ws, type="vitola/restore/apply", session=session)
    assert not reply["success"]
    _assert_untouched(manager, before, files)
    return result["problems"]


def _zip(path: Path, entries: list[tuple[zipfile.ZipInfo | str, bytes]]) -> Path:
    with zipfile.ZipFile(path, "w") as archive:
        for info, content in entries:
            archive.writestr(info, content)
    return path


async def test_refused_when_not_empty(hass: HomeAssistant, hass_client, hass_ws_client, empty) -> None:
    manager, good = empty
    ws = await hass_ws_client(hass)
    session = await _upload(hass, hass_client, ws, good)
    manager.create("humidors", {"name": "Just made"})  # an empty humidor counts
    result = (await _call(ws, type="vitola/restore/preview", session=session))["result"]
    assert result["ok"] is False and "1 humidor" in result["problems"][0]
    reply = await _call(ws, type="vitola/restore/start")
    assert reply["error"]["code"] == "in_use" and "1 humidor" in reply["error"]["message"]
    status = (await _call(ws, type="vitola/restore/status"))["result"]
    assert (status["available"], status["reasons"]) == (False, ["1 humidor"])


async def test_what_counts_as_empty(hass: HomeAssistant, empty) -> None:
    manager, _ = empty
    assert plain(restore.not_empty(manager)) == []
    manager.update_settings({"score_scale": "10"})
    assert plain(restore.not_empty(manager)) == ["settings changed"]
    # Settings set back to their defaults, an unattached upload, an undone import: still empty.
    manager.update_settings({"score_scale": "100", "band_scan": False})
    manager.update_settings({"band_scan": True})
    manager.data["settings"]["tag_links"] = {}  # every tag unlinked again
    manager.add_photo({"file": "x.jpg", "thumb": "x_thumb.jpg"})
    manager.data["imports"]["x"] = {"id": "x", "undone_at": "2026-01-01T00:00:00+00:00"}
    assert plain(restore.not_empty(manager)) == []
    place = next(iter(manager.data["places"].values()))
    manager.update("places", place["id"], {"notes": "by the window"})
    assert plain(restore.not_empty(manager)) == ["places added or changed"]


async def test_refused_newer_schema(hass: HomeAssistant, hass_client, hass_ws_client, empty, tmp_path: Path) -> None:
    manager, good = empty

    def newer(snap):
        snap["schema_version"] = f"{const.STORAGE_VERSION}.{const.STORAGE_MINOR_VERSION + 1}"
        snap["vitola_version"] = "9.9.9"

    problems = await _refused(hass, hass_client, hass_ws_client, manager, _rewrite(good, tmp_path / "n.zip", newer))
    assert len(problems) == 1
    assert "newer Vitola (Vitola 9.9.9)" in problems[0] and "Update Vitola here first" in problems[0]


async def test_refused_not_a_vitola_zip(hass: HomeAssistant, hass_client, hass_ws_client, empty, tmp_path: Path) -> None:
    manager, _ = empty
    problems = await _refused(
        hass, hass_client, hass_ws_client, manager, _zip(tmp_path / "x.zip", [("readme.txt", b"hello")])
    )
    assert any("readme.txt is not a file" in p for p in problems)
    assert any("no vitola.json" in p for p in problems)
    not_zip = tmp_path / "y.zip"
    not_zip.write_bytes(b"just some bytes")
    assert "not a zip" in (await _refused(hass, hass_client, hass_ws_client, manager, not_zip))[0]
    other = _zip(tmp_path / "o.zip", [("vitola.json", json.dumps({"format": "something-else"}).encode())])
    assert "not a Vitola export" in (await _refused(hass, hass_client, hass_ws_client, manager, other))[0]
    broken = _zip(tmp_path / "b.zip", [("vitola.json", b"{not json")])
    assert "not readable JSON" in (await _refused(hass, hass_client, hass_ws_client, manager, broken))[0]


async def test_refused_unsafe_zips(hass: HomeAssistant, hass_client, hass_ws_client, empty, tmp_path: Path) -> None:
    manager, good = empty
    with zipfile.ZipFile(good) as src:
        entries = [(i, src.read(i)) for i in src.infolist()]
    link = zipfile.ZipInfo("photos/" + "e" * 32 + ".jpg")
    link.external_attr = 0o120777 << 16
    bad = _zip(
        tmp_path / "bad.zip",
        [*entries, ("../evil.jpg", b"x"), ("/etc/evil.jpg", b"x"), ("photos/../../x.jpg", b"x"),
         (link, b"/etc/passwd")],
    )
    problems = await _refused(hass, hass_client, hass_ws_client, manager, bad)
    assert sum("leads out of the zip" in p for p in problems) == 2
    assert any("absolute path" in p for p in problems)
    assert any("symbolic link" in p for p in problems)
    assert not (tmp_path / "new" / "evil.jpg").exists()


async def test_refused_oversized_and_too_many(
    hass: HomeAssistant, hass_client, hass_ws_client, empty, monkeypatch
) -> None:
    manager, good = empty
    monkeypatch.setattr(restore, "MAX_PHOTO_BYTES", 100)
    problems = await _refused(hass, hass_client, hass_ws_client, manager, good)
    assert any(p.startswith("photos/") and "larger than" in p for p in problems)
    monkeypatch.setattr(restore, "MAX_PHOTO_BYTES", 50 * 1024 * 1024)
    monkeypatch.setattr(restore, "MAX_TOTAL_BYTES", 1000)
    assert any("unpacks to more than" in p for p in await _refused(hass, hass_client, hass_ws_client, manager, good))
    monkeypatch.setattr(restore, "MAX_TOTAL_BYTES", 4 * 1024**3)
    monkeypatch.setattr(restore, "MAX_ENTRIES", 3)
    problems = await _refused(hass, hass_client, hass_ws_client, manager, good)
    assert len(problems) == 1 and "at most 3" in problems[0]


async def test_refused_non_image_photo(hass: HomeAssistant, hass_client, hass_ws_client, empty, tmp_path: Path) -> None:
    manager, good = empty
    with zipfile.ZipFile(good) as src:
        target = next(n for n in src.namelist() if n.startswith("photos/") and "_thumb" not in n)
        entries = [(i, b"<html>not a photo</html>" if i.filename == target else src.read(i)) for i in src.infolist()]
    problems = await _refused(hass, hass_client, hass_ws_client, manager, _zip(tmp_path / "p.zip", entries))
    assert problems == [f"{target} (or its thumbnail) is not an image Vitola can read."]


async def test_refused_broken_links_and_sums_all_listed(
    hass: HomeAssistant, hass_client, hass_ws_client, empty, tmp_path: Path
) -> None:
    manager, good = empty

    def damage(snap):
        data = snap["data"]
        data["holdings"][0]["humidor_id"] = "0" * 32
        data["reviews"][0]["place_id"] = "1" * 32
        data["purchases"][0]["quantity"] += 1
        data["photos"][0]["parent_id"] = "2" * 32
        data["cigars"][0]["strength"] = "explosive"

    problems = await _refused(hass, hass_client, hass_ws_client, manager, _rewrite(good, tmp_path / "d.zip", damage))
    text = "\n".join(problems)
    assert f"points at humidor {'0' * 32}" in text
    assert f"points at place {'1' * 32}" in text
    assert "2" * 32 in text
    assert "don't add up" in text
    assert "strength" in text


async def test_wishlist_link_to_deleted_purchase_is_cleared(
    hass: HomeAssistant, hass_client, hass_ws_client, empty, tmp_path: Path
) -> None:
    manager, good = empty

    def bought_then_deleted(snap):
        entry = next(e for e in snap["data"]["wishlist"] if e["purchase_id"])
        entry["purchase_id"] = "9" * 32

    path = _rewrite(good, tmp_path / "w.zip", bought_then_deleted)
    ws = await hass_ws_client(hass)
    session = await _upload(hass, hass_client, ws, path)
    result = (await _call(ws, type="vitola/restore/preview", session=session))["result"]
    assert result["ok"], result["problems"]
    assert len(result["preview"]["links_cleared"]) == 1
    assert (await _call(ws, type="vitola/restore/apply", session=session))["success"]
    assert all(e["purchase_id"] != "9" * 32 for e in manager.data["wishlist"].values())


async def test_link_to_a_deleted_photo_is_cleared(
    hass: HomeAssistant, hass_client, hass_ws_client, empty, tmp_path: Path
) -> None:
    """Startup used to delete a purchase's unattached receipt photo and leave the link."""
    manager, good = empty
    gone: dict[str, str] = {}

    def receipt_deleted(snap):
        purchase = next(p for p in snap["data"]["purchases"] if p["receipt_photo_id"])
        gone["photo"], gone["purchase"] = purchase["receipt_photo_id"], purchase["id"]
        snap["data"]["photos"] = [p for p in snap["data"]["photos"] if p["id"] != gone["photo"]]

    path = _rewrite(good, tmp_path / "r.zip", receipt_deleted)
    ws = await hass_ws_client(hass)
    session = await _upload(hass, hass_client, ws, path)
    result = (await _call(ws, type="vitola/restore/preview", session=session))["result"]
    assert result["ok"], result["problems"]
    assert result["preview"]["links_cleared"] == [result["preview"]["links_cleared"][0]]
    assert result["preview"]["files_ignored"] == 2  # the deleted photo's files were still in the zip
    assert (await _call(ws, type="vitola/restore/apply", session=session))["success"]
    assert manager.data["purchases"][gone["purchase"]]["receipt_photo_id"] is None


async def test_refused_broken_nested_links(
    hass: HomeAssistant, hass_client, hass_ws_client, empty, tmp_path: Path
) -> None:
    """Links inside list fields: a give-away's gathering and guest, a write-off's count, a person line."""
    manager, good = empty

    def damage(snap):
        data = snap["data"]
        for purchase in data["purchases"]:
            for entry in purchase["given_away"]:
                if entry.get("gathering_id"):
                    entry["gathering_id"], entry["guest_id"] = "3" * 32, "4" * 32
            for entry in purchase["written_off"]:
                entry["count_id"] = "5" * 32
        line = next(p for p in data["gatherings"][0]["people"] if p.get("guest_id"))
        line["guest_id"] = "6" * 32

    problems = await _refused(hass, hass_client, hass_ws_client, manager, _rewrite(good, tmp_path / "n.zip", damage))
    text = "\n".join(problems)
    for missing, what in (("3", "gathering"), ("4", "guest"), ("5", "count"), ("6", "guest")):
        assert f"points at {what} {missing * 32}" in text, (what, text)
    assert "(given away)" in text and "(written off)" in text and "(people)" in text


async def test_count_history_and_tag_links_to_deleted_things(
    hass: HomeAssistant, hass_client, hass_ws_client, empty, tmp_path: Path
) -> None:
    """A count's own record and tag links may name things deleted since: kept, and said."""
    manager, good = empty

    def deleted_since(snap):
        data = snap["data"]
        applied = next(c for c in data["counts"] if c["status"] == "applied")
        applied["humidor_id"] = "7" * 32
        applied["rows"][0]["cigar_id"] = "8" * 32
        data["settings"]["tag_links"]["tag-cigar"]["cigar_id"] = "9" * 32
        data["settings"]["tag_links"]["tag-shelf"]["shelf"] = "Gone"

    ws = await hass_ws_client(hass)
    session = await _upload(hass, hass_client, ws, _rewrite(good, tmp_path / "h.zip", deleted_since))
    result = (await _call(ws, type="vitola/restore/preview", session=session))["result"]
    assert result["ok"], result["problems"]
    gone = result["preview"]["settings_links_gone"]
    assert len(gone) == 2 and any("9" * 32 in g for g in gone) and any("no shelf Gone" in g for g in gone)
    assert (await _call(ws, type="vitola/restore/apply", session=session))["success"]
    assert not tags.describe(manager, manager.data["settings"]["tag_links"]["tag-cigar"])["found"]


async def test_recent_gathering_after_restore(
    hass: HomeAssistant, hass_storage, hass_client, hass_ws_client, hass_admin_user, tmp_path: Path
) -> None:
    """A gathering from the last day: once the old user's records are mine, it isn't offered to join."""
    old_entry = await _install(hass, tmp_path / "old")
    old = old_entry.runtime_data.manager
    cigar = old.create("cigars", {"brand": "Recent"})
    gathering = gatherings.log_gathering(
        old, {"title": "Last night"}, own={"review": {"cigar_id": cigar["id"]}}, user_id=OLD_USER
    )
    zip_path = _export(old, tmp_path / "vitola.zip")
    manager = (await _fresh(hass, hass_storage, old_entry, tmp_path / "new")).runtime_data.manager
    ws = await hass_ws_client(hass)
    session = await _upload(hass, hass_client, ws, zip_path)
    assert (await _call(ws, type="vitola/restore/apply", session=session, mine=[OLD_USER]))["success"]
    assert manager.data["gatherings"][gathering["id"]]["people"][0]["user_id"] == hass_admin_user.id
    assert gatherings.open_for(manager, hass_admin_user.id) == []


# ----- all or nothing -------------------------------------------------------------------------


async def test_failure_while_writing_leaves_install_empty(
    hass: HomeAssistant, hass_client, hass_ws_client, empty, monkeypatch
) -> None:
    manager, good = empty
    before, files = _snapshot_of(manager), _files(manager)
    ws = await hass_ws_client(hass)
    session = await _upload(hass, hass_client, ws, good)

    async def disk_full() -> None:
        raise OSError("disk full")

    monkeypatch.setattr(manager._store, "async_flush", disk_full)  # noqa: SLF001
    with pytest.raises(OSError):
        await restore.async_apply(hass, manager, session)
    monkeypatch.undo()
    _assert_untouched(manager, before, files)


async def test_leftover_uploads_removed_at_startup(hass: HomeAssistant, tmp_path: Path) -> None:
    folder = tmp_path / "box" / "vitola" / "import"
    leftover, import_upload = folder / ("a" * 32), folder / ("b" * 32)
    for path in (leftover, import_upload):
        path.mkdir(parents=True)
        (path / "vitola.zip").write_bytes(b"x")
    (leftover / restore.MARKER).touch()
    await _install(hass, tmp_path / "box")
    assert not leftover.exists()
    assert import_upload.exists()  # an import's upload keeps its own day-long rule


async def test_cancel_removes_upload(hass: HomeAssistant, hass_client, hass_ws_client, empty) -> None:
    manager, good = empty
    ws = await hass_ws_client(hass)
    session = await _upload(hass, hass_client, ws, good)
    assert (await _call(ws, type="vitola/restore/cancel", session=session))["success"]
    assert not (importer.staging_root(manager) / session).exists()


# ----- nothing is listed by hand --------------------------------------------------------------


async def test_collection_restore_has_never_heard_of(
    hass: HomeAssistant, hass_storage, hass_client, hass_ws_client, tmp_path: Path, monkeypatch
) -> None:
    extended = (*COLLECTIONS, "tastings")
    for module in (const, restore, export, storage):
        monkeypatch.setattr(module, "COLLECTIONS", extended)
    old_entry = await _install(hass, tmp_path / "old")
    old = old_entry.runtime_data.manager
    ids = populate(hass, old)
    old.data["tastings"]["t" * 32] = {
        "id": "t" * 32, "cigar_id": ids["rich"], "humidor_id": ids["cabinet"], "note": "Blind",
        "created_by": OLD_USER,
    }
    tastings = deepcopy(old.data["tastings"])
    good = _export(old, tmp_path / "good.zip")
    broken = _rewrite(good, tmp_path / "broken.zip", lambda s: s["data"]["tastings"][0].update(cigar_id="0" * 32))
    manager = (await _fresh(hass, hass_storage, old_entry, tmp_path / "new")).runtime_data.manager
    assert manager.data["tastings"] == {}

    ws = await hass_ws_client(hass)
    session = await _upload(hass, hass_client, ws, broken)
    result = (await _call(ws, type="vitola/restore/preview", session=session))["result"]
    assert any(f"points at cigar {'0' * 32}" in p for p in result["problems"])

    session = await _upload(hass, hass_client, ws, good)
    result = (await _call(ws, type="vitola/restore/preview", session=session))["result"]
    assert result["ok"], result["problems"]
    assert result["preview"]["counts"]["tastings"] == 1
    assert (await _call(ws, type="vitola/restore/apply", session=session))["success"]
    assert manager.data["tastings"] == tastings


# ----- the guest page (SPEC §13.6) ---------------------------------------------------------


async def test_restore_and_the_guest_page(hass: HomeAssistant, hass_client, hass_ws_client, empty, tmp_path: Path) -> None:
    """"Not on the guest menu" comes along. A page that was running ends, and a file can't allow the remote address."""
    manager, good = empty

    def change(snap: dict[str, Any]) -> None:
        snap["data"]["cigars"][0]["off_menu"] = True
        snap["data"]["settings"]["guest_remote"] = True

    page = hass.data[guest.KEY]
    await page.start({})
    ws = await hass_ws_client(hass)
    session = await _upload(hass, hass_client, ws, _rewrite(good, tmp_path / "changed.zip", change))
    assert (await _call(ws, type="vitola/restore/apply", session=session))["success"]
    assert sorted(c["off_menu"] for c in manager.data["cigars"].values())[-1] is True
    assert page.running() is None and manager.data["guest_page"] is None
    assert manager.settings["guest_remote"] is False


async def test_a_file_with_a_guest_page_in_it_is_refused(
    hass: HomeAssistant, hass_client, hass_ws_client, empty, tmp_path: Path
) -> None:
    """No export has one, so someone wrote it in: with a code of their own it would be a way in."""
    manager, good = empty
    record = {"code": "A" * 22, "options": {}, "ends_at": "2999-01-01T00:00:00+00:00"}
    for value in (record, [record], None):
        path = _rewrite(good, tmp_path / "planted.zip", lambda snap, v=value: snap["data"].update(guest_page=v))
        problems = await _refused(hass, hass_client, hass_ws_client, manager, path)
        assert any("guest_page" in p for p in problems)
