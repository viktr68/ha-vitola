// Scan band (SPEC §8): photograph a band, Home Assistant's AI Task reads it,
// and the new-cigar fields get suggestions. Nothing here saves anything.
//
// Events: `band-photo` (detail: photo id, sent as soon as the upload is done,
// also when reading fails), `band-scanned` (detail: BandScanResult) and
// `use-cigar` (detail: cigar id; bubbles out of the cigar fields to the form).

import { define } from "./define";
import { LitElement, html, css, nothing } from "lit";
import { api, type BandScanResult, type BandScanStatus, type Hass } from "./api";
import { errorText } from "./format";
import { prepare } from "./photos";
import { shared } from "./styles";

const NOTICE_SEEN = "vitola-band-scan-notice-seen";
/** The server gives up after 45 s; this only guards against a dropped connection. */
const CLIENT_TIMEOUT = 60_000;

function noticeSeen(): boolean {
  try {
    return localStorage.getItem(NOTICE_SEEN) === "1";
  } catch {
    return false;
  }
}

export class VitolaBandScan extends LitElement {
  static properties = {
    hass: { attribute: false },
    _status: { state: true },
    _step: { state: true },
    _error: { state: true },
    _result: { state: true },
  };
  hass!: Hass;
  _status?: BandScanStatus;
  /** idle | notice (first use) | uploading | reading */
  _step: "idle" | "notice" | "uploading" | "reading" = "idle";
  _error = "";
  _result?: BandScanResult;

  connectedCallback() {
    super.connectedCallback();
    api
      .bandScanStatus(this.hass)
      .then((s) => (this._status = s))
      .catch(() => (this._status = undefined));
  }

  private get entityName(): string {
    const s = this._status;
    return s?.entities.find((e) => e.entity_id === s.entity_id)?.name || s?.entity_id || "your AI Task entity";
  }

  private send(type: string, detail: unknown, bubbles = false) {
    this.dispatchEvent(new CustomEvent(type, { detail, bubbles, composed: bubbles }));
  }

  private picked = async (e: Event) => {
    const input = e.target as HTMLInputElement;
    const file = input.files?.[0];
    input.value = "";
    if (!file) return;
    try {
      localStorage.setItem(NOTICE_SEEN, "1");
    } catch {
      /* private mode: the notice shows again next time */
    }
    this._error = "";
    this._result = undefined;
    this._step = "uploading";
    let photoId: string;
    try {
      photoId = (await api.upload(this.hass, await prepare(file), "band", file.name)).id;
    } catch (err) {
      this._error = `Couldn't upload the photo: ${errorText(err)}`;
      this._step = "idle";
      return;
    }
    // The photo is the band photo whatever the scan says.
    this.send("band-photo", photoId);
    this._step = "reading";
    try {
      const result = await Promise.race([
        api.scanBand(this.hass, photoId),
        new Promise<never>((_, reject) =>
          setTimeout(() => reject(new Error("Couldn't read the band: no answer in time.")), CLIENT_TIMEOUT),
        ),
      ]);
      this._result = result;
      this.send("band-scanned", result);
    } catch (err) {
      const text = errorText(err);
      this._error = text.startsWith("Couldn't read the band") ? text : `Couldn't read the band: ${text}`;
    } finally {
      this._step = "idle";
    }
  };

  private picker(text: string, primary = false) {
    return html`<label class="button ${primary ? "primary" : ""}">
      <input type="file" accept="image/*" @change=${this.picked} />
      ${text}
    </label>`;
  }

  render() {
    if (!this._status?.available) return nothing;
    const busy = this._step === "uploading" || this._step === "reading";
    return html`<div class="scan">
      ${this._step === "notice"
        ? html`<div class="notice">
            <p>
              Scan band sends this band photo to ${this.entityName}, the AI service set up in Home Assistant. It may be
              a cloud service. Vitola itself sends it nowhere else, and fills in suggestions you can change before
              saving.
            </p>
            <div class="row">
              ${this.picker("Take or pick a photo", true)}
              <button class="link" @click=${() => (this._step = "idle")}>Not now</button>
            </div>
          </div>`
        : busy
          ? html`<div class="progress" role="status">
              <span class="spinner"></span>
              ${this._step === "uploading" ? "Uploading the photo…" : "Reading the band…"}
            </div>`
          : noticeSeen()
            ? html`<div class="row">${this.picker("Scan band")}<span class="muted">Fills in what the band shows</span></div>`
            : html`<div class="row">
                <button @click=${() => (this._step = "notice")}>Scan band</button>
                <span class="muted">Fills in what the band shows</span>
              </div>`}
      ${this._error
        ? html`<div class="error-box">${this._error} The form is as it was; the photo is kept as the band photo.</div>`
        : nothing}
      ${this._result && !busy ? this.renderResult(this._result) : nothing}
    </div>`;
  }

  private renderResult(result: BandScanResult) {
    const filled = Object.keys(result.suggestions).length;
    return html`<div class="result">
      ${result.matches.length
        ? html`<p>Already in your collection:</p>
            ${result.matches.map(
              (m) => html`<div class="row match">
                <span class="grow">${m.label}${m.exact ? "" : html` <span class="muted">(close match)</span>`}</span>
                <button @click=${() => this.send("use-cigar", m.cigar_id, true)}>Use this cigar</button>
              </div>`,
            )}
            <p class="muted">Or keep filling in a new cigar below.</p>`
        : nothing}
      ${filled
        ? html`<p class="muted">Fields marked “from scan” are suggestions. Check them before saving.</p>`
        : nothing}
    </div>`;
  }

  static styles = [
    shared,
    css`
      .scan {
        margin-bottom: 12px;
      }
      .row {
        display: flex;
        align-items: center;
        gap: 12px;
        flex-wrap: wrap;
      }
      label.button {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-height: 40px;
        padding: 0 16px;
        border-radius: 8px;
        border: 1px solid var(--primary-color);
        color: var(--primary-color);
        cursor: pointer;
        font: inherit;
      }
      label.button.primary {
        background: var(--primary-color);
        color: var(--text-primary-color, #fff);
      }
      label.button input {
        display: none;
      }
      .notice,
      .result {
        border: 1px solid var(--divider-color);
        border-radius: 8px;
        padding: 12px;
        margin-top: 8px;
      }
      .notice p,
      .result p {
        margin: 0 0 8px;
      }
      .match {
        padding: 4px 0;
      }
      .progress {
        display: flex;
        align-items: center;
        gap: 10px;
        min-height: 40px;
      }
      .spinner {
        width: 18px;
        height: 18px;
        border: 2px solid var(--divider-color);
        border-top-color: var(--primary-color);
        border-radius: 50%;
        animation: spin 0.8s linear infinite;
      }
      @keyframes spin {
        to {
          transform: rotate(360deg);
        }
      }
      .error-box {
        margin-top: 8px;
      }
    `,
  ];
}
define("vitola-band-scan", VitolaBandScan);
