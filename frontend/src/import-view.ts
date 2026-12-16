// Import from My Humidor (SPEC §8a): pick the backup files, check the preview, import.
// Nothing is written until Import is pressed; existing records only get empty fields filled.

import { define } from "./define";
import { LitElement, html, css, nothing } from "lit";
import { api, type Hass, type ImportChoices, type ImportEntry, type ImportPreview, type Index } from "./api";
import { SHAPES } from "./cigar-fields";
import { goalText } from "./aging";
import { cigarName, dateText, errorText, label, lengthText, money } from "./format";
import { navigate } from "./nav";
import { shared } from "./styles";

type Cigar = ImportPreview["cigars"][number];
type CigarChoice = { cigarId: string | null; brand: string; line: string; vitolaName: string; shape: string | null };
type BoxChoice = { humidorId: string | null; shelf: string | null };

/** YYYY-MM-DD of a moment in HA's time zone. */
function localDate(hass: Hass, iso: string): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: hass.config.time_zone }).format(new Date(iso));
}

export class VitolaImportView extends LitElement {
  static properties = {
    hass: { attribute: false },
    index: { attribute: false },
    _step: { state: true },
    _error: { state: true },
    _sent: { state: true },
    _total: { state: true },
    _preview: { state: true },
    _cigars: { state: true },
    _boxes: { state: true },
    _ticks: { state: true },
    _currency: { state: true },
    _result: { state: true },
  };
  hass!: Hass;
  index!: Index;
  _step: "pick" | "upload" | "preview" | "saving" | "done" = "pick";
  _error = "";
  _sent = 0;
  _total = 0;
  _preview?: ImportPreview;
  _cigars: Record<string, CigarChoice> = {};
  _boxes: Record<string, BoxChoice> = {};
  _ticks: Record<string, boolean> = {};
  _currency = "";
  _result?: ImportEntry;
  private _session?: string;

  disconnectedCallback() {
    super.disconnectedCallback();
    // Left before importing: throw the uploaded files away.
    if (this._session && this._step !== "done") api.importCancel(this.hass, this._session).catch(() => undefined);
  }

  private async pick(e: Event) {
    const input = e.target as HTMLInputElement;
    const files = [...(input.files ?? [])];
    input.value = "";
    if (!files.length) return;
    this._error = "";
    this._step = "upload";
    this._total = files.reduce((n, f) => n + f.size, 0);
    this._sent = 0;
    try {
      if (this._session) await api.importCancel(this.hass, this._session).catch(() => undefined);
      this._session = (await api.importStart(this.hass)).session;
      let done = 0;
      for (const file of files) {
        await api.importFile(this.hass, this._session, file, (sent) => (this._sent = done + sent));
        done += file.size;
      }
      this.start(await api.importPreview(this.hass, this._session));
    } catch (err) {
      this._error = errorText(err);
      this._step = "pick";
    }
  }

  private start(preview: ImportPreview) {
    this._preview = preview;
    this._currency = this.index.data.currency;
    this._cigars = Object.fromEntries(
      preview.cigars.map((c) => [
        c.key,
        { cigarId: c.match, brand: c.brand, line: c.line, vitolaName: c.vitola_name, shape: c.shape },
      ]),
    );
    this._boxes = Object.fromEntries(preview.boxes.map((b) => [b.key, { humidorId: b.match, shelf: null }]));
    this._ticks = {};
    this._step = "preview";
  }

  // ----- duplicates: a row that looks already in Vitola starts unticked ---------------

  private stockReason(row: ImportPreview["stock"][number]): string {
    if (row.quantity < 1) return "None left";
    const id = this._cigars[row.cigar]?.cigarId;
    if (id && this.index.stock(id) > 0) return `${cigarName(this.index.cigars.get(id))} already has sticks in Vitola`;
    return "";
  }

