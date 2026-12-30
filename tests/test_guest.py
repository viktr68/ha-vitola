"""The guest page's shared part (SPEC §13.6): the only thing Vitola serves without a login.

One test or more for each thing it promises. It knows nothing about cigars, so neither does this
file: what the page shows is in test_guest_menu.py.
"""

from __future__ import annotations

from datetime import timedelta
import json
import logging
from pathlib import Path
from typing import Any
from unittest.mock import patch

import pytest
from pytest_homeassistant_custom_component.common import async_capture_events, async_fire_time_changed

from homeassistant.const import MATCH_ALL
from homeassistant.core import HomeAssistant
from homeassistant.core_config import async_process_ha_core_config
from homeassistant.util import dt as dt_util

from custom_components.vitola import export, guest
from custom_components.vitola.const import DOMAIN, STORAGE_KEY

BASE = f"/api/{DOMAIN}"
WRONG = "A" * 22  # as long as a real code


async def _call(client, command: str, **msg) -> dict[str, Any]:
    await client.send_json_auto_id({"type": f"{DOMAIN}/{command}", **msg})
    while True:
        reply = await client.receive_json()
        if reply["type"] == "result":
            return reply


@pytest.fixture
def page(hass: HomeAssistant, loaded_entry) -> guest.GuestPage:
    return hass.data[guest.KEY]


@pytest.fixture
async def visitor(hass_client_no_auth, page):
    """A browser that is not signed in."""
    return await hass_client_no_auth()


@pytest.fixture
async def member(hass: HomeAssistant, hass_ws_client, page):
    """A household member who is not an admin."""
    user = await hass.auth.async_create_user("Member")
    refresh = await hass.auth.async_create_refresh_token(user, "https://example.com/app")
    return user, await hass_ws_client(hass, hass.auth.async_create_access_token(refresh))


def _code(page: guest.GuestPage) -> str:
    return page.running()["code"]


async def _answer(client, path: str, method: str = "get") -> tuple[int, str, dict[str, str]]:
    response = await getattr(client, method)(path)
    headers = {k: v for k, v in response.headers.items() if k not in ("Date",)}
    return response.status, await response.text(), headers


def _addresses(code: str) -> list[tuple[str, str]]:
    return [
        ("get", f"{BASE}/guest/{code}"),
        ("get", f"{BASE}/guest/{code}/data"),
        ("get", f"{BASE}/guest/{code}/photo/abc"),
        ("get", f"{BASE}/tv"),
        ("post", f"{BASE}/tv/code"),
        ("get", f"{BASE}/tv/code/{code}"),
    ]


# ----- off, wrong and ended ----------------------------------------------------------------


async def test_nothing_is_served_while_no_page_runs(page, visitor) -> None:
    """Never started, and again after End: a 404 everywhere, the same as an address that isn't there."""
    # What Home Assistant itself says about an address nobody registered.
    status, text, _ = await _answer(visitor, "/api/no_such_thing")
    for method, path in _addresses(WRONG):
        assert (await _answer(visitor, path, method))[:2] == (status, text) == (404, "404: Not Found"), path

    await page.start({})
    code = _code(page)
    secret = (await (await visitor.post(f"{BASE}/tv/code")).json())["secret"]
    await page.end()
    for method, path in [*_addresses(code), ("get", f"{BASE}/tv/code/{secret}")]:
        assert (await _answer(visitor, path, method))[:2] == (404, text), path


async def test_nothing_is_served_when_the_integration_is_not_loaded(
    hass: HomeAssistant, loaded_entry, page, visitor
) -> None:
    await page.start({})
    code = _code(page)
    assert await hass.config_entries.async_unload(loaded_entry.entry_id)
    for method, path in _addresses(code):
        assert (await _answer(visitor, path, method))[0] == 404, path


async def test_wrong_ended_and_never_started_codes_get_the_same_answer(page, visitor) -> None:
    never = await _answer(visitor, f"{BASE}/guest/{WRONG}")
    await page.start({})
    ended = _code(page)
    await page.start({})  # a new link; the old one is dead
    for code in (WRONG, ended, "x", "é", "A" * 500):
        for tail in ("", "/data", "/photo/abc"):
            assert await _answer(visitor, f"{BASE}/guest/{code}{tail}") == never, (code, tail)
    assert (await _answer(visitor, f"{BASE}/guest/{_code(page)}"))[0] == 200


