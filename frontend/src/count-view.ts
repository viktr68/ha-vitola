// Stock count screen (SPEC §9g): one spot at a time, then review the differences and apply.

import { define } from "./define";
import { LitElement, html, css, nothing, type PropertyValues } from "lit";
import { cigarPhotoId, type Hass, type Humidor, type Index } from "./api";
import {
  FEWER,
  MORE,
  actionLabel,
  agoText,
  countApi,
  defaultParts,
  incoming,
  inScope,
  need,
  partsFit,
  purchasesOf,
  reasonLabel,
  rowsAt,
  scopeText,
  sourcesFor,
  spotText,
  stepsOf,
  takeBackAvailable,
  type CountChange,
  type CountPart,
  type CountRow,
  type CountView,
  type Step,
  type StockCount,
  type TakeBack,
} from "./count-api";
import { cigarName, dateText, errorText, sizeText, t } from "./format";
import { navigate } from "./nav";
import "./photos";
import { segmented } from "./segmented";
import { shared } from "./styles";

const CHECK = html`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z" /></svg>`;

export class VitolaCountView extends LitElement {
  static properties = {
    hass: { attribute: false },
    index: { attribute: false },
    countId: { attribute: false },
    _view: { state: true },
    _step: { state: true },
    _error: { state: true },
    _busy: { state: true },
    _finder: { state: true },
    _query: { state: true },
    _done: { state: true },
  };
  hass!: Hass;
  index!: Index;
  countId!: string;
  _view?: CountView;
  _step = 0;
  _error = "";
  _busy = false;
  _finder = false;
  _query = "";
  _done?: StockCount;

  /** Bumped on every local edit and request; an answer older than the latest edit is dropped. */
  private _seq = 0;
  private _loaded = "";

  protected willUpdate(changed: PropertyValues) {
    if (changed.has("countId") && this.countId !== this._loaded) {
      this._loaded = this.countId;
      this._view = undefined;
      this._done = undefined;
      this.fetch(true);
    } else if (changed.has("index") && this._view && !this._done) {
      // Something changed: maybe this count on another phone, maybe stock.
      this.fetch(false);
    }
  }

  private async fetch(first: boolean) {
    await this.call(() => countApi.get(this.hass, this.countId), first);
  }

  /** Run a request; take its answer only if nothing was edited since it was sent. */
  private async call(request: () => Promise<CountView>, jump = false): Promise<boolean> {
    const mine = ++this._seq;
    try {
      const view = await request();
      if (mine === this._seq) {
        this._view = view;
        if (jump) this._step = Math.min(view.count.step, this.steps(view.count).length);
      }
      this._error = "";
      return true;
    } catch (err) {
      this._error = errorText(err);
      if (mine === this._seq && (err as { code?: string })?.code === "not_found") this._view = undefined;
      return false;
    }
  }

  private get humidor(): Humidor | undefined {
    return this._view ? this.index.humidors.get(this._view.count.humidor_id) : undefined;
  }

  private steps(count: StockCount): Step[] {
    const h = this.index.humidors.get(count.humidor_id);
    return h ? stepsOf(h, count) : [];
  }

  // ----- editing ------------------------------------------------------------------------

  /** Change rows locally at once, then save them. */
  private edit(rows: { row: CountRow; counted?: number | null; resolutions?: CountPart[] }[]) {
    const view = this._view;
    if (!view) return;
    const next = view.count.rows.map((r) => {
      const change = rows.find((x) => x.row.id === r.id);
      if (!change) return r;
      return {
        ...r,
        ...("counted" in change ? { counted: change.counted ?? null } : {}),
        ...(change.resolutions ? { resolutions: change.resolutions } : {}),
      };
    });
    this._view = { ...view, count: { ...view.count, rows: next } };
    this.call(() =>
      countApi.set(
        this.hass,
        view.count.id,
        rows.map(({ row, ...rest }) => ({ id: row.id, ...rest })),
      ),
    );
  }

  private setCount(row: CountRow, counted: number) {
    this.edit([{ row, counted: Math.max(0, counted) }]);
  }

  private goTo(step: number) {
    const view = this._view;
    if (!view) return;
    this._step = step;
    this._finder = false;
    window.scrollTo?.({ top: 0 });
    this.call(() => countApi.set(this.hass, view.count.id, [], step));
  }

  // ----- render ----------------------------------------------------------------------------

