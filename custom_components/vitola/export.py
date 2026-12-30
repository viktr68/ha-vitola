"""Export (SPEC §8a): a zip of everything, or flat CSV files for spreadsheets.

Served by an auth-required view; the panel asks HA for a signed path so a
plain link can download it. The zip is built in a temporary file (photos can
be large), streamed, then deleted.
"""

from __future__ import annotations

import csv
from http import HTTPStatus
import io
import json
from pathlib import Path
import tempfile
from typing import Any
import zipfile

from aiohttp import web

from homeassistant.components.http import KEY_HASS, HomeAssistantView
from homeassistant.util import dt as dt_util

from .const import COLLECTIONS, DOMAIN, STORAGE_MINOR_VERSION, STORAGE_VERSION
from . import aging, gatherings
from .manager import VitolaManager
from .pairings import drink_key, kinds_of

EXPORT_URL = "/api/vitola/export/{kind}"
KINDS = ("zip", "zip-no-photos", "stock.csv", "journal.csv")
FORMAT = "vitola-export"
_CHUNK = 256 * 1024


def snapshot(manager: VitolaManager, version: str) -> dict[str, Any]:
    """Every record, as vitola.json holds it."""
    return {
        "format": FORMAT,
        "schema_version": f"{STORAGE_VERSION}.{STORAGE_MINOR_VERSION}",
        "vitola_version": version,
        "exported_at": dt_util.utcnow().isoformat(),
        "data": {name: list(manager.data[name].values()) for name in COLLECTIONS}
        | {"settings": manager.data["settings"]},
    }


def write_zip(target: Path, snap: dict[str, Any], photo_dir: Path, photos: list[dict[str, Any]]) -> None:
    """vitola.json plus photos/. Runs in the executor."""
    with zipfile.ZipFile(target, "w", zipfile.ZIP_DEFLATED) as archive:
        archive.writestr("vitola.json", json.dumps(snap, ensure_ascii=False, indent=1))
        for photo in photos:
            for key in ("file", "thumb"):
                name = photo.get(key)
                if name and (photo_dir / name).is_file():
                    # JPEGs are already compressed.
                    archive.write(photo_dir / name, f"photos/{name}", zipfile.ZIP_STORED)


def _local(iso: str | None) -> str:
    if not iso:
        return ""
    parsed = dt_util.parse_datetime(iso)
    return dt_util.as_local(parsed).strftime("%Y-%m-%d %H:%M") if parsed else iso


def _csv(rows: list[dict[str, Any]], columns: list[str]) -> bytes:
    out = io.StringIO()
    writer = csv.DictWriter(out, columns, extrasaction="ignore")
    writer.writeheader()
    writer.writerows(rows)
    # A byte-order mark so Excel reads UTF-8 (å, ñ) correctly.
    return ("﻿" + out.getvalue()).encode("utf-8")


STOCK_COLUMNS = [
    "humidor", "shelf", "compartment", "sticks", "brand", "line", "vitola_name", "shape",
    "box_pressed", "cap", "length_mm", "ring_gauge", "wrapper", "strength",
    "published_rating", "published_rating_source", "published_rating_year", "store", "packaging", "bought",
    "price_total", "price_per_stick", "currency", "received_on", "into_humidor_on",
    "box_code", "box_date", "notes", "aging_goal", "aging_goal_unit", "ready_on", "aging_state",
    "smoke_by", "smoke_window", "smoke_window_unit", "in_box",
]


