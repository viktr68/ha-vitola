"""Assist and voice: find things by spoken name, answer in short sentences (SPEC §6b).

The intents (intent.py) and LLM tools (llm.py) are thin wrappers around the
functions here. Nothing here stores anything new or calls outside Home
Assistant; the only write is `smoke`, which does what the `vitola.smoke`
action does.
"""

from __future__ import annotations

from collections.abc import Iterable
from dataclasses import dataclass
from datetime import date, datetime
import json
from pathlib import Path
from typing import Any

from homeassistant.const import ATTR_UNIT_OF_MEASUREMENT, STATE_UNAVAILABLE, STATE_UNKNOWN
from homeassistant.core import HomeAssistant
from homeassistant.util import dt as dt_util
from homeassistant.util.hass_dict import HassKey

from . import calibration, pauses
from .const import DOMAIN
from .manager import VitolaError, VitolaManager
from .models import hidden
from .myhumidor import name_key
from . import supplies

RESPONSES_DIR = Path(__file__).parent / "assist_responses"
DEFAULT_LANGUAGE = "en"
DATA_TEXTS: HassKey[dict[str, dict[str, Any]]] = HassKey(f"{DOMAIN}_assist_texts")

# How many cigars or places one answer names before "and 3 more".
LIST_LIMIT = 3

# Each language's words live in its responses file under "words" (SPEC §6b, §6c):
#   lead: dropped from the front of a phrase only when the whole phrase matches nothing,
#         so a brand like "My Father" still matches;
#   cigar_tail / humidor_tail / shelf_tail: dropped from the end the same way;
#   endings: plural or definite endings a spoken word may carry ("padrons", "humidorn");
#   same: spoken words that mean the same as a written one;
#   humidor_types: spoken words for a humidor type ("skåpet" -> cabinet), besides the type itself.


def load_texts() -> dict[str, dict[str, Any]]:
    """Read every language's spoken texts (run in the executor)."""
    return {
        path.stem: json.loads(path.read_text(encoding="utf-8"))
        for path in sorted(RESPONSES_DIR.glob("*.json"))
    }


class Texts:
    """One language's spoken texts; a key the language lacks comes from English."""

    def __init__(self, table: dict[str, Any], fallback: dict[str, Any] | None = None) -> None:
        self.table = {**(fallback or {}), **table}
        self.language: str = DEFAULT_LANGUAGE
        words = {**(fallback or {}).get("words", {}), **table.get("words", {})}
        # Compared with spoken words after name_key (no case, accents or punctuation).
        key = lambda w: name_key(w).replace(" ", "_")  # noqa: E731
        self.lead: set[str] = {key(w) for w in words.get("lead", [])}
        self.cigar_tail: set[str] = {key(w) for w in words.get("cigar_tail", [])}
        self.humidor_tail: set[str] = {key(w) for w in words.get("humidor_tail", [])}
        self.shelf_tail: set[str] = {key(w) for w in words.get("shelf_tail", [])}
        self.endings: list[str] = sorted({key(w) for w in words.get("endings", [])}, key=len, reverse=True)
        self.same: dict[str, str] = {key(k): v for k, v in words.get("same", {}).items()}
        self.humidor_types: dict[str, str] = {key(k): v for k, v in words.get("humidor_types", {}).items()}

    def __call__(self, key: str, **values: Any) -> str:
        return self.table[key].format(**values)

    def count(self, key: str, n: int) -> str:
        return self(f"{key}_{'one' if n == 1 else 'other'}", n=n)

    def join(self, items: list[str], word: str = "and") -> str:
        if len(items) <= 1:
            return "".join(items)
        return self.table["list_sep"].join(items[:-1]) + self.table[f"list_{word}"] + items[-1]

    def limited(self, items: list[str], word: str = "and") -> str:
        """Join at most LIST_LIMIT items, then "3 more"."""
        if len(items) > LIST_LIMIT + 1:
            items = [*items[:LIST_LIMIT], self("more", n=len(items) - LIST_LIMIT)]
        return self.join(items, word)

    def ref(self, name: str) -> str:
        """A humidor as it sits in a sentence ("the Cabinet")."""
        key = name_key(name)
        if key.startswith("the ") or "'s" in name.lower():
            return name
        return self("the", name=name)

    def when(self, day: date) -> str:
        days = (dt_util.now().date() - day).days
        if days == 0:
            return self("today")
        if days == 1:
            return self("yesterday")
        if 1 < days <= 60:
            return self("days_ago", n=days)
        month = self.table["months"][day.month - 1]
        if day.year == dt_util.now().year:
            return self("on_date", day=day.day, month=month)
        return self("on_date_year", day=day.day, month=month, year=day.year)


