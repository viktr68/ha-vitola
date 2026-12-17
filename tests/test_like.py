"""More like this (SPEC §9k): similarity, the why line, and the picker's "Something like…"."""

from __future__ import annotations

from typing import Any

import pytest

from homeassistant.core import HomeAssistant
from homeassistant.exceptions import ServiceValidationError

from custom_components.vitola import like, palate, picker
from custom_components.vitola.const import DOMAIN
from custom_components.vitola.messages import plain
from custom_components.vitola.picker import Answers

from .test_picker import TODAY, Data, names


def flavors(data: Data, cigar: str, *tags: tuple[str, int], **over: Any) -> None:
    """A review with these tags at this intensity in the first third."""
    data.review(
        cigar,
        thirds={"first": {"flavors": [{"tag": tag, "intensity": n} for tag, n in tags]}},
        **over,
    )


def alike(data: Data, a: str, b: str) -> like.Likeness | None:
    profiles = palate.cigar_profiles(data.d)
    return like.likeness(data.d["cigars"][a], data.d["cigars"][b], profiles.get(a), profiles.get(b))


def why(found: like.Likeness | None, lang: str = "en") -> str:
    assert found is not None
    return found.reason.render(lang)


# ----- similarity ------------------------------------------------------------------------


def test_attributes_alone_weighted() -> None:
    data = Data()
    blend = {"wrapper": "Habano, Ecuador", "country_of_origin": "Nicaragua"}
    a = data.cigar("A", strength="medium_full", **blend)
    b = data.cigar("B", strength="full", **{**blend, "wrapper": " habano,  ecuador "})
    # wrapper 1 ×3, strength 1 step of 4 → 0.75 ×2, country 1 ×1: (3 + 1.5 + 1) / 6
    found = alike(data, a, b)
    assert found.similarity == 0.92
    assert why(found) == "92 % alike: same wrapper, also from Nicaragua"


def test_same_leaf_is_half_a_wrapper() -> None:
    data = Data()
    a = data.cigar("A", wrapper="Habano, Ecuador", strength="medium")
    b = data.cigar("B", wrapper="Habano, Nicaragua", strength="medium")
    assert like.attribute_scores(data.d["cigars"][a], data.d["cigars"][b])["wrapper"] == 0.5
    found = alike(data, a, b)
    assert found.similarity == 0.7  # (1.5 + 2) / 5
    assert why(found) == "70 % alike: also medium"


def test_size_from_own_or_usual_size() -> None:
    data = Data()
    a = data.cigar("A", shape="robusto")  # usual 127 × 50
    b = data.cigar("B", length_mm=152, ring_gauge=52, strength="full")
    scores = like.attribute_scores(data.d["cigars"][a], data.d["cigars"][b])
    assert scores == {"size": pytest.approx(((1 - 25 / 50) + (1 - 2 / 12)) / 2)}


def test_too_little_known_is_not_compared() -> None:
    data = Data()
    a = data.cigar("A", strength="medium")
    b = data.cigar("B", strength="medium")
    assert alike(data, a, b) is None  # strength alone weighs 2 < 3
    assert not like.is_comparable(data.d, a)
    assert like.is_comparable(data.d, data.cigar("C", wrapper="Maduro"))


def test_flavor_and_blend_together() -> None:
    data = Data()
    a = data.cigar("A", wrapper="Maduro", strength="full")
    b = data.cigar("B", wrapper="Connecticut", strength="mild")
    flavors(data, a, ("cedar", 3), ("cocoa", 2), ("leather", 1))
    flavors(data, b, ("Cedar", 3), ("cocoa", 2), ("leather", 1))
    found = alike(data, a, b)
    # Flavor cosine 1.0 × 0.6 + blend 0 × 0.4
    assert found.similarity == 0.6
    assert why(found) == "60 % alike: similar cedar and cocoa"
    assert why(found, "sv") == "60 % lik: liknande ceder och kakao"


