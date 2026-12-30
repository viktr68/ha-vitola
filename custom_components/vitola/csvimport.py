"""Import a CSV file from a spreadsheet or another app (SPEC §8a).

Same staging folder, upload view, all-or-nothing write and undo as the My Humidor
import (`importer.py`). The difference is the mapping: the preview guesses which
column is which Vitola field, the user corrects it, and every preview and the
commit read the file again with the mapping and options the panel sends.
"""

from __future__ import annotations

from datetime import datetime
from pathlib import Path
from typing import Any

from homeassistant.core import HomeAssistant
from homeassistant.util import dt as dt_util

from . import aging, csvsheet, drinks, myhumidor, published
from .importer import (
    _Plan,
    _stamp,
    _staged_files,
    remove_session,
    staging_dir,
    write_plan,
)
from .manager import VitolaError, VitolaManager, _new_id, _validate
from .messages import Items
from .models import CREATE_SCHEMAS, FIELDS_BY_COLLECTION, PURCHASE_MANAGED, defaults, empty_thirds
from .pairings import drink_key, guess

SOURCE_CSV = "csv"
# Fields a CSV import may fill on an existing cigar, and only when empty.
CIGAR_FILLS = ("shape", "length_mm", "ring_gauge", "strength", "wrapper", "country_of_origin")


