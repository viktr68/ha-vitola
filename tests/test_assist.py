"""Assist intents, LLM tools and the custom sentences (SPEC §6b)."""

from __future__ import annotations

from datetime import timedelta
from pathlib import Path
import shutil
from typing import Any

import pytest

from homeassistant.components import conversation
from homeassistant.core import Context, HomeAssistant
from homeassistant.helpers import intent, llm
from homeassistant.setup import async_setup_component
from homeassistant.util import dt as dt_util

from custom_components.vitola import supplies
from custom_components.vitola.const import DOMAIN
from custom_components.vitola.manager import VitolaManager

SENTENCES = Path(__file__).parents[1] / "docs/assist/en/vitola.yaml"


@pytest.fixture
def manager(hass: HomeAssistant, loaded_entry) -> VitolaManager:
    return loaded_entry.runtime_data.manager


@pytest.fixture
async def with_intents(hass: HomeAssistant, loaded_entry) -> None:
    assert await async_setup_component(hass, "intent", {})
    await hass.async_block_till_done()


@pytest.fixture
def ids(manager: VitolaManager) -> dict[str, str]:
    """Two humidors and five cigars, some brands sharing words."""
    cabinet = manager.create(
        "humidors",
        {
            "name": "Cabinet",
            "shelves": ["Upper", "Lower"],
            "compartments": {"Upper": ["Left", "Right"]},
        },
    )
    desk = manager.create("humidors", {"name": "Desk", "type": "desktop"})

    def cigar(brand: str, line: str, vitola: str = "") -> str:
        return manager.create(
            "cigars", {"brand": brand, "line": line, "vitola_name": vitola}
        )["id"]

    out = {
        "cabinet": cabinet["id"],
        "desk": desk["id"],
        "exclusivo": cigar("Padrón", "1964 Anniversary", "Exclusivo"),
        "serie": cigar("Padrón", "1926 Serie", "No. 2"),
        "short_story": cigar("Arturo Fuente", "Hemingway", "Short Story"),
        "classic": cigar("Arturo Fuente", "Hemingway", "Classic"),
        "bijou": cigar("My Father", "Le Bijou 1922", "Toro"),
    }

    def buy(cigar_id: str, *placements: tuple[str, str | None, str | None, int], **extra):
        manager.add_purchase(
            {"cigar_id": cigar_id, "quantity": sum(p[3] for p in placements), **extra},
            [
                {"humidor_id": out[h], "shelf": s, "compartment": c, "quantity": n}
                for h, s, c, n in placements
            ],
        )

    buy(out["exclusivo"], ("cabinet", "Upper", "Left", 8), ("desk", None, None, 4))
    buy(out["serie"], ("cabinet", "Lower", None, 5))
    buy(out["short_story"], ("cabinet", "Upper", "Right", 3))
    buy(out["classic"], ("desk", None, None, 2))
    buy(out["bijou"], ("cabinet", "Lower", None, 10))
    return out


async def ask(
    hass: HomeAssistant, intent_type: str, user_id: str | None = None, **slots: Any
) -> intent.IntentResponse:
    return await intent.async_handle(
        hass,
        "test",
        intent_type,
        {k: {"value": v} for k, v in slots.items()},
        context=Context(user_id=user_id),
        language="en",
    )


def speech(response: intent.IntentResponse) -> str:
    return response.speech["plain"]["speech"]


async def say(hass: HomeAssistant, intent_type: str, **slots: Any) -> str:
    return speech(await ask(hass, intent_type, **slots))


# ----- loading ---------------------------------------------------------------


async def test_vitola_loads_without_assist(hass: HomeAssistant, loaded_entry) -> None:
    """No intent, conversation or llm integration: Vitola still loads, no intents."""
    for domain in ("intent", "conversation", "llm"):
        assert domain not in hass.config.components
    assert not [h for h in intent.async_get(hass) if h.intent_type.startswith("Vitola")]


async def test_intents_registered(hass: HomeAssistant, with_intents) -> None:
    types = {h.intent_type for h in intent.async_get(hass)}
    assert {
        "VitolaCountSticks",
        "VitolaWhereIs",
        "VitolaHumidorStatus",
        "VitolaLastSmoke",
        "VitolaLowStock",
        "VitolaSmoke",
    } <= types


