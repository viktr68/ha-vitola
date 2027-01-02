"""Build a demo Home Assistant with made-up cigars and take Vitola's screenshots.

    .venv/bin/python tools/demo/make_screenshots.py            # into docs/screenshots
    .venv/bin/python tools/demo/make_screenshots.py --keep     # leave the demo running to look around

Starts a throwaway Home Assistant from the test venv on 127.0.0.1 (in
tools/demo/.work, git-ignored), adds Vitola from this checkout, fills it with
made-up humidors, cigars, purchases, reviews and a year of climate history,
and captures the screens with headless Chrome. Needs Node 22+ and Google Chrome.
Every brand, store, magazine and person in it is invented.
"""

from __future__ import annotations

import argparse
import asyncio
import json
import math
import random
import secrets
import shutil
import subprocess
import sys
from datetime import date, datetime, timedelta, timezone
from pathlib import Path

import aiohttp

HERE = Path(__file__).resolve().parent
REPO = HERE.parent.parent
WORK = HERE / ".work"


def d(days: int) -> str:
    return (date.today() - timedelta(days=days)).isoformat()


CIGARS = [
 # key, brand, line, vitola, shape, len, ring, wrapper, country, strength, extra
 ("car", "Casa Almendro", "Reserva", "Robusto Gordo", "robusto", 127, 54, "Habano Oscuro", "Nicaragua", "medium_full", {"published_ratings": [{"score": 93, "source": "Leaf & Ember", "year": 2025}], "low_stock_threshold": 5}),
 ("cac", "Casa Almendro", "Cosecha", "Toro", "toro", 152, 52, "Corojo", "Nicaragua", "medium", {"published_ratings": [{"score": 90, "source": "Leaf & Ember", "year": 2026}]}),
 ("tro", "Tabacalera Ríoverde", "Serie Oscura", "Belicoso No. 2", "belicoso", 140, 52, "San Andrés Maduro", "Mexico", "full", {"box_pressed": True, "published_ratings": [{"score": 94, "source": "Leaf & Ember", "year": 2026}]}),
 ("mlc", "Monte Lucero", "Clásico", "Corona", "corona", 140, 42, "Connecticut Shade", "Dominican Republic", "mild_medium", {"low_stock_threshold": 4}),
 ("mlm", "Monte Lucero", "Maduro", "Churchill", "churchill", 178, 48, "Broadleaf Maduro", "Dominican Republic", "medium_full", {"published_ratings": [{"score": 91, "source": "Leaf & Ember", "year": 2024}]}),
 ("fsc", "Finca Solana", "Connecticut", "Robusto", "robusto", 127, 50, "Connecticut Shade", "Honduras", "mild", {}),
 ("fsh", "Finca Solana", "Habano", "Lancero", "lancero", 191, 38, "Habano", "Honduras", "medium", {"cap": "pigtail"}),
 ("dba", "Don Baltasar", "Aniversario", "Torpedo", "torpedo", 156, 52, "Sumatra", "Nicaragua", "medium_full", {"limited_edition": True, "limited_edition_text": "2025, 2,000 boxes", "published_ratings": [{"score": 95, "source": "Leaf & Ember", "year": 2025}]}),
 ("vms", "Vega Marisol", "Sumatra", "Petit Corona", "petit_corona", 114, 44, "Sumatra", "Ecuador", "medium", {}),
 ("lcn", "La Cumbre Negra", "Corojo", "Toro", "toro", 152, 50, "Corojo Rosado", "Honduras", "full", {}),
]
# cigar, humidor, shelf, compartment, qty, packaging, pack, price, days ago, goal (n, unit), box code
PURCHASES = [
 ("car", "cab", "Upper", "Left", 20, "box", 20, 236.0, 410, (6, "months"), "CA-0925"),
 ("tro", "cab", "Upper", "Right", 10, "box", 10, 148.0, 300, (9, "months"), "RV-1125"),
 ("cac", "cab", "Middle", None, 10, "pack", 5, 92.0, 230, (3, "months"), ""),
 ("mlc", "cab", "Middle", None, 12, "pack", 4, 78.0, 190, (6, "weeks"), ""),
 ("mlm", "cab", "Lower", None, 10, "box", 10, 124.0, 150, (12, "months"), "ML-0626"),
 ("dba", "cab", "Lower", None, 10, "box", 10, 189.0, 75, (12, "months"), "DB-0826"),
 ("fsh", "cab", "Middle", None, 5, "pack", 5, 52.0, 110, (3, "months"), ""),
 ("lcn", "cab", "Lower", None, 5, "pack", 5, 47.5, 21, (2, "months"), ""),
 ("fsc", "desk", "Tray", None, 10, "pack", 5, 64.0, 120, (4, "weeks"), ""),
 ("vms", "desk", "Tray", None, 8, "pack", 4, 39.0, 60, (4, "weeks"), ""),
 ("car", "desk", "Bottom", None, 5, "pack", 5, 61.0, 12, (4, "weeks"), ""),
]
BOXED = ("car", "dba")  # kept in the box they came in
PROFILES = {
 "car": (["black pepper", "cedar", "leather"], ["cedar", "cocoa", "coffee"], ["leather", "black pepper", "espresso"], 91),
 "cac": (["cedar", "almond", "cream"], ["caramel", "cedar", "toast"], ["coffee", "leather", "baking spice"], 88),
 "tro": (["espresso", "chocolate", "black pepper"], ["molasses", "char", "chocolate"], ["espresso", "leather", "red pepper"], 93),
 "mlc": (["hay", "cream", "almond"], ["butter", "honey", "cedar"], ["toast", "cedar", "tea"], 85),
 "mlm": (["chocolate", "raisin", "oak"], ["coffee", "dried fruit", "molasses"], ["espresso", "leather", "char"], 90),
 "fsc": (["cream", "hay", "vanilla"], ["butter", "cashew", "honey"], ["cedar", "toast", "grass"], 84),
 "fsh": (["cedar", "citrus", "tea"], ["baking spice", "cedar", "honey"], ["black pepper", "oak", "leather"], 89),
 "dba": (["cinnamon", "cedar", "dried fruit"], ["caramel", "walnut", "nutmeg"], ["leather", "cocoa", "clove"], 94),
 "vms": (["cedar", "nutmeg", "toast"], ["walnut", "cocoa", "cedar"], ["black pepper", "soil", "coffee"], 86),
 "lcn": (["red pepper", "soil", "oak"], ["leather", "char", "espresso"], ["black pepper", "mineral", "leather"], 87),
}
SUMMARIES = {
 "car": "Rich and even. Pepper up front settles into cocoa and cedar; the last third turns to leather.",
 "cac": "Easy and nutty, with a caramel middle. A good afternoon cigar.",
 "tro": "Dark and dense from the first puff. Espresso and molasses, a slow, cool burn.",
 "mlc": "Light and creamy. Honey in the middle, a clean toasty finish.",
 "mlm": "Chocolate and raisin, then coffee. Needed one touch-up, otherwise lovely.",
 "fsc": "Mild and buttery. Nothing loud, nothing wrong. Morning coffee cigar.",
 "fsh": "Bright cedar and citrus early, spice building all the way down.",
 "dba": "The best of the year so far. Cinnamon and dried fruit, caramel and walnut, perfect draw.",
 "vms": "Short and satisfying. Cedar and cocoa, a little earth at the end.",
 "lcn": "Strong and a bit young. Pepper and earth; give the rest another month.",
}
DRINKS = ["Black coffee", "Espresso", "Aged rum", "Single malt", "Sparkling water", "Porter", "Cortado", "Bourbon, neat"]

