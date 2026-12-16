// Screen 6: settings — score scale, weather entity, your own flavor tags, places.

import { define } from "./define";
import { LitElement, html, css, nothing } from "lit";
import "./band-scan-settings";
import { api, type ExportKind, type Hass, type Index, type Settings } from "./api";
import { goalField, goalValues } from "./aging";
import { entitySelect } from "./entities";
import { dateTimeText, errorText, label } from "./format";
import { navigate } from "./nav";
import "./restore-card";
import { segmented } from "./segmented";
import "./guest-list";
import { shared } from "./styles";

const SCALES = ["100", "10", "5"] as const;
const SCALE_LABELS: Record<string, string> = { "100": "100 points", "10": "10 points", "5": "5 stars" };

export class VitolaSettingsView extends LitElement {
  static properties = {
    hass: { attribute: false },
    index: { attribute: false },
    _flavor: { state: true },
    _error: { state: true },
  };
  hass!: Hass;
  index!: Index;
  _flavor = "";
  _error = "";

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
    if (!confirm("Remove everything this import added?")) return;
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
      <div class="row">
        <h3 class="grow">Import</h3>
        <button class="link" @click=${() => navigate(this, { view: "import" })}>From My Humidor</button>
      </div>
      <p class="muted">Adds cigars, stock and reviews from a My Humidor backup. Nothing already in Vitola is overwritten.</p>
      ${imports.map((i) => {
        const c = i.counts;
        return html`<div class="line static">
          <span class="grow">
            ${dateTimeText(this.hass, i.created_at)}
            <span class="muted">· ${c.cigars} cigars, ${c.sticks} sticks, ${c.reviews} reviews</span>
          </span>
          ${i.undone_at
            ? html`<span class="muted">Undone</span>`
            : html`<button class="link danger" @click=${() => this.undo(i.id)}>Undo</button>`}
        </div>`;
      })}
    </div>`;
  }

  render() {
    const s = this.index.settings;
    return html`
      ${this._error ? html`<div class="error-box">${this._error}</div>` : nothing}

      <div class="card">
        <h3>Score</h3>
        ${segmented(SCALES, s.score_scale, (x) => x && this.save({ score_scale: x }), {
          clearable: false,
          label: (x) => SCALE_LABELS[x],
        })}
        <p class="muted">Changing the scale converts every score; nothing is lost.</p>
      </div>

      <div class="card">
        <h3>Rest after shipping</h3>
        <div class="fields">
          ${goalField(
            "Default rest goal",
            { amount: s.default_aging_goal == null ? "" : String(s.default_aging_goal), unit: s.default_aging_goal_unit ?? "weeks" },
            (amount, unit) => {
              const goal = goalValues(amount, unit);
              this.save({ default_aging_goal: goal.aging_goal, default_aging_goal_unit: goal.aging_goal_unit });
            },
          )}
        </div>
        <p class="muted">
          New purchases get this rest goal unless their cigar has its own. Each purchase shows fresh, resting or
          ready, and Home Assistant gets a "ready to smoke" event when the goal is reached.
        </p>
      </div>

      <div class="card">
        <h3>Weather at home</h3>
        <div class="fields">
          ${entitySelect(this.hass, "Weather entity", s.weather_entity, (id) => id.startsWith("weather."), (x) => this.save({ weather_entity: x }))}
        </div>
        <p class="muted">Used for outdoor smokes at home: temperature, humidity, wind, gusts and the weather at the time.</p>
      </div>

      <div class="card">
        <h3>Weather away from home</h3>
        <label class="check">
          <input
            type="checkbox"
            .checked=${!!s.online_weather}
            @change=${(e: Event) => this.save({ online_weather: (e.target as HTMLInputElement).checked })}
          />
          Look up the weather for outdoor smokes away from home
        </label>
        <p class="muted">
          Sends the place's coordinates (rounded to about 1 km) and the time of the smoke to Open-Meteo
          (open-meteo.com), a free weather service, which returns the temperature, humidity, wind and weather for that
          hour. Only for away places with coordinates; nothing is sent while this is off. Weather data by
          Open-Meteo.com, CC BY 4.0.
        </p>
      </div>

      <vitola-band-scan-settings .hass=${this.hass} .settings=${s}></vitola-band-scan-settings>

      <div class="card">
        <h3>Calendar</h3>
        <label class="check">
          <input
            type="checkbox"
            .checked=${!!s.calendar_smokes}
            @change=${(e: Event) => this.save({ calendar_smokes: (e.target as HTMLInputElement).checked })}
          />
          Show smokes on the Vitola calendar
        </label>
        <p class="muted">
          The Vitola calendar always shows when purchases are ready to smoke and when humidification is due. With this on,
          it also shows each smoke from the journal, with its score. Anyone who can see the calendar sees them.
        </p>
      </div>

      <div class="card">
        <div class="row">
          <h3 class="grow">Labels and tags</h3>
          <button class="link" @click=${() => navigate(this, { view: "labels" })}>Open</button>
        </div>
        <p class="muted">Print QR labels for humidors, shelves and boxes, and link Home Assistant's NFC tags to them.</p>
      </div>

      <div class="card">
        <div class="row">
          <h3 class="grow">Places</h3>
          <button class="link" @click=${() => navigate(this, { view: "place-form" })}>Add place</button>
        </div>
        ${this.index.data.places.map((p) => {
          const linked = [p.temperature_entity, p.humidity_entity, p.pm25_entity].filter(Boolean).length;
          return html`<div class="line" @click=${() => navigate(this, { view: "place-form", id: p.id })}>
            <span class="grow">${p.name}</span>
            <span class="muted">${label(p.setting)}${p.is_home ? (linked ? ` · ${linked} sensor${linked > 1 ? "s" : ""}` : " · home") : " · away"}</span>
          </div>`;
        })}
      </div>

      <vitola-guest-list .hass=${this.hass} .index=${this.index}></vitola-guest-list>

      <div class="card">
        <h3>Export</h3>
        <p class="muted">Everything as one zip (to keep or move to another Home Assistant), or as spreadsheets.</p>
        <div class="row wrap">
          <button @click=${() => this.download("zip")}>Everything with photos</button>
          <button @click=${() => this.download("zip-no-photos")}>Without photos</button>
          <button @click=${() => this.download("stock.csv")}>Stock (CSV)</button>
          <button @click=${() => this.download("journal.csv")}>Journal (CSV)</button>
          <button @click=${() => navigate(this, { view: "print" })}>Print list</button>
        </div>
      </div>

      <vitola-restore-card .hass=${this.hass} .index=${this.index}></vitola-restore-card>

      ${this.renderImports()}

      <div class="card">
        <h3>Your flavors</h3>
        <p class="muted">Added to the flavor wheel under "Yours".</p>
        <div class="row wrap chips">
          ${s.custom_flavors.map(
            (tag) => html`<span class="chip">${tag}
              <button class="link x" aria-label=${`Remove ${tag}`} @click=${() => this.save({ custom_flavors: s.custom_flavors.filter((t) => t !== tag) })}>✕</button>
            </span>`,
          )}
        </div>
        <form class="row" @submit=${this.addFlavor}>
          <input class="grow" .value=${this._flavor} placeholder="e.g. barnyard" @input=${(e: InputEvent) => (this._flavor = (e.target as HTMLInputElement).value)} />
          <button type="submit">Add</button>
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
