"""Band scan (SPEC §8): AI Task is mocked; no real model is ever called.

Photos are synthetic (plain coloured rectangles), never real band artwork.
"""

from __future__ import annotations

import asyncio
from io import BytesIO
import json
from pathlib import Path
from typing import Any
from unittest.mock import patch

from PIL import Image
import pytest

from homeassistant.core import HomeAssistant, ServiceCall, SupportsResponse
from homeassistant.exceptions import HomeAssistantError, ServiceValidationError
from homeassistant.setup import async_setup_component

from custom_components.vitola import bandscan
from custom_components.vitola.const import DOMAIN
from custom_components.vitola.photos import process_upload

MANIFEST = json.loads(
    (Path(__file__).parents[1] / "custom_components/vitola/manifest.json").read_text()
)
ENTITY = "ai_task.test_vision"


def _manager(hass: HomeAssistant):
    return hass.config_entries.async_loaded_entries(DOMAIN)[0].runtime_data.manager


def _jpeg() -> bytes:
    out = BytesIO()
    Image.new("RGB", (600, 200), (150, 30, 40)).save(out, "JPEG")
    return out.getvalue()


async def _photo(hass: HomeAssistant) -> dict[str, Any]:
    manager = _manager(hass)
    processed = await hass.async_add_executor_job(process_upload, _jpeg(), manager.photo_dir)
    return manager.add_photo(
        {"file": processed.file, "thumb": processed.thumb, "width": processed.width,
         "height": processed.height, "taken_at": None, "kind": "band"}
    )


class FakeAITask:
    """Stands in for the ai_task.generate_data action and one entity."""

    def __init__(self, hass: HomeAssistant, answer: Any = None, features: int = 3) -> None:
        self.answer = answer
        self.calls: list[dict[str, Any]] = []
        self.error: Exception | None = None
        self.delay = 0.0
        hass.config.components.add("ai_task")
        hass.states.async_set(ENTITY, "unknown", {"supported_features": features, "friendly_name": "Test vision"})
        hass.services.async_register(
            "ai_task", "generate_data", self.handle, supports_response=SupportsResponse.ONLY
        )

    async def handle(self, call: ServiceCall) -> dict[str, Any]:
        self.calls.append(dict(call.data))
        if self.delay:
            await asyncio.sleep(self.delay)
        if self.error:
            raise self.error
        return {"conversation_id": "x", "data": self.answer}


GOOD = {
    "band_found": True,
    "brand": "Fictiva",
    "line": "Reserva Uno",
    "vitola_name": "Robusto",
    "wrapper": "Maduro",
    "country_of_origin": "Nicaragua",
}


# ----- without AI Task --------------------------------------------------------------


async def test_ai_task_is_not_a_manifest_dependency() -> None:
    assert "ai_task" not in MANIFEST.get("dependencies", [])
    assert "ai_task" not in MANIFEST.get("after_dependencies", [])


async def test_loads_and_works_without_ai_task(hass: HomeAssistant, hass_ws_client, loaded_entry) -> None:
    assert "ai_task" not in hass.config.components
    client = await hass_ws_client(hass)
    await client.send_json_auto_id({"type": "vitola/band_scan_status"})
    msg = await client.receive_json()
    assert msg["success"]
    assert msg["result"]["available"] is False
    assert msg["result"]["reason"] == "no_ai_task"
    # The rest of Vitola still works.
    await client.send_json_auto_id({"type": "vitola/create", "record_type": "cigar", "values": {"brand": "Fictiva"}})
    assert (await client.receive_json())["success"]
    # Scanning says so plainly.
    photo = await _photo(hass)
    await client.send_json_auto_id({"type": "vitola/scan_band", "photo_id": photo["id"]})
    msg = await client.receive_json()
    assert not msg["success"]
    assert msg["error"]["code"] == "band_scan"
    assert "AI Task is not set up" in msg["error"]["message"]


# ----- when to show the button --------------------------------------------------------


async def test_status_hidden_without_capable_entity(hass: HomeAssistant, loaded_entry) -> None:
    FakeAITask(hass, features=1)  # generates data but takes no attachments
    state = bandscan.status(hass, _manager(hass))
    assert state["available"] is False
    assert state["reason"] == "no_entity"


