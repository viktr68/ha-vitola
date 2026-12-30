"""Restore from a Vitola zip (SPEC §8a).

The counterpart of the export: everything a zip from `export.py` holds goes
back into an install that has no records yet (a new Home Assistant, or after
starting over). The flow, driven by Settings → Export:

1. `vitola/restore/start` opens a staging folder, the same one an import
   uses (`importer.start_session`), marked as a restore. The browser sends the
   zip there in pieces through the import's upload view (HA caps a request at
   16 MB).
2. `vitola/restore/preview` checks everything and says what would happen.
   Nothing is written. A refused file's upload is removed straight away.
3. `vitola/restore/apply` checks everything again, writes the photos to a
   staging folder, then swaps the photo folder and the records in one go.
   If anything fails the install is left as it was.

Nothing here lists Vitola's collections or fields by hand: collections come
from COLLECTIONS, fields and links from models.py and the stored records, and
old schemas go through the store's own migration.
"""

from __future__ import annotations

from collections.abc import Iterator
from dataclasses import dataclass, field
import asyncio
from copy import deepcopy
import json
from pathlib import Path
import re
import shutil
from typing import Any
import zipfile

from PIL import Image, ImageOps
import voluptuous as vol

from homeassistant.core import HomeAssistant
from homeassistant.helpers import entity_registry as er
from homeassistant.util import dt as dt_util

from . import aging, drinks, importer, pausing, published
from .access import GUEST_REMOTE
from .const import COLLECTIONS, STORAGE_KEY, STORAGE_MINOR_VERSION, STORAGE_VERSION
from .export import FORMAT
from .manager import _SINGULAR, Change, VitolaError, VitolaManager
from .messages import Items, Msg, plural
from .models import (
    CREATE_SCHEMAS,
    FIELDS_BY_COLLECTION,
    PHOTO_LIST_FIELDS,
    PHOTO_SINGLE_FIELDS,
    SETTINGS_FIELDS,
    SETTINGS_SCHEMA,
    defaults,
    hidden,
    empty_thirds,
)
from .photos import JPEG_QUALITY, THUMB_MAX_EDGE, PhotoError, open_image
from .storage import VitolaStore, _default_places, default_place_names

# A restore's staging folder carries this file; uploads can't (names starting
# with a dot are refused), so it marks the folder for cleanup at startup.
MARKER = ".restore"
JSON_NAME = "vitola.json"
PHOTO_PREFIX = "photos/"
# Where the install remembers its restore (not a collection; never exported).
RESTORED_KEY = "restored"

# Zip-bomb limits. An export holds vitola.json plus two files per photo.
MAX_ENTRIES = 50_000
MAX_JSON_BYTES = 256 * 1024 * 1024
MAX_PHOTO_BYTES = 50 * 1024 * 1024
MAX_TOTAL_BYTES = 4 * 1024 * 1024 * 1024
MAX_PROBLEMS = 50  # listed; the rest are counted

_PHOTO_NAME = re.compile(r"^[A-Za-z0-9][A-Za-z0-9_-]{0,127}\.(?:jpe?g|png|webp)$", re.IGNORECASE)
_SCHEMA = re.compile(r"^(\d+)\.(\d+)$")
_S_IFMT, _S_IFLNK = 0o170000, 0o120000

# Links Vitola itself leaves pointing at a record deleted since: a wishlist
# entry keeps the purchase that ticked it off after that purchase is deleted.
# Cleared on the way in and said in the preview, instead of refusing the file.
CLEARABLE_LINKS: dict[str, tuple[str, ...]] = {"wishlist": ("purchase_id",)}

# Fields that are a record's own account of what was there at the time (a stock
# count's humidor, shelf, rows and differences): kept as recorded, their links not
# checked, since they may name a humidor, shelf, cigar or holding deleted since.
# Vitola itself tells such a count apart (an open one asks to be discarded).
HISTORY_FIELDS: dict[str, tuple[str, ...]] = {
    "counts": ("humidor_id", "shelf", "rows", "differences", "changes"),
}

_LOCK = "vitola_restore_lock"


class _Scratch:
    """Stands in for VitolaData so a VitolaManager can check data not yet stored."""

    def __init__(self, data: dict[str, Any]) -> None:
        self.data = data

    def async_schedule_save(self) -> None:
        """A check never saves."""


@dataclass
class Check:
    """What a restore would do, or why it can't."""

    problems: list[Msg] = field(default_factory=list)
    preview: dict[str, Any] = field(default_factory=dict)
    data: dict[str, Any] | None = None
    # (file in the zip, thumbnail in the zip or None, thumbnail name to write)
    photo_jobs: list[tuple[str, str | None, str]] = field(default_factory=list)


def current_schema() -> tuple[int, int]:
    return (STORAGE_VERSION, STORAGE_MINOR_VERSION)


