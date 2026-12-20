"""Records and stock rules."""

from __future__ import annotations

import pytest

from homeassistant.core import HomeAssistant

from custom_components.vitola.manager import VitolaError, VitolaManager, store_domain


@pytest.fixture
def manager(hass: HomeAssistant, loaded_entry) -> VitolaManager:
    return loaded_entry.runtime_data.manager


@pytest.fixture
def setup(manager: VitolaManager) -> dict[str, str]:
    cabinet = manager.create("humidors", {"name": "Cabinet", "shelves": ["Upper", "Lower"]})
    desk = manager.create("humidors", {"name": "Desk", "type": "desktop"})
    cigar = manager.create(
        "cigars", {"brand": "Padrón", "line": "1964 Anniversary", "vitola_name": "Exclusivo"}
    )
    return {"cabinet": cabinet["id"], "desk": desk["id"], "cigar": cigar["id"]}


def _box(manager: VitolaManager, ids, quantity=20, **extra):
    return manager.add_purchase(
        {"cigar_id": ids["cigar"], "quantity": quantity, "packaging": "box", **extra},
        [{"humidor_id": ids["cabinet"], "shelf": "Upper", "quantity": quantity}],
    )


def test_create_fills_defaults(manager: VitolaManager, setup) -> None:
    humidor = manager.data["humidors"][setup["cabinet"]]
    assert humidor["target_humidity_min"] == 65
    assert humidor["target_humidity_max"] == 72
    assert humidor["type"] == "cabinet"
    assert humidor["created_at"] and humidor["id"] == setup["cabinet"]


def test_create_rejects_bad_values(manager: VitolaManager) -> None:
    with pytest.raises(VitolaError, match="must not be empty"):
        manager.create("humidors", {"name": "  "})
    with pytest.raises(VitolaError):
        manager.create("humidors", {"name": "X", "type": "spaceship"})
    with pytest.raises(VitolaError, match="min is above max"):
        manager.create("humidors", {"name": "X", "target_humidity_min": 75})
    with pytest.raises(VitolaError, match="different"):
        manager.create("humidors", {"name": "X", "shelves": ["A", "A"]})


def test_add_purchase_places_sticks(manager: VitolaManager, setup) -> None:
    purchase = _box(manager, setup, price_total=300)
    assert purchase["smoked_count"] == 0
    assert purchase["currency"] == manager.hass.config.currency
    assert manager.humidor_sticks(setup["cabinet"]) == 20
    assert manager.humidor_shelves(setup["cabinet"]) == {"Upper": 20}
    assert manager.check_stock() == []


def test_add_purchase_split_across_humidors(manager: VitolaManager, setup) -> None:
    manager.add_purchase(
        {"cigar_id": setup["cigar"], "quantity": 10},
        [
            {"humidor_id": setup["cabinet"], "shelf": "Lower", "quantity": 7},
            {"humidor_id": setup["desk"], "quantity": 3},
        ],
    )
    assert manager.humidor_sticks(setup["cabinet"]) == 7
    assert manager.humidor_sticks(setup["desk"]) == 3
    assert manager.humidor_shelves(setup["desk"]) == {"": 3}


def test_add_purchase_is_all_or_nothing(manager: VitolaManager, setup) -> None:
    before = {k: dict(v) for k, v in manager.data.items() if isinstance(v, dict)}
    with pytest.raises(VitolaError, match="Placed 5 sticks but the purchase is 10"):
        manager.add_purchase(
            {"cigar_id": setup["cigar"], "quantity": 10},
            [{"humidor_id": setup["cabinet"], "quantity": 5}],
            new_cigar={"brand": "Should not exist"},
        )
    with pytest.raises(VitolaError, match="no shelf named Attic"):
        manager.add_purchase(
            {"cigar_id": setup["cigar"], "quantity": 1},
            [{"humidor_id": setup["cabinet"], "shelf": "Attic", "quantity": 1}],
        )
    after = {k: dict(v) for k, v in manager.data.items() if isinstance(v, dict)}
    assert after == before