async def test_codes_are_compared_in_constant_time(page, visitor) -> None:
    """Every code goes through compare_digest, whether or not a page runs."""
    with patch.object(guest.hmac, "compare_digest", wraps=guest.hmac.compare_digest) as compare:
        await page.start({})
        await _answer(visitor, f"{BASE}/guest/{WRONG}")
        assert compare.call_args.args == (WRONG.encode(), _code(page).encode())
        await _answer(visitor, f"{BASE}/guest/{_code(page)}/data")
        assert compare.call_count == 2


async def test_the_code_has_128_random_bits_and_is_new_each_time(page) -> None:
    codes = set()
    for _ in range(20):
        await page.start({})
        codes.add(_code(page))
    assert len(codes) == 20
    assert guest.CODE_BYTES * 8 == 128
    assert all(len(c) == 22 and c.replace("-", "").replace("_", "").isalnum() for c in codes)


# ----- the end -----------------------------------------------------------------------------


@pytest.mark.parametrize("hours", guest.HOURS)
async def test_it_ends_after_the_chosen_time(hass: HomeAssistant, page, visitor, freezer, hours: int) -> None:
    await page.start({}, hours=hours)
    path = f"{BASE}/guest/{_code(page)}"
    freezer.tick(timedelta(hours=hours, seconds=-1))
    async_fire_time_changed(hass)
    await hass.async_block_till_done()
    assert (await _answer(visitor, path))[0] == 200
    freezer.tick(timedelta(seconds=1))
    # The end time decides, before any timer has run.
    assert (await _answer(visitor, path))[0] == 404
    async_fire_time_changed(hass)
    await hass.async_block_till_done()
    assert page.product.load() is None


async def test_twelve_hours_unless_changed_and_no_other_lengths(hass, hass_ws_client, page, freezer) -> None:
    client = await hass_ws_client()
    reply = await _call(client, "guest_page/start")
    started, ends = (dt_util.parse_datetime(reply["result"][k]) for k in ("started_at", "ends_at"))
    assert ends - started == timedelta(hours=12)
    for hours in (0, 1, 25, 10000):
        reply = await _call(client, "guest_page/start", hours=hours)
        assert reply["error"]["translation_key"] == "guest_hours"


async def test_a_restart_neither_ends_it_early_nor_keeps_it_alive(
    hass: HomeAssistant, hass_storage, loaded_entry, page, visitor, freezer
) -> None:
    await page.start({}, hours=3)
    code = _code(page)
    # On disk at once: a power cut a moment later loses neither the start nor the end.
    assert hass_storage[STORAGE_KEY]["data"]["guest_page"]["code"] == code

    freezer.tick(timedelta(hours=2, minutes=59))
    assert await hass.config_entries.async_reload(loaded_entry.entry_id)
    assert hass.data[guest.KEY] is not page
    assert (await _answer(visitor, f"{BASE}/guest/{code}/data"))[0] == 200
    # The new run's own timer ends it, at the minute it was to end.
    freezer.tick(timedelta(minutes=1))
    async_fire_time_changed(hass)
    await hass.async_block_till_done()
    assert (await _answer(visitor, f"{BASE}/guest/{code}/data"))[0] == 404
    assert hass_storage[STORAGE_KEY]["data"]["guest_page"] is None


async def test_one_that_ran_out_while_home_assistant_was_off_is_gone(
    hass: HomeAssistant, hass_storage, loaded_entry, page, visitor, freezer
) -> None:
    await page.start({}, hours=3)
    code = _code(page)
    assert await hass.config_entries.async_unload(loaded_entry.entry_id)
    freezer.tick(timedelta(hours=5))
    assert await hass.config_entries.async_setup(loaded_entry.entry_id)
    assert (await _answer(visitor, f"{BASE}/guest/{code}"))[0] == 404
    assert hass_storage[STORAGE_KEY]["data"]["guest_page"] is None