async def test_status_uses_only_entity_or_setting(hass: HomeAssistant, loaded_entry) -> None:
    FakeAITask(hass)
    manager = _manager(hass)
    assert bandscan.status(hass, manager) | {"entities": None} == {
        "available": True, "enabled": True, "entity_id": ENTITY, "reason": "", "entities": None
    }
    # A second capable entity: with no HA preference, the user must pick one.
    hass.states.async_set("ai_task.other", "unknown", {"supported_features": 7})
    assert bandscan.status(hass, manager)["reason"] == "pick_entity"
    manager.update_settings({"band_scan_entity": "ai_task.other"})
    assert bandscan.status(hass, manager)["entity_id"] == "ai_task.other"
    # A picked entity that went away hides the button.
    hass.states.async_remove("ai_task.other")
    assert bandscan.status(hass, manager)["available"] is False
    assert bandscan.status(hass, manager)["reason"] == "entity_missing"


async def test_status_follows_home_assistant_preference(hass: HomeAssistant, loaded_entry) -> None:
    FakeAITask(hass)
    hass.states.async_set("ai_task.other", "unknown", {"supported_features": 3})

    class Prefs:
        gen_data_entity_id = "ai_task.other"

    hass.data["ai_task_preferences"] = Prefs()
    assert bandscan.status(hass, _manager(hass))["entity_id"] == "ai_task.other"


async def test_switch_off_hides_it(hass: HomeAssistant, loaded_entry) -> None:
    FakeAITask(hass)
    manager = _manager(hass)
    manager.update_settings({"band_scan": False})
    assert bandscan.status(hass, manager)["available"] is False


async def test_unavailable_entity_does_not_count(hass: HomeAssistant, loaded_entry) -> None:
    FakeAITask(hass)
    hass.states.async_set(ENTITY, "unavailable", {"supported_features": 3})
    assert bandscan.status(hass, _manager(hass))["available"] is False


# ----- a good scan ----------------------------------------------------------------


async def test_good_scan_suggests_and_saves_nothing(hass: HomeAssistant, hass_ws_client, loaded_entry) -> None:
    ai = FakeAITask(hass, GOOD)
    manager = _manager(hass)
    photo = await _photo(hass)
    before = json.dumps(manager.data["cigars"], sort_keys=True)
    client = await hass_ws_client(hass)
    await client.send_json_auto_id({"type": "vitola/scan_band", "photo_id": photo["id"]})
    msg = await client.receive_json()
    assert msg["success"], msg
    result = msg["result"]
    assert result["suggestions"] == {
        "brand": "Fictiva", "line": "Reserva Uno", "vitola_name": "Robusto",
        "wrapper": "Maduro", "country_of_origin": "Nicaragua", "shape": "robusto",
    }
    assert result["matches"] == []
    assert result["photo_id"] == photo["id"]
    # Exactly one call, with the fixed task, structure and the photo attached.
    (call,) = ai.calls
    assert call["entity_id"] == ENTITY
    assert call["structure"] == bandscan.STRUCTURE
    assert call["attachments"] == [
        {"media_content_id": f"media-source://vitola/photo/{photo['id']}", "media_content_type": "image/jpeg"}
    ]
    # Nothing written: no cigar, and the photo is still unattached.
    assert json.dumps(manager.data["cigars"], sort_keys=True) == before
    assert not any(c.get("band_photo_id") == photo["id"] for c in manager.data["cigars"].values())


async def test_empty_fields_stay_empty(hass: HomeAssistant, loaded_entry) -> None:
    FakeAITask(hass, {"band_found": True, "brand": "Fictiva", "line": "", "wrapper": None})
    photo = await _photo(hass)
    result = await bandscan.async_scan(hass, _manager(hass), photo_id=photo["id"])
    assert result["suggestions"] == {"brand": "Fictiva"}


async def test_shape_only_from_exact_match() -> None:
    assert bandscan.shape_of("Double Corona") == "double_corona"
    assert bandscan.shape_of("ROBUSTO") == "robusto"
    assert bandscan.shape_of("Robusto Extra") is None
    assert bandscan.shape_of("No. 2") is None
    assert bandscan.shape_of("Other") is None


# ----- matching -------------------------------------------------------------------


