// Who can edit (SPEC §3a): what a read-only viewer sees instead of buttons that would fail.

import { html } from "lit";
import { t } from "./format";

/** The one quiet line under the tabs and in Settings. */
export const readOnlyNote = () => html`<p class="muted read-only-note">${t("access.note")}</p>`;

/** A form opened from a link the viewer can't use: say so instead of fields that would fail. */
export const readOnlyCard = () => html`<div class="card"><p class="muted">${t("access.form")}</p></div>`;
