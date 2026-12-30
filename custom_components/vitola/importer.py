"""Import from another app, and undo an import (SPEC §8a).

The flow, driven by the panel:

1. `vitola/import/start` opens a staging folder (/config/vitola/import/<id>).
2. The browser sends the backup files there in pieces (`ImportUploadView`;
   HA refuses requests over 16 MB, and a backup with photos is larger).
3. `vitola/import/preview` reads the files and proposes what to make: one
   entry per box, cigar name, stock row and smoke. Nothing is written.
4. `vitola/import/commit` takes the user's choices and writes everything at
   once, or nothing. Existing records are never overwritten: on a humidor or
   cigar that already exists, only empty fields are filled.
5. `vitola/import/undo` removes what an import made, unless it has been used.
"""

from __future__ import annotations

from copy import deepcopy
from dataclasses import dataclass, field
from datetime import timedelta
from http import HTTPStatus
from pathlib import Path
import re
import shutil
import time
from typing import Any
import uuid

from aiohttp import web

from homeassistant.components.http import KEY_HASS, KEY_HASS_USER, HomeAssistantView
from homeassistant.core import HomeAssistant
from homeassistant.util import dt as dt_util

from . import access, aging, calibration, drinks, myhumidor, pauses, published
from .manager import Change, VitolaError, VitolaManager, _new_id, _now, _validate, cant_undo
from .messages import NOT_LOADED, Items, Msg, error_body
from .models import (
    CREATE_SCHEMAS,
    FIELDS_BY_COLLECTION,
    PURCHASE_MANAGED,
    defaults,
    empty_thirds,
)
from .photos import PhotoError, Processed, process_upload, remove_photo_files

UPLOAD_URL = "/api/vitola/import/{session}"
SOURCE_MY_HUMIDOR = "my_humidor"
STAGING_MAX_BYTES = 1024 * 1024 * 1024  # 1 GB per import
STAGING_MAX_AGE = timedelta(days=1)
_SESSION = re.compile(r"^[0-9a-f]{32}$")
_FILE_NAME = re.compile(r"^[A-Za-z0-9._ ()-]{1,200}$")

# Fields an import may fill on an existing record, and only when empty.
HUMIDOR_FILLS = ("capacity",)
CIGAR_FILLS = ("vitola_name", "shape", "length_mm", "ring_gauge", "strength")


def staging_root(manager: VitolaManager) -> Path:
    return manager.photo_dir.parent / "import"


def staging_dir(manager: VitolaManager, session: str) -> Path:
    if not _SESSION.match(session or ""):
        raise VitolaError("invalid", "import_unknown")
    return staging_root(manager) / session


def start_session(manager: VitolaManager) -> str:
    """Make an empty staging folder. Runs in the executor."""
    session = uuid.uuid4().hex
    staging_dir(manager, session).mkdir(parents=True)
    return session


def remove_session(manager: VitolaManager, session: str) -> None:
    """Delete a staging folder. Runs in the executor."""
    shutil.rmtree(staging_dir(manager, session), ignore_errors=True)


def remove_old_sessions(root: Path) -> None:
    """Delete staging folders left over from imports that never finished."""
    if not root.is_dir():
        return
    cutoff = time.time() - STAGING_MAX_AGE.total_seconds()
    for folder in root.iterdir():
        if folder.is_dir() and folder.stat().st_mtime < cutoff:
            shutil.rmtree(folder, ignore_errors=True)


def _staged_files(folder: Path) -> list[Path]:
    if not folder.is_dir():
        raise VitolaError("invalid", "import_expired")
    files = sorted(p for p in folder.iterdir() if p.is_file())
    if not files:
        raise VitolaError("invalid", "import_no_files")
    return files


def _read(folder: Path) -> tuple[list[Path], myhumidor.Backup]:
    files = _staged_files(folder)
    try:
        return files, myhumidor.read_backup(files)
    except myhumidor.BackupError as err:
        raise VitolaError.of("invalid", err.message) from err


