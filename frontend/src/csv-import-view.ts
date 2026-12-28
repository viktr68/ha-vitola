// Import from a CSV file (SPEC §8a): pick the file, check how its columns map to Vitola,
// see what it makes, import. Every change to the mapping reads the file again on the
// server; nothing is written until Import is pressed.

import { define } from "./define";
import { LitElement, html, css, nothing } from "lit";
import {
  api,
  type CsvChoices,
  type CsvMapping,
  type CsvOptions,
  type CsvPreview,
  type CsvRow,
  type Hass,
  type ImportEntry,
  type Index,
} from "./api";
import { SHAPES } from "./cigar-fields";
import { goalText } from "./aging";
import { cigarName, dateText, enumLabel, errorText, lengthText, money, t } from "./format";
import { tMaybe } from "./i18n/index.ts";
import { navigate } from "./nav";
import { shared } from "./styles";

type Cigar = CsvPreview["cigars"][number];
type CigarChoice = { cigarId: string | null; brand: string; line: string; vitolaName: string; shape: string | null };
type BoxChoice = { humidorId: string | null; shelf: string | null; name: string };

/** The same limits as the server, checked before sending. */
const MAX_MB = 5;
/** Rows drawn at once; the rest are still imported as ticked. */
const SHOWN = 300;

function localDate(hass: Hass, iso: string): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: hass.config.time_zone }).format(new Date(iso));
}

const fieldLabel = (f: string): string => tMaybe(`csvImport.field_${f}`) ?? f;

