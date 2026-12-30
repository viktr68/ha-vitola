"""How light or dark a wrapper is, told from its text (SPEC §9l, §13.3).

The words are in `wrapper_shades.json`, the one list the pairing guide here and the panel's
drawing (frontend/src/cigar-shape.ts) both read. First match wins, so longer phrases come
first there ("Connecticut Broadleaf" is dark). Shades run from 0 (candela) to 6 (oscuro);
`groups` puts each of them in light, medium or dark.
"""

from __future__ import annotations

import json
from pathlib import Path
import re
import unicodedata

LIGHT, MEDIUM, DARK = "light", "medium", "dark"
GROUPS = (LIGHT, MEDIUM, DARK)

# Read once, when the module is imported (in HA's import executor).
_LIST = json.loads((Path(__file__).parent / "wrapper_shades.json").read_text(encoding="utf-8"))
SHADE_GROUP: list[str] = _LIST["groups"]
_WORDS = [
    (re.compile(rf"\b(?:{'|'.join(entry['words'])})\b", re.ASCII), entry["shade"]) for entry in _LIST["words"]
]


def wrapper_shade(wrapper: str | None) -> int | None:
    """0 (lightest) … 6 (darkest), or None when the text names no shade."""
    text = unicodedata.normalize("NFD", wrapper or "")
    text = "".join(ch for ch in text if not "\u0300" <= ch <= "\u036f").lower()
    return next((shade for words, shade in _WORDS if words.search(text)), None)


def shade_group(wrapper: str | None) -> str | None:
    """"light", "medium" or "dark", or None when the text names no shade."""
    shade = wrapper_shade(wrapper)
    return None if shade is None else SHADE_GROUP[shade]