class ImportUploadView(HomeAssistantView):
    """POST raw bytes of one file, piece by piece: ?name=<file>&offset=<bytes so far>."""

    url = UPLOAD_URL
    name = "api:vitola:import"
    requires_auth = True

    async def post(self, request: web.Request, session: str) -> web.Response:
        hass = request.app[KEY_HASS]
        entries = hass.config_entries.async_loaded_entries("vitola")
        if not entries:
            return web.json_response(error_body(NOT_LOADED), status=HTTPStatus.SERVICE_UNAVAILABLE)
        manager: VitolaManager = entries[0].runtime_data.manager
        if access.is_read_only(manager, request.get(KEY_HASS_USER)):
            # Imports and restores change what the household shares (SPEC §3a).
            return web.json_response(error_body(Msg("read_only")), status=HTTPStatus.FORBIDDEN)
        name = request.query.get("name", "")
        try:
            folder = staging_dir(manager, session)
            offset = int(request.query.get("offset", "0"))
        except (VitolaError, ValueError):
            return web.json_response(error_body(Msg("import_unknown")), status=HTTPStatus.NOT_FOUND)
        if not _FILE_NAME.match(name) or name.startswith("."):
            return web.json_response(error_body(Msg("upload_bad_name")), status=HTTPStatus.BAD_REQUEST)
        body = await request.read()

        def write() -> int:
            if not folder.is_dir():
                raise FileNotFoundError
            used = sum(p.stat().st_size for p in folder.iterdir() if p.is_file())
            if used + len(body) > STAGING_MAX_BYTES:
                raise OverflowError
            path = folder / name
            size = path.stat().st_size if path.exists() else 0
            if offset != size:
                raise ValueError(size)
            with path.open("ab") as handle:
                handle.write(body)
            return size + len(body)

        try:
            size = await hass.async_add_executor_job(write)
        except FileNotFoundError:
            return web.json_response(error_body(Msg("import_expired")), status=HTTPStatus.NOT_FOUND)
        except OverflowError:
            return web.json_response(error_body(Msg("upload_too_large")), status=HTTPStatus.REQUEST_ENTITY_TOO_LARGE)
        except ValueError as err:
            return web.json_response(
                error_body(Msg("upload_out_of_order")) | {"size": err.args[0]}, status=HTTPStatus.CONFLICT
            )
        return web.json_response({"size": size})


# ----- preview ---------------------------------------------------------------------


def _local_date(iso: str | None) -> str | None:
    if not iso:
        return None
    parsed = dt_util.parse_datetime(iso)
    return dt_util.as_local(parsed).date().isoformat() if parsed else None


def _score(overall: float | None) -> float | None:
    """My Humidor rates 1-5; Vitola keeps 0-100."""
    if overall is None:
        return None
    return round(min(max(overall, 0), 5) * 20, 1)


def _cigar_index(manager: VitolaManager) -> dict[str, str]:
    """name key -> cigar id, for every way an existing cigar may be written."""
    index: dict[str, str] = {}
    for cigar in manager.data["cigars"].values():
        for text in (
            manager.cigar_label(cigar["id"]),
            f"{cigar['brand']} {cigar['line']}",
        ):
            index.setdefault(myhumidor.name_key(text), cigar["id"])
    return index


