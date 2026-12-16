"""Read a My Humidor (iPhone) backup (SPEC §8a).

A backup is a metadata file plus chunk files per item type, all sharing one
timestamp:

    humidor-backup-metadata-<ts>.json
    humidor-backup-<type>-chunk-<n>-<ts>.json   type: boxes, humidor, cigars

Each chunk is {metadata: {itemType, ...}, data: [...]}. Photos are base64
inside the rows (`imageData`, in step with the JSON-encoded name list in
`image`). Everything here is plain Python with no Home Assistant, so it runs
in the executor and is easy to test.
"""

from __future__ import annotations

import base64
from collections.abc import Iterator
from dataclasses import dataclass, field
from datetime import datetime
import json
from pathlib import Path
import re
from typing import Any
import unicodedata
import zipfile

from .messages import Msg, plural
from .models import SHAPES, STRENGTHS


class BackupError(ValueError):
    """The files are not a complete My Humidor backup. Its text is a message (SPEC §6c)."""

    def __init__(self, key: str, /, **params: Any) -> None:
        self.message = Msg(key, **params)
        super().__init__(self.message.render())


TYPES = ("boxes", "humidor", "cigars")

# Brands whose name is more than one word, so a name like "My Father Le
# Bijou" splits as brand "My Father", line "Le Bijou". Anything else splits
# at the first word. The user corrects the split in the preview.
MULTI_WORD_BRANDS = [
    "A. Fuente",
    "Aging Room",
    "Alec Bradley",
    "Arturo Fuente",
    "Black Label Trading Company",
    "Casa Magna",
    "Cornelius & Anthony",
    "Crowned Heads",
    "Diamond Crown",
    "Don Pepin Garcia",
    "Drew Estate",
    "Dunbarton Tobacco & Trust",
    "E.P. Carrillo",
    "El Rey del Mundo",
    "H. Upmann",
    "Hoyo de Monterrey",
    "Jose L. Piedra",
    "Joya de Nicaragua",
    "Juan Lopez",
    "La Aroma de Cuba",
    "La Flor Dominicana",
    "La Gloria Cubana",
    "La Palina",
    "My Father",
    "Por Larrañaga",
    "Quai d'Orsay",
    "Ramon Allones",
    "Rocky Patel",
    "Romeo y Julieta",
    "Saint Luis Rey",
    "San Cristobal",
    "Sancho Panza",
    "Southern Draw",
    "Vegas Robaina",
]

_SIZE = re.compile(r"(\d+(?:[.,]\d+)?)\s*(?:\"|''|in\b|inch(?:es)?\b)?\s*[x×]\s*(\d{2})\b", re.I)
_PAREN = re.compile(r"\(([^()]*)\)")
_SHAPE_WORDS = [s for s in SHAPES if s != "other"]
# Other words for a shape: spellings and the Cuban factory names (vitolas de galera).
# These stay in the vitola name; they only pick the shape.
_SHAPE_ALIASES = {
    "panetela": "panatela",
    "piramide": "pyramid",
    "piramides": "pyramid",
    "pyramide": "pyramid",
    "double toro": "gordo",
    "laguito": "lancero",
    "julieta": "churchill",
    "prominente": "double_corona",
    "campana": "belicoso",
    "cervantes": "lonsdale",
    "toscano": "cheroot",
}


def _word_pattern(word: str) -> re.Pattern[str]:
    """'double_corona' or 'double toro' -> matches 'Double Corona(s)', 'double-toro'."""
    parts = re.split(r"[ _]", word)
    return re.compile(r"\b" + "[ _-]".join(map(re.escape, parts)) + r"s?\b")


_SHAPE_PATTERNS = [
    (_word_pattern(word), shape)
    for word, shape in [(s, s) for s in _SHAPE_WORDS] + list(_SHAPE_ALIASES.items())
]
_LEADING_WORDS = {"don", "doña", "dona", "la", "el", "los", "las", "le", "the", "san", "santa", "saint", "st.", "old"}


@dataclass
class Box:
    key: str
    name: str
    size: int | None