def test_add_purchase_with_new_cigar_and_store_from_link(manager: VitolaManager, setup) -> None:
    purchase = manager.add_purchase(
        {"cigar_id": "ignored", "quantity": 5, "product_url": "https://www.example-cigars.com/p/123"},
        [{"humidor_id": setup["desk"], "quantity": 5}],
        new_cigar={"brand": "Arturo Fuente", "line": "Hemingway"},
    )
    cigar = manager.data["cigars"][purchase["cigar_id"]]
    assert cigar["brand"] == "Arturo Fuente"
    store = manager.data["stores"][purchase["store_id"]]
    assert store["website"] == "example-cigars.com"
    assert store["kind"] == "online"

    # A second link on the same site reuses the store.
    again = manager.add_purchase(
        {"cigar_id": cigar["id"], "quantity": 1, "product_url": "https://example-cigars.com/p/9"},
        [{"humidor_id": setup["desk"], "quantity": 1}],
    )
    assert again["store_id"] == store["id"]
    assert len(manager.data["stores"]) == 1


def test_store_domain() -> None:
    assert store_domain("https://WWW.Shop.com/a?b=1") == "shop.com"
    assert store_domain(None) is None
    assert store_domain("not a url") is None


def test_move_splits_and_merges(manager: VitolaManager, setup) -> None:
    _box(manager, setup)
    holding_id = next(iter(manager.data["holdings"]))
    moved = manager.move(holding_id, setup["cabinet"], "Lower", 5)
    assert manager.humidor_shelves(setup["cabinet"]) == {"Upper": 15, "Lower": 5}
    # Moving back merges into the original holding.
    manager.move(moved["id"], setup["cabinet"], "Upper")
    assert manager.humidor_shelves(setup["cabinet"]) == {"Upper": 20}
    assert len(manager.data["holdings"]) == 1
    assert manager.check_stock() == []


def test_move_refuses_more_than_there(manager: VitolaManager, setup) -> None:
    _box(manager, setup, quantity=2)
    holding_id = next(iter(manager.data["holdings"]))
    with pytest.raises(VitolaError, match="There are 2 sticks there, not 3"):
        manager.move(holding_id, setup["desk"], None, 3)


def test_smoke_and_give_away(manager: VitolaManager, setup) -> None:
    purchase = _box(manager, setup, quantity=2)
    holding_id = next(iter(manager.data["holdings"]))
    result = manager.remove_sticks(holding_id, 1, "smoked")
    assert result["remaining"] == 1
    assert result["cigar"] == "Padrón 1964 Anniversary Exclusivo"
    manager.remove_sticks(holding_id, 1, "given_away")
    assert holding_id not in manager.data["holdings"]
    assert purchase["smoked_count"] == 1
    assert purchase["given_away_count"] == 1
    assert manager.check_stock() == []
    with pytest.raises(VitolaError, match="No holding"):
        manager.remove_sticks(holding_id)


def test_pick_holding_takes_longest_rested(manager: VitolaManager, setup) -> None:
    _box(manager, setup, quantity=1, into_humidor_on="2026-06-01")
    old = manager.add_purchase(
        {"cigar_id": setup["cigar"], "quantity": 1, "into_humidor_on": "2025-01-01"},
        [{"humidor_id": setup["desk"], "quantity": 1}],
    )
    picked = manager.data["holdings"][manager.pick_holding(setup["cigar"])]
    assert picked["purchase_id"] == old["id"]
    picked = manager.data["holdings"][manager.pick_holding(setup["cigar"], setup["cabinet"])]
    assert picked["humidor_id"] == setup["cabinet"]


def test_pick_holding_out_of_stock(manager: VitolaManager, setup) -> None:
    with pytest.raises(VitolaError, match="No Padrón 1964 Anniversary Exclusivo in stock"):
        manager.pick_holding(setup["cigar"])


def test_adjust_after_hand_count(manager: VitolaManager, setup) -> None:
    purchase = _box(manager, setup)
    holding_id = next(iter(manager.data["holdings"]))
    manager.adjust(holding_id, 18)
    assert purchase["quantity"] == 18
    assert manager.check_stock() == []
    with pytest.raises(VitolaError, match="Delete the purchase"):
        manager.adjust(holding_id, 0)


