// The guest page as its host sees it (SPEC §13.6): start it, show its code, let a TV in, end it.

import { define } from "./define";
import { LitElement, html, css, nothing } from "lit";
import { unsafeHTML } from "lit/directives/unsafe-html.js";
import type { Hass, Index } from "./api";
import { dateTimeText, errorText, t } from "./format";
import { guestHostApi, type GuestLinks, type GuestStatus } from "./guest/host-api.ts";
import { encodeQr, qrSvg } from "./qr";
import { segmented } from "./segmented";
import { shared } from "./styles";

/** What Vitola lets the host choose (guest_menu.py); null humidors: all of them. */
export interface MenuOptions {
  humidor_ids: string[] | null;
  min_sticks: number;
  show_score: boolean;
}

export class VitolaGuestView extends LitElement {
  static properties = {
    hass: { attribute: false },
    index: { attribute: false },
    _status: { state: true },
    _links: { state: true },
    _o: { state: true },
    _hours: { state: true },
    _remote: { state: true },
    _again: { state: true },
    _short: { state: true },
    _done: { state: true },
    _copied: { state: true },
    _busy: { state: true },
    _error: { state: true },
  };
  hass!: Hass;
  index!: Index;
  _status?: GuestStatus<MenuOptions>;
  _links: GuestLinks | null = null;
  _o: MenuOptions = { humidor_ids: null, min_sticks: 1, show_score: false };
  _hours = 0;
  _remote = false;
  /** Choosing for a new page while one runs. */
  _again = false;
  _short = "";
  _done = false;
  _copied = false;
  _busy = false;
  _error = "";

  protected willUpdate(changed: Map<PropertyKey, unknown>) {
    // New data in Vitola: someone may have started or ended it elsewhere.
    if (changed.has("index") && !this._busy) void this.load();
  }

  private async load() {
    try {
      await this.take(await guestHostApi.status<MenuOptions>(this.hass));
    } catch (err) {
      this._error = errorText(err);
    }
  }

  private async take(status: GuestStatus<MenuOptions>) {
    const before = this._status?.started_at;
    if (!this._hours) this._hours = status.default_hours;
    if (status.running && status.started_at !== before) {
      this._links = await guestHostApi.links(this.hass);
      if (status.options) this._o = status.options;
      this._remote = status.remote;
      this._again = false;
      this._done = false;
    } else if (!status.running) {
      this._links = null;
      this._again = false;
    }
    this._status = status;
  }

  private async run(action: () => Promise<unknown>) {
    this._busy = true;
    this._error = "";
    try {
      await action();
    } catch (err) {
      this._error = errorText(err);
    } finally {
      this._busy = false;
    }
  }

  private start() {
    if (this._status?.running && !confirm(t("guestHost.confirmAgain"))) return;
    const remote = this._remote && this.canRemote;
    void this.run(async () => this.take(await guestHostApi.start(this.hass, this._o, this._hours, remote)));
  }

  private end() {
    if (!confirm(t("guestHost.confirmEnd"))) return;
    void this.run(async () => this.take(await guestHostApi.end<MenuOptions>(this.hass)));
  }

  private letIn = (e: Event) => {
    e.preventDefault();
    this._done = false;
    void this.run(async () => {
      await guestHostApi.letIn(this.hass, this._short.replace(/\D/g, ""));
      this._short = "";
      this._done = true;
    });
  };

