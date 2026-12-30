"""Figures for the Stats screen (SPEC §9b), computed from stored records only.

Everything here is a pure function of the data so it can be tested without a
running Home Assistant. Money is never added across currencies, and scores
leave on the user's score scale.
"""

from __future__ import annotations

from collections import Counter, defaultdict
from datetime import date
from typing import Any

from homeassistant.util import dt as dt_util

from .messages import Msg
from .models import STRENGTHS, THIRDS, hidden
from .pairings import KINDS, drink_key, kinds_of
from .shades import GROUPS as SHADE_GROUPS, shade_group

PERIODS = ["12m", "year", "all"]

# Rest buckets in days: [low, high); the last one is open.
# Labels are messages (strings/<lang>.json "stats"), so the panel shows them translated.
REST_BUCKETS: list[tuple[Msg, int, int | None]] = [
    (Msg("stats.rest_under_1m"), 0, 30),
    (Msg("stats.rest_1_3m"), 30, 91),
    (Msg("stats.rest_3_6m"), 91, 183),
    (Msg("stats.rest_6_12m"), 183, 365),
    (Msg("stats.rest_1_2y"), 365, 730),
    (Msg("stats.rest_2y_plus"), 730, None),
]

# Longer all-time spans are shown per year instead of per month.
MAX_MONTHS = 36


def _local_date(iso: str | None) -> date | None:
    """A stored UTC date-time (or plain date) as a date in HA's time zone."""
    if not iso:
        return None
    if len(iso) == 10:
        try:
            return date.fromisoformat(iso)
        except ValueError:
            return None
    parsed = dt_util.parse_datetime(iso)
    if parsed is None:
        return None
    if parsed.tzinfo is None:
        parsed = parsed.replace(tzinfo=dt_util.UTC)
    return dt_util.as_local(parsed).date()


def _month(d: date) -> str:
    return f"{d.year:04d}-{d.month:02d}"