async def test_end_is_on_disk_at_once(hass_storage, page) -> None:
    await page.start({})
    await page.end()
    assert hass_storage[STORAGE_KEY]["data"]["guest_page"] is None


@pytest.mark.parametrize(
    "change",
    [{"ends_at": None}, {"ends_at": "soon"}, {"ends_at": "2999-01-01T00:00:00"}, {"code": ""}, {"code": None}, {"code": "short"}],
)
async def test_a_damaged_record_is_not_a_running_page(page, visitor, change) -> None:
    await page.start({})
    page.product.load().update(change)
    assert page.running() is None
    assert (await _answer(visitor, f"{BASE}/tv"))[0] == 404


# ----- who may start, end and allow -----------------------------------------------------------


async def test_a_read_only_user_cant_start_end_or_let_a_tv_in(hass, loaded_entry, page, member) -> None:
    user, client = member
    loaded_entry.runtime_data.manager.update_settings({"read_only_users": [user.id]})
    for command, fields in (("start", {}), ("end", {}), ("let_in", {"short": "123456"})):
        reply = await _call(client, f"guest_page/{command}", **fields)
        assert reply["error"]["code"] == "unauthorized", command
        assert reply["error"]["translation_key"] == "read_only", command
    assert page.running() is None
    await page.start({})
    assert not (await _call(client, "guest_page/end"))["success"]
    assert page.running() is not None
    assert (await _call(client, "guest_page/status"))["result"]["running"]


async def test_a_member_who_may_edit_starts_and_ends_it(page, member) -> None:
    user, client = member
    assert (await _call(client, "guest_page/start", hours=6))["result"]["running"]
    assert page.running()["started_by"] == user.id
    assert not (await _call(client, "guest_page/end"))["result"]["running"]
    assert page.product.load() is None


async def test_only_an_admin_allows_the_remote_address(hass, hass_ws_client, page, member) -> None:
    await async_process_ha_core_config(
        hass, {"internal_url": "http://home.local:8123", "external_url": "https://home.example.com"}
    )
    _, client = member
    reply = await _call(client, "settings", values={"guest_remote": True})
    assert reply["error"]["translation_key"] == "admins_only"
    reply = await _call(client, "guest_page/start", remote=True)
    assert reply["error"]["translation_key"] == "guest_remote_off"
    assert page.running() is None

    admin = await hass_ws_client()
    assert (await _call(admin, "settings", values={"guest_remote": True}))["success"]
    # From then on anyone who may start a page may choose it; it is still not the default.
    assert not (await _call(client, "guest_page/start"))["result"]["remote"]
    assert page.links()["link"].startswith("http://home.local:8123/api/")
    assert (await _call(client, "guest_page/start", remote=True))["result"]["remote"]
    assert page.links()["link"].startswith("https://home.example.com/api/")
    assert page.links()["tv"] == f"https://home.example.com{BASE}/tv"


async def test_remote_needs_an_address(hass, loaded_entry, page) -> None:
    loaded_entry.runtime_data.manager.update_settings({"guest_remote": True})
    with pytest.raises(guest.GuestError, match="guest_no_remote"):
        await page.start({}, remote=True)


async def test_a_local_page_does_not_answer_from_outside(hass, loaded_entry, page, visitor) -> None:
    """Whatever address was used to get here: the local one is the default, so outside is a 404."""
    await async_process_ha_core_config(hass, {"external_url": "https://home.example.com"})
    loaded_entry.runtime_data.manager.update_settings({"guest_remote": True})
    await page.start({})
    outside = patch.object(guest, "_at_home", return_value=False)
    cloud = patch.object(guest, "is_cloud_connection", return_value=True)
    for away in (outside, cloud):
        with away:
            for method, path in _addresses(_code(page)):
                assert (await _answer(visitor, path, method))[0] == 404, path
    await page.start({}, remote=True)
    with outside:
        assert (await _answer(visitor, f"{BASE}/guest/{_code(page)}"))[0] == 200
        # An admin who takes it back takes it from the page that is running, too.
        loaded_entry.runtime_data.manager.update_settings({"guest_remote": False})
        assert (await _answer(visitor, f"{BASE}/guest/{_code(page)}"))[0] == 404


