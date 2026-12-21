// Last review card (SPEC §9a): the newest review, or the newest few. Read-only;
// a tap opens the review in the Vitola panel.

import { define } from "./define";
import { html, nothing } from "lit";
import { cigarPhotoId, type Index, type Review } from "./api";
import { VitolaCard, VitolaCardEditor, type BaseConfig } from "./card-base";
import { cigarName, t } from "./format";
import { badgeStyles, smallBadges } from "./score-badge";
import { navigate, type Route } from "./nav";

interface ReviewCardConfig extends BaseConfig {
  count?: number;
  only_mine?: boolean;
}

const MAX = 10;

class VitolaLastReviewCard extends VitolaCard<ReviewCardConfig> {
  static getConfigElement() {
    return document.createElement("vitola-last-review-card-editor");
  }

  static getStubConfig(): Partial<ReviewCardConfig> {
    return {};
  }

  protected defaults() {
    return { count: 1 };
  }

  /** One review: that review; several: the Journal. */
  protected titleRoute(index: Index): Route {
    const shown = this.reviews(index);
    return this.count === 1 && shown.length ? { view: "review", id: shown[0].id } : { view: "journal" };
  }

  protected defaultTitle() {
    return this.count > 1 ? t("card.reviewTitleMany") : t("card.reviewTitle");
  }

  private get count(): number {
    return Math.max(1, Math.min(MAX, Math.round(Number(this._config.count)) || 1));
  }

  getCardSize() {
    return 1 + this.count;
  }

  private reviews(index: Index): Review[] {
    const me = this.hass.user?.id;
    return index
      .reviewsOf()
      // A blind tasting's review shows once the host reveals it (SPEC §4c).
      .filter((r) => r.cigar_id)
      .filter((r) => !this._config.only_mine || (r.smoked_by ?? r.created_by) === me)
      .slice(0, this.count);
  }

  protected body(index: Index) {
    const reviews = this.reviews(index);
    if (!reviews.length) {
      return html`<div class="muted">${this._config.only_mine ? t("card.reviewNoneMine") : t("card.reviewNone")}</div>`;
    }
    return reviews.map((r) => this.row(index, r));
  }

  private row(index: Index, r: Review) {
    const cigar = index.cigars.get(r.cigar_id ?? "");
    const open = () => navigate(this, { view: "review", id: r.id });
    const lang = this.hass.locale?.language || this.hass.language;
    const date = new Date(r.started_at).toLocaleDateString(lang, { year: "numeric", month: "short", day: "numeric" });
    const place = r.place_id ? index.places.get(r.place_id)?.name : undefined;
    const summary = r.summary.trim().split("\n")[0];
    return html`<div
      class="line tap"
      role="button"
      tabindex="0"
      @click=${open}
      @keydown=${(e: KeyboardEvent) => e.key === "Enter" && open()}
    >
      ${this.thumb(r.photo_ids[0] ?? cigarPhotoId(cigar))}
      <div class="grow">
        <div class="name">${cigarName(cigar)}</div>
        <div class="muted one">${[date, place].filter(Boolean).join(" · ")}</div>
        ${summary ? html`<div class="one">${summary}</div>` : nothing}
      </div>
      ${smallBadges(index.settings, { yours: r.score })}
    </div>`;
  }

  static styles = [VitolaCard.styles, badgeStyles];
}
define("vitola-last-review-card", VitolaLastReviewCard);

class VitolaLastReviewCardEditor extends VitolaCardEditor<ReviewCardConfig> {
  protected fields() {
    return html`
      ${this.text("title", t("card.editorTitle"), t("card.reviewTitle"))}
      ${this.select<number>("count", t("card.reviewCount"), [1, 2, 3, 5, MAX].map((n) => [n, t("card.reviewLastN", { count: n })] as [number, string]), 1)}
      ${this.check("only_mine", t("card.reviewOnlyMine"), false)}
      ${this.check("show_photos", t("card.editorShowPhotosMany"))}
    `;
  }
}
define("vitola-last-review-card-editor", VitolaLastReviewCardEditor);
