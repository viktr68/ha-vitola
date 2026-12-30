"""Texts Vitola sends as keys, and their rendering (SPEC §6c).

A `Msg` is a key plus placeholders. Keys without a dot are error texts, kept where
Home Assistant keeps them: `translations/<lang>.json` -> `exceptions.<key>.message`.
Keys with a dot are `<section>.<name>` in `strings/<lang>.json` (HA's translation files
take only HA's own categories). The panel gets messages as `{"key", "params"}` and
renders them from the same files (frontend/src/i18n/messages.ts); the backend renders
them itself for logs, action responses, the calendar and notifications.

A placeholder may itself be a message, or a list (`Items`): `{"items": [...], "sep": ", "}`.
A strings value may be `{"one": ..., "other": ...}`, picked by the `count` placeholder. The
shipped files don't use that: the panel imports them typed as plain strings, so plurals are
two keys, `<key>_one` and `<key>_other` (`plural()`), which both sides render.
"""

from __future__ import annotations

import json
from pathlib import Path
import re
from typing import Any

from .const import DOMAIN

ENGLISH = "en"
_DIR = Path(__file__).parent
_PLACEHOLDER = re.compile(r"\{(\w+)\}")


def _load(folder: str) -> dict[str, dict[str, Any]]:
    """Every language file in a folder. Read once, when the module is imported (in HA's
    import executor), so nothing reads files in the event loop. Named in lower case, as
    `_languages` asks for them ("en-GB.json" -> "en-gb")."""
    return {
        path.stem.lower(): json.loads(path.read_text(encoding="utf-8"))
        for path in sorted((_DIR / folder).glob("*.json"))
    }


TRANSLATIONS: dict[str, dict[str, Any]] = _load("translations")
STRINGS: dict[str, dict[str, Any]] = _load("strings")


def capital(text: str) -> str:
    """A text that starts a line: drinks' names are kept as they stand inside a sentence."""
    return text[:1].upper() + text[1:]


def languages() -> list[str]:
    return sorted(set(TRANSLATIONS) | set(STRINGS))


def _languages(language: str | None) -> list[str]:
    """The language ("en-GB"), its base ("sv-FI" -> "sv"), then English."""
    lang = (language or ENGLISH).replace("_", "-").lower()
    out = [lang, lang.split("-")[0], ENGLISH]
    return list(dict.fromkeys(out))


def _lookup(lang: str, key: str) -> Any:
    if "." not in key:
        entry = TRANSLATIONS.get(lang, {}).get("exceptions", {}).get(key)
        return entry.get("message") if isinstance(entry, dict) else None
    section, name = key.split(".", 1)
    return STRINGS.get(lang, {}).get(section, {}).get(name)


def template(key: str, language: str | None = ENGLISH) -> Any:
    """The text (or plural forms) for a key, falling back to English key by key."""
    for lang in _languages(language):
        value = _lookup(lang, key)
        if value:
            return value
    return None


class Items:
    """A list placeholder: rendered as its items joined by `sep`."""

    __slots__ = ("items", "sep")

    def __init__(self, items: Any, sep: str = "; ") -> None:
        self.items = list(items)
        self.sep = sep

    def as_dict(self) -> dict[str, Any]:
        return {"items": [_wire(v) for v in self.items], "sep": self.sep}

    def render(self, language: str | None = ENGLISH) -> str:
        return self.sep.join(_text(v, language) for v in self.items)

    def _key(self) -> tuple:
        return (tuple(_frozen(v) for v in self.items), self.sep)

    def __eq__(self, other: object) -> bool:
        return isinstance(other, Items) and self._key() == other._key()

    def __hash__(self) -> int:
        return hash(self._key())

    def __repr__(self) -> str:
        return f"Items({self.items!r}, sep={self.sep!r})"


class Msg:
    """A text by key, with placeholders (strings, numbers, messages or lists)."""

    __slots__ = ("key", "params")

    def __init__(self, key: str, /, **params: Any) -> None:
        self.key = key
        self.params = params

    def as_dict(self) -> dict[str, Any]:
        """The wire form the panel renders: {"key": ..., "params": {...}}."""
        return {"key": self.key, "params": {k: _wire(v) for k, v in self.params.items()}}

    def render(self, language: str | None = ENGLISH) -> str:
        return render(self, language)

    def flat(self, language: str | None = ENGLISH) -> dict[str, str]:
        """Placeholders as plain strings (nested messages rendered), as HA's errors take them."""
        return {k: _text(v, language) for k, v in self.params.items()}

    def __str__(self) -> str:
        return self.render(ENGLISH)

    def __repr__(self) -> str:
        return f"Msg({self.key!r}, {self.params!r})"

    def _key(self) -> tuple:
        return (self.key, tuple(sorted((k, _frozen(v)) for k, v in self.params.items())))

    def __eq__(self, other: object) -> bool:
        return isinstance(other, Msg) and self._key() == other._key()

    def __hash__(self) -> int:
        return hash(self._key())