def build_preview(manager: VitolaManager, backup: myhumidor.Backup) -> dict[str, Any]:
    """What the import would make, with guesses the user can change."""
    humidors_by_name = {
        myhumidor.name_key(h["name"]): h["id"] for h in manager.data["humidors"].values()
    }
    known = _cigar_index(manager)
    brands = sorted({c["brand"] for c in manager.data["cigars"].values()})

    cigars: dict[str, dict[str, Any]] = {}
    for row in [*backup.stock, *backup.smokes]:
        key = myhumidor.name_key(row.name)
        entry = cigars.get(key)
        if entry is None:
            brand, line = myhumidor.split_name(row.name, brands)
            entry = cigars[key] = {
                "key": key,
                "name": row.name,
                "brand": brand,
                "line": line,
                "match": known.get(key),
                **myhumidor.shape_of(row.shape_text),
                "strength": row.strength,
                "has_photo": False,
            }
        elif not entry["shape"] and row.shape_text:
            entry |= myhumidor.shape_of(row.shape_text)
        entry["strength"] = entry["strength"] or row.strength
        if isinstance(row, myhumidor.StockRow) and row.photo:
            entry["has_photo"] = True

    return {
        "source": SOURCE_MY_HUMIDOR,
        "boxes": [
            {
                "key": box.key,
                "name": box.name,
                "size": box.size,
                "match": humidors_by_name.get(myhumidor.name_key(box.name)),
            }
            for box in backup.boxes
        ],
        "cigars": list(cigars.values()),
        "stock": [
            {
                "key": row.key,
                "cigar": myhumidor.name_key(row.name),
                "name": row.name,
                "quantity": row.quantity,
                "added_on": _local_date(row.added_at),
                "price": row.price,
                "box": row.box_key,
                "box_code": row.box_code,
                "box_date": row.box_date,
                "comments": row.comments,
                "aging_goal_months": row.aging_goal_months,
                "has_photo": row.photo is not None,
            }
            for row in backup.stock
        ],
        "smokes": [
            {
                "key": row.key,
                "cigar": myhumidor.name_key(row.name),
                "name": row.name,
                "smoked_at": row.smoked_at,
                "smoked_on": _local_date(row.smoked_at),
                "score": _score(row.overall),
                "review": row.review,
                "photos": len(row.photos),
            }
            for row in backup.smokes
        ],
    }


async def async_preview(hass: HomeAssistant, manager: VitolaManager, session: str) -> dict[str, Any]:
    folder = staging_dir(manager, session)
    _, backup = await hass.async_add_executor_job(_read, folder)
    return build_preview(manager, backup)


# ----- commit ---------------------------------------------------------------------


@dataclass
class _Plan:
    """Everything to write, built and checked before anything is written."""

    humidors: list[dict[str, Any]] = field(default_factory=list)
    stores: list[dict[str, Any]] = field(default_factory=list)
    places: list[dict[str, Any]] = field(default_factory=list)
    cigars: list[dict[str, Any]] = field(default_factory=list)
    purchases: list[dict[str, Any]] = field(default_factory=list)
    holdings: list[dict[str, Any]] = field(default_factory=list)
    reviews: list[dict[str, Any]] = field(default_factory=list)
    photos: list[dict[str, Any]] = field(default_factory=list)
    drinks: list[dict[str, Any]] = field(default_factory=list)
    fills: list[dict[str, Any]] = field(default_factory=list)  # {collection, id, field, value}


def _review_text(row: myhumidor.SmokeRow) -> str:
    parts = [row.review] if row.review else []
    for key, label in (
        ("blend", "Blend"),
        ("coldDraw", "Cold draw"),
        ("construction", "Construction"),
        ("purchaseLocation", "Bought at"),
    ):
        if row.details.get(key):
            parts.append(f"{label}: {row.details[key]}")
    if row.ratings:
        rated = ", ".join(f"{k} {v:g}" for k, v in row.ratings.items())
        parts.append(f"My Humidor ratings (1–5): {rated}.")
    return "\n\n".join(parts)


def _minutes(text: str | None) -> int | None:
    match = re.search(r"\d+", text or "")
    if not match:
        return None
    minutes = int(match.group(0))
    if re.search(r"\bh(ou)?r", text or "", re.I) and minutes < 10:
        minutes *= 60
    return minutes if 0 <= minutes <= 600 else None


def _photo_record(processed: Processed, kind: str, user_id: str | None, collection: str, parent_id: str) -> dict[str, Any]:
    now = _now()
    return {
        "id": _new_id(),
        "file": processed.file,
        "thumb": processed.thumb,
        "taken_at": processed.taken_at,
        "caption": "",
        "kind": kind,
        "width": processed.width,
        "height": processed.height,
        "parent_collection": collection,
        "parent_id": parent_id,
        "created_at": now,
        "updated_at": now,
        "created_by": user_id,
    }


def _stamp(record: dict[str, Any], user_id: str | None, import_id: str) -> dict[str, Any]:
    now = _now()
    record |= {
        "id": _new_id(),
        "created_at": now,
        "updated_at": now,
        "created_by": user_id,
        "import_id": import_id,
    }
    return record


