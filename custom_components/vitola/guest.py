"""The guest page: a page people without a login can open while a user lets them (SPEC §13.6).

This is the shared part, the same file in every integration that has a guest page: the code in
the link, start, end and running out, the TV's short code, the limits, the headers and the page
itself. It knows nothing of what the page shows. That comes from the `Product`, and all this
file assumes of an entry is its `id`, `name` and `photo_id`; one may carry `unavailable`.

It is the only thing here that answers without a login, so:
- Everything is off, a plain 404, until a user starts a page, and again once it has ended.
- A wrong code, an ended one and one that never was get the same answer, compared in constant time.
- The code goes nowhere but the store and the link: not in an entity, an event, a log line or an
  export. Hence `GuestView.register` (Home Assistant's own notes every path in its debug log),
  `_HideCode` (so does the web server, when someone turns its log on) and `GuestLinkView` (whatever
  goes over the websocket can be logged too).
"""

from __future__ import annotations

from collections.abc import Awaitable, Callable
from dataclasses import dataclass
from datetime import datetime, timedelta
import hmac
from http import HTTPStatus
from ipaddress import IPv6Address, ip_address, ip_network
import logging
from pathlib import Path
import re
import secrets
import time
from typing import Any, Protocol

from aiohttp import web

from homeassistant.components import network
from homeassistant.components.http import KEY_HASS, HomeAssistantView
from homeassistant.core import CALLBACK_TYPE, HomeAssistant, callback
from homeassistant.helpers.event import async_track_point_in_utc_time
from homeassistant.helpers.network import NoURLAvailableError, get_url, is_cloud_connection
from homeassistant.util import dt as dt_util
from homeassistant.util.hass_dict import HassKey
from homeassistant.util.network import is_local

from .const import DOMAIN, NAME

GUEST_URL = f"/api/{DOMAIN}/guest/{{code}}"
TV_URL = f"/api/{DOMAIN}/tv"
LINK_URL = f"/api/{DOMAIN}/guest_link"
LARGE = "?view=large"

HOURS = (3, 6, 12, 24)
DEFAULT_HOURS = 12
CODE_BYTES = 16  # 128 bits

TV_LIFE = timedelta(minutes=10)
TV_DIGITS = 6
TVS_PER_ADDRESS = 3
TVS_WAITING = 30

# Requests a minute from one address, by what is asked for. Generous, since a whole party can share
# one address: each open page asks four times a minute, and fetches its pictures once.
LIMITS = {"page": 300, "photo": 1500, "tv": 120}
LIMIT_SECONDS = 60
LIMIT_ADDRESSES = 1000

BUNDLE = Path(__file__).parent / "frontend" / f"{DOMAIN}-guest.js"

HEADERS = {
    "Cache-Control": "no-store",
    "Referrer-Policy": "no-referrer",
    "X-Content-Type-Options": "nosniff",
    "X-Robots-Tag": "noindex, nofollow",
}


class GuestError(Exception):
    """A refusal, as the key of an error text and its placeholders."""

    def __init__(self, key: str, /, **params: Any) -> None:
        super().__init__(key)
        self.key = key
        self.params = params


class Product(Protocol):
    """What the integration supplies."""

    @property
    def remote_allowed(self) -> bool:
        """An admin allows a page that can be opened from outside the home."""

    def load(self) -> dict[str, Any] | None:
        """The stored record; None when no page is running."""

    async def save(self, record: dict[str, Any] | None) -> None:
        """Store it, on disk before returning, and tell the panel."""

    def options(self, values: dict[str, Any]) -> dict[str, Any]:
        """The product's own choices, checked. GuestError when one can't be."""

    def view(self, options: dict[str, Any], language: str | None) -> dict[str, Any]:
        """What a guest sees: a `title`, the `entries`, and the product's own fields."""

    def photo(self, options: dict[str, Any], photo_id: str) -> Path | None:
        """A small picture of an entry in the view, else None."""

    def refuse(self, connection: Any, msg_id: int, err: GuestError) -> None:
        """Send the error over the websocket, in the integration's own way."""


@dataclass
class _Screen:
    """A TV showing a short code, waiting to be let in."""

    short: str
    address: str
    until: datetime
    let_in: bool = False


class _Limiter:
    """Counts requests per address in steps of a minute."""

    def __init__(self) -> None:
        self._since = 0.0
        self._counts: dict[tuple[str, str], int] = {}

    def allows(self, kind: str, address: str) -> bool:
        now = time.monotonic()
        if now - self._since >= LIMIT_SECONDS:
            self._since = now
            self._counts.clear()
        key = (kind, address)
        if key not in self._counts and len(self._counts) >= LIMIT_ADDRESSES * len(LIMITS):
            return False
        self._counts[key] = self._counts.get(key, 0) + 1
        return self._counts[key] <= LIMITS[kind]


