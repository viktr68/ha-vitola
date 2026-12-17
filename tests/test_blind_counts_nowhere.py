"""A blind review not yet revealed counts nowhere (SPEC §4c), also in the features
built alongside blind tasting: palate, pace, your year and the smoking calendar."""

from __future__ import annotations

import copy
from datetime import date

import pytest

from custom_components.vitola import pace, palate, smoking_calendar, year

TODAY = date(2026, 12, 16)
ME = "u-me"


@pytest.fixture
def journal(loaded_entry):
    """One cigar with flavored, scored smokes of mine, in 2025 and 2026."""
    m = loaded_entry.runtime_data.manager
    cigar = m.create("cigars", {"brand": "Oliva", "line": "V"})["id"]
    for started, score in (("2025-08-01T19:00:00+00:00", 90), ("2026-11-20T19:00:00+00:00", 92)):
        m.log_review(
            {
                "cigar_id": cigar,
                "started_at": started,
                "score": score,
                "thirds": {"first": {"flavors": [{"tag": "cedar", "intensity": 2}]}},
            },
            user_id=ME,
        )
    return m


def _all(data):
    return (
        palate.user_profile(data, ME, period="all", today=TODAY),
        pace.running_out(data, TODAY),
        year.years_offered(data, ME, TODAY),
        year.compute(data, user_id=ME, year=2026, today=TODAY),
        smoking_calendar.compute(data, period="12m", today=TODAY),
    )


def _add_hidden(data, started_at: str) -> None:
    """A blind smoke of mine, scored and flavored, whose cigar is not revealed yet."""
    seed = next(iter(data["reviews"].values()))
    review = copy.deepcopy(seed)
    review.update(
        id="blind-1",
        cigar_id=None,
        purchase_id=None,
        humidor_id=None,
        started_at=started_at,
        score=50,
        blind={"number": 1, "knew": False},
        thirds={"first": {"flavors": [{"tag": "leather", "intensity": 3}]}},
    )
    data["reviews"]["blind-1"] = review


def test_a_hidden_review_changes_nothing(journal) -> None:
    before = _all(journal.data)
    _add_hidden(journal.data, "2026-12-01T19:00:00+00:00")
    assert _all(journal.data) == before


def test_a_hidden_review_offers_no_year(journal) -> None:
    _add_hidden(journal.data, "2024-06-01T19:00:00+00:00")
    assert 2024 not in year.years_offered(journal.data, ME, TODAY)