def _schema_text(version: tuple[int, int]) -> str:
    return f"{version[0]}.{version[1]}"


def _singular(collection: str) -> Msg | str:
    """"humidor", "wishlist entry": one record of a collection, as a message."""
    return Msg(f"record.{collection}") if collection in _SINGULAR else collection


def _collection(name: str) -> Msg | str:
    """A collection by its name in the file ("humidors", "wishlist")."""
    return Msg(f"collection.{name}") if name in _SINGULAR else name


def _plural(collection: str, count: int) -> Msg:
    """"1 humidor", "2 wishlist entries"."""
    return plural(f"records.{collection}", count)


def _label(collection: str, record: dict[str, Any]) -> Msg:
    name = record.get("name") or " ".join(
        str(record.get(k) or "") for k in ("brand", "line", "vitola_name") if record.get(k)
    )
    return Msg("restore.label", what=_singular(collection), name=name or str(record.get("id", "?"))[:8])


# ----- is the install empty? -----------------------------------------------------


_STAMPS = {"id", "created_at", "updated_at", "created_by"}


def _blank(value: Any) -> bool:
    return value in (None, "", [], {}, False)


def _default_places_only(places: dict[str, Any]) -> bool:
    """Only the places a fresh install starts with, as they came."""
    templates = list(_default_places().values())
    if len(places) != len(templates):
        return False
    for place in places.values():
        # A fresh install names them in its server's language, so any language's name counts.
        template = next(
            (t for t in templates if place.get("name") in default_place_names(t["setting"])), None
        )
        if template is None:
            return False
        templates.remove(template)
        for key, value in place.items():
            if key in _STAMPS:
                continue
            if key in template and key != "name" and value != template[key]:
                return False
            if key not in template and not _blank(value):
                return False
    return True


def _default_settings(settings: dict[str, Any]) -> bool:
    base = defaults(SETTINGS_FIELDS)
    return all(
        value == base[key] if key in base else _blank(value) for key, value in settings.items()
    )


def _counting(collection: str, record: dict[str, Any]) -> bool:
    """Whether a record makes the install not empty.

    An upload never attached to a record (removed within a day) and the
    history of an import that was undone don't count: the user can't remove
    either, and neither holds anything.
    """
    if collection == "photos" and not record.get("parent_id"):
        return False
    return not (collection == "imports" and record.get("undone_at"))


def not_empty(manager: VitolaManager) -> list[Msg]:
    """Why a restore can't go into this install; empty when it can."""
    data = manager.data
    reasons = []
    for collection in COLLECTIONS:
        if collection == "places":
            continue
        count = sum(1 for r in (data.get(collection) or {}).values() if _counting(collection, r))
        if count:
            reasons.append(_plural(collection, count))
    if not _default_places_only(data.get("places") or {}):
        reasons.append(Msg("restore.places_changed"))
    if not _default_settings(data.get("settings") or {}):
        reasons.append(Msg("restore.settings_changed"))
    return reasons


def not_empty_message(reasons: list[Msg]) -> Msg:
    """"Restore only goes into an empty Vitola. This one has 2 humidors, 1 cigar."."""
    return Msg("restore.not_empty", reasons=Items(reasons, ", "))


def status(manager: VitolaManager) -> dict[str, Any]:
    reasons = not_empty(manager)
    return {
        "available": not reasons,
        "reasons": reasons,
        "restored": manager.data.get(RESTORED_KEY),
        "schema_version": _schema_text(current_schema()),
    }


# ----- staging --------------------------------------------------------------------


def start_session(manager: VitolaManager) -> str:
    """A staging folder marked as a restore; earlier restores' uploads go. Runs in the executor."""
    remove_leftovers(importer.staging_root(manager))
    session = importer.start_session(manager)
    (importer.staging_dir(manager, session) / MARKER).touch()
    return session


def remove_leftovers(root: Path) -> None:
    """Delete every restore upload: at startup, and when a new restore starts."""
    if not root.is_dir():
        return
    for folder in root.iterdir():
        if folder.is_dir() and (folder / MARKER).exists():
            shutil.rmtree(folder, ignore_errors=True)


def restore_dir(manager: VitolaManager, session: str) -> Path:
    folder = importer.staging_dir(manager, session)
    if not (folder / MARKER).exists():
        raise VitolaError("invalid", "restore_expired")
    return folder


def _upload(folder: Path) -> Path:
    files = [p for p in folder.iterdir() if p.is_file() and not p.name.startswith(".")]
    if not files:
        raise VitolaError("invalid", "restore_no_file")
    if len(files) > 1:
        raise VitolaError("invalid", "restore_one_zip")
    return files[0]


# ----- reading the zip (executor) ----------------------------------------------------


