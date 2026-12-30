"""The Stats screen's figures (SPEC §9b)."""

from __future__ import annotations

from datetime import date

import pytest

from homeassistant.core import HomeAssistant

from custom_components.vitola import stats
from custom_components.vitola.messages import plain

TODAY = date(2026, 12, 16)


async def _call(client, **msg):
    await client.send_json_auto_id(msg)
    while True:
        reply = await client.receive_json()
        if reply["type"] == "result":
            return reply


@pytest.fixture
def filled(loaded_entry):
    """Two cigars, three purchases (two currencies, one without price), four smokes."""
    m = loaded_entry.runtime_data.manager
    humidor = m.create("humidors", {"name": "Cabinet"})["id"]
    padron = m.create(
        "cigars",
        {
            "brand": "Padrón",
            "line": "1926",
            "wrapper": "Maduro",
            "country_of_origin": "Nicaragua",
            "strength": "full",
            "shape": "robusto",
        },
    )["id"]
    oliva = m.create(
        "cigars",
        {"brand": "Oliva", "line": "V", "wrapper": "Habano", "strength": "medium", "shape": "toro"},
    )["id"]
    place = next(iter(m.data["places"]))

    def buy(cigar, qty, price, currency, on):
        return m.add_purchase(
            {
                "cigar_id": cigar,
                "quantity": qty,
                "price_total": price,
                "currency": currency,
                "ordered_on": on,
                "into_humidor_on": on,
            },
            [{"humidor_id": humidor, "quantity": qty}],
        )["id"]

    p1 = buy(padron, 10, 200.0, "USD", "2026-03-01")  # 20 USD a stick
    p2 = buy(oliva, 5, 500.0, "SEK", "2026-11-20")  # 100 SEK a stick
    p3 = buy(oliva, 2, None, None, "2024-01-10")  # no price, rested long

    def holding(purchase):
        return next(h for h in m.data["holdings"].values() if h["purchase_id"] == purchase)["id"]

    m.log_review(
        {
            "started_at": "2026-04-05T19:00:00+00:00",
            "score": 90,
            "place_id": place,
            "pairing_drink": "Rum",
            "thirds": {"first": {"flavors": [{"tag": "Cocoa"}, {"tag": "cedar"}]}, "second": {"flavors": [{"tag": "cocoa"}]}},
        },
        holding_id=holding(p1),
    )
    m.log_review(
        {"started_at": "2026-12-01T19:00:00+00:00", "score": 70, "pairing_drink": "rum "},
        holding_id=holding(p1),
    )
    m.log_review(
        {"started_at": "2026-12-02T19:00:00+00:00", "score": 80, "thirds": {"final": {"flavors": [{"tag": "Cedar"}]}}},
        holding_id=holding(p3),
    )
    # Not from stock, no score, long ago.
    m.log_review({"cigar_id": oliva, "started_at": "2023-06-01T19:00:00+00:00"})
    return m, padron, oliva


def _compute(m, period="12m", scale=100):
    return stats.compute(m.data, period=period, score_scale=scale, default_currency="EUR", today=TODAY)


def test_empty_install(loaded_entry) -> None:
    result = _compute(loaded_entry.runtime_data.manager)
    assert result["empty"] is True
    assert result["collection"]["sticks"] == 0
    assert result["collection"]["value"] == []
    assert result["smoking"]["smokes"] == 0
    assert result["smoking"]["average_score"] is None
    assert len(result["buckets"]) == 12
    assert result["buckets"][0] == "2026-01" and result["buckets"][-1] == "2026-12"
    assert all(row["sticks"] == 0 for row in result["aging"]["stock"])
    assert result["money"]["currencies"] == []
    # All time with nothing in it is just this month.
    assert _compute(loaded_entry.runtime_data.manager, "all")["buckets"] == ["2026-12"]