def _add_months(d: date, months: int) -> date:
    total = d.year * 12 + d.month - 1 + months
    return date(total // 12, total % 12 + 1, 1)


def purchase_date(p: dict[str, Any]) -> date | None:
    """When the money was spent: ordered, else received, else into humidor, else created."""
    for key in ("ordered_on", "received_on", "into_humidor_on"):
        if p.get(key):
            return _local_date(p[key])
    return _local_date(p.get("created_at"))


def resting_since(p: dict[str, Any]) -> date | None:
    """As aging counts it (aging.rest_start): into humidor, else received, else ordered, else saved."""
    for key in ("into_humidor_on", "received_on", "ordered_on"):
        if p.get(key):
            return _local_date(p[key])
    return _local_date(p.get("created_at"))


def per_stick(p: dict[str, Any]) -> float | None:
    """Price per stick, or None when the purchase has no price (or a price of 0)."""
    price = p.get("price_total")
    if not price or not p.get("quantity"):
        return None
    return price / p["quantity"]


def _round(value: float | None, places: int = 2) -> float | None:
    return None if value is None else round(value, places)


class _Avg:
    """A running average."""

    __slots__ = ("total", "n")

    def __init__(self) -> None:
        self.total = 0.0
        self.n = 0

    def add(self, value: float) -> None:
        self.total += value
        self.n += 1

    @property
    def value(self) -> float | None:
        return self.total / self.n if self.n else None


def _bucket_of(days: int) -> int:
    for i, (_, low, high) in enumerate(REST_BUCKETS):
        if days >= low and (high is None or days < high):
            return i
    return 0


def compute(
    data: dict[str, Any],
    *,
    period: str = "12m",
    score_scale: int = 100,
    default_currency: str | None = None,
    today: date | None = None,
) -> dict[str, Any]:
    """All Stats-screen figures for one period."""
    if period not in PERIODS:
        raise ValueError(f"unknown period {period}")
    today = today or dt_util.now().date()
    default_currency = default_currency or "USD"
    cigars = data["cigars"]
    purchases = data["purchases"]
    places = data["places"]

    def score(value: float | None) -> float | None:
        return None if value is None else round(value * score_scale / 100, 1)

    def currency_of(p: dict[str, Any]) -> str:
        return (p.get("currency") or default_currency).upper()

    # ----- period ---------------------------------------------------------------
    this_month = today.replace(day=1)
    if period == "12m":
        start: date | None = _add_months(this_month, -11)
    elif period == "year":
        start = date(today.year, 1, 1)
    else:
        start = None

    def in_period(d: date | None) -> bool:
        return d is not None and (start is None or d >= start) and d <= today

    reviews = []
    for r in data["reviews"].values():
        if hidden(r):  # blind, not yet revealed: in no average (SPEC §4c)
            continue
        when = _local_date(r.get("started_at") or r.get("created_at"))
        if in_period(when):
            reviews.append((r, when))
    period_purchases = []
    for p in purchases.values():
        when = purchase_date(p)
        if in_period(when):
            period_purchases.append((p, when))

    # Time buckets: every month of the period, so empty months show as zero.
    first = start
    if first is None:
        dates = [w for _, w in reviews] + [w for _, w in period_purchases]
        first = min(dates).replace(day=1) if dates else this_month
    span = (this_month.year - first.year) * 12 + this_month.month - first.month + 1
    by_year = span > MAX_MONTHS
    if by_year:
        buckets = [str(y) for y in range(first.year, today.year + 1)]
    else:
        buckets = [_month(_add_months(first, i)) for i in range(span)]

    def bucket(d: date) -> str:
        return str(d.year) if by_year else _month(d)

    # ----- collection (now) -----------------------------------------------------
    groups = {
        "brand": lambda c: c.get("brand") or "",
        "country": lambda c: c.get("country_of_origin") or "",
        "wrapper": lambda c: c.get("wrapper") or "",
        "strength": lambda c: c.get("strength") or "",
        "shape": lambda c: c.get("shape") or "",
    }
    by: dict[str, dict[str, dict[str, Any]]] = {name: {} for name in groups}
    total_sticks = 0
    stock_cigars: set[str] = set()
    value: dict[str, float] = defaultdict(float)
    priced_sticks: Counter[str] = Counter()
    unpriced_sticks = 0
    rest_counts = [0] * len(REST_BUCKETS)
    rest_days_all: list[int] = []

    for h in data["holdings"].values():
        p = purchases.get(h["purchase_id"])
        if p is None:
            continue
        c = cigars.get(p["cigar_id"], {})
        qty = h["quantity"]
        total_sticks += qty
        stock_cigars.add(p["cigar_id"])
        price = per_stick(p)
        cur = currency_of(p)
        if price is None:
            unpriced_sticks += qty
        else:
            value[cur] += price * qty
            priced_sticks[cur] += qty
        for name, key_of in groups.items():
            key = key_of(c)
            row = by[name].setdefault(key, {"key": key, "sticks": 0, "value": defaultdict(float)})
            row["sticks"] += qty
            if price is not None:
                row["value"][cur] += price * qty
        since = resting_since(p)
        if since is not None:
            days = max(0, (today - since).days)
            rest_counts[_bucket_of(days)] += qty
            rest_days_all.extend([days] * qty)

    def finish_groups(name: str) -> list[dict[str, Any]]:
        rows = list(by[name].values())
        for row in rows:
            row["value"] = {k: round(v, 2) for k, v in row["value"].items()}
        if name == "strength":
            order = {s: i for i, s in enumerate(STRENGTHS)}
            rows.sort(key=lambda r: order.get(r["key"], len(order)))
        else:
            rows.sort(key=lambda r: (-r["sticks"], r["key"] == "", r["key"].lower()))
        return rows

    collection = {
        "sticks": total_sticks,
        "cigars": len(stock_cigars),
        "value": [
            {"currency": cur, "amount": round(amount, 2), "sticks": priced_sticks[cur]}
            for cur, amount in sorted(value.items(), key=lambda kv: -priced_sticks[kv[0]])
        ],
        "unpriced_sticks": unpriced_sticks,
        "by": {name: finish_groups(name) for name in groups},
    }

    # ----- smoking --------------------------------------------------------------
    smokes = Counter()
    month_scores: dict[str, _Avg] = defaultdict(_Avg)
    place_counts: Counter[str] = Counter()
    setting_counts: Counter[str] = Counter()
    from_stock = 0
    for r, when in reviews:
        key = bucket(when)
        smokes[key] += 1
        if r.get("score") is not None:
            month_scores[key].add(r["score"])
        place_counts[r.get("place_id") or ""] += 1
        setting_counts[r.get("setting") or ""] += 1
        if r.get("purchase_id"):
            from_stock += 1

    scored = [r["score"] for r, _ in reviews if r.get("score") is not None]
    smoking = {
        "smokes": len(reviews),
        "scored": len(scored),
        "average_score": score(sum(scored) / len(scored)) if scored else None,
        "from_stock": from_stock,
        "elsewhere": len(reviews) - from_stock,
        "series": [
            {
                "key": k,
                "smokes": smokes.get(k, 0),
                "average_score": score(month_scores[k].value) if k in month_scores else None,
            }
            for k in buckets
        ],
        "places": [
            {
                "key": pid,
                "label": places.get(pid, {}).get("name", "") if pid else "",
                "smokes": n,
            }
            for pid, n in place_counts.most_common()
        ],
        "settings": [{"key": k, "smokes": n} for k, n in setting_counts.most_common()],
        "pairings": _pairings(data, [r for r, _ in reviews], score),
    }

    # ----- taste ----------------------------------------------------------------
    flavors: Counter[str] = Counter()
    flavor_label: dict[str, str] = {}
    score_by: dict[str, dict[str, _Avg]] = {
        "brand": defaultdict(_Avg),
        "wrapper": defaultdict(_Avg),
        "strength": defaultdict(_Avg),
    }
    for r, _ in reviews:
        tags: set[str] = set()
        for third in THIRDS:
            for f in ((r.get("thirds") or {}).get(third) or {}).get("flavors", []):
                norm = f["tag"].strip().lower()
                tags.add(norm)
                flavor_label.setdefault(norm, f["tag"].strip())
        flavors.update(tags)
        if r.get("score") is not None:
            c = cigars.get(r["cigar_id"], {})
            for name in score_by:
                score_by[name][groups[name](c)].add(r["score"])

    def finish_scores(name: str) -> list[dict[str, Any]]:
        rows = [
            {"key": k, "average_score": score(avg.value), "smokes": avg.n}
            for k, avg in score_by[name].items()
        ]
        if name == "strength":
            order = {s: i for i, s in enumerate(STRENGTHS)}
            rows.sort(key=lambda r: order.get(r["key"], len(order)))
        else:
            rows.sort(key=lambda r: (-(r["average_score"] or 0), -r["smokes"], r["key"].lower()))
        return rows

    taste = {
        "reviews_with_flavors": sum(
            1
            for r, _ in reviews
            if any(((r.get("thirds") or {}).get(t) or {}).get("flavors") for t in THIRDS)
        ),
        "flavors": [
            {"key": norm, "label": flavor_label[norm], "reviews": n}
            for norm, n in sorted(flavors.items(), key=lambda kv: (-kv[1], kv[0]))
        ],
        "score_by": {name: finish_scores(name) for name in score_by},
        "blind": _blind_vs_known(data["reviews"].values(), [r for r, _ in reviews], score),
        "published": _vs_published(cigars, reviews, score),
        "pairing": _pairing_tables(data, [r for r, _ in reviews], score),
    }

    # ----- money ----------------------------------------------------------------
    spend: dict[str, dict[str, float]] = defaultdict(lambda: defaultdict(float))
    spent: dict[str, float] = defaultdict(float)
    bought: Counter[str] = Counter()
    unpriced_purchases = 0
    for p, when in period_purchases:
        price = p.get("price_total")
        if not price:
            unpriced_purchases += 1
            continue
        cur = currency_of(p)
        spend[cur][bucket(when)] += price
        spent[cur] += price
        bought[cur] += p["quantity"]

    # Best value: each cigar's average score (period) against its price per stick
    # (all its priced purchases, in the currency most of its sticks were bought in).
    cigar_scores: dict[str, _Avg] = defaultdict(_Avg)
    for r, _ in reviews:
        if r.get("score") is not None:
            cigar_scores[r["cigar_id"]].add(r["score"])
    cigar_prices: dict[str, dict[str, list[float]]] = defaultdict(lambda: defaultdict(lambda: [0.0, 0]))
    for p in purchases.values():
        price = p.get("price_total")
        if price:
            entry = cigar_prices[p["cigar_id"]][currency_of(p)]
            entry[0] += price
            entry[1] += p["quantity"]
    best: list[dict[str, Any]] = []
    for cigar_id, avg in cigar_scores.items():
        prices = cigar_prices.get(cigar_id)
        if not prices:
            continue
        cur, (total, sticks) = max(prices.items(), key=lambda kv: kv[1][1])
        price = total / sticks
        best.append(
            {
                "cigar_id": cigar_id,
                "currency": cur,
                "price_per_stick": round(price, 2),
                "average_score": score(avg.value),
                "smokes": avg.n,
                "value": round(avg.value / price, 4) if price else None,
            }
        )
    best.sort(key=lambda b: (-(b["value"] or 0), -(b["average_score"] or 0)))

    currencies = sorted(set(spent) | set(value) | {b["currency"] for b in best},
                        key=lambda c: (-(bought[c] + priced_sticks[c]), c))
    money = {
        "currencies": currencies,
        "series": {cur: [round(spend[cur].get(k, 0.0), 2) for k in buckets] for cur in spent},
        "per_currency": [
            {
                "currency": cur,
                "spent": round(spent[cur], 2),
                "sticks": bought[cur],
                "per_stick": _round(spent[cur] / bought[cur]) if bought[cur] else None,
            }
            for cur in currencies
            if cur in spent
        ],
        "unpriced_purchases": unpriced_purchases,
        "best_value": best,
    }

    # ----- aging ----------------------------------------------------------------
    rest_scores = [_Avg() for _ in REST_BUCKETS]
    points = []
    for r, when in reviews:
        p = purchases.get(r.get("purchase_id") or "")
        if p is None:
            continue
        since = resting_since(p)
        if since is None:
            continue
        days = max(0, (when - since).days)
        if r.get("score") is not None:
            rest_scores[_bucket_of(days)].add(r["score"])
            points.append({"days": days, "score": score(r["score"]), "cigar_id": r["cigar_id"]})
    rest_days_all.sort()
    aging = {
        "stock": [
            {"label": label, "min_days": low, "max_days": high, "sticks": rest_counts[i]}
            for i, (label, low, high) in enumerate(REST_BUCKETS)
        ],
        "median_days": rest_days_all[len(rest_days_all) // 2] if rest_days_all else None,
        "oldest_days": rest_days_all[-1] if rest_days_all else None,
        "score_by_rest": [
            {"label": label, "average_score": score(rest_scores[i].value), "smokes": rest_scores[i].n}
            for i, (label, _, _) in enumerate(REST_BUCKETS)
        ],
        "points": points,
    }

    return {
        "period": period,
        "start": start.isoformat() if start else (first.isoformat() if reviews or period_purchases else None),
        "end": today.isoformat(),
        "bucket": "year" if by_year else "month",
        "buckets": buckets,
        "score_scale": score_scale,
        "empty": not (cigars or data["reviews"] or purchases),
        "collection": collection,
        "smoking": smoking,
        "taste": taste,
        "money": money,
        "aging": aging,
    }


def _blind_vs_known(all_reviews, period_reviews, score) -> list[dict[str, Any]]:
    """Per cigar tasted blind in the period (SPEC §4c): the blind average against the
    known one. Known is every other scored review of it, all time; the host's own review
    of a number they picked counts as known."""
    def blind(r) -> bool:
        return bool(r.get("blind")) and not r["blind"].get("knew")

    blind_avg: dict[str, _Avg] = defaultdict(_Avg)
    for r in period_reviews:
        if blind(r) and r.get("score") is not None and r.get("cigar_id"):
            blind_avg[r["cigar_id"]].add(r["score"])
    known_avg: dict[str, _Avg] = defaultdict(_Avg)
    for r in all_reviews:
        if r.get("cigar_id") in blind_avg and not blind(r) and r.get("score") is not None:
            known_avg[r["cigar_id"]].add(r["score"])
    rows = [
        {
            "cigar_id": cigar_id,
            "blind_score": score(avg.value),
            "blind_smokes": avg.n,
            "known_score": score(known_avg[cigar_id].value) if cigar_id in known_avg else None,
            "known_smokes": known_avg[cigar_id].n if cigar_id in known_avg else 0,
        }
        for cigar_id, avg in blind_avg.items()
    ]
    rows.sort(key=lambda r: (-r["blind_smokes"], -(r["blind_score"] or 0)))
    return rows


def _pairings(data, reviews, score) -> list[dict[str, Any]]:
    """The smokes with a drink, by its kind, each with the drinks as typed (SPEC §13.3). Most
    smokes first; drinks without a kind come last, under None."""
    names = {drink_key(d["name"]): d["name"] for d in data.get("drinks", {}).values()}
    kinds = kinds_of(data)
    by_kind: dict[str | None, dict[str, dict[str, Any]]] = defaultdict(dict)
    for r in reviews:
        drink = (r.get("pairing_drink") or "").strip()
        if not drink:
            continue
        key = drink_key(drink)
        row = by_kind[kinds.get(key)].setdefault(
            key, {"key": key, "label": names.get(key, drink), "smokes": 0, "avg": _Avg()}
        )
        row["smokes"] += 1
        if r.get("score") is not None:
            row["avg"].add(r["score"])

    out = []
    for kind, drinks in by_kind.items():
        whole = _Avg()
        for row in drinks.values():
            whole.total += row["avg"].total
            whole.n += row["avg"].n
        out.append(
            {
                "kind": kind,
                "smokes": sum(row["smokes"] for row in drinks.values()),
                "average_score": score(whole.value),
                "drinks": [
                    {k: row[k] for k in ("key", "label", "smokes")} | {"average_score": score(row["avg"].value)}
                    for row in sorted(drinks.values(), key=lambda d: (-d["smokes"], d["key"]))
                ],
            }
        )
    order = {kind: i for i, kind in enumerate(KINDS)}
    return sorted(out, key=lambda row: (row["kind"] is None, -row["smokes"], order.get(row["kind"], 0)))


# A cell of the pairing table is empty under this many scored smokes: one is only that smoke.
PAIRING_CELL_MIN = 2


def _pairing_tables(data, reviews, score) -> dict[str, Any]:
    """Average score by kind of drink against the cigar's strength and its wrapper's shade
    (SPEC §13.3). Rows and columns with nothing in them are left out."""
    kinds = kinds_of(data)
    cells: dict[str, dict[tuple[str, str], _Avg]] = {"strength": defaultdict(_Avg), "shade": defaultdict(_Avg)}
    for r in reviews:
        kind = kinds.get(drink_key(r.get("pairing_drink") or ""))
        cigar = data["cigars"].get(r.get("cigar_id"))
        if kind is None or cigar is None or r.get("score") is None:
            continue
        for name, column in (("strength", cigar.get("strength")), ("shade", shade_group(cigar.get("wrapper")))):
            if column:
                cells[name][kind, column].add(r["score"])

    out = {}
    for name, order in (("strength", STRENGTHS), ("shade", SHADE_GROUPS)):
        full = {at: avg for at, avg in cells[name].items() if avg.n >= PAIRING_CELL_MIN}
        columns = [c for c in order if any(at[1] == c for at in full)]
        out[name] = {
            "columns": columns,
            "rows": [
                {
                    "kind": kind,
                    "cells": [
                        {"average_score": score(full[kind, c].value), "smokes": full[kind, c].n}
                        if (kind, c) in full
                        else None
                        for c in columns
                    ],
                }
                for kind in KINDS
                if any(at[0] == kind for at in full)
            ],
        }
    return out


# At most this many cigars in "You and the published ratings" (SPEC §9b, §9m).
PUBLISHED_ROWS = 10
# The line over all of them needs at least this many cigars.
PUBLISHED_MIN_FOR_AVERAGE = 3


def _vs_published(cigars, reviews, score) -> dict[str, Any]:
    """Per cigar with a published rating and a scored smoke in the period: the rating
    against the household's average. Gaps are on 0-100, as published ratings are."""
    ours: dict[str, _Avg] = defaultdict(_Avg)
    for r, _ in reviews:
        if r.get("score") is not None and r.get("cigar_id") in cigars:
            ours[r["cigar_id"]].add(r["score"])
    rows = []
    for cigar_id, avg in ours.items():
        c = cigars[cigar_id]
        rating = c.get("published_rating")
        if rating is None:
            continue
        rows.append(
            {
                "cigar_id": cigar_id,
                "published": rating,
                "source": c.get("published_rating_source") or "",
                "year": c.get("published_rating_year"),
                "average_score": score(avg.value),
                "smokes": avg.n,
                "gap": round(avg.value - rating, 1),
            }
        )
    rows.sort(key=lambda r: (-abs(r["gap"]), -r["smokes"], r["cigar_id"]))
    gap = (
        round(sum(r["gap"] for r in rows) / len(rows), 1)
        if len(rows) >= PUBLISHED_MIN_FOR_AVERAGE
        else None
    )
    return {"rows": rows[:PUBLISHED_ROWS], "cigars": len(rows), "average_gap": gap}

