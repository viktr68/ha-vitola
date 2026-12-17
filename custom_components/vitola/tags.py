"""Home Assistant tags linked to Vitola targets, and the deep-link paths they open (SPEC §9f).

Vitola keeps no tag system of its own. A link says "HA tag <id> means this humidor / shelf /
cigar / box"; it is kept in settings["tag_links"], so no storage migration is needed and
exports carry it. Vitola listens for HA's `tag_scanned` bus event, which needs nothing from
the `tag` integration: `tag` is not a dependency, and Vitola loads without it.
"""

from __future__ import annotations

from typing import Any
from urllib.parse import quote

import voluptuous as vol

from homeassistant.components import websocket_api
from homeassistant.core import Event, HomeAssistant, callback
from homeassistant.helpers import device_registry as dr
from homeassistant.util import slugify

from . import access
from .const import DOMAIN, PANEL_URL_PATH
from .manager import Change, VitolaError, VitolaManager
from .messages import NOT_LOADED, render, send_error
from .websocket_api import _manager, send_vitola_error

EVENT_TAG_SCANNED = "tag_scanned"  # HA's own bus event, and the type Vitola fires on event.vitola_activity
TARGETS = ("humidor", "shelf", "cigar", "box")
SETTINGS_KEY = "tag_links"

TARGET_SCHEMA = vol.Schema(
    {
        vol.Required("target"): vol.In(TARGETS),
        vol.Optional("humidor_id"): vol.Any(None, str),
        vol.Optional("shelf"): vol.Any(None, str),
        vol.Optional("cigar_id"): vol.Any(None, str),
        vol.Optional("purchase_id"): vol.Any(None, str),
    }
)


def links(manager: VitolaManager) -> dict[str, dict[str, Any]]:
    """All tag links, keyed by HA tag id."""
    return manager.data["settings"].get(SETTINGS_KEY) or {}


def _clean_target(manager: VitolaManager, target: dict[str, Any]) -> dict[str, Any]:
    """Keep only the ids the target needs, and check they exist now."""
    kind = target["target"]
    if kind in ("humidor", "shelf"):
        humidor = manager.get("humidors", target.get("humidor_id"))
        clean = {"target": kind, "humidor_id": humidor["id"]}
        if kind == "shelf":
            shelf = target.get("shelf")
            if shelf not in humidor["shelves"]:
                raise VitolaError("invalid", "humidor_no_shelf", humidor=humidor["name"], shelf=str(shelf))
            clean["shelf"] = shelf
        return clean
    if kind == "cigar":
        return {"target": kind, "cigar_id": manager.get("cigars", target.get("cigar_id"))["id"]}
    return {"target": kind, "purchase_id": manager.get("purchases", target.get("purchase_id"))["id"]}


def set_link(
    manager: VitolaManager, tag_id: str, target: dict[str, Any] | None, open_on_phone: bool = True
) -> dict[str, dict[str, Any]]:
    """Link a tag to a target, or unlink it (target None). Returns all links."""
    tag_id = tag_id.strip()
    if not tag_id:
        raise VitolaError("invalid", "tag_id_needed")
    current = dict(links(manager))
    if target is None:
        current.pop(tag_id, None)
    else:
        current[tag_id] = _clean_target(manager, target) | {"open_on_phone": bool(open_on_phone)}
    # Kept beside the settings, but only written here: vitola/settings can't change them.
    manager.data["settings"][SETTINGS_KEY] = current
    manager._changed(Change("updated", "settings"))  # noqa: SLF001 - saves and tells the panel
    return current