def _check_choices(manager: VitolaManager, backup: myhumidor.Backup, choices: dict[str, Any]) -> None:
    """Every included row has a cigar and a place; every target exists."""
    stock_keys = set(choices.get("stock") or [])
    smoke_keys = set(choices.get("smokes") or [])
    rows = {r.key: r for r in backup.stock}
    smokes = {r.key: r for r in backup.smokes}
    if unknown := (stock_keys - set(rows)) | (smoke_keys - set(smokes)):
        raise VitolaError("invalid", "import_unknown_rows", rows=Items(sorted(unknown), ", "))
    if not stock_keys and not smoke_keys:
        raise VitolaError("invalid", "import_nothing_ticked")
    cigar_choices = choices.get("cigars") or {}
    for key in {myhumidor.name_key(rows[k].name) for k in stock_keys} | {
        myhumidor.name_key(smokes[k].name) for k in smoke_keys
    }:
        choice = cigar_choices.get(key)
        if not choice:
            raise VitolaError("invalid", "import_say_cigar", key=key)
        if choice.get("cigar_id"):
            manager.get("cigars", choice["cigar_id"])
        elif not str(choice.get("brand") or "").strip():
            raise VitolaError("invalid", "import_needs_brand", key=key)
    box_choices = choices.get("boxes") or {}
    for key in stock_keys:
        row = rows[key]
        if row.quantity < 1:
            raise VitolaError("invalid", "import_none_left", name=row.name)
        choice = box_choices.get(row.box_key or "")
        if choice is None:
            raise VitolaError("invalid", "import_say_box", box=str(row.box_key))
        if choice.get("humidor_id"):
            humidor = manager.get("humidors", choice["humidor_id"])
            manager._check_shelf(humidor, choice.get("shelf"))  # noqa: SLF001
        elif choice.get("shelf"):
            raise VitolaError("invalid", "import_new_humidor_shelves")


