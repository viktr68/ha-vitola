// Import from My Humidor (SPEC §8a): pick the backup files, check the preview, import.
// Nothing is written until Import is pressed; existing records only get empty fields filled.

import { define } from "./define";
import { LitElement, html, css, nothing } from "lit";
import { api, type Hass, type ImportChoices, type ImportEntry, type ImportPreview, type Index } from "./api";
import { SHAPES } from "./cigar-fields";
import { goalText } from "./aging";
import { cigarName, dateText, enumLabel, errorText, lengthText, money, t } from "./format";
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
    if (row.quantity < 1) return t("importer.noneLeft");
    const id = this._cigars[row.cigar]?.cigarId;
    if (id && this.index.stock(id) > 0) return t("importer.alreadyStock", { cigar: cigarName(this.index.cigars.get(id)) });
    return "";
  }

  private smokeReason(row: ImportPreview["smokes"][number]): string {
    const id = this._cigars[row.cigar]?.cigarId;
    if (!id || !row.smoked_at) return "";
    const day = localDate(this.hass, row.smoked_at);
    const same = this.index.reviewsOf(id).some((r) => r.started_at && localDate(this.hass, r.started_at) === day);
    return same ? t("importer.alreadyReview") : "";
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
    if (!cigar.shape && c.shape && c.shape !== "other") out.push(t("importer.fillShape", { value: enumLabel("shape", c.shape) }));
    if (!cigar.vitola_name && c.vitola_name) out.push(t("importer.fillVitolaName", { value: c.vitola_name }));
    if (cigar.length_mm == null && c.length_mm) out.push(t("importer.fillLength", { value: lengthText(this.hass, this.index.settings, c.length_mm) }));
    if (cigar.ring_gauge == null && c.ring_gauge) out.push(t("importer.fillRing", { value: c.ring_gauge }));
    if (!cigar.strength && c.strength) out.push(t("importer.fillStrength", { value: enumLabel("strength", c.strength) }));
    if (!cigar.photo_ids.length && !cigar.band_photo_id && c.has_photo) out.push(t("importer.fillPhoto"));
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
        return html`<div class="card"><p>${t("importer.sending", { pct })}</p><progress max="100" value=${pct}></progress></div>`;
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
      <h3>${t("importer.pickTitle")}</h3>
      <p>
        ${t("importer.pickBefore")}
        <strong>${t("importer.pickAll")}</strong> ${t("importer.pickMiddle")}
        (<code>humidor-backup-…json</code>)${t("importer.pickAfter")}
      </p>
      <p class="muted">${t("importer.pickNote")}</p>
      <label class="pick">
        <input type="file" multiple accept=".json,.zip,application/json,application/zip" @change=${this.pick} />
        <span class="button primary">${t("importer.chooseFiles")}</span>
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
    const humidors = this.index.shownHumidors();
    const cigars = [...this.index.cigars.values()].sort((a, b) => cigarName(a).localeCompare(cigarName(b)));

    return html`
      ${boxKeys.size
        ? html`<div class="card">
            <h3>${t("importer.humidorsTitle")}</h3>
            <p class="muted">${t("importer.humidorsText")}</p>
            ${p.boxes
              .filter((b) => boxKeys.has(b.key))
              .map((b) => {
                const choice = this._boxes[b.key];
                const target = choice.humidorId ? this.index.humidors.get(choice.humidorId) : undefined;
                return html`<div class="item">
                  <div class="row"><strong class="grow">${b.name}</strong><span class="muted">${b.size ? t("importer.boxSize", { count: b.size }) : ""}</span></div>
                  <div class="fields">
                    <label class="field">
                      ${t("importer.goesTo")}
                      <select @change=${(e: Event) => this.setBox(b.key, { humidorId: (e.target as HTMLSelectElement).value || null, shelf: null })}>
                        <option value="" ?selected=${!choice.humidorId}>${t("importer.newHumidor", { name: b.name })}</option>
                        ${humidors.map((h) => html`<option value=${h.id} ?selected=${h.id === choice.humidorId}>${h.name}</option>`)}
                      </select>
                    </label>
                    ${target?.shelves.length
                      ? html`<label class="field">
                          ${t("importer.shelf")}
                          <select @change=${(e: Event) => this.setBox(b.key, { ...choice, shelf: (e.target as HTMLSelectElement).value || null })}>
                            <option value="" ?selected=${!choice.shelf}>${t("importer.noShelf")}</option>
                            ${target.shelves.map((s) => html`<option value=${s} ?selected=${s === choice.shelf}>${s}</option>`)}
                          </select>
                        </label>`
                      : nothing}
                  </div>
                  ${target && target.capacity == null && b.size
                    ? html`<p class="muted fill">${t("importer.fillsIn", { list: t("importer.fillCapacity", { value: b.size }) })}</p>`
                    : nothing}
                </div>`;
              })}
          </div>`
        : nothing}

      <div class="card">
        <h3>${t("importer.cigarsTitle")}</h3>
        <p class="muted">${t("importer.cigarsText")}</p>
        ${p.cigars
          .filter((c) => cigarKeys.has(c.key))
          .map((c) => {
            const choice = this._cigars[c.key];
            const fills = choice.cigarId ? this.cigarFills(c, choice.cigarId) : [];
            return html`<div class="item">
              <div class="row"><strong class="grow">${c.name}</strong></div>
              <div class="fields">
                <label class="field wide">
                  ${t("importer.cigar")}
                  <select @change=${(e: Event) => this.setCigar(c.key, { cigarId: (e.target as HTMLSelectElement).value || null })}>
                    <option value="" ?selected=${!choice.cigarId}>${t("importer.newCigar")}</option>
                    ${cigars.map((x) => html`<option value=${x.id} ?selected=${x.id === choice.cigarId}>${cigarName(x)}</option>`)}
                  </select>
                </label>
                ${choice.cigarId
                  ? nothing
                  : html`
                      ${this.text(c.key, "brand", t("importer.brand"))} ${this.text(c.key, "line", t("importer.line"))}
                      ${this.text(c.key, "vitolaName", t("importer.vitolaName"))}
                      <label class="field">
                        ${t("importer.shape")}
                        <select @change=${(e: Event) => this.setCigar(c.key, { shape: (e.target as HTMLSelectElement).value || null })}>
                          <option value="" ?selected=${!choice.shape}>—</option>
                          ${SHAPES.map((s) => html`<option value=${s} ?selected=${s === choice.shape}>${enumLabel("shape", s)}</option>`)}
                        </select>
                      </label>
                    `}
              </div>
              ${choice.cigarId
                ? html`<p class="muted fill">${fills.length ? t("importer.fillsIn", { list: fills.join(", ") }) : t("importer.nothingChanges")}</p>`
                : c.length_mm || c.ring_gauge
                  ? html`<p class="muted fill">${[c.length_mm ? lengthText(this.hass, this.index.settings, c.length_mm) : "", c.ring_gauge ? t("importer.ring", { value: c.ring_gauge }) : ""].filter(Boolean).join(" × ")}</p>`
                  : nothing}
            </div>`;
          })}
        ${cigarKeys.size ? nothing : html`<p class="muted">${t("importer.tickSome")}</p>`}
      </div>

      <div class="card">
        <div class="row"><h3 class="grow">${t("importer.stockTitle")}</h3><span class="muted">${t("importer.rows", { count: p.stock.length })}</span></div>
        <p class="muted">${t("importer.stockText")}</p>
        <label class="field narrow">
          ${t("importer.currency")}
          <input .value=${this._currency} maxlength="3" @input=${(e: InputEvent) => (this._currency = (e.target as HTMLInputElement).value.toUpperCase())} />
        </label>
        ${p.stock.map((r) => {
          const reason = this.stockReason(r);
          const box = p.boxes.find((b) => b.key === r.box);
          return this.tickRow(r.key, reason, r.quantity < 1, html`
            <span class="grow">${r.name}</span>
            <span class="muted">${r.quantity} · ${box?.name ?? "—"}${r.added_on ? ` · ${dateText(this.hass, r.added_on)}` : ""}${r.price ? ` · ${money(this.hass, r.price, this._currency || null)}` : ""}${r.aging_goal_months ? ` · ${t("importer.restGoal", { goal: goalText(r.aging_goal_months, "months") })}` : ""}${r.has_photo ? ` · ${t("importer.photo")}` : ""}</span>
          `);
        })}
      </div>

      <div class="card">
        <div class="row"><h3 class="grow">${t("importer.smokesTitle")}</h3><span class="muted">${t("importer.reviewsCount", { count: p.smokes.length })}</span></div>
        <p class="muted">${t("importer.smokesText")}</p>
        ${p.smokes.map((r) =>
          this.tickRow(r.key, this.smokeReason(r), false, html`
            <span class="grow">${r.name}</span>
            <span class="muted">${r.smoked_on ? dateText(this.hass, r.smoked_on) : ""}${r.score != null ? ` · ${r.score}` : ""}${r.photos ? ` · ${t("importer.photo")}` : ""}</span>
          `),
        )}
      </div>

      <div class="card summary">
        <p>
          ${t("importer.adds", {
            cigars: t("importer.newCigars", { count: newCigars }),
            purchases: t("importer.purchases", { count: stock.length }),
            sticks: t("common.sticks", { count: sticks }),
            reviews: t("importer.reviews", { count: smokes.length }),
          })}
          ${t("importer.undoHint")}
        </p>
        <div class="actions">
          <button @click=${() => navigate(this, { view: "settings" }, true)}>${t("common.cancel")}</button>
          <button class="primary" ?disabled=${saving || missingBrand || !(stock.length + smokes.length)} @click=${this.commit}>
            ${saving ? t("importer.importing") : t("importer.import")}
          </button>
        </div>
        ${missingBrand ? html`<p class="bad">${t("importer.needBrand")}</p>` : nothing}
      </div>
    `;
  }

  private renderDone() {
    const c = this._result!.counts;
    return html`<div class="card">
      <h3>${t("importer.imported")}</h3>
      <p>
        ${c.humidors ? `${t("importer.humidors", { count: c.humidors })}, ` : ""}${t("importer.done", {
          cigars: t("importer.cigars", { count: c.cigars }),
          purchases: t("importer.purchases", { count: c.purchases }),
          sticks: t("importer.sticksAll", { count: c.sticks }),
          reviews: t("importer.reviews", { count: c.reviews }),
          photos: t("importer.photos", { count: c.photos }),
        })}${c.fields_filled ? t("importer.fieldsFilled", { count: c.fields_filled }) : ""}.
      </p>
      ${c.photos_skipped ? html`<p class="muted">${t("importer.photosSkipped", { count: c.photos_skipped })}</p>` : nothing}
      <div class="actions">
        <button class="danger" @click=${this.undo}>${t("importer.undoImport")}</button>
        <button class="primary" @click=${() => navigate(this, { view: "humidors" }, true)}>${t("importer.goToHumidors")}</button>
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
