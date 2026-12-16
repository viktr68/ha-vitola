"""Fill from link (SPEC §8): read one product page's public metadata, on the user's click.

Rules this module keeps:
- One GET of the page the user gave, only when they press the button. No
  links followed (redirects aside, at most 3), nothing crawled, no retries.
- Only public addresses: every connection (the first and each redirect) is
  checked after DNS, so a link can't reach the user's own network.
- http/https on ports 80/443 only, 10 s, 2 MB of page (15 MB for an image),
  no cookies, no proxy, a plain user agent.
- Only public metadata is read: <title>, Open Graph, schema.org Product
  JSON-LD. The result is a set of suggestions; nothing is saved here.
"""

from __future__ import annotations

from dataclasses import asdict, dataclass
from html.parser import HTMLParser
import ipaddress
import json
import re
import socket
from typing import Any
from urllib.parse import urljoin, urlparse

import aiohttp
from aiohttp.abc import AbstractResolver, ResolveResult
from aiohttp.resolver import ThreadedResolver

from . import myhumidor
from .manager import VitolaManager, store_domain

USER_AGENT = "Vitola (Home Assistant)"
TIMEOUT = aiohttp.ClientTimeout(total=10)
MAX_PAGE = 2 * 1024 * 1024
MAX_IMAGE = 15 * 1024 * 1024
MAX_REDIRECTS = 3
_PORTS = {"http": 80, "https": 443}


class LinkError(Exception):
    """The page could not be read; the message is shown as is."""


# ----- fetching, public addresses only -----------------------------------------------


def is_public(address: str) -> bool:
    try:
        ip = ipaddress.ip_address(address.split("%", 1)[0])
    except ValueError:
        return False
    if isinstance(ip, ipaddress.IPv6Address) and ip.ipv4_mapped:
        ip = ip.ipv4_mapped
    return ip.is_global and not ip.is_multicast


class PublicResolver(AbstractResolver):
    """Resolves names like aiohttp does, then drops every non-public address."""

    def __init__(self) -> None:
        self._inner = ThreadedResolver()

    async def resolve(self, host: str, port: int = 0, family: socket.AddressFamily = socket.AF_INET) -> list[ResolveResult]:
        results = await self._inner.resolve(host, port, family)
        public = [r for r in results if is_public(r["host"])]
        if not public:
            raise LinkError("That link points to a private or local address; Vitola only reads public web pages.")
        return public

    async def close(self) -> None:
        await self._inner.close()


def check_url(url: str) -> str:
    parsed = urlparse(url.strip())
    if parsed.scheme not in _PORTS or not parsed.hostname:
        raise LinkError("Use a web link starting with http:// or https://")
    if parsed.port not in (None, _PORTS[parsed.scheme]):
        raise LinkError("Vitola only reads pages on the normal web ports")
    if parsed.username or parsed.password:
        raise LinkError("Links with a user name or password are not read")
    # An IP written in the link is checked here; names are checked at connect time.
    host = parsed.hostname.strip("[]")
    try:
        ipaddress.ip_address(host)
    except ValueError:
        if host.lower() == "localhost" or host.lower().endswith((".local", ".localhost", ".internal", ".home.arpa", ".lan")):
            raise LinkError("That link points to a local address; Vitola only reads public web pages.") from None
    else:
        if not is_public(host):
            raise LinkError("That link points to a private or local address; Vitola only reads public web pages.")
    return parsed.geturl()


async def fetch(url: str, *, accept: str, max_bytes: int, kinds: tuple[str, ...]) -> tuple[str, bytes, str]:
    """GET one URL safely. Returns (final url, body, content type)."""
    connector = aiohttp.TCPConnector(resolver=PublicResolver(), force_close=True)
    async with aiohttp.ClientSession(
        connector=connector,
        cookie_jar=aiohttp.DummyCookieJar(),
        timeout=TIMEOUT,
        trust_env=False,
        headers={"User-Agent": USER_AGENT, "Accept": accept, "Accept-Language": "en"},
    ) as session:
        current = check_url(url)
        for _ in range(MAX_REDIRECTS + 1):
            try:
                async with session.get(current, allow_redirects=False) as resp:
                    if resp.status in (301, 302, 303, 307, 308) and resp.headers.get("Location"):
                        current = check_url(urljoin(current, resp.headers["Location"]))
                        continue
                    if resp.status in (401, 403, 429) or resp.status == 503:
                        raise LinkError("The store didn't let Vitola read that page. Fill it in by hand.")
                    if resp.status >= 400:
                        raise LinkError(f"The page answered with error {resp.status}.")
                    ctype = resp.headers.get("Content-Type", "").split(";")[0].strip().lower()
                    if not ctype.startswith(kinds):
                        raise LinkError("That link is not a web page." if kinds[0] == "text/html" else "That is not a picture.")
                    body = bytearray()
                    async for chunk in resp.content.iter_chunked(64 * 1024):
                        body += chunk
                        if len(body) > max_bytes:
                            if kinds[0] == "text/html":
                                break  # the metadata is near the top; keep what we have
                            raise LinkError("The picture is too large.")
                    return str(resp.url), bytes(body[:max_bytes]), ctype
            except LinkError:
                raise
            except (aiohttp.ClientError, TimeoutError, OSError) as err:
                if isinstance(err.__cause__, LinkError):
                    raise err.__cause__ from None
                if isinstance(err, aiohttp.ClientConnectorError) and isinstance(err.os_error, LinkError):
                    raise err.os_error from None
                raise LinkError("Couldn't reach that page.") from err
        raise LinkError("The link redirects too many times.")