def texts(hass: HomeAssistant, language: str | None) -> Texts:
    tables = hass.data.get(DATA_TEXTS) or {}
    lang = (language or DEFAULT_LANGUAGE).lower()
    table = tables.get(lang) or tables.get(lang.split("-")[0]) or tables[DEFAULT_LANGUAGE]
    found = lang if lang in tables else lang.split("-")[0] if lang.split("-")[0] in tables else DEFAULT_LANGUAGE
    texts_ = Texts(table, tables[DEFAULT_LANGUAGE])
    texts_.language = found
    return texts_


def english(hass: HomeAssistant | None = None) -> Texts:
    """English texts, for callers without a conversation (and tests)."""
    tables = (hass.data.get(DATA_TEXTS) if hass else None) or load_texts()
    return Texts(tables[DEFAULT_LANGUAGE])


def number(value: float) -> str:
    """68.0 -> "68", 4.5 -> "4.5"."""
    return f"{round(value, 1):g}"


@dataclass
class Reply:
    """What an intent says, and whether it changed anything."""

    speech: str
    changed: bool = False
    data: dict[str, Any] | None = None


class Ask(Exception):
    """Stop and say this instead (unknown or unclear name)."""

    def __init__(self, speech: str) -> None:
        super().__init__(speech)
        self.speech = speech


# ----- name matching ---------------------------------------------------------


def _forms(word: str, t: Texts) -> set[str]:
    """A word and its stems without the language's endings ("padrons" -> "padron", "humidorn" -> "humidor")."""
    word = t.same.get(word, word)
    out = {word}
    for ending in t.endings:
        # Keep at least three letters, so short words are not cut to nothing.
        if word.endswith(ending) and len(word) - len(ending) >= 3:
            out.add(word[: -len(ending)])
    return out


def _same(a: str, b: str, t: Texts) -> bool:
    return bool(_forms(a, t) & _forms(b, t))


def match_names(
    phrase: str, items: Iterable[tuple[str, str]], tail: set[str], t: Texts | None = None
) -> list[str]:
    """Ids of the items whose name holds every spoken word.

    Words are compared whole (no fuzzy matching: a wrong match is worse than
    none). An item whose whole name is the phrase wins over looser matches.
    """
    t = t or english()
    items = list(items)
    words = name_key(phrase).split()

    def find(spoken: list[str]) -> list[str]:
        if not spoken:
            return []
        hits: list[str] = []
        exact: list[str] = []
        for item_id, name in items:
            tokens = name_key(name).split()
            if all(any(_same(w, tok, t) for tok in tokens) for w in spoken):
                hits.append(item_id)
                if all(any(_same(w, tok, t) for w in spoken) for tok in tokens):
                    exact.append(item_id)
        return exact if len(exact) == 1 else hits

    hits = find(words)
    if not hits:
        trimmed = list(words)
        while trimmed and trimmed[0] in t.lead:
            trimmed.pop(0)
        while trimmed and trimmed[-1] in tail:
            trimmed.pop()
        if trimmed != words:
            hits = find(trimmed)
    return hits


def find_cigars(manager: VitolaManager, phrase: str, t: Texts | None = None) -> list[str]:
    """Cigars matching a spoken name, on brand, line and vitola name."""
    t = t or english(manager.hass)
    return match_names(
        phrase,
        ((cid, manager.cigar_label(cid)) for cid in manager.data["cigars"]),
        t.cigar_tail,
        t,
    )