async def test_intent_when_not_set_up(hass: HomeAssistant, loaded_entry, with_intents) -> None:
    await hass.config_entries.async_unload(loaded_entry.entry_id)
    await hass.async_block_till_done()
    response = await ask(hass, "VitolaCountSticks")
    assert response.response_type is intent.IntentResponseType.ERROR
    assert speech(response) == "Vitola is not set up."


# ----- counting --------------------------------------------------------------


async def test_count_total(hass: HomeAssistant, ids, with_intents) -> None:
    response = await ask(hass, "VitolaCountSticks")
    assert response.response_type is intent.IntentResponseType.QUERY_ANSWER
    assert speech(response) == "You have 32 sticks in 2 humidors."


async def test_count_empty(hass: HomeAssistant, with_intents) -> None:
    assert await say(hass, "VitolaCountSticks") == "You have no cigars in stock."


async def test_count_humidor(hass: HomeAssistant, ids, with_intents) -> None:
    assert await say(hass, "VitolaCountSticks", humidor="the cabinet") == (
        "The Cabinet holds 26 sticks: 10 My Father Le Bijou 1922 Toro, "
        "8 Padrón 1964 Anniversary Exclusivo, 5 Padrón 1926 Serie No. 2 "
        "and 3 Arturo Fuente Hemingway Short Story."
    )
    # By type, when only one humidor is a desktop.
    assert await say(hass, "VitolaCountSticks", humidor="desktop") == (
        "The Desk holds 6 sticks: 4 Padrón 1964 Anniversary Exclusivo "
        "and 2 Arturo Fuente Hemingway Classic."
    )


async def test_count_brand_plural_without_accent(hass: HomeAssistant, ids, with_intents) -> None:
    assert await say(hass, "VitolaCountSticks", cigar="Padrons") == (
        "You have 17 sticks: 12 Padrón 1964 Anniversary Exclusivo "
        "and 5 Padrón 1926 Serie No. 2."
    )
    assert await say(hass, "VitolaCountSticks", cigar="my padrons") == (
        "You have 17 sticks: 12 Padrón 1964 Anniversary Exclusivo "
        "and 5 Padrón 1926 Serie No. 2."
    )


async def test_count_one_cigar(hass: HomeAssistant, ids, with_intents) -> None:
    assert await say(hass, "VitolaCountSticks", cigar="PADRON 1964 exclusivo") == (
        "You have 12 Padrón 1964 Anniversary Exclusivo."
    )
    assert await say(hass, "VitolaCountSticks", cigar="padron 1964", humidor="desk") == (
        "You have 4 Padrón 1964 Anniversary Exclusivo in the Desk."
    )
    assert await say(hass, "VitolaCountSticks", cigar="serie number 2", humidor="desk") == (
        "You have no Padrón 1926 Serie No. 2 in the Desk."
    )
    # "My" is part of the brand here, not filler.
    assert await say(hass, "VitolaCountSticks", cigar="My Father") == (
        "You have 10 My Father Le Bijou 1922 Toro."
    )


async def test_count_unknown_names(hass: HomeAssistant, ids, with_intents) -> None:
    assert await say(hass, "VitolaCountSticks", cigar="Cohiba") == (
        "I found no cigar called Cohiba."
    )
    # Speech-to-text mangling: no fuzzy guess.
    assert await say(hass, "VitolaCountSticks", cigar="Padrone") == (
        "I found no cigar called Padrone."
    )
    assert await say(hass, "VitolaCountSticks", humidor="garage") == (
        "I found no humidor called garage."
    )


# ----- where -----------------------------------------------------------------


