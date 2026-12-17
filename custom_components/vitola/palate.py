"""Palate profiles (SPEC §9h): what smokes taste like, from the household's own reviews.

A profile adds up each review's flavor tags by intensity (1–3) per third and
groups them by the flavor wheel (§7). Its `vector` (nine shares in GROUPS
order, summing to 1) is what "More like this" compares, by cosine similarity.
Pure functions of the stored data, so they test without a running HA.
"""

from __future__ import annotations

from collections import defaultdict
from collections.abc import Iterable
from datetime import date
from typing import Any

from homeassistant.util import dt as dt_util

from .flavors import FLAVOR_WHEEL
from .models import THIRDS, hidden
from .stats import PERIODS, _add_months, _local_date

GROUPS: list[str] = list(FLAVOR_WHEEL)
TAG_GROUP: dict[str, str] = {tag: group for group, tags in FLAVOR_WHEEL.items() for tag in tags}

# How much a tag counts in a smoke scored above / below the person's average (Your palate only).
LIKED = 1.5
DISLIKED = 0.5


def _norm(tag: str) -> str:
    return " ".join(tag.strip().lower().split())


def review_weights(review: dict[str, Any]) -> dict[str, tuple[float, str]]:
    """Each tag's intensity added up over the thirds: {norm: (weight, label as first typed)}."""
    out: dict[str, tuple[float, str]] = {}
    for third in THIRDS:
        for f in ((review.get("thirds") or {}).get(third) or {}).get("flavors", []) or []:
            label = (f.get("tag") or "").strip()
            if not label:
                continue
            key = _norm(label)
            weight, first = out.get(key, (0.0, label))
            out[key] = (weight + int(f.get("intensity") or 2), first)
    return out


def _liking(score: float | None, average: float | None) -> float:
    if score is None or average is None or score == average:
        return 1.0
    return LIKED if score > average else DISLIKED


def profile(reviews: Iterable[dict[str, Any]], *, weigh_by_score: bool = False) -> dict[str, Any]:
    """One profile from some reviews. `weigh_by_score` weights each smoke by liking (§9h)."""
    reviews = list(reviews)
    average = None
    if weigh_by_score:
        scored = [r["score"] for r in reviews if r.get("score") is not None]
        average = sum(scored) / len(scored) if scored else None
    weights: dict[str, float] = defaultdict(float)
    labels: dict[str, str] = {}
    counts: dict[str, int] = defaultdict(int)
    used = 0
    for r in reviews:
        tags = review_weights(r)
        if not tags:
            continue
        used += 1
        factor = _liking(r.get("score"), average) if weigh_by_score else 1.0
        for key, (weight, label) in tags.items():
            weights[key] += weight * factor
            labels.setdefault(key, label)
            counts[key] += 1
    total = sum(weights.values())
    by_group = dict.fromkeys(GROUPS, 0.0)
    for key, weight in weights.items():
        group = TAG_GROUP.get(key)
        if group:
            by_group[group] += weight
    wheel = sum(by_group.values())
    vector = [round(by_group[g] / wheel, 4) if wheel else 0.0 for g in GROUPS]
    tags = [
        {
            "key": key,
            "label": labels[key],
            "group": TAG_GROUP.get(key),
            "weight": round(weight, 2),
            "share": round(weight / total, 4) if total else 0.0,
            "reviews": counts[key],
        }
        for key, weight in sorted(weights.items(), key=lambda kv: (-kv[1], kv[0]))
    ]
    return {
        "reviews": used,
        "vector": vector,
        "groups": dict(zip(GROUPS, vector)),
        "other": round((total - wheel) / total, 4) if total else 0.0,
        "tags": tags,
    }


def _whose(review: dict[str, Any]) -> str | None:
    return review.get("smoked_by") or review.get("created_by")


def period_start(period: str, today: date) -> date | None:
    """First day counted for a Stats period (§9b): 12m = this month and the 11 before it."""
    if period not in PERIODS:
        raise ValueError(f"unknown period {period}")
    if period == "12m":
        return _add_months(today.replace(day=1), -11)
    if period == "year":
        return date(today.year, 1, 1)
    return None


def user_profile(
    data: dict[str, Any], user_id: str | None, *, period: str = "12m", today: date | None = None
) -> dict[str, Any]:
    """Your palate: your reviews in the period, weighted by how much you liked each smoke."""
    today = today or dt_util.now().date()
    start = period_start(period, today)
    chosen = []
    for r in data["reviews"].values():
        if _whose(r) != user_id or hidden(r):  # blind, not yet revealed: counts nowhere (SPEC §4c)
            continue
        when = _local_date(r.get("started_at") or r.get("created_at"))
        if when is None or when > today or (start is not None and when < start):
            continue
        chosen.append(r)
    return profile(chosen, weigh_by_score=True)


def cigar_profile(data: dict[str, Any], cigar_id: str, user_id: str | None = None) -> dict[str, Any]:
    """A cigar's profile from all its reviews (or one person's), by intensity only."""
    return profile(
        r
        for r in data["reviews"].values()
        if r.get("cigar_id") == cigar_id and (user_id is None or _whose(r) == user_id)
    )


def cigar_profiles(data: dict[str, Any], user_id: str | None = None) -> dict[str, dict[str, Any]]:
    """Every cigar with reviewed flavors → its profile (the input for "More like this")."""
    by_cigar: dict[str, list[dict[str, Any]]] = defaultdict(list)
    for r in data["reviews"].values():
        if user_id is None or _whose(r) == user_id:
            by_cigar[r.get("cigar_id")].append(r)
    out = {}
    for cigar_id, reviews in by_cigar.items():
        if cigar_id is None:
            continue
        p = profile(reviews)
        if p["reviews"]:
            out[cigar_id] = p
    return out
