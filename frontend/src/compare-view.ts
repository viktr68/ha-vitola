// Compare by rest (SPEC §9j): one cigar's reviews side by side, ordered by how long the stick
// had rested, with score against rest above. Read-only; everything comes from the loaded index.

import { define } from "./define";
import { LitElement, html, css, nothing, type TemplateResult } from "lit";
import { THIRDS, type Hass, type Index, type ThirdName } from "./api";
import { spanText } from "./aging";
import { dateText, enumLabel, flavorLabel, round, scoreText, scoreToScale, t } from "./format";
import { firstLine, localDate, restColumns, reviewers, scorePoints, topFlavors, type RestColumn } from "./compare-rest.ts";
import { gatheringApi, userName, type User } from "./gathering-api";
import { navigate } from "./nav";
import { segmented } from "./segmented";
import { thirdTitle } from "./third-fields";
import "./charts";
import { shared } from "./styles";

const DRAW = ["review.draw1", "review.draw2", "review.draw3", "review.draw4", "review.draw5"] as const;
const STRENGTH = ["review.strength1", "review.strength2", "review.strength3", "review.strength4", "review.strength5"] as const;
const BODY = ["review.body1", "review.body2", "review.body3", "review.body4", "review.body5"] as const;

type Whose = "mine" | "everyone";
type Cell = TemplateResult | string | null;
/** One thing compared, as a row across the columns. */
interface Row {
  label?: string;
  cell: (c: RestColumn) => Cell;
}

/** "rested 4 months", or the same day. */
const restText = (days: number): string => (days === 0 ? t("compare.sameDay") : t("aging.rested", { span: spanText(days) }));

export class VitolaCompareView extends LitElement {
  static properties = {
    hass: { attribute: false },
    index: { attribute: false },
    cigarId: { attribute: false },
    _whose: { state: true },
    _users: { state: true },
  };
  hass!: Hass;
  index!: Index;
  cigarId!: string;
  _whose: Whose = "everyone";
  _users: User[] = [];

  connectedCallback() {
    super.connectedCallback();
    gatheringApi.users(this.hass).then((u) => (this._users = u)).catch(() => undefined);
  }

  render() {
    const all = this.index.reviewsOf(this.cigarId);
    const me = this.hass.user?.id;
    const people = reviewers(all);
    const several = people.size > 1;
    const whose: Whose = several && me ? this._whose : "everyone";
    const columns = restColumns(all, (id) => this.index.purchases.get(id), whose === "mine" ? me : null);

    return html`<div class="card">
      <h2>${t("compare.open")}</h2>
      ${columns.length >= 2 ? html`<p class="muted sub">${t("compare.sub", { count: columns.length })}</p>` : nothing}
      ${several && me
        ? html`<div class="whose" role="group" aria-label=${t("compare.whose")}>
            ${segmented<Whose>(["mine", "everyone"], whose, (v) => (this._whose = v ?? "everyone"), {
              clearable: false,
              label: (v) => (v === "mine" ? t("compare.mine") : t("compare.everyone")),
            })}
          </div>`
        : nothing}
      ${columns.length < 2
        ? html`<p class="muted">${whose === "mine" ? t("compare.tooFewMine") : t("compare.tooFew")}</p>`
        : this.renderChart(columns)}
    </div>
    ${columns.length >= 2 ? this.renderColumns(columns, several && whose === "everyone") : nothing}`;
  }

  private renderChart(columns: RestColumn[]) {
    const settings = this.index.settings;
    const points = scorePoints(columns);
    if (points.length < 3) return html`<p class="muted note">${t("compare.chartNeeds")}</p>`;
    const scale = Number(settings.score_scale) || 100;
    const step = scale / 10;
    const ys = points.map((c) => scoreToScale(settings, c.review.score)!);
    const lo = Math.max(0, Math.floor((Math.min(...ys) - step) / step) * step);
    const dots = points.map((c, i) => ({
      x: c.restDays!,
      y: ys[i],
      text: t("compare.dot", {
        rest: restText(c.restDays!),
        score: scoreText(settings, c.review.score),
        date: dateText(this.hass, localDate(c.review.started_at)),
      }),
    }));
    return html`<h3>${t("compare.chartTitle")}</h3>
      <vitola-chart
        kind="dots"
        joined
        .height=${140}
        hint=${t("compare.chartHint")}
        .dots=${dots}
        .xFormat=${(n: number) => t("stats.daysShort", { count: Math.round(n) })}
        .yMin=${lo}
        .yMax=${scale}
        .yFormat=${(n: number) => String(round(n, scale === 100 ? 0 : 1))}
      ></vitola-chart>`;
  }

