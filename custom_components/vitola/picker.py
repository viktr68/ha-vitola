"""What should I smoke? (SPEC §9c). Pure ranking over stored data: reads only.

`suggest()` takes the store's data, today's date and the answers, and returns
the suggestions in order with a plain reason for each, or, when nothing fits,
which answer ruled everything out. No HA state, no outside requests.
"""

from __future__ import annotations

from dataclasses import dataclass, field, replace
from datetime import date
import random
from statistics import median
from typing import Any

from . import aging, like
from .messages import Items, Msg, plural
from .models import hidden

PREF_LIKED = "liked"
PREF_NEW = "new"
PREFERENCES = [PREF_LIKED, PREF_NEW]

# "Liked": an average score at or above this (0-100), a favorite, or "buy again: yes".
LIKED_SCORE = 85

DEFAULT_LIMIT = 5
MAX_LIMIT = 50

# Usual size per shape (length mm, ring), used for the time estimate when the
# cigar has no length or ring of its own. Shapes that vary too much have none.
SHAPE_SIZES: dict[str, tuple[float, int]] = {
    "cigarillo": (102, 26),
    "petit_corona": (114, 42),
    "corona": (143, 42),
    "corona_gorda": (143, 46),
    "rothschild": (114, 50),
    "robusto": (127, 50),
    "toro": (152, 52),
    "churchill": (178, 48),
    "double_corona": (194, 49),
    "lancero": (191, 38),
    "lonsdale": (165, 42),
    "panatela": (152, 34),
    "gordo": (152, 60),
    "belicoso": (140, 52),
    "torpedo": (156, 52),
    "pyramid": (156, 52),
    "perfecto": (127, 50),
    "salomon": (184, 57),
    "cheroot": (102, 36),
}

# Aging state order: past its window, window closing (smoke those before they fade,
# SPEC §4a), ready, then no goal, then resting, then fresh.
_STATE_RANK = {
    aging.STATE_PAST: 0,
    aging.STATE_CLOSING: 1,
    aging.STATE_READY: 2,
    None: 3,
    aging.STATE_RESTING: 4,
    aging.STATE_FRESH: 5,
}

# The order answers are named in when nothing fits.
FILTER_KEYS = ["like", "minutes", "strength", "humidors", "ready_only", "preference", "include_last"]


@dataclass(frozen=True)
class Answers:
    """The picker's questions; every one is optional."""

    minutes: int | None = None
    strength: tuple[str, ...] = ()
    humidors: tuple[str, ...] = ()
    ready_only: bool = False
    preference: str | None = None
    include_last: bool = False
    # Something like… (§9k): a cigar id; narrows to cigars alike enough, ranks by how alike.
    like_cigar_id: str | None = None

    def active(self) -> list[str]:
        """Answers that narrow anything (include_last is "on" when off)."""
        out = []
        if self.like_cigar_id:
            out.append("like")
        if self.minutes is not None:
            out.append("minutes")
        if self.strength:
            out.append("strength")
        if self.humidors:
            out.append("humidors")
        if self.ready_only:
            out.append("ready_only")
        if self.preference:
            out.append("preference")
        if not self.include_last:
            out.append("include_last")
        return out

    def without(self, key: str) -> Answers:
        empty = {
            "minutes": None,
            "strength": (),
            "humidors": (),
            "ready_only": False,
            "preference": None,
            "include_last": True,
            "like": None,
        }
        field_name = "like_cigar_id" if key == "like" else key
        return replace(self, **{field_name: empty[key]})


# ----- time estimate ---------------------------------------------------------------------


def _round5(minutes: float) -> int:
    return max(10, int(5 * round(minutes / 5)))


def size_minutes(cigar: dict[str, Any]) -> int | None:
    """length in inches × ring ÷ 5, rounded to 5 min; the shape's usual size fills gaps."""
    length, ring = cigar.get("length_mm"), cigar.get("ring_gauge")
    usual = SHAPE_SIZES.get(cigar.get("shape") or "")
    if not length and usual:
        length = usual[0]
    if not ring and usual:
        ring = usual[1]
    if not length or not ring:
        return None
    return _round5(float(length) / 25.4 * int(ring) / 5)


def estimate(cigar: dict[str, Any], reviews: list[dict[str, Any]]) -> dict[str, Any]:
    """{minutes, source, smokes}: your own median duration, else from the size."""
    durations = [r["duration_min"] for r in reviews if r.get("duration_min")]
    if durations:
        return {"minutes": _round5(median(durations)), "source": "reviews", "smokes": len(durations)}
    minutes = size_minutes(cigar)
    if minutes is None:
        return {"minutes": None, "source": None, "smokes": 0}
    has_own = cigar.get("length_mm") and cigar.get("ring_gauge")
    return {"minutes": minutes, "source": "size" if has_own else "shape", "smokes": 0}