async def test_matches_existing_cigar_ignoring_case_and_accents(hass: HomeAssistant, loaded_entry) -> None:
    manager = _manager(hass)
    exact = manager.create("cigars", {"brand": "Fíctiva", "line": "Reserva-Uno", "vitola_name": "robusto"})
    near = manager.create("cigars", {"brand": "Fictiva", "line": "Reserva Uno", "vitola_name": "Toro"})
    manager.create("cigars", {"brand": "Other", "line": "Reserva Uno", "vitola_name": "Robusto"})
    before = dict(manager.data["cigars"][exact["id"]])
    FakeAITask(hass, GOOD)
    photo = await _photo(hass)
    result = await bandscan.async_scan(hass, manager, photo_id=photo["id"])
    assert [(m["cigar_id"], m["exact"]) for m in result["matches"]] == [(exact["id"], True), (near["id"], False)]
    # A match is only offered, never changed.
    assert manager.data["cigars"][exact["id"]] == before


async def test_brand_only_band_offers_that_brands_cigars(hass: HomeAssistant, loaded_entry) -> None:
    manager = _manager(hass)
    one = manager.create("cigars", {"brand": "Fictiva", "line": "Reserva Uno"})
    assert [m["cigar_id"] for m in bandscan.matches(manager, {"brand": "FICTIVA"})] == [one["id"]]
    assert bandscan.matches(manager, {"brand": ""}) == []


# ----- failures are quiet ----------------------------------------------------------------


@pytest.mark.parametrize(
    ("answer", "message"),
    [
        ({"band_found": False}, "no band"),
        ({"band_found": "no", "brand": "X"}, "no band"),
        ({"band_found": True}, "nothing on it"),
        ({"band_found": True, "brand": 42, "line": ["x"]}, "nothing on it"),
        ("Fictiva Robusto", "expected form"),
        (None, "expected form"),
        ([GOOD], "expected form"),
    ],
)
async def test_malformed_answers(hass: HomeAssistant, loaded_entry, answer, message) -> None:
    FakeAITask(hass, answer)
    photo = await _photo(hass)
    with pytest.raises(bandscan.BandScanError, match=message):
        await bandscan.async_scan(hass, _manager(hass), photo_id=photo["id"])
    # The photo is kept so it can still be the band photo.
    assert photo["id"] in _manager(hass).data["photos"]


async def test_oversized_and_hostile_text_is_trimmed(hass: HomeAssistant, loaded_entry) -> None:
    FakeAITask(hass, {
        "band_found": True,
        "brand": "<b>Fictiva</b>\x00\x1b[31m" + "A" * 5000,
        "line": "Reserva‮Uno\n\tDos",
        "extra": "ignored",
    })
    photo = await _photo(hass)
    result = await bandscan.async_scan(hass, _manager(hass), photo_id=photo["id"])
    brand = result["suggestions"]["brand"]
    assert len(brand) <= bandscan.MAX_TEXT
    assert brand.startswith("<b>Fictiva</b>")  # kept as text; the panel never renders it as HTML
    assert not any(ord(c) < 32 for c in brand)
    assert result["suggestions"]["line"] == "Reserva Uno Dos"
    assert "extra" not in result["suggestions"]


async def test_service_error_is_quiet(hass: HomeAssistant, loaded_entry) -> None:
    ai = FakeAITask(hass, GOOD)
    ai.error = HomeAssistantError("quota exceeded at provider")
    photo = await _photo(hass)
    with pytest.raises(bandscan.BandScanError, match="gave an error"):
        await bandscan.async_scan(hass, _manager(hass), photo_id=photo["id"])
    assert len(ai.calls) == 1  # no retries


async def test_timeout_is_quiet(hass: HomeAssistant, loaded_entry) -> None:
    ai = FakeAITask(hass, GOOD)
    ai.delay = 1
    photo = await _photo(hass)
    with patch.object(bandscan, "TIMEOUT", 0.05), pytest.raises(bandscan.BandScanError, match="too long"):
        await bandscan.async_scan(hass, _manager(hass), photo_id=photo["id"])
    assert len(ai.calls) == 1


async def test_no_entity_is_quiet(hass: HomeAssistant, loaded_entry) -> None:
    FakeAITask(hass, GOOD, features=1)
    photo = await _photo(hass)
    with pytest.raises(bandscan.BandScanError, match="no AI Task entity"):
        await bandscan.async_scan(hass, _manager(hass), photo_id=photo["id"])


async def test_unknown_photo(hass: HomeAssistant, loaded_entry) -> None:
    FakeAITask(hass, GOOD)
    with pytest.raises(Exception, match="No photo"):
        await bandscan.async_scan(hass, _manager(hass), photo_id="nope")


# ----- the action ------------------------------------------------------------------------


