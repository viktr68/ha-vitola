"""Import from a CSV file, undo, and the round trip of Vitola's own CSV exports (SPEC §8a).

Every file here is made up. Never commit someone's real collection.
"""

from __future__ import annotations

from pathlib import Path

import pytest

from homeassistant.core import HomeAssistant

from custom_components.vitola import csvsheet, export

# ----- reading and guessing ---------------------------------------------------------

SWEDISH = (
    "Märke;Serie;Vitola;Format;Längd (mm);Ringmått;Antal;Styckpris;Köpt;Butik;Hylla;Anteckningar\n"
    "Testmärke;Klassiker;Robusto;robusto;127;50;5;89,50;01.03.2025;Cigarrbutiken;Övre;Julklapp\n"
    "Testmärke;Klassiker;Robusto;robusto;127;50;2;95;14.06.2025;Cigarrbutiken;Nedre;\n"
    "Annat Märke;Lång;Laguito No. 1;;192;38;3;1 250,00;20.06.2025;;;\n"
)

INCHES = (
    "Cigar,Shape,Length,Ring Gauge,Qty,Price,Purchase Date,Notes\n"
    '"Testbrand Corona Especial",Corona,"5 1/2",42,10,$8.50,03/15/2025,"Gift, from a friend"\n'
    '"La Prueba Reserva",Toro,6,52,4,12.00,04/02/2025,\n'
    '"Testbrand Corona Especial",Corona,5.5,42,0,8.50,03/15/2025,smoked them all\n'
)

JOURNAL_5 = (
    "Date,Cigar,Rating,Notes,Where\n"
    "2025-05-01 21:30,Testbrand Corona,4.5,Cedar and cream,Back porch\n"
    "2025-05-03,Testbrand Corona,3,Tight draw,\n"
)


def test_read_semicolon_latin1() -> None:
    sheet = csvsheet.read_sheet(SWEDISH.encode("cp1252"))
    assert (sheet.delimiter, sheet.encoding) == (";", "latin-1")
    assert sheet.headers[0] == "Märke" and len(sheet.rows) == 3


@pytest.mark.parametrize(
    "raw",
    [
        "﻿a,b\n1,2\n".encode(),
        b"a,b\n1,2\n",
        b"sep=,\na,b\n1,2\n",
        "a\tb\n1\t2\n".encode("utf-16"),
    ],
)
def test_read_variants(raw: bytes) -> None:
    sheet = csvsheet.read_sheet(raw)
    assert sheet.headers == ["a", "b"] and sheet.rows[0][1] == ["1", "2"]


