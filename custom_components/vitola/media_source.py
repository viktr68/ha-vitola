"""Vitola photos as a media source, so AI Task can read a band photo (SPEC §8).

AI Task takes attachments as media-source ids and only reads local files, so
`media-source://vitola/photo/<photo id>` resolves to the photo's file. Nothing
is browsable: the folder exists only for band scan. Any HA user can already
see every Vitola photo in the panel (Q2), so this opens nothing new.
"""

from __future__ import annotations

from homeassistant.components.media_player import BrowseError, MediaClass, MediaType
from homeassistant.components.media_source import (
    BrowseMediaSource,
    MediaSource,
    MediaSourceItem,
    PlayMedia,
    Unresolvable,
)
from homeassistant.core import HomeAssistant

from .const import DOMAIN


async def async_get_media_source(hass: HomeAssistant) -> MediaSource:
    """Set up Vitola's media source."""
    return VitolaPhotoSource(hass)


class VitolaPhotoSource(MediaSource):
    """Resolves Vitola photo ids to their files; browses as an empty folder."""

    name = "Vitola"

    def __init__(self, hass: HomeAssistant) -> None:
        super().__init__(DOMAIN)
        self.hass = hass

    async def async_resolve_media(self, item: MediaSourceItem) -> PlayMedia:
        kind, _, photo_id = (item.identifier or "").partition("/")
        entries = self.hass.config_entries.async_loaded_entries(DOMAIN)
        manager = entries[0].runtime_data.manager if entries else None
        photo = manager.data["photos"].get(photo_id) if manager and kind == "photo" else None
        if photo is None:
            raise Unresolvable("No such Vitola photo")
        # The file name comes from our own record, never from the id.
        path = manager.photo_dir / photo["file"]
        if not await self.hass.async_add_executor_job(path.is_file):
            raise Unresolvable("The photo's file is missing")
        return PlayMedia(f"/api/vitola/photos/{photo_id}", "image/jpeg", path=path)

    async def async_browse_media(self, item: MediaSourceItem) -> BrowseMediaSource:
        if item.identifier:
            raise BrowseError("Vitola photos are not browsed here")
        return BrowseMediaSource(
            domain=DOMAIN,
            identifier=None,
            media_class=MediaClass.DIRECTORY,
            media_content_type=MediaType.IMAGE,
            title="Vitola",
            can_play=False,
            can_expand=True,
            children=[],
        )