def test_flavor_alone_without_blend_and_groups_when_no_tag_is_shared() -> None:
    data = Data()
    a, b = data.cigar("A"), data.cigar("B")
    flavors(data, a, ("cedar", 3), ("black pepper", 3))
    flavors(data, b, ("leather", 3), ("clove", 3))
    found = alike(data, a, b)
    assert found.similarity == 1.0  # same earth/spice shape, no shared tag
    assert why(found) == "100 % alike: similar earth and spice"
    assert why(found, "sv") == "100 % lik: smakar också jordigt och kryddigt"


def test_own_tags_show_as_typed_and_reasons_stop_at_two() -> None:
    data = Data()
    blend = {"wrapper": "Corojo", "strength": "medium", "country_of_origin": "Honduras", "shape": "toro"}
    a, b = data.cigar("A", **blend), data.cigar("B", **blend)
    flavors(data, a, ("Barnyard", 3), ("cedar", 1))
    flavors(data, b, ("barnyard", 3), ("cedar", 1))
    found = alike(data, a, b)
    assert why(found) == "100 % alike: same wrapper, similar Barnyard and cedar"


def test_one_reason_and_none() -> None:
    data = Data()
    a = data.cigar("A", wrapper="Maduro", country_of_origin="Cuba", length_mm=140, ring_gauge=50)
    b = data.cigar("B", wrapper="Claro", country_of_origin="Cuba", length_mm=143, ring_gauge=50)
    # wrapper 0 ×3, country 1 ×1, size ≈0.97 ×1
    found = alike(data, a, b)
    assert why(found) == f"{int(found.similarity * 100 + 0.5)} % alike: also from Cuba, similar size"
    c = data.cigar("C", wrapper="Maduro", strength="mild")
    d = data.cigar("D", wrapper="Maduro, Brazil", strength="medium")
    assert why(alike(data, c, d)) == "50 % alike"  # leaf ½, strength two steps apart ½: no reason


# ----- the picker ------------------------------------------------------------------------


def setup() -> tuple[Data, dict[str, str]]:
    data = Data()
    cab = data.humidor("Cabinet")
    blend = {"wrapper": "Habano, Ecuador", "strength": "medium_full", "country_of_origin": "Nicaragua"}
    ids = {
        "base": data.cigar("Base", **blend),
        "twin": data.cigar("Twin", **blend),
        "near": data.cigar("Near", **{**blend, "strength": "full"}),
        "far": data.cigar("Far", wrapper="Connecticut", strength="mild", country_of_origin="Dominican Republic"),
        "unknown": data.cigar("Unknown"),
    }
    for key in ids:
        data.stock(ids[key], cab, quantity=3)
    return data, ids


def run(data: Data, answers: Answers, lang: str = "en", **kw: Any) -> dict[str, Any]:
    return plain(picker.suggest(data.d, TODAY, answers, **kw), lang)


def test_like_narrows_ranks_and_never_suggests_itself() -> None:
    data, ids = setup()
    result = run(data, Answers(like_cigar_id=ids["base"]))
    assert names(result) == ["Twin", "Near"]
    assert [s["similarity"] for s in result["suggestions"]] == [1.0, 0.92]
    assert result["suggestions"][0]["like_reason"] == "100 % alike: same wrapper, also medium-full"
    assert result["like"] == {"cigar_id": ids["base"], "comparable": True}
    # Without the answer nothing changes: no similarity, no like.
    plain_run = run(data, Answers())
    assert "like" not in plain_run and plain_run["suggestions"][0]["similarity"] is None