def third(tags, s, b): return {"flavors": [{"tag": t, "intensity": i} for t, i in zip(tags, (3, 2, 1))], "strength": s, "body": b}


# cigar, days ago. Newest first; the first one is the review that gets captured.
SMOKES = [("car", 2), ("dba", 5), ("tro", 9), ("mlc", 13), ("car", 14), ("fsc", 20), ("cac", 26), ("vms", 31), ("mlm", 36), ("car", 44), ("fsh", 52),
          ("tro", 61), ("mlc", 70), ("cac", 78), ("fsc", 85), ("car", 97), ("mlm", 108), ("vms", 117), ("mlc", 128), ("tro", 139), ("car", 152),
          ("cac", 166), ("fsc", 171), ("mlc", 176), ("car", 183), ("tro", 196), ("car", 214), ("cac", 221), ("car", 248), ("tro", 262), ("car", 290), ("car", 331)]


class HA:
    """A signed-in websocket and REST client for the demo instance."""

    def __init__(self, base: str, auth: dict) -> None:
        self.base, self.auth, self.n = base, auth, 0

    async def __aenter__(self) -> "HA":
        self.s = aiohttp.ClientSession()
        r = await self.s.post(self.base + "/auth/token", data={"grant_type": "refresh_token", "refresh_token": self.auth["refresh_token"], "client_id": self.base + "/"})
        self.h = {"Authorization": "Bearer " + (await r.json())["access_token"]}
        self.ws = await self.s.ws_connect(self.base + "/api/websocket", max_msg_size=0)
        await self.ws.receive_json()
        await self.ws.send_json({"type": "auth", "access_token": self.h["Authorization"][7:]})
        await self.ws.receive_json()
        return self

    async def __aexit__(self, *_: object) -> None:
        await self.ws.close()
        await self.s.close()

    async def call(self, type_: str, **kw):
        self.n += 1
        await self.ws.send_json({"id": self.n, "type": type_, **kw})
        while True:
            m = await self.ws.receive_json()
            if m.get("id") == self.n and m["type"] == "result":
                if not m["success"]:
                    raise RuntimeError(f"{type_}: {m['error']}")
                return m["result"]

    async def photo(self, file: Path) -> str:
        """Upload a cigar's picture (drawn by draw_cigars.py)."""
        form = aiohttp.FormData()
        form.add_field("kind", "cigar")
        form.add_field("file", file.read_bytes(), filename=file.name, content_type="image/jpeg")
        r = await self.s.post(self.base + "/api/vitola/photos", data=form, headers=self.h)
        r.raise_for_status()
        return (await r.json())["id"]

    async def post(self, path: str, body: dict):
        r = await self.s.post(self.base + path, json=body, headers=self.h)
        return await r.json()


