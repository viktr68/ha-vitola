"""Import from My Humidor, undo, and export (SPEC §8a).

The backup files here are made up, in the layout of a real My Humidor
backup. Never commit a real backup: it holds people's photos and notes.
"""

from __future__ import annotations

import base64
import csv
import io
import json
from pathlib import Path
import zipfile

from PIL import Image
import pytest

from homeassistant.core import HomeAssistant

from custom_components.vitola import myhumidor
from custom_components.vitola.importer import undo
from custom_components.vitola.manager import VitolaError

TS = 1700000000000


def _jpeg_b64(color=(120, 70, 30)) -> str:
    out = io.BytesIO()
    Image.new("RGB", (64, 48), color).save(out, "JPEG")
    return base64.b64encode(out.getvalue()).decode()


def _chunk(kind: str, rows: list[dict]) -> dict:
    return {
        "metadata": {"version": "2.0", "timestamp": TS, "itemType": kind, "chunkIndex": 0,
                     "totalChunks": 0, "includesImages": kind != "boxes"},
        "data": rows,
    }


BOXES = [
    {"id": 1, "name": "Cabinet Upper", "size": 100, "image": None},
    {"id": 2, "name": "Cabinet Lower", "size": 250, "image": None},
]
STOCK = [
    {"id": 1, "cigarName": "Testbrand Classic", "quantity": 5, "dateAdded": "2025-08-06T03:47:12.000Z",
     "comments": "", "boxDate": None, "cigarLength": "robusto", "boxCode": "", "humidorId": "1",
     "price": 7.5, "strength": None, "agingGoalMonths": None, "agingNotificationId": None,
     "image": '["a.jpg"]', "imageData": [_jpeg_b64()]},
    {"id": 2, "cigarName": "My Father Le Bijou", "quantity": 3, "dateAdded": "2025-07-01T10:00:00.000Z",
     "comments": "Birthday", "boxDate": None, "cigarLength": "Corona (Lonsdale) (6.2\"x44)", "boxCode": "XYZ",
     "humidorId": "2", "price": 10, "strength": "medium-full", "agingGoalMonths": None,
     "agingNotificationId": None, "image": "[]"},
    {"id": 3, "cigarName": "Gone Cigar", "quantity": 0, "dateAdded": "2025-07-01T10:00:00.000Z",
     "comments": "", "boxDate": None, "cigarLength": "toro", "boxCode": "", "humidorId": "2",
     "price": 2, "strength": None, "agingGoalMonths": None, "agingNotificationId": None, "image": "[]"},
]
SMOKES = [
    {"id": 1, "cigarName": "Testbrand Classic", "drawRating": 4.5, "appearanceRating": 5, "burnRating": 4,
     "aromaRating": 5, "tasteRating": 4, "overallRating": 4.5, "review": "Great with coffee.",
     "image": '["s.jpg"]', "blend": None, "visualNotes": None, "coldDraw": None, "firstThird": "Cedar",
     "secondThird": None, "lastThird": None, "smokingDuration": "75 min", "construction": None,
     "formType": "detailed", "cigarLength": "robusto", "dateSmoked": "2025-09-14T20:21:19.000Z",
     "purchaseLocation": None, "strength": None, "imageData": [_jpeg_b64((10, 10, 10))]},
]


def write_backup(folder: Path, *, boxes=BOXES, stock=STOCK, smokes=SMOKES, skip: str | None = None) -> list[Path]:
    folder.mkdir(parents=True, exist_ok=True)
    meta = {
        "version": "2.0", "timestamp": TS, "includeImages": True,
        "totalItems": {"cigars": len(smokes), "humidor": len(stock), "boxes": len(boxes)},
        "chunks": {"cigars": 1, "humidor": 1, "boxes": 1},
    }
    files = {f"humidor-backup-metadata-{TS}.json": meta}
    for kind, rows in (("boxes", boxes), ("humidor", stock), ("cigars", smokes)):
        files[f"humidor-backup-{kind}-chunk-1-{TS}.json"] = _chunk(kind, rows)
    paths = []
    for name, doc in files.items():
        if skip and skip in name:
            continue
        path = folder / name
        path.write_text(json.dumps(doc))
        paths.append(path)
    return paths


