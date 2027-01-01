"""What a guest sees on Vitola's guest page (SPEC §13.6): the fields on the list and nothing else."""

from __future__ import annotations

import io
import json
from typing import Any

from PIL import Image
import pytest

from homeassistant.core import HomeAssistant

from custom_components.vitola import export, guest, guest_menu, pairing, wishlist
from custom_components.vitola.const import DOMAIN, STORAGE_KEY
from custom_components.vitola.manager import VitolaManager
from custom_components.vitola.pairings import KINDS
from custom_components.vitola.photos import process_upload

BASE = f"/api/{DOMAIN}/guest"

# The whole answer. A field that isn't here must not reach a guest: adding one is a decision, made in
# SPEC §13.6 first ("What Vitola shows" and "What guests never see").
ANSWER = {"title", "entries", "drinks", "inches", "score_scale", "link"}
ENTRY = {
    "id", "name", "photo_id",
    "brand", "cigar", "length_mm", "ring_gauge", "shape", "box_pressed", "cap", "wrapper", "strength", "country",
    "minutes", "goes_with", "fits",
}
ENTRY_WITH_SCORE = ENTRY | {"score", "published"}
PUBLISHED = {"score", "source", "year"}
DRINKS = {"family", "kinds"}
KIND = {"id", "name"}

# Every private thing in the store below holds this word or this number, so one search finds any that got out.
SECRET = "Zebra"
NUMBER = 7391


def _photo(manager: VitolaManager, kind: str, shade: int) -> str:
    out = io.BytesIO()
    Image.new("RGB", (900, 600), (shade, 70, 30)).save(out, "JPEG")
    done = process_upload(out.getvalue(), manager.photo_dir)
    return manager.add_photo(
        {"file": done.file, "thumb": done.thumb, "kind": kind, "width": done.width, "height": done.height, "caption": SECRET}
    )["id"]


def _tastes(tag: str) -> dict[str, Any]:
    return {third: {"flavors": [{"tag": tag}]} for third in ("first", "second", "final")}


@pytest.fixture
def house(hass: HomeAssistant, loaded_entry, tmp_path) -> dict[str, Any]:
    """A household with something private in every place there is."""
    manager: VitolaManager = loaded_entry.runtime_data.manager
    manager.photo_dir = tmp_path / "photos"
    ids: dict[str, Any] = {"manager": manager}
    ids["cabinet"] = manager.create("humidors", {"name": f"{SECRET} cabinet", "shelves": [f"{SECRET} shelf"], "notes": SECRET})["id"]
    ids["travel"] = manager.create("humidors", {"name": f"{SECRET} travel"})["id"]
    store = manager.create("stores", {"name": f"{SECRET} shop", "website": "https://zebra.example"})["id"]
    ids["band"], ids["extra"], ids["box"], ids["smoke"] = (
        _photo(manager, kind, shade) for kind, shade in (("band", 10), ("cigar", 60), ("box", 110), ("smoke", 160))
    )

    def cigar(key: str, sticks: int, humidor: str, **values) -> None:
        ids[key] = manager.create("cigars", {"notes": SECRET, "tags": [SECRET], "msrp": NUMBER, "factory": SECRET, **values})["id"]
        ids[f"{key}_bought"] = manager.add_purchase(
            {
                "cigar_id": ids[key], "store_id": store, "quantity": sticks, "price_total": NUMBER, "notes": SECRET,
                "box_code": SECRET, "gifted_by": SECRET, "order_number": SECRET, "received_on": "1987-06-05",
                **({"box_photo_ids": [ids["box"]]} if key == "full" else {}),
            },
            [{"humidor_id": ids[humidor], "quantity": sticks, **({"shelf": f"{SECRET} shelf"} if humidor == "cabinet" else {})}],
        )["id"]

    cigar(
        "full", 5, "cabinet", brand="Brand B", line="Anniversary", vitola_name="Toro", shape="toro", length_mm=152,
        ring_gauge=52, box_pressed=True, cap="pigtail", wrapper="Maduro", binder=SECRET, filler=[SECRET],
        country_of_origin="Nicaragua", strength="full", band_photo_id=ids["band"], photo_ids=[ids["extra"]],
        published_ratings=[{"score": 93, "source": "A magazine", "year": 2020}],
    )
    cigar("mild", 2, "cabinet", brand="brand a", line="Connecticut", strength="mild", wrapper="Connecticut Shade", length_mm=127, ring_gauge=50)
    cigar("last", 1, "travel", brand="Brand C", line="Corona")
    for score, drink in ((90, "espresso"), (80, "port")):
        manager.log_review(
            {
                "cigar_id": ids["full"], "score": score, "summary": SECRET, "started_at": "1987-06-05T20:00:00+00:00",
                "duration_min": 137, "pairing_drink": drink, "thirds": _tastes("mint"), "photo_ids": [ids["smoke"]] if score == 90 else [],
            }
        )
    manager.data["guests"]["g"] = {"id": "g", "name": f"{SECRET} guest", "created_at": "", "updated_at": "", "created_by": None}
    wishlist.add(manager, None, {"note": SECRET}, new_cigar={"brand": SECRET})
    return ids