@pytest.mark.parametrize(
    ("address", "home"),
    [
        ("192.168.1.20", True), ("10.0.0.5", True), ("127.0.0.1", True), ("fd12::5", True), ("fe80::1", True),
        ("2001:db9:1:1::5", True), ("2001:db9:1:2::5", True), ("2001:db9:2:1::5", False),
        ("93.184.216.34", False), ("100.70.1.1", False), ("", False), (None, False), ("nonsense", False),
    ],
)
async def test_what_counts_as_at_home(hass, address, home) -> None:
    adapters = [{"ipv6": [{"address": "2001:db9:1:1::2", "network_prefix": 64}, {"address": "fe80::2%eth0", "network_prefix": 64}], "ipv4": []}]
    with (
        patch.object(guest.network, "async_get_loaded_adapters", return_value=adapters),
        patch.object(guest.IPv6Address, "is_global", True),
    ):
        assert guest._at_home(hass, address) is home  # noqa: SLF001


# ----- the code stays in the store and the link ------------------------------------------------


async def test_the_code_is_in_no_state_event_log_or_export(
    hass: HomeAssistant, hass_client, hass_ws_client, loaded_entry, page, visitor, caplog: pytest.LogCaptureFixture
) -> None:
    """With every logger at its most talkative, Home Assistant's own included."""
    caplog.set_level(logging.DEBUG)
    for name in ("homeassistant.helpers.http", "homeassistant.components.websocket_api.http.connection", "aiohttp.access"):
        caplog.set_level(logging.DEBUG, logger=name)
    # The tests' stand-in for the disk logs what it writes; Home Assistant's own store doesn't.
    logging.getLogger("pytest_homeassistant_custom_component.common").setLevel(logging.INFO)
    events = async_capture_events(hass, MATCH_ALL)
    manager = loaded_entry.runtime_data.manager
    heard: list[Any] = []
    manager.async_add_listener(heard.append)
    manager.async_add_event_listener(lambda *args: heard.append(args))
    client = await hass_ws_client()
    hass.bus.async_fire("canary")  # so an empty list can't pass for a quiet one

    replies = [await _call(client, "guest_page/start")]
    code = _code(page)
    links = await (await (await hass_client()).get(f"{BASE}/guest_link")).json()
    assert links["link"].endswith(f"/guest/{code}") and links["large"].endswith(f"{code}?view=large")
    for tail in ("", "/data", "/photo/abc"):
        await _answer(visitor, f"{BASE}/guest/{code}{tail}")
    # Home Assistant refuses this one itself, and warns with the address in it.
    assert (await _answer(visitor, f"{BASE}/guest/{code}/photo/..%2F..%2Fsecrets.yaml"))[0] == 400
    screen = await (await visitor.post(f"{BASE}/tv/code")).json()
    replies += [await _call(client, "guest_page/let_in", short=screen["short"])]
    assert code in (await (await visitor.get(f"{BASE}/tv/code/{screen['secret']}")).json())["address"]
    replies += [await _call(client, c) for c in ("guest_page/status", "data", "info", "guest_page/view")]
    snapshot = export.snapshot(manager, "1")
    states = [s.as_dict() for s in hass.states.async_all()]
    replies += [await _call(client, "guest_page/end")]
    await hass.async_block_till_done()

    assert all(r["success"] for r in replies)
    assert "guest_page/start" in caplog.text, "the websocket's debug log is on"
    assert "GET /api/vitola/guest/…/data" in caplog.text, "and the web server's"
    assert states and events and heard
    for what, seen in {
        "log": caplog.text,
        "states": states,
        "events": [e.as_dict() for e in events],
        "listeners": heard,
        "websocket": replies,
        "export": snapshot,
    }.items():
        assert code not in (seen if isinstance(seen, str) else json.dumps(seen, default=str)), what
    assert screen["secret"] not in caplog.text
    assert "guest_page" not in snapshot["data"]


