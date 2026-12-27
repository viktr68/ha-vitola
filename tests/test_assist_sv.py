"""Assist in Swedish: the same intents, Swedish words and answers (SPEC §6b, §6c)."""

from __future__ import annotations

import json
from pathlib import Path
import shutil
from typing import Any

import pytest

from homeassistant.components import conversation
from homeassistant.core import Context, HomeAssistant
from homeassistant.helpers import intent
from homeassistant.setup import async_setup_component

from .test_assist import ids, manager, with_intents  # noqa: F401 - shared fixtures

ROOT = Path(__file__).parents[1]
RESPONSES = ROOT / "custom_components/vitola/assist_responses"
SENTENCES = ROOT / "docs/assist/sv/vitola.yaml"


async def say(hass: HomeAssistant, intent_type: str, language: str = "sv", **slots: Any) -> str:
    response = await intent.async_handle(
        hass,
        "test",
        intent_type,
        {k: {"value": v} for k, v in slots.items()},
        context=Context(),
        language=language,
    )
    return response.speech["plain"]["speech"]


def test_every_language_has_every_text() -> None:
    """Same keys and the same {placeholders} in each responses file as in English."""
    english = json.loads((RESPONSES / "en.json").read_text(encoding="utf-8"))
    fields = lambda v: sorted(set(__import__("re").findall(r"\{(\w+)\}", json.dumps(v))))  # noqa: E731
    for path in RESPONSES.glob("*.json"):
        other = json.loads(path.read_text(encoding="utf-8"))
        assert set(other) == set(english), path.name
        for key, value in english.items():
            if key == "words":
                assert set(other[key]) == set(value), path.name
                continue
            assert fields(other[key]) == fields(value), f"{path.name}: {key}"


async def test_count_in_swedish(hass: HomeAssistant, ids, with_intents) -> None:
    assert await say(hass, "VitolaCountSticks") == "Du har 32 cigarrer i 2 humidorer."
    assert (await say(hass, "VitolaCountSticks", humidor="desk")).startswith("Desk har 6 cigarrer: ")
    assert (await say(hass, "VitolaCountSticks", cigar="padrónerna")).startswith("Du har 17 cigarrer: 12 Padrón")
    assert await say(hass, "VitolaCountSticks", cigar="cohiba") == "Jag hittade ingen cigarr som heter cohiba."


async def test_swedish_words_for_humidor_types(hass: HomeAssistant, ids, with_intents) -> None:
    """'skåpet' is the only cabinet, 'bordshumidorn' the only desktop humidor."""
    assert (await say(hass, "VitolaCountSticks", humidor="skåpet")).startswith("Cabinet har 26 cigarrer: ")
    assert (await say(hass, "VitolaCountSticks", humidor="min bordshumidor")).startswith("Desk har 6 cigarrer")
    assert (await say(hass, "VitolaCountSticks", humidor="humidorn")) == "Jag hittade ingen humidor som heter humidorn."


async def test_where_and_lead_words(hass: HomeAssistant, ids, with_intents) -> None:
    assert await say(hass, "VitolaWhereIs", cigar="mina hemingways short story") == (
        "Arturo Fuente Hemingway Short Story: 3 i Cabinet, Upper, Right."
    )
    # "My Father" is still a brand: lead words are dropped only when nothing matches.
    assert (await say(hass, "VitolaWhereIs", cigar="My Father")).startswith("My Father Le Bijou 1922 Toro: 10 i")


async def test_smoke_in_swedish(hass: HomeAssistant, manager, ids, with_intents) -> None:
    assert await say(hass, "VitolaSmoke", cigar="padron exclusivo ur desk") == (
        "Tog ut en Padrón 1964 Anniversary Exclusivo ur Desk. 11 kvar."
    )
    assert await say(hass, "VitolaSmoke", cigar="Hemingway") == (
        "Vilken: Arturo Fuente Hemingway Classic eller Arturo Fuente Hemingway Short Story? "
        "Jag tog inte ut något."
    )
    assert manager.cigar_stock(ids["exclusivo"]) == 11


async def test_unknown_language_answers_in_english(hass: HomeAssistant, ids, with_intents) -> None:
    for language in ("de", "en-GB"):
        assert await say(hass, "VitolaCountSticks", language=language) == "You have 32 sticks in 2 humidors."


@pytest.fixture
async def with_sentences(hass: HomeAssistant, tmp_path: Path, loaded_entry) -> None:
    hass.config.config_dir = str(tmp_path)
    target = tmp_path / "custom_sentences/sv"
    target.mkdir(parents=True)
    shutil.copy(SENTENCES, target / "vitola.yaml")
    assert await async_setup_component(hass, "homeassistant", {})
    assert await async_setup_component(hass, "conversation", {})
    await hass.async_block_till_done()


@pytest.mark.parametrize(
    ("text", "answer"),
    [
        ("hur många cigarrer har jag", "Du har 32 cigarrer i 2 humidorer."),
        ("vad finns i desk", "Desk har 6 cigarrer"),
        ("hur många padróns har jag", "Du har 17 cigarrer: 12 Padrón"),
        ("var är mina hemingway short story", "Arturo Fuente Hemingway Short Story: 3 i Cabinet"),
        ("hur mår cabinet", "Cabinet har ingen fuktgivare kopplad."),
        ("hur mår mina humidorer", "Cabinet: inget fuktvärde."),
        ("vad rökte jag senast", "Inga cigarrstunder är loggade än."),
        ("vad håller på att ta slut", "Ingen cigarr har en nivå för lågt lager."),
        ("jag röker en hemingway", "Vilken: Arturo Fuente Hemingway Classic eller"),
    ],
)
async def test_swedish_sentences(hass: HomeAssistant, ids, with_sentences, text: str, answer: str) -> None:
    result = await conversation.async_converse(hass, text, None, Context(), language="sv")
    assert result.response.speech["plain"]["speech"].startswith(answer)


async def test_swedish_sentence_smoke(hass: HomeAssistant, manager, ids, with_sentences) -> None:
    result = await conversation.async_converse(
        hass, "jag röker en padron exclusivo från desk", None, Context(), language="sv"
    )
    assert result.response.speech["plain"]["speech"] == "Tog ut en Padrón 1964 Anniversary Exclusivo ur Desk. 11 kvar."
    assert manager.cigar_stock(ids["exclusivo"]) == 11
