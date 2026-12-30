"""What goes with a cigar (SPEC §13.3): the rules over the table in `pairings.py`.

Pure functions of the stored data, worked out when asked and never stored. No AI, nothing
fetched. For one cigar and each kind of drink:

1. Weight: the cigar's strength against the drink's weight.
2. Complement: how much of the cigar's flavor sits in the groups the drink leans on.
3. Contrast: sweet beside spice, bubbles or fresh beside cream and sweet.
4. Cautions: strong and not sweet beside a full cigar, tannin or bitter beside spice.

The viewer's own smokes come before the guide when there are enough of them.
"""

from __future__ import annotations

from collections import defaultdict
from collections.abc import Callable, Iterable
from dataclasses import dataclass
from typing import Any

from . import like, palate
from .messages import Msg
from .models import STRENGTHS, hidden
from .pairings import BITTER, BUBBLES, FRESH, KINDS, NEVER_SUGGESTED, SWEET, TANNIN, Kind
from .shades import DARK, LIGHT, MEDIUM, shade_group

WEIGHT_PART = 0.4
COMPLEMENT_PART = 0.4
CONTRAST_PART = 0.2
CAUTION = 0.1  # taken off for each caution; none forbids a kind

# Spice, or cream and sweet together, is "a lot" of a cigar from this share.
A_LOT = 0.2
FULL = 5  # the weight of a full cigar
SUGGESTIONS = 3

# What a wrapper's shade leans to, most first, when no review says what the cigar tastes of.
ASSUMED = {
    LIGHT: ("cream", "floral_herbal", "nut"),
    MEDIUM: ("earth", "spice", "nut"),
    DARK: ("sweet", "roast", "earth"),
}
ASSUMED_SHARES = (1 / 2, 1 / 3, 1 / 6)

# A reason names the weight only when it is at most one step off.
CLOSE = 0.75
MAX_FLAVORS = 2  # named in a reason

# The viewer's own smokes.
OWN_SMOKES = 3
OWN_LINES = 2
ALIKE = 0.7


@dataclass(frozen=True)
class Known:
    """What Vitola knows of a cigar that says what goes with it."""

    weight: int | None  # 1 mild … 5 full
    flavor: dict[str, float] | None  # share per group of the flavor wheel
    tags: tuple[tuple[str, str], ...] = ()  # (tag, group) from reviews, most of it first
    basis: str | None = None  # where the flavor is from: "smokes" or "wrapper"


@dataclass(frozen=True)
class Scored:
    """A kind beside one cigar."""

    kind: str
    score: float
    weight: float | None
    complement: float | None
    contrast: float


def known(cigar: dict[str, Any], profile: dict[str, Any] | None) -> Known:
    """The cigar's strength, and its flavor from reviews, else from its wrapper's shade."""
    strength = cigar.get("strength")
    weight = STRENGTHS.index(strength) + 1 if strength in STRENGTHS else None
    if profile and any(profile["vector"]):
        tags = tuple((t["key"], t["group"]) for t in profile["tags"] if t["group"])
        return Known(weight, dict(profile["groups"]), tags, "smokes")
    if group := shade_group(cigar.get("wrapper")):
        return Known(weight, dict.fromkeys(palate.GROUPS, 0.0) | dict(zip(ASSUMED[group], ASSUMED_SHARES)), (), "wrapper")
    return Known(weight, None)


def score(kind: Kind, cigar: Known) -> tuple[float, float | None, float | None, float]:
    """(total, weight, complement, contrast), each part 0–1. With only one of strength and
    flavor known the total goes by that one, on the same 0–1 scale."""
    total, parts = 0.0, 0.0
    closeness = complement = None
    contrast = 0.0
    cautions = 0
    if cigar.weight is not None:
        closeness = 1 - abs(cigar.weight - kind.weight) / 4
        total += WEIGHT_PART * closeness
        parts += WEIGHT_PART
        cautions += kind.strong and SWEET not in kind.does and cigar.weight == FULL
    if cigar.flavor is not None:
        complement = sum(cigar.flavor[g] for g in kind.groups)
        spice = cigar.flavor["spice"] >= A_LOT
        rich = cigar.flavor["cream"] + cigar.flavor["sweet"]
        if SWEET in kind.does and spice:
            contrast = 1.0
        elif (BUBBLES in kind.does or FRESH in kind.does) and rich >= A_LOT:
            contrast = rich  # the richer the cigar, the more there is to clear
        total += COMPLEMENT_PART * complement + CONTRAST_PART * contrast
        parts += COMPLEMENT_PART + CONTRAST_PART
        cautions += spice and (TANNIN in kind.does or BITTER in kind.does)
    return (total / parts if parts else 0.0) - CAUTION * cautions, closeness, complement, contrast


