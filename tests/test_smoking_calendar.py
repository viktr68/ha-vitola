"""The smoking calendar on the Stats screen (SPEC §9b): smokes per day."""

from __future__ import annotations

from datetime import date

import pytest

from homeassistant.core import HomeAssistant

from custom_components.vitola import smoking_calendar, stats

TODAY = date(2026, 12, 16)


async def _call(client, **msg):
    await client.send_json_auto_id(msg)
    while True:
        reply = await client.receive_json()
        if reply["type"] == "result":
            return reply


@pytest.fixture
async def smokes(hass: HomeAssistant, loaded_entry):
    """Smokes around both of Stockholm's 2026 DST changes, and in other years."""
    await hass.config.async_set_time_zone("Europe/Stockholm")
    m = loaded_entry.runtime_data.manager
    cigar = m.create("cigars", {"brand": "Oliva", "line": "V"})["id"]

    def smoke(started_at: str) -> str:
        return m.log_review({"cigar_id": cigar, "started_at": started_at})["id"]

    ids = {
        # Spring forward, 29 March 2026 (02:00 CET -> 03:00 CEST).
        "mar28_late": smoke("2026-03-28T22:30:00+00:00"),  # 23:30 CET, 28 March
        "mar29_early": smoke("2026-03-28T23:30:00+00:00"),  # 00:30 CET, 29 March
        "mar29_late": smoke("2026-03-29T21:30:00+00:00"),  # 23:30 CEST, 29 March
        "mar30_early": smoke("2026-03-29T22:30:00+00:00"),  # 00:30 CEST, 30 March
        # Fall back, 25 October 2026 (03:00 CEST -> 02:00 CET).
        "oct24_late": smoke("2026-10-24T21:30:00+00:00"),  # 23:30 CEST, 24 October
        "oct25_early": smoke("2026-10-24T22:30:00+00:00"),  # 00:30 CEST, 25 October
        "oct25_late": smoke("2026-10-25T22:30:00+00:00"),  # 23:30 CET, 25 October
        "oct26_early": smoke("2026-10-25T23:30:00+00:00"),  # 00:30 CET, 26 October
        # Same day, logged out of order.
        "dec01_b": smoke("2026-12-01T20:00:00+00:00"),
        "dec01_a": smoke("2026-12-01T18:00:00+00:00"),
        "dec01_c": smoke("2026-12-01T21:00:00+00:00"),
        # Other years, and one in the future.
        "y2024": smoke("2024-06-01T18:00:00+00:00"),
        "y2025": smoke("2025-01-01T12:00:00+00:00"),
        "future": smoke("2026-12-20T18:00:00+00:00"),
    }
    return m, ids


def _compute(m, period="12m", year=None):
    return smoking_calendar.compute(m.data, period=period, year=year, today=TODAY)


def test_days_in_ha_time_zone_across_dst(smokes) -> None:
    m, ids = smokes
    days = _compute(m)["days"]
    assert days["2026-03-28"] == [ids["mar28_late"]]
    assert days["2026-03-29"] == [ids["mar29_early"], ids["mar29_late"]]
    assert days["2026-03-30"] == [ids["mar30_early"]]
    assert days["2026-10-24"] == [ids["oct24_late"]]
    assert days["2026-10-25"] == [ids["oct25_early"], ids["oct25_late"]]
    assert days["2026-10-26"] == [ids["oct26_early"]]
    # In the order they were smoked, not logged.
    assert days["2026-12-01"] == [ids["dec01_a"], ids["dec01_b"], ids["dec01_c"]]


def test_twelve_months_matches_stats(smokes) -> None:
    m, ids = smokes
    cal = _compute(m)
    assert cal["start"] == "2026-01-01" and cal["end"] == "2026-12-16"
    assert cal["year"] is None
    # Nothing after today, nothing before the period.
    assert "2026-12-20" not in cal["days"] and "2025-01-01" not in cal["days"]
    figures = stats.compute(m.data, period="12m", today=TODAY)
    assert cal["smokes"] == figures["smoking"]["smokes"] == 11
    per_month = {row["key"]: row["smokes"] for row in figures["smoking"]["series"]}
    by_month: dict[str, int] = {}
    for day, reviews in cal["days"].items():
        by_month[day[:7]] = by_month.get(day[:7], 0) + len(reviews)
    assert all(per_month[k] == v for k, v in by_month.items())
    assert per_month["2026-03"] == 4 and per_month["2026-10"] == 4


def test_twelve_months_starts_on_a_first(loaded_entry) -> None:
    cal = smoking_calendar.compute(loaded_entry.runtime_data.manager.data, today=date(2026, 7, 9))
    assert (cal["start"], cal["end"]) == ("2025-08-01", "2026-07-09")
    assert cal["days"] == {} and cal["smokes"] == 0


def test_this_year(smokes) -> None:
    m, _ = smokes
    cal = _compute(m, "year")
    assert (cal["start"], cal["end"]) == ("2026-01-01", "2026-12-16")
    assert cal["smokes"] == 11


def test_all_time_one_year_at_a_time(smokes) -> None:
    m, ids = smokes
    cal = _compute(m, "all")
    assert cal["years"] == [2024, 2025, 2026]
    assert cal["year"] == 2026 and cal["end"] == "2026-12-16"
    cal = _compute(m, "all", 2024)
    assert (cal["start"], cal["end"]) == ("2024-01-01", "2024-12-31")
    assert cal["days"] == {"2024-06-01": [ids["y2024"]]}
    # A year without smokes falls back to the latest year with one.
    assert _compute(m, "all", 2019)["year"] == 2026


def test_all_time_opens_on_latest_year_with_a_smoke(loaded_entry) -> None:
    m = loaded_entry.runtime_data.manager
    cigar = m.create("cigars", {"brand": "Oliva", "line": "V"})["id"]
    m.log_review({"cigar_id": cigar, "started_at": "2025-05-05T18:00:00+00:00"})
    cal = smoking_calendar.compute(m.data, period="all", today=date(2026, 1, 2))
    assert cal["year"] == 2025 and cal["years"] == [2025, 2026]
    assert cal["end"] == "2025-12-31"
    # An install with no smokes shows this year.
    empty = smoking_calendar.compute({"reviews": {}}, period="all", today=TODAY)
    assert empty["year"] == 2026 and empty["years"] == [2026]


def test_bad_period() -> None:
    with pytest.raises(ValueError):
        smoking_calendar.compute({"reviews": {}}, period="week")


async def test_calendar_over_websocket(hass: HomeAssistant, hass_ws_client, smokes) -> None:
    m, ids = smokes
    client = await hass_ws_client(hass)
    reply = await _call(client, type="vitola/stats_calendar", period="all", year=2024)
    assert reply["success"], reply
    assert reply["result"]["days"] == {"2024-06-01": [ids["y2024"]]}
    reply = await _call(client, type="vitola/stats_calendar")
    assert reply["success"] and reply["result"]["period"] == "12m"
    reply = await _call(client, type="vitola/stats_calendar", period="week")
    assert not reply["success"]