  render() {
    if (this._done) return this.renderDone(this._done);
    const view = this._view;
    if (!view) {
      return this._error
        ? html`<div class="error-box">${this._error}</div>
            <button @click=${() => navigate(this, { view: "humidors" }, true)}>${t("count.backToHumidors")}</button>`
        : html`<p class="muted">${t("common.loading")}</p>`;
    }
    const count = view.count;
    if (count.status !== "open") {
      return html`<div class="card">
        <p>${t("count.finished")}</p>
        <button @click=${() => navigate(this, { view: "count-history", humidorId: count.humidor_id })}>${t("count.pastCounts")}</button>
      </div>`;
    }
    const h = this.humidor;
    if (!h) {
      return html`<div class="card">
        <p>${t("count.humidorGone")}</p>
        <button class="danger" @click=${this.discard}>${t("count.discard")}</button>
      </div>`;
    }
    const steps = stepsOf(h, count);
    const step = Math.min(this._step, steps.length);
    return html`
      ${this._error ? html`<div class="error-box">${this._error}</div>` : nothing}
      ${view.changed.length ? this.renderChanged(view.changed, h) : nothing}
      ${step < steps.length ? this.renderStep(count, h, steps, step) : this.renderReview(count, h, steps)}
      <div class="leave">
        <button class="link" @click=${() => navigate(this, { view: "humidors" })}>${t("count.leaveForLater")}</button>
        <button class="link danger" @click=${this.discard}>${t("count.discard")}</button>
      </div>
    `;
  }

  private renderChanged(changed: CountChange[], h: Humidor) {
    return html`<div class="card warn" role="alert">
      <h2>${t("count.changedTitle")}</h2>
      <p class="muted">${t("count.changedText")}</p>
      <ul>
        ${changed.map(
          (c) => html`<li>${c.cigar} · ${spotText(c.shelf, c.compartment, h)}: ${c.before} → ${c.after}</li>`,
        )}
      </ul>
      <button class="primary" ?disabled=${this._busy} @click=${this.recount}>${t("count.countAgain")}</button>
    </div>`;
  }

  private recount = async () => {
    const view = this._view;
    if (!view) return;
    const changed = view.changed;
    this._busy = true;
    if (await this.call(() => countApi.refresh(this.hass, view.count.id))) {
      const fresh = this._view!.count;
      const steps = this.steps(fresh);
      const first = steps.findIndex((s) =>
        changed.some((c) => c.shelf === s.shelf && c.compartment === s.compartment),
      );
      if (first >= 0) this.goTo(first);
    }
    this._busy = false;
  };

  private renderStep(count: StockCount, h: Humidor, steps: Step[], i: number) {
    const spot = steps[i];
    const rows = rowsAt(count, spot).sort((a, b) =>
      cigarName(this.index.cigars.get(a.cigar_id)).localeCompare(cigarName(this.index.cigars.get(b.cigar_id))),
    );
    const open = rows.filter((r) => r.counted == null);
    const counted = count.rows.filter((r) => r.counted != null).length;
    return html`
      <div class="card head">
        <div class="row">
          <div class="grow">
            <div class="muted">${h.name} · ${scopeText(count)}</div>
            <h2>${spotText(spot.shelf, spot.compartment, h)}</h2>
          </div>
          <span class="chip">${t("count.stepOf", { n: i + 1, total: steps.length })}</span>
        </div>
        <div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax=${steps.length} aria-valuenow=${i + 1}>
          <span style="width:${((i + 1) / steps.length) * 100}%"></span>
        </div>
        <div class="muted small">${t("count.rowsCounted", { done: counted, total: count.rows.length })}</div>
      </div>
      <div class="card">
        ${rows.length
          ? rows.map((r) => this.renderRow(r))
          : html`<p class="muted">${t("count.nothingListed")}</p>`}
        <div class="spot-actions">
          ${open.length
            ? html`<button class="primary wide" @click=${() => this.edit(open.map((row) => ({ row, counted: row.expected })))}>
                ${CHECK} ${t("count.allCorrect")}
              </button>`
            : nothing}
          <button class="wide" @click=${() => (this._finder = !this._finder)} aria-expanded=${this._finder ? "true" : "false"}>
            ${t("count.addFound")}
          </button>
        </div>
        ${this._finder ? this.renderFinder(count, spot) : nothing}
      </div>
      <div class="bottom">
        <button ?disabled=${i === 0} @click=${() => this.goTo(i - 1)}>${t("common.back")}</button>
        <button class="primary" @click=${() => this.goTo(i + 1)}>
          ${i + 1 < steps.length ? t("count.next") : t("count.review")}
        </button>
      </div>
    `;
  }