def rank(cigar: Known, *, alcohol: bool = True) -> list[Scored]:
    """Every kind that may be suggested, the one that goes best first; ties in the table's order."""
    if cigar.weight is None and cigar.flavor is None:
        return []
    out = [
        Scored(key, *score(kind, cigar))
        for key, kind in KINDS.items()
        if key not in NEVER_SUGGESTED and (alcohol or not kind.alcohol)
    ]
    return sorted(out, key=lambda s: -round(s.score, 6))


# ----- why -----------------------------------------------------------------------------


def _name(kind: str) -> Msg:
    return Msg(f"drink.{kind}")


def _weight_reason(kind: str, closeness: float) -> Msg:
    if closeness < 1:
        return Msg("pairing.near_weight", kind=_name(kind))
    weight = KINDS[kind].weight
    if weight <= 2:
        return Msg("pairing.as_light", kind=_name(kind))
    return Msg("pairing.as_medium" if weight == 3 else "pairing.as_full", kind=_name(kind))


def _flavor_reason(kind: str, cigar: Known) -> Msg:
    groups = KINDS[kind].groups
    tags = [tag for tag, group in cigar.tags if group in groups][:MAX_FLAVORS]
    if tags:
        names = [Msg(f"flavor.{tag.replace(' ', '_')}") for tag in tags]
    else:
        shared = sorted((g for g in groups if cigar.flavor[g] > 0), key=lambda g: -cigar.flavor[g])
        names = [Msg(f"flavor.group_{g}") for g in shared[:MAX_FLAVORS]]
    flavors = names[0] if len(names) == 1 else Msg("like.and", a=names[0], b=names[1])
    # Group names are adjectives in some languages, so they get their own sentence (as in like.py).
    if tags:
        return Msg("pairing.meets", kind=_name(kind), flavors=flavors)
    return Msg("pairing.meets_groups", kind=_name(kind), flavors=flavors)


def _contrast_reason(kind: str, cigar: Known) -> Msg:
    does = KINDS[kind].does
    if SWEET in does and cigar.flavor["spice"] >= A_LOT:
        return Msg("pairing.rounds_pepper", kind=_name(kind))
    if BUBBLES in does:
        return Msg("pairing.bubbles_clear", kind=_name(kind))
    return Msg("pairing.fresh_clears", kind=_name(kind))


def reasons(ranked: list[Scored], cigar: Known) -> dict[str, Msg]:
    """One sentence per kind, from the part in which it stands out most from the other kinds.
    A kind with nothing to say for it has none."""
    parts = {
        "weight": (WEIGHT_PART, lambda s: s.weight or 0.0),
        "complement": (COMPLEMENT_PART, lambda s: s.complement or 0.0),
        "contrast": (CONTRAST_PART, lambda s: s.contrast),
    }
    usual = {name: sum(get(s) for s in ranked) / len(ranked) for name, (_, get) in parts.items()} if ranked else {}
    out: dict[str, Msg] = {}
    for s in ranked:
        ahead = {name: part * (get(s) - usual[name]) for name, (part, get) in parts.items()}
        if s.weight is None or s.weight < CLOSE:
            del ahead["weight"]
        if not s.complement:
            del ahead["complement"]
        if not s.contrast:
            del ahead["contrast"]
        if not ahead:
            continue
        best = max(ahead, key=ahead.get)
        if best == "weight":
            out[s.kind] = _weight_reason(s.kind, s.weight)
        elif best == "complement":
            out[s.kind] = _flavor_reason(s.kind, cigar)
        else:
            out[s.kind] = _contrast_reason(s.kind, cigar)
    return out


# ----- the viewer's own smokes ------------------------------------------------------------


@dataclass(frozen=True)
class Own:
    """A kind the viewer has smoked with it often enough, and liked as much as the others."""

    kind: str
    count: int
    average: float  # 0–100
    alike: bool  # some of the smokes were of cigars like it