def _build(
    manager: VitolaManager,
    backup: myhumidor.Backup,
    choices: dict[str, Any],
    photos: dict[tuple[str, int, int], Processed],
    import_id: str,
    user_id: str | None,
) -> _Plan:
    """Make every record in memory and validate it. Writes nothing."""
    plan = _Plan()
    data = manager.data
    stock_keys = set(choices.get("stock") or [])
    smoke_keys = set(choices.get("smokes") or [])
    stock = [r for r in backup.stock if r.key in stock_keys]
    smokes = [r for r in backup.smokes if r.key in smoke_keys]
    currency = choices.get("currency") or manager.hass.config.currency

    def fill(collection: str, record: dict[str, Any], name: str, value: Any) -> None:
        if value in (None, "", []) or record.get(name) not in (None, "", []):
            return
        if any(f["id"] == record["id"] and f["field"] == name for f in plan.fills):
            return
        plan.fills.append({"collection": collection, "id": record["id"], "field": name, "value": value})

    # Humidors: one per box that has ticked rows.
    humidor_for_box: dict[str, str] = {}
    shelf_for_box: dict[str, str | None] = {}
    boxes = {b.key: b for b in backup.boxes}
    for key in sorted({r.box_key or "" for r in stock}):
        choice = (choices.get("boxes") or {})[key]
        box = boxes.get(key)
        if choice.get("humidor_id"):
            humidor = data["humidors"][choice["humidor_id"]]
            humidor_for_box[key] = humidor["id"]
            shelf_for_box[key] = choice.get("shelf") or None
            if box:
                fill("humidors", humidor, "capacity", box.size or None)
        else:
            name = str(choice.get("name") or (box.name if box else f"Box {key}")).strip()
            values = _validate(
                CREATE_SCHEMAS["humidors"],
                {"name": name, "capacity": (box.size or None) if box else None},
            )
            humidor = defaults(FIELDS_BY_COLLECTION["humidors"]) | values
            humidor |= deepcopy(calibration.DEFAULTS | pauses.DEFAULTS)
            record = _stamp(humidor, user_id, import_id)
            plan.humidors.append(record)
            humidor_for_box[key] = record["id"]
            shelf_for_box[key] = None

    # Cigars: reuse the chosen one (filling blanks) or make a new one.
    cigar_for_key: dict[str, str] = {}
    shapes: dict[str, dict[str, Any]] = {}
    for row in [*stock, *smokes]:
        key = myhumidor.name_key(row.name)
        guess = myhumidor.shape_of(row.shape_text)
        if key not in shapes or (not shapes[key]["shape"] and guess["shape"]):
            shapes[key] = guess | {"strength": row.strength}
    stock_photos: dict[str, list[str]] = {}
    for row in stock:
        if row.photo and row.photo in photos:
            stock_photos.setdefault(myhumidor.name_key(row.name), []).append(row.photo)

    for key in shapes:
        choice = (choices.get("cigars") or {})[key]
        found = {k: v for k, v in shapes[key].items() if not (k == "shape" and v == "other")}
        if choice.get("cigar_id"):
            cigar = data["cigars"][choice["cigar_id"]]
            cigar_for_key[key] = cigar["id"]
            for name in CIGAR_FILLS:
                fill("cigars", cigar, name, found.get(name))
            if not cigar["photo_ids"] and not cigar["band_photo_id"]:
                ids = []
                for ref in dict.fromkeys(stock_photos.get(key, [])):
                    photo = _photo_record(photos[ref], "cigar", user_id, "cigars", cigar["id"])
                    photo["import_id"] = import_id
                    plan.photos.append(photo)
                    ids.append(photo["id"])
                if ids:
                    plan.fills.append({"collection": "cigars", "id": cigar["id"], "field": "photo_ids", "value": ids})
        else:
            values = {
                "brand": choice.get("brand"),
                "line": choice.get("line") or "",
                "vitola_name": choice.get("vitola_name", shapes[key]["vitola_name"]),
                "shape": choice.get("shape", shapes[key]["shape"]),
                "length_mm": shapes[key]["length_mm"],
                "ring_gauge": shapes[key]["ring_gauge"],
                "strength": shapes[key]["strength"],
            }
            try:
                clean = _validate(CREATE_SCHEMAS["cigars"], values)
            except VitolaError as err:
                raise VitolaError("invalid", "row_error", row=key, error=err.as_message()) from err
            record = _stamp(defaults(FIELDS_BY_COLLECTION["cigars"]) | clean, user_id, import_id)
            for ref in dict.fromkeys(stock_photos.get(key, [])):
                photo = _photo_record(photos[ref], "cigar", user_id, "cigars", record["id"])
                photo["import_id"] = import_id
                plan.photos.append(photo)
                record["photo_ids"].append(photo["id"])
            plan.cigars.append(record)
            cigar_for_key[key] = record["id"]

    # Stock rows: a purchase each, with one holding.
    for row in stock:
        added = _local_date(row.added_at)
        price = round(row.price * row.quantity, 2) if row.price else None
        values = {
            "cigar_id": cigar_for_key[myhumidor.name_key(row.name)],
            "packaging": "single",
            "quantity": row.quantity,
            "price_total": price,
            "currency": currency if price is not None else None,
            "received_on": added,
            "into_humidor_on": added,
            "box_code": row.box_code,
            "box_date": row.box_date,
            "notes": row.comments,
            "aging_goal": row.aging_goal_months,
            "aging_goal_unit": "months",
        }
        try:
            clean = _validate(CREATE_SCHEMAS["purchases"], values)
        except VitolaError as err:
            raise VitolaError("invalid", "row_error", row=row.name, error=err.as_message()) from err
        purchase = defaults(FIELDS_BY_COLLECTION["purchases"]) | clean
        purchase |= {k: (list(v) if isinstance(v, list) else v) for k, v in PURCHASE_MANAGED.items()}
        # A goal already reached in the file is not news: no event for it later.
        purchase["ready_notified"] = aging.is_ready(purchase, manager.today())
        purchase["closing_notified"] = aging.is_closing(purchase, manager.today())
        _stamp(purchase, user_id, import_id)
        plan.purchases.append(purchase)
        box = row.box_key or ""
        plan.holdings.append(
            {
                "id": _new_id(),
                "purchase_id": purchase["id"],
                "humidor_id": humidor_for_box[box],
                "shelf": shelf_for_box[box],
                "compartment": None,
                "quantity": row.quantity,
            }
        )

    # Smokes: a review each, not taken from stock.
    for row in smokes:
        thirds = empty_thirds()
        for third, key in (("first", "firstThird"), ("second", "secondThird"), ("final", "lastThird")):
            thirds[third]["notes"] = row.details.get(key, "")
        values = {
            "cigar_id": cigar_for_key[myhumidor.name_key(row.name)],
            "started_at": row.smoked_at,
            "duration_min": _minutes(row.details.get("smokingDuration")),
            "score": _score(row.overall),
            "summary": _review_text(row),
            "wrapper_condition": row.details.get("visualNotes", ""),
            "thirds": thirds,
            "conditions": {},
        }
        try:
            clean = _validate(CREATE_SCHEMAS["reviews"], values)
        except VitolaError as err:
            raise VitolaError("invalid", "row_error", row=row.name, error=err.as_message()) from err
        review = _stamp(defaults(FIELDS_BY_COLLECTION["reviews"]) | clean, user_id, import_id)
        review["smoked_by"] = user_id
        for ref in row.photos:
            if ref in photos:
                photo = _photo_record(photos[ref], "smoke", user_id, "reviews", review["id"])
                photo["import_id"] = import_id
                plan.photos.append(photo)
                review["photo_ids"].append(photo["id"])
        plan.reviews.append(review)
    return plan


