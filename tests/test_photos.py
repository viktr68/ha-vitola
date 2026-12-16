"""Photo processing: HEIC from iPhones, metadata stripped (SPEC §3)."""

from __future__ import annotations

from io import BytesIO
from pathlib import Path

from PIL import Image
import pillow_heif
import pytest

from homeassistant.util import dt as dt_util

from custom_components.vitola.photos import PhotoError, process_upload

_EXIF_IFD = 0x8769
_DATETIME_ORIGINAL = 0x9003
_GPS_IFD = 0x8825


def _heic(width: int = 3024, height: int = 4032) -> bytes:
    """A HEIC like an iPhone's: portrait, capture time and GPS in EXIF."""
    image = Image.new("RGB", (width, height), (120, 70, 30))
    exif = Image.Exif()
    exif.get_ifd(_EXIF_IFD)[_DATETIME_ORIGINAL] = "2026:12:13 20:15:00"
    exif.get_ifd(_GPS_IFD)[2] = (59.0, 19.0, 0.0)  # GPSLatitude
    heif = pillow_heif.from_pillow(image)
    out = BytesIO()
    heif.save(out, format="HEIF", exif=exif.tobytes(), quality=50)
    return out.getvalue()


def test_heic_upload_is_read_and_saved_as_jpeg(tmp_path: Path) -> None:
    processed = process_upload(_heic(), tmp_path)

    full = Image.open(tmp_path / processed.file)
    assert full.format == "JPEG"
    assert max(full.size) == 2048
    assert (processed.width, processed.height) == (1536, 2048)
    # The capture time is kept, in UTC (it was 20:15 local on the phone).
    taken = dt_util.as_local(dt_util.parse_datetime(processed.taken_at))
    assert (taken.date().isoformat(), taken.hour, taken.minute) == ("2026-12-13", 20, 15)
    # No EXIF at all survives the re-encode, so the GPS position is gone.
    assert not full.getexif()
    assert Image.open(tmp_path / processed.thumb).format == "JPEG"


def test_unreadable_upload_names_the_formats(tmp_path: Path) -> None:
    with pytest.raises(PhotoError, match="HEIC"):
        process_upload(b"not an image", tmp_path)