async def onboard(base: str, language: str = "en") -> dict:
    """Create the demo user (a random password nobody needs) and finish onboarding."""
    cid = base + "/"
    async with aiohttp.ClientSession() as s:
        for _ in range(240):
            try:
                if (await s.get(base + "/api/onboarding")).status == 200:
                    break
            except aiohttp.ClientError:
                pass
            await asyncio.sleep(0.5)
        else:
            raise RuntimeError("Home Assistant did not start; see tools/demo/.work/hass.log")
        r = await s.post(base + "/api/onboarding/users", json={"client_id": cid, "name": "Alex", "username": "alex", "password": secrets.token_urlsafe(18), "language": language})
        r = await s.post(base + "/auth/token", data={"grant_type": "authorization_code", "code": (await r.json())["auth_code"], "client_id": cid})
        auth = await r.json()
        h = {"Authorization": "Bearer " + auth["access_token"]}
        for step, body in (("core_config", {}), ("analytics", {}), ("integration", {"client_id": cid, "redirect_uri": cid})):
            await s.post(base + "/api/onboarding/" + step, json=body, headers=h)
    return auth


async def seed(ha: HA) -> dict:
    random.seed(7)
    try:  # Keep the port from configuration.yaml instead of reverting after five minutes.
        await ha.call("http/config/promote")
    except RuntimeError:
        pass
    flow = await ha.post("/api/config/config_entries/flow", {"handler": "vitola"})
    if flow.get("type") == "form":
        await ha.post("/api/config/config_entries/flow/" + flow["flow_id"], {})
    for _ in range(40):
        try:
            await ha.call("vitola/data")
            break
        except RuntimeError:
            await asyncio.sleep(0.5)

    async def create(record_type: str, **values) -> str:
        return (await ha.call("vitola/create", record_type=record_type, values=values))["id"]

    hum = {
        "cab": await create("humidor", name="Cabinet", type="cabinet", capacity=150, shelves=["Upper", "Middle", "Lower"], compartments={"Upper": ["Left", "Right"]},
                            humidity_entity="sensor.cabinet_humidity", temperature_entity="sensor.cabinet_temperature", target_humidity_min=65, target_humidity_max=72,
                            humidification="boveda_69", humidification_changed_on=d(38)),
        "desk": await create("humidor", name="Desktop", type="desktop", capacity=40, shelves=["Tray", "Bottom"],
                             humidity_entity="sensor.desktop_humidity", temperature_entity="sensor.desktop_temperature", target_humidity_min=62, target_humidity_max=69,
                             humidification="boveda_65", humidification_changed_on=d(52)),
    }
    pl = {
        "lounge": await create("place", name="Lounge", setting="indoor", is_home=True, temperature_entity="sensor.lounge_temperature",
                               humidity_entity="sensor.lounge_humidity", pm25_entity="sensor.lounge_pm2_5"),
        "terrace": await create("place", name="Terrace", setting="covered_outdoor", is_home=True),
        "club": await create("place", name="Harbour Cigar Club", setting="indoor", is_home=False),
    }
    store = await create("store", name="Tabak & Blad", kind="online")
    cig = {}
    for key, brand, line, vit, shape, ln, rg, wr, country, strength, extra in CIGARS:
        cig[key] = await create("cigar", brand=brand, line=line, vitola_name=vit, shape=shape, length_mm=ln, ring_gauge=rg, wrapper=wr,
                                country_of_origin=country, strength=strength, photo_ids=[await ha.photo(HERE / "photos" / f"{key}.jpg")], **extra)
    for i, (key, h, shelf, comp, qty, pack, size, price, ago, goal, code) in enumerate(PURCHASES):
        purchase = {"cigar_id": cig[key], "store_id": store, "order_number": f"TB-{48210 + i * 37}", "packaging": pack, "pack_size": size, "quantity": qty,
                    "price_total": price, "currency": "EUR", "ordered_on": d(ago + 5), "received_on": d(ago), "into_humidor_on": d(ago),
                    "aging_goal": goal[0], "aging_goal_unit": goal[1], "box_code": code}
        placement = {"humidor_id": hum[h], "shelf": shelf, "quantity": qty} | ({"compartment": comp} if comp else {}) | ({"boxed": True} if key in BOXED and pack == "box" else {})
        await ha.call("vitola/add_purchase", purchase=purchase, placements=[placement])

    data = await ha.call("vitola/data")
    purchase_cigar = {p["id"]: p["cigar_id"] for p in data["purchases"]}
    key_of = {v: k for k, v in cig.items()}
    holdings: dict[str, list[str]] = {}
    for hd in data["holdings"]:
        holdings.setdefault(key_of[purchase_cigar[hd["purchase_id"]]], []).append(hd["id"])

    now = datetime.now(timezone.utc)
    latest = None
    for n, (key, ago) in enumerate(SMOKES):
        f1, f2, f3, base = PROFILES[key]
        score = max(78, min(97, base + random.choice([-3, -2, -1, 0, 0, 1, 1, 2])))
        start = (now - timedelta(days=ago)).astimezone().replace(hour=random.choice([14, 16, 19, 20, 21]), minute=random.choice([0, 15, 30, 45]), second=0, microsecond=0)
        place = random.choice(["lounge", "terrace", "terrace", "lounge", "club"]) if n else "lounge"
        cond: dict = {}
        if place == "lounge":
            cond = {"temperature": {"value": round(random.uniform(20.5, 22.5), 1), "unit": "°C"}, "humidity": {"value": random.randint(38, 48), "unit": "%"},
                    "pm25": {"value": random.randint(14, 42), "unit": "µg/m³", "min": 5, "max": random.randint(60, 95)}}
        elif place == "terrace":
            temp = round(14 + 9 * math.cos((ago - 150) / 365 * 2 * math.pi) + random.uniform(-2, 2), 1)
            cond = {"temperature": {"value": temp, "unit": "°C"}, "humidity": {"value": random.randint(55, 80), "unit": "%"},
                    "wind_speed": {"value": random.randint(4, 18), "unit": "km/h"}, "condition": {"value": random.choice(["partlycloudy", "clear-night", "cloudy", "sunny"])}}
        cond["humidor_humidity_7d"] = {"value": round(random.uniform(67, 69.5), 1), "unit": "%"}
        review = {"started_at": start.isoformat(), "duration_min": random.choice([45, 55, 60, 70, 75, 90]), "place_id": pl[place],
                  "setting": {"lounge": "indoor", "terrace": "covered_outdoor", "club": "indoor"}[place],
                  "pairing_drink": random.choice(DRINKS), "cut": random.choice(["straight", "v_cut", "punch"]), "light": random.choice(["torch", "soft_flame", "cedar"]),
                  "draw": random.choice([3, 3, 3, 2, 4]), "burn": random.choice(["even", "even", "even", "some_correction"]), "ash_firmness": random.choice(["firm", "firm", "medium"]),
                  "thirds": {"first": third(f1, 4, 3), "second": third(f2, 3, 3), "final": third(f3, 3, 4)},
                  "aroma": "Cedar and sweet tobacco", "retrohale": "Pepper, softening to cinnamon", "finish": "Long, cocoa and leather",
                  "score": score, "would_buy_again": "yes" if score >= 88 else "maybe", "favorite": score >= 93, "summary": SUMMARIES[key], "conditions": cond}
        r = await ha.call("vitola/log_review", review=review, holding_id=holdings[key][n % len(holdings[key])], fill_conditions=False)
        latest = latest or r["id"]

    for brand, line, vit, shape, prio, note, rating in [
        ("Hacienda Brisa", "Gran Reserva", "Double Corona", "double_corona", "high", "Try after the Aniversario is gone", 96),
        ("Tabacalera Ríoverde", "Serie Clara", "Robusto", "robusto", "normal", "The lighter sibling of the Oscura", 91),
        ("Viejo Molino", "Edición Limitada", "Perfecto", "perfecto", "low", "", 89),
    ]:
        await ha.call("vitola/wishlist/add", new_cigar={"brand": brand, "line": line, "vitola_name": vit, "shape": shape,
                                                        "published_ratings": [{"score": rating, "source": "Leaf & Ember", "year": 2026}]},
                      values={"priority": prio, "note": note})
    await ha.call("vitola/wishlist/add", cigar_id=cig["dba"], values={"priority": "high", "note": "Another box before they sell out"})
    for v in [{"name": "Boveda 69 %", "kind": "humidity_pack", "rh": 69, "size": "60 g", "count": 6, "unit": "packs", "low_stock_threshold": 4},
              {"name": "Boveda 65 %", "kind": "humidity_pack", "rh": 65, "size": "60 g", "count": 4, "unit": "packs", "low_stock_threshold": 2},
              {"name": "Butane", "kind": "butane", "count": 3, "unit": "cans", "low_stock_threshold": 1},
              {"name": "Cedar spills", "kind": "cedar", "count": 30, "unit": "spills"}]:
        await ha.call("vitola/supplies/add", values=v)
    return {"humidors": hum, "places": pl, "cigars": cig, "review": latest, "holdings": holdings}