async def test_scan_band_action(hass: HomeAssistant, loaded_entry) -> None:
    ai = FakeAITask(hass, GOOD)
    manager = _manager(hass)
    cigar = manager.create("cigars", {"brand": "Fictiva", "line": "Reserva Uno", "vitola_name": "Robusto"})
    photo = await _photo(hass)
    result = await hass.services.async_call(
        DOMAIN, "scan_band", {"photo_id": photo["id"]}, blocking=True, return_response=True
    )
    assert result["suggestions"]["brand"] == "Fictiva"
    assert result["matches"][0]["cigar_id"] == cigar["id"]
    assert len(manager.data["cigars"]) == 1

    # A camera snapshot or other media-source image works too.
    result = await hass.services.async_call(
        DOMAIN, "scan_band", {"media_content_id": "media-source://camera/camera.door", "entity_id": ENTITY},
        blocking=True, return_response=True,
    )
    assert result["photo_id"] is None
    assert ai.calls[-1]["attachments"] == [
        {"media_content_id": "media-source://camera/camera.door", "media_content_type": "image/jpeg"}
    ]


async def test_scan_band_action_errors(hass: HomeAssistant, loaded_entry) -> None:
    ai = FakeAITask(hass, {"band_found": False})
    photo = await _photo(hass)
    with pytest.raises(ServiceValidationError, match="no band"):
        await hass.services.async_call(
            DOMAIN, "scan_band", {"photo_id": photo["id"]}, blocking=True, return_response=True
        )
    with pytest.raises(ServiceValidationError, match="not an AI Task entity"):
        await hass.services.async_call(
            DOMAIN, "scan_band", {"photo_id": photo["id"], "entity_id": "ai_task.nope"},
            blocking=True, return_response=True,
        )
    with pytest.raises(Exception):  # neither or both photo inputs
        await hass.services.async_call(DOMAIN, "scan_band", {}, blocking=True, return_response=True)
    assert len(ai.calls) == 1


# ----- the real AI Task integration, with a fake entity ------------------------------------


async def test_real_ai_task_reads_the_photo_file(hass: HomeAssistant, loaded_entry) -> None:
    """The request passes AI Task's own schema and the attachment resolves to our file."""
    assert await async_setup_component(hass, "homeassistant", {})
    assert await async_setup_component(hass, "ai_task", {})
    await hass.async_block_till_done()
    from homeassistant.components.ai_task import (  # noqa: PLC0415
        AITaskEntity, AITaskEntityFeature, GenDataTaskResult,
    )

    seen: dict[str, Any] = {}

    class FakeEntity(AITaskEntity):
        _attr_name = "Fake vision"
        _attr_unique_id = "fake_vision"
        _attr_supported_features = AITaskEntityFeature.GENERATE_DATA | AITaskEntityFeature.SUPPORT_ATTACHMENTS

        async def _async_generate_data(self, task, chat_log):
            seen["task"] = task
            seen["bytes"] = task.attachments[0].path.read_bytes()
            return GenDataTaskResult(conversation_id="c", data=dict(GOOD))

    await hass.data["ai_task"].async_add_entities([FakeEntity()])
    await hass.async_block_till_done()
    (entity_id,) = hass.states.async_entity_ids("ai_task")

    manager = _manager(hass)
    assert bandscan.status(hass, manager)["entity_id"] == entity_id
    photo = await _photo(hass)
    result = await bandscan.async_scan(hass, manager, photo_id=photo["id"])
    assert result["suggestions"]["brand"] == "Fictiva"
    task = seen["task"]
    assert task.name == bandscan.TASK_NAME
    assert task.attachments[0].mime_type == "image/jpeg"
    assert task.attachments[0].path == manager.photo_dir / manager.data["photos"][photo["id"]]["file"]
    assert seen["bytes"][:2] == b"\xff\xd8"  # the re-encoded JPEG, not anything else


async def test_media_source_refuses_unknown_ids(hass: HomeAssistant, loaded_entry) -> None:
    assert await async_setup_component(hass, "media_source", {})
    from homeassistant.components import media_source  # noqa: PLC0415

    with pytest.raises(media_source.Unresolvable):
        await media_source.async_resolve_media(hass, "media-source://vitola/photo/nope", None)
    with pytest.raises(media_source.Unresolvable):
        await media_source.async_resolve_media(hass, "media-source://vitola/../secrets", None)
    browse = await media_source.async_browse_media(hass, "media-source://vitola")
    assert browse.children == []