def find_humidor(manager: VitolaManager, t: Texts, phrase: str) -> dict[str, Any]:
    """The one humidor a spoken name means; Ask when none or several."""
    humidors = manager.data["humidors"]
    ids = match_names(phrase, ((h["id"], h["name"]) for h in humidors.values()), t.humidor_tail, t)
    if not ids:
        # "the cabinet" ("skåpet") when only one humidor is a cabinet.
        words = [w for w in name_key(phrase).split() if w not in t.lead | t.humidor_tail]
        spoken = "_".join(words)
        kinds = {t.humidor_types.get(form, form) for form in _forms(spoken, t)} if spoken else set()
        ids = [h["id"] for h in humidors.values() if h["type"] in kinds]
        if len(ids) > 1:
            ids = []
    if not ids:
        raise Ask(t("no_humidor", name=phrase))
    if len(ids) > 1:
        raise Ask(t("which_humidor", list=t.join([humidors[i]["name"] for i in ids], "or")))
    return humidors[ids[0]]


# ----- stock helpers ---------------------------------------------------------


def _holdings(manager: VitolaManager, cigar_id: str) -> list[dict[str, Any]]:
    return [
        h
        for h in manager.data["holdings"].values()
        if manager.data["purchases"][h["purchase_id"]]["cigar_id"] == cigar_id
    ]


def _place_key(holding: dict[str, Any]) -> tuple[str, str, str]:
    return (holding["humidor_id"], holding["shelf"] or "", holding.get("compartment") or "")


def _places(holdings: list[dict[str, Any]]) -> list[tuple[tuple[str, str, str], int]]:
    """Stick count per humidor/shelf/compartment, biggest first."""
    counts: dict[tuple[str, str, str], int] = {}
    for h in holdings:
        counts[_place_key(h)] = counts.get(_place_key(h), 0) + h["quantity"]
    return sorted(counts.items(), key=lambda kv: -kv[1])


def _place_text(manager: VitolaManager, t: Texts, place: tuple[str, str, str]) -> str:
    humidor_id, shelf, compartment = place
    humidor = manager.data["humidors"].get(humidor_id)
    parts = [t.ref(humidor["name"] if humidor else humidor_id), shelf, compartment]
    return t.table["list_sep"].join(p for p in parts if p)


def _split_place(t: Texts, phrase: str) -> tuple[str, str | None]:
    """ "padron from the desk" -> ("padron", "the desk"), at the last place word."""
    lowered = f" {phrase.lower()} "
    for word in t.table["place_words"]:
        at = lowered.rfind(f" {word} ")
        if at > 0:
            head, tail = phrase[: at - 1].strip(), phrase[at + len(word) : ].strip()
            if head and tail:
                return head, tail
    return phrase, None


def _capital(text: str) -> str:
    return text[:1].upper() + text[1:]


# ----- the answers -----------------------------------------------------------