# ----- reading -------------------------------------------------------------------------


def test_read_backup(tmp_path: Path) -> None:
    backup = myhumidor.read_backup(write_backup(tmp_path))
    assert [b.name for b in backup.boxes] == ["Cabinet Upper", "Cabinet Lower"]
    assert [r.quantity for r in backup.stock] == [5, 3, 0]
    assert backup.stock[1].strength == "medium_full"
    assert backup.smokes[0].ratings["draw"] == 4.5
    assert backup.smokes[0].details == {"firstThird": "Cedar", "smokingDuration": "75 min"}


def test_read_backup_from_a_zip(tmp_path: Path) -> None:
    paths = write_backup(tmp_path / "files")
    archive = tmp_path / "backup.zip"
    with zipfile.ZipFile(archive, "w") as z:
        for p in paths:
            z.write(p, f"backup/{p.name}")
    assert len(myhumidor.read_backup([archive]).stock) == 3


@pytest.mark.parametrize("skip", ["metadata", "cigars-chunk"])
def test_incomplete_backup_is_refused(tmp_path: Path, skip: str) -> None:
    with pytest.raises(myhumidor.BackupError):
        myhumidor.read_backup(write_backup(tmp_path, skip=skip))


def test_files_from_two_backups_are_refused(tmp_path: Path) -> None:
    paths = write_backup(tmp_path)
    other = tmp_path / f"humidor-backup-boxes-chunk-1-{TS + 1}.json"
    doc = _chunk("boxes", BOXES)
    doc["metadata"]["timestamp"] = TS + 1
    other.write_text(json.dumps(doc))
    with pytest.raises(myhumidor.BackupError):
        myhumidor.read_backup([*paths, other])


@pytest.mark.parametrize(
    ("text", "expected"),
    [
        ("robusto", ("robusto", "", None, None)),
        ("double_toro", ("gordo", "Double Toro", None, None)),
        ("Amazon (Gordo)", ("gordo", "Amazon", None, None)),
        ('Corona (Lonsdale) (6.2"x44)', ("lonsdale", "", 157, 44)),
        ("8-5-8", ("other", "8-5-8", None, None)),
        ("petit_corona", ("petit_corona", "", None, None)),
        ("Petit Corona", ("petit_corona", "", None, None)),
        ("Double Corona", ("double_corona", "", None, None)),
        ("pyramid", ("pyramid", "", None, None)),
        ("Piramides No. 2", ("pyramid", "Piramides No. 2", None, None)),
        ("Laguito No. 1", ("lancero", "Laguito No. 1", None, None)),
        ('Julieta No. 2 (7"x47)', ("churchill", "Julieta No. 2", 178, 47)),
        ("Toscano Classico", ("cheroot", "Toscano Classico", None, None)),
        ("", (None, "", None, None)),
    ],
)
def test_shape_of(text: str, expected: tuple) -> None:
    got = myhumidor.shape_of(text)
    assert (got["shape"], got["vitola_name"], got["length_mm"], got["ring_gauge"]) == expected


@pytest.mark.parametrize(
    ("name", "brands", "expected"),
    [
        ("My Father Le Bijou", [], ("My Father", "Le Bijou")),
        ("CAO Flathead V660", [], ("CAO", "Flathead V660")),
        ("Don Rafael", [], ("Don Rafael", "")),
        ("Victor Sinclair Edicion", ["Victor Sinclair"], ("Victor Sinclair", "Edicion")),
    ],
)
def test_split_name(name: str, brands: list[str], expected: tuple) -> None:
    assert myhumidor.split_name(name, brands) == expected


# ----- the whole flow over the panel's API ----------------------------------------------


async def _call(client, **msg):
    await client.send_json_auto_id(msg)
    while True:
        reply = await client.receive_json()
        if reply["type"] == "result":
            return reply


async def _upload(hass, hass_client, hass_ws_client, folder: Path, piece: int = 4096):
    """Start an import and send every file in small pieces, like the panel."""
    ws = await hass_ws_client(hass)
    session = (await _call(ws, type="vitola/import/start"))["result"]["session"]
    http = await hass_client()
    for path in write_backup(folder):
        raw = path.read_bytes()
        for offset in range(0, len(raw), piece):
            resp = await http.post(
                f"/api/vitola/import/{session}?name={path.name}&offset={offset}",
                data=raw[offset : offset + piece],
            )
            assert resp.status == 200, await resp.text()
    return ws, http, session


