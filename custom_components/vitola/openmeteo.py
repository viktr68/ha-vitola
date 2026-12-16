"""Weather for smokes away from home, from Open-Meteo (SPEC §5).

Only used when the user has turned on "Weather away from home". Sends the
place's coordinates (rounded to about 1 km) and the smoke's date; reads the
hourly values nearest `started_at`. Data by Open-Meteo.com, CC BY 4.0.
"""

from __future__ import annotations

import asyncio
from datetime import datetime, timedelta
import logging
import time
from typing import Any

import aiohttp

from homeassistant.core import HomeAssistant
from homeassistant.helpers.aiohttp_client import async_get_clientsession
from homeassistant.util import dt as dt_util
from homeassistant.util.unit_system import US_CUSTOMARY_SYSTEM

_LOGGER = logging.getLogger(__name__)

SOURCE = "open-meteo"
ARCHIVE_URL = "https://archive-api.open-meteo.com/v1/archive"
FORECAST_URL = "https://api.open-meteo.com/v1/forecast"
# The archive lags a few days behind; within this the forecast API serves the past.
ARCHIVE_AFTER = timedelta(days=5)
TIMEOUT = aiohttp.ClientTimeout(total=10)
CACHE_FOR = 3600  # seconds

_HOURLY = (
    "temperature_2m",
    "relative_humidity_2m",
    "dew_point_2m",
    "wind_speed_10m",
    "wind_gusts_10m",
    "weather_code",
    "is_day",
)

# WMO weather code -> Home Assistant weather condition.
_CONDITIONS: dict[int, str] = {
    1: "partlycloudy",
    2: "partlycloudy",
    3: "cloudy",
    45: "fog",
    48: "fog",
    51: "rainy",
    53: "rainy",
    55: "rainy",
    56: "snowy-rainy",
    57: "snowy-rainy",
    61: "rainy",
    63: "rainy",
    65: "pouring",
    66: "snowy-rainy",
    67: "snowy-rainy",
    71: "snowy",
    73: "snowy",
    75: "snowy",
    77: "snowy",
    80: "rainy",
    81: "rainy",
    82: "pouring",
    85: "snowy",
    86: "snowy",
    95: "lightning-rainy",
    96: "lightning-rainy",
    99: "lightning-rainy",
}

_cache: dict[tuple[Any, ...], tuple[float, dict[str, dict[str, Any]]]] = {}


def condition_for(code: Any, is_day: Any) -> str | None:
    """Home Assistant's name for a WMO weather code."""
    try:
        code = int(code)
    except (TypeError, ValueError):
        return None
    if code == 0:
        return "clear-night" if is_day == 0 else "sunny"
    return _CONDITIONS.get(code)


def _units(hass: HomeAssistant) -> tuple[str, str, str, str]:
    """(temperature_unit, wind_speed_unit, temperature label, wind label) for the request."""
    if hass.config.units is US_CUSTOMARY_SYSTEM:
        return "fahrenheit", "mph", "°F", "mph"
    return "celsius", "kmh", "°C", "km/h"


def _nearest(times: list[str], when: datetime) -> int | None:
    best: tuple[float, int] | None = None
    for i, raw in enumerate(times):
        at = dt_util.parse_datetime(raw)
        if at is None:
            continue
        if at.tzinfo is None:
            at = at.replace(tzinfo=dt_util.UTC)
        gap = abs((at - when).total_seconds())
        if best is None or gap < best[0]:
            best = (gap, i)
    return best[1] if best and best[0] <= 3600 else None


def _read(body: dict[str, Any], when: datetime, units: tuple[str, str, str, str]) -> dict[str, dict[str, Any]]:
    hourly = body.get("hourly") or {}
    index = _nearest(hourly.get("time") or [], when)
    if index is None:
        return {}

    def value(key: str) -> Any:
        values = hourly.get(key) or []
        return values[index] if index < len(values) else None

    out: dict[str, dict[str, Any]] = {}
    for key, field, unit in (
        ("temperature", "temperature_2m", units[2]),
        ("humidity", "relative_humidity_2m", "%"),
        ("dew_point", "dew_point_2m", units[2]),
        ("wind_speed", "wind_speed_10m", units[3]),
        ("wind_gust", "wind_gusts_10m", units[3]),
    ):
        raw = value(field)
        if isinstance(raw, (int, float)):
            out[key] = {"value": round(float(raw), 1), "unit": unit, "source": SOURCE}
    if condition := condition_for(value("weather_code"), value("is_day")):
        out["condition"] = {"value": condition, "unit": None, "source": SOURCE}
    return out


def _hour(when: datetime) -> datetime:
    """The hour nearest `when`."""
    return when.replace(minute=0, second=0, microsecond=0) + (
        timedelta(hours=1) if when.minute >= 30 else timedelta()
    )


