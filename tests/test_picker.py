"""What should I smoke? (SPEC §9c): filters, ranking, last sticks, time, nothing fits."""

from __future__ import annotations

from datetime import date
import random
from typing import Any

import pytest

from homeassistant.core import HomeAssistant
from homeassistant.exceptions import ServiceValidationError

from custom_components.vitola import picker
from custom_components.vitola.const import DOMAIN
from custom_components.vitola.messages import plain
from custom_components.vitola.picker import Answers

TODAY = date(2026, 6, 1)


class Data:
    """A store's data built by hand: the picker only reads these dicts."""

    def __init__(self) -> None:
        self.d: dict[str, dict[str, Any]] = {
            k: {} for k in ("humidors", "cigars", "purchases", "holdings", "reviews")
        }
        self._n = 0

    def _id(self, prefix: str) -> str:
        self._n += 1
        return f"{prefix}{self._n}"

    def humidor(self, name: str, archived: bool = False) -> str:
        hid = self._id("h")
        self.d["humidors"][hid] = {"id": hid, "name": name, "archived": archived}
        return hid

    def cigar(self, brand: str, **over: Any) -> str:
        cid = self._id("c")
        self.d["cigars"][cid] = {
            "id": cid,
            "brand": brand,
            "line": "",
            "vitola_name": "",
            "shape": None,
            "length_mm": None,
            "ring_gauge": None,
            "strength": None,
            "band_photo_id": None,
            "photo_ids": [],
        } | over
        return cid

    def stock(self, cigar: str, humidor: str, quantity: int = 2, since: str = "2026-01-01", **over: Any) -> str:
        shelf = over.pop("shelf", None)
        pid = self._id("p")
        self.d["purchases"][pid] = {
            "id": pid,
            "cigar_id": cigar,
            "created_at": f"{since}T10:00:00+00:00",
            "ordered_on": None,
            "received_on": None,
            "into_humidor_on": since,
            "box_date": None,
            "aging_goal": None,
            "aging_goal_unit": "months",
        } | over
        hid = self._id("k")
        self.d["holdings"][hid] = {
            "id": hid,
            "purchase_id": pid,
            "humidor_id": humidor,
            "shelf": shelf,
            "compartment": None,
            "quantity": quantity,
        }
        return hid

    def review(self, cigar: str, **over: Any) -> None:
        rid = self._id("r")
        self.d["reviews"][rid] = {
            "id": rid,
            "cigar_id": cigar,
            "started_at": "2026-03-01T20:00:00+00:00",
            "duration_min": None,
            "score": None,
            "favorite": False,
            "would_buy_again": None,
        } | over


def run(data: Data, answers: Answers | None = None, **kw: Any) -> dict[str, Any]:
    # Texts are messages; rendered in English here, as vitola.suggest_smoke answers.
    return plain(picker.suggest(data.d, TODAY, answers or Answers(), **kw))


def names(result: dict[str, Any]) -> list[str]:
    return [s["cigar"] for s in result["suggestions"]]


# ----- time estimate ---------------------------------------------------------------------


@pytest.mark.parametrize(
    ("cigar", "minutes", "source"),
    [
        # length in inches × ring ÷ 5, to the nearest 5 minutes
        ({"length_mm": 127, "ring_gauge": 50}, 50, "size"),  # robusto 5 × 50
        ({"length_mm": 152.4, "ring_gauge": 52}, 60, "size"),  # toro 6 × 52
        ({"length_mm": 178, "ring_gauge": 48}, 65, "size"),  # churchill 7 × 48
        ({"length_mm": 60, "ring_gauge": 20}, 10, "size"),  # never under 10
        # The shape's usual size fills in what is missing.
        ({"shape": "corona"}, 45, "shape"),
        ({"shape": "gordo", "ring_gauge": 60}, 70, "shape"),
        ({"shape": "figurado"}, None, None),
        ({}, None, None),
    ],
)
def test_size_estimate(cigar: dict[str, Any], minutes: int | None, source: str | None) -> None:
    est = picker.estimate(cigar, [])
    assert (est["minutes"], est["source"]) == (minutes, source)


def test_estimate_prefers_your_own_smokes() -> None:
    cigar = {"length_mm": 127, "ring_gauge": 50}
    reviews = [{"duration_min": 70}, {"duration_min": 82}, {"duration_min": None}, {"duration_min": 90}]
    assert picker.estimate(cigar, reviews) == {"minutes": 80, "source": "reviews", "smokes": 3}


# ----- empty and nothing fits ------------------------------------------------------------


