// A live smoke (SPEC §9d): the timer, third marks, notes as you go, photos, Finish.
// The session lives on the server, so this screen can be closed and opened anywhere.

import { define } from "./define";
import { LitElement, html, css, nothing } from "lit";
import { readOnlyCard } from "./access";
import { api, THIRDS, type Hass, type Index, type Session, type Third, type ThirdName } from "./api";
import "./drink-field";
import type { VitolaDrinkField } from "./drink-field";
import { cigarName, enumLabel, errorText, fromLocalInput, t, toLocalInput } from "./format";
import { navigate } from "./nav";
import "./photos";
import { segmented } from "./segmented";
import { shared } from "./styles";
import { thirdFields, thirdStyles, thirdTitle } from "./third-fields";

const SETTINGS = ["indoor", "outdoor", "covered_outdoor"] as const;
const SAVE_DELAY = 800;

const pad = (n: number) => String(n).padStart(2, "0");

/** 0:07:12 */
export function clockText(ms: number): string {
  const s = Math.max(0, Math.floor(ms / 1000));
  return `${Math.floor(s / 3600)}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}`;
}

/** "7 min", "1 h 12 min" */
export function elapsedText(ms: number): string {
  const m = Math.max(0, Math.floor(ms / 60_000));
  return m < 60 ? t("smoke.elapsedMin", { minutes: m }) : t("smoke.elapsedHours", { hours: Math.floor(m / 60), minutes: pad(m % 60) });
}

/** The third being smoked now. */
export function currentThird(s: Session): ThirdName {
  if (s.thirds_at.final) return "final";
  if (s.thirds_at.second) return "second";
  return "first";
}

export class VitolaSmokeView extends LitElement {
  static properties = {
    hass: { attribute: false },
    index: { attribute: false },
    sessionId: { attribute: false },
    _tab: { state: true },
    _thirds: { state: true },
    _editing: { state: true },
    _busy: { state: true },
    _error: { state: true },
  };
  hass!: Hass;
  index!: Index;
  sessionId!: string;
  _tab: ThirdName = "first";
  /** The thirds as typed here; sent to the server shortly after each change. */
  _thirds: Record<ThirdName, Third> | null = null;
  _editing = false;
  _busy = false;
  _error = "";

  private _tick?: number;
  private _saveTimer?: number;
  private _dirty = false;
  /** The server version the local thirds were last taken from. */
  private _syncedAt = "";

  connectedCallback() {
    super.connectedCallback();
    this._tick = window.setInterval(() => this.requestUpdate(), 1000);
    const s = this.session;
    if (s) this._tab = currentThird(s);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    window.clearInterval(this._tick);
    if (this._dirty) void this.saveThirds();
  }

  private get session(): Session | undefined {
    return this.index.data.sessions.find((s) => s.id === this.sessionId);
  }

  protected willUpdate() {
    // Take the server's thirds (e.g. typed on another device) unless ours are waiting to be sent.
    const s = this.session;
    if (s && !this._dirty && s.updated_at !== this._syncedAt) {
      this._thirds = structuredClone(s.thirds);
      this._syncedAt = s.updated_at;
    }
  }

  private async run(fn: () => Promise<unknown>) {
    this._busy = true;
    this._error = "";
    try {
      await fn();
    } catch (err) {
      this._error = errorText(err);
    } finally {
      this._busy = false;
    }
  }

  // ----- thirds ------------------------------------------------------------

  private changeThird(name: ThirdName, change: Partial<Third>) {
    if (!this._thirds) return;
    this._thirds = { ...this._thirds, [name]: { ...this._thirds[name], ...change } };
    this._dirty = true;
    window.clearTimeout(this._saveTimer);
    this._saveTimer = window.setTimeout(() => this.saveThirds(), SAVE_DELAY);
  }

  private async saveThirds() {
    window.clearTimeout(this._saveTimer);
    if (!this._dirty || !this._thirds) return;
    const thirds = this._thirds;
    this._dirty = false;
    try {
      const saved = await api.smokeUpdate(this.hass, this.sessionId, { thirds });
      this._syncedAt = saved.updated_at;
    } catch (err) {
      this._dirty = true;
      this._error = errorText(err);
    }
  }

  // ----- actions ------------------------------------------------------------

  private mark(third: "second" | "final") {
    const finished: ThirdName = third === "second" ? "first" : "second";
    this.run(async () => {
      await this.saveThirds();
      await api.smokeMark(this.hass, this.sessionId, third);
      // Open the third just finished, for its flavors and notes.
      this._tab = finished;
    });
  }

