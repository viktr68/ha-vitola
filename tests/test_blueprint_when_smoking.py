"""The "when I smoke" blueprint (SPEC §6a), run end to end.

Each test sets the blueprint up as an automation whose actions call mocked
services (test.start / test.end), then drives real live smoke sessions.
"""

from __future__ import annotations

import asyncio
from datetime import timedelta
from pathlib import Path
import shutil
from typing import Any

import pytest
from pytest_homeassistant_custom_component.common import (
    async_fire_time_changed,
    async_mock_service,
)

from homeassistant.core import HomeAssistant, ServiceCall
from homeassistant.setup import async_setup_component
from homeassistant.util import dt as dt_util

from custom_components.vitola import sessions

SOURCE = Path(__file__).parent.parent / "blueprints" / "automation" / "vitola"
USER_A = "user-a"
USER_B = "user-b"


class Calls:
    def __init__(self, hass: HomeAssistant) -> None:
        self.start: list[ServiceCall] = async_mock_service(hass, "test", "start")
        self.end: list[ServiceCall] = async_mock_service(hass, "test", "end")

    @property
    def counts(self) -> tuple[int, int]:
        return len(self.start), len(self.end)


@pytest.fixture
async def calls(hass: HomeAssistant, tmp_path: Path) -> Calls:
    hass.config.config_dir = str(tmp_path)
    target = tmp_path / "blueprints" / "automation" / "vitola"
    target.parent.mkdir(parents=True)
    shutil.copytree(SOURCE, target)
    return Calls(hass)


@pytest.fixture
def vitola(loaded_entry):
    """The manager, a cigar, and the places: the two default home places and a club."""
    manager = loaded_entry.runtime_data.manager
    cigar = manager.create("cigars", {"brand": "Oliva", "line": "V"})
    places = {p["setting"]: p for p in manager.data["places"].values()}
    club = manager.create("places", {"name": "The Club", "setting": "indoor"})
    return manager, cigar, places["indoor"], places["outdoor"], club


async def _automate(hass: HomeAssistant, **inputs: Any) -> None:
    assert await async_setup_component(
        hass,
        "automation",
        {
            "automation": {
                "alias": "rule",
                "use_blueprint": {
                    "path": "vitola/when_smoking.yaml",
                    "input": {
                        "start_actions": [{"action": "test.start", "data": {"place": "{{ event.place }}"}}],
                        "end_actions": [{"action": "test.end", "data": {"outcome": "{{ event.outcome }}"}}],
                    }
                    | inputs,
                },
            }
        },
    )
    await hass.async_block_till_done()
    assert hass.states.get("automation.rule").state == "on"


async def _settle(hass: HomeAssistant) -> None:
    """Let callbacks run; not async_block_till_done, which waits for runs that wait on purpose."""
    for _ in range(50):
        await asyncio.sleep(0)


async def _tick(hass: HomeAssistant, freezer, **delta: float) -> None:
    freezer.tick(timedelta(**delta))
    async_fire_time_changed(hass, dt_util.utcnow())
    await _settle(hass)


def _start(manager, cigar, place, user=USER_A) -> dict[str, Any]:
    return sessions.start(manager, cigar_id=cigar["id"], place_id=place["id"], user_id=user)


async def _finish(hass: HomeAssistant, manager, session) -> None:
    await sessions.async_finish(hass, manager, session["id"])
    await _settle(hass)


async def test_start_and_end(hass: HomeAssistant, loaded_entry, calls: Calls, vitola) -> None:
    manager, cigar, indoor, outdoor, _club = vitola
    await _automate(hass)

    session = _start(manager, cigar, outdoor)
    await _settle(hass)
    assert calls.counts == (1, 0)
    assert calls.start[0].data["place"] == outdoor["name"]
    await _finish(hass, manager, session)
    assert calls.counts == (1, 1)
    assert calls.end[0].data["outcome"] == "finished"

    # Cancelled counts as ended.
    session = _start(manager, cigar, indoor)
    await _settle(hass)
    sessions.cancel(manager, session["id"])
    await _settle(hass)
    assert calls.counts == (2, 2)
    assert calls.end[1].data["outcome"] == "cancelled"

    # Other activity does nothing, nor does a reload of Vitola bringing the event entity back.
    manager.create("cigars", {"brand": "Padron"})
    assert await hass.config_entries.async_reload(loaded_entry.entry_id)
    await hass.async_block_till_done()
    assert calls.counts == (2, 2)


