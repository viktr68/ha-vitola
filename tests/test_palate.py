"""Palate profiles (SPEC §9h)."""

from __future__ import annotations

from datetime import date

import pytest

from homeassistant.core import HomeAssistant

from custom_components.vitola import palate

TODAY = date(2026, 12, 16)


def _review(cigar="c1", score=None, by="me", when="2026-11-01T19:00:00+00:00", **thirds):
    return {
        "cigar_id": cigar,
        "score": score,
        "smoked_by": by,
        "created_by": by,
        "started_at": when,
        "thirds": {
            third: {"flavors": [{"tag": t, "intensity": i} for t, i in tags]} for third, tags in thirds.items()
        },
    }


def _data(*reviews):
    return {"reviews": {str(i): r for i, r in enumerate(reviews)}, "cigars": {"c1": {}, "c2": {}}}


def test_intensity_adds_up_over_thirds() -> None:
    p = palate.profile(
        [_review(first=[("cedar", 3), ("Cocoa", 1)], second=[("cedar", 2)], final=[("Cedar", 1), ("cocoa", 3)])]
    )
    assert p["reviews"] == 1
    tags = {t["key"]: t for t in p["tags"]}
    # cedar 3 + 2 + 1 = 6, cocoa 1 + 3 = 4; case and spacing don't split a tag.
    assert tags["cedar"]["weight"] == 6 and tags["cocoa"]["weight"] == 4
    assert tags["cedar"]["label"] == "cedar" and tags["cedar"]["group"] == "earth"
    assert p["groups"]["earth"] == 0.6 and p["groups"]["sweet"] == 0.4
    assert p["vector"] == [p["groups"][g] for g in palate.GROUPS]
    assert len(p["vector"]) == 9
    assert sum(p["vector"]) == pytest.approx(1.0)
    assert [t["key"] for t in p["tags"]] == ["cedar", "cocoa"]
    assert p["other"] == 0.0


def test_user_tags_count_in_tags_not_vector() -> None:
    p = palate.profile([_review(first=[("leather", 2), ("Barnyard", 2)])])
    assert p["vector"][palate.GROUPS.index("earth")] == 1.0
    assert sum(p["vector"]) == pytest.approx(1.0)
    barnyard = next(t for t in p["tags"] if t["key"] == "barnyard")
    assert barnyard["group"] is None and barnyard["label"] == "Barnyard"
    assert barnyard["share"] == 0.5
    assert p["other"] == 0.5


def test_only_user_tags_leaves_vector_zero() -> None:
    p = palate.profile([_review(first=[("Barnyard", 2)])])
    assert p["vector"] == [0.0] * 9
    assert p["other"] == 1.0
    assert p["reviews"] == 1


def test_empty() -> None:
    p = palate.profile([_review(), _review(score=90)])
    assert p == {"reviews": 0, "vector": [0.0] * 9, "groups": dict.fromkeys(palate.GROUPS, 0.0), "other": 0.0, "tags": []}


def test_liking_weights_your_palate() -> None:
    reviews = [
        _review(score=90, first=[("cocoa", 2)]),  # above the average of 80: 1.5×
        _review(score=70, first=[("black pepper", 2)]),  # below: 0.5×
        _review(score=80, first=[("cedar", 2)]),  # at the average: 1×
        _review(first=[("almond", 2)]),  # unscored: 1×
    ]
    weighted = {t["key"]: t["weight"] for t in palate.profile(reviews, weigh_by_score=True)["tags"]}
    assert weighted == {"cocoa": 3.0, "cedar": 2.0, "almond": 2.0, "black pepper": 1.0}
    # A cigar's profile is not weighted by liking.
    plain = {t["key"]: t["weight"] for t in palate.profile(reviews)["tags"]}
    assert set(plain.values()) == {2.0}


def test_user_profile_is_yours_and_in_period() -> None:
    data = _data(
        _review(score=90, first=[("cocoa", 3)]),
        _review(score=80, by="other", first=[("leather", 3)]),
        _review(score=80, when="2025-06-01T19:00:00+00:00", first=[("cedar", 3)]),
        {**_review(first=[("honey", 1)]), "smoked_by": None},  # created_by counts when smoked_by is unset
    )
    p = palate.user_profile(data, "me", period="12m", today=TODAY)
    assert {t["key"] for t in p["tags"]} == {"cocoa", "honey"}
    p = palate.user_profile(data, "me", period="all", today=TODAY)
    assert {t["key"] for t in p["tags"]} == {"cocoa", "cedar", "honey"}
    p = palate.user_profile(data, "me", period="year", today=TODAY)
    assert p["reviews"] == 2
    with pytest.raises(ValueError):
        palate.user_profile(data, "me", period="week", today=TODAY)


def test_cigar_profiles() -> None:
    data = _data(
        _review("c1", first=[("cocoa", 3)]),
        _review("c1", by="other", first=[("leather", 3)]),
        _review("c2", first=[]),
    )
    everyone = palate.cigar_profile(data, "c1")
    assert everyone["reviews"] == 2
    mine = palate.cigar_profile(data, "c1", "me")
    assert [t["key"] for t in mine["tags"]] == ["cocoa"]
    all_profiles = palate.cigar_profiles(data)
    assert set(all_profiles) == {"c1"}  # c2 has no flavors
    assert all_profiles["c1"] == everyone
    assert set(palate.cigar_profiles(data, "other")) == {"c1"}


async def _call(client, **msg):
    await client.send_json_auto_id(msg)
    while True:
        reply = await client.receive_json()
        if reply["type"] == "result":
            return reply


async def test_websocket(hass: HomeAssistant, hass_ws_client, loaded_entry, hass_admin_user) -> None:
    m = loaded_entry.runtime_data.manager
    cigar = m.create("cigars", {"brand": "Padrón", "line": "1926"})["id"]
    other = m.create("cigars", {"brand": "Oliva", "line": "V"})["id"]
    m.log_review(
        {"cigar_id": cigar, "score": 90, "thirds": {"first": {"flavors": [{"tag": "cocoa", "intensity": 3}]}}},
        user_id=hass_admin_user.id,
    )
    m.log_review(
        {"cigar_id": cigar, "score": 70, "thirds": {"first": {"flavors": [{"tag": "leather", "intensity": 1}]}}},
        user_id="someone-else",
    )
    client = await hass_ws_client(hass)

    reply = await _call(client, type="vitola/palate", period="all")
    assert reply["success"], reply
    assert reply["result"]["groups"] == palate.GROUPS
    assert [t["key"] for t in reply["result"]["profile"]["tags"]] == ["cocoa"]

    reply = await _call(client, type="vitola/palate/cigars", cigar_ids=[cigar, other])
    assert reply["success"], reply
    cigars = reply["result"]["cigars"]
    assert cigars[cigar]["reviews"] == 2 and cigars[other]["reviews"] == 0

    reply = await _call(client, type="vitola/palate/cigars", cigar_ids=[cigar], mine=True)
    assert [t["key"] for t in reply["result"]["cigars"][cigar]["tags"]] == ["cocoa"]

    reply = await _call(client, type="vitola/palate/cigars", cigar_ids=["nope"])
    assert not reply["success"]
    assert reply["error"]["translation_key"] == "no_cigar"

    reply = await _call(client, type="vitola/palate/cigars", cigar_ids=[])
    assert not reply["success"]