def _frozen(value: Any) -> Any:
    if isinstance(value, (list, tuple)):
        return tuple(_frozen(v) for v in value)
    if isinstance(value, dict):
        return tuple(sorted((k, _frozen(v)) for k, v in value.items()))
    return value


def _wire(value: Any) -> Any:
    if isinstance(value, (Msg, Items)):
        return value.as_dict()
    if isinstance(value, (list, tuple)):
        return Items(value).as_dict()
    if isinstance(value, float):
        # Python's own text for the number, so the panel shows what English always showed.
        return str(value)
    return value


def _text(value: Any, language: str | None) -> str:
    if value is None:
        return ""
    if isinstance(value, (Msg, Items)):
        return value.render(language)
    if isinstance(value, dict) and isinstance(value.get("key"), str):
        return render(value, language)
    if isinstance(value, dict) and isinstance(value.get("items"), list):
        return str(value.get("sep", "; ")).join(_text(v, language) for v in value["items"])
    if isinstance(value, (list, tuple)):
        return Items(value).render(language)
    return str(value)


def _plural(value: Any, params: dict[str, Any]) -> str:
    if not isinstance(value, dict):
        return str(value)
    count = params.get("count")
    form = "one" if count == 1 or count == "1" else "other"
    return str(value.get(form) or value.get("other") or "")


def render(message: Msg | dict[str, Any] | str, language: str | None = ENGLISH, **params: Any) -> str:
    """A message (or a key with placeholders, or the wire form) as text in a language."""
    if isinstance(message, Msg):
        key, params = message.key, {**message.params, **params}
    elif isinstance(message, dict):
        key, params = message["key"], {**(message.get("params") or {}), **params}
    else:
        key = message
    value = template(key, language)
    if value is None:
        return key
    text = _plural(value, params)
    if "." not in key and text.endswith("."):
        # Home Assistant drops a trailing period from exception messages; so does the panel.
        text = text[:-1]
    return _PLACEHOLDER.sub(
        lambda m: _text(params[m.group(1)], language) if m.group(1) in params else m.group(0), text
    )


def wire(value: Any) -> Any:
    """A result with every message in it turned into its wire form, for the panel."""
    if isinstance(value, (Msg, Items)):
        return value.as_dict()
    if isinstance(value, dict):
        return {k: wire(v) for k, v in value.items()}
    if isinstance(value, list):
        return [wire(v) for v in value]
    return value


def plain(value: Any, language: str | None = ENGLISH) -> Any:
    """A result with every message in it rendered as text (action responses, tests)."""
    if isinstance(value, (Msg, Items)):
        return value.render(language)
    if isinstance(value, dict):
        if isinstance(value.get("key"), str) and isinstance(value.get("params"), dict) and len(value) == 2:
            return render(value, language)
        return {k: plain(v, language) for k, v in value.items()}
    if isinstance(value, list):
        return [plain(v, language) for v in value]
    return value


def plural(base: str, count: int, **params: Any) -> Msg:
    """`<base>_one` or `<base>_other`, with `count`: a plural the panel can render too."""
    return Msg(f"{base}_{'one' if count == 1 else 'other'}", count=count, **params)


# ----- errors ----------------------------------------------------------------------------


def error_parts(message: Msg) -> tuple[str, dict[str, Any]]:
    """(exception key, placeholders) for a message sent as an error.

    A strings text (one ending in a period, which Home Assistant would drop from an
    exception text) goes inside the `message` exception, whose text is only "{message}".
    """
    if "." in message.key:
        return "message", {"message": message}
    return message.key, dict(message.params)


def error_message(message: Msg) -> Msg:
    key, params = error_parts(message)
    return Msg(key, **params)


def send_error(connection: Any, msg_id: int, code: str, message: Msg) -> None:
    """A websocket error the panel translates: English message, key and placeholders."""
    error = error_message(message)
    connection.send_error(
        msg_id,
        code,
        error.render(ENGLISH),
        translation_key=error.key,
        translation_domain=DOMAIN,
        translation_placeholders=error.as_dict()["params"],
    )


def error_body(message: Msg) -> dict[str, Any]:
    """The JSON body of an HTTP error, in the same shape as a websocket error."""
    error = error_message(message)
    return {
        "message": error.render(ENGLISH),
        "translation_domain": DOMAIN,
        "translation_key": error.key,
        "translation_placeholders": error.as_dict()["params"],
    }


NOT_LOADED = Msg("not_loaded")
