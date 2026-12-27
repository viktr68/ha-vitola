// Smoke one card (SPEC §9a): a short list of what is in stock, each row with a
// Smoke button that opens the panel's Log a smoke form for one stick. A link,
// not a one-tap write: a dashboard button is easy to hit by accident and the
// card has no undo, so the form is where the stick leaves stock.

import { define } from "./define";
import { html, css, nothing } from "lit";
import { cigarPhotoId, type Holding, type Index } from "./api";
import { agingState, restStart, type AgingState } from "./aging";
import { on } from "./card-options.ts";
import { VitolaCard, VitolaCardEditor, type BaseConfig } from "./card-base";
import { byPublished, cigarName, t } from "./format";
import { badgeStyles } from "./score-badge";
import { navigate, type Route } from "./nav";

interface SmokeCardConfig extends BaseConfig {
  humidor?: string;
  rows?: number;
  sort?: "recent" | "name" | "rating";
  show_count?: boolean;
  show_where?: boolean;
}

interface Row {
  cigarId: string;
  name: string;
  count: number;
  /** The stick the Smoke button logs. */
  holding: Holding;
  recent: number;
  last: string;
}

/** Which stick of a cigar to smoke first, as the picker chooses (SPEC §9c). */
// As the picker: the end of the window first (SPEC §9c).
const STATE_ORDER: (AgingState | null)[] = ["past", "closing", "ready", null, "resting", "fresh"];
const DAY = 86_400_000;

class VitolaSmokeCard extends VitolaCard<SmokeCardConfig> {
  static getConfigElement() {
    return document.createElement("vitola-smoke-card-editor");
  }

  static getStubConfig(): Partial<SmokeCardConfig> {
    // A new card starts with the names and the buttons; the scores are a switch away.
    return { show_link: false, scores: "none" };
  }

  protected defaults() {
    return { rows: 5, sort: "recent" as const };
  }

  protected titleRoute(): Route {
    return { view: "humidors" };
  }

  protected defaultTitle() {
    return t("card.smokeTitle");
  }

  private get rowCount(): number {
    return Math.max(1, Math.min(20, Math.round(Number(this._config.rows)) || 5));
  }

  getCardSize() {
    return 1 + this.rowCount;
  }

  private rows(index: Index): Row[] {
    const humidorId = this._config.humidor;
    const since = new Date(Date.now() - 90 * DAY).toISOString();
    const stickKey = (h: Holding): [number, string, string] => {
      const p = index.purchases.get(h.purchase_id);
      const where = [index.humidors.get(h.humidor_id)?.name, h.shelf, h.compartment, h.id].join("\u0000");
      return [STATE_ORDER.indexOf(p ? agingState(p) : null), p ? restStart(p) : "", where];
    };
    const better = (a: Holding, b: Holding) => {
      const [x, y] = [stickKey(a), stickKey(b)];
      return x[0] - y[0] || x[1].localeCompare(y[1]) || x[2].localeCompare(y[2]);
    };
    const rows = new Map<string, Row>();
    for (const h of index.data.holdings) {
      if (h.quantity <= 0) continue;
      if (humidorId ? h.humidor_id !== humidorId : index.humidors.get(h.humidor_id)?.archived) continue;
      const cigar = index.cigarOf(h);
      if (!cigar) continue;
      const row = rows.get(cigar.id);
      if (!row) {
        rows.set(cigar.id, { cigarId: cigar.id, name: cigarName(cigar), count: h.quantity, holding: h, recent: 0, last: "" });
      } else {
        row.count += h.quantity;
        if (better(h, row.holding) < 0) row.holding = h;
      }
    }
    for (const r of index.data.reviews) {
      const row = rows.get(r.cigar_id ?? "");
      if (!row) continue;
      if (r.started_at >= since) row.recent += 1;
      if (r.started_at > row.last) row.last = r.started_at;
    }
    const byName = (a: Row, b: Row) => a.name.localeCompare(b.name) || a.cigarId.localeCompare(b.cigarId);
    const order =
      this._config.sort === "name"
        ? byName
        : this._config.sort === "rating"
          ? (a: Row, b: Row) => byPublished(index.cigars.get(a.cigarId), index.cigars.get(b.cigarId)) || byName(a, b)
          : (a: Row, b: Row) => b.recent - a.recent || b.last.localeCompare(a.last) || byName(a, b);
    return [...rows.values()].sort(order).slice(0, this.rowCount);
  }

  protected body(index: Index) {
    if (this._config.humidor && !index.humidors.has(this._config.humidor)) {
      return html`<div class="muted">${t("card.humidorGone")}</div>`;
    }
    const rows = this.rows(index);
    if (!rows.length) return html`<div class="muted">${t("card.smokeNothing")}</div>`;
    const showWhere = !this._config.humidor && index.data.humidors.filter((h) => !h.archived).length > 1;
    return rows.map((row) => {
      const open = () => navigate(this, { view: "cigar", id: row.cigarId });
      const h = row.holding;
      const where = on(this._config.show_where)
        ? [showWhere ? index.humidors.get(h.humidor_id)?.name : "", h.shelf, h.compartment].filter(Boolean).join(" · ")
        : "";
      const facts = [on(this._config.show_count) ? t("common.sticks", { count: row.count }) : "", where].filter(Boolean);
      return html`<div class="line">
        ${this.thumb(cigarPhotoId(index.cigars.get(row.cigarId)))}
        <div
          class="grow tap"
          role="button"
          tabindex="0"
          @click=${open}
          @keydown=${(e: KeyboardEvent) => e.key === "Enter" && open()}
        >
          <div class="name">${row.name}</div>
          ${facts.length ? html`<div class="muted one">${facts.join(" · ")}</div>` : nothing}
        </div>
        ${this.badges(index, index.cigars.get(row.cigarId), index.averageScore(index.reviewsOf(row.cigarId)))}
        <button @click=${() => navigate(this, { view: "review-form", holdingId: h.id })}>${t("card.smokeButton")}</button>
      </div>`;
    });
  }

  static styles = [
    VitolaCard.styles,
    badgeStyles,
    css`
      .tap {
        border-radius: 6px;
        padding: 2px;
      }
    `,
  ];
}
define("vitola-smoke-card", VitolaSmokeCard);

class VitolaSmokeCardEditor extends VitolaCardEditor<SmokeCardConfig> {
  protected fields() {
    const humidors = this.humidors();
    return html`
      ${this.text("title", t("card.editorTitle"), t("card.smokeTitle"))}
      ${this.select<string>("humidor", t("card.editorHumidor"), [
        [undefined, t("card.editorAllHumidors")],
        ...humidors.map((h) => [h.id, h.name] as [string, string]),
      ])}
      ${this.select<number>("rows", t("card.smokeRows"), [3, 5, 8, 10].map((n) => [n, String(n)] as [number, string]), 5)}
      ${this.select<string>("sort", t("card.smokeOrder"), [["recent", t("card.smokeOrderRecent")], ["name", t("card.smokeOrderName")], ["rating", t("card.orderRating")]], "recent")}
      ${this.scoresField()}
      ${this.shows(
        this.check("show_photos", t("card.showPhotos")),
        this.check("show_count", t("card.showCount")),
        this.check("show_where", t("card.showWhere")),
        this.linkCheck(),
      )}
    `;
  }
}
define("vitola-smoke-card-editor", VitolaSmokeCardEditor);