def test_purchase_quantity_not_editable(manager: VitolaManager, setup) -> None:
    purchase = _box(manager, setup)
    with pytest.raises(VitolaError, match="use adjust"):
        manager.update("purchases", purchase["id"], {"quantity": 30})
    manager.update("purchases", purchase["id"], {"notes": "Birthday box"})
    assert purchase["notes"] == "Birthday box"


def test_edit_purchase_details(manager: VitolaManager, setup) -> None:
    """The panel's edit form sends these; stock stays as it was."""
    purchase = _box(manager, setup, price_total=300)
    store = manager.create("stores", {"name": "Corner shop", "kind": "brick_and_mortar"})
    manager.update(
        "purchases",
        purchase["id"],
        {
            "store_id": store["id"],
            "price_total": 280,
            "currency": "EUR",
            "packaging": "box",
            "pack_size": 20,
            "box_code": "ABC 123",
            "box_date": "2026-03-01",
            "received_on": "2026-11-02",
            "product_url": None,
        },
    )
    assert purchase["store_id"] == store["id"]
    assert purchase["price_total"] == 280
    assert purchase["box_code"] == "ABC 123"
    assert purchase["quantity"] == 20
    assert manager.check_stock() == []
    with pytest.raises(VitolaError):
        manager.update("purchases", purchase["id"], {"store_id": "missing"})


def test_delete_rules(manager: VitolaManager, setup) -> None:
    purchase = _box(manager, setup)
    with pytest.raises(VitolaError, match="Move or smoke"):
        manager.delete("humidors", setup["cabinet"])
    with pytest.raises(VitolaError, match="purchases first"):
        manager.delete("cigars", setup["cigar"])
    manager.delete("purchases", purchase["id"])
    assert manager.data["holdings"] == {}
    manager.delete("humidors", setup["cabinet"])
    manager.delete("cigars", setup["cigar"])


def test_removing_a_shelf_in_use_is_refused(manager: VitolaManager, setup) -> None:
    _box(manager, setup)
    with pytest.raises(VitolaError, match="off Upper"):
        manager.update("humidors", setup["cabinet"], {"shelves": ["Lower"]})
    manager.update("humidors", setup["cabinet"], {"shelves": ["Upper", "Lower", "Drawer"]})


def test_deleting_store_clears_purchases(manager: VitolaManager, setup) -> None:
    store = manager.create("stores", {"name": "Lounge", "kind": "brick_and_mortar"})
    purchase = _box(manager, setup, store_id=store["id"])
    manager.delete("stores", store["id"])
    assert purchase["store_id"] is None


def test_low_stock(manager: VitolaManager, setup) -> None:
    fired = []
    manager.async_add_event_listener(lambda t, d: fired.append((t, d)))
    manager.update("cigars", setup["cigar"], {"low_stock_threshold": 1})
    _box(manager, setup, quantity=2)
    holding_id = next(iter(manager.data["holdings"]))
    manager.remove_sticks(holding_id)
    types = [t for t, _ in fired]
    assert types == ["purchase_added", "stick_smoked", "low_stock"]
    assert manager.low_stock() == [{"cigar": "Padrón 1964 Anniversary Exclusivo", "remaining": 1}]


def test_managed_fields_are_ignored(manager: VitolaManager, setup) -> None:
    """A form may send a whole record back; Vitola's own fields stay put."""
    humidor = dict(manager.data["humidors"][setup["cabinet"]])
    original_created = humidor["created_at"]
    manager.update("humidors", setup["cabinet"], humidor | {"id": "x", "created_at": "1999", "name": "Cab"})
    record = manager.data["humidors"][setup["cabinet"]]
    assert record["name"] == "Cab"
    assert record["id"] == setup["cabinet"]
    assert record["created_at"] == original_created


