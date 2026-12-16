"""Vitola's intents as tools for LLM conversation agents (SPEC §6a).

Since Home Assistant 2026.10 a registered intent is not a tool by itself:
each integration offers its own from this platform, named `<domain>__...`.
Only the llm integration loads this file, so Vitola does not depend on it.
Vitola makes no AI calls: the user's own agent calls these tools.
"""

from __future__ import annotations

from homeassistant.components.llm import LLMTools
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import intent
from homeassistant.helpers.llm import LLM_API_ASSIST, IntentTool, LLMContext, ToolAnnotations

from .const import DOMAIN
from .intent import (
    INTENT_COUNT,
    INTENT_LAST_SMOKE,
    INTENT_LOW_STOCK,
    INTENT_SMOKE,
    INTENT_STATUS,
    INTENT_WHERE,
)

_READ = ToolAnnotations(read_only=True, destructive=False, idempotent=True, open_world=False)
# Taking a stick out of stock is not undone by calling again: each call takes one more.
_SMOKE = ToolAnnotations(read_only=False, destructive=True, idempotent=False, open_world=False)

TOOLS = {
    INTENT_COUNT: ("Count cigars", _READ),
    INTENT_WHERE: ("Find a cigar", _READ),
    INTENT_STATUS: ("Humidor status", _READ),
    INTENT_LAST_SMOKE: ("Last smoke", _READ),
    INTENT_LOW_STOCK: ("Cigars running low", _READ),
    INTENT_SMOKE: ("Smoke a cigar", _SMOKE),
}

PROMPT = (
    "The vitola__ tools answer questions about the user's cigar humidors and smoking "
    "journal. Pass cigar and humidor names as the user said them. "
    "Call vitola__VitolaSmoke only when the user says they are smoking or taking out a "
    "cigar, once per stick. If it answers with choices, ask the user; never pick one."
)


@callback
def async_get_tools(
    hass: HomeAssistant, llm_context: LLMContext, api_id: str
) -> LLMTools | None:
    """Offer Vitola's intents to the Assist API while Vitola is set up."""
    if api_id != LLM_API_ASSIST or not hass.config_entries.async_loaded_entries(DOMAIN):
        return None
    handlers = {h.intent_type: h for h in intent.async_get(hass)}
    tools = [
        IntentTool(
            f"{DOMAIN}__{intent_type}",
            handlers[intent_type],
            title=title,
            integration=DOMAIN,
            annotations=annotations,
        )
        for intent_type, (title, annotations) in TOOLS.items()
        if intent_type in handlers
    ]
    if not tools:
        return None
    return LLMTools(tools=tools, prompt=PROMPT)