def _read(folder: Path) -> csvsheet.Sheet:
    files = [p for p in _staged_files(folder) if p.suffix.lower() in (".csv", ".txt", ".tsv")]
    if len(files) != 1:
        raise VitolaError("invalid", "csv_one_file")
    if files[0].stat().st_size > csvsheet.MAX_BYTES:
        raise VitolaError("invalid", "csv_too_big", mb=csvsheet.MAX_BYTES // (1024 * 1024))
    try:
        return csvsheet.read_sheet(files[0].read_bytes())
    except csvsheet.SheetError as err:
        raise VitolaError("invalid", err.key, **err.params) from err


def _mapping(sheet: csvsheet.Sheet, kind: str, given: dict[str, Any] | None) -> dict[str, int | None]:
    """The user's mapping, or the guess. Columns outside the file count as unmapped."""
    if given is None:
        return csvsheet.guess_mapping(sheet.headers, kind)
    out: dict[str, int | None] = {}
    for name in csvsheet.fields_for(kind):
        column = given.get(name)
        out[name] = column if isinstance(column, int) and 0 <= column < len(sheet.headers) else None
    return out


def parse(sheet: csvsheet.Sheet, mapping: dict[str, Any] | None, options: dict[str, Any]):
    kind = options.get("kind") if options.get("kind") in csvsheet.KINDS else csvsheet.guess_kind(sheet.headers)
    used = _mapping(sheet, kind, mapping)
    given = dict(options)
    if mapping is None and given.get("length_unit") in (None, "auto"):
        given["length_unit"] = csvsheet.guess_length_unit(sheet.headers, used)
    resolved = csvsheet.resolve_options(sheet, used, given | {"kind": kind})
    rows = [csvsheet.parse_row(line, cells, used, resolved) for line, cells in sheet.rows]
    return used, resolved, rows


def _local_iso(day: str, at: str | None) -> str:
    """A day and time in HA's time zone -> ISO. A day with no time is noon."""
    naive = datetime.fromisoformat(f"{day}T{at or '12:00'}")
    return naive.replace(tzinfo=dt_util.get_default_time_zone()).isoformat()


def _cigar_index(manager: VitolaManager) -> tuple[dict[str, str], dict[str, list[str]]]:
    """brand|line|vitola -> id, and brand|line -> ids, for existing cigars."""
    exact: dict[str, str] = {}
    loose: dict[str, list[str]] = {}
    for cigar in manager.data["cigars"].values():
        exact.setdefault(csvsheet.cigar_key(cigar), cigar["id"])
        loose.setdefault(csvsheet.cigar_key({**cigar, "vitola_name": ""}), []).append(cigar["id"])
    return exact, loose


def _match_cigar(key: str, exact: dict[str, str], loose: dict[str, list[str]]) -> str | None:
    if key in exact:
        return exact[key]
    # The file has no vitola name: the one cigar of that brand and line, if only one.
    if key.endswith("|"):
        ids = loose.get(key, [])
        return ids[0] if len(ids) == 1 else None
    return None


def _by_name(manager: VitolaManager, collection: str) -> dict[str, str]:
    return {myhumidor.name_key(r["name"]): r["id"] for r in manager.data[collection].values()}


def build_preview(
    manager: VitolaManager, sheet: csvsheet.Sheet, mapping: dict[str, Any] | None, options: dict[str, Any]
) -> dict[str, Any]:
    used, resolved, rows = parse(sheet, mapping, options)
    exact, loose = _cigar_index(manager)
    humidors = _by_name(manager, "humidors")
    stores = _by_name(manager, "stores")
    places = _by_name(manager, "places")

    cigars: dict[str, dict[str, Any]] = {}
    boxes: dict[str, dict[str, Any]] = {}
    new_stores: dict[str, str] = {}
    new_places: dict[str, str] = {}
    out_rows = []
    for row in rows:
        v = row.values
        key = csvsheet.cigar_key(v)
        if v["brand"]:
            entry = cigars.get(key)
            if entry is None:
                entry = cigars[key] = {
                    "key": key,
                    "name": " ".join(p for p in (v["brand"], v["line"], v["vitola_name"]) if p),
                    "brand": v["brand"],
                    "line": v["line"],
                    "vitola_name": v["vitola_name"],
                    "match": _match_cigar(key, exact, loose),
                    "shape": None, "length_mm": None, "ring_gauge": None,
                    "strength": None, "wrapper": "", "country": "", "published_rating": None,
                }
            for name in ("shape", "length_mm", "ring_gauge", "strength", "wrapper", "country", "published_rating"):
                if not entry[name] and v.get(name):
                    entry[name] = v[name]
        out = {"key": row.key, "line": row.line, "cigar": key if v["brand"] else None,
               "errors": row.errors, "dropped": row.dropped}
        if resolved.kind == "stock":
            box = myhumidor.name_key(v["humidor"])
            if box not in boxes:
                boxes[box] = {"key": box, "name": v["humidor"], "match": humidors.get(box) if box else None,
                              "shelves": []}
            if v["shelf"] and v["shelf"] not in boxes[box]["shelves"]:
                boxes[box]["shelves"].append(v["shelf"])
            if v["store"] and myhumidor.name_key(v["store"]) not in stores:
                new_stores.setdefault(myhumidor.name_key(v["store"]), v["store"])
            out |= {k: v[k] for k in (
                "quantity", "price_total", "currency", "bought_on", "into_humidor_on", "store", "shelf",
                "box_code", "box_date", "aging_goal", "aging_goal_unit",
                "smoke_by", "smoke_window", "smoke_window_unit", "notes")}
            out["box"] = box
        else:
            if v["place"] and myhumidor.name_key(v["place"]) not in places:
                new_places.setdefault(myhumidor.name_key(v["place"]), v["place"])
            out |= {k: v[k] for k in (
                "smoked_on", "score", "duration_min", "place", "notes", "drink", "drink_kind",
                "would_buy_again", "favorite")}
            out["smoked_at"] = _local_iso(v["smoked_on"], v["smoked_time"]) if v["smoked_on"] else None
        out_rows.append(out)

    return {
        "source": SOURCE_CSV,
        "headers": sheet.headers,
        "sample": [cells for _, cells in sheet.rows[:3]],
        "delimiter": sheet.delimiter,
        "encoding": sheet.encoding,
        "fields": list(csvsheet.fields_for(resolved.kind)),
        "mapping": used,
        "options": {
            "kind": resolved.kind,
            "decimal": resolved.decimal,
            "date_order": resolved.date_order,
            "length_unit": resolved.length_unit,
            "score_scale": resolved.score_scale,
            "goal_unit": resolved.goal_unit,
        },
        "cigars": list(cigars.values()),
        "boxes": list(boxes.values()),
        "new_stores": sorted(new_stores.values()),
        "new_places": sorted(new_places.values()),
        "rows": out_rows,
    }


async def async_preview(
    hass: HomeAssistant, manager: VitolaManager, session: str, mapping: dict[str, Any] | None, options: dict[str, Any]
) -> dict[str, Any]:
    sheet = await hass.async_add_executor_job(_read, staging_dir(manager, session))
    return build_preview(manager, sheet, mapping, options)


# ----- commit ---------------------------------------------------------------------


def _build(
    manager: VitolaManager,
    sheet: csvsheet.Sheet,
    choices: dict[str, Any],
    import_id: str,
    user_id: str | None,
) -> _Plan:
    """Check the choices and make every record in memory. Writes nothing."""
    used, resolved, rows = parse(sheet, choices.get("mapping"), choices.get("options") or {})
    by_key = {r.key: r for r in rows}
    ticked = list(dict.fromkeys(choices.get("rows") or []))
    if unknown := [k for k in ticked if k not in by_key]:
        raise VitolaError("invalid", "import_unknown_rows", rows=Items(unknown, ", "))
    if not ticked:
        raise VitolaError("invalid", "import_nothing_ticked")
    chosen = [by_key[k] for k in ticked]
    for row in chosen:
        if row.errors:
            raise VitolaError("invalid", "csv_row_not_importable", line=row.line)

    plan = _Plan()
    data = manager.data
    currency = choices.get("currency") or manager.hass.config.currency

    def fill(collection: str, record: dict[str, Any], name: str, value: Any) -> None:
        if value in (None, "", []) or record.get(name) not in (None, "", []):
            return
        if any(f["id"] == record["id"] and f["field"] == name for f in plan.fills):
            return
        plan.fills.append({"collection": collection, "id": record["id"], "field": name, "value": value})

    def add_rating(cigar: dict[str, Any], score: int | None) -> None:
        """A score the cigar doesn't have yet goes into its history (SPEC §9m)."""
        if score is None:
            return
        pending = next((f for f in plan.fills if f["id"] == cigar["id"] and f["field"] == "published_ratings"), None)
        have = [*cigar.get("published_ratings", []), *(pending["value"] if pending else [])]
        if published.add(have, score) is have:
            return
        entry = {"score": score, "source": "", "year": None}
        if pending:
            pending["value"].append(entry)
        else:
            plan.fills.append({"collection": "cigars", "id": cigar["id"], "field": "published_ratings", "value": [entry]})

    def row_error(row: csvsheet.Row, err: VitolaError) -> VitolaError:
        return VitolaError("invalid", "row_error", row=str(row.line), error=err.as_message())

    # Cigars: reuse the chosen one (filling blanks) or make a new one.
    cigar_for_key: dict[str, str] = {}
    cigar_choices = choices.get("cigars") or {}
    for row in chosen:
        key = csvsheet.cigar_key(row.values)
        v = row.values
        found = {
            "shape": v["shape"] if v["shape"] != "other" else None,
            "length_mm": v["length_mm"], "ring_gauge": v["ring_gauge"], "strength": v["strength"],
            "wrapper": v["wrapper"], "country_of_origin": v["country"],
            "published_rating": v.get("published_rating"),
        }
        if key in cigar_for_key:
            cigar_id = cigar_for_key[key]
            record = next((c for c in plan.cigars if c["id"] == cigar_id), None)
            if record is not None:
                for name, value in found.items():
                    if name in CIGAR_FILLS and record.get(name) in (None, "") and value not in (None, ""):
                        record[name] = value
                if found["published_rating"] is not None:
                    record["published_ratings"] = published.add(record["published_ratings"], found["published_rating"])
                    published.derive(record)
            else:
                for name in CIGAR_FILLS:
                    fill("cigars", data["cigars"][cigar_id], name, found.get(name))
                add_rating(data["cigars"][cigar_id], found["published_rating"])
            continue
        choice = cigar_choices.get(key)
        if choice is None:
            raise VitolaError("invalid", "import_say_cigar", key=v["brand"])
        if choice.get("cigar_id"):
            cigar = manager.get("cigars", choice["cigar_id"])
            cigar_for_key[key] = cigar["id"]
            for name in CIGAR_FILLS:
                fill("cigars", cigar, name, found.get(name))
            add_rating(cigar, found["published_rating"])
            continue
        brand = str(choice.get("brand") if choice.get("brand") is not None else v["brand"]).strip()
        if not brand:
            raise VitolaError("invalid", "import_needs_brand", key=v["brand"] or str(row.line))
        values = {
            "brand": brand,
            "line": choice.get("line") if choice.get("line") is not None else v["line"],
            "vitola_name": choice.get("vitola_name") if choice.get("vitola_name") is not None else v["vitola_name"],
            "shape": choice.get("shape", v["shape"]),
            **{k: found[k] for k in ("length_mm", "ring_gauge", "strength", "wrapper", "country_of_origin")},
            "published_ratings": published.add([], found["published_rating"])
            if found["published_rating"] is not None else [],
        }
        try:
            clean = _validate(CREATE_SCHEMAS["cigars"], values)
        except VitolaError as err:
            raise row_error(row, err) from err
        record = _stamp(defaults(FIELDS_BY_COLLECTION["cigars"]) | clean, user_id, import_id)
        published.derive(record)
        plan.cigars.append(record)
        cigar_for_key[key] = record["id"]

    def named(collection: str, plan_list: list[dict[str, Any]], name: str, extra: dict[str, Any]) -> str | None:
        """An existing record by name, else a new one (one per name)."""
        if not name:
            return None
        key = myhumidor.name_key(name)
        for record in [*data[collection].values(), *plan_list]:
            if myhumidor.name_key(record["name"]) == key:
                return record["id"]
        clean = _validate(CREATE_SCHEMAS[collection], {"name": name} | extra)
        record = _stamp(defaults(FIELDS_BY_COLLECTION[collection]) | clean, user_id, import_id)
        plan_list.append(record)
        return record["id"]

    if resolved.kind == "stock":
        _stock(manager, plan, chosen, choices, cigar_for_key, named, currency, row_error, import_id, user_id)
    else:
        _journal(plan, chosen, cigar_for_key, named, row_error, user_id, import_id)
        _drinks(manager, plan, chosen, fill, user_id, import_id)
    return plan


def _stock(manager, plan, chosen, choices, cigar_for_key, named, currency, row_error, import_id, user_id) -> None:
    data = manager.data
    box_choices = choices.get("boxes") or {}
    humidor_for_box: dict[str, dict[str, Any]] = {}
    for row in chosen:
        box = myhumidor.name_key(row.values["humidor"])
        if box in humidor_for_box:
            continue
        choice = box_choices.get(box)
        if choice is None:
            raise VitolaError("invalid", "import_say_box", box=row.values["humidor"] or "—")
        if choice.get("humidor_id"):
            humidor = manager.get("humidors", choice["humidor_id"])
            manager._check_shelf(humidor, choice.get("shelf"))  # noqa: SLF001
            humidor_for_box[box] = {"humidor": humidor, "shelf": choice.get("shelf") or None}
            continue
        if choice.get("shelf"):
            raise VitolaError("invalid", "import_new_humidor_shelves")
        name = str(choice.get("name") or row.values["humidor"]).strip()
        # A new humidor gets the shelves the file names for it.
        shelves = list(dict.fromkeys(
            r.values["shelf"] for r in chosen
            if myhumidor.name_key(r.values["humidor"]) == box and r.values["shelf"]
        ))
        values = _validate(CREATE_SCHEMAS["humidors"], {"name": name, "shelves": shelves})
        record = _stamp(defaults(FIELDS_BY_COLLECTION["humidors"]) | values, user_id, import_id)
        plan.humidors.append(record)
        humidor_for_box[box] = {"humidor": record, "shelf": None}

    for row in chosen:
        v = row.values
        target = humidor_for_box[myhumidor.name_key(v["humidor"])]
        humidor = target["humidor"]
        # The row's own shelf when the humidor has one by that name, else the one picked.
        shelf = next(
            (s for s in humidor["shelves"] if v["shelf"] and myhumidor.name_key(s) == myhumidor.name_key(v["shelf"])),
            target["shelf"],
        )
        try:
            store_id = named("stores", plan.stores, v["store"], {})
            values = {
                "cigar_id": cigar_for_key[csvsheet.cigar_key(v)],
                "store_id": store_id,
                "packaging": "single",
                "quantity": v["quantity"],
                "price_total": v["price_total"],
                "currency": (v["currency"] or currency) if v["price_total"] is not None else None,
                "received_on": v["bought_on"],
                "into_humidor_on": v["into_humidor_on"],
                "box_code": v["box_code"],
                "box_date": v["box_date"],
                "notes": v["notes"],
                "aging_goal": v["aging_goal"],
                "aging_goal_unit": v["aging_goal_unit"],
                "smoke_by": v["smoke_by"],
                "smoke_window": v["smoke_window"],
                "smoke_window_unit": v["smoke_window_unit"],
            }
            clean = _validate(CREATE_SCHEMAS["purchases"], values)
        except VitolaError as err:
            raise row_error(row, err) from err
        purchase = defaults(FIELDS_BY_COLLECTION["purchases"]) | clean
        purchase |= {k: (list(x) if isinstance(x, list) else x) for k, x in PURCHASE_MANAGED.items()}
        # A goal already reached in the file is not news: no event for it later.
        _stamp(purchase, user_id, import_id)
        purchase["ready_notified"] = aging.is_ready(purchase, manager.today())
        purchase["closing_notified"] = aging.is_closing(purchase, manager.today())
        plan.purchases.append(purchase)
        plan.holdings.append(
            {
                "id": _new_id(),
                "purchase_id": purchase["id"],
                "humidor_id": humidor["id"],
                "shelf": shelf,
                "compartment": None,
                "quantity": v["quantity"],
            }
        )


def _journal(plan, chosen, cigar_for_key, named, row_error, user_id, import_id) -> None:
    for row in chosen:
        v = row.values
        thirds = empty_thirds()
        for third, name in (("first", "first_third"), ("second", "second_third"), ("final", "final_third")):
            thirds[third]["notes"] = v[name]
        try:
            place_id = named("places", plan.places, v["place"], {"setting": "indoor"})
            values = {
                "cigar_id": cigar_for_key[csvsheet.cigar_key(v)],
                "started_at": _local_iso(v["smoked_on"], v["smoked_time"]) if v["smoked_on"] else None,
                "duration_min": v["duration_min"],
                "place_id": place_id,
                "score": v["score"],
                "summary": v["notes"],
                "pairing_drink": v["drink"],
                "would_buy_again": v["would_buy_again"],
                "favorite": v["favorite"],
                "thirds": thirds,
                "conditions": {},
            }
            clean = _validate(CREATE_SCHEMAS["reviews"], values)
        except VitolaError as err:
            raise row_error(row, err) from err
        review = _stamp(defaults(FIELDS_BY_COLLECTION["reviews"]) | clean, user_id, import_id)
        review["smoked_by"] = user_id
        plan.reviews.append(review)


def _drinks(manager, plan, chosen, fill, user_id, import_id) -> None:
    """Each drink's record (SPEC §13.3): a new name gets the file's kind, else the guessed one; a
    remembered drink takes the file's kind only when it has none."""
    made: dict[str, dict[str, Any]] = {}
    for row in chosen:
        name, kind = row.values["drink"], row.values["drink_kind"]
        if not name:
            continue
        key = drink_key(name)
        if key in made:
            made[key]["kind"] = made[key]["kind"] or kind
        elif existing := drinks.find(manager, name):
            fill("drinks", existing, "kind", kind)
        else:
            made[key] = _stamp(drinks.new_record(name, kind), user_id, import_id)
    for record in made.values():
        record["kind"] = record["kind"] or guess(record["name"])
    plan.drinks.extend(made.values())


async def async_commit(
    hass: HomeAssistant, manager: VitolaManager, session: str, choices: dict[str, Any], user_id: str | None
) -> dict[str, Any]:
    """Write the import, all or nothing."""
    sheet = await hass.async_add_executor_job(_read, staging_dir(manager, session))
    import_id = _new_id()
    plan = _build(manager, sheet, choices, import_id, user_id)
    entry = write_plan(manager, plan, import_id, user_id, SOURCE_CSV, None, 0)
    await hass.async_add_executor_job(remove_session, manager, session)
    return entry