async def test_where_is(hass: HomeAssistant, ids, with_intents) -> None:
    assert await say(hass, "VitolaWhereIs", cigar="padron exclusivos") == (
        "Padrón 1964 Anniversary Exclusivo: 8 in the Cabinet, Upper, Left and 4 in the Desk."
    )
    assert await say(hass, "VitolaWhereIs", cigar="Hemingways") == (
        "Arturo Fuente Hemingway Short Story: 3 in the Cabinet, Upper, Right. "
        "Arturo Fuente Hemingway Classic: 2 in the Desk."
    )
    assert await say(hass, "VitolaWhereIs", cigar="Montecristo") == (
        "I found no cigar called Montecristo."
    )


async def test_where_is_out_of_stock(hass: HomeAssistant, manager, ids, with_intents) -> None:
    manager.create("cigars", {"brand": "Oliva", "line": "Serie V", "vitola_name": "Melanio"})
    assert await say(hass, "VitolaWhereIs", cigar="oliva") == (
        "You have no Oliva Serie V Melanio in stock."
    )


# ----- humidor status --------------------------------------------------------


async def test_humidor_status(hass: HomeAssistant, manager, ids, with_intents) -> None:
    hass.states.async_set("sensor.box_humidity", "68.4", {"unit_of_measurement": "%"})
    hass.states.async_set("sensor.box_temperature", "19.5", {"unit_of_measurement": "°C"})
    changed = (dt_util.now().date() - timedelta(days=34)).isoformat()
    manager.update(
        "humidors",
        ids["cabinet"],
        {
            "humidity_entity": "sensor.box_humidity",
            "temperature_entity": "sensor.box_temperature",
            "humidification": "boveda_69",
            "humidification_changed_on": changed,
        },
    )
    assert await say(hass, "VitolaHumidorStatus", humidor="cabinet") == (
        "The Cabinet is at 68.4% and 19.5 °C, inside its 65 to 72% range. "
        "Humidification was last changed 34 days ago."
    )

    hass.states.async_set("sensor.box_humidity", "61", {"unit_of_measurement": "%"})
    assert (await say(hass, "VitolaHumidorStatus", humidor="cabinet")).startswith(
        "The Cabinet is at 61% and 19.5 °C, below its 65 to 72% range."
    )
    hass.states.async_set("sensor.box_humidity", "unavailable")
    assert (await say(hass, "VitolaHumidorStatus", humidor="cabinet")).startswith(
        "The humidity sensor in the Cabinet has no reading right now."
    )
    assert await say(hass, "VitolaHumidorStatus", humidor="desk") == (
        "The Desk has no humidity sensor linked."
    )


async def test_humidor_status_all(hass: HomeAssistant, manager, ids, with_intents) -> None:
    hass.states.async_set("sensor.box_humidity", "74", {"unit_of_measurement": "%"})
    manager.update("humidors", ids["cabinet"], {"humidity_entity": "sensor.box_humidity"})
    assert await say(hass, "VitolaHumidorStatus") == (
        "The Cabinet: 74%, too humid. The Desk: no humidity reading."
    )


async def test_humidor_status_none(hass: HomeAssistant, with_intents) -> None:
    assert await say(hass, "VitolaHumidorStatus") == "You have no humidors yet."


# ----- last smoke ------------------------------------------------------------


def _review(manager: VitolaManager, cigar_id: str, days_ago: int, score: float | None, user_id):
    started = dt_util.utcnow() - timedelta(days=days_ago)
    values: dict[str, Any] = {"cigar_id": cigar_id, "started_at": started}
    if score is not None:
        values["score"] = score
    return manager.log_review(values, user_id=user_id)


async def test_last_smoke_is_per_user(
    hass: HomeAssistant, manager, ids, hass_admin_user, with_intents
) -> None:
    anna = await hass.auth.async_create_user("Anna")
    _review(manager, ids["exclusivo"], 3, 92, hass_admin_user.id)
    _review(manager, ids["bijou"], 1, 88, anna.id)
    _review(manager, ids["serie"], 20, None, hass_admin_user.id)

    me = hass_admin_user.id
    assert speech(await ask(hass, "VitolaLastSmoke", user_id=me)) == (
        "Your last smoke was the Padrón 1964 Anniversary Exclusivo, 3 days ago. "
        "You scored it 92 out of 100."
    )
    assert speech(await ask(hass, "VitolaLastSmoke", user_id=anna.id)) == (
        "Your last smoke was the My Father Le Bijou 1922 Toro, yesterday. "
        "You scored it 88 out of 100."
    )
    assert speech(await ask(hass, "VitolaLastSmoke", user_id=me, cigar="padron serie")) == (
        "You last smoked the Padrón 1926 Serie No. 2 20 days ago."
    )
    assert speech(await ask(hass, "VitolaLastSmoke", user_id=anna.id, cigar="padron")) == (
        "You haven't logged a smoke of padron yet."
    )
    assert speech(await ask(hass, "VitolaLastSmoke", user_id=me, cigar="Cohiba")) == (
        "I found no cigar called Cohiba."
    )