  private renderRow(r: CountRow) {
    const cigar = this.index.cigars.get(r.cigar_id);
    const photo = cigarPhotoId(cigar);
    const correct = r.counted != null && r.counted === r.expected;
    const diff = r.counted != null ? r.counted - r.expected : 0;
    const shown = r.counted ?? r.expected;
    return html`<div class="crow ${r.counted == null ? "" : correct ? "is-ok" : "is-diff"}">
      <div class="row">
        ${photo
          ? html`<vitola-photo class="thumb" .hass=${this.hass} .photoId=${photo}></vitola-photo>`
          : html`<span class="thumb blank"></span>`}
        <div class="grow">
          <div class="name">${cigarName(cigar)}${r.found ? html` <span class="chip">${t("count.found")}</span>` : nothing}</div>
          <div class="muted">
            ${cigar && sizeText(this.hass, this.index.settings, cigar) ? html`${sizeText(this.hass, this.index.settings, cigar)} · ` : nothing}${t("count.expected", { expected: r.expected })}
            ${r.counted != null && !correct
              ? html` · <span class="bad">${diff > 0 ? "+" : "−"}${Math.abs(diff)}</span>`
              : nothing}
          </div>
        </div>
        ${r.found && !r.expected
          ? html`<button class="link" aria-label=${t("common.remove")} @click=${() => this.removeRow(r)}>${t("common.remove")}</button>`
          : nothing}
      </div>
      <div class="controls">
        <button
          class="tick"
          aria-pressed=${correct ? "true" : "false"}
          @click=${() => this.edit([{ row: r, counted: correct ? null : r.expected }])}
        >
          ${CHECK} ${t("count.correct")}
        </button>
        <div class="stepper" role="group" aria-label=${t("count.counted")}>
          <button aria-label=${t("count.oneFewer")} ?disabled=${shown <= 0} @click=${() => this.setCount(r, shown - 1)}>−</button>
          <input
            type="number"
            inputmode="numeric"
            min="0"
            aria-label=${t("count.counted")}
            .value=${r.counted == null ? "" : String(r.counted)}
            placeholder=${String(r.expected)}
            @change=${(e: Event) => {
              const v = (e.target as HTMLInputElement).value;
              this.edit([{ row: r, counted: v === "" ? null : Math.max(0, parseInt(v, 10) || 0) }]);
            }}
          />
          <button aria-label=${t("count.oneMore")} @click=${() => this.setCount(r, shown + 1)}>+</button>
        </div>
      </div>
    </div>`;
  }

  private async removeRow(r: CountRow) {
    const view = this._view;
    if (view) await this.call(() => countApi.removeRow(this.hass, view.count.id, r.id));
  }

  private renderFinder(count: StockCount, spot: Step) {
    const q = this._query.trim().toLowerCase();
    const here = new Set(rowsAt(count, spot).map((r) => r.cigar_id));
    const cigars = this.index.data.cigars
      .filter((c) => !here.has(c.id))
      .map((c) => ({ c, elsewhere: sourcesFor(this.index, count, c.id).reduce((n, h) => n + h.quantity, 0) }))
      .filter(({ c }) => !q || cigarName(c).toLowerCase().includes(q))
      .sort((a, b) => Number(b.elsewhere > 0) - Number(a.elsewhere > 0) || cigarName(a.c).localeCompare(cigarName(b.c)))
      .slice(0, 30);
    return html`<div class="finder">
      <input
        type="search"
        placeholder=${t("count.findCigar")}
        aria-label=${t("count.findCigar")}
        .value=${this._query}
        @input=${(e: Event) => (this._query = (e.target as HTMLInputElement).value)}
      />
      ${cigars.map(
        ({ c, elsewhere }) => html`<button class="pick" @click=${() => this.addFound(spot, c.id)}>
          <span class="grow">${cigarName(c)}</span>
          <span class="muted">${elsewhere ? t("count.elsewhereCount", { count: elsewhere }) : t("count.noneInStock")}</span>
        </button>`,
      )}
      <p class="muted">
        ${t("count.notInVitola")}
        <button class="link" @click=${() => navigate(this, { view: "purchase", humidorId: count.humidor_id })}>${t("count.addPurchase")}</button>
        ${t("count.putItOn", { spot: spotText(spot.shelf, spot.compartment, this.humidor) })}
      </p>
    </div>`;
  }

  private async addFound(spot: Step, cigarId: string) {
    const view = this._view;
    if (!view) return;
    this._finder = false;
    this._query = "";
    await this.call(() => countApi.addRow(this.hass, view.count.id, spot.shelf, spot.compartment, cigarId, 1));
  }

  // ----- review ---------------------------------------------------------------------------

