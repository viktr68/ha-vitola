"""Pace and what to smoke first (SPEC §4a, §9b). Pure functions of stored records.

Pace: how long a cigar's stock lasts at the household's rate of smoking it from
stock over the last 12 months. The Stats lists "Smoke these first" and "Running
out" are built from it and from the smoke-by windows.
"""

from __future__ import annotations

from datetime import date, timedelta
from statistics import median
from typing import Any

from . import aging
from .models import hidden
from .stats import _local_date

# Smokes are counted over the last 12 months, or since the cigar's first stock
# started resting when that is sooner, but never over less than 30 days.
PACE_DAYS = 365
MIN_PACE_DAYS = 30

# "Running out": you score it this high (0–100) and it lasts under about 6 months,
# or it is at or under its low-stock threshold.
HIGH_SCORE = 85
RUNNING_OUT_DAYS = 183

# "Rested far beyond your usual": twice your usual rest, and at least 90 days more,
# known from at least 2 smokes from stock.
BEYOND_FACTOR = 2
BEYOND_EXTRA_DAYS = 90
BEYOND_MIN_SMOKES = 2

LIST_LENGTH = 5


def _stock_by_purchase(data: dict[str, Any]) -> dict[str, int]:
    left: dict[str, int] = {}
    for h in data["holdings"].values():
        left[h["purchase_id"]] = left.get(h["purchase_id"], 0) + h["quantity"]
    return left


class Index:
    """The records grouped by cigar in one pass, so a list over every cigar stays quick."""

    def __init__(self, data: dict[str, Any]) -> None:
        self.left = _stock_by_purchase(data)
        self.purchases: dict[str, list[dict[str, Any]]] = {}
        for p in data["purchases"].values():
            self.purchases.setdefault(p.get("cigar_id"), []).append(p)
        # The household's reviews that took a stick from stock, with their local date.
        self.smokes: dict[str, list[tuple[dict[str, Any], date]]] = {}
        for r in data["reviews"].values():
            if not r.get("purchase_id"):
                continue
            when = _local_date(r.get("started_at") or r.get("created_at"))
            if when is not None:
                self.smokes.setdefault(r.get("cigar_id"), []).append((r, when))


def pace(data: dict[str, Any], cigar_id: str, today: date, index: Index | None = None) -> dict[str, Any]:
    """{sticks, smokes, span_days, days_left}: days_left is None when there is no pace."""
    index = index or Index(data)
    purchases = index.purchases.get(cigar_id, [])
    sticks = sum(index.left.get(p["id"], 0) for p in purchases)
    span = PACE_DAYS
    if purchases:
        first = min(aging.rest_start(p) for p in purchases)
        span = min(PACE_DAYS, max(MIN_PACE_DAYS, (today - first).days))
    since = today - timedelta(days=span)
    smokes = sum(1 for _, when in index.smokes.get(cigar_id, []) if since < when <= today)
    # Half up, as the panel's Math.round (Python's round() goes to even).
    days_left = int(sticks * span / smokes + 0.5) if smokes and sticks else None
    return {"sticks": sticks, "smokes": smokes, "span_days": span, "days_left": days_left}


def usual_rest(data: dict[str, Any], cigar_id: str, index: Index | None = None) -> int | None:
    """Median days a stick of this cigar had rested when smoked from stock; None from under 2 smokes."""
    index = index or Index(data)
    days = []
    for r, when in index.smokes.get(cigar_id, []):
        purchase = data["purchases"].get(r["purchase_id"])
        if purchase is not None:
            days.append(max(0, (when - aging.rest_start(purchase)).days))
    if len(days) < BEYOND_MIN_SMOKES:
        return None
    return int(median(days))


def _listed(items: list[dict[str, Any]]) -> dict[str, Any]:
    return {"items": items[:LIST_LENGTH], "total": len(items)}


def smoke_first(data: dict[str, Any], today: date, index: Index | None = None) -> dict[str, Any]:
    """Purchases past or near the end of their window, or rested far beyond your usual."""
    index = index or Index(data)
    left = index.left
    usual: dict[str, int | None] = {}
    found = []
    for p in data["purchases"].values():
        sticks = left.get(p["id"], 0)
        if not sticks or p.get("cigar_id") not in data["cigars"]:
            continue
        rested = max(0, (today - aging.rest_start(p)).days)
        item = {
            "purchase_id": p["id"],
            "cigar_id": p["cigar_id"],
            "sticks": sticks,
            "rested_days": rested,
            "smoke_by": None,
            "usual_days": None,
        }
        window = aging.window_state(p, today)
        if window:
            end = aging.smoke_by_on(p)
            item |= {"kind": window, "smoke_by": end.isoformat()}
            found.append(((0 if window == aging.STATE_PAST else 1, end.toordinal(), 0.0), item))
            continue
        if p["cigar_id"] not in usual:
            usual[p["cigar_id"]] = usual_rest(data, p["cigar_id"], index)
        known = usual[p["cigar_id"]]
        if known is not None and rested >= max(known * BEYOND_FACTOR, known + BEYOND_EXTRA_DAYS):
            item |= {"kind": "beyond", "usual_days": known}
            found.append(((2, 0, -rested / max(known, 1)), item))
    found.sort(key=lambda f: (f[0], f[1]["cigar_id"], f[1]["purchase_id"]))
    return _listed([item for _, item in found])


def running_out(
    data: dict[str, Any], today: date, score_scale: int = 100, index: Index | None = None
) -> dict[str, Any]:
    """Cigars you score high that go fast, or sit at their low-stock threshold."""
    index = index or Index(data)
    scores: dict[str, list[float]] = {}
    for r in data["reviews"].values():
        if r.get("score") is not None and not hidden(r):  # blind, not yet revealed: counts nowhere (SPEC §4c)
            scores.setdefault(r["cigar_id"], []).append(r["score"])
    found = []
    for cigar_id, own in scores.items():
        cigar = data["cigars"].get(cigar_id)
        average = sum(own) / len(own)
        if cigar is None or average < HIGH_SCORE:
            continue
        p = pace(data, cigar_id, today, index)
        if not p["sticks"]:
            continue
        threshold = cigar.get("low_stock_threshold")
        low = threshold is not None and p["sticks"] <= threshold
        fast = p["days_left"] is not None and p["days_left"] <= RUNNING_OUT_DAYS
        if not (low or fast):
            continue
        found.append(
            {
                "cigar_id": cigar_id,
                "sticks": p["sticks"],
                "days_left": p["days_left"],
                "smokes": p["smokes"],
                "average_score": round(average * score_scale / 100, 1),
                "low_stock": low,
            }
        )
    found.sort(key=lambda f: (f["days_left"] is None, f["days_left"] or 0, f["sticks"], f["cigar_id"]))
    return _listed(found)


def attention(data: dict[str, Any], today: date, score_scale: int = 100) -> dict[str, Any]:
    """Both Stats lists, always "now" (the period does not apply)."""
    index = Index(data)
    return {
        "smoke_first": smoke_first(data, today, index),
        "running_out": running_out(data, today, score_scale, index),
    }
