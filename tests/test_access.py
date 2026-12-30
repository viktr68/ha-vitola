"""Who can edit (SPEC §3a): read-only users, enforced for every command and action."""

from __future__ import annotations

import json
from typing import Any
from unittest.mock import MagicMock

import pytest

from homeassistant.components import websocket_api
from homeassistant.components.http import KEY_HASS_USER
from homeassistant.core import Context, HomeAssistant, ServiceCall
from homeassistant.exceptions import ServiceValidationError
from homeassistant.helpers import intent
from homeassistant.setup import async_setup_component

from custom_components.vitola import access
from custom_components.vitola.const import DOMAIN
from custom_components.vitola.manager import VitolaManager


async def _call(client, **msg) -> dict[str, Any]:
    """Send a command and return its result, skipping subscription events."""
    await client.send_json_auto_id(msg)
    while True:
        reply = await client.receive_json()
        if reply["type"] == "result":
            return reply


async def _user(hass: HomeAssistant, hass_ws_client, name: str):
    """A household member who is not an admin, with their own connection."""
    user = await hass.auth.async_create_user(name)
    refresh = await hass.auth.async_create_refresh_token(user, "https://example.com/app")
    client = await hass_ws_client(hass, hass.auth.async_create_access_token(refresh))
    return user, client


def _refused(reply: dict[str, Any], key: str = "read_only") -> bool:
    error = reply.get("error") or {}
    return not reply["success"] and error.get("code") == "unauthorized" and error.get("translation_key") == key


def _snapshot(manager: VitolaManager) -> str:
    return json.dumps(manager.data, sort_keys=True, default=str)


@pytest.fixture
def stock(loaded_entry):
    """A humidor with one cigar, four sticks."""
    manager: VitolaManager = loaded_entry.runtime_data.manager
    humidor = manager.create("humidors", {"name": "Cabinet", "shelves": ["Upper", "Lower"]})
    cigar = manager.create("cigars", {"brand": "Brand A", "line": "Robusto"})
    purchase = manager.add_purchase(
        {"cigar_id": cigar["id"], "quantity": 4}, [{"humidor_id": humidor["id"], "shelf": "Upper", "quantity": 4}]
    )
    holding = next(h for h in manager.data["holdings"].values() if h["purchase_id"] == purchase["id"])
    return manager, {"humidor": humidor["id"], "cigar": cigar["id"], "purchase": purchase["id"], "holding": holding["id"]}


@pytest.fixture
async def reader(hass: HomeAssistant, hass_ws_client, stock):
    """A read-only user and their connection."""
    manager, _ = stock
    user, client = await _user(hass, hass_ws_client, "Reader")
    manager.update_settings({"read_only_users": [user.id]})
    return user, client


def _vitola_commands(hass: HomeAssistant) -> dict[str, Any]:
    return {
        command: handler
        for command, (handler, _schema) in hass.data[websocket_api.DOMAIN].items()
        if command.startswith(f"{DOMAIN}/")
    }


# ----- every command and action declares what it does ------------------------------


async def test_every_command_and_action_has_a_mark(hass: HomeAssistant, loaded_entry) -> None:
    """A new `vitola/*` command or action without @access.shared/own/reads fails here."""
    commands = _vitola_commands(hass)
    assert len(commands) > 60
    unmarked = sorted(c for c, handler in commands.items() if access.access_of(handler) not in access.KINDS)
    assert unmarked == []

    actions = hass.services.async_services_for_domain(DOMAIN)
    assert len(actions) >= 11
    unmarked = sorted(name for name, service in actions.items() if access.access_of(service.job.target) not in access.KINDS)
    assert unmarked == []