def _unsafe(info: zipfile.ZipInfo) -> Msg | None:
    name = info.filename
    if not name or any(ord(c) < 32 for c in name):
        return Msg("restore.unsafe_name")
    if name.startswith(("/", "\\")) or "\\" in name or re.match(r"^[A-Za-z]:", name):
        return Msg("restore.unsafe_absolute")
    if any(part in ("", ".", "..") for part in name.rstrip("/").split("/")):
        return Msg("restore.unsafe_outside")
    if (info.external_attr >> 16) & _S_IFMT == _S_IFLNK:
        return Msg("restore.unsafe_link")
    if info.flag_bits & 0x1:
        return Msg("restore.unsafe_encrypted")
    return None


def _read_capped(archive: zipfile.ZipFile, info: zipfile.ZipInfo, cap: int) -> bytes:
    with archive.open(info) as source:
        content = source.read(cap + 1)
    if len(content) > cap:
        raise OverflowError
    return content


def read_archive(path: Path) -> tuple[list[Msg], Any, set[str]]:
    """Check the zip's layout and read vitola.json. Returns (problems, snapshot, photo names)."""
    try:
        archive = zipfile.ZipFile(path)
    except (zipfile.BadZipFile, OSError):
        return [Msg("restore.not_zip")], None, set()
    problems: list[Msg] = []
    photos: set[str] = set()
    with archive:
        infos = archive.infolist()
        if len(infos) > MAX_ENTRIES:
            return [Msg("restore.too_many_files", count=len(infos), max=MAX_ENTRIES)], None, set()
        seen: set[str] = set()
        total = 0
        json_info = None
        for info in infos:
            name = info.filename
            if reason := _unsafe(info):
                problems.append(Msg("restore.unsafe_entry", name=repr(name), reason=reason))
                continue
            if name in seen:
                problems.append(Msg("restore.twice", name=name))
                continue
            seen.add(name)
            if info.is_dir():
                if name.rstrip("/") != PHOTO_PREFIX.rstrip("/"):
                    problems.append(Msg("restore.unknown_folder", name=name))
                continue
            total += info.file_size
            if name == JSON_NAME:
                if info.file_size > MAX_JSON_BYTES:
                    problems.append(Msg("restore.too_large", name=JSON_NAME, mb=MAX_JSON_BYTES // 2**20))
                else:
                    json_info = info
            elif name.startswith(PHOTO_PREFIX) and _PHOTO_NAME.match(name[len(PHOTO_PREFIX) :]):
                if info.file_size > MAX_PHOTO_BYTES:
                    problems.append(Msg("restore.too_large", name=name, mb=MAX_PHOTO_BYTES // 2**20))
                else:
                    photos.add(name[len(PHOTO_PREFIX) :])
            else:
                problems.append(Msg("restore.unknown_file", name=name))
        if total > MAX_TOTAL_BYTES:
            problems.append(Msg("restore.too_large_total", gb=MAX_TOTAL_BYTES // 2**30))
        snap = None
        if JSON_NAME not in seen:
            problems.append(Msg("restore.no_json", name=JSON_NAME))
        elif json_info is not None:
            try:
                snap = json.loads(_read_capped(archive, json_info, MAX_JSON_BYTES))
            except (ValueError, UnicodeDecodeError):
                problems.append(Msg("restore.json_unreadable", name=JSON_NAME))
            except (OverflowError, zipfile.BadZipFile, OSError, EOFError):
                problems.append(Msg("restore.damaged_file", name=JSON_NAME))
    return problems, snap, photos


def _thumbnail(image: Image.Image, target: Path) -> None:
    thumb = ImageOps.exif_transpose(image)
    if thumb.mode != "RGB":
        thumb = thumb.convert("RGB")
    thumb.thumbnail((THUMB_MAX_EDGE, THUMB_MAX_EDGE), Image.Resampling.LANCZOS)
    thumb.save(target, "JPEG", quality=JPEG_QUALITY, optimize=True)


def check_photos(
    path: Path, jobs: list[tuple[str, str | None, str]], target: Path | None
) -> list[Msg]:
    """Decode every photo (and thumbnail) the records keep; write them to `target` if given.

    A missing thumbnail is made from the photo. Runs in the executor.
    """
    problems: list[Msg] = []
    if target is not None:
        target.mkdir(parents=True, exist_ok=True)
    with zipfile.ZipFile(path) as archive:
        for file, thumb, thumb_name in jobs:
            try:
                content = _read_capped(archive, archive.getinfo(PHOTO_PREFIX + file), MAX_PHOTO_BYTES)
                image = open_image(content)
                thumb_content = (
                    _read_capped(archive, archive.getinfo(PHOTO_PREFIX + thumb), MAX_PHOTO_BYTES)
                    if thumb
                    else None
                )
                if thumb_content is not None:
                    open_image(thumb_content)
            except PhotoError:
                problems.append(Msg("restore.photo_unreadable", name=f"photos/{file}"))
                continue
            except (OverflowError, zipfile.BadZipFile, OSError, EOFError):
                problems.append(Msg("restore.damaged_file", name=f"photos/{file}"))
                continue
            if target is None:
                continue
            (target / file).write_bytes(content)
            if thumb_content is not None:
                (target / thumb_name).write_bytes(thumb_content)
            else:
                _thumbnail(image, target / thumb_name)
    return problems


# ----- checking the records ---------------------------------------------------------------


def _target(key: str) -> str | None:
    """The collection a field links to, by Vitola's naming: `<thing>_id` or `<thing>_ids`."""
    if key.endswith("_ids"):
        base = key[:-4]
    elif key.endswith("_id"):
        base = key[:-3]
    else:
        return None
    thing = base.rsplit("_", 1)[-1]
    if not thing:
        return None
    for name in (f"{thing}s", thing, f"{thing}es"):
        if name in COLLECTIONS:
            return name
    return None


def _nested(record: dict[str, Any], skip: tuple[str, ...] = ()) -> Iterator[tuple[str, dict[str, Any]]]:
    """(field, item) for every object inside a list field of a record, one level down:
    a purchase's give-aways and write-offs, a gathering's people lines; and inside the
    lists of an object field (a blind tasting's numbers, SPEC §4c)."""
    for key, value in record.items():
        if key in skip:
            continue
        if isinstance(value, dict):
            for inner, items in value.items():
                if isinstance(items, list):
                    yield from ((f"{key} {inner}", item) for item in items if isinstance(item, dict))
            continue
        if not isinstance(value, list):
            continue
        for item in value:
            if isinstance(item, dict):
                yield key, item


def _links(record: dict[str, Any]) -> Iterator[tuple[str, str, str]]:
    """(field, collection, id) for every top-level link a record holds."""
    for key, value in record.items():
        if key == "id" or (target := _target(key)) is None:
            continue
        values = value if isinstance(value, list) else [value]
        for item in values:
            if isinstance(item, str) and item:
                yield key, target, item
    parent = record.get("parent_collection")
    if parent and record.get("parent_id"):
        yield "parent_id", str(parent), str(record["parent_id"])


def _parse(snap: Any, problems: list[Msg]) -> tuple[tuple[int, int] | None, dict[str, Any] | None]:
    """The file's schema version and its records as the store keeps them."""
    if not isinstance(snap, dict) or snap.get("format") != FORMAT:
        problems.append(Msg("restore.not_export", name=JSON_NAME))
        return None, None
    match = _SCHEMA.match(str(snap.get("schema_version") or ""))
    version = (int(match.group(1)), int(match.group(2))) if match else None
    made_by = f" (Vitola {snap['vitola_version']})" if snap.get("vitola_version") else ""
    if version is None:
        problems.append(Msg("restore.no_schema", name=JSON_NAME))
    elif version > current_schema():
        problems.append(
            Msg(
                "restore.newer",
                made_by=made_by,
                schema=_schema_text(version),
                current=_schema_text(current_schema()),
            )
        )
        return version, None
    elif version[0] != STORAGE_VERSION:
        problems.append(Msg("restore.schema_unreadable", schema=_schema_text(version)))
        return version, None
    body = snap.get("data")
    if not isinstance(body, dict):
        problems.append(Msg("restore.no_records", name=JSON_NAME))
        return version, None
    stored: dict[str, Any] = {}
    for name, records in body.items():
        if name == "settings":
            if not isinstance(records, dict):
                problems.append(Msg("restore.settings_damaged"))
            stored["settings"] = records if isinstance(records, dict) else {}
            continue
        if name not in COLLECTIONS:
            problems.append(Msg("restore.unknown_collection", name=repr(name)))
            continue
        if not isinstance(records, list):
            problems.append(Msg("restore.collection_damaged", what=_collection(name)))
            continue
        keyed: dict[str, Any] = {}
        for record in records:
            if not isinstance(record, dict) or not isinstance(record.get("id"), str) or not record["id"]:
                problems.append(Msg("restore.no_id", what=_singular(name)))
            elif record["id"] in keyed:
                problems.append(Msg("restore.duplicate_id", what=_collection(name), id=record["id"]))
            else:
                keyed[record["id"]] = record
        stored[name] = keyed
    stored.setdefault("settings", {})
    return version, stored


def _close_sessions(data: dict[str, Any]) -> None:
    """A smoke still going when the file was made lands as a review, closed as Vitola closes
    one left running (SPEC §9d): no duration, no conditions, marked auto-closed. Its stick
    already left stock when it was lit, so the purchase still adds up."""
    sessions = data.get("sessions") or {}
    reviews = data.setdefault("reviews", {})
    for session_id, session in list(sessions.items()):
        thirds_at = session.get("thirds_at") or {}
        review = defaults(FIELDS_BY_COLLECTION["reviews"]) | {
            "cigar_id": session.get("cigar_id"),
            "purchase_id": session.get("purchase_id") if session.get("purchase_id") in data.get("purchases", {}) else None,
            "humidor_id": session.get("humidor_id") if session.get("humidor_id") in data.get("humidors", {}) else None,
            "place_id": session.get("place_id") if session.get("place_id") in data.get("places", {}) else None,
            "setting": session.get("setting"),
            "smoked_by": session.get("smoked_by"),
            "started_at": session.get("started_at"),
            "duration_min": None,
            "thirds": session.get("thirds") or empty_thirds(),
            "conditions": {},
            "photo_ids": list(session.get("photo_ids") or []),
            "pairing_drink": str(session.get("pairing_drink") or ""),
            "live": {
                "second_at": thirds_at.get("second"),
                "final_at": thirds_at.get("final"),
                "auto_closed": True,
            },
            "id": session_id,
            "created_at": session.get("created_at"),
            "updated_at": session.get("updated_at") or session.get("created_at"),
            "created_by": session.get("created_by"),
        }
        reviews[session_id] = review
        for photo_id in review["photo_ids"]:
            photo = data.get("photos", {}).get(photo_id)
            if photo and photo.get("parent_collection") == "sessions":
                photo["parent_collection"] = "reviews"
        del sessions[session_id]


def _drop_photos(data: dict[str, Any], gone: set[str]) -> None:
    """Remove photo records and every link to them, as deleting a photo does."""
    for photo_id in gone:
        data["photos"].pop(photo_id, None)
    for collection, keys in PHOTO_LIST_FIELDS.items():
        for record in (data.get(collection) or {}).values():
            for key in keys:
                if isinstance(record.get(key), list):
                    record[key] = [p for p in record[key] if p not in gone]
    for collection, keys in PHOTO_SINGLE_FIELDS.items():
        for record in (data.get(collection) or {}).values():
            for key in keys:
                if record.get(key) in gone:
                    record[key] = None


def _validate_records(
    scratch: VitolaManager, problems: list[Msg], cleared: list[Msg], attached: list[str]
) -> None:
    data = scratch.data
    linked: set[tuple[str, str]] = set()  # (collection, id) with a broken link

    # Every link points at a record in the file.
    for collection in COLLECTIONS:
        clearable = CLEARABLE_LINKS.get(collection, ())
        history = HISTORY_FIELDS.get(collection, ())
        for record in data[collection].values():
            for key, target, target_id in list(_links(record)):
                if key in history or (target in data and target_id in data[target]):
                    continue
                if key in clearable or target == "photos":
                    # A photo that is gone is left out, like a photo missing from the zip.
                    if isinstance(record[key], list):
                        record[key] = [v for v in record[key] if v != target_id]
                    else:
                        record[key] = None
                    cleared.append(Msg("restore.link_cleared", record=_label(collection, record), what=_singular(target)))
                    continue
                linked.add((collection, record["id"]))
                problems.append(
                    Msg("restore.missing_link", record=_label(collection, record), what=_singular(target), id=target_id)
                )
            # Links inside list fields (a give-away's gathering and guest, a write-off's count,
            # a gathering's people lines) must point at records in the file too.
            for field_name, item in _nested(record, history):
                for key, target, target_id in _links(item):
                    if target in data and target_id in data[target]:
                        continue
                    linked.add((collection, record["id"]))
                    problems.append(
                        Msg(
                            "restore.missing_nested_link",
                            record=_label(collection, record),
                            field=field_name.replace("_", " "),
                            what=_singular(target),
                            id=target_id,
                        )
                    )

    # A photo a record lists belongs to it. Vitola before 0.8.0 left a purchase's receipt and box
    # photos unattached, and startup would delete them a day later; restored, they stay.
    for collection in COLLECTIONS:
        for record in data[collection].values():
            for photo_id in VitolaManager._photo_refs(collection, record):  # noqa: SLF001
                photo = data["photos"].get(photo_id)
                if photo is not None and not photo.get("parent_id"):
                    photo["parent_collection"], photo["parent_id"] = collection, record["id"]
                    attached.append(photo_id)

    # Every record with a model is valid by it, and by the manager's own checks.
    for collection, schema in CREATE_SCHEMAS.items():
        fields = FIELDS_BY_COLLECTION[collection]
        for record in data[collection].values():
            values = {k: record[k] for k in fields if k in record}
            blind = collection == "reviews" and hidden(record)
            if blind:
                values["cigar_id"] = "blind"  # filled in at reveal (SPEC §4c)
            try:
                clean = schema(values)
                if blind:
                    clean["cigar_id"] = None
            except vol.Invalid as err:
                problems.append(Msg("restore.record_error", record=_label(collection, record), error=str(err)))
                continue
            record.update(clean)
            if collection == "cigars":
                published.derive(record)
            if (collection, record["id"]) in linked:
                continue
            try:
                scratch._check_record(collection, record)  # noqa: SLF001
            except VitolaError as err:
                problems.append(Msg("restore.record_error", record=_label(collection, record), error=err.as_message()))

    # Sticks sit on shelves and compartments their humidor has.
    for collection in COLLECTIONS:
        for record in data[collection].values():
            humidor = data["humidors"].get(record.get("humidor_id") or "")
            if humidor is None or "shelf" not in record or "shelf" in HISTORY_FIELDS.get(collection, ()):
                continue
            try:
                scratch._check_shelf(humidor, record.get("shelf"), record.get("compartment"))  # noqa: SLF001
            except VitolaError as err:
                problems.append(Msg("restore.record_error", record=_label(collection, record), error=err.as_message()))
    for holding in data["holdings"].values():
        quantity = holding.get("quantity")
        if not isinstance(quantity, int) or isinstance(quantity, bool) or quantity < 1:
            problems.append(Msg("restore.bad_holding", quantity=repr(quantity)))

    # Photos: safe file names, each listed by one record at most.
    listed: dict[str, str] = {}
    for collection in COLLECTIONS:
        for record in data[collection].values():
            for photo_id in VitolaManager._photo_refs(collection, record):  # noqa: SLF001
                if photo_id in listed:
                    problems.append(Msg("restore.photo_two_records", id=photo_id))
                listed[photo_id] = collection
    for photo in data["photos"].values():
        for key in ("file", "thumb"):
            name = photo.get(key)
            if (key == "file" or name) and not (isinstance(name, str) and _PHOTO_NAME.match(name)):
                problems.append(Msg("restore.photo_bad_name", id=photo["id"], name=repr(name)))

    # The stock rule, for every purchase (SPEC §4).
    try:
        broken = scratch.check_stock()
    except (KeyError, TypeError) as err:
        problems.append(Msg("restore.purchases_damaged", error=repr(err)))
    else:
        for purchase_id in broken:
            purchase = data["purchases"][purchase_id]
            cigar = data["cigars"].get(purchase.get("cigar_id") or "", {"id": purchase.get("cigar_id")})
            problems.append(
                Msg(
                    "restore.sticks_dont_add_up",
                    cigar=_label("cigars", cigar),
                    purchase=purchase_id[:8],
                    quantity=str(purchase.get("quantity")),
                )
            )

    # Settings Vitola knows are valid; any other key is kept as stored.
    known = {k: v for k, v in data["settings"].items() if k in SETTINGS_FIELDS}
    try:
        data["settings"].update(SETTINGS_SCHEMA(known))
    except vol.Invalid as err:
        problems.append(Msg("restore.settings_error", error=str(err)))
    # Only an admin can allow this, and anyone who may edit can restore a file (SPEC §13.6).
    data["settings"].pop(GUEST_REMOTE, None)


def _settings_links(data: dict[str, Any]) -> list[Msg]:
    """Links kept in settings (tag links: a tag id -> a humidor, shelf, cigar or box) that
    point at nothing in the file. Kept as stored: Vitola shows such a link as gone."""
    out = []
    for key, value in data["settings"].items():
        if not isinstance(value, dict):
            continue
        for name, item in value.items():
            if not isinstance(item, dict):
                continue
            where = f"{key.replace('_', ' ')} {name}"
            for _, target, target_id in _links(item):
                if target_id not in data.get(target, {}):
                    out.append(Msg("restore.settings_link_missing", where=where, what=_singular(target), id=target_id))
            humidor = data["humidors"].get(item.get("humidor_id") or "")
            if humidor is not None and item.get("shelf") and item["shelf"] not in humidor.get("shelves", []):
                out.append(Msg("restore.settings_link_shelf", where=where, humidor=str(humidor.get("name")), shelf=item["shelf"]))
    return out


def _entity_links(hass: HomeAssistant, data: dict[str, Any]) -> list[dict[str, Any]]:
    """Links to Home Assistant entities that don't exist here: kept, but listed."""
    registry = er.async_get(hass)
    missing = []
    sources = [("settings", {"id": "", "name": "Settings", **data["settings"]})] + [
        (c, r) for c in COLLECTIONS for r in data[c].values()
    ]
    for collection, record in sources:
        for key, value in record.items():
            if not key.endswith("_entity") or not isinstance(value, str) or not value:
                continue
            if hass.states.get(value) is None and registry.async_get(value) is None:
                where = Msg("restore.settings") if collection == "settings" else _label(collection, record)
                missing.append({"entity_id": value, "where": where, "field": key})
    return missing


def _user_slots(data: dict[str, Any]) -> Iterator[tuple[dict[str, Any], str]]:
    """(object, key) for every place a Home Assistant user id is kept: `*_by` and `user_id`
    fields of records, and of the objects in their list fields (a gathering's people lines)."""
    for collection in COLLECTIONS:
        for record in data[collection].values():
            for holder in (record, *(item for _, item in _nested(record, HISTORY_FIELDS.get(collection, ())))):
                for key, value in holder.items():
                    if (key.endswith("_by") or key == "user_id") and isinstance(value, str) and value:
                        yield holder, key


async def _unknown_users(hass: HomeAssistant, data: dict[str, Any]) -> list[dict[str, Any]]:
    """User ids that aren't users of this Home Assistant, with how often each appears."""
    here = {user.id for user in await hass.auth.async_get_users()}
    counts: dict[str, int] = {}
    for holder, key in _user_slots(data):
        value = holder[key]
        if value not in here and re.fullmatch(r"[0-9a-f]{32}", value):
            counts[value] = counts.get(value, 0) + 1
    return [{"user_id": uid, "records": n} for uid, n in sorted(counts.items())]


async def async_check(
    hass: HomeAssistant, manager: VitolaManager, folder: Path, *, stage: Path | None = None
) -> Check:
    """Check a staged zip in full. With `stage`, also write its photos there."""
    result = Check()
    problems = result.problems
    if reasons := not_empty(manager):
        problems.append(not_empty_message(reasons))
    path = await hass.async_add_executor_job(_upload, folder)
    zip_problems, snap, zip_photos = await hass.async_add_executor_job(read_archive, path)
    problems.extend(zip_problems)
    version, stored = _parse(snap, problems) if snap is not None else (None, None)
    if stored is None:
        return result

    # Older files go through the store's own migration, as a normal load does.
    if version < current_schema():
        migrator = VitolaStore(hass, STORAGE_VERSION, STORAGE_KEY, minor_version=STORAGE_MINOR_VERSION)
        try:
            stored = await migrator._async_migrate_func(version[0], version[1], stored)  # noqa: SLF001
        except (KeyError, TypeError, AttributeError, ValueError) as err:
            problems.append(Msg("restore.migrate_failed", error=repr(err)))
            return result
    for name in COLLECTIONS:
        stored.setdefault(name, {})
    stored.setdefault("settings", {})

    try:
        # The same defaults a normal load fills in.
        scratch = VitolaManager(hass, _Scratch(stored), photo_dir=folder / "unused")  # type: ignore[arg-type]
    except (KeyError, TypeError, AttributeError, ValueError) as err:
        problems.append(Msg("restore.records_damaged", error=repr(err)))
        return result
    data = scratch.data
    running = len(data["sessions"])
    burning = list(data["sessions"])
    _close_sessions(data)
    for session_id in burning:
        # Its drink gets a record, as when any smoke is logged (SPEC §13.3).
        drinks.remember(scratch, data["reviews"][session_id]["pairing_drink"])

    # Photos whose file isn't in the zip (an export without photos) are dropped.
    missing = {pid for pid, p in data["photos"].items() if p.get("file") not in zip_photos}
    _drop_photos(data, missing)

    cleared: list[Msg] = []
    attached: list[str] = []
    _validate_records(scratch, problems, cleared, attached)

    # Purchases whose goal passed long ago don't each fire "ready to smoke" (SPEC §4a).
    today = manager.today()
    for purchase in data["purchases"].values():
        if not purchase.get("ready_notified"):
            purchase["ready_notified"] = aging.is_ready(purchase, today)
        # Nor does a window that is already closing (`window_closing`).
        if not purchase.get("closing_notified"):
            purchase["closing_notified"] = aging.is_closing(purchase, today)

    # A pause that ran out since the export is over, without an event (SPEC §13.2).
    for humidor in data["humidors"].values():
        pausing.settle(humidor)

    regenerated = 0
    used_files: set[str] = set()
    for photo in data["photos"].values():
        thumb = photo.get("thumb")
        thumb_in_zip = thumb if thumb in zip_photos else None
        if thumb_in_zip is None:
            regenerated += 1
            if not thumb:
                photo["thumb"] = f"{Path(photo['file']).stem}_thumb.jpg"
        used_files |= {photo["file"], photo["thumb"]}
        result.photo_jobs.append((photo["file"], thumb_in_zip, photo["thumb"]))
    # Every photo is decoded; written to the stage only when all else is in order.
    problems.extend(
        await hass.async_add_executor_job(
            check_photos, path, result.photo_jobs, None if problems else stage
        )
    )

    result.preview = {
        "exported_at": snap.get("exported_at"),
        "vitola_version": snap.get("vitola_version"),
        "schema_version": _schema_text(version),
        "migrated": version < current_schema(),
        "counts": {name: len(data[name]) for name in COLLECTIONS},
        # "2 humidors", "1 wishlist entry": what the panel lists.
        "count_text": [_plural(name, len(data[name])) for name in COLLECTIONS if data[name]],
        "sticks": sum(h.get("quantity") or 0 for h in data["holdings"].values() if isinstance(h.get("quantity"), int)),
        "settings_changed": not _default_settings(data["settings"]),
        "photos": len(data["photos"]),
        "photos_dropped": len(missing),
        "thumbnails_made": regenerated,
        "files_ignored": len(zip_photos - used_files),
        "smokes_closed": running,
        "links_cleared": cleared,
        "photos_attached": len(attached),
        "settings_links_gone": _settings_links(data),
        "entities_not_found": _entity_links(hass, data),
        "unknown_users": await _unknown_users(hass, data),
    }
    if len(problems) > MAX_PROBLEMS:
        extra = len(problems) - MAX_PROBLEMS
        del problems[MAX_PROBLEMS:]
        problems.append(Msg("restore.more", count=extra))
    result.data = data
    return result


# ----- the websocket steps -------------------------------------------------------------


async def async_preview(hass: HomeAssistant, manager: VitolaManager, session: str) -> dict[str, Any]:
    folder = restore_dir(manager, session)
    result = await async_check(hass, manager, folder)
    if result.problems:
        # Nothing more can be done with this file.
        await hass.async_add_executor_job(importer.remove_session, manager, session)
    return {"ok": not result.problems, "problems": result.problems, "preview": result.preview}


def _claim(data: dict[str, Any], mine: set[str], user_id: str | None) -> None:
    """Records by the chosen users of the old box become this user's."""
    if not mine or not user_id:
        return
    for holder, key in list(_user_slots(data)):
        if holder[key] in mine:
            holder[key] = user_id


async def async_apply(
    hass: HomeAssistant,
    manager: VitolaManager,
    session: str,
    *,
    mine: list[str] | None = None,
    user_id: str | None = None,
) -> dict[str, Any]:
    """Check again, then put everything in place at once, or nothing."""
    lock: asyncio.Lock = hass.data.setdefault(_LOCK, asyncio.Lock())
    if lock.locked():
        raise VitolaError("busy", "restore_busy")
    async with lock:
        folder = restore_dir(manager, session)
        stage = folder / "photos"
        try:
            result = await async_check(hass, manager, folder, stage=stage)
            if result.problems:
                raise VitolaError("invalid", "cant_restore", problems=Items(result.problems, " "))
            unknown = {u["user_id"] for u in result.preview["unknown_users"]}
            _claim(result.data, set(mine or []) & unknown, user_id)
            info = {
                "restored_at": dt_util.utcnow().isoformat(),
                "restored_by": user_id,
                "exported_at": result.preview["exported_at"],
                "vitola_version": result.preview["vitola_version"],
                "schema_version": result.preview["schema_version"],
                "counts": result.preview["counts"],
            }
            await _swap(hass, manager, result.data, info, folder, stage)
        finally:
            await hass.async_add_executor_job(importer.remove_session, manager, session)
    # Entities and open panels refresh; new humidors get their devices and entities.
    for humidor_id in manager.data["humidors"]:
        manager._changed(Change("created", "humidors", humidor_id))  # noqa: SLF001
    manager._changed(Change("created", RESTORED_KEY))  # noqa: SLF001
    return info


def _swap_photos(photo_dir: Path, stage: Path, before: Path) -> None:
    """The staged photos become the photo folder. Runs in the executor."""
    stage.mkdir(parents=True, exist_ok=True)
    photo_dir.parent.mkdir(parents=True, exist_ok=True)
    if photo_dir.exists():
        photo_dir.rename(before)
    try:
        stage.rename(photo_dir)
    except OSError:
        if before.exists():
            before.rename(photo_dir)
        raise


def _unswap_photos(photo_dir: Path, stage: Path, before: Path) -> None:
    if photo_dir.exists() and not stage.exists():
        photo_dir.rename(stage)
    if before.exists():
        before.rename(photo_dir)


async def _swap(
    hass: HomeAssistant,
    manager: VitolaManager,
    data: dict[str, Any],
    info: dict[str, Any],
    folder: Path,
    stage: Path,
) -> None:
    # Checked again just before writing: someone may have added a record meanwhile.
    if reasons := not_empty(manager):
        raise VitolaError("in_use", "restore_added_meanwhile", reasons=Items(reasons, ", "))
    before = folder / "photos-before"
    await hass.async_add_executor_job(_swap_photos, manager.photo_dir, stage, before)
    live = manager.data
    old = dict(live)
    live.clear()
    live.update(deepcopy(data))
    live[RESTORED_KEY] = info
    # A guest page that was running showed the Vitola this one replaces (SPEC §13.6).
    live["guest_page"] = None
    try:
        await manager._store.async_flush()  # noqa: SLF001
    except Exception:
        live.clear()
        live.update(old)
        await hass.async_add_executor_job(_unswap_photos, manager.photo_dir, stage, before)
        raise
