// Screen 6: settings — score scale, length unit, weather entity, your own flavor tags, places.

import { define } from "./define";
import { LitElement, html, css, nothing } from "lit";
import "./band-scan-settings";
import { readOnlyNote } from "./access";
import { api, type ExportKind, type Hass, type Index, type Settings } from "./api";
import { gatheringApi, type User } from "./gathering-api";
import { goalField, goalValues, windowField, windowInput, windowValues } from "./aging";
import { entitySelect } from "./entities";
import { dateTimeText, enumLabel, errorText, t } from "./format";
import { navigate } from "./nav";
import "./restore-card";
import { segmented } from "./segmented";
import "./drink-list";
import "./guest-list";
import { shared } from "./styles";

const SCALES = ["100", "10", "5"] as const;
const SCALE_KEYS = { "100": "settings.scale100", "10": "settings.scale10", "5": "settings.scale5" } as const;
const LENGTH_UNITS = ["auto", "mm", "in"] as const;
const LENGTH_KEYS = { auto: "settings.lengthAuto", mm: "settings.lengthMm", in: "settings.lengthInches" } as const;

export class VitolaSettingsView extends LitElement {
  static properties = {
    hass: { attribute: false },
    index: { attribute: false },
    _flavor: { state: true },
    _error: { state: true },
    _users: { state: true },
  };
  hass!: Hass;
  index!: Index;
  _flavor = "";
  _error = "";
  _users: User[] = [];

  connectedCallback() {
    super.connectedCallback();
    if (this.index?.data.access?.admin) {
      gatheringApi.users(this.hass).then((u) => (this._users = u)).catch(() => undefined);
    }
  }

  private async save(values: Partial<Settings>) {
    this._error = "";
    try {
      await api.settings(this.hass, values);
    } catch (err) {
      this._error = errorText(err);
    }
  }

  private addFlavor = (e: Event) => {
    e.preventDefault();
    const tag = this._flavor.trim().toLowerCase();
    const mine = this.index.settings.custom_flavors;
    const builtIn = Object.values(this.index.data.flavor_wheel).flat();
    if (!tag || mine.includes(tag) || builtIn.includes(tag)) {
      this._flavor = "";
      return;
    }
    this._flavor = "";
    this.save({ custom_flavors: [...mine, tag] });
  };

  private async download(kind: ExportKind) {
    this._error = "";
    try {
      await api.download(this.hass, kind);
    } catch (err) {
      this._error = errorText(err);
    }
  }

  private async undo(id: string) {
    if (!confirm(t("settings.importUndoConfirm"))) return;
    this._error = "";
    try {
      await api.importUndo(this.hass, id);
    } catch (err) {
      this._error = errorText(err);
    }
  }

  private renderImports() {
    const imports = [...(this.index.data.imports ?? [])].sort((a, b) => b.created_at.localeCompare(a.created_at));
    return html`<div class="card">
      <div class="row title-row">
        <h3 class="grow">${t("settings.importTitle")}</h3>
        <button class="link" @click=${() => navigate(this, { view: "import-csv" })}>${t("settings.importFromCsv")}</button>
        <button class="link" @click=${() => navigate(this, { view: "import" })}>${t("settings.importFrom")}</button>
      </div>
      <p class="muted">${t("settings.importText")}</p>
      ${imports.map((i) => {
        const c = i.counts;
        return html`<div class="line static">
          <span class="grow">
            ${dateTimeText(this.hass, i.created_at)}
            <span class="muted">· ${i.source === "csv" ? t("settings.importSourceCsv") : t("settings.importSourceMyHumidor")}</span>
            <span class="muted">· ${t("settings.importCounts", { cigars: c.cigars, sticks: c.sticks, reviews: c.reviews })}</span>
          </span>
          ${i.undone_at
            ? html`<span class="muted">${t("settings.undone")}</span>`
            : html`<button class="link danger" @click=${() => this.undo(i.id)}>${t("settings.undo")}</button>`}
        </div>`;
      })}
    </div>`;
  }

  /** Who can edit (SPEC §3a): admins pick the HA users who may only read. */
  private renderAccess() {
    if (!this.index.data.access?.admin) return nothing;
    const readOnly = this.index.settings.read_only_users ?? [];
    const set = (id: string, on: boolean) =>
      this.save({ read_only_users: on ? [...readOnly.filter((x) => x !== id), id] : readOnly.filter((x) => x !== id) });
    const users = [...this._users].sort((a, b) => a.name.localeCompare(b.name));
    return html`<div class="card">
      <h3>${t("access.settingsTitle")}</h3>
      <p class="muted">${t("access.settingsText")}</p>
      ${users.map(
        (u) => html`<div class="line static">
          <span class="grow">${u.name || u.id}</span>
          ${u.admin
            ? html`<span class="muted">${t("access.admin")}</span>`
            : html`<label class="check">
                <input
                  type="checkbox"
                  aria-label=${t("access.readOnlyAria", { name: u.name || u.id })}
                  .checked=${readOnly.includes(u.id)}
                  @change=${(e: Event) => set(u.id, (e.target as HTMLInputElement).checked)}
                />
                ${t("access.readOnly")}
              </label>`}
        </div>`,
      )}
    </div>`;
  }

