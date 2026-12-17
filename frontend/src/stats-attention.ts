// Stats: "Smoke these first" and "Running out" (SPEC §9b). The server picks them
// (pace.py, sent as `attention` with vitola/stats); this draws the two short lists.

import { define } from "./define";
import { LitElement, html, css, nothing } from "lit";
import type { Hass, Index, RunningOut, SmokeFirst, Stats } from "./api";
import { spanText } from "./aging";
import { cigarName, dateText, t } from "./format";
import { navigate } from "./nav";
import { shared } from "./styles";

/** An average already on the user's scale: "92", "9.2", "4.6 ★". */
function scoreOnScale(score: number, scale: number): string {
  const value = scale === 100 ? String(Math.round(score)) : String(Math.round(score * 10) / 10);
  return scale === 5 ? `${value} ★` : value;
}

export class VitolaStatsAttention extends LitElement {
  static properties = {
    hass: { attribute: false },
    index: { attribute: false },
    stats: { attribute: false },
  };
  hass!: Hass;
  index!: Index;
  stats!: Stats;

  private open(cigarId: string) {
    navigate(this, { view: "cigar", id: cigarId });
  }

  private line(cigarId: string, why: string) {
    return html`<div
      class="line"
      role="button"
      tabindex="0"
      @click=${() => this.open(cigarId)}
      @keydown=${(e: KeyboardEvent) => e.key === "Enter" && this.open(cigarId)}
    >
      <span class="name">${cigarName(this.index.cigars.get(cigarId))}</span>
      <span class="muted">${why}</span>
    </div>`;
  }

  private firstWhy(i: SmokeFirst): string {
    const left = t("pace.sticksLeft", { count: i.sticks });
    if (i.kind === "past") return `${t("pace.windowEnded", { date: dateText(this.hass, i.smoke_by) })} · ${left}`;
    if (i.kind === "closing") return `${t("pace.smokeBy", { date: dateText(this.hass, i.smoke_by) })} · ${left}`;
    return `${t("pace.restedBeyond", { rested: spanText(i.rested_days), usual: spanText(i.usual_days ?? 0) })} · ${left}`;
  }

  private outWhy(i: RunningOut): string {
    const left = t("pace.sticksLeft", { count: i.sticks });
    const how = i.days_left != null ? t("pace.atPace", { span: spanText(Math.max(1, i.days_left)) }) : t("pace.lowMark");
    return `${left}, ${how} · ${t("pace.youScore", { score: scoreOnScale(i.average_score, this.stats.score_scale) })}`;
  }

  private more(shown: number, total: number) {
    return total > shown ? html`<p class="muted more">${t("pace.more", { count: total - shown })}</p>` : nothing;
  }

  render() {
    const a = this.stats?.attention;
    if (!a) return nothing;
    const first = a.smoke_first;
    const out = a.running_out;
    return html`<section class="card">
      <h2>${t("pace.smokeFirstTitle")}</h2>
      ${first.items.length
        ? html`${first.items.map((i) => this.line(i.cigar_id, this.firstWhy(i)))} ${this.more(first.items.length, first.total)}`
        : html`<p class="muted">${t("pace.smokeFirstEmpty")}</p>`}
      <h2 class="second">${t("pace.runningOutTitle")}</h2>
      ${out.items.length
        ? html`${out.items.map((i) => this.line(i.cigar_id, this.outWhy(i)))} ${this.more(out.items.length, out.total)}`
        : html`<p class="muted">${t("pace.runningOutEmpty")}</p>`}
    </section>`;
  }

  static styles = [
    shared,
    css`
      .line {
        display: flex;
        flex-direction: column;
        gap: 2px;
        padding: 8px 4px;
        border-bottom: 1px solid var(--divider-color);
        cursor: pointer;
      }
      .line:last-of-type {
        border-bottom: none;
      }
      .line:hover {
        background: var(--secondary-background-color);
      }
      .second {
        margin-top: 16px;
      }
      .more {
        margin: 4px 0 0;
      }
    `,
  ];
}
define("vitola-stats-attention", VitolaStatsAttention);
