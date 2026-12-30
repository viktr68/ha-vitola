"""Record definitions and validation (SPEC §4).

Each record type is a dict of field -> (validator, default). From that we build
a create schema (missing fields get defaults) and an update schema (every
field optional, no defaults). Fields not listed here are managed by the
integration itself (ids, timestamps, counts) and cannot be set by callers.
"""

from __future__ import annotations

from collections.abc import Callable
from copy import deepcopy
from datetime import date, datetime
from typing import Any

import voluptuous as vol

from homeassistant.helpers import config_validation as cv
from homeassistant.util import dt as dt_util

from . import published
from .aging import GOAL_UNITS, WINDOW_UNITS

REQUIRED = object()  # marker: no default, must be given on create


def _date_str(value: Any) -> str | None:
    if value in (None, ""):
        return None
    if isinstance(value, date):
        return value.isoformat()
    return cv.date(value).isoformat()


def _optional(validator: Callable[[Any], Any]) -> Callable[[Any], Any]:
    """Allow None (and empty string) as "not set"."""

    def check(value: Any) -> Any:
        if value in (None, ""):
            return None
        return validator(value)

    return check


def _str_list(value: Any) -> list[str]:
    if value is None:
        return []
    return [str(v).strip() for v in cv.ensure_list(value) if str(v).strip()]


def _compartments(value: Any) -> dict[str, list[str]]:
    """Compartments per shelf: {shelf: [names]}; shelves with none are left out."""
    if value is None:
        return {}
    if not isinstance(value, dict):
        raise vol.Invalid("expected a mapping of shelf to compartment names")
    result: dict[str, list[str]] = {}
    for shelf, names in value.items():
        clean = _str_list(names)
        if clean:
            result[str(shelf).strip()] = clean
    return result


def _text(value: Any) -> str:
    return "" if value is None else str(value).strip()


def _name(value: Any) -> str:
    text = _text(value)
    if not text:
        raise vol.Invalid("must not be empty")
    return text


_entity = _optional(cv.entity_id)
_pos_int = _optional(vol.All(vol.Coerce(int), vol.Range(min=1)))
_non_neg_float = _optional(vol.All(vol.Coerce(float), vol.Range(min=0)))
_percent = vol.All(vol.Coerce(float), vol.Range(min=0, max=100))
_id = _optional(cv.string)
# A rest goal (SPEC §4a): a whole number of days, weeks or months.
_goal = _optional(vol.All(vol.Coerce(int), vol.Range(min=1, max=1200)))
_goal_unit = vol.In(GOAL_UNITS)
# A smoke-by window (SPEC §4a): the same number, in days, weeks, months or years.
_window_unit = vol.In(WINDOW_UNITS)

HUMIDOR_TYPES = ["cabinet", "desktop", "tupperdor", "coolerdor", "walk_in", "other"]
HUMIDIFICATION = [
    "none",
    "boveda_62",
    "boveda_65",
    "boveda_69",
    "boveda_72",
    "beads",
    "active",
]
STORE_KINDS = ["online", "brick_and_mortar", "duty_free", "private"]
SHAPES = [
    "cigarillo",
    "robusto",
    "toro",
    "corona",
    "petit_corona",
    "corona_gorda",
    "churchill",
    "double_corona",
    "lancero",
    "lonsdale",
    "panatela",
    "gordo",
    "rothschild",
    "belicoso",
    "torpedo",
    "pyramid",
    "perfecto",
    "salomon",
    "figurado",
    "culebra",
    "cheroot",
    "other",
]
# Unset is a plain cap.
CAPS = ["triple_cap", "pigtail", "flag", "sweet_tip"]
STRENGTHS = ["mild", "mild_medium", "medium", "medium_full", "full"]
PACKAGING = ["single", "pack", "box", "sampler", "gift"]

Fields = dict[str, tuple[Callable[[Any], Any], Any]]