def stock_csv(manager: VitolaManager) -> bytes:
    """One row per holding: where sticks are, with their cigar and purchase."""
    data = manager.data
    today = manager.today()
    rows = []
    for holding in data["holdings"].values():
        purchase = data["purchases"][holding["purchase_id"]]
        cigar = data["cigars"].get(purchase["cigar_id"], {})
        humidor = data["humidors"].get(holding["humidor_id"], {})
        store = data["stores"].get(purchase["store_id"] or "", {})
        per_stick = (
            round(purchase["price_total"] / purchase["quantity"], 2)
            if purchase.get("price_total") is not None and purchase["quantity"]
            else ""
        )
        rows.append(
            {
                "humidor": humidor.get("name", ""),
                "shelf": holding["shelf"] or "",
                "compartment": holding.get("compartment") or "",
                "sticks": holding["quantity"],
                **{k: cigar.get(k) if cigar.get(k) is not None else "" for k in (
                    "brand", "line", "vitola_name", "shape", "box_pressed", "cap", "length_mm", "ring_gauge",
                    "wrapper", "strength", "published_rating", "published_rating_source",
                    "published_rating_year")},
                "store": store.get("name", ""),
                "packaging": purchase["packaging"],
                "bought": purchase["quantity"],
                "price_total": purchase.get("price_total") if purchase.get("price_total") is not None else "",
                "price_per_stick": per_stick,
                "currency": purchase.get("currency") or "",
                "received_on": purchase.get("received_on") or "",
                "into_humidor_on": purchase.get("into_humidor_on") or "",
                "box_code": purchase.get("box_code") or "",
                "box_date": purchase.get("box_date") or "",
                "notes": purchase.get("notes") or "",
                "aging_goal": purchase.get("aging_goal") or "",
                "aging_goal_unit": purchase.get("aging_goal_unit") if purchase.get("aging_goal") else "",
                "ready_on": (ready.isoformat() if (ready := aging.ready_on(purchase)) else ""),
                "aging_state": aging.state(purchase, today) or "",
                # The smoke-by date whichever way it was entered (SPEC §4a).
                "smoke_by": (end.isoformat() if (end := aging.smoke_by_on(purchase)) else ""),
                "smoke_window": purchase.get("smoke_window") or "",
                "smoke_window_unit": purchase.get("smoke_window_unit") if purchase.get("smoke_window") else "",
                "in_box": bool(holding.get("boxed")),
            }
        )
    rows.sort(key=lambda r: (r["humidor"], r["shelf"], r["brand"], r["line"]))
    return _csv(rows, STOCK_COLUMNS)


JOURNAL_COLUMNS = [
    "smoked_at", "brand", "line", "vitola_name", "score", "score_scale", "place", "setting",
    "duration_min", "pairing_drink", "pairing_kind", "would_buy_again", "favorite", "first_third",
    "second_third", "final_third", "flavors", "summary", "smoked_by", "gathering", "with",
]


def journal_csv(manager: VitolaManager, names: dict[str, str] | None = None) -> bytes:
    """One row per review, score on the user's scale, time in HA's time zone.

    `names` maps HA user ids to names, for who smoked it and who else was there.
    """
    names = names or {}
    data = manager.data
    scale = int(manager.settings["score_scale"])
    kinds = kinds_of(data)
    rows = []
    for review in sorted(data["reviews"].values(), key=lambda r: r["started_at"] or ""):
        cigar = data["cigars"].get(review["cigar_id"], {})
        place = data["places"].get(review["place_id"] or "", {})
        thirds = review.get("thirds") or {}
        flavors = sorted(
            {f["tag"] for third in thirds.values() for f in (third or {}).get("flavors", [])}
        )
        score = manager.score_on_scale(review["score"])
        rows.append(
            {
                "smoked_at": _local(review["started_at"]),
                "brand": cigar.get("brand", ""),
                "line": cigar.get("line", ""),
                "vitola_name": cigar.get("vitola_name", ""),
                "score": "" if score is None else score,
                "score_scale": scale,
                "place": place.get("name", ""),
                "setting": review.get("setting") or "",
                "duration_min": review.get("duration_min") or "",
                "pairing_drink": review.get("pairing_drink") or "",
                "pairing_kind": kinds.get(drink_key(review.get("pairing_drink") or ""), ""),
                "would_buy_again": review.get("would_buy_again") or "",
                "favorite": "yes" if review.get("favorite") else "",
                "first_third": (thirds.get("first") or {}).get("notes", ""),
                "second_third": (thirds.get("second") or {}).get("notes", ""),
                "final_third": (thirds.get("final") or {}).get("notes", ""),
                "flavors": ", ".join(flavors),
                "summary": review.get("summary") or "",
                **_with(manager, review, names),
            }
        )
    return _csv(rows, JOURNAL_COLUMNS)