@pytest.fixture
def page(hass: HomeAssistant, house) -> guest.GuestPage:
    return hass.data[guest.KEY]


@pytest.fixture
async def visitor(hass_client_no_auth, page):
    return await hass_client_no_auth()


async def _data(page, visitor, language: str = "en") -> dict[str, Any]:
    response = await visitor.get(f"{BASE}/{page.running()['code']}/data?language={language}")
    assert response.status == 200
    return await response.json()


def _keys(value: Any) -> set[str]:
    if isinstance(value, dict):
        return set(value) | set().union(*(_keys(v) for v in value.values()), set())
    if isinstance(value, list):
        return set().union(*(_keys(v) for v in value), set())
    return set()


# ----- the fixed list ------------------------------------------------------------------------


@pytest.mark.parametrize("show_score", [False, True])
async def test_the_answer_holds_only_the_fields_on_the_list(page, visitor, show_score: bool) -> None:
    await page.start({"show_score": show_score})
    data = await _data(page, visitor)
    assert set(data) == ANSWER
    assert len(data["entries"]) == 3
    for entry in data["entries"]:
        assert set(entry) == (ENTRY_WITH_SCORE if show_score else ENTRY), entry["name"]
        assert set(entry["fits"]) <= set(KINDS)
        assert all(isinstance(v, float) for v in entry["fits"].values())
        assert all(isinstance(v, str) for v in entry["goes_with"])
        if entry.get("published"):
            assert set(entry["published"]) == PUBLISHED
    for family in data["drinks"]:
        assert set(family) == DRINKS
        assert all(set(kind) == KIND for kind in family["kinds"])


async def test_a_new_field_on_a_cigar_does_not_reach_guests(house, page, visitor) -> None:
    house["manager"].data["cigars"][house["full"]]["bought_from"] = SECRET
    await page.start({"show_score": True})
    assert SECRET not in json.dumps(await _data(page, visitor))


@pytest.mark.parametrize("show_score", [False, True])
async def test_nothing_private_is_in_the_answer(house, page, visitor, show_score: bool) -> None:
    """By name, and by what the household typed in each of those places."""
    await page.start({"show_score": show_score})
    data = await _data(page, visitor)
    text = json.dumps(data)
    keys = _keys(data)
    for word in (
        "count", "quantity", "sticks", "stock", "price", "msrp", "currency", "store", "shop", "humidor", "shelf", "compartment",
        "location", "place", "date", "_on", "_at", "note", "summary", "review", "smoked", "flavor", "people", "user",
        "guest", "gift", "given", "wish", "suppl", "tag", "factory", "duration", "created", "updated",
    ):
        assert not [k for k in keys - {"country", *KINDS} if word in k.lower()], word
    assert SECRET.lower() not in text.lower()
    # Whose ids: the menu's cigars and their pictures, nobody else's.
    allowed = {house["full"], house["mild"], house["last"], house["band"]}
    # Random ids and the link's random code can hold any digits by chance, so the numbers are looked for in the rest.
    plain = text
    for random in (*allowed, data["link"]):
        plain = plain.replace(random, "")
    for number in (str(NUMBER), "1987", "137"):
        assert number not in plain, number
    every = {i for name, records in house["manager"].data.items() if isinstance(records, dict) for i in records if len(i) == 32}
    assert {i for i in every if i in text} == allowed
    if not show_score:
        assert "93" not in [str(v) for e in data["entries"] for v in e.values()] and "A magazine" not in text


async def test_the_answer_says_what_the_design_says(house, page, visitor) -> None:
    await page.start({"show_score": True})
    data = await _data(page, visitor)
    assert data["title"] == "Tonight's cigars"
    assert [e["name"] for e in data["entries"]] == ["brand a Connecticut", "Brand B Anniversary Toro", "Brand C Corona"]
    full = data["entries"][1]
    assert (full["brand"], full["cigar"], full["country"]) == ("Brand B", "Anniversary Toro", "Nicaragua")
    assert full["photo_id"] == house["band"]
    assert full["score"] == 85 and full["published"] == {"score": 93, "source": "A magazine", "year": 2020}
    assert full["minutes"] == 60  # by its size; the smoke of 137 minutes is nobody's business
    assert len(full["goes_with"]) == 3
    last = data["entries"][2]
    # Nothing known of it, so nothing said.
    assert (last["fits"], last["goes_with"], last["minutes"], last["score"], last["published"]) == ({}, [], None, None, None)
    assert "Kvällens cigarrer" == (await _data(page, visitor, "sv-FI"))["title"]
    assert "Tonight's cigars" == (await _data(page, visitor, "xx"))["title"]