async def climate_history(ha: HA) -> None:
    """A year of hourly statistics for the humidor sensors, with the packs wearing out before their last change."""
    random.seed(11)
    end = datetime.now(timezone.utc).replace(minute=0, second=0, microsecond=0) - timedelta(hours=1)

    def series(base: float, amp: float, noise: float, drop: float) -> list[dict]:
        rows, walk = [], 0.0
        for i in range(24 * 365, 0, -1):
            day = i / 24
            walk = max(-1.2, min(1.2, walk + random.uniform(-0.08, 0.08)))
            v = base + amp * math.sin(day / 365 * 2 * math.pi + 1) + walk + 0.25 * math.sin(i / 24 * 2 * math.pi)
            if drop and 38 < day < 60:
                v -= (60 - day) / 22 * drop
            if drop and 34 < day <= 38:
                v -= drop * (day - 34) / 4
            n = random.uniform(0.05, noise)
            rows.append({"start": (end - timedelta(hours=i)).isoformat(), "mean": round(v, 2), "min": round(v - n, 2), "max": round(v + n, 2)})
        return rows

    for sid, unit, args in [("sensor.cabinet_humidity", "%", (68.3, 0.8, 0.5, 2.6)), ("sensor.cabinet_temperature", "°C", (19.4, 1.6, 0.3, 0)),
                            ("sensor.desktop_humidity", "%", (66.0, 1.0, 0.7, 1.8)), ("sensor.desktop_temperature", "°C", (20.4, 1.9, 0.4, 0))]:
        meta = {"has_mean": True, "has_sum": False, "name": None, "source": "recorder", "statistic_id": sid, "unit_of_measurement": unit}
        await ha.call("recorder/import_statistics", metadata=meta, stats=series(*args))