# ----- text ------------------------------------------------------------------------------
# Texts are messages (strings/<lang>.json "picker"): the panel renders them in the user's
# language, vitola.suggest_smoke in the server's (SPEC §6c).


def span_text(days: int) -> Msg:
    """'3 weeks', '4 months', '1 year 2 months' (as the panel's spanText)."""
    if days >= 365:
        years = days // 365
        months = int((days - years * 365) / 30.44)
        if months:
            return Msg("picker.span_years_months", years=plural("picker.years", years), months=plural("picker.months", months))
        return plural("picker.years", years)
    if days >= 60:
        return plural("picker.months", int(days / 30.44))
    if days >= 14:
        return plural("picker.weeks", days // 7)
    return plural("picker.days", days)


def _score_on_scale(score: float, scale: str) -> str:
    value = score * int(scale) / 100
    if scale == "100":
        return str(int(round(value)))
    text = f"{round(value, 1):g}"
    return f"{text} ★" if scale == "5" else text


def _reason(s: dict[str, Any], scale: str) -> Msg:
    state = s["aging_state"]
    days = s["rested_days"]
    span = span_text(days) if days else None
    rested = Msg("picker.rested", span=span) if days else Msg("picker.since_today")
    if state == aging.STATE_PAST:
        rest = Msg("picker.past", rested=rested)
    elif state == aging.STATE_CLOSING:
        left = s["days_to_smoke_by"]
        rest = (
            Msg("picker.closing", rested=rested, left=span_text(left))
            if left
            else Msg("picker.closing_today", rested=rested)
        )
    elif state == aging.STATE_READY:
        rest = Msg("picker.ready", rested=rested)
    elif state == aging.STATE_RESTING:
        rest = Msg("picker.resting", rested=rested, left=span_text(s["days_left"]))
    elif state == aging.STATE_FRESH:
        rest = Msg("picker.fresh", rested=rested)
    else:
        rest = Msg("picker.rested_cap", span=span) if days else Msg("picker.since_today_cap")
    parts: list[Msg] = [rest]
    if s["favorite"]:
        parts.append(Msg("picker.favorite"))
    if s["average_score"] is not None:
        score = _score_on_scale(s["average_score"], scale)
        parts.append(
            Msg("picker.scored", score=score)
            if s["scores"] == 1
            else Msg("picker.scored_average", score=score, count=s["scores"])
        )
    elif not s["smokes"]:
        parts.append(Msg("picker.not_tried"))
    if s["minutes"] is not None:
        key = "picker.minutes_own" if s["minutes_source"] == "reviews" else "picker.minutes"
        parts.append(Msg(key, minutes=s["minutes"]))
    if s["last_stick"]:
        parts.append(Msg("picker.last_one"))
    return Msg("picker.reason", parts=Items(parts, " · "))


# ----- the picker ------------------------------------------------------------------------


@dataclass
class _Cigar:
    """What the picker knows about one cigar, built once per call."""

    cigar: dict[str, Any]
    reviews: list[dict[str, Any]]
    stock: int
    average: float | None = None
    scores: int = 0
    favorite: bool = False
    buy_again: bool = False
    last_smoked: str | None = None
    time: dict[str, Any] = field(default_factory=dict)

    @property
    def liked(self) -> bool:
        return self.favorite or self.buy_again or (self.average is not None and self.average >= LIKED_SCORE)


def _cigars(data: dict[str, Any]) -> dict[str, _Cigar]:
    stock: dict[str, int] = {}
    for h in data["holdings"].values():
        purchase = data["purchases"].get(h["purchase_id"])
        if purchase:
            stock[purchase["cigar_id"]] = stock.get(purchase["cigar_id"], 0) + h["quantity"]
    reviews: dict[str, list[dict[str, Any]]] = {}
    for r in data["reviews"].values():
        if hidden(r):
            continue
        reviews.setdefault(r["cigar_id"], []).append(r)
    out = {}
    for cigar_id, count in stock.items():
        cigar = data["cigars"].get(cigar_id)
        if cigar is None:
            continue
        mine = reviews.get(cigar_id, [])
        scored = [r["score"] for r in mine if r.get("score") is not None]
        info = _Cigar(cigar, mine, count)
        info.scores = len(scored)
        info.average = round(sum(scored) / len(scored), 1) if scored else None
        info.favorite = any(r.get("favorite") for r in mine)
        info.buy_again = any(r.get("would_buy_again") == "yes" for r in mine)
        dates = [r["started_at"] for r in mine if r.get("started_at")]
        info.last_smoked = max(dates) if dates else None
        info.time = estimate(cigar, mine)
        out[cigar_id] = info
    return out


def _candidates(data: dict[str, Any], cigars: dict[str, _Cigar], today: date) -> list[dict[str, Any]]:
    """Every stick in stock in a humidor that isn't archived, with what the filters need."""
    out = []
    for h in data["holdings"].values():
        if h["quantity"] < 1:
            continue
        humidor = data["humidors"].get(h["humidor_id"])
        purchase = data["purchases"].get(h["purchase_id"])
        if humidor is None or humidor.get("archived") or purchase is None:
            continue
        info = cigars.get(purchase["cigar_id"])
        if info is None:
            continue
        out.append(
            {
                "holding": h,
                "humidor": humidor,
                "purchase": purchase,
                "info": info,
                "aging": aging.summary(purchase, today),
            }
        )
    return out


def _fits(c: dict[str, Any], a: Answers, alike: dict[str, like.Likeness]) -> bool:
    info: _Cigar = c["info"]
    if a.like_cigar_id and info.cigar["id"] not in alike:
        return False
    if a.minutes is not None:
        minutes = info.time["minutes"]
        if minutes is None or minutes > a.minutes:
            return False
    if a.strength and info.cigar.get("strength") not in a.strength:
        return False
    if a.humidors and c["humidor"]["id"] not in a.humidors:
        return False
    # Past and closing count as smokable (SPEC §4a).
    if a.ready_only and c["aging"]["state"] in (aging.STATE_FRESH, aging.STATE_RESTING):
        return False
    if a.preference == PREF_LIKED and not info.liked:
        return False
    if a.preference == PREF_NEW and info.reviews:
        return False
    if not a.include_last and info.stock <= 1:
        return False
    return True


def _stick_key(c: dict[str, Any]) -> tuple:
    """Within one cigar: best aging state, then oldest stock first."""
    h = c["holding"]
    return (
        _STATE_RANK[c["aging"]["state"]],
        c["aging"]["resting_since"],
        bool(h.get("boxed")),  # loose sticks before opening a box
        c["humidor"]["name"].casefold(),
        h.get("shelf") or "",
        h.get("compartment") or "",
        h["id"],
    )


def _rank_key(s: dict[str, Any]) -> tuple:
    """Across cigars: aging state, then score (unscored last), rested longest, name."""
    score = s["average_score"]
    return (
        _STATE_RANK[s["aging_state"]],
        score is None,
        -(score or 0),
        -s["rested_days"],
        s["cigar"].casefold(),
        s["cigar_id"],
    )


def _label(cigar: dict[str, Any]) -> str:
    return " ".join(p for p in (cigar["brand"], cigar["line"], cigar["vitola_name"]) if p)


def _suggestion(c: dict[str, Any], scale: str, alike: dict[str, like.Likeness]) -> dict[str, Any]:
    info: _Cigar = c["info"]
    cigar, h, ag = info.cigar, c["holding"], c["aging"]
    s = {
        "cigar_id": cigar["id"],
        "cigar": _label(cigar),
        "holding_id": h["id"],
        "purchase_id": c["purchase"]["id"],
        "humidor_id": c["humidor"]["id"],
        "humidor": c["humidor"]["name"],
        "shelf": h.get("shelf"),
        "compartment": h.get("compartment"),
        "photo_id": cigar.get("band_photo_id") or (cigar.get("photo_ids") or [None])[0],
        "shape": cigar.get("shape"),
        "length_mm": cigar.get("length_mm"),
        "ring_gauge": cigar.get("ring_gauge"),
        "strength": cigar.get("strength"),
        "aging_state": ag["state"],
        "resting_since": ag["resting_since"],
        "rested_days": ag["rested_days"],
        "ready_on": ag["ready_on"],
        "days_left": ag["days_left"],
        "smoke_by": ag["smoke_by"],
        "days_to_smoke_by": ag["days_to_smoke_by"],
        "average_score": info.average,
        "scores": info.scores,
        "smokes": len(info.reviews),
        "favorite": info.favorite,
        "last_smoked": info.last_smoked,
        "sticks_left": info.stock,
        "sticks_here": h["quantity"],
        "last_stick": info.stock <= 1,
        "minutes": info.time["minutes"],
        "minutes_source": info.time["source"],
    }
    s["reason"] = _reason(s, scale)
    found = alike.get(cigar["id"])
    s["similarity"] = found.similarity if found else None
    s["like_reason"] = found.reason if found else None
    return s


def _fitting(
    candidates: list[dict[str, Any]], a: Answers, scale: str, alike: dict[str, like.Likeness]
) -> list[dict[str, Any]]:
    """One suggestion per cigar that has a stick fitting every answer, ranked."""
    best: dict[str, dict[str, Any]] = {}
    for c in candidates:
        if not _fits(c, a, alike):
            continue
        cigar_id = c["info"].cigar["id"]
        if cigar_id not in best or _stick_key(c) < _stick_key(best[cigar_id]):
            best[cigar_id] = c
    out = sorted((_suggestion(c, scale, alike) for c in best.values()), key=_rank_key)
    if a.like_cigar_id:
        out.sort(key=lambda s: -s["similarity"])  # stable: equally alike keeps the ranking
    return out


def _either(items: list[Msg]) -> Msg:
    """"a or b or c", each "or" a message so it translates."""
    if len(items) == 1:
        return items[0]
    return Msg("picker.or", a=items[0], b=_either(items[1:]))


def _answer_text(key: str, a: Answers, humidor_names: dict[str, str], like_name: str) -> Msg:
    if key == "like":
        return Msg("picker.answer_like", cigar=like_name)
    if key == "minutes":
        return Msg("picker.answer_minutes", minutes=a.minutes)
    if key == "strength":
        return _either([Msg(f"picker.strength_{s}") for s in a.strength])
    if key == "humidors":
        return Msg("picker.answer_humidors", humidors=Items([humidor_names.get(h, h) for h in a.humidors], ", "))
    if key == "preference":
        return Msg("picker.answer_liked" if a.preference == PREF_LIKED else "picker.answer_new")
    if key == "ready_only":
        return Msg("picker.answer_ready")
    return Msg("picker.answer_no_last")


def _blocked_text(b: dict[str, Any]) -> Msg:
    fit = plural("picker.would_fit", b["would_fit"])
    if b["answer"] == "include_last":
        return Msg("picker.blocked_last", fit=fit)
    return Msg("picker.blocked", answer=b["text"], fit=fit)


def suggest(
    data: dict[str, Any],
    today: date,
    answers: Answers,
    *,
    score_scale: str = "100",
    surprise: bool = False,
    limit: int = DEFAULT_LIMIT,
    offset: int = 0,
    rng: random.Random | None = None,
) -> dict[str, Any]:
    """The suggestions for these answers, and why nothing fits when nothing does."""
    cigars = _cigars(data)
    candidates = _candidates(data, cigars, today)
    alike: dict[str, like.Likeness] = {}
    if answers.like_cigar_id:
        alike = like.similar_to(data, answers.like_cigar_id, set(cigars))
    fitting = _fitting(candidates, answers, score_scale, alike)
    if surprise:
        (rng or random.Random()).shuffle(fitting)
    limit = max(1, min(MAX_LIMIT, limit))
    result: dict[str, Any] = {
        "total": len(fitting),
        "in_stock": sum(c["holding"]["quantity"] for c in candidates),
        "offset": offset,
        "suggestions": fitting[offset : offset + limit],
        "surprise": surprise,
        "blocked_by": [],
        "message": None,
    }
    if answers.like_cigar_id:
        result["like"] = {
            "cigar_id": answers.like_cigar_id,
            "comparable": like.is_comparable(data, answers.like_cigar_id),
        }
    if fitting:
        return result
    if not candidates:
        result["message"] = Msg("picker.nothing_in_stock")
        return result
    names = {h["id"]: h["name"] for h in data["humidors"].values()}
    like_cigar = data["cigars"].get(answers.like_cigar_id or "")
    like_name = _label(like_cigar) if like_cigar else ""
    blocked = []
    for key in FILTER_KEYS:
        if key not in answers.active():
            continue
        count = len(_fitting(candidates, answers.without(key), score_scale, alike))
        if count:
            text = _answer_text(key, answers, names, like_name)
            blocked.append({"answer": key, "text": text, "would_fit": count})
    result["blocked_by"] = blocked
    if blocked:
        result["message"] = Msg("picker.nothing_fits", blocked=Items([_blocked_text(b) for b in blocked], " "))
    else:
        result["message"] = Msg("picker.nothing_together")
    return result
