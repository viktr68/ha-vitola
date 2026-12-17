// Settings → Export: "Restore from a Vitola zip" (SPEC §8a). Only into an empty Vitola; nothing is written
// until the preview has been checked and Restore pressed.

import { define } from "./define";
import { LitElement, html, css, nothing } from "lit";
import { api, type Hass, type Index } from "./api";
import { dateTimeText, errorText, t, textOf } from "./format";
import { restoreApi, type RestorePreview, type RestoreStatus, type ServerText } from "./restore-api";
import { shared } from "./styles";

type Step = "idle" | "upload" | "checking" | "refused" | "preview" | "restoring" | "done";

export class VitolaRestoreCard extends LitElement {
  static properties = {
    hass: { attribute: false },
    index: { attribute: false },
    _status: { state: true },
    _step: { state: true },
    _sent: { state: true },
    _total: { state: true },
    _problems: { state: true },
    _preview: { state: true },
    _mine: { state: true },
    _error: { state: true },
  };
  hass!: Hass;
  index!: Index;
  _status?: RestoreStatus;
  _step: Step = "idle";
  _sent = 0;
  _total = 0;
  _problems: ServerText[] = [];
  _preview?: RestorePreview;
  _mine: Record<string, boolean> = {};
  _error = "";
  private _session?: string;

  updated(changed: Map<string, unknown>) {
    // Any change to the records may make restore (un)available.
    if (changed.has("index") && this._step === "idle") this.loadStatus();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    // Left before restoring: throw the upload away.
    if (this._session && this._step !== "done") restoreApi.cancel(this.hass, this._session).catch(() => undefined);
  }

  private async loadStatus() {
    try {
      this._status = await restoreApi.status(this.hass);
    } catch (err) {
      this._error = errorText(err);
    }
  }

  private async pick(e: Event) {
    const input = e.target as HTMLInputElement;
    const file = input.files?.[0];
    input.value = "";
    if (!file) return;
    this._error = "";
    this._problems = [];
    this._step = "upload";
    this._total = file.size;
    this._sent = 0;
    try {
      this._session = (await restoreApi.start(this.hass)).session;
      await api.importFile(this.hass, this._session, file, (sent) => (this._sent = sent));
      this._step = "checking";
      const check = await restoreApi.preview(this.hass, this._session);
      if (!check.ok) {
        this._session = undefined; // the server threw the upload away
        this._problems = check.problems;
        this._step = "refused";
        return;
      }
      this._preview = check.preview as RestorePreview;
      this._mine = {};
      this._step = "preview";
    } catch (err) {
      this._error = errorText(err);
      this._step = "idle";
    }
  }

  private async restore() {
    if (!this._session) return;
    this._error = "";
    this._step = "restoring";
    const mine = Object.entries(this._mine)
      .filter(([, on]) => on)
      .map(([id]) => id);
    try {
      await restoreApi.apply(this.hass, this._session, mine);
      this._session = undefined;
      this._step = "done";
      await this.loadStatus();
    } catch (err) {
      // The install is left as it was; the upload is gone, so start again.
      this._session = undefined;
      this._error = errorText(err);
      this._step = "idle";
      await this.loadStatus();
    }
  }

  private async cancel() {
    if (this._session) await restoreApi.cancel(this.hass, this._session).catch(() => undefined);
    this._session = undefined;
    this._step = "idle";
    this._preview = undefined;
    this._problems = [];
    await this.loadStatus();
  }

  private renderRestored() {
    const r = this._status?.restored;
    if (!r) return nothing;
    const params = {
      when: dateTimeText(this.hass, r.restored_at),
      exported: r.exported_at ? dateTimeText(this.hass, r.exported_at) : "",
      version: r.vitola_version ?? "",
    };
    const text = r.exported_at
      ? r.vitola_version
        ? t("restore.restoredFromBy", params)
        : t("restore.restoredFrom", params)
      : r.vitola_version
        ? t("restore.restoredBy", params)
        : t("restore.restored", params);
    return html`<p class="muted">${text}</p>`;
  }

  private renderPick() {
    const s = this._status;
    if (!s) return nothing;
    if (!s.available) {
      return html`<p class="muted">${t("restore.notEmpty", { reasons: s.reasons.map(textOf).join(", ") })}</p>`;
    }
    return html`
      <p class="muted">${t("restore.pickText")}</p>
      <label class="file">
        <input type="file" accept=".zip,application/zip" @change=${this.pick} />
        <span class="button">${t("restore.pickZip")}</span>
      </label>
    `;
  }

