"""Published ratings: a magazine's scores for a cigar, typed in by the user (SPEC §9m).

A cigar keeps a history (`published_ratings`, oldest entered first). The one it
goes by is the latest: the highest year, an entry without a year counting as
older than any with one, and the one entered last among equals. That entry is
copied into `published_rating`, `published_rating_source` and
`published_rating_year`, which everything else (sorting, stats, CSV export)
reads. Never counted as the household's own scores.
"""

from __future__ import annotations

from typing import Any

import voluptuous as vol

MAX_RATINGS = 30
# Set from the history, never by callers.
DERIVED = {"published_rating": None, "published_rating_source": "", "published_rating_year": None}

_score = vol.All(vol.Coerce(int), vol.Range(min=0, max=100))
_year = vol.All(vol.Coerce(int), vol.Range(min=1900, max=2100))


def _entry(value: Any) -> dict[str, Any] | None:
    if not isinstance(value, dict):
        raise vol.Invalid("expected a rating with a score")
    if value.get("score") in (None, ""):
        return None  # an empty row in the form
    year = value.get("year")
    source = value.get("source")
    return {
        "score": _score(value["score"]),
        "source": "" if source is None else str(source).strip(),
        "year": None if year in (None, "") else _year(year),
    }


def ratings(value: Any) -> list[dict[str, Any]]:
    """Validate the history: drop empty rows and exact repeats, keep the order."""
    if value is None:
        return []
    if not isinstance(value, list):
        raise vol.Invalid("expected a list of ratings")
    out: list[dict[str, Any]] = []
    for item in value:
        entry = _entry(item)
        if entry is not None and entry not in out:
            out.append(entry)
    if len(out) > MAX_RATINGS:
        raise vol.Invalid(f"at most {MAX_RATINGS} published ratings")
    return out


def latest(history: list[dict[str, Any]]) -> dict[str, Any] | None:
    if not history:
        return None
    return max(enumerate(history), key=lambda p: (p[1].get("year") or 0, p[0]))[1]


def derive(cigar: dict[str, Any]) -> None:
    """Copy the latest rating into the fields the rest of Vitola reads."""
    entry = latest(cigar.get("published_ratings") or [])
    if entry is None:
        cigar.update(DERIVED)
    else:
        cigar["published_rating"] = entry["score"]
        cigar["published_rating_source"] = entry["source"]
        cigar["published_rating_year"] = entry["year"]


def migrate(cigar: dict[str, Any]) -> None:
    """Records from before the history (0.14.0) had one rating in the three fields."""
    if "published_ratings" not in cigar:
        score = cigar.get("published_rating")
        cigar["published_ratings"] = (
            []
            if score is None
            else [{
                "score": score,
                "source": cigar.get("published_rating_source") or "",
                "year": cigar.get("published_rating_year"),
            }]
        )
    derive(cigar)


def add(history: list[dict[str, Any]], score: int) -> list[dict[str, Any]]:
    """A CSV import's score (no source, no year): added unless the cigar already has that score."""
    if any(e["score"] == score for e in history):
        return history
    return [*history, {"score": score, "source": "", "year": None}]
