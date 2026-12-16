"""Journal over the websocket, the log_review action, and photo upload/serving."""

from __future__ import annotations

from io import BytesIO
from pathlib import Path

from aiohttp import FormData
from PIL import Image
import pytest

from homeassistant.core import HomeAssistant
from homeassistant.exceptions import ServiceValidationError

from custom_components.vitola.const import DOMAIN


async def _call(client, **msg):
    """Send a command and return its result, skipping subscription events."""
    await client.send_json_auto_id(msg)
    while True:
        reply = await client.receive_json()
        if reply["type"] == "result":
            return reply


@pytest.fixture
def stock(loaded_entry, tmp_path: Path):
    manager = loaded_entry.runtime_data.manager
    manager.photo_dir = tmp_path
    humidor = manager.create("humidors", {"name": "Cabinet"})
    cigar = manager.create("cigars", {"brand": "Padrón", "line": "1926"})
    manager.add_purchase(
        {"cigar_id": cigar["id"], "quantity": 2}, [{"humidor_id": humidor["id"], "quantity": 2}]
    )
    return manager, cigar["id"], next(iter(manager.data["holdings"]))


async def test_log_review_over_websocket(hass: HomeAssistant, hass_ws_client, stock) -> None:
    manager, cigar_id, holding_id = stock
    place = next(p for p in manager.data["places"].values() if p["setting"] == "indoor")
    manager.update("places", place["id"], {"temperature_entity": "sensor.lounge"})
    hass.states.async_set("sensor.lounge", "22", {"unit_of_measurement": "°C"})
    client = await hass_ws_client(hass)

    # The form previews conditions for "now", then saves.
    reply = await _call(client, type="vitola/conditions", place_id=place["id"])
    assert reply["result"]["temperature"]["value"] == 22

    reply = await _call(
        client,
        type="vitola/log_review",
        review={"place_id": place["id"], "score": 93, "summary": "Cocoa bomb"},
        holding_id=holding_id,
    )
    assert reply["success"], reply
    review = reply["result"]
    assert review["conditions"]["temperature"]["source"] == "sensor.lounge"
    assert manager.cigar_stock(cigar_id) == 1

    reply = await _call(
        client,
        type="vitola/update",
        record_type="review",
        record_id=review["id"],
        values={"favorite": True},
    )
    assert reply["result"]["favorite"] is True

    reply = await _call(client, type="vitola/settings", values={"score_scale": "10"})
    assert reply["result"]["score_scale"] == "10"

    data = (await _call(client, type="vitola/data"))["result"]
    assert len(data["reviews"]) == 1
    assert data["settings"]["score_scale"] == "10"
    assert "cedar" in data["flavor_wheel"]["earth"]

    reply = await _call(client, type="vitola/delete", record_type="place", record_id=place["id"])
    assert reply["error"]["code"] == "in_use"


async def test_log_review_action(hass: HomeAssistant, stock) -> None:
    manager, cigar_id, _ = stock
    manager.update_settings({"score_scale": "5"})
    result = await hass.services.async_call(
        DOMAIN,
        "log_review",
        {"cigar_id": cigar_id, "from_stock": True, "score": 4.5, "would_buy_again": "yes"},
        blocking=True,
        return_response=True,
    )
    assert result["cigar"] == "Padrón 1926"
    assert result["score"] == 4.5
    review = manager.data["reviews"][result["review_id"]]
    assert review["score"] == 90  # stored on 0-100
    assert manager.cigar_stock(cigar_id) == 1

    # Not from stock: the count stays.
    await hass.services.async_call(
        DOMAIN, "log_review", {"cigar_id": cigar_id}, blocking=True, return_response=True
    )
    assert manager.cigar_stock(cigar_id) == 1

    with pytest.raises(ServiceValidationError, match="between 0 and 5"):
        await hass.services.async_call(
            DOMAIN, "log_review", {"cigar_id": cigar_id, "score": 9}, blocking=True,
            return_response=True,
        )


def _jpeg_with_gps(size=(3000, 2000)) -> bytes:
    image = Image.new("RGB", size, (120, 80, 40))
    exif = Image.Exif()
    exif[0x0110] = "Test camera"
    exif.get_ifd(0x8769)[36867] = "2026:12:01 21:30:00"
    exif.get_ifd(0x8825)[2] = (59.0, 20.0, 0.0)  # GPSLatitude
    out = BytesIO()
    image.save(out, "JPEG", exif=exif)
    return out.getvalue()


async def test_photo_upload_and_serve(
    hass: HomeAssistant, hass_client, hass_client_no_auth, hass_ws_client, stock, tmp_path: Path
) -> None:
    manager, cigar_id, _ = stock
    await hass.config.async_set_time_zone("Europe/Stockholm")
    client = await hass_client()

    form = FormData()
    form.add_field("file", _jpeg_with_gps(), filename="IMG_1.jpg", content_type="image/jpeg")
    form.add_field("kind", "smoke")
    resp = await client.post("/api/vitola/photos", data=form)
    assert resp.status == 201, await resp.text()
    photo = await resp.json()
    assert photo["taken_at"] == "2026-12-01T20:30:00+00:00"
    assert (photo["width"], photo["height"]) == (2048, 1365)
    assert photo["parent_id"] is None

    # Saved without any EXIF: no GPS, no camera.
    saved = Image.open(tmp_path / photo["file"])
    assert not saved.getexif()
    assert max(Image.open(tmp_path / photo["thumb"]).size) == 480

    resp = await client.get(f"/api/vitola/photos/{photo['id']}/thumb")
    assert resp.status == 200
    assert resp.headers["Content-Type"] == "image/jpeg"

    # Without auth: refused. With a signed path: served.
    anonymous = await hass_client_no_auth()
    path = f"/api/vitola/photos/{photo['id']}"
    assert (await anonymous.get(path)).status == 401
    ws = await hass_ws_client(hass)
    signed = (await _call(ws, type="auth/sign_path", path=path))["result"]["path"]
    assert (await anonymous.get(signed)).status == 200

    assert (await client.get("/api/vitola/photos/../secrets")).status == 404
    assert (await client.get("/api/vitola/photos/nope")).status == 404

    # Not an image.
    form = FormData()
    form.add_field("file", b"hello", filename="x.txt", content_type="text/plain")
    resp = await client.post("/api/vitola/photos", data=form)
    assert resp.status == 400

    # Attaching it to a review.
    review = manager.log_review({"cigar_id": cigar_id, "photo_ids": [photo["id"]]})
    assert manager.data["photos"][photo["id"]]["parent_id"] == review["id"]