  private renderPreview(p: RestorePreview) {
    const notes: unknown[] = [];
    const note = (text: string) => notes.push(html`<li>${text}</li>`);
    if (p.migrated) note(t("restore.migrated", { schema: p.schema_version }));
    if (p.smokes_closed) note(t("restore.smokesClosed", { count: p.smokes_closed }));
    if (p.photos_dropped) note(t("restore.photosDropped", { count: p.photos_dropped }));
    if (p.thumbnails_made) note(t("restore.thumbnailsMade", { count: p.thumbnails_made }));
    if (p.files_ignored) note(t("restore.filesIgnored", { count: p.files_ignored }));
    if (p.photos_attached) note(t("restore.photosAttached", { count: p.photos_attached }));
    for (const link of p.links_cleared) note(t("restore.linkCleared", { link: textOf(link) }));
    for (const link of p.settings_links_gone) note(t("restore.settingsLinkGone", { link: textOf(link) }));
    const made = { when: p.exported_at ? dateTimeText(this.hass, p.exported_at) : "", version: p.vitola_version ?? "" };
    return html`
      <p>
        ${p.exported_at
          ? p.vitola_version
            ? t("restore.exportedBy", made)
            : t("restore.exported", made)
          : p.vitola_version
            ? t("restore.anExportBy", made)
            : t("restore.anExport")}
      </p>
      <ul class="counts">
        ${p.count_text.map((text) => html`<li>${textOf(text)}</li>`)}
        <li>${t("restore.sticksInStock", { count: p.sticks })}</li>
        ${p.settings_changed ? html`<li>${t("restore.yourSettings")}</li>` : nothing}
      </ul>
      ${notes.length ? html`<ul class="notes">${notes}</ul>` : nothing}
      ${p.entities_not_found.length
        ? html`<h4>${t("restore.notFoundTitle")}</h4>
            <p class="muted">${t("restore.notFoundText")}</p>
            <ul class="notes">
              ${p.entities_not_found.map((e) => html`<li>${textOf(e.where)}: <code>${e.entity_id}</code></li>`)}
            </ul>`
        : nothing}
      ${p.unknown_users.length
        ? html`<h4>${t("restore.peopleTitle")}</h4>
            <p class="muted">${t("restore.peopleText")}</p>
            ${p.unknown_users.map(
              (u, i) => html`<label class="check">
                <input type="checkbox" .checked=${!!this._mine[u.user_id]}
                  @change=${(e: Event) => (this._mine = { ...this._mine, [u.user_id]: (e.target as HTMLInputElement).checked })} />
                ${p.unknown_users.length > 1
                  ? t("restore.personWasMe", { n: i + 1, count: u.records })
                  : t("restore.thePersonWasMe", { count: u.records })}${this.hass.user ? ` (${this.hass.user.name})` : ""}
              </label>`,
            )}`
        : nothing}
      <p class="muted">${t("restore.noUndo")}</p>
      <div class="row wrap">
        <button class="primary" ?disabled=${this._step === "restoring"} @click=${this.restore}>
          ${this._step === "restoring" ? t("restore.restoring") : t("restore.restore")}
        </button>
        <button ?disabled=${this._step === "restoring"} @click=${this.cancel}>${t("common.cancel")}</button>
      </div>
    `;
  }

  private renderBody() {
    switch (this._step) {
      case "idle":
        return this.renderPick();
      case "upload": {
        const pct = this._total ? Math.round((this._sent / this._total) * 100) : 0;
        return html`<p>${t("restore.sending", { pct })}</p><progress max="100" value=${pct}></progress>`;
      }
      case "checking":
        return html`<p>${t("restore.checking")}</p><progress></progress>`;
      case "refused":
        return html`<div class="error-box">
            <strong>${t("restore.refused")}</strong>
            <ul>${this._problems.map((p) => html`<li>${textOf(p)}</li>`)}</ul>
          </div>
          <button @click=${this.cancel}>${t("restore.pickAnother")}</button>`;
      case "preview":
      case "restoring":
        return this._preview ? this.renderPreview(this._preview) : nothing;
      case "done":
        return html`<p class="ok">${t("restore.done")}</p>`;
    }
  }

  render() {
    return html`<div class="card">
      <h3>${t("restore.title")}</h3>
      ${this._error ? html`<div class="error-box">${this._error}</div>` : nothing}
      ${this.renderRestored()} ${this.renderBody()}
    </div>`;
  }

  static styles = [
    shared,
    css`
      h3 {
        margin-top: 0;
      }
      h4 {
        margin: 14px 0 4px;
      }
      progress {
        width: 100%;
      }
      ul {
        margin: 6px 0;
        padding-left: 20px;
      }
      ul.counts {
        list-style: none;
        padding: 0;
        display: flex;
        flex-wrap: wrap;
        gap: 4px 14px;
      }
      .notes li {
        margin: 4px 0;
      }
      code {
        word-break: break-all;
      }
      .error-box ul {
        margin-bottom: 0;
      }
      .error-box li {
        overflow-wrap: anywhere;
      }
      .check {
        display: flex;
        align-items: center;
        gap: 8px;
        margin: 6px 0;
      }
      .check input {
        width: 20px;
        height: 20px;
        flex: none;
      }
      .file input {
        position: absolute;
        width: 1px;
        height: 1px;
        opacity: 0;
      }
      .file .button {
        display: inline-block;
        font-size: 14px;
        font-weight: 500;
        border-radius: 18px;
        padding: 8px 16px;
        cursor: pointer;
        background: var(--primary-color);
        color: var(--text-primary-color, #fff);
      }
      .file input:focus-visible + .button {
        outline: 2px solid var(--primary-color);
        outline-offset: 2px;
      }
    `,
  ];
}
define("vitola-restore-card", VitolaRestoreCard);