  protected updated() {
    // Entering review: give each difference its likeliest reason, once.
    const view = this._view;
    if (!view || view.count.status !== "open" || this._done) return;
    const steps = this.steps(view.count);
    if (this._step < steps.length) return;
    const moved = incoming(view.count);
    const fixes = view.count.rows
      .filter((r) => r.counted != null)
      .map((row) => ({ row, n: need(row, moved) }))
      .filter(({ row, n }) => n !== 0 && !partsFit(row, n))
      .map(({ row, n }) => {
        if (!this.kindFits(row, n)) return { row, resolutions: defaultParts(this.index, view.count, row, n) };
        // One reason of the right kind: it just takes the new number of sticks.
        if (row.resolutions.length === 1) return { row, resolutions: [{ ...row.resolutions[0], quantity: Math.abs(n) }] };
        return null;
      })
      .filter((x): x is { row: CountRow; resolutions: CountPart[] } => x !== null);
    if (fixes.length) this.edit(fixes);
  }

  /** Reasons of the right kind are kept (the user is splitting them); only a wrong kind is replaced. */
  private kindFits(row: CountRow, n: number): boolean {
    const allowed: string[] = n < 0 ? FEWER : MORE;
    return row.resolutions.length > 0 && row.resolutions.every((p) => allowed.includes(p.action));
  }

  private renderReview(count: StockCount, h: Humidor, steps: Step[]) {
    const moved = incoming(count);
    const uncounted = count.rows.filter((r) => r.counted == null);
    // In walking order, like the count itself.
    const order = (r: CountRow) => steps.findIndex((s) => s.shelf === r.shelf && s.compartment === r.compartment);
    const diffs = count.rows.filter((r) => r.counted != null && need(r, moved) !== 0).sort((a, b) => order(a) - order(b));
    const off = count.rows.filter((r) => r.counted != null && r.counted !== r.expected).length;
    const settled = count.rows.filter((r) => r.counted != null && need(r, moved) === 0 && (moved.get(r.id) ?? 0) > 0);
    const ready = !uncounted.length && diffs.every((r) => partsFit(r, need(r, moved))) && !this._view?.changed.length;
    const firstOpen = steps.findIndex((s) => uncounted.some((r) => r.shelf === s.shelf && r.compartment === s.compartment));
    return html`
      <div class="card head">
        <div class="muted">${h.name} · ${scopeText(count)} · ${t("count.started", { ago: agoText(this.hass, count.started_at) })}</div>
        <h2>${t("count.review")}</h2>
        <div class="muted">${t("count.rowsTotal", { count: count.rows.length })} · ${t("count.differences", { count: off })}</div>
      </div>
      ${uncounted.length
        ? html`<div class="card warn">
            ${t("count.uncounted", { count: uncounted.length })}
            <button class="link" @click=${() => this.goTo(Math.max(0, firstOpen))}>${t("count.goThere")}</button>
          </div>`
        : nothing}
      ${!diffs.length && !uncounted.length
        ? html`<div class="card ok-card">
            <h2>${CHECK} ${t("count.everythingMatches")}</h2>
            <p class="muted">${t("count.matchesText")}</p>
          </div>`
        : nothing}
      ${diffs.map((r) => this.renderDiff(count, h, r, need(r, moved), moved.get(r.id) ?? 0))}
      ${settled.length
        ? html`<div class="card">
            <h3>${t("count.explainedTitle")}</h3>
            ${settled.map(
              (r) => html`<div class="muted">
                ${cigarName(this.index.cigars.get(r.cigar_id))} · ${spotText(r.shelf, r.compartment, h)}: ${t("count.movedHere", { count: moved.get(r.id) })}
              </div>`,
            )}
          </div>`
        : nothing}
      <div class="bottom">
        <button @click=${() => this.goTo(Math.max(0, steps.length - 1))}>${t("common.back")}</button>
        <button class="primary" ?disabled=${!ready || this._busy} @click=${this.apply}>
          ${diffs.length ? t("count.applyCount") : t("count.saveCount")}
        </button>
      </div>
    `;
  }