  private finish = async () => {
    // A new drink's kind is asked before its smoke is saved (SPEC §13.3).
    if (!((await this.renderRoot.querySelector<VitolaDrinkField>("vitola-drink-field")?.settle()) ?? true)) return;
    return this.run(async () => {
      await this.saveThirds();
      const review = await api.smokeFinish(this.hass, this.sessionId);
      // The review exists now; the form fills in the rest.
      navigate(this, { view: "review-form", id: review.id }, true);
    });
  };

  /** Without `run`: a busy Finish button would miss the tap that ended the typing. */
  private async saveDrink(pairing_drink: string) {
    try {
      await api.smokeUpdate(this.hass, this.sessionId, { pairing_drink: pairing_drink.trim() });
    } catch (err) {
      this._error = errorText(err);
    }
  }

  private cancel = () => {
    const s = this.session;
    if (!confirm(s?.from_stock ? t("smoke.confirmCancelStock") : t("smoke.confirmCancel"))) return;
    this.run(async () => {
      window.clearTimeout(this._saveTimer);
      this._dirty = false;
      await api.smokeCancel(this.hass, this.sessionId);
      navigate(this, { view: "humidors" }, true);
    });
  };

  private saveSession(values: Record<string, unknown>) {
    this.run(() => api.smokeUpdate(this.hass, this.sessionId, values));
  }

  // ----- render ---------------------------------------------------------------

  render() {
    const s = this.session;
    if (!s) {
      return html`<div class="card">
        <h2>${t("smoke.overTitle")}</h2>
        <p class="muted">${t("smoke.overText")}</p>
        <button class="primary" @click=${() => navigate(this, { view: "journal" }, true)}>${t("smoke.toJournal")}</button>
      </div>`;
    }
    // A read-only viewer (SPEC §3a) acts only on their own smoke, or one started without a user.
    if (this.index.readOnly && s.smoked_by != null && s.smoked_by !== this.hass.user?.id) return readOnlyCard();
    const started = new Date(s.started_at).getTime();
    const now = Date.now();
    const place = s.place_id ? this.index.places.get(s.place_id) : undefined;
    const current = currentThird(s);
    const time = (iso: string | null) =>
      iso ? new Date(iso).toLocaleTimeString(this.hass.locale?.language || this.hass.language, { hour: "numeric", minute: "2-digit" }) : "";
    const limitHours = Math.round(this.index.data.session_limit_min / 60);

    return html`
      <div class="card live">
        <div class="clock" role="timer" aria-label=${t("smoke.clockLabel")}>${clockText(now - started)}</div>
        <div class="now">${thirdTitle(current)}</div>
        <div class="muted">
          ${t("smoke.lit", { time: time(s.started_at) })}${place ? html` · ${place.name}` : nothing}${s.setting && s.setting !== place?.setting ? html` · ${enumLabel("setting", s.setting).toLowerCase()}` : nothing}
          <button class="link" @click=${() => (this._editing = !this._editing)}>${this._editing ? t("common.done") : t("smoke.change")}</button>
        </div>
        ${this._editing ? this.renderEdit(s) : nothing}
        <div class="marks">
          ${(["second", "final"] as const).map((third) =>
            s.thirds_at[third]
              ? html`<button class="mark done" disabled>✓ ${enumLabel("third", third)} · ${time(s.thirds_at[third])}</button>`
              : html`<button class="mark" ?disabled=${this._busy} @click=${() => this.mark(third)}>${thirdTitle(third)}</button>`,
          )}
        </div>
      </div>

      ${this._error ? html`<div class="error-box">${this._error}</div>` : nothing}

      <div class="actions finish">
        <button class="primary big" ?disabled=${this._busy} @click=${this.finish}>${t("smoke.finish")}</button>
      </div>

      ${this._thirds
        ? html`<div class="card">
            <h3>${t("smoke.notesAsYouGo")}</h3>
            <div class="tabs" role="tablist">
              ${THIRDS.map(
                (third) => html`<button role="tab" aria-selected=${this._tab === third ? "true" : "false"} @click=${() => (this._tab = third)}>
                  ${enumLabel("third", third)}${this._thirds![third].flavors.length ? html` <span class="chip">${this._thirds![third].flavors.length}</span>` : nothing}
                </button>`,
              )}
            </div>
            ${thirdFields(this.index, this._thirds[this._tab], (change) => this.changeThird(this._tab, change))}
          </div>`
        : nothing}

      <div class="card drink">
        <vitola-drink-field
          .hass=${this.hass}
          .index=${this.index}
          .value=${s.pairing_drink ?? ""}
          .cigarId=${s.cigar_id}
          @drink-settled=${(e: CustomEvent<string>) => this.saveDrink(e.detail)}
        ></vitola-drink-field>
      </div>

      <div class="card">
        <h3>${t("smoke.photos")}</h3>
        <vitola-photos
          .hass=${this.hass}
          .photoIds=${s.photo_ids}
          kind="smoke"
          editable
          @photos-changed=${(e: CustomEvent<string[]>) => this.saveSession({ photo_ids: e.detail })}
        ></vitola-photos>
      </div>

      <p class="muted small">${t("smoke.footnote", { hours: limitHours })}</p>
      <div class="actions">
        <button class="danger" ?disabled=${this._busy} @click=${this.cancel}>${t("smoke.cancelSmoke")}</button>
      </div>
    `;
  }