async def test_every_shared_command_refuses_a_read_only_user(hass: HomeAssistant, stock, reader) -> None:
    """Walk every command marked shared, as a read-only user: refused before it reads anything."""
    manager, _ = stock
    user, _client = reader
    shared = {c: h for c, h in _vitola_commands(hass).items() if access.access_of(h) == access.SHARED}
    # The ones that must never be open to read-only users are among them.
    assert {
        "vitola/create", "vitola/add_purchase", "vitola/add_order", "vitola/move", "vitola/adjust",
        "vitola/settings", "vitola/import/commit", "vitola/import/undo", "vitola/restore/apply",
        "vitola/wishlist/add", "vitola/count/apply", "vitola/gathering/log", "vitola/guest/delete",
        "vitola/tag_link", "vitola/link_image", "vitola/humidors/pause", "vitola/humidors/resume",
        "vitola/drinks/update", "vitola/drinks/merge", "vitola/drinks/remove",
        "vitola/guest_page/start", "vitola/guest_page/end", "vitola/guest_page/let_in",
    } <= set(shared)
    before = _snapshot(manager)
    for command, handler in shared.items():
        connection = MagicMock()
        connection.user = user
        # No fields at all: the refusal comes before the handler looks at its message.
        handler(hass, connection, {"id": 1, "type": command})
        await hass.async_block_till_done()
        connection.send_result.assert_not_called()
        connection.send_error.assert_called_once()
        args, kwargs = connection.send_error.call_args
        assert args[1] == "unauthorized", command
        assert kwargs["translation_key"] == "read_only", command
    assert _snapshot(manager) == before


async def test_every_shared_action_refuses_a_read_only_caller(hass: HomeAssistant, stock, reader) -> None:
    manager, _ = stock
    user, _client = reader
    actions = hass.services.async_services_for_domain(DOMAIN)
    shared = {n: s for n, s in actions.items() if access.access_of(s.job.target) == access.SHARED}
    assert {"add_purchase", "move", "add_to_wishlist", "remove_from_wishlist", "pause_alerts", "resume_alerts"} <= set(shared)
    before = _snapshot(manager)
    for name, service in shared.items():
        call = ServiceCall(hass, DOMAIN, name, {}, Context(user_id=user.id))
        with pytest.raises(ServiceValidationError) as err:
            await service.job.target(call)
        assert err.value.translation_key == "read_only", name
    assert _snapshot(manager) == before


# ----- the setting ----------------------------------------------------------------


async def test_nobody_is_read_only_by_default(hass: HomeAssistant, hass_ws_client, stock) -> None:
    manager, ids = stock
    assert manager.settings["read_only_users"] == []
    member, client = await _user(hass, hass_ws_client, "Member")
    reply = await _call(client, type="vitola/create", record_type="place", values={"name": "Club", "setting": "indoor"})
    assert reply["success"]
    data = (await _call(client, type="vitola/data"))["result"]
    assert data["access"] == {"read_only": False, "admin": False}


async def test_only_admins_choose_who_is_read_only(
    hass: HomeAssistant, hass_ws_client, hass_admin_user, stock
) -> None:
    manager, _ = stock
    member, member_ws = await _user(hass, hass_ws_client, "Member")
    other, _ = await _user(hass, hass_ws_client, "Other")
    reply = await _call(member_ws, type="vitola/settings", values={"read_only_users": [other.id]})
    assert _refused(reply, "admins_only")
    # Anything else in Settings stays open to every user who can edit.
    assert (await _call(member_ws, type="vitola/settings", values={"score_scale": "10"}))["success"]

    admin_ws = await hass_ws_client(hass)
    reply = await _call(admin_ws, type="vitola/settings", values={"read_only_users": [other.id]})
    assert reply["success"] and reply["result"]["read_only_users"] == [other.id]
    users = (await _call(admin_ws, type="vitola/users"))["result"]["users"]
    assert {u["id"]: u["admin"] for u in users}[hass_admin_user.id] is True
    assert {u["id"]: u["admin"] for u in users}[other.id] is False
    data = (await _call(admin_ws, type="vitola/data"))["result"]
    assert data["access"] == {"read_only": False, "admin": True}


