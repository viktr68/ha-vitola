"""Band scan (SPEC §8): Home Assistant's own AI Task reads a band photo.

Vitola ships no AI and makes no outside request. It calls the documented
`ai_task.generate_data` action with the photo attached through Vitola's
media source (media_source.py), and treats the answer as untrusted text.
`ai_task` is deliberately not in manifest.json: everything here checks at
runtime whether it is loaded.
"""

from __future__ import annotations

import asyncio
import logging
import re
from typing import Any

from homeassistant.const import STATE_UNAVAILABLE
from homeassistant.core import HomeAssistant

from . import myhumidor
from .manager import VitolaError, VitolaManager
from .models import SHAPES

_LOGGER = logging.getLogger(__name__)

AI_TASK = "ai_task"
SERVICE = "generate_data"
TASK_NAME = "Vitola band scan"
# AITaskEntityFeature.GENERATE_DATA | AITaskEntityFeature.SUPPORT_ATTACHMENTS
GENERATE_DATA = 1
SUPPORT_ATTACHMENTS = 2
TIMEOUT = 45  # seconds; vision models on a slow service can take a while
MAX_TEXT = 80
MAX_MATCHES = 5
# AI Task keeps its preferred entity here (Settings → System → AI). Read defensively.
_PREFERENCES_KEY = "ai_task_preferences"

TEXT_FIELDS = ("brand", "line", "vitola_name", "wrapper", "country_of_origin")

INSTRUCTIONS = (
    "The attached photo should show the paper band of a cigar. Read only what is printed "
    "on the band. Do not guess and do not use outside knowledge: copy the words as printed, "
    "and leave a field empty when it is not clearly printed or you are not sure. "
    "band_found: true only if a cigar band is clearly visible. "
    "brand: the maker's brand name (e.g. the large name on the band). "
    "line: the product line or series, if printed separately from the brand. "
    "vitola_name: the size or vitola name, only if printed (e.g. 'Robusto', 'No. 2'). "
    "wrapper: the wrapper leaf, only if printed (e.g. 'Maduro', 'Connecticut'). "
    "country_of_origin: the country of manufacture, only if printed (e.g. 'Nicaragua', "
    "'Habana' means Cuba). Leave out anything else."
)

STRUCTURE: dict[str, Any] = {
    "band_found": {
        "description": "True only if a cigar band is clearly visible in the photo.",
        "required": True,
        "selector": {"boolean": {}},
    },
    "brand": {"description": "Brand, as printed on the band; empty if unsure.", "selector": {"text": {}}},
    "line": {"description": "Line or series, as printed; empty if unsure.", "selector": {"text": {}}},
    "vitola_name": {"description": "Vitola or size name, only if printed; empty if not.", "selector": {"text": {}}},
    "wrapper": {"description": "Wrapper leaf, only if printed; empty if not.", "selector": {"text": {}}},
    "country_of_origin": {"description": "Country of manufacture, only if printed; empty if not.", "selector": {"text": {}}},
}

_CONTROL = re.compile(r"[\x00-\x1f\x7f-\x9f​-‏ -‮⁦-⁩]")


class BandScanError(VitolaError):
    """The band could not be read. The message is shown to the user as it is."""

    def __init__(self, message: str) -> None:
        super().__init__("band_scan", message)


# ----- is it available -----------------------------------------------------------


def capable_entities(hass: HomeAssistant) -> list[dict[str, str]]:
    """AI Task entities that generate data and accept attachments."""
    if AI_TASK not in hass.config.components:
        return []
    found = []
    for state in hass.states.async_all(AI_TASK):
        features = int(state.attributes.get("supported_features") or 0)
        if state.state == STATE_UNAVAILABLE:
            continue
        if features & GENERATE_DATA and features & SUPPORT_ATTACHMENTS:
            found.append({"entity_id": state.entity_id, "name": state.name})
    return sorted(found, key=lambda e: e["name"].lower())


def _preferred(hass: HomeAssistant) -> str | None:
    prefs = hass.data.get(_PREFERENCES_KEY)
    value = getattr(prefs, "gen_data_entity_id", None)
    return value if isinstance(value, str) else None


def status(hass: HomeAssistant, manager: VitolaManager) -> dict[str, Any]:
    """Whether Scan band can be shown, which entity it would use, and why not."""
    settings = manager.settings
    loaded = AI_TASK in hass.config.components and hass.services.has_service(AI_TASK, SERVICE)
    entities = capable_entities(hass)
    ids = {e["entity_id"] for e in entities}
    chosen: str | None = None
    reason = ""
    if not loaded:
        reason = "no_ai_task"
    elif not entities:
        reason = "no_entity"
    elif settings.get("band_scan_entity"):
        chosen = settings["band_scan_entity"]
        if chosen not in ids:
            reason, chosen = "entity_missing", None
    else:
        preferred = _preferred(hass)
        if preferred in ids:
            chosen = preferred
        elif len(entities) == 1:
            chosen = entities[0]["entity_id"]
        else:
            reason = "pick_entity"
    enabled = bool(settings.get("band_scan", True))
    return {
        "available": enabled and chosen is not None,
        "enabled": enabled,
        "entity_id": chosen,
        "reason": reason,
        "entities": entities,
    }


