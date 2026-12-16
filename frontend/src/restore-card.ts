// Settings → Export: "Restore from a Vitola zip" (SPEC §8a). Only into an empty Vitola; nothing is written
// until the preview has been checked and Restore pressed.

import { define } from "./define";
import { LitElement, html, css, nothing } from "lit";
import { api, type Hass, type Index } from "./api";
import { dateTimeText, errorText } from "./format";
import { restoreApi, type RestorePreview, type RestoreStatus } from "./restore-api";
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
  _problems: string[] = [];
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
    const made = r.exported_at ? ` from an export made ${dateTimeText(this.hass, r.exported_at)}` : "";
    const by = r.vitola_version ? ` by Vitola ${r.vitola_version}` : "";
    return html`<p class="muted">Restored ${dateTimeText(this.hass, r.restored_at)}${made}${by}.</p>`;
  }

  private renderPick() {
    const s = this._status;
    if (!s) return nothing;
    if (!s.available) {
      return html`<p class="muted">
        Restore only goes into an empty Vitola, so nothing here is overwritten. This one has
        ${s.reasons.join(", ")}. On a new Home Assistant it is empty until you add something; to start over, delete
        those first.
      </p>`;
    }
    return html`
      <p class="muted">
        Bring back a zip made by Export: moving to a new Home Assistant, or starting over. You see what's in it before
        anything is saved, and then everything goes in at once, or nothing.
      </p>
      <label class="file">
        <input type="file" accept=".zip,application/zip" @change=${this.pick} />
        <span class="button">Pick the zip</span>
      </label>
    `;
  }

  private renderPreview(p: RestorePreview) {
    const notes: unknown[] = [];
    if (p.migrated) notes.push(html`<li>Made by an older Vitola (schema ${p.schema_version}); it is brought up to date on the way in.</li>`);
    if (p.smokes_closed)
      notes.push(html`<li>${p.smokes_closed} smoke${p.smokes_closed > 1 ? "s" : ""} still going when the zip was made
        will be saved as ${p.smokes_closed > 1 ? "reviews" : "a review"}, closed the way Vitola closes one left
        running.</li>`);
    if (p.photos_dropped)
      notes.push(html`<li>${p.photos_dropped} photo${p.photos_dropped > 1 ? "s aren't" : " isn't"} in the zip (an export
        without photos?), so ${p.photos_dropped > 1 ? "they are" : "it is"} left out.</li>`);
    if (p.thumbnails_made) notes.push(html`<li>${p.thumbnails_made} missing thumbnail${p.thumbnails_made > 1 ? "s" : ""} will be made again.</li>`);
    if (p.files_ignored) notes.push(html`<li>${p.files_ignored} file${p.files_ignored > 1 ? "s" : ""} in the zip belong to nothing and are skipped.</li>`);
    if (p.photos_attached)
      notes.push(html`<li>${p.photos_attached} receipt or box photo${p.photos_attached > 1 ? "s" : ""} that an older
        Vitola left loose will be kept with ${p.photos_attached > 1 ? "their purchases" : "its purchase"}.</li>`);
    for (const link of p.links_cleared) notes.push(html`<li>${link} is cleared.</li>`);
    for (const link of p.settings_links_gone)
      notes.push(html`<li>${link}: the link is kept and shows as gone until you link the tag again.</li>`);
    return html`
      <p>
        ${p.exported_at ? html`Exported ${dateTimeText(this.hass, p.exported_at)}` : "An export"}${p.vitola_version
          ? html` by Vitola ${p.vitola_version}`
          : nothing}.
      </p>
      <ul class="counts">
        ${p.count_text.map((text) => html`<li>${text}</li>`)}
        <li>${p.sticks} sticks in stock</li>
        ${p.settings_changed ? html`<li>your settings</li>` : nothing}
      </ul>
      ${notes.length ? html`<ul class="notes">${notes}</ul>` : nothing}
      ${p.entities_not_found.length
        ? html`<h4>Not found here, check them</h4>
            <p class="muted">These sensors and entities are kept as they were, but this Home Assistant has none by that
              name. Pick the right ones afterwards.</p>
            <ul class="notes">
              ${p.entities_not_found.map((e) => html`<li>${e.where}: <code>${e.entity_id}</code></li>`)}
            </ul>`
        : nothing}
      ${p.unknown_users.length
        ? html`<h4>People from the other Home Assistant</h4>
            <p class="muted">Reviews and records made by users who aren't on this Home Assistant show as by an unknown
              person. Tick the ones that were you to make them yours.</p>
            ${p.unknown_users.map(
              (u, i) => html`<label class="check">
                <input type="checkbox" .checked=${!!this._mine[u.user_id]}
                  @change=${(e: Event) => (this._mine = { ...this._mine, [u.user_id]: (e.target as HTMLInputElement).checked })} />
                ${p.unknown_users.length > 1 ? `Person ${i + 1}` : "The person"} with ${u.records} record${u.records > 1 ? "s" : ""}
                was me${this.hass.user ? ` (${this.hass.user.name})` : ""}
              </label>`,
            )}`
        : nothing}
      <p class="muted">Nothing is saved until you press Restore. There's no undo: to go back, start over with an empty Vitola.</p>
      <div class="row wrap">
        <button class="primary" ?disabled=${this._step === "restoring"} @click=${this.restore}>
          ${this._step === "restoring" ? "Restoring…" : "Restore"}
        </button>
        <button ?disabled=${this._step === "restoring"} @click=${this.cancel}>Cancel</button>
      </div>
    `;
  }

  private renderBody() {
    switch (this._step) {
      case "idle":
        return this.renderPick();
      case "upload": {
        const pct = this._total ? Math.round((this._sent / this._total) * 100) : 0;
        return html`<p>Sending the zip… ${pct}%</p><progress max="100" value=${pct}></progress>`;
      }
      case "checking":
        return html`<p>Checking every record and photo…</p><progress></progress>`;
      case "refused":
        return html`<div class="error-box">
            <strong>This zip can't be restored. Nothing was saved.</strong>
            <ul>${this._problems.map((p) => html`<li>${p}</li>`)}</ul>
          </div>
          <button @click=${this.cancel}>Pick another zip</button>`;
      case "preview":
      case "restoring":
        return this._preview ? this.renderPreview(this._preview) : nothing;
      case "done":
        return html`<p class="ok">Restored. Everything from the zip is in Vitola now.</p>`;
    }
  }

  render() {
    return html`<div class="card">
      <h3>Restore from a Vitola zip</h3>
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
