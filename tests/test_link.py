"""Fill from link (SPEC §8): page reading, suggestions, and the public-address guard."""

from __future__ import annotations

import io
from pathlib import Path
from unittest.mock import patch

from aiohttp import web
from aiohttp.test_utils import TestServer
from PIL import Image
import pytest

from homeassistant.core import HomeAssistant

from custom_components.vitola import linkreader
from custom_components.vitola.linkreader import LinkError, check_url, is_public, read_page

PAGE = b"""<!doctype html><html><head>
<title>Padron 1964 Anniversary Maduro Torpedo 6 x 52 - Box of 20 | Example Cigars</title>
<meta property="og:site_name" content="Example Cigars">
<meta property="og:image" content="/img/p.jpg">
<script type="application/ld+json">
{"@context": "https://schema.org", "@graph": [
  {"@type": "WebPage", "name": "ignored"},
  {"@type": "Product", "name": "Padron 1964 Anniversary Maduro Torpedo 6 x 52 - Box of 20",
   "brand": {"@type": "Brand", "name": "Padron"}, "sku": "P64T",
   "offers": {"@type": "Offer", "price": "389.95", "priceCurrency": "usd"}}
]}
</script></head><body><p>Lots of page</p></body></html>"""

OG_ONLY = """<html><head><title>Ignored</title>
<meta property="og:title" content="My Father Le Bijou 1922 Petit Robusto (5 Pack)">
<meta property="product:price:amount" content="1.234,50">
<meta property="product:price:currency" content="sek">
</head></html>""".encode()


def test_read_page_json_ld() -> None:
    facts = read_page("https://www.example-cigars.com/p/1", PAGE)
    assert facts.domain == "example-cigars.com"
    assert facts.brand == "Padron" and facts.sku == "P64T"
    assert (facts.price, facts.currency) == (389.95, "USD")
    assert facts.image_url == "https://www.example-cigars.com/img/p.jpg"


def test_read_page_open_graph_only() -> None:
    facts = read_page("https://shop.example.se/x", OG_ONLY)
    assert facts.product_name == "My Father Le Bijou 1922 Petit Robusto (5 Pack)"
    assert (facts.price, facts.currency) == (1234.5, "SEK")


def test_read_page_survives_junk() -> None:
    facts = read_page("https://x.example/", b"<html><script type='application/ld+json'>{broken</script>")
    assert facts.product_name == "" and facts.price is None


@pytest.fixture
def manager(loaded_entry, tmp_path: Path):
    manager = loaded_entry.runtime_data.manager
    manager.photo_dir = tmp_path / "photos"
    return manager


async def test_suggestions(hass: HomeAssistant, manager) -> None:
    mine = manager.create("cigars", {"brand": "Padrón", "line": "1964 Anniversary Maduro"})
    store = manager.create("stores", {"name": "Example", "website": "example-cigars.com"})
    s = linkreader.suggestions(manager, read_page("https://www.example-cigars.com/p/1", PAGE))
    # The store's name is dropped from the title; pack and size are read.
    assert s["name"] == "Padron 1964 Anniversary Maduro Torpedo 6 x 52"
    assert (s["packaging"], s["pack_size"]) == ("box", 20)
    # Accents don't stop a match with the cigar already in Vitola.
    assert s["cigar_id"] == mine["id"]
    assert s["store_id"] == store["id"]
    assert s["cigar"] == {"brand": "Padron", "line": "1964 Anniversary Maduro", "shape": "torpedo",
                          "length_mm": 152, "ring_gauge": 52}

    s = linkreader.suggestions(manager, read_page("https://shop.example.se/x", OG_ONLY))
    assert s["cigar_id"] is None and s["store_id"] is None
    assert (s["packaging"], s["pack_size"]) == ("pack", 5)
    assert s["cigar"]["brand"] == "My Father"
    assert s["cigar"]["shape"] == "robusto"
    # Matching only suggests: the existing cigar is unchanged.
    assert manager.data["cigars"][mine["id"]]["line"] == "1964 Anniversary Maduro"


@pytest.mark.parametrize(
    "url",
    [
        "http://localhost/x",
        "http://127.0.0.1/x",
        "http://192.168.1.10/p",
        "http://10.0.0.1/",
        "http://[::1]/",
        "http://169.254.169.254/latest/meta-data",
        "http://printer.local/",
        "http://example.com:8123/",
        "ftp://example.com/x",
        "https://user:pw@example.com/",
        "javascript:alert(1)",
    ],
)
def test_check_url_refuses_local_and_odd_links(url: str) -> None:
    with pytest.raises(LinkError):
        check_url(url)


def test_is_public() -> None:
    assert is_public("93.184.216.34")
    assert not is_public("192.168.0.2")
    assert not is_public("::ffff:10.0.0.1")
    assert not is_public("fd00::1")
    assert not is_public("100.64.0.1")  # carrier-grade NAT