@pytest.fixture
def manager(loaded_entry, tmp_path: Path):
    manager = loaded_entry.runtime_data.manager
    manager.photo_dir = tmp_path / "vitola" / "photos"
    return manager


def _choices(preview: dict, **over) -> dict:
    return {
        "currency": "USD",
        "boxes": {b["key"]: {"humidor_id": b["match"]} for b in preview["boxes"]},
        "cigars": {
            c["key"]: {"cigar_id": c["match"]} if c["match"] else {"brand": c["brand"], "line": c["line"]}
            for c in preview["cigars"]
        },
        "stock": [r["key"] for r in preview["stock"] if r["quantity"] > 0],
        "smokes": [r["key"] for r in preview["smokes"]],
    } | over


async def test_import_my_humidor(hass: HomeAssistant, hass_client, hass_ws_client, manager, tmp_path) -> None:
    ws, http, session = await _upload(hass, hass_client, hass_ws_client, tmp_path / "up")

    # A piece sent out of order is refused, with the size so far.
    resp = await http.post(f"/api/vitola/import/{session}?name=x.json&offset=10", data=b"{}")
    assert resp.status == 409
    (manager.photo_dir.parent / "import" / session / "x.json").unlink(missing_ok=True)

    preview = (await _call(ws, type="vitola/import/preview", session=session))["result"]
    assert [b["name"] for b in preview["boxes"]] == ["Cabinet Upper", "Cabinet Lower"]
    names = {c["name"]: c for c in preview["cigars"]}
    assert (names["My Father Le Bijou"]["brand"], names["My Father Le Bijou"]["line"]) == ("My Father", "Le Bijou")
    assert names["My Father Le Bijou"]["length_mm"] == 157
    assert preview["smokes"][0]["score"] == 90
    assert not manager.data["cigars"]  # a preview writes nothing

    reply = await _call(ws, type="vitola/import/commit", session=session, **_choices(preview))
    assert reply["success"], reply
    entry = reply["result"]
    assert entry["counts"] | {} == {
        "humidors": 2, "stores": 0, "places": 0, "cigars": 2, "purchases": 2, "sticks": 8, "reviews": 1,
        "photos": 2, "photos_skipped": 0, "fields_filled": 0,
    }

    data = manager.data
    humidors = {h["name"]: h for h in data["humidors"].values()}
    assert humidors["Cabinet Lower"]["capacity"] == 250
    bijou = next(c for c in data["cigars"].values() if c["brand"] == "My Father")
    assert (bijou["shape"], bijou["length_mm"], bijou["ring_gauge"], bijou["strength"]) == ("lonsdale", 157, 44, "medium_full")
    purchase = next(p for p in data["purchases"].values() if p["cigar_id"] == bijou["id"])
    assert (purchase["quantity"], purchase["price_total"], purchase["currency"], purchase["box_code"]) == (3, 30, "USD", "XYZ")
    assert purchase["notes"] == "Birthday"
    assert manager.humidor_sticks(humidors["Cabinet Upper"]["id"]) == 5
    review = next(iter(data["reviews"].values()))
    assert review["score"] == 90
    assert review["duration_min"] == 75
    assert review["thirds"]["first"]["notes"] == "Cedar"
    assert "draw 4.5" in review["summary"] and review["summary"].startswith("Great with coffee.")
    assert len(review["photo_ids"]) == 1
    assert manager.check_stock() == []
    # The staging files are gone.
    assert not (manager.photo_dir.parent / "import" / session).exists()

    # The whole import can be undone while nothing has been used.
    reply = await _call(ws, type="vitola/import/undo", import_id=entry["id"])
    assert reply["success"], reply
    assert not data["cigars"] and not data["purchases"] and not data["reviews"] and not data["humidors"]
    assert not data["photos"]
    # Photo files go in a background job; wait for it before looking (this raced before).
    await hass.async_block_till_done(wait_background_tasks=True)
    assert list(manager.photo_dir.iterdir()) == []  # photo files removed too