def test_empty_stock() -> None:
    data = Data()
    data.humidor("Cabinet")
    data.cigar("Oliva")
    result = run(data)
    assert result["suggestions"] == [] and result["total"] == 0 and result["in_stock"] == 0
    assert result["message"] == "Nothing in stock to pick from."
    assert result["blocked_by"] == []


def test_archived_humidors_are_not_searched() -> None:
    data = Data()
    old = data.humidor("Old", archived=True)
    data.stock(data.cigar("Oliva"), old, 5)
    assert run(data)["message"] == "Nothing in stock to pick from."


def test_nothing_fits_names_the_answer() -> None:
    data = Data()
    h = data.humidor("Cabinet")
    data.stock(data.cigar("Big", length_mm=178, ring_gauge=54, strength="full"), h, 3)
    data.stock(data.cigar("Bigger", shape="gordo", strength="full"), h, 3)

    result = run(data, Answers(minutes=45))
    assert result["suggestions"] == []
    assert result["blocked_by"] == [{"answer": "minutes", "text": "under 45 min", "would_fit": 2}]
    assert result["message"] == "Nothing fits. Without “under 45 min”, 2 cigars would fit."

    # Two answers that each rule everything out: both are named.
    result = run(data, Answers(minutes=45, strength=("mild",)))
    assert [b["answer"] for b in result["blocked_by"]] == []
    assert result["message"] == "Nothing fits these answers together. Try fewer of them."
    result = run(data, Answers(minutes=45, strength=("full",)))
    assert [b["answer"] for b in result["blocked_by"]] == ["minutes"]


def test_nothing_fits_because_of_last_sticks() -> None:
    data = Data()
    h = data.humidor("Cabinet")
    data.stock(data.cigar("Solo"), h, 1)
    result = run(data)
    assert result["suggestions"] == []
    assert result["blocked_by"][0]["answer"] == "include_last"
    assert result["message"] == "Nothing fits. Counting last sticks, 1 cigar would fit."
    assert names(run(data, Answers(include_last=True))) == ["Solo"]


# ----- filters ---------------------------------------------------------------------------


def test_filters() -> None:
    data = Data()
    cab, desk = data.humidor("Cabinet"), data.humidor("Desk")
    short = data.cigar("Short", shape="petit_corona", strength="mild")
    long_ = data.cigar("Long", shape="churchill", strength="full")
    unknown = data.cigar("Unknown")  # no size, no strength
    data.stock(short, cab)
    data.stock(long_, desk)
    data.stock(unknown, desk)

    assert sorted(names(run(data))) == ["Long", "Short", "Unknown"]
    # Time: only what is estimated to fit; no estimate doesn't fit a time answer.
    assert names(run(data, Answers(minutes=45))) == ["Short"]
    assert sorted(names(run(data, Answers(minutes=75)))) == ["Long", "Short"]
    # Strength, one or more; a cigar without one doesn't fit.
    assert names(run(data, Answers(strength=("full",)))) == ["Long"]
    assert sorted(names(run(data, Answers(strength=("mild", "full"))))) == ["Long", "Short"]
    # Humidors.
    assert sorted(names(run(data, Answers(humidors=(desk,))))) == ["Long", "Unknown"]
    assert names(run(data, Answers(humidors=(cab,), minutes=45))) == ["Short"]


def test_ready_only_allows_purchases_without_a_goal() -> None:
    data = Data()
    h = data.humidor("Cabinet")
    data.stock(data.cigar("Ready"), h, aging_goal=2, since="2026-01-01")
    data.stock(data.cigar("Resting"), h, aging_goal=12, since="2026-01-01")
    data.stock(data.cigar("Fresh"), h, aging_goal=2, since="2026-05-25")
    data.stock(data.cigar("No goal"), h, since="2026-05-30")

    assert names(run(data, Answers(ready_only=True))) == ["Ready", "No goal"]
    states = {s["cigar"]: s["aging_state"] for s in run(data)["suggestions"]}
    assert states == {"Ready": "ready", "No goal": None, "Resting": "resting", "Fresh": "fresh"}


def test_liked_and_new() -> None:
    data = Data()
    h = data.humidor("Cabinet")
    high, fav, again, meh, new = (data.cigar(n) for n in ("High", "Fav", "Again", "Meh", "New"))
    for c in (high, fav, again, meh, new):
        data.stock(c, h)
    data.review(high, score=88)
    data.review(high, score=84)  # average 86
    data.review(fav, score=60, favorite=True)
    data.review(again, would_buy_again="yes")
    data.review(meh, score=80, would_buy_again="maybe")

    assert sorted(names(run(data, Answers(preference="liked")))) == ["Again", "Fav", "High"]
    assert names(run(data, Answers(preference="new"))) == ["New"]