async def test_an_admin_is_never_read_only(hass: HomeAssistant, hass_ws_client, hass_admin_user, stock) -> None:
    manager, _ = stock
    manager.update_settings({"read_only_users": [hass_admin_user.id]})
    client = await hass_ws_client(hass)
    reply = await _call(client, type="vitola/create", record_type="place", values={"name": "Club", "setting": "indoor"})
    assert reply["success"]
    assert (await _call(client, type="vitola/data"))["result"]["access"]["read_only"] is False
    await hass.services.async_call(
        DOMAIN, "move", {"holding_id": next(iter(manager.data["holdings"])), "humidor_id": stock[1]["humidor"],
                         "shelf": "Lower", "quantity": 1},
        blocking=True, context=Context(user_id=hass_admin_user.id),
    )


# ----- what a read-only user still does: their own smokes --------------------------


async def test_read_only_user_sees_everything_and_is_told(hass: HomeAssistant, stock, reader) -> None:
    _, client = reader
    data = (await _call(client, type="vitola/data"))["result"]
    assert data["access"] == {"read_only": True, "admin": False}
    assert len(data["cigars"]) == 1
    assert (await _call(client, type="vitola/stats"))["success"]
    assert (await _call(client, type="vitola/count/get", count_id="nope"))["error"]["code"] == "not_found"


async def test_read_only_user_logs_and_changes_own_smokes(
    hass: HomeAssistant, hass_admin_user, stock, reader
) -> None:
    manager, ids = stock
    user, client = reader

    # A smoke from stock: the stick leaves, as for anyone.
    reply = await _call(client, type="vitola/log_review", review={"score": 88}, holding_id=ids["holding"])
    assert reply["success"], reply
    mine = reply["result"]
    assert mine["smoked_by"] == user.id
    assert manager.data["holdings"][ids["holding"]]["quantity"] == 3

    # A cigar not in Vitola yet, as part of the smoke.
    reply = await _call(
        client, type="vitola/log_review", review={"score": 70}, new_cigar={"brand": "Lounge", "line": "House"}
    )
    assert reply["success"], reply

    # Never in someone else's name.
    reply = await _call(
        client, type="vitola/log_review", review={"cigar_id": ids["cigar"], "smoked_by": hass_admin_user.id}
    )
    assert _refused(reply, "not_your_review")

    assert (await _call(client, type="vitola/update", record_type="review", record_id=mine["id"], values={"summary": "Good"}))["success"]
    reply = await _call(
        client, type="vitola/update", record_type="review", record_id=mine["id"], values={"smoked_by": hass_admin_user.id}
    )
    assert _refused(reply, "not_your_review")

    theirs = manager.log_review({"cigar_id": ids["cigar"]}, user_id=hass_admin_user.id)
    reply = await _call(client, type="vitola/update", record_type="review", record_id=theirs["id"], values={"summary": "x"})
    assert _refused(reply, "not_your_review")
    assert _refused(await _call(client, type="vitola/delete", record_type="review", record_id=theirs["id"]), "not_your_review")
    assert (await _call(client, type="vitola/delete", record_type="review", record_id=mine["id"]))["success"]

    # Everything else the household shares is refused, also through update and delete.
    for record_type, record_id in (("cigar", ids["cigar"]), ("humidor", ids["humidor"]), ("purchase", ids["purchase"])):
        assert _refused(await _call(client, type="vitola/update", record_type=record_type, record_id=record_id, values={"notes": "x"}))
        assert _refused(await _call(client, type="vitola/delete", record_type=record_type, record_id=record_id))