def count_sticks(
    manager: VitolaManager, t: Texts, cigar: str | None = None, humidor: str | None = None
) -> Reply:
    """How many sticks: in total, in a humidor, of a cigar or brand."""
    hum = find_humidor(manager, t, humidor) if humidor else None
    hum_ref = t.ref(hum["name"]) if hum else ""

    if cigar:
        ids = find_cigars(manager, cigar, t)
        if not ids:
            return Reply(t("no_cigar", name=cigar))
        stock = {
            cid: sum(
                h["quantity"]
                for h in _holdings(manager, cid)
                if hum is None or h["humidor_id"] == hum["id"]
            )
            for cid in ids
        }
        total = sum(stock.values())
        if total == 0:
            label = manager.cigar_label(ids[0]) if len(ids) == 1 else cigar
            key = "count_cigar_none_in" if hum else "count_cigar_none"
            return Reply(t(key, cigar=label, humidor=hum_ref), data={"count": 0})
        in_stock = [cid for cid, n in stock.items() if n]
        if len(in_stock) == 1:
            key = "count_cigar_in" if hum else "count_cigar"
            label = manager.cigar_label(in_stock[0])
            return Reply(t(key, n=total, cigar=label, humidor=hum_ref), data={"count": total})
        items = [
            t("count_item", n=n, cigar=manager.cigar_label(cid))
            for cid, n in sorted(stock.items(), key=lambda kv: -kv[1])
            if n
        ]
        key = "count_cigars_in" if hum else "count_cigars"
        return Reply(
            t(key, sticks=t.count("sticks", total), humidor=hum_ref, list=t.limited(items)),
            data={"count": total},
        )

    if hum:
        holdings = manager.holdings_in(hum["id"])
        total = sum(h["quantity"] for h in holdings)
        if total == 0:
            return Reply(t("count_humidor_empty", Humidor=_capital(hum_ref)), data={"count": 0})
        per_cigar: dict[str, int] = {}
        for h in holdings:
            cid = manager.data["purchases"][h["purchase_id"]]["cigar_id"]
            per_cigar[cid] = per_cigar.get(cid, 0) + h["quantity"]
        items = [
            t("count_item", n=n, cigar=manager.cigar_label(cid))
            for cid, n in sorted(per_cigar.items(), key=lambda kv: -kv[1])
        ]
        return Reply(
            t(
                "count_humidor",
                Humidor=_capital(hum_ref),
                sticks=t.count("sticks", total),
                list=t.limited(items),
            ),
            data={"count": total},
        )

    total = manager.total_sticks()
    if total == 0:
        return Reply(t("count_empty"), data={"count": 0})
    humidors = {h["humidor_id"] for h in manager.data["holdings"].values() if h["quantity"]}
    return Reply(
        t(
            "count_total",
            sticks=t.count("sticks", total),
            humidors=t.count("humidors", len(humidors)),
        ),
        data={"count": total},
    )


def where_is(manager: VitolaManager, t: Texts, cigar: str) -> Reply:
    """Where a cigar sits: humidor, shelf, compartment and count."""
    ids = find_cigars(manager, cigar, t)
    if not ids:
        return Reply(t("no_cigar", name=cigar))
    found = [(cid, _places(_holdings(manager, cid))) for cid in ids]
    found = [(cid, places) for cid, places in found if places]
    if not found:
        label = manager.cigar_label(ids[0]) if len(ids) == 1 else cigar
        return Reply(t("count_cigar_none", cigar=label))
    found.sort(key=lambda item: -sum(n for _, n in item[1]))
    lines = [
        t(
            "where_cigar",
            cigar=manager.cigar_label(cid),
            places=t.limited(
                [t("where_place", n=n, place=_place_text(manager, t, p)) for p, n in places]
            ),
        )
        for cid, places in found[:LIST_LIMIT]
    ]
    if len(found) > LIST_LIMIT:
        lines.append(t("where_more", n=len(found) - LIST_LIMIT))
    return Reply(" ".join(lines))


def _reading(
    hass: HomeAssistant,
    entity_id: str | None,
    humidor: dict[str, Any] | None = None,
    quantity: calibration.Quantity = "humidity",
) -> tuple[float, str | None] | None:
    """A linked sensor's reading, corrected by the humidor's calibration (SPEC §5b)."""
    state = hass.states.get(entity_id) if entity_id else None
    if state is None or state.state in (STATE_UNAVAILABLE, STATE_UNKNOWN):
        return None
    try:
        value = float(state.state)
    except ValueError:
        return None
    return calibration.correct(value, humidor, quantity), state.attributes.get(ATTR_UNIT_OF_MEASUREMENT)


def _range_word(humidor: dict[str, Any], humidity: float) -> str:
    if humidity < humidor["target_humidity_min"]:
        return "low"
    if humidity > humidor["target_humidity_max"]:
        return "high"
    return "in"


def _until(t: Texts, until: datetime) -> str:
    """When a pause ends, as said: "14:00", "tomorrow", "Friday", "12 January"."""
    end = dt_util.as_local(until)
    days = (end.date() - dt_util.now().date()).days
    if days <= 0:
        return t("until_today", time=f"{end:%H:%M}")
    if days == 1:
        return t("until_tomorrow")
    if days < 7:
        return t.table["weekdays"][end.weekday()]
    return t("until_date", day=end.day, month=t.table["months"][end.month - 1])