async def test_places_and_setting(hass: HomeAssistant, calls: Calls, vitola) -> None:
    manager, cigar, indoor, outdoor, club = vitola
    # Case and spaces around the name don't matter.
    await _automate(hass, places=[f"  {outdoor['name'].upper()} ", club["name"]], settings=["outdoor"])

    for place in (indoor, club):  # wrong place; right place, wrong setting
        session = _start(manager, cigar, place)
        await _settle(hass)
        await _finish(hass, manager, session)
    assert calls.counts == (0, 0)

    session = _start(manager, cigar, outdoor)
    await _settle(hass)
    await _finish(hass, manager, session)
    assert calls.counts == (1, 1)


async def test_home_or_away_and_who(hass: HomeAssistant, calls: Calls, vitola) -> None:
    manager, cigar, indoor, _outdoor, club = vitola
    hass.states.async_set("person.alex", "home", {"user_id": USER_A})
    await _automate(hass, home_or_away="away", people=["person.alex"])

    for place, user in ((indoor, USER_A), (club, USER_B), (club, None)):
        session = _start(manager, cigar, place, user)
        await _settle(hass)
        await _finish(hass, manager, session)
    assert calls.counts == (0, 0)

    session = _start(manager, cigar, club, USER_A)
    await _settle(hass)
    await _finish(hass, manager, session)
    assert calls.counts == (1, 1)


async def test_end_waits_then_runs(hass: HomeAssistant, calls: Calls, vitola, freezer) -> None:
    manager, cigar, indoor, _outdoor, _club = vitola
    await _automate(hass, end_delay=10)
    session = _start(manager, cigar, indoor)
    await _settle(hass)
    await _finish(hass, manager, session)
    assert calls.counts == (1, 0)
    await _tick(hass, freezer, minutes=9)
    assert calls.counts == (1, 0)
    await _tick(hass, freezer, minutes=2)
    assert calls.counts == (1, 1)


async def test_clear_the_air(hass: HomeAssistant, calls: Calls, vitola, freezer) -> None:
    manager, cigar, indoor, _outdoor, _club = vitola
    hass.states.async_set("sensor.pm25", "40")
    await _automate(hass, air_sensor="sensor.pm25", air_target=12, air_max_wait=60)

    session = _start(manager, cigar, indoor)
    await _settle(hass)
    await _finish(hass, manager, session)
    await _tick(hass, freezer, minutes=10)
    assert calls.counts == (1, 0)
    hass.states.async_set("sensor.pm25", "unavailable")
    await _settle(hass)
    assert calls.counts == (1, 0)
    hass.states.async_set("sensor.pm25", "12")  # at the value is enough
    await _settle(hass)
    assert calls.counts == (1, 1)

    # It never clears: the longest wait runs it anyway.
    hass.states.async_set("sensor.pm25", "40")
    session = _start(manager, cigar, indoor)
    await _settle(hass)
    await _finish(hass, manager, session)
    await _tick(hass, freezer, minutes=59)
    assert calls.counts == (2, 1)
    await _tick(hass, freezer, minutes=2)
    assert calls.counts == (2, 2)