async def test_last_smoke_score_on_users_scale(
    hass: HomeAssistant, manager, ids, hass_admin_user, with_intents
) -> None:
    manager.update_settings({"score_scale": "5"})
    _review(manager, ids["exclusivo"], 0, 90, hass_admin_user.id)
    assert speech(await ask(hass, "VitolaLastSmoke", user_id=hass_admin_user.id)) == (
        "Your last smoke was the Padrón 1964 Anniversary Exclusivo, today. "
        "You scored it 4.5 out of 5."
    )


async def test_last_smoke_without_user_says_whose(
    hass: HomeAssistant, manager, ids, hass_admin_user, with_intents
) -> None:
    anna = await hass.auth.async_create_user("Anna")
    _review(manager, ids["exclusivo"], 3, 92, hass_admin_user.id)
    _review(manager, ids["bijou"], 1, 88, anna.id)
    assert await say(hass, "VitolaLastSmoke") == (
        "The last smoke was Anna's My Father Le Bijou 1922 Toro, yesterday. "
        "Anna scored it 88 out of 100."
    )
    assert await say(hass, "VitolaLastSmoke", cigar="padron") == (
        "Mock User last smoked the Padrón 1964 Anniversary Exclusivo 3 days ago. "
        "Mock User scored it 92 out of 100."
    )
    # A review with no user (an import) names no one.
    _review(manager, ids["classic"], 0, None, None)
    assert await say(hass, "VitolaLastSmoke") == (
        "The last smoke was the Arturo Fuente Hemingway Classic, today."
    )


async def test_last_smoke_none(hass: HomeAssistant, ids, hass_admin_user, with_intents) -> None:
    assert speech(await ask(hass, "VitolaLastSmoke", user_id=hass_admin_user.id)) == (
        "You haven't logged a smoke yet."
    )
    assert await say(hass, "VitolaLastSmoke") == "No smokes are logged yet."


# ----- low stock -------------------------------------------------------------


async def test_low_stock(hass: HomeAssistant, manager, ids, with_intents) -> None:
    assert await say(hass, "VitolaLowStock") == "No cigar has a low-stock level set."
    manager.update("cigars", ids["classic"], {"low_stock_threshold": 1})
    assert await say(hass, "VitolaLowStock") == "Nothing is running low."
    manager.update("cigars", ids["classic"], {"low_stock_threshold": 2})
    manager.update("cigars", ids["short_story"], {"low_stock_threshold": 5})
    assert await say(hass, "VitolaLowStock") == (
        "Running low: Arturo Fuente Hemingway Classic with 2 left "
        "and Arturo Fuente Hemingway Short Story with 3 left."
    )
    # Low supplies follow the cigars (SPEC §4d).
    supplies.add(manager, {"name": "Boveda 69 %", "kind": "humidity_pack", "rh": 69, "count": 1, "low_stock_threshold": 2})
    assert await say(hass, "VitolaLowStock") == (
        "Running low: Arturo Fuente Hemingway Classic with 2 left, "
        "Arturo Fuente Hemingway Short Story with 3 left and Boveda 69 % with 1 left."
    )


async def test_low_stock_supplies_only(hass: HomeAssistant, manager, with_intents) -> None:
    supplies.add(manager, {"name": "Butane", "count": 0, "low_stock_threshold": 0})
    assert await say(hass, "VitolaLowStock") == "Running low: Butane with 0 left."


# ----- smoke -----------------------------------------------------------------