  private renderDiff(count: StockCount, h: Humidor, row: CountRow, n: number, movedIn: number) {
    const cigar = this.index.cigars.get(row.cigar_id);
    const parts = row.resolutions;
    const total = parts.reduce((s, p) => s + p.quantity, 0);
    const fits = partsFit(row, n);
    const setParts = (next: CountPart[]) => this.edit([{ row, resolutions: next }]);
    return html`<div class="card diff">
      <div class="row">
        <div class="grow">
          <div class="name">${cigarName(cigar)}</div>
          <div class="muted">
            ${spotText(row.shelf, row.compartment, h)} · ${t("count.expectedCounted", { expected: row.expected, counted: row.counted })}
            ${movedIn ? html` · ${t("count.movedHere", { count: movedIn })}` : nothing}
          </div>
        </div>
        <span class="chip ${n < 0 ? "minus" : "plus"}">${n < 0 ? t("count.missing", { count: Math.abs(n) }) : t("count.extra", { count: Math.abs(n) })}</span>
      </div>
      <h3>${n < 0 ? t("count.whatHappened") : t("count.whereFrom")}</h3>
      ${parts.map((p, i) => this.renderPart(count, row, n, p, i, setParts))}
      ${!fits
        ? html`<div class="bad small">${t("count.reasonsCover", { total, count: Math.abs(n) })}</div>`
        : nothing}
      ${Math.abs(n) > 1 && parts.length < Math.abs(n)
        ? html`<button class="link" @click=${() => setParts(this.split(parts, n))}>${t("count.split")}</button>`
        : nothing}
    </div>`;
  }

  private split(parts: CountPart[], n: number): CountPart[] {
    const next = parts.map((p) => ({ ...p }));
    const biggest = next.reduce((a, b) => (b.quantity > a.quantity ? b : a), next[0]);
    if (biggest && biggest.quantity > 1) biggest.quantity -= 1;
    const used = new Set(next.map((p) => p.action));
    const options: string[] = n < 0 ? FEWER : MORE;
    const action = (options.find((a) => !used.has(a as never)) ?? options[0]) as CountPart["action"];
    return [...next, { action, quantity: biggest && biggest.quantity >= 1 ? 1 : Math.abs(n) }];
  }

  private renderPart(
    count: StockCount,
    row: CountRow,
    n: number,
    part: CountPart,
    i: number,
    setParts: (next: CountPart[]) => void,
  ) {
    const parts = row.resolutions;
    const change = (values: Partial<CountPart>) =>
      setParts(parts.map((p, j) => (j === i ? ({ ...p, ...values } as CountPart) : p)));
    const options = (n < 0 ? FEWER : MORE) as CountPart["action"][];
    return html`<div class="part">
      ${parts.length > 1
        ? html`<div class="row">
            <div class="stepper small" role="group" aria-label=${t("count.sticksLabel")}>
              <button aria-label=${t("count.oneFewer")} ?disabled=${part.quantity <= 1} @click=${() => change({ quantity: part.quantity - 1 })}>−</button>
              <span class="qty">${part.quantity}</span>
              <button aria-label=${t("count.oneMore")} @click=${() => change({ quantity: part.quantity + 1 })}>+</button>
            </div>
            <span class="grow muted">${t("count.stickUnit", { count: part.quantity })}</span>
            <button class="link" @click=${() => setParts(parts.filter((_, j) => j !== i))}>${t("common.remove")}</button>
          </div>`
        : nothing}
      ${segmented(options, part.action, (a) => a && change(this.fresh(count, row, a, part.quantity)), {
        clearable: false,
        label: (a) => actionLabel(a),
      })}
      ${this.renderDetails(count, row, part, change, setParts, i)}
    </div>`;
  }

  /** A new reason of another kind, with what it needs filled in. */
  private fresh(count: StockCount, row: CountRow, action: CountPart["action"], quantity: number): CountPart {
    const base: CountPart = { action, quantity };
    if (action === "moved_here") base.holding_id = sourcesFor(this.index, count, row.cigar_id)[0]?.id ?? null;
    if (action === "quantity") {
      const own = Object.keys(row.holdings).map((id) => this.index.holdings.get(id)?.purchase_id).find(Boolean);
      base.purchase_id = own ?? purchasesOf(this.index, row.cigar_id)[0]?.id ?? null;
    }
    if (action === "still_here") {
      const p = purchasesOf(this.index, row.cigar_id).find((x) =>
        (["smoked", "given_away", "written_off"] as TakeBack[]).some((f) => takeBackAvailable(this.index, x, f) > 0),
      );
      base.purchase_id = p?.id ?? null;
      base.from = p
        ? (["smoked", "given_away", "written_off"] as TakeBack[]).find((f) => takeBackAvailable(this.index, p, f) > 0) ?? null
        : null;
    }
    if (action === "written_off") base.reason = "unknown";
    if (action === "moved") {
      const other = this.index.data.humidors.find((h) => h.id !== count.humidor_id && !h.archived);
      base.humidor_id = other?.id ?? count.humidor_id;
    }
    return base;
  }