async def test_read_only_user_smokes_one_stick_only(hass: HomeAssistant, stock, reader) -> None:
    manager, ids = stock
    _, client = reader
    assert (await _call(client, type="vitola/remove", holding_id=ids["holding"], quantity=1, reason="smoked"))["success"]
    assert manager.data["holdings"][ids["holding"]]["quantity"] == 3
    assert _refused(await _call(client, type="vitola/remove", holding_id=ids["holding"], quantity=2, reason="smoked"))
    assert _refused(await _call(client, type="vitola/remove", holding_id=ids["holding"], quantity=1, reason="given_away"))
    assert manager.data["holdings"][ids["holding"]]["quantity"] == 3


async def test_read_only_user_photos(hass: HomeAssistant, hass_admin_user, stock, reader) -> None:
    manager, ids = stock
    user, client = reader
    mine = manager.add_photo({"file": "a.jpg", "thumb": "a_t.jpg", "kind": "smoke"}, user.id)
    review = manager.log_review({"cigar_id": ids["cigar"], "photo_ids": [mine["id"]]}, user_id=user.id)
    assert manager.data["photos"][mine["id"]]["parent_id"] == review["id"]
    reply = await _call(client, type="vitola/update", record_type="photo", record_id=mine["id"], values={"caption": "Ash"})
    assert reply["success"], reply

    cigar_photo = manager.add_photo({"file": "b.jpg", "thumb": "b_t.jpg", "kind": "cigar"}, hass_admin_user.id)
    manager.update("cigars", ids["cigar"], {"photo_ids": [cigar_photo["id"]]})
    assert _refused(await _call(client, type="vitola/delete", record_type="photo", record_id=cigar_photo["id"]))
    assert cigar_photo["id"] in manager.data["photos"]


async def test_read_only_user_live_smoke(hass: HomeAssistant, hass_ws_client, stock, reader) -> None:
    manager, ids = stock
    _, client = reader
    session = (await _call(client, type="vitola/smoke/start", holding_id=ids["holding"]))["result"]
    assert manager.data["holdings"][ids["holding"]]["quantity"] == 3
    assert (await _call(client, type="vitola/smoke/mark", session_id=session["id"], third="second"))["success"]
    assert (await _call(client, type="vitola/smoke/update", session_id=session["id"], values={"setting": "outdoor"}))["success"]
    assert (await _call(client, type="vitola/smoke/cancel", session_id=session["id"]))["success"]
    assert manager.data["holdings"][ids["holding"]]["quantity"] == 4

    # Someone else's smoke stays theirs.
    other, other_ws = await _user(hass, hass_ws_client, "Member")
    theirs = (await _call(other_ws, type="vitola/smoke/start", holding_id=ids["holding"]))["result"]
    for msg in (
        {"type": "vitola/smoke/mark", "session_id": theirs["id"], "third": "second"},
        {"type": "vitola/smoke/update", "session_id": theirs["id"], "values": {"setting": "outdoor"}},
        {"type": "vitola/smoke/finish", "session_id": theirs["id"]},
        {"type": "vitola/smoke/cancel", "session_id": theirs["id"]},
    ):
        assert _refused(await _call(client, **msg), "not_your_smoke"), msg
    assert theirs["id"] in manager.data["sessions"]

    session = (await _call(client, type="vitola/smoke/start", cigar_id=ids["cigar"]))["result"]
    reply = await _call(client, type="vitola/smoke/finish", session_id=session["id"])
    assert reply["success"], reply
    assert manager.data["reviews"][reply["result"]["id"]]["smoked_by"] == session["smoked_by"]


async def test_read_only_user_joins_a_gathering_but_does_not_start_one(
    hass: HomeAssistant, hass_admin_user, stock, reader
) -> None:
    manager, ids = stock
    user, client = reader
    place = next(iter(manager.data["places"]))
    admin_review = manager.log_review({"cigar_id": ids["cigar"], "place_id": place}, user_id=hass_admin_user.id)
    from custom_components.vitola import gatherings  # noqa: PLC0415

    gathering = gatherings.log_gathering(manager, {}, from_review_id=admin_review["id"], user_id=hass_admin_user.id)
    reply = await _call(
        client, type="vitola/log_review", review={"gathering_id": gathering["id"], "score": 80}, holding_id=ids["holding"]
    )
    assert reply["success"], reply
    people = manager.data["gatherings"][gathering["id"]]["people"]
    assert user.id in [p.get("user_id") for p in people]
    assert _refused(await _call(client, type="vitola/gathering/from_review", review_id=reply["result"]["id"]))