def test_caps() -> None:
    with pytest.raises(csvsheet.SheetError) as err:
        csvsheet.read_sheet(b"a\n" + b"1\n" * (csvsheet.MAX_ROWS + 1))
    assert err.value.key == "csv_too_many_rows"
    with pytest.raises(csvsheet.SheetError) as err:
        csvsheet.read_sheet(b"a," * (csvsheet.MAX_BYTES // 2 + 1))
    assert err.value.key == "csv_too_big"
    with pytest.raises(csvsheet.SheetError) as err:
        csvsheet.read_sheet(b"a,b\n")
    assert err.value.key == "csv_no_rows"


def test_guess_swedish() -> None:
    sheet = csvsheet.read_sheet(SWEDISH.encode())
    assert csvsheet.guess_kind(sheet.headers) == "stock"
    mapping = csvsheet.guess_mapping(sheet.headers, "stock")
    named = {f: sheet.headers[c] for f, c in mapping.items() if c is not None}
    assert named == {
        "brand": "Märke", "line": "Serie", "vitola_name": "Vitola", "shape": "Format", "length": "Längd (mm)",
        "ring": "Ringmått", "quantity": "Antal", "price_each": "Styckpris", "bought_on": "Köpt",
        "store": "Butik", "shelf": "Hylla", "notes": "Anteckningar",
    }
    options = csvsheet.resolve_options(sheet, mapping, {})
    assert (options.decimal, options.date_order) == (",", "dmy")
    rows = [csvsheet.parse_row(n, c, mapping, options) for n, c in sheet.rows]
    assert rows[0].values["price_total"] == 447.5  # 89,50 × 5
    assert rows[0].values["bought_on"] == "2025-03-01"
    assert rows[2].values["price_total"] == 3750  # "1 250,00" × 3
    # A factory name picks the shape.
    assert rows[2].values["shape"] == "lancero"


@pytest.mark.parametrize(
    ("text", "unit", "expected"),
    [
        ("5 1/2", "auto", 140), ("6½\"", "auto", 165), ("6,5", "auto", 165), ("152", "auto", 152),
        ("152 mm", "in", 152), ("6", "mm", 6), ("15.2 cm", "auto", 152), ("", "auto", None),
    ],
)
def test_length(text: str, unit: str, expected) -> None:
    got = csvsheet.length_mm(text, unit, "," if "," in text else ".")
    assert got == expected if expected is None else got == pytest.approx(expected, abs=1)


def test_dates_and_scores() -> None:
    assert csvsheet.detect_date_order(["03/15/2025", "04/02/2025"]) == "mdy"
    assert csvsheet.detect_date_order(["15.03.2025"]) == "dmy"
    assert csvsheet.detect_date_order(["2025-03-15 20:00"]) == "ymd"
    assert csvsheet.date_time("2025-05-01 21:30", "ymd")[1].hour == 21
    assert csvsheet.date_time("31.02.2025", "dmy") is None
    options = csvsheet.Options(kind="journal", score_scale="5")
    assert csvsheet.score("4.5", options, "") == 90
    assert csvsheet.score("88/100", options, "") == 88
    assert csvsheet.score("8", options, "10") == 80
    with pytest.raises(ValueError):
        csvsheet.score("6", options, "")
    assert csvsheet.strength("Medel–kraftig") == "medium_full"
    assert csvsheet.strength("3") == "medium"
    assert csvsheet.minutes("1h 15m") == 75 and csvsheet.minutes("1:30") == 90


def test_journal_guess_and_scale() -> None:
    sheet = csvsheet.read_sheet(JOURNAL_5.encode())
    assert csvsheet.guess_kind(sheet.headers) == "journal"
    mapping = csvsheet.guess_mapping(sheet.headers, "journal")
    assert mapping["place"] == 4 and mapping["name"] == 1
    options = csvsheet.resolve_options(sheet, mapping, {})
    assert options.score_scale == "5"
    rows = [csvsheet.parse_row(n, c, mapping, options) for n, c in sheet.rows]
    assert [r.values["score"] for r in rows] == [90, 60]
    assert rows[0].values["brand"] == "Testbrand" and rows[0].values["smoked_time"] == "21:30"


# ----- the whole flow over the panel's API ------------------------------------------


async def _call(client, **msg):
    await client.send_json_auto_id(msg)
    while True:
        reply = await client.receive_json()
        if reply["type"] == "result":
            return reply


async def _upload(hass, hass_client, hass_ws_client, raw: bytes):
    ws = await hass_ws_client(hass)
    session = (await _call(ws, type="vitola/import/start"))["result"]["session"]
    http = await hass_client()
    resp = await http.post(f"/api/vitola/import/{session}?name=sheet.csv&offset=0", data=raw)
    assert resp.status == 200, await resp.text()
    return ws, session


@pytest.fixture
def manager(loaded_entry, tmp_path: Path):
    manager = loaded_entry.runtime_data.manager
    manager.photo_dir = tmp_path / "vitola" / "photos"
    return manager


def _choices(preview: dict, **over) -> dict:
    return {
        "mapping": preview["mapping"],
        "options": preview["options"],
        "currency": "SEK",
        "boxes": {b["key"]: {"humidor_id": b["match"], "name": b["name"] or "Imported"} for b in preview["boxes"]},
        "cigars": {c["key"]: {"cigar_id": c["match"]} if c["match"] else {} for c in preview["cigars"]},
        "rows": [r["key"] for r in preview["rows"] if not r["errors"]],
    } | over


async def test_swedish_sheet(hass: HomeAssistant, hass_client, hass_ws_client, manager) -> None:
    cabinet = manager.create("humidors", {"name": "Skåpet", "shelves": ["Övre", "Nedre"]})
    ws, session = await _upload(hass, hass_client, hass_ws_client, SWEDISH.encode("cp1252"))
    preview = (await _call(ws, type="vitola/import/csv_preview", session=session))["result"]
    assert preview["options"]["kind"] == "stock" and preview["encoding"] == "latin-1"
    assert [c["name"] for c in preview["cigars"]] == ["Testmärke Klassiker Robusto", "Annat Märke Lång Laguito No. 1"]
    assert preview["new_stores"] == ["Cigarrbutiken"]
    assert not manager.data["cigars"]  # a preview writes nothing

    choices = _choices(preview, boxes={"": {"humidor_id": cabinet["id"]}})
    reply = await _call(ws, type="vitola/import/csv_commit", session=session, **choices)
    assert reply["success"], reply
    entry = reply["result"]
    assert entry["source"] == "csv"
    counts = entry["counts"]
    assert (counts["cigars"], counts["purchases"], counts["sticks"], counts["stores"]) == (2, 3, 10, 1)

    data = manager.data
    shelves = sorted(h["shelf"] or "" for h in data["holdings"].values())
    assert shelves == ["", "Nedre", "Övre"]
    robusto = next(c for c in data["cigars"].values() if c["line"] == "Klassiker")
    assert (robusto["shape"], robusto["length_mm"], robusto["ring_gauge"]) == ("robusto", 127, 50)
    first = next(p for p in data["purchases"].values() if p["quantity"] == 5)
    assert (first["price_total"], first["currency"], first["received_on"]) == (447.5, "SEK", "2025-03-01")
    assert data["stores"][first["store_id"]]["name"] == "Cigarrbutiken"
    assert manager.check_stock() == []

    assert (await _call(ws, type="vitola/import/undo", import_id=entry["id"]))["success"]
    assert not data["cigars"] and not data["purchases"] and not data["stores"] and not data["holdings"]
    assert set(data["humidors"]) == {cabinet["id"]}
    await hass.async_block_till_done()


async def test_inches_sheet_into_new_humidor(hass: HomeAssistant, hass_client, hass_ws_client, manager) -> None:
    ws, session = await _upload(hass, hass_client, hass_ws_client, INCHES.encode())
    preview = (await _call(ws, type="vitola/import/csv_preview", session=session))["result"]
    assert preview["options"]["date_order"] == "mdy"
    rows = preview["rows"]
    assert rows[2]["errors"] == ["none_left"]
    cigars = {c["name"]: c for c in preview["cigars"]}
    assert cigars["Testbrand Corona Especial"]["length_mm"] == 140
    assert cigars["La Prueba Reserva"]["brand"] == "La Prueba"

    # A row that can't be imported is refused.
    bad = _choices(preview, rows=[r["key"] for r in rows])
    reply = await _call(ws, type="vitola/import/csv_commit", session=session, **bad)
    assert reply["error"]["translation_key"] == "csv_row_not_importable"

    choices = _choices(preview, boxes={"": {"humidor_id": None, "name": "Desk humidor"}})
    reply = await _call(ws, type="vitola/import/csv_commit", session=session, **choices)
    assert reply["success"], reply
    data = manager.data
    humidor = next(iter(data["humidors"].values()))
    assert humidor["name"] == "Desk humidor"
    purchase = next(p for p in data["purchases"].values() if p["quantity"] == 10)
    assert (purchase["price_total"], purchase["received_on"], purchase["notes"]) == (85, "2025-03-15", "Gift, from a friend")
    assert manager.humidor_sticks(humidor["id"]) == 14
    await hass.async_block_till_done()


async def test_journal_and_existing_cigar(hass: HomeAssistant, hass_client, hass_ws_client, manager) -> None:
    mine = manager.create("cigars", {"brand": "Testbrand", "line": "Corona", "wrapper": "Connecticut"})
    ws, session = await _upload(hass, hass_client, hass_ws_client, JOURNAL_5.encode())
    preview = (await _call(ws, type="vitola/import/csv_preview", session=session))["result"]
    assert preview["options"]["kind"] == "journal" and preview["options"]["score_scale"] == "5"
    assert preview["cigars"][0]["match"] == mine["id"]
    assert preview["new_places"] == ["Back porch"]

    reply = await _call(ws, type="vitola/import/csv_commit", session=session, **_choices(preview))
    assert reply["success"], reply
    entry = reply["result"]
    assert (entry["counts"]["cigars"], entry["counts"]["reviews"], entry["counts"]["places"]) == (0, 2, 1)
    reviews = sorted(manager.data["reviews"].values(), key=lambda r: r["started_at"])
    assert [r["score"] for r in reviews] == [90, 60]
    assert reviews[0]["summary"] == "Cedar and cream"
    assert manager.data["places"][reviews[0]["place_id"]]["name"] == "Back porch"
    assert manager.data["cigars"][mine["id"]]["wrapper"] == "Connecticut"

    # Used since: a review added to the imported place blocks undo.
    manager.log_review({"cigar_id": mine["id"], "place_id": reviews[0]["place_id"], "score": 70})
    reply = await _call(ws, type="vitola/import/undo", import_id=entry["id"])
    assert not reply["success"]
    await hass.async_block_till_done()


async def test_never_overwrites(hass: HomeAssistant, hass_client, hass_ws_client, manager) -> None:
    mine = manager.create("cigars", {"brand": "Testmärke", "line": "Klassiker", "vitola_name": "Robusto", "shape": "toro"})
    ws, session = await _upload(hass, hass_client, hass_ws_client, SWEDISH.encode())
    preview = (await _call(ws, type="vitola/import/csv_preview", session=session))["result"]
    reply = await _call(ws, type="vitola/import/csv_commit", session=session, **_choices(preview))
    assert reply["success"], reply
    cigar = manager.data["cigars"][mine["id"]]
    assert cigar["shape"] == "toro"  # kept
    assert (cigar["length_mm"], cigar["ring_gauge"]) == (127, 50)  # filled
    assert (await _call(ws, type="vitola/import/undo", import_id=reply["result"]["id"]))["success"]
    assert manager.data["cigars"][mine["id"]]["length_mm"] is None
    assert manager.data["cigars"][mine["id"]]["shape"] == "toro"
    await hass.async_block_till_done()


async def test_bad_file(hass: HomeAssistant, hass_client, hass_ws_client, manager) -> None:
    ws, session = await _upload(hass, hass_client, hass_ws_client, b"\x00\x01\x02binary")
    reply = await _call(ws, type="vitola/import/csv_preview", session=session)
    assert reply["error"]["translation_key"] == "csv_not_text"


# ----- round trip: Vitola's own exports come back -----------------------------------


def _clear(manager) -> None:
    for name in ("cigars", "purchases", "holdings", "reviews", "humidors", "stores", "imports"):
        manager.data[name].clear()
    for place in list(manager.data["places"].values()):
        if not place["is_home"]:
            manager.data["places"].pop(place["id"])


async def test_round_trip(hass: HomeAssistant, hass_client, hass_ws_client, manager) -> None:
    cabinet = manager.create("humidors", {"name": "Cabinet", "shelves": ["Top", "Bottom"]})
    desk = manager.create("humidors", {"name": "Desk"})
    a = manager.create("cigars", {"brand": "Padrón", "line": "1964", "vitola_name": "Exclusivo",
                                  "shape": "robusto", "length_mm": 127, "ring_gauge": 50, "strength": "full"})
    b = manager.create("cigars", {"brand": "Testbrand", "line": "Año", "wrapper": "Habano, Ecuador"})
    manager.add_purchase({"cigar_id": a["id"], "quantity": 5, "price_total": 60, "currency": "EUR",
                          "received_on": "2025-01-10", "aging_goal": 3, "aging_goal_unit": "weeks",
                          "smoke_window": 2, "smoke_window_unit": "years"},
                         [{"humidor_id": cabinet["id"], "shelf": "Top", "quantity": 5}])
    manager.add_purchase({"cigar_id": b["id"], "quantity": 2, "notes": "From a friend; thanks",
                          "smoke_by": "2031-06-30"},
                         [{"humidor_id": desk["id"], "quantity": 2}])
    manager.log_review({"cigar_id": a["id"], "started_at": "2025-02-01T19:00:00+00:00", "score": 92,
                        "summary": "Cocoa, \"great\"", "duration_min": 80})
    manager.log_review({"cigar_id": b["id"], "started_at": "2025-02-03T19:00:00+00:00", "score": 75.5})
    stock = export.stock_csv(manager)
    journal = export.journal_csv(manager)
    before = {
        "stock": [(h["quantity"], h["shelf"]) for h in manager.data["holdings"].values()],
        "reviews": sorted(r["score"] for r in manager.data["reviews"].values()),
    }

    _clear(manager)
    ws, session = await _upload(hass, hass_client, hass_ws_client, stock)
    preview = (await _call(ws, type="vitola/import/csv_preview", session=session))["result"]
    mapping = {f: preview["headers"][c] for f, c in preview["mapping"].items() if c is not None}
    assert mapping == {
        "brand": "brand", "line": "line", "vitola_name": "vitola_name", "shape": "shape",
        "length": "length_mm", "ring": "ring_gauge", "wrapper": "wrapper", "strength": "strength",
        "published_rating": "published_rating",
        "quantity": "sticks", "price_each": "price_per_stick", "price_total": "price_total",
        "currency": "currency", "bought_on": "received_on", "into_humidor_on": "into_humidor_on",
        "store": "store", "humidor": "humidor", "shelf": "shelf", "box_code": "box_code",
        "box_date": "box_date", "aging_goal": "aging_goal", "aging_goal_unit": "aging_goal_unit",
        "smoke_by": "smoke_by", "smoke_window": "smoke_window", "smoke_window_unit": "smoke_window_unit",
        "notes": "notes",
    }
    assert sorted(b["name"] for b in preview["boxes"]) == ["Cabinet", "Desk"]
    reply = await _call(ws, type="vitola/import/csv_commit", session=session, **_choices(preview))
    assert reply["success"], reply
    counts = reply["result"]["counts"]
    assert (counts["humidors"], counts["cigars"], counts["purchases"], counts["sticks"]) == (2, 2, 2, 7)
    data = manager.data
    assert sorted((h["quantity"], h["shelf"]) for h in data["holdings"].values()) == sorted(before["stock"])
    padron = next(c for c in data["cigars"].values() if c["brand"] == "Padrón")
    assert (padron["vitola_name"], padron["shape"], padron["length_mm"], padron["strength"]) == ("Exclusivo", "robusto", 127, "full")
    bought = next(p for p in data["purchases"].values() if p["cigar_id"] == padron["id"])
    assert (bought["price_total"], bought["currency"], bought["aging_goal"], bought["aging_goal_unit"]) == (60, "EUR", 3, "weeks")
    # A window comes back as the window (not the date it works out to); a date as the date.
    assert (bought["smoke_by"], bought["smoke_window"], bought["smoke_window_unit"]) == (None, 2, "years")
    other = next(p for p in data["purchases"].values() if p["cigar_id"] != padron["id"])
    assert (other["smoke_by"], other["smoke_window"]) == ("2031-06-30", None)
    assert next(h for h in data["humidors"].values() if h["name"] == "Cabinet")["shelves"] == ["Top"]

    ws, session = await _upload(hass, hass_client, hass_ws_client, journal)
    preview = (await _call(ws, type="vitola/import/csv_preview", session=session))["result"]
    assert preview["options"]["kind"] == "journal"
    mapping = {f: preview["headers"][c] for f, c in preview["mapping"].items() if c is not None}
    assert mapping == {
        "brand": "brand", "line": "line", "vitola_name": "vitola_name", "smoked_at": "smoked_at",
        "score": "score", "score_scale": "score_scale", "notes": "summary", "duration": "duration_min",
        "drink": "pairing_drink", "drink_kind": "pairing_kind", "place": "place", "would_buy_again": "would_buy_again",
        "favorite": "favorite", "first_third": "first_third", "second_third": "second_third",
        "final_third": "final_third",
    }
    # The journal's cigars are the ones the stock import just made.
    assert all(c["match"] for c in preview["cigars"])
    reply = await _call(ws, type="vitola/import/csv_commit", session=session, **_choices(preview))
    assert reply["success"], reply
    assert reply["result"]["counts"]["reviews"] == 2 and reply["result"]["counts"]["cigars"] == 0
    assert sorted(r["score"] for r in data["reviews"].values()) == before["reviews"]
    assert any(r["summary"] == 'Cocoa, "great"' and r["duration_min"] == 80 for r in data["reviews"].values())
    assert manager.check_stock() == []
    await hass.async_block_till_done()


async def test_preview_with_mapping(hass: HomeAssistant, hass_client, hass_ws_client, manager) -> None:
    """The panel sends its own mapping and options; the preview follows them."""
    ws, session = await _upload(hass, hass_client, hass_ws_client, INCHES.encode())
    preview = (await _call(ws, type="vitola/import/csv_preview", session=session))["result"]
    mapping = preview["mapping"] | {"length": None}
    reply = await _call(ws, type="vitola/import/csv_preview", session=session, mapping=mapping,
                        options={"kind": "stock", "length_unit": "mm"})
    assert reply["success"], reply
    assert reply["result"]["mapping"]["length"] is None
    assert reply["result"]["options"]["length_unit"] == "mm"


def test_cigarino_template_headings() -> None:
    """Cigarino's blank inventory template (cigarino.app/cigar-inventory, not an app export)
    maps with the generic guesses; there is no preset (SPEC §8a)."""
    headers = "Name,Brand,Vitola,Length (in),Ring gauge,Wrapper,Country,Quantity,Purchase date,Date added,Location,Notes"
    sheet = csvsheet.read_sheet(f"{headers}\nX Y,Testbrand,Robusto,5,50,Habano,Nicaragua,3,2025-01-02,,Cabinet,\n".encode())
    mapping = csvsheet.guess_mapping(sheet.headers, csvsheet.guess_kind(sheet.headers))
    named = {f: sheet.headers[c] for f, c in mapping.items() if c is not None}
    assert named == {
        "name": "Name", "brand": "Brand", "vitola_name": "Vitola", "length": "Length (in)", "ring": "Ring gauge",
        "wrapper": "Wrapper", "country": "Country", "quantity": "Quantity", "bought_on": "Purchase date",
        "humidor": "Location", "notes": "Notes",
    }
    assert csvsheet.guess_length_unit(sheet.headers, mapping) == "in"


def test_swedish_glossary_headings() -> None:
    """The maintainer's Swedish words (SPEC §6c), and the older ones, guess the right fields."""
    stock = csvsheet.guess_mapping(
        ["Märke", "Serie", "Vitolanamn", "Format", "Ringmått", "Täckblad", "Ursprungsland", "Styrka",
         "Antal", "Butik", "Hylla", "Lagringsmål", "Enhet för lagringsmål"], "stock")
    assert all(stock[f] is not None for f in (
        "brand", "line", "vitola_name", "shape", "ring", "wrapper", "country", "strength", "quantity",
        "store", "shelf", "aging_goal", "aging_goal_unit"))
    assert csvsheet.guess_mapping(["Märke", "Vilomål"], "stock")["aging_goal"] == 1
    journal = csvsheet.guess_mapping(["Märke", "Rökt den", "Betyg", "Omdöme", "Dryck till", "Plats"], "journal")
    assert [journal[f] for f in ("brand", "smoked_at", "score", "notes", "drink", "place")] == [0, 1, 2, 3, 4, 5]
    assert csvsheet.guess_mapping(["Märke", "Recension"], "journal")["notes"] == 1


def test_smoke_by_columns() -> None:
    sheet = csvsheet.read_sheet(
        b"Brand,Sticks,Smoke by,Smoke within,Smoke within unit\n"
        b"A,1,2030-05-01,,\n"
        b"B,1,2030-05-01,18,m\n"
        b"C,1,,3,\n"
        b"D,1,soon,0,\n"
        b"E,1,,2,fortnights\n"
    )
    mapping = csvsheet.guess_mapping(sheet.headers, "stock")
    assert (mapping["smoke_by"], mapping["smoke_window"], mapping["smoke_window_unit"]) == (2, 3, 4)
    options = csvsheet.Options(kind="stock", date_order="ymd")
    rows = [csvsheet.parse_row(n, c, mapping, options) for n, c in sheet.rows]
    got = [(r.values["smoke_by"], r.values["smoke_window"], r.values["smoke_window_unit"]) for r in rows]
    assert got == [
        ("2030-05-01", None, "years"),
        (None, 18, "months"),  # the window wins over the date beside it
        (None, 3, "years"),
        (None, None, "years"),
        (None, 2, "years"),
    ]
    assert {d["field"] for d in rows[3].dropped} == {"smoke_by", "smoke_window"}
    assert [d["field"] for d in rows[4].dropped] == ["smoke_window_unit"]


def test_published_rating_column() -> None:
    """A published rating column (SPEC §9m): whole numbers 0-100, anything else dropped."""
    raw = (
        "Brand,Line,Qty,CA rating\n"
        "Testbrand,One,2,92\n"
        "Testbrand,Two,1,91.5\n"
        "Testbrand,Three,1,120\n"
        "Testbrand,Four,1,\n"
    )
    sheet = csvsheet.read_sheet(raw.encode())
    mapping = csvsheet.guess_mapping(sheet.headers, "stock")
    assert mapping["published_rating"] == 3
    options = csvsheet.resolve_options(sheet, mapping, {})
    rows = [csvsheet.parse_row(n, c, mapping, options) for n, c in sheet.rows]
    assert [r.values["published_rating"] for r in rows] == [92, None, None, None]
    assert [d["field"] for d in rows[1].dropped] == ["published_rating"]
    assert [d["field"] for d in rows[2].dropped] == ["published_rating"]
    assert rows[3].dropped == []


async def test_published_rating_fills_and_exports(hass: HomeAssistant, hass_client, hass_ws_client, manager) -> None:
    """A CSV score is added to the cigar's history unless it has that score (SPEC §9m); undo takes it out."""
    mine = manager.create("cigars", {"brand": "Testbrand", "line": "One"})
    had = manager.create("cigars", {"brand": "Testbrand", "line": "Had", "published_ratings": [
        {"score": 90, "source": "Cigar Aficionado", "year": 2024},
    ]})
    raw = (
        "Brand,Line,Qty,Published rating\nTestbrand,One,2,92\nTestbrand,New,1,88\n"
        "Testbrand,Had,1,90\nTestbrand,Had,1,86\nTestbrand,Had,1,86\n"
    )
    ws, session = await _upload(hass, hass_client, hass_ws_client, raw.encode())
    preview = (await _call(ws, type="vitola/import/csv_preview", session=session))["result"]
    reply = await _call(ws, type="vitola/import/csv_commit", session=session, **_choices(preview))
    assert reply["success"], reply
    assert manager.data["cigars"][mine["id"]]["published_ratings"] == [{"score": 92, "source": "", "year": None}]
    assert manager.data["cigars"][mine["id"]]["published_rating"] == 92
    new = next(c for c in manager.data["cigars"].values() if c["line"] == "New")
    assert (new["published_rating"], new["published_rating_source"]) == (88, "")
    assert new["published_ratings"] == [{"score": 88, "source": "", "year": None}]
    # 90 is there already; 86 is added once; an entry without a year is older, so 90 · 2024 stays the latest.
    assert [r["score"] for r in manager.data["cigars"][had["id"]]["published_ratings"]] == [90, 86]
    assert manager.data["cigars"][had["id"]]["published_rating"] == 90
    manager.update("cigars", mine["id"], {"published_ratings": [{"score": 92, "source": "Cigar Aficionado", "year": 2025}]})
    text = export.stock_csv(manager).decode("utf-8-sig")
    header, *lines = text.splitlines()
    cols = header.split(",")
    row = dict(zip(cols, next(line for line in lines if ",One," in line).split(",")))
    assert (row["published_rating"], row["published_rating_source"], row["published_rating_year"]) == (
        "92", "Cigar Aficionado", "2025",
    )
    # Undo takes out the scores it added; one the user has changed since stays.
    assert (await _call(ws, type="vitola/import/undo", import_id=reply["result"]["id"]))["success"]
    assert manager.data["cigars"][had["id"]]["published_ratings"] == [{"score": 90, "source": "Cigar Aficionado", "year": 2024}]
    assert manager.data["cigars"][had["id"]]["published_rating"] == 90
    assert manager.data["cigars"][mine["id"]]["published_ratings"] == [
        {"score": 92, "source": "Cigar Aficionado", "year": 2025},
    ]
    await hass.async_block_till_done()