class GuestPage:
    """The one guest page of this integration: running or not."""

    def __init__(self, hass: HomeAssistant, product: Product) -> None:
        self.hass = hass
        self.product = product
        self.limiter = _Limiter()
        self.script = ""
        self._screens: dict[str, _Screen] = {}  # by the secret each TV holds
        self._unsub_timer: CALLBACK_TYPE | None = None
        # Compared with while nothing runs, so that takes as long as a wrong code does.
        self._nothing = secrets.token_urlsafe(CODE_BYTES)

    async def async_start(self) -> CALLBACK_TYPE:
        """Answer from now on; returns the function that stops it."""
        self.script = await self.hass.async_add_executor_job(BUNDLE.read_text, "utf-8")
        if self.product.load() is not None and self.running() is None:
            await self.product.save(None)  # it ran out while Home Assistant was off
        self._schedule()
        self.hass.data[KEY] = self

        @callback
        def stop() -> None:
            self.hass.data.pop(KEY, None)
            self._cancel()

        return stop

    # ----- running ---------------------------------------------------------------------

    def running(self) -> dict[str, Any] | None:
        """The record while the page lives. The end time decides, not the timer."""
        record = self.product.load()
        if not isinstance(record, dict) or not isinstance(record.get("code"), str) or len(record["code"]) < CODE_BYTES:
            return None
        ends_at = dt_util.parse_datetime(str(record.get("ends_at")))
        if ends_at is None or ends_at.tzinfo is None or dt_util.utcnow() >= ends_at:
            return None
        return record

    async def start(
        self, options: dict[str, Any], *, hours: int = DEFAULT_HOURS, remote: bool = False, user_id: str | None = None
    ) -> None:
        """Start a page. One that is running ends: its link is dead."""
        if hours not in HOURS:
            raise GuestError("guest_hours")
        if remote and not self.product.remote_allowed:
            raise GuestError("guest_remote_off")
        if remote and self._base(remote=True) is None:
            raise GuestError("guest_no_remote")
        now = dt_util.utcnow()
        record = {
            "code": secrets.token_urlsafe(CODE_BYTES),
            "options": self.product.options(options),
            "remote": remote,
            "started_at": now.isoformat(),
            "started_by": user_id,
            "ends_at": (now + timedelta(hours=hours)).isoformat(),
        }
        self._screens.clear()
        await self.product.save(record)
        self._schedule()

    async def end(self) -> None:
        self._screens.clear()
        self._cancel()
        if self.product.load() is not None:
            await self.product.save(None)

    @callback
    def _cancel(self) -> None:
        if self._unsub_timer:
            self._unsub_timer()
            self._unsub_timer = None

    @callback
    def _schedule(self) -> None:
        self._cancel()
        if record := self.running():
            self._unsub_timer = async_track_point_in_utc_time(
                self.hass, self._time_is_up, dt_util.parse_datetime(record["ends_at"])
            )

    async def _time_is_up(self, _now: datetime) -> None:
        self._unsub_timer = None
        if self.running() is None:
            await self.end()
        else:
            self._schedule()

    # ----- for the panel ----------------------------------------------------------------

    def status(self) -> dict[str, Any]:
        """All but the code, which only `links` gives."""
        record = self.running()
        return {
            "running": record is not None,
            "options": record["options"] if record else None,
            "remote": bool(record and record.get("remote")),
            "started_at": record["started_at"] if record else None,
            "ends_at": record["ends_at"] if record else None,
            "hours": list(HOURS),
            "default_hours": DEFAULT_HOURS,
            "remote_allowed": self.product.remote_allowed,
            "remote_address": self._base(remote=True) is not None,
        }

    def links(self) -> dict[str, str | None] | None:
        """The link, the large view's, and the address a TV opens; None when nothing runs. Without
        an address in Home Assistant they are paths, and the panel puts its own in front."""
        if (record := self.running()) is None:
            return None
        base = self._base(remote=bool(record.get("remote"))) or ""
        link = base + GUEST_URL.format(code=record["code"])
        return {"link": link, "large": link + LARGE, "tv": base + TV_URL}

    def _base(self, *, remote: bool) -> str | None:
        try:
            return get_url(self.hass, allow_internal=not remote, allow_external=remote, prefer_external=remote)
        except NoURLAvailableError:
            return None

    # ----- who may see it --------------------------------------------------------------

    def open_to(self, request: web.Request, code: str) -> dict[str, Any] | None:
        """The record when this request's code is the live one and it may come from where it does."""
        record = self.running()
        expected = record["code"] if record else self._nothing
        same = hmac.compare_digest(code.encode("utf-8", "replace"), expected.encode())
        return record if same and record is not None and self.reachable(record, request) else None

    def reachable(self, record: dict[str, Any], request: web.Request) -> bool:
        """A page on the local address answers only at home, whatever address was used to reach it."""
        if record.get("remote") and self.product.remote_allowed:
            return True
        return not is_cloud_connection(self.hass) and _at_home(self.hass, request.remote)

    # ----- a TV's short code -------------------------------------------------------------

    def _waiting(self) -> dict[str, _Screen]:
        now = dt_util.utcnow()
        self._screens = {secret: s for secret, s in self._screens.items() if now < s.until}
        return self._screens

    def new_screen(self, address: str) -> dict[str, Any] | None:
        """A short code for a TV, and the secret it asks with; None when too many are waiting."""
        waiting = self._waiting()
        mine = [secret for secret, s in waiting.items() if s.address == address]
        for secret in mine[: max(0, len(mine) - TVS_PER_ADDRESS + 1)]:
            del waiting[secret]
        if len(waiting) >= TVS_WAITING:
            return None
        taken = {s.short for s in waiting.values()}
        while (short := f"{secrets.randbelow(10**TV_DIGITS):0{TV_DIGITS}}") in taken:
            pass
        secret = secrets.token_urlsafe(CODE_BYTES)
        waiting[secret] = _Screen(short, address, dt_util.utcnow() + TV_LIFE)
        return {"short": short, "secret": secret}

    def let_in(self, short: str) -> None:
        """The host typed a TV's short code."""
        if self.running() is None:
            raise GuestError("guest_not_running")
        digits = "".join(c for c in short if c.isdecimal())
        for screen in self._waiting().values():
            if screen.short == digits and not screen.let_in:
                screen.let_in = True
                return
        raise GuestError("guest_no_screen")

    def ask(self, secret: str) -> dict[str, Any] | None:
        """Whether the TV is let in: once, with the page's address. None when its code is over."""
        record, screen = self.running(), self._waiting().get(secret)
        if record is None or screen is None:
            return None
        if not screen.let_in:
            return {"waiting": True}
        del self._screens[secret]
        return {"waiting": False, "address": GUEST_URL.format(code=record["code"]) + LARGE}


