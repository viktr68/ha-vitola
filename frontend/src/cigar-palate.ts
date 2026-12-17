// A cigar's flavor profile on its page (SPEC §9h): the radar from all its reviews (or only yours),
// its top tags, and "Compare with…" another cigar on the same radar. The server adds it up.

import { define } from "./define";
import { LitElement, html, css, nothing } from "lit";
import type { Hass, Index } from "./api";
import { barRows, barStyles } from "./charts";
import { cigarName, errorText, t } from "./format";
import { flavoredCigars, groupLabels, hasFlavors, palateApi, percent, reviewer, tagLabel, type PalateProfile } from "./palate-api";
import "./radar";
import { segmented } from "./segmented";
import { shared } from "./styles";

const TOP = 5;
type Whose = "all" | "mine";

export class VitolaCigarPalate extends LitElement {
  static properties = {
    hass: { attribute: false },
    index: { attribute: false },
    cigarId: { attribute: false },
    _whose: { state: true },
    _compareId: { state: true },
    _profiles: { state: true },
    _groups: { state: true },
    _error: { state: true },
  };
  hass!: Hass;
  index!: Index;
  cigarId!: string;
  _whose: Whose = "all";
  _compareId = "";
  _profiles: Record<string, PalateProfile> = {};
  _groups: string[] = [];
  _error = "";
  private _asked = 0;

  protected willUpdate(changed: Map<string, unknown>) {
    if (changed.has("cigarId") && changed.get("cigarId") !== undefined) {
      this._compareId = "";
      this._whose = "all";
    }
    // "Mine" only while both kinds of review exist; otherwise everyone's.
    if (this._whose === "mine" && !this.choices().both) this._whose = "all";
    if (this._compareId && !this.candidates().some((c) => c.id === this._compareId)) this._compareId = "";
  }

  protected updated(changed: Map<string, unknown>) {
    if (["index", "cigarId", "_whose", "_compareId"].some((k) => changed.has(k))) this.load();
  }

  /** Whether this cigar has flavored reviews by you, and by someone else. */
  private choices() {
    const me = this.hass.user?.id ?? null;
    const reviews = this.index.reviewsOf(this.cigarId).filter(hasFlavors);
    const mine = reviews.some((r) => reviewer(r) === me);
    const others = reviews.some((r) => reviewer(r) !== me);
    return { any: reviews.length > 0, both: mine && others };
  }

  private get mine(): boolean {
    return this._whose === "mine";
  }

  private async load() {
    if (!this.choices().any) return;
    const ids = [this.cigarId, ...(this._compareId ? [this._compareId] : [])];
    const ask = ++this._asked;
    try {
      const answer = await palateApi.cigars(this.hass, ids, this.mine);
      if (ask !== this._asked) return;
      this._profiles = answer.cigars;
      this._groups = answer.groups;
      this._error = "";
    } catch (err) {
      if (ask === this._asked) this._error = errorText(err);
    }
  }

  /** Other cigars with reviewed flavors (yours only under "Mine"), by name. */
  private candidates() {
    const ids = flavoredCigars(this.index, this.mine ? (this.hass.user?.id ?? null) : undefined);
    ids.delete(this.cigarId);
    return [...ids]
      .map((id) => ({ id, name: cigarName(this.index.cigars.get(id)) }))
      .sort((a, b) => a.name.localeCompare(b.name));
  }

  render() {
    const choices = this.choices();
    if (!choices.any) return nothing;
    const own = this._profiles[this.cigarId];
    const other = this._compareId ? this._profiles[this._compareId] : undefined;
    return html`<div class="card">
      <h3>${t("palate.cigarProfile")}</h3>
      ${choices.both
        ? html`<div class="pickers">
            ${segmented(["all", "mine"] as const, this._whose, (w) => w && (this._whose = w), {
              clearable: false,
              label: (w) => (w === "mine" ? t("palate.mine") : t("palate.everyone")),
            })}
          </div>`
        : nothing}
      ${this._error ? html`<div class="error-box">${this._error}</div>` : nothing}
      ${own ? this.renderProfile(own, other) : this._error ? nothing : html`<p class="muted">${t("common.loading")}</p>`}
    </div>`;
  }

  private renderProfile(own: PalateProfile, other?: PalateProfile) {
    if (!own.reviews) return html`<p class="muted">${t("palate.noneMine")}</p>`;
    const name = cigarName(this.index.cigars.get(this.cigarId));
    const series = [{ name, values: own.vector }];
    if (other) series.push({ name: cigarName(this.index.cigars.get(this._compareId)), values: other.vector });
    const onWheel = series.some((s) => s.values.some((v) => v > 0));
    const candidates = this.candidates();
    return html`<p class="muted sub">${(this.mine ? t("palate.fromSmokes", { count: own.reviews }) : t("palate.cigarFromSmokes", { count: own.reviews }))} ${t("palate.cigarWeighting")}</p>
      ${onWheel
        ? html`<vitola-radar .axes=${groupLabels(this._groups)} .series=${series} .format=${percent}></vitola-radar>`
        : nothing}
      ${barRows(
        own.tags.slice(0, TOP).map((tag) => ({
          label: tagLabel(tag),
          value: tag.share,
          text: `${percent(tag.share)} · ${t("palate.smokes", { count: tag.reviews })}`,
        })),
      )}
      ${own.other > 0 ? html`<p class="muted note">${t("palate.ownTagsNote")}</p>` : nothing}
      ${candidates.length
        ? html`<div class="compare">
            <select
              aria-label=${t("palate.compareWith")}
              .value=${this._compareId}
              @change=${(e: Event) => (this._compareId = (e.target as HTMLSelectElement).value)}
            >
              <option value="" ?selected=${!this._compareId}>${t("palate.compareWith")}</option>
              ${candidates.map((c) => html`<option value=${c.id} ?selected=${c.id === this._compareId}>${c.name}</option>`)}
            </select>
            ${this._compareId
              ? html`<button class="link" @click=${() => (this._compareId = "")}>${t("palate.stopComparing")}</button>`
              : nothing}
          </div>`
        : nothing}`;
  }

  static styles = [
    shared,
    barStyles,
    css`
      .sub {
        margin: 0 0 8px;
      }
      .pickers {
        margin: 4px 0 8px;
      }
      .note {
        font-size: 13px;
        margin: 8px 0 0;
      }
      .compare {
        display: flex;
        align-items: center;
        gap: 12px;
        margin-top: 12px;
      }
      .compare select {
        flex: 1;
        min-width: 0;
      }
      .compare button {
        white-space: nowrap;
      }
    `,
  ];
}
define("vitola-cigar-palate", VitolaCigarPalate);