def _paused(t: Texts, humidor: dict[str, Any], humidity: float) -> str | None:
    """What to say instead of "out of range" while the humidor's alerts are paused (SPEC §13.2)."""
    if _range_word(humidor, humidity) == "in":
        return None
    if (pause := pauses.paused_at(humidor)) is None:
        return None
    until = _until(t, pause.until)
    if pause.reason == pauses.OTHER:
        return t("status_paused_other", until=until)
    return t("status_paused", until=until, reason=t(f"pause_{pause.reason}"))


def humidor_status(manager: VitolaManager, t: Texts, humidor: str | None = None) -> Reply:
    """Humidity and temperature against the target range; humidification age."""
    hass = manager.hass
    if humidor:
        chosen = [find_humidor(manager, t, humidor)]
    else:
        chosen = [h for h in manager.data["humidors"].values() if not h.get("archived")]
        if not chosen:
            return Reply(t("no_humidors"))

    if len(chosen) > 1:
        lines = []
        for hum in sorted(chosen, key=lambda h: h["name"].lower()):
            ref = _capital(t.ref(hum["name"]))
            reading = _reading(hass, hum["humidity_entity"], hum, "humidity")
            if reading is None:
                lines.append(t("status_short_none", Humidor=ref))
                continue
            state = _paused(t, hum, reading[0]) or t(f"status_short_{_range_word(hum, reading[0])}")
            lines.append(t("status_short", Humidor=ref, humidity=number(reading[0]), state=state))
        return Reply(" ".join(lines))

    hum = chosen[0]
    ref = t.ref(hum["name"])
    lines = []
    reading = _reading(hass, hum["humidity_entity"], hum, "humidity")
    if not hum["humidity_entity"]:
        lines.append(t("status_no_sensor", Humidor=_capital(ref)))
    elif reading is None:
        lines.append(t("status_no_reading", humidor=ref))
    else:
        temperature = ""
        if (temp := _reading(hass, hum["temperature_entity"], hum, "temperature")) is not None:
            value = number(temp[0]) + (f" {temp[1]}" if temp[1] else "")
            temperature = t("status_temperature", temperature=value)
        bounds = {
            "low": number(hum["target_humidity_min"]),
            "high": number(hum["target_humidity_max"]),
        }
        lines.append(
            t(
                "status",
                Humidor=_capital(ref),
                humidity=number(reading[0]),
                temperature=temperature,
                range=_paused(t, hum, reading[0]) or t(f"status_{_range_word(hum, reading[0])}", **bounds),
            )
        )
    changed = hum.get("humidification_changed_on")
    if changed and hum.get("humidification") != "none":
        lines.append(t("status_humidification", when=t.when(date.fromisoformat(changed))))
    return Reply(" ".join(lines))


async def last_smoke(
    manager: VitolaManager, t: Texts, user_id: str | None, cigar: str | None = None
) -> Reply:
    """The asking user's last smoke (or last of a cigar), with the score.

    With no user (a voice satellite), everyone's reviews count and the answer
    says whose smoke it was.
    """
    reviews = [r for r in manager.data["reviews"].values() if not hidden(r)]
    mine = user_id is not None
    if mine:
        reviews = [r for r in reviews if r["smoked_by"] == user_id]
    label = None
    if cigar:
        ids = find_cigars(manager, cigar, t)
        if not ids:
            return Reply(t("no_cigar", name=cigar))
        label = manager.cigar_label(ids[0]) if len(ids) == 1 else cigar
        reviews = [r for r in reviews if r["cigar_id"] in ids]
    latest = max(reviews, key=lambda r: (r["started_at"] or "", r["created_at"]), default=None)
    if latest is None:
        if cigar:
            return Reply(t("no_smoke_of_mine" if mine else "no_smoke_of", cigar=label))
        return Reply(t("no_smokes_mine" if mine else "no_smokes"))

    who, person = "mine", None
    if not mine:
        who = "anyone"
        if latest["smoked_by"]:
            user = await manager.hass.auth.async_get_user(latest["smoked_by"])
            if user and user.name:
                person, who = user.name, "someone"

    started = dt_util.parse_datetime(latest["started_at"] or latest["created_at"])
    when = t.when(dt_util.as_local(started).date()) if started else ""
    values = {"cigar": manager.cigar_label(latest["cigar_id"]), "when": when, "person": person}
    lines = [t(f"last_cigar_{who}" if cigar else f"last_{who}", **values)]
    score = manager.score_on_scale(latest["score"])
    if score is not None:
        lines.append(
            t(
                f"score_{who}",
                score=number(score),
                scale=manager.settings["score_scale"],
                person=person,
            )
        )
    return Reply(" ".join(lines), data={"review_id": latest["id"]})


