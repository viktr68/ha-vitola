"""Read a CSV file from a spreadsheet or another app, and guess its columns (SPEC §8a).

Plain Python with no Home Assistant, so it runs in the executor and is easy to
test. `read_sheet` turns bytes into a header and rows; `guess_mapping` says which
column holds which Vitola field; `parse_row` turns one row into values with the
mapping and options the user settled in the preview.
"""

from __future__ import annotations

import csv
from dataclasses import dataclass, field
from datetime import date, datetime, time
import io
import re
from typing import Any

from . import myhumidor
from .models import STRENGTHS
from .pairings import kind_from_text

MAX_BYTES = 5 * 1024 * 1024
MAX_ROWS = 5000
MAX_COLUMNS = 200
DELIMITERS = (",", ";", "\t")
KINDS = ("stock", "journal")
LENGTH_UNITS = ("auto", "in", "mm")
DATE_ORDERS = ("auto", "ymd", "dmy", "mdy")
DECIMALS = ("auto", ".", ",")
SCORE_SCALES = ("auto", "5", "10", "100")
GOAL_UNITS = ("days", "weeks", "months")


class SheetError(ValueError):
    """The file can't be read as a sheet. `key` is an exceptions key (SPEC §6c)."""

    def __init__(self, key: str, /, **params: Any) -> None:
        self.key = key
        self.params = params
        super().__init__(key)


# ----- fields -----------------------------------------------------------------------

# What a cigar is; read from stock and journal files alike.
CIGAR_FIELDS = (
    "name", "brand", "line", "vitola_name", "shape", "size", "length", "ring",
    "wrapper", "country", "strength", "published_rating",
)
STOCK_FIELDS = (
    "quantity", "price_each", "price_total", "currency", "bought_on", "into_humidor_on",
    "store", "humidor", "shelf", "box_code", "box_date", "aging_goal", "aging_goal_unit",
    "smoke_by", "smoke_window", "smoke_window_unit", "notes",
)
JOURNAL_FIELDS = (
    "smoked_at", "score", "score_scale", "notes", "duration", "drink", "drink_kind", "place",
    "would_buy_again", "favorite", "first_third", "second_third", "final_third",
)


def fields_for(kind: str) -> tuple[str, ...]:
    return CIGAR_FIELDS + (STOCK_FIELDS if kind == "stock" else JOURNAL_FIELDS)


