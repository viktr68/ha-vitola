// Pause a humidor's humidity alert (SPEC §13.2), on its card and its Climate screen: the line with
// "Resume now" while it is paused, and the sheet that asks why and for how long.
// A read-only user sees the line, without the buttons.

import { define } from "./define";
import { LitElement, html, css, nothing } from "lit";
import type { Hass, Humidor } from "./api";
import { enumLabel, errorText, fromLocalInput, t, toLocalInput } from "./format";
import {
  LONGEST_MS,
  OFFERED,
  PAUSE_REASONS,
  pauseApi,
  pauseLine,
  pauseOf,
  SHORTEST_MS,
  type LengthUnit,
  type PauseReason,
} from "./pause";
import { localInputTime } from "./profile.ts";
import { segmented } from "./segmented";
import { shared } from "./styles";

type Length = LengthUnit | "until";
const LENGTHS: readonly Length[] = ["hours", "days", "until"];

/** Whether pausing means anything here: an alert to pause, and a user who may. */
export const canPause = (h: Humidor, readOnly: boolean): boolean => Boolean(h.humidity_entity) && !readOnly;

export class VitolaPause extends LitElement {
  static properties = {
    hass: { attribute: false },
    humidor: { attribute: false },
    readOnly: { attribute: false },
    open: { attribute: false },
    _reason: { state: true },
    _unit: { state: true },
    _n: { state: true },
    _until: { state: true },
    _busy: { state: true },
    _error: { state: true },
  };
  hass!: Hass;
  humidor!: Humidor;
  readOnly = false;
  /** The sheet; whoever shows the "Pause alerts" button opens it, and hears `vitola-pause-closed`. */
  open = false;
  _reason: PauseReason = "seasoning";
  _unit: Length = "days";
  _n = "";
  _until = "";
  _busy = false;
  _error = "";
  private _edited = false;

  protected willUpdate(changed: Map<PropertyKey, unknown>) {
    if (changed.has("open") && this.open) this.fill();
  }

  /** The sheet as it opens: the running pause, or seasoning with its offered length. */
  private fill() {
    const running = pauseOf(this.humidor);
    this._error = "";
    this._edited = Boolean(running);
    this.offer(running?.reason ?? "seasoning");
    if (running) {
      this._unit = "until";
      this._until = toLocalInput(running.until);
    }
  }

  private offer(reason: PauseReason) {
    this._reason = reason;
    if (this._edited) return;
    const { n, unit } = OFFERED[reason];
    this._unit = unit;
    this._n = String(n);
    this._until = "";
  }

  private pickUnit(unit: Length) {
    const ms = this.lengthMs();
    this._edited = true;
    if (unit === "until") this._until = toLocalInput(new Date(Date.now() + (isNaN(ms) ? 86_400_000 : ms)).toISOString());
    else this._n = String(isNaN(ms) ? 1 : Math.max(1, Math.round(ms / (unit === "days" ? 86_400_000 : 3_600_000))));
    this._unit = unit;
  }

  private lengthMs(): number {
    if (this._unit === "until") return localInputTime(this._until) - Date.now();
    return parseFloat(this._n.replace(",", ".")) * (this._unit === "days" ? 86_400_000 : 3_600_000);
  }

  /** A minute's slack: a picked time has no seconds. The server checks the same. */
  private get valid(): boolean {
    const ms = this.lengthMs();
    return ms >= SHORTEST_MS - 60_000 && ms <= LONGEST_MS + 60_000;
  }

  private async run(call: () => Promise<unknown>) {
    this._busy = true;
    this._error = "";
    try {
      await call();
      this.close();
    } catch (err) {
      this._error = errorText(err);
    } finally {
      this._busy = false;
    }
  }

  private close() {
    this.open = false;
    this.dispatchEvent(new CustomEvent("vitola-pause-closed"));
  }

  private pause = () =>
    this.run(() =>
      pauseApi.pause(
        this.hass,
        this.humidor.id,
        this._reason,
        this._unit === "until" ? { until: fromLocalInput(this._until) } : { [this._unit]: parseFloat(this._n.replace(",", ".")) },
      ),
    );

  render() {
    const running = pauseOf(this.humidor);
    return html`
      ${running
        ? html`<div class="row wrap line">
            <span class="grow">${pauseLine(this.hass, running)}</span>
            ${this.readOnly
              ? nothing
              : html`<button class="link" aria-expanded=${this.open ? "true" : "false"} @click=${() => (this.open ? this.close() : (this.open = true))}>
                    ${t("pause.change")}
                  </button>
                  <button ?disabled=${this._busy} @click=${() => this.run(() => pauseApi.resume(this.hass, this.humidor.id))}>${t("pause.resume")}</button>`}
          </div>`
        : nothing}
      ${this.open && canPause(this.humidor, this.readOnly) ? this.renderSheet() : nothing}
      ${this._error ? html`<div class="error-box">${this._error}</div>` : nothing}
    `;
  }

  private renderSheet() {
    return html`<div class="sheet">
      <p class="muted">${t("pause.intro")}</p>
      <div class="label muted">${t("pause.why")}</div>
      ${segmented(PAUSE_REASONS, this._reason, (r) => r && this.offer(r), { clearable: false, label: (r) => enumLabel("pauseReason", r) })}
      <div class="label muted">${t("pause.howLong")}</div>
      ${segmented(LENGTHS, this._unit, (u) => u && this.pickUnit(u), {
        clearable: false,
        label: (u) => (u === "hours" ? t("pause.hours") : u === "days" ? t("pause.days") : t("pause.until")),
      })}
      ${this._unit === "until"
        ? html`<input
            type="datetime-local"
            aria-label=${t("pause.until")}
            .value=${this._until}
            @input=${(e: Event) => {
              this._edited = true;
              this._until = (e.target as HTMLInputElement).value;
            }}
          />`
        : html`<input
            type="number"
            inputmode="numeric"
            min="1"
            max=${this._unit === "days" ? 60 : 1440}
            aria-label=${t("pause.howLong")}
            .value=${this._n}
            @input=${(e: Event) => {
              this._edited = true;
              this._n = (e.target as HTMLInputElement).value;
            }}
          />`}
      <div class="actions">
        <button @click=${() => this.close()}>${t("common.cancel")}</button>
        <button class="primary" ?disabled=${this._busy || !this.valid} @click=${this.pause}>${t("pause.go")}</button>
      </div>
    </div>`;
  }

  static styles = [
    shared,
    css`
      .line {
        margin-top: 8px;
        font-size: 14px;
      }
      .sheet {
        margin-top: 8px;
        padding: 12px;
        border-radius: 12px;
        background: var(--secondary-background-color);
      }
      .sheet p {
        margin: 0 0 4px;
      }
      .sheet input {
        margin-top: 8px;
        max-width: 260px;
        background: var(--card-background-color);
      }
      .label {
        margin: 10px 0 4px;
      }
    `,
  ];
}
define("vitola-pause", VitolaPause);