  private renderDetails(
    count: StockCount,
    row: CountRow,
    part: CountPart,
    change: (values: Partial<CountPart>) => void,
    setParts: (next: CountPart[]) => void,
    i: number,
  ) {
    const date = (labelText: string) => html`<label class="field">
      ${labelText}
      <input type="date" .value=${part.on ?? ""} @change=${(e: Event) => change({ on: (e.target as HTMLInputElement).value || null })} />
    </label>`;
    switch (part.action) {
      case "smoked":
        return html`<div class="fields">${date(t("count.smokedOn"))}</div>
          <div class="muted small">${t("count.smokedNote")}</div>`;
      case "given_away":
        return html`<div class="fields">
          <label class="field">
            ${t("count.givenTo")}
            <input .value=${part.to ?? ""} @change=${(e: Event) => change({ to: (e.target as HTMLInputElement).value })} />
          </label>
          ${date(t("count.givenOn"))}
        </div>`;
      case "written_off":
        return html`${segmented(["lost", "damaged", "unknown"] as const, part.reason ?? "unknown", (r) => r && change({ reason: r }), {
            clearable: false,
            label: (r) => reasonLabel(r),
          })}
          <div class="fields">${date(t("count.noticedOn"))}</div>
          <div class="muted small">${t("count.writtenOffNote")}</div>`;
      case "moved":
        return this.renderMoveTo(count, row, part, change);
      case "moved_here":
        return this.renderMoveFrom(count, row, part, change, setParts, i);
      case "still_here":
        return this.renderStillHere(row, part, change);
      case "quantity": {
        const purchases = purchasesOf(this.index, row.cigar_id);
        return html`<label class="field">
            ${t("count.purchase")}
            <select @change=${(e: Event) => change({ purchase_id: (e.target as HTMLSelectElement).value })}>
              ${purchases.map((p) => html`<option value=${p.id} ?selected=${p.id === part.purchase_id}>${this.purchaseText(p.id)}</option>`)}
            </select>
          </label>
          <div class="muted small">${t("count.quantityNote")}</div>`;
      }
    }
  }

  private purchaseText(id: string): string {
    const p = this.index.purchases.get(id);
    if (!p) return "";
    const store = p.store_id ? this.index.stores.get(p.store_id)?.name : "";
    const day = p.received_on ?? p.ordered_on ?? p.created_at.slice(0, 10);
    return [t("count.bought", { count: p.quantity }), dateText(this.hass, day), store].filter(Boolean).join(" · ");
  }

  private renderMoveTo(count: StockCount, row: CountRow, part: CountPart, change: (v: Partial<CountPart>) => void) {
    const spots: { value: string; text: string; inCount: boolean }[] = [];
    for (const h of this.index.data.humidors.filter((x) => !x.archived || x.id === count.humidor_id)) {
      const add = (shelf: string | null, compartment: string | null) => {
        if (h.id === count.humidor_id && shelf === row.shelf && compartment === row.compartment) return;
        const inCount = inScope(count, h.id, shelf);
        const where = `${h.name}${shelf ? ` · ${spotText(shelf, compartment)}` : ""}`;
        spots.push({
          value: JSON.stringify([h.id, shelf, compartment]),
          text: inCount ? t("count.inThisCount", { where }) : where,
          inCount,
        });
      };
      add(null, null);
      for (const shelf of h.shelves) {
        add(shelf, null);
        for (const c of h.compartments?.[shelf] ?? []) add(shelf, c);
      }
    }
    const current = JSON.stringify([part.humidor_id ?? null, part.shelf || null, part.shelf ? part.compartment || null : null]);
    const target = spots.find((s) => s.value === current);
    return html`<label class="field">
        ${t("count.movedTo")}
        <select
          @change=${(e: Event) => {
            const [humidor_id, shelf, compartment] = JSON.parse((e.target as HTMLSelectElement).value);
            change({ humidor_id, shelf, compartment });
          }}
        >
          ${!target ? html`<option selected disabled value="">${t("count.pickWhere")}</option>` : nothing}
          ${spots.map((s) => html`<option value=${s.value} ?selected=${s.value === current}>${s.text}</option>`)}
        </select>
      </label>
      ${target?.inCount ? html`<div class="muted small">${t("count.countThereToo")}</div>` : nothing}`;
  }

