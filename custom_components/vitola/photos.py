"""Photo upload and serving (SPEC §3).

Files live in /config/vitola/photos, never under www/ (/local has no auth).
Uploads (JPEG, PNG, WebP, and HEIC/HEIF straight from an iPhone) are resized
and re-encoded as JPEG; the re-encode writes no EXIF, so
GPS and everything else in it is dropped. The capture time is kept on the
record. Both views require auth; the panel asks HA for signed paths so <img>
tags work without a bearer header.
"""

from __future__ import annotations

from dataclasses import dataclass
from datetime import datetime
from http import HTTPStatus
from io import BytesIO
from pathlib import Path
from typing import Any
import uuid

from aiohttp import web
from PIL import Image, ImageOps, UnidentifiedImageError

from homeassistant.components.http import KEY_HASS, KEY_HASS_USER, HomeAssistantView
from homeassistant.core import HomeAssistant
from homeassistant.util import dt as dt_util

from .const import DOMAIN
from .messages import NOT_LOADED, Msg, error_body
from .models import PHOTO_KINDS

PHOTO_MAX_EDGE = 2048
THUMB_MAX_EDGE = 480
JPEG_QUALITY = 85

UPLOAD_URL = "/api/vitola/photos"
PHOTO_URL = "/api/vitola/photos/{photo_id}"
PHOTO_SIZE_URL = "/api/vitola/photos/{photo_id}/{size}"

# EXIF tags for when the picture was taken.
_EXIF_IFD = 0x8769
_DATETIME_ORIGINAL = 36867
_DATETIME = 306


class PhotoError(ValueError):
    """The upload is not an image we can use. Its text is a `photo.*` message (SPEC §6c)."""

    def __init__(self, key: str = "unreadable", /, **params: Any) -> None:
        self.message = Msg(f"photo.{key}", **params)
        super().__init__(self.message.render())


@dataclass
class Processed:
    file: str
    thumb: str
    width: int
    height: int
    taken_at: str | None


def _taken_at(image: Image.Image) -> str | None:
    """Capture time from EXIF, read as HA-local time, stored as UTC."""
    exif = image.getexif()
    raw = exif.get_ifd(_EXIF_IFD).get(_DATETIME_ORIGINAL) or exif.get(_DATETIME)
    if not raw:
        return None
    try:
        local = datetime.strptime(str(raw).strip("\x00 "), "%Y:%m:%d %H:%M:%S")
    except ValueError:
        return None
    return dt_util.as_utc(local.replace(tzinfo=dt_util.get_default_time_zone())).isoformat()


_heif_ready = False


def _enable_heif() -> None:
    """Teach Pillow to open HEIC/HEIF (iPhone photos). Imported on first upload, in the executor."""
    global _heif_ready  # noqa: PLW0603
    if _heif_ready:
        return
    from pillow_heif import register_heif_opener  # noqa: PLC0415

    register_heif_opener()
    _heif_ready = True


def open_image(content: bytes) -> Image.Image:
    """Decode an image, whatever its name says; PhotoError if it isn't one. Runs in the executor."""
    _enable_heif()
    try:
        image = Image.open(BytesIO(content))
        image.load()
    except (UnidentifiedImageError, OSError, Image.DecompressionBombError) as err:
        raise PhotoError("unreadable") from err
    return image


def process_upload(content: bytes, directory: Path) -> Processed:
    """Resize, strip metadata and save a photo plus a thumbnail. Runs in the executor."""
    image = open_image(content)
    taken_at = _taken_at(image)
    image = ImageOps.exif_transpose(image)
    if image.mode != "RGB":
        image = image.convert("RGB")
    image.thumbnail((PHOTO_MAX_EDGE, PHOTO_MAX_EDGE), Image.Resampling.LANCZOS)
    thumb = image.copy()
    thumb.thumbnail((THUMB_MAX_EDGE, THUMB_MAX_EDGE), Image.Resampling.LANCZOS)

    directory.mkdir(parents=True, exist_ok=True)
    name = uuid.uuid4().hex
    file, thumb_file = f"{name}.jpg", f"{name}_thumb.jpg"
    # No exif= argument: the saved file carries no metadata at all.
    image.save(directory / file, "JPEG", quality=JPEG_QUALITY, optimize=True)
    thumb.save(directory / thumb_file, "JPEG", quality=JPEG_QUALITY, optimize=True)
    return Processed(file, thumb_file, image.width, image.height, taken_at)


def remove_photo_files(directory: Path, photo: dict) -> None:
    """Delete a photo's files. Runs in the executor."""
    for key in ("file", "thumb"):
        if photo.get(key):
            (directory / photo[key]).unlink(missing_ok=True)


def _manager(hass: HomeAssistant):
    entries = hass.config_entries.async_loaded_entries(DOMAIN)
    return entries[0].runtime_data.manager if entries else None


def _error(message: Msg, status: HTTPStatus) -> web.Response:
    """English `message`, plus the key and placeholders the panel translates (SPEC §6c)."""
    return web.json_response(error_body(message), status=status)


class PhotoUploadView(HomeAssistantView):
    """POST multipart: file, and optionally kind and caption."""

    url = UPLOAD_URL
    name = "api:vitola:photos"
    requires_auth = True

    async def post(self, request: web.Request) -> web.Response:
        hass = request.app[KEY_HASS]
        manager = _manager(hass)
        if manager is None:
            return _error(NOT_LOADED, HTTPStatus.SERVICE_UNAVAILABLE)
        # Bodies over HA's limit (16 MB) are refused by aiohttp with a 413.
        form = await request.post()
        upload = form.get("file")
        if not isinstance(upload, web.FileField):
            return _error(Msg("upload_no_file"), HTTPStatus.BAD_REQUEST)
        kind = form.get("kind") or None
        if kind is not None and kind not in PHOTO_KINDS:
            return _error(Msg("unknown_photo_kind", kind=str(kind)), HTTPStatus.BAD_REQUEST)

        content = await hass.async_add_executor_job(upload.file.read)
        try:
            processed = await hass.async_add_executor_job(
                process_upload, content, manager.photo_dir
            )
        except PhotoError as err:
            return _error(err.message, HTTPStatus.BAD_REQUEST)
        user = request[KEY_HASS_USER]
        photo = manager.add_photo(
            {
                "file": processed.file,
                "thumb": processed.thumb,
                "width": processed.width,
                "height": processed.height,
                "taken_at": processed.taken_at,
                "kind": kind,
                "caption": str(form.get("caption") or "").strip(),
            },
            user.id if user else None,
        )
        return self.json(photo, HTTPStatus.CREATED)


class PhotoView(HomeAssistantView):
    """GET a photo, or its thumbnail at /thumb. Auth or a signed path required."""

    url = PHOTO_URL
    extra_urls = [PHOTO_SIZE_URL]
    name = "api:vitola:photo"
    requires_auth = True

    async def get(
        self, request: web.Request, photo_id: str, size: str = "full"
    ) -> web.StreamResponse:
        manager = _manager(request.app[KEY_HASS])
        photo = manager.data["photos"].get(photo_id) if manager else None
        if photo is None or size not in ("full", "thumb"):
            raise web.HTTPNotFound
        # The file name comes from our own record, never from the URL.
        path = manager.photo_dir / photo["thumb" if size == "thumb" else "file"]
        if not await request.app[KEY_HASS].async_add_executor_job(path.is_file):
            raise web.HTTPNotFound
        # A photo id never gets new content, so the browser may keep it.
        return web.FileResponse(
            path, headers={"Cache-Control": "private, max-age=31536000, immutable"}
        )