def test_like_keeps_the_pickers_rules() -> None:
    data, ids = setup()
    cab = next(iter(data.d["humidors"]))
    # The twin down to one stick: left out unless asked.
    data.d["holdings"] = {k: h for k, h in data.d["holdings"].items() if data.d["purchases"][h["purchase_id"]]["cigar_id"] != ids["twin"]}
    data.stock(ids["twin"], cab, quantity=1)
    assert names(run(data, Answers(like_cigar_id=ids["base"]))) == ["Near"]
    assert names(run(data, Answers(like_cigar_id=ids["base"], include_last=True))) == ["Twin", "Near"]
    # Oldest stock first within a cigar.
    old = data.stock(ids["near"], cab, quantity=2, since="2025-01-01")
    result = run(data, Answers(like_cigar_id=ids["base"]))
    assert result["suggestions"][0]["holding_id"] == old
    # Equally alike: the picker's ranking (ready first) decides.
    data2, ids2 = setup()
    data2.d["cigars"][ids2["near"]]["strength"] = "medium_full"  # now as alike as the twin
    for h in list(data2.d["holdings"].values()):
        p = data2.d["purchases"][h["purchase_id"]]
        if p["cigar_id"] == ids2["near"]:
            p.update(aging_goal=12, aging_goal_unit="months")  # resting: after the twin, not by name
    assert names(run(data2, Answers(like_cigar_id=ids2["base"]))) == ["Twin", "Near"]


def test_like_with_other_answers_and_when_nothing_is_alike() -> None:
    data, ids = setup()
    assert names(run(data, Answers(like_cigar_id=ids["base"], strength=("full",)))) == ["Near"]
    result = run(data, Answers(like_cigar_id=ids["far"]))
    assert result["suggestions"] == []
    assert result["blocked_by"][0]["answer"] == "like"
    assert result["message"] == "Nothing fits. Without “like Far”, 5 cigars would fit."
    sv = run(data, Answers(like_cigar_id=ids["far"]), "sv")
    assert "likt Far" in sv["message"]
    # Nothing known about the cigar: not comparable, the panel leaves its card out.
    unknown = run(data, Answers(like_cigar_id=ids["unknown"]))
    assert unknown["like"]["comparable"] is False and unknown["suggestions"] == []


def test_like_reason_in_swedish() -> None:
    data, ids = setup()
    s = run(data, Answers(like_cigar_id=ids["base"]), "sv")["suggestions"][1]
    assert s["like_reason"] == "92 % lik: samma täckblad, också från Nicaragua"


# ----- action and websocket --------------------------------------------------------------


@pytest.fixture
def manager(loaded_entry):
    return loaded_entry.runtime_data.manager


async def test_action_and_websocket_take_like(hass: HomeAssistant, hass_ws_client, manager) -> None:
    cab = manager.create("humidors", {"name": "Cabinet"})
    made = {}
    for brand, wrapper in (("Base", "Maduro"), ("Twin", "Maduro"), ("Other", "Claro")):
        cigar = manager.create("cigars", {"brand": brand, "wrapper": wrapper, "strength": "full"})
        made[brand] = cigar["id"]
        manager.add_purchase({"cigar_id": cigar["id"], "quantity": 3}, [{"humidor_id": cab["id"], "quantity": 3}])

    client = await hass_ws_client(hass)
    await client.send_json_auto_id({"type": "vitola/suggest", "like_cigar_id": made["Base"], "limit": 5})
    reply = await client.receive_json()
    assert reply["success"], reply
    ws = reply["result"]
    assert [s["cigar"] for s in ws["suggestions"]] == ["Twin"]
    assert ws["suggestions"][0]["like_reason"]["key"] == "like.why"

    action = await hass.services.async_call(
        DOMAIN, "suggest_smoke", {"like_cigar_id": made["Base"], "limit": 5}, blocking=True, return_response=True
    )
    assert action == plain(ws)
    assert action["suggestions"][0]["like_reason"] == "100 % alike: same wrapper, also full"

    with pytest.raises(ServiceValidationError, match="No cigar nope"):
        await hass.services.async_call(
            DOMAIN, "suggest_smoke", {"like_cigar_id": "nope"}, blocking=True, return_response=True
        )
