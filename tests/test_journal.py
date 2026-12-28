"""Journal: places, reviews, settings, photos as records (phase 2)."""

from __future__ import annotations

from datetime import timedelta
from pathlib import Path

import pytest

from homeassistant.core import HomeAssistant
from homeassistant.helpers import entity_registry as er

from homeassistant.util import dt as dt_util

from custom_components.vitola.conditions import async_conditions
from custom_components.vitola.const import DOMAIN
from custom_components.vitola.manager import VitolaError, VitolaManager


@pytest.fixture
def manager(hass: HomeAssistant, loaded_entry, tmp_path: Path) -> VitolaManager:
    manager = loaded_entry.runtime_data.manager
    manager.photo_dir = tmp_path
    return manager


@pytest.fixture
def ids(manager: VitolaManager) -> dict[str, str]:
    humidor = manager.create("humidors", {"name": "Cabinet"})
    cigar = manager.create("cigars", {"brand": "Oliva", "line": "Serie V"})
    purchase = manager.add_purchase(
        {"cigar_id": cigar["id"], "quantity": 3},
        [{"humidor_id": humidor["id"], "quantity": 3}],
    )
    holding = next(iter(manager.data["holdings"]))
    veranda = next(p for p in manager.data["places"].values() if p["setting"] == "outdoor")
    return {
        "humidor": humidor["id"],
        "cigar": cigar["id"],
        "purchase": purchase["id"],
        "holding": holding,
        "veranda": veranda["id"],
    }


def _photo(manager: VitolaManager, tmp_path: Path, name: str = "a") -> dict:
    (tmp_path / f"{name}.jpg").write_bytes(b"x")
    (tmp_path / f"{name}_thumb.jpg").write_bytes(b"x")
    return manager.add_photo({"file": f"{name}.jpg", "thumb": f"{name}_thumb.jpg"})


def test_review_from_stock_takes_a_stick(manager: VitolaManager, ids) -> None:
    fired = []
    manager.async_add_event_listener(lambda kind, data: fired.append((kind, data)))
    review = manager.log_review(
        {
            "place_id": ids["veranda"],
            "score": 91,
            "thirds": {"first": {"flavors": [{"tag": "cedar"}, {"tag": "cedar", "intensity": 3}]}},
        },
        holding_id=ids["holding"],
        user_id="user-1",
    )
    assert review["cigar_id"] == ids["cigar"]
    assert review["purchase_id"] == ids["purchase"]
    assert review["humidor_id"] == ids["humidor"]
    assert review["setting"] == "outdoor"  # copied from the place
    assert review["smoked_by"] == "user-1"
    assert review["started_at"]
    # One entry per tag, the last one wins; missing thirds are filled in.
    assert review["thirds"]["first"]["flavors"] == [{"tag": "cedar", "intensity": 3}]
    assert review["thirds"]["final"] == {"flavors": [], "strength": None, "body": None, "notes": ""}
    assert manager.cigar_stock(ids["cigar"]) == 2
    assert manager.data["purchases"][ids["purchase"]]["smoked_count"] == 1
    assert manager.check_stock() == []
    assert [kind for kind, _ in fired] == ["stick_smoked", "review_logged"]
    assert fired[1][1]["cigar"] == "Oliva Serie V"
    assert fired[1][1]["place"] == "Home (outdoor)"


def test_review_without_stock(manager: VitolaManager, ids) -> None:
    review = manager.log_review(
        {"cigar_id": ids["cigar"], "started_at": "2026-12-01T21:30:00+01:00"}
    )
    assert review["started_at"] == "2026-12-01T20:30:00+00:00"
    assert manager.cigar_stock(ids["cigar"]) == 3

    # A cigar smoked at a lounge, never in inventory.
    review = manager.log_review(
        {"score": 88}, new_cigar={"brand": "Arturo Fuente", "line": "Opus X"}
    )
    assert manager.cigar_label(review["cigar_id"]) == "Arturo Fuente Opus X"


def test_review_is_all_or_nothing(manager: VitolaManager, ids) -> None:
    with pytest.raises(VitolaError):
        manager.log_review({"score": 101}, holding_id=ids["holding"])
    with pytest.raises(VitolaError, match="No place"):
        manager.log_review({"place_id": "nope"}, holding_id=ids["holding"])
    with pytest.raises(VitolaError):
        manager.log_review({"thirds": {"fourth": {}}}, holding_id=ids["holding"])
    with pytest.raises(VitolaError):
        manager.log_review({"conditions": {"vibes": {"value": 1}}}, holding_id=ids["holding"])
    assert manager.cigar_stock(ids["cigar"]) == 3
    assert manager.data["reviews"] == {}


