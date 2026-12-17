"""More like this (SPEC §9k): how alike two cigars are, and why, from stored data only.

Flavor: cosine similarity of the two palate vectors (§9h), when both have reviewed
flavors on the wheel. Blend and size: wrapper, strength, country, shape and size,
weighted. Together 60/40, either alone when only it is known. No AI, nothing fetched.
"""

from __future__ import annotations

from dataclasses import dataclass
import math
from typing import Any

from . import palate
from .messages import Items, Msg

FLAVOR_WEIGHT = 0.6
ATTRIBUTE_WEIGHT = 0.4
# Attribute weights; an attribute missing on either cigar is left out of sum and weights.
WEIGHTS = {"wrapper": 3, "strength": 2, "country": 1, "shape": 1, "size": 1}
# Attributes count only when what both cigars have weighs at least this much.
MIN_ATTRIBUTE_WEIGHT = 3
# Suggested only at this similarity or more.
MIN_SIMILARITY = 0.5

STRENGTH_STEPS = ["mild", "mild_medium", "medium", "medium_full", "full"]
SIZE_LENGTH_MM = 50
SIZE_RING = 12
# Reasons: a shared tag needs this share in both, a shared group this, a size this closeness.
TAG_SHARE = 0.05
GROUP_SHARE = 0.15
SIZE_CLOSE = 0.8
MAX_REASONS = 2


def _text(value: Any) -> str:
    return " ".join(str(value or "").lower().split())


def _leaf(wrapper: str) -> str:
    return wrapper.split(",")[0].strip()


def _size(cigar: dict[str, Any]) -> tuple[float | None, float | None]:
    from .picker import SHAPE_SIZES  # picker imports this module

    length, ring = cigar.get("length_mm"), cigar.get("ring_gauge")
    usual = SHAPE_SIZES.get(cigar.get("shape") or "")
    if not length and usual:
        length = usual[0]
    if not ring and usual:
        ring = usual[1]
    return (float(length) if length else None, float(ring) if ring else None)


def attribute_scores(a: dict[str, Any], b: dict[str, Any]) -> dict[str, float]:
    """Each attribute both cigars have → 0..1."""
    out: dict[str, float] = {}
    wa, wb = _text(a.get("wrapper")), _text(b.get("wrapper"))
    if wa and wb:
        out["wrapper"] = 1.0 if wa == wb else 0.5 if _leaf(wa) and _leaf(wa) == _leaf(wb) else 0.0
    sa, sb = a.get("strength"), b.get("strength")
    if sa in STRENGTH_STEPS and sb in STRENGTH_STEPS:
        out["strength"] = 1 - abs(STRENGTH_STEPS.index(sa) - STRENGTH_STEPS.index(sb)) / 4
    ca, cb = _text(a.get("country_of_origin")), _text(b.get("country_of_origin"))
    if ca and cb:
        out["country"] = 1.0 if ca == cb else 0.0
    ha, hb = a.get("shape"), b.get("shape")
    if ha and hb and ha != "other" and hb != "other":
        out["shape"] = 1.0 if ha == hb else 0.0
    (la, ra), (lb, rb) = _size(a), _size(b)
    if la and ra and lb and rb:
        length = max(0.0, 1 - abs(la - lb) / SIZE_LENGTH_MM)
        ring = max(0.0, 1 - abs(ra - rb) / SIZE_RING)
        out["size"] = (length + ring) / 2
    return out


def _attribute_similarity(scores: dict[str, float]) -> float | None:
    weight = sum(WEIGHTS[k] for k in scores)
    if weight < MIN_ATTRIBUTE_WEIGHT:
        return None
    return sum(WEIGHTS[k] * v for k, v in scores.items()) / weight


def _on_wheel(profile: dict[str, Any] | None) -> bool:
    return bool(profile) and any(profile["vector"])


def cosine(u: list[float], v: list[float]) -> float:
    dot = sum(x * y for x, y in zip(u, v))
    nu = math.sqrt(sum(x * x for x in u))
    nv = math.sqrt(sum(y * y for y in v))
    return dot / (nu * nv) if nu and nv else 0.0


def comparable(cigar: dict[str, Any], profile: dict[str, Any] | None) -> bool:
    """Whether anything is known to compare this cigar by (§9k)."""
    if _on_wheel(profile):
        return True
    return sum(WEIGHTS[k] for k in attribute_scores(cigar, cigar)) >= MIN_ATTRIBUTE_WEIGHT


