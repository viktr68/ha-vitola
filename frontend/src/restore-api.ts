// Restore from a Vitola zip (SPEC §8a): types and calls. The zip goes up through the import's chunked upload.

import type { Hass } from "./api";

export interface RestoreInfo {
  restored_at: string;
  restored_by: string | null;
  exported_at: string | null;
  vitola_version: string | null;
  schema_version: string;
  counts: Record<string, number>;
}

export interface RestoreStatus {
  available: boolean;
  reasons: string[];
  restored: RestoreInfo | null;
  schema_version: string;
}

export interface RestorePreview {
  exported_at: string | null;
  vitola_version: string | null;
  schema_version: string;
  migrated: boolean;
  counts: Record<string, number>;
  count_text: string[];
  sticks: number;
  settings_changed: boolean;
  photos: number;
  photos_dropped: number;
  thumbnails_made: number;
  files_ignored: number;
  smokes_closed: number;
  links_cleared: string[];
  photos_attached: number;
  settings_links_gone: string[];
  entities_not_found: { entity_id: string; where: string; field: string }[];
  unknown_users: { user_id: string; records: number }[];
}

export interface RestoreCheck {
  ok: boolean;
  problems: string[];
  preview: RestorePreview | Record<string, never>;
}

export const restoreApi = {
  status: (hass: Hass) => hass.callWS<RestoreStatus>({ type: "vitola/restore/status" }),
  start: (hass: Hass) => hass.callWS<{ session: string }>({ type: "vitola/restore/start" }),
  preview: (hass: Hass, session: string) => hass.callWS<RestoreCheck>({ type: "vitola/restore/preview", session }),
  apply: (hass: Hass, session: string, mine: string[]) =>
    hass.callWS<RestoreInfo>({ type: "vitola/restore/apply", session, mine }),
  cancel: (hass: Hass, session: string) => hass.callWS<void>({ type: "vitola/restore/cancel", session }),
};
