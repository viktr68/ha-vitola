"""Orders with several cigars, and sticks given away."""

from __future__ import annotations

import pytest

from homeassistant.core import HomeAssistant

from custom_components.vitola.manager import VitolaError, VitolaManager


@pytest.fixture
def manager(hass: HomeAssistant, loaded_entry) -> VitolaManager:
    return loaded_entry.runtime_data.manager


@pytest.fixture
def ids(manager: VitolaManager) -> dict[str, str]:
    cabinet = manager.create("humidors", {"name": "Cabinet", "shelves": ["Upper"]})
    padron = manager.create("cigars", {"brand": "Padrón", "line": "1964"})
    fuente = manager.create("cigars", {"brand": "Arturo Fuente", "line": "Hemingway"})
    return {"cabinet": cabinet["id"], "padron": padron["id"], "fuente": fuente["id"]}


def _snapshot(manager: VitolaManager) -> dict:
    return {k: dict(v) for k, v in manager.data.items() if isinstance(v, dict)}


def test_order_saves_every_line(manager: VitolaManager, ids) -> None:
    shared = {"order_number": "A-1", "ordered_on": "2026-12-01", "product_url": "https://www.shop.example/x"}
    purchases = manager.add_order(
        [
            {
                "purchase": {"cigar_id": ids["padron"], "quantity": 10, "packaging": "pack", "pack_size": 5, **shared},
                "placements": [{"humidor_id": ids["cabinet"], "shelf": "Upper", "quantity": 5}],
                "given_away": {"quantity": 5, "to": "Brother"},
            },
            {
                "purchase": {"cigar_id": ids["fuente"], "quantity": 3, **shared},
                "placements": [{"humidor_id": ids["cabinet"], "quantity": 3}],
            },
            {
                "purchase": {"cigar_id": "x", "quantity": 1, **shared},
                "placements": [{"humidor_id": ids["cabinet"], "quantity": 1}],
                "new_cigar": {"brand": "Oliva", "line": "Serie V"},
            },
        ]
    )
    assert len(purchases) == 3
    order_ids = {p["order_id"] for p in purchases}
    assert len(order_ids) == 1 and None not in order_ids
    # One store for the shared link, not one per line.
    assert len({p["store_id"] for p in purchases}) == 1
    assert len(manager.data["stores"]) == 1

    packs = purchases[0]
    assert packs["given_away_count"] == 5
    assert packs["given_away"] == [{"quantity": 5, "to": "Brother", "on": packs["given_away"][0]["on"]}]
    assert manager.cigar_stock(ids["padron"]) == 5
    assert manager.humidor_sticks(ids["cabinet"]) == 9
    assert manager.check_stock() == []


def test_order_is_all_or_nothing(manager: VitolaManager, ids) -> None:
    before = _snapshot(manager)
    with pytest.raises(VitolaError, match="Cigar 2: Placed 2 sticks but the purchase is 3"):
        manager.add_order(
            [
                {
                    "purchase": {"cigar_id": ids["padron"], "quantity": 2},
                    "placements": [{"humidor_id": ids["cabinet"], "quantity": 2}],
                    "new_cigar": {"brand": "Should not exist"},
                },
                {
                    "purchase": {"cigar_id": ids["fuente"], "quantity": 3},
                    "placements": [{"humidor_id": ids["cabinet"], "quantity": 2}],
                },
            ]
        )
    assert _snapshot(manager) == before


def test_given_away_must_add_up(manager: VitolaManager, ids) -> None:
    with pytest.raises(VitolaError, match="Placed 5 and gave away 4 sticks but the purchase is 10"):
        manager.add_purchase(
            {"cigar_id": ids["padron"], "quantity": 10},
            [{"humidor_id": ids["cabinet"], "quantity": 5}],
            given_away={"quantity": 4},
        )
    # Everything given away: no humidor needed.
    purchase = manager.add_purchase(
        {"cigar_id": ids["padron"], "quantity": 2}, [], given_away={"quantity": 2, "to": "Dad"}
    )
    assert purchase["order_id"] is None
    assert manager.cigar_stock(ids["padron"]) == 0
    with pytest.raises(VitolaError, match="Say which humidor"):
        manager.add_purchase({"cigar_id": ids["padron"], "quantity": 2}, [])


def test_give_away_later_logs_who(manager: VitolaManager, ids) -> None:
    manager.add_purchase(
        {"cigar_id": ids["padron"], "quantity": 4},
        [{"humidor_id": ids["cabinet"], "quantity": 4}],
    )
    holding = next(iter(manager.data["holdings"].values()))
    manager.remove_sticks(holding["id"], 1, "given_away", " Anna ")
    manager.remove_sticks(holding["id"], 1, "smoked")
    purchase = next(iter(manager.data["purchases"].values()))
    assert purchase["given_away_count"] == 1 and purchase["smoked_count"] == 1
    assert [(g["quantity"], g["to"]) for g in purchase["given_away"]] == [(1, "Anna")]


def test_managed_fields_cannot_be_set(manager: VitolaManager, ids) -> None:
    purchase = manager.add_purchase(
        {"cigar_id": ids["padron"], "quantity": 1, "order_id": "forged", "given_away": [{"quantity": 9}]},
        [{"humidor_id": ids["cabinet"], "quantity": 1}],
    )
    assert purchase["order_id"] is None and purchase["given_away"] == []


async def test_ws_add_order(hass: HomeAssistant, hass_ws_client, loaded_entry, ids) -> None:
    client = await hass_ws_client(hass)
    await client.send_json_auto_id(
        {
            "type": "vitola/add_order",
            "lines": [
                {
                    "purchase": {"cigar_id": ids["padron"], "quantity": 2},
                    "placements": [{"humidor_id": ids["cabinet"], "quantity": 1}],
                    "given_away": {"quantity": 1, "to": "Brother"},
                },
                {
                    "purchase": {"cigar_id": ids["fuente"], "quantity": 1},
                    "placements": [{"humidor_id": ids["cabinet"], "quantity": 1}],
                },
            ],
        }
    )
    msg = await client.receive_json()
    assert msg["success"], msg
    assert len(msg["result"]["purchases"]) == 2

    holding = next(
        h for h in loaded_entry.runtime_data.manager.data["holdings"].values()
        if h["quantity"] == 1
    )
    await client.send_json_auto_id(
        {"type": "vitola/remove", "holding_id": holding["id"], "reason": "given_away", "to": "Sam"}
    )
    msg = await client.receive_json()
    assert msg["success"], msg

    await client.send_json_auto_id({"type": "vitola/add_order", "lines": []})
    msg = await client.receive_json()
    assert not msg["success"]