# ----- the call ------------------------------------------------------------------


def _clean_text(value: Any) -> str:
    if not isinstance(value, str):
        return ""
    text = _CONTROL.sub(" ", value)
    text = " ".join(text.split())
    return text[:MAX_TEXT].strip()


def clean_answer(data: Any) -> dict[str, str]:
    """Only the asked-for keys, as short plain strings. Raises when it does not fit."""
    if not isinstance(data, dict):
        raise BandScanError("Couldn't read the band: the answer was not in the expected form.")
    found = data.get("band_found")
    if found is False or (isinstance(found, str) and found.strip().lower() in ("false", "no")):
        raise BandScanError("Couldn't read the band: no band was found in the photo.")
    fields = {key: _clean_text(data.get(key)) for key in TEXT_FIELDS}
    if not any(fields.values()):
        raise BandScanError("Couldn't read the band: nothing on it could be read.")
    return fields


def shape_of(vitola_name: str) -> str | None:
    """A vitola name that is exactly one of Vitola's shapes ("Robusto") is also the shape."""
    key = myhumidor.name_key(vitola_name).replace(" ", "_")
    return key if key in SHAPES and key != "other" else None


def matches(manager: VitolaManager, fields: dict[str, str]) -> list[dict[str, Any]]:
    """Existing cigars that fit: exact brand+line+vitola name first, then same brand and line."""
    key = myhumidor.name_key
    brand, line, name = key(fields.get("brand", "")), key(fields.get("line", "")), key(fields.get("vitola_name", ""))
    if not brand:
        return []
    exact, near = [], []
    for cigar in manager.data["cigars"].values():
        cigar_line = key(cigar.get("line") or "")
        # A band often shows only the brand: then every cigar of that brand is near.
        if key(cigar.get("brand") or "") != brand or (line and cigar_line != line):
            continue
        item = {"cigar_id": cigar["id"], "label": manager.cigar_label(cigar["id"])}
        if cigar_line == line and key(cigar.get("vitola_name") or "") == name:
            exact.append(item | {"exact": True})
        else:
            near.append(item | {"exact": False})
    by_label = lambda i: i["label"].lower()  # noqa: E731
    return (sorted(exact, key=by_label) + sorted(near, key=by_label))[:MAX_MATCHES]


async def async_scan(
    hass: HomeAssistant,
    manager: VitolaManager,
    *,
    photo_id: str | None = None,
    media_content_id: str | None = None,
    entity_id: str | None = None,
) -> dict[str, Any]:
    """Ask AI Task to read a band. Saves nothing; returns suggestions and matches."""
    state = status(hass, manager)
    if AI_TASK not in hass.config.components or not hass.services.has_service(AI_TASK, SERVICE):
        raise BandScanError("Couldn't read the band: AI Task is not set up in Home Assistant.")
    if entity_id is None:
        entity_id = state["entity_id"]
    elif entity_id not in {e["entity_id"] for e in state["entities"]}:
        raise BandScanError(f"Couldn't read the band: {entity_id} is not an AI Task entity that reads images.")
    if entity_id is None:
        raise BandScanError("Couldn't read the band: no AI Task entity that reads images is set up.")

    if photo_id is not None:
        manager.get("photos", photo_id)  # must exist
        media_content_id = f"media-source://vitola/photo/{photo_id}"
        media_type = "image/jpeg"
    elif media_content_id:
        media_type = "image/jpeg" if media_content_id.startswith("media-source://camera/") else None
    else:
        raise BandScanError("Couldn't read the band: no photo given.")

    attachment = {"media_content_id": media_content_id}
    if media_type:
        attachment["media_content_type"] = media_type
    request = {
        "task_name": TASK_NAME,
        "entity_id": entity_id,
        "instructions": INSTRUCTIONS,
        "structure": STRUCTURE,
        "attachments": [attachment],
    }
    try:
        async with asyncio.timeout(TIMEOUT):
            response = await hass.services.async_call(
                AI_TASK, SERVICE, request, blocking=True, return_response=True
            )
    except TimeoutError as err:
        raise BandScanError("Couldn't read the band: the AI service took too long.") from err
    except Exception as err:  # noqa: BLE001 - any failure of someone else's AI service is quiet
        _LOGGER.debug("Band scan with %s failed: %r", entity_id, err)
        raise BandScanError("Couldn't read the band: the AI service gave an error.") from err

    fields = clean_answer(response.get("data") if isinstance(response, dict) else None)
    suggestions: dict[str, Any] = {k: v for k, v in fields.items() if v}
    if shape := shape_of(fields["vitola_name"]):
        suggestions["shape"] = shape
    return {
        "entity_id": entity_id,
        "photo_id": photo_id,
        "suggestions": suggestions,
        "matches": matches(manager, fields),
    }