async def _fetch(
    hass: HomeAssistant, lat: float, lon: float, first: datetime, last: datetime, units: tuple[str, str, str, str]
) -> dict[str, Any] | None:
    """One request for the hourly values of the days from `first` to `last`; None on any failure."""
    params = {
        "latitude": f"{lat:.2f}",
        "longitude": f"{lon:.2f}",
        "hourly": ",".join(_HOURLY),
        "start_date": first.date().isoformat(),
        "end_date": last.date().isoformat(),
        "timezone": "GMT",
        "temperature_unit": units[0],
        "wind_speed_unit": units[1],
    }
    url = ARCHIVE_URL if dt_util.utcnow() - last > ARCHIVE_AFTER else FORECAST_URL
    try:
        async with async_get_clientsession(hass).get(url, params=params, timeout=TIMEOUT) as resp:
            if resp.status != 200:
                _LOGGER.debug("Open-Meteo answered %s for %s", resp.status, params["start_date"])
                return None
            body = await resp.json(content_type=None)
    except (aiohttp.ClientError, asyncio.TimeoutError, ValueError) as err:
        _LOGGER.debug("Open-Meteo could not be reached: %s", err)
        return None
    return body if isinstance(body, dict) else None


def _cached(key: tuple[Any, ...]) -> dict[str, dict[str, Any]] | None:
    if (hit := _cache.get(key)) and time.monotonic() - hit[0] < CACHE_FOR:
        return {k: dict(v) for k, v in hit[1].items()}
    return None


async def async_weather(
    hass: HomeAssistant, latitude: float, longitude: float, when: datetime
) -> dict[str, dict[str, Any]]:
    """Hourly weather at a place nearest `when` (UTC); {} when unknown or unreachable."""
    if when > dt_util.utcnow() + timedelta(minutes=30):
        return {}
    when = dt_util.as_utc(when)
    lat, lon = round(float(latitude), 2), round(float(longitude), 2)
    units = _units(hass)
    hour = _hour(when)
    key = (lat, lon, hour, units[0])
    if (hit := _cached(key)) is not None:
        return hit
    body = await _fetch(hass, lat, lon, hour, hour, units)
    if body is None:
        return {}
    found = _read(body, hour, units)
    if found:
        _cache[key] = (time.monotonic(), found)
    return {k: dict(v) for k, v in found.items()}


async def async_weather_range(
    hass: HomeAssistant, latitude: float, longitude: float, start: datetime, end: datetime
) -> dict[str, dict[str, Any]]:
    """Weather over a smoke: the average of the hourly values from `start` to `end`.

    Numbers come with their min and max; the condition is the most frequent one.
    One request, like a single reading; {} when unknown or unreachable.
    """
    if start > dt_util.utcnow() + timedelta(minutes=30):
        return {}
    first, last = _hour(dt_util.as_utc(start)), _hour(dt_util.as_utc(end))
    lat, lon = round(float(latitude), 2), round(float(longitude), 2)
    units = _units(hass)
    key = (lat, lon, first, last, units[0])
    if (hit := _cached(key)) is not None:
        return hit
    body = await _fetch(hass, lat, lon, first, last, units)
    if body is None:
        return {}
    hourly = body.get("hourly") or {}
    rows = []
    for i, raw in enumerate(hourly.get("time") or []):
        at = dt_util.parse_datetime(raw)
        if at is not None and first <= (at if at.tzinfo else at.replace(tzinfo=dt_util.UTC)) <= last:
            rows.append(i)
    if not rows:
        return {}

    def column(field: str) -> list[Any]:
        values = hourly.get(field) or []
        return [values[i] if i < len(values) else None for i in rows]

    out: dict[str, dict[str, Any]] = {}
    for name, field, unit in (
        ("temperature", "temperature_2m", units[2]),
        ("humidity", "relative_humidity_2m", "%"),
        ("dew_point", "dew_point_2m", units[2]),
        ("wind_speed", "wind_speed_10m", units[3]),
        ("wind_gust", "wind_gusts_10m", units[3]),
    ):
        numbers = [float(v) for v in column(field) if isinstance(v, (int, float))]
        if numbers:
            out[name] = {
                "value": round(sum(numbers) / len(numbers), 1),
                "min": round(min(numbers), 1),
                "max": round(max(numbers), 1),
                "unit": unit,
                "source": SOURCE,
            }
    conditions = [
        c for c in map(condition_for, column("weather_code"), column("is_day")) if c is not None
    ]
    if conditions:
        out["condition"] = {"value": max(dict.fromkeys(conditions), key=conditions.count), "unit": None, "source": SOURCE}
    if out:
        _cache[key] = (time.monotonic(), out)
    return {k: dict(v) for k, v in out.items()}