  /** The guest page (SPEC §13.6). Only an admin can let it be reached from the internet. */
  private renderGuestPage() {
    const s = this.index.settings;
    return html`<div class="card">
      <div class="row">
        <h3 class="grow">${t("guestHost.title")}</h3>
        <button class="link" @click=${() => navigate(this, { view: "guest" })}>${t("settings.open")}</button>
      </div>
      <p class="muted">${t("guestHost.intro")}</p>
      ${this.index.data.access?.admin
        ? html`<label class="check">
              <input
                type="checkbox"
                .checked=${!!s.guest_remote}
                @change=${(e: Event) => this.save({ guest_remote: (e.target as HTMLInputElement).checked })}
              />
              ${t("guestHost.remoteCheck")}
            </label>
            <p class="muted">${t("guestHost.remoteText")}</p>
            <p class="muted">${t("guestHost.proxyText")}</p>`
        : nothing}
    </div>`;
  }

  /** A read-only viewer (SPEC §3a): the line, and what reads: export and the print list. */
  private renderReadOnly() {
    return html`
      ${this._error ? html`<div class="error-box">${this._error}</div>` : nothing}
      ${readOnlyNote()}
      ${this.renderExport()}
    `;
  }

  private renderExport() {
    return html`<div class="card">
      <h3>${t("settings.exportTitle")}</h3>
      <p class="muted">${t("settings.exportText")}</p>
      <div class="row wrap">
        <button @click=${() => this.download("zip")}>${t("settings.exportZip")}</button>
        <button @click=${() => this.download("zip-no-photos")}>${t("settings.exportNoPhotos")}</button>
        <button @click=${() => this.download("stock.csv")}>${t("settings.exportStock")}</button>
        <button @click=${() => this.download("journal.csv")}>${t("settings.exportJournal")}</button>
        <button @click=${() => navigate(this, { view: "print" })}>${t("settings.printList")}</button>
      </div>
    </div>`;
  }