async def dashboard(ha: HA, ids: dict) -> None:
    """A dashboard with the seven cards, in four columns."""
    columns = [
        [{"type": "custom:vitola-humidor-card", "humidor": ids["humidors"]["cab"], "rows": 6, "show_ratings": True}],
        [{"type": "custom:vitola-stats-card", "period": "year"}, {"type": "custom:vitola-now-smoking-card"}],
        [{"type": "custom:vitola-pick-card", "minutes": 75, "ready_only": True}, {"type": "custom:vitola-last-review-card", "count": 3}],
        [{"type": "custom:vitola-wishlist-card", "sort": "rating", "show_photos": False}, {"type": "custom:vitola-smoke-card", "rows": 3, "sort": "recent"}],
    ]
    view = {"title": "Cigars", "path": "cigars", "type": "sections", "max_columns": 4,
            "sections": [{"type": "grid", "cards": [c | {"grid_options": {"columns": "full"}} for c in col]} for col in columns]}
    await ha.call("lovelace/dashboards/create", url_path="cigar-lounge", title="Cigars", icon="mdi:cigar", mode="storage", show_in_sidebar=True, require_admin=False)
    await ha.call("lovelace/config/save", url_path="cigar-lounge", config={"views": [view]})


async def start_smoke(ha: HA, ids: dict) -> str:
    """A live smoke, lit 34 minutes ago and into its second third."""
    s = await ha.call("vitola/smoke/start", holding_id=ids["holdings"]["mlm"][0], place_id=ids["places"]["lounge"], setting="indoor",
                      started_at=(datetime.now(timezone.utc) - timedelta(minutes=34)).isoformat())
    first = {"flavors": [{"tag": "chocolate", "intensity": 3}, {"tag": "raisin", "intensity": 2}, {"tag": "oak", "intensity": 1}], "strength": 3, "body": 3}
    await ha.call("vitola/smoke/update", session_id=s["id"], values={"thirds": {"first": first}})
    await ha.call("vitola/smoke/mark", session_id=s["id"], third="second")
    return s["id"]


