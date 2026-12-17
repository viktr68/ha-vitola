"""Your year (SPEC §9i): one calendar year of one user's smokes, from stored records only.

A pure function of the data, like stats.py, so it is tested without a running Home
Assistant. Scores leave on the user's score scale. Nothing about money, stores,
humidors or coordinates is returned: the panel may put any of this on a picture.
"""

from __future__ import annotations

from collections import Counter, defaultdict
from datetime import date
import unicodedata
from typing import Any

from homeassistant.util import dt as dt_util

from .models import THIRDS, hidden
from .stats import _local_date, resting_since

# The current year is offered from this month on (before that it is still running).
OFFER_FROM_MONTH = 12


def _fold(text: str | None) -> str:
    """Match ignoring case, accents and extra spaces ("Padrón" = "padron")."""
    plain = unicodedata.normalize("NFKD", (text or "").casefold())
    return " ".join("".join(ch for ch in plain if not unicodedata.combining(ch)).split())


def _smoker(review: dict[str, Any]) -> str | None:
    return review.get("smoked_by") or review.get("created_by")


def _when(review: dict[str, Any]) -> date | None:
    return _local_date(review.get("started_at") or review.get("created_at"))


def years_offered(data: dict[str, Any], user_id: str | None, today: date) -> list[int]:
    """Years with at least one of the user's smokes, and this year from 1 December; newest first."""
    years = {
        when.year
        for r in data["reviews"].values()
        if _smoker(r) == user_id and not hidden(r) and (when := _when(r)) is not None and when <= today
    }
    if today.month >= OFFER_FROM_MONTH:
        years.add(today.year)
    elif today.year in years:
        years.discard(today.year)
    return sorted(years, reverse=True)