async def test_the_link_needs_a_login(hass_client, page, visitor) -> None:
    await page.start({})
    assert (await visitor.get(f"{BASE}/guest_link")).status == 401
    signed_in = await hass_client()
    assert (await signed_in.get(f"{BASE}/guest_link")).status == 200
    await page.end()
    assert (await signed_in.get(f"{BASE}/guest_link")).status == 404


# ----- a TV's short code ----------------------------------------------------------------------


async def _screen(visitor) -> dict[str, Any]:
    response = await visitor.post(f"{BASE}/tv/code")
    assert response.status == 200
    return await response.json()


async def test_a_tv_gets_the_page_when_the_host_types_its_code(hass_ws_client, page, visitor) -> None:
    await page.start({})
    assert (await _answer(visitor, f"{BASE}/tv"))[0] == 200
    screen = await _screen(visitor)
    ask = f"{BASE}/tv/code/{screen['secret']}"
    # Nothing until then, however often it asks.
    for _ in range(3):
        assert await (await visitor.get(ask)).json() == {"waiting": True}
    # The short code is not a way in by itself.
    assert (await _answer(visitor, f"{BASE}/tv/code/{screen['short']}"))[0] == 404
    assert (await _answer(visitor, f"{BASE}/guest/{screen['short']}"))[0] == 404

    host = await hass_ws_client()
    typed = f"{screen['short'][:3]} {screen['short'][3:]}"
    assert (await _call(host, "guest_page/let_in", short=typed))["success"]
    # It works once, for the host and for the TV.
    reply = await _call(host, "guest_page/let_in", short=typed)
    assert reply["error"]["translation_key"] == "guest_no_screen"
    answer = await (await visitor.get(ask)).json()
    assert answer == {"waiting": False, "address": f"{BASE}/guest/{_code(page)}?view=large"}
    assert (await _answer(visitor, answer["address"]))[0] == 200
    assert (await _answer(visitor, ask))[0] == 404


async def test_a_short_code_runs_out_after_ten_minutes(page, visitor, freezer) -> None:
    await page.start({})
    first, second = await _screen(visitor), await _screen(visitor)
    freezer.tick(timedelta(minutes=9, seconds=59))
    page.let_in(first["short"])
    freezer.tick(timedelta(seconds=1))
    with pytest.raises(guest.GuestError, match="guest_no_screen"):
        page.let_in(second["short"])
    for screen in (first, second):
        assert (await _answer(visitor, f"{BASE}/tv/code/{screen['secret']}"))[0] == 404


async def test_a_wrong_short_code_lets_nobody_in(page, visitor) -> None:
    await page.start({})
    screen = await _screen(visitor)
    wrong = "000000" if screen["short"] != "000000" else "111111"
    for typed in (wrong, "", "abc", screen["short"][:5]):
        with pytest.raises(guest.GuestError, match="guest_no_screen"):
            page.let_in(typed)
    assert await (await visitor.get(f"{BASE}/tv/code/{screen['secret']}")).json() == {"waiting": True}


async def test_a_new_page_forgets_the_waiting_tvs(page, visitor) -> None:
    await page.start({})
    screen = await _screen(visitor)
    page.let_in(screen["short"])
    await page.start({})
    assert (await _answer(visitor, f"{BASE}/tv/code/{screen['secret']}"))[0] == 404
    await page.end()
    with pytest.raises(guest.GuestError, match="guest_not_running"):
        page.let_in(screen["short"])


async def test_one_device_cant_fill_the_waiting_list(page) -> None:
    await page.start({})
    screens = [page.new_screen("192.168.1.9") for _ in range(guest.TVS_WAITING + 5)]
    # Its oldest codes go; the TV in the next room still gets one.
    assert page.ask(screens[0]["secret"]) is None
    assert page.ask(screens[-1]["secret"]) == {"waiting": True}
    assert page.new_screen("192.168.1.10") is not None
    for n in range(guest.TVS_WAITING):
        page.new_screen(f"10.0.0.{n}")
    assert page.new_screen("10.0.1.1") is None


# ----- limits, headers and the page -------------------------------------------------------------