def test_collection(filled) -> None:
    m, *_ = filled
    c = _compute(m)["collection"]
    # 10 + 5 + 2 bought, three smoked from stock.
    assert c["sticks"] == 14
    assert c["cigars"] == 2
    # Currencies are never added together.
    assert {v["currency"]: (v["amount"], v["sticks"]) for v in c["value"]} == {
        "USD": (160.0, 8),
        "SEK": (500.0, 5),
    }
    assert c["unpriced_sticks"] == 1
    brands = {row["key"]: row for row in c["by"]["brand"]}
    assert brands["Padrón"]["sticks"] == 8
    assert brands["Padrón"]["value"] == {"USD": 160.0}
    assert brands["Oliva"]["sticks"] == 6
    assert brands["Oliva"]["value"] == {"SEK": 500.0}
    # Missing values group under "".
    assert {row["key"] for row in c["by"]["country"]} == {"Nicaragua", ""}
    # Strength keeps its natural order.
    assert [row["key"] for row in c["by"]["strength"]] == ["medium", "full"]


def test_smoking_and_period(filled) -> None:
    m, *_ = filled
    s = _compute(m)["smoking"]
    assert s["smokes"] == 3
    assert s["from_stock"] == 3 and s["elsewhere"] == 0
    assert s["average_score"] == 80.0
    series = {row["key"]: row for row in s["series"]}
    assert series["2026-04"]["smokes"] == 1
    assert series["2026-12"]["smokes"] == 2
    assert series["2026-12"]["average_score"] == 75.0
    assert series["2026-05"]["smokes"] == 0 and series["2026-05"]["average_score"] is None
    # Pairings match ignoring case and spaces, under their kind (SPEC §13.3).
    assert s["pairings"] == [
        {
            "kind": "aged_rum",
            "smokes": 2,
            "average_score": 80.0,
            "drinks": [{"key": "rum", "label": "Rum", "smokes": 2, "average_score": 80.0}],
        }
    ]
    assert s["places"][0]["smokes"] == 2 and s["places"][0]["key"] == ""

    everything = _compute(m, "all")
    assert everything["smoking"]["smokes"] == 4
    assert everything["smoking"]["elsewhere"] == 1
    # 2023-06 .. 2026-12 is 43 months: shown per year.
    assert everything["bucket"] == "year"
    assert everything["buckets"] == ["2023", "2024", "2025", "2026"]
    # Unscored smokes count but don't move the average.
    assert everything["smoking"]["scored"] == 3
    assert everything["smoking"]["average_score"] == 80.0


def test_score_scale(filled) -> None:
    m, *_ = filled
    result = _compute(m, scale=5)
    assert result["smoking"]["average_score"] == 4.0
    assert result["taste"]["score_by"]["brand"][0] == {"key": "Padrón", "average_score": 4.0, "smokes": 2}


def test_taste(filled) -> None:
    m, *_ = filled
    t = _compute(m)["taste"]
    # A review counts once per tag, whatever thirds it is in; case is ignored.
    assert t["flavors"] == [
        {"key": "cedar", "label": "cedar", "reviews": 2},
        {"key": "cocoa", "label": "Cocoa", "reviews": 1},
    ]
    assert t["reviews_with_flavors"] == 2
    wrappers = {row["key"]: row for row in t["score_by"]["wrapper"]}
    assert wrappers["Maduro"] == {"key": "Maduro", "average_score": 80.0, "smokes": 2}
    assert wrappers["Habano"]["average_score"] == 80.0


def test_money(filled) -> None:
    m, padron, oliva = filled
    money = _compute(m)["money"]
    per = {row["currency"]: row for row in money["per_currency"]}
    assert per["USD"] == {"currency": "USD", "spent": 200.0, "sticks": 10, "per_stick": 20.0}
    assert per["SEK"]["per_stick"] == 100.0
    assert money["series"]["USD"][2] == 200.0  # March
    assert money["series"]["SEK"][10] == 500.0  # November
    assert sum(money["series"]["USD"]) == 200.0
    # The 2024 purchase without price is outside the period.
    assert money["unpriced_purchases"] == 0
    assert _compute(m, "all")["money"]["unpriced_purchases"] == 1
    best = {b["cigar_id"]: b for b in money["best_value"]}
    assert best[padron]["price_per_stick"] == 20.0 and best[padron]["currency"] == "USD"
    assert best[padron]["average_score"] == 80.0
    assert best[oliva]["currency"] == "SEK"
    assert set(money["currencies"]) == {"USD", "SEK"}