# ----- ranking ---------------------------------------------------------------------------


def test_ranking_order() -> None:
    data = Data()
    h = data.humidor("Cabinet")
    # 1. aging state: ready, no goal, resting, fresh
    resting = data.cigar("Resting")
    data.stock(resting, h, aging_goal=12, since="2025-12-01")
    data.review(resting, score=99)
    data.stock(data.cigar("Fresh"), h, aging_goal=1, since="2026-05-30")
    # 2. score, highest first, unscored last; 3. rested longest; 4. name
    top = data.cigar("Top")
    data.stock(top, h, since="2026-05-01")
    data.review(top, score=95)
    mid = data.cigar("Mid")
    data.stock(mid, h, since="2025-01-01")
    data.review(mid, score=80)
    data.stock(data.cigar("Unscored old"), h, since="2024-01-01")
    data.stock(data.cigar("B unscored"), h, since="2026-02-01")
    data.stock(data.cigar("A unscored"), h, since="2026-02-01")
    ready = data.cigar("Ready low")
    data.stock(ready, h, aging_goal=1, since="2026-01-01")
    data.review(ready, score=50)

    result = run(data, limit=20)
    assert names(result) == [
        "Ready low",
        "Top",
        "Mid",
        "Unscored old",
        "A unscored",
        "B unscored",
        "Resting",
        "Fresh",
    ]
    # The same answers always give the same order.
    assert names(run(data, limit=20)) == names(result)
    assert result["total"] == 8


def test_one_suggestion_per_cigar_oldest_stock_first() -> None:
    data = Data()
    cab, desk = data.humidor("Cabinet"), data.humidor("Desk")
    c = data.cigar("Padron", line="1964")
    newer = data.stock(c, cab, 10, since="2026-04-01")
    older = data.stock(c, desk, 3, since="2025-09-01")
    result = run(data)
    assert result["total"] == 1
    s = result["suggestions"][0]
    assert (s["holding_id"], s["humidor"], s["sticks_here"], s["sticks_left"]) == (older, "Desk", 3, 13)
    # Asked for the cabinet only: that stick, even though it is newer.
    assert run(data, Answers(humidors=(cab,)))["suggestions"][0]["holding_id"] == newer


def test_ready_stick_beats_older_resting_stick_of_the_same_cigar() -> None:
    data = Data()
    h = data.humidor("Cabinet")
    c = data.cigar("Oliva")
    data.stock(c, h, since="2025-01-01", aging_goal=36)  # resting until 2028
    ready = data.stock(c, h, since="2026-01-01", aging_goal=2)
    assert run(data)["suggestions"][0]["holding_id"] == ready


def test_last_stick_rule_counts_all_humidors() -> None:
    data = Data()
    cab, desk = data.humidor("Cabinet"), data.humidor("Desk")
    c = data.cigar("Two places")
    data.stock(c, cab, 1)
    data.stock(c, desk, 1)
    solo = data.cigar("Solo")
    data.stock(solo, cab, 1)
    # One stick in each humidor is two in stock: not a last stick.
    assert names(run(data)) == ["Two places"]
    assert names(run(data, Answers(humidors=(cab,)))) == ["Two places"]
    result = run(data, Answers(include_last=True))
    assert sorted(names(result)) == ["Solo", "Two places"]
    solo_s = next(s for s in result["suggestions"] if s["cigar"] == "Solo")
    assert solo_s["last_stick"] and solo_s["reason"].endswith("your last one")


def test_limit_offset_and_surprise() -> None:
    data = Data()
    h = data.humidor("Cabinet")
    for n in "ABCDEFG":
        data.stock(data.cigar(n), h)
    first = run(data, limit=3)
    assert names(first) == ["A", "B", "C"] and first["total"] == 7
    assert names(run(data, limit=3, offset=3)) == ["D", "E", "F"]
    assert names(run(data, limit=3, offset=6)) == ["G"]

    shuffled = run(data, surprise=True, limit=7, rng=random.Random(4))
    assert sorted(names(shuffled)) == list("ABCDEFG")
    assert names(shuffled) != list("ABCDEFG")
    assert shuffled["surprise"] is True
    # Surprise picks only among what fits.
    data.stock(data.cigar("Solo"), h, 1)
    assert "Solo" not in names(run(data, surprise=True, limit=50))