@dataclass
class Likeness:
    similarity: float
    reason: Msg


def _flavor_reason(pa: dict[str, Any], pb: dict[str, Any]) -> Msg | None:
    tags_b = {t["key"]: t for t in pb["tags"]}
    shared = []
    for t in pa["tags"]:
        other = tags_b.get(t["key"])
        if other:
            share = min(t["share"], other["share"])
            if share >= TAG_SHARE:
                shared.append((-share, t["key"], t))
    names: list[Any]
    if shared:
        shared.sort(key=lambda x: (x[0], x[1]))
        names = [
            Msg(f"flavor.{t['key'].replace(' ', '_')}") if t["group"] else t["label"] for _, _, t in shared[:2]
        ]
    else:
        groups = sorted(
            (
                (-min(x, y), g)
                for g, x, y in zip(palate.GROUPS, pa["vector"], pb["vector"])
                if min(x, y) >= GROUP_SHARE
            )
        )
        names = [Msg(f"flavor.group_{g}") for _, g in groups[:2]]
    if not names:
        return None
    flavors = names[0] if len(names) == 1 else Msg("like.and", a=names[0], b=names[1])
    # Group names are adjectives in some languages ("jordigt"), so they get their own sentence.
    if shared:
        return Msg("like.similar", flavors=flavors)
    return Msg("like.similar_groups", flavors=flavors)


def _reasons(
    a: dict[str, Any], b: dict[str, Any], scores: dict[str, float], flavor: Msg | None
) -> list[Msg]:
    out: list[Msg] = []
    if scores.get("wrapper") == 1.0:
        out.append(Msg("like.same_wrapper"))
    if flavor is not None:
        out.append(flavor)
    if scores.get("strength") == 1.0:
        out.append(Msg("like.same_strength", strength=Msg(f"picker.strength_{a['strength']}")))
    if scores.get("country") == 1.0:
        out.append(Msg("like.same_country", country=(b.get("country_of_origin") or "").strip()))
    if scores.get("shape") == 1.0:
        out.append(Msg("like.same_shape"))
    elif scores.get("size", 0) >= SIZE_CLOSE:
        out.append(Msg("like.similar_size"))
    return out[:MAX_REASONS]


def likeness(
    a: dict[str, Any],
    b: dict[str, Any],
    pa: dict[str, Any] | None,
    pb: dict[str, Any] | None,
) -> Likeness | None:
    """How alike cigar b is to cigar a (0..1, two decimals) and why; None if not comparable."""
    scores = attribute_scores(a, b)
    attributes = _attribute_similarity(scores)
    flavor = cosine(pa["vector"], pb["vector"]) if _on_wheel(pa) and _on_wheel(pb) else None
    if flavor is not None and attributes is not None:
        value = FLAVOR_WEIGHT * flavor + ATTRIBUTE_WEIGHT * attributes
    elif flavor is not None:
        value = flavor
    elif attributes is not None:
        value = attributes
    else:
        return None
    value = round(value, 2)
    flavor_reason = _flavor_reason(pa, pb) if flavor is not None else None
    reasons = _reasons(a, b, scores, flavor_reason)
    percent = int(value * 100 + 0.5)
    reason = (
        Msg("like.why", percent=percent, parts=Items(reasons, ", "))
        if reasons
        else Msg("like.why_only", percent=percent)
    )
    return Likeness(value, reason)


def similar_to(data: dict[str, Any], cigar_id: str, candidate_ids: set[str]) -> dict[str, Likeness]:
    """Every candidate cigar (never cigar_id itself) at MIN_SIMILARITY or more → its likeness."""
    profiles = palate.cigar_profiles(data)
    base = data["cigars"][cigar_id]
    out = {}
    for other_id in candidate_ids:
        other = data["cigars"].get(other_id)
        if other_id == cigar_id or other is None:
            continue
        found = likeness(base, other, profiles.get(cigar_id), profiles.get(other_id))
        if found and found.similarity >= MIN_SIMILARITY:
            out[other_id] = found
    return out


def is_comparable(data: dict[str, Any], cigar_id: str) -> bool:
    return comparable(data["cigars"][cigar_id], palate.cigar_profile(data, cigar_id))