  private renderColumns(columns: RestColumn[], showWho: boolean) {
    const settings = this.index.settings;
    const me = this.hass.user?.id;
    const label = (text: string) => html`<span class="label">${text}</span>`;
    const rows: Row[] = [
      { cell: (c) => this.renderHead(c) },
      { cell: (c) => this.renderRest(c) },
      {
        label: t("compare.score"),
        cell: (c) =>
          c.review.score != null
            ? html`<span class="score">${scoreText(settings, c.review.score)}</span>`
            : html`<span class="muted">${t("compare.noScore")}</span>`,
      },
      ...(showWho
        ? [{ label: t("compare.smokedBy"), cell: (c: RestColumn) => (c.review.smoked_by ? userName(this._users, c.review.smoked_by, me) : null) }]
        : []),
      ...THIRDS.map((name): Row => ({ label: thirdTitle(name), cell: (c) => this.renderThird(c, name) })),
      { label: t("reviewForm.draw"), cell: (c) => (c.review.draw ? t(DRAW[c.review.draw - 1]) : null) },
      { label: t("reviewForm.burn"), cell: (c) => (c.review.burn ? enumLabel("burn", c.review.burn) : null) },
      {
        label: t("reviewForm.summary"),
        cell: (c) => {
          const line = firstLine(c.review.summary);
          return line ? html`<span class="summary">${line}</span>` : null;
        },
      },
    ];
    // A row nobody filled in is left out for every column; an empty cell shows a dash under its label.
    const table = columns.map((c) => rows.map((row) => row.cell(c)));
    const shown = rows.map((_, i) => table.some((cells) => cells[i] != null));
    const n = shown.filter(Boolean).length;
    const cols = Math.min(4, columns.length);
    return html`<div class="columns" style="--rows:${n};--cols:${cols}">
      ${table.map(
        (cells, ci) => html`<div class="col ${columns[ci].restDays == null ? "unknown" : ""}">
          ${cells.map((cell, i) =>
            shown[i]
              ? html`<div class="cell">${rows[i].label ? label(rows[i].label!) : nothing}${cell ?? html`<span class="muted">—</span>`}</div>`
              : nothing,
          )}
        </div>`,
      )}
    </div>`;
  }

  private renderHead(c: RestColumn) {
    const r = c.review;
    return html`<button class="head" title=${t("compare.openReview")} @click=${() => navigate(this, { view: "review", id: r.id })}>
      ${r.favorite ? html`<span class="star">★</span> ` : nothing}${dateText(this.hass, localDate(r.started_at))}
    </button>`;
  }

  private renderRest(c: RestColumn) {
    if (c.restDays == null) {
      return html`<div class="rest">${t("compare.restUnknown")}</div>
        <div class="muted small">${t("compare.restUnknownWhy")}</div>`;
    }
    return html`<div class="rest">${restText(c.restDays)}</div>
      ${c.boxDays != null ? html`<div class="muted small">${t("aging.boxAge", { span: spanText(c.boxDays) })}</div>` : nothing}`;
  }

  private renderThird(c: RestColumn, name: ThirdName): Cell {
    const third = c.review.thirds?.[name];
    const flavors = topFlavors(third);
    const sb = [
      third?.strength ? t("review.strength", { level: t(STRENGTH[third.strength - 1]) }) : "",
      third?.body ? t("review.body", { level: t(BODY[third.body - 1]) }) : "",
    ].filter(Boolean);
    if (!flavors.length && !sb.length) return null;
    return html`${flavors.length
        ? html`<div class="flavors">${flavors.map((f) => html`<span class="flavor level-${f.intensity}">${flavorLabel(f.tag)}</span>`)}</div>`
        : nothing}
      ${sb.length ? html`<div class="muted small">${sb.join(" · ")}</div>` : nothing}`;
  }

  static styles = [
    shared,
    css`
      h2 {
        margin: 0 0 4px;
      }
      h3 {
        margin: 16px 0 4px;
      }
      .sub {
        margin: 0 0 8px;
      }
      .whose {
        margin: 8px 0 4px;
      }
      .note {
        margin-bottom: 0;
      }
      /* Columns scroll sideways; up to four share a wide screen. Rows line up (subgrid). */
      .columns {
        display: grid;
        grid-auto-flow: column;
        grid-template-rows: repeat(var(--rows), auto);
        grid-auto-columns: max(160px, calc((100% - (var(--cols) - 1) * 12px) / var(--cols)));
        column-gap: 12px;
        overflow-x: auto;
        scroll-snap-type: x mandatory;
        padding-bottom: 8px;
        -webkit-overflow-scrolling: touch;
      }
      .col {
        display: grid;
        grid-row: span var(--rows);
        grid-template-rows: subgrid;
        scroll-snap-align: start;
        background: var(--ha-card-background, var(--card-background-color));
        border-radius: var(--ha-card-border-radius, 12px);
        border: 1px solid var(--divider-color);
        overflow: hidden;
        min-width: 0;
      }
      .col.unknown {
        border-style: dashed;
      }
      .cell {
        padding: 8px 12px;
        border-top: 1px solid var(--divider-color);
        min-width: 0;
        overflow-wrap: anywhere;
      }
      .cell:first-child {
        border-top: none;
        padding: 0;
      }
      .head {
        width: 100%;
        border: none;
        border-radius: 0;
        text-align: left;
        font-weight: 500;
        padding: 10px 12px;
        background: var(--secondary-background-color);
        color: var(--primary-color);
        cursor: pointer;
      }
      .label {
        display: block;
        font-size: 12px;
        color: var(--secondary-text-color);
        margin-bottom: 2px;
      }
      .rest {
        font-weight: 500;
      }
      .small {
        font-size: 13px;
      }
      .summary {
        display: -webkit-box;
        -webkit-line-clamp: 4;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }
      .flavors {
        display: flex;
        flex-wrap: wrap;
        gap: 4px;
        margin-bottom: 2px;
      }
      .flavor {
        font-size: 12px;
        padding: 1px 8px;
        border-radius: 10px;
        background: var(--secondary-background-color);
      }
      .flavor.level-3 {
        background: var(--primary-color);
        color: var(--text-primary-color, #fff);
      }
      .flavor.level-2 {
        font-weight: 500;
      }
      .star {
        color: var(--warning-color, #ffa600);
      }
    `,
  ];
}

define("vitola-compare-view", VitolaCompareView);