async def start_guest_page(ha: HA) -> str:
    """The guest page, running; returns the path of its large view. The QR code gets Home Assistant's usual
    address, so a picture never shows the address of the computer it was made on."""
    await ha.call("config/core/update", internal_url="http://homeassistant.local:8123")
    await ha.call("vitola/guest_page/start")
    async with ha.s.get(ha.base + "/api/vitola/guest_link", headers=ha.h) as r:
        r.raise_for_status()
        return "/api/" + (await r.json())["large"].split("/api/", 1)[1]


def shoot(base: str, out: Path, shots: list[dict], language: str = "en", only: list[str] | None = None) -> None:
    if not (shots := [s for s in shots if not only or s["name"] in only]):
        return
    (WORK / "shots.json").write_text(json.dumps(shots))
    subprocess.run(["node", str(HERE / "shoot.mjs"), base, str(WORK / "auth.json"), str(out), str(WORK / "shots.json"), str(WORK), language], check=True)


async def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    parser.add_argument("--out", type=Path, default=REPO / "docs" / "screenshots")
    parser.add_argument("--port", type=int, default=8125)
    parser.add_argument("--language", default="en", help="show the demo in this Home Assistant language (e.g. sv, es-419) to check a translation; clicks that look for English text are skipped")
    parser.add_argument("--only", nargs="+", metavar="NAME", help="take only these screenshots, e.g. --only shelf guest-tv")
    parser.add_argument("--keep", action="store_true", help="leave the demo running afterwards (Ctrl+C stops it)")
    args = parser.parse_args()
    base = f"http://127.0.0.1:{args.port}"

    shutil.rmtree(WORK, ignore_errors=True)
    config = WORK / "config"
    (config / "custom_components").mkdir(parents=True)
    (config / "custom_components" / "vitola").symlink_to(REPO / "custom_components" / "vitola")
    (config / "configuration.yaml").write_text((HERE / "configuration.yaml").read_text().replace("__PORT__", str(args.port)))
    args.out.mkdir(parents=True, exist_ok=True)

    hass = subprocess.Popen([str(Path(sys.executable).parent / "hass"), "-c", str(config)], stdout=(WORK / "hass.log").open("w"), stderr=subprocess.STDOUT)
    try:
        auth = await onboard(base, args.language)
        (WORK / "auth.json").write_text(json.dumps(auth))
        (WORK / "auth.json").chmod(0o600)
        async with HA(base, auth) as ha:
            ids = await seed(ha)
            await climate_history(ha)
            await dashboard(ha, ids)
            for _ in range(300):  # let the recorder take in the statistics (seconds, or minutes on a busy computer)
                shown = await ha.call("vitola/climate/history", humidor_id=ids["humidors"]["cab"], period="1y")
                if all((shown[k] or {}).get("points") for k in ("humidity", "temperature")):
                    break
                await asyncio.sleep(1)
            else:
                raise RuntimeError("the climate history never arrived")
            await asyncio.sleep(3)
            scroll = "byText('%s').scrollIntoView({block:'start'}); window.scrollBy?.(0,-70);"
            shoot(base, args.out, [
                {"name": "humidors", "path": "/vitola"},
                {"name": "cigar", "path": "/vitola/cigar/" + ids["cigars"]["car"]},
                {"name": "review", "path": "/vitola/review/" + ids["review"]},
                {"name": "journal", "path": "/vitola/journal"},
                {"name": "stats", "path": "/vitola/stats", "js": scroll % "Smoking"},
                {"name": "climate", "path": "/vitola/humidor/" + ids["humidors"]["cab"] + "/climate", "js": "byText('30 days').click();", "after": 3000},
                {"name": "pick", "path": "/vitola/pick", "js": "byText('About an hour').click(); await wait(1500); " + scroll % "Something like…"},
            ], args.language, args.only)
            session = await start_smoke(ha, ids)
            shoot(base, args.out, [
                {"name": "live-smoke", "path": "/vitola/smoke/" + session},
                {"name": "cards", "path": "/cigar-lounge/cigars", "width": 1440, "height": 860, "wait": 7000},
            ], args.language, args.only)
            # Last, because "Side by side" is remembered and the guest page's address changes a setting.
            shoot(base, args.out, [
                {"name": "shelf", "path": "/vitola", "js": "for (let i=0;i<40&&!byText('Side by side');i++) await wait(500); for (let i=0;i<2;i++) { all().filter(e=>e.childElementCount===0&&e.textContent.trim()==='Side by side')[1].click(); await wait(800); } "
                                                          "const m=byText('Middle'); m.style.scrollMarginTop='120px'; m.scrollIntoView({block:'start'});"},
                {"name": "guest-tv", "path": await start_guest_page(ha), "width": 1280, "height": 720},
            ], args.language, args.only)
        print(f"Screenshots are in {args.out}")
        if args.keep:
            print(f"The demo is running at {base}. It has no password to type: open it with the tokens in tools/demo/.work/auth.json, or stop with Ctrl+C.")
            hass.wait()
    finally:
        hass.terminate()
        try:
            hass.wait(timeout=30)
        except subprocess.TimeoutExpired:
            hass.kill()


if __name__ == "__main__":
    asyncio.run(main())