# ----- pairing from the cigar's own facts --------------------------------------------------------


async def test_pairing_figures_never_come_from_reviews(house, page, visitor) -> None:
    """The panel's own guide goes by the flavors in the reviews; the guests' one must not."""
    manager = house["manager"]
    await page.start({})
    before = await _data(page, visitor)
    figures = {e["id"]: (e["fits"], e["goes_with"], e["minutes"]) for e in before["entries"]}
    own = pairing.suggest(manager.data, house["full"])
    for tag, drink in (("vanilla", "bourbon"), ("cream", "lager"), ("mint", "gin")) * 4:
        manager.log_review(
            {"cigar_id": house["full"], "score": 99, "thirds": _tastes(tag), "pairing_drink": drink, "duration_min": 20}
        )
    assert pairing.suggest(manager.data, house["full"]) != own, "reviews do change the household's own guide"
    after = await _data(page, visitor)
    assert {e["id"]: (e["fits"], e["goes_with"], e["minutes"]) for e in after["entries"]} == figures
    # And they are what the guide says of an unreviewed cigar with the same strength and wrapper.
    twin = {"strength": "full", "wrapper": "Maduro"}
    assert figures[house["full"]][0] == pairing.of_itself(twin)[1]


async def test_the_alcohol_setting_is_followed(house, page, visitor) -> None:
    await page.start({})
    with_alcohol = await _data(page, visitor)
    assert {k["id"] for f in with_alcohol["drinks"] for k in f["kinds"]} >= {"cognac", "espresso"}
    house["manager"].update_settings({"suggest_alcohol": False})
    data = await _data(page, visitor)
    offered = {k["id"] for f in data["drinks"] for k in f["kinds"]}
    for kinds in (offered, *(set(e["fits"]) for e in data["entries"])):
        assert not [k for k in kinds if KINDS[k].alcohol]
    assert offered and data["entries"][1]["goes_with"]


# ----- what is on the menu ---------------------------------------------------------------------


def _names(page) -> list[str]:
    return [e["cigar"] for e in page.product.view(page.running()["options"], "en")["entries"]]


async def test_a_cigar_drops_off_with_its_last_stick(house, page) -> None:
    await page.start({})
    assert "Corona" in _names(page)
    holding = next(h["id"] for h in house["manager"].data["holdings"].values() if h["humidor_id"] == house["travel"])
    house["manager"].log_review({"score": 80}, holding_id=holding)
    assert "Corona" not in _names(page)


async def test_the_picked_humidors_and_never_an_archived_one(house, page) -> None:
    manager = house["manager"]
    await page.start({"humidor_ids": [house["travel"]]})
    assert _names(page) == ["Corona"]
    await page.start({})
    assert len(_names(page)) == 3
    manager.data["humidors"][house["travel"]]["archived"] = True
    assert "Corona" not in _names(page)
    await page.start({"humidor_ids": [house["travel"]]})
    assert _names(page) == []


async def test_not_on_the_guest_menu(house, page, visitor) -> None:
    await page.start({})
    code = page.running()["code"]
    assert (await visitor.get(f"{BASE}/{code}/photo/{house['band']}")).status == 200
    house["manager"].update("cigars", house["full"], {"off_menu": True})
    assert "Anniversary Toro" not in _names(page)
    # Its picture goes with it.
    assert (await visitor.get(f"{BASE}/{code}/photo/{house['band']}")).status == 404


async def test_leave_out_cigars_with_few_sticks(house, page) -> None:
    await page.start({})
    assert page.running()["options"] == {"humidor_ids": None, "min_sticks": 1, "show_score": False}
    await page.start({"min_sticks": 2})
    assert _names(page) == ["Connecticut", "Anniversary Toro"]
    await page.start({"min_sticks": 3})
    assert _names(page) == ["Anniversary Toro"]


@pytest.mark.parametrize(
    ("options", "key"),
    [
        ({"humidor_ids": ["nope"]}, "no_humidor"),
        ({"humidor_ids": []}, "guest_no_humidors"),
        ({"min_sticks": 0}, "invalid_value"),
        ({"show_prices": True}, "invalid_value"),
    ],
)
async def test_choices_that_cant_be(hass, hass_ws_client, page, options, key) -> None:
    client = await hass_ws_client()
    await client.send_json_auto_id({"type": "vitola/guest_page/start", "options": options})
    reply = await client.receive_json()
    assert reply["error"]["translation_key"] == key
    assert page.running() is None