export class VitolaCsvImportView extends LitElement {
  static properties = {
    hass: { attribute: false },
    index: { attribute: false },
    _step: { state: true },
    _error: { state: true },
    _busy: { state: true },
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
  _busy = false;
  _preview?: CsvPreview;
  _cigars: Record<string, CigarChoice> = {};
  _boxes: Record<string, BoxChoice> = {};
  _ticks: Record<string, boolean> = {};
  _currency = "";
  _result?: ImportEntry;
  private _session?: string;
  private _asked = 0;

  disconnectedCallback() {
    super.disconnectedCallback();
    if (this._session && this._step !== "done") api.importCancel(this.hass, this._session).catch(() => undefined);
  }

  private async pick(e: Event) {
    const input = e.target as HTMLInputElement;
    const file = input.files?.[0];
    input.value = "";
    if (!file) return;
    this._error = "";
    if (file.size > MAX_MB * 1024 * 1024) {
      this._error = t("csvImport.tooBig", { mb: MAX_MB });
      return;
    }
    this._step = "upload";
    try {
      if (this._session) await api.importCancel(this.hass, this._session).catch(() => undefined);
      this._session = (await api.importStart(this.hass)).session;
      // The server takes plain file names only; the name itself doesn't matter.
      await api.importFile(this.hass, this._session, file, () => undefined, "sheet.csv");
      this._currency = this.index.data.currency;
      this.take(await api.csvPreview(this.hass, this._session));
      this._step = "preview";
    } catch (err) {
      this._error = errorText(err);
      this._step = "pick";
    }
  }

  /** Read the file again with a changed mapping or option. */
  private async refresh(mapping: CsvMapping | undefined, options: Partial<CsvOptions>) {
    if (!this._session) return;
    const asked = ++this._asked;
    this._busy = true;
    this._error = "";
    try {
      const preview = await api.csvPreview(this.hass, this._session, mapping, options);
      if (asked === this._asked) this.take(preview);
    } catch (err) {
      if (asked === this._asked) this._error = errorText(err);
    } finally {
      if (asked === this._asked) this._busy = false;
    }
  }

  /** A new preview: keep what the user already chose where it still applies. */
  private take(preview: CsvPreview) {
    this._preview = preview;
    const humidors = this.index.shownHumidors();
    this._cigars = Object.fromEntries(
      preview.cigars.map((c) => [
        c.key,
        this._cigars[c.key] ?? { cigarId: c.match, brand: c.brand, line: c.line, vitolaName: c.vitola_name, shape: c.shape },
      ]),
    );
    this._boxes = Object.fromEntries(
      preview.boxes.map((b) => [
        b.key,
        this._boxes[b.key] ?? {
          // Rows without a humidor go to the first one you have, else a new one.
          humidorId: b.match ?? (b.key === "" ? (humidors[0]?.id ?? null) : null),
          shelf: null,
          name: b.name || t("csvImport.defaultHumidor"),
        },
      ]),
    );
  }

  private setOption<K extends keyof CsvOptions>(name: K, value: CsvOptions[K]) {
    const p = this._preview!;
    // Another kind has other fields: guess the mapping again.
    if (name === "kind") {
      this._ticks = {};
      this.refresh(undefined, { kind: value as CsvOptions["kind"] });
      return;
    }
    this.refresh(p.mapping, { ...p.options, [name]: value });
  }

  private setColumn(field: string, column: number | null) {
    const p = this._preview!;
    const mapping = { ...p.mapping };
    // A column serves one field.
    if (column !== null) for (const f of Object.keys(mapping)) if (mapping[f] === column) mapping[f] = null;
    mapping[field] = column;
    this.refresh(mapping, p.options);
  }

  // ----- which rows go in ---------------------------------------------------------

  private reason(row: CsvRow): string {
    if (row.errors.length) return row.errors.map((e) => tMaybe(`csvImport.error_${e}`) ?? e).join(" · ");
    const id = row.cigar ? this._cigars[row.cigar]?.cigarId : null;
    if (!id) return "";
    if (this._preview!.options.kind === "stock") {
      return this.index.stock(id) > 0 ? t("importer.alreadyStock", { cigar: cigarName(this.index.cigars.get(id)) }) : "";
    }
    if (!row.smoked_at) return "";
    const day = localDate(this.hass, row.smoked_at);
    const same = this.index.reviewsOf(id).some((r) => r.started_at && localDate(this.hass, r.started_at) === day);
    return same ? t("importer.alreadyReview") : "";
  }

  private ticked(row: CsvRow): boolean {
    if (row.errors.length) return false;
    return this._ticks[row.key] ?? !this.reason(row);
  }

  private get chosen() {
    const rows = this._preview!.rows.filter((r) => this.ticked(r));
    const cigarKeys = new Set(rows.map((r) => r.cigar!));
    // Only stock rows go into a humidor.
    const boxKeys = new Set(this._preview!.options.kind === "stock" ? rows.map((r) => r.box ?? "") : []);
    return { rows, cigarKeys, boxKeys };
  }

  private cigarFills(c: Cigar, cigarId: string): string[] {
    const cigar = this.index.cigars.get(cigarId);
    if (!cigar) return [];
    const out: string[] = [];
    if (!cigar.shape && c.shape && c.shape !== "other") out.push(t("importer.fillShape", { value: enumLabel("shape", c.shape) }));
    if (cigar.length_mm == null && c.length_mm) out.push(t("importer.fillLength", { value: lengthText(this.hass, this.index.settings, c.length_mm) }));
    if (cigar.ring_gauge == null && c.ring_gauge) out.push(t("importer.fillRing", { value: c.ring_gauge }));
    if (!cigar.strength && c.strength) out.push(t("importer.fillStrength", { value: enumLabel("strength", c.strength) }));
    if (!cigar.wrapper && c.wrapper) out.push(t("csvImport.fillWrapper", { value: c.wrapper }));
    if (!cigar.country_of_origin && c.country) out.push(t("csvImport.fillCountry", { value: c.country }));
    if (c.published_rating != null && !(cigar.published_ratings ?? []).some((r) => r.score === c.published_rating))
      out.push(t("csvImport.fillPublished", { value: c.published_rating }));
    return out;
  }

  // ----- import -------------------------------------------------------------------

  private async commit() {
    const p = this._preview!;
    const { rows, cigarKeys, boxKeys } = this.chosen;
    const choices: CsvChoices = {
      mapping: p.mapping,
      options: p.options,
      currency: this._currency || null,
      boxes: Object.fromEntries(
        [...boxKeys].map((k) => {
          const b = this._boxes[k];
          return [k, b.humidorId ? { humidor_id: b.humidorId, shelf: b.shelf } : { humidor_id: null, shelf: null, name: b.name.trim() }];
        }),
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
      rows: rows.map((r) => r.key),
    };
    this._error = "";
    this._step = "saving";
    try {
      this._result = await api.csvCommit(this.hass, this._session!, choices);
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

  // ----- screens ------------------------------------------------------------------

  render() {
    const error = this._error ? html`<div class="error-box">${this._error}</div>` : nothing;
    switch (this._step) {
      case "pick":
        return html`${error}${this.renderPick()}`;
      case "upload":
        return html`<div class="card"><p>${t("csvImport.reading")}</p><progress></progress></div>`;
      case "preview":
      case "saving":
        return html`${error}${this.renderPreview()}`;
      case "done":
        return html`${error}${this.renderDone()}`;
    }
  }

  private renderPick() {
    return html`<div class="card">
      <h3>${t("csvImport.pickTitle")}</h3>
      <p>${t("csvImport.pickText")}</p>
      <p class="muted">${t("csvImport.pickExcel")}</p>
      <p class="muted">${t("importer.pickNote")}</p>
      <label class="pick">
        <input type="file" accept=".csv,.tsv,.txt,text/csv,text/plain,text/tab-separated-values" @change=${this.pick} />
        <span class="button primary">${t("csvImport.chooseFile")}</span>
      </label>
    </div>`;
  }

  private renderPreview() {
    const p = this._preview!;
    const { rows, cigarKeys, boxKeys } = this.chosen;
    const stock = p.options.kind === "stock";
    const newCigars = [...cigarKeys].filter((k) => !this._cigars[k]?.cigarId).length;
    const sticks = rows.reduce((n, r) => n + (r.quantity ?? 0), 0);
    const missingBrand = [...cigarKeys].some((k) => !this._cigars[k]?.cigarId && !this._cigars[k]?.brand.trim());
    const missingName = [...boxKeys].some((k) => !this._boxes[k]?.humidorId && !this._boxes[k]?.name.trim());
    const saving = this._step === "saving";

    return html`
      ${this.renderFile()} ${this.renderColumns()} ${stock && boxKeys.size ? this.renderHumidors(boxKeys) : nothing}
      ${this.renderCigars(cigarKeys)} ${this.renderRows()}

      <div class="card summary">
        ${stock
          ? html`<label class="field narrow">
              ${t("importer.currency")}
              <input .value=${this._currency} maxlength="3" @input=${(e: InputEvent) => (this._currency = (e.target as HTMLInputElement).value.toUpperCase())} />
            </label>`
          : nothing}
        <p>
          ${stock
            ? t("csvImport.addsStock", {
                cigars: t("importer.newCigars", { count: newCigars }),
                purchases: t("importer.purchases", { count: rows.length }),
                sticks: t("common.sticks", { count: sticks }),
              })
            : t("csvImport.addsJournal", {
                cigars: t("importer.newCigars", { count: newCigars }),
                reviews: t("importer.reviews", { count: rows.length }),
              })}
          ${stock && p.new_stores.length ? t("csvImport.newStores", { list: p.new_stores.join(", ") }) : ""}
          ${!stock && p.new_places.length ? t("csvImport.newPlaces", { list: p.new_places.join(", ") }) : ""}
          ${t("importer.undoHint")}
        </p>
        <div class="actions">
          <button @click=${() => navigate(this, { view: "settings" }, true)}>${t("common.cancel")}</button>
          <button
            class="primary"
            ?disabled=${saving || this._busy || missingBrand || missingName || !rows.length}
            @click=${this.commit}
          >
            ${saving ? t("importer.importing") : t("importer.import")}
          </button>
        </div>
        ${missingBrand ? html`<p class="bad">${t("importer.needBrand")}</p>` : nothing}
        ${missingName ? html`<p class="bad">${t("csvImport.needHumidorName")}</p>` : nothing}
      </div>
    `;
  }

  private renderFile() {
    const p = this._preview!;
    const o = p.options;
    const delimiter = p.delimiter === ";" ? t("csvImport.semicolon") : p.delimiter === "\t" ? t("csvImport.tab") : t("csvImport.comma");
    const select = <K extends keyof CsvOptions>(name: K, title: string, values: [CsvOptions[K], string][]) =>
      html`<label class="field">
        ${title}
        <select ?disabled=${this._busy} @change=${(e: Event) => this.setOption(name, (e.target as HTMLSelectElement).value as CsvOptions[K])}>
          ${values.map(([v, label]) => html`<option value=${v} ?selected=${v === o[name]}>${label}</option>`)}
        </select>
      </label>`;
    return html`<div class="card">
      <h3>${t("csvImport.fileTitle")}</h3>
      <p class="muted">${t("csvImport.fileFacts", { count: p.rows.length, delimiter, encoding: p.encoding.toUpperCase() })}</p>
      <div class="fields">
        ${select("kind", t("csvImport.kind"), [
          ["stock", t("csvImport.kindStock")],
          ["journal", t("csvImport.kindJournal")],
        ])}
        ${select("decimal", t("csvImport.decimal"), [
          [".", t("csvImport.decimalDot")],
          [",", t("csvImport.decimalComma")],
        ])}
        ${select("date_order", t("csvImport.dateOrder"), [
          ["ymd", t("csvImport.ymd")],
          ["dmy", t("csvImport.dmy")],
          ["mdy", t("csvImport.mdy")],
        ])}
        ${select("length_unit", t("csvImport.lengthUnit"), [
          ["auto", t("csvImport.lengthAuto")],
          ["in", t("csvImport.inches")],
          ["mm", t("csvImport.mm")],
        ])}
        ${o.kind === "journal"
          ? select("score_scale", t("csvImport.scoreScale"), [
              ["auto", t("csvImport.scaleAuto")],
              ["5", t("settings.scale5")],
              ["10", t("settings.scale10")],
              ["100", t("settings.scale100")],
            ])
          : select("goal_unit", t("csvImport.goalUnit"), [
              ["days", t("csvImport.days")],
              ["weeks", t("csvImport.weeks")],
              ["months", t("csvImport.months")],
            ])}
      </div>
      ${this._busy ? html`<p class="muted">${t("csvImport.rereading")}</p>` : nothing}
    </div>`;
  }

  private renderColumns() {
    const p = this._preview!;
    const sample = (i: number) => p.sample.map((r) => r[i] ?? "").find((v) => v) ?? "";
    return html`<div class="card">
      <h3>${t("csvImport.columnsTitle")}</h3>
      <p class="muted">${p.options.kind === "stock" ? t("csvImport.columnsTextStock") : t("csvImport.columnsTextJournal")}</p>
      <div class="columns">
        ${p.fields.map((f) => {
          const column = p.mapping[f];
          return html`<label class="field">
            ${fieldLabel(f)}
            <select ?disabled=${this._busy} @change=${(e: Event) => {
              const v = (e.target as HTMLSelectElement).value;
              this.setColumn(f, v === "" ? null : Number(v));
            }}>
              <option value="" ?selected=${column == null}>—</option>
              ${p.headers.map((h, i) => html`<option value=${i} ?selected=${i === column}>${h}</option>`)}
            </select>
            ${column != null && sample(column) ? html`<span class="muted sample">${t("csvImport.example", { value: sample(column).slice(0, 40) })}</span>` : nothing}
          </label>`;
        })}
      </div>
    </div>`;
  }

  private renderHumidors(boxKeys: Set<string>) {
    const p = this._preview!;
    const humidors = this.index.shownHumidors();
    return html`<div class="card">
      <h3>${t("importer.humidorsTitle")}</h3>
      <p class="muted">${p.mapping.humidor == null ? t("csvImport.humidorsTextOne") : t("csvImport.humidorsText")}</p>
      ${p.boxes
        .filter((b) => boxKeys.has(b.key))
        .map((b) => {
          const choice = this._boxes[b.key];
          const target = choice.humidorId ? this.index.humidors.get(choice.humidorId) : undefined;
          const unknownShelves = target ? b.shelves.filter((s) => !target.shelves.some((x) => x.toLowerCase() === s.toLowerCase())) : [];
          return html`<div class="item">
            ${b.key ? html`<div class="row"><strong class="grow">${b.name}</strong></div>` : nothing}
            <div class="fields">
              <label class="field">
                ${t("importer.goesTo")}
                <select @change=${(e: Event) => this.setBox(b.key, { ...choice, humidorId: (e.target as HTMLSelectElement).value || null, shelf: null })}>
                  <option value="" ?selected=${!choice.humidorId}>${t("csvImport.newHumidor")}</option>
                  ${humidors.map((h) => html`<option value=${h.id} ?selected=${h.id === choice.humidorId}>${h.name}</option>`)}
                </select>
              </label>
              ${choice.humidorId
                ? target?.shelves.length
                  ? html`<label class="field">
                      ${b.shelves.length ? t("csvImport.otherShelf") : t("importer.shelf")}
                      <select @change=${(e: Event) => this.setBox(b.key, { ...choice, shelf: (e.target as HTMLSelectElement).value || null })}>
                        <option value="" ?selected=${!choice.shelf}>${t("importer.noShelf")}</option>
                        ${target.shelves.map((s) => html`<option value=${s} ?selected=${s === choice.shelf}>${s}</option>`)}
                      </select>
                    </label>`
                  : nothing
                : html`<label class="field">
                    ${t("csvImport.humidorName")}
                    <input .value=${choice.name} @input=${(e: InputEvent) => this.setBox(b.key, { ...choice, name: (e.target as HTMLInputElement).value })} />
                  </label>`}
            </div>
            ${!choice.humidorId && b.shelves.length
              ? html`<p class="muted fill">${t("csvImport.newShelves", { list: b.shelves.join(", ") })}</p>`
              : nothing}
            ${unknownShelves.length
              ? html`<p class="muted fill">${t("csvImport.shelvesNotThere", { list: unknownShelves.join(", ") })}</p>`
              : nothing}
          </div>`;
        })}
    </div>`;
  }

  private renderCigars(cigarKeys: Set<string>) {
    const p = this._preview!;
    const cigars = [...this.index.cigars.values()].sort((a, b) => cigarName(a).localeCompare(cigarName(b)));
    const shown = p.cigars.filter((c) => cigarKeys.has(c.key));
    return html`<div class="card">
      <h3>${t("importer.cigarsTitle")}</h3>
      <p class="muted">${t("csvImport.cigarsText")}</p>
      ${shown.map((c) => {
        const choice = this._cigars[c.key];
        const fills = choice.cigarId ? this.cigarFills(c, choice.cigarId) : [];
        const size = [c.length_mm ? lengthText(this.hass, this.index.settings, c.length_mm) : "", c.ring_gauge ? t("importer.ring", { value: c.ring_gauge }) : ""]
          .filter(Boolean)
          .join(" × ");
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
            : size
              ? html`<p class="muted fill">${size}</p>`
              : nothing}
        </div>`;
      })}
      ${shown.length ? nothing : html`<p class="muted">${t("csvImport.tickSome")}</p>`}
    </div>`;
  }

  private renderRows() {
    const p = this._preview!;
    const stock = p.options.kind === "stock";
    const boxes = new Map(p.boxes.map((b) => [b.key, b]));
    const shown = p.rows.slice(0, SHOWN);
    const all = p.rows.filter((r) => !r.errors.length);
    const allOn = all.every((r) => this.ticked(r));
    return html`<div class="card">
      <div class="row">
        <h3 class="grow">${stock ? t("importer.stockTitle") : t("importer.smokesTitle")}</h3>
        <button class="link" @click=${() => (this._ticks = Object.fromEntries(all.map((r) => [r.key, !allOn])))}>
          ${allOn ? t("csvImport.untickAll") : t("csvImport.tickAll")}
        </button>
      </div>
      <p class="muted">${stock ? t("csvImport.stockText") : t("csvImport.journalText")}</p>
      ${shown.map((r) => {
        const name = r.cigar ? (p.cigars.find((c) => c.key === r.cigar)?.name ?? "") : "—";
        const bits = stock
          ? [
              t("common.sticks", { count: r.quantity ?? 0 }),
              r.box ? (boxes.get(r.box)?.name ?? "") : "",
              r.shelf ?? "",
              r.bought_on ? dateText(this.hass, r.bought_on) : "",
              r.price_total != null ? money(this.hass, r.price_total, r.currency || this._currency || null) : "",
              r.store ?? "",
              r.aging_goal ? t("importer.restGoal", { goal: goalText(r.aging_goal, r.aging_goal_unit ?? "months") }) : "",
              r.smoke_window
                ? t("importer.smokeWithin", { span: goalText(r.smoke_window, r.smoke_window_unit ?? "years") })
                : r.smoke_by
                  ? t("aging.smokeBy", { date: dateText(this.hass, r.smoke_by) })
                  : "",
            ]
          : [
              r.smoked_on ? dateText(this.hass, r.smoked_on) : "",
              r.score != null ? t("csvImport.score", { score: r.score }) : "",
              r.place ?? "",
            ];
        const dropped = r.dropped.map((d) => t("csvImport.dropped", { field: fieldLabel(d.field), value: d.value })).join(", ");
        return this.tickRow(r, html`
          <span class="grow">${t("csvImport.rowName", { line: r.line, name })}</span>
          <span class="muted">${bits.filter(Boolean).join(" · ")}</span>
        `, dropped ? t("csvImport.leftOut", { list: dropped }) : "");
      })}
      ${p.rows.length > SHOWN ? html`<p class="muted">${t("csvImport.moreRows", { count: p.rows.length - SHOWN })}</p>` : nothing}
    </div>`;
  }

  private renderDone() {
    const c = this._result!.counts;
    return html`<div class="card">
      <h3>${t("importer.imported")}</h3>
      <p>
        ${c.humidors ? `${t("importer.humidors", { count: c.humidors })}, ` : ""}${c.reviews
          ? t("csvImport.doneJournal", {
              cigars: t("importer.cigars", { count: c.cigars }),
              reviews: t("importer.reviews", { count: c.reviews }),
            })
          : t("csvImport.doneStock", {
              cigars: t("importer.cigars", { count: c.cigars }),
              purchases: t("importer.purchases", { count: c.purchases }),
              sticks: t("importer.sticksAll", { count: c.sticks }),
            })}${c.fields_filled ? t("importer.fieldsFilled", { count: c.fields_filled }) : ""}.
      </p>
      <div class="actions">
        <button class="danger" @click=${this.undo}>${t("importer.undoImport")}</button>
        ${this._preview?.options.kind === "journal"
          ? html`<button class="primary" @click=${() => navigate(this, { view: "journal" }, true)}>${t("csvImport.goToJournal")}</button>`
          : html`<button class="primary" @click=${() => navigate(this, { view: "humidors" }, true)}>${t("importer.goToHumidors")}</button>`}
      </div>
    </div>`;
  }

  private tickRow(row: CsvRow, body: unknown, note: string) {
    const disabled = row.errors.length > 0;
    const on = this.ticked(row);
    const reason = this.reason(row);
    return html`<label class="tick ${disabled ? "off" : ""}">
      <input
        type="checkbox"
        .checked=${on}
        ?disabled=${disabled}
        @change=${(e: Event) => (this._ticks = { ...this._ticks, [row.key]: (e.target as HTMLInputElement).checked })}
      />
      <span class="grow">
        <span class="row wrap">${body}</span>
        ${reason ? html`<span class="reason">${reason}</span>` : nothing}
        ${note ? html`<span class="note">${note}</span>` : nothing}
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
      .columns {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
        gap: 10px 14px;
      }
      .sample {
        font-size: 12px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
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
      .note {
        display: block;
        font-size: 13px;
        color: var(--secondary-text-color);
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
define("vitola-csv-import-view", VitolaCsvImportView);