  private renderMoveFrom(
    count: StockCount,
    row: CountRow,
    part: CountPart,
    change: (v: Partial<CountPart>) => void,
    setParts: (next: CountPart[]) => void,
    i: number,
  ) {
    const moved = incoming(count);
    const sources = sourcesFor(this.index, count, row.cigar_id);
    // Rows in this count that came up short of the same cigar: the sticks may have come from there.
    const short = count.rows.filter((r) => r.id !== row.id && r.cigar_id === row.cigar_id && need(r, moved) < 0);
    const holdingText = (id: string) => {
      const x = this.index.holdings.get(id);
      if (!x) return "";
      const h = this.index.humidors.get(x.humidor_id);
      return `${h?.name ?? ""}${x.shelf ? ` · ${spotText(x.shelf, x.compartment ?? null)}` : ""} · ${t("count.there", { count: x.quantity })}`;
    };
    if (!sources.length && !short.length) {
      return html`<div class="muted small">${t("count.noStockElsewhere")}</div>`;
    }
    return html`<label class="field">
      ${t("count.cameFrom")}
      <select
        @change=${(e: Event) => {
          const value = (e.target as HTMLSelectElement).value;
          if (value.startsWith("row:")) {
            const other = count.rows.find((r) => r.id === value.slice(4))!;
            const short = -need(other, moved);
            const n = Math.min(part.quantity, short);
            // Say it on the short row instead ("moved to here"); this row's extra is then explained.
            const there: CountPart[] = [
              { action: "moved", quantity: n, humidor_id: count.humidor_id, shelf: row.shelf, compartment: row.compartment },
            ];
            if (short > n) there.push({ action: "smoked", quantity: short - n });
            this.edit([
              { row: other, resolutions: there },
              { row, resolutions: row.resolutions.filter((_, j) => j !== i) },
            ]);
          } else {
            change({ holding_id: value });
          }
        }}
      >
        ${!part.holding_id ? html`<option selected disabled value="">${t("count.pickWhere")}</option>` : nothing}
        ${short.map(
          (r) => html`<option value=${`row:${r.id}`}>
            ${t("count.shortInCount", { spot: spotText(r.shelf, r.compartment, this.humidor), count: -need(r, moved) })}
          </option>`,
        )}
        ${sources.map((s) => html`<option value=${s.id} ?selected=${s.id === part.holding_id}>${holdingText(s.id)}</option>`)}
      </select>
    </label>`;
  }

  private renderStillHere(row: CountRow, part: CountPart, change: (v: Partial<CountPart>) => void) {
    const kinds: TakeBack[] = ["smoked", "given_away", "written_off"];
    const purchases = purchasesOf(this.index, row.cigar_id).filter((p) =>
      kinds.some((k) => takeBackAvailable(this.index, p, k) > 0),
    );
    if (!purchases.length) {
      return html`<div class="muted small">${t("count.noTakeBack")}</div>`;
    }
    const p = this.index.purchases.get(part.purchase_id ?? "") ?? purchases[0];
    const available = kinds.filter((k) => takeBackAvailable(this.index, p, k) > 0);
    return html`<label class="field">
        ${t("count.purchase")}
        <select @change=${(e: Event) => change({ purchase_id: (e.target as HTMLSelectElement).value, from: null })}>
          ${purchases.map((x) => html`<option value=${x.id} ?selected=${x.id === p.id}>${this.purchaseText(x.id)}</option>`)}
        </select>
      </label>
      <div class="muted small">${t("count.markedAs")}</div>
      ${segmented(available, part.from ?? null, (f) => change({ purchase_id: p.id, from: f }), {
        clearable: false,
        label: (k) => t("count.takeBackOption", { label: actionLabel(k), count: takeBackAvailable(this.index, p, k) }),
      })}
      ${part.from == null ? html`<div class="bad small">${t("count.pickOne")}</div>` : nothing}
      <div class="muted small">${t("count.reviewStays")}</div>`;
  }

  // ----- finish -----------------------------------------------------------------------------

  private apply = async () => {
    const view = this._view;
    if (!view) return;
    this._busy = true;
    this._error = "";
    try {
      this._done = await countApi.apply(this.hass, view.count.id);
    } catch (err) {
      this._error = errorText(err);
      await this.fetch(false); // shows what changed, if that was it
    } finally {
      this._busy = false;
    }
  };

  private discard = async () => {
    const view = this._view;
    if (!view || !confirm(t("count.discardConfirm"))) return;
    try {
      await countApi.discard(this.hass, view.count.id);
      navigate(this, { view: "humidors" }, true);
    } catch (err) {
      this._error = errorText(err);
    }
  };

  private renderDone(record: StockCount) {
    const n = record.differences.length;
    return html`<div class="card ok-card">
      <h2>${CHECK} ${n ? t("count.doneApplied") : t("count.doneSaved")}</h2>
      <p>
        ${n
          ? t("count.doneFixed", { rows: t("count.rowsChecked", { count: record.rows_checked }), count: n })
          : t("count.doneMatched", { rows: t("count.rowsChecked", { count: record.rows_checked }) })}
        ${t("count.doneMatches", { name: record.humidor_name })}
      </p>
      <div class="actions">
        <button @click=${() => navigate(this, { view: "count-history", humidorId: record.humidor_id }, true)}>${t("count.pastCounts")}</button>
        <button class="primary" @click=${() => navigate(this, { view: "humidors" }, true)}>${t("common.done")}</button>
      </div>
    </div>`;
  }