# ----- reading the page ----------------------------------------------------------------


class _MetaParser(HTMLParser):
    """Collects <title>, <meta> and JSON-LD; stops at </head> unless JSON-LD follows."""

    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.title = ""
        self.meta: dict[str, str] = {}
        self.ld: list[str] = []
        self._in_title = False
        self._in_ld = False
        self._buf: list[str] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        a = {k.lower(): (v or "") for k, v in attrs}
        if tag == "title":
            self._in_title = True
        elif tag == "meta":
            key = (a.get("property") or a.get("name") or a.get("itemprop") or "").lower()
            if key and a.get("content") and key not in self.meta:
                self.meta[key] = a["content"].strip()
        elif tag == "script" and a.get("type", "").lower() == "application/ld+json":
            self._in_ld = True
            self._buf = []

    def handle_endtag(self, tag: str) -> None:
        if tag == "title":
            self._in_title = False
        elif tag == "script" and self._in_ld:
            self._in_ld = False
            self.ld.append("".join(self._buf))

    def handle_data(self, data: str) -> None:
        if self._in_title and not self.title:
            self.title = data.strip()
        elif self._in_ld:
            self._buf.append(data)


def _products(node: Any) -> list[dict[str, Any]]:
    """Every schema.org Product in a JSON-LD document."""
    found: list[dict[str, Any]] = []
    if isinstance(node, list):
        for item in node:
            found += _products(item)
    elif isinstance(node, dict):
        kind = node.get("@type")
        kinds = kind if isinstance(kind, list) else [kind]
        if any(str(k).lower() in ("product", "productgroup") for k in kinds):
            found.append(node)
        for key in ("@graph", "mainEntity", "itemListElement", "item"):
            if key in node:
                found += _products(node[key])
    return found


def _text(value: Any) -> str:
    if isinstance(value, dict):
        value = value.get("name") or value.get("@value") or ""
    if isinstance(value, list):
        value = value[0] if value else ""
    return re.sub(r"\s+", " ", str(value or "")).strip()


def _image(value: Any) -> str:
    if isinstance(value, list):
        value = value[0] if value else ""
    if isinstance(value, dict):
        value = value.get("url") or value.get("contentUrl") or ""
    return str(value or "").strip()


def _price(value: Any) -> float | None:
    text = str(value if value is not None else "").strip()
    if not text:
        return None
    text = re.sub(r"[^\d.,]", "", text)
    if "," in text and "." in text:
        text = text.replace(",", "") if text.rfind(".") > text.rfind(",") else text.replace(".", "").replace(",", ".")
    elif "," in text:
        text = text.replace(",", ".") if len(text.rsplit(",", 1)[1]) == 2 else text.replace(",", "")
    try:
        number = float(text)
    except ValueError:
        return None
    return round(number, 2) if number >= 0 else None


def _offer(product: dict[str, Any]) -> tuple[float | None, str | None]:
    offers = product.get("offers")
    if isinstance(offers, list):
        offers = offers[0] if offers else None
    if not isinstance(offers, dict):
        return None, None
    price = offers.get("price", offers.get("lowPrice"))
    spec = offers.get("priceSpecification")
    if price is None and isinstance(spec, dict):
        price = spec.get("price")
    currency = offers.get("priceCurrency") or (spec.get("priceCurrency") if isinstance(spec, dict) else None)
    return _price(price), (str(currency).upper()[:3] if currency else None)


@dataclass
class PageFacts:
    url: str
    domain: str | None
    site_name: str
    title: str
    product_name: str
    brand: str
    sku: str
    price: float | None
    currency: str | None
    image_url: str


def read_page(url: str, html: bytes) -> PageFacts:
    """Pull public product metadata out of a page. Pure; runs anywhere."""
    parser = _MetaParser()
    try:
        parser.feed(html.decode("utf-8", errors="replace"))
        parser.close()
    except AssertionError:  # malformed markup; use what was read so far
        pass
    meta = parser.meta
    product: dict[str, Any] = {}
    for raw in parser.ld:
        try:
            doc = json.loads(raw.strip().rstrip(";"))
        except ValueError:
            continue
        products = _products(doc)
        if products:
            product = products[0]
            break

    price, currency = _offer(product)
    if price is None:
        price = _price(meta.get("product:price:amount") or meta.get("og:price:amount"))
    currency = currency or (meta.get("product:price:currency") or meta.get("og:price:currency") or "").upper()[:3] or None
    image = _image(product.get("image")) or meta.get("og:image", "")
    return PageFacts(
        url=url,
        domain=store_domain(url),
        site_name=meta.get("og:site_name", ""),
        title=parser.title,
        product_name=_text(product.get("name")) or meta.get("og:title", "") or parser.title,
        brand=_text(product.get("brand")) or meta.get("product:brand", ""),
        sku=_text(product.get("sku")),
        price=price,
        currency=currency,
        image_url=urljoin(url, image) if image else "",
    )


