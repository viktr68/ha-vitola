"""Assist intents (SPEC §6b).

The intent integration sets this platform up when it loads (it comes with
`conversation`). Vitola does not depend on it, so without Assist these
intents simply don't exist and Vitola loads as usual. LLM agents get them as
tools through llm.py.
"""

from __future__ import annotations

from collections.abc import Callable
from typing import Any

import probatio

from homeassistant.core import HomeAssistant
from homeassistant.helpers import intent

from . import assist
from .const import DOMAIN

INTENT_COUNT = "VitolaCountSticks"
INTENT_WHERE = "VitolaWhereIs"
INTENT_STATUS = "VitolaHumidorStatus"
INTENT_LAST_SMOKE = "VitolaLastSmoke"
INTENT_LOW_STOCK = "VitolaLowStock"
INTENT_SMOKE = "VitolaSmoke"

_CIGAR = (
    "A cigar's name as the user said it: brand, line and/or vitola name, "
    "e.g. 'Padron' or 'Hemingway Short Story'."
)
_HUMIDOR = "A humidor's name as the user said it, e.g. 'cabinet'."

Answer = Callable[[assist.VitolaManager, assist.Texts, intent.Intent, dict[str, Any]], Any]


async def async_setup_intents(hass: HomeAssistant) -> None:
    """Register Vitola's intents."""
    if assist.DATA_TEXTS not in hass.data:
        hass.data[assist.DATA_TEXTS] = await hass.async_add_executor_job(assist.load_texts)
    for handler in HANDLERS:
        intent.async_register(hass, handler)


def _slot(name: str, description: str, required: bool = False) -> dict[Any, Any]:
    key = probatio.Required if required else probatio.Optional
    return {key(name, description=description): intent.non_empty_string}


class VitolaIntentHandler(intent.IntentHandler):
    """Look up Vitola, run one answer, speak it."""

    def __init__(
        self,
        intent_type: str,
        description: str,
        slots: dict[Any, Any],
        answer: Answer,
    ) -> None:
        self.intent_type = intent_type
        self.description = description
        self._slots = slots
        self._answer = answer

    @property
    def slot_schema(self) -> dict | None:
        return self._slots

    async def async_handle(self, intent_obj: intent.Intent) -> intent.IntentResponse:
        hass = intent_obj.hass
        slots = self.async_validate_slots(intent_obj.slots)
        values = {
            key: str(slot["value"]).strip()
            for key, slot in slots.items()
            if isinstance(slot, dict) and not intent.is_blank_slot_value(slot.get("value"))
        }
        t = assist.texts(hass, intent_obj.language)
        response = intent_obj.create_response()
        entries = hass.config_entries.async_loaded_entries(DOMAIN)
        if not entries:
            response.async_set_error(intent.IntentResponseErrorCode.FAILED_TO_HANDLE, t("not_loaded"))
            return response
        manager = entries[0].runtime_data.manager
        try:
            reply = self._answer(manager, t, intent_obj, values)
            if hasattr(reply, "__await__"):
                reply = await reply
        except assist.Ask as ask:
            reply = assist.Reply(ask.speech)
        # A refused smoke changed nothing, so it is an answer, not a done action.
        response.response_type = (
            intent.IntentResponseType.ACTION_DONE
            if reply.changed
            else intent.IntentResponseType.QUERY_ANSWER
        )
        response.async_set_speech(reply.speech)
        if reply.data:
            response.async_set_speech_slots(reply.data)
        return response


HANDLERS = [
    VitolaIntentHandler(
        INTENT_COUNT,
        "Counts the user's cigars (sticks) in Vitola: in total, in one humidor "
        "('what's in the cabinet'), or of one cigar or brand ('how many Padrons do I have'). "
        "Leave both slots out for the total.",
        _slot("cigar", _CIGAR) | _slot("humidor", _HUMIDOR),
        lambda m, t, i, v: assist.count_sticks(m, t, v.get("cigar"), v.get("humidor")),
    ),
    VitolaIntentHandler(
        INTENT_WHERE,
        "Says where the user's cigars of a name are kept in Vitola: humidor, shelf, "
        "compartment and how many in each ('where are my Hemingways').",
        _slot("cigar", _CIGAR, required=True),
        lambda m, t, i, v: assist.where_is(m, t, v["cigar"]),
    ),
    VitolaIntentHandler(
        INTENT_STATUS,
        "Reports how a humidor is doing: current humidity and temperature against its "
        "target range, and days since the humidification was changed. Leave the humidor "
        "out for all humidors.",
        _slot("humidor", _HUMIDOR),
        lambda m, t, i, v: assist.humidor_status(m, t, v.get("humidor")),
    ),
    VitolaIntentHandler(
        INTENT_LAST_SMOKE,
        "Tells what cigar the user smoked last, or when they last smoked a named cigar, "
        "with their score, from the Vitola journal.",
        _slot("cigar", _CIGAR),
        lambda m, t, i, v: assist.last_smoke(m, t, i.context.user_id, v.get("cigar")),
    ),
    VitolaIntentHandler(
        INTENT_LOW_STOCK,
        "Lists the cigars that are running low in Vitola (at or under their low-stock level).",
        {},
        lambda m, t, i, v: assist.low_stock(m, t),
    ),
    VitolaIntentHandler(
        INTENT_SMOKE,
        "Takes one stick of a named cigar out of the user's Vitola stock because they are "
        "smoking it. It never guesses: if the name fits several cigars or the cigar is in "
        "several places, it changes nothing and answers with the choices; then ask the "
        "user which one and call it again with the humidor, shelf or compartment.",
        _slot("cigar", _CIGAR, required=True)
        | _slot("humidor", _HUMIDOR)
        | _slot("shelf", "Shelf name in that humidor, if the user said one.")
        | _slot("compartment", "Compartment name on that shelf, if the user said one."),
        lambda m, t, i, v: assist.smoke(
            m, t, v["cigar"], v.get("humidor"), v.get("shelf"), v.get("compartment")
        ),
    ),
]