# ----- actions, Assist and uploads ------------------------------------------------


async def test_actions_follow_the_same_rule(hass: HomeAssistant, hass_ws_client, stock, reader) -> None:
    manager, ids = stock
    user, _ = reader
    ctx = Context(user_id=user.id)
    result = await hass.services.async_call(
        DOMAIN, "smoke", {"cigar_id": ids["cigar"]}, blocking=True, return_response=True, context=ctx
    )
    assert result["remaining"] == 3
    await hass.services.async_call(
        DOMAIN, "log_review", {"cigar_id": ids["cigar"], "score": 80}, blocking=True, return_response=True, context=ctx
    )
    with pytest.raises(ServiceValidationError) as err:
        await hass.services.async_call(
            DOMAIN, "add_purchase", {"cigar_id": ids["cigar"], "quantity": 1, "humidor_id": ids["humidor"]},
            blocking=True, return_response=True, context=ctx,
        )
    assert err.value.translation_key == "read_only"
    assert "read-only" in str(err.value)

    # An automation (no user) is HA itself: allowed, as before.
    await hass.services.async_call(
        DOMAIN, "add_purchase", {"cigar_id": ids["cigar"], "quantity": 1, "humidor_id": ids["humidor"]},
        blocking=True, return_response=True,
    )

    # Someone else's live smoke can't be finished or cancelled by a read-only caller.
    other, other_ws = await _user(hass, hass_ws_client, "Member")
    theirs = (await _call(other_ws, type="vitola/smoke/start", cigar_id=ids["cigar"]))["result"]
    for name in ("finish_smoke", "cancel_smoke"):
        with pytest.raises(ServiceValidationError) as err:
            await hass.services.async_call(
                DOMAIN, name, {"session_id": theirs["id"]}, blocking=True, return_response=True, context=ctx
            )
        assert err.value.translation_key == "not_your_smoke"
    started = await hass.services.async_call(
        DOMAIN, "start_smoke", {"cigar_id": ids["cigar"]}, blocking=True, return_response=True, context=ctx
    )
    await hass.services.async_call(DOMAIN, "cancel_smoke", {}, blocking=True, return_response=True, context=ctx)
    assert started["session_id"] not in manager.data["sessions"]


async def test_assist_smoke_one_works_for_a_read_only_user(hass: HomeAssistant, stock) -> None:
    manager, ids = stock
    assert await async_setup_component(hass, "intent", {})
    await hass.async_block_till_done()
    user = await hass.auth.async_create_user("Reader")
    manager.update_settings({"read_only_users": [user.id]})
    response = await intent.async_handle(
        hass, "test", "VitolaSmoke", {"cigar": {"value": "Brand A"}}, context=Context(user_id=user.id), language="en"
    )
    assert response.response_type == intent.IntentResponseType.ACTION_DONE
    assert manager.data["holdings"][ids["holding"]]["quantity"] == 3


async def test_import_upload_refuses_a_read_only_user(hass: HomeAssistant, stock, reader) -> None:
    from custom_components.vitola import importer  # noqa: PLC0415

    manager, _ = stock
    user, _ = reader
    session = importer.start_session(manager)
    request = MagicMock()
    request.app = {__import__("homeassistant.components.http", fromlist=["KEY_HASS"]).KEY_HASS: hass}
    request.get = {KEY_HASS_USER: user}.get
    request.query = {"name": "backup.json", "offset": "0"}
    response = await importer.ImportUploadView().post(request, session)
    assert response.status == 403
    assert json.loads(response.body)["translation_key"] == "read_only"