async def test_two_people(hass: HomeAssistant, calls: Calls, vitola, freezer) -> None:
    manager, cigar, indoor, outdoor, club = vitola
    await _automate(hass, home_or_away="home", end_delay=5)

    first = _start(manager, cigar, indoor, USER_A)
    await _settle(hass)
    second = _start(manager, cigar, outdoor, USER_B)
    await _settle(hass)
    assert calls.counts == (2, 0)  # the start actions run for each

    # The first ends: the second is still going, so nothing yet.
    await _finish(hass, manager, first)
    await _tick(hass, freezer, minutes=30)
    assert calls.counts == (2, 0)
    # The second ends: the end actions run once, after the delay.
    await _finish(hass, manager, second)
    await _tick(hass, freezer, minutes=6)
    assert calls.counts == (2, 1)

    # A smoke this rule doesn't cover (away) doesn't hold it up.
    first = _start(manager, cigar, indoor, USER_A)
    away = _start(manager, cigar, club, USER_B)
    await _settle(hass)
    await _finish(hass, manager, first)
    await _tick(hass, freezer, minutes=6)
    assert calls.counts == (3, 2)
    await _finish(hass, manager, away)

    # Someone lights up during the delay: that run is cancelled (restart); it ends once, after theirs.
    first = _start(manager, cigar, indoor, USER_A)
    await _settle(hass)
    await _finish(hass, manager, first)
    await _tick(hass, freezer, minutes=2)
    second = _start(manager, cigar, outdoor, USER_B)
    await _settle(hass)
    await _tick(hass, freezer, minutes=10)
    assert calls.counts == (5, 2)
    await _finish(hass, manager, second)
    await _tick(hass, freezer, minutes=6)
    assert calls.counts == (5, 3)


async def test_without_waiting_for_others(hass: HomeAssistant, calls: Calls, vitola) -> None:
    manager, cigar, indoor, outdoor, _club = vitola
    await _automate(hass, wait_for_others=False)
    first = _start(manager, cigar, indoor, USER_A)
    _start(manager, cigar, outdoor, USER_B)
    await _settle(hass)
    await _finish(hass, manager, first)
    assert calls.counts == (2, 1)


async def test_extra_conditions(hass: HomeAssistant, calls: Calls, vitola) -> None:
    manager, cigar, indoor, _outdoor, _club = vitola
    hass.states.async_set("input_boolean.dark", "on")
    dark = [{"condition": "state", "entity_id": "input_boolean.dark", "state": "on"}]
    await _automate(hass, extra_conditions=dark)

    session = _start(manager, cigar, indoor)
    await _settle(hass)
    hass.states.async_set("input_boolean.dark", "off")
    await _finish(hass, manager, session)
    # Checked at the start only, so the end still runs (the heater goes off).
    assert calls.counts == (1, 1)

    session = _start(manager, cigar, indoor)
    await _settle(hass)
    assert calls.counts == (1, 1)


async def test_extra_conditions_at_end_too(hass: HomeAssistant, calls: Calls, vitola) -> None:
    manager, cigar, indoor, _outdoor, _club = vitola
    hass.states.async_set("input_boolean.dark", "on")
    dark = [{"condition": "state", "entity_id": "input_boolean.dark", "state": "on"}]
    await _automate(hass, extra_conditions=dark, extra_at_end=True)
    session = _start(manager, cigar, indoor)
    await _settle(hass)
    hass.states.async_set("input_boolean.dark", "off")
    await _finish(hass, manager, session)
    assert calls.counts == (1, 0)


async def test_no_actions_given(hass: HomeAssistant, calls: Calls, vitola) -> None:
    """Only start or only end actions is fine."""
    manager, cigar, indoor, _outdoor, _club = vitola
    await _automate(hass, start_actions=[])
    session = _start(manager, cigar, indoor)
    await _settle(hass)
    await _finish(hass, manager, session)
    assert calls.counts == (0, 1)


async def test_a_smoke_it_does_not_cover_does_not_restart_it(
    hass: HomeAssistant, calls: Calls, vitola, freezer
) -> None:
    manager, cigar, indoor, _outdoor, club = vitola
    await _automate(hass, home_or_away="home", end_delay=10)
    session = _start(manager, cigar, indoor, USER_A)
    await _settle(hass)
    await _finish(hass, manager, session)
    await _tick(hass, freezer, minutes=5)
    _start(manager, cigar, club, USER_B)  # away: not this rule's
    await _settle(hass)
    await _tick(hass, freezer, minutes=6)
    assert calls.counts == (1, 1)