  static styles = [
    shared,
    css`
      .head h2 {
        margin: 2px 0 8px;
      }
      .progress {
        height: 6px;
        border-radius: 3px;
        background: var(--divider-color);
        overflow: hidden;
        margin-bottom: 6px;
      }
      .progress span {
        display: block;
        height: 100%;
        background: var(--primary-color);
        transition: width 0.2s;
      }
      .small {
        font-size: 13px;
      }
      svg {
        width: 20px;
        height: 20px;
        fill: currentColor;
        vertical-align: -4px;
      }
      .crow {
        padding: 12px 0;
        border-bottom: 1px solid var(--divider-color);
      }
      .crow:last-of-type {
        border-bottom: none;
      }
      .name {
        font-weight: 500;
      }
      .thumb {
        width: 44px;
        height: 44px;
        flex: none;
        border-radius: 6px;
      }
      .thumb.blank {
        background: var(--secondary-background-color);
      }
      .controls {
        display: flex;
        gap: 10px;
        margin-top: 10px;
      }
      .tick {
        flex: 1;
        min-height: 48px;
        font-size: 16px;
        border-radius: 24px;
        color: var(--primary-text-color);
      }
      .tick[aria-pressed="true"] {
        background: var(--success-color, #43a047);
        border-color: var(--success-color, #43a047);
        color: #fff;
      }
      .is-diff .tick {
        border-color: var(--warning-color, #ffa600);
      }
      .stepper {
        display: flex;
        align-items: center;
        border: 1px solid var(--divider-color);
        border-radius: 24px;
        overflow: hidden;
      }
      .stepper button {
        border: none;
        border-radius: 0;
        width: 48px;
        min-height: 48px;
        font-size: 22px;
        padding: 0;
        color: var(--primary-text-color);
      }
      .stepper input {
        width: 52px;
        border: none;
        border-radius: 0;
        text-align: center;
        background: transparent;
        padding: 0;
        min-height: 48px;
        -moz-appearance: textfield;
      }
      .stepper input::-webkit-inner-spin-button,
      .stepper input::-webkit-outer-spin-button {
        -webkit-appearance: none;
      }
      .is-diff .stepper {
        border-color: var(--warning-color, #ffa600);
      }
      .stepper.small button {
        width: 40px;
        min-height: 36px;
      }
      .qty {
        min-width: 28px;
        text-align: center;
        font-weight: 500;
      }
      .spot-actions {
        display: flex;
        flex-direction: column;
        gap: 8px;
        margin-top: 12px;
      }
      .wide {
        min-height: 48px;
        font-size: 15px;
      }
      .finder {
        display: flex;
        flex-direction: column;
        gap: 6px;
        margin-top: 12px;
      }
      .pick {
        display: flex;
        gap: 8px;
        align-items: center;
        text-align: left;
        min-height: 48px;
        color: var(--primary-text-color);
        border-radius: 12px;
      }
      .bottom {
        position: sticky;
        bottom: 0;
        z-index: 1;
        display: flex;
        gap: 12px;
        padding: 12px 0 calc(12px + env(safe-area-inset-bottom));
        background: var(--primary-background-color);
      }
      .bottom button {
        flex: 1;
        min-height: 52px;
        font-size: 16px;
        border-radius: 26px;
      }
      .leave {
        display: flex;
        justify-content: space-between;
        margin-top: 8px;
      }
      .warn {
        border-color: var(--warning-color, #ffa600);
      }
      .warn ul {
        padding-left: 20px;
        margin: 8px 0 12px;
      }
      .ok-card h2 {
        color: var(--success-color, #43a047);
      }
      .diff h3 {
        margin-top: 12px;
      }
      .chip.minus {
        background: rgba(219, 68, 55, 0.15);
        color: var(--error-color, #db4437);
      }
      .chip.plus {
        background: rgba(255, 166, 0, 0.18);
        color: var(--primary-text-color);
      }
      .part {
        display: flex;
        flex-direction: column;
        gap: 8px;
        padding: 10px 0;
        border-top: 1px dashed var(--divider-color);
      }
      h3 + .part {
        border-top: none;
      }
      .part .field {
        margin-bottom: 0;
      }
    `,
  ];
}
define("vitola-count-view", VitolaCountView);
