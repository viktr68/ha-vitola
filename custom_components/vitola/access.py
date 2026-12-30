"""Who can edit (SPEC §3a): the one place Vitola decides it.

Every websocket command and every action carries a mark:
- `shared`: changes what the household shares; refused for a read-only user.
- `own`: the caller's own smokes; the handler checks ownership with `check_own_*`.
- `reads`: changes nothing.
A test fails when a `vitola/*` command has no mark; an action with none counts as shared.
"""

from __future__ import annotations

from collections.abc import Callable
from functools import wraps
import inspect
from typing import TYPE_CHECKING, Any

from homeassistant.auth.models import User
from homeassistant.core import HomeAssistant

from .const import DOMAIN
from .manager import VitolaError

if TYPE_CHECKING:
    from .manager import VitolaManager

ATTR = "vitola_access"
SHARED = "shared"
OWN = "own"
READS = "reads"
KINDS = (SHARED, OWN, READS)
SETTING = "read_only_users"
GUEST_REMOTE = "guest_remote"
# Settings only an HA admin can change.
ADMIN_SETTINGS = frozenset({SETTING, GUEST_REMOTE})
CODE = "unauthorized"


def _manager(hass: HomeAssistant) -> VitolaManager | None:
    entries = hass.config_entries.async_loaded_entries(DOMAIN)
    return entries[0].runtime_data.manager if entries else None


def access_of(func: Any) -> str | None:
    return getattr(func, ATTR, None)


def _mark(func: Callable, kind: str) -> Callable:
    setattr(func, ATTR, kind)
    return func


# ----- who is read-only ----------------------------------------------------------


def is_read_only(manager: VitolaManager, user: User | None) -> bool:
    """No user (HA itself) and admins are never read-only."""
    if user is None or user.is_admin:
        return False
    return user.id in (manager.settings.get(SETTING) or [])


async def async_is_read_only(hass: HomeAssistant, manager: VitolaManager, user_id: str | None) -> bool:
    """For actions and intents, which know only the context's user id."""
    if user_id is None or user_id not in (manager.settings.get(SETTING) or []):
        return False
    user = await hass.auth.async_get_user(user_id)
    return not (user is not None and user.is_admin)


def check_shared(manager: VitolaManager, user: User | None) -> None:
    if is_read_only(manager, user):
        raise VitolaError(CODE, "read_only")


def check_admin(user: User | None) -> None:
    """What only HA admins (and HA itself) may choose: `ADMIN_SETTINGS`."""
    if user is not None and not user.is_admin:
        raise VitolaError(CODE, "admins_only")


# ----- what is the caller's own -------------------------------------------------


def check_own_review(review: dict[str, Any], user_id: str | None) -> None:
    if review.get("smoked_by") != user_id:
        raise VitolaError(CODE, "not_your_review")


def check_smoked_by(user_id: str | None, values: dict[str, Any]) -> None:
    """A read-only user can't log or hand a review to someone else."""
    if values.get("smoked_by") not in (None, user_id):
        raise VitolaError(CODE, "not_your_review")


def check_own_session(session: dict[str, Any], user_id: str | None) -> None:
    """Their own live smoke, or one started without a user (the panel shows those to all)."""
    if session.get("smoked_by") not in (None, user_id):
        raise VitolaError(CODE, "not_your_smoke")


def check_own_photo(manager: VitolaManager, user_id: str | None, photo: dict[str, Any]) -> None:
    """A photo of their own review or live smoke, or their own upload not attached yet."""
    collection, parent_id = photo.get("parent_collection"), photo.get("parent_id")
    if parent_id is None:
        if photo.get("created_by") == user_id:
            return
    elif collection == "reviews":
        parent = manager.data["reviews"].get(parent_id)
        if parent is not None and parent.get("smoked_by") == user_id:
            return
    elif collection == "sessions":
        parent = manager.data["sessions"].get(parent_id)
        if parent is not None and parent.get("smoked_by") in (None, user_id):
            return
    raise VitolaError(CODE, "read_only")


# ----- marks for websocket commands ---------------------------------------------


def _refused(hass: HomeAssistant, connection: Any, msg: dict[str, Any]) -> bool:
    manager = _manager(hass)
    if manager is None or not is_read_only(manager, connection.user):
        return False  # not loaded: the handler says so
    from .websocket_api import send_vitola_error  # noqa: PLC0415  (imports this module)

    send_vitola_error(connection, msg["id"], VitolaError(CODE, "read_only"))
    return True


def shared(func: Callable) -> Callable:
    """A websocket command (or action) that changes what the household shares."""
    if not _is_ws_handler(func):
        return _mark(func, SHARED)
    if inspect.iscoroutinefunction(func):

        @wraps(func)
        async def handler(hass: HomeAssistant, connection: Any, msg: dict[str, Any]) -> None:
            if not _refused(hass, connection, msg):
                await func(hass, connection, msg)

    else:

        @wraps(func)
        def handler(hass: HomeAssistant, connection: Any, msg: dict[str, Any]) -> None:
            if not _refused(hass, connection, msg):
                func(hass, connection, msg)

    return _mark(handler, SHARED)


def own(func: Callable) -> Callable:
    """The caller's own smokes: the handler checks what is theirs."""
    return _mark(func, OWN)


def reads(func: Callable) -> Callable:
    """Changes nothing."""
    return _mark(func, READS)


def _is_ws_handler(func: Callable) -> bool:
    """Websocket handlers take (hass, connection, msg); actions take (manager, call)."""
    return len(inspect.signature(func, follow_wrapped=False).parameters) == 3


# ----- the panel -----------------------------------------------------------------


def for_panel(manager: VitolaManager, user: User | None) -> dict[str, Any]:
    return {"read_only": is_read_only(manager, user), "admin": user is None or user.is_admin}