def low_stock(manager: VitolaManager, t: Texts) -> Reply:
    """Cigars at or under their low-stock threshold, then supplies (SPEC §4d)."""
    supplies_low = [t("low_item", cigar=s["name"], n=s["count"]) for s in supplies.low(manager)]
    if not supplies_low and not any(c.get("low_stock_threshold") is not None for c in manager.data["cigars"].values()):
        return Reply(t("low_unset"))
    low = sorted(manager.low_stock(), key=lambda item: (item["remaining"], item["cigar"]))
    if not low and not supplies_low:
        return Reply(t("low_none"))
    items = [t("low_item", cigar=item["cigar"], n=item["remaining"]) for item in low] + supplies_low
    return Reply(t("low", list=t.limited(items)))


def smoke(
    manager: VitolaManager,
    t: Texts,
    cigar: str,
    humidor: str | None = None,
    shelf: str | None = None,
    compartment: str | None = None,
) -> Reply:
    """Take one stick of a named cigar out of stock. Never guesses."""
    ids = find_cigars(manager, cigar, t)
    if not ids and not humidor:
        # A sentence ending in a wildcard can swallow the place: "Padron from the desk".
        head, place = _split_place(t, cigar)
        if place and (head_ids := find_cigars(manager, head, t)):
            ids, cigar, humidor = head_ids, head, place
    if not ids:
        return Reply(t("no_cigar", name=cigar))
    if len(ids) > 1:
        names = sorted(manager.cigar_label(cid) for cid in ids)
        return Reply(t("smoke_which_cigar", list=t.limited(names, "or")))
    cigar_id = ids[0]
    label = manager.cigar_label(cigar_id)
    holdings = _holdings(manager, cigar_id)
    if not holdings:
        return Reply(t("count_cigar_none", cigar=label))

    if humidor:
        hum = find_humidor(manager, t, humidor)
        holdings = [h for h in holdings if h["humidor_id"] == hum["id"]]
        if not holdings:
            return Reply(t("count_cigar_none_in", cigar=label, humidor=t.ref(hum["name"])))
    for field, spoken in (("shelf", shelf), ("compartment", compartment)):
        if spoken:
            names = {h.get(field) or "" for h in holdings} - {""}
            keep = set(match_names(spoken, ((n, n) for n in names), t.shelf_tail, t))
            holdings = [h for h in holdings if (h.get(field) or "") in keep]
            if not holdings:
                return Reply(t("smoke_none_there", cigar=label))

    places = _places(holdings)
    if len(places) > 1:
        items = [t("where_place", n=n, place=_place_text(manager, t, p)) for p, n in places]
        return Reply(t("smoke_which_place", cigar=label, places=t.limited(items, "or")))

    # One place: the longest-resting purchase there, as vitola.smoke picks.
    holding = min(holdings, key=lambda h: (manager.resting_since(h["purchase_id"]), bool(h.get("boxed"))))
    place = _place_text(manager, t, places[0][0])
    try:
        result = manager.remove_sticks(holding["id"], 1, "smoked")
    except VitolaError as err:
        # The refusal in the conversation's language (Texts.language, when set), else English.
        return Reply(t("smoke_failed", error=err.as_message().render(t.language)))
    if result["remaining"] == 0:
        speech = t("smoked_last", cigar=label, place=place)
    else:
        speech = t("smoked", cigar=label, place=place, remaining=result["remaining"])
    return Reply(speech, changed=True, data=result)