async def test_smoke_takes_exactly_one(hass: HomeAssistant, manager, ids, with_intents) -> None:
    response = await ask(hass, "VitolaSmoke", cigar="my father")
    assert response.response_type is intent.IntentResponseType.ACTION_DONE
    assert speech(response) == (
        "Took one My Father Le Bijou 1922 Toro out of the Cabinet, Lower. 9 left."
    )
    assert manager.cigar_stock(ids["bijou"]) == 9
    assert manager.total_sticks() == 31
    assert manager.check_stock() == []
    purchase = next(
        p for p in manager.data["purchases"].values() if p["cigar_id"] == ids["bijou"]
    )
    assert purchase["smoked_count"] == 1


async def test_smoke_fires_activity_event(hass: HomeAssistant, manager, ids, with_intents) -> None:
    fired = []
    manager.async_add_event_listener(lambda event_type, data: fired.append((event_type, data)))
    await ask(hass, "VitolaSmoke", cigar="Hemingway Classic")
    assert [e[0] for e in fired] == ["stick_smoked"]
    assert fired[0][1]["remaining"] == 1


async def test_smoke_last_stick(hass: HomeAssistant, manager, ids, with_intents) -> None:
    await ask(hass, "VitolaSmoke", cigar="Hemingway Classic")
    assert await say(hass, "VitolaSmoke", cigar="Hemingway Classic") == (
        "Took the last Arturo Fuente Hemingway Classic out of the Desk."
    )
    assert manager.cigar_stock(ids["classic"]) == 0
    assert await say(hass, "VitolaSmoke", cigar="Hemingway Classic") == (
        "You have no Arturo Fuente Hemingway Classic in stock."
    )
    assert manager.check_stock() == []


async def test_smoke_refuses_several_cigars(hass: HomeAssistant, manager, ids, with_intents) -> None:
    before = manager.total_sticks()
    response = await ask(hass, "VitolaSmoke", cigar="Hemingway")
    assert response.response_type is intent.IntentResponseType.QUERY_ANSWER
    assert speech(response) == (
        "Which one: Arturo Fuente Hemingway Classic or Arturo Fuente Hemingway Short Story? "
        "I didn't take anything out."
    )
    assert manager.total_sticks() == before


async def test_smoke_refuses_several_places(hass: HomeAssistant, manager, ids, with_intents) -> None:
    before = manager.total_sticks()
    response = await ask(hass, "VitolaSmoke", cigar="padron exclusivo")
    assert response.response_type is intent.IntentResponseType.QUERY_ANSWER
    assert speech(response) == (
        "You have Padrón 1964 Anniversary Exclusivo in more than one place: "
        "8 in the Cabinet, Upper, Left or 4 in the Desk. Which one? I didn't take anything out."
    )
    assert manager.total_sticks() == before

    # Naming the place settles it.
    assert await say(hass, "VitolaSmoke", cigar="padron exclusivo", humidor="desk") == (
        "Took one Padrón 1964 Anniversary Exclusivo out of the Desk. 11 left."
    )
    assert manager.humidor_sticks(ids["desk"]) == 5
    assert manager.check_stock() == []


async def test_smoke_same_shelf_different_compartments(
    hass: HomeAssistant, manager, ids, with_intents
) -> None:
    manager.add_purchase(
        {"cigar_id": ids["serie"], "quantity": 2},
        [{"humidor_id": ids["cabinet"], "shelf": "Upper", "compartment": "Right", "quantity": 2}],
    )
    # Lower (5) and Upper/Right (2): still two places in one humidor.
    text = await say(hass, "VitolaSmoke", cigar="1926 serie", humidor="cabinet")
    assert "more than one place" in text
    assert manager.cigar_stock(ids["serie"]) == 7
    assert await say(
        hass, "VitolaSmoke", cigar="1926 serie", humidor="cabinet", shelf="upper shelf"
    ) == "Took one Padrón 1926 Serie No. 2 out of the Cabinet, Upper, Right. 6 left."
    assert await say(
        hass, "VitolaSmoke", cigar="1926 serie", humidor="cabinet", shelf="top"
    ) == "You have no Padrón 1926 Serie No. 2 there."
    assert manager.cigar_stock(ids["serie"]) == 6


