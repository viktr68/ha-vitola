"""Your year (SPEC §9i): one calendar year of one user's smokes."""

from __future__ import annotations

from datetime import date

import pytest

from homeassistant.core import HomeAssistant

from custom_components.vitola import gatherings, year

DECEMBER = date(2026, 12, 16)
JUNE = date(2026, 6, 10)
ME = "u-me"
OTHER = "u-other"


async def _call(client, **msg):
    await client.send_json_auto_id(msg)
    while True:
        reply = await client.receive_json()
        if reply["type"] == "result":
            return reply


@pytest.fixture
def journal(loaded_entry):
    """Three cigars, stock for two, and smokes in 2025 and 2026 by me and someone else."""
    m = loaded_entry.runtime_data.manager
    humidor = m.create("humidors", {"name": "Cabinet"})["id"]
    padron = m.create("cigars", {"brand": "Padrón", "line": "1926", "country_of_origin": "Nicaragua"})["id"]
    padron2 = m.create("cigars", {"brand": "padron", "line": "1964", "country_of_origin": "Nicaragua"})["id"]
    oliva = m.create("cigars", {"brand": "Oliva", "line": "V", "country_of_origin": "Nicaragua"})["id"]
    cohiba = m.create("cigars", {"brand": "Cohiba", "line": "Siglo VI", "country_of_origin": "Cuba"})["id"]
    places = list(m.data["places"])
    veranda = m.create("places", {"name": "Veranda", "setting": "outdoor"})["id"]

    def buy(cigar, qty, into):
        return m.add_purchase(
            {"cigar_id": cigar, "quantity": qty, "price_total": 100.0, "currency": "USD", "into_humidor_on": into},
            [{"humidor_id": humidor, "quantity": qty}],
        )["id"]

    p_padron = buy(padron, 5, "2024-01-01")
    p_oliva = buy(oliva, 5, "2026-05-01")

    def holding(purchase):
        return next(h for h in m.data["holdings"].values() if h["purchase_id"] == purchase)["id"]

    def smoke(values, user=ME, **kw):
        return m.log_review(values, user_id=user, **kw)

    # 2025: my first Padrón (so Padrón is not new in 2026).
    smoke({"cigar_id": padron, "started_at": "2025-08-01T19:00:00+00:00", "score": 99})
    # 2026, mine.
    smoke(
        {
            "started_at": "2026-03-05T19:00:00+00:00",
            "score": 88,
            "duration_min": 60,
            "place_id": veranda,
            "thirds": {"first": {"flavors": [{"tag": "Cocoa"}, {"tag": "cedar"}]}, "second": {"flavors": [{"tag": "cocoa"}]}},
        },
        holding_id=holding(p_padron),
    )
    smoke(
        {"started_at": "2026-03-20T19:00:00+00:00", "score": 92, "duration_min": 90, "place_id": veranda,
         "thirds": {"final": {"flavors": [{"tag": "Cedar"}]}}},
        holding_id=holding(p_oliva),
    )
    smoke({"started_at": "2026-07-01T19:00:00+00:00", "score": 80, "place_id": places[0]}, holding_id=holding(p_oliva))
    smoke({"cigar_id": cohiba, "started_at": "2026-11-11T19:00:00+00:00", "score": 92})
    smoke({"cigar_id": padron2, "started_at": "2026-12-01T19:00:00+00:00"})
    # Someone else's smoke: never in my year.
    smoke({"cigar_id": cohiba, "started_at": "2026-04-01T19:00:00+00:00", "score": 100, "duration_min": 500}, user=OTHER)
    return m, {"padron": padron, "padron2": padron2, "oliva": oliva, "cohiba": cohiba, "veranda": veranda}


def _year(m, y=None, today=DECEMBER, scale=100, user=ME):
    return year.compute(m.data, user_id=user, year=y, score_scale=scale, today=today)


def test_years_offered(journal) -> None:
    m, _ = journal
    # December: this year is offered, plus every year with my smokes.
    assert _year(m)["years"] == [2026, 2025]
    assert _year(m)["year"] == 2026
    # Before December the running year is not offered; the newest past year is the default.
    assert _year(m, today=JUNE)["years"] == [2025]
    assert _year(m, today=JUNE)["year"] == 2025
    # A user with no smokes: only this year in December, nothing before.
    assert _year(m, user="nobody")["years"] == [2026]
    assert _year(m, user="nobody", today=JUNE) == {"years": [], "year": None, "score_scale": 100, "smokes": 0}