def test_places_and_deletes(manager: VitolaManager, ids) -> None:
    place = manager.create("places", {"name": "Club", "setting": "covered_outdoor"})
    manager.log_review({"place_id": place["id"]}, holding_id=ids["holding"])
    with pytest.raises(VitolaError, match="1 review was smoked here"):
        manager.delete("places", place["id"])

    # Deleting the purchase keeps the review but drops the link.
    manager.delete("purchases", ids["purchase"])
    review = next(iter(manager.data["reviews"].values()))
    assert review["purchase_id"] is None
    with pytest.raises(VitolaError, match="reviews first"):
        manager.delete("cigars", ids["cigar"])
    manager.delete("reviews", review["id"])
    manager.delete("places", place["id"])


def test_score_scale(manager: VitolaManager, ids) -> None:
    review = manager.log_review({"cigar_id": ids["cigar"], "score": 90})
    assert manager.review_summary(review)["score"] == 90
    manager.update_settings({"score_scale": "5"})
    assert manager.review_summary(review)["score"] == 4.5
    assert manager.score_from_scale(4) == 80
    with pytest.raises(VitolaError, match="between 0 and 5"):
        manager.score_from_scale(6)
    with pytest.raises(VitolaError):
        manager.update_settings({"score_scale": "7"})


def test_length_unit(manager: VitolaManager, ids) -> None:
    """Only how lengths are shown (SPEC Q3): a setting not there yet follows Home Assistant, and nothing stored changes."""
    assert "length_unit" not in manager.data["settings"]
    assert manager.settings["length_unit"] == "auto"
    before = dict(manager.data["cigars"][ids["cigar"]])
    for unit in ("in", "mm", "auto"):
        assert manager.update_settings({"length_unit": unit})["length_unit"] == unit
    assert manager.data["cigars"][ids["cigar"]] == before
    with pytest.raises(VitolaError):
        manager.update_settings({"length_unit": "cm"})


async def test_photos_attach_and_detach(manager: VitolaManager, ids, tmp_path: Path) -> None:
    a, b = _photo(manager, tmp_path, "a"), _photo(manager, tmp_path, "b")
    review = manager.log_review(
        {"cigar_id": ids["cigar"], "photo_ids": [a["id"], b["id"]]}
    )
    assert manager.data["photos"][a["id"]]["parent_id"] == review["id"]

    # A photo can't be in two records.
    with pytest.raises(VitolaError, match="another record"):
        manager.update("cigars", ids["cigar"], {"band_photo_id": a["id"]})

    # Dropping a photo from the list deletes it and its files.
    manager.update("reviews", review["id"], {"photo_ids": [b["id"]]})
    assert a["id"] not in manager.data["photos"]

    # Deleting the review deletes the rest.
    manager.delete("reviews", review["id"])
    assert manager.data["photos"] == {}


async def test_photo_files_removed(hass: HomeAssistant, manager: VitolaManager, tmp_path) -> None:
    photo = _photo(manager, tmp_path, "c")
    manager.delete("photos", photo["id"])
    # Called outside a tracked task, the file removal is a background job.
    await hass.async_block_till_done(wait_background_tasks=True)
    assert not (tmp_path / "c.jpg").exists()
    assert not (tmp_path / "c_thumb.jpg").exists()


async def test_orphan_photos_removed(manager: VitolaManager, ids, tmp_path: Path) -> None:
    old = _photo(manager, tmp_path, "old")
    old["created_at"] = "2020-01-01T00:00:00+00:00"
    fresh = _photo(manager, tmp_path, "fresh")
    assert manager.remove_orphan_photos() == 1
    assert old["id"] not in manager.data["photos"]
    assert fresh["id"] in manager.data["photos"]


async def test_last_review_sensor_and_event(hass: HomeAssistant, manager, ids, loaded_entry) -> None:
    registry = er.async_get(hass)
    sensor = registry.async_get_entity_id("sensor", DOMAIN, f"{loaded_entry.entry_id}_last_review")
    event = registry.async_get_entity_id("event", DOMAIN, f"{loaded_entry.entry_id}_activity")
    assert hass.states.get(sensor).state == "unknown"

    manager.log_review({"score": 92, "place_id": ids["veranda"]}, holding_id=ids["holding"])
    await hass.async_block_till_done()
    state = hass.states.get(sensor)
    assert state.state == "Oliva Serie V"
    assert state.attributes["score"] == 92
    assert state.attributes["place"] == "Home (outdoor)"
    assert hass.states.get(event).attributes["event_type"] == "review_logged"

    # An older smoke logged later doesn't become the last one.
    manager.log_review({"cigar_id": ids["cigar"], "started_at": "2020-01-01T20:00:00Z", "score": 50})
    await hass.async_block_till_done()
    assert hass.states.get(sensor).attributes["score"] == 92