KEY: HassKey[GuestPage] = HassKey(f"{DOMAIN}_guest_page")


def _address(request: web.Request) -> str:
    """Who is asking, for the limits. One device can use any address in its IPv6 network."""
    try:
        address = ip_address(request.remote or "")
    except ValueError:
        return ""
    if isinstance(address, IPv6Address) and address.ipv4_mapped is None:
        return str(ip_network((address, 64), strict=False))
    return str(address)


@callback
def _at_home(hass: HomeAssistant, remote: str | None) -> bool:
    """A private address, or an IPv6 one from the home's own network (those are public)."""
    try:
        address = ip_address(remote or "")
    except ValueError:
        return False
    if is_local(address):
        return True
    if not isinstance(address, IPv6Address):
        return False
    return any(
        address in ip_network((ip["address"].split("%")[0], 56), strict=False)
        for adapter in network.async_get_loaded_adapters(hass)
        for ip in adapter["ipv6"]
        if ip_address(ip["address"].split("%")[0]).is_global
    )


# ----- the addresses ---------------------------------------------------------------------


def _not_found() -> web.Response:
    """The one answer for everything that isn't there, word for word aiohttp's own."""
    return web.Response(status=HTTPStatus.NOT_FOUND, text="404: Not Found", headers=HEADERS)


def _json(data: dict[str, Any]) -> web.Response:
    return HomeAssistantView.json(data, headers=HEADERS)


def _page(guest: GuestPage, kind: str) -> web.Response:
    """The page, whole: its script is in it, and it may load nothing but its own data and pictures."""
    nonce = secrets.token_urlsafe(CODE_BYTES)
    html = (
        f'<!doctype html><html lang="en" data-page="{kind}"><head><meta charset="utf-8">'
        '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">'
        '<meta name="robots" content="noindex, nofollow"><meta name="referrer" content="no-referrer">'
        f'<link rel="icon" href="data:,"><title>{NAME}</title></head><body>'
        f'<script nonce="{nonce}">{guest.script}</script></body></html>'
    )
    policy = (
        f"default-src 'none'; script-src 'nonce-{nonce}'; style-src 'nonce-{nonce}'; img-src 'self' data:; "
        "connect-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'"
    )
    response = web.Response(
        text=html, content_type="text/html", headers=HEADERS | {"Content-Security-Policy": policy}
    )
    response.enable_compression()
    return response


type _Answer = Callable[[GuestPage, web.Request], Awaitable[web.StreamResponse]]