async def test_smoke_same_place_takes_longest_resting(
    hass: HomeAssistant, manager, ids, with_intents
) -> None:
    newer = manager.add_purchase(
        {"cigar_id": ids["serie"], "quantity": 3, "into_humidor_on": "2026-12-01"},
        [{"humidor_id": ids["cabinet"], "shelf": "Lower", "quantity": 3}],
    )
    older = manager.add_purchase(
        {"cigar_id": ids["serie"], "quantity": 1, "into_humidor_on": "2024-01-01"},
        [{"humidor_id": ids["cabinet"], "shelf": "Lower", "quantity": 1}],
    )
    await ask(hass, "VitolaSmoke", cigar="serie no 2")
    assert manager.data["purchases"][older["id"]]["smoked_count"] == 1
    assert manager.data["purchases"][newer["id"]]["smoked_count"] == 0


async def test_smoke_unknown_or_wrong_place(hass: HomeAssistant, manager, ids, with_intents) -> None:
    before = manager.total_sticks()
    assert await say(hass, "VitolaSmoke", cigar="Cohiba Behike") == (
        "I found no cigar called Cohiba Behike."
    )
    assert await say(hass, "VitolaSmoke", cigar="my father", humidor="desk") == (
        "You have no My Father Le Bijou 1922 Toro in the Desk."
    )
    assert await say(hass, "VitolaSmoke", cigar="my father", humidor="garage") == (
        "I found no humidor called garage."
    )
    assert manager.total_sticks() == before


async def test_ambiguous_humidor(hass: HomeAssistant, manager, ids, with_intents) -> None:
    manager.create("humidors", {"name": "Cabinet Two"})
    # The exact name wins; a word shared by two humidors asks.
    assert (await say(hass, "VitolaCountSticks", humidor="cabinet")).startswith("The Cabinet holds")
    manager.create("humidors", {"name": "Small Desk"})
    manager.update("humidors", ids["desk"], {"name": "Big Desk"})
    assert await say(hass, "VitolaCountSticks", humidor="desk") == (
        "Which humidor: Big Desk or Small Desk?"
    )


# ----- LLM tools -------------------------------------------------------------


def _llm_context(user_id: str | None = None) -> llm.LLMContext:
    return llm.LLMContext(
        platform="test",
        context=Context(user_id=user_id),
        language="en",
        assistant=conversation.DOMAIN,
        device_id=None,
    )


async def test_llm_tools(hass: HomeAssistant, manager, ids, with_intents) -> None:
    assert await async_setup_component(hass, "llm", {})
    api = await llm.async_get_api(hass, llm.LLM_API_ASSIST, _llm_context())
    tools = {tool.name: tool for tool in api.tools}
    assert {
        "vitola__VitolaCountSticks",
        "vitola__VitolaWhereIs",
        "vitola__VitolaHumidorStatus",
        "vitola__VitolaLastSmoke",
        "vitola__VitolaLowStock",
        "vitola__VitolaSmoke",
    } <= set(tools)
    assert all(t.integration == DOMAIN for n, t in tools.items() if n.startswith("vitola__"))
    assert tools["vitola__VitolaCountSticks"].annotations.read_only
    assert not tools["vitola__VitolaSmoke"].annotations.read_only
    assert "vitola__VitolaSmoke" in api.api_prompt

    result = await api.async_call_tool(
        llm.ToolInput(tool_name="vitola__VitolaCountSticks", tool_args={"cigar": "padrons"})
    )
    assert result.data["speech"]["plain"]["speech"].startswith("You have 17 sticks")

    result = await api.async_call_tool(
        llm.ToolInput(tool_name="vitola__VitolaSmoke", tool_args={"cigar": "Hemingway"})
    )
    assert "Which one" in result.data["speech"]["plain"]["speech"]
    assert manager.total_sticks() == 32