  private smokeReason(row: ImportPreview["smokes"][number]): string {
    const id = this._cigars[row.cigar]?.cigarId;
    if (!id || !row.smoked_at) return "";
    const day = localDate(this.hass, row.smoked_at);
    const same = this.index.reviewsOf(id).some((r) => r.started_at && localDate(this.hass, r.started_at) === day);
    return same ? "A review of this cigar on the same day is already in Vitola" : "";
  }

  private ticked(key: string, reason: string, disabled = false): boolean {
    if (disabled) return false;
    return this._ticks[key] ?? !reason;
  }

  private get chosen() {
    const p = this._preview!;
    const stock = p.stock.filter((r) => this.ticked(r.key, this.stockReason(r), r.quantity < 1));
    const smokes = p.smokes.filter((r) => this.ticked(r.key, this.smokeReason(r)));
    const cigarKeys = new Set([...stock.map((r) => r.cigar), ...smokes.map((r) => r.cigar)]);
    const boxKeys = new Set(stock.map((r) => r.box ?? ""));
    return { stock, smokes, cigarKeys, boxKeys };
  }

  // ----- what would be filled on existing records ----------------------------------

  private cigarFills(c: Cigar, cigarId: string): string[] {
    const cigar = this.index.cigars.get(cigarId);
    if (!cigar) return [];
    const out: string[] = [];
    if (!cigar.shape && c.shape && c.shape !== "other") out.push(`shape ${label(c.shape)}`);
    if (!cigar.vitola_name && c.vitola_name) out.push(`vitola name ${c.vitola_name}`);
    if (cigar.length_mm == null && c.length_mm) out.push(`length ${lengthText(this.hass, c.length_mm)}`);
    if (cigar.ring_gauge == null && c.ring_gauge) out.push(`ring ${c.ring_gauge}`);
    if (!cigar.strength && c.strength) out.push(`strength ${label(c.strength)}`);
    if (!cigar.photo_ids.length && !cigar.band_photo_id && c.has_photo) out.push("a photo");
    return out;
  }

  // ----- import -----------------------------------------------------------------------

  private async commit() {
    const { stock, smokes, cigarKeys, boxKeys } = this.chosen;
    const choices: ImportChoices = {
      currency: this._currency || null,
      boxes: Object.fromEntries(
        [...boxKeys].map((k) => [k, { humidor_id: this._boxes[k]?.humidorId ?? null, shelf: this._boxes[k]?.shelf ?? null }]),
      ),
      cigars: Object.fromEntries(
        [...cigarKeys].map((k) => {
          const c = this._cigars[k];
          return [
            k,
            c.cigarId
              ? { cigar_id: c.cigarId }
              : { brand: c.brand.trim(), line: c.line.trim(), vitola_name: c.vitolaName.trim(), shape: c.shape },
          ];
        }),
      ),
      stock: stock.map((r) => r.key),
      smokes: smokes.map((r) => r.key),
    };
    this._error = "";
    this._step = "saving";
    try {
      this._result = await api.importCommit(this.hass, this._session!, choices);
      this._step = "done";
    } catch (err) {
      this._error = errorText(err);
      this._step = "preview";
    }
  }

  private async undo() {
    if (!this._result) return;
    this._error = "";
    try {
      await api.importUndo(this.hass, this._result.id);
      navigate(this, { view: "settings" }, true);
    } catch (err) {
      this._error = errorText(err);
    }
  }

  // ----- screens ------------------------------------------------------------------------

  render() {
    const error = this._error ? html`<div class="error-box">${this._error}</div>` : nothing;
    switch (this._step) {
      case "pick":
        return html`${error}${this.renderPick()}`;
      case "upload": {
        const pct = this._total ? Math.round((this._sent / this._total) * 100) : 0;
        return html`<div class="card"><p>Sending the backup… ${pct}%</p><progress max="100" value=${pct}></progress></div>`;
      }
      case "preview":
      case "saving":
        return html`${error}${this.renderPreview()}`;
      case "done":
        return html`${error}${this.renderDone()}`;
    }
  }