class GuestView(HomeAssistantView):
    """An address that answers without a login, and only while a page runs."""

    requires_auth = False
    limit = "page"
    method = "GET"

    def __init__(self, url: str, name: str, answer: _Answer, *, limit: str = "page", method: str = "GET") -> None:
        self.url = url
        self.name = f"api:{DOMAIN}:{name}"
        self.answer = answer
        self.limit = limit
        self.method = method

    def register(self, hass: HomeAssistant, app: web.Application, router: web.UrlDispatcher) -> None:
        """Not through Home Assistant's own wrapper, whose debug log would hold the code."""
        router.add_route(self.method, self.url, self.handle)

    async def handle(self, request: web.Request) -> web.StreamResponse:
        guest = request.app[KEY_HASS].data.get(KEY)
        if guest is None or guest.running() is None:
            return _not_found()
        # Before the code is looked at, so running into the limit says nothing about it.
        if not guest.limiter.allows(self.limit, _address(request)):
            return web.Response(status=HTTPStatus.TOO_MANY_REQUESTS, headers=HEADERS | {"Retry-After": str(LIMIT_SECONDS)})
        return await self.answer(guest, request)


async def _guest_page(guest: GuestPage, request: web.Request) -> web.StreamResponse:
    if guest.open_to(request, request.match_info["code"]) is None:
        return _not_found()
    return _page(guest, "guest")


async def _guest_data(guest: GuestPage, request: web.Request) -> web.StreamResponse:
    if (record := guest.open_to(request, request.match_info["code"])) is None:
        return _not_found()
    view = guest.product.view(record["options"], request.query.get("language", "")[:35] or None)
    return _json({**view, "link": guest.links()["link"]})


async def _guest_photo(guest: GuestPage, request: web.Request) -> web.StreamResponse:
    if (record := guest.open_to(request, request.match_info["code"])) is None:
        return _not_found()
    path = guest.product.photo(record["options"], request.match_info["photo_id"])
    if path is None or not await guest.hass.async_add_executor_job(path.is_file):
        return _not_found()
    return web.FileResponse(path, headers=HEADERS)


async def _tv_page(guest: GuestPage, request: web.Request) -> web.StreamResponse:
    return _page(guest, "tv") if guest.reachable(guest.running(), request) else _not_found()


async def _tv_code(guest: GuestPage, request: web.Request) -> web.StreamResponse:
    if not guest.reachable(guest.running(), request):
        return _not_found()
    if (screen := guest.new_screen(_address(request))) is None:
        return web.Response(status=HTTPStatus.TOO_MANY_REQUESTS, headers=HEADERS)
    return _json(screen)


async def _tv_ask(guest: GuestPage, request: web.Request) -> web.StreamResponse:
    if not guest.reachable(guest.running(), request):
        return _not_found()
    answer = guest.ask(request.match_info["secret"])
    return _not_found() if answer is None else _json(answer)


class GuestLinkView(HomeAssistantView):
    """The link, for the panel. Asked for here because Home Assistant can log what the websocket sends."""

    url = LINK_URL
    name = f"api:{DOMAIN}:guest_link"
    requires_auth = True

    async def get(self, request: web.Request) -> web.Response:
        guest = request.app[KEY_HASS].data.get(KEY)
        links = guest.links() if guest else None
        return _not_found() if links is None else _json(links)


class _HideCode(logging.Filter):
    """Takes the codes out of what logs addresses before a request gets here: the web server, whose
    log Home Assistant keeps off, and Home Assistant's own warnings and debug lines."""

    loggers = ("aiohttp.access", *(f"homeassistant.components.http.{n}" for n in ("auth", "ban", "security_filter")))

    _codes = re.compile(rf"(/api/{DOMAIN}/(?:guest|tv/code)/)[^/?\s\"]+")

    def filter(self, record: logging.LogRecord) -> bool:
        text = record.getMessage()
        if (hidden := self._codes.sub(r"\1…", text)) != text:
            record.msg, record.args = hidden, ()
        return True


@callback
def async_register_views(hass: HomeAssistant) -> None:
    """Once per Home Assistant run; there is no way to take an address away again."""
    for name in _HideCode.loggers:
        logging.getLogger(name).addFilter(_HideCode())
    for view in (
        GuestView(GUEST_URL, "guest", _guest_page),
        GuestView(f"{GUEST_URL}/data", "guest:data", _guest_data),
        GuestView(f"{GUEST_URL}/photo/{{photo_id}}", "guest:photo", _guest_photo, limit="photo"),
        GuestView(TV_URL, "tv", _tv_page, limit="tv"),
        GuestView(f"{TV_URL}/code", "tv:code", _tv_code, limit="tv", method="POST"),
        GuestView(f"{TV_URL}/code/{{secret}}", "tv:ask", _tv_ask, limit="tv"),
        GuestLinkView(),
    ):
        hass.http.register_view(view)