# ----- turning facts into suggestions ---------------------------------------------------

_PACK = re.compile(
    r"\b(?:(box|pack|bundle|tin|case|cabinet|sampler)\s+of\s+(\d{1,3})|(\d{1,3})\s*[- ]?(?:pack|pk|count|ct|cigars|sticks)\b|(single)\b)",
    re.I,
)
_PACKAGING = {"box": "box", "cabinet": "box", "case": "box", "pack": "pack", "bundle": "pack", "tin": "pack", "sampler": "sampler"}


def _clean_name(name: str, site: str, domain: str | None) -> str:
    """Drop the store's name from a page title: 'X | Store' -> 'X'."""
    marks = [myhumidor.name_key(m) for m in (site, (domain or "").split(".")[0]) if m]
    for sep in (" | ", " – ", " — ", " - ", " :: "):
        if sep in name:
            head, _, tail = name.rpartition(sep)
            tail_key = myhumidor.name_key(tail).replace(" ", "")
            if any(m and m.replace(" ", "") in tail_key for m in marks):
                return head.strip()
    return name.strip()


def suggestions(manager: VitolaManager, facts: PageFacts) -> dict[str, Any]:
    """What the form may fill, as suggestions. Existing records are only matched, never changed."""
    name = _clean_name(facts.product_name, facts.site_name, facts.domain)
    pack = _PACK.search(name)
    packaging, pack_size = None, None
    if pack:
        if pack.group(4):
            packaging, pack_size = "single", 1
        elif pack.group(1):
            packaging, pack_size = _PACKAGING[pack.group(1).lower()], int(pack.group(2))
        else:
            packaging, pack_size = "pack", int(pack.group(3))
        if packaging == "pack" and pack_size and pack_size >= 10 and "box" in name.lower():
            packaging = "box"
    bare = _PACK.sub(" ", name)
    bare = re.sub(r"[\(\[]\s*[\)\]]", " ", bare)
    bare = " ".join(bare.split()).strip(" -–,|")

    size = myhumidor.shape_of(bare)
    shape = size["shape"] if size["shape"] not in (None, "other") else None
    # The name without the size, for brand and line.
    for_name = myhumidor._SIZE.sub(" ", bare)  # noqa: SLF001
    for_name = " ".join(for_name.split()).strip(" -–,|")

    known_brands = sorted({c["brand"] for c in manager.data["cigars"].values()})
    if facts.brand and myhumidor.name_key(for_name).startswith(myhumidor.name_key(facts.brand)):
        brand, line = facts.brand, " ".join(for_name.split()[len(facts.brand.split()):])
    elif facts.brand:
        brand, line = facts.brand, for_name
    else:
        brand, line = myhumidor.split_name(for_name, known_brands)
    if shape:
        # The shape goes in its own field, not in the line.
        line = re.sub(rf"\b{shape.replace('_', '[ _]')}\b", " ", line, flags=re.I)
        line = " ".join(line.split()).strip(" -–,")

    # Match an existing cigar: the longest label whose words all appear in the name.
    key = f" {myhumidor.name_key(for_name)} "
    match, best = None, 0
    for cigar in manager.data["cigars"].values():
        label = myhumidor.name_key(manager.cigar_label(cigar["id"]))
        if label and f" {label} " in key and len(label) > best:
            match, best = cigar["id"], len(label)

    store = next(
        (s["id"] for s in manager.data["stores"].values()
         if facts.domain and (store_domain(s.get("website")) == facts.domain or s.get("website") == facts.domain)),
        None,
    )
    return {
        "facts": asdict(facts),
        "name": bare,
        "store_id": store,
        "store_name": facts.site_name or facts.domain or "",
        "cigar_id": match,
        "cigar": {
            "brand": brand,
            "line": line,
            "shape": shape,
            "length_mm": size["length_mm"],
            "ring_gauge": size["ring_gauge"],
        },
        "packaging": packaging,
        "pack_size": pack_size,
        "price": facts.price,
        "currency": facts.currency,
        "image_url": facts.image_url,
    }


async def async_read_link(manager: VitolaManager, url: str) -> dict[str, Any]:
    final, body, _ = await fetch(
        url, accept="text/html,application/xhtml+xml;q=0.9,*/*;q=0.1", max_bytes=MAX_PAGE, kinds=("text/html", "application/xhtml")
    )
    facts = await manager.hass.async_add_executor_job(read_page, final, body)
    if not (facts.product_name or facts.price is not None or facts.image_url):
        raise LinkError("That page has nothing Vitola can read. Fill it in by hand.")
    return suggestions(manager, facts)


async def async_fetch_image(url: str) -> bytes:
    _, body, _ = await fetch(url, accept="image/*", max_bytes=MAX_IMAGE, kinds=("image/",))
    return body