async def test_a_blind_tasting_is_not_in_the_score(house, page) -> None:
    manager = house["manager"]
    review = next(iter(manager.data["reviews"].values()))
    manager.data["reviews"]["blind"] = {**review, "id": "blind", "cigar_id": None, "blind": True, "score": 10}
    await page.start({"show_score": True})
    entries = page.product.view(page.running()["options"], "en")["entries"]
    assert [e["score"] for e in entries] == [None, 85, None]


# ----- pictures -----------------------------------------------------------------------------------


async def test_only_the_thumbnail_of_a_cigar_on_the_menu(house, page, visitor) -> None:
    manager = house["manager"]
    await page.start({})
    code = page.running()["code"]
    response = await visitor.get(f"{BASE}/{code}/photo/{house['band']}")
    body = await response.read()
    photo = manager.data["photos"][house["band"]]
    assert response.status == 200 and response.headers["Cache-Control"] == "no-store"
    assert body == (manager.photo_dir / photo["thumb"]).read_bytes()
    assert max(Image.open(io.BytesIO(body)).size) <= 480

    # Every other picture in the house, the cigar's second one too, and ways to ask for the full size.
    for photo_id in (house["extra"], house["box"], house["smoke"], "nope", photo["file"], photo["thumb"]):
        assert (await visitor.get(f"{BASE}/{code}/photo/{photo_id}")).status == 404, photo_id
    assert (await visitor.get(f"{BASE}/{code}/photo/{house['band']}/full")).status == 404
    # Home Assistant's own address for the same picture still wants a login.
    assert (await visitor.get(f"/api/vitola/photos/{house['band']}/thumb")).status == 401

    await page.start({"humidor_ids": [house["travel"]]})
    assert (await visitor.get(f"{BASE}/{page.running()['code']}/photo/{house['band']}")).status == 404
    await page.start({})
    code = page.running()["code"]
    await page.end()
    assert (await visitor.get(f"{BASE}/{code}/photo/{house['band']}")).status == 404


async def test_a_picture_that_is_gone_is_a_404(house, page, visitor) -> None:
    manager = house["manager"]
    await page.start({})
    code = page.running()["code"]
    photo = manager.data["photos"][house["band"]]
    (manager.photo_dir / photo["thumb"]).unlink()
    assert (await visitor.get(f"{BASE}/{code}/photo/{house['band']}")).status == 404
    photo["thumb"] = "../../configuration.yaml"
    assert (await visitor.get(f"{BASE}/{code}/photo/{house['band']}")).status == 404
    del manager.data["photos"][house["band"]]
    assert page.product.view(page.running()["options"], "en")["entries"][1]["photo_id"] is None


# ----- the card, the store, export and restore ------------------------------------------------------


async def test_the_card_gets_the_same_menu_without_a_page(hass, hass_ws_client, page) -> None:
    client = await hass_ws_client()
    await client.send_json_auto_id({"type": "vitola/guest_page/view", "options": {"min_sticks": 2}, "language": "de"})
    view = (await client.receive_json())["result"]
    assert set(view) == ANSWER - {"link"}
    assert [e["cigar"] for e in view["entries"]] == ["Connecticut", "Anniversary Toro"]
    assert view["title"] == "Die Zigarren des Abends"
    assert page.running() is None


async def test_the_storage_step(hass: HomeAssistant, hass_storage) -> None:
    from pytest_homeassistant_custom_component.common import MockConfigEntry

    hass_storage[STORAGE_KEY] = {
        "version": 1, "minor_version": 4, "key": STORAGE_KEY,
        "data": {"cigars": {"c": {"id": "c", "brand": "Brand A"}}, "settings": {}},
    }
    entry = MockConfigEntry(domain=DOMAIN, title="Vitola", data={})
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    data = entry.runtime_data.store.data
    assert data["cigars"]["c"]["off_menu"] is False
    assert data["guest_page"] is None
    assert hass_storage[STORAGE_KEY]["minor_version"] == 5
    assert entry.runtime_data.manager.settings["guest_remote"] is False


async def test_the_export_carries_off_menu_but_no_page(house, page) -> None:
    manager = house["manager"]
    manager.update("cigars", house["last"], {"off_menu": True})
    await page.start({})
    snap = export.snapshot(manager, "1")
    assert {c["id"]: c["off_menu"] for c in snap["data"]["cigars"]}[house["last"]] is True
    assert "guest_page" not in snap["data"] and page.running()["code"] not in json.dumps(snap)
    for table in (export.stock_csv(manager), export.journal_csv(manager)):
        assert page.running()["code"].encode() not in table


def test_the_list_of_facts_is_the_one_tested_here() -> None:
    assert set(guest_menu.FACTS) <= ENTRY