HUMIDOR_FIELDS: Fields = {
    "name": (_name, REQUIRED),
    "type": (vol.In(HUMIDOR_TYPES), "cabinet"),
    "capacity": (_pos_int, None),
    "shelves": (_str_list, []),
    "compartments": (_compartments, {}),
    "humidity_entity": (_entity, None),
    "temperature_entity": (_entity, None),
    "target_humidity_min": (_percent, 65.0),
    "target_humidity_max": (_percent, 72.0),
    "out_of_range_minutes": (vol.All(vol.Coerce(int), vol.Range(min=0)), 30),
    # A door (contact) sensor: openings in the climate view, the door-left-open entity (SPEC §5a, §6).
    "door_entity": (_optional(cv.entity_domain("binary_sensor")), None),
    "door_open_minutes": (vol.All(vol.Coerce(int), vol.Range(min=1, max=1440)), 5),
    "humidification": (vol.In(HUMIDIFICATION), "none"),
    "humidification_changed_on": (_date_str, None),
    # Packs taken from Supplies at the last change, to offer as many next time (SPEC §4d).
    "humidification_packs": (_pos_int, None),
    # How often the packs or beads are changed; the calendar shows the next change (SPEC §6a).
    "humidification_interval_days": (vol.All(vol.Coerce(int), vol.Range(min=1, max=3650)), 60),
    # Remind to calibrate the hygrometer every N months; None = off (SPEC §5b).
    "calibration_reminder_months": (_optional(vol.All(vol.Coerce(int), vol.Range(min=1, max=60))), None),
    "photo_ids": (_str_list, []),
    "notes": (_text, ""),
    "archived": (cv.boolean, False),
}

STORE_FIELDS: Fields = {
    "name": (_name, REQUIRED),
    "kind": (vol.In(STORE_KINDS), "online"),
    "website": (_optional(cv.string), None),
    "location": (_text, ""),
    "notes": (_text, ""),
}

CIGAR_FIELDS: Fields = {
    "brand": (_name, REQUIRED),
    "line": (_text, ""),
    "vitola_name": (_text, ""),
    "shape": (_optional(vol.In(SHAPES)), None),
    "length_mm": (_non_neg_float, None),
    "ring_gauge": (_pos_int, None),
    "box_pressed": (cv.boolean, False),
    "cap": (_optional(vol.In(CAPS)), None),
    "wrapper": (_text, ""),
    "binder": (_text, ""),
    "filler": (_str_list, []),
    "country_of_origin": (_text, ""),
    "factory": (_text, ""),
    "strength": (_optional(vol.In(STRENGTHS)), None),
    "limited_edition": (cv.boolean, False),
    "limited_edition_text": (_text, ""),
    "msrp": (_non_neg_float, None),
    # A magazine's scores, typed in by the user, never counted as the household's (SPEC §9m).
    # The latest is copied into published_rating(_source, _year), set by Vitola.
    "published_ratings": (published.ratings, []),
    "band_photo_id": (_id, None),
    "photo_ids": (_str_list, []),
    "notes": (_text, ""),
    "tags": (_str_list, []),
    "low_stock_threshold": (
        _optional(vol.All(vol.Coerce(int), vol.Range(min=0))),
        None,
    ),
    # "Not on the guest menu": never shown on the guest page (SPEC §13.6).
    "off_menu": (cv.boolean, False),
    # Default rest goal for new purchases of this cigar (SPEC §4a).
    "aging_goal": (_goal, None),
    "aging_goal_unit": (_goal_unit, "months"),
    # Default smoke-by window after ready for new purchases of it (SPEC §4a).
    "smoke_window": (_goal, None),
    "smoke_window_unit": (_window_unit, "years"),
}

PURCHASE_FIELDS: Fields = {
    "cigar_id": (cv.string, REQUIRED),
    "store_id": (_id, None),
    "product_url": (_optional(cv.url), None),
    "order_number": (_text, ""),
    "packaging": (vol.In(PACKAGING), "single"),
    "pack_size": (_pos_int, None),
    "box_code": (_text, ""),
    "box_date": (_date_str, None),
    "quantity": (vol.All(vol.Coerce(int), vol.Range(min=1)), REQUIRED),
    "price_total": (_non_neg_float, None),
    "currency": (_optional(cv.string), None),
    "ordered_on": (_date_str, None),
    "received_on": (_date_str, None),
    "into_humidor_on": (_date_str, None),
    "receipt_photo_id": (_id, None),
    "box_photo_ids": (_str_list, []),
    "gifted_by": (_text, ""),
    "notes": (_text, ""),
    "aging_goal": (_goal, None),
    "aging_goal_unit": (_goal_unit, "months"),
    # The end of the window (SPEC §4a): a date, or a time after ready; never both.
    "smoke_by": (_date_str, None),
    "smoke_window": (_goal, None),
    "smoke_window_unit": (_window_unit, "years"),
}