def describe(manager: VitolaManager, link: dict[str, Any]) -> dict[str, Any]:
    """Where a link points now: its panel path, a name, and whether it still exists."""
    kind = link["target"]
    data = manager.data
    base = f"/{PANEL_URL_PATH}"
    if kind in ("humidor", "shelf"):
        humidor = data["humidors"].get(link.get("humidor_id") or "")
        path = f"{base}/humidors/{link.get('humidor_id')}"
        name = humidor["name"] if humidor else None
        found = humidor is not None
        if kind == "shelf":
            shelf = link.get("shelf") or ""
            path += f"/shelf/{quote(shelf, safe='')}"
            found = found and shelf in humidor["shelves"]
            name = f"{name} · {shelf}" if name else shelf
        return {"path": path, "name": name, "found": found}
    if kind == "cigar":
        cigar_id = link.get("cigar_id") or ""
        found = cigar_id in data["cigars"]
        return {
            "path": f"{base}/cigar/{cigar_id}",
            "name": manager.cigar_label(cigar_id) if found else None,
            "found": found,
        }
    purchase = data["purchases"].get(link.get("purchase_id") or "")
    return {
        "path": f"{base}/box/{link.get('purchase_id')}",
        "name": manager.cigar_label(purchase["cigar_id"]) if purchase else None,
        "found": purchase is not None,
    }


def _notify_action(hass: HomeAssistant, device_id: str | None) -> str | None:
    """The scanning phone's notify.mobile_app_<device> action, when there is one.

    The companion app names it after the device name it registered with, which the
    mobile_app config entry keeps as `device_name`.
    """
    if not device_id:
        return None
    device = dr.async_get(hass).async_get(device_id)
    if device is None:
        return None
    for entry_id in device.config_entries:
        entry = hass.config_entries.async_get_entry(entry_id)
        if entry is None or entry.domain != "mobile_app":
            continue
        name = entry.data.get("device_name") or device.name
        action = f"mobile_app_{slugify(name or '')}"
        if hass.services.has_service("notify", action):
            return action
    return None


@callback
def async_listen(hass: HomeAssistant, manager: VitolaManager) -> Any:
    """Fire event.vitola_activity for scans of linked tags. Returns the unsubscribe."""

    @callback
    def scanned(event: Event) -> None:
        tag_id = event.data.get("tag_id")
        link = links(manager).get(tag_id or "")
        if link is None:
            return
        where = describe(manager, link)
        data = {
            "tag_id": tag_id,
            "tag_name": event.data.get("name"),
            "device_id": event.data.get("device_id"),
            **{k: v for k, v in link.items() if k != "open_on_phone"},
            **where,
        }
        manager._fire(EVENT_TAG_SCANNED, data)  # noqa: SLF001 - the manager owns event listeners
        if not (link.get("open_on_phone", True) and where["found"]):
            return
        action = _notify_action(hass, event.data.get("device_id"))
        if action is None:
            return
        hass.async_create_task(
            hass.services.async_call(
                "notify",
                action,
                {
                    "title": render("notification.tag_title", hass.config.language),
                    "message": render("notification.tag_open", hass.config.language, name=where["name"]),
                    # The companion app opens a relative path on the server that sent it:
                    # `url` on iOS, `clickAction` on Android.
                    "data": {"url": where["path"], "clickAction": where["path"]},
                },
            )
        )

    return hass.bus.async_listen(EVENT_TAG_SCANNED, scanned)


@callback
def async_register(hass: HomeAssistant) -> None:
    """Register the tag-link websocket command once per HA run."""
    websocket_api.async_register_command(hass, ws_tag_link)


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/tag_link",
        vol.Required("tag_id"): str,
        vol.Required("target"): vol.Any(None, TARGET_SCHEMA),
        vol.Optional("open_on_phone", default=True): bool,
    }
)
@callback
@access.shared
def ws_tag_link(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Link an HA tag to a humidor, shelf, cigar or box; target null unlinks it."""
    manager = _manager(hass)
    if manager is None:
        send_error(connection, msg["id"], "not_loaded", NOT_LOADED)
        return
    try:
        result = set_link(manager, msg["tag_id"], msg["target"], msg["open_on_phone"])
    except VitolaError as err:
        send_vitola_error(connection, msg["id"], err)
        return
    connection.send_result(msg["id"], result)