@dataclass
class StockRow:
    key: str
    name: str
    quantity: int
    added_at: str | None
    price: float | None
    shape_text: str
    box_code: str
    box_date: str | None
    comments: str
    box_key: str | None
    strength: str | None
    photo: tuple[str, int, int] | None  # (file, row index, image index) to read it later
    aging_goal_months: int | None = None  # 0 or missing: no goal


@dataclass
class SmokeRow:
    key: str
    name: str
    smoked_at: str | None
    overall: float | None
    ratings: dict[str, float]
    review: str
    shape_text: str
    details: dict[str, str]
    strength: str | None
    photos: list[tuple[str, int, int]] = field(default_factory=list)


@dataclass
class Backup:
    timestamp: Any
    boxes: list[Box]
    stock: list[StockRow]
    smokes: list[SmokeRow]


# ----- reading the files ------------------------------------------------------


def _documents(paths: list[Path]) -> Iterator[tuple[str, Any]]:
    """(name, parsed JSON) for every .json file, including those inside zips."""
    for path in paths:
        if zipfile.is_zipfile(path):
            with zipfile.ZipFile(path) as archive:
                for info in archive.infolist():
                    if info.is_dir() or not info.filename.lower().endswith(".json"):
                        continue
                    if Path(info.filename).name.startswith("._"):
                        continue  # macOS resource forks
                    with archive.open(info) as handle:
                        yield f"{path.name}:{info.filename}", _load(handle.read(), info.filename)
        else:
            yield path.name, _load(path.read_bytes(), path.name)


def _load(raw: bytes, name: str) -> Any:
    try:
        return json.loads(raw)
    except (ValueError, UnicodeDecodeError) as err:
        raise BackupError("backup_not_json", name=name) from err


def _sorted_chunks(paths: list[Path]) -> tuple[dict[str, Any], dict[str, list[tuple[str, dict]]]]:
    meta: dict[str, Any] | None = None
    chunks: dict[str, list[tuple[str, dict]]] = {t: [] for t in TYPES}
    for name, doc in _documents(paths):
        if isinstance(doc, dict) and "totalItems" in doc and "chunks" in doc:
            if meta is not None and meta.get("timestamp") != doc.get("timestamp"):
                raise BackupError("backup_two_backups")
            meta = doc
        elif isinstance(doc, dict) and isinstance(doc.get("metadata"), dict) and isinstance(
            doc.get("data"), list
        ):
            kind = doc["metadata"].get("itemType")
            if kind in chunks:
                chunks[kind].append((name, doc))
        else:
            raise BackupError("backup_foreign_file", name=name)
    if meta is None:
        raise BackupError("backup_no_metadata")
    if not str(meta.get("version", "")).startswith("2."):
        raise BackupError("backup_version", version=str(meta.get("version")))
    for kind, found in chunks.items():
        for name, doc in found:
            if doc["metadata"].get("timestamp") != meta.get("timestamp"):
                raise BackupError("backup_other_backup", name=name)
        expected = int((meta.get("chunks") or {}).get(kind) or 0)
        if len(found) != expected:
            raise BackupError(
                "import.backup_files",
                expected=expected,
                kind=kind,
                files=plural("import.files", expected),
                picked=plural("import.picked", len(found)),
            )
        rows = sum(len(doc["data"]) for _, doc in found)
        total = int((meta.get("totalItems") or {}).get(kind) or 0)
        if rows != total:
            raise BackupError("backup_row_count", total=total, kind=kind, rows=rows)
        found.sort(key=lambda item: item[1]["metadata"].get("chunkIndex") or 0)
    return meta, chunks


def _goal_months(value: Any) -> int | None:
    """agingGoalMonths: a whole number of months; 0, blank or nonsense is no goal."""
    months = _float(value)
    if months is None or not 0 < months < 10_000:  # also refuses nan and inf
        return None
    return min(max(round(months), 1), 1200)