async def test_import_never_overwrites(hass: HomeAssistant, hass_client, hass_ws_client, manager, tmp_path) -> None:
    """Existing records keep every value; only empty fields are filled."""
    lower = manager.create("humidors", {"name": "Cabinet Lower", "shelves": ["Top", "Bottom"]})
    upper = manager.create("humidors", {"name": "Big cabinet", "capacity": 40})
    # Already in Vitola, with its own shape and no size.
    mine = manager.create("cigars", {"brand": "Testbrand", "line": "Classic", "shape": "toro", "notes": "Mine"})
    manager.add_purchase({"cigar_id": mine["id"], "quantity": 2}, [{"humidor_id": upper["id"], "quantity": 2}])
    manager.log_review({"cigar_id": mine["id"], "started_at": "2025-09-14T20:00:00+00:00", "score": 80})
    before = json.loads(json.dumps(manager.data))

    ws, _, session = await _upload(hass, hass_client, hass_ws_client, tmp_path / "up")
    preview = (await _call(ws, type="vitola/import/preview", session=session))["result"]
    boxes = {b["name"]: b for b in preview["boxes"]}
    assert boxes["Cabinet Lower"]["match"] == lower["id"]
    assert next(c for c in preview["cigars"] if c["name"] == "Testbrand Classic")["match"] == mine["id"]

    choices = _choices(preview)
    choices["boxes"][boxes["Cabinet Upper"]["key"]] = {"humidor_id": upper["id"]}
    choices["boxes"][boxes["Cabinet Lower"]["key"]] = {"humidor_id": lower["id"], "shelf": "Bottom"}
    reply = await _call(ws, type="vitola/import/commit", session=session, **choices)
    assert reply["success"], reply
    entry = reply["result"]

    data = manager.data
    # Values already set are untouched...
    assert data["cigars"][mine["id"]]["shape"] == "toro"
    assert data["cigars"][mine["id"]]["notes"] == "Mine"
    assert data["humidors"][upper["id"]]["capacity"] == 40
    assert data["humidors"][lower["id"]]["shelves"] == ["Top", "Bottom"]
    # ...empty ones are filled (Lower had no capacity; the cigar had no photo).
    assert data["humidors"][lower["id"]]["capacity"] == 250
    assert len(data["cigars"][mine["id"]]["photo_ids"]) == 1
    # Every record that was there is still there, unchanged apart from fills.
    for collection in ("purchases", "holdings", "reviews"):
        for record_id, record in before[collection].items():
            assert data[collection][record_id] == record
    bijou_holding = next(h for h in data["holdings"].values() if h["humidor_id"] == lower["id"])
    assert bijou_holding["shelf"] == "Bottom"
    assert entry["counts"]["humidors"] == 0

    # Undo puts the fills back and keeps what was there before.
    assert (await _call(ws, type="vitola/import/undo", import_id=entry["id"]))["success"]
    assert data["humidors"][lower["id"]]["capacity"] is None
    assert data["cigars"][mine["id"]]["photo_ids"] == []
    for collection in ("humidors", "cigars", "purchases", "holdings", "reviews"):
        assert set(data[collection]) == set(before[collection])
    await hass.async_block_till_done()


async def test_undo_refused_once_used(hass: HomeAssistant, hass_client, hass_ws_client, manager, tmp_path) -> None:
    ws, _, session = await _upload(hass, hass_client, hass_ws_client, tmp_path / "up")
    preview = (await _call(ws, type="vitola/import/preview", session=session))["result"]
    entry = (await _call(ws, type="vitola/import/commit", session=session, **_choices(preview)))["result"]
    holding = next(iter(manager.data["holdings"].values()))
    manager.remove_sticks(holding["id"], 1, "smoked")
    with pytest.raises(VitolaError, match="smoked"):
        undo(manager, entry["id"])
    assert manager.data["imports"][entry["id"]]["undone_at"] is None
    await hass.async_block_till_done()