def test_smokes_hours_and_months(journal) -> None:
    m, _ = journal
    y = _year(m)
    assert y["smokes"] == 5
    assert y["minutes"] == 150 and y["timed"] == 2 and y["untimed"] == 3
    assert y["months"] == [0, 0, 2, 0, 0, 0, 1, 0, 0, 0, 1, 1]
    assert y["busiest_month"] == {"month": 3, "smokes": 2}
    # One smoke in each month: no busiest month (ties go to the earlier month otherwise).
    assert _year(m, 2025)["busiest_month"] is None


def test_top_scored_and_most_smoked(journal) -> None:
    m, ids = journal
    y = _year(m)
    # 92 twice (Oliva in March, Cohiba in November): Oliva wins, smoked twice this year.
    assert y["top_scored"]["cigar_id"] == ids["oliva"]
    assert y["top_scored"]["score"] == 92
    assert y["top_scored"]["date"] == "2026-03-20"
    assert y["most_smoked"] == {"cigar_id": ids["oliva"], "smokes": 2, "average_score": 86.0}
    # On a 10-point scale.
    assert _year(m, scale=10)["top_scored"]["score"] == 9.2
    # 2025 had one smoke: no "most smoked" from a single one.
    assert _year(m, 2025)["most_smoked"] is None


def test_new_brands_and_countries(journal) -> None:
    m, _ = journal
    y = _year(m)
    # Padrón was first smoked in 2025; "padron" is the same brand ignoring case and accents.
    assert y["new_brands"] == ["Cohiba", "Oliva"]
    assert y["new_countries"] == ["Cuba"]
    assert _year(m, 2025)["new_brands"] == ["Padrón"]
    assert _year(m, 2025)["new_countries"] == ["Nicaragua"]


def test_place_rest_and_flavors(journal) -> None:
    m, ids = journal
    y = _year(m)
    assert y["favorite_place"] == {"place_id": ids["veranda"], "name": "Veranda", "smokes": 2}
    # The Padrón rested from 2024-01-01 to 2026-03-05.
    assert y["longest_rested"]["cigar_id"] == ids["padron"]
    assert y["longest_rested"]["days"] == (date(2026, 3, 5) - date(2024, 1, 1)).days
    # A smoke counts once per tag, whatever thirds; case is ignored.
    assert y["flavors"] == [
        {"key": "cedar", "label": "cedar", "smokes": 2},
        {"key": "cocoa", "label": "Cocoa", "smokes": 1},
    ]
    # Parts with no data are empty, not zeros.
    old = _year(m, 2025)
    assert old["favorite_place"] is None and old["longest_rested"] is None
    assert old["flavors"] == [] and old["together"] is None
    assert old["minutes"] == 0 and old["timed"] == 0


def test_together(journal) -> None:
    m, ids = journal
    holding = next(iter(m.data["holdings"].values()))["id"]
    g = gatherings.log_gathering(
        m,
        {"started_at": "2026-12-10T19:00:00+00:00", "place_id": ids["veranda"]},
        own={"review": {"score": 85}, "holding_id": holding},
        people=[{"guest_name": "Sam", "cigar_text": "his own"}, {"user_id": OTHER}],
        user_id=ME,
    )
    guest = next(p["guest_id"] for p in g["people"] if p.get("guest_id"))
    gatherings.log_gathering(
        m,
        {"started_at": "2026-12-12T19:00:00+00:00"},
        own={"review": {"cigar_id": ids["cohiba"]}},
        people=[{"guest_id": guest}],
        user_id=ME,
    )
    t = _year(m)["together"]
    assert t["smokes"] == 2 and t["gatherings"] == 2
    assert t["people"] == [
        {"user_id": None, "guest_id": guest, "smokes": 2},
        {"user_id": OTHER, "guest_id": None, "smokes": 1},
    ]
    # Nothing about money, stores, humidors or coordinates leaves this module.
    text = str(_year(m))
    for word in ("price", "store", "humidor", "latitude", "longitude", "Cabinet"):
        assert word not in text


async def test_year_over_websocket(hass: HomeAssistant, hass_ws_client, hass_admin_user, journal) -> None:
    m, ids = journal
    # Smokes logged by the signed-in user count; the fixture's ME smokes don't.
    m.log_review({"cigar_id": ids["cohiba"], "started_at": "2025-02-02T19:00:00+00:00", "score": 90}, user_id=hass_admin_user.id)
    client = await hass_ws_client(hass)
    reply = await _call(client, type="vitola/year", year=2025)
    assert reply["success"], reply
    assert reply["result"]["smokes"] == 1
    assert reply["result"]["new_brands"] == ["Cohiba"]
    assert 2025 in reply["result"]["years"]
    reply = await _call(client, type="vitola/year")
    assert reply["success"], reply
    assert reply["result"]["year"] == reply["result"]["years"][0]
    reply = await _call(client, type="vitola/year", year="soon")
    assert not reply["success"]