def test_compartments(manager: VitolaManager, setup) -> None:
    cabinet = setup["cabinet"]
    manager.update(
        "humidors", cabinet, {"compartments": {"Upper": ["Left", "Right"], "Lower": []}}
    )
    assert manager.data["humidors"][cabinet]["compartments"] == {"Upper": ["Left", "Right"]}

    purchase = manager.add_purchase(
        {"cigar_id": setup["cigar"], "quantity": 10},
        [
            {"humidor_id": cabinet, "shelf": "Upper", "compartment": "Left", "quantity": 6},
            {"humidor_id": cabinet, "shelf": "Upper", "quantity": 4},
        ],
    )
    assert manager.humidor_shelves(cabinet) == {"Upper": 10}
    assert manager.humidor_compartments(cabinet) == {"Upper": {"Left": 6}}

    left = next(h for h in manager.data["holdings"].values() if h["compartment"] == "Left")
    moved = manager.move(left["id"], cabinet, "Upper", 2, "Right")
    assert moved["compartment"] == "Right"
    assert manager.humidor_compartments(cabinet) == {"Upper": {"Left": 4, "Right": 2}}
    # Moving back merges into the existing holding.
    assert manager.move(moved["id"], cabinet, "Upper", None, "Left")["quantity"] == 6
    assert manager.check_stock() == []
    assert purchase["quantity"] == 10


def test_compartment_rules(manager: VitolaManager, setup) -> None:
    cabinet = setup["cabinet"]
    with pytest.raises(VitolaError, match="no shelf named Attic"):
        manager.update("humidors", cabinet, {"compartments": {"Attic": ["A"]}})
    with pytest.raises(VitolaError, match="Compartment names on Upper"):
        manager.update("humidors", cabinet, {"compartments": {"Upper": ["A", "A"]}})
    manager.update("humidors", cabinet, {"compartments": {"Upper": ["Left"]}})

    with pytest.raises(VitolaError, match="no compartment named Right"):
        _place(manager, setup, shelf="Upper", compartment="Right")
    with pytest.raises(VitolaError, match="needs a shelf"):
        _place(manager, setup, compartment="Left")

    _place(manager, setup, shelf="Upper", compartment="Left")
    with pytest.raises(VitolaError, match="off Upper / Left"):
        manager.update("humidors", cabinet, {"compartments": {}})
    # Renaming the shelf is refused while sticks are on it; adding is fine.
    with pytest.raises(VitolaError, match="off Upper"):
        manager.update("humidors", cabinet, {"shelves": ["Top", "Lower"]})
    manager.update("humidors", cabinet, {"compartments": {"Upper": ["Left", "Right"]}})


def test_removing_a_shelf_drops_its_compartments(manager: VitolaManager, setup) -> None:
    cabinet = setup["cabinet"]
    manager.update("humidors", cabinet, {"compartments": {"Lower": ["Front"]}})
    manager.update("humidors", cabinet, {"shelves": ["Upper"]})
    assert manager.data["humidors"][cabinet]["compartments"] == {}


def _place(manager: VitolaManager, ids, **spot):
    return manager.add_purchase(
        {"cigar_id": ids["cigar"], "quantity": 1},
        [{"humidor_id": ids["cabinet"], "quantity": 1, **spot}],
    )


def test_cigar_box_pressed_and_cap(manager: VitolaManager) -> None:
    plain = manager.create("cigars", {"brand": "Plain"})
    assert (plain["box_pressed"], plain["cap"], plain["shape"]) == (False, None, None)
    pressed = manager.create(
        "cigars", {"brand": "Sweet", "shape": "pyramid", "box_pressed": True, "cap": "sweet_tip"}
    )
    assert (pressed["box_pressed"], pressed["cap"]) == (True, "sweet_tip")
    with pytest.raises(VitolaError):
        manager.create("cigars", {"brand": "Odd", "cap": "dipped"})