async def test_commit_checks_choices(hass: HomeAssistant, hass_client, hass_ws_client, manager, tmp_path) -> None:
    ws, _, session = await _upload(hass, hass_client, hass_ws_client, tmp_path / "up")
    preview = (await _call(ws, type="vitola/import/preview", session=session))["result"]
    # A row with no sticks left cannot be imported as stock.
    gone = next(r["key"] for r in preview["stock"] if r["quantity"] == 0)
    reply = await _call(ws, type="vitola/import/commit", session=session,
                        **_choices(preview, stock=[gone]))
    assert not reply["success"]
    # A shelf the humidor does not have is refused; nothing is written.
    humidor = manager.create("humidors", {"name": "Plain"})
    choices = _choices(preview)
    for key in choices["boxes"]:
        choices["boxes"][key] = {"humidor_id": humidor["id"], "shelf": "Nope"}
    reply = await _call(ws, type="vitola/import/commit", session=session, **choices)
    assert not reply["success"]
    assert not manager.data["cigars"] and not manager.data["photos"]
    assert not manager.photo_dir.exists() or list(manager.photo_dir.iterdir()) == []


async def test_upload_rejects_bad_names(hass: HomeAssistant, hass_client, hass_ws_client, manager) -> None:
    ws = await hass_ws_client(hass)
    session = (await _call(ws, type="vitola/import/start"))["result"]["session"]
    http = await hass_client()
    for name in ("../x.json", ".hidden", "a/b.json"):
        resp = await http.post(f"/api/vitola/import/{session}?name={name}&offset=0", data=b"{}")
        assert resp.status == 400
    resp = await http.post("/api/vitola/import/notasession?name=a.json&offset=0", data=b"{}")
    assert resp.status == 404
    assert (await _call(ws, type="vitola/import/cancel", session=session))["success"]


# ----- export --------------------------------------------------------------------------


async def test_export(hass: HomeAssistant, hass_client, hass_client_no_auth, manager, tmp_path) -> None:
    from custom_components.vitola.photos import process_upload

    humidor = manager.create("humidors", {"name": "Cabinet", "shelves": ["Top"]})
    out = io.BytesIO()
    Image.new("RGB", (50, 50)).save(out, "JPEG")
    processed = process_upload(out.getvalue(), manager.photo_dir)
    photo = manager.add_photo({"file": processed.file, "thumb": processed.thumb})
    cigar = manager.create("cigars", {"brand": "Testbrand", "line": "Año", "photo_ids": [photo["id"]]})
    manager.add_purchase(
        {"cigar_id": cigar["id"], "quantity": 4, "price_total": 20, "currency": "USD"},
        [{"humidor_id": humidor["id"], "shelf": "Top", "quantity": 4}],
    )
    manager.log_review({"cigar_id": cigar["id"], "score": 88, "summary": "Nice"})

    http = await hass_client()
    resp = await http.get("/api/vitola/export/zip")
    assert resp.status == 200
    archive = zipfile.ZipFile(io.BytesIO(await resp.read()))
    names = set(archive.namelist())
    assert {"vitola.json", f"photos/{processed.file}", f"photos/{processed.thumb}"} <= names
    snap = json.loads(archive.read("vitola.json"))
    assert snap["format"] == "vitola-export"
    assert len(snap["data"]["cigars"]) == 1 and len(snap["data"]["reviews"]) == 1

    resp = await http.get("/api/vitola/export/zip-no-photos")
    assert zipfile.ZipFile(io.BytesIO(await resp.read())).namelist() == ["vitola.json"]

    resp = await http.get("/api/vitola/export/stock.csv")
    rows = list(csv.DictReader(io.StringIO((await resp.read()).decode("utf-8-sig"))))
    assert rows[0]["humidor"] == "Cabinet" and rows[0]["line"] == "Año"
    assert (rows[0]["sticks"], rows[0]["price_per_stick"]) == ("4", "5.0")

    resp = await http.get("/api/vitola/export/journal.csv")
    rows = list(csv.DictReader(io.StringIO((await resp.read()).decode("utf-8-sig"))))
    assert (rows[0]["score"], rows[0]["summary"]) == ("88.0", "Nice")

    assert (await http.get("/api/vitola/export/other")).status == 404
    anonymous = await hass_client_no_auth()
    assert (await anonymous.get("/api/vitola/export/zip")).status == 401