def own_kinds(
    data: dict[str, Any], cigar_id: str, user_id: str | None, kind_of: Callable[[str], str | None]
) -> list[Own]:
    """The viewer's kinds with at least OWN_SMOKES scored smokes of this cigar, or, short of
    that, of it and cigars like it, averaging no less than all those smokes. Best average first."""
    if user_id is None:
        return []
    by_cigar: dict[str, list[tuple[str, float]]] = defaultdict(list)
    for review in data["reviews"].values():
        if review.get("score") is None or hidden(review) or palate._whose(review) != user_id:  # noqa: SLF001
            continue
        kind = kind_of(review.get("pairing_drink") or "")
        if kind:
            by_cigar[review["cigar_id"]].append((kind, review["score"]))
    this = by_cigar.pop(cigar_id, [])
    near = like.similar_to(data, cigar_id, set(by_cigar))
    alike = [smoke for other, found in near.items() if found.similarity >= ALIKE for smoke in by_cigar[other]]

    out = []
    for kind in dict.fromkeys(k for k, _ in this + alike):
        if kind in NEVER_SUGGESTED:
            continue
        mine = [s for k, s in this if k == kind]
        pool = this
        widened = len(mine) < OWN_SMOKES
        if widened:
            pool = this + alike
            mine = [s for k, s in pool if k == kind]
        if len(mine) < OWN_SMOKES:
            continue
        average = sum(mine) / len(mine)
        if average >= sum(s for _, s in pool) / len(pool):
            out.append(Own(kind, len(mine), average, widened))
    return sorted(out, key=lambda o: (-o.average, -o.count))


# ----- together ------------------------------------------------------------------------------


def _pick(order: Iterable[str], taken: list[str], count: int, *, free_needed: bool) -> list[str]:
    """Fill up to `count` kinds from `order`: one per branch, and one without alcohol when
    `free_needed`, in the last place if none came earlier."""
    order = list(order)
    out = list(taken)
    while len(out) < count:
        branches = {KINDS[k].branch for k in out}
        must_be_free = free_needed and len(out) == count - 1 and all(KINDS[k].alcohol for k in out)
        found = next(
            (k for k in order if KINDS[k].branch not in branches and not (must_be_free and KINDS[k].alcohol)), None
        )
        if found is None:
            break
        out.append(found)
    return out


def of_itself(cigar: dict[str, Any], *, alcohol: bool = True) -> tuple[list[str], dict[str, float]]:
    """(the kinds that go best, how well every kind goes) by the cigar's own facts alone: its strength
    and its wrapper. Never anyone's smokes or logged flavors, so guests may see it (SPEC §13.6)."""
    facts = known(cigar, None)
    ranked = rank(facts, alcohol=alcohol)
    why = reasons(ranked, facts)
    best = _pick([s.kind for s in ranked if s.kind in why], [], SUGGESTIONS, free_needed=True)
    return best, {s.kind: round(s.score, 2) for s in ranked}


def _how(cigar: Known) -> Msg:
    if cigar.weight is None:
        return Msg("pairing.how_smokes" if cigar.basis == "smokes" else "pairing.how_wrapper")
    if cigar.basis is None:
        return Msg("pairing.how_strength")
    return Msg("pairing.how_strength_smokes" if cigar.basis == "smokes" else "pairing.how_strength_wrapper")


def suggest(
    data: dict[str, Any],
    cigar_id: str,
    *,
    user_id: str | None = None,
    kind_of: Callable[[str], str | None] = lambda name: None,
    alcohol: bool = True,
    show_score: Callable[[float], str] = str,
) -> dict[str, Any]:
    """Up to three kinds for a cigar, each with one sentence why; none when too little is known."""
    cigar = known(data["cigars"][cigar_id], palate.cigar_profile(data, cigar_id))
    ranked = rank(cigar, alcohol=alcohol)
    if not ranked:
        return {"suggestions": [], "message": Msg("pairing.unknown"), "how": None, "water": None}
    why = reasons(ranked, cigar)

    own = [o for o in own_kinds(data, cigar_id, user_id, kind_of) if alcohol or not KINDS[o.kind].alcohol]
    leading = _pick([o.kind for o in own], [], OWN_LINES, free_needed=False)
    chosen = _pick([s.kind for s in ranked if s.kind in why], leading, SUGGESTIONS, free_needed=True)
    facts = {
        o.kind: Msg(
            "pairing.own_alike" if o.alike else "pairing.own_this",
            kind=_name(o.kind),
            count=o.count,
            score=show_score(o.average),
        )
        for o in own
    }
    return {
        "suggestions": [
            {
                "kind": kind,
                "alcohol": KINDS[kind].alcohol,
                "yours": kind in leading,
                "reason": facts[kind] if kind in leading else why[kind],
            }
            for kind in chosen
        ],
        "message": None,
        "how": _how(cigar),
        "water": Msg("pairing.water"),
    }