def _photos_needed(backup: myhumidor.Backup, choices: dict[str, Any], manager: VitolaManager) -> set[tuple[str, int, int]]:
    stock_keys = set(choices.get("stock") or [])
    smoke_keys = set(choices.get("smokes") or [])
    cigar_choices = choices.get("cigars") or {}
    refs: set[tuple[str, int, int]] = set()
    for row in backup.stock:
        if row.key in stock_keys and row.photo:
            chosen = cigar_choices.get(myhumidor.name_key(row.name)) or {}
            existing = manager.data["cigars"].get(chosen.get("cigar_id") or "")
            # An existing cigar that already has a photo keeps its own.
            if existing is None or not (existing["photo_ids"] or existing["band_photo_id"]):
                refs.add(row.photo)
    for row in backup.smokes:
        if row.key in smoke_keys:
            refs.update(row.photos)
    return refs


def _process_photos(files: list[Path], refs: set[tuple[str, int, int]], directory: Path) -> tuple[dict, int]:
    """Decode, resize and save the photos. Runs in the executor."""
    raw = myhumidor.read_photos(files, refs)
    done: dict[tuple[str, int, int], Processed] = {}
    failed = len(refs) - len(raw)
    for ref, content in raw.items():
        try:
            done[ref] = process_upload(content, directory)
        except PhotoError:
            failed += 1
    return done, failed


async def async_commit(
    hass: HomeAssistant,
    manager: VitolaManager,
    session: str,
    choices: dict[str, Any],
    user_id: str | None,
) -> dict[str, Any]:
    """Write the import, all or nothing."""
    folder = staging_dir(manager, session)
    files, backup = await hass.async_add_executor_job(_read, folder)
    _check_choices(manager, backup, choices)
    refs = _photos_needed(backup, choices, manager)
    photos, failed = await hass.async_add_executor_job(
        _process_photos, files, refs, manager.photo_dir
    )
    import_id = _new_id()
    try:
        # Checked again: the data may have changed while photos were processed.
        _check_choices(manager, backup, choices)
        plan = _build(manager, backup, choices, photos, import_id, user_id)
    except VitolaError:
        for processed in photos.values():
            await hass.async_add_executor_job(
                remove_photo_files, manager.photo_dir, {"file": processed.file, "thumb": processed.thumb}
            )
        raise
    # Unused processed photos (e.g. a duplicate reference) are removed.
    used = {p["file"] for p in plan.photos}
    for processed in photos.values():
        if processed.file not in used:
            await hass.async_add_executor_job(
                remove_photo_files, manager.photo_dir, {"file": processed.file, "thumb": processed.thumb}
            )

    record = write_plan(manager, plan, import_id, user_id, SOURCE_MY_HUMIDOR, backup.timestamp, failed)
    await hass.async_add_executor_job(remove_session, manager, session)
    return record