async def test_conditions_without_recorder(hass: HomeAssistant, loaded_entry) -> None:
    """Past times stay empty; a smoke right now uses live states."""
    manager = loaded_entry.runtime_data.manager
    place = next(p for p in manager.data["places"].values() if p["setting"] == "indoor")
    manager.update("places", place["id"], {"temperature_entity": "sensor.t"})
    hass.states.async_set("sensor.t", "20", {"unit_of_measurement": "°C"})
    now = dt_util.utcnow()
    live = await async_conditions(hass, manager, place_id=place["id"], started_at=now)
    assert live["temperature"]["value"] == 20
    past = await async_conditions(
        hass, manager, place_id=place["id"], started_at=now - timedelta(hours=2)
    )
    assert past == {}


async def test_cigar_photos(manager: VitolaManager, ids, tmp_path: Path) -> None:
    band, shot = _photo(manager, tmp_path, "band"), _photo(manager, tmp_path, "shot")
    manager.update("cigars", ids["cigar"], {"band_photo_id": band["id"], "photo_ids": [shot["id"]]})
    assert manager.data["photos"][band["id"]]["parent_id"] == ids["cigar"]
    assert manager.data["photos"][shot["id"]]["parent_id"] == ids["cigar"]

    # Clearing the band deletes that photo; the others stay.
    manager.update("cigars", ids["cigar"], {"band_photo_id": None})
    assert band["id"] not in manager.data["photos"]
    assert shot["id"] in manager.data["photos"]


async def test_new_cigar_photos_checked_first(manager: VitolaManager, ids, tmp_path: Path) -> None:
    photo = _photo(manager, tmp_path, "p")
    reviews, cigars = len(manager.data["reviews"]), len(manager.data["cigars"])

    # One photo on both the new cigar and the review: nothing is written.
    with pytest.raises(VitolaError, match="twice"):
        manager.log_review(
            {"photo_ids": [photo["id"]]},
            new_cigar={"brand": "Padrón", "band_photo_id": photo["id"]},
        )
    with pytest.raises(VitolaError, match="twice"):
        manager.add_order(
            [
                {
                    "purchase": {"quantity": 1},
                    "placements": [{"humidor_id": ids["humidor"], "quantity": 1}],
                    "new_cigar": {"brand": brand, "photo_ids": [photo["id"]]},
                }
                for brand in ("A", "B")
            ]
        )
    assert (len(manager.data["reviews"]), len(manager.data["cigars"])) == (reviews, cigars)

    # A new cigar from a review keeps its band.
    review = manager.log_review({}, new_cigar={"brand": "Padrón", "band_photo_id": photo["id"]})
    assert manager.data["cigars"][review["cigar_id"]]["band_photo_id"] == photo["id"]
    assert manager.data["photos"][photo["id"]]["parent_id"] == review["cigar_id"]


async def test_purchase_photos_attach(manager: VitolaManager, ids, tmp_path: Path) -> None:
    """A new purchase's receipt and box photos are attached, so the clean-up keeps them."""
    receipt, box = _photo(manager, tmp_path, "receipt"), _photo(manager, tmp_path, "box")
    (purchase,) = manager.add_order(
        [
            {
                "purchase": {
                    "cigar_id": ids["cigar"],
                    "quantity": 1,
                    "receipt_photo_id": receipt["id"],
                    "box_photo_ids": [box["id"]],
                },
                "placements": [{"humidor_id": ids["humidor"], "quantity": 1}],
            }
        ]
    )
    for photo in (receipt, box):
        assert manager.data["photos"][photo["id"]]["parent_collection"] == "purchases"
        assert manager.data["photos"][photo["id"]]["parent_id"] == purchase["id"]

    # A photo that already belongs to a purchase can't go on another one.
    with pytest.raises(VitolaError, match="another record"):
        manager.add_order(
            [
                {
                    "purchase": {"cigar_id": ids["cigar"], "quantity": 1, "receipt_photo_id": receipt["id"]},
                    "placements": [{"humidor_id": ids["humidor"], "quantity": 1}],
                }
            ]
        )