def compute(
    data: dict[str, Any],
    *,
    user_id: str | None,
    year: int | None = None,
    score_scale: int = 100,
    today: date | None = None,
) -> dict[str, Any]:
    """Every figure for one user's year. Parts with no data come back empty or None."""
    today = today or dt_util.now().date()
    years = years_offered(data, user_id, today)
    if year is None:
        year = years[0] if years else None
    result: dict[str, Any] = {"years": years, "year": year, "score_scale": score_scale}
    if year is None:
        return result | {"smokes": 0}

    cigars = data["cigars"]
    purchases = data["purchases"]
    places = data["places"]

    def score(value: float | None) -> float | None:
        return None if value is None else round(value * score_scale / 100, 1)

    # A blind review not yet revealed counts nowhere (SPEC §4c).
    mine = [(r, w) for r in data["reviews"].values() if _smoker(r) == user_id and not hidden(r) and (w := _when(r)) is not None]
    mine.sort(key=lambda rw: (rw[1], rw[0].get("started_at") or "", rw[0].get("created_at") or ""))
    reviews = [(r, w) for r, w in mine if w.year == year]

    # ----- smokes and hours ------------------------------------------------------
    minutes = [r["duration_min"] for r, _ in reviews if r.get("duration_min")]
    result |= {
        "smokes": len(reviews),
        "minutes": sum(minutes),
        "timed": len(minutes),
        "untimed": len(reviews) - len(minutes),
    }

    # ----- months ----------------------------------------------------------------
    months = [0] * 12
    for _, w in reviews:
        months[w.month - 1] += 1
    # The busiest month says something only when one month had at least two smokes.
    busiest = max(range(12), key=lambda i: (months[i], -i))
    result["months"] = months
    result["busiest_month"] = (
        {"month": busiest + 1, "smokes": months[busiest]} if months[busiest] >= 2 else None
    )

    # ----- cigars ----------------------------------------------------------------
    per_cigar: dict[str, list[tuple[dict[str, Any], date]]] = defaultdict(list)
    for r, w in reviews:
        per_cigar[r["cigar_id"]].append((r, w))

    def avg(cigar_id: str) -> float:
        scores = [r["score"] for r, _ in per_cigar[cigar_id] if r.get("score") is not None]
        return sum(scores) / len(scores) if scores else -1

    scored = [(r, w) for r, w in reviews if r.get("score") is not None]
    if scored:
        best, when = max(
            scored,
            key=lambda rw: (rw[0]["score"], len(per_cigar[rw[0]["cigar_id"]]), rw[1], rw[0].get("started_at") or ""),
        )
        result["top_scored"] = {
            "cigar_id": best["cigar_id"],
            "review_id": best["id"],
            "score": score(best["score"]),
            "date": when.isoformat(),
        }
    else:
        result["top_scored"] = None

    most = None
    if per_cigar:
        cigar_id = max(
            per_cigar,
            key=lambda c: (len(per_cigar[c]), avg(c), -per_cigar[c][0][1].toordinal()),
        )
        if len(per_cigar[cigar_id]) >= 2:
            a = avg(cigar_id)
            most = {"cigar_id": cigar_id, "smokes": len(per_cigar[cigar_id]), "average_score": score(a) if a >= 0 else None}
    result["most_smoked"] = most

    # ----- new brands and countries (first ever review by this user) --------------
    def firsts(field: str) -> list[str]:
        seen: dict[str, tuple[date, str]] = {}
        for r, w in mine:
            label = (cigars.get(r["cigar_id"], {}).get(field) or "").strip()
            key = _fold(label)
            if key and key not in seen:
                seen[key] = (w, label)
        return sorted((label for w, label in seen.values() if w.year == year), key=_fold)

    result["new_brands"] = firsts("brand")
    result["new_countries"] = firsts("country_of_origin")

    # ----- favorite place --------------------------------------------------------
    place_counts: Counter[str] = Counter()
    place_last: dict[str, date] = {}
    for r, w in reviews:
        pid = r.get("place_id")
        if pid and pid in places:
            place_counts[pid] += 1
            place_last[pid] = max(place_last.get(pid, w), w)
    if place_counts:
        pid = max(place_counts, key=lambda p: (place_counts[p], place_last[p]))
        result["favorite_place"] = {"place_id": pid, "name": places[pid].get("name", ""), "smokes": place_counts[pid]}
    else:
        result["favorite_place"] = None

    # ----- longest rested --------------------------------------------------------
    longest = None
    for r, w in reviews:
        p = purchases.get(r.get("purchase_id") or "")
        since = resting_since(p) if p else None
        if since is None:
            continue
        days = max(0, (w - since).days)
        if longest is None or days > longest["days"]:
            longest = {"cigar_id": r["cigar_id"], "review_id": r["id"], "days": days, "date": w.isoformat()}
    result["longest_rested"] = longest

    # ----- flavors (a smoke counts once per tag) ---------------------------------
    flavors: Counter[str] = Counter()
    flavor_label: dict[str, str] = {}
    for r, _ in reviews:
        tags: set[str] = set()
        for third in THIRDS:
            for f in ((r.get("thirds") or {}).get(third) or {}).get("flavors", []):
                norm = f["tag"].strip().lower()
                if norm:
                    tags.add(norm)
                    flavor_label.setdefault(norm, f["tag"].strip())
        flavors.update(tags)
    result["flavors"] = [
        {"key": k, "label": flavor_label[k], "smokes": n}
        for k, n in sorted(flavors.items(), key=lambda kv: (-kv[1], kv[0]))[:10]
    ]

    # ----- with others -----------------------------------------------------------
    gatherings = data.get("gatherings") or {}
    together = [(r, gatherings[r["gathering_id"]]) for r, _ in reviews if r.get("gathering_id") in gatherings]
    people: Counter[str] = Counter()
    for _, g in together:
        present = set()
        for line in g.get("people", []):
            if line.get("user_id"):
                if line["user_id"] != user_id:
                    present.add("u:" + line["user_id"])
            elif line.get("guest_id"):
                present.add("g:" + line["guest_id"])
            else:
                present.add("l:" + line.get("id", ""))  # an unnamed guest: one person, never merged
        people.update(present)
    result["together"] = (
        {
            "smokes": len(together),
            "gatherings": len({g["id"] for _, g in together}),
            "people": [
                {
                    "user_id": key[2:] if key.startswith("u:") else None,
                    "guest_id": key[2:] if key.startswith("g:") else None,
                    "smokes": n,
                }
                for key, n in sorted(people.items(), key=lambda kv: (-kv[1], kv[0]))
            ],
        }
        if together
        else None
    )
    return result