def test_aging(filled) -> None:
    m, *_ = filled
    a = plain(_compute(m)["aging"])  # bucket labels are messages (SPEC §6c)
    stock = {row["label"]: row["sticks"] for row in a["stock"]}
    assert stock["< 1 month"] == 5  # Oliva, Nov 20
    assert stock["6–12 months"] == 8  # Padrón, Mar 1
    assert stock["2+ years"] == 1  # the 2024 Oliva
    assert a["oldest_days"] == (TODAY - date(2024, 1, 10)).days
    rest = {row["label"]: row for row in a["score_by_rest"]}
    assert rest["1–3 months"] == {"label": "1–3 months", "average_score": 90.0, "smokes": 1}
    assert rest["6–12 months"]["average_score"] == 70.0
    assert rest["2+ years"]["average_score"] == 80.0
    # Reviews not tied to a purchase stay out of aging.
    assert len(_compute(m, "all")["aging"]["points"]) == 3


def test_bad_period(loaded_entry) -> None:
    with pytest.raises(ValueError):
        stats.compute(loaded_entry.runtime_data.manager.data, period="week")


async def test_stats_over_websocket(hass: HomeAssistant, hass_ws_client, filled) -> None:
    m, *_ = filled
    client = await hass_ws_client(hass)
    reply = await _call(client, type="vitola/stats", period="all")
    assert reply["success"], reply
    assert reply["result"]["smoking"]["smokes"] == 4
    assert reply["result"]["score_scale"] == 100
    reply = await _call(client, type="vitola/stats", period="week")
    assert not reply["success"]


def test_vs_published(filled) -> None:
    """You and the published ratings (SPEC §9b, §9m): the rating against the household's average."""
    m, padron, oliva = filled
    assert _compute(m)["taste"]["published"] == {"rows": [], "cigars": 0, "average_gap": None}
    m.update("cigars", padron, {"published_ratings": [
        {"score": 88, "source": "Cigar Aficionado", "year": 2020},
        {"score": 92, "source": "Cigar Aficionado", "year": 2025},  # the latest is the one compared
    ]})
    m.update("cigars", oliva, {"published_ratings": [{"score": 85}]})
    published = _compute(m)["taste"]["published"]
    # Padrón: 90 and 70 in the period, 80 on average, 12 under; Oliva: one 80, 5 under.
    assert [r["cigar_id"] for r in published["rows"]] == [padron, oliva]
    assert published["rows"][0] == {
        "cigar_id": padron, "published": 92, "source": "Cigar Aficionado", "year": 2025,
        "average_score": 80.0, "smokes": 2, "gap": -12.0,
    }
    assert published["rows"][1]["source"] == "" and published["rows"][1]["gap"] == -5.0
    # Fewer than three cigars: no line over all of them.
    assert published["cigars"] == 2 and published["average_gap"] is None
    # Scores leave on the user's scale; the published rating stays 0-100.
    row = _compute(m, scale=10)["taste"]["published"]["rows"][0]
    assert (row["average_score"], row["published"], row["gap"]) == (8.0, 92, -12.0)
    # A third rated, smoked cigar brings the average gap.
    third = m.create("cigars", {"brand": "Third", "published_ratings": [{"score": 70}]})["id"]
    m.log_review({"cigar_id": third, "started_at": "2026-12-03T19:00:00+00:00", "score": 85})
    published = _compute(m)["taste"]["published"]
    assert published["cigars"] == 3 and published["average_gap"] == round((-12 - 5 + 15) / 3, 1)
    assert published["rows"][0]["cigar_id"] == third  # largest gap first, either way
    # Never in the household's own averages.
    assert _compute(m)["smoking"]["average_score"] == round((90 + 70 + 80 + 85) / 4, 1)