# Managed by the integration; filled on load for older records.
# `given_away` logs each give-away ({quantity, to, on}); `order_id` groups the
# purchases saved together as one order.
PURCHASE_MANAGED = {
    "smoked_count": 0,
    "given_away_count": 0,
    "given_away": [],
    "written_off_count": 0,
    "written_off": [],
    "order_id": None,
    # Set once the "ready_to_smoke" event has fired (or the goal was already
    # reached when set), so it never fires twice (SPEC §4a).
    "ready_notified": False,
    # The same for `window_closing` (SPEC §4a).
    "closing_notified": False,
}

# ----- journal (phase 2) ------------------------------------------------------

SETTINGS = ["indoor", "outdoor", "covered_outdoor"]
CUTS = ["straight", "v_cut", "punch", "none"]
LIGHTS = ["torch", "soft_flame", "cedar", "matches"]
BURNS = ["even", "some_correction", "canoe", "tunnel"]
ASH_FIRMNESS = ["flaky", "medium", "firm"]
BUY_AGAIN = ["yes", "maybe", "no"]
THIRDS = ("first", "second", "final")
# Thirds a live session can mark as started (the first starts with the session).
LIVE_MARKS = ("second", "final")

# Conditions during a smoke (SPEC §5). Each is {value, unit, source}; source is
# the entity it came from, or "manual".
CONDITION_KEYS = [
    "temperature",
    "humidity",
    "dew_point",
    "wind_speed",
    "wind_gust",
    "condition",
    "pm25",
    "voc",
    "co2",
    "humidor_humidity_7d",
]

_scale_1_5 = _optional(vol.All(vol.Coerce(int), vol.Range(min=1, max=5)))


def _datetime_str(value: Any) -> str | None:
    """Any date-time in, UTC ISO string out (SPEC §4: times stored in UTC)."""
    if value in (None, ""):
        return None
    if isinstance(value, datetime):
        parsed = value
    else:
        parsed = dt_util.parse_datetime(str(value))
        if parsed is None:
            raise vol.Invalid(f"not a date and time: {value}")
    if parsed.tzinfo is None:
        parsed = parsed.replace(tzinfo=dt_util.get_default_time_zone())
    return dt_util.as_utc(parsed).isoformat()


_FLAVOR = vol.Schema(
    {
        vol.Required("tag"): _name,
        vol.Optional("intensity", default=2): vol.All(vol.Coerce(int), vol.Range(min=1, max=3)),
    }
)

_THIRD = vol.Schema(
    {
        vol.Optional("flavors", default=list): [_FLAVOR],
        vol.Optional("strength", default=None): _scale_1_5,
        vol.Optional("body", default=None): _scale_1_5,
        vol.Optional("notes", default=""): _text,
    }
)


def _thirds(value: Any) -> dict[str, Any]:
    value = value or {}
    if not isinstance(value, dict):
        raise vol.Invalid("thirds must be an object")
    unknown = set(value) - set(THIRDS)
    if unknown:
        raise vol.Invalid(f"unknown third {', '.join(sorted(unknown))}")
    out = {}
    for third in THIRDS:
        clean = _THIRD(value.get(third) or {})
        # One entry per tag; the last one wins.
        clean["flavors"] = list({f["tag"]: f for f in clean["flavors"]}.values())
        out[third] = clean
    return out


def hidden(review: dict[str, Any]) -> bool:
    """A blind-tasting review not yet revealed (SPEC §4c): it holds no cigar and counts nowhere."""
    return bool(review.get("blind")) and not review.get("cigar_id")


def empty_thirds() -> dict[str, Any]:
    return _thirds({})


_CONDITION = vol.Schema(
    {
        vol.Required("value"): vol.Any(None, vol.Coerce(float), cv.string),
        vol.Optional("unit", default=None): vol.Any(None, cv.string),
        vol.Optional("source", default="manual"): vol.Any(None, cv.string),
        vol.Optional("min"): vol.Any(None, vol.Coerce(float)),
        vol.Optional("max"): vol.Any(None, vol.Coerce(float)),
    }
)


def _conditions(value: Any) -> dict[str, Any]:
    value = value or {}
    if not isinstance(value, dict):
        raise vol.Invalid("conditions must be an object")
    out = {}
    for key, item in value.items():
        if key not in CONDITION_KEYS:
            raise vol.Invalid(f"unknown condition {key}")
        if item is None:
            continue
        clean = _CONDITION(item)
        if clean["value"] in (None, ""):
            continue
        out[key] = clean
    return out