  private async copy(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      this._copied = true;
      window.setTimeout(() => (this._copied = false), 2000);
    } catch {
      this._error = t("labels.copyFailed");
    }
  }

  private get canRemote(): boolean {
    return !!this._status?.remote_allowed && this._status.remote_address;
  }

  // ----- render -------------------------------------------------------------------------

  render() {
    const s = this._status;
    return html`
      ${this._error ? html`<div class="error-box" role="alert">${this._error}</div>` : nothing}
      ${!s
        ? this._error
          ? nothing
          : html`<p class="muted">${t("common.loading")}</p>`
        : s.running
          ? [this.renderRunning(s), this.renderTv(), this._again ? this.renderForm(s) : nothing]
          : this.renderForm(s)}
    `;
  }

  private renderRunning(s: GuestStatus<MenuOptions>) {
    const links = this._links;
    return html`<div class="card">
      <h2>${t("guestHost.running")}</h2>
      <p class="muted">${t("guestHost.endsAt", { time: dateTimeText(this.hass, s.ends_at) })}</p>
      ${links
        ? html`<div class="code">
            <div class="qr">${unsafeHTML(qrSvg(encodeQr(links.link), { title: t("guestHost.scan") }))}</div>
            <div class="grow">
              <p>${t("guestHost.scan")}</p>
              <code class="link-text">${links.link}</code>
              <div class="row wrap">
                <button @click=${() => this.copy(links.link)}>${this._copied ? t("labels.copied") : t("labels.copyLink")}</button>
                <a class="button" href=${links.large} target="_blank" rel="noreferrer">${t("guestHost.openLarge")}</a>
              </div>
            </div>
          </div>`
        : nothing}
      <p class="muted">${t(s.remote ? "guestHost.anywhereText" : "guestHost.wifi")}</p>
      <div class="actions">
        ${this._again ? nothing : html`<button @click=${() => (this._again = true)}>${t("guestHost.startAgain")}</button>`}
        <button class="danger" ?disabled=${this._busy} @click=${() => this.end()}>${t("guestHost.end")}</button>
      </div>
    </div>`;
  }

  private renderTv() {
    if (!this._links) return nothing;
    return html`<div class="card">
      <h3>${t("guestHost.tvTitle")}</h3>
      <p>${t("guestHost.tvText")}</p>
      <code class="link-text">${this._links.tv}</code>
      <form class="row tv" @submit=${this.letIn}>
        <input
          class="grow"
          inputmode="numeric"
          autocomplete="off"
          maxlength="9"
          aria-label=${t("guestHost.tvCode")}
          placeholder=${t("guestHost.tvCode")}
          .value=${this._short}
          @input=${(e: InputEvent) => {
            this._short = (e.target as HTMLInputElement).value;
            this._done = false;
          }}
        />
        <button class="primary" type="submit" ?disabled=${this._busy || !/\d/.test(this._short)}>${t("guestHost.letIn")}</button>
      </form>
      ${this._done ? html`<p class="ok" role="status">${t("guestHost.letInDone")}</p>` : nothing}
    </div>`;
  }

  private renderForm(s: GuestStatus<MenuOptions>) {
    const humidors = this.index.shownHumidors();
    const o = this._o;
    const picked = (id: string) => o.humidor_ids == null || o.humidor_ids.includes(id);
    const toggle = (id: string, on: boolean) => {
      const now = humidors.map((h) => h.id).filter((x) => (x === id ? on : picked(x)));
      this._o = { ...o, humidor_ids: now.length === humidors.length ? null : now };
    };
    const none = !humidors.some((h) => picked(h.id));
    return html`<div class="card">
      ${s.running ? nothing : html`<p>${t("guestHost.intro")}</p>`}
      ${humidors.length > 1
        ? html`<h3>${t("guestHost.humidors")}</h3>
            <div class="checks">
              ${humidors.map(
                (h) => html`<label class="check">
                  <input type="checkbox" .checked=${picked(h.id)} @change=${(e: Event) => toggle(h.id, (e.target as HTMLInputElement).checked)} />
                  ${h.name}
                </label>`,
              )}
            </div>`
        : nothing}
      <h3>${t("guestHost.hours")}</h3>
      ${segmented(s.hours, this._hours, (h) => h && (this._hours = h), { clearable: false, label: (hours) => t("guestHost.hoursN", { hours }) })}
      <label class="field few">
        ${t("guestHost.minSticks")}
        <input
          type="number"
          inputmode="numeric"
          min="1"
          .value=${String(o.min_sticks)}
          @change=${(e: Event) => {
            const input = e.target as HTMLInputElement;
            const n = Math.max(1, Math.min(999, parseInt(input.value, 10) || 1));
            input.value = String(n);
            this._o = { ...this._o, min_sticks: n };
          }}
        />
      </label>
      <label class="check">
        <input
          type="checkbox"
          .checked=${o.show_score}
          @change=${(e: Event) => (this._o = { ...this._o, show_score: (e.target as HTMLInputElement).checked })}
        />
        ${t("guestHost.showScore")}
      </label>
      <p class="muted">${t("guestHost.showScoreText")}</p>
      ${this.canRemote
        ? html`<h3>${t("guestHost.address")}</h3>
            ${segmented(["home", "anywhere"] as const, this._remote ? "anywhere" : "home", (x) => (this._remote = x === "anywhere"), {
              clearable: false,
              label: (x) => t(x === "home" ? "guestHost.atHome" : "guestHost.anywhere"),
            })}`
        : nothing}
      <p class="muted">${t(this.canRemote && this._remote ? "guestHost.anywhereText" : "guestHost.wifi")}</p>
      <p class="muted">${t("guestHost.offMenuHint")}</p>
      <div class="actions">
        <button class="primary" ?disabled=${this._busy || none} @click=${() => this.start()}>
          ${t(s.running ? "guestHost.startAgain" : "guestHost.start")}
        </button>
      </div>
    </div>`;
  }

  static styles = [
    shared,
    css`
      .code {
        display: flex;
        flex-wrap: wrap;
        gap: 16px;
        margin: 12px 0;
      }
      .code .grow {
        flex: 1 1 220px;
      }
      .code p {
        margin: 0 0 8px;
      }
      .qr {
        width: 200px;
        flex: none;
        border-radius: 8px;
        overflow: hidden;
        background: #fff;
      }
      .qr svg {
        display: block;
        width: 100%;
        height: auto;
      }
      .link-text {
        display: block;
        margin: 0 0 12px;
        font-size: 13px;
        overflow-wrap: anywhere;
        user-select: all;
        -webkit-user-select: all;
      }
      a.button {
        display: inline-flex;
        align-items: center;
        box-sizing: border-box;
        min-height: 36px;
        padding: 8px 16px;
        border: 1px solid var(--divider-color);
        border-radius: 18px;
        color: var(--primary-color);
        font-size: 14px;
        font-weight: 500;
        text-decoration: none;
      }
      .tv input {
        min-width: 0;
      }
      .tv button {
        flex: none;
      }
      .checks {
        display: flex;
        flex-wrap: wrap;
        gap: 4px 16px;
      }
      .check {
        display: flex;
        align-items: center;
        gap: 8px;
        min-height: 36px;
      }
      .check input {
        width: 18px;
        height: 18px;
        margin: 0;
        flex: none;
      }
      .card > h3:first-child {
        margin-top: 0;
      }
      .card > p:first-child {
        margin-top: 0;
      }
      .few {
        margin: 16px 0;
        max-width: 320px;
      }
    `,
  ];
}
define("vitola-guest-view", VitolaGuestView);