async def test_resolver_drops_private_answers() -> None:
    resolver = linkreader.PublicResolver()

    async def fake(host, port=0, family=0):
        return [{"hostname": host, "host": "10.1.2.3", "port": port, "family": family, "proto": 0, "flags": 0}]

    with patch.object(resolver._inner, "resolve", fake), pytest.raises(LinkError):  # noqa: SLF001
        await resolver.resolve("rebind.example", 443)
    await resolver.close()


# ----- over the websocket, against a local test server ------------------------------------


async def _call(client, **msg):
    await client.send_json_auto_id(msg)
    while True:
        reply = await client.receive_json()
        if reply["type"] == "result":
            return reply


def _jpeg() -> bytes:
    out = io.BytesIO()
    Image.new("RGB", (40, 30), (90, 50, 20)).save(out, "JPEG")
    return out.getvalue()


@pytest.fixture
async def shop():
    async def page(_):
        return web.Response(body=PAGE, content_type="text/html")

    async def moved(_):
        raise web.HTTPFound("/p")

    async def blocked(_):
        return web.Response(status=403, text="no bots")

    async def image(_):
        return web.Response(body=_jpeg(), content_type="image/jpeg")

    async def pdf(_):
        return web.Response(body=b"%PDF", content_type="application/pdf")

    app = web.Application()
    app.router.add_get("/p", page)
    app.router.add_get("/moved", moved)
    app.router.add_get("/blocked", blocked)
    app.router.add_get("/img/p.jpg", image)
    app.router.add_get("/doc", pdf)
    server = TestServer(app, host="127.0.0.1")
    await server.start_server()
    yield server
    await server.close()


async def test_read_link_refuses_this_machine(hass: HomeAssistant, hass_ws_client, manager, shop) -> None:
    """The guard is on by default: a page on 127.0.0.1 is never fetched."""
    client = await hass_ws_client(hass)
    reply = await _call(client, type="vitola/read_link", url=f"http://127.0.0.1:{shop.port}/p")
    assert not reply["success"]
    assert reply["error"]["code"] == "link"


async def test_read_link_and_picture(hass: HomeAssistant, hass_ws_client, manager, shop) -> None:
    """With the guard and port rule relaxed for the local test server, the whole flow works."""
    base = f"http://127.0.0.1:{shop.port}"
    client = await hass_ws_client(hass)
    with (
        patch.object(linkreader, "is_public", return_value=True),
        patch.dict(linkreader._PORTS, {"http": shop.port}),  # noqa: SLF001
    ):
        reply = await _call(client, type="vitola/read_link", url=f"{base}/moved")
        assert reply["success"], reply
        found = reply["result"]
        assert found["price"] == 389.95 and found["pack_size"] == 20
        assert found["image_url"] == f"{base}/img/p.jpg"
        assert not manager.data["cigars"] and not manager.data["stores"]  # nothing saved

        reply = await _call(client, type="vitola/read_link", url=f"{base}/blocked")
        assert not reply["success"] and "didn't let" in reply["error"]["message"]
        reply = await _call(client, type="vitola/read_link", url=f"{base}/doc")
        assert not reply["success"] and "not a web page" in reply["error"]["message"]

        reply = await _call(client, type="vitola/link_image", url=found["image_url"])
        assert reply["success"], reply
        photo = reply["result"]
        assert photo["kind"] == "cigar" and photo["parent_id"] is None
        assert (manager.photo_dir / photo["file"]).is_file()
        reply = await _call(client, type="vitola/link_image", url=f"{base}/p")
        assert not reply["success"] and "not a picture" in reply["error"]["message"]


async def test_names_resolving_to_this_network_are_refused(hass: HomeAssistant, hass_ws_client, manager, shop) -> None:
    """A public-looking name that resolves to a local address is refused at connect time."""
    real = linkreader.ThreadedResolver.resolve

    async def to_local(self, host, port=0, family=0):
        if host == "shop.example":
            return [{"hostname": host, "host": "127.0.0.1", "port": port, "family": 2, "proto": 0, "flags": 0}]
        return await real(self, host, port, family)

    client = await hass_ws_client(hass)
    with (
        patch.dict(linkreader._PORTS, {"http": shop.port}),  # noqa: SLF001
        patch.object(linkreader.ThreadedResolver, "resolve", to_local),
    ):
        reply = await _call(client, type="vitola/read_link", url=f"http://shop.example:{shop.port}/p")
        assert not reply["success"]
        assert "private or local" in reply["error"]["message"], reply
        # And an address written in the link is refused before connecting.
        reply = await _call(client, type="vitola/read_link", url=f"http://127.0.0.1:{shop.port}/p")
        assert "private or local" in reply["error"]["message"], reply