def _live(value: Any) -> dict[str, Any] | None:
    """A review made from a live session (SPEC §9d): when thirds were marked, auto-closed."""
    if value in (None, ""):
        return None
    if not isinstance(value, dict):
        raise vol.Invalid("live must be an object")
    return {
        "second_at": _datetime_str(value.get("second_at")),
        "final_at": _datetime_str(value.get("final_at")),
        "auto_closed": cv.boolean(value.get("auto_closed", False)),
    }


def _thirds_at(value: Any) -> dict[str, str | None]:
    """When the second and final thirds were marked in a live session."""
    value = value or {}
    if not isinstance(value, dict):
        raise vol.Invalid("thirds_at must be an object")
    unknown = set(value) - set(LIVE_MARKS)
    if unknown:
        raise vol.Invalid(f"unknown third {', '.join(sorted(unknown))}")
    return {third: _datetime_str(value.get(third)) for third in LIVE_MARKS}


def _score(value: Any) -> float | None:
    """Scores are kept on 0-100 whatever scale the user enters them on (Q4)."""
    if value in (None, ""):
        return None
    return round(vol.All(vol.Coerce(float), vol.Range(min=0, max=100))(value), 1)


PLACE_FIELDS: Fields = {
    "name": (_name, REQUIRED),
    "setting": (vol.In(SETTINGS), "indoor"),
    "is_home": (cv.boolean, False),
    "latitude": (_optional(cv.latitude), None),
    "longitude": (_optional(cv.longitude), None),
    "temperature_entity": (_entity, None),
    "humidity_entity": (_entity, None),
    "pm25_entity": (_entity, None),
    "voc_entity": (_entity, None),
    "co2_entity": (_entity, None),
    "notes": (_text, ""),
}

_BLIND = vol.Schema({vol.Required("number"): vol.All(int, vol.Range(min=1)), vol.Required("knew"): bool})


def _blind(value: Any) -> dict[str, Any] | None:
    """A review's place in a blind tasting: its number, and whether the smoker knew it."""
    return None if value is None else _BLIND(value)


REVIEW_FIELDS: Fields = {
    "cigar_id": (cv.string, REQUIRED),
    "purchase_id": (_id, None),
    "humidor_id": (_id, None),
    "smoked_by": (_id, None),
    "started_at": (_datetime_str, None),
    "duration_min": (_optional(vol.All(vol.Coerce(int), vol.Range(min=0, max=600))), None),
    "place_id": (_id, None),
    "setting": (_optional(vol.In(SETTINGS)), None),
    "occasion": (_text, ""),
    "pairing_drink": (_text, ""),
    "pairing_notes": (_text, ""),
    "cut": (_optional(vol.In(CUTS)), None),
    "light": (_optional(vol.In(LIGHTS)), None),
    # Construction
    "draw": (_scale_1_5, None),  # 1 tight .. 5 loose; 3 is just right
    "burn": (_optional(vol.In(BURNS)), None),
    "ash_color": (_text, ""),
    "ash_firmness": (_optional(vol.In(ASH_FIRMNESS)), None),
    "ash_hold": (_text, ""),
    "wrapper_condition": (_text, ""),
    # By third, then overall
    "thirds": (_thirds, None),  # filled with empty_thirds() on create
    "aroma": (_text, ""),
    "retrohale": (_text, ""),
    "finish": (_text, ""),
    "score": (_score, None),
    "would_buy_again": (_optional(vol.In(BUY_AGAIN)), None),
    "favorite": (cv.boolean, False),
    "summary": (_text, ""),
    "conditions": (_conditions, None),  # filled with {} on create
    "photo_ids": (_str_list, []),
    "tags": (_str_list, []),
    "live": (_live, None),  # set when the review came from a live session (SPEC §9d)
    # The gathering this smoke was part of (SPEC §4c).
    "gathering_id": (_id, None),
    # A blind tasting's review: {number, knew}; only Vitola sets it (SPEC §4c).
    "blind": (_blind, None),
}

# What can change on a running smoke session (SPEC §9d). The stick, the cigar
# and the smoker are fixed when it starts.
SESSION_FIELDS: Fields = {
    "place_id": (_id, None),
    "setting": (_optional(vol.In(SETTINGS)), None),
    "started_at": (_datetime_str, None),
    "thirds_at": (_thirds_at, None),
    "thirds": (_thirds, None),
    "photo_ids": (_str_list, []),
    # Goes on to the review when it is finished (SPEC §13.3).
    "pairing_drink": (_text, ""),
}
SESSION_UPDATE_SCHEMA = vol.Schema(
    {vol.Optional(key): v for key, (v, _) in SESSION_FIELDS.items()}
)

PHOTO_KINDS = ["cigar", "band", "box", "receipt", "smoke", "humidor", "place"]