  private renderPick() {
    return html`<div class="card">
      <h3>Pick the backup</h3>
      <p>
        In My Humidor, make a backup with photos and save it to Files. Then pick
        <strong>all</strong> its files here: the metadata file and every chunk file
        (<code>humidor-backup-…json</code>), or a zip of them.
      </p>
      <p class="muted">
        Nothing is saved until you check the preview and press Import. Cigars, reviews and humidors already in
        Vitola are never overwritten: only fields that are empty get filled in.
      </p>
      <label class="pick">
        <input type="file" multiple accept=".json,.zip,application/json,application/zip" @change=${this.pick} />
        <span class="button primary">Choose files</span>
      </label>
    </div>`;
  }

  private renderPreview() {
    const p = this._preview!;
    const { stock, smokes, cigarKeys, boxKeys } = this.chosen;
    const newCigars = [...cigarKeys].filter((k) => !this._cigars[k].cigarId).length;
    const sticks = stock.reduce((n, r) => n + r.quantity, 0);
    const missingBrand = [...cigarKeys].some((k) => !this._cigars[k].cigarId && !this._cigars[k].brand.trim());
    const saving = this._step === "saving";
    const humidors = this.index.data.humidors.filter((h) => !h.archived);
    const cigars = [...this.index.cigars.values()].sort((a, b) => cigarName(a).localeCompare(cigarName(b)));

    return html`
      ${boxKeys.size
        ? html`<div class="card">
            <h3>Humidors</h3>
            <p class="muted">Each My Humidor box is its own humidor. Send it to a new one or to one you already have.</p>
            ${p.boxes
              .filter((b) => boxKeys.has(b.key))
              .map((b) => {
                const choice = this._boxes[b.key];
                const target = choice.humidorId ? this.index.humidors.get(choice.humidorId) : undefined;
                return html`<div class="item">
                  <div class="row"><strong class="grow">${b.name}</strong><span class="muted">${b.size ? `${b.size} sticks` : ""}</span></div>
                  <div class="fields">
                    <label class="field">
                      Goes to
                      <select @change=${(e: Event) => this.setBox(b.key, { humidorId: (e.target as HTMLSelectElement).value || null, shelf: null })}>
                        <option value="" ?selected=${!choice.humidorId}>New humidor “${b.name}”</option>
                        ${humidors.map((h) => html`<option value=${h.id} ?selected=${h.id === choice.humidorId}>${h.name}</option>`)}
                      </select>
                    </label>
                    ${target?.shelves.length
                      ? html`<label class="field">
                          Shelf
                          <select @change=${(e: Event) => this.setBox(b.key, { ...choice, shelf: (e.target as HTMLSelectElement).value || null })}>
                            <option value="" ?selected=${!choice.shelf}>No shelf</option>
                            ${target.shelves.map((s) => html`<option value=${s} ?selected=${s === choice.shelf}>${s}</option>`)}
                          </select>
                        </label>`
                      : nothing}
                  </div>
                  ${target && target.capacity == null && b.size
                    ? html`<p class="muted fill">Fills in: capacity ${b.size}</p>`
                    : nothing}
                </div>`;
              })}
          </div>`
        : nothing}

      <div class="card">
        <h3>Cigars</h3>
        <p class="muted">My Humidor keeps the name as one text. Check the brand and line, or pick the cigar if it is already in Vitola.</p>
        ${p.cigars
          .filter((c) => cigarKeys.has(c.key))
          .map((c) => {
            const choice = this._cigars[c.key];
            const fills = choice.cigarId ? this.cigarFills(c, choice.cigarId) : [];
            return html`<div class="item">
              <div class="row"><strong class="grow">${c.name}</strong></div>
              <div class="fields">
                <label class="field wide">
                  Cigar
                  <select @change=${(e: Event) => this.setCigar(c.key, { cigarId: (e.target as HTMLSelectElement).value || null })}>
                    <option value="" ?selected=${!choice.cigarId}>New cigar</option>
                    ${cigars.map((x) => html`<option value=${x.id} ?selected=${x.id === choice.cigarId}>${cigarName(x)}</option>`)}
                  </select>
                </label>
                ${choice.cigarId
                  ? nothing
                  : html`
                      ${this.text(c.key, "brand", "Brand")} ${this.text(c.key, "line", "Line")}
                      ${this.text(c.key, "vitolaName", "Vitola name")}
                      <label class="field">
                        Shape
                        <select @change=${(e: Event) => this.setCigar(c.key, { shape: (e.target as HTMLSelectElement).value || null })}>
                          <option value="" ?selected=${!choice.shape}>—</option>
                          ${SHAPES.map((s) => html`<option value=${s} ?selected=${s === choice.shape}>${label(s)}</option>`)}
                        </select>
                      </label>
                    `}
              </div>
              ${choice.cigarId
                ? html`<p class="muted fill">${fills.length ? `Fills in: ${fills.join(", ")}` : "Nothing on it changes."}</p>`
                : c.length_mm || c.ring_gauge
                  ? html`<p class="muted fill">${[c.length_mm ? lengthText(this.hass, c.length_mm) : "", c.ring_gauge ? `ring ${c.ring_gauge}` : ""].filter(Boolean).join(" × ")}</p>`
                  : nothing}
            </div>`;
          })}
        ${cigarKeys.size ? nothing : html`<p class="muted">Tick some stock or smokes below.</p>`}
      </div>

      <div class="card">
        <div class="row"><h3 class="grow">Stock</h3><span class="muted">${p.stock.length} rows</span></div>
        <p class="muted">The count is what is left now; My Humidor doesn't keep how many were bought. Prices are per stick.</p>
        <label class="field narrow">
          Currency
          <input .value=${this._currency} maxlength="3" @input=${(e: InputEvent) => (this._currency = (e.target as HTMLInputElement).value.toUpperCase())} />
        </label>
        ${p.stock.map((r) => {
          const reason = this.stockReason(r);
          const box = p.boxes.find((b) => b.key === r.box);
          return this.tickRow(r.key, reason, r.quantity < 1, html`
            <span class="grow">${r.name}</span>
            <span class="muted">${r.quantity} · ${box?.name ?? "—"}${r.added_on ? ` · ${dateText(this.hass, r.added_on)}` : ""}${r.price ? ` · ${money(this.hass, r.price, this._currency || null)}` : ""}${r.aging_goal_months ? ` · rest goal ${goalText(r.aging_goal_months, "months")}` : ""}${r.has_photo ? " · photo" : ""}</span>
          `);
        })}
      </div>

      <div class="card">
        <div class="row"><h3 class="grow">Smokes</h3><span class="muted">${p.smokes.length} reviews</span></div>
        <p class="muted">Scores move from 5 stars to 100 points. The other ratings are kept as text in the summary.</p>
        ${p.smokes.map((r) =>
          this.tickRow(r.key, this.smokeReason(r), false, html`
            <span class="grow">${r.name}</span>
            <span class="muted">${r.smoked_on ? dateText(this.hass, r.smoked_on) : ""}${r.score != null ? ` · ${r.score}` : ""}${r.photos ? " · photo" : ""}</span>
          `),
        )}
      </div>

      <div class="card summary">
        <p>
          Adds ${newCigars} new cigar${newCigars === 1 ? "" : "s"}, ${stock.length} purchase${stock.length === 1 ? "" : "s"}
          (${sticks} stick${sticks === 1 ? "" : "s"}) and ${smokes.length} review${smokes.length === 1 ? "" : "s"}.
          You can undo it from Settings until any of it is used.
        </p>
        <div class="actions">
          <button @click=${() => navigate(this, { view: "settings" }, true)}>Cancel</button>
          <button class="primary" ?disabled=${saving || missingBrand || !(stock.length + smokes.length)} @click=${this.commit}>
            ${saving ? "Importing…" : "Import"}
          </button>
        </div>
        ${missingBrand ? html`<p class="bad">Every new cigar needs a brand.</p>` : nothing}
      </div>
    `;
  }