async def test_llm_tools_only_for_assist_and_when_loaded(
    hass: HomeAssistant, loaded_entry, with_intents
) -> None:
    from custom_components.vitola import llm as vitola_llm  # noqa: PLC0415

    assert await async_setup_component(hass, "llm", {})
    assert vitola_llm.async_get_tools(hass, _llm_context(), "other_api") is None
    assert vitola_llm.async_get_tools(hass, _llm_context(), llm.LLM_API_ASSIST) is not None
    await hass.config_entries.async_unload(loaded_entry.entry_id)
    await hass.async_block_till_done()
    assert vitola_llm.async_get_tools(hass, _llm_context(), llm.LLM_API_ASSIST) is None


# ----- the README's custom sentences, through the built-in agent -------------


@pytest.fixture
async def with_sentences(hass: HomeAssistant, tmp_path: Path, loaded_entry) -> None:
    hass.config.config_dir = str(tmp_path)
    target = tmp_path / "custom_sentences/en"
    target.mkdir(parents=True)
    shutil.copy(SENTENCES, target / "vitola.yaml")
    assert await async_setup_component(hass, "homeassistant", {})
    assert await async_setup_component(hass, "conversation", {})
    await hass.async_block_till_done()


async def converse(hass: HomeAssistant, text: str, user_id: str | None = None) -> str:
    result = await conversation.async_converse(
        hass, text, None, Context(user_id=user_id), language="en"
    )
    return result.response.speech["plain"]["speech"]


@pytest.mark.parametrize(
    ("text", "answer"),
    [
        ("how many cigars do I have", "You have 32 sticks in 2 humidors."),
        ("what's in the desk", "The Desk holds 6 sticks"),
        ("how many Padróns do I have", "You have 17 sticks: 12 Padrón"),
        ("how many padrons do I have in the desk", "You have 4 Padrón 1964"),
        ("where are my Hemingways", "Arturo Fuente Hemingway Short Story: 3 in the Cabinet"),
        ("how is the cabinet doing", "The Cabinet has no humidity sensor linked."),
        ("how are my humidors", "The Cabinet: no humidity reading."),
        ("what did I smoke last", "No smokes are logged yet."),
        ("when did I last smoke a Padrón 1964", "No smoke of Padrón 1964 Anniversary"),
        ("what's running low", "No cigar has a low-stock level set."),
        ("I'm smoking a Hemingway", "Which one: Arturo Fuente Hemingway Classic or"),
    ],
)
async def test_custom_sentences(
    hass: HomeAssistant, ids, with_sentences, text: str, answer: str
) -> None:
    assert (await converse(hass, text)).startswith(answer)


async def test_custom_sentences_smoke(hass: HomeAssistant, manager, ids, with_sentences) -> None:
    assert await converse(hass, "I'm smoking a Padron exclusivo from the desk") == (
        "Took one Padrón 1964 Anniversary Exclusivo out of the Desk. 11 left."
    )
    assert manager.cigar_stock(ids["exclusivo"]) == 11


async def test_smoke_place_inside_the_name(hass: HomeAssistant, manager, ids, with_intents) -> None:
    """A wildcard that swallowed the place still works, and still never guesses."""
    assert await say(hass, "VitolaSmoke", cigar="padron exclusivo out of the cabinet") == (
        "Took one Padrón 1964 Anniversary Exclusivo out of the Cabinet, Upper, Left. 11 left."
    )
    assert await say(hass, "VitolaSmoke", cigar="Hemingway from the desk") == (
        "Which one: Arturo Fuente Hemingway Classic or Arturo Fuente Hemingway Short Story? "
        "I didn't take anything out."
    )
    assert await say(hass, "VitolaSmoke", cigar="Cohiba from the desk") == (
        "I found no cigar called Cohiba from the desk."
    )
    assert manager.cigar_stock(ids["exclusivo"]) == 11


async def test_intents_when_assist_loads_first(hass: HomeAssistant) -> None:
    from pytest_homeassistant_custom_component.common import MockConfigEntry  # noqa: PLC0415

    assert await async_setup_component(hass, "intent", {})
    entry = MockConfigEntry(domain=DOMAIN, title="Vitola", data={})
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    assert await say(hass, "VitolaCountSticks") == "You have no cigars in stock."
