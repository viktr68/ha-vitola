"""What Vitola's guest page shows: the cigar menu (SPEC §13.6). The page itself is `guest.py`.

Guests get the fields listed here and nothing else. A new field on a cigar never reaches them by
itself, and tests/test_guest_menu.py fails when an answer holds one that isn't on its list.
"""

from __future__ import annotations

from pathlib import Path
from typing import Any

import voluptuous as vol

from . import access, pairing
from .manager import Change, VitolaError, VitolaManager
from .messages import Msg, capital, render
from .models import hidden
from .guest import GuestError
from .pairings import FAMILIES, KINDS, NEVER_SUGGESTED
from .picker import size_minutes

STORED = "guest_page"

OPTIONS = vol.Schema(
    {
        # None is every humidor, also one added while the page runs. Archived ones never.
        vol.Optional("humidor_ids", default=None): vol.Any(None, [str]),
        vol.Optional("min_sticks", default=1): vol.All(int, vol.Range(min=1, max=1000)),
        vol.Optional("show_score", default=False): bool,
    }
)

# A cigar's facts that go to guests as they are.
FACTS = ("brand", "length_mm", "ring_gauge", "shape", "box_pressed", "cap", "wrapper", "strength")


class CigarMenu:
    """The `Product` of Vitola's guest page."""

    def __init__(self, manager: VitolaManager) -> None:
        self.manager = manager

    # ----- the record ----------------------------------------------------------------

    @property
    def remote_allowed(self) -> bool:
        return bool(self.manager.settings[access.GUEST_REMOTE])

    def load(self) -> dict[str, Any] | None:
        return self.manager.data.get(STORED)

    async def save(self, record: dict[str, Any] | None) -> None:
        self.manager.data[STORED] = record
        self.manager._changed(Change("updated", STORED))  # noqa: SLF001
        await self.manager._store.async_flush()  # noqa: SLF001

    def options(self, values: dict[str, Any]) -> dict[str, Any]:
        try:
            options = OPTIONS(values)
        except vol.Invalid as err:
            raise GuestError("invalid_value", error=str(err)) from err
        for humidor_id in options["humidor_ids"] or ():
            if humidor_id not in self.manager.data["humidors"]:
                raise GuestError("no_humidor", id=humidor_id)
        if options["humidor_ids"] == []:
            raise GuestError("guest_no_humidors")
        return options

    def refuse(self, connection: Any, msg_id: int, err: GuestError) -> None:
        from .websocket_api import send_vitola_error  # noqa: PLC0415  (imports the guest page)

        send_vitola_error(connection, msg_id, VitolaError("invalid", err.key, **err.params))

    # ----- what guests see --------------------------------------------------------------

    def _cigars(self, options: dict[str, Any]) -> list[dict[str, Any]]:
        """The cigars on the menu, by brand and name."""
        data = self.manager.data
        picked = options["humidor_ids"]
        sticks: dict[str, int] = {}
        for holding in data["holdings"].values():
            humidor = data["humidors"].get(holding["humidor_id"])
            if humidor is None or humidor["archived"] or (picked is not None and humidor["id"] not in picked):
                continue
            cigar_id = data["purchases"][holding["purchase_id"]]["cigar_id"]
            sticks[cigar_id] = sticks.get(cigar_id, 0) + holding["quantity"]
        cigars = [
            data["cigars"][cigar_id]
            for cigar_id, count in sticks.items()
            if count >= max(1, options["min_sticks"]) and not data["cigars"][cigar_id]["off_menu"]
        ]
        return sorted(cigars, key=lambda c: (c["brand"].casefold(), self.manager.cigar_label(c["id"]).casefold()))

    def view(self, options: dict[str, Any], language: str | None) -> dict[str, Any]:
        settings = self.manager.settings
        alcohol = settings["suggest_alcohol"]
        return {
            "title": render("guest.title", language),
            "entries": [self._entry(c, options, language, alcohol) for c in self._cigars(options)],
            # For the picker's question about the drink.
            "drinks": [
                {
                    "family": capital(render(f"drink.family_{family}", language)),
                    "kinds": [
                        {"id": key, "name": render(f"drink.{key}", language)}
                        for key, kind in KINDS.items()
                        if kind.family == family and key not in NEVER_SUGGESTED
                    ],
                }
                for family in FAMILIES
                if alcohol or family == "no_alcohol"
            ],
            "inches": settings["length_unit"] == "in"
            or (settings["length_unit"] != "mm" and self.manager.hass.config.units.length_unit == "mi"),
            "score_scale": settings["score_scale"],
        }

    def _entry(
        self, cigar: dict[str, Any], options: dict[str, Any], language: str | None, alcohol: bool
    ) -> dict[str, Any]:
        best, fits = pairing.of_itself(cigar, alcohol=alcohol)
        entry = {
            "id": cigar["id"],
            "name": self.manager.cigar_label(cigar["id"]),
            "photo_id": self._photo_id(cigar),
            **{key: cigar[key] for key in FACTS},
            "cigar": " ".join(p for p in (cigar["line"], cigar["vitola_name"]) if p),
            "country": cigar["country_of_origin"],
            # By its size alone; how long anyone took over one is theirs.
            "minutes": size_minutes(cigar),
            "goes_with": [render(Msg(f"drink.{kind}"), language) for kind in best],
            "fits": fits,
        }
        if options["show_score"]:
            entry["score"] = self._score(cigar["id"])
            entry["published"] = (
                {
                    "score": cigar["published_rating"],
                    "source": cigar["published_rating_source"],
                    "year": cigar["published_rating_year"],
                }
                if cigar["published_rating"] is not None
                else None
            )
        return entry

    def _score(self, cigar_id: str) -> float | None:
        """The household's average, 0–100, as on the printed menu."""
        scores = [
            r["score"] for r in self.manager.reviews_of(cigar_id) if r.get("score") is not None and not hidden(r)
        ]
        return round(sum(scores) / len(scores), 1) if scores else None

    def photo(self, options: dict[str, Any], photo_id: str) -> Path | None:
        """The thumbnail of a cigar's own picture, only while the cigar is on the menu."""
        if photo_id not in {self._photo_id(c) for c in self._cigars(options)}:
            return None
        name = self.manager.data["photos"][photo_id]["thumb"]
        if not name or Path(name).name != name:
            return None
        return self.manager.photo_dir / name

    def _photo_id(self, cigar: dict[str, Any]) -> str | None:
        """The picture that stands for a cigar everywhere: its band, else its first photo."""
        photo_id = cigar["band_photo_id"] or next(iter(cigar["photo_ids"]), None)
        return photo_id if photo_id in self.manager.data["photos"] else None
