// Score badges: a cigar's published rating and the household's own score, side by side,
// never one number for both (SPEC §9m).

import { css, html, nothing } from "lit";
import type { Cigar, Settings } from "./api";
import { scoreNumber, t } from "./format.ts";
import { numberText } from "./profile.ts";

export interface BadgeScores {
  /** The cigar, for its latest published rating. */
  cigar?: Cigar;
  /** The household's average score, 0-100. */
  yours?: number | null;
}

/** The household's score in the user's scale: [number, unit]. */
function yoursParts(settings: Settings, score: number): [string, string] {
  const scale = Number(settings.score_scale) || 100;
  return [scoreNumber((score * scale) / 100, scale), scale === 100 ? t("common.badgePoints") : t("common.badgeOf", { scale })];
}

/** Small badges for the right end of a list row; nothing when the cigar has neither score. */
export function smallBadges(settings: Settings, s: BadgeScores) {
  const published = s.cigar?.published_rating;
  const yours = s.yours;
  if (published == null && yours == null) return nothing;
  const pubLabel =
    published == null
      ? ""
      : [t("common.badgePublished"), s.cigar?.published_rating_source, s.cigar?.published_rating_year]
          .filter(Boolean)
          .join(" · ");
  return html`<span class="badges">
    ${published != null
      ? html`<span class="badge small pub" title=${pubLabel} aria-label=${`${pubLabel} ${numberText(published)}`}
          ><b>${numberText(published)}</b><i aria-hidden="true">${t("common.badgeMarkPublished")}</i></span
        >`
      : nothing}
    ${yours != null
      ? (() => {
          const [n] = yoursParts(settings, yours);
          const label = t("common.badgeYours");
          return html`<span class="badge small mine" title=${label} aria-label=${`${label} ${n}`}
            ><b>${n}</b><i aria-hidden="true">${t("common.badgeMarkYours")}</i></span
          >`;
        })()
      : nothing}
  </span>`;
}

const score = (r: { score: number | null }): string => (r.score == null ? "" : numberText(r.score));

/** Earlier published ratings, newest first: "91 · 2022, Cigar Journal 94 · 2019" (SPEC §9m). */
export function earlierText(c: Cigar): string {
  const history = c.published_ratings ?? [];
  if (history.length < 2) return "";
  const latestSource = c.published_rating_source ?? "";
  const rest = history
    .map((r, i) => ({ r, i }))
    .filter(({ r }) => !(r.score === c.published_rating && r.source === latestSource && r.year === c.published_rating_year))
    .sort((a, b) => (b.r.year ?? 0) - (a.r.year ?? 0) || b.i - a.i)
    .map(({ r }) =>
      [r.source && r.source !== latestSource ? `${r.source} ${score(r)}` : score(r), r.year]
        .filter((p) => p != null && p !== "")
        .join(" · "),
    );
  return rest.length ? t("common.publishedEarlier", { list: rest.join(", ") }) : "";
}

/** The large pair for the cigar page, each with its label and a line under it. */
export function largeBadges(settings: Settings, c: Cigar, yours: number | null, smokes: number) {
  const published = c.published_rating;
  if (published == null && yours == null) return nothing;
  const source = [c.published_rating_source, c.published_rating_year].filter(Boolean).join(" · ");
  return html`<div class="badges large">
    ${published != null
      ? html`<div class="badge-col">
          <span class="badge-label">${t("common.badgePublished")}</span>
          <span class="badge big pub"><b>${numberText(published)}</b><span>${t("common.badgePoints")}</span></span>
          ${source ? html`<span class="badge-sub">${source}</span>` : nothing}
        </div>`
      : nothing}
    ${yours != null
      ? (() => {
          const [n, unit] = yoursParts(settings, yours);
          return html`<div class="badge-col">
            <span class="badge-label">${t("common.badgeYours")}</span>
            <span class="badge big mine"><b>${n}</b><span>${unit}</span></span>
            <span class="badge-sub">${t("common.badgeAverage", { count: smokes })}</span>
          </div>`;
        })()
      : nothing}
  </div>`;
}

export const badgeStyles = css`
  .badges {
    display: inline-flex;
    gap: 6px;
    flex-shrink: 0;
    align-items: flex-start;
  }
  .badges.large {
    display: flex;
    gap: 20px;
    margin: 4px 0 16px;
  }
  .badge-col {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  .badge-label {
    font-size: 12px;
    font-weight: 500;
    color: var(--secondary-text-color);
  }
  .badge-sub {
    font-size: 12px;
    color: var(--secondary-text-color);
    white-space: nowrap;
  }
  .badge {
    box-sizing: border-box;
    display: inline-flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    line-height: 1;
    border-radius: 12px;
  }
  .badge.mine {
    background: var(--primary-color);
    color: var(--text-primary-color, #fff);
  }
  .badge.pub {
    border: 2px solid var(--secondary-text-color);
    color: var(--primary-text-color);
  }
  .badge.big {
    width: 84px;
    height: 84px;
  }
  .badge.big b {
    font-size: 34px;
    font-weight: 500;
  }
  .badge.big span {
    font-size: 13px;
    margin-top: 4px;
  }
  .badge.small {
    width: 38px;
    height: 38px;
    border-radius: 8px;
  }
  .badge.small b {
    font-size: 16px;
    font-weight: 500;
  }
  .badge.small i {
    font-style: normal;
    font-size: 10px;
    margin-top: 2px;
  }
`;