def read_backup(paths: list[Path]) -> Backup:
    """Parse and check a whole backup. Photos are not decoded here."""
    meta, chunks = _sorted_chunks(paths)
    boxes = [
        Box(key=str(row.get("id")), name=_str(row.get("name")) or f"Box {row.get('id')}",
            size=_int(row.get("size")))
        for _, doc in chunks["boxes"]
        for row in doc["data"]
    ]
    stock: list[StockRow] = []
    for name, doc in chunks["humidor"]:
        for n, row in enumerate(doc["data"]):
            photos = _photo_refs(name, n, row)
            stock.append(
                StockRow(
                    key=f"h{row.get('id', n)}",
                    name=_str(row.get("cigarName")),
                    quantity=max(_int(row.get("quantity")) or 0, 0),
                    added_at=_datetime(row.get("dateAdded")),
                    price=_float(row.get("price")),
                    shape_text=_str(row.get("cigarLength")),
                    box_code=_str(row.get("boxCode")),
                    box_date=_date(row.get("boxDate")),
                    comments=_str(row.get("comments")),
                    box_key=_str(row.get("humidorId")) or None,
                    strength=strength(row.get("strength")),
                    photo=photos[0] if photos else None,
                    aging_goal_months=_goal_months(row.get("agingGoalMonths")),
                )
            )
    smokes: list[SmokeRow] = []
    for name, doc in chunks["cigars"]:
        for n, row in enumerate(doc["data"]):
            ratings = {
                key: value
                for key, label in (
                    ("draw", "drawRating"),
                    ("appearance", "appearanceRating"),
                    ("burn", "burnRating"),
                    ("aroma", "aromaRating"),
                    ("taste", "tasteRating"),
                )
                if (value := _float(row.get(label))) is not None
            }
            details = {
                key: text
                for key in (
                    "blend",
                    "visualNotes",
                    "coldDraw",
                    "firstThird",
                    "secondThird",
                    "lastThird",
                    "smokingDuration",
                    "construction",
                    "purchaseLocation",
                )
                if (text := _str(row.get(key)))
            }
            smokes.append(
                SmokeRow(
                    key=f"c{row.get('id', n)}",
                    name=_str(row.get("cigarName")),
                    smoked_at=_datetime(row.get("dateSmoked")),
                    overall=_float(row.get("overallRating")),
                    ratings=ratings,
                    review=_str(row.get("review")),
                    shape_text=_str(row.get("cigarLength")),
                    details=details,
                    strength=strength(row.get("strength")),
                    photos=_photo_refs(name, n, row),
                )
            )
    for row in [*stock, *smokes]:
        if not row.name:
            raise BackupError("backup_row_no_name", key=row.key)
    return Backup(timestamp=meta.get("timestamp"), boxes=boxes, stock=stock, smokes=smokes)


def _photo_refs(file: str, row_index: int, row: dict[str, Any]) -> list[tuple[str, int, int]]:
    data = row.get("imageData")
    if not isinstance(data, list):
        return []
    return [(file, row_index, i) for i, item in enumerate(data) if isinstance(item, str) and item]


def read_photos(paths: list[Path], refs: set[tuple[str, int, int]]) -> dict[tuple[str, int, int], bytes]:
    """Decode the photos asked for, reading the files once more."""
    wanted_files = {ref[0] for ref in refs}
    out: dict[tuple[str, int, int], bytes] = {}
    for name, doc in _documents(paths):
        if name not in wanted_files:
            continue
        for row_index, row in enumerate(doc.get("data") or []):
            for i, item in enumerate(row.get("imageData") or []):
                ref = (name, row_index, i)
                if ref in refs:
                    try:
                        out[ref] = base64.b64decode(item.split(",", 1)[-1], validate=False)
                    except ValueError:
                        continue  # a broken photo is skipped, not fatal
    return out


# ----- value helpers -------------------------------------------------------------


def _str(value: Any) -> str:
    return "" if value is None else str(value).strip()


def _int(value: Any) -> int | None:
    try:
        return int(float(value))
    except (TypeError, ValueError):
        return None


def _float(value: Any) -> float | None:
    try:
        number = float(value)
    except (TypeError, ValueError):
        return None
    return number


def _datetime(value: Any) -> str | None:
    """ISO text or a millisecond timestamp -> ISO text (UTC when the file says so)."""
    if value in (None, ""):
        return None
    if isinstance(value, (int, float)):
        return datetime.fromtimestamp(value / 1000).astimezone().isoformat()
    text = str(value).strip().replace("Z", "+00:00")
    try:
        return datetime.fromisoformat(text).isoformat()
    except ValueError:
        return None