  render() {
    if (this.index.readOnly) return this.renderReadOnly();
    const s = this.index.settings;
    return html`
      ${this._error ? html`<div class="error-box">${this._error}</div>` : nothing}

      ${this.renderAccess()}

      <div class="card">
        <h3>${t("settings.scoreTitle")}</h3>
        ${segmented(SCALES, s.score_scale, (x) => x && this.save({ score_scale: x }), {
          clearable: false,
          label: (x) => t(SCALE_KEYS[x]),
        })}
        <p class="muted">${t("settings.scoreText")}</p>
      </div>

      <div class="card">
        <h3>${t("settings.lengthTitle")}</h3>
        ${segmented(LENGTH_UNITS, s.length_unit ?? "auto", (x) => x && this.save({ length_unit: x }), {
          clearable: false,
          label: (x) => t(LENGTH_KEYS[x]),
        })}
        <p class="muted">${t("settings.lengthText")}</p>
      </div>

      <div class="card">
        <h3>${t("settings.restTitle")}</h3>
        <div class="fields">
          ${goalField(
            t("settings.restGoal"),
            { amount: s.default_aging_goal == null ? "" : String(s.default_aging_goal), unit: s.default_aging_goal_unit ?? "weeks" },
            (amount, unit) => {
              const goal = goalValues(amount, unit);
              this.save({ default_aging_goal: goal.aging_goal, default_aging_goal_unit: goal.aging_goal_unit });
            },
          )}
        </div>
        <p class="muted">${t("settings.restText")}</p>
      </div>

      <div class="card">
        <h3>${t("settings.smokeByTitle")}</h3>
        <div class="fields">
          ${windowField(
            t("settings.smokeWithin"),
            windowInput({ smoke_window: s.default_smoke_window, smoke_window_unit: s.default_smoke_window_unit }),
            (value) => {
              const w = windowValues(value);
              this.save({ default_smoke_window: w.smoke_window, default_smoke_window_unit: w.smoke_window_unit });
            },
            "",
          )}
        </div>
        <p class="muted">${t("settings.smokeByText")}</p>
      </div>

      <div class="card">
        <h3>${t("settings.weatherHomeTitle")}</h3>
        <div class="fields">
          ${entitySelect(this.hass, t("settings.weatherEntity"), s.weather_entity, (id) => id.startsWith("weather."), (x) => this.save({ weather_entity: x }))}
        </div>
        <p class="muted">${t("settings.weatherHomeText")}</p>
      </div>

      <div class="card">
        <h3>${t("settings.weatherAwayTitle")}</h3>
        <label class="check">
          <input
            type="checkbox"
            .checked=${!!s.online_weather}
            @change=${(e: Event) => this.save({ online_weather: (e.target as HTMLInputElement).checked })}
          />
          ${t("settings.weatherAwayCheck")}
        </label>
        <p class="muted">${t("settings.weatherAwayText")}</p>
      </div>

      <div class="card">
        <h3>${t("where.settingsTitle")}</h3>
        <label class="check">
          <input
            type="checkbox"
            .checked=${!!s.use_location}
            @change=${(e: Event) => this.save({ use_location: (e.target as HTMLInputElement).checked })}
          />
          ${t("where.settingsCheck")}
        </label>
        <p class="muted">${t("where.settingsText")}</p>
      </div>

      <vitola-band-scan-settings .hass=${this.hass} .settings=${s}></vitola-band-scan-settings>

      <div class="card">
        <h3>${t("settings.calendarTitle")}</h3>
        <label class="check">
          <input
            type="checkbox"
            .checked=${!!s.calendar_smokes}
            @change=${(e: Event) => this.save({ calendar_smokes: (e.target as HTMLInputElement).checked })}
          />
          ${t("settings.calendarCheck")}
        </label>
        <p class="muted">${t("settings.calendarText")}</p>
      </div>

      ${this.renderGuestPage()}

      <div class="card">
        <div class="row">
          <h3 class="grow">${t("settings.labelsTitle")}</h3>
          <button class="link" @click=${() => navigate(this, { view: "labels" })}>${t("settings.open")}</button>
        </div>
        <p class="muted">${t("settings.labelsText")}</p>
      </div>

      <div class="card">
        <div class="row">
          <h3 class="grow">${t("settings.suppliesTitle")}</h3>
          <button class="link" @click=${() => navigate(this, { view: "supplies" })}>${t("settings.open")}</button>
        </div>
        <p class="muted">${t("settings.suppliesText")}</p>
      </div>

      <div class="card">
        <div class="row">
          <h3 class="grow">${t("settings.placesTitle")}</h3>
          <button class="link" @click=${() => navigate(this, { view: "place-form" })}>${t("settings.addPlace")}</button>
        </div>
        ${this.index.data.places.map((p) => {
          const linked = [p.temperature_entity, p.humidity_entity, p.pm25_entity, p.voc_entity, p.co2_entity].filter(Boolean).length;
          return html`<div class="line" @click=${() => navigate(this, { view: "place-form", id: p.id })}>
            <span class="grow">${p.name}</span>
            <span class="muted">${enumLabel("setting", p.setting)} · ${p.is_home ? (linked ? t("settings.placeSensors", { count: linked }) : t("settings.placeHome")) : t("settings.placeAway")}</span>
          </div>`;
        })}
      </div>

      <vitola-guest-list .hass=${this.hass} .index=${this.index}></vitola-guest-list>
      <vitola-drink-list .hass=${this.hass} .index=${this.index}></vitola-drink-list>

      ${this.renderExport()}

      <vitola-restore-card .hass=${this.hass} .index=${this.index}></vitola-restore-card>

      ${this.renderImports()}

      <div class="card">
        <h3>${t("settings.flavorsTitle")}</h3>
        <p class="muted">${t("settings.flavorsText")}</p>
        <div class="row wrap chips">
          ${s.custom_flavors.map(
            (tag) => html`<span class="chip">${tag}
              <button class="link x" aria-label=${t("settings.removeFlavor", { tag })} @click=${() => this.save({ custom_flavors: s.custom_flavors.filter((x) => x !== tag) })}>✕</button>
            </span>`,
          )}
        </div>
        <form class="row" @submit=${this.addFlavor}>
          <input class="grow" .value=${this._flavor} placeholder=${t("settings.flavorPlaceholder")} @input=${(e: InputEvent) => (this._flavor = (e.target as HTMLInputElement).value)} />
          <button type="submit">${t("common.add")}</button>
        </form>
      </div>
    `;
  }

  static styles = [
    shared,
    css`
      h3 {
        margin-top: 0;
      }
      .check {
        display: flex;
        align-items: center;
        gap: 8px;
      }
      .check input {
        width: 20px;
        height: 20px;
        flex: none;
      }
      .line {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 10px 0;
        border-bottom: 1px solid var(--divider-color);
        cursor: pointer;
      }
      .line.static {
        cursor: default;
      }
      .line:last-child {
        border-bottom: none;
      }
      .chips {
        margin-bottom: 10px;
      }
      .chip {
        font-size: 14px;
        padding: 2px 4px 2px 10px;
      }
      .x {
        padding: 0 4px;
        color: var(--secondary-text-color);
      }
    `,
  ];
}
define("vitola-settings-view", VitolaSettingsView);