# Only the caption can be changed after upload.
PHOTO_FIELDS: Fields = {
    "caption": (_text, ""),
}

# Photo references per record type: list fields and single fields.
PHOTO_LIST_FIELDS = {
    "humidors": ("photo_ids",),
    "cigars": ("photo_ids",),
    "purchases": ("box_photo_ids",),
    "reviews": ("photo_ids",),
    "sessions": ("photo_ids",),
    "gatherings": ("photo_ids",),
}
PHOTO_SINGLE_FIELDS = {
    "cigars": ("band_photo_id",),
    "purchases": ("receipt_photo_id",),
}

# Collection-wide settings (SPEC §9, screen 6).
SCORE_SCALES = ["100", "10", "5"]
# How cigar lengths are shown and typed; "auto" follows Home Assistant's unit system. Stored in mm either way (SPEC Q3).
LENGTH_UNITS = ["auto", "mm", "in"]
HUMIDOR_SORTS = ["custom", "name", "size"]
SETTINGS_FIELDS: Fields = {
    "score_scale": (vol.In(SCORE_SCALES), "100"),
    "length_unit": (vol.In(LENGTH_UNITS), "auto"),
    "weather_entity": (_optional(cv.entity_id), None),
    # Open-Meteo for outdoor smokes away from home; sends coordinates out, so off until turned on.
    "online_weather": (cv.boolean, False),
    # "Where was I?": suggest a smoke's place from the user's person location (SPEC §5); read on the box only, off until turned on.
    "use_location": (cv.boolean, False),
    "custom_flavors": (_str_list, []),
    # Rest goal for new purchases whose cigar has none, e.g. after shipping (SPEC §4a).
    "default_aging_goal": (_goal, None),
    "default_aging_goal_unit": (_goal_unit, "weeks"),
    # Smoke-by window after ready for new purchases whose cigar has none (SPEC §4a).
    "default_smoke_window": (_goal, None),
    "default_smoke_window_unit": (_window_unit, "years"),
    # Smokes on calendar.vitola; off, since a calendar may be shared more widely (SPEC §6a).
    "calendar_smokes": (cv.boolean, False),
    # Band scan (SPEC §8): on the user's click only; None = Home Assistant's default AI Task entity.
    "band_scan": (cv.boolean, True),
    "band_scan_entity": (_optional(cv.entity_id), None),
    # Humidors screen order (SPEC §9, screen 1): "custom" follows humidor_order (humidor ids).
    "humidor_sort": (vol.In(HUMIDOR_SORTS), "custom"),
    "humidor_order": (_str_list, []),
    # HA users who may only read what the household shares; admins never are (SPEC §3a).
    "read_only_users": (_str_list, []),
    # Off: nothing Vitola suggests has alcohol in it, anywhere (SPEC §13.3).
    "suggest_alcohol": (cv.boolean, True),
    # A guest page may be opened from outside the home; only an admin can allow it (SPEC §13.6).
    "guest_remote": (cv.boolean, False),
}

FIELDS_BY_COLLECTION: dict[str, Fields] = {
    "humidors": HUMIDOR_FIELDS,
    "places": PLACE_FIELDS,
    "stores": STORE_FIELDS,
    "cigars": CIGAR_FIELDS,
    "purchases": PURCHASE_FIELDS,
    "reviews": REVIEW_FIELDS,
    "photos": PHOTO_FIELDS,
}


def create_schema(fields: Fields) -> vol.Schema:
    """Schema for a new record: required fields must be present."""
    schema: dict[Any, Any] = {}
    for key, (validator, default) in fields.items():
        if default is REQUIRED:
            schema[vol.Required(key)] = validator
        else:
            schema[vol.Optional(key)] = validator
    return vol.Schema(schema)


def update_schema(fields: Fields) -> vol.Schema:
    """Schema for a change: any subset of fields."""
    return vol.Schema({vol.Optional(key): v for key, (v, _) in fields.items()})


def defaults(fields: Fields) -> dict[str, Any]:
    """Default values for every optional field."""
    return {
        key: deepcopy(default)
        for key, (_, default) in fields.items()
        if default is not REQUIRED
    }


CREATE_SCHEMAS = {name: create_schema(f) for name, f in FIELDS_BY_COLLECTION.items()}
SETTINGS_SCHEMA = update_schema(SETTINGS_FIELDS)
UPDATE_SCHEMAS = {name: update_schema(f) for name, f in FIELDS_BY_COLLECTION.items()}
