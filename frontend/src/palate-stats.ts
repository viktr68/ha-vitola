// "Your palate" on Stats (SPEC §9h): the caller's reviews in Stats' period, as a radar of the
// nine flavor groups and the top tags. The server adds it up (vitola/palate).

import { define } from "./define";
import { LitElement, html, css, nothing } from "lit";
import type { Hass, Index, StatsPeriod } from "./api";
import { barRows, barStyles } from "./charts";
import { errorText, t } from "./format";
import { groupLabels, palateApi, percent, tagLabel, type PalateProfile } from "./palate-api";
import "./radar";
import { shared } from "./styles";

const TOP = 8;

export class VitolaPalateStats extends LitElement {
  static properties = {
    hass: { attribute: false },
    index: { attribute: false },
    period: { attribute: false },
    _profile: { state: true },
    _groups: { state: true },
    _error: { state: true },
    _all: { state: true },
  };
  hass!: Hass;
  index!: Index;
  period: StatsPeriod = "12m";
  _profile?: PalateProfile;
  _groups: string[] = [];
  _error = "";
  _all = false;
  private _asked = 0;

  protected updated(changed: Map<string, unknown>) {
    if (changed.has("index") || changed.has("period")) this.load();
  }

  private async load() {
    const ask = ++this._asked;
    try {
      const answer = await palateApi.mine(this.hass, this.period);
      if (ask !== this._asked) return;
      this._profile = answer.profile;
      this._groups = answer.groups;
      this._error = "";
    } catch (err) {
      if (ask === this._asked) this._error = errorText(err);
    }
  }

  render() {
    const p = this._profile;
    return html`<section class="card">
      <h2>${t("palate.yourPalate")}</h2>
      ${this._error ? html`<div class="error-box">${this._error}</div>` : nothing}
      ${!p ? (this._error ? nothing : html`<p class="muted">${t("common.loading")}</p>`) : p.reviews ? this.renderProfile(p) : html`<p class="muted">${t("palate.noneYours")}</p>`}
    </section>`;
  }

  private renderProfile(p: PalateProfile) {
    const onWheel = p.vector.some((v) => v > 0);
    const rows = p.tags.map((tag) => ({
      label: tagLabel(tag),
      value: tag.share,
      text: `${percent(tag.share)} · ${t("palate.smokes", { count: tag.reviews })}`,
    }));
    return html`<p class="muted sub">${t("palate.fromSmokes", { count: p.reviews })} ${t("palate.weighting")}</p>
      ${onWheel
        ? html`<vitola-radar
            .axes=${groupLabels(this._groups)}
            .series=${[{ name: t("palate.yourPalate"), values: p.vector }]}
            .format=${percent}
          ></vitola-radar>`
        : nothing}
      <h3>${t("palate.topFlavors")}</h3>
      ${barRows(this._all ? rows : rows.slice(0, TOP))}
      ${rows.length > TOP
        ? html`<button class="link more" @click=${() => (this._all = !this._all)}>
            ${this._all ? t("palate.showFewer") : t("palate.showAll", { count: rows.length })}
          </button>`
        : nothing}
      ${p.other > 0 ? html`<p class="muted note">${t("palate.ownTagsNote")}</p>` : nothing}`;
  }

  static styles = [
    shared,
    barStyles,
    css`
      :host {
        display: block;
      }
      .sub {
        margin: 0 0 8px;
      }
      .more {
        margin-top: 4px;
      }
      .note {
        font-size: 13px;
        margin: 8px 0 0;
      }
    `,
  ];
}
define("vitola-palate-stats", VitolaPalateStats);