def test_cigar_published_ratings(manager: VitolaManager) -> None:
    """A magazine's scores on the cigar (SPEC §9m): a history; the latest is copied into three fields."""
    plain = manager.create("cigars", {"brand": "Plain"})
    assert plain["published_ratings"] == []
    assert (plain["published_rating"], plain["published_rating_source"], plain["published_rating_year"]) == (None, "", None)
    rated = manager.update("cigars", plain["id"], {"published_ratings": [
        {"score": "92", "source": " Cigar Aficionado ", "year": 2025},
        {"score": None, "source": "Cigar Aficionado", "year": None},  # an empty form row
        {"score": 92, "source": "Cigar Aficionado", "year": 2025},  # an exact repeat
    ]})
    assert rated["published_ratings"] == [{"score": 92, "source": "Cigar Aficionado", "year": 2025}]
    assert (rated["published_rating"], rated["published_rating_source"], rated["published_rating_year"]) == (
        92, "Cigar Aficionado", 2025,
    )
    # Rated again: the highest year goes; no year counts as older; among equals the one entered last.
    history = [
        {"score": 89, "source": "Cigar Aficionado", "year": 2019},
        {"score": 94, "source": "Cigar Journal", "year": 2026},
        {"score": 80, "source": "", "year": None},
        {"score": 91, "source": "Cigar Aficionado", "year": 2026},
    ]
    rated = manager.update("cigars", plain["id"], {"published_ratings": history})
    assert (rated["published_rating"], rated["published_rating_source"], rated["published_rating_year"]) == (
        91, "Cigar Aficionado", 2026,
    )
    # The copied fields are Vitola's: a caller can't set them.
    rated = manager.update("cigars", plain["id"], {"published_rating": 50, "notes": "x"})
    assert rated["published_rating"] == 91
    cleared = manager.update("cigars", plain["id"], {"published_ratings": []})
    assert (cleared["published_rating"], cleared["published_rating_source"], cleared["published_rating_year"]) == (None, "", None)
    for bad in ([{"score": 101}], [{"score": -1}], [{"score": 90, "year": 1800}], [{"source": "x", "score": "abc"}], "92"):
        with pytest.raises(VitolaError):
            manager.update("cigars", plain["id"], {"published_ratings": bad})


def test_published_rating_from_before_the_history(manager: VitolaManager) -> None:
    """A cigar saved by 0.14.0 (one rating in three fields) loads as a history of one (SPEC §9m)."""
    old = manager.create("cigars", {"brand": "Old"})
    unrated = manager.create("cigars", {"brand": "Unrated"})
    for record in (old, unrated):
        del record["published_ratings"]
    old.update({"published_rating": 90, "published_rating_source": "Cigar Aficionado", "published_rating_year": 2024})
    unrated.update({"published_rating": None, "published_rating_source": "", "published_rating_year": None})
    manager._fill_defaults()  # noqa: SLF001 - what loading does
    assert old["published_ratings"] == [{"score": 90, "source": "Cigar Aficionado", "year": 2024}]
    assert old["published_rating"] == 90
    assert unrated["published_ratings"] == [] and unrated["published_rating"] is None


def test_humidor_order_settings(manager: VitolaManager, setup) -> None:
    """The Humidors screen order is a household setting (SPEC §9, screen 1)."""
    assert manager.settings["humidor_sort"] == "custom"
    assert manager.settings["humidor_order"] == []
    order = [setup["desk"], setup["cabinet"]]
    settings = manager.update_settings({"humidor_sort": "size", "humidor_order": order})
    assert settings["humidor_sort"] == "size"
    assert settings["humidor_order"] == order
    with pytest.raises(VitolaError):
        manager.update_settings({"humidor_sort": "color"})
    assert manager.settings["humidor_sort"] == "size"


async def test_humidor_photo(manager: VitolaManager, setup, tmp_path) -> None:
    """A humidor keeps its own photos; removing one from the list deletes it."""
    manager.photo_dir = tmp_path
    photo = manager.add_photo({"file": "a.jpg", "thumb": "a_t.jpg", "kind": "humidor"})
    manager.update("humidors", setup["desk"], {"photo_ids": [photo["id"]]})
    stored = manager.data["photos"][photo["id"]]
    assert (stored["parent_collection"], stored["parent_id"]) == ("humidors", setup["desk"])
    manager.update("humidors", setup["desk"], {"photo_ids": []})
    assert photo["id"] not in manager.data["photos"]