def _with(manager: VitolaManager, review: dict[str, Any], names: dict[str, str]) -> dict[str, str]:
    """Who smoked it, its gathering, and the others there (SPEC §4c)."""
    out = {"smoked_by": names.get(review.get("smoked_by") or "", ""), "gathering": "", "with": ""}
    gathering = manager.data["gatherings"].get(review.get("gathering_id") or "")
    if gathering is None:
        return out
    place = manager.data["places"].get(gathering["place_id"] or "", {})
    out["gathering"] = gathering["title"] or " ".join(
        p for p in (_local(gathering["started_at"])[:10], place.get("name", "")) if p
    )
    others = []
    for line in gathering["people"]:
        if line.get("user_id"):
            if line["user_id"] != review.get("smoked_by"):
                others.append(names.get(line["user_id"], ""))
        else:
            others.append(gatherings.guest_name(manager, line.get("guest_id")) or "Guest")
    out["with"] = ", ".join(dict.fromkeys(o for o in others if o))
    return out


def _temp_file() -> str:
    handle = tempfile.NamedTemporaryFile(prefix="vitola-export-", suffix=".zip", delete=False)  # noqa: SIM115
    handle.close()
    return handle.name


class ExportView(HomeAssistantView):
    """GET /api/vitola/export/<kind>. Auth or a signed path required."""

    url = EXPORT_URL
    name = "api:vitola:export"
    requires_auth = True

    async def get(self, request: web.Request, kind: str) -> web.StreamResponse:
        hass = request.app[KEY_HASS]
        entries = hass.config_entries.async_loaded_entries(DOMAIN)
        if not entries or kind not in KINDS:
            raise web.HTTPNotFound
        runtime = entries[0].runtime_data
        manager: VitolaManager = runtime.manager
        stamp = dt_util.now().strftime("%Y-%m-%d")

        if kind.endswith(".csv"):
            if kind == "stock.csv":
                body = stock_csv(manager)
            else:
                users = await hass.auth.async_get_users()
                body = journal_csv(manager, {u.id: u.name or "" for u in users})
            name = f"vitola-{kind.removesuffix('.csv')}-{stamp}.csv"
            return web.Response(
                body=body,
                content_type="text/csv",
                charset="utf-8",
                headers={"Content-Disposition": f'attachment; filename="{name}"', "Cache-Control": "no-store"},
            )

        # Copy the records now, on the event loop, so the zip is one consistent moment.
        snap = json.loads(json.dumps(snapshot(manager, runtime.version)))
        photos = snap["data"]["photos"] if kind == "zip" else []
        path = Path(await hass.async_add_executor_job(_temp_file))
        try:
            await hass.async_add_executor_job(write_zip, path, snap, manager.photo_dir, photos)
            size = (await hass.async_add_executor_job(path.stat)).st_size
            name = f"vitola-{stamp}{'' if kind == 'zip' else '-no-photos'}.zip"
            response = web.StreamResponse(
                status=HTTPStatus.OK,
                headers={
                    "Content-Type": "application/zip",
                    "Content-Length": str(size),
                    "Content-Disposition": f'attachment; filename="{name}"',
                    "Cache-Control": "no-store",
                },
            )
            await response.prepare(request)
            source = await hass.async_add_executor_job(path.open, "rb")
            try:
                while chunk := await hass.async_add_executor_job(source.read, _CHUNK):
                    await response.write(chunk)
            finally:
                await hass.async_add_executor_job(source.close)
            await response.write_eof()
            return response
        finally:
            await hass.async_add_executor_job(path.unlink, True)