# Header names, compared after `myhumidor.name_key` (case, accents and punctuation
# ignored, so "Length (in)" is "length in"). English and Swedish; Vitola's own
# export columns are here too, so its CSVs come back mapped right.
_COMMON = {
    "name": ["name", "cigar", "cigar name", "cigarr", "cigarrnamn", "namn", "product", "produkt", "benamning"],
    "brand": ["brand", "maker", "manufacturer", "marke", "varumarke", "tillverkare", "fabrikat"],
    "line": ["line", "series", "serie", "linje", "product line", "blend name"],
    "vitola_name": ["vitola", "vitola name", "vitola namn", "vitolanamn", "size name"],
    "shape": ["shape", "form", "format", "formato", "type of cigar"],
    "size": ["size", "dimensions", "storlek", "matt", "length x ring"],
    "length": [
        "length", "length mm", "length in", "length inches", "length inch", "langd", "langd mm",
        "langd tum", "langd i tum", "lenght",
    ],
    "ring": ["ring", "ring gauge", "ringgauge", "rg", "gauge", "ringmatt", "ring matt", "diameter"],
    "wrapper": ["wrapper", "wrapper leaf", "tackblad"],
    "country": ["country", "country of origin", "origin", "land", "ursprung", "ursprungsland"],
    "strength": ["strength", "styrka"],
    "published_rating": [
        "published rating", "ca rating", "cigar aficionado", "cigar aficionado rating", "magazine rating",
        "publicerat betyg", "tidningens betyg",
    ],
}
_STOCK = {
    "quantity": [
        "quantity", "qty", "count", "sticks", "number", "in stock", "antal", "st", "styck", "stycken",
        "kvantitet", "i lager", "lager", "number of sticks", "antal cigarrer",
    ],
    "price_each": [
        "price per stick", "price each", "unit price", "price stick", "per stick", "price", "cost",
        "styckpris", "pris per styck", "pris st", "pris", "pris per cigarr", "kostnad",
    ],
    "price_total": ["price total", "total price", "total", "total cost", "totalpris", "summa", "totalt"],
    "currency": ["currency", "valuta", "cur"],
    "bought_on": [
        "bought on", "purchase date", "purchased", "purchased on", "date bought", "date purchased",
        "received", "received on", "date added", "added", "date", "kopt", "kopdatum", "inkopt",
        "inkopsdatum", "datum", "tillagd", "mottagen",
    ],
    "into_humidor_on": ["into humidor on", "into humidor", "in humidor since", "i humidorn", "i humidor"],
    "store": [
        "store", "shop", "retailer", "seller", "vendor", "bought at", "purchased from", "butik",
        "affar", "handlare", "inkopsstalle", "kopt hos",
    ],
    "humidor": ["humidor", "location", "storage", "skap", "forvaring", "plats"],
    "shelf": ["shelf", "tray", "drawer", "hylla"],
    "box_code": ["box code", "boxkod", "ladkod", "factory code"],
    "box_date": ["box date", "boxdatum", "laddatum"],
    "aging_goal": ["aging goal", "rest goal", "aging", "age goal", "lagringsmal", "lagring", "vila", "vilomal"],
    "aging_goal_unit": ["aging goal unit", "aging unit", "rest goal unit", "lagringsenhet", "enhet", "enhet for lagringsmal", "lagringsmal enhet"],
    "smoke_by": ["smoke by", "smoke before", "drink by", "best before", "rok senast", "rok fore", "rokes senast"],
    "smoke_window": ["smoke window", "smoke within", "rokfonster", "rok inom"],
    "smoke_window_unit": ["smoke window unit", "smoke within unit", "rokfonster enhet", "enhet for rokfonster", "enhet for rok inom"],
    "notes": ["notes", "note", "comments", "comment", "anteckningar", "anteckning", "kommentar", "kommentarer"],
}
_JOURNAL = {
    "smoked_at": [
        "smoked at", "smoked on", "smoked", "date smoked", "date", "when", "datum", "rokt", "rokdatum",
        "rokt den", "tid",
    ],
    "score": ["score", "rating", "overall", "overall rating", "grade", "points", "betyg", "poang", "omdome betyg", "omdomesbetyg"],
    "score_scale": ["score scale", "scale", "rating scale", "skala", "betygsskala"],
    "notes": [
        "summary", "notes", "note", "review", "comments", "comment", "tasting notes", "sammanfattning",
        "anteckningar", "recension", "omdome", "kommentar", "kommentarer",
    ],
    "duration": ["duration", "duration min", "minutes", "smoking time", "time", "minuter", "roktid", "langd min"],
    "drink": ["pairing drink", "drink", "pairing", "dryck", "dryck till", "dryckesval"],
    "drink_kind": ["pairing kind", "drink kind", "kind of drink", "drink type", "dryckessort", "sorts dryck", "typ av dryck"],
    "place": ["place", "location", "where", "plats", "var"],
    "would_buy_again": ["would buy again", "buy again", "kopa igen", "kopa igen"],
    "favorite": ["favorite", "favourite", "fav", "favorit"],
    "first_third": ["first third", "1st third", "forsta tredjedelen", "forsta tredjedel"],
    "second_third": ["second third", "2nd third", "andra tredjedelen", "andra tredjedel"],
    "final_third": ["final third", "last third", "3rd third", "sista tredjedelen", "sista tredjedel"],
}


def _aliases(kind: str) -> dict[str, list[str]]:
    return _COMMON | (_STOCK if kind == "stock" else _JOURNAL)


# ----- reading ----------------------------------------------------------------------


@dataclass
class Sheet:
    headers: list[str]
    rows: list[tuple[int, list[str]]]  # (line in the file, cells)
    delimiter: str
    encoding: str


def decode(raw: bytes) -> tuple[str, str]:
    """UTF-16 or UTF-8 (with or without BOM), else Windows/Latin-1."""
    if raw.startswith((b"\xff\xfe", b"\xfe\xff")):
        return raw.decode("utf-16"), "utf-16"
    try:
        return raw.decode("utf-8-sig"), "utf-8"
    except UnicodeDecodeError:
        pass
    try:
        return raw.decode("cp1252"), "latin-1"
    except UnicodeDecodeError:
        return raw.decode("latin-1"), "latin-1"


