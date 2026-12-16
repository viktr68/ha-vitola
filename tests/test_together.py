"""Features of 0.8.0 meeting each other: live smokes, stock counts, gatherings, wishlist, undo import."""

from __future__ import annotations

import pytest
from pytest_homeassistant_custom_component.common import MockConfigEntry

from homeassistant.core import HomeAssistant

from custom_components.vitola import gatherings, importer, sessions, stockcount, wishlist
from custom_components.vitola.const import DOMAIN
from custom_components.vitola.manager import VitolaError, VitolaManager


@pytest.fixture
async def m(hass: HomeAssistant) -> VitolaManager:
    entry = MockConfigEntry(domain=DOMAIN, title="Vitola", data={})
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    return entry.runtime_data.manager


def _stock(m: VitolaManager, qty: int = 2):
    desk = m.create("humidors", {"name": "Desk"})
    cigar = m.create("cigars", {"brand": "Padron"})
    purchase = m.add_purchase(
        {"cigar_id": cigar["id"], "quantity": qty}, [{"humidor_id": desk["id"], "quantity": qty}]
    )
    holding = next(iter(m.data["holdings"].values()))
    return desk, cigar, purchase, holding


def _count_one_more(m: VitolaManager, desk, purchase, taken_from: str) -> str:
    """Count one stick more than expected and say it was wrongly marked `taken_from`."""
    count = stockcount.start(m, desk["id"], None, "u1")
    row = count["rows"][0]
    stockcount.set_rows(
        m,
        count["id"],
        [
            {
                "id": row["id"],
                "counted": row["expected"] + 1,
                "resolutions": [
                    {"action": "still_here", "from": taken_from, "purchase_id": purchase["id"], "quantity": 1}
                ],
            }
        ],
    )
    return count["id"]


async def test_count_leaves_a_burning_stick_smoked(hass: HomeAssistant, m: VitolaManager) -> None:
    """A stock count can't take back the stick of a smoke that is still going."""
    desk, cigar, purchase, holding = _stock(m)
    session = sessions.start(m, holding_id=holding["id"], user_id="u1")
    count_id = _count_one_more(m, desk, purchase, "smoked")
    with pytest.raises(VitolaError, match="only 0 of that purchase"):
        stockcount.apply(m, count_id, "u1")
    assert purchase["smoked_count"] == 1

    # Cancelling the smoke is what brings it back.
    sessions.cancel(m, session["id"])
    assert (purchase["smoked_count"], m.cigar_stock(cigar["id"])) == (0, 2)
    assert m.check_stock() == []


async def test_count_leaves_a_guests_stick_given(hass: HomeAssistant, m: VitolaManager) -> None:
    """A stick a guest smoked at a gathering can't be counted back into stock."""
    desk, _cigar, purchase, holding = _stock(m)
    gathering = gatherings.log_gathering(
        m, {}, people=[{"guest_name": "Bo", "holding_id": holding["id"]}], user_id="u1"
    )
    count_id = _count_one_more(m, desk, purchase, "given_away")
    with pytest.raises(VitolaError, match="only 0 of that purchase"):
        stockcount.apply(m, count_id, "u1")
    assert purchase["given_away_count"] == 1 and len(purchase["given_away"]) == 1
    assert gathering["people"][0]["purchase_id"] == purchase["id"]
    assert m.check_stock() == []


async def test_count_takes_back_a_plain_give_away_only(hass: HomeAssistant, m: VitolaManager) -> None:
    """With a guest's stick and a plain give-away, only the plain one comes back."""
    desk, _cigar, purchase, holding = _stock(m, 3)
    m.remove_sticks(holding["id"], 1, "given_away", "A friend")
    gatherings.log_gathering(m, {}, people=[{"guest_name": "Bo", "holding_id": holding["id"]}], user_id="u1")
    stockcount.apply(m, _count_one_more(m, desk, purchase, "given_away"), "u1")
    assert purchase["given_away_count"] == 1
    assert [bool(e.get("gathering_id")) for e in purchase["given_away"]] == [True]
    assert m.check_stock() == []


async def test_refused_cigar_delete_keeps_the_wishlist(hass: HomeAssistant, m: VitolaManager) -> None:
    desk = m.create("humidors", {"name": "Desk"})
    cigar = m.create("cigars", {"brand": "Padron"})
    wishlist.add(m, cigar["id"], {})
    purchase = m.add_purchase(
        {"cigar_id": cigar["id"], "quantity": 1}, [{"humidor_id": desk["id"], "quantity": 1}]
    )
    gatherings.log_gathering(m, {}, people=[{"guest_name": "Bo", "cigar_id": cigar["id"]}], user_id="u1")
    m.delete("purchases", purchase["id"])
    with pytest.raises(VitolaError, match="guest smoked"):
        m.delete("cigars", cigar["id"])
    assert len(m.data["wishlist"]) == 1


def _imported(m: VitolaManager, cigar) -> None:
    m.data["imports"]["imp1"] = {
        "id": "imp1",
        "undone_at": None,
        "fills": [],
        "records": {
            "humidors": [], "cigars": [cigar["id"]], "purchases": [],
            "holdings": [], "reviews": [], "photos": [],
        },
    }


async def test_undo_import_keeps_a_cigar_a_guest_smoked(hass: HomeAssistant, m: VitolaManager) -> None:
    cigar = m.create("cigars", {"brand": "Imported"})
    _imported(m, cigar)
    gatherings.log_gathering(m, {}, people=[{"guest_name": "Bo", "cigar_id": cigar["id"]}], user_id="u1")
    with pytest.raises(VitolaError, match="a guest smoked Imported at a gathering"):
        importer.undo(m, "imp1")
    assert cigar["id"] in m.data["cigars"]


async def test_undo_import_keeps_a_cigar_being_smoked(hass: HomeAssistant, m: VitolaManager) -> None:
    cigar = m.create("cigars", {"brand": "Imported"})
    _imported(m, cigar)
    session = sessions.start(m, cigar_id=cigar["id"], user_id="u1")
    with pytest.raises(VitolaError, match="a smoke of Imported is still going"):
        importer.undo(m, "imp1")
    review = await sessions.async_finish(hass, m, session["id"])
    assert review["cigar_id"] == cigar["id"]


async def test_smoke_or_guest_during_a_count_asks_again(hass: HomeAssistant, m: VitolaManager) -> None:
    """Stock that changes under an open count (a smoke started, a guest's stick) makes its rows stale."""
    desk, _cigar, _purchase, holding = _stock(m, 3)
    count = stockcount.start(m, desk["id"], None, "u1")
    row = count["rows"][0]
    sessions.start(m, holding_id=holding["id"], user_id="u1")
    stockcount.set_rows(
        m,
        count["id"],
        [{"id": row["id"], "counted": 2, "resolutions": [{"action": "written_off", "reason": "lost", "quantity": 1}]}],
    )
    with pytest.raises(VitolaError) as err:
        stockcount.apply(m, count["id"], "u1")
    assert err.value.code == "stale"
    gatherings.log_gathering(m, {}, people=[{"guest_name": "Bo", "holding_id": holding["id"]}], user_id="u1")
    stockcount.refresh(m, count["id"])
    assert count["rows"][0]["expected"] == 1 and count["rows"][0]["counted"] is None
    assert m.check_stock() == []