PLAN_COLLECTIONS = ("humidors", "stores", "places", "cigars", "purchases", "holdings", "reviews", "photos", "drinks")


def write_plan(
    manager: VitolaManager,
    plan: _Plan,
    import_id: str,
    user_id: str | None,
    source: str,
    file_timestamp: Any,
    failed_photos: int,
) -> dict[str, Any]:
    """Put the plan into the store. Nothing here can fail halfway."""
    data = manager.data
    for collection in PLAN_COLLECTIONS:
        for record in getattr(plan, collection):
            if collection == "cigars":
                published.derive(record)
            data[collection][record["id"]] = record
    for f in plan.fills:
        record = data[f["collection"]][f["id"]]
        if f["field"] == "photo_ids":
            record["photo_ids"] = list(record["photo_ids"]) + list(f["value"])
        elif f["field"] == "published_ratings":
            # Added to the history, never replacing it (SPEC §9m).
            record["published_ratings"] = list(record["published_ratings"]) + list(f["value"])
            published.derive(record)
        else:
            record[f["field"]] = f["value"]
        record["updated_at"] = _now()
    entry = {
        "id": import_id,
        "source": source,
        "file_timestamp": file_timestamp,
        "created_at": _now(),
        "created_by": user_id,
        "undone_at": None,
        "records": {
            collection: [r["id"] for r in getattr(plan, collection)] for collection in PLAN_COLLECTIONS
        },
        "fills": plan.fills,
        "counts": {
            "humidors": len(plan.humidors),
            "stores": len(plan.stores),
            "places": len(plan.places),
            "cigars": len(plan.cigars),
            "purchases": len(plan.purchases),
            "sticks": sum(h["quantity"] for h in plan.holdings),
            "reviews": len(plan.reviews),
            "photos": len(plan.photos),
            "photos_skipped": failed_photos,
            "fields_filled": len(plan.fills),
        },
    }
    data["imports"][import_id] = entry
    # New humidors need their entities; everything else refreshes on any change.
    for record in plan.humidors:
        manager._changed(Change("created", "humidors", record["id"]))  # noqa: SLF001
    manager._changed(Change("created", "imports", import_id))  # noqa: SLF001
    return entry


# ----- undo -------------------------------------------------------------------------