def _count_outside_quotes(line: str, char: str) -> int:
    count, quoted = 0, False
    for ch in line:
        if ch == '"':
            quoted = not quoted
        elif ch == char and not quoted:
            count += 1
    return count


def sniff_delimiter(first_line: str) -> str:
    counts = {d: _count_outside_quotes(first_line, d) for d in DELIMITERS}
    best = max(DELIMITERS, key=lambda d: counts[d])
    return best if counts[best] else ","


def read_sheet(raw: bytes) -> Sheet:
    if len(raw) > MAX_BYTES:
        raise SheetError("csv_too_big", mb=MAX_BYTES // (1024 * 1024))
    text, encoding = decode(raw)
    if "\x00" in text:
        raise SheetError("csv_not_text")
    lines = text.splitlines()
    # Excel's "sep=;" first line names the delimiter.
    delimiter = None
    if lines and re.fullmatch(r"sep=.", lines[0].strip(), re.I):
        delimiter = lines[0].strip()[4]
        lines[0] = ""  # kept as a blank line so line numbers stay the file's
        text = "\n".join(lines)
    first = next((ln for ln in lines if ln.strip()), None)
    if first is None:
        raise SheetError("csv_empty")
    delimiter = delimiter or sniff_delimiter(first)
    reader = csv.reader(io.StringIO(text), delimiter=delimiter)
    headers: list[str] | None = None
    rows: list[tuple[int, list[str]]] = []
    try:
        for cells in reader:
            line = reader.line_num
            cells = [c.strip() for c in cells]
            if not any(cells):
                continue
            if headers is None:
                if len(cells) > MAX_COLUMNS:
                    raise SheetError("csv_too_wide", max=MAX_COLUMNS)
                headers = [c or f"#{i + 1}" for i, c in enumerate(cells)]
                continue
            if len(rows) >= MAX_ROWS:
                raise SheetError("csv_too_many_rows", max=MAX_ROWS)
            rows.append((line, cells[:MAX_COLUMNS]))
    except csv.Error as err:
        raise SheetError("csv_unreadable", error=str(err)) from err
    if headers is None:
        raise SheetError("csv_empty")
    if not rows:
        raise SheetError("csv_no_rows")
    return Sheet(headers=headers, rows=rows, delimiter=delimiter, encoding=encoding)


# ----- guessing ---------------------------------------------------------------------


def guess_kind(headers: list[str]) -> str:
    """A journal has a score or a smoked date and no stick count."""
    keys = {myhumidor.name_key(h) for h in headers}
    has = lambda kind, f: bool(keys & set(_aliases(kind)[f]))  # noqa: E731
    if not has("stock", "quantity") and (has("journal", "score") or has("journal", "smoked_at")):
        return "journal"
    return "stock"


def guess_mapping(headers: list[str], kind: str) -> dict[str, int | None]:
    """field -> column index. Each column serves one field; the first alias found wins."""
    keys = [myhumidor.name_key(h) for h in headers]
    used: set[int] = set()
    out: dict[str, int | None] = {}
    aliases = _aliases(kind)
    for name in fields_for(kind):
        out[name] = None
        for alias in aliases.get(name, []):
            hit = next((i for i, k in enumerate(keys) if k == alias and i not in used), None)
            if hit is not None:
                out[name] = hit
                used.add(hit)
                break
    # Brand given: a "name" column is only for when there is none.
    return out


def guess_length_unit(headers: list[str], mapping: dict[str, int | None]) -> str:
    column = mapping.get("length")
    if column is None:
        return "auto"
    key = myhumidor.name_key(headers[column])
    if key.endswith(" mm"):
        return "mm"
    if re.search(r"\b(in|inch|inches|tum)$", key):
        return "in"
    return "auto"


# ----- values -----------------------------------------------------------------------

_NUMBER_CHARS = re.compile(r"[^0-9,.\-]")


def detect_decimal(cells: list[str]) -> str:
    comma = sum(1 for c in cells if re.search(r"\d,\d{1,2}(?!\d)", c) and "." not in c)
    dot = sum(1 for c in cells if re.search(r"\d\.\d{1,2}(?!\d)", c) and "," not in c)
    return "," if comma > dot else "."


def number(text: str, decimal: str) -> float | None:
    """'12,50 kr' with ',' -> 12.5; '1,234.50' with '.' -> 1234.5. None if no number."""
    clean = _NUMBER_CHARS.sub("", text.replace("−", "-"))
    if not re.search(r"\d", clean):
        return None
    if decimal == ",":
        clean = clean.replace(".", "").replace(",", ".")
    else:
        clean = clean.replace(",", "")
    try:
        return float(clean)
    except ValueError:
        return None


_FRACTION = re.compile(r"(\d+)?\s*(?:(\d+)\s*/\s*(\d+)|([½¼¾⅛⅜⅝⅞]))")
_VULGAR = {"½": 0.5, "¼": 0.25, "¾": 0.75, "⅛": 0.125, "⅜": 0.375, "⅝": 0.625, "⅞": 0.875}


def length_mm(text: str, unit: str, decimal: str) -> float | None:
    """'6 1/2', '6½"', '6,5', '152 mm' -> millimetres. Auto: under 12 is inches."""
    if not text:
        return None
    lowered = text.lower()
    value: float | None = None
    fraction = _FRACTION.search(text)
    if fraction and (fraction.group(2) or fraction.group(4)):
        whole = float(fraction.group(1) or 0)
        part = _VULGAR[fraction.group(4)] if fraction.group(4) else int(fraction.group(2)) / max(int(fraction.group(3)), 1)
        value = whole + part
    else:
        value = number(text, decimal)
    if value is None or value <= 0:
        return None
    if "mm" in lowered or "cm" in lowered:
        is_inches = False
        if "cm" in lowered:
            value *= 10
    elif '"' in text or "in" in lowered or "tum" in lowered:
        is_inches = True
    else:
        is_inches = value < 12 if unit == "auto" else unit == "in"
    return float(round(value * 25.4 if is_inches else value))


def detect_date_order(cells: list[str]) -> str:
    parts = [m.groups() for c in cells if (m := re.match(r"\s*(\d{1,4})[-./](\d{1,2})[-./](\d{1,4})", c))]
    if not parts or all(len(a) == 4 for a, _, _ in parts):
        return "ymd"
    if any(int(a) > 12 for a, _, c in parts if len(a) < 4):
        return "dmy"
    if any(int(b) > 12 for a, b, _ in parts if len(a) < 4):
        return "mdy"
    slashes = sum(1 for c in cells if "/" in c)
    return "mdy" if slashes > len(cells) / 2 else "dmy"


def date_time(text: str, order: str) -> tuple[date, time | None] | None:
    """A date with an optional time, in the file's order. ISO with a zone keeps its zone."""
    text = text.strip()
    if not text:
        return None
    match = re.match(
        r"(\d{1,4})[-./](\d{1,2})[-./](\d{1,4})(?:[ T]+(\d{1,2})[:.](\d{2})(?:[:.](\d{2}))?)?", text
    )
    if not match:
        return None
    a, b, c = match.group(1), match.group(2), match.group(3)
    if len(a) == 4 or order == "ymd":
        y, m, d = int(a), int(b), int(c)
    elif order == "mdy":
        m, d, y = int(a), int(b), int(c)
    else:
        d, m, y = int(a), int(b), int(c)
    if y < 100:
        y += 2000
    try:
        day = date(y, m, d)
        at = time(int(match.group(4)), int(match.group(5))) if match.group(4) else None
    except ValueError:
        return None
    return day, at


def strength(text: str) -> str | None:
    found = myhumidor.strength(text)
    if found:
        return found
    key = myhumidor.name_key(text)
    words = {
        "latt": "mild", "light": "mild", "mild": "mild",
        "mild medel": "mild_medium", "latt medel": "mild_medium", "mild medium": "mild_medium",
        "medel": "medium", "medium": "medium", "mellan": "medium",
        "medel kraftig": "medium_full", "medium full": "medium_full", "medium to full": "medium_full",
        "mild to medium": "mild_medium",
        "kraftig": "full", "stark": "full", "full": "full", "strong": "full", "full bodied": "full",
    }
    if key in words:
        return words[key]
    if re.fullmatch(r"[1-5]", key):
        return STRENGTHS[int(key) - 1]
    return None


def goal_unit(text: str) -> str | None:
    key = myhumidor.name_key(text)
    for unit, words in (
        ("days", ("d", "day", "days", "dag", "dagar")),
        ("weeks", ("w", "wk", "week", "weeks", "v", "vecka", "veckor")),
        ("months", ("m", "mo", "month", "months", "man", "manad", "manader")),
    ):
        if key in words:
            return unit
    return None


def window_unit(text: str) -> str | None:
    """A smoke-by window's unit: a goal unit, or years."""
    if myhumidor.name_key(text) in ("y", "yr", "yrs", "year", "years", "ar"):
        return "years"
    return goal_unit(text)


def yes_no_maybe(text: str) -> str | None:
    key = myhumidor.name_key(text)
    if key in ("yes", "y", "ja", "j", "true", "1", "x"):
        return "yes"
    if key in ("no", "n", "nej", "false", "0"):
        return "no"
    if key in ("maybe", "kanske", "perhaps"):
        return "maybe"
    return None


def minutes(text: str) -> int | None:
    match = re.fullmatch(r"\s*(\d{1,2})[:.h]\s*(\d{2})\s*(?:min)?\s*", text)
    if match:
        return int(match.group(1)) * 60 + int(match.group(2))
    hours = re.search(r"(\d+(?:[.,]\d+)?)\s*(?:h|tim|hour)", text, re.I)
    mins = re.search(r"(\d+)\s*(?:m(?!o)|min)", text, re.I)
    if hours or mins:
        total = (float(hours.group(1).replace(",", ".")) * 60 if hours else 0) + (int(mins.group(1)) if mins else 0)
        return round(total)
    value = number(text, ".")
    return round(value) if value is not None else None


# ----- one row ----------------------------------------------------------------------


@dataclass
class Options:
    kind: str = "stock"
    decimal: str = "."
    date_order: str = "ymd"
    length_unit: str = "auto"
    score_scale: str = "auto"
    goal_unit: str = "months"


@dataclass
class Row:
    key: str
    line: int
    values: dict[str, Any] = field(default_factory=dict)
    errors: list[str] = field(default_factory=list)  # the row can't be imported
    dropped: list[dict[str, str]] = field(default_factory=list)  # {field, value}: left out


def cell(cells: list[str], mapping: dict[str, int | None], name: str) -> str:
    column = mapping.get(name)
    if column is None or column >= len(cells):
        return ""
    return cells[column].strip()


def resolve_options(sheet: Sheet, mapping: dict[str, int | None], given: dict[str, Any]) -> Options:
    """The user's options with every "auto" settled from the file, except length (per value)."""
    kind = given.get("kind") if given.get("kind") in KINDS else guess_kind(sheet.headers)
    numeric = [f for f in ("price_each", "price_total", "length", "score") if mapping.get(f) is not None]
    decimal = given.get("decimal")
    if decimal not in (".", ","):
        decimal = detect_decimal([cell(c, mapping, f) for _, c in sheet.rows for f in numeric])
    order = given.get("date_order")
    if order not in ("ymd", "dmy", "mdy"):
        dates = [f for f in ("bought_on", "into_humidor_on", "box_date", "smoked_at") if mapping.get(f) is not None]
        order = detect_date_order([v for _, c in sheet.rows for f in dates if (v := cell(c, mapping, f))])
    unit = given.get("length_unit") if given.get("length_unit") in LENGTH_UNITS else "auto"
    scale = str(given.get("score_scale") or "auto")
    if scale not in SCORE_SCALES:
        scale = "auto"
    if scale == "auto" and mapping.get("score") is not None and mapping.get("score_scale") is None:
        top = max(
            (v for _, c in sheet.rows if (v := _score_number(cell(c, mapping, "score"), decimal)) is not None),
            default=0,
        )
        scale = "5" if top <= 5 else "10" if top <= 10 else "100"
    unit_goal = given.get("goal_unit") if given.get("goal_unit") in GOAL_UNITS else "months"
    return Options(kind=kind, decimal=decimal, date_order=order, length_unit=unit, score_scale=scale, goal_unit=unit_goal)


def _score_number(text: str, decimal: str) -> float | None:
    if "/" in text:
        return None  # "4/5" carries its own scale
    return number(text, decimal)


def score(text: str, options: Options, row_scale: str) -> float | None:
    """A score on the file's scale -> 0-100. '4/5' and '88/100' carry their own scale."""
    if not text:
        return None
    match = re.fullmatch(r"\s*([\d.,]+)\s*/\s*(\d+)\s*", text)
    if match:
        value = number(match.group(1), options.decimal)
        top = float(match.group(2))
    else:
        value = number(text, options.decimal)
        scale = row_scale if row_scale in ("5", "10", "100") else options.score_scale
        top = float(scale if scale != "auto" else 100)
    if value is None or not top or value < 0 or value > top:
        raise ValueError
    return round(value / top * 100, 1)


def parse_row(line: int, cells: list[str], mapping: dict[str, int | None], options: Options) -> Row:
    row = Row(key=f"r{line}", line=line)
    get = lambda name: cell(cells, mapping, name)  # noqa: E731
    v = row.values

    def drop(name: str) -> None:
        row.dropped.append({"field": name, "value": get(name)[:80]})

    # The cigar.
    brand, line_name = get("brand"), get("line")
    if not brand and get("name"):
        brand, rest = myhumidor.split_name(get("name"))
        line_name = line_name or rest
    v["brand"] = " ".join(brand.split())
    v["line"] = " ".join(line_name.split())
    v["vitola_name"] = " ".join(get("vitola_name").split())
    v["wrapper"] = get("wrapper")
    v["country"] = get("country")
    v["shape"] = None
    v["length_mm"] = None
    v["ring_gauge"] = None
    if get("shape"):
        found = myhumidor.shape_of(get("shape"))
        v["shape"] = found["shape"]
        v["length_mm"], v["ring_gauge"] = found["length_mm"], found["ring_gauge"]
    elif v["vitola_name"]:
        # A factory name ("Laguito No. 1") or a shape word in the vitola name picks the shape.
        found = myhumidor.shape_of(v["vitola_name"])
        v["shape"] = found["shape"] if found["shape"] != "other" else None
    if get("size"):
        found = myhumidor.shape_of(get("size"))
        if found["length_mm"]:
            v["length_mm"], v["ring_gauge"] = found["length_mm"], found["ring_gauge"]
        else:
            drop("size")
    if get("length"):
        mm = length_mm(get("length"), options.length_unit, options.decimal)
        if mm is None or not 40 <= mm <= 400:
            drop("length")
        else:
            v["length_mm"] = mm
    if get("ring"):
        ring = number(get("ring"), options.decimal)
        if ring is None or not 10 <= ring <= 100:
            drop("ring")
        else:
            v["ring_gauge"] = round(ring)
    v["strength"] = None
    if get("strength"):
        v["strength"] = strength(get("strength"))
        if v["strength"] is None:
            drop("strength")
    v["published_rating"] = None
    if get("published_rating"):
        rating = number(get("published_rating"), options.decimal)
        if rating is None or rating != int(rating) or not 0 <= rating <= 100:
            drop("published_rating")
        else:
            v["published_rating"] = int(rating)
    if not v["brand"]:
        row.errors.append("no_brand")

    if options.kind == "stock":
        _stock(row, get, options, drop)
    else:
        _journal(row, get, options, drop)
    return row


def _date(get, name: str, options: Options, drop) -> str | None:
    if not get(name):
        return None
    parsed = date_time(get(name), options.date_order)
    if parsed is None:
        drop(name)
        return None
    return parsed[0].isoformat()


def _stock(row: Row, get, options: Options, drop) -> None:
    v = row.values
    if get("quantity"):
        quantity = number(get("quantity"), options.decimal)
        if quantity is None or quantity != int(quantity):
            row.errors.append("bad_quantity")
            v["quantity"] = 0
        else:
            v["quantity"] = int(quantity)
            if quantity < 1:
                row.errors.append("none_left")
    else:
        v["quantity"] = 1  # no count column: one stick per row
    for name in ("price_each", "price_total"):
        v[name] = None
        if get(name):
            price = number(get(name), options.decimal)
            if price is None or price < 0:
                drop(name)
            else:
                v[name] = price
    each, total, quantity = v.pop("price_each"), v.pop("price_total"), v["quantity"]
    v["price_total"] = round(each * quantity, 2) if each is not None else total
    v["currency"] = get("currency").upper()[:3] or None
    if v["currency"] and not re.fullmatch(r"[A-Z]{3}", v["currency"]):
        drop("currency")
        v["currency"] = None
    v["bought_on"] = _date(get, "bought_on", options, drop)
    v["into_humidor_on"] = _date(get, "into_humidor_on", options, drop) or v["bought_on"]
    v["box_date"] = _date(get, "box_date", options, drop)
    v["box_code"] = get("box_code")
    v["store"] = get("store")
    v["humidor"] = get("humidor")
    v["shelf"] = get("shelf")
    v["notes"] = get("notes")
    v["aging_goal"] = None
    v["aging_goal_unit"] = options.goal_unit
    if get("aging_goal"):
        goal = number(get("aging_goal"), options.decimal)
        if goal is None or goal < 1 or goal != int(goal) or goal > 1000:
            drop("aging_goal")
        else:
            v["aging_goal"] = int(goal)
            unit = goal_unit(get("aging_goal_unit")) if get("aging_goal_unit") else None
            if get("aging_goal_unit") and unit is None:
                drop("aging_goal_unit")
            v["aging_goal_unit"] = unit or options.goal_unit
    # A window, or a date: never both. Vitola's own stock CSV gives the date a window works
    # out to beside the window, so the window wins and the date is only read without one.
    v["smoke_by"], v["smoke_window"], v["smoke_window_unit"] = None, None, "years"
    if get("smoke_window"):
        window = number(get("smoke_window"), options.decimal)
        if window is None or window < 1 or window != int(window) or window > 1000:
            drop("smoke_window")
        else:
            v["smoke_window"] = int(window)
            unit = window_unit(get("smoke_window_unit")) if get("smoke_window_unit") else None
            if get("smoke_window_unit") and unit is None:
                drop("smoke_window_unit")
            v["smoke_window_unit"] = unit or "years"
    if v["smoke_window"] is None:
        v["smoke_by"] = _date(get, "smoke_by", options, drop)


def _journal(row: Row, get, options: Options, drop) -> None:
    v = row.values
    v["smoked_on"], v["smoked_time"] = None, None
    if get("smoked_at"):
        parsed = date_time(get("smoked_at"), options.date_order)
        if parsed is None:
            drop("smoked_at")
        else:
            v["smoked_on"] = parsed[0].isoformat()
            v["smoked_time"] = parsed[1].strftime("%H:%M") if parsed[1] else None
    v["score"] = None
    if get("score"):
        try:
            v["score"] = score(get("score"), options, get("score_scale"))
        except ValueError:
            drop("score")
    v["duration_min"] = None
    if get("duration"):
        mins = minutes(get("duration"))
        if mins is None or not 0 <= mins <= 600:
            drop("duration")
        else:
            v["duration_min"] = mins
    v["notes"] = get("notes")
    v["drink"] = get("drink")
    v["drink_kind"] = None
    if get("drink_kind"):
        v["drink_kind"] = kind_from_text(get("drink_kind"))
        if v["drink_kind"] is None:
            drop("drink_kind")
    v["place"] = get("place")
    v["would_buy_again"] = None
    if get("would_buy_again"):
        v["would_buy_again"] = yes_no_maybe(get("would_buy_again"))
        if v["would_buy_again"] is None:
            drop("would_buy_again")
    v["favorite"] = yes_no_maybe(get("favorite")) == "yes" if get("favorite") else False
    for third in ("first_third", "second_third", "final_third"):
        v[third] = get(third)


def cigar_key(values: dict[str, Any]) -> str:
    """Rows of the same brand, line and vitola name are one cigar."""
    return "|".join(myhumidor.name_key(values.get(k) or "") for k in ("brand", "line", "vitola_name"))