def _date(value: Any) -> str | None:
    text = _datetime(value)
    return text[:10] if text else None


def strength(value: Any) -> str | None:
    text = re.sub(r"[\s\-/]+", "_", _str(value).lower())
    text = {"medium_to_full": "medium_full", "mild_to_medium": "mild_medium"}.get(text, text)
    return text if text in STRENGTHS else None


# ----- guesses the user checks in the preview ---------------------------------------


def split_name(name: str, known_brands: list[str] | None = None) -> tuple[str, str]:
    """'My Father Le Bijou' -> ('My Father', 'Le Bijou').

    Brands already in Vitola win, then the built-in multi-word list (longest
    first), then the first word.
    """
    clean = " ".join(name.split())
    lowered = clean.lower()
    candidates = sorted({*(known_brands or []), *MULTI_WORD_BRANDS}, key=len, reverse=True)
    for brand in candidates:
        b = " ".join(brand.split()).lower()
        if b and (lowered == b or lowered.startswith(b + " ")):
            return clean[: len(b)], clean[len(b):].strip()
    words = clean.split(" ")
    # "Don Rafael", "La Diferencia", "El Credito": the first word alone is no brand.
    take = 2 if len(words) >= 2 and words[0].lower() in _LEADING_WORDS else 1
    return " ".join(words[:take]), " ".join(words[take:])


def shape_of(text: str) -> dict[str, Any]:
    """My Humidor's size field -> shape, vitola name, length (mm) and ring.

    It is either a slug ('robusto', 'double_toro') or the user's own text
    ('Corona (Lonsdale) (6.2"x44)', 'Amazon (Gordo)').
    """
    out: dict[str, Any] = {"shape": None, "vitola_name": "", "length_mm": None, "ring_gauge": None}
    raw = text.strip()
    if not raw:
        return out
    slug = raw.lower().replace(" ", "_").replace("-", "_")
    if slug in _SHAPE_WORDS:
        out["shape"] = slug
        return out
    if slug == "double_toro":
        out["shape"] = "gordo"
        out["vitola_name"] = "Double Toro"
        return out

    rest = raw
    size = _SIZE.search(raw)
    if size:
        inches = float(size.group(1).replace(",", "."))
        # Under 12 it is inches; otherwise already millimetres.
        out["length_mm"] = round(inches * 25.4) if inches < 12 else round(inches)
        out["ring_gauge"] = int(size.group(2))
        rest = rest.replace(size.group(0), " ")

    # The last shape word wins: "Corona (Lonsdale)" is a lonsdale. A word inside a
    # longer one does not count: "Double Corona" is a double corona, not a corona.
    found: list[tuple[int, int, str]] = []
    for pattern, shape in _SHAPE_PATTERNS:
        for match in pattern.finditer(raw.lower()):
            found.append((match.start(), match.end(), shape))
    found = [
        f for f in found
        if not any(o is not f and o[0] <= f[0] and f[1] <= o[1] and o[1] - o[0] > f[1] - f[0] for o in found)
    ]
    if found:
        out["shape"] = max(found)[2]

    # Drop brackets that only held a shape word or the size; keep the rest as the name.
    def keep(match: re.Match[str]) -> str:
        inner = match.group(1).strip().lower().replace(" ", "_")
        return " " if not inner or inner in _SHAPE_WORDS else match.group(0)

    rest = " ".join(_PAREN.sub(keep, rest).split()).strip(" ,;-")
    if rest.lower().replace(" ", "_") in _SHAPE_WORDS:
        rest = ""
    if not out["shape"]:
        out["shape"] = "other"
    out["vitola_name"] = rest
    return out


def name_key(text: str) -> str:
    """For matching names: case, accents, spaces and punctuation ignored ("Padrón" == "padron")."""
    folded = "".join(
        ch for ch in unicodedata.normalize("NFKD", text.lower()) if not unicodedata.combining(ch)
    )
    return re.sub(r"[^0-9a-z]+", " ", folded.replace("ß", "ss")).strip()