  private renderDone() {
    const c = this._result!.counts;
    return html`<div class="card">
      <h3>Imported</h3>
      <p>
        ${c.humidors ? `${c.humidors} humidor${c.humidors === 1 ? "" : "s"}, ` : ""}${c.cigars} cigar${c.cigars === 1 ? "" : "s"},
        ${c.purchases} purchase${c.purchases === 1 ? "" : "s"} (${c.sticks} sticks), ${c.reviews} review${c.reviews === 1 ? "" : "s"}
        and ${c.photos} photo${c.photos === 1 ? "" : "s"}${c.fields_filled ? `; ${c.fields_filled} empty field${c.fields_filled === 1 ? "" : "s"} filled` : ""}.
      </p>
      ${c.photos_skipped ? html`<p class="muted">${c.photos_skipped} photo${c.photos_skipped === 1 ? "" : "s"} could not be read and ${c.photos_skipped === 1 ? "was" : "were"} left out.</p>` : nothing}
      <div class="actions">
        <button class="danger" @click=${this.undo}>Undo import</button>
        <button class="primary" @click=${() => navigate(this, { view: "humidors" }, true)}>Go to humidors</button>
      </div>
    </div>`;
  }

  private tickRow(key: string, reason: string, disabled: boolean, body: unknown) {
    const on = this.ticked(key, reason, disabled);
    return html`<label class="tick ${disabled ? "off" : ""}">
      <input type="checkbox" .checked=${on} ?disabled=${disabled} @change=${(e: Event) => (this._ticks = { ...this._ticks, [key]: (e.target as HTMLInputElement).checked })} />
      <span class="grow">
        <span class="row wrap">${body}</span>
        ${reason ? html`<span class="reason">${reason}</span>` : nothing}
      </span>
    </label>`;
  }