def test_suggestion_says_where_and_why() -> None:
    data = Data()
    h = data.humidor("Cabinet")
    c = data.cigar("Padron", line="1964", vitola_name="Exclusivo", length_mm=140, ring_gauge=50, band_photo_id="ph1")
    data.stock(c, h, 4, since="2025-03-20", aging_goal=6, shelf="Upper")
    data.review(c, score=90, started_at="2026-02-01T20:00:00+00:00", duration_min=58)
    data.review(c, score=92, started_at="2026-04-11T20:00:00+00:00", duration_min=62, favorite=True)
    s = run(data)["suggestions"][0]
    assert s["cigar"] == "Padron 1964 Exclusivo"
    assert (s["humidor"], s["shelf"], s["compartment"]) == ("Cabinet", "Upper", None)
    assert s["photo_id"] == "ph1"
    assert (s["aging_state"], s["rested_days"], s["ready_on"]) == ("ready", 438, "2025-09-20")
    assert (s["average_score"], s["scores"], s["last_smoked"]) == (91.0, 2, "2026-04-11T20:00:00+00:00")
    assert (s["minutes"], s["minutes_source"], s["sticks_left"]) == (60, "reviews", 4)
    assert s["reason"] == (
        "Ready, rested 1 year 2 months · a favorite · you scored it 91 on average (2 smokes)"
        " · about 60 min by your smokes"
    )
    # The score is said on the user's scale.
    assert "you scored it 4.5 ★" in run(data, score_scale="5")["suggestions"][0]["reason"]
    assert "you scored it 9.1 " in run(data, score_scale="10")["suggestions"][0]["reason"]


def test_reason_for_untried_and_resting() -> None:
    data = Data()
    h = data.humidor("Cabinet")
    data.stock(data.cigar("Toro", shape="toro"), h, since="2026-03-01", aging_goal=6)
    assert run(data)["suggestions"][0]["reason"] == (
        "Resting, rested 3 months, ready in 3 months · not tried yet · about 60 min"
    )


# ----- websocket command and action --------------------------------------------------------


@pytest.fixture
def manager(loaded_entry):
    return loaded_entry.runtime_data.manager


async def test_websocket_and_action_agree(hass: HomeAssistant, hass_ws_client, manager) -> None:
    cab = manager.create("humidors", {"name": "Cabinet", "shelves": ["Upper"]})
    desk = manager.create("humidors", {"name": "Desk"})
    for brand, humidor, strength in (("Oliva", cab, "medium"), ("Padron", desk, "full"), ("Fuente", cab, "mild")):
        cigar = manager.create("cigars", {"brand": brand, "shape": "robusto", "strength": strength})
        manager.add_purchase(
            {"cigar_id": cigar["id"], "quantity": 3}, [{"humidor_id": humidor["id"], "quantity": 3}]
        )

    client = await hass_ws_client(hass)
    await client.send_json_auto_id(
        {"type": "vitola/suggest", "strength": ["medium", "full"], "minutes": 60, "limit": 1}
    )
    reply = await client.receive_json()
    assert reply["success"], reply
    ws = reply["result"]
    assert ws["total"] == 2 and len(ws["suggestions"]) == 1

    action = await hass.services.async_call(
        DOMAIN,
        "suggest_smoke",
        {"strength": ["medium", "full"], "minutes": 60, "limit": 1},
        blocking=True,
        return_response=True,
    )
    assert action == plain(ws)  # the panel gets messages, the action plain English

    # Humidors by name or id; a single strength works too.
    action = await hass.services.async_call(
        DOMAIN, "suggest_smoke", {"humidors": ["desk"], "strength": "full"}, blocking=True, return_response=True
    )
    assert [s["cigar"] for s in action["suggestions"]] == ["Padron"]
    action = await hass.services.async_call(
        DOMAIN, "suggest_smoke", {"humidors": [cab["id"]]}, blocking=True, return_response=True
    )
    assert sorted(s["cigar"] for s in action["suggestions"]) == ["Fuente", "Oliva"]

    with pytest.raises(ServiceValidationError, match="No humidor Attic"):
        await hass.services.async_call(
            DOMAIN, "suggest_smoke", {"humidors": ["Attic"]}, blocking=True, return_response=True
        )

    # Nothing fits: says why, over the websocket too.
    await client.send_json_auto_id({"type": "vitola/suggest", "minutes": 30})
    reply = await client.receive_json()
    assert reply["result"]["suggestions"] == []
    assert reply["result"]["blocked_by"][0]["answer"] == "minutes"

    # The picker only reads.
    before = manager.data["holdings"].copy()
    await hass.services.async_call(DOMAIN, "suggest_smoke", {}, blocking=True, return_response=True)
    assert manager.data["holdings"] == before