def undo(manager: VitolaManager, import_id: str) -> dict[str, Any]:
    """Remove what an import made and empty the fields it filled, or refuse."""
    data = manager.data
    entry = manager.get("imports", import_id)
    if entry["undone_at"]:
        raise VitolaError("invalid", "import_already_undone")
    # Imports before 0.11 made no stores or places.
    records = {c: list(entry["records"].get(c, [])) for c in PLAN_COLLECTIONS}
    ours = {c: set(ids) for c, ids in records.items()}
    problems: list[Msg] = []

    def label(collection: str, record: dict[str, Any]) -> str | Msg:
        if collection == "purchases":
            return manager.cigar_label(record["cigar_id"])
        if collection == "reviews":
            return Msg("undo.review_of", cigar=manager.cigar_label(record["cigar_id"]))
        if collection == "cigars":
            return manager.cigar_label(record["id"])
        return record.get("name", record["id"])

    for collection in ("humidors", "stores", "places", "cigars", "purchases", "reviews"):
        for record_id in records[collection]:
            record = data[collection].get(record_id)
            if record is None:
                continue  # deleted by hand since; nothing to undo for it
            if record["updated_at"] != record["created_at"]:
                problems.append(Msg("undo.edited", what=label(collection, record)))
    for purchase_id in records["purchases"]:
        purchase = data["purchases"].get(purchase_id)
        if purchase is None:
            continue
        if purchase["smoked_count"] or purchase["given_away_count"] or purchase.get("written_off_count"):
            problems.append(Msg("undo.sticks_used", cigar=label("purchases", purchase)))
            continue
        now = {h["id"] for h in data["holdings"].values() if h["purchase_id"] == purchase_id}
        if not now <= ours["holdings"] or sum(data["holdings"][h]["quantity"] for h in now) != purchase["quantity"]:
            problems.append(Msg("undo.sticks_moved", cigar=label("purchases", purchase)))
    for cigar_id in records["cigars"]:
        if any(p["cigar_id"] == cigar_id and p["id"] not in ours["purchases"] for p in data["purchases"].values()) or any(
            r["cigar_id"] == cigar_id and r["id"] not in ours["reviews"] for r in data["reviews"].values()
        ):
            problems.append(Msg("undo.added_since", cigar=manager.cigar_label(cigar_id)))
        if any(e["cigar_id"] == cigar_id for e in data.get("wishlist", {}).values()):
            problems.append(Msg("undo.on_wishlist", cigar=manager.cigar_label(cigar_id)))
        if any(s["cigar_id"] == cigar_id for s in data.get("sessions", {}).values()):
            problems.append(Msg("undo.smoke_going", cigar=manager.cigar_label(cigar_id)))
        if any(
            line.get("cigar_id") == cigar_id
            for g in data.get("gatherings", {}).values()
            for line in g["people"]
        ):
            problems.append(Msg("undo.guest_smoked", cigar=manager.cigar_label(cigar_id)))
    for humidor_id in records["humidors"]:
        if any(h["humidor_id"] == humidor_id and h["id"] not in ours["holdings"] for h in data["holdings"].values()):
            problems.append(
                Msg("undo.humidor_sticks_added", humidor=data["humidors"].get(humidor_id, {}).get("name", humidor_id))
            )
    for store_id in records["stores"]:
        if any(p.get("store_id") == store_id and p["id"] not in ours["purchases"] for p in data["purchases"].values()):
            problems.append(Msg("undo.store_used", store=data["stores"].get(store_id, {}).get("name", store_id)))
    for place_id in records["places"]:
        name = data["places"].get(place_id, {}).get("name", place_id)
        if any(
            r.get("place_id") == place_id and r["id"] not in ours["reviews"]
            for collection in ("reviews", "sessions", "gatherings")
            for r in data.get(collection, {}).values()
        ):
            problems.append(Msg("undo.place_used", place=name))
    if problems:
        raise cant_undo(problems)

    # Everything checks out: remove.
    for f in entry["fills"]:
        record = data[f["collection"]].get(f["id"])
        if record is None:
            continue
        if f["field"] == "photo_ids":
            continue  # the photos go below; delete_photo drops the reference
        if f["field"] == "published_ratings":
            # Take back the scores the import added; ones changed since stay.
            record["published_ratings"] = [e for e in record["published_ratings"] if e not in f["value"]]
            published.derive(record)
            continue
        if record.get(f["field"]) == f["value"]:
            # Back to the field's empty value: "" for text, None for the rest.
            fields = drinks.DRINK_FIELDS if f["collection"] == "drinks" else FIELDS_BY_COLLECTION[f["collection"]]
            record[f["field"]] = defaults(fields).get(f["field"])
    for photo_id in records["photos"]:
        if photo_id in data["photos"]:
            manager.delete_photo(photo_id)
    for holding_id in records["holdings"]:
        data["holdings"].pop(holding_id, None)
    for collection in ("reviews", "purchases", "cigars", "places", "stores", "humidors"):
        for record_id in records[collection]:
            if data[collection].pop(record_id, None) is not None:
                manager._changed(Change("deleted", collection, record_id))  # noqa: SLF001
    # A drink it added goes too, unless it was sorted or renamed since, or another smoke has it.
    for drink_id in records["drinks"]:
        drink = data["drinks"].get(drink_id)
        if drink is None or drink["updated_at"] != drink["created_at"] or drinks.in_use(manager, drink):
            continue
        drinks.remove(manager, drink_id)
    entry["undone_at"] = _now()
    manager._changed(Change("updated", "imports", import_id))  # noqa: SLF001
    return entry