  private text(key: string, field: "brand" | "line" | "vitolaName", title: string) {
    return html`<label class="field">
      ${title}
      <input .value=${this._cigars[key][field]} @input=${(e: InputEvent) => this.setCigar(key, { [field]: (e.target as HTMLInputElement).value })} />
    </label>`;
  }

  private setCigar(key: string, change: Partial<CigarChoice>) {
    this._cigars = { ...this._cigars, [key]: { ...this._cigars[key], ...change } };
  }

  private setBox(key: string, choice: BoxChoice) {
    this._boxes = { ...this._boxes, [key]: choice };
  }

  static styles = [
    shared,
    css`
      h3 {
        margin-top: 0;
      }
      .item {
        padding: 10px 0;
        border-bottom: 1px solid var(--divider-color);
      }
      .item:last-child {
        border-bottom: none;
      }
      .item .fields {
        margin-top: 8px;
      }
      .fill {
        margin: 0;
      }
      .narrow {
        max-width: 120px;
      }
      .tick {
        display: flex;
        align-items: flex-start;
        gap: 10px;
        padding: 8px 0;
        border-bottom: 1px solid var(--divider-color);
        cursor: pointer;
      }
      .tick:last-child {
        border-bottom: none;
      }
      .tick input {
        width: 20px;
        height: 20px;
        margin: 2px 0 0;
        flex: none;
      }
      .tick.off {
        opacity: 0.55;
        cursor: default;
      }
      .reason {
        display: block;
        font-size: 13px;
        color: var(--warning-color, #ffa600);
      }
      .pick input {
        position: absolute;
        width: 1px;
        height: 1px;
        opacity: 0;
      }
      .pick .button {
        display: inline-block;
        font-size: 14px;
        font-weight: 500;
        border-radius: 18px;
        padding: 8px 16px;
        cursor: pointer;
      }
      .button.primary {
        background: var(--primary-color);
        color: var(--text-primary-color, #fff);
      }
      progress {
        width: 100%;
      }
      .summary {
        position: sticky;
        bottom: 8px;
      }
      .summary p {
        margin-top: 0;
      }
    `,
  ];
}
define("vitola-import-view", VitolaImportView);