async def test_requests_are_limited_per_address(page, visitor) -> None:
    await page.start({})
    right, wrong = f"{BASE}/guest/{_code(page)}/data", f"{BASE}/guest/{WRONG}/data"
    with patch.dict(guest.LIMITS, {"page": 5}):
        assert [(await _answer(visitor, wrong))[0] for _ in range(5)] == [404] * 5
        # Over the limit a right code and a wrong one get the same answer again.
        assert await _answer(visitor, right) == await _answer(visitor, wrong)
        assert (await _answer(visitor, right))[0] == 429
        # Someone else is not held up, and a minute later nobody is.
        with patch.object(guest, "_address", return_value="192.168.1.77"):
            assert (await _answer(visitor, right))[0] == 200
        with patch.object(guest.time, "monotonic", return_value=guest.time.monotonic() + 61):
            assert (await _answer(visitor, right))[0] == 200


async def test_one_ipv6_device_is_one_address() -> None:
    class Request:
        def __init__(self, remote: str | None) -> None:
            self.remote = remote

    same = {guest._address(Request(a)) for a in ("2001:db8:1:1::1", "2001:db8:1:1:ffff::2")}  # noqa: SLF001
    assert same == {"2001:db8:1:1::/64"}
    assert guest._address(Request("192.168.1.2")) == "192.168.1.2"  # noqa: SLF001
    assert guest._address(Request(None)) == ""  # noqa: SLF001


async def test_the_limits_leave_room_for_a_party() -> None:
    """Twenty phones behind one address, asking every 15 seconds and opening the page again now and then."""
    assert guest.LIMITS["page"] >= 20 * 4 * 2


async def test_nothing_is_cached_indexed_or_told_to_others(page, visitor) -> None:
    await page.start({})
    code = _code(page)
    for path in (f"/guest/{code}", f"/guest/{code}/data", f"/guest/{WRONG}", "/tv"):
        _, _, headers = await _answer(visitor, f"{BASE}{path}")
        assert headers["Cache-Control"] == "no-store", path
        assert headers["Referrer-Policy"] == "no-referrer", path
        assert "noindex" in headers["X-Robots-Tag"], path
        assert "Set-Cookie" not in headers and "Access-Control-Allow-Origin" not in headers, path


async def test_the_page_can_load_nothing_from_outside(page, visitor) -> None:
    await page.start({})
    pages = [await _answer(visitor, f"{BASE}{path}") for path in (f"/guest/{_code(page)}", "/tv")]
    nonces = set()
    for _, text, headers in pages:
        policy = dict(part.strip().split(" ", 1) for part in headers["Content-Security-Policy"].split(";"))
        assert policy["default-src"] == "'none'"
        assert policy["connect-src"] == "'self'" and policy["img-src"] == "'self' data:"
        assert "http" not in headers["Content-Security-Policy"] and "unsafe" not in headers["Content-Security-Policy"]
        nonce = policy["script-src"].removeprefix("'nonce-").removesuffix("'")
        assert policy["style-src"] == policy["script-src"]
        nonces.add(nonce)
        # One script, the page's own, and it holds nothing that would end it early.
        assert text.count("<script") == 1 and text.count("</script") == 1
        assert f'<script nonce="{nonce}">' in text
    assert len(nonces) == 2
    # The code is in the address and nowhere on the page the server sends.
    assert _code(page) not in pages[0][1]


async def test_guests_can_only_look(page, visitor) -> None:
    await page.start({})
    before = json.dumps(page.product.manager.data, default=str)
    for method in ("post", "put", "delete", "patch"):
        for tail in ("", "/data", "/photo/abc"):
            assert (await _answer(visitor, f"{BASE}/guest/{_code(page)}{tail}", method))[0] == 405
    await _answer(visitor, f"{BASE}/guest/{_code(page)}/data?language=../../etc/passwd")
    assert json.dumps(page.product.manager.data, default=str) == before


def test_the_shared_files_know_nothing_of_the_product() -> None:
    """Another integration copies them as they are (SPEC §13.6, "Order of building")."""
    folder = Path(guest.__file__).parent
    for name in ("guest.py", "websocket_guest.py"):
        text = (folder / name).read_text(encoding="utf-8").lower()
        for word in ("cigar", "vitola", "humidor", "stick", "smoke"):
            assert word not in text, (name, word)