  private renderEdit(s: Session) {
    return html`<div class="edit">
      <div class="fields">
        <label class="field">
          ${t("smoke.litAt")}
          <input
            type="datetime-local"
            .value=${toLocalInput(s.started_at)}
            @change=${(e: Event) => {
              const raw = (e.target as HTMLInputElement).value;
              if (raw) this.saveSession({ started_at: fromLocalInput(raw) });
            }}
          />
        </label>
        <label class="field">
          ${t("smoke.place")}
          <select @change=${(e: Event) => this.saveSession({ place_id: (e.target as HTMLSelectElement).value || null })}>
            <option value="" ?selected=${!s.place_id}>${t("common.notSet")}</option>
            ${this.index.data.places.map((p) => html`<option value=${p.id} ?selected=${p.id === s.place_id}>${p.name}</option>`)}
          </select>
        </label>
      </div>
      ${segmented(SETTINGS, s.setting as (typeof SETTINGS)[number] | null, (x) => this.saveSession({ setting: x }), { label: (x) => enumLabel("setting", x) })}
    </div>`;
  }

  static styles = [
    shared,
    thirdStyles,
    css`
      .live {
        text-align: center;
      }
      .clock {
        font-size: 56px;
        font-weight: 300;
        font-variant-numeric: tabular-nums;
        line-height: 1.1;
        margin: 8px 0 4px;
      }
      .now {
        font-size: 17px;
        margin-bottom: 4px;
      }
      .edit {
        text-align: left;
        margin-top: 12px;
      }
      .marks {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 8px;
        margin-top: 16px;
      }
      .mark {
        min-height: 56px;
        border-radius: 14px;
        font-size: 15px;
      }
      .mark.done {
        opacity: 1;
        color: var(--secondary-text-color);
        font-weight: 400;
      }
      .finish {
        margin: 0 0 12px;
      }
      .big {
        width: 100%;
        min-height: 56px;
        border-radius: 16px;
        font-size: 17px;
      }
      .small {
        font-size: 13px;
        margin: 4px 4px 0;
      }
    `,
  ];
}
define("vitola-smoke-view", VitolaSmokeView);

/** The smokes going, at the top of every screen; tap one to open it. */
export class VitolaSmokeBar extends LitElement {
  static properties = {
    hass: { attribute: false },
    index: { attribute: false },
    sessions: { attribute: false },
  };
  hass!: Hass;
  index!: Index;
  sessions: Session[] = [];
  private _tick?: number;

  connectedCallback() {
    super.connectedCallback();
    this._tick = window.setInterval(() => this.requestUpdate(), 15_000);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    window.clearInterval(this._tick);
  }

  render() {
    return this.sessions.map(
      (s) => html`<button class="bar" @click=${() => navigate(this, { view: "smoke", id: s.id })}>
        <span class="dot" aria-hidden="true"></span>
        <span class="grow name">${cigarName(this.index.cigars.get(s.cigar_id))}</span>
        <span class="time">${thirdTitle(currentThird(s))} · ${elapsedText(Date.now() - new Date(s.started_at).getTime())}</span>
      </button>`,
    );
  }

  static styles = [
    shared,
    css`
      .bar {
        display: flex;
        align-items: center;
        gap: 10px;
        width: 100%;
        min-height: 48px;
        margin-bottom: 12px;
        padding: 8px 14px;
        border-radius: 12px;
        border: none;
        background: var(--primary-color);
        color: var(--text-primary-color, #fff);
        text-align: left;
      }
      .name {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .time {
        font-weight: 400;
        white-space: nowrap;
        font-variant-numeric: tabular-nums;
      }
      .dot {
        width: 10px;
        height: 10px;
        border-radius: 50%;
        background: currentColor;
        animation: glow 2s ease-in-out infinite;
      }
      @keyframes glow {
        50% {
          opacity: 0.3;
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .dot {
          animation: none;
        }
      }
    `,
  ];
}
define("vitola-smoke-bar", VitolaSmokeBar);
